/* =====================================================================
   SAKAI LOGISTICS — faq-page.js
   よくある質問ページ：FAQ_DATA からアコーディオンを生成
   （検索 + カテゴリ絞り込み）
   ===================================================================== */
(function () {
  "use strict";
  var DATA = window.FAQ_DATA || [];
  var CATS = window.FAQ_CATS || {};
  var app = document.getElementById("faq-app");
  if (!app) return;

  var ICN = {
    building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 21v-4h4v4"/></svg>',
    bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.7.7-1 1.2-1 2.5H9c0-1.3-.3-1.8-1-2.5A6 6 0 0 1 12 3Z"/></svg>',
    truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    clipboard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v1H9z"/></svg>',
    yen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4l4 6 4-6M12 10v10M8 14h8M8 17h8"/></svg>',
    gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11"/></svg>',
    idcard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8" cy="11" r="2"/><path d="M14 10h4M14 13h3"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    route:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></svg>',
    shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8l9 5 9-5ZM3 8v8l9 5 9-5V8M12 13v8"/></svg>',
    snow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19M12 5l2.5 2M12 5 9.5 7M12 19l2.5-2M12 19l-2.5-2M5 12l2-2.5M5 12l2 2.5M19 12l-2-2.5M19 12l-2 2.5"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };
  function ic(n){ return ICN[n] || ICN.clipboard; }
  function esc(s){ return (s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function norm(s){ return (s||"").normalize("NFKC").toLowerCase(); }

  var order = ["company","philosophy","service","recruit","salary","hours","welfare","license","work","safety","shipping","contact"];
  var cats = order.filter(function(k){ return DATA.some(function(d){return d.cat===k;}); });

  var state = { cat: "all", q: "" };

  // ---- フィルタUI ----
  var filterWrap = document.getElementById("faq-filter");
  var searchInput = document.getElementById("faq-search");
  var countEl = document.getElementById("faq-count");

  function buildFilters(){
    var chips = ['<button class="chat-chip" data-cat="all"><span>すべて</span></button>'];
    cats.forEach(function(k){
      var meta = CATS[k] || {label:k, icon:"clipboard"};
      chips.push('<button class="chat-chip" data-cat="'+k+'">'+ic(meta.icon)+'<span>'+esc(meta.label)+'</span></button>');
    });
    filterWrap.innerHTML = chips.join("");
    filterWrap.querySelectorAll("[data-cat]").forEach(function(b){
      b.addEventListener("click", function(){
        state.cat = b.getAttribute("data-cat");
        filterWrap.querySelectorAll("[data-cat]").forEach(function(x){ x.classList.toggle("is-active-chip", x===b); });
        render();
      });
    });
    filterWrap.querySelector('[data-cat="all"]').classList.add("is-active-chip");
  }

  function matches(d){
    if (state.cat !== "all" && d.cat !== state.cat) return false;
    if (state.q){
      var hay = norm(d.q + " " + d.a + " " + (d.k||[]).join(" "));
      if (hay.indexOf(norm(state.q)) === -1) return false;
    }
    return true;
  }

  function render(){
    var html = "", total = 0;
    cats.forEach(function(k){
      var items = DATA.filter(function(d){ return d.cat===k && matches(d); });
      if (!items.length) return;
      total += items.length;
      var meta = CATS[k] || {label:k, icon:"clipboard"};
      html += '<div class="faq-group reveal">';
      html += '<div class="faq-group__head"><span class="icon-tile" style="width:44px;height:44px">'+ic(meta.icon)+'</span><h3>'+esc(meta.label)+'</h3><span class="faq-group__count">'+items.length+'件</span></div>';
      html += '<div class="accordion">';
      items.forEach(function(d){
        html += '<div class="acc-item"><button class="acc-q"><span class="q-mark">Q</span><span>'+esc(d.q)+'</span><span class="acc-ico"></span></button>'+
                '<div class="acc-a"><div class="acc-a__inner">'+esc(d.a)+'</div></div></div>';
      });
      html += '</div></div>';
    });
    if (!total){
      html = '<div class="card tac" style="padding:48px"><p class="text-soft">該当する質問が見つかりませんでした。</p><p class="text-muted mt-1" style="font-size:.86rem">キーワードを変えるか、チャットボットでお気軽にご質問ください。</p></div>';
    }
    app.innerHTML = html;
    if (countEl) countEl.textContent = total;
    bindAccordion();
    // reveal
    app.querySelectorAll(".reveal").forEach(function(e){ e.classList.add("is-visible"); });
  }

  function bindAccordion(){
    app.querySelectorAll(".acc-q").forEach(function(q){
      q.addEventListener("click", function(){
        var item = q.closest(".acc-item");
        var a = item.querySelector(".acc-a");
        var open = item.classList.toggle("is-open");
        a.style.maxHeight = open ? a.scrollHeight + "px" : 0;
      });
    });
  }

  if (searchInput){
    searchInput.addEventListener("input", function(){ state.q = searchInput.value.trim(); render(); });
  }

  buildFilters();
  render();
})();
