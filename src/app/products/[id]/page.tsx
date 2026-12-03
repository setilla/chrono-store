import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { ProductDetailsSection } from '@/components/sections/ProductDetailsSection';
import { Footer } from '@/components/layout/Footer';
import { readStore } from '@/lib/data/store';
import { cacheLife } from 'next/cache';

async function getProduct(id: string) {
   'use cache';
   cacheLife('hours');
   const store = await readStore();
   return { product: store.products.find((item) => item.id === id), home: store.home };
}

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
   const { id } = await params;
   const { product, home } = await getProduct(id);
   if (!product) notFound();
   return (
      <main className='mx-auto min-h-screen max-w-[1440px] bg-[#fafafa] px-4 text-black dark:bg-neutral-900 dark:text-neutral-100 md:px-[5%]'>
         <Header />
         <ProductDetailsSection product={product} content={home.detail} />
         <Footer columns={home.footerColumns} />
      </main>
   );
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
   return (
      <>
         <Suspense fallback={<main className='min-h-screen bg-[#fafafa] dark:bg-neutral-900' />}>
            <ProductContent params={params} />
         </Suspense>
      </>
   );
}
