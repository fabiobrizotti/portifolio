# Portfolio Design Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the portfolio with modern design enhancements: system-aware light/dark theme (light default), subtle grid pattern background, mouse cursor follower effect, and profile photo integration — all following modern-web-guidance best practices and design-taste-frontend standards for a software/tech portfolio.

**Architecture:** The portfolio is a Next.js 15 App Router project with Tailwind CSS. We'll enhance the existing design system in globals.css with light/dark tokens using `light-dark()` and `color-scheme`, add a GridPattern component for the background, add a CursorFollower component respecting `prefers-reduced-motion`, and integrate the profile photo in the Hero section. All components follow the existing shadcn/ui + Radix patterns.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Radix UI, Lucide React

**Spec:** This plan implements the user's request for portfolio design updates following @modern-web-guidance, @design-taste-frontend, and @ui-design-system skills.

## Global Constraints

- **Light theme default** with system preference support (respects `prefers-color-scheme`)
- **WCAG AA contrast** for all text and UI elements in both themes
- **Respect `prefers-reduced-motion`** — disable cursor follower animation when reduced motion is preferred
- **No violet/lavender** in design (design-taste-frontend rule)
- **Equal left/right content edges** — all sections centered with max-width container
- **One section per screen** at 1440x900 — Hero fills first screen
- **Real photographs** where they fit (profile photo in Hero)
- **Hover micro-animations** — buttons lift, cards elevate, underlines draw (2.5-4s loops)
- **SSR-safe** — all client components properly guarded
- **Semantic HTML** — proper heading hierarchy, landmarks, alt text
- **Portuguese (pt-BR)** content language

## Review Focus

1. **Theme flash (FOUC)** — System preference must apply before first paint; inline script in `<head>` sets initial `color-scheme` meta from localStorage
2. **Reduced motion ignored** — Cursor follower must completely disable (not just slow down) when `prefers-reduced-motion: reduce`
3. **Contrast failures in light mode** — Dark-mode tokens (zinc-900, etc.) must not bleed into light theme; all tokens must use `light-dark()` or media queries
4. **Grid pattern performance** — SVG pattern must not cause layout shift or excessive repaints; use `will-change` sparingly
5. **Profile photo accessibility** — Must have descriptive alt text, proper loading, and fallback

---

### Task 1: Update Design Tokens for Light/Dark Theme Support

**Files:**
- Modify: `src/app/globals.css:1-152`
- Modify: `src/app/layout.tsx:1-133`

**Interfaces:**
- Consumes: Existing CSS custom properties (--background, --foreground, etc.)
- Produces: Updated token system using `light-dark()` with proper fallbacks; `color-scheme: light dark` on `:root`; meta tag for FOUC prevention

- [ ] **Step 1: Add color-scheme meta tag and inline FOUC prevention script in layout.tsx**

```tsx
// In <head> before any other content
<meta name="color-scheme" content="light dark" />
<script dangerouslySetInnerHTML={{
  __html: `document.querySelector('meta[name="color-scheme"]').content = localStorage.getItem("color-scheme") ?? "light dark";`
}} />
```

- [ ] **Step 2: Rewrite globals.css :root and .dark with light-dark() tokens**

Replace the current token system with `light-dark()` based tokens that:
- Default to light theme (white background, dark text)
- Switch to dark theme when `prefers-color-scheme: dark` OR when `color-scheme: dark` is set via toggle
- Include proper fallbacks using `@media (prefers-color-scheme: dark)` for browsers without `light-dark()` support
- Keep the existing semantic tokens (--card, --primary, --muted, etc.) but make them adaptive

- [ ] **Step 3: Add scrollbar-color and accent-color with light-dark()**

```css
:root {
  --scrollbar-track: light-dark(#f1f1f1, #1a1a1a);
  --scrollbar-thumb: light-dark(#c1c1c1, #4a4a4a);
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
  accent-color: light-dark(oklch(0.205 0 0), oklch(0.922 0 0));
}
@supports not (scrollbar-color: auto) {
  /* WebKit fallback */
}
```

- [ ] **Step 4: Verify no FOUC and theme respects system preference**

Run: `npm run dev` and test in browser with system light/dark toggle

---

### Task 2: Create GridPattern Background Component

**Files:**
- Create: `src/components/ui/grid-pattern.tsx`
- Modify: `src/app/page.tsx` (add GridPattern to background)

**Interfaces:**
- Consumes: None (self-contained)
- Produces: `<GridPattern />` component with configurable cell size, opacity, and mask

- [ ] **Step 1: Create GridPattern component based on 21st.dev pattern**

```tsx
// Adapted from 21st.dev grid-pattern (id: 680)
'use client';
import { useId } from 'react';
import { cn } from '@/lib/utils';

interface GridPatternProps {
  className?: string;
  cellSize?: number;
  strokeWidth?: number;
  strokeColor?: string;
  maskSize?: number;
}

export function GridPattern({ 
  className, 
  cellSize = 40, 
  strokeWidth = 0.5,
  strokeColor = 'currentColor',
  maskSize = 600 
}: GridPatternProps) {
  const id = useId();
  // SVG pattern with radial gradient mask for subtle fade
}
```

- [ ] **Step 2: Add GridPattern to page.tsx background layer**

Place it behind main content, fixed position, with subtle opacity (5-10%) and radial mask centered on viewport

- [ ] **Step 3: Ensure respects prefers-reduced-motion (static by default)**

No animation on the grid pattern — it's a static decorative background

- [ ] **Step 4: Verify at 1440, 1024, 768, 390 widths**

Run: `npm run dev` and check visual at all breakpoints

---

### Task 3: Create CursorFollower Component

**Files:**
- Create: `src/components/ui/cursor-follower.tsx`
- Modify: `src/app/page.tsx` (add CursorFollower)

**Interfaces:**
- Consumes: None (self-contained client component)
- Produces: `<CursorFollower />` component with smooth follower dot and hover expansion

- [ ] **Step 1: Create CursorFollower component based on 21st.dev pattern**

```tsx
// Adapted from 21st.dev cursor-follower (id: 2883)
'use client';
import { useEffect, useRef, useState } from 'react';

export function CursorFollower() {
  // Smooth lerp animation with requestAnimationFrame
  // Expands on hover over interactive elements (a, button, etc.)
  // Returns null on server / when prefers-reduced-motion: reduce
}
```

- [ ] **Step 2: Implement reduced-motion guard**

```tsx
const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion) return null; // Completely disable
```

- [ ] **Step 3: Use theme-aware colors (light-dark via CSS variables)**

Inner dot: `var(--cursor-dot-color)` / Border: `var(--cursor-border-color)`

- [ ] **Step 4: Add to page.tsx and verify smooth 60fps performance**

Run: `npm run dev` and test cursor movement, hover on links/buttons

---

### Task 4: Integrate Profile Photo in Hero Section

**Files:**
- Modify: `src/components/Hero.tsx`
- Create: `public/images/profile.webp` (optimized from source)

**Interfaces:**
- Consumes: Profile photo file
- Produces: Updated Hero with photo alongside text

- [ ] **Step 1: Copy and optimize profile photo**

```bash
cp /home/brizotti/Downloads/Perfil.webp public/images/profile.webp
# Optionally generate additional sizes with sharp/next/image
```

- [ ] **Step 2: Update Hero.tsx to include profile photo**

Layout: Photo on left (circular, ~120px), text content on right — stacked on mobile, side-by-side on md+
Photo gets subtle hover zoom (1.02-1.03) per design-taste-frontend rule 5

- [ ] **Step 3: Add proper alt text and loading**

```tsx
<img 
  src="/images/profile.webp" 
  alt="Fábio Brizotti — Desenvolvedor Autônomo" 
  loading="eager" 
  width={120} 
  height={120}
  className="rounded-full border-2 border-zinc-700 hover:scale-[1.02] transition-transform duration-300"
/>
```

- [ ] **Step 4: Verify Hero still fills first screen at all breakpoints**

Run: `npm run dev` and check 1440, 1024, 768, 390

---

### Task 5: Polish and Verify Complete Implementation

**Files:**
- Modify: Various (cleanup, adjustments)
- Test: Manual verification at all breakpoints

**Interfaces:**
- Consumes: All previous tasks
- Produces: Production-ready portfolio

- [ ] **Step 1: Run accessibility audit**

```bash
npx -y @axe-core/cli http://localhost:3000
```
Check: contrast, heading order, landmarks, alt text, focus indicators

- [ ] **Step 2: Verify reduced-motion behavior**

Toggle OS "Reduce motion" setting → cursor follower disappears, grid static, all transitions respect preference

- [ ] **Step 3: Verify theme switching**

Toggle OS light/dark → site adapts instantly, no FOUC, scrollbars/form controls match theme

- [ ] **Step 4: Performance check**

```bash
npm run build && npm run start
```
Lighthouse: Performance > 90, Accessibility > 95, Best Practices > 90

- [ ] **Step 5: Cross-browser visual verification**

Test in Chrome, Firefox, Safari (via BrowserStack or local): grid pattern, cursor follower, theme, photo

---

## Dependencies

- Task 1 (Theme Tokens) must complete before Task 3 (CursorFollower uses theme colors)
- Task 2 (GridPattern) and Task 3 (CursorFollower) can run in parallel
- Task 4 (Profile Photo) depends on Task 1 for proper border colors in both themes
- Task 5 requires all previous tasks complete

## Risks

| Risk | Mitigation |
|------|------------|
| FOUC on theme load | Inline script in `<head>` sets meta before paint; `color-scheme` on `:root` |
| Cursor follower jank | Use `transform` + `requestAnimationFrame`; `will-change: transform` on follower elements |
| Grid pattern repaints | Static SVG pattern, no animation; fixed position, no layout impact |
| Profile photo CLS | Explicit width/height, `loading="eager"` for above-fold image |
| light-dark() browser support | Fallback `@media (prefers-color-scheme: dark)` for older browsers |

## Verification

- [ ] Unit tests pass (if any added)
- [ ] Integration test: Theme persists across page navigation
- [ ] Manual verification: All checklist items in Review Focus pass
- [ ] Lighthouse CI: Performance > 90, Accessibility > 95
- [ ] Cross-browser: Chrome, Firefox, Safari visual parity