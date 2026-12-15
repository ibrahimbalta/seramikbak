'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Camera,
  Loader2,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Box,
  ArrowRight,
  Play
} from 'lucide-react';
import { getMatchingFallbackTexture } from '@/utils/imageTextureUtils';

const HERO_SLIDES = [
  {
    id: 'luxury-bath',
    image: '/home/hero_bathroom.jpg',
    label: 'Lüks Mermer Banyo'
  },
  {
    id: 'modern-living',
    image: '/hero/wide_luxury_living.jpg',
    label: 'Çağdaş Yaşam Alanı'
  },
  {
    id: 'luxury-kitchen',
    image: '/hero/wide_luxury_kitchen.jpg',
    label: 'Modern Mutfak'
  },
  {
    id: 'marble-spa',
    image: '/hero/wide_marble_bathroom.jpg',
    label: 'Doğal Taş & Spa'
  }
];

const HERO_CHIPS = [
  { label: 'Mermer Görünümlü', type: 'style', value: 'Mermer', thumb: '/textures/calacatta_gold.jpg' },
  { label: 'Ahşap Görünümlü', type: 'style', value: 'Ahşap', thumb: '/textures/natural_oak.jpg' },
  { label: '60×120', type: 'size', value: '60x120', thumb: '/textures/loft_beton.jpg' },
  { label: 'Banyo', type: 'area', value: 'Banyo', thumb: '/hero/wide_luxury_bathroom.jpg' },
  { label: 'Mutfak', type: 'area', value: 'Mutfak', thumb: '/hero/wide_luxury_kitchen.jpg' }
];

const AREAS = ['Banyo', 'Mutfak', 'Salon', 'Dış Mekân', 'Duvar', 'Zemin'];

export default function HomeHero({
  searchQuery = '',
  setSearchQuery,
  searchSuggestions = [],
  showSuggestions = false,
  setShowSuggestions,
  selectedStyle = '',
  setSelectedStyle,
  selectedSize = '',
  setSelectedSize,
  selectedArea = '',
  setSelectedArea,
  handleProductCardClick,
  handleVisualSearch,
  visualSearchLoading = false,
  onScrollToCatalog,
  setActiveTab,
  setShowHowItWorksModal,
  searchInputRef
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setShowSuggestions?.(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [setShowSuggestions]);

  const currentSlide = HERO_SLIDES[slideIdx] || HERO_SLIDES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions?.(false);
    onScrollToCatalog?.();
  };

  const toggleChip = (chip) => {
    if (chip.type === 'style') {
      setSelectedStyle(selectedStyle === chip.value ? '' : chip.value);
    } else if (chip.type === 'size') {
      setSelectedSize(selectedSize === chip.value ? '' : chip.value);
    } else if (chip.type === 'area') {
      setSelectedArea(selectedArea === chip.value ? '' : chip.value);
    }
    setTimeout(() => onScrollToCatalog?.(), 80);
  };

  const isChipActive = (chip) => {
    if (chip.type === 'style') return selectedStyle === chip.value;
    if (chip.type === 'size') return selectedSize === chip.value;
    if (chip.type === 'area') return selectedArea === chip.value;
    return false;
  };

  return (
    <div id="smart-search-section">
      {/* FULL-BLEED AUTO-ADVANCING ARCHITECTURAL HERO SLIDER */}
      <section
        className="sbh-hero"
        aria-label="SeramikBak Ana Vitrin"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.label}
            className="sbh-hero-img"
            loading={idx === 0 ? 'eager' : 'lazy'}
            style={{
              opacity: idx === slideIdx ? 1 : 0,
              transform: idx === slideIdx ? 'scale(1)' : 'scale(1.04)',
              transition: 'opacity 0.9s ease, transform 5.5s ease-out',
              pointerEvents: 'none'
            }}
          />
        ))}
        <div className="sbh-hero-overlay" aria-hidden="true" />

        <div className="sbh-hero-content">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ maxWidth: '640px' }}>
              <Link
                href="/mekanimda-gor"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '7px 16px',
                  borderRadius: '999px',
                  background: 'rgba(15, 23, 42, 0.72)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(227, 195, 118, 0.45)',
                  color: '#F8FAFC',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  marginBottom: '18px'
                }}
              >
                <Sparkles size={14} color="#E3C376" />
                <span>Generative AI ile Mekân Yenileme</span>
              </Link>

              <h1 className="sbh-hero-h1" style={{ maxWidth: '620px' }}>
                Hayalinizdeki Mekân,
                <br />
                <span style={{ color: '#E3C376' }}>Doğru Seramikle Başlar.</span>
              </h1>

              <p className="sbh-hero-sub" style={{ maxWidth: '520px', marginBottom: '24px' }}>
                Modern ve ilham verici tasarımlar arasından seçim yapın, mekânınızı 3D olarak görselleştirin ve hemen teklif alın.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab?.('studio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '9px',
                    height: '46px',
                    padding: '0 24px',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #B58B35 0%, #C69C43 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 8px 22px rgba(181, 139, 53, 0.35)'
                  }}
                >
                  <Box size={16} />
                  <span>3D Görselleştir Başla</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => setShowHowItWorksModal?.(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    height: '46px',
                    padding: '0 22px',
                    borderRadius: '999px',
                    background: '#FFFFFF',
                    color: '#0F172A',
                    border: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 6px 18px rgba(15, 23, 42, 0.16)'
                  }}
                >
                  <Play size={14} />
                  <span>Nasıl Kullanılır?</span>
                </button>
              </div>
            </div>

            {/* Minimal Slider Controls */}
            <div className="sbh-hero-slider-controls" aria-label="Vitrin görsel kontrolü">
              <span className="sbh-hero-slide-label">{currentSlide.label}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  className="sbh-hero-arrow"
                  onClick={() => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Önceki görsel"
                >
                  <ChevronLeft size={16} />
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`sbh-hero-dot ${idx === slideIdx ? 'active' : ''}`}
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Görsel ${idx + 1}: ${s.label}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="sbh-hero-arrow"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Sonraki görsel"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERLAPPING WHITE SEARCH PILL + TEXTURE CHIPS */}
      <div className="sbh-search-wrap">
        <div className="sbh-container" ref={boxRef}>
          <form onSubmit={handleSubmit} className="sbh-search-pill">
            <Search size={18} color="#64748B" style={{ flexShrink: 0 }} />
            <input
              ref={searchInputRef}
              type="text"
              className="sbh-search-input"
              placeholder="Marka, model, renk veya ürün kodu ara..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions?.(true);
              }}
              onFocus={() => setShowSuggestions?.(true)}
              aria-label="Seramik ara"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Aramayı temizle"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748B',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'inline-flex'
                }}
              >
                <X size={15} />
              </button>
            )}

            <label
              htmlFor="sbh-visual-search-input"
              title="Fotoğraftan Seramik Bul"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                cursor: 'pointer',
                color: '#B58B35',
                flexShrink: 0
              }}
            >
              {visualSearchLoading ? <Loader2 size={16} className="animate-spin" /> : <Camera size={17} />}
            </label>
            <input
              id="sbh-visual-search-input"
              type="file"
              accept="image/*"
              onChange={handleVisualSearch}
              style={{ display: 'none' }}
            />

            <span className="sbh-search-divider" aria-hidden="true" />

            <select
              aria-label="Kategori seçin"
              className="sbh-search-cat-select"
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
            >
              <option value="">Tüm Kategoriler</option>
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>

            <button type="submit" className="sbh-search-submit">
              <Search size={15} />
              <span>Seramik Ara</span>
            </button>

            {/* Live Search Suggestions */}
            {showSuggestions && searchQuery.trim().length >= 2 && searchSuggestions.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  right: 0,
                  background: '#FFFFFF',
                  border: '1px solid var(--sbh-border)',
                  borderRadius: '12px',
                  boxShadow: '0 18px 40px rgba(15, 23, 42, 0.14)',
                  zIndex: 80,
                  maxHeight: '320px',
                  overflowY: 'auto'
                }}
                role="listbox"
              >
                {searchSuggestions.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setShowSuggestions?.(false);
                      handleProductCardClick?.(item);
                    }}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid var(--sbh-border)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <img
                      src={item.imageUrl || getMatchingFallbackTexture(item)}
                      alt={item.name}
                      style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--sbh-text)' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--sbh-muted)' }}>
                        {item.brand?.name} · {item.width}×{item.height} cm · {item.finish}
                      </div>
                    </div>
                    <ArrowUpRight size={14} color="#64748B" />
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Texture Chip Row */}
          <div className="sbh-chips-row">
            {HERO_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                className={`sbh-chip ${isChipActive(chip) ? 'active' : ''}`}
                onClick={() => toggleChip(chip)}
              >
                <img src={chip.thumb} alt="" className="sbh-chip-thumb" aria-hidden="true" />
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
