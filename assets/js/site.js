/* =====================================================================
   مريم أبوطالب — site.js
   يقرأ window.SITE (data.js) ويبني الأقسام. لا مكتبات خارجية.
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var CFG = S.config;
  var LANG = pickLang();
  if (!SITE.config.langReady) LANG = "ar";
  var state = { category: null };

  /* ---------------- helpers ---------------- */
  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    var saved = null;
    try { saved = localStorage.getItem("maryam-lang"); } catch (e) {}
    var l = q || saved || CFG.defaultLang;
    return CFG.langs.indexOf(l) > -1 ? l : CFG.defaultLang;
  }

  function t(key) {
    var d = S.i18n[LANG] || {};
    var f = S.i18n[CFG.defaultLang] || {};
    return d[key] != null ? d[key] : (f[key] != null ? f[key] : key);
  }

  function tx(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return (v[LANG] != null && v[LANG] !== "") ? v[LANG] : (v[CFG.defaultLang] || "");
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function iconSvg(name) {
    var paths = {
      whatsapp: '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.17 0 4.2.85 5.74 2.38a8.06 8.06 0 0 1 2.37 5.73c0 4.47-3.64 8.11-8.12 8.11a8.1 8.1 0 0 1-4.12-1.13l-.3-.17-3.12.82.83-3.04-.19-.31a8.06 8.06 0 0 1-1.24-4.28c0-4.47 3.64-8.11 8.12-8.11Zm-2.6 3.9c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.06 3.14 5.02 4.28 2.46.95 2.96.76 3.5.71.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.57-.35-.3-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.3-.76.95-.93 1.15-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.68-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.66-1.6-.9-2.19-.24-.57-.48-.49-.66-.5h-.62Z"/>',
      instagram: '<path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.14 0-3.5.01-4.73.07-.9.04-1.35.19-1.66.31-.4.16-.66.33-.95.62-.29.29-.46.55-.62.95-.12.31-.27.76-.31 1.66-.06 1.23-.07 1.59-.07 4.73s.01 3.5.07 4.73c.04.9.19 1.35.31 1.66.16.4.33.66.62.95.29.29.55.46.95.62.31.12.76.27 1.66.31 1.23.06 1.59.07 4.73.07s3.5-.01 4.73-.07c.9-.04 1.35-.19 1.66-.31.4-.16.66-.33.95-.62.29-.29.46-.55.62-.95.12-.31.27-.76.31-1.66.06-1.23.07-1.59.07-4.73s-.01-3.5-.07-4.73c-.04-.9-.19-1.35-.31-1.66a2 2 0 0 0-.62-.95 2 2 0 0 0-.95-.62c-.31-.12-.76-.27-1.66-.31C15.5 4.01 15.14 4 12 4Zm0 3.05a4.95 4.95 0 1 1 0 9.9 4.95 4.95 0 0 1 0-9.9Zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3Zm5.15-2.9a1.16 1.16 0 1 1 0 2.32 1.16 1.16 0 0 1 0-2.32Z"/>',
      facebook: '<path d="M13.5 21.9v-8.2h2.75l.41-3.2H13.5V8.46c0-.93.26-1.56 1.59-1.56h1.7V4.04c-.3-.04-1.3-.13-2.47-.13-2.44 0-4.12 1.49-4.12 4.23v2.36H7.44v3.2h2.76v8.2h3.3Z"/>'
    };
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (paths[name] || "") + "</svg>";
  }

  function arNum(n) {
    if (LANG !== "ar") return String(n).padStart(2, "0");
    var d = "٠١٢٣٤٥٦٧٨٩";
    return String(n).replace(/\d/g, function (c) { return d[+c]; });
  }

  function money(p) {
    return p ? esc(p) + " " + esc(tx(CFG.currency)) : "";
  }

  function catName(id) {
    for (var i = 0; i < S.categories.length; i++) if (S.categories[i].id === id) return S.categories[i].name;
    return "";
  }

  function paintingById(id) {
    for (var i = 0; i < S.paintings.length; i++) if (S.paintings[i].id === id && !S.paintings[i].hidden) return S.paintings[i];
    return null;
  }

  function href(hash) { // section links: stay on page or go home
    return location.pathname.indexOf("painting") > -1 ? "index.html" + hash : hash;
  }

  /* ---------------- language / chrome ---------------- */
  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("maryam-lang", LANG); } catch (e) {}

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));

    var ttl = document.documentElement.getAttribute("data-i18n-title");
    if (ttl) document.title = t(ttl);

    var cta = document.getElementById("commissionCta");
    if (cta) {
      var cmsg = LANG === "ar"
        ? "مرحبًا مريم، عايزة أطلب لوحة على مقاسي"
        : "Hello Maryam, I would like to commission a painting.";
      cta.href = "https://wa.me/201141100365?text=" + encodeURIComponent(cmsg);
    }

    var labels = document.querySelectorAll("[data-i18n-label]");
    for (var j = 0; j < labels.length; j++) labels[j].setAttribute("aria-label", t(labels[j].getAttribute("data-i18n-label")));
  }

  function buildMenu() {
    var list = document.getElementById("menuList");
    if (!list) return;
    var html = "";
    S.sections.forEach(function (sec, i) {
      html += '<li><a class="menu__link" href="' + href("#sec-" + sec.id) + '" data-target="sec-' + sec.id + '">' +
        '<span class="menu__num">' + arNum(i + 1) + "</span>" +
        '<span class="menu__name">' + esc(tx(sec.nav)) + "</span></a></li>";
    });
    list.innerHTML = html;

    var links = list.querySelectorAll("a");
    for (var k = 0; k < links.length; k++) {
      links[k].addEventListener("click", function () {
        closeMenu();
        var id = this.getAttribute("data-target");
        if (location.pathname.indexOf("painting") === -1) {
          var target = document.getElementById(id);
          if (target) history.replaceState(null, "", "#" + id);
        }
      });
    }

    var closeBtn = document.getElementById("menuClose");
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    var openBtn = document.getElementById("menuBtn");
    if (openBtn) openBtn.addEventListener("click", openMenu);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  function openMenu() {
    var m = document.getElementById("menu");
    var b = document.getElementById("menuBtn");
    if (!m) return;
    m.hidden = false;
    document.documentElement.classList.add("menu-open");
    if (b) b.setAttribute("aria-expanded", "true");
    var first = m.querySelector("a");
    if (first) first.focus({ preventScroll: true });
  }

  function closeMenu() {
    var m = document.getElementById("menu");
    var b = document.getElementById("menuBtn");
    if (!m || m.hidden) return;
    m.hidden = true;
    document.documentElement.classList.remove("menu-open");
    if (b) { b.setAttribute("aria-expanded", "false"); b.focus({ preventScroll: true }); }
  }

  function buildLangSwitch() {
    var host = document.getElementById("langSwitch");
    if (!host) return;
    if (!CFG.langReady) { host.hidden = true; return; }
    if (CFG.langs.length < 2) return;
    host.innerHTML = CFG.langs.map(function (l) {
      return '<button class="langbtn' + (l === LANG ? " is-active" : "") + '" data-lang="' + l + '">' +
        (l === "ar" ? "عربي" : "English") + "</button>";
    }).join("");
    host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]");
      if (!b) return;
      LANG = b.getAttribute("data-lang");
      try { localStorage.setItem("maryam-lang", LANG); } catch (err) {}
      var u = new URL(location.href);
      u.searchParams.set("lang", LANG);
      location.href = u.toString();
    });
  }

  /* ---------------- home sections ---------------- */
  function renderCover() {
    var img = document.getElementById("coverImg");
    if (!img) return;
    img.src = CFG.cover.image;
    img.alt = tx(CFG.cover.alt);
    var pos = CFG.cover.position || {};
    img.style.setProperty("--pos-d", pos.desktop || "50% 50%");
    img.style.setProperty("--pos-m", pos.mobile || pos.desktop || "50% 50%");
    var sign = document.getElementById("coverSign");
    if (sign) sign.textContent = CFG.nameBar;
  }

  function renderBrand() {
    var head = document.getElementById("brandLogo");
    if (head && CFG.logo) {
      head.src = CFG.logo.header;
      head.alt = tx(CFG.logo.alt);
      var link = document.getElementById("brandLink");
      if (link) link.setAttribute("aria-label", tx(CFG.siteName));
    }
    var full = document.getElementById("brandLogoFull");
    if (full && CFG.logo) { full.src = CFG.logo.full; full.alt = tx(CFG.siteName); }
    var fav = document.getElementById("favicon");
    if (fav && CFG.favicon) fav.href = CFG.favicon;
  }

  function renderCategories() {
    var host = document.getElementById("categoryList");
    if (!host) return;
    host.innerHTML = S.categories.map(function (c) {
      var disc = '<span class="cat__disc"' + (c.image ? ' style="background-image:url(\'' + esc(c.image) + '\')"' : "") + "></span>";
      return '<button class="cat" type="button" data-category="' + esc(c.id) + '" aria-pressed="false">' +
        disc + '<span class="cat__name" dir="ltr">' + esc(c.name) + "</span></button>";
    }).join("");
    host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-category]");
      if (!b) return;
      var id = b.getAttribute("data-category");
      state.category = state.category === id ? null : id;
      applyFilter();
    });
  }

  function applyFilter() {
    var cards = document.querySelectorAll("[data-cat]");
    for (var i = 0; i < cards.length; i++) {
      var show = !state.category || cards[i].getAttribute("data-cat") === state.category;
      cards[i].hidden = !show;
    }
    var circles = document.querySelectorAll("[data-category]");
    for (var j = 0; j < circles.length; j++) {
      var on = circles[j].getAttribute("data-category") === state.category;
      circles[j].classList.toggle("is-active", on);
      circles[j].setAttribute("aria-pressed", on ? "true" : "false");
    }
    var hint = document.getElementById("categoryHint");
    if (hint) hint.classList.toggle("is-filtering", !!state.category);

    /* فئة من غير لوحات: تغطية مقصودة (صورة + اسم + سطر) بدل شبكة فاضية */
    var cat = null;
    for (var k = 0; k < S.categories.length; k++) {
      if (S.categories[k].id === state.category) cat = S.categories[k];
    }
    var any = !!document.querySelector("[data-cat]:not([hidden])");
    var spot = document.getElementById("catSpot");
    var showSpot = !!(cat && !any);
    if (spot) {
      spot.hidden = !showSpot;
      if (showSpot) {
        var img = document.getElementById("catSpotImg");
        var nm = document.getElementById("catSpotName");
        var ln = document.getElementById("catSpotLine");
        if (img) { img.src = cat.image || ""; img.alt = cat.name; }
        if (nm) nm.textContent = cat.name;
        if (ln) ln.textContent = t("cat.soon");
      }
    }
    var grid = document.getElementById("galleryGrid");
    if (grid) grid.hidden = showSpot;
    var pricesSec = document.getElementById("sec-prices");
    if (pricesSec) pricesSec.hidden = showSpot;

    var empty = document.getElementById("emptyFilter");
    if (empty) empty.hidden = true;
  }

  function songLink(p, cls) {
    if (!p.song || !p.song.url) return "";
    return '<a class="' + cls + '" href="' + esc(p.song.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="icon icon--note" aria-hidden="true">♪</span>' + esc(tx(p.song.title) || t("cta.song")) + "</a>";
  }

  function listed() {
    return S.paintings.filter(function (p) { return !p.hidden; });
  }

  /* صورة الرسم: WebP مع بديل JPEG وsrcset، وبنسبتها الحقيقية (w/h) حتى لا يظهر أي هامش حول العمل. */
  function artPic(p, cls, sizes, attrs) {
    var base = String(p.image || "").replace(/\.jpg$/i, "");
    var w = p.w || 1600, h = p.h || 1600;
    var sz = sizes || "100vw";
    var webp = base + "-800.webp 800w, " + base + ".webp " + w + "w";
    var jpg = base + "-800.jpg 800w, " + base + ".jpg " + w + "w";
    return "<picture>" +
      '<source type="image/webp" srcset="' + webp + '" sizes="' + sz + '">' +
      "<img" + (cls ? ' class="' + cls + '"' : "") +
      ' src="' + esc(base) + '.jpg" srcset="' + jpg + '" sizes="' + sz + '"' +
      ' width="' + w + '" height="' + h + '" alt="' + esc(tx(p.title)) + '"' + (attrs || "") + ">" +
      "</picture>";
  }

  function renderGallery() {
    var host = document.getElementById("galleryGrid");
    if (!host) return;
    host.innerHTML = listed().map(function (p) {
      var songUrl = p.song && p.song.url ? p.song.url : "";
      var songName = p.song && p.song.title ? tx(p.song.title) : "";
      return '<article class="card reveal" data-cat="' + esc(p.category) + '">' +
        '<div class="card__media">' +
          '<a class="card__link" href="painting.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(tx(p.title)) + '">' +
            artPic(p, "", "(max-width: 620px) 70vw, 26vw", ' loading="lazy" decoding="async"') +
          "</a>" +
          (songUrl
            ? '<a class="card__play" href="' + esc(songUrl) + '" target="_blank" rel="noopener noreferrer"' +
              ' aria-label="' + esc(songName || t("cta.song")) + '" title="' + esc(songName || t("cta.song")) + '">' +
              '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></a>'
            : "") +
          '<span class="card__veil" aria-hidden="true"><b>' + esc(tx(p.title)) + "</b>" +
            (songName ? "<i>" + esc(songName) + "</i>" : "") + "</span>" +
        "</div>" +
        '<div class="card__body">' +
          '<h3 class="card__title"><a href="painting.html?id=' + encodeURIComponent(p.id) + '">' + esc(tx(p.title)) + "</a></h3>" +
          '<p class="card__cat"><span dir="ltr">' + esc(catName(p.category)) + "</span></p>" +
          songLink(p, "card__song") +
        "</div></article>";
    }).join("");
  }

  function renderPrices() {
    var host = document.getElementById("priceList");
    if (!host) return;
    host.innerHTML = listed().map(function (p) {
      return '<li class="row" data-cat="' + esc(p.category) + '">' +
        '<a class="row__media" href="painting.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(tx(p.title)) + '">' +
          artPic(p, "", "92px", ' loading="lazy" decoding="async"') +
        "</a>" +
        '<div class="row__main">' +
          '<h3 class="row__title"><a href="painting.html?id=' + encodeURIComponent(p.id) + '">' + esc(tx(p.title)) + "</a></h3>" +
          '<p class="row__meta"><span dir="ltr">' + esc(catName(p.category)) + "</span>" +
            (p.size ? ' <span class="dot">·</span> ' + esc(tx(p.size)) : "") + "</p>" +
        "</div>" +
        '<div class="row__side">' +
          '<span class="row__price">' + (money(p.price) || esc(t("price.onRequest"))) +
            (p.price ? ' <span class="row__orig">' + esc(t("price.original")) + "</span>" : "") + "</span>" +
          '<a class="row__cta" href="painting.html?id=' + encodeURIComponent(p.id) + '">' + esc(t("cta.preview")) + " ←</a>" +
        "</div></li>";
    }).join("");
  }

  function articleDate(iso) {
    if (!iso) return "";
    var parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    var months = {
      ar: ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
      en: ["January","February","March","April","May","June","July","August","September","October","November","December"]
    };
    var m = months[LANG] || months.ar;
    var idx = parseInt(parts[1], 10) - 1;
    if (idx < 0 || idx > 11) return iso;
    return String(parseInt(parts[2], 10)) + " " + m[idx] + " " + parts[0];
  }

  function renderArticles() {
    var host = document.getElementById("articleList");
    if (!host) return;
    var list = (S.articles || []).slice().sort(function (x, y) {
      return String(y.date || "").localeCompare(String(x.date || ""));
    });
    host.innerHTML = list.map(function (a) {
      var isVideo = a.kind === "video";
      return '<article class="acard' + (isVideo ? " acard--video" : "") + '">' +
        '<a class="acard__link" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="acard__media">' +
            (a.image ? '<img src="' + esc(a.image) + '" alt="" loading="lazy" decoding="async">' : "") +
            (isVideo ? '<span class="acard__play" aria-hidden="true"><span>▶</span></span>' : "") +
          "</span>" +
          '<span class="acard__body">' +
            '<span class="acard__outlet" dir="auto">' + esc(tx(a.outlet)) + "</span>" +
            '<span class="acard__title" dir="auto">' + esc(tx(a.title)) + "</span>" +
            (a.summary ? '<span class="acard__sum" dir="auto">' + esc(tx(a.summary)) + "</span>" : "") +
            '<span class="acard__date" dir="auto">' + esc(articleDate(a.date)) + "</span>" +
          "</span>" +
        "</a></article>";
    }).join("");
  }

  function waLink() {
    for (var i = 0; i < S.contact.length; i++) {
      if (S.contact[i].id === "whatsapp") return S.contact[i].url;
    }
    return "https://wa.me/201141100365";
  }

  function renderCourses() {
    var host = document.getElementById("courseList");
    if (!host) return;
    var groups = (S.courses && S.courses.groups) || [];
    host.innerHTML = groups.map(function (g) {
      var rows = (g.rows || []).map(function (r) {
        return "<tr>" +
          '<td class="ctable__mat">' + esc(tx(r.material)) + "</td>" +
          '<td class="ctable__num">' + esc(String(r.price)) + "</td>" +
          '<td class="ctable__num">' + esc(String(r.sessions)) + "</td>" +
          "</tr>";
      }).join("");
      return '<article class="course" id="course-' + esc(g.id) + '">' +
        '<h3 class="course__title">' + esc(tx(g.title)) + "</h3>" +
        '<p class="course__meta">' + esc(tx(g.meta)) + "</p>" +
        '<div class="ctable__scroll"><table class="ctable">' +
          "<thead><tr>" +
            '<th class="ctable__mat">' + esc(t("courses.col.material")) + "</th>" +
            '<th class="ctable__num">' + esc(t("courses.col.price")) + "</th>" +
            '<th class="ctable__num">' + esc(t("courses.col.sessions")) + "</th>" +
          "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
        "</article>";
    }).join("");
  }

  function renderCoursesCta() {
    var host = document.getElementById("coursesCta");
    if (!host) return;
    host.href = waLink();
    host.innerHTML = iconSvg("whatsapp") + "<span>" + esc(t("courses.book")) + "</span>";
  }

  function renderContact() {
    var host = document.getElementById("contactList");
    if (!host) return;
    host.innerHTML = S.contact.map(function (c) {
      return '<li class="contact__item">' +
        '<a class="contact__link" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' +
          iconSvg(c.icon) +
          '<span class="contact__text"><span class="contact__label">' + esc(tx(c.label)) + "</span>" +
          (c.handle ? '<span class="contact__handle"><span dir="ltr">' + esc(c.handle) + "</span></span>" : "") +
          "</span></a></li>";
    }).join("");
  }

  function renderAbout() {
    var host = document.getElementById("aboutText");
    var img = document.getElementById("aboutImg");
    if (img) { img.src = CFG.portrait.image; img.alt = tx(CFG.portrait.alt); }
    if (!host) return;
    host.innerHTML = (S.about.paragraphs || []).map(function (p) {
      return "<p>" + esc(tx(p)) + "</p>";
    }).join("");
  }

  /* ---------- الشريط الاجتماعي العائم (الرئيسية فقط) ---------- */
  function renderSocialRail() {
    if (!document.getElementById("galleryGrid")) return;   // الرئيسية فقط
    if (document.querySelector(".social-rail")) return;
    var wanted = ["instagram", "facebook", "whatsapp"];
    var items = [];
    for (var w = 0; w < wanted.length; w++) {
      for (var i = 0; i < S.contact.length; i++) {
        if (S.contact[i].id === wanted[w]) { items.push(S.contact[i]); break; }
      }
    }
    if (!items.length) return;
    var nav = document.createElement("nav");
    nav.className = "social-rail";
    nav.setAttribute("aria-label", LANG === "ar" ? "حسابات مريم" : "Maryam's accounts");
    nav.innerHTML = items.map(function (c) {
      var label = tx(c.label);
      return '<a class="social-rail__link social-rail__link--' + esc(c.id) + '" href="' + esc(c.url) + '"' +
        ' target="_blank" rel="noopener noreferrer" aria-label="' + esc(label) + '" title="' + esc(label) + '">' +
        iconSvg(c.icon) + "</a>";
    }).join("");
    document.body.appendChild(nav);
  }

  /* الاسم بشكل توقيع: يصغّر الخط تلقائيًا لحد ما يملا الشريط من غير قص */


  function renderFooter() {
    var demo = document.getElementById("demoNote");
    if (demo) demo.hidden = !CFG.demoMode;
    var yr = document.getElementById("year");
    if (yr) yr.textContent = new Date().getFullYear();
  }

  /* ---------------- painting page ---------------- */
  function renderPainting() {
    var root = document.getElementById("paintingPage");
    if (!root) return;
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    var p = paintingById(id);
    var wantScene = params.get("scene");
    var activeScene = S.scenes[0].id;
    for (var si = 0; si < S.scenes.length; si++) {
      if (S.scenes[si].id === wantScene) activeScene = wantScene;
    }

    if (!p) {
      root.innerHTML = '<div class="wrap painting__missing"><h1>' + esc(t("painting.notFound")) + "</h1>" +
        '<p><a class="btn btn--ghost" href="index.html">' + esc(t("painting.back")) + "</a></p></div>";
      return;
    }

    document.title = tx(p.title) + " — " + tx(CFG.siteName);

    var tabs = S.scenes.map(function (s) {
      var on = s.id === activeScene;
      return '<button class="tab' + (on ? " is-active" : "") + '" type="button" role="tab" ' +
        'aria-selected="' + on + '" data-scene="' + esc(s.id) + '">' + esc(tx(s.label)) + "</button>";
    }).join("");

    var scenes = S.scenes.map(function (s) {
      var on = s.id === activeScene;
      return '<div class="scene scene--' + esc(s.id) + '" role="tabpanel" data-panel="' + esc(s.id) + '"' +
        (on ? "" : " hidden") + ' aria-label="' + esc(tx(s.label)) + '">' +
        sceneInner(s.id, p) +
        "</div>";
    }).join("");

    root.innerHTML =
      '<div class="wrap painting">' +
        '<a class="back" href="index.html#sec-prices"><span aria-hidden="true">→</span> ' + esc(t("painting.back")) + "</a>" +
        '<div class="painting__grid">' +
          '<div class="painting__viewer">' +
            '<div class="tabs" role="tablist" aria-label="' + esc(t("painting.preview")) + '">' + tabs + "</div>" +
            '<div class="stage">' + scenes + "</div>" +
            '<p class="stage__note">' + esc(t("painting.previewNote")) + "</p>" +
          "</div>" +
          '<div class="painting__info">' +
            '<p class="eyebrow"><span dir="ltr">' + esc(catName(p.category)) + "</span></p>" +
            '<h1 class="painting__title">' + esc(tx(p.title)) + "</h1>" +
            (p.description ? '<p class="painting__desc">' + esc(tx(p.description)) + "</p>" : "") +
            '<dl class="specs">' +
              (p.size ? '<div><dt>' + esc(t("painting.size")) + "</dt><dd>" + esc(tx(p.size)) + "</dd></div>" : "") +
              '<div><dt>' + esc(t("painting.price")) + "</dt><dd>" + (money(p.price) || esc(t("price.onRequest"))) +
                (p.price ? ' <span class="row__orig">' + esc(t("price.original")) + "</span>" : "") + "</dd></div>" +
              '<div><dt>' + esc(t("painting.song")) + "</dt><dd>" +
                (p.song && p.song.url
                  ? '<a href="' + esc(p.song.url) + '" target="_blank" rel="noopener noreferrer">' + esc(tx(p.song.title) || t("cta.song")) + " ↗</a>"
                  : esc(t("song.tbd"))) +
              "</dd></div>" +
            "</dl>" +
            '<div class="painting__actions">' +
              '<a class="btn btn--solid" href="' + esc(orderUrl(p)) + '" target="_blank" rel="noopener noreferrer">' +
                esc(t("painting.order")) + "</a>" +
              '<a class="btn btn--ghost" href="index.html#sec-contact">' + esc(t("contact.title")) + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
        morePaintings(p) +
      "</div>";

    setArtRatio(root);

    var tabHost = root.querySelector(".tabs");
    tabHost.addEventListener("click", function (e) {
      var b = e.target.closest("[data-scene]");
      if (!b) return;
      var sid = b.getAttribute("data-scene");
      root.querySelectorAll("[data-scene]").forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-active", on);
        x.setAttribute("aria-selected", on ? "true" : "false");
      });
      root.querySelectorAll("[data-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-panel") !== sid;
      });
    });
  }

  /* نسبة أبعاد الرسم: تضبط الإطار ومساحة الطباعة حتى لا يُقتطع الرسم ولا يُمطّ. */
  function setArtRatio(root) {
    var stage = root.querySelector(".stage");
    if (!stage) return;
    var img = stage.querySelector(".art");
    if (!img) return;
    var src = img.getAttribute("src");
    if (!src) return;
    var probe = new Image();
    probe.onload = function () {
      if (!probe.naturalWidth || !probe.naturalHeight) return;
      var ar = probe.naturalWidth / probe.naturalHeight;
      stage.style.setProperty("--art-ratio", probe.naturalWidth + " / " + probe.naturalHeight);
      /* شكل المعاينة يتبع اللوحة نفسها بدل ٤:٣ ثابت، عشان مفيش فراغ عريض حوالين الإطار */
      var clamped = Math.min(1.45, Math.max(0.74, ar));
      stage.style.aspectRatio = String(clamped);
      /* عرض المعاينة يتقلّص مع الطول المسموح، فالإطار يملأ المساحة بدل فراغ على الجناب */
      stage.style.maxWidth = "calc(78vh * " + clamped + ")";
    };
    probe.src = src;
  }

  function orderUrl(p) {
    var wa = null;
    for (var i = 0; i < S.contact.length; i++) if (S.contact[i].id === "whatsapp") wa = S.contact[i];
    if (!wa) return "#";
    var msg = LANG === "ar"
      ? "مرحبًا مريم، أنا مهتم بلوحة: " + tx(p.title)
      : "Hello Maryam, I'm interested in the painting: " + tx(p.title);
    return wa.url + (wa.url.indexOf("?") > -1 ? "&" : "?") + "text=" + encodeURIComponent(msg);
  }

  /* المناظر: نفس الصورة داخل إعداد مختلف. لا يُعدّل الرسم نفسه. */
  function sceneInner(id, p) {
    var art = artPic(p, "art", "(max-width: 620px) 88vw, 44vw", ' decoding="async"');
    var wrapArt = function (cls) { return '<div class="' + cls + '">' + art + "</div>"; };

    switch (id) {
      case "wall":
        return '<div class="wall-bg"></div><div class="frame">' + wrapArt("print") + "</div>" +
               '<div class="wall-floor"></div>';
      case "console":
        return '<div class="wall-bg"></div>' +
               '<div class="frame frame--lean">' + wrapArt("print") + "</div>" +
               '<div class="console"><span class="console__top"></span><span class="console__leg console__leg--l"></span><span class="console__leg console__leg--r"></span>' +
               '<span class="console__vase"></span></div>';
      case "bag":
        return '<div class="bag-bg"></div><div class="bag"><span class="bag__handle"></span>' +
               wrapArt("print print--soft") + "</div>";
      case "tshirt":
        return '<div class="shirt-bg"></div><div class="shirt">' + wrapArt("print print--soft") + "</div>";
      case "rug":
        return '<div class="floor-bg"></div><div class="rug"><span class="rug__fringe rug__fringe--t"></span>' +
               wrapArt("print print--soft") + '<span class="rug__fringe rug__fringe--b"></span></div>';
      case "sheet":
        return '<div class="bed-bg"></div><div class="bed"><div class="sheet"><span class="sheet__fold"></span>' +
               wrapArt("print print--soft") + "</div></div>";
      case "cushion":
        return '<div class="sofa-bg"></div><div class="cushion">' + wrapArt("print print--soft") + "</div>";
      default:
        return wrapArt("print");
    }
  }

  function morePaintings(p) {
    var others = listed().filter(function (x) { return x.id !== p.id; }).slice(0, 3);
    if (!others.length) return "";
    return '<section class="more"><h2 class="more__title">' + esc(t("painting.more")) + "</h2>" +
      '<div class="more__grid">' + others.map(function (o) {
        return '<a class="more__item" href="painting.html?id=' + encodeURIComponent(o.id) + '">' +
          artPic(o, "", "(max-width: 620px) 30vw, 15vw", ' loading="lazy" decoding="async"') +
          '<span class="more__name">' + esc(tx(o.title)) + "</span></a>";
      }).join("") + "</div></section>";
  }

  /* ---------------- ترندي: حركة وألوان ---------------- */
  var REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function splitCoverSign() {
    var el = document.getElementById("coverSign");
    if (!el || el.getAttribute("data-split")) return;
    var text = (el.textContent || "").trim();
    if (!text) return;
    el.setAttribute("data-split", "1");
    el.textContent = "";
    var line = document.createElement("span");
    line.setAttribute("dir", "ltr");
    line.style.unicodeBidi = "isolate";
    line.style.display = "inline-block";
    el.appendChild(line);
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var sp = document.createElement("span");
      sp.className = "ch";
      sp.textContent = ch === " " ? "\u00A0" : ch;
      if (!REDUCED) sp.style.animationDelay = (0.3 + i * 0.05).toFixed(2) + "s";
      line.appendChild(sp);
    }
  }

  function revealOnScroll() {
    var els = [].slice.call(document.querySelectorAll(".reveal"));
    if (!els.length) return;
    if (REDUCED || !("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    els.forEach(function (e) { io.observe(e); });
  }

  function markReveals() {
    var sel = ".section__head, .row, .course, .article, .contact__card, .more__item";
    [].slice.call(document.querySelectorAll(sel)).forEach(function (el) { el.classList.add("reveal"); });
  }

  function galleryRail() {
    var rail = document.getElementById("galleryGrid");
    if (!rail) return;
    var down = false, startX = 0, startLeft = 0;
    rail.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return;
      if (e.target.closest("a")) return;
      down = true; startX = e.clientX; startLeft = rail.scrollLeft;
      rail.classList.add("is-dragging");
    });
    rail.addEventListener("pointermove", function (e) {
      if (!down) return;
      rail.scrollLeft = startLeft - (e.clientX - startX);
    });
    var end = function () { down = false; rail.classList.remove("is-dragging"); };
    rail.addEventListener("pointerup", end);
    rail.addEventListener("pointerleave", end);
    rail.addEventListener("pointercancel", end);
    rail.addEventListener("click", function (e) {
      var link = e.target.closest(".card__link");
      if (!link || !window.matchMedia("(hover: none)").matches) return;
      var card = link.closest(".card");
      if (card && !card.classList.contains("is-open")) {
        e.preventDefault();
        card.classList.add("is-open");
      }
    });
  }

  function applyPalette(img, root) {
    try {
      var n = 40, c = document.createElement("canvas");
      c.width = n; c.height = n;
      var ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, n, n);
      var d = ctx.getImageData(0, 0, n, n).data;
      var r = 0, g = 0, b = 0, count = 0, best = null, bestScore = -1;
      for (var i = 0; i < d.length; i += 4) {
        var R = d[i], G = d[i + 1], B = d[i + 2];
        r += R; g += G; b += B; count++;
        var mx = Math.max(R, G, B), mn = Math.min(R, G, B);
        var score = (mx === 0 ? 0 : (mx - mn) / mx) * (mx / 255);
        if (score > bestScore) { bestScore = score; best = [R, G, B]; }
      }
      if (!count) return;
      r = Math.round(r / count); g = Math.round(g / count); b = Math.round(b / count);
      var tint = function (w) {
        return "rgb(" + [r, g, b].map(function (v) { return Math.round(v * w + 255 * (1 - w)); }).join(",") + ")";
      };
      var accent = best || [r, g, b];
      root.style.setProperty("--pal-bg", tint(0.16));
      root.style.setProperty("--pal-bg-dark", "rgb(" + [r, g, b].map(function (v) { return Math.round(v * 0.22); }).join(",") + ")");
      root.style.setProperty("--pal-accent", "rgb(" + accent.join(",") + ")");
      /* الأكسنت للتاب: نغمّقه لحد ما النص الأبيض يعدّي ٤.٥:١ */
      var acc = accent.slice();
      for (var t = 0; t < 30; t++) {
        var A = acc.map(function (v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
        if (0.2126 * A[0] + 0.7152 * A[1] + 0.0722 * A[2] <= 0.17) break;
        acc = acc.map(function (v) { return Math.round(v * 0.88); });
      }
      root.style.setProperty("--pal-accent-tab", "rgb(" + acc.join(",") + ")");
      /* تباين مضمون: لون الزر غامق بما يكفي لنص أبيض، ونص التاب حسب سطوع الأكسنت */
      var lum = function (c) {
        var a = c.map(function (v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
        return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
      };
      var btn = [r, g, b].map(function (v) { return Math.round(v * 0.72); });
      for (var k = 0; k < 26 && lum(btn) > 0.13; k++) { btn = btn.map(function (v) { return Math.round(v * 0.8); }); }
      root.style.setProperty("--pal-btn", "rgb(" + btn.join(",") + ")");
      root.style.setProperty("--pal-btn-ink", lum(btn) > 0.4 ? "#1a1714" : "#ffffff");
      root.style.setProperty("--pal-accent-ink", lum(accent) > 0.34 ? "#1a1714" : "#ffffff");
      root.style.setProperty("--pal-deep", tint(0.5));
    } catch (err) { /* الرسم مش قابل للقراءة — نسيب ألوان الموقع */ }
  }

  function paletteBoot() {
    var root = document.querySelector(".painting-page");
    if (!root) return;
    var id = "";
    try { id = new URLSearchParams(location.search).get("id") || ""; } catch (err) { id = ""; }
    var p = (S.paintings || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var probe = new Image();
    probe.onload = function () { applyPalette(probe, root); };
    probe.src = p.image;
  }

  /* ---------------- لوحة الأسبوع + الوضع الليلي ---------------- */
  function renderFeatured() {
    var host = document.getElementById("featuredTitle");
    if (!host) return;
    var list = listed();
    if (!list.length) return;
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 1);
    var week = Math.floor(((now - start) / 86400000 + start.getDay()) / 7);
    var p = list[week % list.length];
    var media = document.getElementById("featuredLink");
    var title = document.getElementById("featuredTitle");
    var song = document.getElementById("featuredSong");
    var cta = document.getElementById("featuredCta");
    var url = "painting.html?id=" + encodeURIComponent(p.id);
    if (media) media.innerHTML = artPic(p, "", "(max-width: 620px) 92vw, 44vw", ' decoding="async"');
    if (title) title.textContent = tx(p.title);
    if (song) song.textContent = p.song && p.song.title ? tx(p.song.title) : "";
    if (media) media.setAttribute("href", url);
    if (cta) cta.setAttribute("href", url);
  }

  function themeBoot() {
    var saved = null;
    try { saved = localStorage.getItem("maryam-theme"); } catch (e) { saved = null; }
    if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    var sync = function () {
      btn.setAttribute("aria-pressed", document.documentElement.getAttribute("data-theme") === "dark" ? "true" : "false");
    };
    sync();
    btn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      if (dark) document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", "dark");
      try { localStorage.setItem("maryam-theme", dark ? "light" : "dark"); } catch (e) {}
      sync();
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    themeBoot();
    applyLang();
    buildMenu();
    buildLangSwitch();
    renderBrand();
    renderCover();
    renderCategories();
    renderGallery();
    renderFeatured();
    renderPrices();
    renderArticles();
    renderCourses();
    renderCoursesCta();
    renderContact();
    renderSocialRail();
    splitCoverSign();
    galleryRail();
    paletteBoot();
    renderAbout();
    renderFooter();
    renderPainting();
    markReveals();
    document.documentElement.classList.add("js-reveal");
    revealOnScroll();
    applyFilter();

    var topbar = document.querySelector(".topbar");
    if (topbar) {
      var onScroll = function () {
        topbar.classList.toggle("is-scrolled", window.scrollY > 40);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
