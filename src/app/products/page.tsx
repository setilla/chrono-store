import type { Metadata } from 'next';
import { ProductsPage } from '@/components/pages/products/ProductsPage';
import { readStore } from '@/lib/data/store';

export const metadata: Metadata = { title: 'All Watches' };
type Search = Record<string, string | string[] | undefined>;

const Page = async ({ searchParams }: { searchParams: Promise<Search> }) => {
   const [params, store] = await Promise.all([searchParams, readStore()]);
   return <ProductsPage store={store} searchParams={params} />;
};

export default Page;
