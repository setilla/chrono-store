import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon';
import { HeartIcon } from '@/components/icons/HeartIcon';
import { SearchIcon } from '@/components/icons/SearchIcon';
import { ShoppingBagIcon } from '@/components/icons/ShoppingBagIcon';

export function Header() {
   return (
      <header className='flex items-center justify-between border-b border-black/10 py-5 text-[10px] dark:border-white/15'>
         <nav className='hidden gap-6 md:flex'>
            <a href='#products' className='flex cursor-pointer items-center gap-1'>
               Shop
               <ChevronDownIcon size={9} />
            </a>
            <a href='#brands' className='cursor-pointer'>
               Brands
            </a>
            <a href='#products' className='cursor-pointer'>
               Collection
            </a>
            <a href='#footer' className='cursor-pointer'>
               Press
            </a>
         </nav>
         <a
            href='/'
            aria-label='Chrono home'
            className='cursor-pointer font-serif text-xl md:absolute md:left-1/2 md:-translate-x-1/2'
         >
            Chrono
         </a>
         <div className='ml-auto flex items-center gap-3'>
            <button type='button' aria-label='Search' className='flex cursor-pointer items-center gap-1'>
               Search
               <SearchIcon size={10} />
            </button>
            <button type='button' aria-label='Favorites' className='cursor-pointer'>
               <HeartIcon size={12} />
            </button>
            <button type='button' aria-label='Shopping bag' className='cursor-pointer'>
               <ShoppingBagIcon size={12} />
            </button>
            <ThemeToggle />
         </div>
      </header>
   );
}
