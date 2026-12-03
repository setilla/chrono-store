import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
export function ChevronRightIcon(props: IconProps) {
   return (
      <SvgIcon {...props}>
         <path d='m9 18 6-6-6-6' />
      </SvgIcon>
   );
}
