export const THEME_STORAGE_KEY = "color-scheme";

export type Theme = "system" | "light" | "dark";
export type ColorScheme = "light dark" | "light" | "dark";

export function parseTheme(value: string | null): Theme {
  return value === "light" || value === "dark" || value === "system"
    ? value
    : "system";
}

export function colorSchemeForTheme(theme: Theme): ColorScheme {
  return theme === "system" ? "light dark" : theme;
}

export function storedValueForTheme(theme: Theme): "light" | "dark" | null {
  return theme === "system" ? null : theme;
}

// The bootstrap script is inlined as raw JS before paint, so it cannot import
// BRAND_COLORS. These two literals mirror BRAND_COLORS.page.light/dark.
export const THEME_BOOTSTRAP_SCRIPT = `try{const k="${THEME_STORAGE_KEY}",s=localStorage.getItem(k),x=s==="light"||s==="dark"?s:null,t=x??"light dark";if(s!==null&&!x)localStorage.removeItem(k);document.querySelector('meta[name="color-scheme"]').content=t;document.documentElement.style.colorScheme=t;const m=document.querySelector('meta[name="theme-color"]');if(m){const r=x??(typeof matchMedia==="function"&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");m.content=r==="light"?"#f7f7f5":"#090a0f"}}catch(e){}`;
