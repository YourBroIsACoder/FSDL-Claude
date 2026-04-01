import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core palette
        "retro-navy": "#051024",
        "retro-blue": "#1a3b8c",
        "retro-maroon": "#800000",
        "retro-red": "#b30000",
        "retro-cream": "#f2eee5",
        "retro-paper": "#fffdf5",
        "retro-gold": "#d4af37",
        "retro-gray": "#b0b5be",
        "retro-dark": "#111111",
        // Show detail page
        "dd-maroon": "#720e0e",
        "dd-gold": "#c5a028",
        "dd-blue": "#0a1931",
        "dd-cream": "#f4f1e6",
        // Archives page
        "sepia-light": "#fdf6e3",
        "sepia-base": "#eee8d5",
        "sepia-dark": "#5f5346",
        "retro-orange": "#e76f51",
        "retro-yellow": "#e9c46a",
        "retro-teal": "#2a9d8f",
        // Live TV page
        "retro-beige": "#e9d5a1",
        // About page
        "vintage-cream": "#f4ece1",
        "paper-dark": "#e8dfd0",
      },
      fontFamily: {
        serif: ["Merriweather", "serif"],
        digital: ["VT323", "monospace"],
        mono: ["Space Mono", "monospace"],
        display: ["Public Sans", "sans-serif"],
        terminal: ["VT323", "monospace"],
        typewriter: ["Special Elite", "serif"],
        handwritten: ["Caveat", "cursive"],
        "serif-official": ["Crimson Pro", "serif"],
      },
      boxShadow: {
        retro: "4px 4px 0px 0px rgba(0,0,0,0.2)",
        "retro-sm": "2px 2px 0px 0px rgba(0,0,0,0.2)",
        crt: "0 0 20px rgba(25, 100, 255, 0.4), inset 0 0 20px rgba(0,0,0,0.4)",
        vhs: "4px 4px 0px 0px rgba(0,0,0,0.8)",
      },
      animation: {
        marquee: "marquee 20s linear infinite",
        flicker: "flicker 0.15s infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        flicker: {
          "0%": { opacity: "0.05" },
          "50%": { opacity: "0.1" },
          "100%": { opacity: "0.05" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
