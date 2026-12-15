'use client';

import { useState, useEffect, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { TURKEY_CITIES } from '@/lib/turkeyCities';

export default function HomeDealerFinder({
  userLocationName = 'İstanbul',
  onOpenDealers
}) {
  const cleanInitialCity = (userLocationName || 'İstanbul')
    .replace(/\s*\(.*?\)\s*/g, '')
    .replace(' Merkez', '')
    .trim();

  const [selectedCity, setSelectedCity] = useState(
    TURKEY_CITIES.some((c) => c.name === cleanInitialCity) ? cleanInitialCity : 'İstanbul'
  );
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchDealers = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCity) params.set('city', selectedCity);
        const res = await fetch(`/api/dealers?${params.toString()}`);
        if (!res.ok) throw new Error('Dealers fetch failed');
        const data = await res.json();
        if (!cancelled) {
          setDealers(Array.isArray(data) ? data : []);
          setSelectedDistrict('');
        }
      } catch {
        if (!cancelled) setDealers([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchDealers();
    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  const districts = useMemo(() => {
    const set = new Set();
    dealers.forEach((d) => {
      if (d.district && d.district.trim()) set.add(d.district.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'tr'));
  }, [dealers]);

  const matchedCount = useMemo(() => {
    if (!selectedDistrict) return dealers.length;
    return dealers.filter((d) => d.district?.trim() === selectedDistrict).length;
  }, [dealers, selectedDistrict]);

  return (
    <section className="sbh-section" style={{ paddingTop: '12px', paddingBottom: '20px' }} aria-label="Size en yakın yetkili bayi">
      <div className="sbh-container">
        <div className="sbh-dealer-panel">
          {/* Left Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-title)',
                fontSize: '1.4rem',
                fontWeight: 700,
                lineHeight: 1.2,
                color: 'var(--sbh-text)',
                margin: 0
              }}
            >
              Size En Yakın
              <br />
              Yetkili Bayiyi Bulun
            </h2>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--sbh-muted)', margin: 0 }}>
              Bulunduğunuz şehir veya ilçe için en yakın bayilere ulaşın.
            </p>
            <div style={{ marginTop: '6px' }}>
              <button
                type="button"
                className="sbh-btn-bronze"
                onClick={() => onOpenDealers?.(selectedCity || 'İstanbul')}
              >
                <span>Bayi Bul</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Middle Map Illustration */}
          <div className="sbh-dealer-map-wrap" style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/home/turkey_map.png"
              alt="Türkiye yetkili seramik bayi haritası"
              loading="lazy"
              className="sbh-dealer-map"
            />
          </div>

          {/* Right City/District Selects */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <select
              aria-label="İl Seçin"
              className="sbh-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="">Tüm Türkiye</option>
              {TURKEY_CITIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>

            <select
              aria-label="İlçe Seçin"
              className="sbh-select"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              disabled={districts.length === 0}
            >
              <option value="">
                {districts.length > 0 ? 'İlçe Seçin (Tümü)' : 'İlçe Seçin'}
              </option>
              {districts.map((dist) => (
                <option key={dist} value={dist}>{dist}</option>
              ))}
            </select>

            <span style={{ fontSize: '0.76rem', color: 'var(--sbh-muted)', fontWeight: 500 }}>
              {loading ? 'Bayiler kontrol ediliyor...' : `${matchedCount} yetkili bayi bulundu`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
