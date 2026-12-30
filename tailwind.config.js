/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f7f6f2',
        card: '#ffffff',
        ink: '#2b3440',
        muted: '#6d7783',
        line: '#e7e4dd',
        primary: {
          DEFAULT: '#44618d',
          dark: '#334a6b',
          soft: '#eaeff6',
          softer: '#f3f6fa',
        },
        calc: '#c1705f',
        linalg: '#5b7fa6',
        prob: '#6a9b7e',
        amber: '#c08a3e',
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', '"Noto Sans SC"', 'sans-serif'],
        serif: ['"Songti SC"', '"Noto Serif SC"', '"SimSun"', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 3px rgba(43, 52, 64, 0.06), 0 4px 16px rgba(43, 52, 64, 0.05)',
        lift: '0 2px 6px rgba(43, 52, 64, 0.08), 0 12px 28px rgba(43, 52, 64, 0.10)',
      },
    },
  },
  plugins: [],
}
