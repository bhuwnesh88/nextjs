'use client';
import { useState } from 'react';
import Link from 'next/link';

export function SignIn() {
  const [tab, setTab] = useState<'in' | 'up'>('in');
  const [note, setNote] = useState('');
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) { e.currentTarget.reportValidity(); return; }
    setNote('Accounts open when the store goes live with WooCommerce. For now you can check out as a guest and track your order with your mobile number.');
  };
  return (
    <div className="aph-auth"><div className="aph-auth__card">
      <h1 className="aph-auth__title">{tab === 'in' ? 'Sign in' : 'Create your account'}</h1>
      <p className="aph-muted aph-auth__sub">Track orders, save your car and keep a wishlist.</p>
      <div className="aph-auth__tabs" role="tablist" aria-label="Account">
        <button type="button" role="tab" aria-selected={tab === 'in'} onClick={() => setTab('in')}>Sign in</button>
        <button type="button" role="tab" aria-selected={tab === 'up'} onClick={() => setTab('up')}>Create account</button>
      </div>
      {note && <div className="aph-notice" role="status">{note}</div>}
      {tab === 'in' ? (
        <form className="aph-form" onSubmit={submit} noValidate>
          <p className="form-row"><label htmlFor="u">Email or mobile number</label><input id="u" className="input-text" autoComplete="username" required /></p>
          <p className="form-row"><span className="aph-label-row"><label htmlFor="pw">Password</label><a href="#" onClick={(e) => { e.preventDefault(); setNote('Password reset opens when accounts go live.'); }}>Forgot password?</a></span><input id="pw" className="input-text" type="password" autoComplete="current-password" required /></p>
          <button type="submit" className="button aph-btn--primary aph-auth__submit">Sign in</button>
        </form>
      ) : (
        <form className="aph-form" onSubmit={submit} noValidate>
          <p className="form-row"><label htmlFor="rn">Full name</label><input id="rn" className="input-text" autoComplete="name" required /></p>
          <p className="form-row"><label htmlFor="rp">Mobile number</label><input id="rp" className="input-text" type="tel" autoComplete="tel" inputMode="numeric" required pattern="[6-9][0-9]{9}" /></p>
          <p className="form-row"><label htmlFor="re">Email</label><input id="re" className="input-text" type="email" autoComplete="email" required /></p>
          <p className="form-row"><label htmlFor="rw">Create a password</label><input id="rw" className="input-text" type="password" autoComplete="new-password" minLength={8} required /><span className="aph-help">At least 8 characters.</span></p>
          <button type="submit" className="button aph-btn--primary aph-auth__submit">Create account</button>
        </form>
      )}
      <p className="aph-auth__foot aph-muted">Checked out as a guest? <Link href="/track-order">Track your order without an account</Link></p>
    </div></div>
  );
}

export function TrackOrder() {
  const [res, setRes] = useState<string | null>(null);
  return (
    <div className="aph-auth"><div className="aph-auth__card">
      <h1 className="aph-auth__title">Track your order</h1>
      <p className="aph-muted aph-auth__sub">Use the order number from your SMS or WhatsApp, and the mobile number you ordered with.</p>
      {res && <div className="aph-notice" role="status">{res}</div>}
      <form className="aph-form" noValidate onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const o = String(fd.get('o') || '').trim(), m = String(fd.get('m') || '').replace(/\D/g, '');
        setRes(!o || m.length < 10 ? 'Enter your order number and 10-digit mobile number.' : `We couldn’t find order ${o} with that mobile number. Check both, or call us on 93030 00500.`);
      }}>
        <p className="form-row"><label htmlFor="o">Order number</label><input id="o" name="o" className="input-text" required /></p>
        <p className="form-row"><label htmlFor="m">Mobile number</label><input id="m" name="m" className="input-text" type="tel" inputMode="numeric" autoComplete="tel" required /></p>
        <button type="submit" className="button aph-btn--primary aph-auth__submit">Track order</button>
      </form>
    </div></div>
  );
}
