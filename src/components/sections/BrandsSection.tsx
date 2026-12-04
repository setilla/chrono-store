'use client';

import Link from 'next/link';

import { useState } from 'react';
import type { Product } from '@/types/product';

import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon';
import { ProductImage } from '@/components/ui/ProductImage';

interface Props {
   content: { title: readonly string[]; items: readonly string[] };
   products: Product[];
}

const BrandsSection = ({ content, products }: Props) => {
   const [active, setActive] = useState(content.items[0] ?? '');
   const selectedProduct =
      products.find((product) => product.brand.toLowerCase().includes(active.toLowerCase())) ?? products[0];
   return (
      <section id='brands' aria-labelledby='brands-title' className='bg-black px-4 py-12 text-white md:px-[5%]'>
         <p className='mb-4 flex items-center justify-center gap-4 text-xs'>
            <i aria-hidden='true' className='h-px w-28 bg-white/50' />
            Brands
            <i aria-hidden='true' className='h-px w-28 bg-white/50' />
         </p>
         <div className='mx-auto max-w-6xl'>
            <h2 id='brands-title' className='text-center text-5xl font-medium leading-[1.05] md:text-7xl'>
               {content.title[0]}
               <br />
               {content.title[1]}
            </h2>
            <div className='mt-12 grid gap-10 md:grid-cols-2'>
               <ul aria-label='Featured watch brands' className='max-w-sm self-center'>
                  {content.items.map((brand) => (
                     <li key={brand} className='border-b border-white/30'>
                        <button
                           type='button'
                           aria-pressed={active === brand}
                           onClick={() => setActive(brand)}
                           className={`flex min-h-12 w-full cursor-pointer items-center justify-between py-3 text-left text-sm transition-colors hover:text-amber-300 ${active === brand ? 'text-amber-300' : ''}`}
                        >
                           {brand}
                           <ChevronDownIcon size={16} />
                        </button>
                     </li>
                  ))}
               </ul>
               {selectedProduct ? (
                  <div className='relative'>
                     <ProductImage
                        src={selectedProduct.image}
                        alt={`${active} watch collection`}
                        objectFit='contain'
                        className='h-80 bg-neutral-900'
                     />
                     <Link
                        href={`/products?brand=${encodeURIComponent(selectedProduct.brand)}`}
                        className='absolute bottom-4 right-4 inline-flex min-h-10 items-center rounded-full bg-white px-5 text-xs text-black transition-colors hover:bg-amber-400'
                     >
                        Explore {selectedProduct.brand}
                     </Link>
                  </div>
               ) : (
                  <div className='grid h-80 place-items-center bg-neutral-900 text-sm text-white/60'>
                     Explore our watch collection
                  </div>
               )}
            </div>
         </div>
      </section>
   );
};

export { BrandsSection };
