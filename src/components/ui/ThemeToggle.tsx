'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { MoonIcon } from '@/components/icons/MoonIcon';
import { SunIcon } from '@/components/icons/SunIcon';

const ThemeToggle = () => {
   const { resolvedTheme, setTheme } = useTheme();
   const [mounted, setMounted] = useState(false);
   useEffect(() => setMounted(true), []);
   const isDark = mounted && resolvedTheme === 'dark';
   return (
      <button
         type='button'
         onClick={() => setTheme(isDark ? 'light' : 'dark')}
         aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
         title={isDark ? 'Light theme' : 'Dark theme'}
         className='grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-black/10 dark:hover:bg-white/15'
      >
         {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
      </button>
   );
};

export { ThemeToggle };
