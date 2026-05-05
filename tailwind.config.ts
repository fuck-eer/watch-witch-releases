import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

/**
 * Web-side palette mirrors `packages/shared/src/theme/tokens.ts` (RN side).
 * Kept duplicated rather than imported to avoid pulling RN-flavored numeric
 * spacing into a CSS-px context. Hex values are the single source of truth.
 */
const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '24px', md: '40px' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        bg: {
          base: '#0A0706',
          surface: '#14100E',
          elevated: '#1F1714',
          tv: '#0E0B0A',
        },
        primary: {
          DEFAULT: '#FF6A1A',
          soft: '#FF8A3D',
          glow: '#FFB682',
        },
        accent: {
          moss: '#5FA564',
        },
        ink: {
          DEFAULT: '#F5EDE4',
          muted: '#A8978A',
          deep: '#6B5D52',
        },
        hairline: {
          DEFAULT: 'rgba(245, 237, 228, 0.08)',
          strong: 'rgba(245, 237, 228, 0.14)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Times New Roman', 'serif'],
        mono: ['var(--font-jetbrains)', 'SF Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        sm: '8px',
        md: '14px',
        lg: '20px',
        xl: '28px',
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        'ember-cta':
          '0 0 0 1px rgba(255, 106, 26, 0.40), 0 8px 22px -4px rgba(255, 106, 26, 0.45), 0 1px 0 rgba(255, 255, 255, 0.25) inset, 0 -1px 0 rgba(0, 0, 0, 0.20) inset',
        'ember-cta-hover':
          '0 0 0 1px rgba(255, 106, 26, 0.55), 0 12px 32px -4px rgba(255, 106, 26, 0.55), 0 1px 0 rgba(255, 255, 255, 0.30) inset, 0 -1px 0 rgba(0, 0, 0, 0.20) inset',
        card: '0 1px 2px rgba(0,0,0,0.5), 0 8px 32px rgba(0,0,0,0.35)',
      },
      keyframes: {
        'ember-pulse': {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
        'ember-cta-breathe': {
          '0%, 100%': {
            boxShadow:
              '0 0 0 1px rgba(255, 106, 26, 0.40), 0 8px 22px -4px rgba(255, 106, 26, 0.45), 0 1px 0 rgba(255, 255, 255, 0.25) inset, 0 -1px 0 rgba(0, 0, 0, 0.20) inset',
          },
          '50%': {
            boxShadow:
              '0 0 0 1px rgba(255, 106, 26, 0.55), 0 12px 38px -4px rgba(255, 106, 26, 0.55), 0 0 60px -10px rgba(255, 106, 26, 0.35), 0 1px 0 rgba(255, 255, 255, 0.30) inset, 0 -1px 0 rgba(0, 0, 0, 0.20) inset',
          },
        },
        'phone-card-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'phone-dot-pulse': {
          '0%, 100%': { transform: 'scale(0.85)', opacity: '0.7' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
        },
        'video-prog': {
          '0%': { width: '22%' },
          '100%': { width: '68%' },
        },
        'video-pan': {
          '0%': { transform: 'translate(0%, 0%) scale(1.06)' },
          '100%': { transform: 'translate(-3.5%, -2.2%) scale(1.13)' },
        },
        'status-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        'scan-sweep': {
          '0%': { top: '-2px', opacity: '0' },
          '8%': { opacity: '0.6' },
          '88%': { opacity: '0.6' },
          '100%': { top: '100%', opacity: '0' },
        },
        'pain-dot': {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
        'phone-yank': {
          '0%, 30%, 75%, 100%': { transform: 'translate(0, 0) rotate(0)' },
          '40%': { transform: 'translate(7px, 1px) rotate(3deg)' },
          '44%': { transform: 'translate(-1px, 0) rotate(-1deg)' },
          '48%': { transform: 'translate(0, 0) rotate(0)' },
        },
        'scroll-line': {
          '0%, 100%': { transform: 'scaleY(0.6)', opacity: '0.4' },
          '50%': { transform: 'scaleY(1.0)', opacity: '1.0' },
        },
        'packet-line-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.75' },
        },
        'phone-enter': {
          from: { transform: 'translate(-105%, -50%)', opacity: '0' },
          to: { transform: 'translate(-25%, -50%)', opacity: '1' },
        },
        'tv-enter': {
          from: { transform: 'translate(135%, -50%)', opacity: '0' },
          to: { transform: 'translate(70%, -50%)', opacity: '1' },
        },
        'text-enter': {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'scroll-hint-in': {
          from: { opacity: '0', transform: 'translate(-50%, 8px)' },
          to: { opacity: '1', transform: 'translate(-50%, 0)' },
        },
        'step-progress': {
          from: { width: '0%' },
          to: { width: '100%' },
        },
        'stage-enter': {
          from: { opacity: '0', transform: 'scale(0.97)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'stutter-fill': {
          '0%, 4%': { width: '0%' },
          '14%': { width: '14%' },
          '18%': { width: '9%' },
          '28%': { width: '26%' },
          '32%': { width: '22%' },
          '44%': { width: '40%' },
          '48%': { width: '38%' },
          '60%': { width: '52%' },
          '64%': { width: '50%' },
          '78%': { width: '64%' },
          '82%': { width: '62%' },
          '94%, 100%': { width: '70%' },
        },
        'fps-flicker': {
          '0%, 30%': { opacity: '1' },
          '35%': { opacity: '0.35' },
          '45%': { opacity: '1' },
          '65%': { opacity: '0.4' },
          '72%, 100%': { opacity: '1' },
        },
        'stuck-spinner': {
          '0%, 100%': {
            backgroundColor: 'rgba(255, 138, 61, 0.55)',
            transform: 'rotate(0deg)',
          },
          '40%': {
            backgroundColor: 'rgba(255, 138, 61, 0.18)',
            transform: 'rotate(180deg)',
          },
          '55%': {
            backgroundColor: 'rgba(255, 138, 61, 0.18)',
            transform: 'rotate(180deg)',
          },
          '70%': {
            backgroundColor: 'rgba(255, 138, 61, 0.55)',
            transform: 'rotate(360deg)',
          },
        },
        'timer-blink': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0.35' },
        },
      },
      animation: {
        'ember-pulse': 'ember-pulse 9s ease-in-out infinite',
        'ember-cta-breathe': 'ember-cta-breathe 4.5s ease-in-out infinite',
        'phone-card-pulse': 'phone-card-pulse 2.8s ease-in-out infinite',
        'phone-dot-pulse': 'phone-dot-pulse 1.6s ease-in-out infinite',
        'video-prog': 'video-prog 9s linear infinite',
        'video-pan': 'video-pan 24s ease-in-out infinite alternate',
        'status-blink': 'status-blink 2.6s ease-in-out infinite',
        'scan-sweep': 'scan-sweep 2.6s linear infinite',
        'pain-dot': 'pain-dot 2.4s ease-in-out infinite',
        'phone-yank': 'phone-yank 4s ease-in-out infinite',
        'scroll-line': 'scroll-line 2s ease-in-out infinite',
        'packet-line-pulse': 'packet-line-pulse 4s ease-in-out infinite',
        'phone-enter': 'phone-enter 1s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both',
        'tv-enter': 'tv-enter 1s cubic-bezier(0.2, 0.7, 0.2, 1) 0.4s both',
        'text-enter': 'text-enter 0.9s ease-out 0.55s both',
        'scroll-hint-in': 'scroll-hint-in 0.8s ease-out 1.4s both',
        'stutter-fill': 'stutter-fill 4.2s steps(24, end) infinite',
        'fps-flicker': 'fps-flicker 0.9s steps(1, end) infinite',
        'stuck-spinner': 'stuck-spinner 1.4s ease-in-out infinite',
        'timer-blink': 'timer-blink 1s steps(1, end) infinite',
      },
    },
  },
  plugins: [animate],
}

export default config
