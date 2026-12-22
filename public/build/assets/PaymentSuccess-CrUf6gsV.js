import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{a as t,m as n,p as r,s as i,u as a}from"./vendor-react-COb33Gs8.js";import{t as o}from"./app-I84hRm_u.js";import{t as s}from"./MainLayout-Dugt9jTu.js";import{n as c,r as l,t as u}from"./researchPaperHelper-BiOUzzk0.js";import{t as d}from"./ResearchPaperCheckoutModal-CXb9hj19.js";var f=e(n(),1),p=e(r(),1),m=t();function h(e,t){if(!e)return``;try{let n=t===`cn`?`zh-CN`:t===`id`?`id-ID`:`en-GB`;return new Intl.DateTimeFormat(n,{day:`2-digit`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}catch{return``}}function g({order:e=null}){let{lang:t}=o(),n=t===`id`,r=t===`cn`,[g,_]=(0,f.useState)(e),v=g?.status===`completed`,y=g?.authorized!==!1,[b,x]=(0,f.useState)(!1),[S,C]=(0,f.useState)(!1),[w,T]=(0,f.useState)(!1),[E,D]=(0,f.useState)(!1),[O,k]=(0,f.useState)(!1),A=async()=>{g?.order_id&&await u(g.order_id)&&(C(!0),setTimeout(()=>C(!1),2600))},j=()=>{T(!0),setTimeout(()=>T(!1),3200)},M=()=>{if(D(!1),g?.order_id&&typeof window<`u`)try{window.sessionStorage.setItem(`8vice_saved_alert_${g.order_id}`,`1`)}catch{}},N=()=>{x(!0),a.reload({only:[`order`],onFinish:()=>x(!1)})};(0,f.useEffect)(()=>{if(!g||v||!g.order_id)return;let e=setInterval(()=>{a.reload({only:[`order`]})},7e3);return()=>clearInterval(e)},[g,v]),(0,f.useEffect)(()=>{_(e)},[e]),(0,f.useEffect)(()=>{if(!(!v||!y||!g?.order_id||typeof window>`u`))try{window.sessionStorage.getItem(`8vice_saved_alert_${g.order_id}`)||D(!0)}catch{D(!0)}},[v,y,g?.order_id]),(0,f.useEffect)(()=>{if(!E)return;let e=e=>{e.key===`Escape`&&M()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[E,g?.order_id]);let P=v?`#22C55E`:`#F59E0B`,F=l(g?.insight_title,t),I=g?.payment_method?String(g.payment_method).replace(/_/g,` `).toUpperCase():``,L=h(g?.paid_at,t);return(0,m.jsxs)(s,{children:[(0,m.jsx)(i,{title:g?v?n?`Pembayaran Berhasil`:r?`付款成功`:`Payment Successful`:n?`Status Pembayaran`:r?`等待付款`:`Payment Status`:n?`Cek Pesanan & Order ID`:r?`查询订单与订单号`:`Check Order & Order ID`}),(0,m.jsx)(`main`,{className:`ps-page`,children:(0,m.jsx)(`div`,{className:`ps-card`,children:g?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`ps-icon`,style:{borderColor:P,color:P},children:v?`✓`:`⏳`}),(0,m.jsx)(`h1`,{className:`ps-title`,children:v?r?`付款成功`:n?`Pembayaran Berhasil`:`Payment Successful`:r?`等待付款`:n?`Menunggu Pembayaran`:`Awaiting Payment`}),(0,m.jsx)(`p`,{className:`ps-desc`,children:v?r?`感谢您的购买，您现在可以下载完整研究报告并保存您的发票 PDF。`:n?`Terima kasih atas pembelian Anda. Silakan unduh invoice PDF & catat Order ID Anda agar akses laporan tidak hilang.`:`Thank you for your purchase. Download your PDF invoice and save your Order ID so you can re-access the paper anytime.`:r?`我们尚未收到付款确认。付款完成后本页面会自动更新。`:n?`Pembayaran belum terkonfirmasi. Halaman ini akan diperbarui otomatis setelah pembayaran selesai.`:`Payment has not been confirmed yet. This page will refresh automatically once payment completes.`}),g?.order_id&&(0,m.jsxs)(`div`,{role:`alert`,className:`ps-alert`,children:[(0,m.jsxs)(`div`,{className:`ps-alert__top`,children:[(0,m.jsxs)(`strong`,{className:`ps-alert__title`,children:[`⚠ `,r?`请务必保存订单号或下载发票！`:n?`Wajib Simpan Order ID atau Download Invoice!`:`Save Your Order ID or Download Your Invoice!`]}),(0,m.jsx)(`span`,{className:`ps-alert__id`,children:g.order_id})]}),(0,m.jsx)(`p`,{className:`ps-alert__text`,children:r?`如果日后忘记 PDF 或链接丢失，请在 Insights 页面点击“已购用户？输入订单号”并输入 ${g.order_id} 即可免费再次下载。`:n?`Jika nanti lupa menyimpan file PDF atau link hilang, cukup buka Insights → "Sudah Pernah Beli? Pakai Order ID" lalu masukkan ${g.order_id} untuk download ulang gratis tanpa login.`:`If you misplace the PDF or lose this link, open Insights → "Already Purchased? Use Order ID" and enter ${g.order_id} to re-download anytime without login.`}),(0,m.jsxs)(`div`,{className:`ps-alert__btns`,children:[(0,m.jsx)(`button`,{type:`button`,onClick:A,className:`ps-chip ${S?`is-ok`:``}`,children:S?r?`✓ 已复制订单号`:n?`✓ Order ID Tersalin`:`✓ Order ID Copied`:r?`📋 复制订单号`:n?`📋 Salin Order ID`:`📋 Copy Order ID`}),y&&g?.invoice_url&&(0,m.jsx)(`a`,{href:g.invoice_url,download:!0,onClick:j,className:`ps-chip ps-chip--invoice`,children:w?r?`✓ 正在下载发票…`:n?`✓ Mengunduh Invoice…`:`✓ Downloading Invoice…`:r?`🧾 下载发票 (PDF)`:`🧾 Download Invoice (PDF)`})]})]}),(0,m.jsxs)(`div`,{className:`ps-summary`,children:[(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:r?`订单号`:`Order ID`}),(0,m.jsx)(`span`,{className:`ps-mono`,children:g.order_id})]}),(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:r?`状态`:`Status`}),(0,m.jsx)(`span`,{className:`ps-status-pill`,style:{color:v?`#4ADE80`:`#FCD34D`,borderColor:v?`rgba(74, 222, 128, 0.35)`:`rgba(245, 158, 11, 0.35)`,background:v?`rgba(34, 197, 94, 0.12)`:`rgba(245, 158, 11, 0.12)`},children:v?r?`已付款`:n?`LUNAS`:`PAID`:r?`待付款`:n?`MENUNGGU`:`PENDING`})]}),F&&(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:r?`产品`:n?`Produk`:`Product`}),(0,m.jsx)(`span`,{className:`ps-val-right`,children:F})]}),y&&g.buyer_name&&(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:r?`购买人`:n?`Nama Pembeli`:`Buyer Name`}),(0,m.jsx)(`span`,{className:`ps-val-right`,children:g.buyer_name})]}),y&&g.buyer_email&&(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:`Email`}),(0,m.jsx)(`span`,{className:`ps-val-right`,children:g.buyer_email})]}),y&&I&&(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:r?`支付方式`:n?`Metode Bayar`:`Payment Method`}),(0,m.jsx)(`span`,{className:`ps-val-right`,children:I})]}),L&&(0,m.jsxs)(`div`,{className:`ps-row`,children:[(0,m.jsx)(`span`,{children:r?`付款时间`:n?`Waktu Lunas`:`Paid At`}),(0,m.jsx)(`span`,{className:`ps-val-right`,children:L})]}),(0,m.jsxs)(`div`,{className:`ps-row ps-row--total`,children:[(0,m.jsx)(`span`,{children:r?`金额`:n?`Total`:`Amount`}),(0,m.jsx)(`span`,{className:`ps-total`,children:c(g.amount)})]})]}),(0,m.jsxs)(`div`,{className:`ps-actions`,children:[v&&y&&g?.view_url&&(0,m.jsxs)(`a`,{href:g.view_url,className:`ps-btn ps-btn--primary`,children:[`👁 `,r?`在线预览并下载 PDF`:`Preview & Download Paper (PDF)`]}),y&&g?.invoice_url&&(0,m.jsxs)(`a`,{href:g.invoice_url,download:!0,onClick:j,className:`ps-btn ps-btn--invoice`,children:[`🧾 `,r?`下载官方发票 (PDF)`:n?`Download Invoice Resmi (PDF)`:`Download Official Invoice (PDF)`]}),v&&y&&g?.download_url&&(0,m.jsxs)(`a`,{href:g.download_url,download:!0,className:`ps-btn ps-btn--ghost`,children:[`⬇ `,r?`直接下载 PDF 文件`:n?`Unduh Langsung Paper (.PDF)`:`Direct Download Paper (.PDF)`]}),v&&!y&&(0,m.jsx)(`div`,{className:`ps-unauth`,children:r?`为了保护付费文档与发票安全，请从原始支付回执链接打开，或点击下方按钮输入您的订单号验证访问。`:n?`Untuk keamanan akses invoice & dokumen, buka tautan langsung dari bukti pembayaran asli atau masukkan Order ID Anda.`:`For security, open the original payment receipt link or verify your Order ID below to access your invoice and PDF.`}),!v&&(0,m.jsx)(`button`,{type:`button`,onClick:N,disabled:b,className:`ps-btn ps-btn--ghost`,children:b?r?`检查中…`:n?`Memeriksa…`:`Checking…`:r?`🔄 刷新付款状态`:n?`🔄 Perbarui Status`:`🔄 Refresh Status`}),(0,m.jsxs)(`button`,{type:`button`,onClick:()=>k(!0),className:`ps-link-btn`,children:[`🔎 `,r?`使用订单号查询 / 下载其他报告`:n?`Cek Order ID / Buka Pustaka Paper`:`Check Order ID / Open Paper Library`]}),(0,m.jsxs)(`a`,{href:`/insights`,className:`ps-back`,children:[`← `,r?`返回洞察页面`:n?`Kembali ke Insights`:`Back to Insights`]})]})]}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`div`,{className:`ps-icon`,style:{borderColor:`#E63946`,color:`#E63946`},children:`🧾`}),(0,m.jsx)(`h1`,{className:`ps-title`,children:r?`查询您的研究报告订单`:n?`Cek Pesanan & Unduh Ulang Paper`:`Check Order & Re-Download Paper`}),(0,m.jsx)(`p`,{className:`ps-desc`,children:r?`输入付款成功页面或发票 PDF 上的订单号（例如 8V-XXXX-XXXX），即可随时预览 PDF、下载报告或重新下载发票。`:n?`Masukkan Order ID dari bukti pembayaran atau invoice PDF Anda (contoh: 8V-XXXX-XXXX) untuk mengecek pesanan, mengunduh ulang PDF, dan mengambil invoice.`:`Enter the Order ID from your receipt or PDF invoice (e.g. 8V-XXXX-XXXX) to check your order, re-download your paper, and retrieve your invoice.`}),(0,m.jsxs)(`div`,{className:`ps-actions`,children:[(0,m.jsxs)(`button`,{type:`button`,onClick:()=>k(!0),className:`ps-btn ps-btn--primary`,children:[`🔎 `,r?`输入订单号查询`:n?`Masukkan Order ID Sekarang`:`Enter Order ID Now`]}),(0,m.jsxs)(`a`,{href:`/insights`,className:`ps-back`,children:[`← `,r?`返回洞察页面`:n?`Kembali ke Insights`:`Back to Insights`]})]})]})})}),E&&v&&y&&g?.order_id&&typeof document<`u`&&(0,p.createPortal)((0,m.jsx)(`div`,{className:`ps-modal-overlay`,role:`alertdialog`,"aria-modal":`true`,"aria-labelledby":`ps-save-alert-title`,onClick:M,children:(0,m.jsxs)(`div`,{className:`ps-modal`,onClick:e=>e.stopPropagation(),children:[(0,m.jsx)(`button`,{type:`button`,className:`ps-modal__close`,onClick:M,"aria-label":`Close`,children:`×`}),(0,m.jsxs)(`div`,{className:`ps-modal__badge`,children:[`⚠ `,r?`重要提醒`:n?`PENTING · SIMPAN BUKTI BAYAR`:`IMPORTANT · SAVE YOUR RECEIPT`]}),(0,m.jsx)(`h2`,{id:`ps-save-alert-title`,className:`ps-modal__title`,children:r?`请先保存您的订单号或下载发票`:n?`Simpan Order ID & Download Invoice Anda`:`Save Your Order ID & Invoice First`}),(0,m.jsx)(`p`,{className:`ps-modal__desc`,children:r?`为防止日后遗忘 PDF 文件或链接失效，请复制下方订单号或直接下载包含订单号的 PDF 发票，随时免登录重下报告。`:n?`Agar tidak lupa jika nanti file PDF hilang atau link tertutup, silakan salin Order ID di bawah atau download Invoice PDF resmi Anda sekarang.`:`So you never lose access if the PDF is misplaced or this tab closes, copy your Order ID below or download your PDF invoice now.`}),(0,m.jsxs)(`div`,{className:`ps-modal__id-box`,children:[(0,m.jsx)(`span`,{className:`ps-modal__id-label`,children:`ORDER ID`}),(0,m.jsx)(`strong`,{className:`ps-modal__id-value`,children:g.order_id})]}),(0,m.jsxs)(`div`,{className:`ps-modal__actions`,children:[(0,m.jsx)(`button`,{type:`button`,onClick:A,className:`ps-btn ${S?`ps-btn--success`:`ps-btn--amber`}`,children:S?r?`✓ 订单号已复制！`:n?`✓ Order ID Tersalin!`:`✓ Order ID Copied!`:r?`📋 复制订单号`:n?`📋 Salin Order ID`:`📋 Copy Order ID`}),g.invoice_url&&(0,m.jsx)(`a`,{href:g.invoice_url,download:!0,onClick:j,className:`ps-btn ps-btn--primary`,children:w?r?`✓ 发票下载已开始…`:n?`✓ Mengunduh Invoice PDF…`:`✓ Downloading Invoice PDF…`:r?`🧾 下载发票 (PDF)`:`🧾 Download Invoice (PDF)`}),(0,m.jsx)(`button`,{type:`button`,onClick:M,className:`ps-modal__skip`,children:r?`我已保存，查看我的报告`:n?`Saya Sudah Simpan, Lanjut Lihat Paper`:`I Have Saved It, Continue to My Paper`})]})]})}),document.body),(0,m.jsx)(d,{isOpen:O,paper:null,initialMode:`library`,onClose:()=>k(!1)}),(0,m.jsx)(`style`,{children:`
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
      `})]})}export{g as default};