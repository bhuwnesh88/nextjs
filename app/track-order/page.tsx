import type { Metadata } from 'next';
import { TrackOrder } from '@/components/AccountForms';
export const metadata: Metadata = { title: 'Track your order' };
export default function Page() { return <main id="main" className="aph-wrap aph-content aph-trackpage"><TrackOrder /></main>; }
