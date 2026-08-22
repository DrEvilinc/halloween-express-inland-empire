import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pumpkin: "#C94C13",
        pumpkinLight: "#F07830",
        ink: "#0B0B0F",
        inkSoft: "#15131C",
        witch: "#7C3AED",
        slime: "#8FD14F",
      },
      fontFamily: {
        display: ["Creepster", "cursive"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-2deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(3deg)" },
          "50%": { transform: "translateY(-22px) rotate(-3deg)" },
        },
        flicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: "1" },
          "20%, 22%, 24%, 55%": { opacity: "0.4" },
        },
        glow: {
          "0%, 100%": { textShadow: "0 0 20px rgba(240,120,48,0.6), 0 0 40px rgba(201,76,19,0.4)" },
          "50%": { textShadow: "0 0 30px rgba(240,120,48,0.9), 0 0 60px rgba(201,76,19,0.6)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 8s ease-in-out infinite",
        flicker: "flicker 4s linear infinite",
        glow: "glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
