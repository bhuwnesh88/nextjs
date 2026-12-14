'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from './Icon';
import { VEHICLES } from '@/lib/catalog';
import { readCar, writeCar } from './CarFlag';

export function VehicleForm({ compact = false, label = 'Check fit', go = '/shop/speakers?fit=1', idPrefix = 'vf' }: { compact?: boolean; label?: string; go?: string; idPrefix?: string }) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [saved, setSaved] = useState<string | null>(null);
  const router = useRouter();
  useEffect(() => { setSaved(readCar()); }, []);
  const models = VEHICLES.find((v) => v.name === make)?.models ?? [];
  const years = models.find((m) => m.name === model)?.years ?? [];
  return (
    <form className={'aph-vehicle' + (compact ? ' aph-vehicle--compact' : '')} onSubmit={(e) => {
      e.preventDefault();
      if (!make || !model || !year) return;
      writeCar(`${make} ${model} ${year}`);
      router.push(go);
    }}>
      <div className="aph-field"><label htmlFor={idPrefix + '-make'}>Make</label>
        <select id={idPrefix + '-make'} value={make} required onChange={(e) => { setMake(e.target.value); setModel(''); setYear(''); }}>
          <option value="">Choose make</option>{VEHICLES.map((v) => <option key={v.name}>{v.name}</option>)}
        </select></div>
      <div className="aph-field"><label htmlFor={idPrefix + '-model'}>Model</label>
        <select id={idPrefix + '-model'} value={model} required disabled={!make} onChange={(e) => { setModel(e.target.value); setYear(''); }}>
          <option value="">Choose model</option>{models.map((m) => <option key={m.name}>{m.name}</option>)}
        </select></div>
      <div className="aph-field"><label htmlFor={idPrefix + '-year'}>Year</label>
        <select id={idPrefix + '-year'} value={year} required disabled={!model} onChange={(e) => setYear(e.target.value)}>
          <option value="">Choose year</option>{years.map((y) => <option key={y}>{y}</option>)}
        </select></div>
      <button className="aph-btn aph-btn--primary" type="submit"><Icon name="car" /><span>{label}</span></button>
      {saved && !compact && <p className="aph-muted" style={{ flexBasis: '100%', margin: 0 }} role="status">Saved car: {saved}</p>}
    </form>
  );
}
