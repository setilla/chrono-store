import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
   return [
      {
         url: siteConfig.url.replace(/\/$/, '') + '/',
         lastModified: '2026-12-03',
         changeFrequency: 'weekly',
         priority: 1,
      },
   ];
}
