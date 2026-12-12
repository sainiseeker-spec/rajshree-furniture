import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#EFEAE3", deep: "#E6DFD5", card: "#F7F4EF" },
        walnut: { DEFAULT: "#141210", soft: "#5E564E" },
        ink: "#0B0A09",
        clay: "#A63D2A",
        oak: "#B0793F",
      },
      fontFamily: {
        display: ["var(--font-display)", ...defaultTheme.fontFamily.sans],
        sans: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        rise: { "0%": { opacity: "0", transform: "translateY(36px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pop: { "0%": { opacity: "0", transform: "scale(0.9) translateY(30px)" }, "100%": { opacity: "1", transform: "scale(1) translateY(0)" } },
        fade: { "0%": { opacity: "0", transform: "scale(0.98)" }, "100%": { opacity: "1", transform: "scale(1)" } },
        float: { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-12px)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        rise: "rise 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        pop: "pop 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        fade: "fade 0.6s ease-out both",
        float: "float 6s ease-in-out infinite alternate",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
