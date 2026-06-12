/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        page: '#0F172A',
        card: '#1E293B',
        ink: '#E2E8F0',
        muted: '#94A3B8',
      },
      fontFamily: {
        display: ['"SF Pro Display"', '"Avenir Next"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        sans: ['"SF Pro Text"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 28px 90px rgba(59, 130, 246, 0.28)',
        panel: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 80px rgba(2,6,23,0.35)',
      },
    },
  },
  plugins: [],
};

