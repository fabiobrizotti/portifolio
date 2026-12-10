import Link from "next/link";
import { legal } from "@/data/legal";

const legalLinks = [
  { href: "/privacidade", label: "Privacidade" },
  { href: "/termos", label: "Termos de Uso" },
  { href: "/cookies", label: "Cookies" },
  { href: "/acessibilidade", label: "Acessibilidade" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-4 text-xs text-muted-foreground">
        <nav
          aria-label="Links legais"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {legalLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="text-center leading-relaxed max-w-xl">
          Este site não usa cookies de rastreamento. Métricas anônimas de
          desempenho via Vercel Speed Insights.
        </p>

        <p className="text-center leading-relaxed">
          © {new Date().getFullYear()} {legal.controller.name} —{" "}
          {legal.controller.type} · {legal.controller.location} ·{" "}
          <a
            href={`mailto:${legal.controller.email}`}
            className="hover:text-foreground transition-colors underline underline-offset-2"
          >
            {legal.controller.email}
          </a>
        </p>
      </div>
    </footer>
  );
};
