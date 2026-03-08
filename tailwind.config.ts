import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso:  "#2A1A16",
        coffee:    "#4B2E2B",
        mocha:     "#6B3F3A",
        latte:     "#F5E6D3",
        cream:     "#FDF6EE",
        gold:      "#C9A227",
        "gold-lt": "#E8C460",
        warm:      "#8B5E52",
        fog:       "#D4B896",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body:    ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='1'/%3E%3C/svg%3E\")",
      },
      animation: {
        "float":      "float 6s ease-in-out infinite",
        "shimmer":    "shimmer 2.5s ease-in-out infinite",
        "fade-up":    "fadeUp 0.7s ease forwards",
      },
      keyframes: {
        float:   { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        shimmer: { "0%,100%": { opacity: "0.5" }, "50%": { opacity: "1" } },
        fadeUp:  { from: { opacity: "0", transform: "translateY(28px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};
export default config;
