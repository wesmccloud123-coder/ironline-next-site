/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // IronLine brand palette
        orange: {
          DEFAULT: '#e8651f',
          dark: '#c5540e',
        },
        teal: {
          DEFAULT: '#1b5e6b',
          dark: '#144a55',
        },
        // Legacy accent gold (kept for reference, not primary)
        gold: {
          DEFAULT: '#c5a261',
          light: '#e6c78f',
        },
        // Dark panel system
        panel: {
          DEFAULT: '#141a22',
          2: '#1a212b',
        },
        line: '#2a3340',
        muted: '#9ca8b8',
        bg: '#0a0c0f',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1220px',
      },
      borderRadius: {
        xl2: '22px',
      },
      boxShadow: {
        card: '0 20px 60px rgba(0,0,0,.35)',
      },
    },
  },
  plugins: [],
};
