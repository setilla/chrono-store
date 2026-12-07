'use client';

import dynamic from 'next/dynamic';

import AddToCartButton from '@/components/pages/cart/AddToCartButton';
import PlusIcon from '@/components/icons/PlusIcon';
import Stars from '@/components/icons/Stars';
import ProductImage from '@/components/ui/ProductImage';
import SectionHeading from '@/components/ui/SectionHeading';
import { watchImages } from '@/constants/watch-images';
import type { Product } from '@/types/product';

const WatchGallery = dynamic(() => import('./WatchGallery'), {
   ssr: false,
   loading: () => <div className='h-80 animate-pulse bg-neutral-100 dark:bg-neutral-800' />,
});
interface Props {
   product?: Product;
   content: {
      title: readonly string[];
      brand: string;
      rating: string;
      price: string;
      oldPrice: string;
      description: string;
   };
}

const ProductDetailsSection = ({ product, content }: Props) => {
   return (
      <section className='py-16'>
         <SectionHeading>
            {content.title[0]}
            <br />
            {content.title[1]}
         </SectionHeading>
         <div className='mt-12 grid gap-4 md:grid-cols-[1.4fr_1fr]'>
            <div className='relative min-w-0'>
               <WatchGallery
                  images={[
                     product?.image ?? watchImages[0],
                     ...watchImages.filter((image) => image !== product?.image).slice(0, 3),
                  ]}
                  alt={`${product?.brand ?? content.brand} watch`}
               />
            </div>
            <div className='bg-white p-6 text-xs dark:bg-neutral-800'>
               <div className='flex justify-between'>
                  <span className='font-serif text-lg'>{product?.brand ?? content.brand}</span>
                  <span className='text-right'>
                     <Stars size={14} />
                     <br />
                     {content.rating}
                  </span>
               </div>
               <p className='mt-2 text-lg font-semibold'>
                  {product ? `$${product.price.toFixed(2)}` : content.price}{' '}
                  <s className='text-xs font-normal text-black/60 dark:text-white/60'>
                     {product ? `$${product.compareAtPrice.toFixed(2)}` : content.oldPrice}
                  </s>
               </p>
               <p className='mt-6 text-black/60 dark:text-white/60'>{product?.description ?? content.description}</p>
               <div className='mt-16'>
                  {product ? (
                     <AddToCartButton
                        product={product}
                        className='min-h-10 border border-black px-4 py-2 dark:border-white'
                     />
                  ) : (
                     <button
                        type='button'
                        className='group flex flex-1 cursor-pointer justify-between border px-4 py-2 transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-black'
                     >
                        <a href='/products' className='flex flex-1 items-center justify-between'>
                           <span>Explore the collection</span>
                           <PlusIcon size={16} />
                        </a>
                     </button>
                  )}
               </div>
            </div>
         </div>
      </section>
   );
};

export default ProductDetailsSection;
