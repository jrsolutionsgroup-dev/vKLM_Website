// Builds public/assets/tailwind.css from the classes used in the pages: run "npm run build:css" after changing classes.
module.exports = {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Nunito', 'sans-serif'] },
      colors: { klm: { blue: '#00A1DE', dark: '#0082B4', light: '#E6F6FC', surface: '#F4FAFD', navy: '#0B2545' } },
      boxShadow: {
        pill: '0 10px 30px -5px rgba(0, 161, 222, 0.35)',
        card: '0 10px 30px -10px rgba(11, 37, 69, 0.08)',
        'card-hover': '0 20px 40px -12px rgba(0, 161, 222, 0.22)',
        'martinair-glow': '0 0 28px -3px rgba(227, 6, 19, 0.38), 0 12px 24px -10px rgba(227, 6, 19, 0.25)',
      },
    },
  },
};
