"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  colorSchemeForTheme,
  parseTheme,
  storedValueForTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";
import { BRAND_COLORS } from "@/lib/brand-palette";

const THEME_LABELS: Record<Theme, string> = {
  system: "Sistema",
  light: "Claro",
  dark: "Escuro",
};

const THEME_ICONS: Record<Theme, React.ReactNode> = {
  system: <Monitor className="w-4 h-4" />,
  light: <Sun className="w-4 h-4" />,
  dark: <Moon className="w-4 h-4" />,
};

const THEMES: Theme[] = ["system", "light", "dark"];

function applyTheme(theme: Theme) {
  const colorScheme = colorSchemeForTheme(theme);
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", colorScheme);
  }
  document.documentElement.style.colorScheme = colorScheme;

  // Update theme-color meta tag for browser UI (address bar, etc.)
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    // For system theme, resolve to actual preference
    const resolvedTheme = theme === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : theme;
    themeColorMeta.setAttribute(
      "content",
      resolvedTheme === "light" ? BRAND_COLORS.page.light : BRAND_COLORS.page.dark
    );
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setTheme(parseTheme(localStorage.getItem(THEME_STORAGE_KEY)));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    applyTheme(theme);

    const storedValue = storedValueForTheme(theme);
    if (storedValue === null) {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, storedValue);
    }
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const handleStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        setTheme(parseTheme(event.newValue));
      }
    };
    window.addEventListener("storage", handleStorage);

    // Listen for system theme changes when using "system" theme
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };
    mediaQuery.addEventListener("change", handleSystemChange);

    return () => {
      window.removeEventListener("storage", handleStorage);
      mediaQuery.removeEventListener("change", handleSystemChange);
    };
  }, [mounted, theme]);

  // Sync focusedIndex with current theme when open
  useEffect(() => {
    if (open) {
      setFocusedIndex(THEMES.indexOf(theme));
    }
  }, [open, theme]);

  // Focus the currently selected option when menu opens
  useEffect(() => {
    if (open && optionRefs.current[focusedIndex]) {
      optionRefs.current[focusedIndex]?.focus();
    }
  }, [open, focusedIndex]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!open) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % THEMES.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setFocusedIndex((prev) => (prev - 1 + THEMES.length) % THEMES.length);
        break;
      case "Home":
        event.preventDefault();
        setFocusedIndex(0);
        break;
      case "End":
        event.preventDefault();
        setFocusedIndex(THEMES.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        handleSelect(THEMES[focusedIndex]);
        break;
    }
  };

  const handleSelect = (newTheme: Theme) => {
    setTheme(newTheme);
    setOpen(false);
    // Focus returns to trigger via Escape handler or here
    triggerRef.current?.focus();
  };

  const handleOptionClick = (newTheme: Theme) => {
    handleSelect(newTheme);
  };

  const handleTriggerClick = () => {
    setOpen((prev) => !prev);
  };

  if (!mounted) {
    return (
      <button
        className="p-1.5 text-muted-foreground hover:text-foreground transition-colors duration-300 ease-in-out rounded-md hover:bg-muted"
        aria-label="Tema"
        disabled
      >
        <Monitor className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        className="p-1.5 text-muted-foreground hover:text-foreground transition-colors duration-300 ease-in-out rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        aria-label={`Tema atual: ${THEME_LABELS[theme]}. Clique para alterar.`}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={handleTriggerClick}
        onKeyDown={handleKeyDown}
      >
        {THEME_ICONS[theme]}
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-full z-50 mt-1.5 w-36 origin-top-right rounded-md bg-popover border border-border shadow-lg focus:outline-none animate-in fade-in-0 zoom-in-95 duration-150">
            <ul className="py-1" role="listbox" aria-label="Selecionar tema" onKeyDown={handleKeyDown}>
              {THEMES.map((item, index) => (
                <li key={item} role="option" aria-selected={theme === item}>
                  <button
                    ref={(el) => { optionRefs.current[index] = el; }}
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-2 text-sm text-popover-foreground hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      theme === item && "bg-accent font-medium",
                    )}
                    onClick={() => handleOptionClick(item)}
                    id={`theme-option-${item}`}
                  >
                    {THEME_ICONS[item]}
                    <span>{THEME_LABELS[item]}</span>
                    {theme === item && (
                      <span className="ml-auto text-success" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

export default ThemeToggle;