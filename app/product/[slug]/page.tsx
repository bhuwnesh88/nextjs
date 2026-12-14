import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { Btn } from '@/components/Btn';
import { Gallery } from '@/components/Gallery';
import { Tabs } from '@/components/Tabs';
import { ProductBuy } from '@/components/ProductBuy';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS, SITE, SUBS, bySlug, priceLabel, uniq } from '@/lib/catalog';

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: `${p.brand} ${p.name}`, description: p.description, openGraph: { images: [p.image] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const ohm = uniq(p.variants.map((v) => v.impedance)), rms = uniq(p.variants.map((v) => v.rms));
  const key = [
    ...p.specs.filter((s) => ['Size', 'Sensitivity'].includes(s.label)),
    ...(rms.length ? [{ label: 'RMS power', value: rms.join(' / '), k: 'rms' }] : []),
    ...(ohm.length ? [{ label: 'Impedance', value: ohm.join(' / '), k: 'impedance' }] : []),
    ...p.specs.filter((s) => ['Mounting depth', 'Frequency response'].includes(s.label)),
  ] as { label: string; value: string; k?: string }[];
  const all = [{ label: 'Brand', value: p.brand }, ...(rms.length ? [{ label: 'RMS power', value: rms.join(', ') }] : []), ...(ohm.length ? [{ label: 'Impedance', value: ohm.join(', ') }] : []), ...p.specs];
  const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3);
  const prices = p.variants.map((v) => v.price).filter((n): n is number => !!n);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: `${p.brand} ${p.name}`, brand: { '@type': 'Brand', name: p.brand }, image: SITE.url + p.image, description: p.description,
    ...(prices.length ? { offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: Math.min(...prices), highPrice: Math.max(...prices), availability: 'https://schema.org/InStock' } } : {}) };

  return (
    <main id="main" className="aph-wc aph-wrap single-product">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <nav className="aph-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href={`/shop/${p.category}`}>Speakers</Link> / {SUBS[p.sub] ?? p.sub} / {p.brand} {p.name}</nav>
      <div className="product type-product">
        <Gallery images={p.gallery ?? [p.image]} alt={`${p.brand} ${p.name}`} />
        <div className="summary entry-summary">
          <p className="aph-single__brand">{[p.brand, p.line].filter(Boolean).join(' ')}</p>
          <h1 className="product_title entry-title">{p.name}</h1>
          <p className="price">{priceLabel(p)}</p><p className="aph-emi">{SITE.emi}</p>
          <div className="woocommerce-product-details__short-description"><p>{p.description}</p></div>
          <ProductBuy p={p} />
          <p className="aph-single__3d"><Btn href="/stage" kind="secondary" icon="cube">View in 3D</Btn></p>
          <ul className="aph-trust-list">
            <li><Icon name="shield" /><span><strong>Authorised dealer</strong>Genuine stock, serial registered to you</span></li>
            <li><Icon name="doc" /><span><strong>India warranty</strong>GST invoice in your name or business</span></li>
            <li><Icon name="truck" /><span><strong>Free delivery to any PIN code in India</strong></span></li>
          </ul>
        </div>
        <section className="aph-keyspecs"><h2>Key specifications</h2><dl>
          {key.map((s) => <div key={s.label}><dt>{s.label}</dt><dd data-spec={s.k} data-all={s.value}>{s.value}</dd></div>)}
        </dl></section>
        <Tabs tabs={[
          { id: 'specs', label: 'All specifications', content: <table className="woocommerce-product-attributes shop_attributes"><tbody>{all.map((s) => <tr key={s.label} className="woocommerce-product-attributes-item"><th className="woocommerce-product-attributes-item__label" scope="row">{s.label}</th><td className="woocommerce-product-attributes-item__value"><p>{s.value}</p></td></tr>)}</tbody></table> },
          { id: 'description', label: 'Description', content: <div className="aph-prose"><p>{p.description}</p></div> },
        ]} />
        <section className="related products"><h2>You may also need</h2><ul className="products">{related.map((r) => <ProductCard key={r.id} p={r} />)}</ul></section>
      </div>
    </main>
  );
}
