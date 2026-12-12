# Conformidade Legal do Portfólio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deixar o portfólio `fabiobrizotti.com.br` em conformidade com a legislação brasileira aplicável (LGPD, Marco Civil, acessibilidade LBI/WCAG, direitos autorais) antes de apontar o domínio próprio.

**Architecture:** Quatro rotas estáticas novas (`/privacidade`, `/termos`, `/cookies`, `/acessibilidade`) servidas pelo App Router, uma casca de leitura reutilizável, um rodapé legal alimentado por uma fonte única de dados, um banner de transparência *client-side* não bloqueante (Speed Insights é cookieless) e correções de acessibilidade globais. A migração de domínio é feita primeiro, pois todos os metadados dependem dela.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, `lucide-react`, `next/link`. Sem novas dependências.

**Spec:** `docs/superpowers/specs/2026-12-08-conformidade-legal-design.md`

## Global Constraints

- **Zero dependências novas** (nem framework de teste). Verificação = `npm run typecheck`, `npm run lint`, `npm run build`, `grep` e checagem manual/`a11y-audit`.
- **Domínio único:** `https://fabiobrizotti.com.br` em todo metadado/canonical/sitemap/robots/JSON-LD. Zero `vercel.app` ou `fabiobrizotti.dev`.
- **Controlador (pessoa física):** Fabio Luis Brizotti Filho · Tietê/SP — Brasil · `contato@fabiobrizotti.com.br`.
- **Idioma:** todo o conteúdo em pt-BR.
- **Speed Insights é cookieless** → banner **não bloqueia** navegação nem gateia o script.
- **Docs legais:** `updatedAt = "2026-12-08"`, `version = "1.0"`.
- **Padrões do repo:** alias `@/`, Tailwind utilitário, componentes de seção em `src/components/`, dados em `src/data/`.
- **Acessibilidade:** `<main id="conteudo">` nas páginas que têm skip link; links com rótulo textual; ícones decorativos `aria-hidden`.
- **Commits:** Conventional Commits, um commit por tarefa.

## Review Focus

Failure modes que o spec implica e que os testes automatizados não cobrem (cada um vira passo de verificação na tarefa dona):

1. **Hydration/SSR do banner** — ler `localStorage` durante o render quebra o build/SSR. Deve renderizar `null` até montar. (Task 5)
2. **`localStorage` indisponível** (modo privado/bloqueado) — `getItem`/`setItem` podem lançar; o banner não pode quebrar a página. (Task 5)
3. **Páginas legais órfãs** — rotas existem mas sem link no rodapé, ou rodapé sem rotas. Toda página precisa alcançar as 4. (Tasks 4, 7)
4. **Domínio remanescente** — um único `vercel.app`/`.dev` quebra canonical/SEO/sitemap silenciosamente. (Tasks 1, 7)
5. **Contraste em tema escuro** — `text-zinc-500` pode ficar < 4.5:1 para texto normal; o laranja `#FF5500` precisa ser verificado. (Task 6)

---

### Task 1: Migração de domínio para `fabiobrizotti.com.br`

**Files:**
- Modify: `src/app/layout.tsx:9` (`baseUrl`)
- Modify: `src/app/blog/page.tsx:16` (canonical) e `:20` (OpenGraph url)
- Modify: `src/app/blog/anne-ia/page.tsx:6`
- Modify: `src/app/blog/anne-ia/workflow/page.tsx:7`
- Modify: `src/app/robots.ts:9`
- Modify: `src/app/sitemap.ts:6,12,18,24`
- Modify: `src/data/portfolioData.ts:77` (`personal.domain`)

**Interfaces:**
- Consumes: nada.
- Produces: base canônica `https://fabiobrizotti.com.br`, usada por todas as tarefas seguintes.

- [ ] **Step 1: Substituir as ocorrências de domínio**

Trocar `https://fabiobrizotti.vercel.app` → `https://fabiobrizotti.com.br` em todos os arquivos acima, e `fabiobrizotti.dev` → `fabiobrizotti.com.br` em `portfolioData.ts`.

- [ ] **Step 2: Verificar que não sobrou domínio antigo**

Run: `grep -rn "vercel.app\|fabiobrizotti.dev" src`
Expected: nenhuma linha.

- [ ] **Step 3: Typecheck**

Run: `npm run typecheck`
Expected: sem erros.

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: build conclui; `sitemap.xml`/`robots` gerados.

- [ ] **Step 5: Commit**

```bash
git add src/app/layout.tsx src/app/blog/page.tsx src/app/blog/anne-ia/page.tsx src/app/blog/anne-ia/workflow/page.tsx src/app/robots.ts src/app/sitemap.ts src/data/portfolioData.ts
git commit -m "chore: migra domínio para fabiobrizotti.com.br"
```

---

### Task 2: Fonte de dados legais + rodapé + refatorar Contact

**Files:**
- Create: `src/data/legal.ts`
- Create: `src/components/Footer.tsx`
- Modify: `src/components/Contact.tsx:90-99` (remover `nav` secundária e `<footer>`)
- Modify: `src/app/page.tsx` (renderizar `<Footer />` após `</main>`)

**Interfaces:**
- Produces:
  ```ts
  interface LegalConfig {
    controller: { name: string; type: string; location: string; email: string };
    site: { name: string; domain: string; url: string };
    updatedAt: string;
    version: string;
  }
  export const legal: LegalConfig;
  export function Footer(): JSX.Element; // server component, sem props
  ```

- [ ] **Step 1: Criar `src/data/legal.ts`**

```ts
export interface LegalConfig {
  controller: { name: string; type: string; location: string; email: string };
  site: { name: string; domain: string; url: string };
  updatedAt: string;
  version: string;
}

export const legal: LegalConfig = {
  controller: {
    name: "Fabio Luis Brizotti Filho",
    type: "pessoa física",
    location: "Tietê/SP — Brasil",
    email: "contato@fabiobrizotti.com.br",
  },
  site: {
    name: "Fabio Brizotti",
    domain: "fabiobrizotti.com.br",
    url: "https://fabiobrizotti.com.br",
  },
  updatedAt: "2026-12-08",
  version: "1.0",
};
```

- [ ] **Step 2: Criar `src/components/Footer.tsx`**

Server component (sem `"use client"`). Renderiza `<footer>` com: copyright `© {new Date().getFullYear()} {legal.controller.name} — {legal.controller.type} · {legal.controller.location}`; link `mailto:{legal.controller.email}`; `nav` com `next/link` para `/privacidade`, `/termos`, `/cookies`, `/acessibilidade`; nota curta "Este site não usa cookies de rastreamento; métricas anônimas de desempenho via Vercel Speed Insights." Usar `text-xs text-zinc-400`, `aria-label` na nav.

- [ ] **Step 3: Remover o rodapé/nav duplicados de `Contact.tsx`**

Excluir o bloco `<nav aria-label="Navegação secundária">…</nav>` e o `<footer>…</footer>` (linhas ~90-99). Manter o `<section>` e o `<div className="space-y-8">` válidos.

- [ ] **Step 4: Renderizar `<Footer />` na home**

Em `src/app/page.tsx`: importar `Footer` e colocá-lo logo após `</main>` (dentro do `<div>` externo). Nesta tarefa, adicionar também `id="conteudo"` ao `<main>`.

- [ ] **Step 5: Typecheck e build**

Run: `npm run typecheck && npm run build`
Expected: sem erros; home renderiza rodapé.

- [ ] **Step 6: Verificar links do rodapé no HTML**

Run: `grep -rn "privacidade\|/termos\|/cookies\|acessibilidade" src/components/Footer.tsx`
Expected: os 4 links presentes.

- [ ] **Step 7: Commit**

```bash
git add src/data/legal.ts src/components/Footer.tsx src/components/Contact.tsx src/app/page.tsx
git commit -m "feat: rodapé legal com identificação e links de conformidade"
```

---

### Task 3: Casca de leitura + Política de Privacidade

**Files:**
- Create: `src/components/legal/LegalArticle.tsx`
- Create: `src/app/privacidade/page.tsx`

**Interfaces:**
- Consumes: `legal` (Task 2), `Footer` (Task 2).
- Produces: `LegalArticle({ title, updatedAt, children })` — casca com `<main id="conteudo">` + `<article>` + `<Footer/>`.

- [ ] **Step 1: Criar `src/components/legal/LegalArticle.tsx`**

Assinatura: `export function LegalArticle({ title, updatedAt, children }: { title: string; updatedAt: string; children: React.ReactNode })`. Estrutura: `<main id="conteudo" className="max-w-3xl mx-auto px-6 py-24">`, link "← Voltar ao site" (`href="/"`), `<article>`, `<h1>{title}</h1>`, `<p>Última atualização: {updatedAt} · versão {legal.version}</p>`, `<div className="space-y-6 text-zinc-300 leading-relaxed">{children}</div>`, e `<Footer />` ao final.

- [ ] **Step 2: Criar `src/app/privacidade/page.tsx`**

`export const metadata = { title: "Política de Privacidade | Fabio Brizotti", description: "Como o site trata dados pessoais conforme a LGPD.", alternates: { canonical: "https://fabiobrizotti.com.br/privacidade" } }`. Renderizar `<LegalArticle title="Política de Privacidade" updatedAt={legal.updatedAt}>` com **as 13 seções** e os elementos legais exatos:

1. **Quem somos (controlador)** — nome, pessoa física, local, e-mail (usar `legal.controller`).
2. **Quais dados tratamos** — métricas agregadas de desempenho do Vercel Speed Insights (sem cookies, sem perfilamento); dados enviados voluntariamente por e-mail/redes.
3. **Para que usamos** — funcionamento, segurança e desempenho do site; responder contatos.
4. **Base legal** — legítimo interesse (LGPD Art. 7, IX) para desempenho/segurança; consentimento/execução (Art. 7, I) para contato.
5. **Compartilhamento** — Vercel Inc. (hospedagem e métricas); links externos GitHub/LinkedIn.
6. **Transferência internacional** — EUA (Vercel), com base no Art. 33.
7. **Por quanto tempo guardamos** — métricas agregadas conforme a Vercel; e-mails pelo tempo necessário ao atendimento.
8. **Seus direitos (Art. 18)** — confirmação, acesso, correção, anonimização/bloqueio/eliminação, portabilidade, informação sobre compartilhamento, revogação; prazo de **15 dias** (Art. 19); canal `legal.controller.email`.
9. **Segurança** — HTTPS, minimização de dados, controle de acesso (Art. 46).
10. **Cookies** — remissão a `/cookies`.
11. **Menores** — site não direcionado a menores.
12. **Alterações** — data/versão no topo; mudanças relevantes comunicadas nesta página.
13. **Contato do encarregado + ANPD** — e-mail + direito de peticionar à ANPD.

- [ ] **Step 3: Typecheck e build (rota criada)**

Run: `npm run build`
Expected: a rota `/privacidade` aparece na lista de páginas geradas.

- [ ] **Step 4: Checklist LGPD Art. 9**

Confirmar que o texto contém: controlador, finalidade, forma/duração, contato, compartilhamento, direitos e transferência internacional.

- [ ] **Step 5: Commit**

```bash
git add src/components/legal/LegalArticle.tsx src/app/privacidade/page.tsx
git commit -m "feat: política de privacidade (LGPD)"
```

---

### Task 4: Termos de Uso, Política de Cookies e Declaração de Acessibilidade

**Files:**
- Create: `src/app/termos/page.tsx`
- Create: `src/app/cookies/page.tsx`
- Create: `src/app/acessibilidade/page.tsx`

**Interfaces:**
- Consumes: `LegalArticle`, `legal`.
- Produces: rotas `/termos`, `/cookies`, `/acessibilidade`.

- [ ] **Step 1: `/termos`** — metadata + `<LegalArticle title="Termos de Uso">`, com seções: aceitação/objeto; uso permitido e vedações; propriedade intelectual (Lei 9.610/98); links externos e isenção; limitação de responsabilidade; remissão à privacidade; alterações; legislação e foro (Tietê/SP); contato.

- [ ] **Step 2: `/cookies`** — metadata + `<LegalArticle title="Política de Cookies">`, com seções: o que são cookies/armazenamento local; **este site não usa cookies de rastreamento**; Speed Insights cookieless; `localStorage` apenas para lembrar o aviso de consentimento; cookies de terceiros em links externos (GitHub/LinkedIn); como gerenciar no navegador; contato.

- [ ] **Step 3: `/acessibilidade`** — metadata + `<LegalArticle title="Declaração de Acessibilidade">`, com seções: compromisso WCAG 2.1 AA / eMAG; medidas adotadas (contraste, foco visível, navegação por teclado, `prefers-reduced-motion`, texto alternativo, estrutura semântica); limitações conhecidas; data da avaliação (`legal.updatedAt`) e método; como reportar barreiras (`legal.controller.email`) e prazo de resposta.

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: `/termos`, `/cookies` e `/acessibilidade` na lista de rotas.

- [ ] **Step 5: Commit**

```bash
git add src/app/termos/page.tsx src/app/cookies/page.tsx src/app/acessibilidade/page.tsx
git commit -m "feat: termos, cookies e declaração de acessibilidade"
```

---

### Task 5: Banner de consentimento + skip link

**Files:**
- Create: `src/components/ConsentBanner.tsx`
- Modify: `src/app/layout.tsx` (skip link + `<ConsentBanner />`)

**Interfaces:**
- Produces: `ConsentBanner()` — client component sem props, persistência em `localStorage` chave `consent-v1`.

- [ ] **Step 1: Criar `src/components/ConsentBanner.tsx`**

Client component (`"use client"`). Padrão à prova de SSR/hydration e de `localStorage` bloqueado:

```tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "consent-v1";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setVisible(true); } catch {}
  }, []);
  if (!visible) return null;
  const dismiss = () => {
    try { localStorage.setItem(KEY, "1"); } catch {}
    setVisible(false);
  };
  return (
    <div role="region" aria-label="Aviso de privacidade" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-50 rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-sm text-zinc-300 shadow-lg">
      <p>Este site usa métricas anônimas de desempenho (sem cookies de rastreamento). Saiba mais na <Link className="underline" href="/cookies">Política de Cookies</Link>.</p>
      <button onClick={dismiss} className="mt-3 rounded-lg bg-white px-4 py-2 text-xs font-medium text-zinc-950 focus-visible:outline focus-visible:outline-2">Entendi</button>
    </div>
  );
}
```

- [ ] **Step 2: Integrar no `layout.tsx`**

Dentro de `<body>`, antes de `{children}`, adicionar o skip link como primeiro focável:
```tsx
<a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-zinc-950">Pular para o conteúdo</a>
```
E renderizar `<ConsentBanner />` após `{children}` (junto de `<SpeedInsights />`).

- [ ] **Step 3: Verificar comportamento (Review Focus 1 e 2)**

Run: `npm run build` → sem erro de hydration.
Manual: abrir home; banner aparece só após montar; "Entendi" some e não volta no reload. Com `localStorage` bloqueado (DevTools → Application → Storage desabilitado), banner continua funcional e sem erro no console.

- [ ] **Step 4: Skip link por teclado**

Manual: primeiro `Tab` na home revela "Pular para o conteúdo"; ao acionar, o foco vai para `#conteudo`.

- [ ] **Step 5: Commit**

```bash
git add src/components/ConsentBanner.tsx src/app/layout.tsx
git commit -m "feat: banner de transparência e skip link"
```

---

### Task 6: Acessibilidade global (foco, movimento, contraste)

**Files:**
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: nada.
- Produces: estilos globais de `:focus-visible` e `prefers-reduced-motion`.

- [ ] **Step 1: Adicionar `:focus-visible` global**

Acrescentar em `globals.css`:
```css
:focus-visible {
  outline: 2px solid #fafafa;
  outline-offset: 2px;
}
```

- [ ] **Step 2: Ampliar `prefers-reduced-motion`**

No bloco `@media (prefers-reduced-motion: reduce)` existente, acrescentar:
```css
*, *::before, *::after {
  animation-duration: 0.001ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.001ms !important;
}
```
Manter o `scroll-behavior: auto` e o `.blog-card` já presentes.

- [ ] **Step 3: Auditar contraste de texto normal**

Run: `grep -rn "text-zinc-500\|text-zinc-600" src`
Expected: revisar cada uso. Em **texto normal**, trocar para `text-zinc-400` (que passa AA sobre `#090a0f`); manter `zinc-500` só em ícones decorativos. O laranja `#FF5500` sobre fundos escuros já mede ~6:1 (passa AA) — não alterar salvo se a auditoria apontar o contrário.

- [ ] **Step 4: Rodar `a11y-audit` e corrigir achados críticos**

Rodar a skill `a11y-audit` sobre a home e as 4 páginas legais; corrigir `alt`/`aria`/ordem de headings/landmarks apontados como críticos.

- [ ] **Step 5: Verificar movimento reduzido**

Manual: com SO em "reduzir movimento", animações decorativas não se deslocam; navegação permanece funcional.

- [ ] **Step 6: Typecheck, lint e build**

Run: `npm run typecheck && npm run lint && npm run build`
Expected: sem erros.

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css src/components src/app
git commit -m "fix(a11y): foco visível, movimento reduzido e contraste"
```

---

### Task 7: Sitemap das páginas legais + verificação final

**Files:**
- Modify: `src/app/sitemap.ts` (adicionar 4 rotas legais)

**Interfaces:**
- Consumes: rotas das Tasks 3 e 4.
- Produces: sitemap completo com as rotas legais.

- [ ] **Step 1: Adicionar as rotas legais ao `sitemap.ts`**

Incluir `/privacidade`, `/termos`, `/cookies`, `/acessibilidade` com `lastModified: new Date("2026-12-08")`, `changeFrequency: "yearly"`, `priority: 0.3`, domínio `https://fabiobrizotti.com.br`.

- [ ] **Step 2: Verificação de domínio (Review Focus 4)**

Run: `grep -rn "vercel.app\|fabiobrizotti.dev" src`
Expected: zero resultados.

- [ ] **Step 3: Verificação de acessibilidade das rotas (Review Focus 3)**

Run: `grep -rn "Footer" src/app src/components/legal`
Expected: `Footer` renderizado na home (`page.tsx`) e em `LegalArticle` (cobre as 4 páginas legais).

- [ ] **Step 4: Suíte completa**

Run: `npm run typecheck && npm run lint && npm run build`
Expected: tudo passa; build lista as 4 rotas legais.

- [ ] **Step 5: Smoke test das rotas**

Run: `npm run start` (em background) e conferir `curl -sI http://localhost:3000/privacidade` (e `/termos`, `/cookies`, `/acessibilidade`).
Expected: HTTP 200.

- [ ] **Step 6: Commit**

```bash
git add src/app/sitemap.ts
git commit -m "chore: adiciona páginas legais ao sitemap e valida build"
```

---

## Go-live checklist (fora do código — não bloqueia as tarefas acima)

- [ ] Registrar `fabiobrizotti.com.br` no registro.br.
- [ ] Apontar DNS para a Vercel e adicionar o domínio no projeto.
- [ ] Revisão jurídica dos textos por advogado antes de publicar.
- [ ] Reenviar `sitemap.xml` ao Google Search Console após a troca de domínio.
