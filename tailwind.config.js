/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#F7F7F5',
          dark: '#09090B',
        },
        ink: {
          DEFAULT: '#0B0B0F',
          muted: '#6B6B73',
          faint: '#9E9EA4',
          dark: '#F4F4F5',
          darkMuted: '#A1A1AA',
        },
        surface: {
          light: '#FFFFFF',
          lightMuted: '#F2F2EE',
          dark: '#111114',
          darkMuted: '#1A1A1E',
        },
        line: {
          light: '#E7E7E3',
          lightMuted: '#EFEFEA',
          dark: '#27272A',
        },
        brand: {
          50: '#F0F0FC',
          100: '#E4E4FA',
          200: '#CACAFA',
          300: '#ABA9F6',
          400: '#8480F0',
          500: '#5B5CE2',
          DEFAULT: '#5B5CE2',
          600: '#4E4EC8',
          700: '#403FB0',
          800: '#34338F',
          900: '#2C2B76',
        },
        status: {
          success: '#16A34A',
          successBg: '#F0FDF4',
          warning: '#F59E0B',
          warningBg: '#FFFBEB',
          danger: '#DC2626',
          dangerBg: '#FEF2F2',
        },
      },
      borderRadius: {
        'card': '16px',
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
        '3xl': '28px',
        '4xl': '36px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03)',
        'float': '0 20px 40px -15px rgba(0, 0, 0, 0.07), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
        'glow': '0 0 24px -4px rgba(91, 92, 226, 0.22)',
        'dropdown': '0 12px 30px -4px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'modal': '0 30px 60px -12px rgba(0, 0, 0, 0.18)',
      },
    },
  },
  plugins: [],
}
