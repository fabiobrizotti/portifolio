# Theme Token Architecture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Corrigir os dois temas e centralizar todas as cores da interface numa arquitetura semântica adaptativa, sem nova dependência.

**Architecture:** `globals.css` contém a paleta primitiva e tokens semânticos de cor completa, resolvidos com `light-dark()` e fallback por media query. O Tailwind consome essas cores com `color-mix()` e `<alpha-value>`; componentes usam tokens semânticos. `color-scheme` continua a ser a única fonte de verdade da preferência, com bootstrap inline e assets estáticos separados numa paleta de marca.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS 3.4, TypeScript, Node.js 26 `node:test`, Playwright MCP.

**Spec:** `docs/superpowers/specs/2026-12-09-theme-token-architecture-design.md`

## Global Constraints

- Não adicionar `next-themes`, `data-theme` ou outra fonte de verdade.
- A chave de armazenamento é exatamente `color-scheme`; `system` remove a entrada e apenas `light`/`dark` são persistidos.
- Fundo claro não pode ser `#ffffff`; texto claro não pode ser `#000000`; contraste mínimo 4,5:1 para texto normal e 3:1 para texto grande/controlos.
- Preservar o tema escuro atual quando legível e não alterar layout ou conteúdo.
- Não adicionar dependências; os testes usam `node:test` e módulos já instalados.
- Não commitar nem reverter alterações pré-existentes no diretório de trabalho.

## Review Focus

- Preferência antiga inválida ou `system`: deve resolver para sistema e remover a entrada; testado em `tests/theme-preference.test.ts` e no browser na Task 2.
- Modificadores de opacidade do Tailwind: devem produzir cores válidas nos dois temas; testado na compilação Tailwind da Task 1 e nas rotas da Task 4.
- Texto com opacidade e acentos pequenos: devem manter contraste AA; testado nos pares da Task 1 e por contraste computado na Task 4.
- Preferência manual oposta ao sistema operacional: deve vencer a media query; testado com `localStorage` + reload na Task 4.
- Assets estáticos não seguem CSS: devem usar somente a paleta de marca partilhada; testado em `tests/brand-assets.test.ts` na Task 3.

---

### Task 1: Tokens semânticos e Tailwind

**Files:**
- Create: `tests/theme-tokens.test.ts`
- Modify: `package.json`
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts`

**Interfaces:**
- Produces: tokens de cor completa `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring` e respetivos `-foreground`; `--success`, `--info`, `--warning`, `--violet`, `--brand`, `--code-background`, `--code-foreground`, `--media-surface`, `--selection-bg`, `--selection-text`, `--focus-ring`, `--scrollbar-track`, `--scrollbar-thumb`, `--glass`, `--glass-hover` e `--pixel-border`.
- Produces: comando `npm test`, inicialmente executável como `node --test tests/*.test.ts`.

- [ ] **Step 1: Write the failing token/config tests**

Criar testes que importam `tailwind.config.ts`, leem `globals.css` e verificam: `background.DEFAULT === "color-mix(in srgb, var(--background) calc(<alpha-value> * 100%), transparent)"`; nenhum hex/RGBA fixo nas cores Tailwind; fundo claro diferente de branco puro; pares `foreground/background`, `muted-foreground/muted` e acentos claros sobre fundo claro com contraste >=4,5; foco >=3; existência de fallback `@supports`/`prefers-color-scheme`.

- [ ] **Step 2: Run tests to verify RED**

Run: `node --test tests/theme-tokens.test.ts`  
Expected: FAIL por `background.DEFAULT` ser `#0C0D12`, fundo `#ffffff` e tokens de acento/foco ainda ausentes ou insuficientes.

- [ ] **Step 3: Add the test script and implement the token layer**

Adicionar `"test": "node --test tests/*.test.ts"`. Reorganizar `globals.css` sem alterar regras de movimento/layout: uma paleta primitiva, aliases semânticos com `light-dark()`, fallback apenas para navegadores sem suporte e seletores exatos da meta tag para overrides. Usar cores completas nos aliases e `color-mix()` no Tailwind para suportar opacidade; reescrever vidro, pixel, seleção, scrollbar, foco e código com os mesmos tokens. Ligar Tailwind a esses tokens, remover a paleta Ubuntu e efeitos não referenciados, e definir sombras semânticas usadas pelos componentes.

- [ ] **Step 4: Verify GREEN and generated CSS**

Run: `npm test` e `npx tailwindcss -c tailwind.config.ts -i src/app/globals.css -o /tmp/opencode/portfolio-theme.css --content './src/**/*.{ts,tsx}'`  
Expected: testes PASS; Tailwind gera `bg-background`, `bg-card/50`, `text-success`, `ring-ring/50` sem valores fixos concorrentes nem erro de build.

### Task 2: Preferência, bootstrap sem flash e toggle

**Files:**
- Create: `src/lib/theme.ts`
- Create: `tests/theme-preference.test.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/components/ui/theme-toggle.tsx`

**Interfaces:**
- Produces: `type Theme = "system" | "light" | "dark"`; `parseTheme(value: string | null): Theme`; `colorSchemeForTheme(theme: Theme): "light dark" | "light" | "dark"`; `storedValueForTheme(theme: Theme): "light" | "dark" | null`; `THEME_BOOTSTRAP_SCRIPT: string`.
- Consumes: tokens da Task 1; nenhuma dependência nova.

- [ ] **Step 1: Write failing preference/bootstrap tests**

Testar `parseTheme` para `light`, `dark`, `system`, `null` e valores inválidos; `storedValueForTheme` deve devolver `null` para sistema. Executar `THEME_BOOTSTRAP_SCRIPT` em `node:vm` com `localStorage`, meta tag e `documentElement` simulados, verificando valor aplicado e remoção de entradas não explícitas.

- [ ] **Step 2: Run tests to verify RED**

Run: `node --test tests/theme-preference.test.ts`  
Expected: FAIL porque `src/lib/theme.ts` ainda não existe.

- [ ] **Step 3: Implement the shared preference helper and wire both entry points**

Implementar as funções mínimas e o script síncrono validado. `ThemeToggle` deve inicializar com parse seguro, remover entrada em `system`, persistir só escolhas explícitas e tratar `storage` com `newValue === null`. Meta e `documentElement.style.colorScheme` recebem o mesmo valor; substituir o check fixo por `text-success`. `layout.tsx` importa o script; o `themeColor` é migrado com a paleta estática na Task 3.

- [ ] **Step 4: Verify GREEN**

Run: `npm test` e `npm run typecheck`  
Expected: todos os testes PASS e typecheck sem erros novos.

### Task 3: Migrar componentes e assets para tokens

**Files:**
- Create: `tests/no-hardcoded-ui-colors.test.ts`
- Create: `tests/brand-assets.test.ts`
- Create: `src/lib/brand-palette.ts`
- Modify: `src/components/{Breadcrumbs,ConsentBanner,BlogCard,Contact,Navbar,Projects}.tsx`
- Modify: `src/components/legal/LegalArticle.tsx`
- Modify: `src/components/ui/{badge,button,grid-pattern,profile-photo}.tsx`
- Modify: `src/app/{layout,error,not-found,icon,apple-icon,opengraph-image}.tsx`
- Modify: `src/app/{acessibilidade,cookies,privacidade,termos}/page.tsx`
- Modify: `src/app/blog/anne-ia/{page.tsx,workflow/page.tsx,workflow/nodes.tsx}`

**Interfaces:**
- Consumes: tokens semânticos da Task 1 e helper de tema da Task 2.
- Produces: `BRAND_COLORS` para os assets estáticos e metadados; nenhum componente visual expõe novas props.

- [ ] **Step 1: Write failing static regression tests**

O teste de interface percorre `src/**/*.tsx`, exceto os três assets ImageResponse, e falha em hex inline e utilidades de paleta fixa (`white`, `black`, `zinc-*`, `emerald-*`, `cyan-*`, `amber-*`, `violet-*`, `purple-*`) ou `dark:` condicionado apenas ao SO. O teste de assets exige import de `brand-palette` e rejeita hex inline nos três arquivos.

- [ ] **Step 2: Run tests to verify RED**

Run: `node --test tests/no-hardcoded-ui-colors.test.ts tests/brand-assets.test.ts`  
Expected: FAIL listando os arquivos e valores fixos conhecidos.

- [ ] **Step 3: Convert visible UI to semantic utilities**

Mapear texto para `foreground`, `muted-foreground`, `card-foreground`; superfícies para `background`, `card`, `muted`, `popover`, `secondary`; estados para `primary`, `accent`, `destructive`; verde/ciano/âmbar/violeta/laranja para `success`, `info`, `warning`, `violet`, `brand`. Remover `dark:` redundantes, opacidade de texto que reduza contraste e reutilizar os tokens completos nos color-mix existentes. Usar `bg-media-surface` na foto; gradientes de máscara SVG permanecem brancos por serem dados de máscara, não cor visível.

- [ ] **Step 4: Centralize static brand assets**

Definir `BRAND_COLORS` com os valores atuais dos ícones/OG e os fundos de página para `themeColor`. Importar o objeto nos assets e no layout; não tentar fazer ImageResponse responder ao tema.

- [ ] **Step 5: Verify GREEN**

Run: `npm test`, `npm run typecheck` e `npm run lint`  
Expected: nenhum valor fixo proibido, testes PASS, typecheck/lint sem erros novos.

### Task 4: Verificação integral no browser e build

**Files:**
- Create: screenshots em `.playwright-mcp/final-theme-{home,blog,workflow,privacy,404}-{light,dark}.png`
- Modify: somente arquivos anteriores se uma regressão reproduzida exigir novo ciclo RED-GREEN.

- [ ] **Step 1: Start/reuse the development server and verify all five routes in both themes**

Com viewport 1440x900, gravar `light`, reload, screenshot fullPage e medir contraste; repetir `dark` em `/`, `/blog`, `/blog/anne-ia/workflow`, `/privacidade` e `/rota-inexistente-teste`. Confirmar 404 real, `color-scheme`, fundo/texto computados, consentimento, cards, acentos e breadcrumbs.

- [ ] **Step 2: Verify theme behavior and interaction states**

Testar toggle `system/light/dark`, reload sem flash, ausência de entrada em sistema, escolha manual oposta ao SO, sincronização por storage, menu e foco/hover. Qualquer correção nova exige teste de regressão que falhe antes do patch.

- [ ] **Step 3: Run the full verification suite**

Run: `npm test`, `npm run typecheck`, `npm run lint` e `npm run build`  
Expected: todos PASS; registar explicitamente qualquer falha pré-existente pelo nome.

- [ ] **Step 4: Review the final diff and report evidence**

Run: `git diff --check` e `git status --short`  
Expected: sem whitespace errors; relatório lista arquivos alterados, screenshots, contraste e comandos executados, sem commitar alterações alheias.
