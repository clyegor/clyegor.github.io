import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── Color Tokens ────────────────────────────────────────────
      colors: {
        base:    '#0A0A0F', // Page background — near-black, blue-tinted
        surface: '#111118', // Cards, nav, elevated surfaces
        border:  '#1E1E2E', // Dividers, card outlines
        cyan:    '#00D4FF', // Primary accent — electric cyan
        green:   '#00FF94', // Impact metrics — quant green
        amber:   '#F5A623', // Tags, dates, secondary accent
        'text-primary': '#E8EAF0',
        'text-muted':   '#5C6080',
        'text-dim':     '#3A3A50',
      },

      // ─── Typography ──────────────────────────────────────────────
      fontFamily: {
        // Display headers — Syne: geometric, bold, distinctive
        display: ['var(--font-syne)', 'sans-serif'],
        // Body copy — DM Sans: clean but not generic
        sans:    ['var(--font-dm-sans)', 'sans-serif'],
        // Code, numbers, stack pills — IBM Plex Mono: terminal feel
        mono:    ['var(--font-ibm-mono)', 'monospace'],
      },

      // ─── Spacing ─────────────────────────────────────────────────
      maxWidth: {
        content: '1120px',
      },

      // ─── Animations ──────────────────────────────────────────────
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        'scan-line': {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'count-up': {
          '0%':   { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up':    'fade-up 0.6s ease forwards',
        'fade-in':    'fade-in 0.4s ease forwards',
        'blink':      'blink 1.2s step-end infinite',
        'scan-line':  'scan-line 8s linear infinite',
        'ticker':     'ticker 28s linear infinite',
      },

      // ─── Box Shadows ─────────────────────────────────────────────
      boxShadow: {
        'card':  '0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px rgba(30,30,46,0.8)',
        'glow-cyan':  '0 0 20px rgba(0, 212, 255, 0.15)',
        'glow-green': '0 0 20px rgba(0, 255, 148, 0.15)',
      },
    },
  },
  plugins: [],
}

export default config