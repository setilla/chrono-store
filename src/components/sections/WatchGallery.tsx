'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { ArrowLeftIcon } from '@/components/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/icons/ArrowRightIcon';
import { ProductImage } from '@/components/ui/ProductImage';

interface Props {
   images: string[];
   alt: string;
}

const WatchGallery = ({ images, alt }: Props) => {
   return (
      <div className='relative'>
         <Swiper
            modules={[Navigation, A11y]}
            navigation={{ prevEl: '.detail-prev', nextEl: '.detail-next' }}
            loop
            className='product-detail-swiper'
         >
            {images.map((src, index) => (
               <SwiperSlide key={src}>
                  <ProductImage
                     src={src}
                     alt={`${alt} view ${index + 1}`}
                     priority={index === 0}
                     objectFit='contain'
                     className='h-80'
                  />
               </SwiperSlide>
            ))}
         </Swiper>
         <button
            type='button'
            aria-label='Previous image'
            className='detail-prev absolute left-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white shadow transition-colors hover:bg-amber-400'
         >
            <ArrowLeftIcon size={14} />
         </button>
         <button
            type='button'
            aria-label='Next image'
            className='detail-next absolute right-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white shadow transition-colors hover:bg-amber-400'
         >
            <ArrowRightIcon size={14} />
         </button>
      </div>
   );
};

export { WatchGallery };
