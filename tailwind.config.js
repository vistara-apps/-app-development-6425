/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 90%, 50%)',
        accent: 'hsl(170, 70%, 45%)',
        bg: 'hsl(215, 25%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(220, 15%, 15%)',
        muted: 'hsl(220, 15%, 55%)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
      },
      spacing: {
        'sm': '16px',
        'md': '24px',
        'lg': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 10%, 20%, 0.1)',
      },
      animation: {
        'fast': 'all 100ms cubic-bezier(0.4, 0, 0.2, 1)',
        'base': 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slow': 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
      }
    },
  },
  plugins: [],
}