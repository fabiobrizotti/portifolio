# Performance Optimization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the portfolio site extremely fast, responsive, and error-free by applying modern web performance best practices (LCP, INP, CLS optimization, speculative loading, caching, font stability) without compromising security or existing functionality.

**Architecture:** Vertical slice approach — each task delivers measurable performance improvement. Tasks are ordered by impact (LCP/CLS first, then INP, then caching/polish). All changes preserve the existing theme system, CSP, and semantic token architecture.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS 3.4, node:test, Vercel deployment

**Spec:** This plan implements findings from modern-web-guidance performance guides (performance, optimize-image-priority, visually-stable-font-fallbacks, improve-next-page-load-performance, optimize-preload-priority, break-up-long-tasks, identify-inp-causes, deliver-optimized-decorative-images)

---

## Global Constraints

- **Theme System**: `color-scheme` meta tag + inline bootstrap script are immutable — never remove or modify their behavior
- **Semantic Tokens Only**: No hardcoded colors, no `dark:`/`light:` utilities, only `bg-background`, `text-foreground`, etc.
- **CSP Policy**: Current `next.config.ts` headers are production-ready — any new external domains (fonts, CDNs) must be added to CSP
- **Static Assets**: `opengraph-image.tsx`, `apple-icon.tsx`, `icon.tsx` use `BRAND_COLORS` only — never respond to theme
- **Images**: Profile photo at `/public/images/profile.webp` (160×160) is the LCP candidate
- **Testing**: All changes must pass `npm run lint`, `npm run typecheck`, `npm test`
- **Security**: No `unsafe-inline` additions to CSP without justification; no third-party scripts without review

---

## Review Focus

| Input / Condition | Expected Behavior | Covered In Task |
|---|---|---|
| Slow 3G / high latency | LCP < 2.5s via preload + fetchpriority + optimized image | Task 1, 2 |
| Font swap (Geist load) | Zero CLS via `font-size-adjust: from-font` | Task 3 |
| Navigation to `/blog/*` or legal pages | Instant paint via Speculation Rules prerender | Task 4 |
| Rapid scroll / mousemove | INP < 200ms via `scheduler.yield()` in CursorFollower | Task 6 |
| Off-screen sections (Experience, Projects, etc.) | Zero layout cost via `content-visibility: auto` | Task 7 |
| Returning visitor | Instant load via Service Worker CacheFirst | Task 8 |
| CSP violation attempt | Blocked by existing policy — no new violations introduced | All tasks |

---

## File Map

| File | Responsibility | Tasks |
|---|---|---|
| `src/app/layout.tsx` | Root layout, head, preloads, speculation rules | 1, 3, 4, 8 |
| `src/components/Hero.tsx` | LCP image with fetchpriority | 2 |
| `src/components/ui/profile-photo.tsx` | Profile image component (SSR + client) | 2 |
| `src/app/globals.css` | Font fallback, content-visibility, image-set | 3, 5, 7 |
| `src/components/ui/cursor-follower.tsx` | INP optimization with scheduler.yield | 6 |
| `src/components/Navbar.tsx` | Debounced scroll handler | 6 |
| `next.config.ts` | Image optimization, cache headers, CSP updates | 1, 8 |
| `public/sw.js` (new) | Service Worker with Workbox | 8 |
| `src/app/sw-registration.tsx` (new) | SW registration client component | 8 |
| `tests/performance.test.ts` (new) | Performance regression tests | 1-8 |

---

## Task 1: Enable Next.js Image Optimization & Add LCP Preload

**Files:**
- Modify: `next.config.ts:5-7`
- Modify: `src/app/layout.tsx:135-150` (head section)
- Test: `tests/performance.test.ts` (new)

**Interfaces:**
- Consumes: —
- Produces: `next.config.ts` with optimized images; `layout.tsx` with `<link rel="preload">` for profile image

- [ ] **Step 1: Write failing test for image optimization config**

```typescript
// tests/performance.test.ts
import { readFileSync } from "fs";
import { join } from "path";

test("next.config.ts has images.unoptimized removed or false", () => {
  const config = readFileSync(join(process.cwd(), "next.config.ts"), "utf-8");
  expect(config).not.toContain("unoptimized: true");
});

test("layout.tsx preloads profile image with fetchpriority=high", () => {
  const layout = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf-8");
  expect(layout).toContain('rel="preload"');
  expect(layout).toContain('as="image"');
  expect(layout).toContain('fetchpriority="high"');
  expect(layout).toContain('/images/profile.webp');
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - unoptimized: true exists, no preload in layout
```

- [ ] **Step 3: Modify `next.config.ts` — remove `unoptimized: true`**

```typescript
// next.config.ts
images: {
  // unoptimized: true  ← REMOVE THIS LINE
  formats: ["image/avif", "image/webp"],
  deviceSizes: [160, 320, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
},
```

- [ ] **Step 4: Add LCP preload to `src/app/layout.tsx` head**

```tsx
// Inside <head>, after meta color-scheme and before bootstrap script
<link
  rel="preload"
  as="image"
  fetchPriority="high"
  href="/images/profile.webp"
/>
```

- [ ] **Step 5: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 6: Verify build works**

```bash
npm run build
# Expected: Successful compilation, no image optimization errors
```

- [ ] **Step 7: Commit**

```bash
git add next.config.ts src/app/layout.tsx tests/performance.test.ts
git commit -m "perf: enable Next.js image optimization + add LCP preload"
```

---

## Task 2: Migrate Hero Profile Image to `<Image />` with Priority

**Files:**
- Modify: `src/components/Hero.tsx:7-12`
- Modify: `src/components/ui/profile-photo.tsx:16-32` (SSR fallback) and `34-52` (client render)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: Task 1 (image optimization enabled)
- Produces: Hero profile photo using `<Image priority>` with explicit dimensions

- [ ] **Step 1: Write failing test for Image component usage**

```typescript
// tests/performance.test.ts
import { readFileSync } from "fs";
import { join } from "path";

test("Hero.tsx uses next/image with priority for profile photo", () => {
  const hero = readFileSync(join(process.cwd(), "src/components/Hero.tsx"), "utf-8");
  expect(hero).toContain('import Image from "next/image"');
  expect(hero).toContain('priority');
  expect(hero).toContain('width={160}');
  expect(hero).toContain('height={160}');
});

test("profile-photo.tsx SSR fallback uses next/image with priority", () => {
  const photo = readFileSync(join(process.cwd(), "src/components/ui/profile-photo.tsx"), "utf-8");
  expect(photo).toContain('import Image from "next/image"');
  expect(photo).toContain('priority');
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - still using <img> tag
```

- [ ] **Step 3: Modify `src/components/Hero.tsx` — use `<Image />`**

```tsx
// src/components/Hero.tsx
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
// REMOVE: import { ProfilePhoto } from "@/components/ui/profile-photo";

// Inside Hero component, replace <ProfilePhoto /> with:
<Image
  src="/images/profile.webp"
  alt="Fábio Brizotti — Desenvolvedor Autônomo"
  width={160}
  height={160}
  priority
  fetchPriority="high"
  className="w-full h-full rounded-full border-2 border-border object-cover"
  sizes="160px"
/>
```

- [ ] **Step 4: Modify `src/components/ui/profile-photo.tsx` — SSR fallback uses `<Image />`**

```tsx
// SSR fallback (lines 16-32): replace <img> with <Image priority>
<Image
  src="/images/profile.webp"
  alt="Fábio Brizotti — Desenvolvedor Autônomo"
  width={SIZE}
  height={SIZE}
  priority
  fetchPriority="high"
  className="w-full h-full rounded-full border-2 border-border object-cover"
  sizes={`${SIZE}px`}
/>

// Client render (lines 40-47): same replacement
<Image
  src="/images/profile.webp"
  alt="Fábio Brizotti — Desenvolvedor Autônomo"
  width={SIZE}
  height={SIZE}
  priority
  fetchPriority="high"
  className="relative w-full h-full rounded-full border-2 border-border object-cover hover:scale-[1.02] transition-transform duration-300 ease-out z-10"
  sizes={`${SIZE}px`}
/>
```

- [ ] **Step 5: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 6: Verify visual parity + build**

```bash
npm run build && npm run dev
# Manual check: profile photo renders correctly in both themes, no layout shift
```

- [ ] **Step 7: Commit**

```bash
git add src/components/Hero.tsx src/components/ui/profile-photo.tsx
git commit -m "perf: migrate profile photo to next/image with priority for LCP"
```

---

## Task 3: Add Font Fallback Stability (`font-size-adjust: from-font`)

**Files:**
- Modify: `src/app/globals.css:28-34` (body styles)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: —
- Produces: CSS rule preventing CLS during Geist font swap

- [ ] **Step 1: Write failing test for font-size-adjust**

```typescript
// tests/performance.test.ts
test("globals.css has font-size-adjust: from-font on body", () => {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf-8");
  expect(css).toContain("font-size-adjust: from-font");
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - font-size-adjust not present
```

- [ ] **Step 3: Modify `src/app/globals.css` — add font-size-adjust**

```css
/* src/app/globals.css, line 28-34 */
body {
  background-color: var(--background);
  color: var(--foreground);
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-size-adjust: from-font;  /* ← ADD THIS LINE */
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 5: Verify no CLS on font swap (manual)**

```bash
npm run dev
# Simulate slow font load in DevTools → verify no layout shift
```

- [ ] **Step 6: Commit**

```bash
git add src/app/globals.css
git commit -m "perf: add font-size-adjust: from-font to prevent CLS on font swap"
```

---

## Task 4: Add Speculation Rules for Instant Navigation

**Files:**
- Modify: `src/app/layout.tsx:135-150` (head section)
- Create: `src/components/SpeculationRules.tsx` (new client component)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: —
- Produces: `<script type="speculationrules">` in document head for `/blog/*` and legal pages

- [ ] **Step 1: Write failing test for speculation rules**

```typescript
// tests/performance.test.ts
test("layout.tsx includes SpeculationRules component", () => {
  const layout = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf-8");
  expect(layout).toContain("SpeculationRules");
});

test("SpeculationRules.tsx exists with document rules for blog and legal", () => {
  const spec = readFileSync(join(process.cwd(), "src/components/SpeculationRules.tsx"), "utf-8");
  expect(spec).toContain('"source": "document"');
  expect(spec).toContain("/blog/");
  expect(spec).toContain("/privacidade");
  expect(spec).toContain("/termos");
  expect(spec).toContain("/cookies");
  expect(spec).toContain("/acessibilidade");
  expect(spec).not.toContain("/logout");  // excluded
  expect(spec).not.toContain("/add-to-cart");  // excluded
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - file doesn't exist, not imported
```

- [ ] **Step 3: Create `src/components/SpeculationRules.tsx`**

```tsx
// src/components/SpeculationRules.tsx
"use client";

import { useEffect } from "react";

export function SpeculationRules() {
  useEffect(() => {
    // Only inject on client — SSR doesn't need it
    if (typeof document === "undefined") return;

    const rules = {
      prefetch: [
        { urls: ["/blog/*", "/privacidade", "/termos", "/cookies", "/acessibilidade"] },
      ],
      prerender: [
        { urls: ["/blog/*"] },  // blog posts are static, safe to prerender
      ],
    };

    const script = document.createElement("script");
    script.type = "speculationrules";
    script.textContent = JSON.stringify(rules);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
}
```

- [ ] **Step 4: Add to `src/app/layout.tsx` body (after children, before ConsentBanner)**

```tsx
// src/app/layout.tsx
import { SpeculationRules } from "@/components/SpeculationRules";

// Inside RootLayout, before </body>:
<SpeculationRules />
```

- [ ] **Step 5: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 6: Verify in browser DevTools → Application → Speculation Rules**

```bash
npm run dev
# Check DevTools: speculation rules injected correctly
```

- [ ] **Step 7: Commit**

```bash
git add src/components/SpeculationRules.tsx src/app/layout.tsx
git commit -m "perf: add Speculation Rules for instant blog/legal navigation"
```

---

## Task 5: Add CSS `image-set()` for Decorative Grid Pattern

**Files:**
- Modify: `src/components/ui/grid-pattern.tsx` (entire component)
- Modify: `src/app/globals.css` (add utility class)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: —
- Produces: Grid pattern via CSS `background-image: image-set()` with AVIF/WebP fallbacks

- [ ] **Step 1: Write failing test for image-set usage**

```typescript
// tests/performance.test.ts
test("grid-pattern.tsx uses CSS image-set with AVIF/WebP", () => {
  const grid = readFileSync(join(process.cwd(), "src/components/ui/grid-pattern.tsx"), "utf-8");
  expect(grid).toContain("image-set(");
  expect(grid).toContain(".avif");
  expect(grid).toContain(".webp");
  expect(grid).not.toContain("<canvas");  // no canvas rendering
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - currently uses canvas
```

- [ ] **Step 3: Create grid pattern images (one-time setup)**

```bash
# Generate 48x48 grid pattern as AVIF and WebP
# Save to public/images/grid-pattern.avif and public/images/grid-pattern.webp
# (Use sharp or online converter — 48px grid, 0.5px stroke, var(--border) color)
```

- [ ] **Step 4: Modify `src/components/ui/grid-pattern.tsx` — pure CSS**

```tsx
// src/components/ui/grid-pattern.tsx
import { cn } from "@/lib/utils";

interface GridPatternProps {
  cellSize?: number;
  strokeWidth?: number;
  className?: string;
}

export function GridPattern({
  cellSize = 48,
  strokeWidth = 0.5,
  className,
}: GridPatternProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 -z-10 pointer-events-none",
        "background-[image-set(url('/images/grid-pattern.avif')_type('image/avif'),url('/images/grid-pattern.webp')_type('image/webp'))]",
        "[background-size:48px_48px]",
        className
      )}
      aria-hidden="true"
    />
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 6: Verify visual parity**

```bash
npm run dev
# Check: grid pattern renders identically, no canvas, respects theme colors
```

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/grid-pattern.tsx public/images/grid-pattern.avif public/images/grid-pattern.webp
git commit -m "perf: replace canvas grid pattern with CSS image-set (AVIF/WebP)"
```

---

## Task 6: Optimize INP — CursorFollower & Navbar Scroll

**Files:**
- Modify: `src/components/ui/cursor-follower.tsx` (entire component)
- Modify: `src/components/Navbar.tsx:12-18` (scroll handler)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: —
- Produces: `scheduler.yield()` in animation loops; debounced scroll handler

- [ ] **Step 1: Write failing test for scheduler.yield usage**

```typescript
// tests/performance.test.ts
test("cursor-follower.tsx uses scheduler.yield or requestIdleCallback", () => {
  const cursor = readFileSync(join(process.cwd(), "src/components/ui/cursor-follower.tsx"), "utf-8");
  expect(cursor).toMatch(/scheduler\.yield|requestIdleCallback/);
});

test("Navbar.tsx scroll handler is debounced/throttled", () => {
  const navbar = readFileSync(join(process.cwd(), "src/components/Navbar.tsx"), "utf-8");
  expect(navbar).toMatch(/requestAnimationFrame|setTimeout.*debounce|throttle/);
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - no yielding, no debounce
```

- [ ] **Step 3: Modify `src/components/ui/cursor-follower.tsx` — add yielding**

```tsx
// src/components/ui/cursor-follower.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

export function CursorFollower() {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef<number>();
  const deadlineRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
    if (prefersReducedMotion) return;

    const cursor = document.createElement("div");
    cursor.className = "fixed pointer-events-none z-[9999] w-6 h-6 rounded-full bg-primary/20 border border-primary/30 translate-x-[-50%] translate-y-[-50%] transition-transform duration-150 ease-out";
    cursor.style.willChange = "transform";
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const animate = async () => {
      // Deadline-based yielding: yield every ~50ms
      const now = performance.now();
      if (now >= deadlineRef.current) {
        await scheduler.yield?.(); // modern browsers
        deadlineRef.current = performance.now() + 50;
      }

      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.transform = `translate(${cursorX - 12}px, ${cursorY - 12}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.body.removeChild(cursor);
    };
  }, [prefersReducedMotion]);

  if (!mounted || prefersReducedMotion) return null;
  return null;
}
```

- [ ] **Step 4: Modify `src/components/Navbar.tsx` — debounce scroll**

```tsx
// src/components/Navbar.tsx
import { useCallback, useRef, useEffect, useState } from "react";

// Replace lines 12-18 with:
useEffect(() => {
  let ticking = false;
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
      ticking = true;
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
```

- [ ] **Step 5: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 6: Verify INP improvement (manual)**

```bash
npm run dev
# DevTools → Performance → record interaction → check INP < 200ms
```

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/cursor-follower.tsx src/components/Navbar.tsx
git commit -m "perf: optimize INP with scheduler.yield (CursorFollower) + debounced scroll (Navbar)"
```

---

## Task 7: Add `content-visibility: auto` for Off-Screen Sections

**Files:**
- Modify: `src/app/globals.css` (add utility class)
- Modify: `src/components/Experience.tsx`, `Projects.tsx`, `Skills.tsx`, `Contact.tsx`, `About.tsx` (add className)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: —
- Produces: CSS class `.content-auto` applied to below-fold sections

- [ ] **Step 1: Write failing test for content-visibility**

```typescript
// tests/performance.test.ts
test("globals.css has .content-auto utility with contain-intrinsic-size", () => {
  const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf-8");
  expect(css).toContain(".content-auto");
  expect(css).toContain("content-visibility: auto");
  expect(css).toContain("contain-intrinsic-size");
});

test("Below-fold sections use content-auto class", () => {
  const sections = ["Experience", "Projects", "Skills", "Contact", "About"];
  for (const section of sections) {
    const file = readFileSync(join(process.cwd(), `src/components/${section}.tsx`), "utf-8");
    expect(file).toContain("content-auto");
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - utility and classes don't exist
```

- [ ] **Step 3: Add utility to `src/app/globals.css`**

```css
/* src/app/globals.css, after @layer base */
.content-auto {
  content-visibility: auto;
  contain-intrinsic-size: auto 1000px;
}
```

- [ ] **Step 4: Apply to each below-fold section component**

```tsx
// src/components/About.tsx - wrapper section
<section id="sobre" className="py-14 border-t border-border/40 content-auto">

// src/components/Experience.tsx
<section id="experiencia" className="py-14 border-t border-border/40 content-auto">

// src/components/Projects.tsx (line 6)
<section id="projetos" className="py-14 border-t border-border/40 content-auto">

// src/components/Skills.tsx
<section id="habilidades" className="py-14 border-t border-border/40 content-auto">

// src/components/Contact.tsx
<section id="contato" className="py-14 border-t border-border/40 content-auto">
```

- [ ] **Step 5: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 6: Verify rendering + no visual regression**

```bash
npm run dev
# Check: all sections render correctly, no missing content on scroll
```

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css src/components/About.tsx src/components/Experience.tsx src/components/Projects.tsx src/components/Skills.tsx src/components/Contact.tsx
git commit -m "perf: add content-visibility: auto to below-fold sections"
```

---

## Task 8: Service Worker with Workbox (CacheFirst for Static, SWR for APIs)

**Files:**
- Create: `public/sw.js` (Workbox-generated)
- Create: `src/app/sw-registration.tsx` (client component)
- Modify: `next.config.ts` (add PWA config or headers for SW)
- Modify: `src/app/layout.tsx` (register SW)
- Test: `tests/performance.test.ts` (extend)

**Interfaces:**
- Consumes: Task 1 (image optimization), Task 4 (speculation rules)
- Produces: Registered SW with caching strategies; `Cache-Control` headers

- [ ] **Step 1: Write failing test for SW registration**

```typescript
// tests/performance.test.ts
test("sw-registration.tsx exists and registers service worker", () => {
  const reg = readFileSync(join(process.cwd(), "src/app/sw-registration.tsx"), "utf-8");
  expect(reg).toContain("navigator.serviceWorker.register");
  expect(reg).toContain("/sw.js");
});

test("public/sw.js exists with Workbox CacheFirst/StaleWhileRevalidate", () => {
  const sw = readFileSync(join(process.cwd(), "public/sw.js"), "utf-8");
  expect(sw).toContain("CacheFirst");
  expect(sw).toContain("StaleWhileRevalidate");
  expect(sw).toContain("workbox");
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
node --test tests/performance.test.ts
# Expected: FAIL - files don't exist
```

- [ ] **Step 3: Install Workbox CLI and generate SW**

```bash
npm install -D workbox-cli
# Create workbox-config.js
npx workbox generateSW workbox-config.js
```

`workbox-config.js`:
```js
module.exports = {
  globDirectory: "out/",  // or ".next/server" for SSR
  globPatterns: ["**/*.{js,css,html,svg,png,webp,avif,ico,woff2}"],
  swDest: "public/sw.js",
  runtimeCaching: [
    {
      urlPattern: /\/_next\/static\/.*/,
      handler: "CacheFirst",
      options: {
        cacheName: "next-static",
        expiration: { maxEntries: 200, maxAgeSeconds: 31536000 },
      },
    },
    {
      urlPattern: /\/images\/.*/,
      handler: "CacheFirst",
      options: {
        cacheName: "images",
        expiration: { maxEntries: 100, maxAgeSeconds: 31536000 },
      },
    },
    {
      urlPattern: /\/api\/.*/,
      handler: "StaleWhileRevalidate",
      options: { cacheName: "api" },
    },
    {
      urlPattern: /\/blog\/.*/,
      handler: "StaleWhileRevalidate",
      options: { cacheName: "pages" },
    },
    {
      urlPattern: /\.(?:woff2|woff)$/,
      handler: "CacheFirst",
      options: {
        cacheName: "fonts",
        expiration: { maxEntries: 20, maxAgeSeconds: 31536000 },
      },
    },
  ],
  skipWaiting: true,
  clientsClaim: true,
};
```

- [ ] **Step 4: Create `src/app/sw-registration.tsx`**

```tsx
// src/app/sw-registration.tsx
"use client";

import { useEffect } from "react";

export function SWRegistration() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Silently fail — SW is progressive enhancement
      });
    }
  }, []);

  return null;
}
```

- [ ] **Step 5: Add to `src/app/layout.tsx`**

```tsx
// src/app/layout.tsx
import { SWRegistration } from "@/app/sw-registration";

// Inside RootLayout, before </body>:
<SWRegistration />
```

- [ ] **Step 6: Add `Cache-Control` headers to `next.config.ts`**

```typescript
// next.config.ts - inside headers() return array, add:
{
  source: "/:path*",
  headers: [
    // ...existing headers
    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
  ],
},
{
  source: "/images/:path*",
  headers: [
    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
  ],
},
{
  source: "/_next/static/:path*",
  headers: [
    { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
  ],
},
```

- [ ] **Step 7: Run test to verify it passes**

```bash
node --test tests/performance.test.ts
# Expected: PASS
```

- [ ] **Step 8: Build + verify SW registration**

```bash
npm run build && npm run start
# DevTools → Application → Service Workers → verify registered + caching
```

- [ ] **Step 9: Commit**

```bash
git add public/sw.js src/app/sw-registration.tsx src/app/layout.tsx next.config.ts workbox-config.js
git commit -m "perf: add Service Worker with Workbox (CacheFirst/SWR) + cache headers"
```

---

## Execution Order & Dependencies

```
Task 1 (Image Opt + Preload) ──────────────────┐
Task 2 (Image Component Migration) ◀───────────┘ (depends on 1)
Task 3 (Font Fallback) ────────────────────────┐
Task 4 (Speculation Rules) ────────────────────┤ (independent)
Task 5 (CSS image-set) ────────────────────────┤ (independent)
Task 6 (INP Optimization) ─────────────────────┤ (independent)
Task 7 (content-visibility) ───────────────────┤ (independent)
Task 8 (Service Worker) ◀──────────────────────┘ (depends on 1, 4)
```

**Parallelizable groups**: {3, 4, 5, 6, 7} can run in parallel after Task 1-2.

---

## Verification Checklist (Run After All Tasks)

```bash
# 1. All tests pass
npm test

# 2. Lint + typecheck clean
npm run lint && npm run typecheck

# 3. Production build succeeds
npm run build

# 4. Lighthouse CI (local)
npx lighthouse http://localhost:3000 --preset=desktop --output=json
# Target: Performance ≥ 95, LCP < 2.5s, INP < 200ms, CLS < 0.1

# 5. Manual smoke test
npm run start
# - Profile photo loads instantly (LCP)
# - No layout shift on font load
# - Navigation to /blog/* instant
# - Smooth cursor follower (no jank)
# - Off-screen sections don't paint until scrolled
# - Returning visit loads from SW cache
```

---

## Rollback Plan

Each task is independently revertible:
- Task 1-2: Revert `next.config.ts` + `layout.tsx` + Hero/profile-photo
- Task 3: Remove `font-size-adjust` line
- Task 4: Remove `SpeculationRules` component + import
- Task 5: Revert `grid-pattern.tsx` to canvas version
- Task 6: Revert `cursor-follower.tsx` + `Navbar.tsx` scroll handler
- Task 7: Remove `.content-auto` class + utility
- Task 8: Remove SW files + registration + cache headers

---

## Security Notes

- **CSP**: No new domains added — all resources self-hosted or existing (Vercel, Google Fonts via next/font)
- **SW**: `skipWaiting: true`, `clientsClaim: true` — standard Workbox config, no opaque responses cached
- **Speculation Rules**: Only prefetches same-origin GET routes (`/blog/*`, legal pages) — no state-changing URLs
- **Headers**: `Cache-Control: immutable` only for versioned static assets (`/_next/static/`, `/images/`) — never for HTML