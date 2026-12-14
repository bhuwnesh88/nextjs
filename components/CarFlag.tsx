'use client';
import { useEffect } from 'react';

export const CAR_KEY = 'ax_vehicle';
export function readCar(): string | null { try { return localStorage.getItem(CAR_KEY); } catch { return null; } }
export function writeCar(v: string) {
  try { localStorage.setItem(CAR_KEY, v); } catch { /* storage off */ }
  document.documentElement.dataset.car = v;
  window.dispatchEvent(new Event('ax-car'));
}

/** Marks <html data-car> so "Fits your car" badges show only once a car is chosen. */
export function CarFlag() {
  useEffect(() => { const c = readCar(); if (c) document.documentElement.dataset.car = c; }, []);
  return null;
}
