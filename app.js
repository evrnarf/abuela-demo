/* Abuela Gastronomi — demo uygulaması
   index.html        → ana site (hash yönlendirme: #/, #/el-lezzetleri, #/el-lezzetleri/manti …)
   kahvelerimiz.html → ayrı Kahvelerimiz sayfası (body.theme-cini ile çini dili)
   Menü, alt bilgi ve WhatsApp akışı iki sayfada ortaktır. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PAGE = document.body.dataset.page; // "site" | "kahve"
  const IS_COFFEE = PAGE === "kahve";
  const CATS = window.CATEGORIES, PRODUCTS = window.PRODUCTS, COFFEES = window.COFFEES, UNITS = window.UNITS;
  const catBySlug = (s) => CATS.find((c) => c.slug === s);
  const prodsOf = (s) => (s === "kahvelerimiz" ? COFFEES : PRODUCTS.filter((p) => p.cat === s));
  const findProd = (c, s) => prodsOf(c).find((p) => p.slug === s);
  const bySlug = (s) => PRODUCTS.find((p) => p.slug === s);
  const esc = (t = "") => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const upper = (t) => t.toLocaleUpperCase("tr");

  /* Bağlantılar: iki ayrı HTML dosyası arasında çalışır */
  const L = (p = "") => (p === "kahvelerimiz" ? "kahvelerimiz.html" : "index.html#/" + p);

  /* ---------- İkonlar ---------- */
  const I = {
    wa: '<svg viewBox="0 0 24 24" class="i-wa" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.3 20.7l4.4-1.1A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.9 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.8 1.8c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.6 1 1.4 1.8 2.5 2.4.3.2.4.1.6 0l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.2.1.4.2.4.4 0 .5-.1 1.2-.6 1.6-.5.4-1.2.7-2 .6-1.1-.2-2.6-.8-3.9-2-1.5-1.3-2.4-2.9-2.6-3.9-.2-1 .2-1.9.6-2.3z" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 20 20" class="i-arrow" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5"/></svg>',
    left: '<svg viewBox="0 0 20 20" class="i-arrow" aria-hidden="true"><path d="M12 5 7 10l5 5"/></svg>',
    right: '<svg viewBox="0 0 20 20" class="i-arrow" aria-hidden="true"><path d="M8 5l5 5-5 5"/></svg>',
    bag: '<svg viewBox="0 0 16 16" class="i-unit" aria-hidden="true"><path d="M3.5 13.5h9l-1-7.5h-7z"/><path d="M6 6V4.8a2 2 0 0 1 4 0V6"/></svg>',
    pin: '<svg viewBox="0 0 20 20" class="i-row" aria-hidden="true"><path d="M10 17.5s5.5-5 5.5-9a5.5 5.5 0 0 0-11 0c0 4 5.5 9 5.5 9z"/><circle cx="10" cy="8.5" r="2"/></svg>',
    chat: '<svg viewBox="0 0 20 20" class="i-row" aria-hidden="true"><path d="M3.5 4.5h13v9h-8l-3.5 3v-3H3.5z"/><path d="M7 8h6M7 10.5h4"/></svg>',
    clock: '<svg viewBox="0 0 20 20" class="i-row" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M10 6v4l2.5 2"/></svg>',
    cupS: '<svg viewBox="0 0 20 20" class="i-row" aria-hidden="true"><path d="M4 8h10v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M14 9h1.5a1.8 1.8 0 0 1 0 3.6H14M3 17h12M8 6c-.5-1 .5-1.5 0-2.5M11 6c-.5-1 .5-1.5 0-2.5"/></svg>',
    tile: '<svg viewBox="0 0 12 12" class="i-tile" aria-hidden="true"><path d="M6 .8 11.2 6 6 11.2.8 6z" fill="currentColor"/></svg>',
    ornament: '<svg viewBox="0 0 64 16" class="ornament" aria-hidden="true"><path d="M2 8h22M40 8h22"/><path d="M32 2c-3 3-3 9 0 12 3-3 3-9 0-12zM26 8c3-3 9-3 12 0-3 3-9 3-12 0z"/><circle cx="32" cy="8" r="1.4" fill="currentColor"/></svg>',
    star: '<svg viewBox="0 0 24 24" class="star-orn" aria-hidden="true"><path d="M12 1.5l2.6 4.2 4.8-1.1-1.1 4.8 4.2 2.6-4.2 2.6 1.1 4.8-4.8-1.1L12 22.5l-2.6-4.2-4.8 1.1 1.1-4.8L1.5 12l4.2-2.6-1.1-4.8 4.8 1.1z" fill="var(--blue)"/><circle cx="12" cy="12" r="4.2" fill="#F6F2E9"/><circle cx="12" cy="12" r="2.2" fill="var(--mustard)"/></svg>',
  };
  const P = {
    manti: '<path d="M10 30c0-9 6.3-15 14-15s14 6 14 15z"/><path d="M8 30h32M24 15v-2M18.5 17c1.5 4 1.5 9 0 13M29.5 17c-1.5 4-1.5 9 0 13"/><circle cx="19" cy="35" r=".9"/><circle cx="24" cy="37" r=".9"/><circle cx="29" cy="35" r=".9"/>',
    sucuk: '<path d="M14 36c-4-10 0-24 10-24s14 14 10 24"/><path d="M19 36c-2.5-8 0-18 5-18s7.5 10 5 18"/><path d="M14 36h5M29 36h5M18 13.5l-1-3M24 12V9M30 13.5l1-3"/>',
    sarma: '<rect x="10" y="20" width="24" height="11" rx="5.5"/><path d="M16 20v11M22 20v11M28 20v11"/><path d="M33 19c1-4 5-6 8-5-1 4-4 6-8 5zM35 17.5l3-2"/><circle cx="13" cy="35" r="1.3"/>',
    butter: '<rect x="14" y="19" width="20" height="10" rx="1"/><path d="M14 23h20M24 19v4M9 29h30l-3 5H12z"/><path d="M30 16l5-5"/>',
    pot: '<path d="M11 20h26v10a6 6 0 0 1-6 6H17a6 6 0 0 1-6-6z"/><path d="M8 20h32M20 20v-2a4 4 0 0 1 8 0v2"/><path d="M20 12c-1-2 1-3 0-5M24 12c-1-2 1-3 0-5M28 12c-1-2 1-3 0-5"/><circle cx="19" cy="27" r="1"/><circle cx="26" cy="29" r="1"/>',
    kofte: '<path d="M8 24c5-7 27-7 32 0-5 7-27 7-32 0z"/><path d="M12 24c4-4 20-4 24 0"/><path d="M18 26h2M23 26h2M28 26h2"/>',
    eriste: '<ellipse cx="24" cy="24" rx="15" ry="7"/><path d="M13 23c3-3 19-3 22 0M14 26c4-3 16-3 20 0M16 21c4-2 12-2 16 0"/>',
    baklava: '<path d="M24 9 39 24 24 39 9 24z"/><path d="M24 15 33 24 24 33 15 24z"/><path d="M24 20.5 27.5 24 24 27.5 20.5 24z"/>',
    croissant: '<path d="M7 30c2-8 8-13 17-13s15 5 17 13c-4-1-6-3-7-5-1 4-4 6-10 6s-9-2-10-6c-1 2-3 4-7 5z"/><path d="M19 18c0 5 1 10 5 13M29 18c0 5-1 10-5 13"/>',
    helva: '<path d="M10 26h28l-3 10H13z"/><path d="M13 26c-2-4 1-7 4-6 0-4 4-6 7-4 3-3 8-1 8 3 3-1 6 2 4 7"/><path d="M20 21c2 2 5 2 7 0"/>',
    hamur: '<path d="M24 12 40 34H8z"/><path d="M24 20 34 34M24 20 14 34M24 27l5 7M24 27l-5 7"/>',
    jar: '<rect x="15" y="16" width="18" height="20" rx="3"/><path d="M16 12h16v4H16zM19 23h10M19 27h10M19 31h6"/>',
    nut: '<ellipse cx="18" cy="28" rx="6" ry="8"/><ellipse cx="30" cy="30" rx="6" ry="7.5"/><path d="M30 23v15"/><ellipse cx="32" cy="14" rx="3.5" ry="2" transform="rotate(-20 32 14)"/>',
    bean: '<ellipse cx="24" cy="24" rx="10" ry="14" transform="rotate(20 24 24)"/><path d="M20 11c6 5 2 12 6 15s0 10-2 11"/>',
    ground: '<path d="M16 14h16l-2 22H18z"/><path d="M15 14h18M20 22h8M20 26h8M22 30h4"/>',
    cup: '<path d="M11 21h22v6a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z"/><path d="M33 23h2.5a3.5 3.5 0 0 1 0 7H32M8 38h30M19 16c-1-2 1-3 0-5M25 16c-1-2 1-3 0-5"/>',
  };
  const ico = (k, cls = "") => `<svg viewBox="0 0 48 48" class="pic ${cls}" aria-hidden="true">${P[k] || P.jar}</svg>`;
  const logoSvg = '<svg viewBox="0 0 28 36" class="logo-mark" aria-hidden="true"><path d="M10 34 9 6"/><path d="M9 10c-3-.5-4.5-3-4-5.5 2.5.5 4 2.5 4 5.5zm0 0c3-.5 4.3-3 3.6-5.5C10 5 9 7 9 10zM9.3 16c-3-.5-4.5-3-4-5.5 2.5.5 4 2.5 4 5.5zm0 0c3-.5 4.3-3 3.6-5.5-2.6.5-3.6 2.5-3.6 5.5zM9.6 22c-3-.5-4.5-3-4-5.5 2.5.5 4 2.5 4 5.5zm0 0c3-.5 4.3-3 3.6-5.5-2.6.5-3.6 2.5-3.6 5.5z"/><path d="M10 34c3-6 7-11 12-17M17 22c-1.5-2-1-4.5 1-5.5 1 2 .5 4.2-1 5.5zM21 17c-1.5-2-1-4.5 1-5.5 1 2 .5 4.2-1 5.5z"/><circle cx="15" cy="27" r="1.8"/></svg>';
  const logo = (cls = "") => `<a href="${L()}" class="logo ${cls}" aria-label="Abuela ana sayfa">${logoSvg}<span>ABUELA</span>${IS_COFFEE ? '<em class="logo-tag">Kahve</em>' : ""}</a>`;

  /* ---------- WhatsApp ---------- */
  const wa = (text) => `https://wa.me/${window.SITE.whatsapp}?text=${encodeURIComponent(text)}`;
  const GEN = () => wa(window.SITE.generalMessage);
  const track = (ev, data) => console.info("[ölçüm]", ev, data); // brief 7: olay kaydı önerisi
  const coffeeMsg = (p, form) => p.msg.replace("{form}", form || p.forms[0]);
  const unitTxt = (p) => UNITS[p.unit];
  const href = (p) => L(`${p.cat}/${p.slug}`);
  const catName = (s) => (s === "kahvelerimiz" ? "Kahvelerimiz" : catBySlug(s).name);

  /* ---------- Ortak iskelet ---------- */
  function shell() {
    const ddItems =
      CATS.map((c) => `<a role="menuitem" href="${L(c.slug)}"><span class="dd-ico">${ico(c.icon)}</span><span><strong>${c.name}</strong><small>${prodsOf(c.slug).length} lezzet</small></span></a>`).join("") +
      `<a role="menuitem" href="${L("kahvelerimiz")}" class="dd-blue"><span class="dd-ico">${ico("cup")}</span><span><strong>Kahvelerimiz</strong><small>Çekirdek ve çekilmiş · ${COFFEES.length} kahve</small></span></a>`;
    const band = IS_COFFEE
      ? `<section class="band band-coffee"><div class="cenefa" aria-hidden="true"></div>
          <div class="container band-inner"><h2>Bir fincan sohbetine ne dersin?</h2><p>Hangi kahvenin sana uygun olduğunu birlikte bulalım.</p>
          <a class="btn btn-light" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Yaz</a></div>
          <div class="cenefa" aria-hidden="true"></div></section>`
      : `<section class="band"><div class="container band-inner"><h2>Bugün sofrada ne olsun?</h2><p>Bize yaz, siparişini birlikte hazırlayalım. Merak ettiğin her şeyi sorabilirsin.</p>
          <a class="btn btn-light" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Yaz</a></div></section>`;

    document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#main">İçeriğe geç</a>
    <div class="announce">Şu an yalnızca <b>Eskişehir</b> içine sipariş alıyoruz · Siparişler WhatsApp üzerinden</div>
    <header class="site-header" id="header">
      <div class="container header-inner">
        ${logo()}
        <nav class="main-nav" aria-label="Ana menü">
          <div class="dd" id="dd">
            <button class="nav-link dd-toggle" id="ddToggle" aria-expanded="false" aria-controls="ddMenu" data-nav="lezzet">
              Lezzetlerimiz <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg></button>
            <div class="dd-menu" id="ddMenu" role="menu">${ddItems}</div>
          </div>
          <a href="${L("kahvelerimiz")}" class="nav-link nav-blue ${IS_COFFEE ? "active" : ""}" ${IS_COFFEE ? 'aria-current="page"' : ""}>Kahvelerimiz</a>
          <a href="${L("nasil")}" class="nav-link">Nasıl Sipariş Verilir?</a>
          <a href="${L("hikaye")}" class="nav-link">Hikâyemiz</a>
        </nav>
        <a class="btn btn-primary btn-sm header-cta" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Yaz</a>
        <button class="burger" id="burger" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobileMenu">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12M6 12h12M6 16h8"/></svg></button>
      </div>
    </header>
    <div class="mobile-menu" id="mobileMenu" hidden>
      <div class="mm-head">${logo()}<button class="mm-close" id="mmClose" aria-label="Menüyü kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button></div>
      <p class="mm-label">Lezzetlerimiz</p>
      <div class="mm-cats">${CATS.map((c) => `<a href="${L(c.slug)}">${c.name}<small>${prodsOf(c.slug).length}</small></a>`).join("")}</div>
      <a href="${L("kahvelerimiz")}" class="mm-link mm-blue">Kahvelerimiz <span>→</span></a>
      <a href="${L("nasil")}" class="mm-link">Nasıl Sipariş Verilir? <span>→</span></a>
      <a href="${L("hikaye")}" class="mm-link">Hikâyemiz <span>→</span></a>
      <div class="mm-foot"><a class="btn btn-primary btn-block" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Sipariş Ver</a><p>Şu an yalnızca Eskişehir içi</p></div>
    </div>
    <main id="main"></main>
    ${band}
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="f-brand">${logo("logo-light")}<p>Büyükanne sabrıyla hazırlanan ev lezzetleri. Eskişehir.</p></div>
        <div><h3>Lezzetler</h3><ul>${CATS.map((c) => `<li><a href="${L(c.slug)}">${c.name}</a></li>`).join("")}<li><a href="${L("kahvelerimiz")}">Kahvelerimiz</a></li></ul></div>
        <div><h3>Abuela</h3><ul><li><a href="${L("nasil")}">Nasıl Sipariş Verilir?</a></li><li><a href="${L("hikaye")}">Hikâyemiz</a></li></ul></div>
        <div><h3>İletişim</h3><ul><li><a href="${GEN()}" data-wa="general" target="_blank" rel="noopener" class="dotted">[WhatsApp numarası]</a></li><li><a href="#" class="dotted">[Instagram hesabı]</a></li><li>Hizmet bölgesi: Eskişehir</li></ul></div>
      </div>
      <div class="container footer-bottom"><span>© 2026 Abuela Gastronomi</span><span><a href="${L("kvkk")}">KVKK Aydınlatma Metni</a> · <a href="${L("cerez-politikasi")}">Çerez Politikası</a></span></div>
    </footer>
    <div class="sticky-bar" id="stickyBar"></div>`);
  }

  /* ---------- Ana site bileşenleri ---------- */
  const photo = (p, cap = "FOTOĞRAF") =>
    `<div class="ph arch ${p.placeholder ? "ph-muted" : ""}" role="img" aria-label="${esc(p.name)} fotoğrafı (yer tutucu)">
      ${ico(p.icon)}<span class="cap">${cap ? cap + " · " : ""}${esc(upper(p.name))} · 4:5</span></div>`;
  const askBtn = (p, cls = "btn-primary", label = "Fiyat Sor") =>
    `<a class="btn ${cls} ask" href="${wa(p.msg)}" target="_blank" rel="noopener" data-ask="${p.slug}" data-cat="${p.cat}">${I.wa}<span>${label}</span></a>`;
  const unitLine = (p) => `<p class="unit">${I.bag}${unitTxt(p)}</p>`;

  const featured = (p, { reverse = false, label = "Öne çıkan" } = {}) => `
    <article class="featured ${reverse ? "rev" : ""} ${p.placeholder ? "is-ph" : ""} reveal">
      <div class="featured-media"><div class="arch-frame"><a href="${href(p)}" tabindex="-1" aria-hidden="true">${photo(p)}</a></div></div>
      <div class="featured-body">
        <span class="pill">${label}</span>
        <h3 class="featured-title"><a href="${href(p)}">${esc(p.name)}</a></h3>
        <p class="lead">${esc(p.short)}</p>
        ${p.note ? `<p class="hand">${esc(p.note)}</p>` : ""}
        ${unitLine(p)}
        <div class="actions">${askBtn(p)}<a class="btn btn-outline" href="${href(p)}">İncele ${I.arrow}</a></div>
      </div></article>`;

  const card = (p, { compact = false, showCat = false } = {}) => `
    <article class="card ${compact ? "compact" : ""} ${p.placeholder ? "is-ph" : ""} reveal">
      <a href="${href(p)}" class="card-media" tabindex="-1" aria-hidden="true">${photo(p, compact ? "" : "FOTOĞRAF")}</a>
      <div class="card-body">
        ${showCat ? `<span class="eyebrow">${esc(catName(p.cat))}</span>` : ""}
        <h3 class="card-title"><a href="${href(p)}">${esc(p.name)}</a></h3>
        <p class="card-desc">${esc(p.short)}</p>
        <div class="card-foot">${unitLine(p)}${compact
          ? `<a class="icon-btn ask" href="${wa(p.msg)}" target="_blank" rel="noopener" data-ask="${p.slug}" data-cat="${p.cat}" aria-label="${esc(p.name)} fiyatını sor">${I.wa}</a>`
          : askBtn(p, "btn-outline btn-sm")}</div>
      </div></article>`;

  /* Dizilim kuralı (sayfa 3): öne çıkan → 3'lü → öne çıkan (ters) → 3'lü …
     Sona 2 ürün kalırsa 2'li yatay, 1 ürün kalırsa öne çıkan. Ana site ve kahve ortak kullanır. */
  function productFlow(list, r) {
    const out = [];
    let i = 0, step = 0, flip = false;
    while (i < list.length) {
      const left = list.length - i;
      if (left === 2) { out.push(`<div class="duo">${r.card(list[i], true)}${r.card(list[i + 1], true)}</div>`); break; }
      if (left === 1 || step % 2 === 0) { out.push(r.featured(list[i], flip)); flip = !flip; i += 1; }
      else { out.push(`<div class="trio">${list.slice(i, i + 3).map((p) => r.card(p)).join("")}</div>`); i += 3; }
      step++;
    }
    return out.map((h) => `<div class="container">${h}</div>`).join("");
  }

  const catTile = (c) => `<a class="tile reveal" href="${L(c.slug)}">
      <div class="ph arch tile-media">${ico(c.icon)}<span class="cap">KATEGORİ GÖRSELİ · ${upper(c.name)}</span></div>
      <div class="tile-label"><div><strong>${c.name}</strong><small>${prodsOf(c.slug).length} lezzet</small></div><span class="round">${I.arrow}</span></div></a>`;
  const coffeeTile = () => `<a class="tile tile-cini reveal" href="${L("kahvelerimiz")}">
      <div class="arch tile-media cini"></div>
      <div class="tile-label"><div><strong>Kahvelerimiz</strong><small>Çekirdek ve çekilmiş · ${COFFEES.length} kahve</small></div><span class="round">${I.arrow}</span></div></a>`;
  const sectionHead = (title, sub, orn = I.ornament) => `<div class="section-head">${orn || ""}<h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>`;
  const crumbs = (items) =>
    `<nav class="crumbs" aria-label="Konum">${items.map(([t, h], i) => (i === items.length - 1 ? `<span aria-current="page">${t}</span>` : `<a href="${h}">${t}</a>`)).join("<i>/</i>")}</nav>`;

  /* ---------- Ana site sayfaları ---------- */
  function home() {
    const picks = window.HOME_PICKS;
    const slides = window.HERO_SLIDES.map((s) =>
      s === "@kahve" ? { name: "Abuela Kahve", icon: "cup", catLabel: "Kahvelerimiz", unitLabel: "Çekirdek · Çekilmiş", link: L("kahvelerimiz"), coffee: true }
        : { ...bySlug(s), catLabel: catName(bySlug(s).cat), unitLabel: unitTxt(bySlug(s)), link: href(bySlug(s)) });
    return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="kicker"><span class="rule"></span>Ev yapımı lezzetler · Eskişehir</p>
          <h1>Abuela'nın mutfağından, <em>sofranıza.</em></h1>
          <p class="hero-lead">Mantıdan baklavaya, büyükanne sabrıyla hazırlanan lezzetler. Canın ne çektiyse WhatsApp'tan yaz, siparişini birlikte hazırlayalım.</p>
          <div class="actions">
            <a class="btn btn-primary" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Sipariş Ver</a>
            <a class="btn btn-outline" href="${L("kategoriler")}">Lezzetleri Keşfet ${I.arrow}</a>
          </div>
          <ul class="trust"><li>${I.pin}Eskişehir içi sipariş</li><li>${I.chat}Birebir WhatsApp iletişimi</li></ul>
        </div>
        <div class="hero-show" aria-roledescription="slayt gösterisi" aria-label="Öne çıkan ürünler">
          <div class="arch-frame hero-frame">
            <span class="tag-hand">Sevgiyle, Abuela</span>
            <div class="slides">${slides.map((p, i) => `
              <div class="slide ${i ? "" : "on"}" aria-hidden="${i ? "true" : "false"}">
                <div class="ph arch ${p.coffee ? "ph-blue" : ""}">${ico(p.icon)}<span class="cap">SLAYT ${i + 1} · ${upper(p.name)}<br>${p.coffee ? "PAKET + FİNCAN" : "SERVİS TABAĞINDA"}</span></div>
                <a class="slide-label" href="${p.link}"><span><small>${p.catLabel}</small><strong>${esc(p.name)}</strong><em>${p.unitLabel}</em></span><span class="link">İncele ${I.arrow}</span></a>
              </div>`).join("")}
            </div>
          </div>
          <div class="slide-ctrl">
            <span class="count"><b id="slideNo">01</b> / ${String(slides.length).padStart(2, "0")}</span>
            <div class="dots">${slides.map((_, i) => `<button class="${i ? "" : "on"}" aria-label="Slayt ${i + 1}"></button>`).join("")}</div>
            <div class="arrows"><button class="circ" data-dir="-1" aria-label="Önceki">${I.left}</button><button class="circ solid" data-dir="1" aria-label="Sonraki">${I.right}</button></div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec sec-cream" id="secki">
      <div class="container">${sectionHead("Abuela'nın seçtikleri", "Her kategoriden en sevilenler. Hepsi için aşağıdaki kategorilere göz at.")}</div>
      <div class="container">${featured(bySlug(picks.featured[0]))}</div>
      <div class="container"><div class="trio">${picks.cards.map((s) => card(bySlug(s))).join("")}</div></div>
      <div class="container">${featured(bySlug(picks.featured[1]), { reverse: true })}</div>
    </section>

    <section class="sec sec-cream" id="kategoriler">
      <div class="container">${sectionHead("Lezzetlerimizi keşfet", "Kahvaltıdan tatlıya, her şey kendi sayfasında.", "")}
        <div class="tiles">${CATS.map(catTile).join("")}</div></div>
    </section>

    <section class="coffee-teaser cini">
      <div class="teaser-panel reveal">
        <p class="kicker kicker-blue"><span class="rule"></span>Abuela · Kahve</p>
        <h2>Abuela'nın kahvesi de var.</h2>
        <p>On farklı kahve; ister çekirdek, ister çekilmiş.</p>
        <ul class="teaser-forms"><li>${ico("bean")}Çekirdek</li><li>${ico("ground")}Çekilmiş</li></ul>
        <a class="btn btn-blue" href="${L("kahvelerimiz")}">Kahvelerimizi Gör ${I.arrow}</a>
      </div>
    </section>

    <section class="sec sec-paper" id="nasil">
      <div class="container">${sectionHead("Nasıl sipariş verilir?", "Sepet yok, form yok. Karşında gerçek bir insan var.")}
        <ol class="steps">
          <li class="reveal"><span class="step-no">1</span><h3>Lezzetini seç</h3><p>Canın ne çektiyse ürünün altındaki “Fiyat Sor” butonuna dokun.</p></li>
          <li class="reveal"><span class="step-no">2</span><h3>WhatsApp'tan yaz</h3><p>Sorun hazır yazılmış olarak açılır. Fiyatı, miktarı ve günü birlikte konuşalım.</p></li>
          <li class="reveal"><span class="step-no">3</span><h3>Sofrana gelsin</h3><p>Şimdilik yalnızca Eskişehir içinde. Teslim detayları sipariş sırasında netleşir.</p></li>
        </ol>
        <div class="center"><a class="btn btn-primary" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Yaz</a></div>
      </div>
    </section>

    <section class="sec sec-cream" id="hikaye">
      <div class="container story">
        <div class="arch-frame story-media"><div class="ph arch">${ico("manti")}<span class="cap">FOTOĞRAF · HİKÂYE<br>HAMUR AÇAN ELLER, UNLU TEZGÂH · 3:4</span></div></div>
        <div class="story-body reveal">
          <p class="kicker"><span class="rule"></span>Hikâyemiz</p>
          <h2>Herkesin hafızasında bir büyükanne mutfağı vardır.</h2>
          <p class="define"><em>abuela</em> <small>(İsp.) · büyükanne</small></p>
          <p>Hamurun oklavayla incecik açıldığı, yaprakların tek tek sarıldığı, bayram sabahı baklava kokusunun bütün evi sardığı o mutfak.</p>
          <p>Abuela, o sabrı ve o sofrayı yeniden kurmak için yola çıktı. Acele etmeden, göz kararı değil gönül kararıyla.</p>
          <p class="hand hand-lg">Sevgiyle, Abuela</p>
        </div>
      </div>
    </section>`;
  }

  const tabs = (active) => `<nav class="tabs" aria-label="Kategoriler"><div class="tabs-inner">
      ${CATS.map((c) => `<a href="${L(c.slug)}" class="${c.slug === active ? "on" : ""}" ${c.slug === active ? 'aria-current="page"' : ""}>${c.name}</a>`).join("")}
      <a href="${L("kahvelerimiz")}" class="tab-blue">${I.tile}Kahvelerimiz</a></div></nav>`;

  function category(slug) {
    const c = catBySlug(slug), list = prodsOf(slug);
    return `
    <section class="cat-head"><div class="container">
      ${crumbs([["Ana Sayfa", L()], ["Lezzetlerimiz", L("kategoriler")], [c.name]])}
      ${I.ornament}<h1>${c.name}</h1>
      <p class="cat-desc">${c.desc}</p><p class="cat-count">${list.length} lezzet</p>
      ${tabs(slug)}</div></section>
    <section class="flow sec-cream">${productFlow(list, {
      featured: (p, rev) => featured(p, { reverse: rev, label: c.name }),
      card: (p) => card(p),
    })}</section>
    <section class="sec sec-paper"><div class="container">${sectionHead("Diğer lezzetlerimiz", "", "")}
      <div class="tiles">${CATS.filter((x) => x.slug !== slug).map(catTile).join("")}${coffeeTile()}</div></div></section>`;
  }

  function product(catSlug, slug) {
    const c = catBySlug(catSlug), p = findProd(catSlug, slug);
    if (!c || !p) return notFound();
    const btnLabel = p.gen ? `${p.gen} Fiyatını Sor` : "Fiyat Sor";
    let similar = prodsOf(catSlug).filter((x) => x !== p && !x.placeholder);
    if (similar.length < 4) similar = similar.concat(PRODUCTS.filter((x) => x.cat !== catSlug && !x.placeholder));
    similar = similar.slice(0, 4);
    const N = 4;
    return `
    <section class="pd sec-cream"><div class="container">
      ${crumbs([["Ana Sayfa", L()], ["Lezzetlerimiz", L("kategoriler")], [c.name, L(c.slug)], [p.name]])}
      <div class="pd-grid">
        <div class="gallery">
          <div class="arch-frame gallery-main">
            ${Array.from({ length: N }, (_, i) => `<div class="g-slide ${i ? "" : "on"}"><div class="ph arch ${p.placeholder ? "ph-muted" : ""}">${ico(p.icon)}<span class="cap">GALERİ ${i + 1}/${N} · ${esc(upper(p.name))}${i ? "" : " ANA GÖRSEL"} · 4:4.8</span></div></div>`).join("")}
            <button class="g-nav circ light prev" data-g="-1" aria-label="Önceki görsel">${I.left}</button>
            <button class="g-nav circ light next" data-g="1" aria-label="Sonraki görsel">${I.right}</button>
          </div>
          <div class="thumbs">${Array.from({ length: N }, (_, i) => `<button class="thumb ${i ? "" : "on"}" data-t="${i}" aria-label="Görsel ${i + 1}"><span class="ph arch ${p.placeholder ? "ph-muted" : ""}">${ico(p.icon)}</span></button>`).join("")}</div>
        </div>
        <div class="pd-info">
          <span class="pill">${c.name}</span>
          <h1>${esc(p.name)}</h1>
          ${p.note ? `<p class="hand hand-md">${esc(p.note)}</p>` : ""}
          <p class="lead">${esc(p.long || p.short)}</p>
          ${unitLine(p)}
          <ul class="info-rows">
            <li>${I.pin}Yalnızca Eskişehir içi</li>
            <li>${I.chat}Fiyat ve sipariş WhatsApp'ta, birebir</li>
            <li>${I.clock}<span class="dotted">[Hazırlık süresi — ör. 1 gün önceden]</span></li>
          </ul>
          <a class="btn btn-primary btn-xl ask" href="${wa(p.msg)}" target="_blank" rel="noopener" data-ask="${p.slug}" data-cat="${p.cat}">${I.wa}${esc(btnLabel)}</a>
          <p class="msg-preview">WhatsApp şu mesajla açılır: <b>“${esc(p.msg)}”</b></p>
          <div class="acc">
            <details open><summary>İçindekiler ve alerjen bilgisi</summary><div><p class="dotted">[İçindekiler listesi — müşteriden gelecek]</p><p class="dotted">[Alerjenler — müşteriden gelecek]</p></div></details>
            <details><summary>Pişirme ve saklama</summary><div><p class="dotted">[Pişirme ve saklama önerileri — müşteriden gelecek]</p></div></details>
            <details><summary>Miktar ve porsiyon</summary><div><p class="dotted">[Ör. 1 kg ≈ 4–5 kişilik — müşteriden gelecek]</p></div></details>
          </div>
        </div>
      </div></div></section>
    <section class="sec sec-paper"><div class="container">
      <div class="row-head"><h2>Bunlar da sofranıza yakışır</h2><a class="btn btn-outline btn-sm" href="${L(c.slug)}">${c.name} ${I.arrow}</a></div>
      <div class="similar">${similar.map((x) => card(x, { compact: true, showCat: true })).join("")}</div></div></section>`;
  }

  function legal(key) {
    const d = window.LEGAL[key];
    const other = key === "kvkk" ? ["Çerez Politikası", L("cerez-politikasi")] : ["KVKK Aydınlatma Metni", L("kvkk")];
    return `<section class="legal-head"><div class="container">
      ${crumbs([["Ana Sayfa", L()], [d.title]])}${I.ornament}
      <h1>${d.title}</h1><p class="cat-count">Son güncelleme: <span class="dotted">${d.updated}</span></p></div></section>
    <section class="sec-paper legal"><div class="container legal-grid">
      <aside class="legal-toc" aria-label="Bu sayfada">
        <p class="eyebrow">Bu sayfada</p>
        <ol>${d.sections.map(([h], i) => `<li><a href="#s${i + 1}" data-scroll="s${i + 1}">${h}</a></li>`).join("")}</ol>
        <a class="btn btn-outline btn-sm" href="${other[1]}">${other[0]} ${I.arrow}</a>
      </aside>
      <article class="prose">
        <p class="draft-note">Taslak metin — hukuk danışmanının onayından sonra yayınlanacaktır.</p>
        <p class="prose-intro">${d.intro}</p>
        ${d.sections.map(([h, ps], i) => `<section id="s${i + 1}"><h2><span>${String(i + 1).padStart(2, "0")}</span>${h}</h2>
          ${ps.length > 2 ? `<ul>${ps.map((p) => `<li>${p}</li>`).join("")}</ul>` : ps.map((p) => `<p>${p}</p>`).join("")}</section>`).join("")}
        <div class="prose-cta"><p>Sorunuz mu var? Bize WhatsApp'tan da yazabilirsiniz.</p>
          <a class="btn btn-primary" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Yaz</a></div>
      </article></div></section>`;
  }
  const notFound = () => `
    <section class="nf"><div class="container nf-grid">
      <div class="arch-frame nf-media"><div class="ph arch"><span class="nf-code">404</span>${ico("manti")}<span class="cap">TABAK BOŞ KALMIŞ</span></div></div>
      <div class="nf-body">
        <p class="kicker"><span class="rule"></span>Sayfa bulunamadı</p>
        <h1>Bu sayfa sofrada yok.</h1>
        <p class="lead">Aradığın sayfa taşınmış ya da hiç olmamış olabilir. Ama mutfak açık; aşağıdan devam edebilirsin.</p>
        <div class="actions"><a class="btn btn-primary" href="${L()}">Ana Sayfaya Dön ${I.arrow}</a>
          <a class="btn btn-outline" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Sor</a></div>
        <ul class="nf-links">${CATS.map((c) => `<li><a href="${L(c.slug)}">${c.name}<small>${prodsOf(c.slug).length} lezzet</small></a></li>`).join("")}
          <li><a href="${L("kahvelerimiz")}" class="nav-blue">Kahvelerimiz<small>${COFFEES.length} kahve</small></a></li></ul>
      </div></div></section>`;

  /* ---------- Kahvelerimiz (ek dosya: KH-01 … KH-05) ---------- */
  const formIcon = (f) => ico(f === "çekirdek" ? "bean" : "ground");
  const cap = (f) => f[0].toLocaleUpperCase("tr") + f.slice(1);
  const selector = (p) =>
    p.forms.length > 1
      ? `<div class="selector" role="radiogroup" aria-label="Kahve biçimi — No. ${p.no}">
          ${p.forms.map((f, i) => `<button type="button" role="radio" aria-checked="${!i}" tabindex="${i ? -1 : 0}" data-form="${f}">${formIcon(f)}${cap(f)}</button>`).join("")}</div>`
      : `<span class="form-label">${formIcon(p.forms[0])}Yalnızca ${p.forms[0]}</span>`;
  const coffeeMeta = (p) => `
    <p class="c-no">${I.tile}No. ${p.no}</p>`;
  const coffeeInfo = (p, big, link) => `
    ${coffeeMeta(p)}
    <h3 class="c-name ${big ? "big" : ""}">${link ? `<a href="${link}">${esc(p.name)}</a>` : esc(p.name)}</h3>
    <div class="chips"><span>${esc(p.origin)}</span><span>${esc(p.roast)}</span></div>
    <p class="c-notes">${esc(p.short)}</p>
    ${selector(p)}
    <p class="c-pack">Paket: <span class="dotted">${esc(p.pack)}</span></p>`;
  const coffeeAsk = (p, block) =>
    `<a class="btn btn-primary ask ${block ? "btn-block" : ""}" href="${wa(coffeeMsg(p))}" target="_blank" rel="noopener" data-ask="${p.slug}" data-cat="kahvelerimiz">${I.wa}<span>Fiyat Sor</span></a>`;

  const cHref = (p) => `kahvelerimiz.html#/${p.slug}`;
  const coffeeFeatured = (p, rev) => `
    <article class="featured c-featured ${rev ? "rev" : ""} reveal" data-coffee="${p.slug}">
      <div class="featured-media"><a class="c-arch" href="${cHref(p)}" tabindex="-1" aria-hidden="true"><div class="ph arch ph-blue">${ico("bean")}<span class="cap">FOTOĞRAF · KAHVE NO. ${p.no}<br>PAKET + ÇEKİRDEK · 4:4.6</span></div></a></div>
      <div class="featured-body">${coffeeInfo(p, true, cHref(p))}
        <div class="actions">${coffeeAsk(p)}<a class="btn btn-outline" href="${cHref(p)}">İncele ${I.arrow}</a></div>
        <p class="msg-preview">WhatsApp şu mesajla açılır: <b data-preview>“${esc(coffeeMsg(p))}”</b></p>
      </div></article>`;
  const coffeeCard = (p, wide) => `
    <article class="c-card ${wide ? "wide" : ""} reveal" data-coffee="${p.slug}">
      <a class="c-img" href="${cHref(p)}" tabindex="-1" aria-hidden="true"><div class="ph ph-blue">${ico("bean")}<span class="cap">KAHVE NO. ${p.no}</span></div></a>
      <div class="c-body">${coffeeInfo(p, false, cHref(p))}${coffeeAsk(p, true)}</div>
    </article>`;

  function coffeePage() {
    return `
    <section class="kh-hero cini">
      <div class="kh-panel">
        ${crumbs([["Ana Sayfa", L()], ["Kahvelerimiz"]])}
        <p class="kicker kicker-mustard"><span class="rule"></span>Abuela · Kahve</p>
        <h1>Kahvelerimiz</h1>
        <p class="kh-lead">Abuela'nın sofrasında kahve hiç eksik olmaz. On farklı kahve; ister çekirdek, ister çekilmiş.</p>
        <div class="actions">
          <a class="btn btn-primary" href="#kahveler" data-scroll="kahveler">Kahveleri Gör ${I.arrow}</a>
          <a class="btn btn-outline" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Yaz</a>
        </div>
        <ul class="kh-meta"><li>${I.cupS}${COFFEES.length} kahve</li><li>${I.pin}Eskişehir içi</li></ul>
      </div>
    </section>

    <section class="sec-cream kh-info">
      <div class="container info-tiles">
        <div class="info-tile reveal"><div class="it-strip cini"><span class="it-ico">${ico("bean")}</span></div>
          <div><h2>Çekirdek</h2><p>Kahveni evde, demlemeden hemen önce kendin çek. Çekirdek kahve aromasını daha uzun korur.</p></div></div>
        <div class="info-tile reveal"><div class="it-strip cini"><span class="it-ico">${ico("ground")}</span></div>
          <div><h2>Çekilmiş</h2><p>Demlemeye hazır gelsin. Öğütme: <span class="dotted">[Türk kahvesi / filtre / espresso — seçenekler müşteriden gelecek]</span></p></div></div>
      </div>
    </section>

    <section class="flow sec-cream" id="kahveler">
      <div class="container">${sectionHead("On kahve, tek mutfak", "Kahveni seç, çekirdek mi çekilmiş mi istediğini işaretle, fiyatını WhatsApp'tan sor.", I.star)}</div>
      ${productFlow(COFFEES, { featured: coffeeFeatured, card: coffeeCard })}
    </section>`;
  }

  function coffeeDetail(p) {
    const D = window.COFFEE_DETAIL, N = 4, i = COFFEES.indexOf(p);
    const others = [1, 2, 3, 4].map((k) => COFFEES[(i + k) % COFFEES.length]);
    return `
    <section class="pd sec-cream" data-coffee="${p.slug}"><div class="container">
      ${crumbs([["Ana Sayfa", L()], ["Kahvelerimiz", "kahvelerimiz.html"], [`No. ${p.no}`]])}
      <div class="pd-grid">
        <div class="gallery">
          <div class="c-arch gallery-main">
            ${Array.from({ length: N }, (_, k) => `<div class="g-slide ${k ? "" : "on"}"><div class="ph arch ph-blue">${ico(k % 2 ? "ground" : "bean")}<span class="cap">GALERİ ${k + 1}/${N} · KAHVE NO. ${p.no}<br>${["PAKET + ÇEKİRDEK", "ÇEKİLMİŞ", "FİNCANDA", "PAKET ARKASI"][k]} · 4:4.6</span></div></div>`).join("")}
            <button class="g-nav circ light prev" data-g="-1" aria-label="Önceki görsel">${I.left}</button>
            <button class="g-nav circ light next" data-g="1" aria-label="Sonraki görsel">${I.right}</button>
          </div>
          <div class="thumbs">${Array.from({ length: N }, (_, k) => `<button class="thumb ${k ? "" : "on"}" data-t="${k}" aria-label="Görsel ${k + 1}"><span class="ph arch ph-blue">${ico(k % 2 ? "ground" : "bean")}</span></button>`).join("")}</div>
        </div>
        <div class="pd-info c-info">
          ${coffeeMeta(p)}
          <h1 class="c-name">${esc(p.name)}</h1>
          <div class="chips"><span>${esc(p.origin)}</span><span>${esc(p.roast)}</span></div>
          <p class="c-notes">${esc(p.short)}</p>
          <p class="lead">${D.long}</p>
          ${selector(p)}
          <ul class="info-rows">
            <li>${I.cupS}Paket: <span class="dotted">${esc(p.pack)}</span></li>
            <li>${I.pin}Yalnızca Eskişehir içi</li>
            <li>${I.chat}Fiyat ve sipariş WhatsApp'ta, birebir</li>
          </ul>
          <a class="btn btn-primary btn-xl ask" href="${wa(coffeeMsg(p))}" target="_blank" rel="noopener" data-ask="${p.slug}" data-cat="kahvelerimiz">${I.wa}Fiyat Sor</a>
          <p class="msg-preview">WhatsApp şu mesajla açılır: <b data-preview>“${esc(coffeeMsg(p))}”</b></p>
          <div class="acc">${D.sections.map(([h, ps], k) => `<details ${k ? "" : "open"}><summary>${h}</summary><div>${ps.map((x) => `<p class="${x.startsWith("[") ? "dotted" : ""}">${x}</p>`).join("")}</div></details>`).join("")}</div>
        </div>
      </div></div></section>
    <section class="sec sec-paper"><div class="container">
      <div class="row-head"><h2>Başka bir fincan?</h2><a class="btn btn-outline btn-sm" href="kahvelerimiz.html">Tüm kahveler ${I.arrow}</a></div>
      <div class="c-similar">${others.map((x) => coffeeCard(x)).join("")}</div></div></section>`;
  }

  function coffeeRoute() {
    const slug = location.hash.replace(/^#\/?/, "").split("/")[0];
    const p = slug && COFFEES.find((c) => c.slug === slug);
    if (slug && !p && slug !== "kahveler") { main().innerHTML = notFound(); document.title = "Sayfa bulunamadı — Abuela"; }
    else if (p) { main().innerHTML = coffeeDetail(p); document.title = `Kahve No. ${p.no} — Kahvelerimiz — Abuela`; }
    else { main().innerHTML = coffeePage(); document.title = "Kahvelerimiz — Abuela Kahve"; }
    closeMenus();
    stickyBar(p ? { name: `Kahve No. ${p.no}`, unit: "paket", msg: coffeeMsg(p), slug: p.slug, cat: "kahvelerimiz" } : null);
    wire();
    if (slug === "kahveler") requestAnimationFrame(() => document.getElementById("kahveler")?.scrollIntoView());
    else window.scrollTo(0, 0);
  }

  /* ---------- Yönlendirme ---------- */
  const main = () => $("#main");
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  let notFoundHtml = null;
  function route() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [a, b] = raw.split("/").filter(Boolean);
    let html, nav = null, scrollTo = null, prod = null, legalTitle = "";

    if (!a) html = home();
    else if (["nasil", "hikaye", "kategoriler", "lezzetler"].includes(a)) { html = home(); scrollTo = a === "lezzetler" ? "kategoriler" : a; }
    else if (a === "kahvelerimiz") { location.replace("kahvelerimiz.html"); return; }
    else if (a === "kvkk") { html = legal("kvkk"); legalTitle = "KVKK Aydınlatma Metni"; }
    else if (a === "cerez-politikasi") { html = legal("cerez"); legalTitle = "Çerez Politikası"; }
    else if (catBySlug(a) && !b) { html = category(a); nav = "lezzet"; }
    else if (catBySlug(a) && b) { html = product(a, b); nav = "lezzet"; prod = findProd(a, b); }
    else html = notFoundHtml = notFound();

    main().innerHTML = html;
    $$("[data-nav]").forEach((el) => el.classList.toggle("active", el.dataset.nav === nav));
    closeMenus();
    document.title = prod ? `${prod.name} — ${catName(prod.cat)} — Abuela`
      : catBySlug(a) ? `${catBySlug(a).name} — Abuela` : legalTitle ? `${legalTitle} — Abuela`
      : html === notFoundHtml ? "Sayfa bulunamadı — Abuela" : "Abuela Gastronomi — Abuela'nın mutfağından, sofranıza";
    stickyBar(prod);
    wire();
    if (scrollTo) requestAnimationFrame(() => document.getElementById(scrollTo)?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" }));
    else window.scrollTo(0, 0);
    $(".tabs a.on")?.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function stickyBar(p) {
    $("#stickyBar").innerHTML = p
      ? `<div class="sb-info"><small>${esc(p.name)}</small><strong>${unitTxt(p)}</strong></div>
         <a class="btn btn-primary ask" href="${wa(p.msg)}" target="_blank" rel="noopener" data-ask="${p.slug}" data-cat="${p.cat}">${I.wa}Fiyat Sor</a>`
      : `<a class="btn btn-primary btn-block" href="${GEN()}" data-wa="general" target="_blank" rel="noopener">${I.wa}WhatsApp'tan Sipariş Ver</a>`;
  }

  /* ---------- Sayfa içi etkileşimler ---------- */
  let slideTimer;
  function wire() {
    const show = $(".hero-show");
    clearInterval(slideTimer);
    if (show) {
      const slides = $$(".slide", show), dots = $$(".dots button", show);
      let n = 0;
      const go = (k) => {
        n = (k + slides.length) % slides.length;
        slides.forEach((s, i) => { s.classList.toggle("on", i === n); s.setAttribute("aria-hidden", i !== n); });
        dots.forEach((d, i) => d.classList.toggle("on", i === n));
        $("#slideNo").textContent = String(n + 1).padStart(2, "0");
      };
      const restart = () => { clearInterval(slideTimer); if (!reduce()) slideTimer = setInterval(() => go(n + 1), 5500); };
      $$(".arrows button", show).forEach((b) => b.addEventListener("click", () => { go(n + +b.dataset.dir); restart(); }));
      dots.forEach((d, i) => d.addEventListener("click", () => { go(i); restart(); }));
      show.addEventListener("mouseenter", () => clearInterval(slideTimer));
      show.addEventListener("mouseleave", restart);
      restart();
    }
    const g = $(".gallery");
    if (g) {
      const sl = $$(".g-slide", g), th = $$(".thumb", g);
      let n = 0;
      const go = (k) => { n = (k + sl.length) % sl.length; sl.forEach((s, i) => s.classList.toggle("on", i === n)); th.forEach((t, i) => t.classList.toggle("on", i === n)); };
      $$("[data-g]", g).forEach((b) => b.addEventListener("click", () => go(n + +b.dataset.g)));
      th.forEach((t) => t.addEventListener("click", () => go(+t.dataset.t)));
    }
    if (!reduce() && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      $$(".reveal").forEach((el) => io.observe(el));
    } else $$(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* Kahve seçicisi: radyo grubu, ← → ile geçiş, seçim mesaja yazılır */
  function choose(btn, focus) {
    const group = btn.parentElement, box = btn.closest("[data-coffee]");
    $$("button", group).forEach((b) => { const on = b === btn; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
    if (focus) btn.focus();
    const p = COFFEES.find((c) => c.slug === box.dataset.coffee), msg = coffeeMsg(p, btn.dataset.form);
    $$("a.ask", box).forEach((a) => (a.href = wa(msg)));
    if (box.classList.contains("pd")) $$("#stickyBar a.ask").forEach((a) => (a.href = wa(msg)));
    const pv = $("[data-preview]", box); if (pv) pv.textContent = `“${msg}”`;
  }

  /* ---------- Genel olaylar ---------- */
  function globalEvents() {
    document.addEventListener("click", (e) => {
      const sb = e.target.closest(".selector button");
      if (sb) return choose(sb);
      const sc = e.target.closest("[data-scroll]");
      if (sc) { e.preventDefault(); document.getElementById(sc.dataset.scroll)?.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" }); return; }
      const ask = e.target.closest("a.ask");
      if (ask) track("fiyat_sor", { urun: ask.dataset.ask, kategori: ask.dataset.cat, sayfa: location.pathname.split("/").pop() + location.hash });
      else if (e.target.closest("[data-wa=general]")) track("whatsapp_genel", { sayfa: location.pathname.split("/").pop() + location.hash });
      // Aynı adrese tekrar tıklanınca (ör. #/nasil) yine kaydır
      const a = e.target.closest('a[href^="index.html#/"]');
      if (a && !IS_COFFEE && a.getAttribute("href") === "index.html" + location.hash) { e.preventDefault(); route(); }
    });
    document.addEventListener("keydown", (e) => {
      const sb = e.target.closest?.(".selector button");
      if (sb && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        const bs = $$("button", sb.parentElement), i = bs.indexOf(sb), d = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1;
        choose(bs[(i + d + bs.length) % bs.length], true);
      }
    });

    /* Açılır menü (IX-1): üzerine gelince / tıklayınca açılır; dışarı tıklama, ESC veya 300 ms sonra kapanır */
    const dd = $("#dd"), ddBtn = $("#ddToggle"), ddMenu = $("#ddMenu");
    let ddTimer;
    const openDD = (focus) => { clearTimeout(ddTimer); dd.classList.add("open"); ddBtn.setAttribute("aria-expanded", "true"); if (focus) ddMenu.querySelector("a").focus(); };
    const closeDD = () => { dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", "false"); };
    const hoverable = matchMedia("(hover: hover)");
    dd.addEventListener("mouseenter", () => hoverable.matches && openDD());
    dd.addEventListener("mouseleave", () => { if (hoverable.matches) ddTimer = setTimeout(closeDD, 300); });
    ddBtn.addEventListener("click", () => (dd.classList.contains("open") ? closeDD() : openDD()));
    ddBtn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "Enter") { e.preventDefault(); openDD(true); } });
    ddMenu.addEventListener("keydown", (e) => {
      const items = $$("a", ddMenu), i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) closeDD(); });

    /* Mobil menü (IX-2) */
    const mm = $("#mobileMenu"), burger = $("#burger");
    const openMM = () => { mm.hidden = false; requestAnimationFrame(() => mm.classList.add("open")); burger.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; $("#mmClose").focus(); };
    const closeMM = () => { mm.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; setTimeout(() => { if (!mm.classList.contains("open")) mm.hidden = true; }, 250); };
    burger.addEventListener("click", openMM);
    $("#mmClose").addEventListener("click", closeMM);
    mm.addEventListener("click", (e) => { if (e.target.closest("a")) closeMM(); });
    window.closeMenus = () => { closeDD(); if (!mm.hidden) closeMM(); };

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (dd.classList.contains("open")) { closeDD(); ddBtn.focus(); }
      if (!mm.hidden) closeMM();
    });
    addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 40), { passive: true });
  }
  const closeMenus = () => window.closeMenus && window.closeMenus();

  /* ---------- Başlat ---------- */
  shell();
  globalEvents();
  if (IS_COFFEE) {
    addEventListener("hashchange", coffeeRoute);
    coffeeRoute();
  } else if (PAGE === "404") {
    main().innerHTML = notFound();
    stickyBar(null);
    wire();
  } else {
    addEventListener("hashchange", route);
    route();
  }
})();
