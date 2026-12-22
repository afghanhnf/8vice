import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{a as t,m as n,p as r}from"./vendor-react-COb33Gs8.js";import{t as i}from"./app-I84hRm_u.js";import{t as a}from"./LocalizedLink-drSlOpJk.js";import{t as o}from"./SeoHead-WOe-e4JL.js";import{t as s}from"./MainLayout-Dugt9jTu.js";import{i as c}from"./researchPaperHelper-BiOUzzk0.js";import{t as l}from"./ResearchPaperCheckoutModal-CXb9hj19.js";import{n as u}from"./researchPapers-BQEp2c0k.js";var d=e(n(),1),f=e(r(),1),p=e=>Array.isArray(e)?e:[];function m(e){let t=(e?.cat||``).replace(/\s+/g,``),n=p(e?.tags).filter(Boolean),r=p(e?.faqs).filter(e=>e&&e.q&&e.a),i=p(e?.references).filter(e=>e&&e.title);return{tags:n.length>0?n:t?[t]:[],faqs:r,references:i}}var h=t();function g({insight:e,relatedInsights:t=[]}){if(!e)return null;let{lang:n}=i(),r=n===`id`,p=n===`cn`,g=(0,d.useRef)(null),[_,v]=(0,d.useState)([]),[y,b]=(0,d.useState)(``),[x,S]=(0,d.useState)(0),[C,w]=(0,d.useState)(0),[T,E]=(0,d.useState)(!1),[D,O]=(0,d.useState)(null),[k,A]=(0,d.useState)(``),j=(0,d.useMemo)(()=>u(e?.slug),[e?.slug]),M=(0,d.useMemo)(()=>!e?.is_research_paper&&!j?null:c(e,j,n),[e,j,n]),[N,P]=(0,d.useState)(!1),[F,I]=(0,d.useState)(!1),[L,R]=(0,d.useState)(`checkout`),[z,B]=(0,d.useState)(1);(0,d.useEffect)(()=>{let e=!!(D||F),t=e=>{e.key===`Escape`&&D&&O(null)};return e?(document.body.style.overflow=`hidden`,window.addEventListener(`keydown`,t)):document.body.style.overflow=``,()=>{document.body.style.overflow=``,window.removeEventListener(`keydown`,t)}},[D,F]);let V=(e=`checkout`)=>{R(e),I(!0)},H=e=>e?typeof e==`string`?e:(p?e.cn:r?e.id:e.en)||e.en||e.id||``:``,U=H(e.t||e.title),W=H(e.excerpt||e.description),G=H(e.body),K=m(e),q=K.faqs.length>0,J=K.references.length>0,Y=e.cover?e.cover.startsWith(`/`)||e.cover.startsWith(`http`)?e.cover:`/storage/${e.cover}`:`/images/market_intelligence_hero.webp`;(0,d.useEffect)(()=>{if(!g.current)return;let e=g.current.querySelectorAll(`h2, h3`),t=[];e.forEach((e,n)=>{let r=(e.innerText||e.textContent||``).trim();if(!r)return;let i=e.id||r.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/(^-|-$)/g,``)||`section-${n+1}`;e.id=i,e.style.scrollMarginTop=`108px`,t.push({id:i,text:r,level:e.tagName.toLowerCase()})}),M&&t.push({id:`article-research-paper`,text:p?`研究报告与付费解锁权限`:r?`Dokumen Riset & Akses Laporan`:`Research Paper & Document Access`,level:`h2`}),q&&t.push({id:`article-faq`,text:p?`常见问题解答`:r?`Tanya Jawab (FAQ)`:`Frequently Asked Questions`,level:`h2`}),J&&t.push({id:`article-references`,text:p?`参考法规与文献`:r?`Rujukan & Referensi`:`References & Citations`,level:`h2`}),v(t),t.length>0&&b(t[0].id)},[G,n,q,J,r,p,M]),(0,d.useEffect)(()=>{let e=()=>{let e=document.documentElement,t=window.scrollY||e.scrollTop,n=e.scrollHeight-e.clientHeight;w(n>0?Math.min(100,Math.max(0,t/n*100)):0);let r=t+160,i=``;for(let e of _){let t=document.getElementById(e.id);t&&r>=t.getBoundingClientRect().top+window.scrollY&&(i=e.id)}i&&b(i)};return window.addEventListener(`scroll`,e,{passive:!0}),e(),()=>window.removeEventListener(`scroll`,e)},[_]);let X=(e,t)=>{e.preventDefault();let n=document.getElementById(t);n&&(n.scrollIntoView({behavior:`smooth`,block:`start`}),b(t),E(!1),window.history.pushState&&window.history.pushState(null,``,`#${t}`))},Z=typeof window<`u`?window.location.origin+(p?`/cn`:r?`/id`:``)+`/insights/${e.slug}`:`https://8vice.com/insights/${e.slug}`,Q=(e,t)=>{typeof navigator<`u`&&navigator.clipboard&&(navigator.clipboard.writeText(t),A(e),setTimeout(()=>A(``),2400))};return(0,h.jsxs)(s,{children:[(0,h.jsx)(o,{article:e}),(0,h.jsx)(`div`,{className:`ad-progress-track`,"aria-hidden":`true`,children:(0,h.jsx)(`div`,{className:`ad-progress-bar`,style:{width:`${C}%`}})}),(0,h.jsxs)(`article`,{className:`ad-page`,children:[(0,h.jsxs)(`header`,{className:`ad-hero`,children:[(0,h.jsxs)(`div`,{className:`ad-hero__bg-wrap`,children:[(0,h.jsx)(`img`,{src:Y,alt:U,className:`ad-hero__bg-img`,loading:`lazy`,decoding:`async`}),(0,h.jsx)(`div`,{className:`ad-hero__bg-shade`}),(0,h.jsx)(`div`,{className:`ad-hero__grid-overlay`})]}),(0,h.jsxs)(`div`,{className:`container ad-hero__container`,children:[(0,h.jsxs)(`div`,{className:`ad-hero__top-bar`,children:[(0,h.jsxs)(`nav`,{className:`ad-breadcrumb`,"aria-label":`Breadcrumb`,children:[(0,h.jsx)(a,{href:`/`,children:p?`首页`:r?`Beranda`:`Home`}),(0,h.jsx)(`span`,{children:`/`}),(0,h.jsx)(a,{href:`/insights`,children:p?`洞察与合作伙伴`:r?`Wawasan & Kemitraan`:`Insights & Partnerships`}),(0,h.jsx)(`span`,{children:`/`}),(0,h.jsx)(`span`,{className:`ad-breadcrumb__current`,children:e.cat||`Briefing`})]}),(0,h.jsxs)(a,{href:`/insights`,className:`ad-back-pill`,children:[(0,h.jsx)(`span`,{children:`←`}),(0,h.jsx)(`span`,{children:p?`返回全部洞察`:r?`Kembali ke Semua Wawasan`:`Back to All Insights`})]})]}),(0,h.jsxs)(`div`,{className:`ad-hero__meta-pills`,children:[(0,h.jsxs)(`span`,{className:`ad-cat-badge`,children:[(0,h.jsx)(`span`,{className:`ad-dot`}),e.cat||`STRATEGIC INSIGHT`]}),(0,h.jsx)(`span`,{className:`ad-meta-chip`,children:e.rt||`8 min read`}),(0,h.jsx)(`span`,{className:`ad-meta-chip`,children:e.date||`2026`}),(0,h.jsxs)(`span`,{className:`ad-meta-chip ad-meta-chip--verified`,children:[`✓ `,p?`8 Vice 认证研究简报`:r?`Kajian Terverifikasi 8 Vice`:`8 Vice Verified Briefing`]})]}),(0,h.jsx)(`h1`,{className:`ad-hero__title`,children:U}),(0,h.jsx)(`p`,{className:`ad-hero__lead`,children:W}),(0,h.jsxs)(`div`,{className:`ad-hero__author-bar`,children:[(0,h.jsxs)(`div`,{className:`ad-author`,children:[(0,h.jsx)(`div`,{className:`ad-author__avatar`,children:(e.author_name||`8V`).split(` `).map(e=>e[0]).slice(0,2).join(``).toUpperCase()}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`div`,{className:`ad-author__name`,children:e.author_name||`8 Vice Strategic Advisory`}),(0,h.jsx)(`div`,{className:`ad-author__role`,children:e.author_role||(p?`跨境走廊战略情报组`:r?`Intelijen Koridor Lintas Batas`:`Cross-Border Corridor Intelligence`)})]})]}),(0,h.jsxs)(`div`,{className:`ad-hero__tools`,children:[(0,h.jsxs)(`button`,{type:`button`,onClick:()=>Q(`url`,Z),className:`ad-tool-btn`,children:[(0,h.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,h.jsx)(`path`,{d:`M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71`}),(0,h.jsx)(`path`,{d:`M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71`})]}),(0,h.jsx)(`span`,{children:k===`url`?p?`链接已复制！`:r?`Tautan Disalin!`:`Link Copied!`:p?`复制链接`:r?`Salin Tautan`:`Copy Link`})]}),(0,h.jsx)(`button`,{type:`button`,onClick:()=>window.print(),className:`ad-tool-btn`,children:(0,h.jsx)(`span`,{children:p?`打印 / PDF`:r?`Cetak / PDF`:`Print Brief`})})]})]})]})]}),(0,h.jsx)(`section`,{className:`ad-main-section`,children:(0,h.jsx)(`div`,{className:`container ad-main-container`,children:(0,h.jsxs)(`div`,{className:`ad-layout-grid`,children:[(0,h.jsxs)(`div`,{className:`ad-content-col`,children:[(0,h.jsxs)(`figure`,{className:`ad-cover-figure`,children:[(0,h.jsxs)(`div`,{className:`ad-cover-figure__frame`,onClick:()=>O({src:Y,tag:e.cat||`FEATURED VISUAL`,caption:U}),children:[(0,h.jsx)(`img`,{src:Y,alt:U,className:`ad-cover-figure__img`,loading:`lazy`,decoding:`async`}),(0,h.jsxs)(`span`,{className:`ad-cover-figure__zoom`,children:[`🔍 `,p?`点击放大图片`:r?`Perbesar Gambar`:`Click to Enlarge`]})]}),(0,h.jsxs)(`figcaption`,{className:`ad-cover-figure__caption`,children:[(0,h.jsx)(`span`,{className:`ad-cover-figure__caption-tag`,children:p?`主视觉图 01`:r?`GAMBAR UTAMA`:`FIGURE 01`}),(0,h.jsx)(`span`,{children:W})]})]}),_.length>0&&(0,h.jsxs)(`div`,{className:`ad-inline-toc`,children:[(0,h.jsxs)(`button`,{type:`button`,onClick:()=>E(!T),className:`ad-inline-toc__toggle`,children:[(0,h.jsxs)(`div`,{className:`ad-inline-toc__toggle-left`,children:[(0,h.jsx)(`span`,{className:`ad-dot`}),(0,h.jsx)(`span`,{children:p?`文章目录 (${_.length} 个章节)`:r?`Daftar Isi Artikel (${_.length} Bagian)`:`Table of Contents (${_.length} Sections)`})]}),(0,h.jsx)(`span`,{children:T?`▲`:`▼`})]}),T&&(0,h.jsx)(`ol`,{className:`ad-inline-toc__list`,children:_.map((e,t)=>(0,h.jsx)(`li`,{className:e.level===`h3`?`is-sub`:``,children:(0,h.jsxs)(`a`,{href:`#${e.id}`,onClick:t=>X(t,e.id),children:[(0,h.jsx)(`span`,{className:`ad-inline-toc__num`,children:String(t+1).padStart(2,`0`)}),(0,h.jsx)(`span`,{children:e.text})]})},e.id))})]}),(0,h.jsx)(`div`,{ref:g,className:`ad-prose`,dangerouslySetInnerHTML:{__html:G||`<p>Content will be updated soon.</p>`}}),M&&(0,h.jsx)(`section`,{id:`article-research-paper`,className:`ad-block-section ad-paper-section`,children:(0,h.jsxs)(`div`,{className:`ad-paper-card`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-head`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-badges-row`,children:[(0,h.jsxs)(`span`,{className:`ad-paper-badge-pill`,children:[(0,h.jsx)(`span`,{className:`ad-paper-badge-dot`}),M.badge]}),(0,h.jsx)(`span`,{className:`ad-paper-status-pill ${N?`is-unlocked`:`is-locked`}`,children:N?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(`svg`,{width:`13`,height:`13`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,style:{marginRight:`6px`,display:`inline-block`,verticalAlign:`middle`},children:[(0,h.jsx)(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),(0,h.jsx)(`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`})]}),p?`已解锁 · 授权生效中`:r?`DOKUMEN DIBUKA · LISENSI AKTIF`:`UNLOCKED · ACTIVE LICENSE`]}):(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(`svg`,{width:`13`,height:`13`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,style:{marginRight:`6px`,display:`inline-block`,verticalAlign:`middle`},children:[(0,h.jsx)(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),(0,h.jsx)(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]}),p?`默认锁定 · Scalev 专享保护`:r?`DEFAULT TERKUNCI · AKSES SCALEV`:`LOCKED PAPER · SCALEV ACCESS`]})})]}),(0,h.jsx)(`h2`,{className:`ad-paper-title`,children:M.title}),(0,h.jsx)(`p`,{className:`ad-paper-subtitle`,children:M.subtitle}),(0,h.jsxs)(`div`,{className:`ad-paper-specs-strip`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-spec-item`,children:[(0,h.jsx)(`span`,{className:`ad-paper-spec-lbl`,children:p?`报告总篇幅`:r?`VOLUME DOKUMEN`:`TOTAL VOLUME`}),(0,h.jsxs)(`span`,{className:`ad-paper-spec-val`,children:[M.pagesCount,` Pages Unabridged`]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-spec-item`,children:[(0,h.jsx)(`span`,{className:`ad-paper-spec-lbl`,children:p?`文件格式`:r?`FORMAT BERKAS`:`FILE FORMAT`}),(0,h.jsx)(`span`,{className:`ad-paper-spec-val`,children:M.fileFormat})]}),(0,h.jsxs)(`div`,{className:`ad-paper-spec-item`,children:[(0,h.jsx)(`span`,{className:`ad-paper-spec-lbl`,children:p?`发布日期`:r?`TANGGAL RILIS`:`RELEASE DATE`}),(0,h.jsx)(`span`,{className:`ad-paper-spec-val`,children:M.date})]}),(0,h.jsxs)(`div`,{className:`ad-paper-spec-item`,children:[(0,h.jsx)(`span`,{className:`ad-paper-spec-lbl`,children:p?`研究机构`:r?`TIM RISET`:`RESEARCH DESK`}),(0,h.jsx)(`span`,{className:`ad-paper-spec-val`,children:M.author?.name||`8 Vice Research Desk`})]})]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-toc-wrap`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-toc-head`,children:[(0,h.jsx)(`h3`,{style:{margin:0,fontSize:`16.5px`,fontWeight:700,color:`#FFFFFF`},children:p?`研究报告章节目录与访问权限矩阵`:r?`Daftar Bab Riset & Status Akses Dokumen`:`Research Chapter Breakdown & Access Matrix`}),(0,h.jsx)(`span`,{style:{fontSize:`12px`,color:`rgba(255,255,255,0.6)`},children:p?`第 1–2 章免费预览 · 其余完整章节已锁定`:r?`Pratinjau awal tersedia · Bab lengkap terkunci`:`Opening preview open · Full paper locked`})]}),(0,h.jsx)(`div`,{className:`ad-paper-chapters-grid`,children:M.tocPreview.map(e=>{let t=N||!e.isLocked;return(0,h.jsxs)(`div`,{className:`ad-paper-chapter-row ${t?`is-free`:`is-locked`}`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-chapter-info`,children:[(0,h.jsxs)(`span`,{className:`ad-paper-chapter-num`,children:[`CH. `,e.num]}),(0,h.jsx)(`span`,{className:`ad-paper-chapter-title`,children:p?e.title.cn:r?e.title.id:e.title.en})]}),(0,h.jsxs)(`div`,{className:`ad-paper-chapter-meta`,children:[(0,h.jsx)(`span`,{className:`ad-paper-chapter-pages`,children:e.pages}),(0,h.jsx)(`span`,{className:`ad-paper-chapter-pill ${t?`pill-free`:`pill-locked`}`,children:t?(0,h.jsxs)(`span`,{children:[`✓ `,p?`开放预览`:r?`Pratinjau Terbuka`:`Preview Available`]}):(0,h.jsxs)(`span`,{children:[`🔒 `,p?`已锁定`:r?`Terkunci`:`Locked`]})})]})]},e.num)})})]}),(0,h.jsxs)(`div`,{className:`ad-paper-viewer-box`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-toolbar`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-toolbar-left`,children:[(0,h.jsx)(`span`,{className:`ad-paper-toolbar-icon`,children:`📄`}),(0,h.jsx)(`span`,{className:`ad-paper-toolbar-filename`,children:`China-Indonesia-Industrial-Relocation-Blueprint-2026.pdf`})]}),(0,h.jsx)(`div`,{className:`ad-paper-toolbar-center`,children:(0,h.jsx)(`span`,{className:`ad-paper-page-counter`,children:p?`第 ${z} / ${M.pagesCount} 页`:r?`Halaman ${z} dari ${M.pagesCount}`:`Page ${z} of ${M.pagesCount}`})}),(0,h.jsxs)(`div`,{className:`ad-paper-toolbar-right`,children:[(0,h.jsx)(`span`,{className:`ad-paper-toolbar-zoom`,children:`100%`}),(0,h.jsx)(`button`,{type:`button`,className:`ad-paper-toolbar-btn`,onClick:()=>{N||V()},title:N?`Download PDF`:`Document Locked`,children:N?p?`⬇ 下载`:`⬇ Unduh`:p?`🔒 下载`:`🔒 Unduh`})]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-doc-canvas`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-doc-page`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-page-header`,children:[(0,h.jsx)(`span`,{children:`8 VICE CROSS-BORDER STRATEGIC RESEARCH · BILATERAL SERIES`}),(0,h.jsx)(`span`,{children:`REPORT REF: 8V-CHN-2026-04`})]}),(0,h.jsxs)(`div`,{className:`ad-paper-page-hero`,children:[(0,h.jsx)(`div`,{className:`ad-paper-hero-kicker`,children:p?`2026–2030 产业落地执行蓝图`:r?`CETAKTAKBIR EKSEKUSI INDUSTRI 2026–2030`:`INDUSTRIAL EXECUTION BLUEPRINT 2026–2030`}),(0,h.jsx)(`h1`,{className:`ad-paper-page-title`,children:M.title}),(0,h.jsxs)(`p`,{className:`ad-paper-page-meta-line`,children:[`By `,M.author?.name||`8 Vice Research Desk`,` · `,M.date,` · Jakarta / Shanghai`]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-page-abstract-box`,children:[(0,h.jsx)(`h4`,{style:{margin:`0 0 10px`,fontSize:`14px`,textTransform:`uppercase`,letterSpacing:`0.08em`,color:`#FF7B7B`},children:p?`执行摘要 (EXECUTIVE ABSTRACT)`:r?`RINGKASAN EKSEKUTIF (EXECUTIVE ABSTRACT)`:`EXECUTIVE SUMMARY & ABSTRACT`}),(0,h.jsxs)(`p`,{style:{margin:0,fontSize:`14.5px`,lineHeight:1.7,color:`rgba(255,255,255,0.88)`},children:[`“`,p?M.sampleExcerpt?.cn:r?M.sampleExcerpt?.id:M.sampleExcerpt?.en,`”`]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-sample-charts`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-sample-chart`,children:[(0,h.jsx)(`div`,{className:`ad-chart-title`,children:r?`Korelasi Kecepatan BEP Pabrik`:`Factory BEP Velocity Breakdown`}),(0,h.jsxs)(`div`,{className:`ad-chart-bar-wrap`,children:[(0,h.jsx)(`div`,{className:`ad-chart-label`,children:`Lokalisasi Rantai Pasok Tier-2`}),(0,h.jsx)(`div`,{className:`ad-chart-bar`,style:{width:`62%`},children:`62%`})]}),(0,h.jsxs)(`div`,{className:`ad-chart-bar-wrap`,children:[(0,h.jsx)(`div`,{className:`ad-chart-label`,children:`Insentif Fiskal Tax Holiday`}),(0,h.jsx)(`div`,{className:`ad-chart-bar is-sub`,style:{width:`24%`},children:`24%`})]}),(0,h.jsxs)(`div`,{className:`ad-chart-bar-wrap`,children:[(0,h.jsx)(`div`,{className:`ad-chart-label`,children:`Efisiensi Biaya Logistik Awal`}),(0,h.jsx)(`div`,{className:`ad-chart-bar is-sub`,style:{width:`14%`},children:`14%`})]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-sample-chart`,children:[(0,h.jsx)(`div`,{className:`ad-chart-title`,children:r?`Distribusi Sektor 120 Korporasi`:`Sector Distribution (120 Firms)`}),(0,h.jsxs)(`div`,{className:`ad-chart-bar-wrap`,children:[(0,h.jsx)(`div`,{className:`ad-chart-label`,children:`EV & Komponen Otomotif`}),(0,h.jsx)(`div`,{className:`ad-chart-bar`,style:{width:`34%`},children:`34%`})]}),(0,h.jsxs)(`div`,{className:`ad-chart-bar-wrap`,children:[(0,h.jsx)(`div`,{className:`ad-chart-label`,children:`Elektronik & Energi Surya`}),(0,h.jsx)(`div`,{className:`ad-chart-bar`,style:{width:`28%`},children:`28%`})]}),(0,h.jsxs)(`div`,{className:`ad-chart-bar-wrap`,children:[(0,h.jsx)(`div`,{className:`ad-chart-label`,children:`Permesinan & Fabrikasi Logam`}),(0,h.jsx)(`div`,{className:`ad-chart-bar is-sub`,style:{width:`22%`},children:`22%`})]})]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-page-footer`,children:[(0,h.jsx)(`span`,{children:`Page 01 of 58 · Executive Preview`}),(0,h.jsx)(`span`,{children:`Proprietary Copyright © 2026 8 Vice Strategic Advisory. All rights reserved.`})]})]}),N?(0,h.jsxs)(`div`,{className:`ad-paper-unlocked-container`,children:[(0,h.jsxs)(`div`,{className:`ad-unlocked-banner`,children:[(0,h.jsxs)(`div`,{className:`ad-unlocked-banner__left`,children:[(0,h.jsx)(`div`,{className:`ad-unlocked-icon`,children:`✓`}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`h4`,{className:`ad-unlocked-title`,children:r?`Akses Riset 58 Halaman Berhasil Dibuka!`:`Full 58-Page Research Paper Access Granted!`}),(0,h.jsx)(`p`,{className:`ad-unlocked-sub`,children:r?`Lisensi Anda aktif. Anda dapat membaca seluruh bab di bawah ini atau mengunduh berkas master PDF dan model Excel.`:`Your license is active. You can read all chapters below or download the master PDF and raw Excel models.`})]})]}),(0,h.jsxs)(`div`,{className:`ad-unlocked-banner__right`,children:[(0,h.jsx)(`button`,{type:`button`,className:`ad-unlocked-dl-btn`,onClick:()=>alert(r?`Mengunduh Laporan Riset Lengkap (PDF 58 Halaman)...`:`Downloading Unabridged Research Paper (58-Page PDF)...`),children:`⬇ Unduh PDF (18.4 MB)`}),(0,h.jsx)(`button`,{type:`button`,className:`ad-unlocked-dl-btn ad-unlocked-dl-btn--xlsx`,onClick:()=>alert(r?`Mengunduh Model Finansial Excel (.xlsx)...`:`Downloading Raw Excel Datasets (.xlsx)...`),children:`📊 Unduh Dataset Excel`}),(0,h.jsx)(`button`,{type:`button`,className:`ad-demo-relock-btn`,onClick:()=>P(!1),title:`Kunci kembali dokumen untuk demonstrasi paywall`,children:`🔒 Kunci Kembali (Demo)`})]})]}),(0,h.jsxs)(`div`,{className:`ad-unlocked-chapters-content`,children:[(0,h.jsxs)(`div`,{className:`ad-unlocked-chapter-card`,children:[(0,h.jsx)(`div`,{className:`ad-ch-badge`,children:`CHAPTER 02 · KAWASAN INDUSTRI`}),(0,h.jsx)(`h3`,{children:`Analisis Komparatif Biaya Kawasan: Kendal, Batang, Subang vs. Morowali`}),(0,h.jsx)(`p`,{children:`Data survei lapangan 2026 menunjukkan perbedaan signifikan dalam struktur biaya per unit operasional. Kendal Industrial Park (KIP) menawarkan efisiensi integrasi logistik ke Pelabuhan Tanjung Emas dengan tarif sewa lahan $145–$170/m², sementara Batang Integrated Industrial Estate (KITB) unggul dalam insentif masa sewa 80 tahun dan kesiapan kluster energi hijau.`}),(0,h.jsxs)(`div`,{className:`ad-ch-data-table`,children:[(0,h.jsxs)(`div`,{className:`ad-table-row ad-table-row--head`,children:[(0,h.jsx)(`span`,{children:`Kawasan Industri`}),(0,h.jsx)(`span`,{children:`Upah Minimum (UMK)`}),(0,h.jsx)(`span`,{children:`Ketersediaan Tenaga Kerja`}),(0,h.jsx)(`span`,{children:`Akses Pelabuhan Utama`})]}),(0,h.jsxs)(`div`,{className:`ad-table-row`,children:[(0,h.jsx)(`span`,{children:`Kendal Industrial Park (KIP)`}),(0,h.jsx)(`span`,{children:`Rp 2.613.000`}),(0,h.jsx)(`span`,{children:`Tinggi (Kluster Vokasi)`}),(0,h.jsx)(`span`,{children:`21 km ke Tanjung Emas`})]}),(0,h.jsxs)(`div`,{className:`ad-table-row`,children:[(0,h.jsx)(`span`,{children:`Batang Estate (KITB)`}),(0,h.jsx)(`span`,{children:`Rp 2.065.000`}),(0,h.jsx)(`span`,{children:`Sedang (Sedang Ekspansi)`}),(0,h.jsx)(`span`,{children:`Pelabuhan Terintegrasi`})]}),(0,h.jsxs)(`div`,{className:`ad-table-row`,children:[(0,h.jsx)(`span`,{children:`Subang Smartpolitan`}),(0,h.jsx)(`span`,{children:`Rp 3.320.000`}),(0,h.jsx)(`span`,{children:`Tinggi (Penyangga Jabodetabek)`}),(0,h.jsx)(`span`,{children:`45 km ke Patimban Deep Port`})]})]})]}),(0,h.jsxs)(`div`,{className:`ad-unlocked-chapter-card`,children:[(0,h.jsx)(`div`,{className:`ad-ch-badge`,children:`CHAPTER 03 · REGULASI & FORMULA TKDN`}),(0,h.jsx)(`h3`,{children:`Kepatuhan Regulasi & Formula Perhitungan 40% TKDN bagi OEM Asing`}),(0,h.jsx)(`p`,{children:`Berdasarkan Peraturan Menteri Perindustrian No. 29/2021 dan Perpres No. 79/2023, bobot penilaian TKDN terbagi menjadi: Biaya Bahan Baku Domestik (45%), Biaya Tenaga Kerja Langsung Indonesia (30%), Fasilitas Pabrikasi & Peralatan Mesin (15%), serta Aktivitas Riset & Pengembangan Lokal (10%).`}),(0,h.jsx)(`p`,{children:`Strategi tercepat mencapai batas 40% bagi korporasi Tiongkok adalah mengalokasikan perakitan final dan pengelasan baterai pack di Indonesia, yang secara otomatis menyumbang 26–28% komponen TKDN tanpa harus memindahkan peleburan bahan mentah dasar.`})]}),(0,h.jsxs)(`div`,{className:`ad-unlocked-chapter-card`,children:[(0,h.jsx)(`div`,{className:`ad-ch-badge`,children:`CHAPTER 04 · SURVEI EMPIRIS & RCEP`}),(0,h.jsx)(`h3`,{children:`Optimalisasi Skema Tarif RCEP & Penghematan Biaya Komponen Antara`}),(0,h.jsx)(`p`,{children:`Dengan memanfaatkan Surat Keterangan Asal (SKA) Form RCEP, korporasi manufaktur bilateral dapat memangkas tarif bea masuk komponen mesin dari 7,5% menjadi 0% dalam jangka waktu 3 tahun, menghasilkan estimasi efisiensi modal hingga $1,8 juta per lini produksi kapasitas medium.`})]})]})]}):(0,h.jsxs)(`div`,{className:`ad-paper-locked-overlay-wrap`,children:[(0,h.jsxs)(`div`,{className:`ad-paper-blurred-pages`,"aria-hidden":`true`,children:[(0,h.jsxs)(`div`,{className:`ad-faux-page`,children:[(0,h.jsx)(`div`,{className:`ad-faux-line ad-faux-line--title`}),(0,h.jsx)(`div`,{className:`ad-faux-line ad-faux-line--p`}),(0,h.jsx)(`div`,{className:`ad-faux-line ad-faux-line--p`}),(0,h.jsxs)(`div`,{className:`ad-faux-grid`,children:[(0,h.jsx)(`div`,{className:`ad-faux-box`}),(0,h.jsx)(`div`,{className:`ad-faux-box`}),(0,h.jsx)(`div`,{className:`ad-faux-box`})]}),(0,h.jsx)(`div`,{className:`ad-faux-line ad-faux-line--p`}),(0,h.jsx)(`div`,{className:`ad-faux-line ad-faux-line--p`})]}),(0,h.jsxs)(`div`,{className:`ad-faux-page`,children:[(0,h.jsx)(`div`,{className:`ad-faux-line ad-faux-line--title`}),(0,h.jsxs)(`div`,{className:`ad-faux-table`,children:[(0,h.jsx)(`div`,{className:`ad-faux-row`}),(0,h.jsx)(`div`,{className:`ad-faux-row`}),(0,h.jsx)(`div`,{className:`ad-faux-row`}),(0,h.jsx)(`div`,{className:`ad-faux-row`})]})]})]}),(0,h.jsxs)(`div`,{className:`ad-paper-paywall-card`,children:[(0,h.jsx)(`div`,{className:`ad-paywall-lock-pulse`,children:(0,h.jsxs)(`svg`,{width:`34`,height:`34`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E63946`,strokeWidth:`2.2`,children:[(0,h.jsx)(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),(0,h.jsx)(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]})}),(0,h.jsx)(`div`,{className:`ad-paywall-badge`,children:p?`受限访问 · 专有研究报告`:r?`DOKUMEN RISET PROPRIETARY TERKUNCI`:`RESTRICTED ACCESS · PROPRIETARY RESEARCH PAPER`}),(0,h.jsx)(`h3`,{className:`ad-paywall-title`,children:p?`解锁完整 ${M.pagesCount} 页深度研究报告`:r?`Buka Akses Laporan Riset Lengkap (${M.pagesCount} Halaman)`:`Unlock the Full ${M.pagesCount}-Page Research Paper`}),(0,h.jsx)(`p`,{className:`ad-paywall-desc`,children:M.subtitle}),(0,h.jsx)(`div`,{className:`ad-paywall-tiers-grid`,style:{gridTemplateColumns:`1fr`},children:(0,h.jsxs)(`div`,{className:`ad-paywall-tier-card is-selected`,children:[(0,h.jsx)(`div`,{className:`ad-tier-ribbon`,children:p?`安全结账 · 即时访问`:r?`CHECKOUT AMAN · AKSES INSTAN`:`SECURE CHECKOUT · INSTANT ACCESS`}),(0,h.jsxs)(`div`,{className:`ad-tier-header`,children:[(0,h.jsx)(`div`,{className:`ad-tier-radio`,children:(0,h.jsx)(`span`,{className:`ad-radio-dot is-active`})}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`div`,{className:`ad-tier-name`,children:p?`完整研究报告与配套数据`:r?`Akses Penuh Research Paper`:`Full Research Paper Access`}),(0,h.jsx)(`div`,{className:`ad-tier-scope`,children:M.fileFormat})]})]}),M.priceIdrFormatted&&(0,h.jsxs)(`div`,{style:{display:`flex`,alignItems:`baseline`,gap:`10px`,marginTop:`12px`},children:[(0,h.jsx)(`span`,{className:`ad-checkout-price-val`,children:M.priceIdrFormatted}),M.originalPriceIdrFormatted&&(0,h.jsx)(`span`,{style:{fontSize:`13px`,color:`rgba(255,255,255,0.45)`,textDecoration:`line-through`},children:M.originalPriceIdrFormatted}),M.priceUsd&&(0,h.jsx)(`span`,{style:{fontSize:`12px`,color:`rgba(255,255,255,0.55)`},children:M.priceUsd})]}),M.includes.length>0&&(0,h.jsx)(`ul`,{className:`ad-tier-features`,style:{marginTop:`12px`},children:M.includes.map((e,t)=>(0,h.jsxs)(`li`,{children:[`✓ `,e]},t))})]})}),(0,h.jsxs)(`div`,{className:`ad-paywall-actions`,children:[(0,h.jsxs)(`button`,{type:`button`,className:`ad-paywall-btn ad-paywall-btn--primary`,onClick:()=>V(`checkout`),disabled:!M.priceIdrFormatted,children:[(0,h.jsx)(`span`,{children:M.ctaLabel}),(0,h.jsxs)(`svg`,{width:`17`,height:`17`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,children:[(0,h.jsx)(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),(0,h.jsx)(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]})]}),(0,h.jsx)(`button`,{type:`button`,className:`ad-paywall-btn ad-paywall-btn--secondary`,onClick:()=>V(`library`),children:(0,h.jsxs)(`span`,{children:[`📂 `,p?`已购？输入订单号下载`:r?`Sudah Pernah Beli? Pakai Order ID`:`Already Purchased? Enter Order ID`]})})]}),(0,h.jsxs)(`div`,{className:`ad-paywall-trust`,children:[(0,h.jsxs)(`span`,{children:[`🔒 `,p?`通过 SumoPod 安全支付`:r?`Pembayaran Aman via SumoPod`:`Secure Payment via SumoPod`]}),(0,h.jsx)(`span`,{children:`·`}),(0,h.jsxs)(`span`,{children:[`⚡ `,p?`付款后即可下载`:r?`Unduh Langsung Setelah Bayar`:`Instant Download After Payment`]})]})]})]})]})]})]})}),(0,h.jsxs)(`div`,{className:`ad-tags-bar`,children:[(0,h.jsxs)(`div`,{className:`ad-tags-bar__left`,children:[(0,h.jsx)(`span`,{className:`ad-tags-bar__lbl`,children:p?`分类：`:r?`Kategori:`:`Category:`}),(0,h.jsx)(a,{href:`/insights`,className:`ad-tags-bar__cat`,children:e.cat})]}),K.tags.length>0&&(0,h.jsx)(`div`,{className:`ad-tags-bar__list`,children:K.tags.map((e,t)=>(0,h.jsx)(`span`,{className:`ad-tag-chip`,children:e.startsWith(`#`)?e:`#${e}`},t))})]}),q&&(0,h.jsxs)(`section`,{id:`article-faq`,className:`ad-plain-section`,children:[(0,h.jsx)(`div`,{className:`ad-plain-head`,children:(0,h.jsx)(`h2`,{className:`ad-plain-title`,children:p?`常见问题解答`:r?`Pertanyaan yang Sering Diajukan`:`Frequently Asked Questions`})}),(0,h.jsx)(`div`,{className:`ad-faq-plain-list`,children:K.faqs.map((e,t)=>{let n=x===t;return(0,h.jsxs)(`div`,{className:`ad-faq-plain-item ${n?`is-open`:``}`,children:[(0,h.jsxs)(`button`,{type:`button`,onClick:()=>S(n?-1:t),className:`ad-faq-plain-q`,children:[(0,h.jsx)(`span`,{children:e.q}),(0,h.jsx)(`span`,{className:`ad-faq-plain-chevron`,children:n?`−`:`+`})]}),n&&(0,h.jsx)(`div`,{className:`ad-faq-plain-a`,children:(0,h.jsx)(`p`,{children:e.a})})]},t)})})]}),J&&(0,h.jsxs)(`section`,{id:`article-references`,className:`ad-plain-section`,children:[(0,h.jsx)(`div`,{className:`ad-plain-head`,children:(0,h.jsx)(`h2`,{className:`ad-plain-title`,children:p?`监管法规参考与文献来源`:r?`Rujukan Regulasi & Referensi`:`Regulatory References & Sources`})}),(0,h.jsx)(`ol`,{className:`ad-ref-plain-list`,children:K.references.map((e,t)=>(0,h.jsxs)(`li`,{className:`ad-ref-plain-item`,children:[(0,h.jsx)(`div`,{className:`ad-ref-plain-title`,children:e.title}),(0,h.jsxs)(`div`,{className:`ad-ref-plain-meta`,children:[(0,h.jsx)(`span`,{children:e.source}),e.year&&(0,h.jsxs)(`span`,{children:[`· `,e.year]}),e.type&&(0,h.jsxs)(`span`,{children:[`· `,e.type]})]})]},t))})]})]}),(0,h.jsxs)(`aside`,{className:`ad-sidebar`,children:[_.length>0&&(0,h.jsxs)(`div`,{className:`ad-side-toc`,children:[(0,h.jsxs)(`div`,{className:`ad-side-toc__head`,children:[(0,h.jsx)(`span`,{children:p?`文章目录`:r?`DAFTAR ISI`:`CONTENTS`}),(0,h.jsxs)(`span`,{className:`ad-side-toc__pct`,children:[Math.round(C),`%`]})]}),(0,h.jsx)(`ul`,{className:`ad-toc-list`,children:_.map((e,t)=>{let n=y===e.id;return(0,h.jsx)(`li`,{className:`ad-toc-item ${e.level===`h3`?`ad-toc-item--sub`:``} ${n?`is-active`:``}`,children:(0,h.jsxs)(`a`,{href:`#${e.id}`,onClick:t=>X(t,e.id),children:[(0,h.jsx)(`span`,{className:`ad-toc-item__num`,children:String(t+1).padStart(2,`0`)}),(0,h.jsx)(`span`,{className:`ad-toc-item__txt`,children:e.text})]})},e.id)})})]}),(0,h.jsxs)(`div`,{className:`ad-side-note`,children:[(0,h.jsx)(`div`,{className:`ad-side-note__kicker`,children:p?`战略咨询`:r?`KONSULTASI STRATEGIS`:`ADVISORY DESK`}),(0,h.jsx)(`p`,{className:`ad-side-note__desc`,children:p?`就市场准入、合规架构或跨境伙伴合作与 8 Vice 团队探讨。`:r?`Diskusikan implementasi strategi atau kepatuhan bisnis Anda bersama tim 8 Vice.`:`Discuss market entry structuring, compliance, or bilateral partnerships with our team.`}),(0,h.jsx)(a,{href:`/contact`,className:`ad-side-note__link`,children:p?`预约咨询 →`:r?`Jadwalkan Diskusi →`:`Book Consultation →`})]})]})]})})}),t&&t.length>0&&(0,h.jsx)(`section`,{className:`ad-related-section`,children:(0,h.jsxs)(`div`,{className:`container ad-main-container`,children:[(0,h.jsxs)(`div`,{className:`ad-related-head`,children:[(0,h.jsx)(`h2`,{className:`ad-plain-title`,style:{margin:0},children:p?`继续阅读其他洞察`:r?`Bacaan Terkait Lainnya`:`Continue Reading`}),(0,h.jsx)(a,{href:`/insights`,className:`ad-related-all-link`,children:p?`全部洞察文章 →`:r?`Lihat Semua Wawasan →`:`All Insights →`})]}),(0,h.jsx)(`div`,{className:`ad-related-editorial-list`,children:t.slice(0,3).map((e,t)=>{let n=H(e.t||e.title),r=H(e.excerpt||e.description);return(0,h.jsxs)(`article`,{className:`ad-rel-row`,children:[(0,h.jsxs)(`div`,{className:`ad-rel-row__meta`,children:[(0,h.jsx)(`span`,{className:`ad-rel-row__cat`,children:e.cat}),(0,h.jsx)(`span`,{children:`·`}),(0,h.jsx)(`span`,{children:e.date||`2026`}),(0,h.jsx)(`span`,{children:`·`}),(0,h.jsx)(`span`,{children:e.rt||`7 min read`})]}),(0,h.jsx)(`h3`,{className:`ad-rel-row__title`,children:(0,h.jsx)(a,{href:`/insights/${e.slug}`,children:n})}),(0,h.jsx)(`p`,{className:`ad-rel-row__excerpt`,children:r})]},e.slug||t)})})]})}),D&&typeof document<`u`&&(0,f.createPortal)((0,h.jsx)(`div`,{className:`ad-lightbox`,role:`dialog`,"aria-modal":`true`,onClick:()=>O(null),children:(0,h.jsxs)(`div`,{className:`ad-lightbox__inner`,onClick:e=>e.stopPropagation(),children:[(0,h.jsx)(`button`,{type:`button`,onClick:()=>O(null),className:`ad-lightbox__close`,"aria-label":`Close image preview`,children:`×`}),(0,h.jsx)(`img`,{src:D.src,alt:D.tag||`Preview`,className:`ad-lightbox__img is-loaded`,loading:`eager`,decoding:`async`,style:{opacity:1,filter:`none`,transform:`none`}}),(D.tag||D.caption)&&(0,h.jsxs)(`div`,{className:`ad-lightbox__caption`,children:[D.tag&&(0,h.jsx)(`span`,{className:`ad-lightbox__tag`,children:D.tag}),D.caption&&(0,h.jsx)(`p`,{children:D.caption})]})]})}),document.body),(0,h.jsx)(l,{isOpen:F&&!!M,paper:M,initialMode:L,onClose:()=>I(!1)})]}),(0,h.jsx)(`style`,{children:`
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
      `})]})}export{g as default};