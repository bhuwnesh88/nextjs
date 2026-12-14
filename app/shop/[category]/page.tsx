import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Listing } from '@/components/Listing';
import { CATEGORIES, inCategory } from '@/lib/catalog';

export const dynamicParams = false;
export function generateStaticParams() { return CATEGORIES.map((c) => ({ category: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const c = CATEGORIES.find((x) => x.slug === category);
  return c ? { title: `Car ${c.name.toLowerCase()}`, description: `${c.name}: ${c.subs.join(', ')}. Authorised dealer, India warranty, free delivery.` } : {};
}

export default async function Category({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const c = CATEGORIES.find((x) => x.slug === category);
  if (!c) notFound();
  const products = inCategory(c.slug);
  return (
    <main id="main" className="aph-wc aph-wrap aph-wc--archive">
      <nav className="aph-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link> / {c.name}</nav>
      <header className="aph-archive-head"><div><h1>Car {c.name.toLowerCase()}</h1><div className="term-description"><p>{c.subs.join(', ')}.</p></div></div></header>
      <Listing products={products} />
    </main>
  );
}
