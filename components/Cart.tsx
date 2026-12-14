'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type CartLine = { key: string; slug: string; name: string; brand: string; version: string; price: number | null; qty: number; image: string };
type Ctx = { lines: CartLine[]; count: number; add: (l: CartLine) => void; setQty: (key: string, q: number) => void; clear: () => void; ready: boolean };
const CartCtx = createContext<Ctx | null>(null);
const KEY = 'ax_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = localStorage.getItem(KEY); if (s) setLines(JSON.parse(s)); } catch { /* storage off */ }
    setReady(true);
  }, []);
  const save = useCallback((next: CartLine[]) => {
    setLines(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage off */ }
  }, []);
  const value = useMemo<Ctx>(() => ({
    lines, ready,
    count: lines.reduce((n, l) => n + l.qty, 0),
    add: (l) => {
      const hit = lines.find((x) => x.key === l.key);
      save(hit ? lines.map((x) => (x.key === l.key ? { ...x, qty: Math.min(10, x.qty + l.qty) } : x)) : [...lines, l]);
    },
    setQty: (key, q) => save(q <= 0 ? lines.filter((x) => x.key !== key) : lines.map((x) => (x.key === key ? { ...x, qty: Math.min(10, q) } : x))),
    clear: () => save([]),
  }), [lines, ready, save]);
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error('useCart outside CartProvider');
  return c;
}

export function CartCount() {
  const { count } = useCart();
  return count ? <span className="aph-cart-count" data-testid="cart-count">{count}</span> : null;
}
