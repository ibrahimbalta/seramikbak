'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';

const SIZES = ['60x120', '60x60', '80x80', '120x120', '30x60', '30x90', '20x120'];
const FINISHES = ['Mat', 'Parlak', 'Lapatto'];
const AREAS = ['Banyo', 'Mutfak', 'Salon', 'Dış Mekân', 'Duvar', 'Zemin'];
const SWATCHES = [
  { name: 'Beyaz', hex: '#F9F8F6' },
  { name: 'Bej', hex: '#D8C7B2' },
  { name: 'Krem', hex: '#EFE5D6' },
  { name: 'Gri', hex: '#9A9792' },
  { name: 'Antrasit', hex: '#3B3936' },
  { name: 'Kahverengi', hex: '#7C5D43' }
];

export default function HomeFinder({
  selectedSize = '',
  setSelectedSize,
  selectedColor = '',
  setSelectedColor,
  selectedFinish = '',
  setSelectedFinish,
  selectedArea = '',
  setSelectedArea,
  onScrollToCatalog
}) {
  return (
    <section className="sbh-section" style={{ paddingTop: '12px', paddingBottom: '20px' }} aria-label="Hızlı seramik bulucu">
      <div className="sbh-container">
        <div className="sbh-finder-panel">
          {/* Left Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '1.45rem',
                fontWeight: 700,
                lineHeight: 1.2,
                color: 'var(--sbh-text)',
                margin: 0
              }}
            >
              Doğru Seramiği Bulmak
              <br />
              Artık Çok Kolay
            </h2>
            <p style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'var(--sbh-muted)', margin: 0 }}>
              Gelişmiş filtreler ile aradığınız seramiği kolayca bulun, karşılaştırın.
            </p>
            <div style={{ marginTop: '6px' }}>
              <button
                type="button"
                className="sbh-btn-bronze"
                onClick={() => onScrollToCatalog?.()}
              >
                <span>Şimdi Keşfet</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Middle Interactive Filter Card */}
          <div className="sbh-finder-card">
            <div>
              <label className="sbh-field-label" htmlFor="sbh-finder-size">Ölçü</label>
              <select
                id="sbh-finder-size"
                className="sbh-select"
                value={selectedSize}
                onChange={(e) => setSelectedSize?.(e.target.value)}
              >
                <option value="">Tüm Ölçüler</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s} cm</option>
                ))}
              </select>
            </div>

            <div>
              <span className="sbh-field-label">Renk</span>
              <div className="sbh-swatch-row">
                {SWATCHES.map((sw) => {
                  const active = selectedColor === sw.name;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      className={`sbh-swatch ${active ? 'active' : ''}`}
                      style={{ backgroundColor: sw.hex }}
                      onClick={() => setSelectedColor?.(active ? '' : sw.name)}
                      title={sw.name}
                      aria-label={sw.name}
                      aria-pressed={active}
                    />
                  );
                })}
              </div>
            </div>

            <div>
              <label className="sbh-field-label" htmlFor="sbh-finder-finish">Yüzey</label>
              <select
                id="sbh-finder-finish"
                className="sbh-select"
                value={selectedFinish}
                onChange={(e) => setSelectedFinish?.(e.target.value)}
              >
                <option value="">Parlak / Mat</option>
                {FINISHES.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="sbh-field-label" htmlFor="sbh-finder-area">Kullanım Alanı</label>
              <select
                id="sbh-finder-area"
                className="sbh-select"
                value={selectedArea}
                onChange={(e) => setSelectedArea?.(e.target.value)}
              >
                <option value="">Tüm Alanlar</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Tile Sample Image + Checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <img
              src="/hero/wide_store_showroom.jpg"
              alt="Seramik showroom malzeme seçkisi"
              loading="lazy"
              style={{
                width: '100%',
                height: '150px',
                objectFit: 'cover',
                borderRadius: '10px',
                border: '1px solid var(--sbh-border)'
              }}
            />
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                'Ürünleri karşılaştırın',
                'Teklif alın',
                'Projelerinize uygun çözümleri bulun'
              ].map((text) => (
                <li
                  key={text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--sbh-text)'
                  }}
                >
                  <CheckCircle2 size={17} color="#B58B35" style={{ flexShrink: 0 }} />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
