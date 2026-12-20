import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          lime: '#C3F836',
          green: '#62D03B',
          olive: '#486606',
          tint: '#EFFBCD',
          obsidian: '#090A09',
          void: '#050505',
          canvas: '#FAFBF8',
          border: '#E4E8E1',
          ink: '#111311',
          slate: '#5A625A',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Noto Sans Malayalam"', 'system-ui', 'sans-serif'],
        editorial: ['"Plus Jakarta Sans"', '"Noto Sans Malayalam"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Malayalam"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        malayalam: ['"Noto Sans Malayalam"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
