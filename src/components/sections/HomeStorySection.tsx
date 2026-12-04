import { ActionPill } from '@/components/ui/ActionPill';
import { ProductImage } from '@/components/ui/ProductImage';
import { watchImages } from '@/constants/watch-images';

interface Props {
   content: { title: readonly string[]; eyebrow: string; description: string; cta: string };
}

const HomeStorySection = ({ content }: Props) => {
   return (
      <section aria-labelledby='story-title' className='border-t border-black/10 py-14'>
         <div className='grid gap-8 md:grid-cols-[1fr_280px]'>
            <div>
               <h2 id='story-title' className='text-5xl font-medium leading-[1.05] md:text-7xl'>
                  {content.title[0]}
                  <br />
                  {content.title[1]}
               </h2>
               <div className='mt-8 grid gap-6 text-xs leading-relaxed md:grid-cols-2'>
                  <ProductImage src={watchImages[2]} alt='Watch detail from the Chrono collection' className='h-60' />
                  <div className='flex flex-col justify-center gap-4 text-[10px]'>
                     <p className='text-xs'>{content.eyebrow}</p>
                     <p>{content.description}</p>
                     <div>
                        <ActionPill>{content.cta}</ActionPill>
                     </div>
                  </div>
               </div>
            </div>
            <ProductImage src={watchImages[3]} alt='Featured watch from the side' className='h-96 md:mt-0' />
         </div>
      </section>
   );
};

export { HomeStorySection };
