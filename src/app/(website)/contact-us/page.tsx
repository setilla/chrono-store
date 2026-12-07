import InfoPage from '@/components/pages/InfoPage';
import { readStore } from '@/lib/data/store';

export default async function ContactUsPage() {
   const store = await readStore();
   return <InfoPage kind='contact' home={store.home} />;
}
