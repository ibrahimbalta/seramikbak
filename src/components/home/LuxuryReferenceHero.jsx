'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
  Box,
  Play,
  RotateCw,
  ArrowRight,
  Gem,
  Image as ImageIcon,
  Tag,
  Store,
  Loader2,
  Camera
} from 'lucide-react';
import { getMatchingFallbackTexture } from '@/utils/imageTextureUtils';
import styles from './LuxuryReferenceHero.module.css';

const POPULAR_SWATCHES = [
  { label: 'Bej', type: 'color', value: 'Bej', bg: 'radial-gradient(circle at 35% 30%, #efe4d2, #d6c2a5)' },
  { label: 'Gri', type: 'color', value: 'Gri', bg: 'radial-gradient(circle at 35% 30%, #b5b8bc, #8b9097)' },
  { label: 'Antrasit', type: 'color', value: 'Antrasit', bg: 'radial-gradient(circle at 35% 30%, #4b5058, #272b30)' },
  { label: 'Mermer', type: 'style', value: 'Mermer', bg: 'url(/textures/calacatta_gold.jpg)' },
  { label: 'Ahşap', type: 'style', value: 'Ahşap', bg: 'url(/textures/natural_oak.jpg)' },
  { label: 'Beyaz', type: 'color', value: 'Beyaz', bg: 'radial-gradient(circle at 35% 30%, #ffffff, #e5e7eb)' },
  { label: 'Siyah', type: 'color', value: 'Siyah', bg: 'radial-gradient(circle at 35% 30%, #2f333a, #111317)' },
  { label: 'Yeşil', type: 'color', value: 'Yeşil', bg: 'radial-gradient(circle at 35% 30%, #9ab08e, #6f8665)' },
  { label: 'Mavi', type: 'color', value: 'Mavi', bg: 'radial-gradient(circle at 35% 30%, #6d92c4, #41679c)' },
  { label: 'Krem', type: 'color', value: 'Krem', bg: 'radial-gradient(circle at 35% 30%, #f6efe2, #e5d8c2)' }
];

const VITRIN_LABELS = [
  'En Çok Tercih Edilen',
  'Yeni Koleksiyon',
  'Fırsat Ürünleri',
  'Modern Mekânlar',
  'Premium Seçim'
];

export default function LuxuryReferenceHero({
  visibleVitrinCards = [],
  displayVitrinItems = [],
  vitrinIndex = 0,
  setVitrinIndex,
  handleVitrinItemClick,
  brands = [],
  selectedBrand,
  setSelectedBrand,
  selectedStyle,
  setSelectedStyle,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  searchQuery,
  setSearchQuery,
  searchSuggestions = [],
  showSuggestions = false,
  setShowSuggestions,
  handleProductCardClick,
  handleVisualSearch,
  visualSearchLoading = false,
  weeklyProducts = [],
  products = [],
  setActiveTab,
  setShowHowItWorksModal,
  onScrollToCatalog
}) {
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const spotlightPool = (weeklyProducts.length > 0 ? weeklyProducts : products).slice(0, 4);
  const activeSpotlight = spotlightPool[spotlightIdx % Math.max(1, spotlightPool.length)] || null;

  const triggerCatalogScroll = () => {
    setShowSuggestions?.(false);
    setTimeout(() => onScrollToCatalog?.(), 60);
  };

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault();
    triggerCatalogScroll();
  };

  const handleSwatchClick = (sw) => {
    setSearchQuery('');
    if (sw.type === 'style') {
      setSelectedColor('');
      setSelectedStyle(selectedStyle === sw.value ? '' : sw.value);
    } else {
      setSelectedStyle('');
      setSelectedColor(selectedColor === sw.value ? '' : sw.value);
    }
    triggerCatalogScroll();
  };

  return (
    <div className={styles.wrapper}>
      {/* 1. TOP 5-CARD VITRIN CAROUSEL */}
      {visibleVitrinCards.length > 0 && (
        <section className={styles.vitrinBand} aria-label="Öne çıkan koleksiyonlar">
          <div className={styles.inner}>
            <div className={styles.vitrinWrap}>
              <button
                type="button"
                className={styles.vitrinArrow}
                onClick={() =>
                  setVitrinIndex((prev) =>
                    prev === 0 ? Math.max(0, displayVitrinItems.length - 1) : prev - 1
                  )
                }
                aria-label="Önceki"
              >
                <ChevronLeft size={16} />
              </button>

              <div className={styles.vitrinGrid}>
                {visibleVitrinCards.slice(0, 5).map((item, idx) => {
                  const fallbackBg = item.product
                    ? getMatchingFallbackTexture(item.product)
                    : '/hero/wide_luxury_bathroom.jpg';
                  return (
                    <button
                      key={`ref-vitrin-${item.code || item.id}-${idx}`}
                      type="button"
                      className={styles.vitrinCard}
                      style={{ backgroundImage: `url(${item.img || fallbackBg}), url(${fallbackBg})` }}
                      onClick={() => handleVitrinItemClick(item)}
                    >
                      <div className={styles.vitrinShade} />
                      <span className={styles.vitrinBadge}>
                        {item.badge || VITRIN_LABELS[idx % VITRIN_LABELS.length]}
                      </span>
                      <div className={styles.vitrinBottom}>
                        <div className={styles.vitrinText}>
                          <span className={styles.vitrinTitle}>{item.brand || 'SeramikBak'}</span>
                          <span className={styles.vitrinSub}>{item.name}</span>
                        </div>
                        <span className={styles.vitrinGo} aria-hidden="true">
                          <ChevronRight size={13} />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={styles.vitrinArrow}
                onClick={() =>
                  setVitrinIndex((prev) => (prev + 1) % Math.max(1, displayVitrinItems.length))
                }
                aria-label="Sonraki"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 3. LUMINOUS ARCHITECTURAL HERO */}
      <section
        className={styles.heroSection}
        style={{ backgroundImage: 'url(/hero/wide_luxury_bathroom.jpg)' }}
      >
        <div className={styles.heroLightFade} />

        <div className={styles.heroContentWrap}>
          {/* Left Copy */}
          <div className={styles.heroLeft}>
            <Link href="/mekanimda-gor" className={styles.aiPill}>
              <Sparkles size={13} color="#b58438" />
              <span>Generative AI ile Mekân Yenileme</span>
            </Link>

            <h1 className={styles.heroTitle}>
              Hayalinizdeki Mekân,
              <span className={styles.heroTitleGold}>Doğru Seramikle Başlar.</span>
            </h1>

            <p className={styles.heroSub}>
              Modern ve ilham verici tasarımlar arasından seçim yapın, mekânınızı 3D olarak
              görselleştirin ve hemen teklif alın.
            </p>

            <div className={styles.heroButtons}>
              <button
                type="button"
                className={styles.heroBtnPrimary}
                onClick={() => {
                  setActiveTab('studio');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <Box size={16} />
                <span>3D Görselleştir Başla</span>
                <ArrowRight size={15} />
              </button>

              <button
                type="button"
                className={styles.heroBtnSecondary}
                onClick={() => setShowHowItWorksModal(true)}
              >
                <Play size={14} />
                <span>Nasıl Kullanılır?</span>
              </button>
            </div>
          </div>

          {/* Right Floating Spotlight Card */}
          {activeSpotlight && (
            <div className={styles.heroRight}>
              <div className={styles.spotlightCard}>
                <div className={styles.spotlightImgWrap}>
                  <img
                    src={activeSpotlight.imageUrl || getMatchingFallbackTexture(activeSpotlight)}
                    alt={activeSpotlight.name}
                    className={styles.spotlightImg}
                  />
                  <button
                    type="button"
                    className={styles.spotlightRotate}
                    title="Sonraki ürünü göster"
                    onClick={() => setSpotlightIdx((prev) => (prev + 1) % spotlightPool.length)}
                  >
                    <RotateCw size={13} />
                  </button>
                </div>
                <div className={styles.spotlightBody}>
                  <span className={styles.spotlightBrand}>
                    {activeSpotlight.brand?.name || 'SeramikBak'}
                  </span>
                  <span className={styles.spotlightName}>
                    {activeSpotlight.name} • {activeSpotlight.width}×{activeSpotlight.height}
                  </span>
                  <button
                    type="button"
                    className={styles.spotlightBtn}
                    onClick={() => handleProductCardClick(activeSpotlight)}
                  >
                    <span>Ürünü İncele</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>

              {spotlightPool.length > 1 && (
                <div className={styles.spotlightDots}>
                  {spotlightPool.map((p, idx) => (
                    <button
                      key={p.id || idx}
                      type="button"
                      aria-label={`Öne çıkan ürün ${idx + 1}`}
                      className={`${styles.spotlightDot} ${
                        idx === spotlightIdx % spotlightPool.length ? styles.spotlightDotActive : ''
                      }`}
                      onClick={() => setSpotlightIdx(idx)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Floating White Search Pill */}
        <div className={styles.heroSearchArea} id="smart-search-section">
          <form onSubmit={handleHeroSearchSubmit} className={styles.heroSearchForm}>
            <Search size={18} color="#4b5563" style={{ flexShrink: 0 }} />
            <input
              type="text"
              className={styles.heroSearchInput}
              placeholder="Aradığınız seramik, marka veya model..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions?.(true);
              }}
              onFocus={() => setShowSuggestions?.(true)}
            />

            <span className={styles.heroSearchDivider} aria-hidden="true" />

            <label
              htmlFor="clean-hero-visual-search-input"
              className={styles.heroCompareBtn}
              title="Fotoğraftan Seramik Bul"
            >
              <Camera size={16} color="#b58438" />
              <span>Fotoğrafla Ara</span>
            </label>
            <input
              type="file"
              id="clean-hero-visual-search-input"
              accept="image/*"
              onChange={handleVisualSearch}
              style={{ display: 'none' }}
            />

            <button type="submit" className={styles.heroSubmitBtn} disabled={visualSearchLoading}>
              {visualSearchLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  <span>Ara</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>

            {showSuggestions && searchSuggestions.length > 0 && (
              <div className={styles.suggestionsBox}>
                {searchSuggestions.map((p) => (
                  <div
                    key={p.id}
                    className={styles.suggestionRow}
                    onClick={() => {
                      setSearchQuery(p.name);
                      setShowSuggestions?.(false);
                      handleProductCardClick(p);
                    }}
                  >
                    <img
                      src={p.imageUrl || '/textures/calacatta_gold.jpg'}
                      alt={p.name}
                      style={{
                        width: 40,
                        height: 40,
                        objectFit: 'cover',
                        borderRadius: 8,
                        border: '1px solid #e5e7eb'
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#111827' }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#6b7280' }}>
                        {p.brand?.name} • {p.code} • {p.width}×{p.height} cm
                      </div>
                    </div>
                    <span style={{ color: '#b58438', fontWeight: 700 }}>↗</span>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* 4. 5 WHITE QUICK-ACTION CARDS */}
      <section className={styles.quickCardsBand} id="quick-discovery-section">
        <div className={styles.inner}>
          <div className={styles.quickCardsGrid}>
            <button type="button" className={styles.quickCard} onClick={triggerCatalogScroll}>
              <span className={styles.quickCardIcon}>
                <Gem size={19} />
              </span>
              <span className={styles.quickCardText}>
                <span className={styles.quickCardTitle}>Seramik Kataloğu</span>
                <span className={styles.quickCardSub}>10.000+ Ürün</span>
              </span>
              <span className={styles.quickCardArrow}>
                <ChevronRight size={13} />
              </span>
            </button>

            <button
              type="button"
              className={styles.quickCard}
              onClick={() => {
                setActiveTab('studio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className={styles.quickCardIcon}>
                <Box size={19} />
              </span>
              <span className={styles.quickCardText}>
                <span className={styles.quickCardTitle}>3D Tasarım</span>
                <span className={styles.quickCardSub}>Mekânınızı Tasarlayın</span>
              </span>
              <span className={styles.quickCardArrow}>
                <ChevronRight size={13} />
              </span>
            </button>

            <button
              type="button"
              className={styles.quickCard}
              onClick={() => document.getElementById('clean-hero-visual-search-input')?.click()}
            >
              <span className={styles.quickCardIcon}>
                <ImageIcon size={19} />
              </span>
              <span className={styles.quickCardText}>
                <span className={styles.quickCardTitle}>Fotoğrafla Ara</span>
                <span className={styles.quickCardSub}>Görselden Ürün Bulun</span>
              </span>
              <span className={styles.quickCardArrow}>
                <ChevronRight size={13} />
              </span>
            </button>

            <Link href="/outlet" className={styles.quickCard}>
              <span className={styles.quickCardIcon}>
                <Tag size={19} />
              </span>
              <span className={styles.quickCardText}>
                <span className={styles.quickCardTitle}>Fırsat Ürünleri</span>
                <span className={styles.quickCardSub}>Avantajlı Fiyatlar</span>
              </span>
              <span className={styles.quickCardArrow}>
                <ChevronRight size={13} />
              </span>
            </Link>

            <button
              type="button"
              className={styles.quickCard}
              onClick={() => {
                setActiveTab('dealers');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className={styles.quickCardIcon}>
                <Store size={19} />
              </span>
              <span className={styles.quickCardText}>
                <span className={styles.quickCardTitle}>Bayi Ağı</span>
                <span className={styles.quickCardSub}>Size En Yakın Bayi</span>
              </span>
              <span className={styles.quickCardArrow}>
                <ChevronRight size={13} />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. POPÜLER RENKLER SWATCH BAR */}
      <section className={styles.colorsBand} aria-label="Popüler renkler">
        <div className={styles.inner}>
          <div className={styles.colorsRow}>
            <div className={styles.colorsTopRow}>
              <div className={styles.colorsHeader}>
                <h2 className={styles.colorsTitle}>Popüler Renkler</h2>
                <p className={styles.colorsSub}>Mekânınıza en çok yakışan renkler</p>
              </div>
              <button
                type="button"
                className={`${styles.allColorsBtn} ${styles.allColorsBtnMobile}`}
                onClick={() => {
                  setSelectedColor('');
                  setSelectedStyle('');
                  triggerCatalogScroll();
                }}
              >
                <span>Tümü</span>
                <ChevronRight size={13} />
              </button>
            </div>

            <div className={styles.swatchesList}>
              {POPULAR_SWATCHES.map((sw) => {
                const isActive =
                  (sw.type === 'color' && selectedColor === sw.value) ||
                  (sw.type === 'style' && selectedStyle === sw.value);
                return (
                  <button
                    key={sw.label}
                    type="button"
                    className={`${styles.swatchBtn} ${isActive ? styles.swatchBtnActive : ''}`}
                    onClick={() => handleSwatchClick(sw)}
                  >
                    <span
                      className={styles.swatchCircle}
                      style={{ background: sw.bg, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    />
                    <span className={styles.swatchLabel}>{sw.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`${styles.allColorsBtn} ${styles.allColorsBtnDesktop}`}
              onClick={() => {
                setSelectedColor('');
                setSelectedStyle('');
                triggerCatalogScroll();
              }}
            >
              <span>Tüm Renkler</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
