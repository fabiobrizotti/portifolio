import Link from "next/link";
import { Home, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Subtle top ambient radial lighting, matching the Home page */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-card/10 blur-[120px] pointer-events-none rounded-full" />


      <main id="conteudo" className="max-w-4xl mx-auto px-6 relative z-10 pt-36 pb-16 flex items-center justify-center">
        <div className="w-full max-w-md text-center space-y-6 rounded-2xl bg-card/50 border border-border/80 p-10">
          {/* Status pill, same style as the Hero badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-card/90 border border-border text-foreground">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-brand animate-pulse" />
            <span>404 · Página não encontrada</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              Destino Inexistente
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
              A rota que você tentou acessar não foi localizada ou foi movida.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-card text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Retornar ao Início</span>
            </Link>
            <Link
              href="/#projetos"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-card border border-border text-foreground hover:text-foreground hover:border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
            >
              <span>Ver Projetos</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}