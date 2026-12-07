import InfoPage from '@/components/pages/InfoPage';
import { readStore } from '@/lib/data/store';

export default async function FAQPage() {
   const store = await readStore();
   return <InfoPage kind='faq' home={store.home} />;
}
