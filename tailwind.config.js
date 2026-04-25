/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:       '#0a0a08',
        bg2:      '#111110',
        bg3:      '#1a1a17',
        surface:  '#1e1e1a',
        accent:   '#c8ff00',
        accent2:  '#ff6b35',
        accent3:  '#a78bfa',
        gold:     '#e8c547',
        ink:      '#f0ede6',
        muted:    '#8a8880',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        ui:      ['Syne', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
      keyframes: {
        slowSpin: { to: { transform: 'rotate(360deg)' } },
        floatPill: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.3' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        slowSpin:    'slowSpin 20s linear infinite',
        slowSpinRev: 'slowSpin 14s linear infinite reverse',
        float1:      'floatPill 4s ease-in-out infinite 0s',
        float2:      'floatPill 4s ease-in-out infinite -1.5s',
        float3:      'floatPill 4s ease-in-out infinite -3s',
        ticker:      'ticker 30s linear infinite',
        blink:       'blink 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}