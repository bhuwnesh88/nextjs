'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from './Cart';
import { inr } from '@/lib/catalog';

const STATES = ['Andhra Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'];
type Errs = Partial<Record<'name' | 'phone' | 'pin' | 'addr' | 'city' | 'state' | 'gstin', string>>;

export function Checkout() {
  const cart = useCart();
  const [f, setF] = useState({ name: '', phone: '', pin: '', addr: '', city: '', state: '', email: '', gstin: '' });
  const [extra, setExtra] = useState(false);
  const [pinMsg, setPinMsg] = useState('');
  const [errs, setErrs] = useState<Errs>({});
  const [done, setDone] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  async function lookup(pin: string) {
    if (!/^[1-9]\d{5}$/.test(pin)) { setPinMsg(pin.length === 6 ? 'Enter a valid 6-digit PIN code.' : ''); return; }
    setPinMsg('Finding your area…');
    try {
      const r = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const j = await r.json();
      const po = j?.[0]?.PostOffice?.[0];
      if (!po) { setPinMsg('We couldn’t find that PIN code. Enter your city and state.'); return; }
      const st = STATES.find((s) => s.toLowerCase() === String(po.State).toLowerCase()) ?? '';
      setF((x) => ({ ...x, city: po.District, state: st || x.state }));
      setPinMsg(`Delivering to ${po.District}, ${po.State}.`);
    } catch { setPinMsg('Enter your city and state below.'); }
  }

  const lines = cart.lines;
  const total = lines.reduce((n, l) => n + (l.price ?? 0) * l.qty, 0);
  const priced = lines.every((l) => l.price);

  if (done) return <div className="aph-notice aph-notice--ok" role="status" data-testid="order-done"><strong>Order {done} received.</strong> This is a test store, so no payment was taken. You&apos;ll get updates on {f.phone}.</div>;
  if (cart.ready && !lines.length) return <div className="aph-empty"><p>Your cart is empty.</p><Link className="aph-btn aph-btn--primary" href="/shop/speakers">Browse speakers</Link></div>;

  return (
    <form className="checkout woocommerce-checkout" noValidate onSubmit={(e) => {
      e.preventDefault();
      const er: Errs = {};
      if (f.name.trim().length < 2) er.name = 'Enter your full name.';
      if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) er.phone = 'Enter a 10-digit mobile number.';
      if (!/^[1-9]\d{5}$/.test(f.pin)) er.pin = 'Enter a 6-digit PIN code.';
      if (f.addr.trim().length < 5) er.addr = 'Enter your house number, street and area.';
      if (!f.city.trim()) er.city = 'Enter your town or city.';
      if (!f.state) er.state = 'Choose your state.';
      if (f.gstin && !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(f.gstin.toUpperCase())) er.gstin = 'Enter a valid 15-character GSTIN.';
      setErrs(er);
      if (Object.keys(er).length) { document.getElementById(`co-${Object.keys(er)[0]}`)?.focus(); return; }
      setDone('AX' + Date.now().toString().slice(-6)); cart.clear(); window.scrollTo(0, 0);
    }}>
      <div className="col2-set" id="customer_details"><div className="woocommerce-billing-fields"><h3>Delivery address</h3>
        <div className="woocommerce-billing-fields__field-wrapper">
          {([['name', 'Full name', 'text', 'name', 'form-row-first'], ['phone', 'Mobile number', 'tel', 'tel', 'form-row-last']] as const).map(([k, l, t, ac, c]) => (
            <p key={k} className={`form-row ${c}${errs[k] ? ' woocommerce-invalid' : ''}`}><label htmlFor={`co-${k}`}>{l} <abbr className="required" title="required">*</abbr></label>
              <input id={`co-${k}`} className="input-text" type={t} autoComplete={ac} inputMode={k === 'phone' ? 'numeric' : undefined} value={f[k]} onChange={set(k)} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `e-${k}` : undefined} />
              {errs[k] && <span className="aph-field-error" id={`e-${k}`}>{errs[k]}</span>}</p>
          ))}
          <p className={'form-row form-row-wide aph-pin' + (errs.pin ? ' woocommerce-invalid' : '')}><label htmlFor="co-pin">PIN code <abbr className="required" title="required">*</abbr></label>
            <input id="co-pin" className="input-text" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={f.pin} aria-invalid={!!errs.pin}
              onChange={(e) => { const v = e.target.value.replace(/\D/g, ''); setF({ ...f, pin: v }); if (v.length === 6) lookup(v); else setPinMsg(''); }} />
            {pinMsg && <span className="aph-help" role="status">{pinMsg}</span>}{errs.pin && <span className="aph-field-error">{errs.pin}</span>}</p>
          {([['addr', 'House number, street and area', 'street-address'], ['city', 'Town / City', 'address-level2']] as const).map(([k, l, ac]) => (
            <p key={k} className={'form-row form-row-wide' + (errs[k] ? ' woocommerce-invalid' : '')}><label htmlFor={`co-${k}`}>{l} <abbr className="required" title="required">*</abbr></label>
              <input id={`co-${k}`} className="input-text" autoComplete={ac} value={f[k]} onChange={set(k)} aria-invalid={!!errs[k]} />{errs[k] && <span className="aph-field-error">{errs[k]}</span>}</p>
          ))}
          <p className={'form-row form-row-wide' + (errs.state ? ' woocommerce-invalid' : '')}><label htmlFor="co-state">State <abbr className="required" title="required">*</abbr></label>
            <select id="co-state" value={f.state} onChange={set('state')} aria-invalid={!!errs.state}><option value="">Select a state</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select>{errs.state && <span className="aph-field-error">{errs.state}</span>}</p>
          <p className="form-row form-row-wide"><label className="aph-check" style={{ minHeight: 44 }}><input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} /> Add email or GST details <span>(optional)</span></label></p>
          {extra && <>
            <p className="form-row form-row-wide"><label htmlFor="co-email">Email for the invoice <span className="optional">(optional)</span></label><input id="co-email" className="input-text" type="email" autoComplete="email" value={f.email} onChange={set('email')} /></p>
            <p className={'form-row form-row-wide' + (errs.gstin ? ' woocommerce-invalid' : '')}><label htmlFor="co-gstin">GSTIN for a business invoice <span className="optional">(optional)</span></label><input id="co-gstin" className="input-text" value={f.gstin} onChange={set('gstin')} aria-invalid={!!errs.gstin} />{errs.gstin && <span className="aph-field-error">{errs.gstin}</span>}</p>
          </>}
        </div></div></div>
      <div id="order_review" className="woocommerce-checkout-review-order"><h3 style={{ fontSize: 20, marginBottom: 12 }}>Your order</h3>
        <ul className="aph-cart-lines">
          {lines.map((l) => (
            <li key={l.key} className="aph-cart-line" data-testid="cart-line">
              <Image src={l.image} alt="" width={64} height={48} sizes="64px" />
              <span><strong>{l.brand} {l.name}</strong><small>{l.version || 'Standard'} · {l.price ? inr(l.price) : '₹[PRICE]'}</small></span>
              <span className="aph-qty"><button type="button" aria-label={`One less ${l.name}`} onClick={() => cart.setQty(l.key, l.qty - 1)}>−</button><span aria-live="polite">{l.qty}</span><button type="button" aria-label={`One more ${l.name}`} onClick={() => cart.setQty(l.key, l.qty + 1)}>+</button></span>
            </li>
          ))}
        </ul>
        <table className="shop_table woocommerce-checkout-review-order-table"><tfoot>
          <tr><th>Delivery</th><td style={{ color: 'var(--success)' }}>Free</td></tr>
          <tr><th>GST</th><td>Included</td></tr>
          <tr className="order-total"><th>Total</th><td><strong data-testid="order-total">{priced ? inr(total) : '₹[TOTAL]'}</strong></td></tr>
        </tfoot></table>
        <div id="payment" className="woocommerce-checkout-payment"><ul className="wc_payment_methods payment_methods methods">
          {['UPI', 'Credit or debit card', 'No-cost EMI'].map((m, i) => <li key={m} className="wc_payment_method"><input id={`pm${i}`} type="radio" name="payment_method" defaultChecked={i === 0} /><label htmlFor={`pm${i}`}>{m}</label></li>)}
        </ul>
          <button type="submit" className="button alt" id="place_order">Place order</button>
          <p className="aph-muted" style={{ marginTop: 12, fontSize: 13 }}>Test store: no payment is taken.</p></div>
      </div>
    </form>
  );
}
