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
        rosa: {
          50:  "#fff0f5",
          100: "#fce4ec",
          200: "#f8bbd9",
          300: "#f48fb1",
          400: "#f06292",
          500: "#e75480",
          600: "#d81b60",
          700: "#c2185b",
          800: "#880e4f",
          900: "#560027",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
