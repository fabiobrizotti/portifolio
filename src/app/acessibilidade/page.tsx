import type { Metadata } from "next";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: "Declaração de Acessibilidade | Fabio Brizotti",
  description:
    "Compromisso de acessibilidade do site fabiobrizotti.com.br, alinhado à LBI, ao eMAG e às WCAG 2.1 nível AA.",
  alternates: { canonical: `${legal.site.url}/acessibilidade` },
};

export default function AcessibilidadePage() {
  return (
    <LegalArticle title="Declaração de Acessibilidade" updatedAt={legal.updatedAt}>
      <p>
        Este site busca ser acessível ao maior número possível de pessoas, em
        conformidade com a Lei Brasileira de Inclusão (Lei nº 13.146/2015 — LBI),
        com o Modelo de Acessibilidade em Governo Eletrônico (eMAG) e com as
        Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.1), nível AA.
      </p>

      <h2>1. Compromisso</h2>
      <p>
        O objetivo é que todas as pessoas, incluindo usuários de leitores de tela
        e de navegação por teclado, consigam acessar o conteúdo e as
        funcionalidades do site.
      </p>

      <h2>2. Medidas adotadas</h2>
      <ul>
        <li>Contraste de cores verificado para texto e elementos interativos.</li>
        <li>Indicador de foco visível em links, botões e campos.</li>
        <li>Navegação completa por teclado, com link para pular ao conteúdo.</li>
        <li>
          Respeito à preferência de redução de movimento do sistema operacional.
        </li>
        <li>Estrutura semântica com cabeçalhos e regiões apropriadas.</li>
        <li>Textos alternativos e rótulos em ícones e imagens.</li>
      </ul>

      <h2>3. Limitações conhecidas</h2>
      <ul>
        <li>
          Elementos gráficos decorativos (SVGs pixel-art) no fluxo da Anne IA
          (<code>/blog/anne-ia/workflow</code>) são ocultos de tecnologias
          assistivas com <code>aria-hidden</code>, mas não possuem alternativa
          textual descritiva por serem puramente ornamentais.
        </li>
        <li>
          O destaque visual do passo ativo no fluxo é controlado por
          <code>IntersectionObserver</code> (scroll), o que pode dificultar a
          percepção do item em foco para usuários de navegação exclusivamente
          por teclado sem suporte a rolagem programática.
        </li>
        <li>
          Este site é mantido de forma independente e pode conter, pontualmente,
          outras barreiras ainda não identificadas. Contribuições e relatos são
          bem-vindos para correção.
        </li>
      </ul>

      <h2>4. Avaliação</h2>
      <p>
        A avaliação mais recente foi realizada em{" "}
        <strong className="text-foreground">{legal.updatedAt}</strong>, por inspeção
        das páginas e verificação de contraste, estrutura e navegação por teclado.
      </p>

      <h2>5. Como reportar barreiras</h2>
      <p>
        Se você encontrar qualquer dificuldade de acesso, escreva para{" "}
        <a href={`mailto:${legal.controller.email}`}>{legal.controller.email}</a>{" "}
        descrevendo a página e o problema. O retorno será dado em até{" "}
        <strong className="text-foreground">15 dias</strong>, com a correção ou uma
        alternativa de acesso.
      </p>
    </LegalArticle>
  );
}
