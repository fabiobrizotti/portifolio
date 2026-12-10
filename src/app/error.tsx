"use client";

import { useEffect } from "react";
import { RefreshCw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log exception safely without crashing the UI
    console.error("Aplicação encontrou uma exceção:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
      <div className="w-full max-w-md text-center space-y-6 rounded-2xl bg-card/50 border border-border/80 p-10">
        {/* Status pill, same style as the Hero badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-card/90 border border-border text-foreground">
          <span className="w-1.5 h-1.5 rounded-[1px] bg-brand animate-pulse" />
          <span>Recuperação de falha</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            Algo inesperado aconteceu
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
            O sistema isolou o erro para proteger sua navegação. Você pode
            recarregar o componente ou retornar ao início.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-card text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Tentar novamente</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-card border border-border text-foreground hover:text-foreground hover:border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Retornar ao Início</span>
          </Link>
        </div>
      </div>
    </div>
  );
}