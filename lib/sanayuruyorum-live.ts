import { createHash } from "node:crypto";

/**
 * Live progress of Walking to You letters.
 *
 * The phone of the sender holds a random 256-bit key. The public id is half of
 * the hash of that key, so only the holder of the key can write the record and
 * nothing here needs an account or keeps a secret. A record is a percentage and
 * a time. The letter, the names and the step counts never come here.
 */
export type LiveStore = {
  get(id: string): Promise<string | null>;
  set(id: string, value: string, seconds: number): Promise<void>;
  remove(id: string): Promise<void>;
};

/** Records disappear this long after the last report. */
export const KEEP_SECONDS = 30 * 24 * 60 * 60;

const KEY = /^Bearer ([A-Za-z0-9_-]{43})$/;
const ID = /^[A-Za-z0-9_-]{22}$/;
const MAX_BODY = 64;

export function liveId(key: string): string {
  return createHash("sha256").update(key).digest().subarray(0, 16).toString("base64url");
}

function empty(status: number): Response {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

function idOf(request: Request): string | null {
  const key = KEY.exec(request.headers.get("authorization") ?? "")?.[1];
  return key ? liveId(key) : null;
}

/** Reads at most MAX_BODY bytes, whatever the request claims to send. */
async function shortBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

function percentOf(body: string | null): number | null {
  try {
    const p = (JSON.parse(body ?? "") as { p?: unknown } | null)?.p;
    return typeof p === "number" && Number.isInteger(p) && p >= 0 && p <= 100 ? p : null;
  } catch {
    return null;
  }
}

/** Runs [work], and answers 503 when the store is missing or down. */
async function withStore(
  store: LiveStore | null,
  work: (store: LiveStore) => Promise<Response>,
): Promise<Response> {
  if (!store) return empty(503);
  try {
    return await work(store);
  } catch {
    // No details in the log: they could contain an id.
    console.error("live progress: the store did not answer");
    return empty(503);
  }
}

export async function report(
  request: Request,
  store: LiveStore | null,
  now = Date.now(),
): Promise<Response> {
  const id = idOf(request);
  if (!id) return empty(401);
  const percent = percentOf(await shortBody(request));
  if (percent === null) return empty(400);
  return withStore(store, async (s) => {
    await s.set(id, `${percent}.${Math.floor(now / 1000)}`, KEEP_SECONDS);
    return empty(204);
  });
}

export async function forget(request: Request, store: LiveStore | null): Promise<Response> {
  const id = idOf(request);
  if (!id) return empty(401);
  return withStore(store, async (s) => {
    await s.remove(id);
    return empty(204);
  });
}

export async function look(id: string, store: LiveStore | null): Promise<Response> {
  if (!ID.test(id)) return empty(404);
  return withStore(store, async (s) => {
    const match = /^(\d{1,3})\.(\d{1,12})$/.exec((await s.get(id)) ?? "");
    if (!match) return empty(404);
    return Response.json(
      { p: Number(match[1]), t: Number(match[2]) },
      // Many looks at the same letter reach the store once in 15 seconds.
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=15" } },
    );
  });
}

/** Upstash Redis over REST. Null until the store is connected to the project. */
export function redisStore(
  env: Record<string, string | undefined> = process.env,
  request: typeof fetch = fetch,
): LiveStore | null {
  const url = env.KV_REST_API_URL;
  const token = env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  const run = async (...command: (string | number)[]): Promise<unknown> => {
    const answer = await request(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(command),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!answer.ok) throw new Error(`store ${answer.status}`);
    return ((await answer.json()) as { result: unknown }).result;
  };
  const name = (id: string) => `sy:yol:${id}`;
  return {
    async get(id) {
      const value = await run("GET", name(id));
      return value === null ? null : String(value);
    },
    async set(id, value, seconds) {
      await run("SET", name(id), value, "EX", seconds);
    },
    async remove(id) {
      await run("DEL", name(id));
    },
  };
}
