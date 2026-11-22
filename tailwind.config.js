/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      colors: {
        primary: "#873F30",
        secondary: "#C77B50",
        background: "#FDFCFB",
        surface: "#FFFFFF",
        card: "#F0E2D2",
        mustard: "#D5A33D",
        olive: "#78815A",
        text: "#49352D",
        muted: "#806F64",
        border: "#EAE2D9",
      },
      fontFamily: {
        "heading-regular": ["Outfit_400Regular"],
        "heading-medium": ["Outfit_500Medium"],
        heading: ["Outfit_600SemiBold"],
        "heading-bold": ["Outfit_700Bold"],

        body: ["DMSans_400Regular"],
        "body-medium": ["DMSans_500Medium"],
        "body-semibold": ["DMSans_600SemiBold"],
        "body-bold": ["DMSans_700Bold"],
      },
    },
  },

  plugins: [],
};
