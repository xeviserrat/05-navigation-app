/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./presentation/**/*.{js,jsx,ts,tsx}",

  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#49129C',
        secondary: {
          DEFAULT: '#B40086',
          100: '#C51297',
          200: '#831266'
        },
        tertiary: '#EF2967'
      },
      fontFamily: {
        // Use same keys as useFonts() – Android resolves by this exact name
        'montserrat-regular': ["montserrat-regular", "sans-serif"],
        'montserrat-light': ["montserrat-light", "sans-serif"],
        'montserrat-black': ["montserrat-black", "sans-serif"],
      },
    },
    plugins: [],
  }
}

