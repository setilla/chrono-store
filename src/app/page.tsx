import { HomePage } from '@/components/pages/home/HomePage';
import { readStore } from '@/lib/data/store';
import { cacheLife, cacheTag } from 'next/cache';

async function getHomeData() {
   'use cache';
   cacheLife('hours');
   cacheTag('home');
   const store = await readStore();
   return { ...store.home, products: store.products.slice(0, 3) };
}

export default async function Page() {
   return <HomePage data={await getHomeData()} />;
}
