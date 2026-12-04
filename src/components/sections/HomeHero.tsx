import { Stars } from '@/components/icons/Stars';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProductImage } from '@/components/ui/ProductImage';
import { watchImages } from '@/constants/watch-images';

interface Props {
   content: {
      title: readonly string[];
      quote: string;
      featuredEyebrow: string;
      featuredTitle: readonly string[];
      cta: string;
   };
}

const HomeHero = ({ content }: Props) => {
   return (
      <>
         <section aria-labelledby='home-title' className='py-10 text-center'>
            <h1 id='home-title' className='text-5xl font-medium leading-[1.05] md:text-[78px]'>
               {content.title[0]}
               <br />
               {content.title[1]}
            </h1>
         </section>
         <section className='relative grid min-h-[360px] items-center overflow-hidden bg-black p-8 text-white md:grid-cols-3'>
            <div className='text-xs leading-relaxed'>
               <div className='mb-2'>
                  <Stars />
               </div>
               �{content.quote}�
               <p className='mt-20 text-xs'>
                  {content.featuredEyebrow}
                  <br />
                  for time keeping
               </p>
            </div>
            <ProductImage
               src={watchImages[0]}
               alt='Featured Chrono wristwatch'
               objectFit='contain'
               className='mx-auto my-6 h-64 w-52 rounded-3xl bg-neutral-900'
            />
            <div className='md:pl-16 md:text-left'>
               <p className='mb-4 font-serif text-lg'>
                  {content.featuredTitle[0]}
                  <br />
                  {content.featuredTitle[1]}
               </p>
               <ActionPill dark>{content.cta}</ActionPill>
            </div>
         </section>
      </>
   );
};

export { HomeHero };
