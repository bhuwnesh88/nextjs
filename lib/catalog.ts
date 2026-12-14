/* Store catalogue. Edit this file to change products, prices and stock.
   price: rupees as a number, or null while not set ("₹[PRICE]" is shown).
   stock: units, or null when not tracked (treated as in stock). */

export type Variant = { impedance?: string; rms?: string; price: number | null; stock: number | null };
export type Product = {
  id: string;
  slug: string;
  brand: string;
  line?: string;
  name: string;
  category: 'speakers' | 'subwoofers' | 'amplifiers' | 'processors' | 'head-units' | 'accessories';
  sub: string;
  size: string;
  image: string;
  gallery?: string[];
  description: string;
  fits: boolean;
  offer?: boolean;
  featured?: boolean;
  specs: { label: string; value: string }[];
  variants: Variant[];
};

export const SITE = {
  name: 'AudioX by MotoStudio',
  url: 'https://audioxbymotostudio.com',
  phones: ['93030 00500', '70000 28760'],
  website: 'AudioXbyMotostudio.com',
  hours: 'Mon–Sat, 10:00–19:00',
  whatsapp: '',
  emi: 'No-cost EMI available on cards and UPI',
};

const unpriced: Variant[] = [{ impedance: '4 Ω', price: null, stock: null }];

export const PRODUCTS: Product[] = [
  {
    id: '101', slug: 'focal-pc-165-fe', brand: 'Focal', line: 'Flax Evo', name: 'PC 165 FE 6.5" coaxial kit',
    category: 'speakers', sub: 'coaxial', size: '6.5"', image: '/img/product-closeup.jpg',
    gallery: ['/img/product-closeup.jpg', '/img/cat-speakers.jpg', '/img/door-wide.jpg', '/img/cat-components.jpg'],
    description: 'Flax-sandwich woofer with an inverted aluminium-magnesium tweeter at its centre. A direct upgrade for most 6.5" factory door speakers.',
    fits: true, featured: true,
    specs: [
      { label: 'Size', value: '6.5" (165 mm)' }, { label: 'Sensitivity', value: '90 dB' }, { label: 'Mounting depth', value: '72.7 mm' },
      { label: 'Frequency response', value: '60 Hz – 28 kHz' }, { label: 'Woofer cone', value: 'Flax sandwich' },
      { label: 'Tweeter', value: 'Aluminium-magnesium inverted dome' }, { label: 'In the box', value: '2 speakers, 2 grilles, mounting hardware' },
      { label: 'Warranty', value: '[MONTHS] months, India' }, { label: 'Country of origin', value: 'France' }, { label: 'Importer', value: '[IMPORTER NAME, ADDRESS]' },
    ],
    variants: [
      { impedance: '2 Ω', rms: '70 W', price: null, stock: null },
      { impedance: '4 Ω', rms: '70 W', price: null, stock: null },
      { impedance: '4 Ω', rms: '100 W', price: null, stock: null },
    ],
  },
  { id: '102', slug: 'hertz-6-5-component-set', brand: 'Hertz', name: '[MODEL] 6.5" component set', category: 'speakers', sub: 'component-sets', size: '6.5"', image: '/img/cat-components.jpg', description: 'Separate woofer and tweeter with an external crossover, for a wider, clearer front stage.', fits: true, offer: true, featured: true, specs: [{ label: 'Size', value: '6.5"' }], variants: unpriced },
  { id: '103', slug: 'blam-6-5-component-set', brand: 'BLAM', name: '[MODEL] 6.5" component set', category: 'speakers', sub: 'component-sets', size: '6.5"', image: '/img/cat-speakers.jpg', description: 'French-voiced component set for front doors and dashboard.', fits: true, featured: true, specs: [{ label: 'Size', value: '6.5"' }], variants: unpriced },
  { id: '104', slug: 'focal-6x9-coaxial', brand: 'Focal', line: 'Auditor', name: '[MODEL] 6x9" coaxial', category: 'speakers', sub: 'coaxial', size: '6x9"', image: '/img/cat-speakers.jpg', description: 'Oval coaxial for rear decks and large door openings.', fits: false, featured: true, specs: [{ label: 'Size', value: '6x9"' }], variants: unpriced },
  { id: '105', slug: 'hertz-6-5-coaxial', brand: 'Hertz', name: '[MODEL] 6.5" coaxial', category: 'speakers', sub: 'coaxial', size: '6.5"', image: '/img/cat-components.jpg', description: 'Drop-in coaxial upgrade for factory door speakers.', fits: true, specs: [{ label: 'Size', value: '6.5"' }], variants: unpriced },
  { id: '106', slug: 'blam-1-tweeter-pair', brand: 'BLAM', name: '[MODEL] 1" tweeter pair', category: 'speakers', sub: 'tweeters', size: '1"', image: '/img/product-closeup.jpg', description: 'Silk-dome tweeters for dashboard or A-pillar mounting.', fits: true, specs: [{ label: 'Size', value: '1"' }], variants: unpriced },
];

const LOGO_SIZE: Record<string, [number, number]> = { alpine: [541, 70], 'audio-circle': [544, 100], audison: [540, 122], aura: [367, 147], blam: [252, 160], ds18: [322, 130], esb: [335, 160], focal: [350, 65], hertz: [538, 79], hypersonic: [469, 86], morel: [124, 127], musway: [543, 76], nakamichi: [357, 53], onkyo: [540, 48], philips: [540, 103] };

export const BRANDS = ['BLAM', 'Focal', 'Hertz', 'Morel', 'Audio Circle', 'Alpine', 'DS18', 'ESB', 'Onkyo', 'Nakamichi', 'Philips', 'Hypersonic', 'AurA', 'Audison', 'Musway']
  .map((name) => {
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    const [w, h] = LOGO_SIZE[slug];
    return { name, slug, w, h, logo: `/img/brands/${slug}.${slug === 'focal' ? 'svg' : 'png'}` };
  });

export const CATEGORIES = [
  { slug: 'speakers', name: 'Speakers', image: '/img/cat-speakers.jpg', desc: 'Coaxial, component, tweeters', subs: ['Coaxial (2-way, 3-way)', 'Component sets', 'Tweeters', 'Midrange', 'Vehicle-specific (plug and play)'] },
  { slug: 'subwoofers', name: 'Subwoofers', image: '/img/cat-subwoofers.jpg', desc: 'Bare, boxed, powered, under-seat', subs: ['Bare subwoofers (8", 10", 12")', 'Boxed subwoofers', 'Powered (active) subwoofers', 'Under-seat subwoofers', 'Empty enclosures'] },
  { slug: 'amplifiers', name: 'Amplifiers', image: '/img/cat-amplifiers.jpg', desc: 'Mono, 4-channel, DSP amps', subs: ['Mono (for subwoofers)', '2-channel', '4-channel', '5- and 6-channel', 'DSP amplifiers', 'Plug-and-play amplifiers'] },
  { slug: 'processors', name: 'Processors and interfaces', image: '', desc: '', subs: ['DSP processors', 'Factory-system interfaces', 'Line-output converters', 'DSP remotes and tuning mics'] },
  { slug: 'head-units', name: 'Head units', image: '', desc: '', subs: ['Android and CarPlay screens', 'Single-DIN and double-DIN receivers'] },
  { slug: 'accessories', name: 'Installation and accessories', image: '', desc: '', subs: ['Speaker cable', 'Power and ground cable', 'RCA interconnects', 'Fuses and distribution blocks', 'Adapter rings and spacers', 'Sound deadening', 'Amplifier wiring kits'] },
] as const;

export const SUBS: Record<string, string> = { coaxial: 'Coaxial', 'component-sets': 'Component sets', tweeters: 'Tweeters' };

export const VEHICLES = [
  { name: 'Hyundai', models: [{ name: 'Creta', years: ['2024', '2023'] }, { name: 'Verna', years: ['2024'] }] },
  { name: 'Maruti Suzuki', models: [{ name: 'Brezza', years: ['2024'] }, { name: 'Swift', years: ['2024'] }] },
  { name: 'Tata', models: [{ name: 'Nexon', years: ['2024'] }] },
  { name: 'Mahindra', models: [{ name: 'XUV700', years: ['2024'] }] },
];

/* ---------- helpers ---------- */
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const uniq = <T,>(a: (T | undefined)[]) => a.filter((x, i) => x && a.indexOf(x) === i) as T[];
export const inStock = (v: Variant) => v.stock == null || v.stock > 0;

export function priceLabel(p: Product) {
  const ps = p.variants.map((v) => v.price).filter((n): n is number => typeof n === 'number' && n > 0);
  if (!ps.length) return '₹[PRICE]';
  const lo = Math.min(...ps), hi = Math.max(...ps);
  return lo === hi ? inr(lo) : `${inr(lo)} – ${inr(hi)}`;
}
export function specLine(p: Product) {
  const rms = uniq(p.variants.map((v) => v.rms)), ohm = uniq(p.variants.map((v) => v.impedance));
  return [p.size, rms.length ? rms.join(' / ') + ' RMS' : '', ohm.join(' / ')].filter(Boolean).join(' · ');
}
export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const inCategory = (c: string) => PRODUCTS.filter((p) => p.category === c);
