import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number; fill?: string; sw?: number };
type SvgIconProps = IconProps & { children?: ReactNode };

const SvgIcon = ({ children, size = 12, fill = 'none', sw = 1.5, className = '', ...props }: SvgIconProps) => {
   return (
      <svg
         width={size}
         height={size}
         viewBox='0 0 24 24'
         fill={fill}
         stroke='currentColor'
         strokeWidth={sw}
         strokeLinecap='round'
         strokeLinejoin='round'
         className={className}
         aria-hidden='true'
         {...props}
      >
         {children}
      </svg>
   );
};

export default SvgIcon;
