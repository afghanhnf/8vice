import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import Link from '@/Components/LocalizedLink';
import { useTranslation } from '@/Contexts/TranslationContext';
import { copyTextToClipboard } from '@/utils/researchPaperHelper';

function getTitle(t, lang) {
  if (!t) return '';
  if (typeof t === 'string') return t;
  return (lang === 'cn' ? t.cn : lang === 'id' ? t.id : t.en) || t.en || t.id || t.cn || '';
}

export default function PaperViewer({ order }) {
  const { lang } = useTranslation();
  const isId = lang === 'id';
  const isCn = lang === 'cn';
  const [copiedId, setCopiedId] = useState(false);

  const copyOrderId = async () => {
    if (!order?.order_id) return;
    const ok = await copyTextToClipboard(order.order_id);
    if (ok) {
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2200);
    }
  };

  const title = getTitle(order?.insight_title, lang) || '8 Vice Research Paper';
  const previewSrc = order?.inline_url ? `${order.inline_url}#view=FitH&toolbar=1&navpanes=0` : '';

  return (
    <div className="pv-shell">
      <Head title={`${title} — PDF Preview`} />

      {/* Google Drive-style Top Action Bar */}
      <header className="pv-topbar">
        <div className="pv-topbar__left">
          <Link href="/insights" className="pv-back-btn" title={isCn ? '返回洞察页面' : isId ? 'Kembali ke Insights' : 'Back to Insights'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M19 12H5" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </Link>

          <div className="pv-doc-badge" aria-hidden="true">PDF</div>

          <div className="pv-doc-meta">
            <h1 className="pv-doc-title">{title}</h1>
            <div className="pv-doc-sub">
              <span className="pv-paid-pill">
                ✓ {isCn ? '已授权' : isId ? 'Akses Lunas' : 'Unlocked'} · <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>{order?.order_id}</span>
              </span>
              {order?.order_id && (
                <button type="button" onClick={copyOrderId} className="pv-copy-btn">
                  {copiedId ? (isCn ? '✓ 已复制订单号' : isId ? '✓ Order ID Disalin' : '✓ Copied') : (isCn ? '保存/复制订单号' : isId ? 'Salin Order ID (Simpan)' : 'Copy Order ID (Save)')}
                </button>
              )}
              {order?.pages_count && <span>· {order.pages_count} {isCn ? '页' : isId ? 'Halaman' : 'Pages'}</span>}
              {order?.buyer_name && <span>· {order.buyer_name}</span>}
            </div>
          </div>
        </div>

        <div className="pv-topbar__actions">
          {order?.invoice_url && (
            <a
              href={order.invoice_url}
              download
              className="pv-btn pv-btn--ghost"
            >
              <span>🧾 {isCn ? '下载发票' : isId ? 'Invoice PDF' : 'Invoice PDF'}</span>
            </a>
          )}

          {order?.inline_url && (
            <a
              href={order.inline_url}
              target="_blank"
              rel="noopener noreferrer"
              className="pv-btn pv-btn--ghost"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>{isCn ? '新窗口打开' : isId ? 'Buka Tab Baru' : 'Open New Tab'}</span>
            </a>
          )}

          {order?.download_url && (
            <a href={order.download_url} download className="pv-btn pv-btn--primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{isCn ? '下载 PDF' : isId ? 'Download PDF' : 'Download PDF'}</span>
            </a>
          )}
        </div>
      </header>

      {/* Main Centered PDF Preview Viewport */}
      <main className="pv-canvas">
        <div className="pv-stage">
          {previewSrc ? (
            <iframe
              src={previewSrc}
              title={title}
              className="pv-iframe"
            />
          ) : (
            <div className="pv-empty">
              {isCn ? '无法加载文档预览。' : isId ? 'Pratinjau dokumen tidak tersedia.' : 'Document preview unavailable.'}
            </div>
          )}
        </div>

        <div className="pv-mobile-bar">
          <span>
            {isCn
              ? '如果手机浏览器未显示预览，请直接打开或下载 PDF：'
              : isId
              ? 'Jika pratinjau tidak tampil di layar HP, buka atau unduh langsung:'
              : 'If preview does not render on mobile, open or download directly:'}
          </span>
          <div className="pv-mobile-bar__btns">
          {order?.inline_url && (
              <a href={order.inline_url} target="_blank" rel="noopener noreferrer" className="pv-btn pv-btn--ghost">
                {isCn ? '打开 PDF' : isId ? 'Buka PDF' : 'Open PDF'}
              </a>
            )}
            {order?.invoice_url && (
              <a href={order.invoice_url} download className="pv-btn pv-btn--ghost">
                🧾 {isCn ? '发票 PDF' : isId ? 'Invoice PDF' : 'Invoice PDF'}
              </a>
            )}
            {order?.download_url && (
              <a href={order.download_url} download className="pv-btn pv-btn--primary">
                ⬇ Download PDF
              </a>
            )}
          </div>
        </div>
      </main>

      <style>{`
        .pv-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #0B0D13;
          color: #FFFFFF;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .pv-topbar {
          position: sticky;
          top: 0;
          z-index: 40;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 24px;
          background: rgba(15, 18, 26, 0.96);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        }
        .pv-topbar__left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .pv-back-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          flex-shrink: 0;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .pv-back-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(230, 57, 70, 0.55);
        }
        .pv-doc-badge {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: #E63946;
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.06em;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pv-doc-meta {
          min-width: 0;
        }
        .pv-doc-title {
          margin: 0;
          font-size: 15px;
          font-weight: 700;
          color: #FFFFFF;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 54vw;
        }
        .pv-doc-sub {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 2px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.58);
        }
        .pv-paid-pill {
          color: #4ADE80;
          font-weight: 600;
        }
        .pv-copy-btn {
          background: rgba(245, 158, 11, 0.14);
          border: 1px solid rgba(245, 158, 11, 0.42);
          color: #FDE68A;
          border-radius: 6px;
          padding: 2px 8px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }
        .pv-topbar__actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .pv-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.15s ease, background 0.2s ease;
        }
        .pv-btn:hover {
          transform: translateY(-1px);
        }
        .pv-btn--primary {
          background: #E63946;
          color: #FFFFFF;
          box-shadow: 0 8px 22px rgba(230, 57, 70, 0.35);
        }
        .pv-btn--primary:hover {
          background: #F04754;
        }
        .pv-btn--ghost {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: rgba(255, 255, 255, 0.9);
        }
        .pv-btn--ghost:hover {
          background: rgba(255, 255, 255, 0.11);
        }
        .pv-canvas {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
          background:
            radial-gradient(circle at top center, rgba(230, 57, 70, 0.08), transparent 45%),
            #0B0D13;
        }
        .pv-stage {
          width: 100%;
          max-width: 1080px;
          height: calc(100vh - 110px);
          min-height: 540px;
          border-radius: 14px;
          overflow: hidden;
          background: #161A24;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
        }
        .pv-iframe {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
          background: #1B202C;
        }
        .pv-empty {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.65);
        }
        .pv-mobile-bar {
          display: none;
          width: 100%;
          max-width: 1080px;
          margin-top: 14px;
          padding: 14px 16px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 13px;
          color: rgba(255, 255, 255, 0.78);
          gap: 12px;
          flex-direction: column;
        }
        .pv-mobile-bar__btns {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .pv-topbar {
            padding: 10px 14px;
          }
          .pv-doc-title {
            max-width: 48vw;
            font-size: 13.5px;
          }
          .pv-btn--ghost {
            display: none;
          }
          .pv-canvas {
            padding: 12px;
          }
          .pv-stage {
            height: 68vh;
            min-height: 400px;
          }
          .pv-mobile-bar {
            display: flex;
          }
          .pv-mobile-bar .pv-btn--ghost {
            display: inline-flex;
          }
        }
      `}</style>
    </div>
  );
}
