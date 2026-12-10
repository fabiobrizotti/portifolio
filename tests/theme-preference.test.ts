import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import {
  colorSchemeForTheme,
  parseTheme,
  storedValueForTheme,
  THEME_BOOTSTRAP_SCRIPT,
  THEME_STORAGE_KEY,
} from "../src/lib/theme.ts";

test("stored preferences accept only the three supported theme states", () => {
  assert.equal(parseTheme("light"), "light");
  assert.equal(parseTheme("dark"), "dark");
  assert.equal(parseTheme("system"), "system");
  assert.equal(parseTheme(null), "system");
  assert.equal(parseTheme("blue"), "system");
  assert.equal(parseTheme(""), "system");
});

test("color-scheme and persistence follow the selected theme", () => {
  assert.equal(colorSchemeForTheme("system"), "light dark");
  assert.equal(colorSchemeForTheme("light"), "light");
  assert.equal(colorSchemeForTheme("dark"), "dark");
  assert.equal(storedValueForTheme("system"), null);
  assert.equal(storedValueForTheme("light"), "light");
  assert.equal(storedValueForTheme("dark"), "dark");
});

function bootstrap(stored: string | null) {
  const values = new Map<string, string>();
  if (stored !== null) values.set(THEME_STORAGE_KEY, stored);

  const meta = { content: "light dark" };
  const documentElement = { style: { colorScheme: "" } };
  const localStorage = {
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
    removeItem(key: string) {
      values.delete(key);
    },
  };
  const document = {
    documentElement,
    querySelector(selector: string) {
      return selector === 'meta[name="color-scheme"]' ? meta : null;
    },
  };

  runInNewContext(THEME_BOOTSTRAP_SCRIPT, { document, localStorage });
  return {
    meta: meta.content,
    root: documentElement.style.colorScheme,
    stored: values.get(THEME_STORAGE_KEY) ?? null,
  };
}

test("bootstrap applies explicit choices before first paint", () => {
  assert.deepEqual(bootstrap("light"), { meta: "light", root: "light", stored: "light" });
  assert.deepEqual(bootstrap("dark"), { meta: "dark", root: "dark", stored: "dark" });
});

test("bootstrap uses system without a stored entry", () => {
  assert.deepEqual(bootstrap(null), { meta: "light dark", root: "light dark", stored: null });
});

test("bootstrap removes legacy system and invalid stored values", () => {
  assert.deepEqual(bootstrap("system"), { meta: "light dark", root: "light dark", stored: null });
  assert.deepEqual(bootstrap("blue"), { meta: "light dark", root: "light dark", stored: null });
});

test("theme toggle exposes a semantic keyboard focus ring", () => {
  const source = readFileSync(new URL("../src/components/ui/theme-toggle.tsx", import.meta.url), "utf8");
  assert.match(source, /focus-visible:ring-2/);
  // Full opacity ring-ring (not /50) required to meet 3:1 non-text contrast in both themes
  assert.match(source, /focus-visible:ring-ring(?![\/0-9])/);
  assert.match(source, /focus-visible:ring-offset-background/);
});
