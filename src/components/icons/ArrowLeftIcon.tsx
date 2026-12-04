import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const ArrowLeftIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='m12 19-7-7 7-7' />
         <path d='M19 12H5' />
      </SvgIcon>
   );
};

export { ArrowLeftIcon };
