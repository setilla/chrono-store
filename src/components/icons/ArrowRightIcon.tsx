import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const ArrowRightIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='M5 12h14' />
         <path d='m12 5 7 7-7 7' />
      </SvgIcon>
   );
};

export { ArrowRightIcon };
