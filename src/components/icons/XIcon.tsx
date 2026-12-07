import type { SVGProps } from 'react';
import SvgIcon from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const XIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='M18 6 6 18' />
         <path d='m6 6 12 12' />
      </SvgIcon>
   );
};

export default XIcon;
