/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Deep navy / charcoal surfaces
        base: {
          900: "#0a0f1e", // main background (deep navy)
          800: "#0f1629",
          700: "#161e33", // surface / cards
          600: "#1e2740", // raised surface
        },
        // Electric blue — primary accent
        accent: {
          DEFAULT: "#2f6bff",
          400: "#4d82ff",
          500: "#2f6bff",
          600: "#1f54db",
        },
        // Soft violet — secondary accent, used sparingly
        violet: {
          DEFAULT: "#8b7bff",
          400: "#a394ff",
          500: "#8b7bff",
        },
        ink: {
          DEFAULT: "#f5f7fb", // main text (near-white)
          muted: "#9fb0c9",   // secondary text (cool light gray)
          faint: "#6b7a94",
        },
        line: "rgba(159, 176, 201, 0.14)", // subtle low-contrast borders
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0, 0, 0, 0.55)",
        glow: "0 0 0 1px rgba(47, 107, 255, 0.35), 0 12px 40px -12px rgba(47, 107, 255, 0.45)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(60% 60% at 70% 10%, rgba(47,107,255,0.16) 0%, rgba(47,107,255,0) 60%), radial-gradient(40% 40% at 10% 20%, rgba(139,123,255,0.12) 0%, rgba(139,123,255,0) 55%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
