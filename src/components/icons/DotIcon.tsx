import type { SVGProps } from 'react';
import SvgIcon from '@/components/ui/SvgIcon';
type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
const DotIcon = (props: IconProps) => {
   return (
      <SvgIcon {...props}>
         <circle cx='12' cy='12' r='5' />
      </SvgIcon>
   );
};

export default DotIcon;
