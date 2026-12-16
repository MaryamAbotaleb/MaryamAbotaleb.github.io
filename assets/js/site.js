/* =====================================================================
   مريم أبوطالب — site.js
   يقرأ window.SITE (data.js) ويبني الأقسام. لا مكتبات خارجية.
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var CFG = S.config;
  var LANG = pickLang();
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
    if (!host || CFG.langs.length < 2) return;
    host.innerHTML = CFG.langs.map(function (l) {
      return '<button class="langbtn' + (l === LANG ? " is-active" : "") + '" data-lang="' + l + '">' +
        (l === "ar" ? "ع" : "EN") + "</button>";
    }).join("");
    host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]");
      if (!b) return;
      LANG = b.getAttribute("data-lang");
      try { localStorage.setItem("maryam-lang", LANG); } catch (err) {}
      location.search = "?lang=" + LANG;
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

  function renderGallery() {
    var host = document.getElementById("galleryGrid");
    if (!host) return;
    host.innerHTML = listed().map(function (p) {
      return '<article class="card" data-cat="' + esc(p.category) + '">' +
        '<a class="card__media" href="painting.html?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(tx(p.title)) + '">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(tx(p.title)) + '" loading="lazy" decoding="async">' +
        "</a>" +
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
          '<img src="' + esc(p.image) + '" alt="' + esc(tx(p.title)) + '" loading="lazy" decoding="async">' +
        "</a>" +
        '<div class="row__main">' +
          '<h3 class="row__title"><a href="painting.html?id=' + encodeURIComponent(p.id) + '">' + esc(tx(p.title)) + "</a></h3>" +
          '<p class="row__meta"><span dir="ltr">' + esc(catName(p.category)) + "</span>" +
            (p.size ? ' <span class="dot">·</span> ' + esc(p.size) : "") + "</p>" +
        "</div>" +
        '<div class="row__side">' +
          '<span class="row__price">' + (money(p.price) || esc(t("price.onRequest"))) + "</span>" +
          '<a class="row__cta" href="painting.html?id=' + encodeURIComponent(p.id) + '">' + esc(t("cta.preview")) + " ←</a>" +
        "</div></li>";
    }).join("");
  }

  function renderArticles() {
    var host = document.getElementById("articleList");
    if (!host) return;
    host.innerHTML = S.articles.map(function (a) {
      return '<li class="article">' +
        '<a class="article__link" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="article__title">' + esc(tx(a.title)) + "</span>" +
          '<span class="article__meta">' + esc(tx(a.outlet)) + (a.date ? " · " + esc(a.date) : "") + "</span>" +
          '<span class="article__arrow" aria-hidden="true">↗</span>' +
        "</a></li>";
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

  function renderWhatsappFab() {
    if (document.querySelector(".wa-fab")) return;
    var a = document.createElement("a");
    a.className = "wa-fab";
    a.href = waLink();
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", t("wa.fab"));
    a.setAttribute("title", t("wa.fab"));
    a.innerHTML = iconSvg("whatsapp");
    document.body.appendChild(a);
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
              (p.size ? '<div><dt>' + esc(t("painting.size")) + "</dt><dd>" + esc(p.size) + "</dd></div>" : "") +
              '<div><dt>' + esc(t("painting.price")) + "</dt><dd>" + (money(p.price) || esc(t("price.onRequest"))) + "</dd></div>" +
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
      stage.style.setProperty("--art-ratio", probe.naturalWidth + " / " + probe.naturalHeight);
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
    var art = '<img class="art" src="' + esc(p.image) + '" alt="' + esc(tx(p.title)) + '" decoding="async">';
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
          '<img src="' + esc(o.image) + '" alt="' + esc(tx(o.title)) + '" loading="lazy" decoding="async">' +
          '<span class="more__name">' + esc(tx(o.title)) + "</span></a>";
      }).join("") + "</div></section>";
  }

  /* ---------------- boot ---------------- */
  function boot() {
    applyLang();
    buildMenu();
    buildLangSwitch();
    renderBrand();
    renderCover();
    renderCategories();
    renderGallery();
    renderPrices();
    renderArticles();
    renderCourses();
    renderCoursesCta();
    renderWhatsappFab();
    renderContact();
    renderSocialRail();
    renderAbout();
    renderFooter();
    renderPainting();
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
