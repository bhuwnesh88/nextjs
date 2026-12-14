'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from './Icon';

export function HeaderSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const router = useRouter();
  return (
    <>
      <button className="aph-icon-btn" type="button" aria-expanded={open} aria-controls="aph-search" aria-label="Search" onClick={() => setOpen(!open)}>
        <Icon name="search" />
      </button>
      <div className="aph-search" id="aph-search" hidden={!open}>
        <div className="aph-wrap">
          <form role="search" onSubmit={(e) => { e.preventDefault(); setOpen(false); router.push('/shop/speakers?q=' + encodeURIComponent(q.trim())); }}>
            <label className="screen-reader-text" htmlFor="s">Search for</label>
            <input type="search" id="s" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search brand, size, model" autoComplete="off" />
            <button className="aph-btn aph-btn--primary" type="submit">Search</button>
          </form>
        </div>
      </div>
    </>
  );
}
