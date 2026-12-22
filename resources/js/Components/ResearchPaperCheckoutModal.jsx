import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import axios from 'axios';
import { useTranslation } from '@/Contexts/TranslationContext';
import { copyTextToClipboard } from '@/utils/researchPaperHelper';

function formatRupiah(amount) {
  const num = Number(amount || 0);
  if (!num) return '';
  return `Rp ${new Intl.NumberFormat('id-ID').format(num)}`;
}

function getLocalizedTitle(titleVal, lang) {
  if (!titleVal) return '';
  if (typeof titleVal === 'string') return titleVal;
  return (lang === 'cn' ? titleVal.cn : lang === 'id' ? titleVal.id : titleVal.en) || titleVal.en || titleVal.id || titleVal.cn || '';
}

export default function ResearchPaperCheckoutModal({
  isOpen,
  paper = null,
  initialMode = 'checkout', // 'checkout' | 'library'
  onClose,
}) {
  const { lang } = useTranslation();
  const isId = lang === 'id';
  const isCn = lang === 'cn';

  const [mode, setMode] = useState(initialMode);
  const [activePaper, setActivePaper] = useState(paper);

  const [checkoutForm, setCheckoutForm] = useState({
    buyer_name: '',
    buyer_email: '',
    buyer_whatsapp: '',
  });
  const [checkoutProcessing, setCheckoutProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  // Order ID library state
  const [lookupOrderId, setLookupOrderId] = useState('');
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [libraryError, setLibraryError] = useState('');
  const [libraryData, setLibraryData] = useState(null);
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setActivePaper(paper || null);
    setMode(paper ? initialMode : 'library');
    setCheckoutError('');
    setLibraryError('');
    setCopiedOrderId(false);
  }, [isOpen, paper, initialMode]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !checkoutProcessing && !libraryLoading) {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, checkoutProcessing, libraryLoading, onClose]);

  // Restore active browser session purchases seamlessly when opening Library tab
  useEffect(() => {
    if (!isOpen || mode !== 'library' || libraryData) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const { data } = await axios.post('/papers/library', { session_restore: true });
        if (!cancelled && data?.restored && data?.purchased?.length > 0) {
          setLibraryData(data);
        }
      } catch {
        // Silent: guest enters Order ID manually
      }
    })();
    return () => { cancelled = true; };
  }, [isOpen, mode, libraryData]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const loadLibrary = async (orderIdOverride = null) => {
    const targetOrderId = (orderIdOverride ?? lookupOrderId).trim().toUpperCase();
    const compact = targetOrderId.replace(/[^A-Z0-9]/g, '');
    if (!targetOrderId || compact.length < 6) {
      setLibraryError(
        isCn ? '请输入有效的订单号（如 8V-XXXX-XXXX）。' : isId ? 'Masukkan Order ID yang valid (contoh: 8V-XXXX-XXXX).' : 'Please enter a valid Order ID (e.g. 8V-XXXX-XXXX).'
      );
      return;
    }

    setLookupOrderId(targetOrderId);
    setLibraryLoading(true);
    setLibraryError('');
    try {
      const { data } = await axios.post('/papers/library', { order_id: targetOrderId });
      setLibraryData(data);
    } catch (err) {
      setLibraryError(
        err?.response?.data?.message ||
        (isCn ? '未找到该订单号或尚未完成付款。' : isId ? 'Order ID tidak ditemukan atau pembayaran belum selesai.' : 'Order ID not found or payment has not been completed yet.')
      );
    } finally {
      setLibraryLoading(false);
    }
  };

  const copyOrderId = async (value) => {
    if (!value) return;
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 2200);
    }
  };

  const handleSelectPaperToBuy = (catItem) => {
    const normalized = {
      slug: catItem.slug,
      title: getLocalizedTitle(catItem.title, lang) || catItem.slug,
      fileFormat: catItem.file_format || `PDF (${catItem.pages_count || 58} Pages)`,
      priceIdr: catItem.price_idr,
      priceIdrFormatted: formatRupiah(catItem.price_idr),
      originalPriceIdrFormatted: catItem.original_price_idr ? formatRupiah(catItem.original_price_idr) : '',
    };
    setActivePaper(normalized);
    setCheckoutForm((prev) => ({
      buyer_name: prev.buyer_name || libraryData?.buyer_name || '',
      buyer_email: prev.buyer_email || libraryData?.email || '',
      buyer_whatsapp: prev.buyer_whatsapp || '',
    }));
    setCheckoutError('');
    setMode('checkout');
  };

  const submitCheckout = async (e) => {
    e.preventDefault();
    if (checkoutProcessing || !activePaper?.slug) return;
    setCheckoutError('');
    setCheckoutProcessing(true);
    try {
      const { data } = await axios.post(`/insights/${activePaper.slug}/checkout`, checkoutForm);
      const linkUrl = data?.payment_link_url;
      if (typeof linkUrl === 'string' && /^https:\/\//i.test(linkUrl.trim())) {
        window.location.href = linkUrl.trim();
        return;
      }
      setCheckoutError(
        isCn ? '无法创建有效的付款链接。' : isId ? 'Gagal membuat tautan pembayaran yang valid.' : 'Unable to create a valid payment link.'
      );
    } catch (err) {
      setCheckoutError(
        err?.response?.data?.message ||
        (isCn ? '发生错误，请重试。' : isId ? 'Terjadi kesalahan, silakan coba lagi.' : 'Something went wrong, please try again.')
      );
    } finally {
      setCheckoutProcessing(false);
    }
  };

  const inputStyle = {
    width: '100%',
    marginTop: '6px',
    padding: '11px 13px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.16)',
    background: 'rgba(255,255,255,0.05)',
    color: '#fff',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const otherAvailablePapers = (libraryData?.catalogue || []).filter((item) => !item.is_owned);

  return createPortal(
    <div
      className="rpm-overlay"
      role="dialog"
      aria-modal="true"
      onClick={() => !checkoutProcessing && !libraryLoading && onClose?.()}
    >
      <div className="rpm-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="rpm-header">
          <div>
            <span className="rpm-kicker">
              {mode === 'library'
                ? (isCn ? '订单号报告书库 · 免登录' : isId ? 'PUSTAKA ORDER ID · TANPA LOGIN' : 'ORDER ID LIBRARY · NO LOGIN')
                : (isCn ? '安全结账 · SUMOPOD' : isId ? 'CHECKOUT AMAN · SUMOPOD' : 'SECURE CHECKOUT · SUMOPOD')}
            </span>
            <h3 className="rpm-title">
              {mode === 'library'
                ? (isCn ? '凭订单号重下研究报告' : isId ? 'Akses & Download Ulang Paper' : 'Access & Re-Download Papers')
                : (isCn ? '购买研究报告' : isId ? 'Beli Research Paper' : 'Purchase Research Paper')}
            </h3>
          </div>
          <button
            type="button"
            className="rpm-close"
            onClick={() => !checkoutProcessing && !libraryLoading && onClose?.()}
            disabled={checkoutProcessing || libraryLoading}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Simple 2-option Switcher */}
        <div className="rpm-tabs" role="tablist">
          {activePaper && (
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'checkout'}
              className={`rpm-tab ${mode === 'checkout' ? 'is-active' : ''}`}
              onClick={() => setMode('checkout')}
            >
              {isCn ? '购买此报告' : isId ? 'Beli Paper Ini' : 'Buy This Paper'}
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'library'}
            className={`rpm-tab ${mode === 'library' ? 'is-active' : ''}`}
            onClick={() => setMode('library')}
          >
            {isCn ? '已购用户？输入订单号' : isId ? 'Sudah Pernah Beli? Pakai Order ID' : 'Already Purchased? Use Order ID'}
          </button>
        </div>

        {mode === 'checkout' && activePaper && (
          <form className="rpm-body" onSubmit={submitCheckout}>
            <div className="rpm-summary-card">
              <div className="rpm-summary-title">{activePaper.title}</div>
              {activePaper.fileFormat && (
                <div className="rpm-summary-sub">{activePaper.fileFormat}</div>
              )}
              <div className="rpm-summary-price-row">
                <span>{isCn ? '应付总额' : isId ? 'Total Pembayaran' : 'Total Due'}</span>
                <div>
                  {activePaper.originalPriceIdrFormatted && (
                    <span className="rpm-strike">{activePaper.originalPriceIdrFormatted}</span>
                  )}
                  <span className="rpm-price">{activePaper.priceIdrFormatted}</span>
                </div>
              </div>
            </div>

            <div className="rpm-fields">
              <label className="rpm-label">
                {isCn ? '姓名' : isId ? 'Nama Lengkap' : 'Full Name'} *
                <input
                  type="text"
                  required
                  value={checkoutForm.buyer_name}
                  onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_name: e.target.value }))}
                  style={inputStyle}
                  placeholder={isCn ? '您的姓名' : isId ? 'Nama Anda' : 'Your name'}
                />
              </label>

              <label className="rpm-label">
                Email * <span className="rpm-label-hint">({isCn ? '用于接收账单与匹配订单号记录' : isId ? 'untuk bukti transaksi & riwayat pembelian Anda' : 'for your payment receipt & order record'})</span>
                <input
                  type="email"
                  required
                  value={checkoutForm.buyer_email}
                  onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_email: e.target.value }))}
                  style={inputStyle}
                  placeholder="you@company.com"
                />
              </label>

              <div className="rpm-reminder-box">
                <strong>💡 {isCn ? '重要提示：请保存付款后的订单号' : isId ? 'Penting: Catat Order ID Anda Setelah Bayar' : 'Important: Save Your Order ID After Payment'}</strong>
                <span>
                  {isCn
                    ? '付款成功后系统会生成简短订单号（例如 8V-XXXX-XXXX）。请记录或截图保存，日后无需登录即可凭订单号随时预览、重下 PDF 或购买其他报告。'
                    : isId
                    ? 'Setelah bayar Anda akan mendapatkan Order ID singkat (contoh: 8V-XXXX-XXXX). Simpan atau screenshot Order ID tersebut agar Anda bisa download ulang PDF kapan saja tanpa login.'
                    : 'After payment you will receive a short Order ID (e.g. 8V-XXXX-XXXX). Save or screenshot it so you can preview or re-download your PDF anytime without logging in.'}
                </span>
              </div>

              <label className="rpm-label">
                WhatsApp
                <input
                  type="tel"
                  value={checkoutForm.buyer_whatsapp}
                  onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_whatsapp: e.target.value }))}
                  style={inputStyle}
                  placeholder="+62..."
                />
              </label>
            </div>

            {checkoutError && <p className="rpm-error">{checkoutError}</p>}

            <div className="rpm-actions">
              <button
                type="submit"
                className="rpm-btn rpm-btn--primary"
                disabled={checkoutProcessing || !activePaper.priceIdrFormatted}
              >
                {checkoutProcessing
                  ? (isCn ? '处理中…' : isId ? 'Memproses…' : 'Processing…')
                  : (isCn ? '前往付款 →' : isId ? 'Lanjut ke Pembayaran →' : 'Proceed to Payment →')}
              </button>
              <button
                type="button"
                className="rpm-btn-text"
                onClick={() => onClose?.()}
                disabled={checkoutProcessing}
              >
                {isCn ? '取消' : isId ? 'Batal' : 'Cancel'}
              </button>
            </div>
          </form>
        )}

        {mode === 'library' && (
          <div className="rpm-body">
            {!libraryData ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  loadLibrary();
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <p className="rpm-info">
                  {isCn
                    ? '输入您付款成功页面上的简短订单号（例如 8V-XXXX-XXXX），无需登录即可随时在线预览、重新下载已购报告，并可继续选购其他报告。'
                    : isId
                    ? 'Masukkan Order ID dari bukti pembayaran Anda (contoh: 8V-XXXX-XXXX) untuk membuka pratinjau, download ulang PDF tanpa login, atau membeli paper lainnya.'
                    : 'Enter the Order ID from your payment receipt (e.g. 8V-XXXX-XXXX) to preview or re-download your purchased PDF without login, or purchase additional papers.'}
                </p>

                <label className="rpm-label">
                  Order ID * <span className="rpm-label-hint">({isCn ? '不区分横杠与大小写，兼容旧版 INV-... 单号' : isId ? 'contoh: 8V-7K4M-9P2Q (kompatibel juga dengan INV-...)' : 'e.g. 8V-7K4M-9P2Q (legacy INV-... IDs also work)'})</span>
                  <input
                    type="text"
                    required
                    value={lookupOrderId}
                    onChange={(e) => setLookupOrderId(e.target.value.toUpperCase())}
                    style={{ ...inputStyle, letterSpacing: '0.08em', fontWeight: 700, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
                    placeholder="8V-XXXX-XXXX"
                  />
                </label>

                {libraryError && <p className="rpm-error" style={{ marginTop: 0 }}>{libraryError}</p>}

                <div className="rpm-actions" style={{ marginTop: '6px' }}>
                  <button type="submit" className="rpm-btn rpm-btn--primary" disabled={libraryLoading}>
                    {libraryLoading
                      ? (isCn ? '正在验证订单号…' : isId ? 'Memeriksa Order ID…' : 'Checking Order ID…')
                      : (isCn ? '打开已购研究报告 →' : isId ? 'Buka Akses via Order ID →' : 'Access My Papers →')}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="rpm-reminder-box">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', width: '100%' }}>
                    <strong>📌 {isCn ? '请务必保存此订单号以便日后再次访问：' : isId ? 'Simpan Order ID Anda untuk Akses Kapan Saja:' : 'Save Your Order ID for Future Re-Downloads:'}</strong>
                    <button
                      type="button"
                      className="rpm-copy-chip"
                      onClick={() => copyOrderId(libraryData.active_order_id)}
                    >
                      {copiedOrderId ? (isCn ? '✓ 已复制' : isId ? '✓ Tersalin' : '✓ Copied') : (isCn ? '复制订单号' : isId ? 'Salin Order ID' : 'Copy Order ID')}
                    </button>
                  </div>
                  <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontWeight: 800, fontSize: '14px', letterSpacing: '0.06em', color: '#FEF08A' }}>
                    {libraryData.active_order_id}
                  </span>
                </div>

                <div className="rpm-lib-bar">
                  <div>
                    <div className="rpm-lib-bar__lbl">{isCn ? '已验证订单号' : isId ? 'Order ID Terverifikasi' : 'Verified Order ID'}</div>
                    <div className="rpm-lib-bar__val" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>{libraryData.active_order_id}</div>
                  </div>
                  <button
                    type="button"
                    className="rpm-lib-change"
                    onClick={() => {
                      setLibraryData(null);
                      setLibraryError('');
                    }}
                  >
                    {isCn ? '输入其他订单号' : isId ? 'Ganti Order ID' : 'Switch Order ID'}
                  </button>
                </div>

                {/* Section 1: Purchased Papers */}
                <div>
                  <div className="rpm-sec-head">
                    {isCn
                      ? `已购买的研究报告 (${libraryData.purchased?.length || 0})`
                      : isId
                      ? `Paper yang Sudah Dibeli (${libraryData.purchased?.length || 0})`
                      : `Your Purchased Papers (${libraryData.purchased?.length || 0})`}
                  </div>

                  {libraryData.purchased && libraryData.purchased.length > 0 ? (
                    <div className="rpm-list">
                      {libraryData.purchased.map((item) => (
                        <div key={item.order_id} className="rpm-item rpm-item--owned">
                          <div className="rpm-item__meta">
                            <span className="rpm-owned-badge">✓ {isCn ? '已购' : isId ? 'Lunas' : 'Owned'}</span>
                            <span>{item.order_id}</span>
                          </div>
                          <div className="rpm-item__title">
                            {getLocalizedTitle(item.title, lang)}
                          </div>
                          <div className="rpm-item__btns">
                            <a href={item.view_url} className="rpm-mini-btn rpm-mini-btn--primary">
                              👁 {isCn ? '预览阅读' : isId ? 'Preview PDF' : 'Preview PDF'}
                            </a>
                            <a href={item.download_url} download className="rpm-mini-btn rpm-mini-btn--ghost">
                              ⬇ {isCn ? '下载 PDF' : isId ? 'Download' : 'Download'}
                            </a>
                            {item.invoice_url && (
                              <a href={item.invoice_url} download className="rpm-mini-btn rpm-mini-btn--ghost">
                                🧾 {isCn ? '发票' : isId ? 'Invoice' : 'Invoice'}
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rpm-empty">
                      {isCn
                        ? '尚未找到已完成的购买记录。您可从下方选购研究报告。'
                        : isId
                        ? 'Belum ada paper lunas tercatat. Silakan pilih paper di bawah untuk membeli.'
                        : 'No completed paper purchases found yet. Select a paper below to buy.'}
                    </div>
                  )}
                </div>

                {/* Section 2: Other Available Papers to Buy */}
                {otherAvailablePapers.length > 0 && (
                  <div>
                    <div className="rpm-sec-head">
                      {isCn
                        ? '购买其他研究报告'
                        : isId
                        ? 'Beli Research Paper Lainnya'
                        : 'Purchase Additional Papers'}
                    </div>
                    <div className="rpm-list">
                      {otherAvailablePapers.map((item) => (
                        <div key={item.slug} className="rpm-item">
                          <div className="rpm-item__title">
                            {getLocalizedTitle(item.title, lang)}
                          </div>
                          <div className="rpm-item__buy-row">
                            <span className="rpm-item__price">{formatRupiah(item.price_idr)}</span>
                            <button
                              type="button"
                              className="rpm-mini-btn rpm-mini-btn--primary"
                              onClick={() => handleSelectPaperToBuy(item)}
                            >
                              {isCn ? '立即购买 →' : isId ? 'Beli Paper →' : 'Buy Paper →'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .rpm-overlay {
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
        .rpm-dialog {
          width: 100%;
          max-width: 540px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 22px;
          background: linear-gradient(180deg, #141824 0%, #0D1017 100%);
          border: 1px solid rgba(230, 57, 70, 0.42);
          box-shadow: 0 28px 75px rgba(0, 0, 0, 0.85);
          color: #FFFFFF;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .rpm-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
          padding: 20px 24px 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        }
        .rpm-kicker {
          display: inline-block;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #E63946;
          margin-bottom: 4px;
        }
        .rpm-title {
          margin: 0;
          font-size: 20px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .rpm-close {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #FFFFFF;
          font-size: 20px;
          line-height: 1;
          cursor: pointer;
          flex-shrink: 0;
        }
        .rpm-tabs {
          display: flex;
          gap: 8px;
          padding: 12px 24px 0;
        }
        .rpm-tab {
          flex: 1;
          padding: 9px 12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.68);
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .rpm-tab.is-active {
          background: rgba(230, 57, 70, 0.16);
          border-color: rgba(230, 57, 70, 0.55);
          color: #FFFFFF;
        }
        .rpm-body {
          padding: 18px 24px 24px;
        }
        .rpm-summary-card {
          padding: 14px 16px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          margin-bottom: 16px;
        }
        .rpm-summary-title {
          font-size: 14.5px;
          font-weight: 700;
          color: #FFFFFF;
        }
        .rpm-summary-sub {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.58);
          margin-top: 4px;
        }
        .rpm-summary-price-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-top: 10px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 13px;
          color: rgba(255, 255, 255, 0.72);
        }
        .rpm-strike {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.45);
          text-decoration: line-through;
          margin-right: 8px;
        }
        .rpm-price {
          font-size: 18px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .rpm-fields {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .rpm-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.78);
        }
        .rpm-label-hint {
          font-weight: 500;
          color: rgba(255, 255, 255, 0.48);
        }
        .rpm-reminder-box {
          padding: 11px 13px;
          border-radius: 10px;
          background: rgba(245, 158, 11, 0.11);
          border: 1px solid rgba(245, 158, 11, 0.4);
          color: #FDE68A;
          font-size: 12px;
          line-height: 1.5;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 5px;
        }
        .rpm-reminder-box strong {
          font-size: 12.5px;
          color: #FEF3C7;
        }
        .rpm-copy-chip {
          background: rgba(245, 158, 11, 0.22);
          border: 1px solid rgba(245, 158, 11, 0.55);
          color: #FEF3C7;
          border-radius: 7px;
          padding: 4px 10px;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
        }
        .rpm-info {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.72);
        }
        .rpm-error {
          margin: 12px 0 0;
          font-size: 13px;
          color: #F87171;
        }
        .rpm-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 18px;
        }
        .rpm-btn {
          width: 100%;
          padding: 13px 18px;
          border-radius: 999px;
          border: none;
          font-size: 14px;
          font-weight: 750;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .rpm-btn--primary {
          background: linear-gradient(135deg, #E63946 0%, #B81D2A 100%);
          color: #FFFFFF;
          box-shadow: 0 8px 24px rgba(230, 57, 70, 0.42);
        }
        .rpm-btn--primary:hover:not(:disabled) {
          transform: translateY(-1px);
        }
        .rpm-btn-text {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.62);
          font-size: 13px;
          cursor: pointer;
          padding: 6px;
        }
        .rpm-lib-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
        }
        .rpm-lib-bar__lbl {
          font-size: 10.5px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.5);
        }
        .rpm-lib-bar__val {
          font-size: 13.5px;
          font-weight: 700;
          color: #FFFFFF;
        }
        .rpm-lib-change {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #FFFFFF;
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
        }
        .rpm-sec-head {
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #ff8a93;
          margin-bottom: 10px;
        }
        .rpm-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .rpm-item {
          padding: 13px 14px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.09);
        }
        .rpm-item--owned {
          border-color: rgba(74, 222, 128, 0.32);
          background: rgba(34, 197, 94, 0.06);
        }
        .rpm-item__meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.55);
          margin-bottom: 4px;
        }
        .rpm-owned-badge {
          color: #4ADE80;
          font-weight: 800;
        }
        .rpm-item__title {
          font-size: 14px;
          font-weight: 700;
          line-height: 1.4;
          color: #FFFFFF;
          margin-bottom: 10px;
        }
        .rpm-item__btns {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .rpm-item__buy-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .rpm-item__price {
          font-size: 14px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .rpm-mini-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 12px;
          border-radius: 8px;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
          border: none;
          cursor: pointer;
        }
        .rpm-mini-btn--primary {
          background: #E63946;
          color: #FFFFFF;
        }
        .rpm-mini-btn--ghost {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
        }
        .rpm-empty {
          padding: 14px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px dashed rgba(255, 255, 255, 0.14);
          font-size: 13px;
          color: rgba(255, 255, 255, 0.65);
        }
      `}</style>
    </div>,
    document.body
  );
}
