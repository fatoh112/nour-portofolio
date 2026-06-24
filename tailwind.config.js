/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        backgroundDeep: "#050505",
        backgroundElevated: "#090909",
        panelDark: "#101014",
        panelBorder: "#17171c",
        orangeGlow: "#ff6a00",
        orangeGlowSoft: "#ff7a1a",
        amberGlow: "#ffb066",
        amberHighlight: "#ff9f45",
        cyanGlow: "#00F0FF",
        copperDeep: "#5c2e00",
        textPrimary: "#f6f6f7",
        textMuted: "rgba(255, 255, 255, 0.68)",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 12px rgba(255, 106, 0, 0.35), 0 0 30px rgba(255, 106, 0, 0.15)',
        'glow-cyan': '0 0 12px rgba(0, 240, 255, 0.35), 0 0 30px rgba(0, 240, 255, 0.15)',
        'glow-dual': '0 0 15px rgba(255, 106, 0, 0.2), 0 0 30px rgba(0, 240, 255, 0.15)',
        'glow-panel-edge': 'inset 0 1px 0 rgba(255, 255, 255, 0.03), 0 0 15px rgba(255, 106, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
