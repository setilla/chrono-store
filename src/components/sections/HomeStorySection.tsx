import { homeContent } from '@/constants/home';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProductImage } from '@/components/ui/ProductImage';

export function HomeStorySection() {
   return (
      <section className='border-t border-black/10 py-14'>
         <div className='grid gap-8 md:grid-cols-[1fr_280px]'>
            <div>
               <h2 className='text-5xl font-medium leading-[1.05] md:text-7xl'>
                  {homeContent.story.title[0]}
                  <br />
                  {homeContent.story.title[1]}
               </h2>
               <div className='mt-8 grid gap-6 md:grid-cols-2'>
                  <ProductImage src='/images/1.jpg' alt='Watch detail from the Chrono collection' className='h-60' />
                  <div className='flex flex-col justify-center gap-4 text-[10px]'>
                     <p className='text-xs'>{homeContent.story.eyebrow}</p>
                     <p>{homeContent.story.description}</p>
                     <div>
                        <ActionPill>{homeContent.story.cta}</ActionPill>
                     </div>
                  </div>
               </div>
            </div>
            <ProductImage src='/images/4.jpg' alt='Featured watch from the side' className='h-96 md:mt-0' />
         </div>
      </section>
   );
}
