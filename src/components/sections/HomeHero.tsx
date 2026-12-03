import { homeContent } from '@/constants/home';
import { ActionPill } from '@/components/ui/ActionPill';
import { ProductImage } from '@/components/ui/ProductImage';
import { Stars } from '@/components/icons/Stars';

export function HomeHero() {
   return (
      <>
         <section className='py-10 text-center'>
            <h1 className='text-5xl font-medium leading-[1.05] md:text-[78px]'>
               {homeContent.hero.title[0]}
               <br />
               {homeContent.hero.title[1]}
            </h1>
         </section>
         <section className='relative grid min-h-[360px] items-center overflow-hidden bg-black p-8 text-white md:grid-cols-3'>
            <div className='text-[9px]'>
               <div className='mb-2'>
                  <Stars />
               </div>
               “{homeContent.hero.quote}”
               <p className='mt-20 text-xs'>
                  {homeContent.hero.featuredEyebrow}
                  <br />
                  for time keeping
               </p>
            </div>
            <ProductImage
               src='/images/6-without-bg.jpg'
               alt='Featured Chrono wristwatch'
               priority
               objectFit='contain'
               className='mx-auto my-6 h-64 w-52 rounded-3xl bg-neutral-900'
            />
            <div className='md:pl-16 md:text-left'>
               <p className='mb-4 font-serif text-lg'>
                  {homeContent.hero.featuredTitle[0]}
                  <br />
                  {homeContent.hero.featuredTitle[1]}
               </p>
               <ActionPill dark>{homeContent.hero.cta}</ActionPill>
            </div>
         </section>
      </>
   );
}
