/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#030712', 900: '#060d1f', 850: '#0a1530', 800: '#0d1b3d', 700: '#13285a' },
        charcoal: { 900: '#0f1218', 800: '#161b24', 700: '#1f2632' },
        electric: { 400: '#4d8dff', 500: '#2f6bff', 600: '#1f54e0' },
        cyber: { 300: '#7cf3ff', 400: '#22d3ee', 500: '#06b6d4' },
        safe: { 400: '#34d399', 500: '#10b981' },
        warn: { 400: '#facc15', 500: '#eab308' },
        danger: { 400: '#f87171', 500: '#ef4444', 600: '#dc2626' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px -4px rgba(34, 211, 238, 0.45)',
        'glow-blue': '0 0 32px -6px rgba(47, 107, 255, 0.6)',
        'glow-red': '0 0 28px -6px rgba(239, 68, 68, 0.6)',
        'glow-green': '0 0 28px -6px rgba(16, 185, 129, 0.6)',
      },
      keyframes: {
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pulseRing: { '0%': { transform: 'scale(0.9)', opacity: '0.8' }, '100%': { transform: 'scale(1.6)', opacity: '0' } },
      },
      animation: {
        scan: 'scan 8s linear infinite',
        float: 'float 5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.2s ease-out infinite',
      },
    },
  },
  plugins: [],
};
