/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: false,
  async rewrites() {
    return [
      { source: '/en/app-ads.txt', destination: '/app-ads.txt' },
      { source: '/hi/app-ads.txt', destination: '/app-ads.txt' },
    ];
  },
};

export default nextConfig;
