import type { HomeSchemaInput } from '@/lib/schema/types/home';

export function createHomeSchema({ siteUrl, siteName, description, products }: HomeSchemaInput) {
   return {
      '@context': 'https://schema.org',
      '@graph': [
         {
            '@type': 'WebSite',
            '@id': siteUrl + '/#website',
            url: siteUrl,
            name: siteName,
            description,
            inLanguage: 'en-US',
         },
         {
            '@type': 'WebPage',
            '@id': siteUrl + '/#webpage',
            url: siteUrl,
            name: siteName,
            description,
            isPartOf: { '@id': siteUrl + '/#website' },
            inLanguage: 'en-US',
         },
         ...products.map((product) => ({
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image: product.image,
            url: product.url,
            brand: { '@type': 'Brand', name: product.brand },
            offers: {
               '@type': 'Offer',
               url: product.url,
               price: product.price,
               priceCurrency: product.currency ?? 'USD',
               availability: 'https://schema.org/InStock',
            },
         })),
      ],
   };
}

