import { siteConfig } from '@/config/site';
import { createHomeSchema } from '@/lib/schema/home';
import JsonLD from '@/components/schema/JsonLD';
import type { Product } from '@/types/product';

interface Props {
   products: Product[];
   description: string;
}

const HomeSchema = ({ products, description }: Props) => {
   const schema = createHomeSchema({
      siteUrl: siteConfig.url,
      siteName: siteConfig.name,
      description: siteConfig.description,
      products: products.map((product) => ({
         name: product.name,
         description,
         image: product.image,
         url: siteConfig.url + '/#products',
         price: String(product.price),
         brand: product.brand,
      })),
   });
   return <JsonLD data={schema} />;
};

export default HomeSchema;
