module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'cream-ground': '#FAF7F2',
        'on-cream-ground': '#221A16',
        'sand-surface': '#EFE9DF',
        'on-sand-surface': '#221A16',
        'espresso-surface': '#1E1714',
        'on-espresso-surface': '#FAF7F2',
        teak: '#5C4033',
        'on-teak': '#FAF7F2',
        'sand-text': '#6B5744',
        champagne: '#C5A880',
        'on-champagne': '#1E1714',
        bronze: '#856D4B',
        'on-bronze': '#F6F5F5',
        'outline-hairline': '#D9D0C3',
        'outline-espresso': '#4A3C35',
        'scrim-dark': '#14100E',
        'on-scrim-dark': '#FAF7F2'
      },
      borderRadius: {
        none: '0px',
        DEFAULT: '0px',
        sm: '2px',
        full: '9999px'
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
        '3xl': '64px',
        section: '96px',
        'section-lg': '128px'
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'sans-serif'],
        headline: ['Cormorant Garamond', 'sans-serif'],
        title: ['Cormorant Garamond', 'sans-serif'],
        numeral: ['Montserrat', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
        label: ['Montserrat', 'sans-serif']
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '2.5px', fontWeight: '400' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '1.5px', fontWeight: '400' }],
        'headline-lg': ['40px', { lineHeight: '48px', letterSpacing: '2px', fontWeight: '400' }],
        'headline-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '1.2px', fontWeight: '400' }],
        'headline-md': ['28px', { lineHeight: '36px', letterSpacing: '1.5px', fontWeight: '400' }],
        'title-md': ['22px', { lineHeight: '30px', letterSpacing: '1px', fontWeight: '500' }],
        'numeral-lg': ['48px', { lineHeight: '52px', letterSpacing: '1px', fontWeight: '300' }],
        'numeral-lg-mobile': ['32px', { lineHeight: '36px', letterSpacing: '1px', fontWeight: '300' }],
        'body-lg': ['16px', { lineHeight: '28px', letterSpacing: '0.25px', fontWeight: '300' }],
        'body-md': ['14px', { lineHeight: '24px', letterSpacing: '0.25px', fontWeight: '300' }],
        'label-lg': ['12px', { lineHeight: '16px', letterSpacing: '2.5px', fontWeight: '400' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '3px', fontWeight: '400' }]
      },
      transitionDuration: {
        'state-change': '250ms',
        'header-transition': '350ms'
      },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'header-transition': 'ease-out'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ]
};
