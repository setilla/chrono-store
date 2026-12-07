import type { homeContent } from '@/constants/home';

export type HomeData = {
   hero: typeof homeContent.hero;
   latest: typeof homeContent.latest;
   story: typeof homeContent.story;
   brands: typeof homeContent.brands;
   detail: typeof homeContent.detail;
   newsletter: typeof homeContent.newsletter;
   footerColumns: typeof homeContent.footerColumns;
};

export type StoreData = { products: import('@/types/product').Product[]; home: HomeData; subscribers: string[] };

