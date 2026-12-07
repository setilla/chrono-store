import InfoPage from '@/components/pages/InfoPage';
import { readStore } from '@/lib/data/store';

export default async function AboutUsPage() {
   const store = await readStore();
   return <InfoPage kind='about' home={store.home} />;
}
