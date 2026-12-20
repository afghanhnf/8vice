import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{c as t,t as n}from"./vendor-inertia-LDchRCFw.js";import{o as r}from"./vendor-react-DN_W66Pn.js";import{t as i}from"./app-BqKIcOSZ.js";import{t as a}from"./LocalizedLink-DeVrkM0n.js";var o=e(t(),1),s=r();function c(e,t){return e?typeof e==`string`?e:(t===`cn`?e.cn:t===`id`?e.id:e.en)||e.en||e.id||e.cn||``:``}function l({order:e}){let{lang:t}=i(),r=t===`id`,l=t===`cn`,[u,d]=(0,o.useState)(!1),f=async()=>{if(e?.order_id)try{await navigator.clipboard.writeText(e.order_id),d(!0),setTimeout(()=>d(!1),2200)}catch{}},p=c(e?.insight_title,t)||`8 Vice Research Paper`,m=e?.inline_url?`${e.inline_url}#view=FitH&toolbar=1&navpanes=0`:``;return(0,s.jsxs)(`div`,{className:`pv-shell`,children:[(0,s.jsx)(n,{title:`${p} — PDF Preview`}),(0,s.jsxs)(`header`,{className:`pv-topbar`,children:[(0,s.jsxs)(`div`,{className:`pv-topbar__left`,children:[(0,s.jsx)(a,{href:`/insights`,className:`pv-back-btn`,title:l?`返回洞察页面`:r?`Kembali ke Insights`:`Back to Insights`,children:(0,s.jsxs)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,children:[(0,s.jsx)(`path`,{d:`M19 12H5`}),(0,s.jsx)(`polyline`,{points:`12 19 5 12 12 5`})]})}),(0,s.jsx)(`div`,{className:`pv-doc-badge`,"aria-hidden":`true`,children:`PDF`}),(0,s.jsxs)(`div`,{className:`pv-doc-meta`,children:[(0,s.jsx)(`h1`,{className:`pv-doc-title`,children:p}),(0,s.jsxs)(`div`,{className:`pv-doc-sub`,children:[(0,s.jsxs)(`span`,{className:`pv-paid-pill`,children:[`✓ `,l?`已授权`:r?`Akses Lunas`:`Unlocked`,` · `,(0,s.jsx)(`span`,{style:{fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`},children:e?.order_id})]}),e?.order_id&&(0,s.jsx)(`button`,{type:`button`,onClick:f,className:`pv-copy-btn`,children:u?l?`✓ 已复制订单号`:r?`✓ Order ID Disalin`:`✓ Copied`:l?`保存/复制订单号`:r?`Salin Order ID (Simpan)`:`Copy Order ID (Save)`}),e?.pages_count&&(0,s.jsxs)(`span`,{children:[`· `,e.pages_count,` `,l?`页`:r?`Halaman`:`Pages`]}),e?.buyer_name&&(0,s.jsxs)(`span`,{children:[`· `,e.buyer_name]})]})]})]}),(0,s.jsxs)(`div`,{className:`pv-topbar__actions`,children:[e?.inline_url&&(0,s.jsxs)(`a`,{href:e.inline_url,target:`_blank`,rel:`noopener noreferrer`,className:`pv-btn pv-btn--ghost`,children:[(0,s.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,s.jsx)(`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}),(0,s.jsx)(`polyline`,{points:`15 3 21 3 21 9`}),(0,s.jsx)(`line`,{x1:`10`,y1:`14`,x2:`21`,y2:`3`})]}),(0,s.jsx)(`span`,{children:l?`新窗口打开`:r?`Buka Tab Baru`:`Open New Tab`})]}),e?.download_url&&(0,s.jsxs)(`a`,{href:e.download_url,download:!0,className:`pv-btn pv-btn--primary`,children:[(0,s.jsxs)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.4`,children:[(0,s.jsx)(`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}),(0,s.jsx)(`polyline`,{points:`7 10 12 15 17 10`}),(0,s.jsx)(`line`,{x1:`12`,y1:`15`,x2:`12`,y2:`3`})]}),(0,s.jsx)(`span`,{children:l?`下载 PDF`:`Download PDF`})]})]})]}),(0,s.jsxs)(`main`,{className:`pv-canvas`,children:[(0,s.jsx)(`div`,{className:`pv-stage`,children:m?(0,s.jsx)(`iframe`,{src:m,title:p,className:`pv-iframe`}):(0,s.jsx)(`div`,{className:`pv-empty`,children:l?`无法加载文档预览。`:r?`Pratinjau dokumen tidak tersedia.`:`Document preview unavailable.`})}),(0,s.jsxs)(`div`,{className:`pv-mobile-bar`,children:[(0,s.jsx)(`span`,{children:l?`如果手机浏览器未显示预览，请直接打开或下载 PDF：`:r?`Jika pratinjau tidak tampil di layar HP, buka atau unduh langsung:`:`If preview does not render on mobile, open or download directly:`}),(0,s.jsxs)(`div`,{className:`pv-mobile-bar__btns`,children:[e?.inline_url&&(0,s.jsx)(`a`,{href:e.inline_url,target:`_blank`,rel:`noopener noreferrer`,className:`pv-btn pv-btn--ghost`,children:l?`打开 PDF`:r?`Buka PDF`:`Open PDF`}),e?.download_url&&(0,s.jsx)(`a`,{href:e.download_url,download:!0,className:`pv-btn pv-btn--primary`,children:`⬇ Download PDF`})]})]})]}),(0,s.jsx)(`style`,{children:`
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
      `})]})}export{l as default};