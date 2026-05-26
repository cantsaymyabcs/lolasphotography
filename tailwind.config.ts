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
        rose: {
          50: "#fff0f3",
          100: "#ffdde4",
          200: "#ffbfcc",
          300: "#ff8fa3",
          400: "#ff5c7a",
          500: "#f72d55",
          600: "#e4103c",
          700: "#c10830",
          800: "#a1092d",
          900: "#890d2c",
        },
        blush: "#fff0f3",
        petal: "#fadadd",
        berry: "#e8657a",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
