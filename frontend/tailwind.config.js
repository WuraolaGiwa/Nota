/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "Cambria", "serif"],
        sans: ["Jost", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "hero-xl": ["clamp(2.5rem, 6vw, 4rem)", { lineHeight: "1.1" }],
        "title": ["1.5rem", { lineHeight: "1.3" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "caption": ["0.75rem", { lineHeight: "1.4" }],
        "overline": ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
        "label": ["0.625rem", { lineHeight: "1.4", letterSpacing: "0.35em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      colors: {
        cream: "#faf9f7",
        creamDark: "#f3f1ec",
        stone: "#f5f3f0",
        ink: "#1a1918",
        inkMuted: "#5c5a57",
        accent: "#b8860b",
        accentLight: "#d4af37",
        accentMuted: "#e8d9a8",
        /* Light luxury — warm ivory editorial */
        ivory: "#FAF7F2",
        warmBlush: "#F2E4D8",
        champagne: "#EDE0C4",
        espresso: "#2C1A0E",
        gold: "#B8965A",
        blush: "#E8C4B0",
        warmGray: "#6B5B54",
        /* Le Labo / Byredo style landing */
        offwhite: "#f7f6f3",
        charcoal: "#1a1a1a",
        beige: "#c9bfb0",
      },
      boxShadow: {
        "luxury": "0 4px 24px -2px rgba(26, 25, 24, 0.06), 0 12px 48px -8px rgba(26, 25, 24, 0.08)",
        "luxury-lg": "0 24px 64px -12px rgba(26, 25, 24, 0.12)",
        "card": "0 2px 12px rgba(26, 25, 24, 0.06)",
        "card-hover": "0 12px 40px rgba(26, 25, 24, 0.1)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "hero-stagger": "heroStagger 0.6s ease-out forwards",
        "gradient-shift": "gradientShift 18s ease-in-out infinite",
        "blob-drift": "blobDrift 25s ease-in-out infinite",
        "bounce-soft": "bounceSoft 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "float-note": "floatNote 5s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        heroStagger: { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        floatNote: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(3px, -5px)" },
          "50%": { transform: "translate(-2px, 3px)" },
          "75%": { transform: "translate(4px, 2px)" },
        },
        gradientShift: {
          "0%, 100%": { background: "linear-gradient(160deg, #FAF7F2 0%, #F2E4D8 45%, #EDE0C4 100%)" },
          "50%": { background: "linear-gradient(200deg, #F2E4D8 0%, #FAF7F2 40%, #EDE0C4 100%)" },
        },
        blobDrift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(3%, -2%) scale(1.02)" },
          "66%": { transform: "translate(-2%, 2%) scale(0.98)" },
        },
        bounceSoft: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(4px)" },
        },
      },
      animationFillMode: {
        forwards: "forwards",
      },
    },
  },
  plugins: [],
};
