'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './Icon';
import { priceLabel, specLine, type Product } from '@/lib/catalog';

/* Swipe between products; drag or move over a photo to tilt it. Real 3D models load here when .glb files are added. */
export function Stage({ products }: { products: Product[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const go = (d: number) => {
    const t = track.current; if (!t) return;
    const n = Math.max(0, Math.min(products.length - 1, cur + d));
    (t.children[n] as HTMLElement).scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setCur(n);
  };
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    const img = e.currentTarget.querySelector('img'); if (img) img.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 12}deg) scale(1.04)`;
  };
  const reset = (e: React.PointerEvent<HTMLDivElement>) => { const img = e.currentTarget.querySelector('img'); if (img) img.style.transform = ''; };
  return (
    <section aria-roledescription="carousel" aria-label="Products" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
      <div className="aph-stage-track" ref={track} tabIndex={0} onScroll={(e) => {
        const t = e.currentTarget; const w = (t.children[0] as HTMLElement)?.offsetWidth || 1; setCur(Math.round(t.scrollLeft / (w + 16)));
      }}>
        {products.map((p, i) => (
          <article key={p.id} className="aph-stage-slide" aria-roledescription="slide" aria-label={`${i + 1} of ${products.length}`}>
            <div className="aph-stage-slide__img" onPointerMove={tilt} onPointerLeave={reset}>
              <Image src={p.image} alt={`${p.brand} ${p.name}`} fill sizes="(max-width: 960px) 86vw, 760px" priority={i === 0} style={{ objectFit: 'cover' }} />
            </div>
            <div className="aph-stage-slide__body">
              <div><p className="aph-muted" style={{ margin: 0 }}>{p.brand}</p><h2>{p.name}</h2><p className="aph-muted" style={{ margin: 0 }}>{specLine(p)}</p></div>
              <div className="aph-actions"><span className="price" style={{ fontSize: 22 }}>{priceLabel(p)}</span><Link className="aph-btn aph-btn--primary" href={`/product/${p.slug}`}>View and buy</Link></div>
            </div>
          </article>
        ))}
      </div>
      <div className="aph-wrap" style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
        <button type="button" className="aph-icon-btn" aria-label="Previous product" onClick={() => go(-1)} disabled={cur === 0}><Icon name="left" /></button>
        <span className="aph-muted" aria-live="polite">{cur + 1} / {products.length}</span>
        <button type="button" className="aph-icon-btn" aria-label="Next product" onClick={() => go(1)} disabled={cur === products.length - 1}><Icon name="right" /></button>
      </div>
    </section>
  );
}
