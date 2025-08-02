/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          800: '#1F2937',
          900: '#111827',
        },
      },
    },
  },
  plugins: [],
  safelist: [
    {
      pattern: /(bg|text|border|from|to)-(gray|blue|green|red|yellow|purple)-[1-9]00/,
      variants: ['hover', 'focus', 'active'],
    },
    {
      pattern: /(p|m|gap)-[1-9]/,
    },
    'animate-spin',
    'rounded-full',
    'rounded-lg',
    'rounded-xl',
    'shadow-md',
    'shadow-xl',
    'bg-gradient-to-b',
  ]
};
