/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./templates/**/*.{js,ts,jsx,tsx,mdx}",
    "./packages/core/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      sm: "100%",
      md: "768px",
      lg: "1024px",
      xl: "1228px",
    },
    fontSize: {
      h1: ["90px", "100px"],
      h2: ["80px", "90px"],
      h3: ["64px", "84px"],
      h4: ["54px", "74px"],
      h5: ["30px", "40px"],
      body1: ["28px", "40px"],
      body3: ["24px", "36px"],
      body4: ["22px", "32px"],
      body5: ["20px", "30px"],
      body6: ["18px", "26px"],
      body7: ["16px", "24px"],
      body8: ["14px", "20px"],
      body9: ["12px", "30px"],
      font40: ["40px", "54px"],
    },
    lineHeight: {
      40: "40px",
      30: "30px",
      18: "18px",
    },
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: "12px",
          md: "30px",
          lg: "32px",
          xl: "0",
        },
      },
      colors: {
        // primary: { 400: "#5222BC" },
        electric: {
          900: "#481cab",
        },
        skin: "#FFD4A7",
        indigo: {
          500: "#E7DDFD",
          700: "#E0D3FC",
          800: "#00EDD4",
          900: "#6728F5",
        },
        crayola: {
          700: "#c6eeff",
          900: "#3a77ee",
        },
        violet: {
          700: "#D6E1F5",
        },
        verdigris: {
          900: "#0CB3B7",
        },
        turquoise: {
          700: "#d1f0f1",
          900: "#2f80ed",
        },

        blue: { 800: "#092C4C", 200: "#D1F0F1", 600: "#3A77EE" },
        white: "#ffffff",
        grey: {
          50: "#9ca3af",
          100: "#E0E0E0",
          200: "#EDF2F4",
          500: "#A7A7A7",
          700: "#D8E1EA",
        },
        black: {
          600: "#666666",
          700: "#333333",
          800: "#1D1D1D",
          900: "#000000",
        },
        error: "#FF938C",
      },
      spacing: {
        15: "60px",
        30: "120px",
      },
    },
  },
  plugins: [],
};
