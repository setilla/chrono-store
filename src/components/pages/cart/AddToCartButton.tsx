'use client';

import PlusIcon from '@/components/icons/PlusIcon';
import { useAppDispatch, useAppSelector } from '@/lib/cart/hooks';
import { addToCart, setQuantity } from '@/lib/cart/cartSlice';
import MinusIcon from '@/components/icons/MinusIcon';
import type { Product } from '@/types/product';

interface Props {
   product: Product;
   className?: string;
}

const AddToCartButton = ({ product, className = '' }: Props) => {
   const dispatch = useAppDispatch();
   const quantity = useAppSelector((state) => state.cart.items.find((item) => item.id === product.id)?.quantity ?? 0);
   const productData = {
      id: product.id,
      name: product.name,
      brand: product.brand,
      image: product.image,
      price: product.price,
   };
   if (quantity > 0) {
      return (
         <div
            className={`flex min-h-11 items-center justify-between border border-black/15 px-4 py-2 text-sm dark:border-white/20 ${className}`}
            aria-label={`${product.name}, ${quantity} in cart`}
         >
            <span className='text-xs text-black/60 dark:text-white/60'>In your cart</span>
            <div className='flex items-center gap-4'>
               <button
                  type='button'
                  aria-label={`Decrease ${product.name} quantity`}
                  onClick={() => dispatch(setQuantity({ id: product.id, quantity: quantity - 1 }))}
                  className='grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-colors hover:bg-black/10 dark:hover:bg-white/15'
               >
                  <MinusIcon size={14} />
               </button>
               <span className='min-w-4 text-center tabular-nums'>{quantity}</span>
               <button
                  type='button'
                  aria-label={`Increase ${product.name} quantity`}
                  onClick={() => dispatch(addToCart(productData))}
                  className='grid h-8 w-8 cursor-pointer place-items-center rounded-full transition-colors hover:bg-black/10 dark:hover:bg-white/15'
               >
                  <PlusIcon size={14} />
               </button>
            </div>
         </div>
      );
   }
   return (
      <button
         type='button'
         onClick={() =>
            dispatch(
               addToCart({
                  ...productData,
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

export default AddToCartButton;
