import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { BrandWall } from '@/components/BrandWall';
import { CATEGORIES } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Shop car audio', description: 'Speakers, subwoofers, amplifiers, processors, head units and installation accessories.' };
const SIZES = ['3.5"', '4"', '5.25"', '6.5" / 6.75"', '5x7" / 6x8"', '6x9"'];

export default function Shop() {
  return (
    <>
      <main id="main" className="aph-wrap aph-shoppage">
        <h1>Shop car audio</h1><p className="aph-lead">From the speaker in your door to the cable behind it.</p>
        <div className="aph-chips aph-chips--sizes"><span className="aph-muted">Speakers by size</span>{SIZES.map((s) => <Link key={s} className="aph-chip" href="/shop/speakers">{s}</Link>)}</div>
        <div className="aph-catblocks">
          {CATEGORIES.map((c) => (
            <section className="aph-catblock" key={c.slug}>
              {c.image && <Image src={c.image} alt="" width={640} height={400} sizes="(max-width: 960px) 100vw, 400px" />}
              <div className="aph-catblock__body"><h2><Link href={`/shop/${c.slug}`}>{c.name}</Link></h2><p className="aph-muted">{c.subs.length} sub-categories</p>
                <ul>{c.subs.map((x) => <li key={x}><Link href={`/shop/${c.slug}`}>{x}<Icon name="right" size={16} /></Link></li>)}</ul></div>
            </section>
          ))}
        </div>
      </main>
      <BrandWall title="Shop by brand" />
    </>
  );
}
