'use client';

import { PlusIcon } from '@/components/icons/PlusIcon';
import { useAppDispatch } from '@/lib/cart/hooks';
import { addToCart } from '@/lib/cart/cartSlice';
import type { Product } from '@/types/product';

interface Props {
   product: Product;
   className?: string;
}

const AddToCartButton = ({ product, className = '' }: Props) => {
   const dispatch = useAppDispatch();
   return (
      <button
         type='button'
         onClick={() =>
            dispatch(
               addToCart({
                  id: product.id,
                  name: product.name,
                  brand: product.brand,
                  image: product.image,
                  price: product.price,
               })
            )
         }
         className={`group flex min-h-11 w-full cursor-pointer items-center justify-between overflow-hidden bg-black px-6 py-3 text-[13px] text-white transition-colors duration-300 hover:bg-amber-500 hover:text-black focus-visible:bg-amber-500 focus-visible:text-black ${className}`}
      >
         <span className='transition-transform duration-300 group-hover:translate-x-1'>Add to cart</span>
         <PlusIcon size={16} />
      </button>
   );
};

export { AddToCartButton };
