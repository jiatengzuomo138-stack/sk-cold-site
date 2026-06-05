/* =====================================================================
   SAKAI LOGISTICS — chatbot.js
   よくある質問チャットボット
   - メニューバー（ページ遷移 / カテゴリ質問一覧）
   - 200項目超のFAQをキーワードマッチで応答
   依存: assets/data/faq.js （window.FAQ_DATA / FAQ_MENU / FAQ_CATS）
   ===================================================================== */
(function () {
  "use strict";

  var DATA = window.FAQ_DATA || [];
  var MENU = window.FAQ_MENU || [];
  var CATS = window.FAQ_CATS || {};

  /* ----- アイコン ----- */
  var IC = {
    chat:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    close:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    min:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 12h12"/></svg>',
    refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>',
    send:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg>',
    bot:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3.5"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none"/><path d="M2 13v2M22 13v2"/></svg>',
    user:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    arrow:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    list:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 21v-4h4v4"/></svg>',
    bulb:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.7.7-1 1.2-1 2.5H9c0-1.3-.3-1.8-1-2.5A6 6 0 0 1 12 3Z"/></svg>',
    truck:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v1H9z"/><path d="M9 11h6M9 15h4"/></svg>',
    yen:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4l4 6 4-6M12 10v10M8 14h8M8 17h8"/></svg>',
    gift:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11M12 9S10 3 7.5 4.5 9 9 12 9Zm0 0s2-6 4.5-4.5S15 9 12 9Z"/></svg>',
    idcard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8" cy="11" r="2"/><path d="M5.5 16a2.7 2.7 0 0 1 5 0M14 10h4M14 13h3"/></svg>',
    clock:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    route:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    box:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8l9 5 9-5ZM3 8v8l9 5 9-5V8M12 13v8"/></svg>',
    snow:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19M12 5l2.5 2M12 5 9.5 7M12 19l2.5-2M12 19l-2.5-2M5 12l2-2.5M5 12l2 2.5M19 12l-2-2.5M19 12l-2 2.5"/></svg>',
    mail:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>'
  };
  function icon(name) { return IC[name] || IC.list; }

  /* ----- DOM参照 ----- */
  var els = {};
  var greeted = false;

  function build() {
    var root = document.getElementById("chat-root") || document.body;

    var launcher = document.createElement("button");
    launcher.className = "chat-launcher";
    launcher.setAttribute("aria-label", "よくある質問チャットを開く");
    launcher.innerHTML =
      '<span class="chat-launcher__open">' + IC.chat + "</span>" +
      '<span class="chat-launcher__close">' + IC.close + "</span>" +
      '<span class="chat-launcher__badge">?</span>';

    var win = document.createElement("section");
    win.className = "chat-window";
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", "よくある質問チャットボット");
    win.innerHTML =
      '<div class="chat-head">' +
        '<div class="chat-head__row">' +
          '<div class="chat-bot-avatar">' + IC.bot + "</div>" +
          '<div class="chat-head__title"><b>サカイ・サポート</b>' +
            "<span><i></i>オンライン・自動応答</span></div>" +
          '<div class="chat-head__btns">' +
            '<button class="chat-restart" aria-label="最初に戻る" title="最初に戻る">' + IC.refresh + "</button>" +
            '<button class="chat-close-btn" aria-label="閉じる" title="閉じる">' + IC.min + "</button>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="chat-menubar" id="chat-menubar"></div>' +
      '<div class="chat-body" id="chat-body"></div>' +
      '<div class="chat-input-wrap">' +
        '<div class="chat-input-row">' +
          '<textarea class="chat-input" id="chat-input" rows="1" placeholder="ご質問を入力してください（例：未経験でも大丈夫？）"></textarea>' +
          '<button class="chat-send" id="chat-send" aria-label="送信" disabled>' + IC.send + "</button>" +
        "</div>" +
        '<p class="chat-foot">よくある質問に自動でお答えします。詳しくは<a href="contact.html">お問い合わせ</a>へ。</p>' +
      "</div>";

    root.appendChild(launcher);
    root.appendChild(win);

    els.launcher = launcher;
    els.win = win;
    els.body = win.querySelector("#chat-body");
    els.menubar = win.querySelector("#chat-menubar");
    els.input = win.querySelector("#chat-input");
    els.send = win.querySelector("#chat-send");

    buildMenubar();
    bindEvents();
  }

  function buildMenubar() {
    els.menubar.innerHTML = MENU.map(function (m) {
      return '<button class="chat-chip ' + (m.type === "page" ? "is-page" : "") + '" data-key="' + m.key + '">' +
        icon(m.icon) + "<span>" + m.label + "</span></button>";
    }).join("");
    els.menubar.querySelectorAll(".chat-chip").forEach(function (btn) {
      btn.addEventListener("click", function () { onMenu(btn.getAttribute("data-key")); });
    });
  }

  function bindEvents() {
    els.launcher.addEventListener("click", toggle);
    els.win.querySelector(".chat-close-btn").addEventListener("click", close);
    els.win.querySelector(".chat-restart").addEventListener("click", function () {
      els.body.innerHTML = ""; greeted = false; greet();
    });

    els.input.addEventListener("input", function () {
      els.send.disabled = !els.input.value.trim();
      els.input.style.height = "auto";
      els.input.style.height = Math.min(els.input.scrollHeight, 110) + "px";
    });
    els.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); }
    });
    els.send.addEventListener("click", submit);
  }

  /* ----- 開閉 ----- */
  function toggle() { document.body.classList.contains("chat-open") ? close() : open(); }
  function open() {
    document.body.classList.add("chat-open");
    if (!greeted) greet();
    setTimeout(function () { els.input && els.input.focus(); }, 360);
  }
  function close() { document.body.classList.remove("chat-open"); }

  /* ----- メッセージ描画 ----- */
  function scrollDown() { els.body.scrollTop = els.body.scrollHeight; }

  function rowBot(html) {
    var row = document.createElement("div");
    row.className = "chat-row is-bot";
    row.innerHTML = '<div class="chat-row__avatar">' + IC.bot + "</div><div class=\"chat-bubble\">" + html + "</div>";
    els.body.appendChild(row); scrollDown(); return row;
  }
  function rowUser(text) {
    var row = document.createElement("div");
    row.className = "chat-row is-user";
    row.innerHTML = '<div class="chat-row__avatar">' + IC.user + "</div><div class=\"chat-bubble\">" + esc(text) + "</div>";
    els.body.appendChild(row); scrollDown();
  }
  function typing() {
    var row = document.createElement("div");
    row.className = "chat-row is-bot chat-typing-row";
    row.innerHTML = '<div class="chat-row__avatar">' + IC.bot + '</div><div class="chat-bubble chat-typing"><i></i><i></i><i></i></div>';
    els.body.appendChild(row); scrollDown(); return row;
  }
  /* quick replies: items = [{label, kind:'q'|'nav', data}] */
  function quick(items, opts) {
    opts = opts || {};
    if (opts.label) {
      var lab = document.createElement("div");
      lab.className = "chat-section-label"; lab.textContent = opts.label;
      els.body.appendChild(lab);
    }
    var wrap = document.createElement("div");
    wrap.className = "chat-quick" + (opts.full ? " is-full" : "");
    items.forEach(function (it) {
      var b = document.createElement("button");
      if (it.kind === "nav") b.className = "is-nav";
      b.innerHTML = (it.kind === "nav" ? "" : "") + esc(it.label);
      b.addEventListener("click", it.onClick);
      wrap.appendChild(b);
    });
    els.body.appendChild(wrap); scrollDown(); return wrap;
  }

  /* 自然な間を作る非同期応答 */
  function botSay(html, after, delay) {
    var t = typing();
    setTimeout(function () {
      t.remove(); rowBot(html);
      if (after) after();
    }, delay || 520);
  }

  /* ----- データ utility ----- */
  function byCat(cat) { return DATA.filter(function (d) { return d.cat === cat; }); }
  function byId(id) { for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return DATA[i]; return null; }
  function pageHref(p) {
    var map = { company: "company.html", philosophy: "philosophy.html", service: "service.html",
      recruit: "recruit.html", contact: "contact.html", faq: "faq.html", access: "company.html#access" };
    return map[p] || "";
  }
  function pageLabel(p) {
    var map = { company: "会社概要", philosophy: "理念・想い", service: "事業内容",
      recruit: "採用情報", contact: "お問い合わせ", faq: "よくある質問", access: "アクセス" };
    return map[p] || "詳細ページ";
  }

  /* ----- あいさつ ----- */
  function greet() {
    greeted = true;
    rowBot("こんにちは！<b>サカイ・サポート</b>です🚚<br>当社へのご質問に自動でお答えします。<br>上の<b>メニュー</b>から選ぶか、下の入力欄に知りたいことを入力してください。");
    // 人気の質問
    var picks = [
      byCat("recruit").find(function (d) { return /未経験/.test(d.q); }),
      byCat("salary").find(function (d) { return /月給|年収|給与|給料/.test(d.q); }),
      byCat("hours").find(function (d) { return /休日|休み/.test(d.q); }),
      byCat("license").find(function (d) { return /免許|未経験/.test(d.q); }),
      byCat("service").find(function (d) { return /冷凍|冷蔵|温度|センター/.test(d.q); }),
      byCat("shipping").find(function (d) { return /スポット|依頼|エリア/.test(d.q); })
    ].filter(Boolean);
    setTimeout(function () {
      quick(picks.map(function (d) { return { label: d.q, onClick: function () { pickQuestion(d); } }; }),
        { label: "よくある質問", full: true });
      quick([
        { label: "📋 カテゴリ一覧から探す", onClick: showCategories },
        { label: "✉️ 担当者に問い合わせる", kind: "nav", onClick: function () { go("contact"); } }
      ], { full: true });
    }, 250);
  }

  /* ----- メニュー操作 ----- */
  function onMenu(key) {
    var m = MENU.filter(function (x) { return x.key === key; })[0];
    if (!m) return;
    if (m.type === "page") {
      rowUser(m.label);
      navTo(m.href, m.label);
    } else {
      rowUser(m.label);
      openCategory(m.key);
    }
  }

  function navTo(href, label) {
    botSay("「" + esc(label) + "」のページへご案内します。<br>画面が切り替わらない場合は<a href=\"" + href + "\">こちら</a>をタップしてください。", function () {
      setTimeout(function () { window.location.href = href; }, 650);
    }, 420);
  }
  function go(pageKey) { var h = pageHref(pageKey); navTo(h, pageLabel(pageKey)); }

  /* カテゴリの質問一覧 */
  function openCategory(cat, start) {
    start = start || 0;
    var items = byCat(cat);
    var meta = CATS[cat] || { label: cat };
    if (start === 0) {
      botSay("「<b>" + esc(meta.label) + "</b>」に関するよくある質問です。気になる項目をお選びください。", function () {
        renderQuestionList(cat, items, 0);
      });
    } else {
      renderQuestionList(cat, items, start);
    }
  }
  function renderQuestionList(cat, items, start) {
    var PAGE = 8;
    var slice = items.slice(start, start + PAGE);
    var qitems = slice.map(function (d) { return { label: d.q, onClick: function () { pickQuestion(d); } }; });
    quick(qitems, { full: true });
    var extra = [];
    if (start + PAGE < items.length) {
      extra.push({ label: "▼ 他の質問を見る（残り" + (items.length - start - PAGE) + "件）", onClick: function () { openCategory(cat, start + PAGE); } });
    }
    extra.push({ label: "📋 別のカテゴリを見る", onClick: showCategories });
    quick(extra, { full: true });
  }

  /* 全カテゴリ一覧 */
  function showCategories() {
    botSay("カテゴリからお探しいただけます。ご覧になりたいカテゴリをお選びください。", function () {
      var items = MENU.map(function (m) {
        return {
          label: m.label,
          kind: m.type === "page" ? "nav" : "q",
          onClick: function () { onMenu(m.key); }
        };
      });
      quick(items, { full: true });
    });
  }

  /* 質問が選ばれた → 回答 */
  function pickQuestion(d) {
    rowUser(d.q);
    answer(d);
  }

  function answer(d) {
    var html = esc(d.a);
    botSay(html, function () {
      // 関連ページ導線
      if (d.page && pageHref(d.page)) {
        quick([{ label: "▶ " + pageLabel(d.page) + "ページを見る", kind: "nav", onClick: function () { go(d.page); } }], { full: true });
      }
      // 同カテゴリの関連質問
      var related = byCat(d.cat).filter(function (x) { return x.id !== d.id; }).slice(0, 3);
      if (related.length) {
        quick(related.map(function (r) { return { label: r.q, onClick: function () { pickQuestion(r); } }; }),
          { label: "関連する質問", full: true });
      }
      quick([
        { label: "📋 カテゴリ一覧", onClick: showCategories },
        { label: "✉️ 問い合わせる", kind: "nav", onClick: function () { go("contact"); } }
      ], { full: true });
    });
  }

  /* ----- 入力送信 + マッチング ----- */
  function submit() {
    var text = els.input.value.trim();
    if (!text) return;
    els.input.value = ""; els.input.style.height = "auto"; els.send.disabled = true;
    rowUser(text);
    handle(text);
  }

  function handle(text) {
    var ranked = rank(text);
    if (ranked.length && ranked[0].score >= 2.4) {
      var best = ranked[0].item;
      botSay(esc(best.a), function () {
        if (best.page && pageHref(best.page)) {
          quick([{ label: "▶ " + pageLabel(best.page) + "ページを見る", kind: "nav", onClick: function () { go(best.page); } }], { full: true });
        }
        var others = ranked.slice(1, 4).filter(function (r) { return r.score >= 1.2; }).map(function (r) { return r.item; });
        if (others.length) {
          quick(others.map(function (o) { return { label: o.q, onClick: function () { pickQuestion(o); } }; }),
            { label: "こちらもよく見られています", full: true });
        }
        quick([
          { label: "📋 カテゴリ一覧", onClick: showCategories },
          { label: "✉️ 問い合わせる", kind: "nav", onClick: function () { go("contact"); } }
        ], { full: true });
      });
    } else {
      // 候補提示 or フォールバック
      var sugg = ranked.slice(0, 4).filter(function (r) { return r.score >= 1.0; }).map(function (r) { return r.item; });
      if (sugg.length) {
        botSay("ご質問に近いと思われる項目です。当てはまるものをお選びください。", function () {
          quick(sugg.map(function (s) { return { label: s.q, onClick: function () { pickQuestion(s); } }; }), { full: true });
          quick([{ label: "📋 カテゴリ一覧から探す", onClick: showCategories },
                 { label: "✉️ 直接問い合わせる", kind: "nav", onClick: function () { go("contact"); } }], { full: true });
        });
      } else {
        botSay("申し訳ございません、その内容は自動回答のデータに見つかりませんでした。<br>下のカテゴリからお探しいただくか、担当者へお問い合わせください。", function () {
          showCategories();
          quick([{ label: "✉️ 担当者に問い合わせる", kind: "nav", onClick: function () { go("contact"); } }], { full: true });
        });
      }
    }
  }

  /* スコアリング（キーワード + 2-gram重なり） */
  function norm(s) {
    return (s || "").normalize("NFKC").toLowerCase()
      .replace(/[\s、。，．・,.!?！？「」『』（）()【】\[\]\-—–~〜:：;；/／\\｜|"'`]/g, "");
  }
  function bigrams(s) {
    var out = []; for (var i = 0; i < s.length - 1; i++) out.push(s.substr(i, 2)); return out;
  }
  function rank(text) {
    var qn = norm(text);
    if (!qn) return [];
    var qb = bigrams(qn);
    var res = DATA.map(function (d) {
      var sc = 0, i;
      // keywords
      for (i = 0; i < d.k.length; i++) {
        var kn = norm(d.k[i]);
        if (!kn) continue;
        if (qn.indexOf(kn) !== -1) sc += 2 + Math.min(kn.length, 5) * 0.55;
        else if (kn.length >= 2 && qn.length >= 2 && kn.indexOf(qn) !== -1) sc += 1.1;
      }
      // question text
      var qq = norm(d.q);
      if (qq.indexOf(qn) !== -1 && qn.length >= 3) sc += 2.2;
      var ib = bigrams(qq), shared = 0, seen = {};
      for (i = 0; i < qb.length; i++) { if (ib.indexOf(qb[i]) !== -1 && !seen[qb[i]]) { shared++; seen[qb[i]] = 1; } }
      sc += Math.min(shared * 0.45, 3.5);
      return { item: d, score: sc };
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return res;
  }

  function esc(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* ----- init ----- */
  function init() {
    if (!DATA.length) { /* faq.js 未読込でも起動はする */ }
    build();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
