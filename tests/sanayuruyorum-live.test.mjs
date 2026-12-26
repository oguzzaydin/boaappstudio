import assert from "node:assert/strict";
import { test } from "node:test";

import { KEEP_SECONDS, forget, liveId, look, redisStore, report } from "../lib/sanayuruyorum-live.ts";

const KEY = "A".repeat(43);
const NOW = Date.UTC(2026, 0, 15, 11, 40, 0);

function memory() {
  const data = new Map();
  return {
    data,
    get: async (id) => data.get(id)?.value ?? null,
    set: async (id, value, seconds) => void data.set(id, { value, seconds }),
    remove: async (id) => void data.delete(id),
  };
}

const ask = (method, { key = KEY, body } = {}) =>
  new Request("https://example.com/api/sanayuruyorum/yol", {
    method,
    headers: key === null ? {} : { Authorization: `Bearer ${key}` },
    body,
  });
const send = (p, key) => ask("POST", { key, body: JSON.stringify({ p }) });

test("the id is the one that the app puts into the link", () => {
  // The same pair is in test/unit/live_link_test.dart of the app.
  assert.equal(liveId(KEY), "DwBzhbb51LfusnSGBa_hqQ");
});

test("a report can be read with the public id only", async () => {
  const store = memory();
  assert.equal((await report(send(42), store, NOW)).status, 204);
  const answer = await look(liveId(KEY), store);
  assert.equal(answer.status, 200);
  assert.deepEqual(await answer.json(), { p: 42, t: NOW / 1000 });
  assert.match(answer.headers.get("cache-control"), /s-maxage=15/);
  assert.equal((await look(KEY, store)).status, 404);
  assert.equal((await look("B".repeat(22), store)).status, 404);
});

test("nothing but the percentage and the time is stored, for 30 days", async () => {
  const store = memory();
  await report(send(42), store, NOW);
  assert.deepEqual([...store.data], [[liveId(KEY), { value: `42.${NOW / 1000}`, seconds: KEEP_SECONDS }]]);
  assert.equal(KEEP_SECONDS, 2592000);
});

test("only the key can change or delete a record", async () => {
  const store = memory();
  await report(send(42), store, NOW);
  await report(send(99, "B".repeat(43)), store, NOW);
  await forget(ask("DELETE", { key: "B".repeat(43) }), store);
  for (const key of [null, "", liveId(KEY), `${KEY}A`, `${KEY.slice(1)}?`]) {
    assert.equal((await report(send(99, key), store, NOW)).status, 401);
    assert.equal((await forget(ask("DELETE", { key }), store)).status, 401);
  }
  assert.equal((await (await look(liveId(KEY), store)).json()).p, 42);
  assert.equal((await forget(ask("DELETE"), store)).status, 204);
  assert.equal((await look(liveId(KEY), store)).status, 404);
});

test("anything but a whole percentage is refused", async () => {
  const store = memory();
  const bad = ["", "x", "null", "[]", "{}", '{"p":-1}', '{"p":101}', '{"p":1.5}', '{"p":"5"}', '{"p":1e9}', `{"p":5,"x":"${"a".repeat(99)}"}`];
  for (const body of bad) {
    assert.equal((await report(ask("POST", { body }), store, NOW)).status, 400, body);
  }
  assert.equal((await report(ask("POST"), store, NOW)).status, 400);
  assert.equal(store.data.size, 0);
});

test("a wrong id never reaches the store", async () => {
  const store = { get: () => assert.fail() };
  for (const id of ["", "../secret", "A".repeat(21), "A".repeat(23), "sy:yol:1"]) {
    assert.equal((await look(id, store)).status, 404);
  }
});

test("without a store, or with a broken one, the answer is 503", async (t) => {
  t.mock.method(console, "error", () => {});
  const broken = { get: async () => { throw new Error(); }, set: async () => { throw new Error(); }, remove: async () => { throw new Error(); } };
  for (const store of [null, broken]) {
    assert.equal((await report(send(1), store, NOW)).status, 503);
    assert.equal((await forget(ask("DELETE"), store)).status, 503);
    const answer = await look(liveId(KEY), store);
    assert.equal(answer.status, 503);
    assert.equal(answer.headers.get("cache-control"), "no-store");
  }
});

test("talks to Upstash over REST", async () => {
  const calls = [];
  const env = { KV_REST_API_URL: "https://store.example", KV_REST_API_TOKEN: "secret" };
  let result = "OK";
  const store = redisStore(env, async (url, init) => {
    calls.push([url, init.headers.Authorization, JSON.parse(init.body)]);
    return Response.json({ result });
  });
  await store.set("abc", "42.1", 60);
  await store.remove("abc");
  result = "42.1";
  assert.equal(await store.get("abc"), "42.1");
  result = null;
  assert.equal(await store.get("abc"), null);
  assert.deepEqual(calls.map((c) => c[2]), [["SET", "sy:yol:abc", "42.1", "EX", 60], ["DEL", "sy:yol:abc"], ["GET", "sy:yol:abc"], ["GET", "sy:yol:abc"]]);
  assert.ok(calls.every((c) => c[0] === "https://store.example" && c[1] === "Bearer secret"));
  assert.equal(redisStore({}), null);
  assert.equal(redisStore({ KV_REST_API_URL: "https://store.example" }), null);
  await assert.rejects(redisStore(env, async () => new Response("", { status: 500 })).get("abc"));
});
