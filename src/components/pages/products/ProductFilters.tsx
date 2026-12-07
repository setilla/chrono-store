'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';

interface Props {
   brands: string[];
}

const ProductFilters = ({ brands }: Props) => {
   const router = useRouter();
   const params = useSearchParams();
   const [query, setQuery] = useState(params.get('q') ?? '');
   const [brand, setBrand] = useState(params.get('brand') ?? '');
   const [minPrice, setMinPrice] = useState(params.get('minPrice') ?? '');
   const [maxPrice, setMaxPrice] = useState(params.get('maxPrice') ?? '');
   useEffect(() => {
      setQuery(params.get('q') ?? '');
      setBrand(params.get('brand') ?? '');
      setMinPrice(params.get('minPrice') ?? '');
      setMaxPrice(params.get('maxPrice') ?? '');
   }, [params]);
   const apply = (event: FormEvent) => {
      event.preventDefault();
      const next = new URLSearchParams();
      if (query.trim()) next.set('q', query.trim());
      if (brand) next.set('brand', brand);
      if (minPrice) next.set('minPrice', minPrice);
      if (maxPrice) next.set('maxPrice', maxPrice);
      router.push(`/products${next.size ? `?${next.toString()}` : ''}`, { scroll: false });
   };
   const clear = () => {
      setQuery('');
      setBrand('');
      setMinPrice('');
      setMaxPrice('');
      router.push('/products', { scroll: false });
   };
   return (
      <form
         onSubmit={apply}
         className='mb-8 grid gap-3 rounded-2xl border border-black/10 p-4 dark:border-white/15 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto_auto] lg:items-end'
      >
         <label className='text-xs'>
            Search
            <input
               value={query}
               onChange={(event) => setQuery(event.target.value)}
               type='search'
               placeholder='Brand or model'
               className='mt-1 min-h-11 w-full rounded-full border border-black/15 bg-transparent px-4 text-sm dark:border-white/20'
            />
         </label>
         <label className='text-xs'>
            Brand
            <select
               value={brand}
               onChange={(event) => setBrand(event.target.value)}
               className='mt-1 min-h-11 w-full rounded-full border border-black/15 bg-transparent px-4 text-sm dark:border-white/20 dark:bg-neutral-900'
            >
               <option value=''>All brands</option>
               {brands.map((item) => (
                  <option key={item} value={item}>
                     {item}
                  </option>
               ))}
            </select>
         </label>
         <label className='text-xs'>
            Minimum price
            <input
               min='0'
               value={minPrice}
               onChange={(event) => setMinPrice(event.target.value)}
               type='number'
               placeholder='$0'
               className='mt-1 min-h-11 w-full rounded-full border border-black/15 bg-transparent px-4 text-sm dark:border-white/20'
            />
         </label>
         <label className='text-xs'>
            Maximum price
            <input
               min='0'
               value={maxPrice}
               onChange={(event) => setMaxPrice(event.target.value)}
               type='number'
               placeholder='No limit'
               className='mt-1 min-h-11 w-full rounded-full border border-black/15 bg-transparent px-4 text-sm dark:border-white/20'
            />
         </label>
         <button
            type='submit'
            className='min-h-11 rounded-full bg-black px-6 text-sm text-white transition-colors hover:bg-amber-500 hover:text-black'
         >
            Apply
         </button>
         <button
            type='button'
            onClick={clear}
            className='min-h-11 rounded-full border border-black/20 px-5 text-sm transition-colors hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10'
         >
            Clear
         </button>
      </form>
   );
};

export default ProductFilters;
