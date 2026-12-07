import Link from 'next/link';

import FacebookIcon from '@/components/icons/FacebookIcon';
import InstagramIcon from '@/components/icons/InstagramIcon';
import XIcon from '@/components/icons/XIcon';

interface Props {
   columns: readonly { title: string; links: readonly string[] }[];
}

const Footer = ({ columns }: Props) => {
   const socialLinks = [
      { name: 'Facebook', Icon: FacebookIcon, href: 'https://www.facebook.com/chrono' },
      { name: 'X', Icon: XIcon, href: 'https://x.com/chrono' },
      { name: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/chrono' },
   ];
   return (
      <footer id='footer' className='pt-12 text-xs'>
         <div className='flex flex-wrap justify-between gap-8'>
            <div className='flex flex-wrap gap-10'>
               {columns.map((column) => (
                  <div key={column.title}>
                     <p className='mb-3 font-serif text-sm'>{column.title}</p>
                     <ul className='space-y-2.5'>
                        {column.links.map((link) => (
                           <li key={link}>
                              <Link
                                 href={
                                    link === 'Watch' || link === 'Purchase'
                                       ? '/products'
                                       : link === 'About Us'
                                         ? '/about-us'
                                         : link === 'Contact Us'
                                           ? '/contact-us'
                                           : link === 'FAQs'
                                             ? '/faq'
                                             : '/#footer'
                                 }
                                 className='cursor-pointer transition-colors hover:text-amber-600 dark:hover:text-amber-300'
                              >
                                 {link}
                              </Link>
                           </li>
                        ))}
                     </ul>
                  </div>
               ))}
            </div>
            <div className='flex gap-1'>
               {socialLinks.map(({ name, Icon, href }) => (
                  <a
                     key={name}
                     href={href}
                     target='_blank'
                     rel='noreferrer'
                     aria-label={name}
                     className='grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-black/40 transition-colors hover:border-black hover:bg-black hover:text-white dark:border-white/40 dark:hover:border-white dark:hover:bg-white dark:hover:text-black'
                  >
                     <Icon size={16} />
                  </a>
               ))}
            </div>
         </div>
         <div className='mt-8 border-t border-black/10 text-center font-serif text-[22vw] leading-none dark:border-white/15 md:text-[200px]'>
            Chrono
         </div>
      </footer>
   );
};

export default Footer;
