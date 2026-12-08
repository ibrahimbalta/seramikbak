import Link from 'next/link';

/**
 * Compact legal notice shown on product / brand pages:
 * independent-platform statement + link to the rights-infringement (takedown) form.
 */
export default function BrandDisclaimer({ brandName, productName, style }) {
  const subject = [brandName, productName].filter(Boolean).join(' – ');
  const href = subject
    ? `/yasal/hak-ihlali-bildirimi?konu=${encodeURIComponent(subject)}`
    : '/yasal/hak-ihlali-bildirimi';

  return (
    <aside
      role="note"
      aria-label="Marka ve bağımsızlık bildirimi"
      style={{
        maxWidth: '1200px',
        margin: '32px auto 24px',
        padding: '14px 18px',
        borderRadius: '12px',
        border: '1px solid rgba(15, 23, 42, 0.08)',
        background: 'rgba(248, 250, 252, 0.9)',
        color: '#64748b',
        fontSize: '0.78rem',
        lineHeight: 1.6,
        ...style,
      }}
    >
      <strong style={{ color: '#475569' }}>Bağımsız platform bildirimi:</strong>{' '}
      {brandName ? <>{brandName} markası, </> : 'Marka adları, '}
      logolar, ürün adları ve görseller ilgili hak sahiplerine aittir. SeramikBak bu markanın resmî
      bayisi, distribütörü veya temsilcisi değildir; bilgiler yalnızca tanıtım ve karşılaştırma amacıyla
      sunulur. Fiyat ve stok bilgileri değişkenlik gösterebilir, satın almadan önce satıcıyla teyit
      ediniz. Hak sahibiyseniz ve içeriğin kaldırılmasını veya düzeltilmesini istiyorsanız{' '}
      <Link href={href} style={{ color: '#b38e47', fontWeight: 700, textDecoration: 'underline' }}>
        hak ihlali bildirimi
      </Link>{' '}
      yapabilirsiniz.
    </aside>
  );
}
