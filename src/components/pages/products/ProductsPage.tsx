import { Suspense } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { InfiniteProductGrid } from '@/components/pages/products/InfiniteProductGrid';
import { ProductFilters } from '@/components/pages/products/ProductFilters';
import { ProductListSchema } from '@/components/schema/ProductListSchema';
import type { ProductPageResult } from '@/types/product';
import type { StoreData } from '@/types/store';

interface Props {
   store: StoreData;
   searchParams: Record<string, string | string[] | undefined>;
}

const ProductsPage = ({ store, searchParams }: Props) => {
   const query = new URLSearchParams();
   for (const key of ['q', 'brand', 'minPrice', 'maxPrice']) {
      const value = searchParams[key];
      if (typeof value === 'string' && value) query.set(key, value);
   }
   query.set('limit', '9');
   const normalizedQuery = searchParams.q?.toString().trim().toLowerCase();
   const normalizedBrand = searchParams.brand?.toString().trim().toLowerCase();
   const minPrice = Number(searchParams.minPrice) || 0;
   const maxPrice = Number(searchParams.maxPrice) || Number.POSITIVE_INFINITY;
   const filtered = store.products.filter(
      (product) =>
         (!normalizedQuery || `${product.name} ${product.brand}`.toLowerCase().includes(normalizedQuery)) &&
         (!normalizedBrand || product.brand.toLowerCase() === normalizedBrand) &&
         product.price >= minPrice &&
         product.price <= maxPrice
   );
   const firstPage: ProductPageResult = {
      products: filtered.slice(0, 9),
      page: 1,
      limit: 9,
      total: filtered.length,
      hasMore: filtered.length > 9,
   };

   return (
      <main className='mx-auto min-h-screen max-w-[1440px] bg-[#fafafa] px-4 text-black transition-colors dark:bg-neutral-900 dark:text-neutral-100 md:px-[5%]'>
         <ProductListSchema products={filtered} />
         <Header />
         <section className='py-12 md:py-16' aria-labelledby='products-title'>
            <p className='text-center text-xs uppercase tracking-[0.25em] text-black/55 dark:text-white/55'>
               The Chrono collection
            </p>
            <h1 id='products-title' className='mt-3 text-center font-serif text-5xl md:text-7xl'>
               All Watches
            </h1>
            <p className='mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-black/60 dark:text-white/60'>
               Explore precise timepieces selected for enduring design, thoughtful detail and everyday wear.
            </p>
            <div className='mt-10'>
               <Suspense fallback={<div className='mb-8 h-20 animate-pulse rounded-2xl bg-black/5 dark:bg-white/5' />}>
                  <ProductFilters brands={[...new Set(store.products.map((product) => product.brand))]} />
               </Suspense>
               <InfiniteProductGrid key={query.toString()} initial={firstPage} searchParams={query.toString()} />
            </div>
         </section>
         <Footer columns={store.home.footerColumns} />
      </main>
   );
};

export { ProductsPage };
