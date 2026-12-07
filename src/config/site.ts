export const siteConfig = {
   name: 'Chrono',
   title: 'Chrono | Timeless Watches',
   description:
      'Discover carefully selected watches that combine timeless design, quality craftsmanship, and modern style.',
   keywords: ['watches', 'luxury watches', 'smart watches', 'watch collection', 'Chrono'],
   url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://Chrono.com',
   locale: 'en_US',
   ogImage: '/og-image.jpg',
} as const;

