import 'server-only';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { homeContent } from '@/constants/home';

export type Product = {
   id: string;
   name: string;
   brand: string;
   description: string;
   image: string;
   price: number;
   compareAtPrice: number;
   currency: string;
   featured?: boolean;
};
export type HomeData = {
   hero: typeof homeContent.hero;
   latest: typeof homeContent.latest;
   story: typeof homeContent.story;
   brands: typeof homeContent.brands;
   detail: typeof homeContent.detail;
   newsletter: typeof homeContent.newsletter;
   footerColumns: typeof homeContent.footerColumns;
};
export type StoreData = { products: Product[]; home: HomeData; subscribers: string[] };

import { watchImages } from '@/constants/watch-images';
export { watchImages } from '@/constants/watch-images';

const dataPath = path.join(process.cwd(), 'data', 'store.json');
const brands = ['Rolex', 'Omega', 'Cartier', 'Tag Heuer', 'Longines', 'Tissot', 'Seiko', 'Casio', 'Citizen', 'Fossil'];
const names = [
   'Heritage Automatic',
   'Classic Chronograph',
   'Ocean Diver',
   'Midnight Dress',
   'Field Explorer',
   'Heritage Moonphase',
   'Pilot Chronograph',
   'Urban Automatic',
   'Sport GMT',
   'Minimalist Steel',
   'Grand Complication',
   'Racing Chronograph',
   'Coastal Diver',
   'Royal Calendar',
   'Aviation GMT',
   'Heritage Tank',
   'Precision Quartz',
   'Open Heart Automatic',
   'Classic Moonwatch',
   'Executive Day-Date',
];
const seedProducts: Product[] = names.map((name, index) => ({
   id: `watch-${String(index + 1).padStart(2, '0')}`,
   name,
   brand: brands[index % brands.length],
   description: `${brands[index % brands.length]} ${name}, crafted for enduring style and precise timekeeping.`,
   image: watchImages[index % watchImages.length],
   price: 168 + index * 17,
   compareAtPrice: 185 + index * 19,
   currency: 'USD',
   featured: index === 0,
}));
const seedData: StoreData = {
   products: seedProducts,
   home: {
      hero: homeContent.hero,
      latest: homeContent.latest,
      story: homeContent.story,
      brands: homeContent.brands,
      detail: homeContent.detail,
      newsletter: homeContent.newsletter,
      footerColumns: homeContent.footerColumns,
   },
   subscribers: [],
};

export async function readStore(): Promise<StoreData> {
   try {
      return JSON.parse(await readFile(dataPath, 'utf8')) as StoreData;
   } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      await mkdir(path.dirname(dataPath), { recursive: true });
      await writeFile(dataPath, `${JSON.stringify(seedData, null, 2)}\n`, 'utf8');
      return structuredClone(seedData);
   }
}
export async function writeStore(data: StoreData) {
   await mkdir(path.dirname(dataPath), { recursive: true });
   await writeFile(dataPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}
