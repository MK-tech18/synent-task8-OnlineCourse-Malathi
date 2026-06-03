module.exports = {
  // Presets
  presets: [],

  // Content
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],

  // Light/Dark mode
  darkMode: 'class',

  // Theme
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
        secondary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
      },
      spacing: {
        128: '32rem',
      },
    },
  },

  // Plugins
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
