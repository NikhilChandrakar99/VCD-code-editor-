// tailwind.config.js
module.exports = {
   darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // adjust if needed
  theme: {
    extend: {
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
      },
      boxShadow: {
      'inner': 'inset 4px 4px 6px #c8c8c8, inset -4px -4px 6px #ffffff',
      'md': '4px 4px 10px rgba(0,0,0,0.1)',
    },
    },
  },
  plugins: [],
}
