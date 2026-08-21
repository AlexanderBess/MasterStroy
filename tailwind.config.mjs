/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#0f0f0f',
        card: '#1e1e1e',
        accent: {
          DEFAULT: '#f59e0b',
          hover: '#fbbf24',
        },
        muted: '#9ca3af',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
        'fade-in': 'fade-in 1s ease-out forwards',
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        accent: '0 10px 40px -8px rgba(245, 158, 11, 0.35)',
      },
    },
  },
  plugins: [],
};
