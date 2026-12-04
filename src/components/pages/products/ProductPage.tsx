import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { ProductDetailsSection } from '@/components/sections/ProductDetailsSection';
import { ProductDetailSchema } from '@/components/schema/ProductDetailSchema';
import type { Product } from '@/types/product';
import type { HomeData } from '@/types/store';

interface Props {
   product: Product;
   home: HomeData;
}

const ProductPage = ({ product, home }: Props) => (
   <main className='mx-auto min-h-screen max-w-[1440px] bg-[#fafafa] px-4 text-black dark:bg-neutral-900 dark:text-neutral-100 md:px-[5%]'>
      <ProductDetailSchema product={product} />
      <Header />
      <ProductDetailsSection product={product} content={home.detail} />
      <Footer columns={home.footerColumns} />
   </main>
);

export { ProductPage };
