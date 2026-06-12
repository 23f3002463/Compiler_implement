/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bgMain: '#0A0A0A',
        panelDark: '#111111',
        card: '#F5F4EE',
        cardInner: '#ECE9DE',
        borderWarm: '#D8D2C4',
        navy: '#1F3396',
        blue: '#346FCD',
        teal: '#55C1C3',
        cyan: '#79CCCC',
        cream: '#E5E4A9',
        phase: {
          lexical: '#5B5BF7',
          syntax: '#00B8F0',
          semantic: '#00C78C',
          icg: '#F5A623',
          optimization: '#FF4D4F',
          codegen: '#8A5CFF',
        },
      },
      boxShadow: {
        card: '0 18px 44px rgba(0, 0, 0, 0.22)',
        cardSoft: '0 10px 28px rgba(0, 0, 0, 0.16)',
      },
      borderRadius: {
        xl: '0.9rem',
        '2xl': '1.15rem',
      },
    },
  },
  plugins: [],
}

