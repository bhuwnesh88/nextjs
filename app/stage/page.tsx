import type { Metadata } from 'next';
import { Stage } from '@/components/Stage';
import { PRODUCTS } from '@/lib/catalog';
export const metadata: Metadata = { title: 'Product stage', description: 'Swipe through speakers and move over each photo to tilt it.' };
export default function Page() {
  return (
    <main id="main" className="aph-stagepage" style={{ paddingTop: 32 }}>
      <div className="aph-wrap"><h1 style={{ marginBottom: 6 }}>Product stage</h1><p className="aph-muted">Swipe or use the arrows for the next product. Move over a photo to tilt it.</p></div>
      <Stage products={PRODUCTS} />
    </main>
  );
}
