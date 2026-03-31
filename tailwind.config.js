/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FFF8F0',
          200: '#F5EDD8',
          300: '#EDD9B8',
        },
        ink: {
          900: '#1A1208',
          800: '#2C1F10',
          700: '#3D2E18',
          600: '#5A4228',
        },
        amber: {
          gold: '#C8922A',
          light: '#E8B84B',
          pale: '#F5DFA0',
        },
        sage: '#7A8C6E',
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(26,18,8,0.08)',
        'warm-lg': '0 8px 48px rgba(26,18,8,0.12)',
        'warm-xl': '0 16px 64px rgba(26,18,8,0.18)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
