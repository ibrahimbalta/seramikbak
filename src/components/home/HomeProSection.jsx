'use client';

import Link from 'next/link';
import { ArrowRight, DraftingCompass, Download, Headphones } from 'lucide-react';

export default function HomeProSection() {
  return (
    <section className="sbh-pro-band" aria-label="Profesyoneller ve mimarlar için">
      <div className="sbh-pro-grid">
        <img
          src="/home/pro_blueprint.jpg"
          alt="Mimari proje çizimleri ve malzeme araştırması"
          loading="lazy"
          className="sbh-pro-img"
        />

        <div className="sbh-pro-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '18px 0' }}>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: '1.38rem',
              fontWeight: 700,
              lineHeight: 1.22,
              color: 'var(--sbh-text)',
              margin: 0
            }}
          >
            Projeleriniz İçin Daha Akıllı
            <br />
            Seramik Araştırması
          </h2>
          <p style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--sbh-muted)', margin: 0, maxWidth: '420px' }}>
            Mimari projelerinizde en doğru seramikleri seçin, projelerinize değer katın.
          </p>
          <div style={{ marginTop: '6px' }}>
            <Link href="/mimar" className="sbh-btn-bronze">
              <span>Profesyonel Araçları Keşfet</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="sbh-pro-icons">
          <Link href="/proje-talep" className="sbh-pro-icon-link">
            <DraftingCompass size={26} strokeWidth={1.6} color="#B58B35" />
            <span>Proje Araçları</span>
          </Link>
          <Link href="/marka/kataloglar" className="sbh-pro-icon-link">
            <Download size={26} strokeWidth={1.6} color="#B58B35" />
            <span>İndirilebilir Kataloglar</span>
          </Link>
          <Link href="/iletisim" className="sbh-pro-icon-link">
            <Headphones size={26} strokeWidth={1.6} color="#B58B35" />
            <span>Uzman Desteği</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
