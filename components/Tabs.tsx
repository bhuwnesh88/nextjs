'use client';
import { useState } from 'react';

export function Tabs({ tabs }: { tabs: { id: string; label: string; content: React.ReactNode }[] }) {
  const [cur, setCur] = useState(tabs[0].id);
  return (
    <div className="woocommerce-tabs wc-tabs-wrapper">
      <ul className="tabs wc-tabs" role="tablist">
        {tabs.map((t) => (
          <li key={t.id} className={cur === t.id ? 'active' : ''} role="presentation">
            <a href={`#tab-${t.id}`} role="tab" aria-selected={cur === t.id} aria-controls={`tab-${t.id}`} onClick={(e) => { e.preventDefault(); setCur(t.id); }}>{t.label}</a>
          </li>
        ))}
      </ul>
      {tabs.map((t) => <div key={t.id} className="woocommerce-Tabs-panel" id={`tab-${t.id}`} role="tabpanel" hidden={cur !== t.id}><h2>{t.label}</h2>{t.content}</div>)}
    </div>
  );
}
