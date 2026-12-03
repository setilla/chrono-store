'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { ProductImage } from '@/components/ui/ProductImage';
import { useAppDispatch, useAppSelector } from '@/lib/cart/hooks';
import { clearCart, removeFromCart, setQuantity } from '@/lib/cart/cartSlice';

export default function CartPage() {
   const [mounted, setMounted] = useState(false);
   useEffect(() => setMounted(true), []);
   if (!mounted)
      return (
         <main className='mx-auto min-h-screen max-w-[1440px] bg-[#fafafa] px-4 dark:bg-neutral-900 md:px-[5%]'>
            <Header />
            <section className='py-16'>
               <h1 className='font-serif text-5xl'>Shopping Cart</h1>
               <p className='py-16' role='status'>
                  Loading your cart...
               </p>
            </section>
         </main>
      );
   return <CartContents />;
}

function CartContents() {
   const dispatch = useAppDispatch();
   const { items, hydrated } = useAppSelector((state) => state.cart);
   const [checkedOut, setCheckedOut] = useState(false);
   const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
   function checkout() {
      dispatch(clearCart());
      setCheckedOut(true);
   }
   return (
      <main className='mx-auto min-h-screen max-w-[1440px] bg-[#fafafa] px-4 text-black dark:bg-neutral-900 dark:text-neutral-100 md:px-[5%]'>
         <Header />
         <section className='py-12 md:py-16' aria-labelledby='cart-title'>
            <p className='text-xs uppercase tracking-[0.25em] text-black/55 dark:text-white/55'>Your selection</p>
            <h1 id='cart-title' className='mt-3 font-serif text-5xl md:text-7xl'>
               Shopping Cart
            </h1>
            {!hydrated ? (
               <p className='py-16' role='status'>
                  Loading your cart…
               </p>
            ) : checkedOut ? (
               <div className='mt-10 rounded-2xl border border-black/10 p-8 dark:border-white/15'>
                  <h2 className='font-serif text-2xl'>Thank you!</h2>
                  <p className='mt-2 text-sm text-black/60 dark:text-white/60'>
                     Your checkout is complete and your cart is now empty.
                  </p>
                  <Link
                     href='/products'
                     className='mt-6 inline-flex min-h-11 items-center rounded-full bg-black px-6 text-sm text-white transition-colors hover:bg-amber-500 hover:text-black'
                  >
                     Continue shopping
                  </Link>
               </div>
            ) : items.length === 0 ? (
               <div className='mt-10 rounded-2xl border border-black/10 p-8 dark:border-white/15'>
                  <h2 className='font-serif text-2xl'>Your cart is empty</h2>
                  <p className='mt-2 text-sm text-black/60 dark:text-white/60'>Find a watch that suits your style.</p>
                  <Link
                     href='/products'
                     className='mt-6 inline-flex min-h-11 items-center rounded-full bg-black px-6 text-sm text-white transition-colors hover:bg-amber-500 hover:text-black'
                  >
                     Explore watches
                  </Link>
               </div>
            ) : (
               <div className='mt-10 grid gap-10 lg:grid-cols-[1fr_340px]'>
                  <ul className='divide-y divide-black/10 dark:divide-white/15'>
                     {items.map((item) => (
                        <li
                           key={item.id}
                           className='grid grid-cols-[100px_1fr] gap-4 py-5 sm:grid-cols-[140px_1fr_auto]'
                        >
                           <ProductImage
                              src={item.image}
                              alt={`${item.brand} ${item.name}`}
                              objectFit='contain'
                              className='h-28 w-full sm:h-36'
                           />
                           <div className='flex flex-col justify-center'>
                              <p className='text-xs text-black/55 dark:text-white/55'>{item.brand}</p>
                              <h2 className='mt-1 font-serif text-lg'>{item.name}</h2>
                              <div className='mt-3 flex w-fit items-center gap-4 rounded-full border border-black/15 px-3 py-1.5 dark:border-white/20'>
                                 <button
                                    type='button'
                                    aria-label={`Decrease ${item.name} quantity`}
                                    onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                                 >
                                    −
                                 </button>
                                 <span aria-label={`Quantity ${item.quantity}`}>{item.quantity}</span>
                                 <button
                                    type='button'
                                    aria-label={`Increase ${item.name} quantity`}
                                    onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                                 >
                                    +
                                 </button>
                              </div>
                              <button
                                 type='button'
                                 onClick={() => dispatch(removeFromCart(item.id))}
                                 className='mt-2 w-fit text-xs underline underline-offset-4'
                              >
                                 Remove
                              </button>
                           </div>
                           <p className='col-span-2 self-start text-sm sm:col-span-1 sm:self-center'>
                              ${(item.price * item.quantity).toFixed(2)}
                           </p>
                        </li>
                     ))}
                  </ul>
                  <aside className='h-fit rounded-2xl border border-black/10 p-6 dark:border-white/15'>
                     <h2 className='font-serif text-2xl'>Order summary</h2>
                     <div className='mt-6 flex justify-between border-b border-black/10 pb-4 text-sm dark:border-white/15'>
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                     </div>
                     <p className='mt-4 text-xs leading-relaxed text-black/55 dark:text-white/55'>
                        Shipping and taxes are calculated at checkout.
                     </p>
                     <button
                        type='button'
                        onClick={checkout}
                        className='mt-6 min-h-12 w-full rounded-full bg-black text-sm text-white transition-colors hover:bg-amber-500 hover:text-black'
                     >
                        Check out
                     </button>
                     <Link href='/products' className='mt-4 block text-center text-xs underline underline-offset-4'>
                        Continue shopping
                     </Link>
                  </aside>
               </div>
            )}
         </section>
      </main>
   );
}
