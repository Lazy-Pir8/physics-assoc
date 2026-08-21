import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Chalkboard theme
        board: '#2b3a32',
        'board-dark': '#1e2923',
        chalk: '#f4f4f0',
        'chalk-dim': '#b8b8b0',
        
        // Chalk accents
        'chalk-yellow': '#fbe577',
        'chalk-blue': '#8dbbe0',
        'chalk-pink': '#f19db5',
        'chalk-green': '#a4d69f',
        'chalk-orange': '#f2a679',
        
        // Legacy compat
        black: '#000000',
        prussian: '#14213d',
        orange: '#fbe577',
        alabaster: '#e5e5e5',
        white: '#ffffff',
        dark: '#1e2923',
        'dark-secondary': '#2b3a32',
        accent: '#fbe577',
      },
      fontFamily: {
        display: ['"Slackside One"', 'cursive'],
        body: ['"Slackside One"', 'cursive'],
        mono: ['"Slackside One"', 'cursive'],
        poppins: ['"Slackside One"', 'cursive'],
      },
      fontSize: {
        'hero': 'clamp(3.5rem, 10vw, 8rem)',
        'display': 'clamp(2.5rem, 6vw, 4.5rem)',
        'section': 'clamp(2rem, 4vw, 3.5rem)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
export default config
