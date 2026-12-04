import type { ReactNode } from 'react';
import { ChevronRightIcon } from '@/components/icons/ChevronRightIcon';

type ActionPillProps = { children: ReactNode; dark?: boolean; type?: 'button' | 'submit'; onClick?: () => void };

const ActionPill = ({ children, dark = false, type = 'button', onClick }: ActionPillProps) => {
   return (
      <button
         type={type}
         onClick={onClick}
         className={`cursor-pointer rounded-full border px-6 py-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${dark ? 'border-white/60 text-white hover:bg-white hover:text-black focus-visible:outline-white' : 'border-black/40 text-black hover:bg-black hover:text-white focus-visible:outline-black dark:border-white/40 dark:text-white dark:focus-visible:outline-white'}`}
      >
         {children}
         <ChevronRightIcon className='ml-3 inline' size={16} />
      </button>
   );
};

export { ActionPill };
