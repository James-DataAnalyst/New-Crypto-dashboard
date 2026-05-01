export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#070812",
        panel: "#0d1020",
        card: "#11162a",
        neon: "#38f8ff",
        purple: "#8b5cf6",
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 248, 255, 0.25)",
      },
    },
  },
  plugins: [],
};
