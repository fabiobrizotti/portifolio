import Link from "next/link";
import { Rise } from "../motion";
import { WorkflowNodes } from "./nodes";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AmbientLighting } from "@/components/AmbientLighting";
import { SITE_URL } from "@/data/site";

const baseUrl = SITE_URL;
const postUrl = `${baseUrl}/blog/anne-ia/workflow`;

const stepNames = [
  "Recepção e organização do contato",
  "Controle de ritmo e proteção",
  "Pausa para atendimento humano",
  "Separação de texto, imagem e áudio",
  "Fila organizada de mensagens",
  "Junta as mensagens antes de responder",
  "Última checagem antes de responder",
  "Assume a identidade da empresa",
  "O cérebro e as ferramentas",
  "Despacho e fila de saída",
  "Retira o recado com segurança",
  "Fatia a resposta para o celular",
  "Entrega no ritmo humano",
];

export const metadata = {
  title: "Como a Anne organiza seu WhatsApp | Fabio Brizotti",
  description:
    "Veja o passo a passo de como a Anne recebe, organiza e responde cada mensagem do seu WhatsApp — sem travar a loja nos momentos de pico.",
  authors: [{ name: "Fabio Brizotti", url: baseUrl }],
  alternates: { canonical: postUrl },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: postUrl,
    title: "Como a Anne organiza seu WhatsApp",
    description:
      "Do primeiro oi até a resposta: o fluxo que mantém seu WhatsApp organizado mesmo nos dias de pico.",
    siteName: "Fabio Brizotti",
    publishedTime: "2026-10-02T00:00:00-03:00",
    authors: ["Fabio Brizotti"],
    tags: ["WhatsApp", "automação", "atendimento"],
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Como a Anne organiza seu WhatsApp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Como a Anne organiza seu WhatsApp",
    description:
      "Do primeiro oi até a resposta: o fluxo que mantém seu WhatsApp organizado mesmo nos dias de pico.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Como a Anne organiza seu WhatsApp",
  description:
    "Fluxo de atendimento automatizado no WhatsApp: recepção, proteção, pausa humana, triagem e fila.",
  image: `${baseUrl}/opengraph-image`,
  inLanguage: "pt-BR",
  url: postUrl,
  datePublished: "2026-10-02",
  dateModified: "2026-10-02",
  step: stepNames.map((name, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name,
  })),
};

export default function WorkflowPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AmbientLighting />


      <main id="conteudo" className="max-w-3xl mx-auto px-6 relative z-10 pt-32 pb-16 space-y-10">
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: "Anne IA", href: "/blog/anne-ia" },
            { label: "Fluxo de atendimento" },
          ]}
        />

        {/* Cabeçalho */}
        <div className="space-y-4">
          <Rise instant>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-success/10 border border-success/20 text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span>Anne IA · Por dentro do fluxo</span>
            </div>
          </Rise>
          <Rise instant delay={0.08}>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Como a Anne organiza seu WhatsApp
            </h1>
          </Rise>
          <Rise instant delay={0.16}>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              O objetivo desse fluxo é resolver o gargalo que muitas empresas
              enfrentam no WhatsApp, onde clientes esperam muito tempo na fila
              para tirar dúvidas simples e repetitivas sobre preços, horários
              ou informações básicas.
            </p>
          </Rise>
        </div>

        {/* Fluxo */}
        <section aria-label="Etapas do atendimento">
          <WorkflowNodes />
        </section>

        {/* Fechamento */}
        <Rise>
          <section className="rounded-2xl bg-card/50 border border-border/80 p-6 sm:p-8 space-y-3">
            <h2 className="text-xs font-semibold tracking-wide uppercase font-mono text-foreground">
              No fim das contas
            </h2>
            <p className="text-sm text-foreground leading-relaxed">
              Nenhuma mensagem se perde, ninguém espera demais e sua equipe só
              pega o que realmente precisa de gente. Quer ver a história
              completa?{" "}
              <Link
                href="/blog/anne-ia"
                className="text-success hover:text-success underline underline-offset-4"
              >
                Volte ao artigo da Anne IA
              </Link>
              .
            </p>
          </section>
        </Rise>

        {/* Disclaimer discreto */}
        <p className="text-xs text-muted-foreground text-center max-w-3xl mx-auto">
          Esta página descreve um estudo de caso técnico de caráter informativo.
          Não constitui oferta de serviço, garantia de resultado ou vínculo
          contratual. Marcas citadas (WhatsApp, n8n, GitHub, LinkedIn, Docker,
          RabbitMQ, PostgreSQL, Gemini, LiteLLM, Langfuse, Tailscale, ClickHouse,
          pgvector, HNSW, Evolution API e outras) pertencem aos seus respectivos
          titulares; não há afiliação, patrocínio ou endosso.
        </p>
      </main>
      <Footer />
    </div>
  );
}
