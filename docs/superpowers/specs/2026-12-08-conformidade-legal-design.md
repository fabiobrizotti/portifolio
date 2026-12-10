# Design — Conformidade Legal do Portfólio (fabiobrizotti.com.br)

- **Data:** 2026-12-08
- **Autor do site:** Fabio Luis Brizotti Filho (pessoa física)
- **Status:** aguardando aprovação
- **Abordagem escolhida:** A — páginas próprias + consentimento leve (sem dependência externa)

---

## 1. Intenção e o porquê

Antes de apontar o domínio próprio `fabiobrizotti.com.br` para o site, o portfólio
precisa estar em conformidade com a legislação brasileira aplicável a um site
institucional/portfólio. O objetivo é publicar o domínio sem ficar exposto a
notificações da ANPD, reclamações de titulares, barreiras de acessibilidade ou
questionamentos de identificação do responsável.

O site **não vende, não autentica usuários e não recebe formulários**. O contato é
feito por `mailto:` e redes sociais. A única coleta automática hoje é o
**Vercel Speed Insights** (métricas de performance RUM, *cookieless*).

## 2. Escopo

### Entra (in-scope)
- Política de Privacidade (LGPD + Marco Civil).
- Termos de Uso.
- Política de Cookies (mesmo com Speed Insights *cookieless*).
- Declaração de Acessibilidade (LBI/eMAG/WCAG 2.1 AA).
- Aviso de consentimento/transparência (banner leve).
- Rodapé legal com identificação do responsável (pessoa física) e links.
- Correções de acessibilidade (foco visível, skip link, contraste, landmarks).
- Migração de domínio `fabiobrizotti.vercel.app` → `fabiobrizotti.com.br` em
  metadata/canonical/OG/sitemap/robots/JSON-LD.
- Nota de direitos autorais do conteúdo do blog.

### Não entra (out-of-scope, decisão consciente)
- Loja, checkout, pagamentos, assinatura → não há relação de consumo hoje (CDC fica
  "preparado", não ativado).
- Login / área de usuário / newsletter / formulário que persiste dados.
- Analytics de marketing com cookies (GA4, Meta Pixel, etc.). Se forem adicionados
  no futuro, o banner vira opt-in bloqueante (ver §9, caminho de upgrade).
- Registro formal de operações (ROPA) completo e encarregado dedicado — agente de
  pequeno porte (Resolução CD/ANPD nº 2/2022) permite modelo simplificado; a
  política identifica um canal de contato do encarregado.

### Anti-goals (falha mesmo que "funcione")
- Banner que bloqueia navegação sem necessidade legal (Speed Insights não usa cookies).
- Texto genérico copiado de outro site sem refletir o que ESTE site faz.
- Declarar conformidade WCAG "AA" sem ter feito a verificação.

## 3. Premissas e decisões

| Tema | Decisão |
|---|---|
| Responsável | Pessoa física: Fabio Luis Brizotti Filho, Tietê/SP — Brasil |
| Domínio final | `https://fabiobrizotti.com.br` |
| Natureza do site | Portfólio somente leitura |
| Coleta automática | Vercel Speed Insights (cookieless, agregado) |
| Base legal do Speed Insights | Legítimo interesse (LGPD Art. 7, IX) — métricas de desempenho/segurança; sem cookies e sem perfilamento |
| Contato de privacidade | `contato@fabiobrizotti.com.br` (canal do encarregado) |
| Idioma | pt-BR |
| Framework | Next.js 15 App Router + Tailwind (já existente) |

## 4. Base legal aplicável (referências do acervo `ctresb/leis`)

- **LGPD — Lei nº 13.709/2018**
  - Art. 6 (princípios: finalidade, adequação, necessidade, transparência, segurança).
  - Art. 7 (bases legais) e Art. 8 (consentimento, quando houver).
  - Art. 9 (informação ao titular: finalidade, forma, duração, controlador, contato).
  - Art. 18 (direitos do titular) e Art. 19 (prazo de 15 dias).
  - Art. 33/34 (transferência internacional — Vercel nos EUA).
  - Art. 37 (registro das operações — modelo simplificado).
  - Art. 41 (encarregado e canal de comunicação).
  - Art. 46 (segurança) e Art. 48 (comunicação de incidente).
- **Marco Civil da Internet — Lei nº 12.965/2014**
  - Art. 7 (direitos: informação clara sobre coleta/uso/guarda).
  - Art. 8 (consentimento livre e informado, quando aplicável).
  - Art. 15/16 (guarda de registros — transparência sobre o que é guardado).
- **Acessibilidade**
  - Lei nº 13.146/2015 (LBI), Art. 63.
  - Decreto nº 5.296/2004.
  - eMAG (Modelo de Acessibilidade em Governo Eletrônico) como referência de boas práticas.
  - WCAG 2.1 nível AA.
- **Direitos autorais — Lei nº 9.610/1998** (conteúdo e imagens do blog).
- **CDC — Lei nº 8.078/1990**: não aplicável enquanto não houver venda; preparação futura.

> Observação: os textos serão redigidos com base estrita nesses dispositivos, mas
> **não substituem revisão jurídica**. Recomenda-se leitura por advogado antes da
> publicação definitiva (ver Riscos).

## 5. Abordagens consideradas

| Abordagem | Prós | Contras | Veredito |
|---|---|---|---|
| **A — páginas próprias + consentimento leve** | zero dependência, controle total, PT-BR, alinhado ao que o site realmente faz | mais código próprio | **escolhida** |
| B — lib de consentimento (Cookiebot/Osano) | banner pronto | dependência + terceiro processando dados + "muro" desnecessário para métrica cookieless | descartada |
| C — documentos soltos, sem tocar no site | barato | não resolve domínio, rodapé, consentimento nem acessibilidade | descartada |

## 6. Arquitetura da solução

### 6.1 Rotas novas (App Router)
| Rota | Arquivo | Conteúdo |
|---|---|---|
| `/privacidade` | `src/app/privacidade/page.tsx` | Política de Privacidade |
| `/termos` | `src/app/termos/page.tsx` | Termos de Uso |
| `/cookies` | `src/app/cookies/page.tsx` | Política de Cookies |
| `/acessibilidade` | `src/app/acessibilidade/page.tsx` | Declaração de Acessibilidade |

Cada rota exporta `metadata` próprio (title, description, alternates.canonical) e
usa `<LegalArticle>` como casca visual (título, "Última atualização", voltar ao site,
tipografia de leitura, landmarks `<main>`/`<article>`).

### 6.2 Componentes novos
- `src/components/legal/LegalArticle.tsx` — casca de leitura (server component):
  header com link "← Voltar ao site", `<h1>`, data de atualização, container `prose`
  adaptado ao tema escuro, e slot para o conteúdo.
- `src/components/Footer.tsx` — rodapé legal reutilizável:
  identificação (nome completo, "pessoa física", Tietê/SP — Brasil), e-mail de contato,
  links para as 4 páginas legais, nota de copyright e aviso curto de privacidade.
- `src/components/ConsentBanner.tsx` — client component:
  aparece na primeira visita, explica Speed Insights (cookieless, sem perfilamento),
  link para `/cookies` e `/privacidade`, botão "Entendi". Persiste em
  `localStorage` (`consent-v1`). **Não bloqueia** a navegação (justificado em §9).
- `src/components/consent/ConsentScript.tsx` (opcional, se necessário separar lógica
  de leitura de `localStorage` para evitar hydration mismatch) — decidir na implementação.

### 6.3 Fonte única de dados legais
`src/data/legal.ts` exporta:
```ts
export const legal = {
  controller: {
    name: "Fabio Luis Brizotti Filho",
    type: "pessoa física",
    location: "Tietê/SP — Brasil",
    email: "contato@fabiobrizotti.com.br",
  },
  site: { name: "Fabio Brizotti", domain: "fabiobrizotti.com.br" },
  updatedAt: "2026-12-08", // data de vigência dos documentos
  version: "1.0",
}
```
Usado pelo rodapé e pelas 4 páginas → uma única fonte para nome, e-mail e datas.

### 6.4 Migração de domínio
Trocar toda ocorrência de `https://fabiobrizotti.vercel.app` por
`https://fabiobrizotti.com.br` e corrigir `fabiobrizotti.dev` → `fabiobrizotti.com.br`.
Pontos identificados:
- `src/app/layout.tsx` (`baseUrl`, JSON-LD, metadataBase)
- `src/app/blog/page.tsx` (canonical + OG url)
- `src/app/blog/anne-ia/page.tsx` (`baseUrl`)
- `src/app/blog/anne-ia/workflow/page.tsx` (`baseUrl`)
- `src/app/robots.ts` (sitemap)
- `src/app/sitemap.ts` (4 URLs + adicionar as 4 rotas legais)
- `src/data/portfolioData.ts` (`personal.domain`)

### 6.5 Acessibilidade
- `src/app/globals.css`: adicionar `:focus-visible` visível (outline de alto contraste)
  e um bloco global `@media (prefers-reduced-motion: reduce)` que zera animações/
  transições decorativas (hoje só cobre `blog-card` e `scroll-behavior`).
- `src/app/layout.tsx`: adicionar **skip link** ("Pular para o conteúdo") como primeiro
  elemento focável e `id="conteudo"` no `<main>` (o `main` está em `page.tsx` — mover/ajustar).
- Verificar contraste do laranja `#FF5500` sobre fundos escuros e de `text-zinc-400`
  sobre `#090a0f`; ajustar token se < 4.5:1 (texto normal).
- Garantir ordem de headings (h1→h2→h3) nas páginas legais e na home.
- Confirmar `alt`/`aria` em ícones decorativos (Lucide recebem `aria-hidden`).
- Verificação final com a skill `a11y-audit` sobre o HTML gerado.

### 6.6 Rodapé / composição
- Extrair o `<footer>` e a `nav` secundária de `src/components/Contact.tsx` para
  `src/components/Footer.tsx`.
- `src/app/page.tsx` passa a renderizar `<Contact />` + `<Footer />` dentro do fluxo
  (o `Footer` pode ficar fora do `<main>` para landmark correto).
- Páginas legais também usam `<Footer />`.

## 7. Conteúdo de cada página (outline)

### 7.1 Política de Privacidade (`/privacidade`)
1. Quem somos (controlador: nome, pessoa física, local, e-mail).
2. Quais dados tratamos (métricas agregadas do Speed Insights; dados que você envia
   por e-mail/redes).
3. Para que usamos (funcionamento, segurança, desempenho; responder contato).
4. Base legal (legítimo interesse p/ desempenho; consentimento/execução p/ contato).
5. Compartilhamento (Vercel — hospedagem e métricas).
6. Transferência internacional (EUA — Vercel; garantias contratuais).
7. Por quanto tempo guardamos.
8. Seus direitos (Art. 18) + como exercer + prazo de 15 dias + canal.
9. Segurança (HTTPS, minimização).
10. Cookies (link para `/cookies`).
11. Menores de idade (site não direcionado).
12. Alterações desta política (data + versão).
13. Contato do encarregado + direito de peticionar à ANPD.

### 7.2 Termos de Uso (`/termos`)
1. Aceitação e objeto.
2. Uso permitido / vedações.
3. Propriedade intelectual (Lei 9.610/98) do conteúdo e marca.
4. Links externos (GitHub, LinkedIn) — isenção de responsabilidade.
5. Limitação de responsabilidade.
6. Privacidade (remissão à política).
7. Alterações.
8. Legislação aplicável e foro (comarca de Tietê/SP).
9. Contato.

### 7.3 Política de Cookies (`/cookies`)
1. O que são cookies/armazenamento local.
2. O que este site usa: nenhum cookie de rastreamento; Speed Insights cookieless;
   `localStorage` apenas para lembrar o aviso de consentimento.
3. Links externos podem definir cookies de terceiros (GitHub, LinkedIn).
4. Como gerenciar cookies no navegador.
5. Contato.

### 7.4 Declaração de Acessibilidade (`/acessibilidade`)
1. Compromisso com WCAG 2.1 AA / eMAG.
2. Medidas adotadas (contraste, foco, navegação por teclado, redução de movimento,
   textos alternativos, estrutura semântica).
3. Limitações conhecidas.
4. Data da avaliação + método.
5. Como reportar barreiras (e-mail) + prazo de resposta.

## 8. Inventário de arquivos

### Novos
| Arquivo | Papel |
|---|---|
| `src/app/privacidade/page.tsx` | rota política |
| `src/app/termos/page.tsx` | rota termos |
| `src/app/cookies/page.tsx` | rota cookies |
| `src/app/acessibilidade/page.tsx` | rota acessibilidade |
| `src/components/legal/LegalArticle.tsx` | casca de leitura |
| `src/components/Footer.tsx` | rodapé legal |
| `src/components/ConsentBanner.tsx` | banner de transparência |
| `src/components/consent/ConsentScript.tsx` | (condicional) lógica localStorage |
| `src/data/legal.ts` | fonte única de dados legais |
| `docs/superpowers/specs/2026-12-08-conformidade-legal-design.md` | este documento |
| `docs/superpowers/plans/2026-12-08-conformidade-legal.md` | plano de tarefas (fase seguinte) |

### Modificados
| Arquivo | Mudança |
|---|---|
| `src/app/layout.tsx` | domínio, skip link, `ConsentBanner`, reuso de `Footer` opcional |
| `src/app/page.tsx` | id do `main`, mover rodapé p/ `Footer`, `<main>` acessível |
| `src/components/Contact.tsx` | remover `<footer>`/nav secundária (movidos p/ `Footer`) |
| `src/app/globals.css` | `:focus-visible`, `prefers-reduced-motion` global, ajuste de contraste |
| `src/app/robots.ts` | domínio |
| `src/app/sitemap.ts` | domínio + 4 rotas legais |
| `src/app/blog/page.tsx` | domínio (canonical/OG) |
| `src/app/blog/anne-ia/page.tsx` | domínio |
| `src/app/blog/anne-ia/workflow/page.tsx` | domínio |
| `src/data/portfolioData.ts` | `personal.domain` → `.com.br` |

## 9. Decisões deixadas ao builder (registradas como minhas)

- **Banner não bloqueante:** Speed Insights é *cookieless* e não perfilantemente
  individualizado; exigir opt-in bloqueante para ele é desproporcional. Mantemos
  aviso informativo + link para desativar/entender. **Caminho de upgrade:** se surgir
  analytics com cookie ou marketing, `ConsentBanner` passa a gate real (renderiza o
  script só após "Aceitar") e a política é atualizada.
- **TSX em vez de MDX:** evita adicionar `@next/mdx` e configuração de build; o
  conteúdo é estável e curto o suficiente.
- **`src/data/legal.ts`** como única fonte de nome/e-mail/data para evitar divergência
  entre 4 páginas + rodapé.
- **Sem `public/`:** manter assets em `src/assets` como está.

## 10. Riscos

| Risco | Mitigação |
|---|---|
| Texto jurídico impreciso ou desatualizado | Redigir estritamente sobre LGPD Art. 9/18, Marco Civil Art. 7; recomendar revisão por advogado antes do go-live |
| Domínio `.com.br` exige registro/registro.br, DNS, e talvez e-mail próprio | Fora do código: checklist de go-live (registro.br + DNS na Vercel + verificação) |
| Base legal do Speed Insights questionada | Documentar legítimo interesse + *cookieless*; upgrade path para opt-in |
| Contraste do laranja da marca reprovar WCAG AA | Ajustar token de cor para variante com contraste ≥ 4.5:1 e registrar |
| Divergência de domínio entre arquivos | Tarefa de verificação com `grep` garantindo zero `vercel.app`/`.dev` |
| Páginas legais órfãs (sem link) | Linkar no `Footer` presente em todas as páginas + incluir no `sitemap.ts` |

## 11. Verificação

- [ ] `npm run typecheck` sem erros.
- [ ] `npm run lint` sem erros.
- [ ] `npm run build` conclui.
- [ ] `grep -rn "vercel.app\|fabiobrizotti.dev" src` → zero resultados.
- [ ] `/privacidade`, `/termos`, `/cookies`, `/acessibilidade` respondem 200 e renderizam.
- [ ] Checklist LGPD Art. 9 presente na política (controlador, finalidade, base legal,
      compartilhamento, transferência, retenção, direitos, contato).
- [ ] Banner aparece 1ª visita, some ao "Entendi", não reaparece após reload.
- [ ] Navegação 100% por teclado; foco visível em todos os interativos; skip link funciona.
- [ ] `prefers-reduced-motion: reduce` desliga animações decorativas.
- [ ] Contraste verificado (skill `a11y-audit`) sem falhas críticas.
- [ ] Rodapé com identificação, e-mail e 4 links em home e páginas legais.
- [ ] `sitemap.xml` lista as novas rotas com domínio `.com.br`.

## 12. Anexo — checklist LGPD Art. 9 (mapeamento)

| Exigência legal | Onde aparece |
|---|---|
| Identificação do controlador | §7.1 item 1 + rodapé |
| Finalidade do tratamento | §7.1 item 3 |
| Forma e duração do tratamento | §7.1 itens 2, 6, 7 |
| Contato do controlador/encarregado | §7.1 item 13 + rodapé |
| Compartilhamento de dados | §7.1 item 5 |
| Direitos do titular | §7.1 item 8 |
| Transferência internacional | §7.1 item 6 |
