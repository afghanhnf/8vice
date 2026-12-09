import React, { useEffect, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useTranslation } from '@/Contexts/TranslationContext';

function formatRupiah(amount) {
  if (!amount) return '';
  return `Rp ${new Intl.NumberFormat('id-ID').format(amount)}`;
}

function getTitle(t, lang) {
  if (!t) return '';
  if (typeof t === 'string') return t;
  return (lang === 'cn' ? t.cn : lang === 'id' ? t.id : t.en) || t.en || t.id || t.cn || '';
}

export default function PaymentSuccess({ order = null }) {
  const { lang } = useTranslation();
  const isId = lang === 'id';
  const isCn = lang === 'cn';

  const [current, setCurrent] = useState(order);
  const isPaid = current?.status === 'completed';
  const [polling, setPolling] = useState(false);

  const refresh = () => {
    setPolling(true);
    router.reload({ only: ['order'], onFinish: () => setPolling(false) });
  };

  // Light polling while the payment is still pending.
  useEffect(() => {
    if (!current || isPaid || !current.order_id) return undefined;
    const id = setInterval(() => {
      router.reload({ only: ['order'] });
    }, 7000);
    return () => clearInterval(id);
  }, [current, isPaid]);

  useEffect(() => {
    setCurrent(order);
  }, [order]);

  const accent = isPaid ? '#22C55E' : '#F59E0B';

  return (
    <MainLayout>
      <Head title={isPaid ? 'Payment Successful' : 'Payment Status'} />
      <main style={{ background: '#08090C', minHeight: '70vh', padding: '80px 20px', color: '#fff' }}>
        <div style={{ maxWidth: '620px', margin: '0 auto', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '36px 28px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: `1px solid ${accent}`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '30px' }}>
            {isPaid ? '✓' : '⏳'}
          </div>

          <h1 style={{ fontSize: '26px', fontWeight: 800, textAlign: 'center', margin: '0 0 10px' }}>
            {isPaid
              ? (isCn ? '付款成功' : isId ? 'Pembayaran Berhasil' : 'Payment Successful')
              : (isCn ? '等待付款' : isId ? 'Menunggu Pembayaran' : 'Awaiting Payment')}
          </h1>

          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.65)', fontSize: '14.5px', margin: '0 0 24px' }}>
            {isPaid
              ? (isCn ? '感谢您的购买，您现在可以下载完整研究报告。' : isId ? 'Terima kasih atas pembelian Anda. Anda sekarang dapat mengunduh laporan lengkap.' : 'Thank you for your purchase. You can now download the full research paper.')
              : (isCn ? '我们尚未收到付款确认。付款完成后本页面会自动更新。' : isId ? 'Pembayaran belum terkonfirmasi. Halaman ini akan diperbarui otomatis setelah pembayaran selesai.' : 'Payment has not been confirmed yet. This page will refresh automatically once payment completes.')}
          </p>

          {current && (
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', marginBottom: '22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                <span>{isCn ? '订单号' : isId ? 'Nomor Pesanan' : 'Order ID'}</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>{current.order_id}</span>
              </div>
              {getTitle(current.insight_title, lang) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                  <span>{isCn ? '产品' : isId ? 'Produk' : 'Product'}</span>
                  <span style={{ color: '#fff', textAlign: 'right', maxWidth: '65%' }}>{getTitle(current.insight_title, lang)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                <span>{isCn ? '金额' : isId ? 'Jumlah' : 'Amount'}</span>
                <span style={{ color: '#fff', fontWeight: 700 }}>{formatRupiah(current.amount)}</span>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {isPaid && current?.view_url && (
              <a
                href={current.view_url}
                style={{ display: 'block', textAlign: 'center', background: '#E63946', color: '#fff', textDecoration: 'none', padding: '14px 18px', borderRadius: '10px', fontWeight: 700 }}
              >
                👁 {isCn ? '在线预览并下载 PDF' : isId ? 'Preview & Download PDF' : 'Preview & Download PDF'}
              </a>
            )}

            {isPaid && current?.download_url && (
              <a
                href={current.download_url}
                download
                style={{ display: 'block', textAlign: 'center', background: 'rgba(255,255,255,0.08)', color: '#fff', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.16)', padding: '13px 18px', borderRadius: '10px', fontWeight: 600 }}
              >
                ⬇ {isCn ? '直接下载 PDF 文件' : isId ? 'Unduh Langsung (.PDF)' : 'Direct Download (.PDF)'}
              </a>
            )}

            {!isPaid && (
              <button
                type="button"
                onClick={refresh}
                disabled={polling}
                style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', padding: '13px 18px', borderRadius: '10px', fontWeight: 600, cursor: 'pointer' }}
              >
                {polling
                  ? (isCn ? '检查中…' : isId ? 'Memeriksa…' : 'Checking…')
                  : (isCn ? '刷新状态' : isId ? 'Perbarui Status' : 'Refresh Status')}
              </button>
            )}

            <a
              href="/insights"
              style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', padding: '10px', fontSize: '13px' }}
            >
              ← {isCn ? '返回洞察页面' : isId ? 'Kembali ke Insights' : 'Back to Insights'}
            </a>
          </div>
        </div>
      </main>
    </MainLayout>
  );
}
