# AGENTS.md

> Contrato de engenharia para agentes de IA que atuam neste portfólio. Siga estritamente as regras de arquitetura, tema e testes abaixo.

---

## Stack do Projeto

- **Framework**: Next.js 15 (App Router)
- **Runtime**: React 19, TypeScript 5 (`strict`)
- **Estilização**: Tailwind CSS 3.4 (tokens semânticos com `color-mix`)
- **Gerenciador de pacotes**: **somente npm** (`package-lock.json` versionado)
- **Testes**: `node:test` (sem Jest, sem Vitest)
- **Lint**: ESLint (configuração Next.js)
- **Deploy**: Vercel (compatível com static export)

---

## Comandos Essenciais

Execute a partir da raiz do repositório:

```bash
npm install                             # Instalar dependências
npm run dev                             # Servidor local (localhost:3000)
npm run build                           # Build de produção
npm run lint                            # ESLint
npm run typecheck                       # Checagem estrita de TypeScript
npm test                                # Todos os testes (node:test)
node --test tests/theme-tokens.test.ts  # Rodar um arquivo de teste específico
npm run indexnow                        # Ping de indexação
```

> **Regra de conclusão**: Sempre rode `npm run lint`, `npm run typecheck` e `npm test` para os arquivos alterados antes de considerar uma tarefa pronta.

---

## Estilo de Código e Arquitetura

- **Named exports apenas**: use `export default` somente nos pontos de entrada do Next.js (`page.tsx`, `layout.tsx`, `route.ts`, `error.tsx`, `not-found.tsx`).
- **Server Components por padrão**: adicione `'use client'` apenas quando usar hooks, eventos de DOM ou APIs do navegador (como Canvas, `ResizeObserver`, `MutationObserver`).
- **Dados no servidor**: busque/carregue dados em Server Components e passe via props.
- **Tokens semânticos apenas**: use `bg-background`, `text-foreground`, `bg-card`, `border-border`, etc. **É proibido** usar hex fixo, `rgb()`, `hsl()`, `white`, `black`, `zinc-*`, `emerald-*`, `cyan-*`, `amber-*`, `violet-*`, `purple-*` ou variantes `dark:`/`light:`.
- **Composição de classes**: use `cn()` de `src/lib/utils.ts`.
- **Blocos de código**: use `font-mono` com `code-background` e `code-foreground`.
- **Acessibilidade**: anéis `focus-visible` com `ring-ring/50`, skip links e respeito a `prefers-reduced-motion`.

### Fronteiras de Importação

```text
src/app/         -> pode importar de components/, lib/, data/, hooks/
src/components/  -> pode importar de lib/, data/, hooks/
src/lib/         -> NUNCA importa de app/ ou components/
src/data/        -> apenas conteúdo estático (sem imports de app/components/lib)
src/hooks/       -> apenas hooks de cliente
tests/           -> suíte node:test
```

---

## Sistema de Tema (Fonte Única da Verdade)

- **Chave no `localStorage`**: exatamente `"color-scheme"` com valores `"light"` ou `"dark"` (`"system"` remove a entrada).
- **Autoridade no DOM**: somente a tag `<meta name="color-scheme">` — **não** use `data-theme`, classes no `<html>` ou `next-themes`.
- **Prevenção de FOUC**: `THEME_BOOTSTRAP_SCRIPT` inline em `src/app/layout.tsx` roda antes do primeiro paint.
- **Tokens em CSS**: `src/app/globals.css` usa `light-dark()` com fallback `@supports not (color: light-dark())` guiado por `content="light"|"dark"` da meta tag.
- **Opacidade no Tailwind**: `color-mix(in srgb, var(--token) calc(<alpha-value> * 100%), transparent)`.
- **Canvas e scripts de cliente**: leia cores computadas via `getComputedStyle` e reaja a mudanças observando o atributo `content` de `<meta name="color-scheme">` + evento `change` de `matchMedia('(prefers-color-scheme: dark)')`.
- **Assets estáticos** (`opengraph-image.tsx`, `apple-icon.tsx`, `icon.tsx`): usam apenas `BRAND_COLORS` de `src/lib/brand-palette.ts` e nunca reagem ao tema.

### Tokens Semânticos (Referência Rápida)

| Token | Uso |
| :--- | :--- |
| `background` / `foreground` | Fundo da página e texto padrão |
| `card` / `card-foreground` | Superfícies de cards |
| `muted` / `muted-foreground` | Superfícies e textos secundários |
| `primary` / `primary-foreground` | Ações principais |
| `border` / `input` / `ring` | Bordas, inputs e foco |
| `success` / `info` / `warning` / `brand` | Cores de destaque e status |
| `destructive` / `destructive-foreground` | Estados de erro |
| `code-background` / `code-foreground` | Blocos de código |
| `media-surface` | Fundo de fotos de perfil e mídia |
| `selection-bg` / `selection-text` | Seleção de texto |
| `glass` / `glass-hover` | Painéis glassmorphism |

---

## Arquivos-Chave e Conformidade

| Caminho | Responsabilidade |
| :--- | :--- |
| `src/app/globals.css` | Paleta primitiva, tokens semânticos (`light-dark`) e fallbacks |
| `tailwind.config.ts` | Mapeamento de cores do Tailwind via `color-mix` |
| `src/lib/theme.ts` | Helpers de tema e `THEME_BOOTSTRAP_SCRIPT` |
| `src/lib/brand-palette.ts` | Cores estáticas da marca para ícones e OG |
| `src/app/layout.tsx` | Layout raiz, metadados, bootstrap script, JSON-LD e `ConsentBanner` |
| `src/data/portfolioData.ts` | Dados do portfólio (perfil, skills, projetos, experiência) |
| `src/data/legal.ts` | Configuração central de LGPD (controlador e site) |
| `src/app/privacidade/`, `cookies/`, `termos/`, `acessibilidade/` | Páginas legais e de conformidade |

- **SEO/AEO**: toda página exporta `metadata` (Metadata API), mantém `robots.ts`, `sitemap.ts`, `feed.xml/route.ts` e `public/llms.txt`.
- **LGPD**: sem cookies de rastreamento; apenas `localStorage` para tema e consentimento (`ConsentBanner`).

---

## Suíte de Testes (`tests/`)

1. `tests/theme-tokens.test.ts` — Validação de tokens, contraste, ausência de cores fixas e fallback.
2. `tests/theme-preference.test.ts` — `parseTheme`, `storedValueForTheme` e bootstrap script.
3. `tests/no-hardcoded-ui-colors.test.ts` — Varre `src/**/*.tsx` em busca de cores proibidas.
4. `tests/brand-assets.test.ts` — Garante uso exclusivo de `BRAND_COLORS` em assets estáticos.
5. `tests/navbar-in-layout.test.ts` — Garante presença e integração da `Navbar` no layout.
6. `tests/anne-ia-content.test.ts` — Validação de conteúdo do artigo/workflow `anne-ia`.

---

## Diretrizes de Execução e Uso de Ferramentas

### Sempre fazer
- Ler apenas os arquivos relevantes para a tarefa antes de editar.
- Usar tokens semânticos e escrever testes ao criar componentes dependentes de tema/tokens.
- Usar ferramentas externas (MCPs como `context7`, `playwright`, `chrome-devtools` ou skills) **sob demanda**, apenas quando necessário para resolver uma dúvida real de API, depurar ou validar no navegador.

### Perguntar antes
- Adicionar novas dependências no `package.json`.
- Alterar CI/CD (`.github/workflows/`, `vercel.json`).
- Modificar a paleta primitiva em `globals.css`, mapeamentos em `tailwind.config.ts` ou o `THEME_BOOTSTRAP_SCRIPT`.

### Nunca fazer
- Hardcode de cores em componentes ou uso de `dark:`/`light:` para lógica de tema.
- Instalar `next-themes` ou criar providers de tema.
- Remover a meta tag `color-scheme` ou o script de bootstrap.
- Persistir `"system"` no `localStorage`.
- Commitar `.env*`, segredos ou fazer `force-push` em `main`.

---

## Convenções de Git

- **Commits**: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- **Branches**: `tipo/descricao-curta`.