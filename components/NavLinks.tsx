'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './Icon';

const NAV = [['Shop all', '/shop'], ['Speakers', '/shop/speakers'], ['Subwoofers', '/shop/subwoofers'], ['Amplifiers', '/shop/amplifiers'], ['Fit finder', '/fit-finder']] as const;
const TABS = [['Home', 'home', '/'], ['Shop', 'grid', '/shop'], ['Fit finder', 'car', '/fit-finder'], ['Cart', 'cart', '/checkout'], ['Account', 'user', '/account']] as const;

export function NavLinks() {
  const path = usePathname();
  return (
    <ul className="aph-nav__list">
      {NAV.map(([n, h]) => <li key={h} className={path === h ? 'current-menu-item' : ''}><Link href={h} aria-current={path === h ? 'page' : undefined}>{n}</Link></li>)}
    </ul>
  );
}

export function TabBar() {
  const path = usePathname();
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h) || (h === '/shop' && path.startsWith('/product')));
  return (
    <nav className="aph-tabbar" aria-label="Mobile">
      {TABS.map(([n, i, h]) => <Link key={h} href={h} aria-current={on(h) ? 'page' : undefined}><Icon name={i} size={22} /><span>{n}</span></Link>)}
    </nav>
  );
}
