import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { Btn } from '@/components/Btn';
import { BrandWall } from '@/components/BrandWall';
import { ProductCard } from '@/components/ProductCard';
import { VehicleForm } from '@/components/VehicleForm';
import { CATEGORIES, PRODUCTS, SITE, priceLabel } from '@/lib/catalog';
import hero from '@/public/img/hero-cone.jpg';
import closeup from '@/public/img/product-closeup.jpg';
import door from '@/public/img/door-wide.jpg';
import wall from '@/public/img/wall-cyan.jpg';

const TRUST = [['shield', 'Authorised dealer', 'Genuine stock from Indian distributors'], ['doc', 'India warranty', 'Honoured by Indian distributors'], ['tag', 'GST invoice', 'In your name or your business'], ['truck', 'Free delivery', 'To any PIN code in India'], ['card', 'No-cost EMI', 'On cards and UPI']];

export default function Home() {
  const featured = PRODUCTS.find((p) => p.slug === 'focal-pc-165-fe')!;
  const gear = PRODUCTS.filter((p) => p.featured && p !== featured).concat(PRODUCTS.filter((p) => !p.featured)).slice(0, 4);
  return (
    <main id="main" className="aph-home">
      <section className="aph-hero">
        <Image className="aph-hero__img" src={hero} alt="Woven speaker cone and tweeter in warm light, close-up" fill priority fetchPriority="high" sizes="100vw" placeholder="blur" quality={55} />
        <div className="aph-hero__scrim" aria-hidden="true" />
        <div className="aph-hero__content aph-wrap"><div className="aph-hero__text">
          <h1>Hear what your car has been missing.</h1>
          <p>Genuine car audio from BLAM, Focal, Hertz, Morel and more, matched to your car and delivered anywhere in India.</p>
          <div className="aph-actions"><Btn href="/fit-finder" icon="car">Find speakers for my car</Btn><Btn href="/stage" kind="secondary" icon="cube">Explore in 3D</Btn></div>
        </div></div>
      </section>

      <section className="aph-trust" aria-label="Why buy here"><ul className="aph-wrap">
        {TRUST.map(([i, a, b]) => <li key={a}><Icon name={i} size={22} /><span><strong>{a}</strong>{b}</span></li>)}
      </ul></section>

      <BrandWall />

      <section className="aph-section aph-wrap">
        <div className="aph-section__head"><h2>Shop by category</h2><Link href="/shop">All categories</Link></div>
        <ul className="aph-cat-tiles">
          {CATEGORIES.filter((c) => c.image).map((c) => (
            <li key={c.slug}><Link href={`/shop/${c.slug}`}>
              <Image src={c.image} alt="" width={640} height={800} sizes="(max-width: 960px) 50vw, 300px" />
              <span className="aph-cat-tiles__name">{c.name}<Icon name="arrow" size={18} /></span><span className="aph-cat-tiles__desc">{c.desc}</span>
            </Link></li>
          ))}
        </ul>
        <div className="aph-chips">{CATEGORIES.filter((c) => !c.image).map((c) => <Link key={c.slug} className="aph-chip" href={`/shop/${c.slug}`}>{c.name}</Link>)}</div>
      </section>

      <section className="aph-section aph-wrap aph-featured">
        <div className="aph-featured__media aph-glow"><Image src={closeup} alt="Focal flax cone and inverted tweeter, close-up" sizes="(max-width: 960px) 100vw, 640px" placeholder="blur" /></div>
        <div className="aph-featured__text">
          <p className="aph-featured__brand">Focal Flax Evo</p><h2>PC 165 FE</h2>
          <div className="aph-featured__desc"><p>A flax-sandwich cone with an inverted aluminium-magnesium tweeter at its centre. Warm, detailed and easy to drive from a factory head unit.</p></div>
          <dl className="aph-featured__specs">
            {[['Size', '6.5" coaxial'], ['RMS power', '70 W / 100 W'], ['Sensitivity', '90 dB'], ['Mounting depth', '72.7 mm']].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
          </dl>
          <p className="aph-featured__price"><span className="price">{priceLabel(featured)}</span><span className="aph-emi">{SITE.emi}</span></p>
          <div className="aph-actions"><Btn href={`/product/${featured.slug}`}>View product</Btn><Btn href="/stage" kind="secondary" icon="cube">View in 3D</Btn></div>
        </div>
      </section>

      <section className="aph-fitband">
        <Image src={door} alt="" fill sizes="100vw" quality={60} />
        <div className="aph-fitband__scrim" aria-hidden="true" />
        <div className="aph-wrap aph-fitband__inner"><div className="aph-fitband__text">
          <h2>Know it fits before it ships.</h2>
          <p>Choose your car and we&apos;ll show the speakers made for its doors, dashboard and boot, with the mounting depth checked.</p>
          <VehicleForm compact idPrefix="home" />
        </div></div>
      </section>

      <section className="aph-section aph-wrap">
        <div className="aph-section__head"><h2>Featured gear</h2><Link href="/shop/speakers">See all products</Link></div>
        <ul className="products aph-grid">{gear.map((p) => <ProductCard key={p.id} p={p} />)}</ul>
      </section>

      <section className="aph-section aph-wrap aph-story">
        <div className="aph-story__media"><Image src={wall} alt="Wall of car subwoofers backlit in cyan" sizes="(max-width: 960px) 100vw, 640px" placeholder="blur" /></div>
        <div className="aph-story__text"><h2>A showroom, without the drive.</h2><p>Our showroom is a listening room with speakers on lit shelves. Online you get the same care: every driver in 3D, every spec checked, and someone who answers when you call.</p></div>
      </section>
    </main>
  );
}
