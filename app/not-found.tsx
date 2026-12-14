import Link from 'next/link';
export default function NotFound() {
  return <main id="main" className="aph-wrap aph-content"><h1>Page not found</h1><p className="aph-lead">That page has moved or never existed.</p><p><Link className="aph-btn aph-btn--primary" href="/shop">Browse the shop</Link></p></main>;
}
