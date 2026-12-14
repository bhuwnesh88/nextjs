import Link from 'next/link';
import Image from 'next/image';
import { Icon } from './Icon';
import { WishButton } from './WishButton';
import { priceLabel, specLine, type Product } from '@/lib/catalog';

export function ProductCard({ p }: { p: Product }) {
  return (
    <li className="aph-card product" data-testid="product-card">
      <Link className="aph-card__link" href={`/product/${p.slug}`}>
        <span className="aph-card__well">
          <Image src={p.image} alt={`${p.brand} ${p.name}`} fill sizes="(max-width: 960px) 50vw, 320px" />
          {p.offer && <span className="aph-tag aph-tag--offer">Offer</span>}
        </span>
        <span className="aph-card__body">
          <span className="aph-card__top"><span className="aph-card__brand">{p.brand}</span>
            {p.fits && <span className="aph-card__fit" data-fit><Icon name="check" size={14} />Fits your car</span>}
          </span>
          <span className="aph-card__name">{p.name}</span>
          <span className="aph-card__specs">{specLine(p)}</span>
          <span className="aph-card__price"><span className="price">{priceLabel(p)}</span></span>
        </span>
      </Link>
      <WishButton id={p.id} />
    </li>
  );
}
