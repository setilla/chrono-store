import Image from 'next/image';

export type ProductImageProps = {
   src: string;
   alt: string;
   className?: string;
   imageClassName?: string;
   priority?: boolean;
   objectFit?: 'cover' | 'contain';
};

const ProductImage = ({
   src,
   alt,
   className = '',
   imageClassName = '',
   priority = false,
   objectFit = 'cover',
}: ProductImageProps) => {
   return (
      <div className={`relative overflow-hidden bg-neutral-100 dark:bg-neutral-800 ${className}`}>
         <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            sizes='(max-width: 768px) 100vw, 50vw'
            className={`${objectFit === 'cover' ? 'object-cover' : 'object-contain'} ${imageClassName}`}
         />
      </div>
   );
};

export default ProductImage;
