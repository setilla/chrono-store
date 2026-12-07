'use client';

import { ThemeProvider as NextThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';

interface Props {
   children: ReactNode;
}
const ThemeProvider = ({ children }: Props) => {
   return (
      <NextThemeProvider attribute='class' defaultTheme='light'>
         {children}
      </NextThemeProvider>
   );
};

export default ThemeProvider;
