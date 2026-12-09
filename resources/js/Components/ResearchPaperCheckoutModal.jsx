import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import axios from 'axios';
import { useTranslation } from '@/Contexts/TranslationContext';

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

  // Auto-detect prior purchases when buyer types email in checkout
  const [detectedCount, setDetectedCount] = useState(0);
  const [detectedForEmail, setDetectedForEmail] = useState('');

  // Email library state
  const [lookupEmail, setLookupEmail] = useState('');
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [libraryError, setLibraryError] = useState('');
  const [libraryData, setLibraryData] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setActivePaper(paper || null);
    setMode(paper ? initialMode : 'library');
    setCheckoutError('');
    setLibraryError('');
    setDetectedCount(0);
    setDetectedForEmail('');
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

  // Lightweight background email check while in checkout tab
  useEffect(() => {
    if (!isOpen || mode !== 'checkout') return undefined;
    const email = checkoutForm.buyer_email.trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setDetectedCount(0);
      setDetectedForEmail('');
      return undefined;
    }

    const timer = setTimeout(async () => {
      try {
        const { data } = await axios.post('/papers/library', { email, check_only: true });
        if (data?.exists && data?.count > 0) {
          setDetectedCount(Number(data.count));
          setDetectedForEmail(email);
        } else {
          setDetectedCount(0);
          setDetectedForEmail('');
        }
      } catch {
        // Silent fallback on background check
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [checkoutForm.buyer_email, isOpen, mode]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  const loadLibrary = async (emailOverride = null) => {
    const targetEmail = (emailOverride ?? lookupEmail).trim().toLowerCase();
    if (!targetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
      setLibraryError(
        isCn ? '请输入有效的电子邮箱地址。' : isId ? 'Masukkan alamat email yang valid.' : 'Please enter a valid email address.'
      );
      return;
    }

    setLookupEmail(targetEmail);
    setLibraryLoading(true);
    setLibraryError('');
    try {
      const { data } = await axios.post('/papers/library', { email: targetEmail });
      setLibraryData(data);
    } catch (err) {
      setLibraryError(
        err?.response?.data?.message ||
        (isCn ? '无法查询该邮箱的购买记录。' : isId ? 'Gagal memeriksa riwayat pembelian email.' : 'Unable to check purchases for this email.')
      );
    } finally {
      setLibraryLoading(false);
    }
  };

  const switchToLibraryWithEmail = (email) => {
    setMode('library');
    setLookupEmail(email);
    loadLibrary(email);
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
      buyer_email: prev.buyer_email || libraryData?.email || lookupEmail || '',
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
      if (data?.payment_link_url) {
        window.location.href = data.payment_link_url;
        return;
      }
      setCheckoutError(
        isCn ? '无法创建付款链接。' : isId ? 'Gagal membuat tautan pembayaran.' : 'Unable to create a payment link.'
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
                ? (isCn ? '邮箱报告书库 · 免登录' : isId ? 'PUSTAKA EMAIL · TANPA LOGIN' : 'EMAIL LIBRARY · NO LOGIN')
                : (isCn ? '安全结账 · SUMOPOD' : isId ? 'CHECKOUT AMAN · SUMOPOD' : 'SECURE CHECKOUT · SUMOPOD')}
            </span>
            <h3 className="rpm-title">
              {mode === 'library'
                ? (isCn ? '通过邮箱找回并阅读报告' : isId ? 'Akses & Download Ulang Paper' : 'Access & Re-Download Papers')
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
            onClick={() => {
              setMode('library');
              if (!libraryData && checkoutForm.buyer_email) {
                setLookupEmail(checkoutForm.buyer_email);
              }
            }}
          >
            {isCn ? '已购用户？通过邮箱进入' : isId ? 'Sudah Pernah Beli? Cek Email' : 'Already Purchased? Use Email'}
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
                Email * <span className="rpm-label-hint">({isCn ? '用于日后找回报告' : isId ? 'untuk akses & download ulang kapan saja' : 'used to re-access & download anytime'})</span>
                <input
                  type="email"
                  required
                  value={checkoutForm.buyer_email}
                  onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_email: e.target.value }))}
                  style={inputStyle}
                  placeholder="you@company.com"
                />
              </label>

              {detectedCount > 0 && detectedForEmail && (
                <div className="rpm-detected-box">
                  <span>
                    ✓ {isCn
                      ? `该邮箱已购买过 ${detectedCount} 份 8vice 研究报告。`
                      : isId
                      ? `Email ini tercatat sudah memiliki ${detectedCount} research paper di 8vice.`
                      : `This email already owns ${detectedCount} research paper(s) on 8vice.`}
                  </span>
                  <button
                    type="button"
                    className="rpm-detected-btn"
                    onClick={() => switchToLibraryWithEmail(detectedForEmail)}
                  >
                    {isCn ? '查看并下载已购报告 / 购买其他报告 →' : isId ? 'Masuk ke Email & Download Lagi →' : 'Open My Email Library →'}
                  </button>
                </div>
              )}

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
                    ? '输入您购买时填写的邮箱，即可重新在线预览、下载已购报告（无需担心链接丢失或文件损坏），同时也可继续选购其他研究报告。'
                    : isId
                    ? 'Masukkan email yang Anda gunakan saat checkout untuk membuka pratinjau, mengunduh ulang paper yang sudah dibeli, atau membeli paper lainnya.'
                    : 'Enter the email used at checkout to preview or re-download your purchased papers, or purchase additional titles.'}
                </p>

                <label className="rpm-label">
                  {isCn ? '购买时使用的邮箱' : isId ? 'Email Pembelian' : 'Purchase Email'} *
                  <input
                    type="email"
                    required
                    value={lookupEmail}
                    onChange={(e) => setLookupEmail(e.target.value)}
                    style={inputStyle}
                    placeholder="you@company.com"
                  />
                </label>

                {libraryError && <p className="rpm-error" style={{ marginTop: 0 }}>{libraryError}</p>}

                <div className="rpm-actions" style={{ marginTop: '6px' }}>
                  <button type="submit" className="rpm-btn rpm-btn--primary" disabled={libraryLoading}>
                    {libraryLoading
                      ? (isCn ? '查询中…' : isId ? 'Memeriksa Email…' : 'Checking Email…')
                      : (isCn ? '查看我的研究报告 →' : isId ? 'Buka Akses via Email →' : 'Access My Papers →')}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div className="rpm-lib-bar">
                  <div>
                    <div className="rpm-lib-bar__lbl">{isCn ? '当前邮箱' : isId ? 'Akses Email' : 'Signed Email'}</div>
                    <div className="rpm-lib-bar__val">{libraryData.email}</div>
                  </div>
                  <button
                    type="button"
                    className="rpm-lib-change"
                    onClick={() => {
                      setLibraryData(null);
                      setLibraryError('');
                    }}
                  >
                    {isCn ? '更换邮箱' : isId ? 'Ganti Email' : 'Change Email'}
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
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rpm-empty">
                      {isCn
                        ? '该邮箱尚未有已完成的购买记录。您可从下方选购研究报告。'
                        : isId
                        ? 'Belum ada paper yang lunas tercatat untuk email ini. Silakan pilih paper di bawah untuk membeli.'
                        : 'No completed paper purchases found for this email yet. Select a paper below to buy.'}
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
        .rpm-detected-box {
          padding: 11px 13px;
          border-radius: 10px;
          background: rgba(34, 197, 94, 0.12);
          border: 1px solid rgba(34, 197, 94, 0.42);
          color: #BBF7D0;
          font-size: 12.5px;
          line-height: 1.5;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
        }
        .rpm-detected-btn {
          background: transparent;
          border: none;
          padding: 0;
          color: #4ADE80;
          font-size: 12.5px;
          font-weight: 800;
          cursor: pointer;
          text-decoration: underline;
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
