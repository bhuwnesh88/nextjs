'use client';
import { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icon';
import { ProductCard } from './ProductCard';
import { readCar } from './CarFlag';
import { SUBS, uniq, type Product } from '@/lib/catalog';

type Facet = 'brand' | 'size' | 'ohm';
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function Listing({ products }: { products: Product[] }) {
  const [sel, setSel] = useState<Record<Facet, string[]>>({ brand: [], size: [], ohm: [] });
  const [sub, setSub] = useState('');
  const [q, setQ] = useState('');
  const [fit, setFit] = useState(false);
  const [car, setCar] = useState<string | null>(null);
  const [sort, setSort] = useState('default');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = readCar(); setCar(c);
    setQ(p.get('q') || '');
    if (p.get('brand')) setSel((s) => ({ ...s, brand: [p.get('brand')!] }));
    if (p.get('fit') && c) setFit(true);
  }, []);

  const facets = useMemo(() => ({
    brand: uniq(products.map((p) => p.brand)).map((b) => [slug(b), b] as const),
    size: uniq(products.map((p) => p.size)).map((s) => [slug(s), s] as const),
    ohm: uniq(products.flatMap((p) => p.variants.map((v) => v.impedance))).map((o) => [slug(o), o] as const),
  }), [products]);

  const shown = products.filter((p) => {
    if (q && !`${p.brand} ${p.line ?? ''} ${p.name} ${p.size}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (sel.brand.length && !sel.brand.includes(slug(p.brand))) return false;
    if (sel.size.length && !sel.size.includes(slug(p.size))) return false;
    if (sel.ohm.length && !p.variants.some((v) => v.impedance && sel.ohm.includes(slug(v.impedance)))) return false;
    if (sub && p.sub !== sub) return false;
    if (fit && !p.fits) return false;
    return true;
  });
  const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price ?? Infinity));
  const list = sort === 'low' ? [...shown].sort((a, b) => minPrice(a) - minPrice(b)) : sort === 'high' ? [...shown].sort((a, b) => minPrice(b) - minPrice(a)) : shown;
  const toggle = (f: Facet, v: string) => setSel((s) => ({ ...s, [f]: s[f].includes(v) ? s[f].filter((x) => x !== v) : [...s[f], v] }));
  const count = (f: Facet, v: string) => products.filter((p) => f === 'brand' ? slug(p.brand) === v : f === 'size' ? slug(p.size) === v : p.variants.some((x) => x.impedance && slug(x.impedance) === v)).length;
  const clear = () => { setSel({ brand: [], size: [], ohm: [] }); setSub(''); setFit(false); setQ(''); };
  const subs = uniq(products.map((p) => p.sub));
  const labels: Record<Facet, string> = { brand: 'Brand', size: 'Size', ohm: 'Impedance' };

  return (
    <div className={'aph-archive' + (open ? ' is-filters-open' : '')}>
      <aside className={'aph-filters' + (open ? ' is-open' : '')} id="aph-filters" aria-label="Filters">
        <div className="aph-filters__head"><h2>Filters</h2><button className="aph-icon-btn" type="button" aria-label="Close filters" onClick={() => setOpen(false)}><Icon name="close" /></button></div>
        {car && (
          <button type="button" className="aph-fitswitch" aria-pressed={fit} onClick={() => setFit(!fit)}>
            <Icon name="car" size={22} /><span>Fits my {car}</span><span className="aph-switch" aria-hidden="true" />
          </button>
        )}
        <div className="aph-filters__form">
          {subs.length > 1 && (
            <fieldset><legend>Sub-category</legend><ul className="aph-filters__links">
              {subs.map((s) => <li key={s}><button type="button" className="aph-linkbtn" aria-pressed={sub === s} onClick={() => setSub(sub === s ? '' : s)}>{SUBS[s] ?? s}<span>{products.filter((p) => p.sub === s).length}</span></button></li>)}
            </ul></fieldset>
          )}
          {(Object.keys(facets) as Facet[]).filter((f) => facets[f].length > 1).map((f) => (
            <fieldset key={f}><legend>{labels[f]}</legend>
              {facets[f].map(([v, n]) => (
                <label className="aph-check" key={v}><input type="checkbox" checked={sel[f].includes(v)} onChange={() => toggle(f, v)} />{n}<span>{count(f, v)}</span></label>
              ))}
            </fieldset>
          ))}
          <div className="aph-filters__actions"><button className="aph-btn aph-btn--primary aph-show-sm" type="button" onClick={() => setOpen(false)}>Show {list.length} results</button><button className="aph-btn aph-btn--quiet" type="button" onClick={clear}>Clear all</button></div>
        </div>
      </aside>
      <section className="aph-archive__results" aria-label="Results">
        <div className="aph-archive__bar">
          <button className="aph-chip aph-filters-open" type="button" aria-controls="aph-filters" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="filter" size={16} />Filters</button>
          <p className="woocommerce-result-count" role="status" data-testid="result-count">{q ? `Results for “${q}”: ` : ''}{list.length === 1 ? 'Showing the single result' : `Showing ${list.length} results`}</p>
          <label className="screen-reader-text" htmlFor="orderby">Sort products</label>
          <select id="orderby" value={sort} onChange={(e) => setSort(e.target.value)} style={{ maxWidth: 220, marginLeft: 'auto' }}>
            <option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
          </select>
        </div>
        {list.length ? <ul className="products columns-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</ul> : (
          <div className="aph-empty"><p>{products.length ? 'No products match these filters.' : 'Products in this category are on their way. Call us for anything you need now.'}</p>
            {products.length > 0 && <button className="aph-btn aph-btn--secondary" type="button" onClick={clear}>Clear filters</button>}</div>
        )}
      </section>
    </div>
  );
}
