/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design System Stitch - BOMBAA (monochrome minimaliste)
        transparent: "transparent",
        current: "currentColor",
        // Surfaces
        surface: '#fdf8f8',
        'surface-dim': '#ddd9d8',
        'surface-bright': '#fdf8f8',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f7f3f2',
        'surface-container': '#f1edec',
        'surface-container-high': '#ebe7e6',
        'surface-container-highest': '#e5e2e1',
        // On-surface (text on surfaces)
        'on-surface': '#1c1b1b',
        'on-surface-variant': '#444748',
        'inverse-surface': '#313030',
        'inverse-on-surface': '#f4f0ef',
        // Borders
        outline: '#747878',
        'outline-variant': '#c4c7c7',
        // Surface tint
        'surface-tint': '#5f5e5e',
        // Primary (noir pur)
        primary: '#000000',
        'on-primary': '#ffffff',
        'primary-container': '#1c1b1b',
        'on-primary-container': '#858383',
        'inverse-primary': '#c8c6c5',
        // Secondary (gris foncé)
        secondary: '#5f5e5e',
        'on-secondary': '#ffffff',
        'secondary-container': '#e4e2e1',
        'on-secondary-container': '#656464',
        // Tertiary
        tertiary: '#000000',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#1d1b1a',
        'on-tertiary-container': '#868381',
        // Error
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        // Fixed variants
        'primary-fixed': '#e5e2e1',
        'primary-fixed-dim': '#c8c6c5',
        'on-primary-fixed': '#1c1b1b',
        'on-primary-fixed-variant': '#474646',
        'secondary-fixed': '#e4e2e1',
        'secondary-fixed-dim': '#c8c6c6',
        'on-secondary-fixed': '#1b1c1c',
        'on-secondary-fixed-variant': '#474747',
        'tertiary-fixed': '#e6e1df',
        'tertiary-fixed-dim': '#cac6c3',
        'on-tertiary-fixed': '#1d1b1a',
        'on-tertiary-fixed-variant': '#484645',
        // Background
        background: '#fdf8f8',
        'on-background': '#1c1b1b',
        'surface-variant': '#e5e2e1',
        'surface-default': '#FFFFFF',
        'surface-subtle': '#F7F7F7',
        'surface-muted': '#EFEFEF',
        // Text
        'text-primary': '#171717',
        'text-secondary': '#666666',
        'text-disabled': '#A3A3A3',
        // Borders
        'border-default': '#E5E5E5',
        'border-strong': '#BDBDBD',
        // States
        'state-success': '#16803C',
        'state-warning': '#A16207',
        'state-error': '#B42318',
        'state-info': '#175CD3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
        button: ['Inter', 'sans-serif'],
      },
      fontSize: {
        // Display
        'display': ['48px', { lineHeight: '1.1', fontWeight: '700' }],
        'display-mobile': ['36px', { lineHeight: '1.2', fontWeight: '700' }],
        // Headline
        'headline-lg': ['36px', { lineHeight: '1.2', fontWeight: '700' }],
        'headline-lg-mobile': ['28px', { lineHeight: '1.3', fontWeight: '700' }],
        'headline-md': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
        'headline-sm': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        'headline-xs': ['16px', { lineHeight: '1.4', fontWeight: '600' }],
        // Body
        'body-lg': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        // Label
        'label-sm': ['12px', { lineHeight: '1.4', fontWeight: '500' }],
        // Button
        'button': ['14px', { lineHeight: '1.4', fontWeight: '600' }],
      },
      borderRadius: {
        sm: '0.125rem',    // 2px
        DEFAULT: '0.25rem', // 4px
        md: '0.375rem',    // 6px
        lg: '0.5rem',      // 8px
        xl: '0.75rem',     // 12px
        full: '9999px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '40px',
        'gutter': '16px',
        'margin': '20px',
      },
    },
  },
  plugins: [],
}
