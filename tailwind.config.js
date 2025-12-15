/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        secondary: "#A78BFA",
        success: "#22C55E",
        danger: "#EF4444",
        muted: "#6B7280",
        bg: "#F8FAFC",
      },
      borderRadius: {
        xl: "16px",
      },
    },
  },
  plugins: [],
};
