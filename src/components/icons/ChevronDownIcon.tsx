import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const ChevronDownIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='m6 9 6 6 6-6' />
      </SvgIcon>
   );
};

export { ChevronDownIcon };
