const token = (name) => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        /* Editorial Luxury · 暖羊皮纸 / 夜间书房 */
        paper: token('--c-paper'),
        surface: token('--c-surface'),
        recessed: token('--c-recessed'),
        ink: token('--c-ink'),
        muted: token('--c-muted'),
        line: token('--c-line'),
        'line-strong': token('--c-line-strong'),
        forest: token('--c-forest'),
        'forest-hover': token('--c-forest-hover'),
        panel: token('--c-panel'),
        bronze: token('--c-bronze'),
        'bronze-ink': token('--c-bronze-ink'),
        ok: token('--c-ok'),
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elev: 'var(--shadow-elev)',
        'elev-lg': 'var(--shadow-elev-lg)',
      },
      fontFamily: {
        /* 社论衬线展示字体：Hero H1 / 分区标题 / 引用式大字 — 零外部 Google Fonts 请求 */
        serif: [
          'Georgia',
          '"Songti SC"',
          '"Noto Serif SC"',
          '"Source Han Serif CN"',
          '"Noto Serif CJK SC"',
          '"Noto Serif CJK KR"',
          '"STSong"',
          '"SimSun"',
          'serif',
        ],
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Helvetica Neue"',
          'Helvetica',
          'Arial',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          '"Noto Sans SC"',
          '"Noto Sans CJK SC"',
          '"Noto Sans CJK KR"',
          '"WenQuanYi Zen Hei"',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          '"SFMono-Regular"',
          '"SF Mono"',
          'Menlo',
          'Consolas',
          '"Liberation Mono"',
          'monospace',
        ],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(14px) scale(0.985)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'modal-in': 'modal-in 0.34s cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-in': 'fade-in 0.24s ease-out',
      },
    },
  },
  plugins: [],
};
