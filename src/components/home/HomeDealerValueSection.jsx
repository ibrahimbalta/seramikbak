'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Target,
  BadgePercent,
  MonitorSmartphone,
  PackageCheck,
  Store,
  Building2,
  Phone,
  CheckCircle2
} from 'lucide-react';

const DEALER_GAINS = [
  {
    num: '01',
    icon: Target,
    title: 'Bölgenizden Hazır Müşteri Talepleri',
    desc: 'Şehrinizde ve ilçenizde seramik arayan müşterilerin ürün, m² metrajı ve iletişim bilgileri doğrudan bayi panelinize düşer.'
  },
  {
    num: '02',
    icon: BadgePercent,
    title: '%0 Satış Komisyonu, Doğrudan Satış',
    desc: 'Satışlarınızdan komisyon alınmaz. Müşteri sizi telefonla, WhatsApp’tan veya mağazanızda ziyaret ederek doğrudan sizden alır.'
  },
  {
    num: '03',
    icon: MonitorSmartphone,
    title: 'Showroom’da 3D Kiosk ile Hızlı Satış',
    desc: 'Mağazanızdaki tablet veya ekranda müşterinin odasına seçtiği seramiği anında giydirin; kararsızlığı dakikalar içinde satışa çevirin.'
  },
  {
    num: '04',
    icon: PackageCheck,
    title: 'Seri Sonu Stokları Nakde Çevirin',
    desc: 'Deponuzda bekleyen proje fazlası veya seri sonu ürünleri Outlet ve B2B Stok Borsası üzerinden Türkiye geneline hızla satın.'
  },
  {
    num: '05',
    icon: Store,
    title: '7/24 Açık Dijital Showroom & Harita',
    desc: 'Kendi logonuz, mağaza fotoğraflarınız, PDF kataloğunuz ve Google Haritalar yol tarifinizle bölgenizde ilk sırada görünün.'
  },
  {
    num: '06',
    icon: Building2,
    title: 'Mimar & Müteahhit Proje Talepleri',
    desc: 'Yüksek metrajlı konut, otel ve ticari proje taleplerine doğrudan teklif vererek kurumsal toptan satış hacminizi büyütün.'
  }
];

export default function HomeDealerValueSection() {
  return (
    <section
      id="sbh-dealer-pitch"
      className="sbh-section"
      style={{ paddingTop: '14px', paddingBottom: '26px' }}
      aria-label="Seramik bayileri için SeramikBak avantajları"
    >
      <div className="sbh-container">
        <div className="sbh-pitch-shell">
          {/* Top Header Row */}
          <div className="sbh-pitch-head">
            <div style={{ maxWidth: '680px' }}>
              <span className="sbh-pitch-badge">
                SERAMİK BAYİLERİ İÇİN DİJİTAL SATIŞ AĞI · %0 KOMİSYON
              </span>
              <h2 className="sbh-pitch-title">
                Showroom&apos;unuzu 81 İle Açın,
                <br />
                <span>Hazır Müşterilerden Doğrudan Teklif Talebi Alın.</span>
              </h2>
              <p className="sbh-pitch-sub">
                SeramikBak yalnızca bir ürün kataloğu değil; bölgenizdeki satın almaya hazır ev sahipleri, mimarlar ve müteahhitleri doğrudan mağazanıza yönlendiren yeni nesil bayi büyüme platformudur.
              </p>
            </div>

            <div className="sbh-pitch-cta-box">
              <Link href="/bayi" className="sbh-btn-bronze" style={{ height: '46px', padding: '0 24px', fontSize: '0.88rem', width: '100%' }}>
                <span>Bayi Portalına Katıl</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/bayi/stok-borsasi" className="sbh-pitch-secondary-btn">
                <span>Bayi Stok Borsasını İncele</span>
              </Link>
              <a href="tel:05453467986" className="sbh-pitch-phone">
                <Phone size={13} color="#B58B35" />
                <span>Bayi Destek: 0545 346 79 86</span>
              </a>
            </div>
          </div>

          {/* 6 Concrete Dealer Gains Grid */}
          <div className="sbh-pitch-grid">
            {DEALER_GAINS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.num} className="sbh-pitch-card">
                  <div className="sbh-pitch-card-top">
                    <span className="sbh-pitch-icon">
                      <Icon size={18} />
                    </span>
                    <span className="sbh-pitch-num">{item.num}</span>
                  </div>
                  <h3 className="sbh-pitch-card-title">{item.title}</h3>
                  <p className="sbh-pitch-card-desc">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Bottom Trust & Quick Onboarding Strip */}
          <div className="sbh-pitch-footer">
            <div className="sbh-pitch-checks">
              <span><CheckCircle2 size={15} color="#B58B35" /> Kurulum gerektirmez, 3 dakikada aktif</span>
              <span><CheckCircle2 size={15} color="#B58B35" /> Satışlardan %0 komisyon</span>
              <span><CheckCircle2 size={15} color="#B58B35" /> Mevcut tüm lider markaların hazır kataloğu</span>
            </div>
            <Link href="/kiosk" className="sbh-pitch-kiosk-link">
              <span>Showroom 3D Kiosk Modunu Gör</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
