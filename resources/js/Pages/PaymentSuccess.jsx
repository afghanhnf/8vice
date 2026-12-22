import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import ResearchPaperCheckoutModal from '@/Components/ResearchPaperCheckoutModal';
import { useTranslation } from '@/Contexts/TranslationContext';
import { copyTextToClipboard, formatRupiah, getLocalizedText } from '@/utils/researchPaperHelper';

function formatPaidDate(iso, lang) {
  if (!iso) return '';
  try {
    const locale = lang === 'cn' ? 'zh-CN' : lang === 'id' ? 'id-ID' : 'en-GB';
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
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
  const [invoiceClicked, setInvoiceClicked] = useState(false);
  const [showSaveAlert, setShowSaveAlert] = useState(false);
  const [showLibraryModal, setShowLibraryModal] = useState(false);

  const copyOrderId = async () => {
    if (!current?.order_id) return;
    const ok = await copyTextToClipboard(current.order_id);
    if (ok) {
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2600);
    }
  };

  const markInvoiceDownloaded = () => {
    setInvoiceClicked(true);
    setTimeout(() => setInvoiceClicked(false), 3200);
  };

  const dismissSaveAlert = () => {
    setShowSaveAlert(false);
    if (current?.order_id && typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem(`8vice_saved_alert_${current.order_id}`, '1');
      } catch {
        // Ignore storage restrictions
      }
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

  // Show centered reminder modal once per session after payment is confirmed
  useEffect(() => {
    if (!isPaid || !isAuthorized || !current?.order_id || typeof window === 'undefined') {
      return;
    }
    try {
      const seen = window.sessionStorage.getItem(`8vice_saved_alert_${current.order_id}`);
      if (!seen) {
        setShowSaveAlert(true);
      }
    } catch {
      setShowSaveAlert(true);
    }
  }, [isPaid, isAuthorized, current?.order_id]);

  // Escape closes the save-reminder modal
  useEffect(() => {
    if (!showSaveAlert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismissSaveAlert();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSaveAlert, current?.order_id]);

  const accent = isPaid ? '#22C55E' : '#F59E0B';
  const productTitle = getLocalizedText(current?.insight_title, lang);
  const formattedMethod = current?.payment_method
    ? String(current.payment_method).replace(/_/g, ' ').toUpperCase()
    : '';
  const paidDateText = formatPaidDate(current?.paid_at, lang);

  return (
    <MainLayout>
      <Head
        title={
          !current
            ? (isId ? 'Cek Pesanan & Order ID' : isCn ? '查询订单与订单号' : 'Check Order & Order ID')
            : isPaid
            ? (isId ? 'Pembayaran Berhasil' : isCn ? '付款成功' : 'Payment Successful')
            : (isId ? 'Status Pembayaran' : isCn ? '等待付款' : 'Payment Status')
        }
      />

      <main className="ps-page">
        <div className="ps-card">
          {!current ? (
            <>
              <div className="ps-icon" style={{ borderColor: '#E63946', color: '#E63946' }}>
                🧾
              </div>
              <h1 className="ps-title">
                {isCn ? '查询您的研究报告订单' : isId ? 'Cek Pesanan & Unduh Ulang Paper' : 'Check Order & Re-Download Paper'}
              </h1>
              <p className="ps-desc">
                {isCn
                  ? '输入付款成功页面或发票 PDF 上的订单号（例如 8V-XXXX-XXXX），即可随时预览 PDF、下载报告或重新下载发票。'
                  : isId
                  ? 'Masukkan Order ID dari bukti pembayaran atau invoice PDF Anda (contoh: 8V-XXXX-XXXX) untuk mengecek pesanan, mengunduh ulang PDF, dan mengambil invoice.'
                  : 'Enter the Order ID from your receipt or PDF invoice (e.g. 8V-XXXX-XXXX) to check your order, re-download your paper, and retrieve your invoice.'}
              </p>

              <div className="ps-actions">
                <button
                  type="button"
                  onClick={() => setShowLibraryModal(true)}
                  className="ps-btn ps-btn--primary"
                >
                  🔎 {isCn ? '输入订单号查询' : isId ? 'Masukkan Order ID Sekarang' : 'Enter Order ID Now'}
                </button>
                <a href="/insights" className="ps-back">
                  ← {isCn ? '返回洞察页面' : isId ? 'Kembali ke Insights' : 'Back to Insights'}
                </a>
              </div>
            </>
          ) : (
            <>
              <div className="ps-icon" style={{ borderColor: accent, color: accent }}>
                {isPaid ? '✓' : '⏳'}
              </div>

              <h1 className="ps-title">
                {isPaid
                  ? (isCn ? '付款成功' : isId ? 'Pembayaran Berhasil' : 'Payment Successful')
                  : (isCn ? '等待付款' : isId ? 'Menunggu Pembayaran' : 'Awaiting Payment')}
              </h1>

              <p className="ps-desc">
                {isPaid
                  ? (isCn
                    ? '感谢您的购买，您现在可以下载完整研究报告并保存您的发票 PDF。'
                    : isId
                    ? 'Terima kasih atas pembelian Anda. Silakan unduh invoice PDF & catat Order ID Anda agar akses laporan tidak hilang.'
                    : 'Thank you for your purchase. Download your PDF invoice and save your Order ID so you can re-access the paper anytime.')
                  : (isCn
                    ? '我们尚未收到付款确认。付款完成后本页面会自动更新。'
                    : isId
                    ? 'Pembayaran belum terkonfirmasi. Halaman ini akan diperbarui otomatis setelah pembayaran selesai.'
                    : 'Payment has not been confirmed yet. This page will refresh automatically once payment completes.')}
              </p>

              {/* Prominent Persistent Save / Copy / Download Invoice Alert */}
              {current?.order_id && (
                <div role="alert" className="ps-alert">
                  <div className="ps-alert__top">
                    <strong className="ps-alert__title">
                      ⚠ {isCn ? '请务必保存订单号或下载发票！' : isId ? 'Wajib Simpan Order ID atau Download Invoice!' : 'Save Your Order ID or Download Your Invoice!'}
                    </strong>
                    <span className="ps-alert__id">{current.order_id}</span>
                  </div>

                  <p className="ps-alert__text">
                    {isCn
                      ? `如果日后忘记 PDF 或链接丢失，请在 Insights 页面点击“已购用户？输入订单号”并输入 ${current.order_id} 即可免费再次下载。`
                      : isId
                      ? `Jika nanti lupa menyimpan file PDF atau link hilang, cukup buka Insights → "Sudah Pernah Beli? Pakai Order ID" lalu masukkan ${current.order_id} untuk download ulang gratis tanpa login.`
                      : `If you misplace the PDF or lose this link, open Insights → "Already Purchased? Use Order ID" and enter ${current.order_id} to re-download anytime without login.`}
                  </p>

                  <div className="ps-alert__btns">
                    <button
                      type="button"
                      onClick={copyOrderId}
                      className={`ps-chip ${copiedId ? 'is-ok' : ''}`}
                    >
                      {copiedId
                        ? (isCn ? '✓ 已复制订单号' : isId ? '✓ Order ID Tersalin' : '✓ Order ID Copied')
                        : (isCn ? '📋 复制订单号' : isId ? '📋 Salin Order ID' : '📋 Copy Order ID')}
                    </button>

                    {isAuthorized && current?.invoice_url && (
                      <a
                        href={current.invoice_url}
                        download
                        onClick={markInvoiceDownloaded}
                        className="ps-chip ps-chip--invoice"
                      >
                        {invoiceClicked
                          ? (isCn ? '✓ 正在下载发票…' : isId ? '✓ Mengunduh Invoice…' : '✓ Downloading Invoice…')
                          : (isCn ? '🧾 下载发票 (PDF)' : isId ? '🧾 Download Invoice (PDF)' : '🧾 Download Invoice (PDF)')}
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Complete Order & Receipt Details */}
              <div className="ps-summary">
                <div className="ps-row">
                  <span>{isCn ? '订单号' : isId ? 'Order ID' : 'Order ID'}</span>
                  <span className="ps-mono">{current.order_id}</span>
                </div>

                <div className="ps-row">
                  <span>{isCn ? '状态' : isId ? 'Status' : 'Status'}</span>
                  <span
                    className="ps-status-pill"
                    style={{
                      color: isPaid ? '#4ADE80' : '#FCD34D',
                      borderColor: isPaid ? 'rgba(74, 222, 128, 0.35)' : 'rgba(245, 158, 11, 0.35)',
                      background: isPaid ? 'rgba(34, 197, 94, 0.12)' : 'rgba(245, 158, 11, 0.12)',
                    }}
                  >
                    {isPaid
                      ? (isCn ? '已付款' : isId ? 'LUNAS' : 'PAID')
                      : (isCn ? '待付款' : isId ? 'MENUNGGU' : 'PENDING')}
                  </span>
                </div>

                {productTitle && (
                  <div className="ps-row">
                    <span>{isCn ? '产品' : isId ? 'Produk' : 'Product'}</span>
                    <span className="ps-val-right">{productTitle}</span>
                  </div>
                )}

                {isAuthorized && current.buyer_name && (
                  <div className="ps-row">
                    <span>{isCn ? '购买人' : isId ? 'Nama Pembeli' : 'Buyer Name'}</span>
                    <span className="ps-val-right">{current.buyer_name}</span>
                  </div>
                )}

                {isAuthorized && current.buyer_email && (
                  <div className="ps-row">
                    <span>Email</span>
                    <span className="ps-val-right">{current.buyer_email}</span>
                  </div>
                )}

                {isAuthorized && formattedMethod && (
                  <div className="ps-row">
                    <span>{isCn ? '支付方式' : isId ? 'Metode Bayar' : 'Payment Method'}</span>
                    <span className="ps-val-right">{formattedMethod}</span>
                  </div>
                )}

                {paidDateText && (
                  <div className="ps-row">
                    <span>{isCn ? '付款时间' : isId ? 'Waktu Lunas' : 'Paid At'}</span>
                    <span className="ps-val-right">{paidDateText}</span>
                  </div>
                )}

                <div className="ps-row ps-row--total">
                  <span>{isCn ? '金额' : isId ? 'Total' : 'Amount'}</span>
                  <span className="ps-total">{formatRupiah(current.amount)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="ps-actions">
                {isPaid && isAuthorized && current?.view_url && (
                  <a href={current.view_url} className="ps-btn ps-btn--primary">
                    👁 {isCn ? '在线预览并下载 PDF' : isId ? 'Preview & Download Paper (PDF)' : 'Preview & Download Paper (PDF)'}
                  </a>
                )}

                {isAuthorized && current?.invoice_url && (
                  <a
                    href={current.invoice_url}
                    download
                    onClick={markInvoiceDownloaded}
                    className="ps-btn ps-btn--invoice"
                  >
                    🧾 {isCn ? '下载官方发票 (PDF)' : isId ? 'Download Invoice Resmi (PDF)' : 'Download Official Invoice (PDF)'}
                  </a>
                )}

                {isPaid && isAuthorized && current?.download_url && (
                  <a href={current.download_url} download className="ps-btn ps-btn--ghost">
                    ⬇ {isCn ? '直接下载 PDF 文件' : isId ? 'Unduh Langsung Paper (.PDF)' : 'Direct Download Paper (.PDF)'}
                  </a>
                )}

                {isPaid && !isAuthorized && (
                  <div className="ps-unauth">
                    {isCn
                      ? '为了保护付费文档与发票安全，请从原始支付回执链接打开，或点击下方按钮输入您的订单号验证访问。'
                      : isId
                      ? 'Untuk keamanan akses invoice & dokumen, buka tautan langsung dari bukti pembayaran asli atau masukkan Order ID Anda.'
                      : 'For security, open the original payment receipt link or verify your Order ID below to access your invoice and PDF.'}
                  </div>
                )}

                {!isPaid && (
                  <button
                    type="button"
                    onClick={refresh}
                    disabled={polling}
                    className="ps-btn ps-btn--ghost"
                  >
                    {polling
                      ? (isCn ? '检查中…' : isId ? 'Memeriksa…' : 'Checking…')
                      : (isCn ? '🔄 刷新付款状态' : isId ? '🔄 Perbarui Status' : '🔄 Refresh Status')}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowLibraryModal(true)}
                  className="ps-link-btn"
                >
                  🔎 {isCn ? '使用订单号查询 / 下载其他报告' : isId ? 'Cek Order ID / Buka Pustaka Paper' : 'Check Order ID / Open Paper Library'}
                </button>

                <a href="/insights" className="ps-back">
                  ← {isCn ? '返回洞察页面' : isId ? 'Kembali ke Insights' : 'Back to Insights'}
                </a>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Fixed-Centered One-Time Save Order ID & Download Invoice Alert Popup */}
      {showSaveAlert && isPaid && isAuthorized && current?.order_id && typeof document !== 'undefined' && createPortal(
        <div
          className="ps-modal-overlay"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="ps-save-alert-title"
          onClick={dismissSaveAlert}
        >
          <div className="ps-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ps-modal__close"
              onClick={dismissSaveAlert}
              aria-label="Close"
            >
              ×
            </button>

            <div className="ps-modal__badge">
              ⚠ {isCn ? '重要提醒' : isId ? 'PENTING · SIMPAN BUKTI BAYAR' : 'IMPORTANT · SAVE YOUR RECEIPT'}
            </div>

            <h2 id="ps-save-alert-title" className="ps-modal__title">
              {isCn ? '请先保存您的订单号或下载发票' : isId ? 'Simpan Order ID & Download Invoice Anda' : 'Save Your Order ID & Invoice First'}
            </h2>

            <p className="ps-modal__desc">
              {isCn
                ? '为防止日后遗忘 PDF 文件或链接失效，请复制下方订单号或直接下载包含订单号的 PDF 发票，随时免登录重下报告。'
                : isId
                ? 'Agar tidak lupa jika nanti file PDF hilang atau link tertutup, silakan salin Order ID di bawah atau download Invoice PDF resmi Anda sekarang.'
                : 'So you never lose access if the PDF is misplaced or this tab closes, copy your Order ID below or download your PDF invoice now.'}
            </p>

            <div className="ps-modal__id-box">
              <span className="ps-modal__id-label">ORDER ID</span>
              <strong className="ps-modal__id-value">{current.order_id}</strong>
            </div>

            <div className="ps-modal__actions">
              <button
                type="button"
                onClick={copyOrderId}
                className={`ps-btn ${copiedId ? 'ps-btn--success' : 'ps-btn--amber'}`}
              >
                {copiedId
                  ? (isCn ? '✓ 订单号已复制！' : isId ? '✓ Order ID Tersalin!' : '✓ Order ID Copied!')
                  : (isCn ? '📋 复制订单号' : isId ? '📋 Salin Order ID' : '📋 Copy Order ID')}
              </button>

              {current.invoice_url && (
                <a
                  href={current.invoice_url}
                  download
                  onClick={markInvoiceDownloaded}
                  className="ps-btn ps-btn--primary"
                >
                  {invoiceClicked
                    ? (isCn ? '✓ 发票下载已开始…' : isId ? '✓ Mengunduh Invoice PDF…' : '✓ Downloading Invoice PDF…')
                    : (isCn ? '🧾 下载发票 (PDF)' : isId ? '🧾 Download Invoice (PDF)' : '🧾 Download Invoice (PDF)')}
                </a>
              )}

              <button
                type="button"
                onClick={dismissSaveAlert}
                className="ps-modal__skip"
              >
                {isCn ? '我已保存，查看我的报告' : isId ? 'Saya Sudah Simpan, Lanjut Lihat Paper' : 'I Have Saved It, Continue to My Paper'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Order ID Library Modal */}
      <ResearchPaperCheckoutModal
        isOpen={showLibraryModal}
        paper={null}
        initialMode="library"
        onClose={() => setShowLibraryModal(false)}
      />

      <style>{`
        .ps-page {
          background: #08090C;
          min-height: 75vh;
          padding: 72px 18px 84px;
          color: #FFFFFF;
        }
        .ps-card {
          max-width: 640px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 36px 28px;
        }
        .ps-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
          font-size: 28px;
        }
        .ps-title {
          font-size: 26px;
          font-weight: 800;
          text-align: center;
          margin: 0 0 10px;
        }
        .ps-desc {
          text-align: center;
          color: rgba(255, 255, 255, 0.68);
          font-size: 14.5px;
          line-height: 1.6;
          margin: 0 0 24px;
        }
        .ps-alert {
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.48);
          border-radius: 14px;
          padding: 16px;
          margin-bottom: 18px;
          color: #FDE68A;
        }
        .ps-alert__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 8px;
        }
        .ps-alert__title {
          color: #FEF3C7;
          font-size: 13.5px;
        }
        .ps-alert__id {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 13.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: #FFFFFF;
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(245, 158, 11, 0.45);
          padding: 3px 9px;
          border-radius: 7px;
        }
        .ps-alert__text {
          margin: 0 0 12px;
          font-size: 12.8px;
          line-height: 1.55;
          color: rgba(254, 243, 199, 0.9);
        }
        .ps-alert__btns {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .ps-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 13px;
          border-radius: 8px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          border: 1px solid rgba(245, 158, 11, 0.6);
          background: rgba(245, 158, 11, 0.22);
          color: #FEF3C7;
          transition: background 0.2s ease, transform 0.15s ease;
        }
        .ps-chip:hover {
          transform: translateY(-1px);
          background: rgba(245, 158, 11, 0.32);
        }
        .ps-chip.is-ok {
          background: rgba(34, 197, 94, 0.25);
          border-color: rgba(74, 222, 128, 0.6);
          color: #DCFCE7;
        }
        .ps-chip--invoice {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.28);
          color: #FFFFFF;
        }
        .ps-chip--invoice:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .ps-summary {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 13px;
          padding: 16px 18px;
          margin-bottom: 22px;
        }
        .ps-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.62);
          padding: 6px 0;
        }
        .ps-row--total {
          margin-top: 6px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .ps-mono {
          color: #FFFFFF;
          font-weight: 800;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          letter-spacing: 0.05em;
        }
        .ps-val-right {
          color: #FFFFFF;
          font-weight: 600;
          text-align: right;
          max-width: 64%;
          word-break: break-word;
        }
        .ps-status-pill {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          padding: 3px 9px;
          border-radius: 999px;
          border: 1px solid;
        }
        .ps-total {
          color: #FFFFFF;
          font-size: 17px;
          font-weight: 800;
        }
        .ps-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ps-btn {
          display: block;
          width: 100%;
          text-align: center;
          text-decoration: none;
          padding: 13px 18px;
          border-radius: 11px;
          font-size: 14px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          box-sizing: border-box;
          transition: transform 0.15s ease, opacity 0.2s ease;
        }
        .ps-btn:hover:not(:disabled) {
          transform: translateY(-1px);
        }
        .ps-btn--primary {
          background: #E63946;
          color: #FFFFFF;
          box-shadow: 0 10px 26px rgba(230, 57, 70, 0.32);
        }
        .ps-btn--invoice {
          background: rgba(245, 158, 11, 0.16);
          border: 1px solid rgba(245, 158, 11, 0.5);
          color: #FEF3C7;
        }
        .ps-btn--amber {
          background: #D97706;
          color: #FFFFFF;
        }
        .ps-btn--success {
          background: #16A34A;
          color: #FFFFFF;
        }
        .ps-btn--ghost {
          background: rgba(255, 255, 255, 0.07);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.16);
        }
        .ps-unauth {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.78);
          text-align: center;
        }
        .ps-link-btn {
          background: none;
          border: 1px dashed rgba(255, 255, 255, 0.22);
          color: rgba(255, 255, 255, 0.85);
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 4px;
        }
        .ps-link-btn:hover {
          border-color: rgba(230, 57, 70, 0.6);
          color: #FFFFFF;
        }
        .ps-back {
          text-align: center;
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
          padding: 8px;
          font-size: 13px;
        }
        .ps-back:hover {
          color: #FFFFFF;
        }
        .ps-modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(4, 6, 10, 0.84);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
        }
        .ps-modal {
          position: relative;
          width: 100%;
          max-width: 460px;
          border-radius: 20px;
          padding: 28px 24px 22px;
          background: linear-gradient(180deg, #161B29 0%, #0D1017 100%);
          border: 1px solid rgba(245, 158, 11, 0.55);
          box-shadow: 0 28px 75px rgba(0, 0, 0, 0.85);
          text-align: center;
          color: #FFFFFF;
        }
        .ps-modal__close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
          font-size: 18px;
          line-height: 1;
          cursor: pointer;
        }
        .ps-modal__badge {
          display: inline-block;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #FDE68A;
          background: rgba(245, 158, 11, 0.16);
          border: 1px solid rgba(245, 158, 11, 0.45);
          border-radius: 999px;
          padding: 5px 12px;
          margin-bottom: 12px;
        }
        .ps-modal__title {
          margin: 0 0 8px;
          font-size: 21px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .ps-modal__desc {
          margin: 0 0 18px;
          font-size: 13.5px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.72);
        }
        .ps-modal__id-box {
          padding: 14px 16px;
          border-radius: 12px;
          background: rgba(245, 158, 11, 0.1);
          border: 1px dashed rgba(245, 158, 11, 0.6);
          margin-bottom: 18px;
        }
        .ps-modal__id-label {
          display: block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: #FCD34D;
          margin-bottom: 4px;
        }
        .ps-modal__id-value {
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 22px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #FFFFFF;
        }
        .ps-modal__actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ps-modal__skip {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.62);
          font-size: 12.5px;
          padding: 6px;
          cursor: pointer;
        }
        .ps-modal__skip:hover {
          color: #FFFFFF;
        }
        @media (max-width: 520px) {
          .ps-card {
            padding: 26px 18px;
          }
          .ps-title {
            font-size: 22px;
          }
          .ps-modal__id-value {
            font-size: 19px;
          }
        }
      `}</style>
    </MainLayout>
  );
}
