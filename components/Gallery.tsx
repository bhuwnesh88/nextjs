'use client';
import { useState } from 'react';
import Image from 'next/image';

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="woocommerce-product-gallery">
      <div className="woocommerce-product-gallery__image" style={{ position: 'relative', aspectRatio: '5 / 4', overflow: 'hidden', borderRadius: 18 }}>
        <Image src={images[i]} alt={alt} fill priority sizes="(max-width: 960px) 100vw, 640px" style={{ objectFit: 'cover' }} />
      </div>
      {images.length > 1 && (
        <ol className="flex-control-nav flex-control-thumbs">
          {images.map((src, k) => (
            <li key={src}><button type="button" onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} aria-pressed={i === k} style={{ all: 'unset', display: 'block', cursor: 'pointer', width: '100%' }}>
              <Image src={src} alt="" width={160} height={120} sizes="160px" className={i === k ? 'flex-active' : ''} />
            </button></li>
          ))}
        </ol>
      )}
    </div>
  );
}
