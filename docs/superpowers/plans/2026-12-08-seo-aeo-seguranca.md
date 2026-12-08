# Plano: SEO + AEO + Segurança

Base: `docs/superpowers/specs/2026-12-08-seo-aeo-seguranca-design.md`
Regra: um commit por tarefa. Verificação ao fim de cada tarefa.

## Tarefa 1 — Fonte de posts + RSS
- Criar `src/data/posts.ts` (slug, title, description, date, tags, excerpt).
- Criar `src/app/feed.xml/route.ts` (RSS 2.0 a partir de `posts.ts`).
- Adicionar `<link rel="alternate" type="application/rss+xml">` via
  `metadata.alternates.types` no `layout.tsx`.
- Verificar: `curl /feed.xml` 200 + XML válido.

## Tarefa 2 — SEO técnico (og/twitter/schema/metadata)
- `layout.tsx`: remover `keywords`; adicionar `image` no Person JSON-LD.
- `blog/page.tsx`, `anne-ia/page.tsx`, `workflow/page.tsx`:
  - adicionar `images` ao `openGraph` e `twitter.images`;
  - remover `keywords`;
  - descrição da Anne ≤155;
  - `BlogPosting`: `image`, `publisher`, `dateModified`, `mainEntityOfPage`.
- `sitemap.ts`: `lastModified` em data pura (string `YYYY-MM-DD`).
- Verificar: build + curl greps de og:image.

## Tarefa 3 — Breadcrumb (visual + schema)
- Componente `src/components/legal/...`? Não: criar `Breadcrumbs.tsx` simples.
- Usar nos dois posts do blog; `BreadcrumbList` JSON-LD junto.
- Verificar: presença na página + schema válido.

## Tarefa 4 — AEO (llms.txt + robots IA + FAQ)
- `public/llms.txt` (resumo + links).
- `robots.ts`: grupos explícitos (GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended, Bingbot, CCBot, Applebot-Extended, etc.) Allow: /.
- `anne-ia/page.tsx`: seção FAQ + `FAQPage` JSON-LD.
- Verificar: `/robots.txt`, `/llms.txt` 200; FAQ schema na página.

## Tarefa 5 — Segurança (headers)
- `next.config.ts`: `async headers()` com CSP, HSTS, X-Frame-Options via
  frame-ancestors, X-Content-Type-Options, Referrer-Policy, Permissions-Policy,
  X-DNS-Prefetch-Control.
- Verificar: `curl -I` mostra os headers; build ok.

## Tarefa 6 — IndexNow
- Gerar chave (32 hex), `public/<key>.txt` com a chave.
- `scripts/indexnow.mjs` + script `npm run indexnow` (lê sitemap, pinga
  api.indexnow.org).
- Documentar no README do script.
- Verificar: `node scripts/indexnow.mjs --dry-run` monta payload.

## Tarefa 7 — Verificação final + commit docs
- build, rotas 200, grep og/robots/llms/feed, headers.
- Commitar spec + plano.
