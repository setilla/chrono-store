import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { CartProvider } from '@/components/providers/CartProvider';
import './globals.css';

const canonicalUrl = siteConfig.url.replace(/\/$/, '');

export const metadata: Metadata = {
   metadataBase: new URL(canonicalUrl),
   title: { default: siteConfig.title, template: '%s | ' + siteConfig.name },
   description: siteConfig.description,
   keywords: [...siteConfig.keywords],
   alternates: { canonical: '/' },
   openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: canonicalUrl + '/',
      siteName: siteConfig.name,
      title: siteConfig.title,
      description: siteConfig.description,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name + ' watches' }],
   },
   twitter: {
      card: 'summary_large_image',
      title: siteConfig.title,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
   },
   robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
   return (
      <html lang='en' suppressHydrationWarning>
         <body className='bg-neutral-200 text-neutral-950 transition-colors dark:bg-neutral-950 dark:text-neutral-100'>
            <ThemeProvider>
               <CartProvider>{children}</CartProvider>
            </ThemeProvider>
         </body>
      </html>
   );
}
