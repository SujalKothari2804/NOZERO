/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Rank colors - New professional palette
        'rank-s': '#FFD700',  // Gold
        'rank-a': '#00E676',  // Green
        'rank-b': '#2979FF',  // Blue
        'rank-c': '#FFC107',  // Amber/Yellow
        'rank-d': '#FF9100',  // Orange
        'rank-e': '#FF5252',  // Red
        'rank-f': '#616161',  // Grey

        // Streak & Casualty
        'streak-active': '#FFAB00',  // Warm gold-orange
        'casualty': '#B71C1C',       // Dark red (matte)

        // Primary theme (kept for buttons, etc.)
        primary: {
          300: '#8b9cff',
          400: '#6172f3',
          500: '#3e3ecb',
          600: '#2929a3',
          700: '#1a1a7e',
        },

        // Status colors
        success: '#00E676',  // Same as A-rank
        warning: '#FF9100',  // Same as D-rank
        danger: '#B71C1C',   // Casualty color
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite',
        'slideUp': 'slideUp 0.3s ease-out',
        'fill': 'fill 1s ease-out forwards',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(97, 114, 243, 0.5), 0 0 10px rgba(97, 114, 243, 0.3)' },
          '50%': { boxShadow: '0 0 10px rgba(97, 114, 243, 0.8), 0 0 20px rgba(97, 114, 243, 0.5)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fill: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--fill-width)' },
        },
      },
    },
  },
  plugins: [],
}
