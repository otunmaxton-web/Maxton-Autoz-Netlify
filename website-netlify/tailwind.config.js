/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // #007AFF is the brand blue. The 600/700 steps are slightly deeper
        // shades of the same hue, used wherever white text sits on blue or blue
        // text sits on white, so small text meets WCAG AA contrast (4.5:1).
        brand: {
          DEFAULT: "#007AFF",
          50: "#EBF4FF",
          100: "#D6E9FF",
          600: "#0068D6",
          700: "#0055B3",
        },
        // Deep charcoal. The 700/800 steps are slightly lifted shades for hover
        // states and panels that sit on a charcoal section.
        ink: {
          DEFAULT: "#0A0A0C",
          700: "#26262C",
          800: "#16161A",
        },
        surface: "#F8F9FA",
        muted: "#6B7280",
        line: "#E5E7EB",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10, 10, 12, 0.05)",
        lift: "0 2px 6px rgba(10, 10, 12, 0.04), 0 20px 40px -24px rgba(10, 10, 12, 0.28)",
      },
    },
  },
  plugins: [],
};
