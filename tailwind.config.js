/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // NexRecruit light, playful palette // DEMO REBRAND
        "bg-blush": "#FDE8F0",
        "bg-blush-dark": "#F9CEDE",
        crimson: "#C0134E",
        "crimson-dark": "#8B0D38",
        "hot-pink": "#F72585",
        "hot-pink-light": "#FF79B0",
        "surface-white": "#FFFFFF",
        "text-primary": "#1A0810",
        "text-muted": "#8B4F6A",
      },
    },
  },
  plugins: [],
};
