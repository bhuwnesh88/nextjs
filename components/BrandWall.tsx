import Image from 'next/image';
import Link from 'next/link';
import { BRANDS } from '@/lib/catalog';

export function BrandWall({ title = 'Brands we carry' }: { title?: string }) {
  return (
    <section className="aph-section aph-wrap aph-brandwall-section" aria-labelledby="brands-title">
      <div className="aph-section__head"><h2 id="brands-title">{title}</h2><p className="aph-muted">Authorised for each brand, with India warranty.</p></div>
      <ul className="aph-brandwall">
        {BRANDS.map((b) => (
          <li key={b.slug}><Link href={`/shop/speakers?brand=${b.slug}`}>
            <Image className="aph-brandwall__logo" src={b.logo} alt="" width={b.w} height={b.h} sizes="180px" />
            <span className="aph-brandwall__name aph-brandwall__name--sub">{b.name}</span>
          </Link></li>
        ))}
      </ul>
    </section>
  );
}
