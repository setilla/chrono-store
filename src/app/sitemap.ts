import { siteConfig } from '@/config/site';
import type { MetadataRoute } from 'next';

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

