import { JsonLD } from '@/components/schema/JsonLD';
import { siteConfig } from '@/config/site';
import { createProductDetailSchema } from '@/lib/schema/products';
import type { Product } from '@/types/product';

interface Props {
   product: Product;
}

const ProductDetailSchema = ({ product }: Props) => (
   <JsonLD
      data={createProductDetailSchema({
         siteUrl: siteConfig.url,
         name: `${product.brand} ${product.name}`,
         description: product.description,
         image: product.image,
         url: `${siteConfig.url}/products/${product.id}`,
         price: product.price,
         currency: product.currency,
         brand: product.brand,
      })}
   />
);

export { ProductDetailSchema };
