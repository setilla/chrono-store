import { Suspense } from 'react';
import InfoPageData from '@/components/pages/InfoPageData';

export default function AboutUsPage() {
   return (
      <Suspense fallback={null}>
         <InfoPageData kind='about' />
      </Suspense>
   );
}
