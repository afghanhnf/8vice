import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import axios from 'axios';
import SeoHead from '@/Components/SeoHead';
import Link from '@/Components/LocalizedLink';
import MainLayout from '@/Layouts/MainLayout';
import { useTranslation } from '@/Contexts/TranslationContext';
import { getArticleExtras } from '@/data/articleExtras';
import { getResearchPaperBySlug } from '@/data/researchPapers';
import { normalizeResearchPaper } from '@/utils/researchPaperHelper';

export default function ArticleDetail({ insight, relatedInsights = [] }) {
  if (!insight) return null;

  const { lang } = useTranslation();
  const isId = lang === 'id';
  const isCn = lang === 'cn';
  const contentRef = useRef(null);

  const [tocItems, setTocItems] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  /* Lightbox State for Article Images */
  const [lightboxImg, setLightboxImg] = useState(null);

  /* Copy Link Feedback State */
  const [copiedType, setCopiedType] = useState('');

  /* China Research Paper & Scalev Checkout State */
  const researchPaper = useMemo(() => getResearchPaperBySlug(insight?.slug), [insight?.slug]);
  const normalizedPaper = useMemo(() => {
    if (!insight?.is_research_paper && !researchPaper) return null;
    return normalizeResearchPaper(insight, researchPaper, lang);
  }, [insight, researchPaper, lang]);
  const [isPaperUnlocked, setIsPaperUnlocked] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ buyer_name: '', buyer_email: '', buyer_whatsapp: '' });
  const [checkoutProcessing, setCheckoutProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [readerActivePage, setReaderActivePage] = useState(1);

  /* Body scroll lock + Escape close for Lightbox & Checkout modals */
  useEffect(() => {
    const isModalOpen = Boolean(lightboxImg || isCheckoutModalOpen);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImg) setLightboxImg(null);
        if (isCheckoutModalOpen && !checkoutProcessing) setIsCheckoutModalOpen(false);
      }
    };
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxImg, isCheckoutModalOpen, checkoutProcessing]);

  const handlePaperRedirectOrCheckout = () => {
    setCheckoutError('');
    setIsCheckoutModalOpen(true);
  };

  const checkoutInputStyle = {
    width: '100%',
    marginTop: '6px',
    padding: '11px 13px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.16)',
    background: 'rgba(255,255,255,0.05)',
    color: '#fff',
    fontSize: '14px',
    outline: 'none',
  };

  const submitCheckout = async (e) => {
    e.preventDefault();
    if (checkoutProcessing || !normalizedPaper?.slug) return;
    setCheckoutError('');
    setCheckoutProcessing(true);
    try {
      const { data } = await axios.post(`/insights/${normalizedPaper.slug}/checkout`, checkoutForm);
      if (data?.payment_link_url) {
        window.location.href = data.payment_link_url;
        return;
      }
      setCheckoutError(isCn ? '无法创建付款链接。' : isId ? 'Gagal membuat tautan pembayaran.' : 'Unable to create a payment link.');
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        (isCn ? 'Terjadi kesalahan, silakan coba lagi.' : isId ? 'Terjadi kesalahan, silakan coba lagi.' : 'Something went wrong, please try again.');
      setCheckoutError(message);
    } finally {
      setCheckoutProcessing(false);
    }
  };

  const getLocalized = (val) => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return (isCn ? val.cn : isId ? val.id : val.en) || val.en || val.id || '';
  };

  const titleText = getLocalized(insight.t || insight.title);
  const excerptText = getLocalized(insight.excerpt || insight.description);
  const bodyHtml = getLocalized(insight.body);

  const extras = getArticleExtras(insight);
  const hasFaqs = extras.faqs.length > 0;
  const hasReferences = extras.references.length > 0;

  const coverUrl = insight.cover
    ? insight.cover.startsWith('/') || insight.cover.startsWith('http')
      ? insight.cover
      : `/storage/${insight.cover}`
    : '/images/market_intelligence_hero.webp';

  /* Build Dynamic Table of Contents (Daftar Isi) cleanly from H2/H3 in prose + Research Paper */
  useEffect(() => {
    if (!contentRef.current) return;

    const headingElements = contentRef.current.querySelectorAll('h2, h3');
    const scanned = [];

    headingElements.forEach((h, idx) => {
      const text = (h.innerText || h.textContent || '').trim();
      if (!text) return;

      const slugId =
        h.id ||
        text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') ||
        `section-${idx + 1}`;

      h.id = slugId;
      h.style.scrollMarginTop = '108px';

      scanned.push({
        id: slugId,
        text,
        level: h.tagName.toLowerCase()
      });
    });

    if (normalizedPaper) {
      scanned.push({
        id: 'article-research-paper',
        text: isCn ? '研究报告与付费解锁权限' : isId ? 'Dokumen Riset & Akses Laporan' : 'Research Paper & Document Access',
        level: 'h2'
      });
    }

    if (hasFaqs) {
      scanned.push({
        id: 'article-faq',
        text: isCn ? '常见问题解答' : isId ? 'Tanya Jawab (FAQ)' : 'Frequently Asked Questions',
        level: 'h2'
      });
    }

    if (hasReferences) {
      scanned.push({
        id: 'article-references',
        text: isCn ? '参考法规与文献' : isId ? 'Rujukan & Referensi' : 'References & Citations',
        level: 'h2'
      });
    }

    setTocItems(scanned);
    if (scanned.length > 0) {
      setActiveId(scanned[0].id);
    }
  }, [bodyHtml, lang, hasFaqs, hasReferences, isId, isCn, normalizedPaper]);

  /* Scroll-spy for TOC + Reading Progress Bar */
  useEffect(() => {
    const handleScroll = () => {
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop;
      const scrollHeight = docEl.scrollHeight - docEl.clientHeight;
      const pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
      setReadingProgress(pct);

      const scrollPos = scrollTop + 160;
      let currentActive = '';

      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPos >= top) {
            currentActive = item.id;
          }
        }
      }

      if (currentActive) {
        setActiveId(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  const handleTocClick = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(targetId);
      setMobileTocOpen(false);
      if (window.history.pushState) {
        window.history.pushState(null, '', `#${targetId}`);
      }
    }
  };

  const canonicalUrl =
    typeof window !== 'undefined'
      ? window.location.origin + (isCn ? '/cn' : isId ? '/id' : '') + `/insights/${insight.slug}`
      : `https://8vice.com/insights/${insight.slug}`;

  const handleCopy = (type, text) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(''), 2400);
    }
  };

  return (
    <MainLayout>
      <SeoHead article={insight} />

      {/* Top Reading Progress Bar */}
      <div className="ad-progress-track" aria-hidden="true">
        <div className="ad-progress-bar" style={{ width: `${readingProgress}%` }} />
      </div>

      <article className="ad-page">
        {/* ================================================================
            00 · ARTICLE EXECUTIVE HERO BANNER
            ================================================================ */}
        <header className="ad-hero">
          <div className="ad-hero__bg-wrap">
            <img
              src={coverUrl}
              alt={titleText}
              className="ad-hero__bg-img"
              loading="lazy"
              decoding="async"
            />
            <div className="ad-hero__bg-shade" />
            <div className="ad-hero__grid-overlay" />
          </div>

          <div className="container ad-hero__container">
            <div className="ad-hero__top-bar">
              <nav className="ad-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">{isCn ? '首页' : isId ? 'Beranda' : 'Home'}</Link>
                <span>/</span>
                <Link href="/insights">{isCn ? '洞察与合作伙伴' : isId ? 'Wawasan & Kemitraan' : 'Insights & Partnerships'}</Link>
                <span>/</span>
                <span className="ad-breadcrumb__current">{insight.cat || 'Briefing'}</span>
              </nav>

              <Link href="/insights" className="ad-back-pill">
                <span>←</span>
                <span>{isCn ? '返回全部洞察' : isId ? 'Kembali ke Semua Wawasan' : 'Back to All Insights'}</span>
              </Link>
            </div>

            <div className="ad-hero__meta-pills">
              <span className="ad-cat-badge">
                <span className="ad-dot" />
                {insight.cat || 'STRATEGIC INSIGHT'}
              </span>
              <span className="ad-meta-chip">{insight.rt || '8 min read'}</span>
              <span className="ad-meta-chip">{insight.date || '2026'}</span>
              <span className="ad-meta-chip ad-meta-chip--verified">
                ✓ {isCn ? '8 Vice 认证研究简报' : isId ? 'Kajian Terverifikasi 8 Vice' : '8 Vice Verified Briefing'}
              </span>
            </div>

            <h1 className="ad-hero__title">{titleText}</h1>
            <p className="ad-hero__lead">{excerptText}</p>

            {/* Author & Quick Action Bar */}
            <div className="ad-hero__author-bar">
              <div className="ad-author">
                <div className="ad-author__avatar">
                  {(insight.author_name || '8V')
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </div>
                <div>
                  <div className="ad-author__name">
                    {insight.author_name || '8 Vice Strategic Advisory'}
                  </div>
                  <div className="ad-author__role">
                    {insight.author_role || (isCn ? '跨境走廊战略情报组' : isId ? 'Intelijen Koridor Lintas Batas' : 'Cross-Border Corridor Intelligence')}
                  </div>
                </div>
              </div>

              <div className="ad-hero__tools">
                <button
                  type="button"
                  onClick={() => handleCopy('url', canonicalUrl)}
                  className="ad-tool-btn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <span>
                    {copiedType === 'url'
                      ? isCn
                        ? '链接已复制！'
                        : isId
                        ? 'Tautan Disalin!'
                        : 'Link Copied!'
                      : isCn
                        ? '复制链接'
                        : isId
                        ? 'Salin Tautan'
                        : 'Copy Link'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="ad-tool-btn"
                >
                  <span>{isCn ? '打印 / PDF' : isId ? 'Cetak / PDF' : 'Print Brief'}</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* ================================================================
            01 · MAIN EDITORIAL LAYOUT (Content Column + Sticky Intelligence Sidebar)
            ================================================================ */}
        <section className="ad-main-section">
          <div className="container ad-main-container">
            <div className="ad-layout-grid">
              {/* ============================================================
                  LEFT / MAIN COLUMN: Cover + Mobile TOC + Prose + Gallery + Backlinks + FAQ + References
                  ============================================================ */}
              <div className="ad-content-col">
                {/* Primary Featured Image with Caption */}
                <figure className="ad-cover-figure">
                  <div
                    className="ad-cover-figure__frame"
                    onClick={() =>
                      setLightboxImg({
                        src: coverUrl,
                        tag: insight.cat || 'FEATURED VISUAL',
                        caption: titleText
                      })
                    }
                  >
                    <img
                      src={coverUrl}
                      alt={titleText}
                      className="ad-cover-figure__img"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="ad-cover-figure__zoom">
                      🔍 {isCn ? '点击放大图片' : isId ? 'Perbesar Gambar' : 'Click to Enlarge'}
                    </span>
                  </div>
                  <figcaption className="ad-cover-figure__caption">
                    <span className="ad-cover-figure__caption-tag">
                      {isCn ? '主视觉图 01' : isId ? 'GAMBAR UTAMA' : 'FIGURE 01'}
                    </span>
                    <span>{excerptText}</span>
                  </figcaption>
                </figure>

                {/* Collapsible Mobile / Inline Table of Contents (Daftar Isi) */}
                {tocItems.length > 0 && (
                  <div className="ad-inline-toc">
                    <button
                      type="button"
                      onClick={() => setMobileTocOpen(!mobileTocOpen)}
                      className="ad-inline-toc__toggle"
                    >
                      <div className="ad-inline-toc__toggle-left">
                        <span className="ad-dot" />
                        <span>
                          {isCn
                            ? `文章目录 (${tocItems.length} 个章节)`
                            : isId
                            ? `Daftar Isi Artikel (${tocItems.length} Bagian)`
                            : `Table of Contents (${tocItems.length} Sections)`}
                        </span>
                      </div>
                      <span>{mobileTocOpen ? '▲' : '▼'}</span>
                    </button>

                    {mobileTocOpen && (
                      <ol className="ad-inline-toc__list">
                        {tocItems.map((item, idx) => (
                          <li key={item.id} className={item.level === 'h3' ? 'is-sub' : ''}>
                            <a href={`#${item.id}`} onClick={(e) => handleTocClick(e, item.id)}>
                              <span className="ad-inline-toc__num">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{item.text}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}

                {/* Article HTML Body */}
                <div
                  ref={contentRef}
                  className="ad-prose"
                  dangerouslySetInnerHTML={{
                    __html: bodyHtml || '<p>Content will be updated soon.</p>'
                  }}
                />

                {/* ==========================================================
                    01.5 RESEARCH PAPER & LOCKED PAYWALL DOCUMENT VIEWER (#article-research-paper)
                    ========================================================== */}
                {normalizedPaper && (
                  <section id="article-research-paper" className="ad-block-section ad-paper-section">
                    <div className="ad-paper-card">
                      {/* Paper Section Header */}
                      <div className="ad-paper-head">
                        <div className="ad-paper-badges-row">
                          <span className="ad-paper-badge-pill">
                            <span className="ad-paper-badge-dot" />
                            {normalizedPaper.badge}
                          </span>
                          <span className={`ad-paper-status-pill ${isPaperUnlocked ? 'is-unlocked' : 'is-locked'}`}>
                            {isPaperUnlocked ? (
                              <>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
                                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                  <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                                </svg>
                                {isCn ? '已解锁 · 授权生效中' : isId ? 'DOKUMEN DIBUKA · LISENSI AKTIF' : 'UNLOCKED · ACTIVE LICENSE'}
                              </>
                            ) : (
                              <>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px', display: 'inline-block', verticalAlign: 'middle' }}>
                                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                {isCn ? '默认锁定 · Scalev 专享保护' : isId ? 'DEFAULT TERKUNCI · AKSES SCALEV' : 'LOCKED PAPER · SCALEV ACCESS'}
                              </>
                            )}
                          </span>
                        </div>

                        <h2 className="ad-paper-title">
                          {normalizedPaper.title}
                        </h2>

                        <p className="ad-paper-subtitle">
                          {normalizedPaper.subtitle}
                        </p>

                        {/* Technical Specifications Strip */}
                        <div className="ad-paper-specs-strip">
                          <div className="ad-paper-spec-item">
                            <span className="ad-paper-spec-lbl">{isCn ? '报告总篇幅' : isId ? 'VOLUME DOKUMEN' : 'TOTAL VOLUME'}</span>
                            <span className="ad-paper-spec-val">{normalizedPaper.pagesCount} Pages Unabridged</span>
                          </div>
                          <div className="ad-paper-spec-item">
                            <span className="ad-paper-spec-lbl">{isCn ? '文件格式' : isId ? 'FORMAT BERKAS' : 'FILE FORMAT'}</span>
                            <span className="ad-paper-spec-val">{normalizedPaper.fileFormat}</span>
                          </div>
                          <div className="ad-paper-spec-item">
                            <span className="ad-paper-spec-lbl">{isCn ? '发布日期' : isId ? 'TANGGAL RILIS' : 'RELEASE DATE'}</span>
                            <span className="ad-paper-spec-val">{normalizedPaper.date}</span>
                          </div>
                          <div className="ad-paper-spec-item">
                            <span className="ad-paper-spec-lbl">{isCn ? '研究机构' : isId ? 'TIM RISET' : 'RESEARCH DESK'}</span>
                            <span className="ad-paper-spec-val">{normalizedPaper.author?.name || '8 Vice Research Desk'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Chapter Table of Contents & Access Status Matrix */}
                      <div className="ad-paper-toc-wrap">
                        <div className="ad-paper-toc-head">
                          <h3 style={{ margin: 0, fontSize: '16.5px', fontWeight: 700, color: '#FFFFFF' }}>
                            {isCn ? '研究报告章节目录与访问权限矩阵' : isId ? 'Daftar Bab Riset & Status Akses Dokumen' : 'Research Chapter Breakdown & Access Matrix'}
                          </h3>
                          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>
                            {isCn ? '第 1–2 章免费预览 · 其余完整章节已锁定' : isId ? 'Pratinjau awal tersedia · Bab lengkap terkunci' : 'Opening preview open · Full paper locked'}
                          </span>
                        </div>

                        <div className="ad-paper-chapters-grid">
                          {normalizedPaper.tocPreview.map((ch) => {
                            const isChUnlocked = isPaperUnlocked || !ch.isLocked;
                            return (
                              <div
                                key={ch.num}
                                className={`ad-paper-chapter-row ${isChUnlocked ? 'is-free' : 'is-locked'}`}
                              >
                                <div className="ad-paper-chapter-info">
                                  <span className="ad-paper-chapter-num">CH. {ch.num}</span>
                                  <span className="ad-paper-chapter-title">
                                    {isCn ? ch.title.cn : isId ? ch.title.id : ch.title.en}
                                  </span>
                                </div>
                                <div className="ad-paper-chapter-meta">
                                  <span className="ad-paper-chapter-pages">{ch.pages}</span>
                                  <span className={`ad-paper-chapter-pill ${isChUnlocked ? 'pill-free' : 'pill-locked'}`}>
                                    {isChUnlocked ? (
                                      <span>✓ {isCn ? '开放预览' : isId ? 'Pratinjau Terbuka' : 'Preview Available'}</span>
                                    ) : (
                                      <span>🔒 {isCn ? '已锁定' : isId ? 'Terkunci' : 'Locked'}</span>
                                    )}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Interactive Document Reader Container */}
                      <div className="ad-paper-viewer-box">
                        {/* PDF Toolbar */}
                        <div className="ad-paper-toolbar">
                          <div className="ad-paper-toolbar-left">
                            <span className="ad-paper-toolbar-icon">📄</span>
                            <span className="ad-paper-toolbar-filename">
                              China-Indonesia-Industrial-Relocation-Blueprint-2026.pdf
                            </span>
                          </div>
                          <div className="ad-paper-toolbar-center">
                            <span className="ad-paper-page-counter">
                              {isCn ? `第 ${readerActivePage} / ${normalizedPaper.pagesCount} 页` : isId ? `Halaman ${readerActivePage} dari ${normalizedPaper.pagesCount}` : `Page ${readerActivePage} of ${normalizedPaper.pagesCount}`}
                            </span>
                          </div>
                          <div className="ad-paper-toolbar-right">
                            <span className="ad-paper-toolbar-zoom">100%</span>
                            <button
                              type="button"
                              className="ad-paper-toolbar-btn"
                              onClick={() => {
                                if (!isPaperUnlocked) {
                                  handlePaperRedirectOrCheckout();
                                }
                              }}
                              title={isPaperUnlocked ? 'Download PDF' : 'Document Locked'}
                            >
                              {isPaperUnlocked ? (isCn ? '⬇ 下载' : '⬇ Unduh') : (isCn ? '🔒 下载' : '🔒 Unduh')}
                            </button>
                          </div>
                        </div>

                        {/* Document Content Area */}
                        <div className="ad-paper-doc-canvas">
                          {/* Page 1 (Always Crisp Preview) */}
                          <div className="ad-paper-doc-page">
                            <div className="ad-paper-page-header">
                              <span>8 VICE CROSS-BORDER STRATEGIC RESEARCH · BILATERAL SERIES</span>
                              <span>REPORT REF: 8V-CHN-2026-04</span>
                            </div>

                            <div className="ad-paper-page-hero">
                              <div className="ad-paper-hero-kicker">
                                {isCn ? '2026–2030 产业落地执行蓝图' : isId ? 'CETAKTAKBIR EKSEKUSI INDUSTRI 2026–2030' : 'INDUSTRIAL EXECUTION BLUEPRINT 2026–2030'}
                              </div>
                              <h1 className="ad-paper-page-title">
                                {normalizedPaper.title}
                              </h1>
                              <p className="ad-paper-page-meta-line">
                                By {normalizedPaper.author?.name || '8 Vice Research Desk'} · {normalizedPaper.date} · Jakarta / Shanghai
                              </p>
                            </div>

                            <div className="ad-paper-page-abstract-box">
                              <h4 style={{ margin: '0 0 10px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#FF7B7B' }}>
                                {isCn ? '执行摘要 (EXECUTIVE ABSTRACT)' : isId ? 'RINGKASAN EKSEKUTIF (EXECUTIVE ABSTRACT)' : 'EXECUTIVE SUMMARY & ABSTRACT'}
                              </h4>
                              <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.7, color: 'rgba(255,255,255,0.88)' }}>
                                &ldquo;{isCn ? normalizedPaper.sampleExcerpt?.cn : isId ? normalizedPaper.sampleExcerpt?.id : normalizedPaper.sampleExcerpt?.en}&rdquo;
                              </p>
                            </div>

                            {/* Sample Key Visual Metrics in Report */}
                            <div className="ad-paper-sample-charts">
                              <div className="ad-paper-sample-chart">
                                <div className="ad-chart-title">{isId ? 'Korelasi Kecepatan BEP Pabrik' : 'Factory BEP Velocity Breakdown'}</div>
                                <div className="ad-chart-bar-wrap">
                                  <div className="ad-chart-label">Lokalisasi Rantai Pasok Tier-2</div>
                                  <div className="ad-chart-bar" style={{ width: '62%' }}>62%</div>
                                </div>
                                <div className="ad-chart-bar-wrap">
                                  <div className="ad-chart-label">Insentif Fiskal Tax Holiday</div>
                                  <div className="ad-chart-bar is-sub" style={{ width: '24%' }}>24%</div>
                                </div>
                                <div className="ad-chart-bar-wrap">
                                  <div className="ad-chart-label">Efisiensi Biaya Logistik Awal</div>
                                  <div className="ad-chart-bar is-sub" style={{ width: '14%' }}>14%</div>
                                </div>
                              </div>

                              <div className="ad-paper-sample-chart">
                                <div className="ad-chart-title">{isId ? 'Distribusi Sektor 120 Korporasi' : 'Sector Distribution (120 Firms)'}</div>
                                <div className="ad-chart-bar-wrap">
                                  <div className="ad-chart-label">EV & Komponen Otomotif</div>
                                  <div className="ad-chart-bar" style={{ width: '34%' }}>34%</div>
                                </div>
                                <div className="ad-chart-bar-wrap">
                                  <div className="ad-chart-label">Elektronik & Energi Surya</div>
                                  <div className="ad-chart-bar" style={{ width: '28%' }}>28%</div>
                                </div>
                                <div className="ad-chart-bar-wrap">
                                  <div className="ad-chart-label">Permesinan & Fabrikasi Logam</div>
                                  <div className="ad-chart-bar is-sub" style={{ width: '22%' }}>22%</div>
                                </div>
                              </div>
                            </div>

                            <div className="ad-paper-page-footer">
                              <span>Page 01 of 58 · Executive Preview</span>
                              <span>Proprietary Copyright © 2026 8 Vice Strategic Advisory. All rights reserved.</span>
                            </div>
                          </div>

                          {/* Page 2 onwards: Blurred & Overlaid when Locked, or Full Unlocked */}
                          {!isPaperUnlocked ? (
                            <div className="ad-paper-locked-overlay-wrap">
                              {/* Background Blurred Faux Pages */}
                              <div className="ad-paper-blurred-pages" aria-hidden="true">
                                <div className="ad-faux-page">
                                  <div className="ad-faux-line ad-faux-line--title" />
                                  <div className="ad-faux-line ad-faux-line--p" />
                                  <div className="ad-faux-line ad-faux-line--p" />
                                  <div className="ad-faux-grid">
                                    <div className="ad-faux-box" />
                                    <div className="ad-faux-box" />
                                    <div className="ad-faux-box" />
                                  </div>
                                  <div className="ad-faux-line ad-faux-line--p" />
                                  <div className="ad-faux-line ad-faux-line--p" />
                                </div>
                                <div className="ad-faux-page">
                                  <div className="ad-faux-line ad-faux-line--title" />
                                  <div className="ad-faux-table">
                                    <div className="ad-faux-row" />
                                    <div className="ad-faux-row" />
                                    <div className="ad-faux-row" />
                                    <div className="ad-faux-row" />
                                  </div>
                                </div>
                              </div>

                              {/* Centered Floating Paywall Access Card */}
                              <div className="ad-paper-paywall-card">
                                <div className="ad-paywall-lock-pulse">
                                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="2.2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                  </svg>
                                </div>

                                <div className="ad-paywall-badge">
                                  {isCn ? '受限访问 · 专有研究报告' : isId ? 'DOKUMEN RISET PROPRIETARY TERKUNCI' : 'RESTRICTED ACCESS · PROPRIETARY RESEARCH PAPER'}
                                </div>

                                <h3 className="ad-paywall-title">
                                  {isCn
                                    ? `解锁完整 ${normalizedPaper.pagesCount} 页深度研究报告`
                                    : isId
                                    ? `Buka Akses Laporan Riset Lengkap (${normalizedPaper.pagesCount} Halaman)`
                                    : `Unlock the Full ${normalizedPaper.pagesCount}-Page Research Paper`}
                                </h3>

                                <p className="ad-paywall-desc">
                                  {normalizedPaper.subtitle}
                                </p>

                                {/* Research Paper Deliverable Card */}
                                <div className="ad-paywall-tiers-grid" style={{ gridTemplateColumns: '1fr' }}>
                                  <div className="ad-paywall-tier-card is-selected">
                                    <div className="ad-tier-ribbon">
                                      {isCn ? '安全结账 · 即时访问' : isId ? 'CHECKOUT AMAN · AKSES INSTAN' : 'SECURE CHECKOUT · INSTANT ACCESS'}
                                    </div>
                                    <div className="ad-tier-header">
                                      <div className="ad-tier-radio">
                                        <span className="ad-radio-dot is-active" />
                                      </div>
                                      <div>
                                        <div className="ad-tier-name">
                                          {isCn ? '完整研究报告与配套数据' : isId ? 'Akses Penuh Research Paper' : 'Full Research Paper Access'}
                                        </div>
                                        <div className="ad-tier-scope">{normalizedPaper.fileFormat}</div>
                                      </div>
                                    </div>
                                    {normalizedPaper.priceIdrFormatted && (
                                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginTop: '12px' }}>
                                        <span className="ad-checkout-price-val">{normalizedPaper.priceIdrFormatted}</span>
                                        {normalizedPaper.originalPriceIdrFormatted && (
                                          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', textDecoration: 'line-through' }}>
                                            {normalizedPaper.originalPriceIdrFormatted}
                                          </span>
                                        )}
                                        {normalizedPaper.priceUsd && (
                                          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>{normalizedPaper.priceUsd}</span>
                                        )}
                                      </div>
                                    )}
                                    {normalizedPaper.includes.length > 0 && (
                                      <ul className="ad-tier-features" style={{ marginTop: '12px' }}>
                                        {normalizedPaper.includes.map((feat, fIdx) => (
                                          <li key={fIdx}>✓ {feat}</li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                </div>

                                {/* Action Buttons — Opens SumoPod Checkout */}
                                <div className="ad-paywall-actions">
                                  <button
                                    type="button"
                                    className="ad-paywall-btn ad-paywall-btn--primary"
                                    onClick={handlePaperRedirectOrCheckout}
                                    disabled={!normalizedPaper.priceIdrFormatted}
                                  >
                                    <span>{normalizedPaper.ctaLabel}</span>
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                  </button>

                                  <Link
                                    href={`/contact?service=research-paper&paper=${normalizedPaper.slug}`}
                                    className="ad-paywall-btn ad-paywall-btn--secondary"
                                  >
                                    <span>{isCn ? '需要发票或企业采购？联系我们 →' : isId ? 'Butuh Invoice atau Pembelian Korporat? Hubungi Kami →' : 'Need an Invoice or Corporate Purchase? Contact Us →'}</span>
                                  </Link>
                                </div>

                                {/* Status Footer */}
                                <div className="ad-paywall-trust">
                                  <span>🔒 {isCn ? '通过 SumoPod 安全支付' : isId ? 'Pembayaran Aman via SumoPod' : 'Secure Payment via SumoPod'}</span>
                                  <span>·</span>
                                  <span>⚡ {isCn ? '付款后即可下载' : isId ? 'Unduh Langsung Setelah Bayar' : 'Instant Download After Payment'}</span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            /* Unlocked State: Full Document Access Granted */
                            <div className="ad-paper-unlocked-container">
                              <div className="ad-unlocked-banner">
                                <div className="ad-unlocked-banner__left">
                                  <div className="ad-unlocked-icon">✓</div>
                                  <div>
                                    <h4 className="ad-unlocked-title">
                                      {isId ? 'Akses Riset 58 Halaman Berhasil Dibuka!' : 'Full 58-Page Research Paper Access Granted!'}
                                    </h4>
                                    <p className="ad-unlocked-sub">
                                      {isId
                                        ? 'Lisensi Anda aktif. Anda dapat membaca seluruh bab di bawah ini atau mengunduh berkas master PDF dan model Excel.'
                                        : 'Your license is active. You can read all chapters below or download the master PDF and raw Excel models.'}
                                    </p>
                                  </div>
                                </div>
                                <div className="ad-unlocked-banner__right">
                                  <button
                                    type="button"
                                    className="ad-unlocked-dl-btn"
                                    onClick={() => alert(isId ? 'Mengunduh Laporan Riset Lengkap (PDF 58 Halaman)...' : 'Downloading Unabridged Research Paper (58-Page PDF)...')}
                                  >
                                    ⬇ Unduh PDF (18.4 MB)
                                  </button>
                                  <button
                                    type="button"
                                    className="ad-unlocked-dl-btn ad-unlocked-dl-btn--xlsx"
                                    onClick={() => alert(isId ? 'Mengunduh Model Finansial Excel (.xlsx)...' : 'Downloading Raw Excel Datasets (.xlsx)...')}
                                  >
                                    📊 Unduh Dataset Excel
                                  </button>
                                  <button
                                    type="button"
                                    className="ad-demo-relock-btn"
                                    onClick={() => setIsPaperUnlocked(false)}
                                    title="Kunci kembali dokumen untuk demonstrasi paywall"
                                  >
                                    🔒 Kunci Kembali (Demo)
                                  </button>
                                </div>
                              </div>

                              {/* Unlocked Detailed Chapters Preview */}
                              <div className="ad-unlocked-chapters-content">
                                <div className="ad-unlocked-chapter-card">
                                  <div className="ad-ch-badge">CHAPTER 02 · KAWASAN INDUSTRI</div>
                                  <h3>Analisis Komparatif Biaya Kawasan: Kendal, Batang, Subang vs. Morowali</h3>
                                  <p>Data survei lapangan 2026 menunjukkan perbedaan signifikan dalam struktur biaya per unit operasional. Kendal Industrial Park (KIP) menawarkan efisiensi integrasi logistik ke Pelabuhan Tanjung Emas dengan tarif sewa lahan $145–$170/m², sementara Batang Integrated Industrial Estate (KITB) unggul dalam insentif masa sewa 80 tahun dan kesiapan kluster energi hijau.</p>
                                  <div className="ad-ch-data-table">
                                    <div className="ad-table-row ad-table-row--head">
                                      <span>Kawasan Industri</span>
                                      <span>Upah Minimum (UMK)</span>
                                      <span>Ketersediaan Tenaga Kerja</span>
                                      <span>Akses Pelabuhan Utama</span>
                                    </div>
                                    <div className="ad-table-row">
                                      <span>Kendal Industrial Park (KIP)</span>
                                      <span>Rp 2.613.000</span>
                                      <span>Tinggi (Kluster Vokasi)</span>
                                      <span>21 km ke Tanjung Emas</span>
                                    </div>
                                    <div className="ad-table-row">
                                      <span>Batang Estate (KITB)</span>
                                      <span>Rp 2.065.000</span>
                                      <span>Sedang (Sedang Ekspansi)</span>
                                      <span>Pelabuhan Terintegrasi</span>
                                    </div>
                                    <div className="ad-table-row">
                                      <span>Subang Smartpolitan</span>
                                      <span>Rp 3.320.000</span>
                                      <span>Tinggi (Penyangga Jabodetabek)</span>
                                      <span>45 km ke Patimban Deep Port</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="ad-unlocked-chapter-card">
                                  <div className="ad-ch-badge">CHAPTER 03 · REGULASI & FORMULA TKDN</div>
                                  <h3>Kepatuhan Regulasi & Formula Perhitungan 40% TKDN bagi OEM Asing</h3>
                                  <p>Berdasarkan Peraturan Menteri Perindustrian No. 29/2021 dan Perpres No. 79/2023, bobot penilaian TKDN terbagi menjadi: Biaya Bahan Baku Domestik (45%), Biaya Tenaga Kerja Langsung Indonesia (30%), Fasilitas Pabrikasi & Peralatan Mesin (15%), serta Aktivitas Riset & Pengembangan Lokal (10%).</p>
                                  <p>Strategi tercepat mencapai batas 40% bagi korporasi Tiongkok adalah mengalokasikan perakitan final dan pengelasan baterai pack di Indonesia, yang secara otomatis menyumbang 26–28% komponen TKDN tanpa harus memindahkan peleburan bahan mentah dasar.</p>
                                </div>

                                <div className="ad-unlocked-chapter-card">
                                  <div className="ad-ch-badge">CHAPTER 04 · SURVEI EMPIRIS & RCEP</div>
                                  <h3>Optimalisasi Skema Tarif RCEP & Penghematan Biaya Komponen Antara</h3>
                                  <p>Dengan memanfaatkan Surat Keterangan Asal (SKA) Form RCEP, korporasi manufaktur bilateral dapat memangkas tarif bea masuk komponen mesin dari 7,5% menjadi 0% dalam jangka waktu 3 tahun, menghasilkan estimasi efisiensi modal hingga $1,8 juta per lini produksi kapasitas medium.</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* ==========================================================
                    TAXONOMY & TOPIC TAGS
                    ========================================================== */}
                <div className="ad-tags-bar">
                  <div className="ad-tags-bar__left">
                    <span className="ad-tags-bar__lbl">{isCn ? '分类：' : isId ? 'Kategori:' : 'Category:'}</span>
                    <Link href="/insights" className="ad-tags-bar__cat">
                      {insight.cat}
                    </Link>
                  </div>

                  {extras.tags.length > 0 && (
                    <div className="ad-tags-bar__list">
                      {extras.tags.map((tag, idx) => (
                        <span key={idx} className="ad-tag-chip">
                          {tag.startsWith('#') ? tag : `#${tag}`}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* ==========================================================
                    MINIMAL EDITORIAL FAQ (#article-faq)
                    ========================================================== */}
                {hasFaqs && (
                  <section id="article-faq" className="ad-plain-section">
                    <div className="ad-plain-head">
                      <h2 className="ad-plain-title">
                        {isCn
                          ? '常见问题解答'
                          : isId
                          ? 'Pertanyaan yang Sering Diajukan'
                          : 'Frequently Asked Questions'}
                      </h2>
                    </div>

                    <div className="ad-faq-plain-list">
                      {extras.faqs.map((faq, idx) => {
                        const isOpen = openFaqIndex === idx;
                        return (
                          <div key={idx} className={`ad-faq-plain-item ${isOpen ? 'is-open' : ''}`}>
                            <button
                              type="button"
                              onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                              className="ad-faq-plain-q"
                            >
                              <span>{faq.q}</span>
                              <span className="ad-faq-plain-chevron">{isOpen ? '−' : '+'}</span>
                            </button>

                            {isOpen && (
                              <div className="ad-faq-plain-a">
                                <p>{faq.a}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* ==========================================================
                    MINIMAL REFERENCES & CITATIONS (#article-references)
                    ========================================================== */}
                {hasReferences && (
                  <section id="article-references" className="ad-plain-section">
                    <div className="ad-plain-head">
                      <h2 className="ad-plain-title">
                        {isCn
                          ? '监管法规参考与文献来源'
                          : isId
                          ? 'Rujukan Regulasi & Referensi'
                          : 'Regulatory References & Sources'}
                      </h2>
                    </div>

                    <ol className="ad-ref-plain-list">
                      {extras.references.map((ref, idx) => (
                        <li key={idx} className="ad-ref-plain-item">
                          <div className="ad-ref-plain-title">{ref.title}</div>
                          <div className="ad-ref-plain-meta">
                            <span>{ref.source}</span>
                            {ref.year && <span>· {ref.year}</span>}
                            {ref.type && <span>· {ref.type}</span>}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>

              {/* ============================================================
                  RIGHT / MINIMAL STICKY SIDEBAR: Table of Contents + Direct Advisory Link
                  ============================================================ */}
              <aside className="ad-sidebar">
                {tocItems.length > 0 && (
                  <div className="ad-side-toc">
                    <div className="ad-side-toc__head">
                      <span>{isCn ? '文章目录' : isId ? 'DAFTAR ISI' : 'CONTENTS'}</span>
                      <span className="ad-side-toc__pct">{Math.round(readingProgress)}%</span>
                    </div>

                    <ul className="ad-toc-list">
                      {tocItems.map((item, idx) => {
                        const active = activeId === item.id;
                        return (
                          <li
                            key={item.id}
                            className={`ad-toc-item ${item.level === 'h3' ? 'ad-toc-item--sub' : ''} ${
                              active ? 'is-active' : ''
                            }`}
                          >
                            <a href={`#${item.id}`} onClick={(e) => handleTocClick(e, item.id)}>
                              <span className="ad-toc-item__num">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="ad-toc-item__txt">{item.text}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                <div className="ad-side-note">
                  <div className="ad-side-note__kicker">
                    {isCn ? '战略咨询' : isId ? 'KONSULTASI STRATEGIS' : 'ADVISORY DESK'}
                  </div>
                  <p className="ad-side-note__desc">
                    {isCn
                      ? '就市场准入、合规架构或跨境伙伴合作与 8 Vice 团队探讨。'
                      : isId
                      ? 'Diskusikan implementasi strategi atau kepatuhan bisnis Anda bersama tim 8 Vice.'
                      : 'Discuss market entry structuring, compliance, or bilateral partnerships with our team.'}
                  </p>
                  <Link href="/contact" className="ad-side-note__link">
                    {isCn ? '预约咨询 →' : isId ? 'Jadwalkan Diskusi →' : 'Book Consultation →'}
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ================================================================
            02 · CONTINUE READING (Clean Editorial List — No Heavy Card Grid)
            ================================================================ */}
        {relatedInsights && relatedInsights.length > 0 && (
          <section className="ad-related-section">
            <div className="container ad-main-container">
              <div className="ad-related-head">
                <h2 className="ad-plain-title" style={{ margin: 0 }}>
                  {isCn
                    ? '继续阅读其他洞察'
                    : isId
                    ? 'Bacaan Terkait Lainnya'
                    : 'Continue Reading'}
                </h2>
                <Link href="/insights" className="ad-related-all-link">
                  {isCn ? '全部洞察文章 →' : isId ? 'Lihat Semua Wawasan →' : 'All Insights →'}
                </Link>
              </div>

              <div className="ad-related-editorial-list">
                {relatedInsights.slice(0, 3).map((rel, i) => {
                  const relTitle = getLocalized(rel.t || rel.title);
                  const relExcerpt = getLocalized(rel.excerpt || rel.description);

                  return (
                    <article key={rel.slug || i} className="ad-rel-row">
                      <div className="ad-rel-row__meta">
                        <span className="ad-rel-row__cat">{rel.cat}</span>
                        <span>·</span>
                        <span>{rel.date || '2026'}</span>
                        <span>·</span>
                        <span>{rel.rt || '7 min read'}</span>
                      </div>
                      <h3 className="ad-rel-row__title">
                        <Link href={`/insights/${rel.slug}`}>{relTitle}</Link>
                      </h3>
                      <p className="ad-rel-row__excerpt">{relExcerpt}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
            IMAGE LIGHTBOX MODAL (Rendered via Portal to document.body)
            ================================================================ */}
        {lightboxImg && typeof document !== 'undefined' && createPortal(
          <div className="ad-lightbox" role="dialog" aria-modal="true" onClick={() => setLightboxImg(null)}>
            <div className="ad-lightbox__inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="ad-lightbox__close"
                aria-label="Close image preview"
              >
                ×
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.tag || 'Preview'}
                className="ad-lightbox__img is-loaded"
                loading="eager"
                decoding="async"
                style={{ opacity: 1, filter: 'none', transform: 'none' }}
              />
              {(lightboxImg.tag || lightboxImg.caption) && (
              <div className="ad-lightbox__caption">
                {lightboxImg.tag && <span className="ad-lightbox__tag">{lightboxImg.tag}</span>}
                {lightboxImg.caption && <p>{lightboxImg.caption}</p>}
              </div>
              )}
            </div>
          </div>,
          document.body
        )}

        {/* ================================================================
            CHECKOUT MODAL FOR PAID RESEARCH PAPERS (SumoPod)
            ================================================================ */}
        {isCheckoutModalOpen && normalizedPaper && typeof document !== 'undefined' && createPortal(
          <div className="ad-checkout-overlay" role="dialog" aria-modal="true" onClick={() => !checkoutProcessing && setIsCheckoutModalOpen(false)}>
            <div className="ad-checkout-modal" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
              <div className="ad-checkout-modal__header">
                <span className="ad-checkout-badge">
                  {isCn ? '安全结账 · SUMOPOD' : isId ? 'CHECKOUT AMAN · SUMOPOD' : 'SECURE CHECKOUT · SUMOPOD'}
                </span>
                <button
                  type="button"
                  className="ad-checkout-modal__close"
                  onClick={() => setIsCheckoutModalOpen(false)}
                  disabled={checkoutProcessing}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <form className="ad-checkout-modal__body" style={{ padding: '26px' }} onSubmit={submitCheckout}>
                <div className="ad-checkout-product-summary">
                  <div className="ad-checkout-product-title">{normalizedPaper.title}</div>
                  <div className="ad-checkout-product-meta">{normalizedPaper.fileFormat}</div>
                </div>

                <div className="ad-checkout-summary-box" style={{ marginTop: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span>{isCn ? '应付总额' : isId ? 'Total Pembayaran' : 'Total Due'}</span>
                    <span className="ad-checkout-price-val">{normalizedPaper.priceIdrFormatted}</span>
                  </div>
                  {normalizedPaper.originalPriceIdrFormatted && (
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', textDecoration: 'line-through' }}>
                      {normalizedPaper.originalPriceIdrFormatted}
                    </div>
                  )}
                </div>

                <div className="ad-checkout-step" style={{ marginTop: '18px' }}>
                  <label className="ad-checkout-label">{isCn ? '姓名' : isId ? 'Nama Lengkap' : 'Full Name'} *</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.buyer_name}
                    onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_name: e.target.value }))}
                    style={checkoutInputStyle}
                    placeholder={isCn ? '您的姓名' : isId ? 'Nama Anda' : 'Your name'}
                  />
                </div>

                <div className="ad-checkout-step" style={{ marginTop: '12px' }}>
                  <label className="ad-checkout-label">Email</label>
                  <input
                    type="email"
                    value={checkoutForm.buyer_email}
                    onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_email: e.target.value }))}
                    style={checkoutInputStyle}
                    placeholder="you@company.com"
                  />
                </div>

                <div className="ad-checkout-step" style={{ marginTop: '12px' }}>
                  <label className="ad-checkout-label">WhatsApp</label>
                  <input
                    type="tel"
                    value={checkoutForm.buyer_whatsapp}
                    onChange={(e) => setCheckoutForm((f) => ({ ...f, buyer_whatsapp: e.target.value }))}
                    style={checkoutInputStyle}
                    placeholder="+62..."
                  />
                </div>

                {checkoutError && (
                  <p style={{ color: '#F87171', fontSize: '13px', margin: '14px 0 0' }}>{checkoutError}</p>
                )}

                <div className="ad-checkout-actions" style={{ marginTop: '20px' }}>
                  <button type="submit" className="ad-checkout-confirm-btn" disabled={checkoutProcessing}>
                    {checkoutProcessing
                      ? (isCn ? '处理中…' : isId ? 'Memproses…' : 'Processing…')
                      : (isCn ? '前往付款 →' : isId ? 'Lanjut ke Pembayaran →' : 'Proceed to Payment →')}
                  </button>

                  <button
                    type="button"
                    className="ad-checkout-contact-link"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    onClick={() => setIsCheckoutModalOpen(false)}
                    disabled={checkoutProcessing}
                  >
                    {isCn ? '取消' : isId ? 'Batal' : 'Cancel'}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
      </article>

      {/* ====================================================================
          SCOPED STYLES FOR ARTICLE DETAIL (/insights/{slug})
          ==================================================================== */}
      <style>{`
        .ad-page {
          background: #08090C;
          color: #ffffff;
          position: relative;
        }
        .ad-progress-track {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: rgba(255,255,255,0.06);
          z-index: 9999;
        }
        .ad-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #E63946 0%, #ff8a93 100%);
          box-shadow: 0 0 12px #E63946;
          transition: width 0.1s linear;
        }

        /* ====================================================================
           00 · ARTICLE HERO
           ==================================================================== */
        .ad-hero {
          position: relative;
          padding: 132px 0 64px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
        }
        .ad-hero__bg-wrap {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .ad-hero__bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(18px) brightness(0.28);
          transform: scale(1.1);
        }
        .ad-hero__bg-shade {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(230,57,70,0.22), transparent 55%),
            linear-gradient(180deg, rgba(8,9,12,0.55) 0%, #08090C 100%);
        }
        .ad-hero__grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 64px 64px;
        }
        .ad-hero__container {
          position: relative;
          z-index: 2;
          max-width: 1240px;
        }
        .ad-hero__top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 24px;
        }
        .ad-breadcrumb {
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          padding: 7px 16px;
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          font-size: 12.5px;
          color: rgba(255,255,255,0.65);
        }
        .ad-breadcrumb a {
          color: rgba(255,255,255,0.75);
          text-decoration: none;
        }
        .ad-breadcrumb a:hover {
          color: #E63946;
        }
        .ad-breadcrumb__current {
          color: #ffffff;
          font-weight: 600;
        }
        .ad-back-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 16px;
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.85);
          font-size: 12.5px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .ad-back-pill:hover {
          border-color: #E63946;
          color: #ffffff;
        }
        .ad-hero__meta-pills {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 18px;
        }
        .ad-cat-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(230,57,70,0.18);
          border: 1px solid rgba(230,57,70,0.45);
          color: #ff8a93;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        .ad-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #E63946;
          box-shadow: 0 0 8px #E63946;
          display: inline-block;
        }
        .ad-meta-chip {
          padding: 6px 13px;
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          font-size: 12px;
          color: rgba(255,255,255,0.75);
        }
        .ad-meta-chip--verified {
          color: #7ee787;
          border-color: rgba(126,231,135,0.28);
          background: rgba(126,231,135,0.08);
        }
        .ad-hero__title {
          font-size: clamp(28px, 4.2vw, 50px);
          font-weight: 800;
          line-height: 1.14;
          letter-spacing: -0.025em;
          margin: 0 0 18px;
          max-width: 1020px;
          color: #ffffff;
        }
        .ad-hero__lead {
          font-size: clamp(16px, 1.8vw, 20px);
          line-height: 1.68;
          color: rgba(255,255,255,0.78);
          max-width: 900px;
          margin: 0 0 28px;
        }
        .ad-hero__author-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 20px;
          padding-top: 22px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .ad-author {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .ad-author__avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #E63946 0%, #9e1924 100%);
          color: #ffffff;
          font-weight: 800;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(230,57,70,0.35);
        }
        .ad-author__name {
          font-size: 15.5px;
          font-weight: 700;
          color: #ffffff;
        }
        .ad-author__role {
          font-size: 13px;
          color: rgba(255,255,255,0.58);
        }
        .ad-hero__tools {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .ad-tool-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 15px;
          border-radius: 999px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.13);
          color: rgba(255,255,255,0.88);
          font-size: 12.5px;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .ad-tool-btn:hover {
          border-color: #E63946;
          background: rgba(230,57,70,0.14);
          color: #ffffff;
        }

        /* ====================================================================
           01 · MAIN LAYOUT & PROSE (Editorial Long-Form Flow)
           ==================================================================== */
        .ad-main-section {
          padding: 44px 0 76px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .ad-main-container {
          max-width: 1120px;
        }
        .ad-layout-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 275px;
          gap: 56px;
          align-items: start;
        }
        .ad-content-col {
          max-width: 750px;
        }

        /* Cover Figure */
        .ad-cover-figure {
          margin: 0 0 36px;
        }
        .ad-cover-figure__frame {
          position: relative;
          aspect-ratio: 16 / 9;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.12);
          cursor: zoom-in;
          box-shadow: 0 26px 60px rgba(0,0,0,0.5);
        }
        .ad-cover-figure__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .ad-cover-figure__frame:hover .ad-cover-figure__img {
          transform: scale(1.04);
        }
        .ad-cover-figure__zoom {
          position: absolute;
          bottom: 16px;
          right: 16px;
          padding: 6px 13px;
          border-radius: 999px;
          background: rgba(8,9,12,0.82);
          border: 1px solid rgba(255,255,255,0.18);
          font-size: 11.5px;
          font-weight: 600;
          color: #ffffff;
        }
        .ad-cover-figure__caption {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 12px;
          font-size: 13px;
          color: rgba(255,255,255,0.58);
        }
        .ad-cover-figure__caption-tag {
          padding: 3px 9px;
          border-radius: 6px;
          background: rgba(230,57,70,0.16);
          color: #ff8a93;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          flex-shrink: 0;
        }

        /* Inline Collapsible TOC */
        .ad-inline-toc {
          margin-bottom: 36px;
          border-radius: 18px;
          background: rgba(16, 19, 28, 0.9);
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
        }
        .ad-inline-toc__toggle {
          width: 100%;
          padding: 16px 22px;
          background: transparent;
          border: none;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        }
        .ad-inline-toc__toggle-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ad-inline-toc__list {
          list-style: none;
          margin: 0;
          padding: 0 22px 18px;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 8px 18px;
          border-top: 1px solid rgba(255,255,255,0.07);
          padding-top: 14px;
        }
        .ad-inline-toc__list li a {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: rgba(255,255,255,0.78);
          text-decoration: none;
          padding: 4px 0;
        }
        .ad-inline-toc__list li a:hover {
          color: #E63946;
        }
        .ad-inline-toc__num {
          font-size: 11px;
          font-weight: 800;
          color: #E63946;
        }

        /* Prose Styling — Clean Editorial Flow */
        .ad-prose {
          color: rgba(255, 255, 255, 0.88);
          font-size: 17px;
          line-height: 1.88;
        }
        .ad-prose p.lede {
          font-size: 19px;
          font-weight: 500;
          line-height: 1.75;
          color: #ffffff;
          padding: 16px 0 16px 22px;
          border-left: 3px solid #E63946;
          margin-bottom: 32px;
        }
        .ad-prose h2 {
          color: #FFFFFF;
          font-size: clamp(22px, 2.4vw, 28px);
          font-weight: 800;
          line-height: 1.3;
          margin: 48px 0 18px;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          letter-spacing: -0.02em;
        }
        .ad-prose h2:first-child {
          margin-top: 8px;
        }
        .ad-prose h3 {
          color: #f4f6fa;
          font-size: clamp(18px, 1.9vw, 21px);
          font-weight: 700;
          line-height: 1.38;
          margin: 34px 0 12px;
          padding-left: 14px;
          border-left: 3px solid #E63946;
        }
        .ad-prose p {
          margin: 0 0 22px;
          color: rgba(255, 255, 255, 0.84);
        }
        .ad-prose ul, .ad-prose ol {
          margin: 0 0 26px 22px;
          color: rgba(255, 255, 255, 0.84);
        }
        .ad-prose li {
          margin-bottom: 11px;
          line-height: 1.78;
        }
        .ad-prose strong {
          color: #FFFFFF;
          font-weight: 700;
        }
        .ad-prose blockquote {
          margin: 30px 0;
          padding: 16px 22px;
          border-left: 3px solid #E63946;
          background: rgba(255, 255, 255, 0.025);
          border-radius: 0 10px 10px 0;
          color: rgba(255, 255, 255, 0.92);
          font-style: italic;
        }
        @media (min-width: 1041px) {
          .ad-inline-toc {
            display: none;
          }
        }
        .ad-plain-section {
          margin-top: 48px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.09);
          scroll-margin-top: 104px;
        }
        .ad-plain-head {
          margin-bottom: 20px;
        }
        .ad-plain-title {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
          letter-spacing: -0.015em;
        }
        .ad-faq-plain-list {
          display: flex;
          flex-direction: column;
        }
        .ad-faq-plain-item {
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ad-faq-plain-q {
          width: 100%;
          padding: 16px 0;
          background: transparent;
          border: none;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          font-size: 15.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .ad-faq-plain-q:hover {
          color: #ff8a93;
        }
        .ad-faq-plain-chevron {
          color: #E63946;
          font-size: 18px;
          font-weight: 700;
          flex-shrink: 0;
        }
        .ad-faq-plain-a {
          padding: 0 0 18px;
        }
        .ad-faq-plain-a p {
          margin: 0;
          font-size: 15px;
          line-height: 1.75;
          color: rgba(255,255,255,0.76);
        }
        .ad-ref-plain-list {
          margin: 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          color: rgba(255,255,255,0.75);
        }
        .ad-ref-plain-item {
          line-height: 1.6;
        }
        .ad-ref-plain-title {
          font-size: 15px;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
        }
        .ad-ref-plain-meta {
          font-size: 13px;
          color: rgba(255,255,255,0.55);
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 2px;
        }
        .ad-side-toc {
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ad-side-toc__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: rgba(255,255,255,0.55);
          margin-bottom: 12px;
        }
        .ad-side-toc__pct {
          color: #E63946;
        }
        .ad-side-note {
          padding-top: 4px;
        }
        .ad-side-note__kicker {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: #E63946;
          margin-bottom: 8px;
        }
        .ad-side-note__desc {
          font-size: 13.5px;
          line-height: 1.6;
          color: rgba(255,255,255,0.7);
          margin: 0 0 12px;
        }
        .ad-side-note__link {
          display: inline-flex;
          align-items: center;
          font-size: 13.5px;
          font-weight: 700;
          color: #ffffff;
          text-decoration: none;
          border-bottom: 1px solid #E63946;
          padding-bottom: 2px;
        }
        .ad-side-note__link:hover {
          color: #ff8a93;
        }
        .ad-related-all-link {
          font-size: 13.5px;
          font-weight: 700;
          color: #ff8a93;
          text-decoration: none;
        }
        .ad-related-all-link:hover {
          text-decoration: underline;
        }
        .ad-related-editorial-list {
          display: flex;
          flex-direction: column;
        }
        .ad-rel-row {
          padding: 24px 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ad-rel-row:first-child {
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .ad-rel-row__meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: rgba(255,255,255,0.52);
          margin-bottom: 6px;
        }
        .ad-rel-row__cat {
          color: #ff8a93;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .ad-rel-row__title {
          margin: 0 0 6px;
          font-size: 19px;
          font-weight: 750;
          line-height: 1.35;
        }
        .ad-rel-row__title a {
          color: #ffffff;
          text-decoration: none;
        }
        .ad-rel-row__title a:hover {
          color: #ff8a93;
        }
        .ad-rel-row__excerpt {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.62;
          color: rgba(255,255,255,0.68);
          max-width: 780px;
        }

        /* Shared Block Sections inside Article */
        .ad-block-section {
          margin-top: 56px;
          padding-top: 44px;
          border-top: 1px solid rgba(255,255,255,0.09);
          scroll-margin-top: 104px;
        }

        /* ================================================================
           RESEARCH PAPER DOCUMENT & PAYWALL STYLES
           ================================================================ */
        .ad-paper-section {
          margin-top: 56px;
          padding-top: 48px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .ad-paper-card {
          background: linear-gradient(180deg, rgba(22, 26, 36, 0.94) 0%, rgba(13, 16, 24, 0.98) 100%);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-top: 3.5px solid #E63946;
          border-radius: 26px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(230, 57, 70, 0.14);
          overflow: hidden;
          padding: clamp(28px, 4vw, 44px);
        }
        .ad-paper-head {
          margin-bottom: 32px;
        }
        .ad-paper-badges-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }
        .ad-paper-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(230, 57, 70, 0.14);
          border: 1px solid rgba(230, 57, 70, 0.35);
          color: #FF7B7B;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .ad-paper-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #E63946;
          box-shadow: 0 0 8px #E63946;
        }
        .ad-paper-status-pill {
          display: inline-flex;
          align-items: center;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .ad-paper-status-pill.is-locked {
          background: rgba(230, 57, 70, 0.18);
          border: 1px solid rgba(230, 57, 70, 0.5);
          color: #FF8B8B;
        }
        .ad-paper-status-pill.is-unlocked {
          background: rgba(46, 204, 113, 0.18);
          border: 1px solid rgba(46, 204, 113, 0.5);
          color: #2ECC71;
        }
        .ad-paper-title {
          font-size: clamp(24px, 2.8vw, 36px);
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          margin: 0 0 14px;
        }
        .ad-paper-subtitle {
          font-size: 15.5px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.76);
          margin: 0 0 24px;
        }
        .ad-paper-specs-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          padding: 18px 22px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        @media (max-width: 768px) {
          .ad-paper-specs-strip {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .ad-paper-spec-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .ad-paper-spec-lbl {
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
        }
        .ad-paper-spec-val {
          font-size: 13.5px;
          font-weight: 750;
          color: #FFFFFF;
        }
        .ad-paper-toc-wrap {
          margin-bottom: 32px;
          background: rgba(14, 17, 25, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 24px;
        }
        .ad-paper-toc-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          margin-bottom: 16px;
        }
        .ad-paper-chapters-grid {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ad-paper-chapter-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 12px 16px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.06);
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .ad-paper-chapter-row.is-free {
          border-left: 3px solid #2ECC71;
        }
        .ad-paper-chapter-row.is-locked {
          border-left: 3px solid #E63946;
        }
        .ad-paper-chapter-info {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }
        .ad-paper-chapter-num {
          font-family: monospace, monospace;
          font-size: 11px;
          font-weight: 800;
          color: #FF7B7B;
          background: rgba(230, 57, 70, 0.12);
          padding: 3px 8px;
          border-radius: 6px;
          flex-shrink: 0;
        }
        .ad-paper-chapter-title {
          font-size: 14px;
          font-weight: 650;
          color: rgba(255, 255, 255, 0.9);
        }
        .ad-paper-chapter-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .ad-paper-chapter-pages {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.5);
        }
        .ad-paper-chapter-pill {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 999px;
        }
        .ad-paper-chapter-pill.pill-free {
          background: rgba(46, 204, 113, 0.15);
          color: #2ECC71;
          border: 1px solid rgba(46, 204, 113, 0.35);
        }
        .ad-paper-chapter-pill.pill-locked {
          background: rgba(230, 57, 70, 0.16);
          color: #FF8B8B;
          border: 1px solid rgba(230, 57, 70, 0.4);
        }
        .ad-paper-viewer-box {
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
          background: #0B0D14;
        }
        .ad-paper-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 20px;
          background: #141822;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 12.5px;
        }
        .ad-paper-toolbar-left {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 600;
        }
        .ad-paper-page-counter {
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
        }
        .ad-paper-toolbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ad-paper-toolbar-zoom {
          color: rgba(255, 255, 255, 0.5);
          font-size: 11.5px;
        }
        .ad-paper-toolbar-btn {
          padding: 6px 14px;
          border-radius: 8px;
          background: #E63946;
          color: #FFFFFF;
          border: none;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .ad-paper-toolbar-btn:hover {
          background: #B81D2A;
        }
        .ad-paper-doc-canvas {
          padding: clamp(20px, 3vw, 32px);
          position: relative;
          background: #08090C;
        }
        .ad-paper-doc-page {
          background: #12151E;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: clamp(24px, 3vw, 40px);
          color: #FFFFFF;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
          margin-bottom: 30px;
        }
        .ad-paper-page-header {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.4);
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 28px;
        }
        .ad-paper-hero-kicker {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #E63946;
          margin-bottom: 8px;
        }
        .ad-paper-page-title {
          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 800;
          line-height: 1.25;
          margin: 0 0 12px;
          color: #FFFFFF;
        }
        .ad-paper-page-meta-line {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.6);
          margin: 0 0 28px;
        }
        .ad-paper-page-abstract-box {
          background: rgba(230, 57, 70, 0.08);
          border-left: 4px solid #E63946;
          border-radius: 0 12px 12px 0;
          padding: 20px 24px;
          margin-bottom: 28px;
        }
        .ad-paper-sample-charts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 28px;
        }
        @media (max-width: 640px) {
          .ad-paper-sample-charts {
            grid-template-columns: 1fr;
          }
        }
        .ad-paper-sample-chart {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 16px;
        }
        .ad-chart-title {
          font-size: 12px;
          font-weight: 700;
          color: #FF7B7B;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .ad-chart-bar-wrap {
          margin-bottom: 10px;
        }
        .ad-chart-label {
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 4px;
        }
        .ad-chart-bar {
          background: #E63946;
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 4px;
          min-width: 32px;
          text-align: right;
        }
        .ad-chart-bar.is-sub {
          background: rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
        }
        .ad-paper-page-footer {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          color: rgba(255, 255, 255, 0.4);
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-top: 24px;
        }
        .ad-paper-locked-overlay-wrap {
          position: relative;
          min-height: 480px;
          border-radius: 16px;
          overflow: hidden;
        }
        .ad-paper-blurred-pages {
          filter: blur(10px) brightness(0.35);
          user-select: none;
          pointer-events: none;
        }
        .ad-faux-page {
          background: #141824;
          border-radius: 16px;
          padding: 36px;
          margin-bottom: 24px;
        }
        .ad-faux-line {
          height: 12px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          margin-bottom: 14px;
        }
        .ad-faux-line--title {
          width: 55%;
          height: 20px;
          background: rgba(230, 57, 70, 0.4);
          margin-bottom: 22px;
        }
        .ad-faux-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin: 24px 0;
        }
        .ad-faux-box {
          height: 70px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 10px;
        }
        .ad-faux-table {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 20px;
        }
        .ad-faux-row {
          height: 24px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 6px;
        }
        .ad-paper-paywall-card {
          position: absolute;
          inset: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 36px clamp(20px, 4vw, 44px);
          background: linear-gradient(135deg, rgba(16, 20, 28, 0.94) 0%, rgba(10, 12, 18, 0.98) 100%);
          border: 1px solid rgba(230, 57, 70, 0.45);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8), 0 0 50px rgba(230, 57, 70, 0.22);
          backdrop-filter: blur(16px);
          z-index: 5;
        }
        .ad-paywall-lock-pulse {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(230, 57, 70, 0.16);
          border: 1px solid rgba(230, 57, 70, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          box-shadow: 0 0 25px rgba(230, 57, 70, 0.4);
        }
        .ad-paywall-badge {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #FF7B7B;
          margin-bottom: 10px;
        }
        .ad-paywall-title {
          font-size: clamp(20px, 2.3vw, 28px);
          font-weight: 800;
          line-height: 1.3;
          color: #FFFFFF;
          margin: 0 0 10px;
          max-width: 680px;
        }
        .ad-paywall-desc {
          font-size: 14.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.72);
          max-width: 640px;
          margin: 0 0 24px;
        }
        .ad-paywall-tiers-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          width: 100%;
          max-width: 760px;
          margin-bottom: 24px;
          text-align: left;
        }
        @media (max-width: 700px) {
          .ad-paywall-tiers-grid {
            grid-template-columns: 1fr;
          }
        }
        .ad-paywall-tier-card {
          padding: 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.035);
          border: 1.5px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          position: relative;
          transition: all 0.25s ease;
        }
        .ad-paywall-tier-card:hover {
          border-color: rgba(230, 57, 70, 0.45);
          background: rgba(230, 57, 70, 0.06);
        }
        .ad-paywall-tier-card.is-selected {
          border-color: #E63946;
          background: linear-gradient(135deg, rgba(230, 57, 70, 0.16) 0%, rgba(20, 24, 34, 0.9) 100%);
          box-shadow: 0 0 24px rgba(230, 57, 70, 0.2);
        }
        .ad-tier-ribbon {
          position: absolute;
          top: -10px;
          right: 16px;
          padding: 3px 10px;
          border-radius: 999px;
          background: #E63946;
          color: #FFFFFF;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .ad-tier-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        .ad-tier-radio {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ad-paywall-tier-card.is-selected .ad-tier-radio {
          border-color: #E63946;
        }
        .ad-radio-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: transparent;
        }
        .ad-radio-dot.is-active {
          background: #E63946;
        }
        .ad-tier-name {
          font-size: 14px;
          font-weight: 750;
          color: #FFFFFF;
        }
        .ad-tier-scope {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.55);
        }
        .ad-tier-price {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-bottom: 12px;
        }
        .ad-tier-currency {
          font-size: 14px;
          font-weight: 700;
          color: #FF7B7B;
        }
        .ad-tier-val {
          font-size: 22px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .ad-tier-usd {
          font-size: 13px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.6);
        }
        .ad-tier-features {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.72);
        }
        .ad-paywall-actions {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 18px;
        }
        .ad-paywall-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 28px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 750;
          text-decoration: none;
          cursor: pointer;
          border: none;
          transition: all 0.3s cubic-bezier(0.2, 0, 0, 1);
        }
        .ad-paywall-btn--primary {
          background: linear-gradient(135deg, #E63946 0%, #B81D2A 100%);
          color: #FFFFFF;
          box-shadow: 0 10px 28px rgba(230, 57, 70, 0.45);
        }
        .ad-paywall-btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 34px rgba(230, 57, 70, 0.6);
        }
        .ad-paywall-btn--secondary {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: rgba(255, 255, 255, 0.85);
        }
        .ad-paywall-btn--secondary:hover {
          background: rgba(230, 57, 70, 0.14);
          border-color: rgba(230, 57, 70, 0.4);
          color: #FFFFFF;
        }
        .ad-paywall-trust {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.5);
          flex-wrap: wrap;
          justify-content: center;
        }
        .ad-paper-unlocked-container {
          padding-top: 10px;
        }
        .ad-unlocked-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
          padding: 24px;
          border-radius: 18px;
          background: linear-gradient(135deg, rgba(46, 204, 113, 0.14) 0%, rgba(20, 26, 34, 0.95) 100%);
          border: 1px solid rgba(46, 204, 113, 0.4);
          margin-bottom: 28px;
        }
        .ad-unlocked-banner__left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .ad-unlocked-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #2ECC71;
          color: #08090C;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 20px;
          flex-shrink: 0;
        }
        .ad-unlocked-title {
          font-size: 17px;
          font-weight: 750;
          color: #FFFFFF;
          margin: 0 0 4px;
        }
        .ad-unlocked-sub {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }
        .ad-unlocked-banner__right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .ad-unlocked-dl-btn {
          padding: 10px 18px;
          border-radius: 10px;
          background: #2ECC71;
          color: #08090C;
          font-size: 13px;
          font-weight: 750;
          border: none;
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        .ad-unlocked-dl-btn:hover {
          transform: translateY(-2px);
        }
        .ad-unlocked-dl-btn--xlsx {
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .ad-demo-relock-btn {
          padding: 10px 14px;
          border-radius: 10px;
          background: transparent;
          border: 1px solid rgba(230, 57, 70, 0.4);
          color: #FF8B8B;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        .ad-unlocked-chapters-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .ad-unlocked-chapter-card {
          background: #12151E;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 32px;
        }
        .ad-ch-badge {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #2ECC71;
          margin-bottom: 8px;
        }
        .ad-unlocked-chapter-card h3 {
          font-size: 20px;
          font-weight: 750;
          margin: 0 0 12px;
          color: #FFFFFF;
        }
        .ad-unlocked-chapter-card p {
          font-size: 15px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.82);
          margin: 0 0 16px;
        }
        .ad-ch-data-table {
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          overflow: hidden;
          margin-top: 18px;
        }
        .ad-table-row {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          padding: 10px 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          font-size: 13px;
          color: rgba(255, 255, 255, 0.8);
        }
        .ad-table-row--head {
          background: rgba(255, 255, 255, 0.05);
          font-weight: 700;
          color: #FF7B7B;
          font-size: 12px;
          text-transform: uppercase;
        }

        /* ================================================================
           EXECUTIVE CHECKOUT MODAL STYLES
           ================================================================ */
        .ad-checkout-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.82);
          backdrop-filter: blur(14px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .ad-checkout-modal {
          background: linear-gradient(180deg, #151924 0%, #0D1017 100%);
          border: 1px solid rgba(230, 57, 70, 0.45);
          border-radius: 24px;
          width: 100%;
          max-width: 620px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.85), 0 0 50px rgba(230, 57, 70, 0.2);
        }
        .ad-checkout-modal__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 26px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .ad-checkout-badge {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #E63946;
          background: rgba(230, 57, 70, 0.12);
          padding: 4px 10px;
          border-radius: 6px;
        }
        .ad-checkout-modal__close {
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          font-size: 24px;
          cursor: pointer;
        }
        .ad-checkout-modal__close:hover {
          color: #FFFFFF;
        }
        .ad-checkout-modal__body {
          padding: 26px;
        }
        .ad-checkout-product-summary {
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 16px 20px;
          margin-bottom: 22px;
        }
        .ad-checkout-product-title {
          font-size: 16px;
          font-weight: 750;
          color: #FFFFFF;
          margin-bottom: 6px;
        }
        .ad-checkout-product-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.55);
        }
        .ad-checkout-step {
          margin-bottom: 22px;
        }
        .ad-checkout-label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.65);
          margin-bottom: 10px;
        }
        .ad-checkout-tier-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 540px) {
          .ad-checkout-tier-options {
            grid-template-columns: 1fr;
          }
        }
        .ad-checkout-tier-pill {
          padding: 14px 16px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1.5px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 8px;
          transition: all 0.2s ease;
        }
        .ad-checkout-tier-pill.is-selected {
          border-color: #E63946;
          background: rgba(230, 57, 70, 0.12);
        }
        .ad-checkout-tier-pill-left strong {
          display: block;
          font-size: 13.5px;
          color: #FFFFFF;
        }
        .ad-checkout-tier-pill-left span {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.55);
        }
        .ad-checkout-price-val {
          font-size: 16px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .ad-checkout-price-usd {
          font-size: 12px;
          color: #FF7B7B;
          margin-left: 4px;
        }
        .ad-checkout-methods-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          margin-bottom: 14px;
        }
        @media (max-width: 540px) {
          .ad-checkout-methods-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .ad-checkout-method-btn {
          padding: 10px 8px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.09);
          color: rgba(255, 255, 255, 0.85);
          font-size: 11.5px;
          font-weight: 650;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
        }
        .ad-checkout-method-btn.is-active {
          border-color: #E63946;
          background: rgba(230, 57, 70, 0.15);
          color: #FFFFFF;
        }
        .ad-checkout-method-preview {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 16px;
        }
        .ad-method-qris-box {
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .ad-qris-qr-code {
          background: #ffffff;
          padding: 10px;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
        }
        .ad-qris-timer {
          font-size: 10px;
          font-weight: 700;
          color: #08090C;
          margin-top: 4px;
        }
        .ad-qris-instructions strong {
          display: block;
          font-size: 13.5px;
          color: #FFFFFF;
          margin-bottom: 4px;
        }
        .ad-qris-instructions p {
          font-size: 12px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.7);
          margin: 0 0 6px;
        }
        .ad-qris-merchant {
          font-size: 10px;
          font-weight: 700;
          color: #FF7B7B;
          letter-spacing: 0.06em;
        }
        .ad-va-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.05);
          padding: 12px 16px;
          border-radius: 8px;
        }
        .ad-va-label {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.7);
        }
        .ad-va-num {
          font-family: monospace, monospace;
          font-size: 16px;
          font-weight: 800;
          color: #FF7B7B;
          letter-spacing: 0.08em;
        }
        .ad-card-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          padding: 10px 14px;
          color: #FFFFFF;
          font-size: 13px;
        }
        .ad-checkout-summary-box {
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 14px 18px;
          margin-bottom: 22px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .ad-summary-line {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
        }
        .ad-summary-line--total {
          padding-top: 8px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 15px;
          font-weight: 800;
          color: #FFFFFF;
        }
        .total-highlight {
          color: #FF7B7B;
          font-size: 17px;
        }
        .ad-checkout-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .ad-checkout-confirm-btn {
          width: 100%;
          padding: 14px;
          border-radius: 999px;
          background: linear-gradient(135deg, #E63946 0%, #B81D2A 100%);
          color: #FFFFFF;
          border: none;
          font-size: 14.5px;
          font-weight: 750;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(230, 57, 70, 0.45);
          transition: transform 0.2s ease;
        }
        .ad-checkout-confirm-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(230, 57, 70, 0.6);
        }
        .ad-checkout-contact-link {
          text-align: center;
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
        }
        .ad-checkout-contact-link:hover {
          color: #FF7B7B;
        }
        .ad-checkout-success-body {
          text-align: center;
          padding: 40px 24px;
        }
        .ad-checkout-success-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #2ECC71;
          color: #08090C;
          font-size: 28px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
        }
        .ad-checkout-success-title {
          font-size: 22px;
          font-weight: 800;
          color: #FFFFFF;
          margin: 0 0 10px;
        }
        .ad-checkout-success-desc {
          font-size: 14px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.75);
          max-width: 480px;
          margin: 0 auto 24px;
        }
        .ad-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11.5px;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E63946;
          margin-bottom: 8px;
        }
        .ad-block-title {
          font-size: clamp(22px, 2.6vw, 30px);
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 10px;
        }
        .ad-block-desc {
          font-size: 14.5px;
          line-height: 1.68;
          color: rgba(255,255,255,0.68);
          margin: 0 0 24px;
        }

        /* Visual Gallery */
        .ad-gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 22px;
        }
        .ad-gallery-card {
          margin: 0;
          border-radius: 18px;
          overflow: hidden;
          background: rgba(16,19,28,0.9);
          border: 1px solid rgba(255,255,255,0.09);
          cursor: pointer;
          transition: all 0.28s ease;
        }
        .ad-gallery-card:hover {
          transform: translateY(-4px);
          border-color: rgba(230,57,70,0.45);
        }
        .ad-gallery-card__img-wrap {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
        }
        .ad-gallery-card__img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .ad-gallery-card:hover .ad-gallery-card__img-wrap img {
          transform: scale(1.06);
        }
        .ad-gallery-card__badge {
          position: absolute;
          top: 10px;
          left: 10px;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(8,9,12,0.82);
          border: 1px solid rgba(255,255,255,0.15);
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #ff8a93;
        }
        .ad-gallery-card__zoom-ico {
          position: absolute;
          bottom: 10px;
          right: 10px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(8,9,12,0.8);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
        }
        .ad-gallery-card__caption {
          padding: 14px 16px;
          font-size: 12.8px;
          line-height: 1.55;
          color: rgba(255,255,255,0.72);
        }

        /* ====================================================================
           BACKLINK MODEL & KNOWLEDGE GRAPH
           ==================================================================== */
        .ad-backlink-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }
        .ad-backlink-card {
          padding: 20px 22px;
          border-radius: 18px;
          background: linear-gradient(155deg, rgba(18,21,31,0.92) 0%, rgba(11,13,20,0.96) 100%);
          border: 1px solid rgba(255,255,255,0.09);
          text-decoration: none;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.28s ease;
        }
        .ad-backlink-card:hover {
          transform: translateY(-4px);
          border-color: rgba(230,57,70,0.5);
          box-shadow: 0 18px 40px rgba(0,0,0,0.45);
        }
        .ad-backlink-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .ad-backlink-card__type {
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #E63946;
        }
        .ad-backlink-card__arrow {
          color: rgba(255,255,255,0.5);
          font-size: 15px;
        }
        .ad-backlink-card__title {
          font-size: 16.5px;
          font-weight: 700;
          margin: 0 0 8px;
          color: #ffffff;
        }
        .ad-backlink-card__desc {
          font-size: 13px;
          line-height: 1.55;
          color: rgba(255,255,255,0.66);
          margin: 0 0 14px;
        }
        .ad-backlink-card__anchor {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11.5px;
          color: rgba(255,255,255,0.5);
          padding-top: 10px;
          border-top: 1px dashed rgba(255,255,255,0.1);
        }
        .ad-backlink-card__anchor code {
          color: #ff8a93;
          background: rgba(230,57,70,0.12);
          padding: 2px 8px;
          border-radius: 6px;
          font-size: 11px;
        }

        /* Topic Cluster Backlinks */
        .ad-cluster-box {
          padding: 22px 24px;
          border-radius: 18px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.08);
          margin-bottom: 24px;
        }
        .ad-cluster-box__label {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: #ff8a93;
          margin-bottom: 14px;
        }
        .ad-cluster-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ad-cluster-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 16px;
          border-radius: 12px;
          background: rgba(12,15,22,0.85);
          border: 1px solid rgba(255,255,255,0.07);
          text-decoration: none;
          color: #ffffff;
          transition: all 0.2s ease;
        }
        .ad-cluster-item:hover {
          border-color: #E63946;
          transform: translateX(4px);
        }
        .ad-cluster-item__num {
          font-size: 12px;
          font-weight: 800;
          color: #E63946;
        }
        .ad-cluster-item__body {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ad-cluster-item__cat {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.5);
        }
        .ad-cluster-item__body strong {
          font-size: 14px;
          color: #ffffff;
        }
        .ad-cluster-item__go {
          color: #E63946;
          font-weight: 700;
        }

        /* Citation & HTML Backlink Copy Box */
        .ad-cite-box {
          padding: 24px;
          border-radius: 20px;
          background: linear-gradient(145deg, rgba(230,57,70,0.1) 0%, rgba(12,15,22,0.95) 100%);
          border: 1px solid rgba(230,57,70,0.32);
        }
        .ad-cite-box__head h4 {
          font-size: 16.5px;
          font-weight: 800;
          margin: 0 0 6px;
          color: #ffffff;
        }
        .ad-cite-box__head p {
          font-size: 13px;
          color: rgba(255,255,255,0.68);
          margin: 0 0 18px;
        }
        .ad-cite-rows {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ad-cite-row {
          display: grid;
          grid-template-columns: 130px minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 12px;
          background: rgba(8,9,12,0.78);
          border: 1px solid rgba(255,255,255,0.09);
        }
        .ad-cite-row__lbl {
          font-size: 11.5px;
          font-weight: 700;
          color: #ff8a93;
        }
        .ad-cite-row__code {
          font-size: 12px;
          color: rgba(255,255,255,0.82);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ad-cite-row__btn {
          padding: 6px 13px;
          border-radius: 999px;
          background: rgba(230,57,70,0.2);
          border: 1px solid rgba(230,57,70,0.45);
          color: #ffffff;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
        }
        .ad-cite-row__btn:hover {
          background: #E63946;
        }

        /* Tags Bar */
        .ad-tags-bar {
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }
        .ad-tags-bar__left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ad-tags-bar__lbl {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.5);
        }
        .ad-tags-bar__cat {
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(230,57,70,0.16);
          border: 1px solid rgba(230,57,70,0.38);
          color: #ff8a93;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
        }
        .ad-tags-bar__list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .ad-tag-chip {
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.72);
          font-size: 12px;
        }

        /* Plain Editorial FAQ & References Sections */
        .ad-plain-section {
          margin-top: 48px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.09);
          scroll-margin-top: 104px;
        }
        .ad-plain-head {
          margin-bottom: 20px;
        }
        .ad-plain-title {
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
          letter-spacing: -0.015em;
        }
        .ad-faq-plain-list {
          display: flex;
          flex-direction: column;
        }
        .ad-faq-plain-item {
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ad-faq-plain-q {
          width: 100%;
          padding: 16px 0;
          background: transparent;
          border: none;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          font-size: 15.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .ad-faq-plain-q:hover {
          color: #ff8a93;
        }
        .ad-faq-plain-chevron {
          color: #E63946;
          font-size: 18px;
          font-weight: 700;
          flex-shrink: 0;
        }
        .ad-faq-plain-a {
          padding: 0 0 18px;
        }
        .ad-faq-plain-a p {
          margin: 0;
          font-size: 15px;
          line-height: 1.75;
          color: rgba(255,255,255,0.76);
        }
        .ad-ref-plain-list {
          margin: 0;
          padding-left: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          color: rgba(255,255,255,0.75);
        }
        .ad-ref-plain-item {
          line-height: 1.6;
        }
        .ad-ref-plain-title {
          font-size: 15px;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
        }
        .ad-ref-plain-meta {
          font-size: 13px;
          color: rgba(255,255,255,0.55);
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 2px;
        }

        /* ====================================================================
           SIDEBAR (Minimal Sticky TOC + Quiet Advisory Note)
           ==================================================================== */
        .ad-sidebar {
          position: sticky;
          top: 96px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .ad-side-toc {
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ad-side-toc__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: rgba(255,255,255,0.55);
          margin-bottom: 12px;
        }
        .ad-side-toc__pct {
          color: #E63946;
        }
        .ad-toc-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
          max-height: 420px;
          overflow-y: auto;
        }
        .ad-toc-item a {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 6px 10px;
          border-radius: 6px;
          border-left: 2px solid transparent;
          font-size: 13px;
          line-height: 1.45;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .ad-toc-item--sub a {
          padding-left: 20px;
          font-size: 12.2px;
        }
        .ad-toc-item.is-active a,
        .ad-toc-item a:hover {
          background: rgba(230,57,70,0.08);
          border-left-color: #E63946;
          color: #ffffff;
          font-weight: 600;
        }
        .ad-toc-item__num {
          font-size: 11px;
          font-weight: 800;
          color: #E63946;
          flex-shrink: 0;
        }
        .ad-side-note {
          padding-top: 2px;
        }
        .ad-side-note__kicker {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: #E63946;
          margin-bottom: 8px;
        }
        .ad-side-note__desc {
          font-size: 13.5px;
          line-height: 1.65;
          color: rgba(255,255,255,0.7);
          margin: 0 0 12px;
        }
        .ad-side-note__link {
          display: inline-flex;
          align-items: center;
          font-size: 13.5px;
          font-weight: 700;
          color: #ffffff;
          text-decoration: none;
          border-bottom: 1px solid #E63946;
          padding-bottom: 2px;
        }
        .ad-side-note__link:hover {
          color: #ff8a93;
        }

        /* ====================================================================
           02 · CONTINUE READING (Editorial List Layout)
           ==================================================================== */
        .ad-related-section {
          padding: 64px 0 88px;
          background: #090B10;
        }
        .ad-related-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 24px;
        }
        .ad-related-all-link {
          font-size: 13.5px;
          font-weight: 700;
          color: #ff8a93;
          text-decoration: none;
        }
        .ad-related-all-link:hover {
          text-decoration: underline;
        }
        .ad-related-editorial-list {
          display: flex;
          flex-direction: column;
        }
        .ad-rel-row {
          padding: 24px 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .ad-rel-row:first-child {
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .ad-rel-row__meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: rgba(255,255,255,0.52);
          margin-bottom: 6px;
        }
        .ad-rel-row__cat {
          color: #ff8a93;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .ad-rel-row__title {
          margin: 0 0 6px;
          font-size: 19px;
          font-weight: 750;
          line-height: 1.35;
        }
        .ad-rel-row__title a {
          color: #ffffff;
          text-decoration: none;
        }
        .ad-rel-row__title a:hover {
          color: #ff8a93;
        }
        .ad-rel-row__excerpt {
          margin: 0;
          font-size: 14.5px;
          line-height: 1.62;
          color: rgba(255,255,255,0.68);
          max-width: 780px;
        }

        /* Lightbox */
        .ad-lightbox {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          z-index: 99999;
          background: rgba(4,6,10,0.88);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          overflow-y: auto;
        }
        .ad-lightbox__inner {
          position: relative;
          max-width: 960px;
          width: 100%;
          max-height: calc(100vh - 40px);
          display: flex;
          flex-direction: column;
          border-radius: 22px;
          overflow: hidden;
          background: #0D1017;
          border: 1px solid rgba(255,255,255,0.16);
          box-shadow: 0 32px 90px rgba(0, 0, 0, 0.85);
        }
        .ad-lightbox__close {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 3;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(8,9,12,0.85);
          border: 1px solid rgba(255,255,255,0.2);
          color: #ffffff;
          font-size: 22px;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .ad-lightbox__img {
          width: 100%;
          max-height: 74vh;
          object-fit: contain;
          background: #07090E;
          display: block;
          opacity: 1 !important;
          filter: none !important;
          transform: none !important;
        }
        .ad-lightbox__caption {
          padding: 18px 24px;
        }
        .ad-lightbox__tag {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #E63946;
        }
        .ad-lightbox__caption p {
          margin: 6px 0 0;
          font-size: 14px;
          color: rgba(255,255,255,0.85);
        }

        /* Responsive */
        @media (max-width: 1040px) {
          .ad-layout-grid {
            grid-template-columns: 1fr;
          }
          .ad-sidebar {
            position: static;
          }
          .ad-gallery-grid,
          .ad-related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 680px) {
          .ad-hero {
            padding: 112px 0 48px;
          }
          .ad-gallery-grid,
          .ad-backlink-grid,
          .ad-related-grid {
            grid-template-columns: 1fr;
          }
          .ad-cite-row {
            grid-template-columns: 1fr;
          }
          .ad-faq-item__a {
            padding-left: 22px;
          }
        }
      `}</style>
    </MainLayout>
  );
}
