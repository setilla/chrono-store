import type { ReactNode } from 'react';

type SectionHeadingProps = { children: ReactNode; light?: boolean };

const SectionHeading = ({ children, light = false }: SectionHeadingProps) => {
   return (
      <h2
         className={`text-center text-5xl font-medium leading-[1.05] md:text-7xl ${light ? 'text-white' : 'text-black'}`}
      >
         {children}
      </h2>
   );
};

export default SectionHeading;
