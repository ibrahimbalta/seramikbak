'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight, HelpCircle } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'SeramikBak hizmeti ücretli mi?',
    a: "Hayır. Ürün aramak, 3D Sanal Stüdyo'da oda tasarlamak, yapay zekâ ile fotoğraf giydirmek ve yetkili bayilerden fiyat teklifi almak tamamen ücretsizdir."
  },
  {
    q: 'Yetkili bayilerden fiyat teklifi nasıl alınır?',
    a: "Beğendiğiniz ürünün sayfasındaki 'Bayi Teklifi Al' butonundan ilinizi ve yaklaşık metrajınızı seçin; talebiniz bölgenizdeki yetkili bayilere doğrudan iletilir."
  },
  {
    q: '3D Sanal Stüdyo için program yüklemem gerekir mi?',
    a: 'Hayır. 3D Stüdyo doğrudan tarayıcınızda (telefon, tablet veya bilgisayar) uygulama indirmeden çalışır.'
  },
  {
    q: 'Kendi odamın fotoğrafında seramik deneyebilir miyim?',
    a: "'Mekânımda Gör & Dene' aracıyla odanızın fotoğrafını yükleyebilir, seçtiğiniz seramiği gerçekçi ışık ve perspektifle görebilirsiniz."
  },
  {
    q: 'Platformda hangi seramik markaları yer alıyor?',
    a: 'Çanakkale Seramik, NG Kütahya Seramik, VitrA, Bien, Yurtbay, Seramiksan, Ege Seramik, Qua Granite, Decovita, Graniser, Güral, Hitit, Seranit, Termal ve Uşak Seramik dâhil önde gelen üreticiler yer alır.'
  },
  {
    q: 'Odam için kaç metrekare ve kutu seramik gerekir?',
    a: 'Akıllı Metraj Hesaplayıcı ile en, boy ve yükseklik girdiğinizde net m², %10–15 fire payı ve gereken kutu adedi otomatik hesaplanır.'
  },
  {
    q: 'Banyo zemininde mat mı parlak mı tercih edilmeli?',
    a: 'Islak zeminlerde kayma riskini azaltmak için R9/R10 sınıfı mat karolar, duvar ve salonlarda ise ferahlık için parlak/lappato yüzeyler önerilir.'
  },
  {
    q: 'Rektifiyeli seramik ne demektir?',
    a: 'Kenarları lazerle 90° dik kesilmiş karolardır; 1–2 mm ince derz aralığıyla modern ve yekpare bir görünüm sunar.'
  }
];

export default function HomeTrustFaqSection() {
  const [openIdx, setOpenIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? FAQ_ITEMS : FAQ_ITEMS.slice(0, 6);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  return (
    <section
      className="home-trust-faq-section"
      style={{ maxWidth: '1280px', margin: '32px auto 12px', padding: '0 16px', width: '100%', boxSizing: 'border-box' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div
        style={{
          background: '#ffffff',
          border: '1px solid #ece8e0',
          borderRadius: '20px',
          padding: 'clamp(22px, 3vw, 32px)',
          boxShadow: '0 6px 22px rgba(15, 23, 42, 0.03)'
        }}
      >
        {/* Compact Modern Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: '#faf6ee',
                border: '1px solid #efe4cf',
                color: '#b58438',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <HelpCircle size={17} />
            </span>
            <div>
              <h2
                style={{
                  fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                  fontWeight: 800,
                  color: '#111827',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  fontFamily: 'var(--font-title, "Outfit", sans-serif)'
                }}
              >
                Sıkça Sorulan Sorular
              </h2>
              <p style={{ fontSize: '0.78rem', color: '#6b7280', margin: '2px 0 0 0' }}>
                Teklif alma, 3D stüdyo ve seramik seçimi hakkında hızlı yanıtlar
              </p>
            </div>
          </div>

          <Link
            href="/iletisim"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '999px',
              background: '#111827',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            <span>Bize Ulaşın</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Modern 2-Column Compact Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '10px',
            alignItems: 'start'
          }}
        >
          {visibleItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                style={{
                  borderRadius: '14px',
                  border: isOpen ? '1px solid #c69644' : '1px solid #ece8e0',
                  background: isOpen ? '#faf8f3' : '#ffffff',
                  overflow: 'hidden',
                  transition: 'border-color 0.16s ease, background 0.16s ease'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    padding: '13px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: '#111827',
                    fontFamily: 'inherit'
                  }}
                >
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, lineHeight: 1.35 }}>
                    {item.q}
                  </span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      color: isOpen ? '#b58438' : '#6b7280',
                      flexShrink: 0
                    }}
                  />
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: '0 16px 14px',
                      fontSize: '0.8rem',
                      lineHeight: 1.55,
                      color: '#4b5563'
                    }}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {FAQ_ITEMS.length > 6 && (
          <div style={{ textAlign: 'center', marginTop: '14px' }}>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              style={{
                background: 'transparent',
                border: '1px solid #d8d3c8',
                borderRadius: '999px',
                padding: '7px 16px',
                fontSize: '0.76rem',
                fontWeight: 700,
                color: '#374151',
                cursor: 'pointer'
              }}
            >
              {showAll ? 'Daha Az Göster' : `Tüm Soruları Gör (${FAQ_ITEMS.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
