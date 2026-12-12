import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Theme is driven by the `color-scheme` meta tag and CSS `light-dark()`.
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "color-mix(in srgb, var(--background) calc(<alpha-value> * 100%), transparent)",
        },
        foreground: {
          DEFAULT: "color-mix(in srgb, var(--foreground) calc(<alpha-value> * 100%), transparent)",
        },
        card: {
          DEFAULT: "color-mix(in srgb, var(--card) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--card-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        popover: {
          DEFAULT: "color-mix(in srgb, var(--popover) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--popover-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        primary: {
          DEFAULT: "color-mix(in srgb, var(--primary) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--primary-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        secondary: {
          DEFAULT: "color-mix(in srgb, var(--secondary) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--secondary-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        muted: {
          DEFAULT: "color-mix(in srgb, var(--muted) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--muted-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        accent: {
          DEFAULT: "color-mix(in srgb, var(--accent) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--accent-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        destructive: {
          DEFAULT: "color-mix(in srgb, var(--destructive) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--destructive-foreground) calc(<alpha-value> * 100%), transparent)",
        },
        border: "color-mix(in srgb, var(--border) calc(<alpha-value> * 100%), transparent)",
        input: "color-mix(in srgb, var(--input) calc(<alpha-value> * 100%), transparent)",
        ring: "color-mix(in srgb, var(--ring) calc(<alpha-value> * 100%), transparent)",
        success: "color-mix(in srgb, var(--success) calc(<alpha-value> * 100%), transparent)",
        info: "color-mix(in srgb, var(--info) calc(<alpha-value> * 100%), transparent)",
        warning: "color-mix(in srgb, var(--warning) calc(<alpha-value> * 100%), transparent)",
        violet: "color-mix(in srgb, var(--violet) calc(<alpha-value> * 100%), transparent)",
        brand: "color-mix(in srgb, var(--brand) calc(<alpha-value> * 100%), transparent)",
        "code-background": "color-mix(in srgb, var(--code-background) calc(<alpha-value> * 100%), transparent)",
        "code-foreground": "color-mix(in srgb, var(--code-foreground) calc(<alpha-value> * 100%), transparent)",
        "media-surface": "color-mix(in srgb, var(--media-surface) calc(<alpha-value> * 100%), transparent)",
        glass: "color-mix(in srgb, var(--glass) calc(<alpha-value> * 100%), transparent)",
        "glass-hover": "color-mix(in srgb, var(--glass-hover) calc(<alpha-value> * 100%), transparent)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Ubuntu",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        mono: [
          '"Ubuntu Mono"',
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "ubuntu-orange": "0 4px 20px -2px rgba(233, 84, 32, 0.25)",
        "ubuntu-soft": "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
      backgroundImage: {
        "ubuntu-gradient": "linear-gradient(135deg, #E95420 0%, #FF6B35 50%, #77216F 100%)",
        "ubuntu-subtle-glow": "radial-gradient(circle at 50% 0%, rgba(233, 84, 32, 0.1) 0%, rgba(119, 33, 111, 0.05) 50%, transparent 80%)",
      },
    },
  },
  plugins: [],
};

export default config;