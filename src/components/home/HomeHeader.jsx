'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  LogOut,
  Settings,
  Activity,
  Search,
  Box,
  Layers,
  MapPin,
  Briefcase,
  Compass,
  Sparkles,
  Wrench,
  HelpCircle,
  Info,
  Globe,
  Building2,
  Store,
  TrendingUp
} from 'lucide-react';
import LanguageSelector from '@/components/LanguageSelector';

export default function HomeHeader({
  activeTab,
  setActiveTab,
  currentUser,
  userFavorites = [],
  quoteCartItems = [],
  showFavoritesPanel,
  setShowFavoritesPanel,
  setShowQuoteCartDrawer,
  setShowHowItWorksModal,
  handleLogout,
  onScrollToSection
}) {
  const [proOpen, setProOpen] = useState(false);
  const [kesfetOpen, setKesfetOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const proRef = useRef(null);
  const kesfetRef = useRef(null);
  const userRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (proRef.current && !proRef.current.contains(e.target)) setProOpen(false);
      if (kesfetRef.current && !kesfetRef.current.contains(e.target)) setKesfetOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProOpen(false);
        setKesfetOpen(false);
        setUserOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const goHome = () => {
    setActiveTab('search');
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goSection = (id) => {
    setActiveTab('search');
    setMobileOpen(false);
    setTimeout(() => onScrollToSection?.(id), 70);
  };

  const goDealers = () => {
    setActiveTab('dealers');
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sbh-header" role="banner">
        {/* TOP DARK NAVY CORPORATE UTILITY BAR */}
        <div className="sbh-topbar">
          <div className="sbh-topbar-inner">
            <div className="sbh-topbar-slogan">
              <span className="sbh-topbar-dot" aria-hidden="true" />
              <span>Türkiye&apos;nin Seramik Arama Motoru</span>
            </div>

            <div className="sbh-topbar-right">
              <Link
                href="/bayi"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: 'rgba(181, 139, 53, 0.2)',
                  border: '1px solid rgba(227, 195, 118, 0.45)',
                  color: '#E3C376',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                <Store size={12} />
                <span>Bayi Ol</span>
              </Link>

              <span className="sbh-topbar-sep" aria-hidden="true" />

              {/* Portallar Dropdown */}
              <div ref={proRef} style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={`sbh-topbar-btn ${proOpen ? 'active' : ''}`}
                  onClick={() => {
                    setProOpen((v) => !v);
                    setKesfetOpen(false);
                  }}
                  aria-expanded={proOpen}
                  aria-haspopup="menu"
                >
                  <Briefcase size={13} color="#E3C376" />
                  <span>Portallar</span>
                  <ChevronDown
                    size={12}
                    style={{ transform: proOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s ease' }}
                  />
                </button>

                {proOpen && (
                  <div className="sbh-mega-dropdown sbh-mega-right" role="menu">
                    <Link href="/mimar" className="sbh-mega-item" onClick={() => setProOpen(false)}>
                      <span className="sbh-mega-icon gold"><Compass size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Mimar Portalı <em className="sbh-mega-tag gold">BIM</em></span>
                        <span className="sbh-mega-desc">CAD dokuları, moodboard ve şartname</span>
                      </span>
                    </Link>
                    <Link href="/bayi" className="sbh-mega-item" onClick={() => setProOpen(false)}>
                      <span className="sbh-mega-icon navy"><Store size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Bayi Portalı <em className="sbh-mega-tag navy">B2B</em></span>
                        <span className="sbh-mega-desc">Stok borsası, showroom ve teklif paneli</span>
                      </span>
                    </Link>
                    <Link href="/marka" className="sbh-mega-item" onClick={() => setProOpen(false)}>
                      <span className="sbh-mega-icon slate"><TrendingUp size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Marka Portalı <em className="sbh-mega-tag slate">Üretici</em></span>
                        <span className="sbh-mega-desc">Fabrika kataloğu ve pazar analitiği</span>
                      </span>
                    </Link>
                    <Link href="/proje-talep" className="sbh-mega-item" onClick={() => setProOpen(false)}>
                      <span className="sbh-mega-icon amber"><Building2 size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Proje Talebi <em className="sbh-mega-tag gold">Teklif</em></span>
                        <span className="sbh-mega-desc">Müteahhit ve toplu metraj talepleri</span>
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              <span className="sbh-topbar-sep" aria-hidden="true" />

              {/* Keşfet Dropdown */}
              <div ref={kesfetRef} style={{ position: 'relative' }}>
                <button
                  type="button"
                  className={`sbh-topbar-btn ${kesfetOpen ? 'active' : ''}`}
                  onClick={() => {
                    setKesfetOpen((v) => !v);
                    setProOpen(false);
                  }}
                  aria-expanded={kesfetOpen}
                  aria-haspopup="menu"
                >
                  <Compass size={13} color="#E3C376" />
                  <span>Keşfet</span>
                  <ChevronDown
                    size={12}
                    style={{ transform: kesfetOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s ease' }}
                  />
                </button>

                {kesfetOpen && (
                  <div className="sbh-mega-dropdown sbh-mega-right" role="menu">
                    <Link href="/ilham" className="sbh-mega-item" onClick={() => setKesfetOpen(false)}>
                      <span className="sbh-mega-icon navy"><Layers size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">İlham Galerisi &amp; Trendler</span>
                        <span className="sbh-mega-desc">Mekân tasarımları ve mimari trendler</span>
                      </span>
                    </Link>
                    <Link href="/ustalar" className="sbh-mega-item" onClick={() => setKesfetOpen(false)}>
                      <span className="sbh-mega-icon gold"><Wrench size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Seramik Ustaları</span>
                        <span className="sbh-mega-desc">Bölgenizdeki onaylı uygulama ustaları</span>
                      </span>
                    </Link>
                    <Link href="/hakkimizda" className="sbh-mega-item" onClick={() => setKesfetOpen(false)}>
                      <span className="sbh-mega-icon slate"><Info size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Hakkımızda</span>
                        <span className="sbh-mega-desc">SeramikBak vizyonu ve kurumsal bilgiler</span>
                      </span>
                    </Link>
                    <Link href="/global-tanitim" className="sbh-mega-item" onClick={() => setKesfetOpen(false)}>
                      <span className="sbh-mega-icon green"><Globe size={16} /></span>
                      <span className="sbh-mega-text">
                        <span className="sbh-mega-title">Global Export Hub <em className="sbh-mega-tag green">GLOBAL</em></span>
                        <span className="sbh-mega-desc">Uluslararası B2B seramik ihracatı ve lojistik</span>
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              <span className="sbh-topbar-sep" aria-hidden="true" />

              <LanguageSelector compact />
            </div>
          </div>
        </div>

        {/* MAIN SPACIOUS WHITE NAVIGATION BAR */}
        <div className="sbh-header-inner">
          {/* LEFT: Compact Crisp Brand Mark */}
          <button
            type="button"
            className="sbh-brand"
            onClick={goHome}
            aria-label="SeramikBak Ana Sayfa"
          >
            <div className="luxury-logo-badge notranslate" translate="no" aria-hidden="true" style={{ color: '#F6F5F1' }}>
              SB
            </div>
            <span className="luxury-logo-title notranslate" translate="no" style={{ color: '#0F172A' }}>
              SeramikBak
            </span>
          </button>

          {/* CENTER: Spacious Segmented Pill Navigation */}
          <nav className="sbh-nav-rail" aria-label="Ana gezinme">
            <button
              type="button"
              className={`sbh-rail-item ${activeTab === 'search' ? 'active' : ''}`}
              onClick={() => goSection('catalog-results-section')}
            >
              <Search size={14} />
              <span>Seramik Bul</span>
            </button>

            <button
              type="button"
              className={`sbh-rail-item ${activeTab === 'studio' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('studio');
                setMobileOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Box size={14} color={activeTab === 'studio' ? '#B58B35' : 'currentColor'} />
              <span>3D Stüdyo</span>
            </button>

            <button
              type="button"
              className={`sbh-rail-item ${activeTab === 'dealers' ? 'active' : ''}`}
              onClick={goDealers}
            >
              <MapPin size={14} />
              <span>Bayiler</span>
            </button>

            <Link
              href="/outlet"
              className="sbh-rail-item"
              style={{ textDecoration: 'none' }}
            >
              <Sparkles size={14} color="#B58B35" />
              <span>Outlet &amp; Fırsatlar</span>
            </Link>

            <Link
              href="/ustalar"
              className="sbh-rail-item"
              style={{ textDecoration: 'none' }}
            >
              <Wrench size={14} />
              <span>Seramik Ustaları</span>
            </Link>

            <button
              type="button"
              className="sbh-rail-item"
              onClick={() => setShowHowItWorksModal?.(true)}
            >
              <HelpCircle size={14} />
              <span>Nasıl Çalışır?</span>
            </button>
          </nav>

          {/* RIGHT: Favorites, Account, Teklif Al */}
          <div className="sbh-header-actions">
            <button
              type="button"
              className="sbh-icon-btn"
              onClick={() => {
                if (currentUser) {
                  setShowFavoritesPanel(!showFavoritesPanel);
                } else {
                  window.location.href = '/uyelik';
                }
              }}
              aria-label="Favorilerim"
              title="Favorilerim"
            >
              <Heart
                size={17}
                fill={userFavorites.length > 0 ? '#B58B35' : 'none'}
                stroke={userFavorites.length > 0 ? '#B58B35' : 'currentColor'}
              />
              {userFavorites.length > 0 && (
                <span className="sbh-badge-count">{userFavorites.length}</span>
              )}
            </button>

            {currentUser ? (
              <div ref={userRef} className="sbh-header-desktop-only" style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="sbh-login-link"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setUserOpen((v) => !v)}
                  aria-expanded={userOpen}
                >
                  <User size={15} />
                  <span>{currentUser.name?.split(' ')[0] || 'Hesabım'}</span>
                </button>
                {userOpen && (
                  <div className="sbh-dropdown" role="menu">
                    <Link href="/uyelik?tab=overview" className="sbh-dropdown-item" onClick={() => setUserOpen(false)}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.83rem', fontWeight: 600 }}>
                        <Activity size={14} /> Hesap Özeti
                      </span>
                    </Link>
                    <button
                      type="button"
                      className="sbh-dropdown-item"
                      onClick={() => {
                        setShowFavoritesPanel(true);
                        setUserOpen(false);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.83rem', fontWeight: 600 }}>
                        <Heart size={14} /> Favorilerim ({userFavorites.length})
                      </span>
                    </button>
                    <Link href="/uyelik?tab=settings" className="sbh-dropdown-item" onClick={() => setUserOpen(false)}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.83rem', fontWeight: 600 }}>
                        <Settings size={14} /> Hesap Ayarları
                      </span>
                    </Link>
                    <button
                      type="button"
                      className="sbh-dropdown-item"
                      onClick={() => {
                        setUserOpen(false);
                        handleLogout?.();
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.83rem', fontWeight: 600, color: '#991B1B' }}>
                        <LogOut size={14} /> Çıkış Yap
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/uyelik" className="sbh-login-link sbh-header-desktop-only">
                <User size={15} />
                <span>Giriş Yap</span>
              </Link>
            )}

            <button
              type="button"
              className="sbh-btn-bronze"
              style={{ height: '38px', padding: '0 18px', fontSize: '0.82rem' }}
              onClick={() => setShowQuoteCartDrawer(true)}
            >
              <span>Teklif Al</span>
              {quoteCartItems.length > 0 ? (
                <span
                  style={{
                    background: 'rgba(255,255,255,0.22)',
                    borderRadius: '999px',
                    padding: '1px 7px',
                    fontSize: '0.72rem',
                    fontWeight: 700
                  }}
                >
                  {quoteCartItems.length}
                </span>
              ) : (
                <ArrowRight size={14} />
              )}
            </button>

            <button
              type="button"
              className="sbh-icon-btn sbh-mobile-trigger"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: '62px 0 0 0',
            zIndex: 115,
            background: '#FFFFFF',
            borderTop: '1px solid var(--sbh-border)',
            padding: '20px 18px 96px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
          role="dialog"
          aria-label="Mobil Menü"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid var(--sbh-border)' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--sbh-muted)' }}>Dil Seçimi</span>
            <LanguageSelector compact />
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { label: 'Seramik Bul', onClick: () => goSection('catalog-results-section') },
              { label: '3D Stüdyo', onClick: () => { setActiveTab('studio'); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
              { label: 'Bayiler', onClick: goDealers },
              { label: 'Outlet & Fırsatlar', href: '/outlet' },
              { label: 'Nasıl Çalışır?', onClick: () => { setMobileOpen(false); setShowHowItWorksModal?.(true); } },
              { label: 'İlham Galerisi & Trendler', href: '/ilham' },
              { label: 'Seramik Ustaları', href: '/ustalar' },
              { label: 'Mimar Portalı', href: '/mimar' },
              { label: 'Bayi Portalı', href: '/bayi' },
              { label: 'Marka Portalı', href: '/marka' },
              { label: 'Proje Talebi', href: '/proje-talep' },
              { label: 'Hakkımızda', href: '/hakkimizda' },
              { label: 'Global Export Hub', href: '/global-tanitim' },
              { label: currentUser ? `Hesabım (${currentUser.name?.split(' ')[0]})` : 'Giriş Yap / Üye Ol', href: '/uyelik' }
            ].map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: '13px 0',
                    borderBottom: '1px solid var(--sbh-border)',
                    fontSize: '0.96rem',
                    fontWeight: 600,
                    color: 'var(--sbh-text)',
                    textDecoration: 'none'
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  style={{
                    padding: '13px 0',
                    border: 'none',
                    borderBottom: '1px solid var(--sbh-border)',
                    background: 'transparent',
                    fontSize: '0.96rem',
                    fontWeight: 600,
                    color: 'var(--sbh-text)',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  {item.label}
                </button>
              )
            )}
          </nav>
        </div>
      )}
    </>
  );
}
