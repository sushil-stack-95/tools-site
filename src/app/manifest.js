export default function manifest() {
  return {
    name: 'ToolDesk - Free Online Calculators & Tools',
    short_name: 'ToolDesk',
    description: '30+ free browser-based Finance, Image, PDF, and Utility tools in English & Hindi.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#f8f9fa',
    theme_color: '#1a73e8',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  };
}
