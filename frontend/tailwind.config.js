/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*{js,ts,jsx,tsx}",
        "./src/App.tsx",
         "./src/pages/**/*{js,ts,jsx,tsx}",
          "./src/components/**/*{js,ts,jsx,tsx}",
    ],
   theme: {
    extend: {
      colors: {
        'primary': '#ff4400', // Example primary color
        'secondary': '#00aabb', // Example secondary color
        'dark-bg': '#121212',
        'light-bg': '#ffffff',
      },
    },
  },
    plugins:[],
}