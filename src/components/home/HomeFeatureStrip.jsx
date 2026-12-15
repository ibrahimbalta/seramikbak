'use client';

import { Gem, LayoutGrid, Handshake, Scale } from 'lucide-react';

export default function HomeFeatureStrip({ brandCount = 0, productCount = 0 }) {
  const items = [
    {
      icon: Gem,
      label: brandCount > 0 ? `${brandCount} Marka` : 'Lider Markalar'
    },
    {
      icon: LayoutGrid,
      label: productCount > 0 ? `${productCount.toLocaleString('tr-TR')} Seramik Modeli` : 'Binlerce Seramik Modeli'
    },
    {
      icon: Handshake,
      label: 'Yetkili Bayilerden Teklif'
    },
    {
      icon: Scale,
      label: 'Ücretsiz Karşılaştırma'
    }
  ];

  return (
    <section className="sbh-features-band" aria-label="Platform avantajları">
      <div className="sbh-container">
        <div className="sbh-features-grid">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="sbh-feature-item">
                <Icon size={18} strokeWidth={1.8} color="#B58B35" style={{ flexShrink: 0 }} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
