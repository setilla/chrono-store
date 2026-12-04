'use client';

import Link from 'next/link';
import { ShoppingBagIcon } from '@/components/icons/ShoppingBagIcon';
import { useAppSelector } from '@/lib/cart/hooks';

const CartLink = () => {
   const count = useAppSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
   return (
      <Link
         href='/cart'
         aria-label={`Shopping cart, ${count} items`}
         className='relative grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-black/10 dark:hover:bg-white/15'
      >
         <ShoppingBagIcon size={16} />
         {count > 0 && (
            <span className='absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-amber-500 px-1 text-[9px] text-black'>
               {count}
            </span>
         )}
      </Link>
   );
};

export { CartLink };
