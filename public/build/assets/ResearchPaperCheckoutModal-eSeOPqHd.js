import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{a as t,m as n,p as r}from"./vendor-react-COb33Gs8.js";import{i}from"./vendor-axios-CKW9PMo0.js";import{t as a}from"./app-C9grmsuR.js";import{t as o}from"./researchPaperHelper-BiOUzzk0.js";var s=e(n(),1),c=e(r(),1),l=t();function u(e){let t=Number(e||0);return t?`Rp ${new Intl.NumberFormat(`id-ID`).format(t)}`:``}function d(e,t){return e?typeof e==`string`?e:(t===`cn`?e.cn:t===`id`?e.id:e.en)||e.en||e.id||e.cn||``:``}function f({isOpen:e,paper:t=null,initialMode:n=`checkout`,onClose:r}){let{lang:f}=a(),p=f===`id`,m=f===`cn`,[h,g]=(0,s.useState)(n),[_,v]=(0,s.useState)(t),[y,b]=(0,s.useState)({buyer_name:``,buyer_email:``,buyer_whatsapp:``}),[x,S]=(0,s.useState)(!1),[C,w]=(0,s.useState)(``),[T,E]=(0,s.useState)(``),[D,O]=(0,s.useState)(!1),[k,A]=(0,s.useState)(``),[j,M]=(0,s.useState)(null),[N,P]=(0,s.useState)(!1);if((0,s.useEffect)(()=>{e&&(v(t||null),g(t?n:`library`),w(``),A(``),P(!1))},[e,t,n]),(0,s.useEffect)(()=>{if(!e)return;let t=e=>{e.key===`Escape`&&!x&&!D&&r?.()};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e,x,D,r]),(0,s.useEffect)(()=>{if(!e||h!==`library`||j)return;let t=!1;return(async()=>{try{let{data:e}=await i.post(`/papers/library`,{session_restore:!0});!t&&e?.restored&&e?.purchased?.length>0&&M(e)}catch{}})(),()=>{t=!0}},[e,h,j]),!e||typeof document>`u`)return null;let F=async(e=null)=>{let t=(e??T).trim().toUpperCase(),n=t.replace(/[^A-Z0-9]/g,``);if(!t||n.length<6){A(m?`请输入有效的订单号（如 8V-XXXX-XXXX）。`:p?`Masukkan Order ID yang valid (contoh: 8V-XXXX-XXXX).`:`Please enter a valid Order ID (e.g. 8V-XXXX-XXXX).`);return}E(t),O(!0),A(``);try{let{data:e}=await i.post(`/papers/library`,{order_id:t});M(e)}catch(e){A(e?.response?.data?.message||(m?`未找到该订单号或尚未完成付款。`:p?`Order ID tidak ditemukan atau pembayaran belum selesai.`:`Order ID not found or payment has not been completed yet.`))}finally{O(!1)}},I=async e=>{e&&await o(e)&&(P(!0),setTimeout(()=>P(!1),2200))},L=e=>{v({slug:e.slug,title:d(e.title,f)||e.slug,fileFormat:e.file_format||`PDF (${e.pages_count||58} Pages)`,priceIdr:e.price_idr,priceIdrFormatted:u(e.price_idr),originalPriceIdrFormatted:e.original_price_idr?u(e.original_price_idr):``}),b(e=>({buyer_name:e.buyer_name||j?.buyer_name||``,buyer_email:e.buyer_email||j?.email||``,buyer_whatsapp:e.buyer_whatsapp||``})),w(``),g(`checkout`)},R=async e=>{if(e.preventDefault(),!(x||!_?.slug)){w(``),S(!0);try{let{data:e}=await i.post(`/insights/${_.slug}/checkout`,y),t=e?.payment_link_url;if(typeof t==`string`&&/^https:\/\//i.test(t.trim())){window.location.href=t.trim();return}w(m?`无法创建有效的付款链接。`:p?`Gagal membuat tautan pembayaran yang valid.`:`Unable to create a valid payment link.`)}catch(e){w(e?.response?.data?.message||(m?`发生错误，请重试。`:p?`Terjadi kesalahan, silakan coba lagi.`:`Something went wrong, please try again.`))}finally{S(!1)}}},z={width:`100%`,marginTop:`6px`,padding:`11px 13px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.16)`,background:`rgba(255,255,255,0.05)`,color:`#fff`,fontSize:`14px`,outline:`none`,boxSizing:`border-box`},B=(j?.catalogue||[]).filter(e=>!e.is_owned);return(0,c.createPortal)((0,l.jsxs)(`div`,{className:`rpm-overlay`,role:`dialog`,"aria-modal":`true`,onClick:()=>!x&&!D&&r?.(),children:[(0,l.jsxs)(`div`,{className:`rpm-dialog`,onClick:e=>e.stopPropagation(),children:[(0,l.jsxs)(`div`,{className:`rpm-header`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`span`,{className:`rpm-kicker`,children:h===`library`?m?`订单号报告书库 · 免登录`:p?`PUSTAKA ORDER ID · TANPA LOGIN`:`ORDER ID LIBRARY · NO LOGIN`:m?`安全结账 · SUMOPOD`:p?`CHECKOUT AMAN · SUMOPOD`:`SECURE CHECKOUT · SUMOPOD`}),(0,l.jsx)(`h3`,{className:`rpm-title`,children:h===`library`?m?`凭订单号重下研究报告`:p?`Akses & Download Ulang Paper`:`Access & Re-Download Papers`:m?`购买研究报告`:p?`Beli Research Paper`:`Purchase Research Paper`})]}),(0,l.jsx)(`button`,{type:`button`,className:`rpm-close`,onClick:()=>!x&&!D&&r?.(),disabled:x||D,"aria-label":`Close`,children:`×`})]}),(0,l.jsxs)(`div`,{className:`rpm-tabs`,role:`tablist`,children:[_&&(0,l.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":h===`checkout`,className:`rpm-tab ${h===`checkout`?`is-active`:``}`,onClick:()=>g(`checkout`),children:m?`购买此报告`:p?`Beli Paper Ini`:`Buy This Paper`}),(0,l.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":h===`library`,className:`rpm-tab ${h===`library`?`is-active`:``}`,onClick:()=>g(`library`),children:m?`已购用户？输入订单号`:p?`Sudah Pernah Beli? Pakai Order ID`:`Already Purchased? Use Order ID`})]}),h===`checkout`&&_&&(0,l.jsxs)(`form`,{className:`rpm-body`,onSubmit:R,children:[(0,l.jsxs)(`div`,{className:`rpm-summary-card`,children:[(0,l.jsx)(`div`,{className:`rpm-summary-title`,children:_.title}),_.fileFormat&&(0,l.jsx)(`div`,{className:`rpm-summary-sub`,children:_.fileFormat}),(0,l.jsxs)(`div`,{className:`rpm-summary-price-row`,children:[(0,l.jsx)(`span`,{children:m?`应付总额`:p?`Total Pembayaran`:`Total Due`}),(0,l.jsxs)(`div`,{children:[_.originalPriceIdrFormatted&&(0,l.jsx)(`span`,{className:`rpm-strike`,children:_.originalPriceIdrFormatted}),(0,l.jsx)(`span`,{className:`rpm-price`,children:_.priceIdrFormatted})]})]})]}),(0,l.jsxs)(`div`,{className:`rpm-fields`,children:[(0,l.jsxs)(`label`,{className:`rpm-label`,children:[m?`姓名`:p?`Nama Lengkap`:`Full Name`,` *`,(0,l.jsx)(`input`,{type:`text`,required:!0,value:y.buyer_name,onChange:e=>b(t=>({...t,buyer_name:e.target.value})),style:z,placeholder:m?`您的姓名`:p?`Nama Anda`:`Your name`})]}),(0,l.jsxs)(`label`,{className:`rpm-label`,children:[`Email * `,(0,l.jsxs)(`span`,{className:`rpm-label-hint`,children:[`(`,m?`用于接收账单与匹配订单号记录`:p?`untuk bukti transaksi & riwayat pembelian Anda`:`for your payment receipt & order record`,`)`]}),(0,l.jsx)(`input`,{type:`email`,required:!0,value:y.buyer_email,onChange:e=>b(t=>({...t,buyer_email:e.target.value})),style:z,placeholder:`you@company.com`})]}),(0,l.jsxs)(`div`,{className:`rpm-reminder-box`,children:[(0,l.jsxs)(`strong`,{children:[`💡 `,m?`重要提示：请保存付款后的订单号`:p?`Penting: Catat Order ID Anda Setelah Bayar`:`Important: Save Your Order ID After Payment`]}),(0,l.jsx)(`span`,{children:m?`付款成功后系统会生成简短订单号（例如 8V-XXXX-XXXX）。请记录或截图保存，日后无需登录即可凭订单号随时预览、重下 PDF 或购买其他报告。`:p?`Setelah bayar Anda akan mendapatkan Order ID singkat (contoh: 8V-XXXX-XXXX). Simpan atau screenshot Order ID tersebut agar Anda bisa download ulang PDF kapan saja tanpa login.`:`After payment you will receive a short Order ID (e.g. 8V-XXXX-XXXX). Save or screenshot it so you can preview or re-download your PDF anytime without logging in.`})]}),(0,l.jsxs)(`label`,{className:`rpm-label`,children:[`WhatsApp`,(0,l.jsx)(`input`,{type:`tel`,value:y.buyer_whatsapp,onChange:e=>b(t=>({...t,buyer_whatsapp:e.target.value})),style:z,placeholder:`+62...`})]})]}),C&&(0,l.jsx)(`p`,{className:`rpm-error`,children:C}),(0,l.jsxs)(`div`,{className:`rpm-actions`,children:[(0,l.jsx)(`button`,{type:`submit`,className:`rpm-btn rpm-btn--primary`,disabled:x||!_.priceIdrFormatted,children:x?m?`处理中…`:p?`Memproses…`:`Processing…`:m?`前往付款 →`:p?`Lanjut ke Pembayaran →`:`Proceed to Payment →`}),(0,l.jsx)(`button`,{type:`button`,className:`rpm-btn-text`,onClick:()=>r?.(),disabled:x,children:m?`取消`:p?`Batal`:`Cancel`})]})]}),h===`library`&&(0,l.jsx)(`div`,{className:`rpm-body`,children:j?(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,l.jsxs)(`div`,{className:`rpm-reminder-box`,children:[(0,l.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`10px`,width:`100%`},children:[(0,l.jsxs)(`strong`,{children:[`📌 `,m?`请务必保存此订单号以便日后再次访问：`:p?`Simpan Order ID Anda untuk Akses Kapan Saja:`:`Save Your Order ID for Future Re-Downloads:`]}),(0,l.jsx)(`button`,{type:`button`,className:`rpm-copy-chip`,onClick:()=>I(j.active_order_id),children:N?m?`✓ 已复制`:p?`✓ Tersalin`:`✓ Copied`:m?`复制订单号`:p?`Salin Order ID`:`Copy Order ID`})]}),(0,l.jsx)(`span`,{style:{fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`,fontWeight:800,fontSize:`14px`,letterSpacing:`0.06em`,color:`#FEF08A`},children:j.active_order_id})]}),(0,l.jsxs)(`div`,{className:`rpm-lib-bar`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`div`,{className:`rpm-lib-bar__lbl`,children:m?`已验证订单号`:p?`Order ID Terverifikasi`:`Verified Order ID`}),(0,l.jsx)(`div`,{className:`rpm-lib-bar__val`,style:{fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`},children:j.active_order_id})]}),(0,l.jsx)(`button`,{type:`button`,className:`rpm-lib-change`,onClick:()=>{M(null),A(``)},children:m?`输入其他订单号`:p?`Ganti Order ID`:`Switch Order ID`})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`div`,{className:`rpm-sec-head`,children:m?`已购买的研究报告 (${j.purchased?.length||0})`:p?`Paper yang Sudah Dibeli (${j.purchased?.length||0})`:`Your Purchased Papers (${j.purchased?.length||0})`}),j.purchased&&j.purchased.length>0?(0,l.jsx)(`div`,{className:`rpm-list`,children:j.purchased.map(e=>(0,l.jsxs)(`div`,{className:`rpm-item rpm-item--owned`,children:[(0,l.jsxs)(`div`,{className:`rpm-item__meta`,children:[(0,l.jsxs)(`span`,{className:`rpm-owned-badge`,children:[`✓ `,m?`已购`:p?`Lunas`:`Owned`]}),(0,l.jsx)(`span`,{children:e.order_id})]}),(0,l.jsx)(`div`,{className:`rpm-item__title`,children:d(e.title,f)}),(0,l.jsxs)(`div`,{className:`rpm-item__btns`,children:[(0,l.jsxs)(`a`,{href:e.view_url,className:`rpm-mini-btn rpm-mini-btn--primary`,children:[`👁 `,m?`预览阅读`:`Preview PDF`]}),(0,l.jsxs)(`a`,{href:e.download_url,download:!0,className:`rpm-mini-btn rpm-mini-btn--ghost`,children:[`⬇ `,m?`下载 PDF`:`Download`]}),e.invoice_url&&(0,l.jsxs)(`a`,{href:e.invoice_url,download:!0,className:`rpm-mini-btn rpm-mini-btn--ghost`,children:[`🧾 `,m?`发票`:`Invoice`]})]})]},e.order_id))}):(0,l.jsx)(`div`,{className:`rpm-empty`,children:m?`尚未找到已完成的购买记录。您可从下方选购研究报告。`:p?`Belum ada paper lunas tercatat. Silakan pilih paper di bawah untuk membeli.`:`No completed paper purchases found yet. Select a paper below to buy.`})]}),B.length>0&&(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`div`,{className:`rpm-sec-head`,children:m?`购买其他研究报告`:p?`Beli Research Paper Lainnya`:`Purchase Additional Papers`}),(0,l.jsx)(`div`,{className:`rpm-list`,children:B.map(e=>(0,l.jsxs)(`div`,{className:`rpm-item`,children:[(0,l.jsx)(`div`,{className:`rpm-item__title`,children:d(e.title,f)}),(0,l.jsxs)(`div`,{className:`rpm-item__buy-row`,children:[(0,l.jsx)(`span`,{className:`rpm-item__price`,children:u(e.price_idr)}),(0,l.jsx)(`button`,{type:`button`,className:`rpm-mini-btn rpm-mini-btn--primary`,onClick:()=>L(e),children:m?`立即购买 →`:p?`Beli Paper →`:`Buy Paper →`})]})]},e.slug))})]})]}):(0,l.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),F()},style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,l.jsx)(`p`,{className:`rpm-info`,children:m?`输入您付款成功页面上的简短订单号（例如 8V-XXXX-XXXX），无需登录即可随时在线预览、重新下载已购报告，并可继续选购其他报告。`:p?`Masukkan Order ID dari bukti pembayaran Anda (contoh: 8V-XXXX-XXXX) untuk membuka pratinjau, download ulang PDF tanpa login, atau membeli paper lainnya.`:`Enter the Order ID from your payment receipt (e.g. 8V-XXXX-XXXX) to preview or re-download your purchased PDF without login, or purchase additional papers.`}),(0,l.jsxs)(`label`,{className:`rpm-label`,children:[`Order ID * `,(0,l.jsxs)(`span`,{className:`rpm-label-hint`,children:[`(`,m?`不区分横杠与大小写，兼容旧版 INV-... 单号`:p?`contoh: 8V-7K4M-9P2Q (kompatibel juga dengan INV-...)`:`e.g. 8V-7K4M-9P2Q (legacy INV-... IDs also work)`,`)`]}),(0,l.jsx)(`input`,{type:`text`,required:!0,value:T,onChange:e=>E(e.target.value.toUpperCase()),style:{...z,letterSpacing:`0.08em`,fontWeight:700,fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`},placeholder:`8V-XXXX-XXXX`})]}),k&&(0,l.jsx)(`p`,{className:`rpm-error`,style:{marginTop:0},children:k}),(0,l.jsx)(`div`,{className:`rpm-actions`,style:{marginTop:`6px`},children:(0,l.jsx)(`button`,{type:`submit`,className:`rpm-btn rpm-btn--primary`,disabled:D,children:D?m?`正在验证订单号…`:p?`Memeriksa Order ID…`:`Checking Order ID…`:m?`打开已购研究报告 →`:p?`Buka Akses via Order ID →`:`Access My Papers →`})})]})})]}),(0,l.jsx)(`style`,{children:`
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
      `})]}),document.body)}export{f as t};