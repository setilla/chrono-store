import { notFound } from 'next/navigation';
import { ProductPage } from '@/components/pages/products/ProductPage';
import { readStore } from '@/lib/data/store';
import { cacheLife } from 'next/cache';

async function getProduct(id: string) {
   'use cache';
   cacheLife('hours');
   const store = await readStore();
   return { product: store.products.find((item) => item.id === id), home: store.home };
}

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
   const { id } = await params;
   const { product, home } = await getProduct(id);
   if (!product) notFound();
   return <ProductPage product={product} home={home} />;
};

export default Page;
