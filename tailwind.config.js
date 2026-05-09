/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#080b0f',
          900: '#0b0f14',
          850: '#10161d',
          800: '#151d25',
          700: '#23303b'
        },
        lift: {
          500: '#6ee7b7',
          600: '#34d399',
          700: '#10b981'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif']
      },
      boxShadow: {
        soft: '0 16px 50px rgba(0, 0, 0, 0.22)'
      }
    }
  },
  plugins: []
};
