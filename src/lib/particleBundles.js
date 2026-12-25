export const PARTICLE_BUNDLES = [
  {
    id: 'mini',
    name: 'Mini Starter Pack',
    price: 299,
    usd: '$5',
    desc: 'Top 5 Presets + Vanilla JS source code',
    presets: ['earth', 'saturn', 'galaxy', 'torus', 'fireflies'],
    features: [
      '5 Interactive 3D Particle Presets (Earth, Saturn, Galaxy, Torus, Fireflies)',
      'Clean Vanilla JS + HTML5 Canvas source code',
      'Zero external dependencies (< 15 KB)',
      'Personal & portfolio website license',
    ],
  },
  {
    id: 'pro',
    name: 'Pro Developer Pack',
    price: 999,
    usd: '$19',
    desc: '20 Presets + React / Next.js wrappers + 4K Wallpapers',
    presets: ['earth', 'saturn', 'galaxy', 'torus', 'dna', 'fireflies', 'blackhole', 'lorenz', 'wave', 'heart', 'cube', 'vortex'],
    features: [
      '20 Interactive 3D Presets (Space, Geometric, DNA, Nature)',
      'Ready-to-use React & Next.js components',
      '20 High-Res 4K Desktop PNG Wallpapers',
      'Client project & freelance usage rights',
    ],
  },
  {
    id: 'mega',
    name: 'Mega Bundle (All 50+)',
    price: 1999,
    usd: '$39',
    desc: 'All 50+ 3D Designs + Windows Lively Wallpaper + 100+ 4K PNGs',
    presets: ['earth', 'saturn', 'galaxy', 'torus', 'dna', 'fireflies', 'blackhole', 'lorenz', 'wave', 'heart', 'cube', 'vortex'],
    features: [
      'All 50+ Interactive 3D Particle Designs',
      'Windows Lively Wallpaper & Wallpaper Engine installers',
      '100+ 4K Desktop & Mobile PNG Wallpapers',
      'Full source code + free future presets',
    ],
  },
  {
    id: 'agency',
    name: 'Commercial Agency',
    price: 4999,
    usd: '$89',
    desc: 'Full commercial & white-label client rights + lifetime updates',
    presets: ['earth', 'saturn', 'galaxy', 'torus', 'dna', 'fireflies', 'blackhole', 'lorenz', 'wave', 'heart', 'cube', 'vortex'],
    features: [
      'Everything in Mega Bundle (All 50+ 3D Designs)',
      'Unlimited commercial & white-label client distribution',
      'Priority setup support & custom branding help',
      'Lifetime updates',
    ],
  },
];

export const getBundle = (id) => PARTICLE_BUNDLES.find((b) => b.id === id);
