/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#123E32',
        emerald: {
          deep: '#082D22',
        },
        gold: {
          antique: '#BF9959',
          light: '#D8BA82',
          muted: '#9D7B43',
        },
        ivory: {
          soft: '#FAF6ED',
          warm: '#F3ECDC',
        },
        herbal: '#64834F',
        earth: '#493021',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Lora', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Lora', 'Georgia', 'serif'],
        numeric: ['Lora', 'Poppins', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        luxury: '0.26em',
      },
      backgroundImage: {
        'radial-gold':
          'radial-gradient(circle at center, rgba(191, 153, 89, 0.16) 0%, rgba(191, 153, 89, 0) 70%)',
      },
    },
  },
  plugins: [],
};
