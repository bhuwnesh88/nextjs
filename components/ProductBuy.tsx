'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icon';
import { WishButton } from './WishButton';
import { useCart } from './Cart';
import { readCar } from './CarFlag';
import { inr, inStock, uniq, type Product } from '@/lib/catalog';

export function ProductBuy({ p }: { p: Product }) {
  const ohm = useMemo(() => uniq(p.variants.map((v) => v.impedance)), [p]);
  const rms = useMemo(() => uniq(p.variants.map((v) => v.rms)), [p]);
  const [pick, setPick] = useState({ impedance: ohm.length === 1 ? ohm[0] : '', rms: rms.length === 1 ? rms[0] : '' });
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [car, setCar] = useState<string | null>(null);
  const cart = useCart();
  useEffect(() => { setCar(readCar()); }, []);

  const exists = (k: 'impedance' | 'rms', val: string) => p.variants.some((v) => v[k] === val && (k === 'impedance' ? (!pick.rms || v.rms === pick.rms) : (!pick.impedance || v.impedance === pick.impedance)));
  const v = p.variants.find((x) => (!ohm.length || x.impedance === pick.impedance) && (!rms.length || x.rms === pick.rms));
  const needs = [ohm.length > 1 && !pick.impedance ? 'impedance' : '', rms.length > 1 && !pick.rms ? 'RMS power' : ''].filter(Boolean);
  const canBuy = !!v && inStock(v);
  const soldOut = !needs.length && !!v && !inStock(v);
  const version = [v?.impedance, v?.rms].filter(Boolean).join(', ');

  // Key specs follow the chosen version.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-spec]').forEach((dd) => {
      const k = dd.dataset.spec as 'impedance' | 'rms';
      dd.textContent = pick[k] || dd.dataset.all || '';
    });
  }, [pick]);

  const row = (k: 'impedance' | 'rms', label: string, values: string[]) => values.length ? (
    <tr><th className="label"><span id={`lbl-${k}`}>{label}</span></th><td className="value">
      <div className="aph-swatches" role="radiogroup" aria-labelledby={`lbl-${k}`}>
        {values.map((val) => {
          const off = !exists(k, val);
          return <button key={val} type="button" className="aph-swatch" role="radio" aria-checked={pick[k] === val} aria-disabled={off}
            onClick={() => { if (off) return; setMsg(null); setPick((s) => ({ ...s, [k]: s[k] === val && values.length > 1 ? '' : val })); }}>{val}</button>;
        })}
      </div></td></tr>
  ) : null;

  return (
    <>
      {p.fits && car && <div className="aph-fit aph-fit--yes"><Icon name="check" /><span>Fits your {car}.</span><Link href="/fit-finder">Change car</Link></div>}
      {msg && <div className={'aph-notice ' + (msg.ok ? 'aph-notice--ok' : 'aph-notice--bad')} role="alert">{msg.text}{msg.ok && <> <Link href="/checkout">View cart and checkout</Link></>}</div>}
      <form className="variations_form cart" onSubmit={(e) => {
        e.preventDefault();
        if (needs.length) { setMsg({ ok: false, text: `Choose ${needs.join(' and ')} before adding to cart.` }); return; }
        if (!canBuy || !v) { setMsg({ ok: false, text: 'This version is out of stock.' }); return; }
        cart.add({ key: `${p.id}|${version}`, slug: p.slug, name: p.name, brand: p.brand, version, price: v.price, qty, image: p.image });
        setMsg({ ok: true, text: `Added ${p.brand} ${p.name}${version ? ` (${version})` : ''} to your cart.` });
      }}>
        <table className="variations" role="presentation"><tbody>
          {row('impedance', 'Impedance', ohm)}
          {row('rms', 'RMS power', rms)}
        </tbody></table>
        <div className="single_variation_wrap">
          <div className="woocommerce-variation single_variation" aria-live="polite">
            {needs.length ? <p className="aph-muted">Choose {needs.join(' and ')} to see the price.</p> : v && (
              <>
                <div className="woocommerce-variation-price"><span className="price" data-testid="variant-price">{v.price ? inr(v.price) : '₹[PRICE]'}</span></div>
                <div className="woocommerce-variation-availability">{!inStock(v) ? <p className="stock out-of-stock">Out of stock</p> : v.stock != null && v.stock <= 3 ? <p className="stock in-stock">Only {v.stock} left</p> : <p className="stock in-stock">In stock</p>}</div>
              </>
            )}
          </div>
          <div className="woocommerce-variation-add-to-cart">
            <div className="quantity"><label className="screen-reader-text" htmlFor="qty">Quantity</label>
              <input type="number" id="qty" className="input-text qty text" value={qty} min={1} max={10} inputMode="numeric" onChange={(e) => setQty(Math.max(1, Math.min(10, Number(e.target.value) || 1)))} /></div>
            <button type="submit" className={'single_add_to_cart_button button alt' + (soldOut ? ' disabled' : '')} aria-disabled={soldOut || undefined}>{soldOut ? 'Out of stock' : 'Add to cart'}</button>
            <WishButton id={p.id} inline />
          </div>
        </div>
      </form>
    </>
  );
}
