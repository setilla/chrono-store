import { Suspense } from 'react';
import InfoPageData from '@/components/pages/InfoPageData';

export default function FAQPage() {
   return (
      <Suspense fallback={null}>
         <InfoPageData kind='faq' />
      </Suspense>
   );
}
