'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/data/store';
import { ProductImage } from '@/components/ui/ProductImage';
import { AddToCartButton } from '@/components/cart/AddToCartButton';

type PageResult = { products: Product[]; page: number; limit: number; total: number; hasMore: boolean };
export function InfiniteProductGrid({ initial, searchParams }: { initial: PageResult; searchParams: string }) {
   const [items, setItems] = useState(initial.products);
   const [hasMore, setHasMore] = useState(initial.hasMore);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   const page = useRef(initial.page);
   const sentinel = useRef<HTMLDivElement>(null);
   const loadNext = useCallback(async () => {
      if (loading || !hasMore) return;
      setLoading(true);
      setError('');
      try {
         const query = new URLSearchParams(searchParams);
         query.set('page', String(page.current + 1));
         query.set('limit', String(initial.limit));
         const response = await fetch(`/api/products?${query.toString()}`);
         if (!response.ok) throw new Error('Products could not be loaded.');
         const result = (await response.json()) as PageResult;
         setItems((current) => [...current, ...result.products]);
         setHasMore(result.hasMore);
         page.current = result.page;
      } catch {
         setError('Could not load more products. Try again.');
      } finally {
         setLoading(false);
      }
   }, [hasMore, initial.limit, loading, searchParams]);
   useEffect(() => {
      const node = sentinel.current;
      if (!node) return;
      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) void loadNext();
         },
         { rootMargin: '300px' }
      );
      observer.observe(node);
      return () => observer.disconnect();
   }, [loadNext]);
   return (
      <>
         <p className='mb-6 text-sm text-black/60 dark:text-white/60'>
            Showing {items.length} of {initial.total} watches
         </p>
         <div className='grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
            {items.map((product, index) => (
               <article key={product.id}>
                  <Link href={`/products/${product.id}`} aria-label={`View ${product.brand} ${product.name}`}>
                     <ProductImage
                        src={product.image}
                        alt={`${product.brand} ${product.name} wristwatch`}
                        objectFit='contain'
                        priority={index < 3}
                        className='h-72 w-full'
                     />
                  </Link>
                  <div className='mt-3 flex justify-between gap-3'>
                     <div>
                        <p className='text-xs text-black/55 dark:text-white/55'>{product.brand}</p>
                        <h2 className='mt-1 font-serif text-lg'>{product.name}</h2>
                     </div>
                     <p className='text-sm'>${product.price.toFixed(2)}</p>
                  </div>
                  <AddToCartButton product={product} className='mt-3' />
               </article>
            ))}
         </div>
         <div ref={sentinel} className='h-12' aria-hidden='true' />
         {loading && (
            <p className='py-4 text-center' role='status'>
               Loading more watches…
            </p>
         )}
         {error && (
            <div className='text-center'>
               <p role='alert'>{error}</p>
               <button onClick={() => void loadNext()} className='mt-2 underline'>
                  Try again
               </button>
            </div>
         )}
         {!hasMore && items.length > 0 && (
            <p className='py-4 text-center text-sm text-black/55 dark:text-white/55'>
               You have reached the end of the collection.
            </p>
         )}
         {items.length === 0 && <p className='py-16 text-center'>No watches match those filters.</p>}
      </>
   );
}
