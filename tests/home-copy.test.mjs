import assert from "node:assert/strict";
import test from "node:test";
import { homeCopy } from "../data/home-copy.ts";
import { shopFor, shops } from "../data/shops.ts";
import { existsSync } from "node:fs";
import { appThemes } from "../data/app-themes.ts";

const names = (count) => Array.from({ length: count }, (_, index) => `App ${index + 1}`);

test("the home page texts count the apps", () => {
  assert.equal(homeCopy("en", names(8), 7).headline, "Eight little shops on Boa Street.");
  assert.equal(homeCopy("tr", names(12), 10).headline, "Boa Sokağı’nda on\u00a0iki küçük dükkân var.");
  assert.equal(homeCopy("en", names(25), 25).headline, "25 little shops on Boa Street.");
  assert.match(homeCopy("tr", names(12), 10).about, /12 uygulaması.*10 uygulama/);
  assert.match(homeCopy("en", names(8), 8).description, /App 8/);
});

test("an app without a shop entry shows its icon", () => {
  assert.equal(shopFor("new-app", "/icons/new.png").art[0].src, "/icons/new.png");
});

test("every window picture exists in both languages", () => {
  for (const { art, stand = [], screen } of Object.values(shops)) {
    for (const src of [...art, ...stand].map((piece) => piece.src).concat(screen ?? [])) {
      for (const locale of ["en", "tr"]) assert.ok(existsSync(`public${src.replace("{locale}", locale)}`), src);
    }
  }
});

test("every loop has three or four frames, and each one exists in both languages", () => {
  for (const { loop } of Object.values(appThemes)) {
    if (!loop) continue;
    assert.ok([3, 4].includes(loop.frames.length));
    for (const locale of ["en", "tr"]) {
      loop.frames.forEach((_, index) => assert.ok(existsSync(`public${loop.folder.replace("{locale}", locale)}/loop-${index + 1}.webp`), loop.folder));
    }
  }
});
