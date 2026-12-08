import { Navbar } from "@/components/Navbar";
import { BlogCard } from "@/components/BlogCard";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Blog | Fabio Brizotti",
  description:
    "Notas de engenharia sobre inteligência artificial, automação no WhatsApp, n8n e IA aplicada: arquitetura, automações e atendimento inteligente.",
  alternates: {
    canonical: "https://fabiobrizotti.com.br/blog",
    types: {
      "application/rss+xml": "https://fabiobrizotti.com.br/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://fabiobrizotti.com.br/blog",
    title: "Blog | Fabio Brizotti",
    description:
      "Notas de engenharia sobre inteligência artificial, automação no WhatsApp, n8n e IA aplicada.",
    siteName: "Fabio Brizotti",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Blog de Fabio Brizotti",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Fabio Brizotti",
    description:
      "Notas de engenharia sobre inteligência artificial, automação no WhatsApp, n8n e IA aplicada.",
    images: ["/opengraph-image"],
  },
};

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-zinc-800/10 blur-[120px] pointer-events-none rounded-full" />

      <Navbar />

      <main id="conteudo" className="max-w-4xl mx-auto px-6 relative z-10 pt-32 pb-16 space-y-8">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
            {"// Blog"}
          </p>
          <h1 className="text-xl font-medium text-white tracking-tight">
            Notas de engenharia
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed mt-2 max-w-2xl">
            Análises técnicas tiradas do campo: o que foi mantido, o que precisa
            de conserto e o veredito sem rodeio.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <BlogCard
            href="/blog/anne-ia"
            badge="Anne IA"
            title="Anne IA: o fim do vácuo no WhatsApp"
            description="Cinco minutos sem resposta custam a venda. Como a Anne atende na hora, com o tom da sua empresa, e segura o cliente até o fim."
            tags={["WhatsApp", "n8n", "Atendimento"]}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
// ponytail: coluna única com 1 post (regra bento N→N, sem célula vazia); md:grid-cols-2 quando chegar o 2º.
