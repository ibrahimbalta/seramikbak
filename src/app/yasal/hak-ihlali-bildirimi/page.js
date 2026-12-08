'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import BackToHomeButton from '@/components/BackToHomeButton';

const RIGHT_TYPES = [
  'Telif hakkı (ürün fotoğrafı, görsel, katalog, metin)',
  'Marka hakkı (logo, marka adı)',
  'Yanlış veya güncel olmayan ürün / fiyat bilgisi',
  'Veritabanı hakkı / toplu içerik kullanımı',
  'Diğer',
];

const REQUESTS = ['İçeriğin kaldırılması', 'İçeriğin düzeltilmesi', 'Kaynak / atıf eklenmesi', 'Resmî iş birliği görüşmesi'];

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid #e2e8f0',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  background: '#fff',
  color: '#0f172a',
  boxSizing: 'border-box',
};

const labelStyle = { display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '6px' };

function TakedownForm() {
  const searchParams = useSearchParams();
  const initialSubject = (searchParams.get('konu') || '').slice(0, 200);

  const [form, setForm] = useState({
    name: '',
    company: '',
    role: 'Hak sahibi',
    email: '',
    phone: '',
    rightType: RIGHT_TYPES[0],
    request: REQUESTS[0],
    urls: '',
    subject: initialSubject,
    description: '',
    goodFaith: false,
    accuracy: false,
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.goodFaith || !form.accuracy) {
      setStatus({ state: 'error', message: 'Lütfen iki beyan kutusunu da onaylayın.' });
      return;
    }
    if (!form.urls.trim()) {
      setStatus({ state: 'error', message: 'Lütfen ilgili sayfa bağlantılarını (URL) girin.' });
      return;
    }

    const message = [
      `Talep türü: ${form.request}`,
      `Hak türü: ${form.rightType}`,
      `Bildiren sıfatı: ${form.role}`,
      `Şirket / Hak sahibi: ${form.company || '-'}`,
      `İlgili içerik: ${form.subject || '-'}`,
      '',
      'İlgili URL(ler):',
      form.urls.trim(),
      '',
      'Açıklama:',
      form.description.trim() || '-',
      '',
      'Beyanlar: İyi niyet beyanı ✓ | Bilgilerin doğruluğu ve yetki beyanı ✓',
    ].join('\n');

    setStatus({ state: 'loading', message: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          subject: `Hak İhlali Bildirimi – ${form.request}`.slice(0, 200),
          message: message.slice(0, 5000),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Bildirim gönderilemedi.');
      setStatus({
        state: 'success',
        message:
          'Bildiriminiz alındı. En geç 3 iş günü içinde inceleyip e-posta ile dönüş yapacağız. Gerekli görülmesi hâlinde ilgili içerik inceleme süresince yayından kaldırılır.',
      });
    } catch (err) {
      setStatus({ state: 'error', message: err.message || 'Bir hata oluştu, lütfen tekrar deneyin.' });
    }
  };

  if (status.state === 'success') {
    return (
      <div role="status" style={{ padding: '28px', borderRadius: '16px', background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#166534', lineHeight: 1.6 }}>
        <strong>Teşekkürler.</strong> {status.message}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="takedown-form">
      <div className="takedown-grid">
        <div>
          <label style={labelStyle} htmlFor="td-name">Ad Soyad *</label>
          <input id="td-name" required maxLength={150} style={inputStyle} value={form.name} onChange={update('name')} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="td-company">Şirket / Hak sahibi</label>
          <input id="td-company" maxLength={150} style={inputStyle} value={form.company} onChange={update('company')} placeholder="Örn. XYZ Seramik A.Ş." />
        </div>
        <div>
          <label style={labelStyle} htmlFor="td-email">Kurumsal e-posta *</label>
          <input id="td-email" type="email" required maxLength={150} style={inputStyle} value={form.email} onChange={update('email')} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="td-phone">Telefon</label>
          <input id="td-phone" type="tel" maxLength={30} style={inputStyle} value={form.phone} onChange={update('phone')} />
        </div>
        <div>
          <label style={labelStyle} htmlFor="td-role">Sıfatınız</label>
          <select id="td-role" style={inputStyle} value={form.role} onChange={update('role')}>
            <option>Hak sahibi</option>
            <option>Hak sahibi adına yetkili temsilci / avukat</option>
          </select>
        </div>
        <div>
          <label style={labelStyle} htmlFor="td-request">Talebiniz</label>
          <select id="td-request" style={inputStyle} value={form.request} onChange={update('request')}>
            {REQUESTS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <div style={{ marginTop: '16px' }}>
        <label style={labelStyle} htmlFor="td-type">Hak türü</label>
        <select id="td-type" style={inputStyle} value={form.rightType} onChange={update('rightType')}>
          {RIGHT_TYPES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      <div style={{ marginTop: '16px' }}>
        <label style={labelStyle} htmlFor="td-subject">İlgili marka / ürün</label>
        <input id="td-subject" maxLength={200} style={inputStyle} value={form.subject} onChange={update('subject')} />
      </div>

      <div style={{ marginTop: '16px' }}>
        <label style={labelStyle} htmlFor="td-urls">İlgili sayfa bağlantıları (her satıra bir URL) *</label>
        <textarea id="td-urls" required rows={3} maxLength={2000} style={{ ...inputStyle, resize: 'vertical' }} value={form.urls} onChange={update('urls')} placeholder="https://www.seramikbak.com/urun/..." />
      </div>

      <div style={{ marginTop: '16px' }}>
        <label style={labelStyle} htmlFor="td-desc">Açıklama (hakkınızın dayanağı, orijinal içeriğin yeri vb.)</label>
        <textarea id="td-desc" rows={5} maxLength={2500} style={{ ...inputStyle, resize: 'vertical' }} value={form.description} onChange={update('description')} />
      </div>

      <label style={{ display: 'flex', gap: '10px', marginTop: '18px', fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
        <input type="checkbox" checked={form.goodFaith} onChange={update('goodFaith')} style={{ marginTop: '3px' }} />
        <span>Bildirilen içeriğin kullanımının hak sahibi, temsilcisi veya kanun tarafından izin verilmediğine iyi niyetle inanıyorum.</span>
      </label>
      <label style={{ display: 'flex', gap: '10px', marginTop: '10px', fontSize: '0.82rem', color: '#475569', lineHeight: 1.5 }}>
        <input type="checkbox" checked={form.accuracy} onChange={update('accuracy')} style={{ marginTop: '3px' }} />
        <span>
          Bu bildirimdeki bilgilerin doğru olduğunu ve hak sahibi adına bildirimde bulunmaya yetkili olduğumu beyan ederim. Kişisel verilerim{' '}
          <Link href="/yasal?tab=kvkk" target="_blank" style={{ color: '#b38e47', textDecoration: 'underline' }}>KVKK Aydınlatma Metni</Link>{' '}
          kapsamında yalnızca bu bildirimin işlenmesi amacıyla kullanılacaktır.
        </span>
      </label>

      {status.state === 'error' && (
        <p role="alert" style={{ marginTop: '14px', color: '#b91c1c', fontSize: '0.85rem' }}>{status.message}</p>
      )}

      <button
        type="submit"
        disabled={status.state === 'loading'}
        style={{
          marginTop: '20px',
          width: '100%',
          padding: '14px',
          borderRadius: '12px',
          border: 'none',
          background: '#0f172a',
          color: '#fff',
          fontWeight: 800,
          fontSize: '0.95rem',
          cursor: status.state === 'loading' ? 'wait' : 'pointer',
          opacity: status.state === 'loading' ? 0.7 : 1,
        }}
      >
        {status.state === 'loading' ? 'Gönderiliyor…' : 'Bildirimi Gönder'}
      </button>
    </form>
  );
}

export default function TakedownPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', fontFamily: 'Inter, system-ui, sans-serif', color: '#0f172a' }}>
      <header style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <BackToHomeButton />
          <Link href="/yasal" style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569', textDecoration: 'none' }}>Yasal Belgeler</Link>
        </div>
      </header>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px 100px' }}>
        <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: 900, letterSpacing: '-0.02em', margin: '0 0 12px' }}>Hak İhlali Bildirimi</h1>
        <p style={{ color: '#475569', lineHeight: 1.65, margin: '0 0 12px' }}>
          SeramikBak, üretici markalardan bağımsız bir tanıtım, karşılaştırma ve 3D görselleştirme platformudur. Fikri mülkiyet haklarına saygı
          duyuyoruz. Platformdaki bir görselin, metnin, logonun veya ürün bilgisinin haklarınızı ihlal ettiğini ya da hatalı olduğunu
          düşünüyorsanız aşağıdaki formu doldurun.
        </p>
        <ul style={{ color: '#475569', lineHeight: 1.7, margin: '0 0 28px', paddingLeft: '20px', fontSize: '0.92rem' }}>
          <li>Bildirimler <strong>en geç 3 iş günü</strong> içinde incelenir.</li>
          <li>Geçerli bildirimlerde ilgili içerik inceleme süresince yayından kaldırılır.</li>
          <li>Markanızın ürünlerini resmî kaynaktan (XML/API feed veya marka paneli) yönetmek isterseniz{' '}
            <Link href="/marka" style={{ color: '#b38e47', fontWeight: 700 }}>Marka Portalı</Link>&apos;nı kullanabilirsiniz.</li>
          <li>Alternatif olarak <a href="mailto:seramikbak@gmail.com?subject=Hak%20%C4%B0hlali%20Bildirimi" style={{ color: '#b38e47', fontWeight: 700 }}>seramikbak@gmail.com</a> adresine e-posta gönderebilirsiniz.</li>
        </ul>

        <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '20px', padding: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
          <Suspense fallback={<p style={{ color: '#64748b' }}>Yükleniyor…</p>}>
            <TakedownForm />
          </Suspense>
        </div>
      </div>

      <style jsx global>{`
        .takedown-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 768px) {
          .takedown-grid {
            grid-template-columns: 1fr;
          }
        }
        .takedown-form input:focus,
        .takedown-form select:focus,
        .takedown-form textarea:focus {
          outline: 2px solid #d4af37;
          outline-offset: 1px;
        }
      `}</style>
    </main>
  );
}
