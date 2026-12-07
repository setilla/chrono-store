import type { SVGProps } from 'react';
import SvgIcon from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const ShoppingBagIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z' />
         <path d='M3 6h18' />
         <path d='M16 10a4 4 0 0 1-8 0' />
      </SvgIcon>
   );
};

export default ShoppingBagIcon;
