'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { resolveBrandLogo } from '@/lib/brandLogos';

export default function HomeBrands({ brands = [], selectedBrand = '', onSelectBrand }) {
  const orderedBrands = useMemo(() => {
    return brands.map((b) => ({
      ...b,
      _logo: resolveBrandLogo(b)
    }));
  }, [brands]);

  if (orderedBrands.length === 0) return null;

  // Duplicate list for seamless infinite leftward marquee loop
  const marqueeItems = [...orderedBrands, ...orderedBrands];

  return (
    <section id="sbh-brands" className="sbh-section" style={{ paddingBottom: '20px' }} aria-label="Öne çıkan markalar">
      <div className="sbh-container">
        <div className="sbh-sec-head">
          <h2 className="sbh-sec-title">Öne Çıkan Markalar</h2>
          <span className="sbh-sec-line" aria-hidden="true" />
          <Link href="/markalar" className="sbh-sec-link">
            <span>Tüm Markaları Gör</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="sbh-brands-marquee" role="region" aria-label="Marka logoları kayan şerit">
          <div className="sbh-brands-track">
            {marqueeItems.map((brand, idx) => {
              const isSelected = selectedBrand === brand.id || selectedBrand === brand.name;
              const isClone = idx >= orderedBrands.length;
              return (
                <button
                  key={`${brand.id}-${idx}`}
                  type="button"
                  aria-hidden={isClone || undefined}
                  tabIndex={isClone ? -1 : 0}
                  className={`sbh-brand-card ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectBrand?.(isSelected ? '' : brand.id)}
                  title={brand.name}
                  aria-pressed={isSelected}
                >
                  {brand._logo.url ? (
                    <img
                      src={brand._logo.url}
                      alt={brand.name}
                      loading="lazy"
                      style={brand._logo.isWhite ? { filter: 'invert(1) contrast(1.08)' } : undefined}
                    />
                  ) : (
                    <span
                      style={{
                        fontFamily: 'var(--font-title)',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        color: 'var(--sbh-text)'
                      }}
                    >
                      {brand.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
