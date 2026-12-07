'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';

import CartLink from '@/components/pages/cart/CartLink';
import ChevronDownIcon from '@/components/icons/ChevronDownIcon';
import HeartIcon from '@/components/icons/HeartIcon';
import SearchIcon from '@/components/icons/SearchIcon';
import ThemeToggle from '@/components/ui/ThemeToggle';

const Header = () => {
   const [searchOpen, setSearchOpen] = useState(false);
   const [query, setQuery] = useState('');
   const router = useRouter();
   const submitSearch = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      router.push(`/products${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
      setSearchOpen(false);
   };
   return (
      <header className='relative flex items-center justify-between border-b border-black/10 py-5 text-xs dark:border-white/15'>
         <nav aria-label='Main navigation' className='hidden gap-6 md:flex'>
            <Link
               href='/products'
               className='flex cursor-pointer items-center gap-1 transition-colors hover:text-amber-600 dark:hover:text-amber-300'
            >
               Shop
               <ChevronDownIcon size={14} />
            </Link>
            <Link
               href='/#brands'
               className='cursor-pointer transition-colors hover:text-amber-600 dark:hover:text-amber-300'
            >
               Brands
            </Link>
            <Link
               href='/products#collection'
               className='cursor-pointer transition-colors hover:text-amber-600 dark:hover:text-amber-300'
            >
               Collection
            </Link>
            <Link
               href='/#footer'
               className='cursor-pointer transition-colors hover:text-amber-600 dark:hover:text-amber-300'
            >
               Press
            </Link>
         </nav>
         <Link
            href='/'
            aria-label='Chrono home'
            className='cursor-pointer font-serif text-xl md:absolute md:left-1/2 md:-translate-x-1/2'
         >
            Chrono
         </Link>
         <div className='ml-auto flex items-center gap-1'>
            <button
               type='button'
               aria-label='Search watches'
               aria-expanded={searchOpen}
               onClick={() => setSearchOpen((open) => !open)}
               className='flex h-9 cursor-pointer items-center justify-center gap-1 rounded-full px-2 transition-colors hover:bg-black/10 dark:hover:bg-white/15'
            >
               Search <SearchIcon size={16} />
            </button>
            <button
               type='button'
               aria-label='Favorites'
               className='grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-black/10 dark:hover:bg-white/15'
            >
               <HeartIcon size={16} />
            </button>
            <CartLink />
            <ThemeToggle />
         </div>
         {searchOpen && (
            <form
               onSubmit={submitSearch}
               role='search'
               className='absolute right-0 top-full z-20 mt-2 flex w-full max-w-sm gap-2 rounded-xl border border-black/10 bg-[#fafafa] p-3 shadow-lg dark:border-white/15 dark:bg-neutral-900'
            >
               <input
                  autoFocus
                  type='search'
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder='Brand or model'
                  aria-label='Search watches'
                  className='min-w-0 flex-1 rounded-full border border-black/15 bg-transparent px-4 py-2 text-sm dark:border-white/20'
               />
               <button
                  type='submit'
                  className='rounded-full bg-black px-4 py-2 text-white hover:bg-amber-500 hover:text-black dark:bg-white dark:text-black'
               >
                  Search
               </button>
            </form>
         )}
      </header>
   );
};

export default Header;
