/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        hand: ['"Caveat"', 'cursive'],
        pen: ['"Shantell Sans"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        paper: {
          bg: '#F7F4EB',
          card: '#FCFBF6',
          soft: '#EFECE1',
          ink: '#1E232A',
          blueink: '#183B6B',
          muted: '#535A66',
          accent: '#183B6B',
          rust: '#9A341E',
          line: '#D6D0BE',
        },
        blueprint: {
          bg: '#0E1E36',
          card: '#132744',
          soft: '#172E50',
          ink: '#EAF2FF',
          muted: '#9AB3D5',
          accent: '#7CC4FF',
          amber: '#FCD34D',
          line: '#25446E',
        },
      },
    },
  },
  plugins: [],
};
