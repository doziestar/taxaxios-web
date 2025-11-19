/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index-*.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Design System Colors
        primary: {
          DEFAULT: '#0B74FF',
          hover: '#1F96FF',
          pressed: '#0756C2',
          foreground: '#FFFFFF',
        },
        highlight: '#F5B623',
        supporting: {
          blue: '#1F96FF',
          cyan: '#05C3DD',
          green: '#1DE28C',
        },
        background: {
          canvas: '#040506',
          panel: '#0B0F13',
          card: '#141821',
          divider: 'rgba(255,255,255,0.08)',
        },
        text: {
          primary: '#F5F7FB',
          secondary: '#C0C6CF',
          tertiary: '#8A919E',
          muted: '#5D6470',
        },
        actions: {
          primary: '#0B74FF',
          primaryHover: '#1F96FF',
          primaryPressed: '#0756C2',
          destructive: '#FF3B30',
          warning: '#F5B623',
          positive: '#1DE28C',
        },
        status: {
          pending: '#F5B623',
          processed: '#1DE28C',
          failed: '#FF3B30',
          active: '#1DE28C',
          inactive: '#5D6470',
          approved: '#1DE28C',
          rejected: '#FF3B30',
          draft: '#8A919E',
          submitted: '#0B74FF',
        },
        taxTypes: {
          paye: '#0B74FF',
          wht: '#1F96FF',
          vat: '#05C3DD',
          nhf: '#1DE28C',
          corporate: '#F5B623',
          pension: '#8A919E',
        },
        // Legacy support
        border: 'rgba(255,255,255,0.08)',
        input: 'rgba(255,255,255,0.08)',
        ring: '#0B74FF',
        foreground: '#F5F7FB',
        secondary: {
          DEFAULT: '#0B0F13',
          foreground: '#F5F7FB',
        },
        muted: {
          DEFAULT: '#0B0F13',
          foreground: '#8A919E',
        },
        accent: {
          DEFAULT: '#141821',
          foreground: '#F5F7FB',
        },
        destructive: {
          DEFAULT: '#FF3B30',
          foreground: '#FFFFFF',
        },
        card: {
          DEFAULT: '#141821',
          foreground: '#F5F7FB',
        },
      },
      fontFamily: {
        sans: ['SF Pro', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        // Typography Scale from Design System
        'title-hero': ['64px', { lineHeight: '70px', fontWeight: '400' }],
        'title-h2': ['51px', { lineHeight: '59px', fontWeight: '600' }],
        'title-h5': ['28px', { lineHeight: '42px', fontWeight: '400' }],
        'title-h6': ['20px', { lineHeight: '30px', fontWeight: '400' }],
        'label-xl': ['24px', { lineHeight: '32px', fontWeight: '500' }],
        'label-l': ['18px', { lineHeight: '27px', fontWeight: '500' }],
        'label-m': ['16px', { lineHeight: '24px', fontWeight: '500' }],
        'label-s': ['14px', { lineHeight: '20px', fontWeight: '500' }],
        'paragraph-l': ['18px', { lineHeight: '24px', fontWeight: '400' }],
        'paragraph-m': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'paragraph-s': ['14px', { lineHeight: '21px', fontWeight: '400' }],
        'subheading-xs': ['12px', { lineHeight: '16px', fontWeight: '500', letterSpacing: '0.04em' }],
      },
      borderRadius: {
        card: '28px',
        pill: '999px',
        widget: '20px',
        button: '24px',
        input: '16px',
        lg: '28px',
        md: '20px',
        sm: '16px',
      },
      spacing: {
        // Base unit is 4px
        'safe-area': '16px',
        'card-padding-x': '24px',
        'card-padding-y': '20px',
        'card-compact': '16px',
        'element-gap': '4px',
        'icon-text': '8px',
        'card-gap': '16px',
        'form-gap': '12px',
        'section-gap': '24px',
        'hero-cta': '48px',
      },
      boxShadow: {
        card: '0 4px 8px rgba(0,0,0,0.45)',
        elevated: '0 12px 40px rgba(0,0,0,0.45)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.55)',
      },
      backdropBlur: {
        glass: '10px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'number-count': 'numberCount 1s ease-out',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        numberCount: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
