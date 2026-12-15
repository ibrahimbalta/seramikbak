'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

export default function HomeFooter({ setActiveTab, onScrollToSection }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setFeedback('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }

    setStatus('sending');
    setFeedback('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Bülten Abonesi',
          email: trimmed,
          subject: 'Bülten Aboneliği',
          message: `Bülten aboneliği talebi: ${trimmed}`
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Abonelik kaydedilemedi.');
      }
      setStatus('success');
      setFeedback('Bülten aboneliğiniz başarıyla alındı.');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setFeedback(err?.message || 'Bir hata oluştu, lütfen tekrar deneyin.');
    }
  };

  return (
    <footer className="sbh-footer" role="contentinfo">
      <div className="sbh-container">
        <div className="sbh-footer-grid">
          {/* Col 1: Brand & Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              type="button"
              onClick={() => {
                setActiveTab?.('search');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="footer-logo"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                width: 'fit-content'
              }}
            >
              <span
                className="logo-icon notranslate"
                translate="no"
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
                  border: '1.5px solid #B58B35',
                  borderRadius: '10px',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-title)',
                  fontSize: '0.96rem',
                  fontWeight: 900,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)'
                }}
              >
                SB
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', gap: '2px' }}>
                <span
                  className="notranslate"
                  translate="no"
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontSize: '1.22rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1
                  }}
                >
                  Seramik<span style={{ color: '#E3C376' }}>Bak</span>
                </span>
                <span
                  style={{
                    fontSize: '0.58rem',
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: '#E3C376',
                    lineHeight: 1.1
                  }}
                >
                  TÜRKİYE&apos;NİN SERAMİK ARAMA MOTORU
                </span>
              </span>
            </button>

            <p style={{ fontSize: '0.82rem', color: '#C7BEB5', margin: 0 }}>
              Doğru Seramik, Doğru Adres.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <a
                href="mailto:destek@seramikbak.com"
                className="sbh-footer-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <Mail size={13} color="#B58B35" />
                <span>destek@seramikbak.com</span>
              </a>
              <a
                href="tel:05453467986"
                className="sbh-footer-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <Phone size={13} color="#B58B35" />
                <span>0545 346 79 86</span>
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
              <a href="https://www.instagram.com/seramikbak" target="_blank" rel="noopener noreferrer" className="sbh-social-btn" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="https://www.facebook.com/seramikbak" target="_blank" rel="noopener noreferrer" className="sbh-social-btn" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="https://twitter.com/seramikbak" target="_blank" rel="noopener noreferrer" className="sbh-social-btn" aria-label="X / Twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://wa.me/905453467986" target="_blank" rel="noopener noreferrer" className="sbh-social-btn" aria-label="WhatsApp">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Keşfet */}
          <div>
            <h4 className="sbh-footer-heading">Keşfet</h4>
            <ul className="sbh-footer-list">
              <li>
                <button
                  type="button"
                  className="sbh-footer-link"
                  onClick={() => {
                    setActiveTab?.('search');
                    setTimeout(() => onScrollToSection?.('catalog-results-section'), 80);
                  }}
                >
                  Seramik Bul
                </button>
              </li>
              <li><Link href="/markalar" className="sbh-footer-link">Markalar</Link></li>
              <li>
                <button
                  type="button"
                  className="sbh-footer-link"
                  onClick={() => {
                    setActiveTab?.('search');
                    setTimeout(() => onScrollToSection?.('sbh-vitrin'), 80);
                  }}
                >
                  Koleksiyonlar
                </button>
              </li>
              <li><Link href="/bayiler" className="sbh-footer-link">Bayiler</Link></li>
              <li>
                <button
                  type="button"
                  className="sbh-footer-link"
                  onClick={() => {
                    setActiveTab?.('studio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  3D Sanal Stüdyo
                </button>
              </li>
              <li><Link href="/mekanimda-gor" className="sbh-footer-link">Mekânımda Gör</Link></li>
            </ul>
          </div>

          {/* Col 3: Profesyoneller */}
          <div>
            <h4 className="sbh-footer-heading">Profesyoneller</h4>
            <ul className="sbh-footer-list">
              <li><Link href="/proje-talep" className="sbh-footer-link">Proje Araçları</Link></li>
              <li><Link href="/marka/kataloglar" className="sbh-footer-link">Kataloglar</Link></li>
              <li><Link href="/iletisim" className="sbh-footer-link">Uzman Desteği</Link></li>
              <li><Link href="/bayi" className="sbh-footer-link">Bayi Ağı</Link></li>
              <li><Link href="/mimar" className="sbh-footer-link">Mimar Portalı</Link></li>
            </ul>
          </div>

          {/* Col 4: Kurumsal */}
          <div>
            <h4 className="sbh-footer-heading">Kurumsal</h4>
            <ul className="sbh-footer-list">
              <li><Link href="/hakkimizda" className="sbh-footer-link">Hakkımızda</Link></li>
              <li><Link href="/iletisim" className="sbh-footer-link">İletişim</Link></li>
              <li><Link href="/yasal?tab=kvkk" className="sbh-footer-link">Gizlilik Politikası</Link></li>
              <li><Link href="/yasal?tab=kullanim" className="sbh-footer-link">Kullanım Koşulları</Link></li>
              <li><Link href="/yasal/hak-ihlali-bildirimi" className="sbh-footer-link">Hak İhlali</Link></li>
            </ul>
          </div>

          {/* Col 5: Bülten */}
          <div>
            <h4 className="sbh-footer-heading">Bültenimize Abone Olun</h4>
            <p style={{ fontSize: '0.8rem', color: '#C7BEB5', lineHeight: 1.55, margin: '0 0 12px 0' }}>
              Yeni koleksiyonlardan ve fırsatlardan ilk siz haberdar olun.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-posta adresiniz"
                aria-label="E-posta adresiniz"
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: '38px',
                  padding: '0 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: '#FFFFFF',
                  color: '#2A2420',
                  fontSize: '0.82rem',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                className="sbh-btn-bronze"
                style={{ height: '38px', padding: '0 16px', fontSize: '0.8rem' }}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? '...' : 'Abone Ol'}
              </button>
            </form>
            {feedback && (
              <p
                style={{
                  margin: '8px 0 0 0',
                  fontSize: '0.76rem',
                  color: status === 'success' ? '#A7F3D0' : '#FCA5A5'
                }}
              >
                {feedback}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Legal Disclaimer Bar */}
        <div
          style={{
            paddingTop: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '0.75rem',
            color: '#94A3B8',
            lineHeight: 1.55
          }}
        >
          <span>© 2026 SeramikBak. Tüm hakları saklıdır.</span>
          <span style={{ maxWidth: '760px' }}>
            Marka adları, logolar ve ürün görselleri ilgili hak sahiplerine aittir; SeramikBak bağımsız bir platformdur. Hak ihlali için{' '}
            <Link href="/yasal/hak-ihlali-bildirimi" style={{ color: '#E3C376', textDecoration: 'underline' }}>
              bildirim formu
            </Link>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
