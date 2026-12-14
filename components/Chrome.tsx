import Link from 'next/link';
import { Icon } from './Icon';
import { HeaderSearch } from './HeaderSearch';
import { CartCount } from './Cart';
import { NavLinks, TabBar } from './NavLinks';
import { SITE } from '@/lib/catalog';

export function Mark() {
  return <Link className="aph-mark" href="/" rel="home"><span className="aph-mark__ring" aria-hidden="true" />AudioX by MotoStudio</Link>;
}

export function Header() {
  return (
    <>
      <a className="aph-skip" href="#main">Skip to content</a>
      <header className="aph-header">
        <div className="aph-header__inner aph-wrap">
          <Mark />
          <nav className="aph-nav" aria-label="Main"><NavLinks /></nav>
          <div className="aph-header__tools">
            <HeaderSearch />
            <Link className="aph-icon-btn aph-hide-sm" href="/account" aria-label="Sign in"><Icon name="user" /></Link>
            <Link className="aph-icon-btn aph-cart-link" href="/checkout" aria-label="Cart"><Icon name="cart" /><CartCount /></Link>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <>
      <footer className="aph-footer">
        <div className="aph-footer__grid aph-wrap">
          <div className="aph-footer__about"><Mark /><p>Authorised online store for BLAM, Focal, Hertz, Morel, Alpine and more. Delivered across India.</p></div>
          <div><h2>Shop</h2><ul><li><Link href="/shop">All categories</Link></li><li><Link href="/shop/speakers">Speakers</Link></li><li><Link href="/fit-finder">Fit finder</Link></li></ul></div>
          <div><h2>Help</h2><ul><li><Link href="/track-order">Track an order</Link></li><li><Link href="/account">Your account</Link></li><li><Link href="/shop">Delivery and returns</Link></li></ul></div>
          <div><h2>Customer care</h2><p>{SITE.phones.map((p) => <span key={p}><a href={'tel:+91' + p.replace(/\D/g, '')}>{p}</a><br /></span>)}{SITE.website}<br />{SITE.hours}</p></div>
        </div>
        <div className="aph-footer__legal aph-wrap">[LEGAL ENTITY NAME], [REGISTERED ADDRESS]. GSTIN [GSTIN]. Grievance officer: [NAME, EMAIL, PHONE].</div>
      </footer>
      <TabBar />
    </>
  );
}
