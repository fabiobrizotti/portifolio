import type { Metadata } from "next";
import Link from "next/link";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: "Termos de Uso | Fabio Brizotti",
  description:
    "Condições de uso do site fabiobrizotti.com.br e informações sobre propriedade intelectual e responsabilidade.",
  alternates: { canonical: `${legal.site.url}/termos` },
};

export default function TermosPage() {
  return (
    <LegalArticle title="Termos de Uso" updatedAt={legal.updatedAt}>
      <p>
        Estes Termos de Uso regulam o acesso e a utilização do site{" "}
        <strong className="text-foreground">{legal.site.domain}</strong>. Ao navegar
        por ele, você concorda com as condições abaixo.
      </p>

      <h2>1. Aceitação e objeto</h2>
      <p>
        Este é um site de portfólio profissional, de caráter informativo, mantido
        por {legal.controller.name}. O objetivo é apresentar trabalhos, projetos e
        conteúdos técnicos. A navegação é livre e gratuita.
      </p>
      <p>
        <strong className="text-foreground">Acesso e uso deste site não criam
        qualquer vínculo contratual, societário, de consumo, de mandato ou de
        prestação de serviços</strong> entre o visitante e o controlador. Este é
        um portfólio informativo; eventuais contratações dependem de proposta e
        contrato separados, firmados entre as partes interessadas.
      </p>

      <h2>2. Uso permitido e vedações</h2>
      <p>Você pode navegar, ler e compartilhar os links deste site. É vedado:</p>
      <ul>
        <li>usar o site para fins ilícitos ou que violem direitos de terceiros;</li>
        <li>
          tentar comprometer a segurança, a disponibilidade ou a integridade do
          site;
        </li>
        <li>
          reproduzir comercialmente o conteúdo sem autorização, ressalvados os
          usos permitidos pela lei de direitos autorais.
        </li>
      </ul>

      <h2>3. Propriedade intelectual</h2>
      <p>
        Textos, imagens, marcas, layout e código deste site são protegidos pela
        Lei de Direitos Autorais (Lei nº 9.610/1998) e pertencem a{" "}
        {legal.controller.name} ou a seus respectivos titulares. Citações são
        bem-vindas desde que acompanhadas de atribuição e link para a fonte.
      </p>
      <p>
        Marcas, nomes comerciais, logotipos e nomes de produtos de terceiros
        citados neste site ou no blog (tais como WhatsApp, n8n, GitHub, LinkedIn,
        Docker, RabbitMQ, PostgreSQL, Gemini, LiteLLM, Langfuse, Tailscale,
        ClickHouse, pgvector, HNSW, Evolution API e outros) pertencem aos seus
        respectivos titulares. A menção a tais marcas tem finalidade
        exclusivamente descritiva e informativa, <strong>não indicando
        afiliação, patrocínio, endosso ou parceria</strong> com os detentores
        dessas marcas.
      </p>

      <h2>4. Links externos</h2>
      <p>
        O site contém links para plataformas de terceiros (como GitHub e
        LinkedIn). Não controlo esses ambientes, e o uso deles é regido pelos
        próprios termos e políticas. Não me responsabilizo pelo conteúdo ou pelas
        práticas de sites externos.
      </p>

      <h2>5. Limitação de responsabilidade</h2>
      <p>
        O conteúdo é fornecido &ldquo;como está&rdquo;, com finalidade
        informativa. O uso das informações é de responsabilidade do visitante. Não
        garanto disponibilidade ininterrupta nem ausência de erros, embora trabalhe
        para mantê-los ao mínimo.
      </p>

      <h2>6. Privacidade</h2>
      <p>
        O tratamento de dados pessoais é descrito na{" "}
        <Link href="/privacidade">Política de Privacidade</Link> e na{" "}
        <Link href="/cookies">Política de Cookies</Link>.
      </p>

      <h2>7. Alterações</h2>
      <p>
        Estes termos podem ser atualizados a qualquer momento. A versão vigente é
        sempre a desta página, com a data indicada no topo.
      </p>

      <h2>8. Legislação e foro</h2>
      <p>
        Estes termos são regidos pela legislação brasileira. Eventuais
        controvérsias serão resolvidas no foro da comarca de{" "}
        <strong className="text-foreground">Tietê/SP</strong>, salvo disposição legal
        em contrário.
      </p>

      <h2>9. Contato</h2>
      <p>
        Dúvidas sobre estes termos:{" "}
        <a href={`mailto:${legal.controller.email}`}>{legal.controller.email}</a>.
      </p>
    </LegalArticle>
  );
}
