import type { SVGProps } from 'react';
import { SvgIcon } from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const SearchIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <circle cx='11' cy='11' r='8' />
         <path d='m21 21-4.3-4.3' />
      </SvgIcon>
   );
};

export { SearchIcon };
