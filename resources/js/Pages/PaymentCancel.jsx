import React from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useTranslation } from '@/Contexts/TranslationContext';

export default function PaymentCancel({ order = null }) {
  const { lang } = useTranslation();
  const isId = lang === 'id';
  const isCn = lang === 'cn';

  const backHref = order?.insight_slug ? `/insights/${order.insight_slug}` : '/insights';

  return (
    <MainLayout>
      <Head title="Payment Cancelled" />
      <main style={{ background: '#08090C', minHeight: '70vh', padding: '80px 20px', color: '#fff' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '36px 28px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '1px solid #E63946', color: '#E63946', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '30px' }}>
            ×
          </div>

          <h1 style={{ fontSize: '26px', fontWeight: 800, margin: '0 0 10px' }}>
            {isCn ? '付款已取消' : isId ? 'Pembayaran Dibatalkan' : 'Payment Cancelled'}
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14.5px', margin: '0 0 26px' }}>
            {isCn
              ? '您的付款尚未完成。如果您想购买研究报告，可以随时重新结账。'
              : isId
              ? 'Pembayaran Anda belum diselesaikan. Anda dapat mencoba checkout kembali kapan saja untuk membeli research paper.'
              : 'Your payment was not completed. You can try checking out again at any time to purchase the research paper.'}
          </p>

          {order?.order_id && (
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', marginBottom: '22px' }}>
              {isCn ? '订单号' : isId ? 'Nomor Pesanan' : 'Order ID'}: {order.order_id}
            </p>
          )}

          <a
            href={backHref}
            style={{ display: 'inline-block', background: '#E63946', color: '#fff', textDecoration: 'none', padding: '13px 22px', borderRadius: '10px', fontWeight: 700 }}
          >
            {isCn ? '← 返回研究报告' : isId ? '← Kembali ke Research Paper' : '← Back to Research Paper'}
          </a>
        </div>
      </main>
    </MainLayout>
  );
}
