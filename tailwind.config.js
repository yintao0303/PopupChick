/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{ts,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          400: '#38bdf8',
          500: '#0ea5e9',
        },
        indigo: {
          400: '#818cf8',
          500: '#6366f1',
        },
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
      boxShadow: {
        'popup': '0 0 0 1px rgba(148,163,184,0.2), 0 4px 16px rgba(100,116,139,0.1), 0 24px 64px rgba(71,85,105,0.16)',
        'popup-drag': '0 0 0 1.5px rgba(56,189,248,0.35), 0 20px 60px rgba(71,85,105,0.22)',
      },
      animation: {
        'pop-in': 'popIn 0.3s cubic-bezier(0.34,1.4,0.64,1) forwards',
        'sweep': 'sweep 1.5s ease-in-out infinite',
      },
      keyframes: {
        popIn: {
          from: { opacity: '0', transform: 'scale(0.93) translateY(12px)' },
          to:   { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        sweep: {
          '0%':   { left: '-50%' },
          '100%': { left: '150%' },
        },
      },
    },
  },
  plugins: [],
}
