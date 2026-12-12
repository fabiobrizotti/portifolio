import Link from "next/link";
import { ArrowRight, MessageCircle, Settings2, Database, Users } from "lucide-react";
import { Rise } from "./motion";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AmbientLighting } from "@/components/AmbientLighting";
import { SITE_URL } from "@/data/site";

const baseUrl = SITE_URL;
const postUrl = `${baseUrl}/blog/anne-ia`;

export const metadata = {
  title: "Anne IA: o fim do vácuo no WhatsApp | Fabio Brizotti",
  description:
    "Cinco minutos sem resposta custam a venda. Como a Anne IA atende no WhatsApp com IA, entende texto e áudio, consulta estoque e passa para humano quando precisa.",
  authors: [{ name: "Fabio Brizotti", url: baseUrl }],
  alternates: { canonical: postUrl },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: postUrl,
    title: "Anne IA: o fim do vácuo no WhatsApp",
    description:
      "Atendimento inteligente no WhatsApp com IA: resposta imediata, tom da sua empresa, 24h por dia. Texto, áudio, estoque e preço na fonte.",
    siteName: "Fabio Brizotti",
    publishedTime: "2026-10-01T00:00:00-03:00",
    authors: ["Fabio Brizotti"],
    tags: ["inteligência artificial", "WhatsApp", "automação", "n8n"],
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Anne IA: o fim do vácuo no WhatsApp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anne IA: o fim do vácuo no WhatsApp",
    description:
      "Atendimento inteligente no WhatsApp com IA: resposta imediata, tom da sua empresa, 24h por dia.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
  headline: "Anne IA: o fim do vácuo no WhatsApp",
  description:
    "Como a Anne IA atende no WhatsApp com inteligência artificial: entende texto e áudio, consulta estoque e preço na fonte, e passa para humano quando precisa.",
  image: [`${baseUrl}/opengraph-image`],
  author: { "@type": "Person", name: "Fabio Brizotti", url: baseUrl },
  publisher: {
    "@type": "Person",
    name: "Fabio Brizotti",
    url: baseUrl,
    logo: { "@type": "ImageObject", url: `${baseUrl}/opengraph-image` },
  },
  datePublished: "2026-10-01",
  dateModified: "2026-10-01",
  inLanguage: "pt-BR",
  url: postUrl,
  keywords: "inteligência artificial, WhatsApp, automação, n8n, atendimento automatizado",
};

const faq = [
  {
    q: "O que é a Anne IA?",
    a: "A Anne IA é um atendimento automatizado para WhatsApp. Ela responde clientes com a inteligência artificial e o tom da sua empresa, entende texto e áudio, consulta estoque, preço e frete na fonte, e passa a conversa para um humano quando o caso exige.",
  },
  {
    q: "Como a Anne responde no WhatsApp?",
    a: "A pessoa escreve do jeito dela, sem menu de digite 1 ou 2. A Anne interpreta a mensagem, busca o dado atualizado antes de responder e devolve a resposta em blocos curtos, no ritmo de uma conversa humana.",
  },
  {
    q: "A Anne substitui o atendimento humano?",
    a: "Não. Ela cobre o primeiro atendimento e o repetitivo, e chama gente quando percebe um caso que precisa de pessoa, passando a conversa com contexto. O humano continua no controle dos assuntos que importam.",
  },
  {
    q: "Que tipos de negócio usam a Anne?",
    a: "Doceria, restaurante e varejo local que recebem pedido o dia todo, além de profissional liberal, prestador de serviço e operação B2B que precisa triar e responder mensagens repetidas com rapidez.",
  },
  {
    q: "A Anne inventa informação de estoque ou preço?",
    a: "O sistema consulta o dado na fonte antes de responder e monta o pedido com base no que está cadastrado. Quando a informação não existe, a arquitetura evita gerar conteúdo não verificado e aciona o atendimento humano. Como todo sistema baseado em LLM, alucinações são um risco inerente mitigado — não eliminado — por projeto (RAG com citações, validação de ferramentas, handoff humano).",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

function SectionLabel({ children }: { children: string }) {
  return (
    <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
      {children}
    </h2>
  );
}

export default function AnneIaPost() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AmbientLighting />


      <main id="conteudo" className="max-w-4xl mx-auto px-6 relative z-10 pt-32 pb-16 space-y-12">
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: "Anne IA" },
          ]}
        />

        {/* Hero */}
        <div className="space-y-4">
          <Rise instant>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-success/10 border border-success/20 text-success">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span>Anne IA</span>
            </div>
          </Rise>
          <Rise instant delay={0.08}>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Anne IA: o fim do vácuo no WhatsApp
            </h1>
          </Rise>
          <Rise instant delay={0.16}>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Cinco minutos sem resposta e o cliente já abriu o concorrente. A
              Anne responde na hora, com o tom da sua empresa, e segura a venda
              até o fim.
            </p>
          </Rise>
          <Rise instant delay={0.24}>
            <div className="flex flex-wrap gap-2 pt-1">
              {["WhatsApp", "n8n", "Evolution API", "Atendimento"].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-card/50 border border-border/50 text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </Rise>
        </div>

        {/* O problema */}
        <Rise>
        <section className="space-y-4">
          <div>
            <SectionLabel>{"// O problema"}</SectionLabel>
            <h3 className="text-xl font-medium text-foreground tracking-tight">
              Cinco minutos de silêncio custam a venda
            </h3>
          </div>
          <div className="space-y-3 text-sm text-foreground leading-relaxed">
            <p>
              Quem toca operação sabe como é. Você está embalando pedido,
              conferindo estoque, atendendo no balcão. Cinco minutos passam
              rápido para quem está trabalhando.
            </p>
            <p>
              Para quem mandou mensagem, passam devagar. No WhatsApp a intenção
              de compra é imediata. Se a resposta demora, a pessoa chama o
              próximo da lista. Rapidez no primeiro contato é parte da venda,
              não só suporte.
            </p>
            <p>
              Vi isso de perto nos 9 meses de B&amp;B Doceria. A Anne nasceu
              para cobrir esse intervalo. Ela atende na hora, entende texto e
              áudio, e resolve a dúvida até o fim sem parecer menu de
              telemarketing.
            </p>
          </div>
        </section>
        </Rise>

        {/* Como funciona */}
        <Rise>
        <section className="space-y-4">
          <div>
            <SectionLabel>{"// Como funciona"}</SectionLabel>
            <h3 className="text-xl font-medium text-foreground tracking-tight">
              O que ela faz
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                icon: MessageCircle,
                color: "text-success",
                t: "Conversa de verdade",
                d: "Sem menu de digite 1 ou 2. A pessoa escreve do jeito dela, manda áudio se quiser, e a Anne responde no mesmo ritmo.",
              },
              {
                icon: Settings2,
                color: "text-warning",
                t: "Tom da casa",
                d: "Formal, direto ou mais acolhedor. Preço, regra de negócio e limite de atuação entram como parâmetro. Ela fala do jeito que o negócio pede.",
              },
              {
                icon: Database,
                color: "text-info",
                t: "Consulta na fonte",
                d: "Estoque, frete, forma de pagamento. Ela checa o dado atualizado antes de responder e monta pedido complexo sem inventar.",
              },
              {
                icon: Users,
                color: "text-foreground",
                t: "Chama gente quando precisa",
                d: "Tem hora que é caso para humano. Ela percebe e passa a conversa com contexto, em vez de enrolar o cliente.",
              },
            ].map((c) => (
              <div
                key={c.t}
                className="p-4 rounded-xl bg-card/60 border border-border/60 space-y-2"
              >
                <c.icon className={`w-4 h-4 ${c.color}`} />
                <h4 className="text-xs font-semibold tracking-wide uppercase font-mono text-foreground">
                  {c.t}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </section>
        </Rise>

        {/* Além do delivery */}
        <Rise>
        <section className="space-y-4">
          <div>
            <SectionLabel>{"// Além do delivery"}</SectionLabel>
            <h3 className="text-xl font-medium text-foreground tracking-tight">
              WhatsApp como canal principal
            </h3>
          </div>
          <div className="space-y-3 text-sm text-foreground leading-relaxed">
            <p>
              Funciona para doceria, restaurante e varejo local que recebe
              pedido o dia todo. Mas o uso não para aí.
            </p>
            <p>
              Vale para profissional liberal também. Um advogado que passa o
              dia em audiência não tem como responder dúvida repetida de
              cliente na hora, mas deixar no vácuo passa descaso. A Anne
              segura esse primeiro atendimento, responde o básico e separa o
              que é urgente de verdade.
            </p>
            <p>
              Prestador de serviço usa para triar chamado. Operação B2B usa
              para cotação e acompanhamento. Equipe interna usa para triagem
              rápida entre setores. Onde hoje tem uma caixa de entrada lotada,
              dá para colocar a Anne na frente respondendo o repetitivo.
            </p>
          </div>
        </section>
        </Rise>

        {/* Detalhe */}
        <Rise>
        <section className="space-y-4">
          <div>
            <SectionLabel>{"// Detalhe"}</SectionLabel>
            <h3 className="text-xl font-medium text-foreground tracking-tight">
              Para não parecer robô
            </h3>
          </div>
          <div className="space-y-3 text-sm text-foreground leading-relaxed">
            <p>
              Resposta longa chega quebrada em blocos curtos, que cabem na tela
              do celular. O status de digitando aparece antes da resposta, como
              numa conversa normal. É velocidade de máquina com ritmo de
              pessoa.
            </p>
          </div>
        </section>
        </Rise>

        {/* Fechamento */}
        <Rise>
        <section className="rounded-2xl bg-card/50 border border-border/80 p-6 sm:p-8 space-y-3">
          <h3 className="text-xs font-semibold tracking-wide uppercase font-mono text-foreground">
            Fechamento
          </h3>
          <p className="text-sm text-foreground leading-relaxed">
            A conta é simples. Sem espera, menos venda perdida. Com resposta
            imediata, o cliente fica. A Anne fica no WhatsApp 24 horas por dia,
            respondendo com os dados do seu negócio e passando para a equipe
            quando o assunto aperta.
          </p>
        </section>
        </Rise>

        {/* FAQ */}
        <Rise>
        <section className="space-y-4" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-xl font-medium text-foreground tracking-tight">
            Perguntas frequentes
          </h2>
          <dl className="space-y-4">
            {faq.map((item) => (
              <div key={item.q} className="rounded-xl bg-card/50 border border-border/60 p-4">
                <dt className="font-medium text-foreground">{item.q}</dt>
                <dd className="mt-2 text-sm text-foreground leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
            }}
          />
        </section>
        </Rise>

        {/* CTA fluxo */}
        <Rise>
        <section className="rounded-2xl border border-success/20 bg-success/5 p-6 sm:p-8 space-y-3">
          <h3 className="text-xl font-medium text-foreground tracking-tight">
            Quer ver como funciona por dentro?
          </h3>
          <p className="text-sm text-foreground leading-relaxed">
            Da mensagem que chega até a resposta na hora: o passo a passo
            visual do atendimento da Anne.
          </p>
          <Link
            href="/blog/anne-ia/workflow"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-success text-foreground hover:bg-success transition-colors"
          >
            Ver o fluxo de atendimento <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
        </Rise>

        {/* Disclaimer discreto */}
        <p className="text-xs text-muted-foreground text-center max-w-3xl mx-auto">
          Este artigo descreve um estudo de caso técnico de caráter informativo.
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
