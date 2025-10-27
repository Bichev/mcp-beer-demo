/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        autumn: {
          50: '#fef6e7',
          100: '#fde8c3',
          200: '#fcd89a',
          300: '#fac871',
          400: '#f9b953',
          500: '#f7a835',
          600: '#f69730',
          700: '#f48128',
          800: '#f26d21',
          900: '#ef4914',
        },
        brewery: {
          50: '#f5f3f0',
          100: '#e8e4dc',
          200: '#d9d1c4',
          300: '#c9bcaa',
          400: '#bead96',
          500: '#b29e82',
          600: '#a5917a',
          700: '#95806f',
          800: '#856f64',
          900: '#6c5450',
        },
        stout: {
          50: '#f3f1f0',
          100: '#e1dbd8',
          200: '#ccc3bd',
          300: '#b7aaa2',
          400: '#a7978d',
          500: '#978479',
          600: '#8f7c71',
          700: '#847166',
          800: '#7a665c',
          900: '#695249',
        },
      },
    },
  },
  plugins: [],
}

