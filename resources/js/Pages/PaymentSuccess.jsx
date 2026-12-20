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
  const isAuthorized = current?.authorized !== false;
  const [polling, setPolling] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const copyOrderId = async () => {
    if (!current?.order_id) return;
    try {
      await navigator.clipboard.writeText(current.order_id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2400);
    } catch {
      // Clipboard fallback ignored
    }
  };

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
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                <span>{isCn ? '订单号' : isId ? 'Nomor Pesanan' : 'Order ID'}</span>
                <span style={{ color: '#fff', fontWeight: 700, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', letterSpacing: '0.04em' }}>{current.order_id}</span>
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

          {current?.order_id && (
            <div
              role="alert"
              style={{
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.42)',
                borderRadius: '12px',
                padding: '14px 16px',
                marginBottom: '22px',
                color: '#FDE68A',
                fontSize: '13px',
                lineHeight: 1.55,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '6px' }}>
                <strong style={{ color: '#FEF3C7', fontSize: '13.5px' }}>
                  ⚠ {isCn ? '请保存或截图您的订单号' : isId ? 'Catat atau Screenshot Order ID Anda!' : 'Save or Screenshot Your Order ID!'}
                </strong>
                <button
                  type="button"
                  onClick={copyOrderId}
                  style={{
                    background: 'rgba(245, 158, 11, 0.22)',
                    border: '1px solid rgba(245, 158, 11, 0.55)',
                    color: '#FEF3C7',
                    borderRadius: '7px',
                    padding: '4px 10px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {copiedId ? (isCn ? '✓ 已复制' : isId ? '✓ Tersalin' : '✓ Copied') : (isCn ? '复制订单号' : isId ? 'Salin Order ID' : 'Copy Order ID')}
                </button>
              </div>
              <div>
                {isCn
                  ? `如链接遗失或需要重下 PDF，请前往 8vice Insights 页面点击“已有购买记录”，输入订单号 ${current.order_id} 即可免费再次下载。`
                  : isId
                  ? `Jika link hilang atau file bermasalah, buka halaman Insights lalu klik "Sudah Pernah Beli? Pakai Order ID" dan masukkan ${current.order_id} untuk mengunduh ulang gratis tanpa login.`
                  : `If you lose this link later, open Insights → "Already Purchased? Use Order ID" and enter ${current.order_id} to re-download anytime without login.`}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {isPaid && isAuthorized && current?.view_url && (
              <a
                href={current.view_url}
                style={{ display: 'block', textAlign: 'center', background: '#E63946', color: '#fff', textDecoration: 'none', padding: '14px 18px', borderRadius: '10px', fontWeight: 700 }}
              >
                👁 {isCn ? '在线预览并下载 PDF' : isId ? 'Preview & Download PDF' : 'Preview & Download PDF'}
              </a>
            )}

            {isPaid && isAuthorized && current?.download_url && (
              <a
                href={current.download_url}
                download
                style={{ display: 'block', textAlign: 'center', background: 'rgba(255,255,255,0.08)', color: '#fff', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.16)', padding: '13px 18px', borderRadius: '10px', fontWeight: 600 }}
              >
                ⬇ {isCn ? '直接下载 PDF 文件' : isId ? 'Unduh Langsung (.PDF)' : 'Direct Download (.PDF)'}
              </a>
            )}

            {isPaid && !isAuthorized && (
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 14px', fontSize: '13px', color: 'rgba(255,255,255,0.75)', textAlign: 'center' }}>
                {isCn
                  ? '为了保护付费文档安全，请从原始支付回执链接打开，或在 8vice Insights 页面输入您的订单号验证下载。'
                  : isId
                  ? 'Untuk keamanan akses, buka tautan langsung dari bukti pembayaran asli atau masukkan Order ID Anda di halaman Insights.'
                  : 'For security, open the original payment receipt link or enter your Order ID on the Insights page to access your PDF.'}
              </div>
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
