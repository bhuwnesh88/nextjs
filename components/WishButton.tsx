'use client';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';

const KEY = 'ax_wish';
function read(): string[] { try { return (localStorage.getItem(KEY) || '').split(',').filter(Boolean); } catch { return []; } }

export function WishButton({ id, inline = false }: { id: string; inline?: boolean }) {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(read().includes(id)); }, [id]);
  return (
    <button type="button" className={'aph-wish' + (inline ? ' aph-wish--inline' : '')} aria-pressed={on} aria-label="Save to wishlist"
      onClick={() => {
        const l = read(); const next = l.includes(id) ? l.filter((x) => x !== id) : [...l, id];
        try { localStorage.setItem(KEY, next.join(',')); } catch { /* storage off */ }
        setOn(next.includes(id));
      }}>
      <Icon name="heart" />
    </button>
  );
}
