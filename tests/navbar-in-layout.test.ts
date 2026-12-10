import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const srcRoot = fileURLToPath(new URL("../src", import.meta.url));

function files(dir: string, extension: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path, extension);
    return entry.isFile() && path.endsWith(extension) ? [path] : [];
  });
}

test("root layout renders the navbar so every route has one", () => {
  const layout = readFileSync(join(srcRoot, "app/layout.tsx"), "utf8");

  assert.match(
    layout,
    /import\s*\{\s*Navbar\s*\}\s*from\s*"@\/components\/Navbar"/,
    "layout.tsx must import Navbar",
  );
  assert.match(layout, /<Navbar\s*\/>/, "layout.tsx must render <Navbar />");
});

test("no page renders its own navbar", () => {
  const duplicated = files(srcRoot, ".tsx")
    .filter((path) => relative(srcRoot, path) !== "app/layout.tsx")
    .filter((path) => /<Navbar\s*\/>/.test(readFileSync(path, "utf8")))
    .map((path) => relative(srcRoot, path));

  assert.deepEqual(duplicated, [], "only the root layout may render <Navbar />");
});

test("the navbar exposes the theme toggle", () => {
  const navbar = readFileSync(join(srcRoot, "components/Navbar.tsx"), "utf8");

  assert.match(
    navbar,
    /import\s*\{\s*ThemeToggle\s*\}\s*from\s*"@\/components\/ui\/theme-toggle"/,
    "Navbar must import ThemeToggle",
  );
  assert.match(navbar, /<ThemeToggle\s*\/>/, "Navbar must render <ThemeToggle />");
});
