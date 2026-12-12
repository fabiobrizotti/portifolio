"use client";

import { portfolioData } from "@/data/portfolioData";
import { Clock, Check } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

const { email, social, location, availabilityStatus } = portfolioData.personal;

type MenuItemKind = "link" | "copy";

interface BaseMenuItem {
  id: string;
  label: string;
  kind: MenuItemKind;
}

interface LinkMenuItem extends BaseMenuItem {
  kind: "link";
  href: string;
  external: boolean;
}

interface CopyMenuItem extends BaseMenuItem {
  kind: "copy";
}

type MenuItem = LinkMenuItem | CopyMenuItem;

const baseMenuItems: MenuItem[] = [
  { id: "email", label: "Enviar e-mail", kind: "link", href: `mailto:${email}`, external: false },
  { id: "copy", label: "Copiar e-mail", kind: "copy" },
  { id: "github", label: "GitHub", kind: "link", href: social.github, external: true },
  { id: "linkedin", label: "LinkedIn", kind: "link", href: social.linkedin, external: true },
];

const SpriteFrame = ({ activeIndex, copied }: { activeIndex: number; copied: boolean }) => {
  const sprites = [
    // 0: Envelope (email) - pure pixel art with only <rect>
    (
      <svg
        key="envelope"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="absolute inset-0 p-3"
        aria-hidden="true"
      >
        <rect x="1" y="3" width="14" height="1" className="fill-foreground" />
        <rect x="1" y="12" width="14" height="1" className="fill-foreground" />
        <rect x="1" y="4" width="1" height="8" className="fill-foreground" />
        <rect x="14" y="4" width="1" height="8" className="fill-foreground" />
        <rect x="2" y="4" width="1" height="1" className="fill-foreground" />
        <rect x="13" y="4" width="1" height="1" className="fill-foreground" />
        <rect x="3" y="5" width="1" height="1" className="fill-foreground" />
        <rect x="12" y="5" width="1" height="1" className="fill-foreground" />
        <rect x="4" y="6" width="1" height="1" className="fill-foreground" />
        <rect x="11" y="6" width="1" height="1" className="fill-foreground" />
        <rect x="5" y="7" width="1" height="1" className="fill-foreground" />
        <rect x="10" y="7" width="1" height="1" className="fill-foreground" />
        <rect x="6" y="8" width="1" height="1" className="fill-foreground" />
        <rect x="9" y="8" width="1" height="1" className="fill-foreground" />
        <rect x="7" y="9" width="2" height="1" className="fill-accent" />
      </svg>
    ),
    // 1: Clipboard/Check (copy) - switches to check when copied, pure <rect> only
    copied ? (
      <svg
        key="check"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="absolute inset-0 p-3"
        aria-hidden="true"
      >
        {/* Check mark - pixel art */}
        <rect x="5" y="8" width="1" height="1" className="fill-accent" />
        <rect x="6" y="9" width="1" height="1" className="fill-accent" />
        <rect x="7" y="10" width="1" height="1" className="fill-accent" />
        <rect x="8" y="10" width="1" height="1" className="fill-accent" />
        <rect x="9" y="9" width="1" height="1" className="fill-accent" />
        <rect x="10" y="8" width="1" height="1" className="fill-accent" />
        <rect x="11" y="7" width="1" height="1" className="fill-accent" />
        {/* Clipboard outline */}
        <rect x="2" y="2" width="12" height="12" className="fill-none stroke-foreground stroke-[1]" />
        <rect x="5" y="0" width="6" height="2" className="fill-foreground" />
        <rect x="5" y="6" width="6" height="1" className="fill-foreground" />
        <rect x="5" y="9" width="6" height="1" className="fill-foreground" />
        <rect x="5" y="12" width="3" height="1" className="fill-foreground" />
      </svg>
    ) : (
      <svg
        key="clipboard"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="absolute inset-0 p-3"
        aria-hidden="true"
      >
        {/* Clipboard outline */}
        <rect x="2" y="2" width="12" height="12" className="fill-none stroke-foreground stroke-[1]" />
        <rect x="5" y="0" width="6" height="2" className="fill-foreground" />
        {/* Paper lines */}
        <rect x="5" y="5" width="6" height="1" className="fill-foreground" />
        <rect x="5" y="8" width="6" height="1" className="fill-foreground" />
        <rect x="5" y="11" width="6" height="1" className="fill-foreground" />
        <rect x="5" y="13" width="4" height="1" className="fill-foreground" />
      </svg>
    ),
    // 2: Terminal/Code (GitHub) - pure <rect> only
    (
      <svg
        key="terminal"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="absolute inset-0 p-3"
        aria-hidden="true"
      >
        {/* Terminal window */}
        <rect x="2" y="2" width="12" height="12" className="fill-none stroke-foreground stroke-[1]" />
        <rect x="2" y="2" width="12" height="2" className="fill-muted-foreground" />
        {/* Terminal prompt >_ */}
        <rect x="4" y="6" width="1" height="1" className="fill-foreground" />
        <rect x="5" y="6" width="1" height="1" className="fill-foreground" />
        <rect x="6" y="5" width="1" height="3" className="fill-foreground" />
        <rect x="7" y="6" width="1" height="1" className="fill-accent" />
        {/* Code brackets */}
        <rect x="10" y="5" width="1" height="5" className="fill-foreground" />
        <rect x="10" y="5" width="2" height="1" className="fill-foreground" />
        <rect x="10" y="9" width="2" height="1" className="fill-foreground" />
        <rect x="11" y="6" width="1" height="3" className="fill-foreground" />
      </svg>
    ),
    // 3: Badge/ID Card (LinkedIn) - pure <rect> only
    (
      <svg
        key="badge"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="absolute inset-0 p-3"
        aria-hidden="true"
      >
        {/* Badge outline */}
        <rect x="2" y="3" width="12" height="10" className="fill-none stroke-foreground stroke-[1]" />
        {/* Avatar - pixel art circle approximation */}
        <rect x="6" y="5" width="4" height="1" className="fill-foreground" />
        <rect x="5" y="6" width="6" height="1" className="fill-foreground" />
        <rect x="5" y="7" width="6" height="1" className="fill-foreground" />
        <rect x="6" y="8" width="4" height="1" className="fill-foreground" />
        {/* Name line */}
        <rect x="5" y="10" width="6" height="1" className="fill-foreground" />
        {/* Detail line */}
        <rect x="6" y="12" width="4" height="1" className="fill-muted-foreground" />
      </svg>
    ),
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      {sprites.map((sprite, index) => (
        <span
          key={index}
          className={cn(
            "transition-opacity duration-150",
            index === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
          {sprite}
        </span>
      ))}
    </div>
  );
};

interface DynamicCursorItemProps {
  index: number;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  setRef: (el: HTMLElement | null) => void;
  item: MenuItem;
  handleCopyEmail: () => Promise<void>;
}

const DynamicCursorItem = ({
  index,
  activeIndex,
  setActiveIndex,
  setRef,
  item,
  handleCopyEmail,
}: DynamicCursorItemProps) => {
  const isActive = index === activeIndex;

  const handleMouseEnter = () => setActiveIndex(index);
  const handleFocus = () => setActiveIndex(index);

  const commonClasses = cn(
    "inline-flex items-center gap-2 px-3 py-2 text-sm font-mono text-foreground w-full text-left",
    "hover:bg-muted transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
    "min-h-[44px]"
  );

  const cursorSpan = (
    <span
      className={cn(
        "text-accent font-mono select-none transition-opacity duration-150 w-4 flex-shrink-0",
        isActive ? "opacity-100" : "opacity-0"
      )}
      aria-hidden="true"
    >
      ▶
    </span>
  );

  if (item.kind === "copy") {
    return (
      <li>
        <button
          ref={setRef}
          type="button"
          onClick={handleCopyEmail}
          onMouseEnter={handleMouseEnter}
          onFocus={handleFocus}
          className={commonClasses}
          aria-label="Copiar endereço de e-mail"
        >
          {cursorSpan}
          <span className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
            {item.label}
            <span className="text-muted-foreground truncate">{email}</span>
          </span>
        </button>
      </li>
    );
  }

  return (
    <li>
      <a
        ref={setRef}
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        onMouseEnter={handleMouseEnter}
        onFocus={handleFocus}
        className={commonClasses}
        aria-label={`${item.label}${item.external ? ` - ${item.href}` : ""}`}
      >
        {cursorSpan}
        <span>{item.label}</span>
      </a>
    </li>
  );
};

export const Contact = () => {
  const [time, setTime] = useState<string>("--:-- BRT");
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const itemElements = useRef<Array<HTMLElement | null>>(new Array(baseMenuItems.length).fill(null));
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(`${formatter.format(now)} BRT`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60_000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API failed silently
    }
  }, []);

  // Cleanup copy timeout on unmount
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const newIndex = e.key === "ArrowUp"
        ? (activeIndex === 0 ? baseMenuItems.length - 1 : activeIndex - 1)
        : (activeIndex === baseMenuItems.length - 1 ? 0 : activeIndex + 1);
      setActiveIndex(newIndex);
      requestAnimationFrame(() => {
        itemElements.current[newIndex]?.focus();
      });
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      itemElements.current[activeIndex]?.click();
    }
  };

  const setItemRef = useCallback((index: number) => (el: HTMLElement | null) => {
    itemElements.current[index] = el;
  }, []);

  return (
    <section id="contato" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header - matches Skills/Projects exactly */}
        <div className="mb-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
            // 05. CONTATO
          </h2>
        </div>

        {/* Main dialog box */}
        <article className="bg-card border border-border rounded-sm overflow-hidden">
          {/* Top status bar */}
          <header className="border-b border-border px-4 py-3 font-mono text-xs uppercase tracking-wider flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-accent flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{availabilityStatus}</span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="flex items-center gap-1">{location}</span>
              <span className="flex items-center gap-1 tabular-nums">
                <Clock className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
                {mounted ? time : "--:-- BRT"}
              </span>
            </div>
          </header>

          {/* Body: sprite frame + dialog + dynamic cursor menu */}
          <div className="p-4 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Left: Sprite frame */}
              <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 border border-border bg-background relative">
                <SpriteFrame activeIndex={activeIndex} copied={copied} />
              </div>

              {/* Right: Dialog text + cursor menu */}
              <div className="flex-1 min-w-0 space-y-4">
                {/* Dialog lines */}
                <div className="space-y-2">
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                    Vamos construir algo juntos.
                  </p>
                  <p className="text-muted-foreground">
                    Automações, sistemas com IA e arquitetura de software.
                  </p>
                </div>

                {/* Cursor menu */}
                <nav aria-label="Ações de contato" onKeyDown={handleKeyDown} className="space-y-1">
                  <ul className="space-y-1" role="list">
                    {baseMenuItems.map((item, index) => (
                      <DynamicCursorItem
                        key={item.id}
                        index={index}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                        setRef={setItemRef(index)}
                        item={item}
                        handleCopyEmail={handleCopyEmail}
                      />
                    ))}
                  </ul>
                </nav>

                {/* Keyboard hint bar (desktop only) */}
                <div className="hidden sm:block border-t border-border pt-3 text-xs font-mono text-muted-foreground">
                  <kbd className="px-1.5 py-0.5 border border-border rounded bg-background">↑↓</kbd> NAVEGAR &nbsp;
                  <kbd className="px-1.5 py-0.5 border border-border rounded bg-background">ENTER</kbd> SELECIONAR
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Copy feedback toast */}
        {copied && (
          <div
            className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-up-2"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="bg-card border border-border/60 rounded-lg px-4 py-2.5 shadow-lg flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
              <span>E-mail copiado para a área de transferência</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};