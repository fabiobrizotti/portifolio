"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "consent-v1";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      // localStorage indisponível (modo privado/bloqueado): não quebra a página.
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // se não der para gravar, apenas esconde nesta sessão.
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de privacidade"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-50 rounded-xl border border-zinc-700 bg-zinc-900 p-4 text-sm text-zinc-300 shadow-lg"
    >
      <p>
        Este site usa métricas anônimas de desempenho (sem cookies de
        rastreamento). Saiba mais na{" "}
        <Link className="underline underline-offset-2 hover:text-white" href="/cookies">
          Política de Cookies
        </Link>
        .
      </p>
      <button
        onClick={dismiss}
        className="mt-3 rounded-lg bg-white px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-zinc-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Entendi
      </button>
    </div>
  );
}
