'use client';

import { useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Seramik seçerken nelere dikkat etmeliyim?',
    a: 'Kullanım alanına göre kaymazlık sınıfı (R9–R11), aşınma direnci (PEI), su emme oranı ve ebat/derz uyumu temel seçim kriterleridir.'
  },
  {
    q: 'Bayi teklifi nasıl alabilirim?',
    a: 'Beğendiğiniz ürünleri teklif sepetine ekleyerek veya ürün detay sayfasından ilinizi ve tahmini metrajınızı girerek bölgenizdeki yetkili bayilerden ücretsiz fiyat teklifi alabilirsiniz.'
  },
  {
    q: 'Fiyat karşılaştırması nasıl yapılır?',
    a: 'Katalogdaki kartlarda yer alan Kıyas butonunu kullanarak en fazla 4 modeli ebat, yüzey, teknik özellikler ve mevcut fiyat verileriyle yan yana karşılaştırabilirsiniz.'
  },
  {
    q: 'Hangi marka daha dayanıklıdır?',
    a: 'Dayanıklılık tek başına markaya değil; ürünün PEI aşınma sınıfı, porselen/seramik gövde yapısı, su emme oranı (%0,5 altı) ve kaymazlık (R) sınıfı gibi teknik değerlerine bağlıdır.'
  },
  {
    q: 'SeramikBak ücretli mi?',
    a: 'Hayır. Katalog tarama, ürün karşılaştırma, 3D Sanal Stüdyo ve yetkili bayilerden teklif alma hizmetleri kullanıcılar için tamamen ücretsizdir.'
  },
  {
    q: '3D Stüdyo nasıl çalışır?',
    a: 'Herhangi bir uygulama kurmadan tarayıcınız üzerinden hazır banyo/salon sahnelerinde veya kendi odanızın fotoğrafında seramik dokularını gerçekçi ışıkla deneyebilirsiniz.'
  },
  {
    q: 'Rektifiyeli seramik nedir?',
    a: 'Kenarları üretim sonrası hassas kesimle 90 derece düzeltilmiş karolardır; 1–2 mm ince derz uygulamasıyla daha bütünlüklü bir yüzey sunar.'
  },
  {
    q: 'Banyo zemininde hangi kaymazlık sınıfı önerilir?',
    a: 'Islak hacimlerde güvenli kullanım için en az R10 kaymazlık sınıfına sahip mat veya hafif dokulu porselen karolar önerilir.'
  }
];

export default function HomeFaq() {
  const [openIdx, setOpenIdx] = useState(-1);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? FAQ_ITEMS : FAQ_ITEMS.slice(0, 4);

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
    <section className="sbh-section" style={{ paddingTop: '24px', paddingBottom: '28px' }} aria-label="Sıkça sorulan sorular">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="sbh-container">
        <div className="sbh-sec-head">
          <h2 className="sbh-sec-title">Sıkça Sorulan Sorular</h2>
          <span className="sbh-sec-line" aria-hidden="true" />
          <button
            type="button"
            className="sbh-sec-link"
            onClick={() => setShowAll((v) => !v)}
          >
            <span>{showAll ? 'Daha Az Göster' : 'Tüm Soruları Gör'}</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="sbh-faq-grid">
          {visibleItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="sbh-faq-item">
                <button
                  type="button"
                  className="sbh-faq-trigger"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <Minus size={16} color="#A8774A" style={{ flexShrink: 0 }} />
                  ) : (
                    <Plus size={16} color="#7A7068" style={{ flexShrink: 0 }} />
                  )}
                </button>
                {isOpen && <p className="sbh-faq-body">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
