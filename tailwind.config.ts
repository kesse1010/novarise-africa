/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1C1C1C",
        "charcoal-soft": "#2A2A28",
        gold: "#C8A96B",
        "gold-deep": "#A9895A",
        ivory: "#F7F3EA",
        "ivory-dim": "#EFE9DA",
        slate: "#59616A",
        ink: "#1C1C1C",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        wrap: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;