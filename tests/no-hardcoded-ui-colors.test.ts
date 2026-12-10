import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const sourceRoot = fileURLToPath(new URL("../src", import.meta.url));
const staticAssets = new Set([
  "src/app/icon.tsx",
  "src/app/apple-icon.tsx",
  "src/app/opengraph-image.tsx",
]);

function tsxFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return tsxFiles(path);
    return entry.isFile() && path.endsWith(".tsx") ? [path] : [];
  });
}

const fixedUtility = /(?:^|[\s"'`])((?:[a-z0-9-]+:)*)(?:bg|text|border|ring|ring-offset|from|via|to|fill|stroke)-(?:white|black|(?:zinc|slate|gray|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00))(?:\/\d+)?(?=$|[\s"'`])/i;
const fixedColor = /#[0-9a-f]{3,8}\b|rgba?\(/i;
const operatingSystemOnlyVariant = /(?:^|[\s"'`])dark:[a-z[]/i;

test("visible TSX uses semantic colors instead of fixed palette utilities", () => {
  const violations: string[] = [];

  for (const path of tsxFiles(sourceRoot)) {
    const name = relative(fileURLToPath(new URL("..", import.meta.url)), path);
    if (staticAssets.has(name)) continue;
    const lines = readFileSync(path, "utf8").split("\n");

    lines.forEach((line, index) => {
      if (fixedColor.test(line) || fixedUtility.test(line) || operatingSystemOnlyVariant.test(line)) {
        violations.push(`${name}:${index + 1}: ${line.trim()}`);
      }
    });
  }

  assert.deepEqual(violations, []);
});
