# AGENTS.md

> **System prompt for AI agents working on this portfolio.** This file inventories ALL available tools, MCPs, and capabilities so you know exactly what you can use for coding, review, analysis, and debugging.

---

## 📦 Project Stack

- **Framework**: Next.js 15 (App Router)
- **Runtime**: React 19, TypeScript 5 (strict)
- **Styling**: Tailwind CSS 3.4 (semantic tokens via `color-mix`)
- **Package Manager**: **npm only** (`package-lock.json` committed)
- **Testing**: `node:test` (no Jest, no Vitest)
- **Linting**: ESLint (Next.js config)
- **Build Target**: Vercel (static export compatible)

---

## 🛠️ Available Tools Inventory

### Native Tools (always available)
| Tool | Purpose | When to Use |
|------|---------|-------------|
| `read` | Read files/directories | Exploring codebase, reading configs |
| `write` | Create/overwrite files | New components, configs, docs |
| `edit` | Precise text replacements | Fixing bugs, refactoring, updating values |
| `glob` | Find files by pattern | Locating components, tests, configs |
| `grep` | Search file contents | Finding usages, patterns, TODO comments |
| `shell` | Run shell commands | Build, test, lint, dev server, git |
| `webfetch` | Fetch HTTP/HTTPS content | API docs, specs, external resources |
| `websearch` | Web search | Current info, best practices, debugging |
| `skill` | Load specialized skills | Domain-specific workflows (see Skills section) |
| `subagent` | Spawn background agents | Parallel exploration, research, heavy tasks |
| `compress` | Summarize conversation | Context management when window fills |
| `question` | Ask user for clarification | Ambiguous requirements, decisions |

---

### MCP Servers (Code Mode — call via `execute` → `tools["namespace"]["tool"]`)

#### **21st** (51 tools) — UI References & Component Generation
- `search` — Find UI components, sections, patterns by query
- `get_component` — Fetch installable React/shadcn component code
- `search_picker` — Interactive gallery for user selection
- `get_inspiration` — Design references from project's `.21st/design.json`
- **Use for**: Landing pages, dashboards, forms, pricing, heroes, any UI work
- **Workflow**: Search → inspect thumbnail → `get_component` → adapt to project tokens

#### **chrome-devtools** (37 tools) — Browser Automation & Debugging
- `cdp_attach` / `cdp_detach` — Connect to Chrome DevTools Protocol
- `cdp_navigate`, `cdp_click`, `cdp_type`, `cdp_evaluate` — Page interaction
- `cdp_network_request`, `cdp_console_log` — Network/console monitoring
- `cdp_screenshot`, `cdp_pdf` — Visual capture
- **Use for**: E2E testing, performance profiling, visual regression, auth flows

#### **context7** (2 tools) — Library Documentation
- `resolve-library-id` — Map library name to Context7 ID
- `get-library-docs` — Fetch current docs, API refs, examples
- **MANDATORY**: Call BEFORE writing code using any library (React, Next.js, Tailwind, Prisma, etc.)
- **Skip for**: Core language syntax, your own code, pasted docs

#### **docker** (19 tools) — Container Operations
- `docker_build`, `docker_run`, `docker_compose_up/down`
- `docker_logs`, `docker_exec`, `docker_ps`, `docker_images`
- **Use for**: Local dev environments, testing builds, service simulation

#### **exa** (2 tools) — Web Search (AI-optimized)
- `search` — Neural search with summaries
- `deep_researcher` — Multi-step research with citations
- **Use for**: Current best practices, API changes, competitor analysis

#### **figma** (54 tools) — Design ↔ Code Bridge
- **Read**: `get_design_context`, `get_screenshot`, `get_metadata`, `get_figjam`
- **Write**: `use_figma`, `generate_figma_design`, `create_new_file`, `upload_assets`
- **Code Connect**: `get_code_connect_map`, `add_code_connect_map`
- **Diagrams**: `generate_diagram`
- **MANDATORY Skills**: Load `figma-design-to-code` before `get_design_context`; load `figma-use` before `use_figma`
- **Use for**: Design-to-code, code-to-design, design systems, diagrams

#### **filesystem** (16 tools) — Extended File Ops
- `read_file`, `write_file`, `list_dir`, `glob`, `grep`
- `create_dir`, `move_file`, `copy_file`, `delete_file`
- **Use for**: Bulk operations, workspace manipulation outside cwd

#### **generate_image** / **generate_video** (1 each) — AI Media
- `generate_image` — Create images from prompts
- `generate_video` — Create video from prompts
- **Use for**: Placeholder assets, OG images, demo content

#### **github** (26 tools) — GitHub API
- `create_issue`, `create_pr`, `get_pr`, `list_prs`, `merge_pr`
- `get_file`, `create_file`, `update_file`, `delete_file`
- `search_code`, `search_repos`, `search_issues`
- `create_workflow`, `run_workflow`, `get_workflow_run`
- **Use for**: PR automation, issue triage, repo management, CI/CD

#### **memory** (9 tools) — Persistent Knowledge
- `store_memory`, `retrieve_memory`, `search_memory`
- `delete_memory`, `list_memories`
- **Use for**: Cross-session context, user preferences, project facts

#### **obsidian** (18 tools) — Knowledge Base
- `read_note`, `write_note`, `search_notes`, `list_vault`
- `create_daily_note`, `link_notes`
- **Use for**: Personal knowledge management, research notes

#### **opencode** (10 tools) — OpenCode Self-Management
- `session.move`, `worktree_create`, `worktree_list`, `worktree_remove`
- **Use for**: Managing OpenCode sessions, parallel worktrees

#### **playwright** (25 tools) — E2E Testing
- `browser_install`, `browser_launch`, `page_goto`
- `page_click`, `page_fill`, `page_screenshot`, `page_pdf`
- `page_evaluate`, `page_wait_for_selector`
- `test_run`, `test_generate`, `visual_regression`
- **Use for**: E2E tests, visual regression, auth flows, PDF generation

#### **sequential-thinking** (1 tool) — Structured Reasoning
- `sequential_thinking` — Step-by-step problem decomposition
- **Use for**: Complex debugging, architecture decisions, multi-step planning

#### **shadcn** (7 tools) — shadcn/ui Components
- `get_component`, `list_components`, `get_block`
- `get_theme`, `install_component`
- **Use for**: Adding shadcn/ui components with proper theming

---

### Specialized Skills (load via `skill` tool)

| Skill | Domain | Trigger |
|-------|--------|---------|
| `a11y-audit` | WCAG/accessibility | Auditing templates, contrast checks |
| `api-design-reviewer` | REST/OpenAPI | Designing/reviewing APIs |
| `bug-diagnosis` | Root cause analysis | Hard bugs, intermittent failures |
| `code-review` / `code-reviewer` | PR review | Reviewing changes, PR prep |
| `database-designer` / `database-schema-designer` | SQL schema | Reviewing DDL, designing schemas |
| `design-auditor` / `interface-refinement` | UI quality | Auditing UI, fixing generic patterns |
| `figma-design-to-code` / `figma-use` / `figma-generate-design` | Figma ↔ Code | Design implementation, sync |
| `modern-web-guidance` | Web APIs | **MANDATORY first** for HTML/CSS/JS tasks |
| `performance-profiler` | Node/Python/Go perf | Slow endpoints, memory leaks, bundles |
| `security-audit` | Source code security | Vulnerability scanning, pen testing |
| `senior-frontend` / `senior-backend` / `senior-fullstack` | Code quality | Scaffolding, reviewing, architecture |
| `spec-driven-workflow` | Spec → Code | Greenfield features, executable specs |
| `systematic-debugging` | Debug methodology | **Use first** for any bug/failure |
| `tdd` / `tdd-guide` | Test-driven dev | Building features test-first |
| `verification-before-completion` | Quality gate | **Use before** claiming done |

> **Full skill list**: 200+ skills available. Run `skill` with `find-skills` to discover more.

---

## 🎯 Tool Selection Guide

### For Coding Tasks
| Task | Primary Tools | Supporting |
|------|---------------|------------|
| New component | `write`, `edit`, `senior-frontend`, `shadcn` | `modern-web-guidance`, `context7` |
| Bug fix | `systematic-debugging`, `bug-diagnosis`, `edit` | `chrome-devtools`, `performance-profiler` |
| Refactor | `codebase-design`, `deep-module-design`, `edit` | `senior-frontend`, `verification-before-completion` |
| API design | `api-design-reviewer`, `senior-backend` | `context7`, `spec-driven-workflow` |
| Database change | `database-designer`, `database-schema-designer` | `sql-database-assistant` |

### For Analysis & Review
| Task | Primary Tools | Supporting |
|------|---------------|------------|
| Code review | `code-review`, `pr-review-expert` | `grep`, `glob`, `read` |
| Performance audit | `performance-profiler`, `chrome-devtools` | `snowflake-development` (if SQL) |
| Security audit | `security-audit`, `senior-secops` | `infrastructure-compliance-auditor` |
| Accessibility | `a11y-audit`, `design-auditor` | `chrome-devtools` (axe) |
| Architecture | `senior-architect`, `codebase-design` | `graphify` (mental map) |

### For Design & UI
| Task | Primary Tools | Supporting |
|------|---------------|------------|
| Design → Code | `figma-design-to-code`, `get_design_context` | `figma-use`, `modern-web-guidance` |
| Code → Figma | `figma-generate-design`, `use_figma` | `search_design_system` |
| UI components | `21st` search, `shadcn` | `design-taste-frontend`, `ui-design-system` |
| Diagrams | `figma-generate-diagram`, `generate_diagram` | `sequential-thinking` |

### For Research & Documentation
| Task | Primary Tools | Supporting |
|------|---------------|------------|
| Library docs | `context7` (MANDATORY) | `websearch`, `exa` |
| Web research | `exa`, `websearch` | `research` skill |
| Codebase exploration | `subagent` (explore), `graphify` | `grep`, `glob` |
| Write docs | `md-document`, `content-production` | `doc-drift-detector` |

---

## 📋 Project-Specific Conventions

### Commands (run from repo root)
```bash
npm install          # Install deps
npm run dev          # Dev server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run typecheck    # TypeScript strict check
npm test             # All tests (node:test)
node --test tests/theme-tokens.test.ts  # Single test file
npm run indexnow     # Search engine ping
```
> **Rule**: Run `lint`, `typecheck`, and `test` for files you touched before marking done.

### Code Style (enforced beyond linter)
- **Named exports only** — default exports only in `page.tsx`, `layout.tsx`, `route.ts`, single-export entry points
- **Server Components by default** — `'use client'` only for hooks, events, browser APIs
- **Fetch in Server Components** — pass data as props; never fetch in Client Components
- **Semantic tokens only** — `bg-background`, `text-foreground`, `bg-card`, `border-border` — **no hardcoded hex, `white`, `black`, `zinc-*`, `emerald-*`, `cyan-*`, `amber-*`, `violet-*`, `purple-*`, `dark:`/`light:` utilities**
- **Class composition**: `cn()` utility from `src/lib/utils.ts`
- **Code blocks**: `font-mono` with `code-background` / `code-foreground`
- **A11y**: `focus-visible` rings use `ring-ring/50`; skip links; reduced-motion respected

### Architecture Boundaries
```
src/app/           → may import from components/, lib/, data/, hooks/
src/components/    → may import from lib/, data/
src/lib/           → MUST NEVER import from app/, components/
src/data/          → Static content only (no imports from app/components/lib)
src/hooks/         → Client hooks only
tests/             → node:test suite
```

### Theme System (Single Source of Truth)
- **Storage key**: exactly `"color-scheme"` — values: `"light"` | `"dark"` only (`"system"` removes entry)
- **Authority**: `color-scheme` meta tag only — no `data-theme`, no `next-themes`
- **FOUC prevention**: Inline `THEME_BOOTSTRAP_SCRIPT` in `layout.tsx` runs before paint
- **Tokens**: `globals.css` uses `light-dark()` with `@supports not (color: light-dark())` fallback keyed to meta tag `content="light"|"dark"`
- **Tailwind opacity**: `color-mix(in srgb, var(--token) calc(<alpha-value> * 100%), transparent)`
- **Static assets** (`opengraph-image.tsx`, `apple-icon.tsx`, `icon.tsx`) use `BRAND_COLORS` from `brand-palette.ts` — **never respond to theme**

---

## ✅⚠️🚫 Boundaries (Decision Gates)

### ✅ Always Do
- Use semantic tokens (`bg-card`, `text-muted-foreground`, etc.)
- Write tests for new token-dependent components
- Run `npm test` after any CSS/token changes
- Load `context7` before using any library API
- Load `modern-web-guidance` before HTML/CSS/JS tasks
- Load specialized skill before domain task (see table above)

### ⚠️ Ask First
- Adding new dependencies
- Changing CI/CD (`.github/workflows/`, `vercel.json`)
- Modifying `globals.css` primitive palette
- Touching `tailwind.config.ts` color mappings
- Editing theme bootstrap script or meta tag

### 🚫 Never Do
- Commit `.env*` or secrets
- Hardcode colors in components
- Use `dark:`/`light:` for theme logic (breaks manual override)
- Add `next-themes` or any theme provider
- Remove `color-scheme` meta tag or bootstrap script
- Edit `node_modules/`
- Persist `"system"` in localStorage (only explicit `light`/`dark` stored)

---

## 🧪 Testing

```bash
# All tests
npm test

# Single file
node --test tests/theme-tokens.test.ts

# Test files (4 total)
tests/theme-tokens.test.ts        # Token config, contrast, no fixed colors, fallback
tests/theme-preference.test.ts    # parseTheme, storedValueForTheme, bootstrap script
tests/no-hardcoded-ui-colors.test.ts  # Scans src/**/*.tsx for forbidden colors
tests/brand-assets.test.ts        # Verifies static assets use BRAND_COLORS only
```

---

## 📁 Key Files Reference

| File | Purpose |
|------|---------|
| `src/app/globals.css` | Complete primitive palette + semantic tokens (`light-dark`), fallback, utilities |
| `tailwind.config.ts` | Maps Tailwind colors to semantic tokens via `color-mix` |
| `src/lib/theme.ts` | Theme helpers + `THEME_BOOTSTRAP_SCRIPT` |
| `src/lib/brand-palette.ts` | Static brand colors for icons/OG/`themeColor` |
| `src/app/layout.tsx` | Root layout, metadata, bootstrap script, JSON-LD, `ConsentBanner` |
| `src/data/portfolioData.ts` | All portfolio content (personal, skills, projects, experiences) |
| `src/data/legal.ts` | Controller/site config for legal pages (LGPD) |
| `vercel.json` | Framework hint for Vercel |
| `tests/*.test.ts` | Token, theme, regression test suite |

---

## 🔤 Semantic Tokens Quick Reference

### Primitive Palette (excerpt)
```css
--color-bg-light: #f7f7f5;    --color-bg-dark: #090a0f;
--color-fg-light: #27272a;    --color-fg-dark: #fafafa;
--color-card-light: #fdfdfc;  --color-card-dark: #111113;
--color-muted-light: #e9e9e7; --color-muted-dark: #18181b;
--color-border-light: #d4d4d0;--color-border-dark: #27272a;
--color-ring-light: #71717a;  --color-ring-dark: #a1a1aa;
--color-brand-light: #c2410c; --color-brand-dark: #ff6b35;
```

### Semantic Aliases (use in components via Tailwind)
| Token | Purpose |
|-------|---------|
| `background` / `foreground` | Page background & default text |
| `card` / `card-foreground` | Card surfaces |
| `muted` / `muted-foreground` | Subdued surfaces & text |
| `primary` / `primary-foreground` | Primary actions (maps to fg) |
| `border` / `input` / `ring` | Borders, inputs, focus rings |
| `success` / `info` / `warning` / `brand` | Accent colors |
| `destructive` / `destructive-foreground` | Error states |
| `code-background` / `code-foreground` | Code blocks |
| `media-surface` | Profile photo / media backgrounds |
| `selection-bg` / `selection-text` | Text selection |
| `glass` / `glass-hover` | Glassmorphism panels |

---

## 🔍 Graphify — Codebase Mental Map

The `graphify` tool builds a persistent knowledge graph of this codebase with:
- **God nodes** — Central concepts (theme system, portfolio data, component hierarchy)
- **Community detection** — Clusters (UI components, lib utilities, app routes, data layer)
- **Query tools** — `query`, `path`, `explain` for navigation

**Use when**: Exploring unfamiliar areas, understanding coupling, finding where a concept lives.
**Location**: `graphify-out/` in repo root (if initialized).

---

## 🚨 Common Pitfalls (Traps to Avoid)

1. **Using `dark:` for theme logic** — breaks manual `light`/`dark` override. Use semantic tokens.
2. **Hardcoding colors** — components must use semantic tokens (`bg-card`, `text-muted-foreground`).
3. **Adding `next-themes`** — conflicts with `color-scheme` meta tag bootstrap.
4. **Changing primitive palette without tests** — contrast tests fail; run `npm test`.
5. **Forgetting opacity support** — Tailwind uses `color-mix` with `<alpha-value>`; test `bg-card/50`, `text-success/80`.
6. **Static assets responding to theme** — `opengraph-image.tsx`, `apple-icon.tsx`, `icon.tsx` must use `BRAND_COLORS` only.
7. **Removing bootstrap script** — causes FOUC on theme switch/reload.
8. **Persisting `system` in localStorage** — must remove entry; only explicit `light`/`dark` stored.
9. **Skipping `context7`** — outdated API usage, broken code.
10. **Skipping `modern-web-guidance`** — obsolete web patterns (modals, forms, CWV, etc.).
11. **Not verifying before completion** — run lint/typecheck/tests for touched files.

---

## 📝 Git & PR Conventions

- **Commits**: Conventional — `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`
- **Branches**: `type/short-description`
- **PRs**: One change per PR. Description: what changed, how tested, screenshots for UI.
- **Never** force-push to `main`.

---

## 🔗 SEO & AEO

- Every page exports `metadata` (Next.js Metadata API)
- JSON-LD: `Person`, `WebSite`, `BlogPosting`, `FAQPage` as applicable
- `robots.ts` and `sitemap.ts` at app root
- `feed.xml/route.ts` for RSS
- Open Graph + Twitter cards on all pages
- `llms.txt` in `public/` for AI training opt-in

---

## ⚖️ Legal Compliance (LGPD)

- Privacy, cookies, terms, accessibility pages in `src/app/legal/`
- Config in `src/data/legal.ts` — single source for controller/site info
- `ConsentBanner` reads `color-scheme` + localStorage for consent
- No tracking cookies; only localStorage for theme + consent
- Vercel Speed Insights: cookieless, aggregated metrics only

---

## 💡 Quick Decision: Which Tool?

```
"Is it a library API?"          → context7 (MANDATORY first)
"Is it HTML/CSS/JS?"            → modern-web-guidance (MANDATORY first)
"Is it a bug?"                  → systematic-debugging → bug-diagnosis
"Is it UI design?"              → 21st search → get_component
"Is it Figma → code?"           → figma-design-to-code → get_design_context
"Is it code → Figma?"           → figma-generate-design → use_figma
"Is it performance?"            → performance-profiler → chrome-devtools
"Is it security?"               → security-audit → senior-secops
"Is it accessibility?"          → a11y-audit → design-auditor
"Is it database?"               → database-designer → sql-database-assistant
"Is it architecture?"           → senior-architect → codebase-design
"Is it testing?"                → tdd → playwright → senior-qa
"Is it code review?"            → code-review → pr-review-expert
"Is it research?"               → exa → websearch → research skill
"Is it a diagram?"              → figma-generate-diagram → generate_diagram
"Is it a complex decision?"     → sequential-thinking → plan-grilling
"Need parallel exploration?"    → subagent (explore agent)
"Need to understand codebase?"  → graphify → subagent (explore)
```

---

*This AGENTS.md is the system prompt for all AI agents working on this portfolio. Keep it updated as tools and conventions evolve.*