/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Noto Serif SC"', 'Songti SC', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        paper: '#F5F2EB',
        paperCard: '#FAF8F3',
        ink: '#121212',
        inkSoft: '#4D4B46',
        inkMuted: '#7A7770',
        rule: '#D8D3C8',
        vermilion: '#C83E2B',
      },
    },
  },
  plugins: [],
}
