/* =====================================================================
   SAKAI LOGISTICS — site.js
   共通ヘッダー / フッターの注入、ナビ制御、スクロール演出、
   カウンター、ヒーローのネットワークアニメーション等
   ===================================================================== */
(function () {
  "use strict";

  /* ----- サイト設定（ここを編集すれば全ページに反映されます） ----- */
  var SITE = {
    brand:   "SK COLD",
    brandJa: "株式会社エスケイコールド",
    tagline: "新鮮を、まっすぐ。",
    tel:     "029-841-3503",
    telHours:"受付時間 9:00–18:00",
    recruitTel: "090-2333-4968",
    fax:     "029-841-3539",
    address: "〒300-0871　茨城県土浦市荒川沖東3-16-5 501号",
    address2:"〒300-1312　茨城県稲敷郡河内町長竿1596（河内営業所）",
    mapUrl:  "https://maps.app.goo.gl/YMcvjf1yRXxZrGAg7",
    email:   "",
    copyright: "SK COLD Co., Ltd."
  };

  var PAGES = [
    { key: "home",       label: "ホーム",        href: "index.html" },
    { key: "philosophy", label: "理念・想い",     href: "philosophy.html" },
    { key: "company",    label: "会社情報",       href: "company.html" },
    { key: "service",    label: "事業内容",       href: "service.html" },
    { key: "recruit",    label: "採用情報",       href: "recruit.html" },
    { key: "faq",        label: "よくある質問",   href: "faq.html" },
    { key: "contact",    label: "お問い合わせ",   href: "contact.html" }
  ];

  /* ----- アイコン（インラインSVG） ----- */
  var I = {
    phone:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.9 9.8a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>',
    arrow:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevR:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    mail:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    pin:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    x:      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.5 22H1.4l8.1-9.3L.9 2h7.2l5 6.6L18.9 2Zm-1.2 18h1.7L6.4 3.8H4.6L17.7 20Z"/></svg>',
    ig:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    yt:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/></svg>'
  };

  function brandLogo() {
    return '<img class="brand__logo brand__logo--full" src="assets/img/logo-white.png" alt="株式会社エスケイコールド（SK COLD）" width="426" height="31">' +
           '<img class="brand__logo brand__logo--mark" src="assets/img/logo-mark-white.png" alt="SKC" width="100" height="31">';
  }

  function brandMark() {
    return '' +
      '<svg class="brand__mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="bm" x1="0" y1="0" x2="48" y2="48">' +
      '<stop offset="0" stop-color="#34d3ee"/><stop offset="0.55" stop-color="#3b82f6"/><stop offset="1" stop-color="#6366f1"/>' +
      '</linearGradient></defs>' +
      '<rect x="2" y="2" width="44" height="44" rx="13" fill="#0b1322" stroke="url(#bm)" stroke-width="1.5"/>' +
      '<path d="M13 30c3 0 4-12 7-12s4 12 7 12 4-9 8-9" stroke="url(#bm)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="35" cy="21" r="2.6" fill="#34d3ee"/>' +
      '</svg>';
  }

  /* ----- ヘッダー ----- */
  function buildHeader(current) {
    var navLinks = PAGES.map(function (p) {
      return '<a href="' + p.href + '"' + (p.key === current ? ' class="is-active"' : "") + '>' + p.label + "</a>";
    }).join("");

    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<div class="container">' +
        '<a class="brand" href="index.html" aria-label="株式会社エスケイコールド SK COLD">' +
          brandLogo() +
        "</a>" +
        '<nav class="nav" aria-label="メインナビゲーション">' + navLinks + "</nav>" +
        '<div class="header-cta">' +
          '<a class="header-tel" href="tel:' + SITE.tel.replace(/-/g, "") + '">' +
            I.phone + '<span class="header-tel__num"><b>' + SITE.tel + "</b><small>" + SITE.telHours + "</small></span></a>" +
          '<button class="nav-toggle" aria-label="メニュー" aria-expanded="false"><span></span></button>' +
        "</div>" +
      "</div>";

    var drawer = document.createElement("nav");
    drawer.className = "mobile-nav";
    drawer.innerHTML =
      PAGES.map(function (p) {
        return '<a href="' + p.href + '"' + (p.key === current ? ' class="is-active"' : "") + ">" + p.label + I.chevR + "</a>";
      }).join("") +
      '<div class="mobile-actions">' +
        '<a class="btn btn-primary btn-block" href="recruit.html">採用エントリー' + I.arrow + "</a>" +
        '<a class="btn btn-ghost btn-block" href="tel:' + SITE.tel.replace(/-/g, "") + '">' + I.phone + SITE.tel + "</a>" +
      "</div>";

    return { header: header, drawer: drawer };
  }

  /* ----- フッター ----- */
  function buildFooter() {
    var f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-col footer-about">' +
            '<a class="brand" href="index.html" style="margin-bottom:18px">' + brandLogo() + "</a>" +
            "<p>" + SITE.tagline + "<br>冷蔵・冷凍の温度を妥協しない。大手食品メーカーの信頼を、関東から東北まで運ぶ食品輸送の専門会社です。</p>" +
            '<p class="text-muted" style="font-size:.84rem">' + SITE.address + "</p>" +
          "</div>" +
          '<div class="footer-col"><h5>会社情報</h5>' +
            '<a href="company.html">会社概要</a>' +
            '<a href="philosophy.html">理念・安全への想い</a>' +
            '<a href="company.html#access">アクセス・拠点</a>' +
            '<a href="service.html">業務内容</a>' +
          "</div>" +
          '<div class="footer-col"><h5>採用情報</h5>' +
            '<a href="recruit.html">ドライバー募集</a>' +
            '<a href="recruit.html#salary">給与・待遇</a>' +
            '<a href="recruit.html#requirements">募集要項</a>' +
            '<a href="faq.html">よくある質問</a>' +
          "</div>" +
          '<div class="footer-col"><h5>お問い合わせ</h5>' +
            '<a href="tel:' + SITE.tel.replace(/-/g, "") + '">' + I.phone + " " + SITE.tel + "（代表）</a>" +
            '<a href="tel:' + SITE.recruitTel.replace(/-/g, "") + '">' + I.phone + " " + SITE.recruitTel + "（採用）</a>" +
            '<a href="contact.html">' + I.mail + " お問い合わせフォーム</a>" +
            '<a href="' + SITE.mapUrl + '" target="_blank" rel="noopener">' + I.pin + " 地図を見る</a>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>© <span id=\"y\"></span> " + SITE.copyright + " All Rights Reserved.</span>" +
          '<span class="text-muted">茨城県土浦市｜冷蔵・冷凍食品のセンター配送・スポット便</span>' +
        "</div>" +
      "</div>";
    return f;
  }

  /* ----- マウント ----- */
  function mount() {
    var body = document.body;
    var current = body.getAttribute("data-page") || "";

    var built = buildHeader(current);
    var headerSlot = document.getElementById("site-header");
    if (headerSlot) { headerSlot.replaceWith(built.header); } else { body.insertBefore(built.header, body.firstChild); }
    body.insertBefore(built.drawer, built.header.nextSibling);

    var footerSlot = document.getElementById("site-footer");
    var footer = buildFooter();
    if (footerSlot) { footerSlot.replaceWith(footer); } else { body.appendChild(footer); }

    var y = document.getElementById("y");
    if (y) { y.textContent = "2026"; }

    initHeaderScroll(built.header);
    initNavToggle();
    initReveal();
    initCounters();
    initBars();
    initCardGlow();
    initAccordion();
    initHeroCanvas();

    document.documentElement.style.scrollPaddingTop = "90px";
    SITE_READY();
  }

  /* ----- ヘッダーのスクロール状態 ----- */
  function initHeaderScroll(header) {
    var on = false;
    function upd() {
      var s = window.scrollY > 24;
      if (s !== on) { on = s; header.classList.toggle("is-scrolled", s); }
    }
    upd();
    window.addEventListener("scroll", upd, { passive: true });
  }

  /* ----- モバイルメニュー ----- */
  function initNavToggle() {
    var btn = document.querySelector(".nav-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    document.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ----- スクロールリビール ----- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach(function (e) { e.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ----- 数字カウントアップ ----- */
  function initCounters() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        animateCount(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = (el.getAttribute("data-dec") | 0);
    var dur = 1500, start = null;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      var plain = el.hasAttribute("data-plain");
      el.textContent = dec ? val.toFixed(dec) : (plain ? Math.round(val) : Math.round(val).toLocaleString("ja-JP"));
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = dec ? target.toFixed(dec) : (plain ? target : target.toLocaleString("ja-JP"));
    }
    requestAnimationFrame(frame);
  }

  /* ----- バー（割合）アニメ ----- */
  function initBars() {
    var bars = document.querySelectorAll(".bar");
    if (!bars.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    bars.forEach(function (b) { io.observe(b); });
  }

  /* ----- カードのカーソル追従グロー ----- */
  function initCardGlow() {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ----- アコーディオン（FAQページ） ----- */
  function initAccordion() {
    document.querySelectorAll(".acc-q").forEach(function (q) {
      q.addEventListener("click", function () {
        var item = q.closest(".acc-item");
        var a = item.querySelector(".acc-a");
        var open = item.classList.toggle("is-open");
        a.style.maxHeight = open ? a.scrollHeight + "px" : 0;
      });
    });
  }

  /* ----- ヒーロー：物流ネットワークの粒子アニメーション ----- */
  function initHeroCanvas() {
    var canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var ctx = canvas.getContext("2d");
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, nodes = [], packets = [], raf = null, visible = true;

    function resize() {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * DPR; canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
    }
    function build() {
      var count = Math.max(26, Math.min(64, Math.round((w * h) / 26000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.6 + 0.7
        });
      }
      packets = [];
    }
    var LINK = 132;
    function step() {
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, dx, dy, d;
      // links
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            var o = (1 - d / LINK) * 0.5;
            ctx.strokeStyle = "rgba(90,170,235," + o.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            // occasionally launch a packet along this link
            if (Math.random() < 0.0009 && packets.length < 26) {
              packets.push({ ax: a.x, ay: a.y, bx: b.x, by: b.y, t: 0, sp: 0.012 + Math.random() * 0.02 });
            }
          }
        }
      }
      // nodes
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(150,205,245,0.55)"; ctx.fill();
      }
      // packets (moving freight along routes)
      for (i = packets.length - 1; i >= 0; i--) {
        var p = packets[i]; p.t += p.sp;
        if (p.t >= 1) { packets.splice(i, 1); continue; }
        var px = p.ax + (p.bx - p.ax) * p.t, py = p.ay + (p.by - p.ay) * p.t;
        var g = ctx.createRadialGradient(px, py, 0, px, py, 7);
        g.addColorStop(0, "rgba(120,235,255,0.95)"); g.addColorStop(1, "rgba(120,235,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(190,245,255,1)"; ctx.beginPath(); ctx.arc(px, py, 1.8, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(step);
    }
    function play() { if (!raf && visible) step(); }
    function pause() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    resize();
    play();
    window.addEventListener("resize", debounce(resize, 200));
    document.addEventListener("visibilitychange", function () {
      visible = !document.hidden; if (visible) play(); else pause();
    });
    // pause when hero scrolled away
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) {
        visible = e[0].isIntersecting; if (visible) play(); else pause();
      }, { threshold: 0 }).observe(canvas);
    }
  }

  function debounce(fn, ms) {
    var t; return function () { clearTimeout(t); var a = arguments, c = this; t = setTimeout(function () { fn.apply(c, a); }, ms); };
  }

  /* 他スクリプト（chatbot）へ設定共有 */
  window.SAKAI_SITE = SITE;
  window.SAKAI_PAGES = PAGES;
  function SITE_READY() {
    document.dispatchEvent(new CustomEvent("site:ready", { detail: { site: SITE, pages: PAGES } }));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
