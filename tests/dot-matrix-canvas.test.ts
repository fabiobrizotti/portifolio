import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";

const componentPath = fileURLToPath(new URL("../src/components/ui/dot-matrix-canvas.tsx", import.meta.url));
const source = readFileSync(componentPath, "utf8");

test("DotMatrixCanvas exports the component", () => {
  assert.match(source, /export function DotMatrixCanvas/);
});

test("DotMatrixCanvas uses semantic color tokens only", () => {
  // Should not contain hardcoded colors
  assert.doesNotMatch(source, /#[0-9a-f]{3,8}\b|rgba?\(/i);
  assert.doesNotMatch(source, /\b(bg|text|border|ring|fill|stroke)-(white|black|zinc|slate|gray|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+/i);
  assert.doesNotMatch(source, /dark:[a-z[]/i);
});

test("DotMatrixCanvas uses named constants for magic numbers", () => {
  // Constants should be defined and used
  assert.match(source, /const MIDPOINT = 0\.5/);
  assert.match(source, /const DENSITY_EXPONENT = 0\.85/);
  assert.match(source, /const MIN_VISIBLE_RADIUS = 0\.2/);
  assert.match(source, /const LIGHT_THEME_THRESHOLD = 0\.5/);

  // Should use constants instead of magic numbers in render logic
  assert.match(source, /lum - MIDPOINT/);
  assert.match(source, /Math\.pow\(density, DENSITY_EXPONENT\)/);
  assert.match(source, /radius >= MIN_VISIBLE_RADIUS/);
  assert.match(source, /paperLuminance > LIGHT_THEME_THRESHOLD/);
});

test("DotMatrixCanvas console.error is gated behind NODE_ENV", () => {
  assert.match(source, /process\.env\.NODE_ENV === "development"/);
  assert.match(source, /console\.error\("DotMatrixCanvas render error:/);
});

test("DotMatrixCanvas has single render function (no duplication)", () => {
  // Should have only one render function definition (useCallback with async)
  const renderMatches = source.match(/const doRender = useCallback\(async \(\) => \{/g) ?? [];
  assert.equal(renderMatches.length, 1, "Expected exactly one render function, found " + renderMatches.length);
});

test("DotMatrixCanvas cleans up observers and timeouts on unmount", () => {
  assert.match(source, /if \(animationRef\.current\) \{\s*cancelAnimationFrame\(animationRef\.current\)/);
  assert.match(source, /resizeObserverRef\.current\.disconnect/);
  assert.match(source, /mutationObserverRef\.current\.disconnect/);
  assert.match(source, /htmlObserver\.disconnect/);
  assert.match(source, /mediaQueryRef\.current\.removeEventListener/);
  assert.match(source, /clearTimeout\(layoutTimeoutRef\.current\)/);
  assert.match(source, /imageRef\.current\.onload = null/);
  assert.match(source, /imageRef\.current\.onerror = null/);
});

test("DotMatrixCanvas respects theme via meta tag and media query", () => {
  assert.match(source, /meta\[name="color-scheme"\]/);
  assert.match(source, /mutationObserverRef/);
  assert.match(source, /matchMedia\("\(prefers-color-scheme: dark\)"\)/);
  assert.match(source, /addEventListener\("change", handleThemeChange\)/);
});

test("DotMatrixCanvas props have correct defaults", () => {
  assert.match(source, /cellSize = 10/);
  assert.match(source, /gap = 10/);
  assert.match(source, /contrast = 1\.15/);
});

test("DotMatrixCanvas uses semantic Tailwind classes", () => {
  assert.match(source, /bg-background/);
  assert.match(source, /text-foreground/);
  assert.match(source, /transition-none/);
});

test("DotMatrixCanvas accessibility attributes present", () => {
  assert.match(source, /role="img"/);
  assert.match(source, /aria-label=\{alt\}/);
});

test("DotMatrixCanvas inverts luminance polarity for the light theme", () => {
  // Light theme: density = 1 - adjusted (print halftone: shadows = big dots).
  assert.match(source, /isLightTheme/);
  assert.match(source, /density = 1 -/);
  // Dark theme keeps original polarity: density = adjusted.
  assert.match(source, /} else \{\s*density = adjusted;/);
});

test("DotMatrixCanvas applies a noise-cut threshold in the light theme", () => {
  // Pixels above the threshold (light background) emit no dot.
  assert.match(source, /LUMINANCE_THRESHOLD/);
  assert.match(source, /lum > LUMINANCE_THRESHOLD/);
  assert.match(source, /density = 0;/);
});

test("DotMatrixCanvas applies a separate gamma curve for the light theme", () => {
  assert.match(source, /GAMMA_LIGHT/);
  assert.match(source, /Math\.pow\(adjusted, GAMMA_LIGHT\)/);
});

test("DotMatrixCanvas caps device pixel ratio at MAX_DPR", () => {
  assert.match(source, /MAX_DPR/);
  assert.match(source, /Math\.min\(window\.devicePixelRatio/);
});

test("DotMatrixCanvas caches the luminance matrix and avoids repeated getImageData", () => {
  assert.match(source, /sampleLuminanceMatrix/);
  assert.match(source, /luminanceMatrixRef/);
  assert.match(source, /Float32Array/);
});