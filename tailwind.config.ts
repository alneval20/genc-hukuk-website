import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        midnight: "#0b1628",
        obsidian: "#05070d",
        gold: "#c8a35b",
        "gold-soft": "#ead7aa",
        pearl: "#f7f5f0",
        smoke: "#e8e8e2",
        verdict: "#233f3a",
        burgundy: "#4a1f2b",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        premium: "0 28px 90px rgba(3, 9, 20, 0.16)",
        gold: "0 18px 44px rgba(200, 163, 91, 0.28)",
      },
      backgroundImage: {
        "hero-law":
          "linear-gradient(90deg, rgba(5,7,13,.92) 0%, rgba(7,17,31,.78) 48%, rgba(7,17,31,.42) 100%), url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1800&q=82')",
      },
      animation: {
        "fade-up": "fadeUp .8s ease both",
        "soft-pulse": "softPulse 4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        softPulse: {
          "0%, 100%": { opacity: ".55" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
