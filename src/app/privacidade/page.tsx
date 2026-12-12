import type { Metadata } from "next";
import Link from "next/link";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: "Política de Privacidade | Fabio Brizotti",
  description:
    "Como o site fabiobrizotti.com.br trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
  alternates: { canonical: `${legal.site.url}/privacidade` },
};

export default function PrivacidadePage() {
  return (
    <LegalArticle title="Política de Privacidade" updatedAt={legal.updatedAt}>
      <p>
        Esta Política de Privacidade explica como os seus dados pessoais são
        tratados quando você visita o site{" "}
        <strong className="text-foreground">{legal.site.domain}</strong>. Ela observa a
        Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD) e o Marco Civil
        da Internet (Lei nº 12.965/2014).
      </p>

      <h2>1. Quem é o controlador dos dados</h2>
      <p>
        O responsável pelo tratamento dos dados (controlador) é{" "}
        <strong className="text-foreground">{legal.controller.name}</strong>,{" "}
        {legal.controller.type}, com atuação em {legal.controller.location}.
        Contato para assuntos de privacidade:{" "}
        <a href={`mailto:${legal.controller.email}`}>{legal.controller.email}</a>.
      </p>

      <h2>2. Quais dados tratamos</h2>
      <p>
        Este é um site de portfólio, de caráter informativo. Ele não possui
        cadastro, login, formulários de contato, newsletter, carrinho de compras
        nem qualquer área que armazene dados de usuários. Tratamos:
      </p>
      <ul>
        <li>
          <strong className="text-foreground">Métricas de desempenho agregadas</strong>{" "}
          — coletadas pelo Vercel Speed Insights para medir a velocidade e a
          estabilidade das páginas. Essas métricas são <em>cookieless</em> (não
          usam cookies) e não identificam você individualmente.
        </li>
        <li>
          <strong className="text-foreground">Dados que você envia voluntariamente</strong>{" "}
          — se você optar por entrar em contato por e-mail ou pelas redes sociais
          indicadas no site, você compartilha comigo os dados que decidir incluir
          na mensagem (por exemplo, nome, e-mail e conteúdo do texto).
        </li>
      </ul>

      <h2>3. Para que usamos os dados</h2>
      <p>
        As métricas de desempenho são usadas para manter o site funcionando,
        rápido e seguro. Os dados enviados voluntariamente por e-mail ou redes
        sociais são usados apenas para ler e responder à sua mensagem. Não usamos
        dados para publicidade, perfilamento comportamental ou venda a terceiros.
      </p>

      <h2>4. Base legal</h2>
      <p>
        O tratamento das métricas de desempenho se apoia no{" "}
        <strong className="text-foreground">legítimo interesse</strong> do
        controlador (LGPD, art. 7º, IX), limitado à segurança e ao funcionamento
        do site, sem qualquer forma de perfilamento individual. O tratamento dos
        dados que você envia voluntariamente se apoia no seu{" "}
        <strong className="text-foreground">consentimento</strong> e na necessidade de
        responder à sua solicitação (LGPD, art. 7º, I).
      </p>

      <h2>5. Compartilhamento de dados</h2>
      <p>
        Não vendo nem alugo dados pessoais. O compartilhamento ocorre apenas com
        prestadores necessários ao funcionamento do site:
      </p>
      <ul>
        <li>
          <strong className="text-foreground">Vercel Inc.</strong> — hospedagem do site
          e fornecimento das métricas anônimas de desempenho (Speed Insights).
        </li>
        <li>
          <strong className="text-foreground">GitHub e LinkedIn</strong> — somente se
          você clicar nos links externos e, nesse caso, o tratamento passa a ser
          regido pelas políticas de privacidade dessas plataformas.
        </li>
      </ul>

      <h2>6. Transferência internacional de dados</h2>
      <p>
        O site é hospedado pela Vercel, cuja infraestrutura pode processar dados
        nos Estados Unidos. Essa transferência internacional observa o art. 33 da
        LGPD e se limita ao necessário para hospedar o site e gerar métricas
        agregadas de desempenho.
      </p>

      <h2>7. Por quanto tempo guardamos</h2>
      <p>
        As métricas agregadas de desempenho são mantidas conforme os prazos da
        Vercel e não permitem identificar você. As mensagens enviadas por e-mail
        ou redes sociais são mantidas pelo tempo necessário ao atendimento da sua
        solicitação e ao cumprimento de eventuais obrigações legais.
      </p>

      <h2>8. Seus direitos como titular</h2>
      <p>
        A LGPD (art. 18) garante a você, entre outros, os direitos de confirmação
        da existência de tratamento, acesso, correção, anonimização, bloqueio ou
        eliminação de dados, portabilidade, informação sobre compartilhamento e
        revogação do consentimento. Para exercer qualquer um deles, entre em
        contato pelo e-mail{" "}
        <a href={`mailto:${legal.controller.email}`}>{legal.controller.email}</a>.
        Responderemos no prazo de até <strong className="text-foreground">15 dias</strong>{" "}
        (LGPD, art. 19).
      </p>

      <h2>9. Segurança</h2>
      <p>
        O site opera integralmente sobre HTTPS, com criptografia em trânsito. Os
        dados tratados são minimizados ao estritamente necessário (LGPD, art. 46),
        e o acesso a eventuais mensagens é restrito ao próprio controlador.
      </p>

      <h2>10. Cookies</h2>
      <p>
        Este site não utiliza cookies de rastreamento ou de publicidade. O único
        armazenamento local é usado para lembrar que você já viu o aviso de
        privacidade. Detalhes na{" "}
        <Link href="/cookies">Política de Cookies</Link>.
      </p>

      <h2>11. Menores de idade</h2>
      <p>
        Este site não é direcionado a crianças ou adolescentes e não coleta
        intencionalmente dados de menores de 18 anos.
      </p>

      <h2>12. Alterações desta política</h2>
      <p>
        Esta política pode ser atualizada. A data de última atualização e a versão
        aparecem no topo desta página. Mudanças relevantes serão refletidas aqui,
        com nova data de vigência.
      </p>

      <h2>13. Contato e Autoridade Nacional</h2>
      <p>
        Dúvidas sobre privacidade podem ser enviadas para{" "}
        <a href={`mailto:${legal.controller.email}`}>{legal.controller.email}</a>.
        Você também tem o direito de peticionar à Autoridade Nacional de Proteção
        de Dados (ANPD) em relação ao tratamento dos seus dados.
      </p>
    </LegalArticle>
  );
}
