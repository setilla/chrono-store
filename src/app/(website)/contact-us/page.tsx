import { Suspense } from 'react';
import InfoPageData from '@/components/pages/InfoPageData';

export default function ContactUsPage() {
   return (
      <Suspense fallback={null}>
         <InfoPageData kind='contact' />
      </Suspense>
   );
}
