import JsonLD from '@/components/schema/JsonLD';
import { siteConfig } from '@/config/site';
import { createProductListSchema } from '@/lib/schema/products';
import type { Product } from '@/types/product';

interface Props {
   products: Product[];
}

const ProductListSchema = ({ products }: Props) => (
   <JsonLD
      data={createProductListSchema({
         siteUrl: siteConfig.url,
         siteName: siteConfig.name,
         description: 'Explore precise timepieces selected for enduring design, thoughtful detail and everyday wear.',
         products: products.map((product) => ({
            name: product.name,
            brand: product.brand,
            image: product.image,
            url: `${siteConfig.url}/products/${product.id}`,
            price: product.price,
            currency: product.currency,
         })),
      })}
   />
);

export default ProductListSchema;
