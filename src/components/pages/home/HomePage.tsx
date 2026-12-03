import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { BrandsSection } from '@/components/sections/BrandsSection';
import { HomeHero } from '@/components/sections/HomeHero';
import { HomeStorySection } from '@/components/sections/HomeStorySection';
import { LatestProductsSection } from '@/components/sections/LatestProductsSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';
import { ProductDetailsSection } from '@/components/sections/ProductDetailsSection';
import { HomeSchema } from '@/components/schema/HomeSchema';
import type { HomeData, Product } from '@/lib/data/store';

export function HomePage({ data }: { data: HomeData & { products: Product[] } }) {
   return (
      <main className='mx-auto max-w-[1440px] bg-[#fafafa] text-black transition-colors dark:bg-neutral-900 dark:text-neutral-100'>
         <HomeSchema products={data.products} description={data.detail.description} />
         <div className='mx-4 md:mx-[5%]'>
            <Header />
            <HomeHero content={data.hero} />
            <LatestProductsSection products={data.products} content={data.latest} />
            <HomeStorySection content={data.story} />
         </div>
         <BrandsSection content={data.brands} products={data.products} />
         <div className='mx-4 md:mx-[5%]'>
            <ProductDetailsSection product={data.products[0]} content={data.detail} />
            <NewsletterSection content={data.newsletter} />
            <Footer columns={data.footerColumns} />
         </div>
      </main>
   );
}
