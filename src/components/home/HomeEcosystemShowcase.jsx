'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Wrench, Palette, Globe, CheckCircle2 } from 'lucide-react';

const ECOSYSTEM_CARDS = [
  {
    badge: 'FIRSAT',
    title: 'Outlet & Fırsatlar',
    desc: 'Proje fazlası, seri sonu ve kampanyalı seramik koleksiyonlarına doğrudan bayi stoklarından ulaşın.',
    image: '/images/bg-outlet-warehouse.jpg',
    href: '/outlet',
    cta: 'Fırsatları İncele',
    icon: Sparkles,
    highlights: ['Doğrudan bayi stok fiyatları', 'Hemen teslim seri sonu karolar']
  },
  {
    badge: '81 İL',
    title: 'Seramik Ustaları',
    desc: '60×120 büyük ebat, banyo ve teras uygulamaları için bölgenizdeki onaylı seramik ustalarını keşfedin.',
    image: '/images/bg-artisan-craftsman.jpg',
    href: '/ustalar',
    cta: 'Usta Bul',
    icon: Wrench,
    highlights: ['Sertifikalı ve puanlı ustalar', 'Anında işçilik teklifi alma']
  },
  {
    badge: 'TREND',
    title: 'İlham Galerisi & Trendler',
    desc: 'Modern banyo, mutfak ve yaşam alanı kombinlerini inceleyin; beğendiğiniz ürünleri tek tıkla kataloğa aktarın.',
    image: '/hero/wide_marble_bathroom.jpg',
    href: '/ilham',
    cta: 'Galeriyi Keşfet',
    icon: Palette,
    highlights: ['Gerçek mekân kombinleri', 'Mimari renk ve doku rehberi']
  },
  {
    badge: 'GLOBAL B2B',
    title: 'Global Export Hub',
    desc: 'Türkiye’nin lider seramik üreticilerinden uluslararası projeler için toplu ihracat ve lojistik çözümleri.',
    image: '/images/global_export_trade.jpg',
    href: '/global-tanitim',
    cta: 'İhracat Portalı',
    icon: Globe,
    highlights: ['Fabrikadan doğrudan tedarik', 'Çok dilli uluslararası destek']
  }
];

export default function HomeEcosystemShowcase() {
  return (
    <section className="sbh-section" style={{ paddingTop: '14px', paddingBottom: '24px' }} aria-label="SeramikBak Ekosistemi">
      <div className="sbh-container">
        <div className="sbh-sec-head">
          <h2 className="sbh-sec-title">SeramikBak Ekosistemini Keşfedin</h2>
          <span className="sbh-sec-line" aria-hidden="true" />
          <Link href="/hakkimizda" className="sbh-sec-link">
            <span>Hakkımızda</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="sbh-eco-grid">
          {ECOSYSTEM_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="sbh-eco-card">
                <div className="sbh-eco-media">
                  <img src={card.image} alt={card.title} loading="lazy" />
                  <span className="sbh-eco-badge">
                    <Icon size={12} />
                    <span>{card.badge}</span>
                  </span>
                </div>

                <div className="sbh-eco-body">
                  <div>
                    <h3 className="sbh-eco-title">{card.title}</h3>
                    <p className="sbh-eco-desc">{card.desc}</p>
                    <ul className="sbh-eco-list">
                      {card.highlights.map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={14} color="#B58B35" style={{ flexShrink: 0 }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={card.href} className="sbh-btn-bronze" style={{ height: '38px', width: '100%', fontSize: '0.82rem' }}>
                    <span>{card.cta}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
