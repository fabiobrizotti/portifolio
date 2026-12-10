import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const assets = ["icon.tsx", "apple-icon.tsx", "opengraph-image.tsx"];

test("static ImageResponse assets share the central brand palette", () => {
  for (const asset of assets) {
    const source = readFileSync(new URL(`../src/app/${asset}`, import.meta.url), "utf8");
    assert.match(source, /from "@\/lib\/brand-palette"/, `${asset} does not import BRAND_COLORS`);
    assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b|rgba?\(/i, `${asset} contains a fixed color`);
  }
});
