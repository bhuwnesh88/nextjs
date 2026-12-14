export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/catalog';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: '/', disallow: ['/checkout', '/account'] }, sitemap: SITE.url + '/sitemap.xml' }; }
