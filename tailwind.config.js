/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
 
  theme: {
    extend: {
      screens: {
         'jadu':'250px',
         'xsm': '375px',
        'sm': '640px',   // Small screens (mobile)
        'md': '768px',   // Medium screens (tablets)
        'lg': '1024px',  // Large screens (laptops/desktops)
        'xl': '1280px',  // Extra large screens (large desktops)
        '2xl': '1536px', // Extra extra large screens
      },
      animation: {
        move: 'move 5s ease-in-out infinite',
        },
      keyframes: {
        move: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(20px, 20px)' },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      colors: {
        'blue-custom': '#3490dc',
        'pink-custom': '#e3342f',
        'purple-custom': '#6b5b95',
        'orange-custom': '#ff9000',
      },
    },
  },
  plugins: [],
}