/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDarkest: "#0B111A",
        bgDark: "#111926",
        bgCard: "#162233",
        bgInput: "#131C2A",
        borderColor: "#22344D",
        borderFocus: "#00E5FF",
        textPrimary: "#E0EFFE",
        textSecondary: "#8A9CBD",
        textMuted: "#526B8C",
        accentCyan: "#00E5FF",
        accentBlue: "#3B82F6",
        accentGreen: "#10B981",
        accentTeal: "#14B8A6",
        accentCoral: "#F43F5E",
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Inter', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
