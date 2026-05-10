/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Premium Fintech Palette
        brand: {
          50: "#E0F7FA",
          100: "#B2EBF2",
          200: "#80DEEA",
          300: "#4DD0E1",
          400: "#26C6DA",
          500: "#00BCD4", // Primary Cyan
          600: "#00ACC1",
          700: "#0097A7",
          800: "#00838F",
          900: "#006064",
          accent: "#00E5FF",
        },
        royal: {
          50: "#F3E5F5",
          500: "#9C27B0", // Purple accent
          600: "#8E24AA",
        },
        slate: {
          950: "#020617",
          900: "#0F172A",
          800: "#1E293B",
          700: "#334155",
          600: "#475569",
          500: "#64748B",
        },
        glass: {
          white: "rgba(255, 255, 255, 0.08)",
          dark: "rgba(15, 23, 42, 0.8)",
          border: "rgba(255, 255, 255, 0.12)",
        }
      },
      fontFamily: {
        poppins: ["Poppins-Regular"],
        poppinsBold: ["Poppins-Bold"],
        poppinsSemi: ["Poppins-SemiBold"],
        tamil: ["NotoSansTamil-Regular"],
        tamilBold: ["NotoSansTamil-Bold"],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'premium': '0 20px 25px -5px rgba(0, 229, 255, 0.1), 0 10px 10px -5px rgba(0, 229, 255, 0.04)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
};
