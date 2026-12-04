'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

import { AddToCartButton } from '@/components/pages/cart/AddToCartButton';
import { MinusIcon } from '@/components/icons/MinusIcon';
import { PlusIcon } from '@/components/icons/PlusIcon';
import { Stars } from '@/components/icons/Stars';
import { ProductImage } from '@/components/ui/ProductImage';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { watchImages } from '@/constants/watch-images';
import type { Product } from '@/types/product';

const WatchGallery = dynamic(() => import('./WatchGallery').then((module) => module.WatchGallery), {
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
   const [quantity, setQuantity] = useState(1);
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
               <div className='mt-16 flex gap-2'>
                  <div className='flex flex-1 justify-between border px-4 py-2'>
                     <button
                        type='button'
                        aria-label='Decrease quantity'
                        onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                        className='cursor-pointer'
                     >
                        <MinusIcon size={16} />
                     </button>
                     <span>{String(quantity).padStart(2, '0')}</span>
                     <button
                        type='button'
                        aria-label='Increase quantity'
                        onClick={() => setQuantity((value) => value + 1)}
                        className='cursor-pointer'
                     >
                        <PlusIcon size={16} />
                     </button>
                  </div>
                  {product ? (
                     <div className='flex-1'>
                        <AddToCartButton
                           product={product}
                           className='min-h-10 border border-black px-4 py-2 dark:border-white'
                        />
                     </div>
                  ) : (
                     <button
                        type='button'
                        className='group flex flex-1 cursor-pointer justify-between border px-4 py-2 transition-colors hover:border-amber-500 hover:bg-amber-500 hover:text-black'
                     >
                        <span>Add to cart</span>
                        <PlusIcon size={16} />
                     </button>
                  )}
               </div>
               <button
                  type='button'
                  className='mt-2 min-h-11 w-full cursor-pointer bg-black py-3 text-[13px] text-white transition-colors hover:bg-amber-500 hover:text-black'
               >
                  Buy Now
               </button>
            </div>
         </div>
      </section>
   );
};

export { ProductDetailsSection };
