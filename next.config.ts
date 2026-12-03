import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
   /* config options here */
   cacheComponents: true,
   partialPrefetching: true,
   images: {
      remotePatterns: [
         { protocol: 'https', hostname: 'images.unsplash.com' },
         { protocol: 'https', hostname: 'images.pexels.com' },
         { protocol: 'https', hostname: 'cdn.pixabay.com' },
         { protocol: 'https', hostname: 'www.irantimer.com', pathname: '/Images/Products/**' },
      ],
   },
   turbopack: {
      rules: {
         '*.css': {
            loaders: ['@tailwindcss/turbopack'],
            as: '*.css',
         },
      },
   },
};

export default nextConfig;
