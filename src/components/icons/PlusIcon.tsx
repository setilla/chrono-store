import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
export function PlusIcon(props: IconProps) {
   return (
      <SvgIcon {...props}>
         <path d='M5 12h14' />
         <path d='M12 5v14' />
      </SvgIcon>
   );
}
