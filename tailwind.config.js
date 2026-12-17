/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bgPrimary: "var(--bg-primary)",
        bgSecondary: "var(--bg-secondary)",
        bgCard: "var(--bg-card)",
        textPrimary: "var(--text-primary)",
        textSecondary: "var(--text-secondary)",
        textMuted: "var(--text-muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        accentSoft: "var(--accent-soft)",
        onAccent: "var(--on-accent)",
        completedBg: "var(--badge-completed-bg)",
        completedText: "var(--badge-completed-text)",
        progressBg: "var(--badge-progress-bg)",
        progressText: "var(--badge-progress-text)",
        upcomingBg: "var(--badge-upcoming-bg)",
        upcomingText: "var(--badge-upcoming-text)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        editorial: ['"Cormorant Garamond"', "Georgia", "serif"],
        code: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
