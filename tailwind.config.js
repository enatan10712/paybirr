/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        "background-secondary": "#0A0A0A",
        "background-tertiary": "#111111",
        "neon-green": {
          DEFAULT: "#00FF00",
          glow: "rgba(0, 255, 0, 0.5)",
        },
        silver: {
          DEFAULT: "#C0C0C0",
          metallic: "#E5E4E2",
          dim: "#848482",
        },
      },
      backgroundImage: {
        "silver-gradient": "linear-gradient(135deg, #E5E4E2 0%, #FFFFFF 50%, #848482 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "neon-glow": "0 0 15px rgba(0, 255, 0, 0.3)",
        "neon-glow-strong": "0 0 25px rgba(0, 255, 0, 0.5)",
      },
      animation: {
        "glow-pulse": "glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "border-sweep": "border-sweep 3s linear infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: 1, filter: "brightness(1)" },
          "50%": { opacity: 0.8, filter: "brightness(1.5)" },
        },
        "border-sweep": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};
