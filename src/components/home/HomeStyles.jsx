'use client';

import { ArrowRight } from 'lucide-react';

const STYLE_CARDS = [
  { label: 'Mermer Görünümlü', style: 'Mermer', image: '/renders/luxury_bathroom_calacatta_gold.jpg' },
  { label: 'Beton Görünümlü', style: 'Beton', image: '/hero/wide_luxury_living.jpg' },
  { label: 'Ahşap Görünümlü', style: 'Ahşap', image: '/renders/modern_living_natural_oak.jpg' },
  { label: 'Doğal Taş', style: 'Taş', image: '/hero/wide_terrace.jpg' }
];

export default function HomeStyles({ onSelect }) {
  return (
    <section id="sbh-styles" className="sbh-section" style={{ paddingTop: '16px', paddingBottom: '24px' }} aria-label="Tarzınıza göre keşfedin">
      <div className="sbh-container">
        <div className="sbh-sec-head">
          <h2 className="sbh-sec-title">Tarzınıza Göre Keşfedin</h2>
          <span className="sbh-sec-line" aria-hidden="true" />
        </div>

        <div className="sbh-styles-grid">
          {STYLE_CARDS.map((card) => (
            <button
              key={card.style}
              type="button"
              className="sbh-style-card"
              onClick={() => onSelect?.({ style: card.style })}
            >
              <img src={card.image} alt={card.label} loading="lazy" />
              <div className="sbh-style-overlay" aria-hidden="true" />
              <span className="sbh-style-label">
                <span>{card.label}</span>
                <ArrowRight size={15} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
