'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { getMatchingFallbackTexture } from '@/utils/imageTextureUtils';

const FALLBACK_BADGES = [
  'YENİ SEZON',
  'ÖNE ÇIKAN',
  'VİTRİN SEÇİMİ',
  'TREND KOLEKSİYON',
  'PREMİUM'
];

export default function HomeVitrinStrip({
  visibleVitrinCards = [],
  displayVitrinItems = [],
  setVitrinIndex,
  handleVitrinItemClick
}) {
  const cards = (visibleVitrinCards && visibleVitrinCards.length > 0
    ? visibleVitrinCards
    : displayVitrinItems
  ).slice(0, 5);

  if (cards.length === 0) return null;

  const total = Math.max(1, displayVitrinItems.length);

  return (
    <section
      id="sbh-vitrin"
      className="sbh-section"
      style={{ paddingTop: '8px', paddingBottom: '20px' }}
      aria-label="Yeni Sezon ve Sponsorlu Vitrin"
    >
      <div className="sbh-container">
        <div className="sbh-sec-head" style={{ marginBottom: '16px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <h2 className="sbh-sec-title">Yeni Sezon / Vitrin</h2>
            <span className="sbh-vitrin-pill">
              <Sparkles size={11} />
              <span>SPONSORLU</span>
            </span>
          </div>

          <span className="sbh-sec-line" aria-hidden="true" />

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <Link href="/marka" className="sbh-sec-link">
              <span>Vitrin İlanı Ver</span>
              <ArrowRight size={13} />
            </Link>

            {displayVitrinItems.length > 5 && (
              <div className="sbh-vitrin-nav-btns">
                <button
                  type="button"
                  className="sbh-vitrin-arrow"
                  onClick={() =>
                    setVitrinIndex?.((prev) => (prev === 0 ? total - 1 : prev - 1))
                  }
                  aria-label="Önceki vitrin ürünleri"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  className="sbh-vitrin-arrow"
                  onClick={() => setVitrinIndex?.((prev) => (prev + 1) % total)}
                  aria-label="Sonraki vitrin ürünleri"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="sbh-vitrin-grid">
          {cards.map((item, idx) => {
            const fallbackBg = item.product
              ? getMatchingFallbackTexture(item.product)
              : '/hero/wide_luxury_bathroom.jpg';
            const bgImg = item.img || fallbackBg;

            return (
              <button
                key={`sbh-vitrin-${item.code || item.id || idx}-${idx}`}
                type="button"
                className="sbh-vitrin-card"
                onClick={() => handleVitrinItemClick?.(item)}
              >
                <img
                  src={bgImg}
                  alt={`${item.brand || 'SeramikBak'} ${item.name || ''}`}
                  loading="lazy"
                  className="sbh-vitrin-img"
                  onError={(e) => {
                    if (e.currentTarget.src !== window.location.origin + fallbackBg) {
                      e.currentTarget.src = fallbackBg;
                    }
                  }}
                />
                <div className="sbh-vitrin-shade" aria-hidden="true" />

                <span className={`sbh-vitrin-badge ${item.isSponsored ? 'sponsored' : ''}`}>
                  {item.isSponsored ? 'SPONSORLU' : item.badge || FALLBACK_BADGES[idx % FALLBACK_BADGES.length]}
                </span>

                <div className="sbh-vitrin-footer">
                  <div style={{ minWidth: 0, textAlign: 'left' }}>
                    <span className="sbh-vitrin-brand">{item.brand || 'SeramikBak'}</span>
                    <span className="sbh-vitrin-name">{item.name}</span>
                  </div>
                  <span className="sbh-vitrin-go" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
