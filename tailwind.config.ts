import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: {
      xs: "390px",
      sm: "430px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    extend: {
      colors: {
        // Hex mirrors of the CSS tokens in globals.css so Tailwind opacity modifiers (e.g. /70) work.
        bg: "#030303",
        surface: "#090909",
        crimson: "#c40024",
        "bright-red": "#e0002a",
        text: "#f5f5f5",
        muted: "#8a8a8a",
        line: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        display: ["var(--font-oswald)", "OswaldExt", "Impact", "sans-serif"],
        syne: ["var(--font-syne)", "sans-serif"],
        sans: ["var(--font-grotesk)", "GroteskExt", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { label: "0.22em" },
    },
  },
  plugins: [],
};

export default config;
