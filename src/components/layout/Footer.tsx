import { homeContent } from '@/constants/home';
import { DotIcon } from '@/components/icons/DotIcon';
import { FacebookIcon } from '@/components/icons/FacebookIcon';
import { InstagramIcon } from '@/components/icons/InstagramIcon';
import { XIcon } from '@/components/icons/XIcon';

export function Footer() {
   const socialLinks = [
      { name: 'Community', Icon: DotIcon },
      { name: 'Facebook', Icon: FacebookIcon },
      { name: 'X', Icon: XIcon },
      { name: 'Instagram', Icon: InstagramIcon },
   ];
   return (
      <footer id='footer' className='pt-12 text-[10px]'>
         <div className='flex flex-wrap justify-between gap-8'>
            <div className='flex flex-wrap gap-10'>
               {homeContent.footerColumns.map((column) => (
                  <div key={column.title}>
                     <p className='mb-3 font-serif text-sm'>{column.title}</p>
                     <ul className='space-y-2.5'>
                        {column.links.map((link) => (
                           <li key={link}>
                              <a href='#' className='cursor-pointer'>
                                 {link}
                              </a>
                           </li>
                        ))}
                     </ul>
                  </div>
               ))}
            </div>
            <div className='flex gap-1'>
               {socialLinks.map(({ name, Icon }) => (
                  <a
                     key={name}
                     href='#'
                     aria-label={name}
                     className='grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-black/40 dark:border-white/40'
                  >
                     <Icon size={9} />
                  </a>
               ))}
            </div>
         </div>
         <div className='mt-8 border-t border-black/10 text-center font-serif text-[22vw] leading-none dark:border-white/15 md:text-[200px]'>
            Chrono
         </div>
      </footer>
   );
}
