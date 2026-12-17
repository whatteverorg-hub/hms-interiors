/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#121824',
          light: '#1B2434',
          muted: '#253042',
        },
        charcoal: '#1F2328',
        sage: {
          DEFAULT: '#6F8274',
          light: '#8CA091',
          dark: '#526256',
          tint: '#EFF2EF',
        },
        ivory: '#FAF8F4',
        sand: {
          DEFAULT: '#F1ECE2',
          dark: '#E4DDD0',
        },
        champagne: {
          DEFAULT: '#C7A972',
          light: '#DFC99B',
          dark: '#A3864F',
        },
        terracotta: {
          DEFAULT: '#B46A55',
          light: '#CE8A76',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 8px 30px rgba(18, 24, 36, 0.06)',
        elevated: '0 20px 50px rgba(18, 24, 36, 0.12)',
      },
    },
  },
  plugins: [],
};
