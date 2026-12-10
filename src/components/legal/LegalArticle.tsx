import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { legal } from "@/data/legal";

export function LegalArticle({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-card/10 blur-[120px] pointer-events-none rounded-full" />

      <main id="conteudo" className="max-w-3xl mx-auto px-6 py-24 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Voltar ao site
        </Link>

        <article>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-2">
            {title}
          </h1>
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-10">
            Última atualização: {updatedAt} · versão {legal.version}
          </p>

          <div className="space-y-6 text-foreground leading-relaxed [&_h2]:text-foreground [&_h2]:text-xl [&_h2]:font-medium [&_h2]:mt-10 [&_h2]:mb-1 [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
            {children}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
