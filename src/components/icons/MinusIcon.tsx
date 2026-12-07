import type { SVGProps } from 'react';
import SvgIcon from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const MinusIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='M5 12h14' />
      </SvgIcon>
   );
};

export default MinusIcon;
