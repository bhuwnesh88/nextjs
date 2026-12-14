export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { CATEGORIES, PRODUCTS, SITE } from '@/lib/catalog';
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: SITE.url + p, lastModified: new Date() });
  return [u('/'), u('/shop'), u('/fit-finder'), u('/stage'), ...CATEGORIES.map((c) => u('/shop/' + c.slug)), ...PRODUCTS.map((p) => u('/product/' + p.slug))];
}
