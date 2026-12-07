import InfoPage from '@/components/pages/InfoPage';
import { readStore } from '@/lib/data/store';

type Props = { kind: 'about' | 'contact' | 'faq' };

const InfoPageData = async ({ kind }: Props) => {
   const store = await readStore();
   return <InfoPage kind={kind} home={store.home} />;
};

export default InfoPageData;
