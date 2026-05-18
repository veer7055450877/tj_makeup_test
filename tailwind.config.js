/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          beige: '#E3D9C9',
          nude: '#F4EFE6',
          cream: '#FAF9F6',
          bronze: '#6E6246',
          gold: '#C5A059',
          charcoal: '#1A1A1A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'silk-flow': 'silk 10s ease-in-out infinite',
      },
      keyframes: {
        silk: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-20px) scale(1.05)' },
        }
      }
    }
  },
  plugins: [],
};
