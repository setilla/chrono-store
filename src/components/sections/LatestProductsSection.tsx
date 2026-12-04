import Link from 'next/link';
import { AddToCartButton } from '@/components/pages/cart/AddToCartButton';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProductImage } from '@/components/ui/ProductImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Product } from '@/types/product';

interface Props {
   products: Product[];
   content: { title: readonly string[]; cta: string };
}

const LatestProductsSection = ({ products, content }: Props) => {
   return (
      <section id='products' aria-labelledby='latest-heading' className='py-16'>
         <SectionHeading>
            <span id='latest-heading'>
               {content.title[0]}
               <br />
               {content.title[1]}
            </span>
         </SectionHeading>
         <div className='mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3'>
            {products.map((product, index) => (
               <article key={product.id}>
                  <Link href={`/products/${product.id}`} aria-label={`View ${product.brand} ${product.name}`}>
                     <ProductImage
                        src={product.image}
                        alt={`${product.brand} ${product.name} wristwatch`}
                        objectFit='contain'
                        priority={index === 0}
                        className='h-72 w-full'
                     />
                  </Link>
                  <div className='mt-2 flex items-start justify-between text-sm'>
                     <span className='font-serif text-base'>{product.name}</span>
                     <span className='text-right text-xs'>
                        ${product.price.toFixed(2)}
                        <br />
                        <s className='text-black/50'>${product.compareAtPrice.toFixed(2)}</s>
                     </span>
                  </div>
                  <AddToCartButton product={product} className='mt-2' />
               </article>
            ))}
         </div>
         <div className='mt-8 text-center'>
            <Link href='/products'>
               <ActionPill>{content.cta}</ActionPill>
            </Link>
         </div>
      </section>
   );
};

export { LatestProductsSection };
