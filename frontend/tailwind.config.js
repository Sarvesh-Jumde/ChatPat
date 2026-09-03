/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        orange: '#F88702',
        spicy: '#CD0302',
        cheese: '#F0C400',
        cream: '#FFF1E6',
        chocolate: '#4D2600',
      },
    },
  },
  plugins: [],
}
