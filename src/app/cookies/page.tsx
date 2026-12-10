import type { Metadata } from "next";
import Link from "next/link";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { legal } from "@/data/legal";

export const metadata: Metadata = {
  title: "Política de Cookies | Fabio Brizotti",
  description:
    "Quais cookies e armazenamentos o site fabiobrizotti.com.br utiliza (e por que não usa cookies de rastreamento).",
  alternates: { canonical: `${legal.site.url}/cookies` },
};

export default function CookiesPage() {
  return (
    <LegalArticle title="Política de Cookies" updatedAt={legal.updatedAt}>
      <p>
        Esta política explica o uso de cookies e de armazenamento local no site{" "}
        <strong className="text-foreground">{legal.site.domain}</strong>.
      </p>

      <h2>1. O que são cookies e armazenamento local</h2>
      <p>
        Cookies são pequenos arquivos gravados pelo navegador para lembrar
        informações entre visitas. O armazenamento local (localStorage) é um
        recurso semelhante, também mantido no seu navegador.
      </p>

      <h2>2. O que este site usa</h2>
      <p>
        <strong className="text-foreground">
          Este site não utiliza cookies de rastreamento, de publicidade ou de
          perfilamento.
        </strong>{" "}
        As métricas de desempenho são coletadas pelo Vercel Speed Insights de
        forma <em>cookieless</em>, ou seja, sem gravar cookies no seu dispositivo.
      </p>
      <p>
        O único armazenamento local utilizado serve para lembrar que você já viu o
        aviso de privacidade, evitando que ele reapareça a cada página. Esse dado
        fica no seu navegador e pode ser apagado a qualquer momento.
      </p>

      <h2>3. Cookies de terceiros</h2>
      <p>
        Ao clicar em links externos (GitHub, LinkedIn), as plataformas de destino
        podem definir seus próprios cookies, conforme as políticas delas. Esses
        cookies não são controlados por este site.
      </p>

      <h2>4. Como gerenciar cookies</h2>
      <p>
        Você pode bloquear ou apagar cookies e o armazenamento local pelas
        configurações do seu navegador. Como este site não depende de cookies para
        funcionar, bloqueá-los não prejudica a navegação.
      </p>

      <h2>5. Contato</h2>
      <p>
        Dúvidas sobre cookies:{" "}
        <a href={`mailto:${legal.controller.email}`}>{legal.controller.email}</a>.
        Veja também a <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </LegalArticle>
  );
}
