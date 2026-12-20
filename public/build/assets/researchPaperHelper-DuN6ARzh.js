import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{c as t,l as n,s as r}from"./vendor-inertia-LDchRCFw.js";import{o as i}from"./vendor-react-DN_W66Pn.js";import{t as a}from"./app-BqKIcOSZ.js";var o=e(t(),1),s=e(r(),1),c=i();function l(e){let t=Number(e||0);return t?`Rp ${new Intl.NumberFormat(`id-ID`).format(t)}`:``}function u(e,t){return e?typeof e==`string`?e:(t===`cn`?e.cn:t===`id`?e.id:e.en)||e.en||e.id||e.cn||``:``}function d({isOpen:e,paper:t=null,initialMode:r=`checkout`,onClose:i}){let{lang:d}=a(),f=d===`id`,p=d===`cn`,[m,h]=(0,o.useState)(r),[g,_]=(0,o.useState)(t),[v,y]=(0,o.useState)({buyer_name:``,buyer_email:``,buyer_whatsapp:``}),[b,x]=(0,o.useState)(!1),[S,C]=(0,o.useState)(``),[w,T]=(0,o.useState)(``),[E,D]=(0,o.useState)(!1),[O,k]=(0,o.useState)(``),[A,j]=(0,o.useState)(null),[M,N]=(0,o.useState)(!1);if((0,o.useEffect)(()=>{e&&(_(t||null),h(t?r:`library`),C(``),k(``),N(!1))},[e,t,r]),(0,o.useEffect)(()=>{if(!e)return;let t=e=>{e.key===`Escape`&&!b&&!E&&i?.()};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e,b,E,i]),(0,o.useEffect)(()=>{if(!e||m!==`library`||A)return;let t=!1;return(async()=>{try{let{data:e}=await n.post(`/papers/library`,{session_restore:!0});!t&&e?.restored&&e?.purchased?.length>0&&j(e)}catch{}})(),()=>{t=!0}},[e,m,A]),!e||typeof document>`u`)return null;let P=async(e=null)=>{let t=(e??w).trim().toUpperCase(),r=t.replace(/[^A-Z0-9]/g,``);if(!t||r.length<6){k(p?`请输入有效的订单号（如 8V-XXXX-XXXX）。`:f?`Masukkan Order ID yang valid (contoh: 8V-XXXX-XXXX).`:`Please enter a valid Order ID (e.g. 8V-XXXX-XXXX).`);return}T(t),D(!0),k(``);try{let{data:e}=await n.post(`/papers/library`,{order_id:t});j(e)}catch(e){k(e?.response?.data?.message||(p?`未找到该订单号或尚未完成付款。`:f?`Order ID tidak ditemukan atau pembayaran belum selesai.`:`Order ID not found or payment has not been completed yet.`))}finally{D(!1)}},F=async e=>{if(e)try{await navigator.clipboard.writeText(e),N(!0),setTimeout(()=>N(!1),2200)}catch{}},I=e=>{_({slug:e.slug,title:u(e.title,d)||e.slug,fileFormat:e.file_format||`PDF (${e.pages_count||58} Pages)`,priceIdr:e.price_idr,priceIdrFormatted:l(e.price_idr),originalPriceIdrFormatted:e.original_price_idr?l(e.original_price_idr):``}),y(e=>({buyer_name:e.buyer_name||A?.buyer_name||``,buyer_email:e.buyer_email||A?.email||``,buyer_whatsapp:e.buyer_whatsapp||``})),C(``),h(`checkout`)},L=async e=>{if(e.preventDefault(),!(b||!g?.slug)){C(``),x(!0);try{let{data:e}=await n.post(`/insights/${g.slug}/checkout`,v),t=e?.payment_link_url;if(typeof t==`string`&&/^https:\/\//i.test(t.trim())){window.location.href=t.trim();return}C(p?`无法创建有效的付款链接。`:f?`Gagal membuat tautan pembayaran yang valid.`:`Unable to create a valid payment link.`)}catch(e){C(e?.response?.data?.message||(p?`发生错误，请重试。`:f?`Terjadi kesalahan, silakan coba lagi.`:`Something went wrong, please try again.`))}finally{x(!1)}}},R={width:`100%`,marginTop:`6px`,padding:`11px 13px`,borderRadius:`8px`,border:`1px solid rgba(255,255,255,0.16)`,background:`rgba(255,255,255,0.05)`,color:`#fff`,fontSize:`14px`,outline:`none`,boxSizing:`border-box`},z=(A?.catalogue||[]).filter(e=>!e.is_owned);return(0,s.createPortal)((0,c.jsxs)(`div`,{className:`rpm-overlay`,role:`dialog`,"aria-modal":`true`,onClick:()=>!b&&!E&&i?.(),children:[(0,c.jsxs)(`div`,{className:`rpm-dialog`,onClick:e=>e.stopPropagation(),children:[(0,c.jsxs)(`div`,{className:`rpm-header`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`rpm-kicker`,children:m===`library`?p?`订单号报告书库 · 免登录`:f?`PUSTAKA ORDER ID · TANPA LOGIN`:`ORDER ID LIBRARY · NO LOGIN`:p?`安全结账 · SUMOPOD`:f?`CHECKOUT AMAN · SUMOPOD`:`SECURE CHECKOUT · SUMOPOD`}),(0,c.jsx)(`h3`,{className:`rpm-title`,children:m===`library`?p?`凭订单号重下研究报告`:f?`Akses & Download Ulang Paper`:`Access & Re-Download Papers`:p?`购买研究报告`:f?`Beli Research Paper`:`Purchase Research Paper`})]}),(0,c.jsx)(`button`,{type:`button`,className:`rpm-close`,onClick:()=>!b&&!E&&i?.(),disabled:b||E,"aria-label":`Close`,children:`×`})]}),(0,c.jsxs)(`div`,{className:`rpm-tabs`,role:`tablist`,children:[g&&(0,c.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":m===`checkout`,className:`rpm-tab ${m===`checkout`?`is-active`:``}`,onClick:()=>h(`checkout`),children:p?`购买此报告`:f?`Beli Paper Ini`:`Buy This Paper`}),(0,c.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":m===`library`,className:`rpm-tab ${m===`library`?`is-active`:``}`,onClick:()=>h(`library`),children:p?`已购用户？输入订单号`:f?`Sudah Pernah Beli? Pakai Order ID`:`Already Purchased? Use Order ID`})]}),m===`checkout`&&g&&(0,c.jsxs)(`form`,{className:`rpm-body`,onSubmit:L,children:[(0,c.jsxs)(`div`,{className:`rpm-summary-card`,children:[(0,c.jsx)(`div`,{className:`rpm-summary-title`,children:g.title}),g.fileFormat&&(0,c.jsx)(`div`,{className:`rpm-summary-sub`,children:g.fileFormat}),(0,c.jsxs)(`div`,{className:`rpm-summary-price-row`,children:[(0,c.jsx)(`span`,{children:p?`应付总额`:f?`Total Pembayaran`:`Total Due`}),(0,c.jsxs)(`div`,{children:[g.originalPriceIdrFormatted&&(0,c.jsx)(`span`,{className:`rpm-strike`,children:g.originalPriceIdrFormatted}),(0,c.jsx)(`span`,{className:`rpm-price`,children:g.priceIdrFormatted})]})]})]}),(0,c.jsxs)(`div`,{className:`rpm-fields`,children:[(0,c.jsxs)(`label`,{className:`rpm-label`,children:[p?`姓名`:f?`Nama Lengkap`:`Full Name`,` *`,(0,c.jsx)(`input`,{type:`text`,required:!0,value:v.buyer_name,onChange:e=>y(t=>({...t,buyer_name:e.target.value})),style:R,placeholder:p?`您的姓名`:f?`Nama Anda`:`Your name`})]}),(0,c.jsxs)(`label`,{className:`rpm-label`,children:[`Email * `,(0,c.jsxs)(`span`,{className:`rpm-label-hint`,children:[`(`,p?`用于接收账单与匹配订单号记录`:f?`untuk bukti transaksi & riwayat pembelian Anda`:`for your payment receipt & order record`,`)`]}),(0,c.jsx)(`input`,{type:`email`,required:!0,value:v.buyer_email,onChange:e=>y(t=>({...t,buyer_email:e.target.value})),style:R,placeholder:`you@company.com`})]}),(0,c.jsxs)(`div`,{className:`rpm-reminder-box`,children:[(0,c.jsxs)(`strong`,{children:[`💡 `,p?`重要提示：请保存付款后的订单号`:f?`Penting: Catat Order ID Anda Setelah Bayar`:`Important: Save Your Order ID After Payment`]}),(0,c.jsx)(`span`,{children:p?`付款成功后系统会生成简短订单号（例如 8V-XXXX-XXXX）。请记录或截图保存，日后无需登录即可凭订单号随时预览、重下 PDF 或购买其他报告。`:f?`Setelah bayar Anda akan mendapatkan Order ID singkat (contoh: 8V-XXXX-XXXX). Simpan atau screenshot Order ID tersebut agar Anda bisa download ulang PDF kapan saja tanpa login.`:`After payment you will receive a short Order ID (e.g. 8V-XXXX-XXXX). Save or screenshot it so you can preview or re-download your PDF anytime without logging in.`})]}),(0,c.jsxs)(`label`,{className:`rpm-label`,children:[`WhatsApp`,(0,c.jsx)(`input`,{type:`tel`,value:v.buyer_whatsapp,onChange:e=>y(t=>({...t,buyer_whatsapp:e.target.value})),style:R,placeholder:`+62...`})]})]}),S&&(0,c.jsx)(`p`,{className:`rpm-error`,children:S}),(0,c.jsxs)(`div`,{className:`rpm-actions`,children:[(0,c.jsx)(`button`,{type:`submit`,className:`rpm-btn rpm-btn--primary`,disabled:b||!g.priceIdrFormatted,children:b?p?`处理中…`:f?`Memproses…`:`Processing…`:p?`前往付款 →`:f?`Lanjut ke Pembayaran →`:`Proceed to Payment →`}),(0,c.jsx)(`button`,{type:`button`,className:`rpm-btn-text`,onClick:()=>i?.(),disabled:b,children:p?`取消`:f?`Batal`:`Cancel`})]})]}),m===`library`&&(0,c.jsx)(`div`,{className:`rpm-body`,children:A?(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,c.jsxs)(`div`,{className:`rpm-reminder-box`,children:[(0,c.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`10px`,width:`100%`},children:[(0,c.jsxs)(`strong`,{children:[`📌 `,p?`请务必保存此订单号以便日后再次访问：`:f?`Simpan Order ID Anda untuk Akses Kapan Saja:`:`Save Your Order ID for Future Re-Downloads:`]}),(0,c.jsx)(`button`,{type:`button`,className:`rpm-copy-chip`,onClick:()=>F(A.active_order_id),children:M?p?`✓ 已复制`:f?`✓ Tersalin`:`✓ Copied`:p?`复制订单号`:f?`Salin Order ID`:`Copy Order ID`})]}),(0,c.jsx)(`span`,{style:{fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`,fontWeight:800,fontSize:`14px`,letterSpacing:`0.06em`,color:`#FEF08A`},children:A.active_order_id})]}),(0,c.jsxs)(`div`,{className:`rpm-lib-bar`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`div`,{className:`rpm-lib-bar__lbl`,children:p?`已验证订单号`:f?`Order ID Terverifikasi`:`Verified Order ID`}),(0,c.jsx)(`div`,{className:`rpm-lib-bar__val`,style:{fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`},children:A.active_order_id})]}),(0,c.jsx)(`button`,{type:`button`,className:`rpm-lib-change`,onClick:()=>{j(null),k(``)},children:p?`输入其他订单号`:f?`Ganti Order ID`:`Switch Order ID`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`div`,{className:`rpm-sec-head`,children:p?`已购买的研究报告 (${A.purchased?.length||0})`:f?`Paper yang Sudah Dibeli (${A.purchased?.length||0})`:`Your Purchased Papers (${A.purchased?.length||0})`}),A.purchased&&A.purchased.length>0?(0,c.jsx)(`div`,{className:`rpm-list`,children:A.purchased.map(e=>(0,c.jsxs)(`div`,{className:`rpm-item rpm-item--owned`,children:[(0,c.jsxs)(`div`,{className:`rpm-item__meta`,children:[(0,c.jsxs)(`span`,{className:`rpm-owned-badge`,children:[`✓ `,p?`已购`:f?`Lunas`:`Owned`]}),(0,c.jsx)(`span`,{children:e.order_id})]}),(0,c.jsx)(`div`,{className:`rpm-item__title`,children:u(e.title,d)}),(0,c.jsxs)(`div`,{className:`rpm-item__btns`,children:[(0,c.jsxs)(`a`,{href:e.view_url,className:`rpm-mini-btn rpm-mini-btn--primary`,children:[`👁 `,p?`预览阅读`:`Preview PDF`]}),(0,c.jsxs)(`a`,{href:e.download_url,download:!0,className:`rpm-mini-btn rpm-mini-btn--ghost`,children:[`⬇ `,p?`下载 PDF`:`Download`]})]})]},e.order_id))}):(0,c.jsx)(`div`,{className:`rpm-empty`,children:p?`尚未找到已完成的购买记录。您可从下方选购研究报告。`:f?`Belum ada paper lunas tercatat. Silakan pilih paper di bawah untuk membeli.`:`No completed paper purchases found yet. Select a paper below to buy.`})]}),z.length>0&&(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`div`,{className:`rpm-sec-head`,children:p?`购买其他研究报告`:f?`Beli Research Paper Lainnya`:`Purchase Additional Papers`}),(0,c.jsx)(`div`,{className:`rpm-list`,children:z.map(e=>(0,c.jsxs)(`div`,{className:`rpm-item`,children:[(0,c.jsx)(`div`,{className:`rpm-item__title`,children:u(e.title,d)}),(0,c.jsxs)(`div`,{className:`rpm-item__buy-row`,children:[(0,c.jsx)(`span`,{className:`rpm-item__price`,children:l(e.price_idr)}),(0,c.jsx)(`button`,{type:`button`,className:`rpm-mini-btn rpm-mini-btn--primary`,onClick:()=>I(e),children:p?`立即购买 →`:f?`Beli Paper →`:`Buy Paper →`})]})]},e.slug))})]})]}):(0,c.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),P()},style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,c.jsx)(`p`,{className:`rpm-info`,children:p?`输入您付款成功页面上的简短订单号（例如 8V-XXXX-XXXX），无需登录即可随时在线预览、重新下载已购报告，并可继续选购其他报告。`:f?`Masukkan Order ID dari bukti pembayaran Anda (contoh: 8V-XXXX-XXXX) untuk membuka pratinjau, download ulang PDF tanpa login, atau membeli paper lainnya.`:`Enter the Order ID from your payment receipt (e.g. 8V-XXXX-XXXX) to preview or re-download your purchased PDF without login, or purchase additional papers.`}),(0,c.jsxs)(`label`,{className:`rpm-label`,children:[`Order ID * `,(0,c.jsxs)(`span`,{className:`rpm-label-hint`,children:[`(`,p?`不区分横杠与大小写，兼容旧版 INV-... 单号`:f?`contoh: 8V-7K4M-9P2Q (kompatibel juga dengan INV-...)`:`e.g. 8V-7K4M-9P2Q (legacy INV-... IDs also work)`,`)`]}),(0,c.jsx)(`input`,{type:`text`,required:!0,value:w,onChange:e=>T(e.target.value.toUpperCase()),style:{...R,letterSpacing:`0.08em`,fontWeight:700,fontFamily:`ui-monospace, SFMono-Regular, Menlo, monospace`},placeholder:`8V-XXXX-XXXX`})]}),O&&(0,c.jsx)(`p`,{className:`rpm-error`,style:{marginTop:0},children:O}),(0,c.jsx)(`div`,{className:`rpm-actions`,style:{marginTop:`6px`},children:(0,c.jsx)(`button`,{type:`submit`,className:`rpm-btn rpm-btn--primary`,disabled:E,children:E?p?`正在验证订单号…`:f?`Memeriksa Order ID…`:`Checking Order ID…`:p?`打开已购研究报告 →`:f?`Buka Akses via Order ID →`:`Access My Papers →`})})]})})]}),(0,c.jsx)(`style`,{children:`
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
      `})]}),document.body)}var f=[{id:`china-industrial-blueprint-2026`,slug:`china-cross-border-industrial-blueprint-2026`,badge:`EXCLUSIVE RESEARCH REPORT · Q4 2026`,badgeId:`LAPORAN RISET EKSKLUSIF · KUARTAL IV 2026`,badgeCn:`独家深度研究报告 · 2026年第四季度`,category:`Industrial Relocation & Macro Strategy`,categoryId:`Relokasi Industri & Strategi Makro`,categoryCn:`产业转移与宏观战略`,title:{en:`China–Indonesia Industrial Relocation & Cross-Border Supply Chain Blueprint (2026–2030)`,id:`Cetaktakbir Relokasi Industri & Rantai Pasok Lintas Batas Tiongkok–Indonesia (2026–2030)`,cn:`中印尼产业转移与跨境供应链战略蓝图 (2026–2030)`},subtitle:{en:`An empirical benchmark of 120+ Chinese enterprises establishing manufacturing hubs in Kendal, Batang, Cikarang, and Morowali.`,id:`Kajian empiris terhadap 120+ korporasi manufaktur Tiongkok yang merelokasi fasilitas produksi ke Kendal, Batang, Cikarang, dan Morowali.`,cn:`针对在肯德尔、巴塘、芝卡朗与莫罗瓦利建立制造基地的 120 余家中国企业的实证基准研究。`},cover:`/images/china_city_network.webp`,paymentLink:`https://8vice.id/checkout/china-cross-border-blueprint`,publishedDate:`October 2026`,pagesCount:58,fileFormat:`PDF (Print-Ready A4, 300 DPI) + Raw Model (.XLSX)`,readTime:`45 min executive read (58 pages)`,author:{name:`8 Vice Strategic Research Desk`,role:`Cross-Border Industrial & Macro Corridor Intelligence`,avatar:`/images/profil/8vice-logo.webp`},pricing:{currency:`IDR`,individualPrice:149e4,individualPriceFormatted:`Rp 1.490.000`,individualPriceUsd:`$99 USD`,corporatePrice:749e4,corporatePriceFormatted:`Rp 7.490.000`,corporatePriceUsd:`$499 USD`,individualFeatures:{en:[`Full Unabridged 58-Page High-Res PDF Research Report`,`Executive 24-Slide Presentation Deck (.pptx & .pdf)`,`Instant Single-User Download Link & Permanent Cloud Access`,`Comprehensive 40% TKDN Formula & Regional Cost Benchmark Tables`],id:[`Laporan Riset Lengkap 58 Halaman Beresolusi Tinggi (PDF)`,`Slide Presentasi Eksekutif (24 Slide .pptx & .pdf)`,`Akses Unduhan Instan Pengguna Tunggal & Penyimpanan Cloud Permanen`,`Tabel Komparasi Biaya Regional & Formula Perhitungan TKDN 40%`],cn:[`完整未删减 58 页高清 PDF 深度研究报告`,`24 页高管汇报演示文稿 (.pptx 与 .pdf)`,`单用户即时下载链接与永久云端访问权限`,`完整的 40% TKDN 本土化率计算公式与区域成本对比表`]},corporateFeatures:{en:[`Enterprise-Wide Distribution License (Up to 25 Internal Seats)`,`Raw Financial & Industrial Estate Land/Labor Cost Excel Models (.xlsx)`,`30-Minute 1-on-1 Strategic Q&A Call with 8 Vice Research Directors`,`Official Corporate Tax Invoice (Faktur Pajak) Included`],id:[`Lisensi Distribusi Internal Korporat (Hingga 25 Anggota Tim)`,`Dataset Mentah Model Finansial Biaya Lahan & Tenaga Kerja (.xlsx)`,`Sesi Tanya-Jawab Strategis 30 Menit Bersama Direktur Riset 8 Vice`,`Penerbitan Faktur Pajak Resmi & Kwitansi Korporat`],cn:[`企业内部共享授权许可（最多支持 25 个内部席位）`,`工业园区土地与劳动力成本原始财务测算模型 (.xlsx)`,`与 8 Vice 研究总监进行 30 分钟一对一战略答疑电话会议`,`包含正式企业税务发票 (Faktur Pajak)`]}},highlights:{en:[{label:`Enterprises Surveyed`,value:`120+`},{label:`Unabridged Pages`,value:`58 Pages`},{label:`Industrial Corridors`,value:`4 Key Hubs`},{label:`Dataset Format`,value:`PDF + XLSX`}],id:[{label:`Korporasi Ditinjau`,value:`120+ Perusahaan`},{label:`Jumlah Halaman`,value:`58 Halaman`},{label:`Kawasan Industri`,value:`4 Koridor Utama`},{label:`Format Dataset`,value:`PDF + XLSX`}],cn:[{label:`调研企业数量`,value:`120+ 家`},{label:`完整报告页数`,value:`58 页`},{label:`核心工业走廊`,value:`4 大枢纽`},{label:`数据集格式`,value:`PDF + XLSX`}]},tocPreview:[{num:`01`,title:{en:`Executive Summary: The Great Realignment of China–Indonesia Supply Chains`,id:`Ringkasan Eksekutif: Realignment Rantai Pasok Tiongkok–Indonesia`,cn:`执行摘要：中印尼跨境供应链的深度重构与演进`},pages:`pp. 04–12`,isLocked:!1},{num:`02`,title:{en:`Comparative Siting Economics: Kendal, Batang, Subang vs. Morowali`,id:`Analisis Komparatif Biaya Kawasan: Kendal, Batang, Subang vs. Morowali`,cn:`园区选址经济学对比：肯德尔、巴塘、苏邦与莫罗瓦利`},pages:`pp. 13–24`,isLocked:!1},{num:`03`,title:{en:`Regulatory Compliance & 40% TKDN Formula Navigation for Foreign OEMs`,id:`Kepatuhan Regulasi & Formula Perhitungan 40% TKDN bagi OEM Asing`,cn:`外资 OEM 监管合规与 40% TKDN 本土化率达标实操指南`},pages:`pp. 25–36`,isLocked:!0},{num:`04`,title:{en:`Survey Findings: Supply Chain De-risking, Tariffs & RCEP Optimization`,id:`Temuan Survei: Mitigasi Risiko Rantai Pasok, Tarif & Optimalisasi RCEP`,cn:`调研发现：供应链去风险化、关税筹划与 RCEP 原产地规则优化`},pages:`pp. 37–48`,isLocked:!0},{num:`05`,title:{en:`Joint Venture Playbooks: Risk Mitigation & Local Partner Structuring`,id:`Struktur Usaha Patungan (JV): Mitigasi Risiko & Tata Kelola Mitra Lokal`,cn:`合资企业 (JV) 实战手册：风险缓释与本土合作伙伴治理架构`},pages:`pp. 49–58`,isLocked:!0}],sampleExcerpt:{en:`Based on quantitative and qualitative primary research across 120 Chinese manufacturing enterprises expanding into Indonesia from 2023 to 2026, this paper reveals that operational break-even velocity depends 62% on early supply chain tier-2 localization rather than initial tax holiday incentives. Enterprises adopting structured joint ventures with Indonesian logistics partners achieved operational readiness 7.4 months faster than wholly foreign-owned greenfield sites.`,id:`Berdasarkan riset primer kuantitatif dan kualitatif terhadap 120 korporasi manufaktur Tiongkok yang berekspansi ke Indonesia sepanjang 2023 hingga 2026, laporan ini menemukan bahwa kecepatan mencapai break-even operasional ditentukan 62% oleh lokalisasi rantai pasok tier-2 sejak dini, bukan sekadar insentif tax holiday awal. Perusahaan yang menerapkan skema usaha patungan terstruktur dengan mitra logistik lokal mencapai kesiapan operasi 7,4 bulan lebih cepat dibanding skema investasi mandiri murni.`,cn:`基于对 2023 至 2026 年间拓展印尼市场的 120 家中国制造企业的定量与定性一手调研，本报告揭示：运营盈亏平衡的速度有 62% 取决于早期二级供应链本土化程度，而非单纯依赖初期税收减免 (Tax Holiday)。与印尼本土物流及产业伙伴建立结构化合资企业 (JV) 的项目，其实体投产就绪速度比纯外资绿地投资平均快 7.4 个月。`}},{id:`china-five-year-plan-brief`,slug:`decoding-china-5-year-plan`,badge:`STRATEGIC MACRO BRIEFING · 2026`,badgeId:`BRIEFING MAKRO STRATEGIS · 2026`,badgeCn:`宏观战略简报 · 2026`,category:`Policy & Macro Corridor`,categoryId:`Kebijakan & Koridor Makro`,categoryCn:`政策与宏观经济走廊`,title:{en:`Decoding China's 15th 5-Year Plan: Strategic Implications for Southeast Asian Corridors`,id:`Membedah Rencana 5 Tahun ke-15 Tiongkok: Implikasi Strategis bagi Koridor Asia Tenggara`,cn:`深度解读中国“十五五”规划：对东南亚商业走廊的战略影响`},subtitle:{en:`An executive briefing on Beijing industrial restructuring policies, outbound green energy capital, and their intersection with Indonesia Vision 2045.`,id:`Analisis eksekutif restrukturisasi industri Beijing, modal keluar energi hijau, dan titik temunya dengan Visi Indonesia Emas 2045.`,cn:`关于中国产业结构升级政策、绿色能源出海资本及其与“2045 黄金印尼愿景”战略交汇点的高管简报。`},cover:`/images/insights/5_year_plan.webp`,publishedDate:`April 2026`,pagesCount:36,fileFormat:`PDF Report (36 Pages) + Macro Policy Brief`,readTime:`30 min executive read (36 pages)`,author:{name:`8 Vice Research Desk`,role:`Global Macro & Policy Team`,avatar:`/images/profil/8vice-logo.webp`},pricing:{currency:`IDR`,individualPrice:99e4,individualPriceFormatted:`Rp 990.000`,individualPriceUsd:`$69 USD`,corporatePrice:499e4,corporatePriceFormatted:`Rp 4.990.000`,corporatePriceUsd:`$349 USD`,individualFeatures:{en:[`Full 36-Page Macro Policy Report (PDF)`,`Executive Policy Translation & Regulatory Comparative Guide`,`Instant Single-User Download Link`],id:[`Laporan Kebijakan Makro Lengkap 36 Halaman (PDF)`,`Panduan Komparasi Regulasi & Terjemahan Kebijakan Eksekutif`,`Akses Unduhan Instan Pengguna Tunggal`],cn:[`完整 36 页宏观政策研究报告 (PDF)`,`高管政策解读与双边监管对比指南`,`单用户即时下载链接`]},corporateFeatures:{en:[`Company-Wide Internal Distribution (Up to 15 Seats)`,`Macro Outbound Capital Inflow Flowcharts & Sector Heatmap`,`20-Minute Policy Briefing Session with 8 Vice Analysts`],id:[`Distribusi Internal Korporat (Hingga 15 Anggota Tim)`,`Diagram Alur Arus Modal Masuk & Peta Panas Sektoral`,`Sesi Briefing Kebijakan 20 Menit Bersama Analis 8 Vice`],cn:[`企业内部共享授权（最多支持 15 个席位）`,`跨境资本流动全景图与重点行业热力图`,`与 8 Vice 政策分析师进行 20 分钟专场简报会`]}},highlights:{en:[{label:`Policy Directives`,value:`15th Plan`},{label:`Report Pages`,value:`36 Pages`},{label:`Corridor Focus`,value:`ASEAN-China`},{label:`Format`,value:`Executive PDF`}],id:[{label:`Kerangka Kebijakan`,value:`Repelita 15`},{label:`Halaman Laporan`,value:`36 Halaman`},{label:`Fokus Koridor`,value:`ASEAN-China`},{label:`Format Dokumen`,value:`PDF Eksekutif`}],cn:[{label:`政策框架`,value:`十五五规划`},{label:`报告页数`,value:`36 页`},{label:`聚焦走廊`,value:`中国—东盟`},{label:`文档格式`,value:`高管版 PDF`}]},tocPreview:[{num:`01`,title:{en:`Core Tenets of the 15th Five-Year Plan: High-Quality Growth and Dual Circulation`,id:`Pilar Utama Repelita ke-15: Pertumbuhan Berkualitas Tinggi & Sirkulasi Ganda`,cn:`“十五五”规划核心要义：高质量发展与双循环新格局`},pages:`pp. 03–10`,isLocked:!1},{num:`02`,title:{en:`Outbound Capital Trajectories: Renewable Energy & Advanced Materials`,id:`Arah Arus Modal Keluar: Energi Terbarukan & Material Maju`,cn:`出海资本流向：可再生能源与先进材料产业链`},pages:`pp. 11–18`,isLocked:!1},{num:`03`,title:{en:`Intersection with Indonesia Vision 2045: Nickel, Solar, and Digital Hubs`,id:`Titik Temu dengan Visi Indonesia 2045: Hilirisasi Nikel, Surya, dan Hub Digital`,cn:`与印尼 2045 愿景的战略交汇：镍下游化、光伏与数字枢纽`},pages:`pp. 19–28`,isLocked:!0},{num:`04`,title:{en:`Mitigating Geopolitical & Currency Exposure: Local Currency Settlement (LCS)`,id:`Mitigasi Risiko Geopolitik & Fluktuasi Valuta: Penyelesaian Mata Uang Lokal (LCS)`,cn:`应对地缘政治与汇率敞口：本币结算 (LCS) 机制应用`},pages:`pp. 29–36`,isLocked:!0}],sampleExcerpt:{en:`China's 15th Five-Year Plan marks a definitive transition from capacity expansion toward outward technology transfer, green standard setting, and cross-border industrial integration across Southeast Asia.`,id:`Rencana Lima Tahun ke-15 Tiongkok menandai transisi penting dari sekadar ekspansi kapasitas produksi menuju transfer teknologi ramah lingkungan, standarisasi hijau, dan integrasi rantai pasok industri lintas negara di Asia Tenggara.`,cn:`中国“十五五”规划标志着从单纯的产能扩张，向对外技术转移、绿色标准共建以及东南亚跨境产业链深度整合的决定性转变。`}}];function p(e){return e&&f.find(t=>t.slug===e||t.id===e)||null}function m(){return f}function h(e){if(e==null||e===``)return``;let t=Number(e);return!Number.isFinite(t)||t<0?``:`Rp ${new Intl.NumberFormat(`id-ID`).format(Math.round(t))}`}function g(e,t=`en`){return e?typeof e==`string`?e:(t===`cn`?e.cn:t===`id`?e.id:e.en)||e.en||e.id||e.cn||``:``}function _(e,t=`en`){if(!e)return[];if(Array.isArray(e))return e.filter(Boolean);let n=(t===`cn`?e.cn:t===`id`?e.id:e.en)||e.en||e.id||e.cn||[];return Array.isArray(n)?n.filter(Boolean):[]}function v(e,t=`/images/china_city_network.webp`){return e?e.startsWith(`/`)||e.startsWith(`http`)?e:`/storage/${e}`:t}function y(e,t=null,n=`en`){let r=n===`id`,i=n===`cn`,a=e||t||{},o=t||{},s=Number(e?.paper_pages||o?.pagesCount||58),c=e?.paper_file_format||o?.fileFormat||(i?`完整 ${s} 页 PDF 研究报告`:r?`Laporan PDF Lengkap ${s} Halaman`:`Full ${s}-Page PDF Report`),l=g(e?.paper_badge,n)||(i?o?.badgeCn:r?o?.badgeId:o?.badge)||(i?`即将上线 · 深度研究报告`:r?`RISET MENDALAM · SEGERA HADIR`:`RESEARCH PAPER · COMING SOON`),u=(e?.research_paper_link||o?.paymentLink||``).trim(),d=Number(e?.paper_price_idr||0)||null,f=Number(e?.paper_original_price_idr||0)||null,p=d?h(d):``,m=f?h(f):``,y=e?.paper_price_usd||``,b=g(e?.paper_cta_label,n)||(i?`立即购买并解锁全文`:r?`Beli & Buka Akses`:`Unlock & Buy Access`),x=_(e?.paper_includes,n),S=o?.pricing?.featuresIndividual&&(i?o.pricing.featuresIndividual.cn:r?o.pricing.featuresIndividual.id:o.pricing.featuresIndividual.en)||[],C=x.length>0?x:S,w=g(e?.t||e?.title,n)||(i?o?.title?.cn:r?o?.title?.id:o?.title?.en)||``,T=g(e?.excerpt,n)||(i?o?.subtitle?.cn:r?o?.subtitle?.id:o?.subtitle?.en)||``,E=e?.rt||o?.readTime||`${Math.max(10,Math.round(s/4))} min read · ${s}-Page Paper`,D=e?.cat||(i?o?.categoryCn:r?o?.categoryId:o?.category)||`China Research & Strategy`,O=[{value:`${s} pp`,label:i?`研究篇幅`:r?`Halaman Riset`:`Paper Volume`},{value:i?`PDF / 数据表`:`PDF + Data`,label:i?`交付格式`:r?`Format Berkas`:`Deliverable`},{value:i?`即将上线`:r?`Segera Hadir`:`Coming Soon`,label:i?`开发进度`:r?`Status Akses`:`Access Status`},{value:i?`开发中`:r?`Pengembangan`:`In Dev`,label:i?`付费版本`:r?`Fitur Berbayar`:`Paid Access`}],k=o?.highlights&&(i?o.highlights.cn:r?o.highlights.id:o.highlights.en)||O;return{id:a.id||a.slug,slug:a.slug,cover:v(e?.cover||o?.cover),date:e?.date||o?.publishedDate||`2026`,readTime:E,category:D,badge:l,title:w,subtitle:T,pagesCount:s,fileFormat:c,priceIdr:d,priceIdrFormatted:p,originalPriceIdr:f,originalPriceIdrFormatted:m,priceUsd:y,includes:C,scalevUrl:u,ctaLabel:b,isLocked:e?.is_paywall_locked??o?.isLocked??!0,highlights:k,author:o?.author||{name:e?.author_name||`8 Vice Strategic Research Desk`,role:e?.author_role||`Cross-Border Research Practice`},tocPreview:o?.tocPreview||[{num:`01`,title:{en:`Executive Brief & Market Thesis`,id:`Ringkasan Eksekutif & Tesis Pasar`,cn:`执行摘要与核心市场论点`},pages:`pp. 1–6`,isLocked:!1},{num:`02`,title:{en:`Full Quantitative Benchmarks & Strategic Frameworks`,id:`Analisis Kuantitatif Mendalam & Kerangka Eksekusi`,cn:`完整量化基准数据与战略执行框架`},pages:`pp. 7–${s}`,isLocked:!0}],sampleExcerpt:o?.sampleExcerpt||{en:T,id:T,cn:T}}}export{d as i,m as n,p as r,y as t};