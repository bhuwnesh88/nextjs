import Link from 'next/link';
import type { Metadata } from 'next';
import { Icon } from '@/components/Icon';
import { VehicleForm } from '@/components/VehicleForm';

export const metadata: Metadata = { title: 'Car-fit finder', description: 'Choose your car and see only the speakers that fit its doors, dashboard and boot.' };
const DOTS = [[0, 34], [100, 34], [0, 62], [100, 62], [30, 22], [70, 22], [50, 90]];
const POS = [['Front doors', '/shop/speakers'], ['Rear doors', '/shop/speakers'], ['Dashboard', '/shop/speakers'], ['Boot (subwoofer)', '/shop/subwoofers']];

export default function FitFinder() {
  return (
    <main id="main" className="aph-wrap aph-fitpage">
      <section className="aph-fitpage__intro">
        <h1>What do you drive?</h1>
        <p className="aph-lead">We&apos;ll show only the speakers that fit your car&apos;s doors, dashboard and boot, with mounting depth checked.</p>
        <VehicleForm idPrefix="ff" />
        <p className="aph-muted">Your car is saved on this device, so every product page shows whether it fits.</p>
      </section>
      <section className="aph-fitpage__car" aria-label="Speaker positions">
        <div className="aph-car" aria-hidden="true"><span className="aph-car__body" /><span className="aph-car__glass aph-car__glass--front" /><span className="aph-car__glass aph-car__glass--rear" />
          {DOTS.map(([x, y], i) => <span key={i} className="aph-car__dot" style={{ left: `${x}%`, top: `${y}%` }} />)}</div>
        <div><h2>Choose where to upgrade</h2><ul className="aph-positions">
          {POS.map(([n, h]) => <li key={n}><Link href={h}><span>{n}</span><Icon name="right" size={18} /></Link></li>)}
        </ul></div>
      </section>
    </main>
  );
}
