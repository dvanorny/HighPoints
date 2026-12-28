/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  },
  theme: {
    extend: {
      colors: {
        pine: '#176354',
        ink: '#193632',
        muted: '#566b67',
        line: '#dde5df',
        mist: '#dbe5df',
        paper: '#f7f8f4',
        blue: {
          800: '#1e40af',
          900: '#1e3a8a',
        },
        green: {
          600: '#16a34a',
          700: '#166534',
        },
        amber: {
          300: '#fcd34d',
          400: '#fbbf24',
          900: '#78350f',
        },
        beige: '#f5f5dc',
        ltblue: '#C4D5F2',
      },
      fontFamily: {
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'paper-texture': "url('https://www.transparenttextures.com/patterns/paper.png')",
      },
    },
  },
  plugins: [],
};
