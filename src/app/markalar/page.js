import Link from 'next/link';
import prisma from '@/lib/prisma';
import { resolveBrandLogo } from '@/lib/brandLogos';
import { slugify } from '@/lib/slugify';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Tüm Seramik Markaları | SeramikBak',
  description:
    'Türkiye’nin lider seramik, granit ve porselen üreticilerini keşfedin. Tüm markaların ürün kataloglarını, ebatlarını ve yetkili bayilerini inceleyin.'
};

const CUSTOM_ORDER = [
  'Çanakkale Seramik',
  'NG Kütahya Seramik',
  'VitrA',
  'Bien Seramik',
  'Yurtbay Seramik',
  'Seramiksan',
  'Ege Seramik',
  'Qua Granite',
  'Duratiles',
  'DuraTiles'
];

export default async function AllBrandsPage() {
  const brands = await prisma.brand.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      logoUrl: true,
      _count: { select: { products: true } }
    }
  });

  brands.sort((a, b) => {
    const idxA = CUSTOM_ORDER.findIndex((n) => n.toLowerCase() === a.name.toLowerCase());
    const idxB = CUSTOM_ORDER.findIndex((n) => n.toLowerCase() === b.name.toLowerCase());
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.name.localeCompare(b.name, 'tr');
  });

  const totalModels = brands.reduce((acc, b) => acc + (b._count?.products || 0), 0);

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', color: '#0F172A' }}>
      {/* Clean Sticky Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid #E2E8F0'
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            padding: '0 20px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 12px',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                background: '#F8FAFC',
                color: '#0F172A',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              <ArrowLeft size={15} />
              <span>Ana Sayfa</span>
            </Link>
            <span style={{ fontFamily: 'var(--font-title)', fontSize: '1.05rem', fontWeight: 800 }}>
              Seramik<span style={{ color: '#B58B35' }}>Bak</span>
            </span>
          </div>

          <Link
            href="/marka"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '10px',
              background: '#0F172A',
              color: '#FFFFFF',
              fontSize: '0.8rem',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            <span>Üretici Marka Portalı</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <main style={{ maxWidth: '1240px', margin: '0 auto', padding: '36px 20px 64px' }}>
        <div style={{ marginBottom: '28px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '999px',
              background: 'rgba(181, 139, 53, 0.12)',
              border: '1px solid rgba(181, 139, 53, 0.32)',
              color: '#987226',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              marginBottom: '12px'
            }}
          >
            <Layers size={13} />
            <span>
              {brands.length} ÜRETİCİ MARKA · {totalModels.toLocaleString('tr-TR')} SERAMİK MODELİ
            </span>
          </span>

          <h1
            style={{
              fontFamily: 'var(--font-title)',
              fontSize: 'clamp(1.65rem, 3vw, 2.35rem)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: '#0F172A',
              margin: '0 0 8px 0'
            }}
          >
            Tüm Seramik Markaları
          </h1>
          <p style={{ fontSize: '0.94rem', color: '#475569', margin: 0, maxWidth: '640px', lineHeight: 1.6 }}>
            Katalogda yer alan tüm seramik ve porselen üreticilerini inceleyin, koleksiyonlarına ve yetkili bayilerine doğrudan ulaşın.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: '16px'
          }}
        >
          {brands.map((brand) => {
            const { url: logoUrl, isWhite } = resolveBrandLogo(brand);
            const brandSlug = brand.slug || slugify(brand.name);
            const count = brand._count?.products || 0;

            return (
              <Link
                key={brand.id}
                href={`/marka/${brandSlug}`}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '14px',
                  padding: '22px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '18px',
                  textDecoration: 'none',
                  color: '#0F172A',
                  boxShadow: '0 2px 10px rgba(15, 23, 42, 0.03)'
                }}
              >
                <div
                  style={{
                    height: '46px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={brand.name}
                      style={{
                        maxHeight: '34px',
                        maxWidth: '156px',
                        width: 'auto',
                        objectFit: 'contain',
                        filter: isWhite ? 'invert(1) contrast(1.08)' : undefined
                      }}
                    />
                  ) : (
                    <span style={{ fontFamily: 'var(--font-title)', fontSize: '1.05rem', fontWeight: 800 }}>
                      {brand.name}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    paddingTop: '14px',
                    borderTop: '1px solid #F1F5F9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0F172A' }}>
                      {brand.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '2px' }}>
                      {count > 0 ? `${count.toLocaleString('tr-TR')} seramik modeli` : 'Kataloğu incele'}
                    </div>
                  </div>
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '8px',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      color: '#B58B35',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
