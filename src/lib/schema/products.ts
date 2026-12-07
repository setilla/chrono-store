import type { ProductDetailSchemaInput, ProductListSchemaInput } from '@/lib/schema/types/product';

export const createProductListSchema = ({ siteUrl, siteName, description, products }: ProductListSchemaInput) => ({
   '@context': 'https://schema.org',
   '@type': 'CollectionPage',
   url: siteUrl + '/products',
   name: `${siteName} Watches`,
   description,
   mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((product, index) => ({
         '@type': 'ListItem', position: index + 1,
         item: { '@type': 'Product', ...product, brand: { '@type': 'Brand', name: product.brand }, offers: { '@type': 'Offer', price: product.price, priceCurrency: product.currency, availability: 'https://schema.org/InStock', url: product.url } },
      })),
   },
});

export const createProductDetailSchema = ({ siteUrl, name, description, image, url, price, currency, brand, availability }: ProductDetailSchemaInput) => ({
   '@context': 'https://schema.org',
   '@type': 'Product',
   '@id': url + '#product',
   name,
   description,
   image,
   url,
   brand: { '@type': 'Brand', name: brand },
   offers: { '@type': 'Offer', url, price, priceCurrency: currency, availability: availability ?? 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition' },
   isPartOf: { '@id': siteUrl + '/#website' },
});

