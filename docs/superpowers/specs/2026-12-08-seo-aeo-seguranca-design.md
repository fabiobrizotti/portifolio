# SEO + AEO + Segurança — Design

Data: 2026-12-08
Status: Aprovado (combo completo, IA liberada, RSS+IndexNow, hardening)

## Intent

Deixar `fabiobrizotti.com.br` o mais rastreável e "citável" possível em todas as
frentes de busca que dá para manter sem ferramenta paga nem manutenção frágil:
buscadores tradicionais, busca por IA (AI Overviews, ChatGPT, Perplexity,
Bing/Copilot), preview social e índices alternativos (IndexNow, RSS).

## Goals

- Fechar as lacunas da auditoria de SEO (og:image do blog, BlogPosting, breadcrumb, descrições).
- Ser bem indexado e bem citado por buscadores tradicionais e por LLMs.
- Cards sociais válidos (WhatsApp, LinkedIn, X, Facebook).
- Headers de segurança sem quebrar o site estático.

## Non-goals

- Analytics com cookie, GA4, login, forms (site é portfólio estático).
- Auditoria de segurança de 6 fases (overkill; revisão em guidance).
- Submissão em GSC/Bing (depende de conta/DNS do dono — deixamos pronto).
- Conteúdo novo/reescrita editorial além de descrições e um bloco de FAQ.

## Decisões

- **D1 — Crawlers de IA:** liberar todos (GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended, Bingbot, CCBot, Applebot-Extended) para máxima visibilidade.
- **D2 — RSS + IndexNow:** incluir. Feed RSS gerado a partir de uma fonte única
  de posts; IndexNow com chave estática + script de ping no deploy.
- **D3 — Segurança:** hardening de headers via `next.config.ts` + revisão
  defensiva rápida.

## Approach (5 frentes)

1. **SEO técnico** — `og:image`/`twitter:image` em todas as rotas do blog;
   `BlogPosting` com `image`/`publisher`/`dateModified`/`mainEntityOfPage`;
   `BreadcrumbList` (visual + schema) nos posts; descrição da Anne ≤155;
   `lastmod` em data pura; remover meta `keywords` (ignorada).
2. **Busca por IA (AEO/GEO)** — `public/llms.txt`; grupos explícitos de
   crawlers em `robots.ts`; bloco de FAQ com `FAQPage` no artigo; reforço de
   entidade (Person com `sameAs`, `knowsAbout`, `image`).
3. **Preview social / rich results** — OG/Twitter completos por rota, validação
   no Rich Results Test.
4. **Indexação** — `feed.xml` (RSS 2.0) gerado de `src/data/posts.ts`;
   `public/<key>.txt` + script `npm run indexnow`; `alternates.types` para RSS;
   link `<link rel="alternate" type="application/rss+xml">`.
5. **Segurança** — `next.config.ts` headers: CSP, HSTS, X-Content-Type-Options,
   Referrer-Policy, frame-ancestors, Permissions-Policy, X-DNS-Prefetch-Control.

## Fonte única de dados

- `src/data/posts.ts` — metadados dos posts (slug, título, descrição, data,
  tags). Usado por `feed.xml` e (futuro) blog index. Evita duplicar datas.
- `src/data/legal.ts` — já é fonte de nome/domínio/e-mail.

## Trade-offs

- CSP em site estático Next.js: precisa liberar `'unsafe-inline'` para os
  scripts de hidratação inline do Next + Vercel Speed Insights; sem nonce
  (custaria middleware). É o padrão aceitável para site estático.
- IndexNow sem ping automático no deploy ainda: deixamos o script e a chave;
  o ping roda via `npm run indexnow` ou hook de deploy (documentado).

## Verification

- `npm run build` gera as rotas + `/feed.xml`.
- `curl` no HTML: `og:image`/`twitter:image` presentes em `/`, `/blog`,
  `/blog/anne-ia`, `/blog/anne-ia/workflow`, legais.
- Rich Results: `BlogPosting` com `image`, `publisher`, `dateModified`,
  `BreadcrumbList`; `FAQPage` válido.
- Headers conferidos com `curl -I` (CSP, HSTS, etc.).
- `/robots.txt` lista os grupos de IA com Allow; `/llms.txt` responde 200.
