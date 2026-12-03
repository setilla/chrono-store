'use client';

import { useState, type FormEvent } from 'react';
import { ChevronRightIcon } from '@/components/icons/ChevronRightIcon';
import { ProductImage } from '@/components/ui/ProductImage';
import { watchImages } from '@/constants/watch-images';

export function NewsletterSection({
   content,
}: {
   content: { title: readonly string[]; description: string; placeholder: string; cta: string };
}) {
   const [status, setStatus] = useState('');
   const [pending, setPending] = useState(false);
   async function subscribe(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      setPending(true);
      setStatus('');
      const form = new FormData(event.currentTarget);
      try {
         const response = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: form.get('email') }),
         });
         const result = await response.json();
         setStatus(result.message ?? result.error);
         if (response.ok) event.currentTarget.reset();
      } catch {
         setStatus('Subscription could not be completed. Please try again.');
      } finally {
         setPending(false);
      }
   }
   return (
      <section aria-labelledby='newsletter-title' className='grid gap-6 bg-black p-8 text-white md:grid-cols-2'>
         <div>
            <h2 id='newsletter-title' className='text-5xl font-medium leading-[1.05] md:text-6xl'>
               {content.title[0]}
               <br />
               {content.title[1]}
            </h2>
            <form onSubmit={subscribe} className='mt-8 flex gap-2'>
               <input
                  name='email'
                  type='email'
                  required
                  autoComplete='email'
                  aria-label='Email address'
                  placeholder={content.placeholder}
                  className='min-h-11 flex-1 rounded-full border border-white/40 bg-transparent px-5 py-3 text-xs placeholder:text-white'
               />
               <button
                  disabled={pending}
                  type='submit'
                  className='group min-h-11 cursor-pointer rounded-full bg-white px-5 text-[13px] text-black transition-colors hover:bg-amber-400 disabled:opacity-60'
               >
                  {pending ? 'Sending…' : content.cta}
                  <ChevronRightIcon className='ml-2 inline transition-transform group-hover:translate-x-1' size={16} />
               </button>
            </form>
            <p role='status' aria-live='polite' className='mt-3 min-h-4 text-xs text-white/80'>
               {status}
            </p>
         </div>
         <div>
            <p className='text-xs leading-relaxed text-white/70 md:max-w-xs'>{content.description}</p>
            <ProductImage src={watchImages[4]} alt='Watch detail beside the newsletter' className='mt-4 h-40' />
         </div>
      </section>
   );
}
