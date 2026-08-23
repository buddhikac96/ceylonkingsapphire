/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FCFBF9',
        ink: '#1A1614',
        muted: '#6B625C',
        line: '#E7E2DC',
        sand: '#F3EFE9',
        gold: '#A8823F',
        whatsapp: '#25D366',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'Times New Roman', 'serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.18em',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
};
