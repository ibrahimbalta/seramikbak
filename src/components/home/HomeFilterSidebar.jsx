'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  SlidersHorizontal,
  MapPin,
  Navigation,
  Sparkles,
  ChevronDown,
  Search,
  Check,
  RotateCcw,
  Loader2
} from 'lucide-react';
import { TURKEY_CITIES } from '@/lib/turkeyCities';

const TEXTURE_CATEGORIES = [
  { label: 'Mermer', value: 'Mermer', img: '/textures/calacatta_gold.jpg' },
  { label: 'Ahşap', value: 'Ahşap', img: '/textures/natural_oak.jpg' },
  { label: 'Beton', value: 'Beton', img: '/textures/loft_beton.jpg' },
  { label: 'Taş', value: 'Taş', img: '/textures/travertino_classico.jpg' }
];

const COLOR_SWATCHES = [
  { label: 'Beyaz', hex: '#F8FAFC', border: '#CBD5E1' },
  { label: 'Bej', hex: '#D8C7B2', border: '#C2AE95' },
  { label: 'Krem', hex: '#F2E8D8', border: '#DDD0BC' },
  { label: 'Gri', hex: '#94A3B8', border: '#64748B' },
  { label: 'Antrasit', hex: '#334155', border: '#1E293B' },
  { label: 'Siyah', hex: '#0F172A', border: '#0F172A' },
  { label: 'Kahverengi', hex: '#7C5A3B', border: '#61452C' },
  { label: 'Yeşil', hex: '#6F8665', border: '#556B4C' }
];

const FALLBACK_SIZES = [
  { size: '60x120', count: 0 },
  { size: '60x60', count: 0 },
  { size: '30x60', count: 0 },
  { size: '30x90', count: 0 },
  { size: '80x80', count: 0 },
  { size: '20x120', count: 0 },
  { size: '20x20', count: 0 },
  { size: '120x120', count: 0 },
  { size: '40x120', count: 0 },
  { size: '45x45', count: 0 },
  { size: '120x280', count: 0 },
  { size: '120x240', count: 0 }
];
const FINISHES = ['Mat', 'Parlak', 'Lapatto', 'Rölyefli'];
const AREAS = ['Banyo', 'Mutfak', 'Salon', 'Dış Mekân', 'Duvar', 'Zemin'];

export default function HomeFilterSidebar({
  brands = [],
  userLocationName = 'İstanbul',
  handleLocationChange,
  detectUserLocation,
  isLocating = false,
  selectedBrand = '',
  setSelectedBrand,
  selectedStyle = '',
  setSelectedStyle,
  selectedColor = '',
  setSelectedColor,
  selectedSize = '',
  setSelectedSize,
  selectedFinish = '',
  setSelectedFinish,
  selectedArea = '',
  setSelectedArea,
  selectedIsPremium = '',
  setSelectedIsPremium,
  selectedRectified = '',
  setSelectedRectified,
  selectedFrost = '',
  setSelectedFrost,
  selectedSlipResistance = '',
  setSelectedSlipResistance,
  activeFilterCount = 0,
  onClearAllFilters
}) {
  const [brandSearch, setBrandSearch] = useState('');
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [availableSizes, setAvailableSizes] = useState(FALLBACK_SIZES);
  const [sizeSearch, setSizeSearch] = useState('');
  const [showAllSizes, setShowAllSizes] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/products/sizes')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.success && Array.isArray(data.sizes) && data.sizes.length > 0) {
          setAvailableSizes(data.sizes);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  const [openGroups, setOpenGroups] = useState({
    categories: true,
    brands: true,
    colors: true,
    sizes: true,
    finish: false,
    tech: false,
    area: false
  });

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const cleanCity = (userLocationName || 'İstanbul')
    .replace(/\s*\(.*?\)\s*/g, '')
    .replace(' Merkez', '')
    .trim();

  const filteredBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter((b) => b.name.toLowerCase().includes(q));
  }, [brands, brandSearch]);

  const visibleBrands =
    brandSearch.trim() || showAllBrands ? filteredBrands : filteredBrands.slice(0, 6);

  const filteredSizes = useMemo(() => {
    const raw = sizeSearch.trim().toLowerCase();
    if (!raw) return availableSizes;
    const normalized = raw.replace(/[×*]/g, 'x').replace(/\s+/g, 'x').replace(/,/g, '.');
    return availableSizes.filter((item) => {
      const s = item.size.toLowerCase();
      return s.includes(normalized) || s.includes(raw);
    });
  }, [availableSizes, sizeSearch]);

  const visibleSizes = useMemo(() => {
    if (sizeSearch.trim() || showAllSizes) return filteredSizes;
    const top = filteredSizes.slice(0, 12);
    if (selectedSize && !top.some((s) => s.size === selectedSize)) {
      const matched = filteredSizes.find((s) => s.size === selectedSize);
      if (matched) return [matched, ...top.slice(0, 11)];
    }
    return top;
  }, [filteredSizes, sizeSearch, showAllSizes, selectedSize]);

  return (
    <aside className="sbh-sidebar desktop-sidebar" aria-label="Katalog Filtreleri">
      {/* 1. Executive Dark Navy Header Band */}
      <div className="sbh-sidebar-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="sbh-sidebar-head-icon">
            <SlidersHorizontal size={14} />
          </span>
          <span className="sbh-sidebar-head-title">Filtreler</span>
          {activeFilterCount > 0 && (
            <span className="sbh-sidebar-count">{activeFilterCount}</span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            className="sbh-sidebar-reset"
            onClick={onClearAllFilters}
          >
            <RotateCcw size={12} />
            <span>Temizle</span>
          </button>
        )}
      </div>

      <div className="sbh-sidebar-body">
        {/* 2. Clean Location & GPS Card */}
        <div className="sbh-sidebar-loc">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.73rem', fontWeight: 700, color: '#0F172A' }}>
              <MapPin size={13} color="#B58B35" />
              Teslimat Şehri
            </span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#B58B35', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {cleanCity || 'İstanbul'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <select
              aria-label="Teslimat şehri seçin"
              className="sbh-sidebar-select"
              value={TURKEY_CITIES.some((c) => c.name === cleanCity) ? cleanCity : 'İstanbul'}
              onChange={(e) => {
                const cityObj = TURKEY_CITIES.find((c) => c.name === e.target.value);
                if (cityObj) handleLocationChange?.(cityObj.name, cityObj.lat, cityObj.lng);
              }}
            >
              {TURKEY_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="sbh-sidebar-gps"
              onClick={detectUserLocation}
              disabled={isLocating}
              title="Konumumu Otomatik Bul"
            >
              {isLocating ? <Loader2 size={13} className="animate-spin" /> : <Navigation size={13} />}
              <span>GPS</span>
            </button>
          </div>
        </div>

        {/* 3. Premium Selection Switch */}
        <button
          type="button"
          className={`sbh-sidebar-premium ${selectedIsPremium === 'true' ? 'active' : ''}`}
          onClick={() => setSelectedIsPremium?.(selectedIsPremium === 'true' ? '' : 'true')}
          aria-pressed={selectedIsPremium === 'true'}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', textAlign: 'left' }}>
            <span className="sbh-sidebar-premium-icon">
              <Sparkles size={14} />
            </span>
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0F172A', lineHeight: 1.2 }}>
                Premium Seçim
              </div>
              <div style={{ fontSize: '0.68rem', color: '#64748B', marginTop: '1px' }}>
                Mimari &amp; özel seriler
              </div>
            </div>
          </div>
          <span className={`sbh-switch ${selectedIsPremium === 'true' ? 'on' : ''}`}>
            <span className="sbh-switch-knob" />
          </span>
        </button>

        {/* 4. Visual Texture Categories */}
        <div className="sbh-sidebar-group">
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('categories')}>
            <span>DOKU &amp; KATEGORİ</span>
            <ChevronDown size={14} style={{ transform: openGroups.categories ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.categories && (
            <div className="sbh-tex-grid">
              {TEXTURE_CATEGORIES.map((cat) => {
                const active = selectedStyle === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    className={`sbh-tex-card ${active ? 'active' : ''}`}
                    onClick={() => setSelectedStyle?.(active ? '' : cat.value)}
                    aria-pressed={active}
                  >
                    <img src={cat.img} alt={cat.label} loading="lazy" />
                    <span className="sbh-tex-shade" aria-hidden="true" />
                    <span className="sbh-tex-label">{cat.label}</span>
                    {active && (
                      <span className="sbh-tex-check">
                        <Check size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 5. Compact Searchable Brand Picker */}
        <div className="sbh-sidebar-group">
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('brands')}>
            <span>MARKALAR ({brands.length})</span>
            <ChevronDown size={14} style={{ transform: openGroups.brands ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.brands && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="sbh-mini-search">
                <Search size={13} color="#64748B" />
                <input
                  type="text"
                  placeholder="Marka ara..."
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  aria-label="Marka ara"
                />
              </div>

              <div className="sbh-brand-list">
                {visibleBrands.map((b) => {
                  const active = selectedBrand === b.id || selectedBrand === b.name;
                  const count = b._count?.products;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      className={`sbh-brand-row ${active ? 'active' : ''}`}
                      onClick={() => setSelectedBrand?.(active ? '' : b.id)}
                      aria-pressed={active}
                    >
                      <span className="sbh-brand-row-left">
                        <span className={`sbh-brand-check ${active ? 'on' : ''}`}>
                          {active && <Check size={10} strokeWidth={3} />}
                        </span>
                        <span className="sbh-brand-row-name">{b.name}</span>
                      </span>
                      {typeof count === 'number' && count > 0 && (
                        <span className="sbh-brand-row-count">{count}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {!brandSearch.trim() && filteredBrands.length > 6 && (
                <button
                  type="button"
                  className="sbh-expand-link"
                  onClick={() => setShowAllBrands((v) => !v)}
                >
                  {showAllBrands
                    ? 'Daha Az Göster'
                    : `+${filteredBrands.length - 6} Marka Daha Gör`}
                </button>
              )}
            </div>
          )}
        </div>

        {/* 6. Architectural Circular Color Swatch Palette */}
        <div className="sbh-sidebar-group">
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('colors')}>
            <span>RENK PALETİ</span>
            <ChevronDown size={14} style={{ transform: openGroups.colors ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.colors && (
            <div className="sbh-color-palette">
              {COLOR_SWATCHES.map((c) => {
                const active = selectedColor === c.label;
                return (
                  <button
                    key={c.label}
                    type="button"
                    className={`sbh-color-item ${active ? 'active' : ''}`}
                    onClick={() => setSelectedColor?.(active ? '' : c.label)}
                    title={c.label}
                    aria-pressed={active}
                  >
                    <span
                      className="sbh-color-circle"
                      style={{ backgroundColor: c.hex, borderColor: c.border }}
                    >
                      {active && (
                        <Check
                          size={12}
                          color={c.label === 'Beyaz' || c.label === 'Krem' || c.label === 'Bej' ? '#0F172A' : '#FFFFFF'}
                        />
                      )}
                    </span>
                    <span className="sbh-color-name">{c.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 7. Sizes (All Live Product Sizes from DB) */}
        <div className="sbh-sidebar-group">
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('sizes')}>
            <span>EBAT (CM) ({availableSizes.length})</span>
            <ChevronDown size={14} style={{ transform: openGroups.sizes ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.sizes && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="sbh-mini-search">
                <Search size={13} color="#64748B" />
                <input
                  type="text"
                  placeholder="Ebat ara... (örn: 60x120)"
                  value={sizeSearch}
                  onChange={(e) => setSizeSearch(e.target.value)}
                  aria-label="Ebat ara"
                />
              </div>

              <div className={`sbh-size-grid ${showAllSizes || sizeSearch.trim() ? 'sbh-size-scroll' : ''}`}>
                {visibleSizes.map((item) => {
                  const sz = item.size;
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      className={`sbh-filter-chip sbh-size-chip ${active ? 'active' : ''}`}
                      onClick={() => setSelectedSize?.(active ? '' : sz)}
                      aria-pressed={active}
                      title={item.count > 0 ? `${sz} cm (${item.count} ürün)` : `${sz} cm`}
                    >
                      <span>{sz.replace('x', '×')}</span>
                    </button>
                  );
                })}
                {visibleSizes.length === 0 && (
                  <div style={{ gridColumn: '1 / -1', fontSize: '0.74rem', color: '#64748B', padding: '8px 4px', textAlign: 'center' }}>
                    Eşleşen ebat bulunamadı.
                  </div>
                )}
              </div>

              {!sizeSearch.trim() && filteredSizes.length > 12 && (
                <button
                  type="button"
                  className="sbh-expand-link"
                  onClick={() => setShowAllSizes((v) => !v)}
                >
                  {showAllSizes
                    ? 'Daha Az Göster'
                    : `+${filteredSizes.length - 12} Ebat Daha Gör (Tümü)`}
                </button>
              )}
            </div>
          )}
        </div>

        {/* 8. Surface Finish */}
        <div className="sbh-sidebar-group">
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('finish')}>
            <span>YÜZEY BİTİŞİ</span>
            <ChevronDown size={14} style={{ transform: openGroups.finish ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.finish && (
            <div className="sbh-brand-pills">
              {FINISHES.map((f) => {
                const active = selectedFinish === f;
                return (
                  <button
                    key={f}
                    type="button"
                    className={`sbh-filter-chip ${active ? 'active' : ''}`}
                    onClick={() => setSelectedFinish?.(active ? '' : f)}
                    aria-pressed={active}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 9. Technical Standards */}
        <div className="sbh-sidebar-group">
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('tech')}>
            <span>TEKNİK ÖZELLİKLER</span>
            <ChevronDown size={14} style={{ transform: openGroups.tech ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.tech && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button
                type="button"
                className={`sbh-filter-chip ${selectedRectified === 'true' ? 'active' : ''}`}
                style={{ justifyContent: 'space-between' }}
                onClick={() => setSelectedRectified?.(selectedRectified === 'true' ? '' : 'true')}
              >
                <span>Rektifiyeli Kenar</span>
                {selectedRectified === 'true' && <Check size={12} />}
              </button>
              <button
                type="button"
                className={`sbh-filter-chip ${selectedFrost === 'true' ? 'active' : ''}`}
                style={{ justifyContent: 'space-between' }}
                onClick={() => setSelectedFrost?.(selectedFrost === 'true' ? '' : 'true')}
              >
                <span>Dona Dayanıklı</span>
                {selectedFrost === 'true' && <Check size={12} />}
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginTop: '2px' }}>
                {['R9', 'R10', 'R11'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`sbh-filter-chip ${selectedSlipResistance === r ? 'active' : ''}`}
                    onClick={() => setSelectedSlipResistance?.(selectedSlipResistance === r ? '' : r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 10. Usage Area */}
        <div className="sbh-sidebar-group" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <button type="button" className="sbh-group-trigger" onClick={() => toggleGroup('area')}>
            <span>MEKÂN TİPİ</span>
            <ChevronDown size={14} style={{ transform: openGroups.area ? 'rotate(180deg)' : 'none', transition: 'transform 0.18s' }} />
          </button>

          {openGroups.area && (
            <div className="sbh-brand-pills">
              {AREAS.map((a) => {
                const active = selectedArea === a;
                return (
                  <button
                    key={a}
                    type="button"
                    className={`sbh-filter-chip ${active ? 'active' : ''}`}
                    onClick={() => setSelectedArea?.(active ? '' : a)}
                    aria-pressed={active}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
