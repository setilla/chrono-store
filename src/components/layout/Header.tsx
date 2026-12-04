import Link from 'next/link';

import { CartLink } from '@/components/pages/cart/CartLink';
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon';
import { HeartIcon } from '@/components/icons/HeartIcon';
import { SearchIcon } from '@/components/icons/SearchIcon';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const Header = () => {
   return (
      <header className='flex items-center justify-between border-b border-black/10 py-5 text-xs dark:border-white/15'>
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
               href='/products'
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
            <Link
               href='/products'
               aria-label='Search watches'
               className='flex h-9 cursor-pointer items-center justify-center gap-1 rounded-full px-2 transition-colors hover:bg-black/10 dark:hover:bg-white/15'
            >
               Search
               <SearchIcon size={16} />
            </Link>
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
      </header>
   );
};

export { Header };
