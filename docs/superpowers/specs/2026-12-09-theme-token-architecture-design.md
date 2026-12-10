# Arquitetura de tokens para temas claro e escuro

**Data:** 2026-12-09  
**Estado:** aprovado pelo utilizador em 2026-12-09 (“Manda bala”)

## Intenção

Corrigir a combinação ilegível de fundo escuro com texto escuro no tema claro e centralizar as cores do portfólio num sistema semântico único, previsível e acessível. A alteração deve preservar o trabalho já existente no diretório e evitar um redesign visual.

## Objetivos

- Manter uma única fonte de verdade para cores de interface em `src/app/globals.css`.
- Ligar as utilidades do Tailwind aos mesmos tokens semânticos, sem valores fixos concorrentes no `tailwind.config.ts`.
- Oferecer tema claro com fundo off-white, texto não totalmente preto e contraste WCAG AA: pelo menos 4,5:1 para texto normal e 3:1 para texto grande e controlos.
- Preservar a aparência escura atual sempre que já for legível.
- Cobrir superfícies, texto, bordas, foco, sombras, gradientes, vidro, código, acentos e estados interativos.
- Manter o seletor de três estados: `system`, `light` e `dark`, sem flash incorreto no carregamento.
- Rever as cinco rotas já auditadas nos dois temas com Playwright, além de build, lint e typecheck.

## Não objetivos

- Não migrar para `next-themes` nem introduzir `data-theme` como segunda fonte de verdade.
- Não redesenhar páginas, navegação ou o menu do seletor de tema.
- Não substituir imagens de marca por componentes novos nem alterar conteúdo editorial.
- Não modificar alterações alheias ao sistema de cores, salvo quando necessário para a centralização.

## Restrições

- Next.js 15, React 19 e Tailwind CSS 3.4 já instalados; não adicionar dependência de temas.
- A preferência continua em `localStorage` sob a chave `color-scheme`.
- O modo `system` não grava preferência; os modos explícitos gravam `light` ou `dark`.
- O diretório contém alterações pré-existentes não commitadas. Não reverter nem commitar trabalho alheio.
- Recursos gerados estaticamente, como favicon e Open Graph, não podem responder ao CSS da página; a sua paleta fixa de marca deve ser documentada e centralizada no gerador, sem prometer adaptação ao tema.

## Abordagens consideradas

| Abordagem | Benefícios | Custos | Decisão |
| --- | --- | --- | --- |
| Corrigir cada página isoladamente | Alterações pequenas e imediatas | Duplicação, regressões e nenhuma fonte de verdade | Rejeitada |
| Migrar para `next-themes` e classes | Convenção conhecida e ecossistema maduro | Nova dependência e segunda arquitetura para um mecanismo já existente | Rejeitada |
| Manter `color-scheme` + `light-dark()` e ligar o Tailwind aos tokens | Uma fonte de verdade, sem nova dependência, preserva o mecanismo atual | Exige converter utilidades fixas e validar navegadores | **Aprovada** |

## Desenho aprovado

1. **Paleta e tokens:** `src/app/globals.css` concentra pares primitivos claro/escuro e tokens semânticos para fundos, texto, bordas, foco, sombras, gradientes, vidro, código e acentos. A camada clara usa off-white e texto escuro suave; a escura conserva os valores atuais quando adequados. Fallback por `prefers-color-scheme` acompanha o mecanismo nativo.
2. **Tailwind:** `tailwind.config.ts` referencia apenas esses tokens para as cores partilhadas e efeitos associados. Remove o `background.DEFAULT` fixo que causou a falha. Utilidades com variantes `dark:` são revistas para não seguir apenas o sistema operacional quando o utilizador escolheu um tema manualmente.
3. **Componentes:** cores fixas em páginas legais, 404/erro, consentimento, breadcrumbs, workflow e restantes componentes passam a tokens semânticos ou acentos temáticos. Não se criam abstrações genéricas novas para usos únicos.
4. **Preferência e primeiro paint:** o script inline e `ThemeToggle` continuam a usar `color-scheme`, `<meta name="color-scheme">` e o estilo nativo na raiz. `system` remove a entrada; valores armazenados inválidos são ignorados com segurança. O script permanece síncrono e antes do conteúdo para evitar flash.
5. **Assets:** a paleta fixa dos assets gerados é centralizada no respetivo gerador e identificada como paleta de marca estática, separada dos tokens adaptativos da interface.
6. **Verificação:** testes de regressão precedem as alterações de produção. Depois, as rotas `/`, `/blog`, `/blog/anne-ia/workflow`, `/privacidade` e uma rota 404 são verificadas em claro e escuro, com screenshots, contraste computado e inspeção de estados interativos relevantes. Finalizam-se build, lint e typecheck.

## Decisões deixadas à implementação

- Nomes específicos dos tokens, desde que semânticos e consistentes com o código existente.
- Valores exatos da paleta clara, desde que cumpram contraste e a restrição de evitar branco puro no fundo e preto puro no texto.
- Pequenas consolidações de classes necessárias para remover valores fixos, sem alterar layout ou conteúdo.
- Estratégia de testes compatível com as dependências já presentes no repositório.
