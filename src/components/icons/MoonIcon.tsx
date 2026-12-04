import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const MoonIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <path d='M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z' />
      </SvgIcon>
   );
};

export { MoonIcon };
