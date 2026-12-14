import type { Metadata } from 'next';
import { Checkout } from '@/components/Checkout';
export const metadata: Metadata = { title: 'Checkout', robots: { index: false } };
export default function Page() {
  return <main id="main" className="aph-wrap aph-content aph-content--wc"><h1>Checkout</h1><div className="aph-prose"><div className="woocommerce"><Checkout /></div></div></main>;
}
