/* Menu15 Community: Home Cookin', Meet the Team, Reading Room, Pet Life. Content comes from community-data.js in this folder. */
(function () {
  "use strict";

  var root = document.getElementById("menu15-community");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "true";

  var BASE = (document.currentScript && document.currentScript.src || "https://sixcrd-widgets.pages.dev/menu15/community.js").replace(/community\.js.*$/, "");
  var FONTS = "https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@700;800&display=swap";
  var CARD_URL = "https://go.menu15.com/lasvegas";
  var PAGE_SIZE = 8;

  var SECTIONS = [
    { id: "recipes", name: "Home Cookin'", icon: "pot", noun: ["recipe", "recipes"],
      intro: "Real recipes from Las Vegas kitchens, shared by your neighbors.",
      placeholder: "Search recipes, ingredients or cooks",
      filters: ["All", "Breakfast", "Lunch", "Dinner", "Snacks & Sweets"] },
    { id: "team", name: "Meet the Team", icon: "team", noun: ["profile", "profiles"],
      intro: "Get to know the people who make your favorite local businesses feel like home.",
      placeholder: "Search people or businesses" },
    { id: "reading", name: "Reading Room", icon: "book", noun: ["story", "stories"],
      intro: "Books by local authors, original short stories and writing from your neighbors.",
      placeholder: "Search titles, authors or stories" },
    { id: "pets", name: "Pet Life", icon: "paw", noun: ["story", "stories"],
      intro: "Adoption stories, favorite companions and everyday life with our four-legged neighbors.",
      placeholder: "Search pets, names or stories" }
  ];

  var ICONS = {
    pot: '<path d="M4 11h16v4a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-4Z"/><path d="M2 11h20M9 7c0-1 1-1 1-2s-1-1-1-2M14 7c0-1 1-1 1-2s-1-1-1-2"/>',
    book: '<path d="M12 7c-3-3-7-3-10-2v14c3-1 7-1 10 2 3-3 7-3 10-2V5c-3-1-7-1-10 2z"/><path d="M12 7v14"/>',
    team: '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v3"/><path d="M16 4a3 3 0 0 1 0 6M22 21v-3a6 6 0 0 0-4-5.7"/>',
    paw: '<ellipse cx="5" cy="9" rx="2.2" ry="3"/><ellipse cx="10" cy="5" rx="2.2" ry="3"/><ellipse cx="15" cy="5" rx="2.2" ry="3"/><ellipse cx="20" cy="9" rx="2.2" ry="3"/><path d="M12 12c-3 0-4 3-6 5-2 3 1 5 4 4l2-1 2 1c3 1 6-1 4-4-2-2-3-5-6-5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
    back: '<path d="m12 19-7-7 7-7M5 12h14"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.book) + "</svg>";
  }

  var CSS = [
    "#menu15-community{--blue:#176B87;--coral:#C25440;--ink:#1E2930;--muted:#566570;--bg:#F7F9FA;--soft:#E9EFF2;--line:#D5DFE5;--head:Montserrat,Arial,sans-serif;max-width:1100px;margin:0 auto;padding:16px 14px 24px;font:16px/1.6 Lato,Arial,Helvetica,sans-serif;color:var(--ink);background:var(--bg);scroll-margin-top:125px;overflow-anchor:none}",
    "#menu15-community *{box-sizing:border-box}",
    "#menu15-community [hidden]{display:none!important}",
    "#menu15-community button,#menu15-community input{font:inherit}",
    "#menu15-community button{cursor:pointer}",
    "#menu15-community :is(button,a,input,h2):focus-visible{outline:2px solid var(--blue);outline-offset:3px}",
    "#menu15-community h1,#menu15-community h2,#menu15-community h3{font-family:var(--head);color:var(--ink)}",
    "#menu15-community .cm-title{font-size:26px;font-weight:800;line-height:1.2;margin:0 0 6px}",
    "#menu15-community .cm-intro{color:var(--muted);margin:0 0 14px}",
    "#menu15-community .cm-sections{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0 0 12px}",
    "#menu15-community .cm-section{background:#fff;border:1px solid var(--line);color:var(--blue);padding:10px 4px;border-radius:8px;font-size:13px;font-weight:700;line-height:1.3;min-height:72px}",
    "#menu15-community .cm-section[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}",
    "#menu15-community .cm-section svg{display:block;width:23px;height:23px;margin:0 auto 6px}",
    "#menu15-community .cm-sintro{color:var(--muted);font-size:15px;margin:0 0 12px}",
    "#menu15-community .cm-search{display:flex;align-items:center;gap:10px;border:1px solid #7D8D97;border-radius:8px;background:#fff;padding:0 12px;margin-bottom:10px}",
    "#menu15-community .cm-search svg{width:20px;height:20px;color:var(--blue);flex-shrink:0}",
    "#menu15-community .cm-search input{width:100%;min-width:0;border:0;padding:12px 0;outline:none;background:transparent;color:var(--ink);font-size:16px}",
    "#menu15-community .cm-filters{display:flex;gap:7px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:none}",
    "#menu15-community .cm-filter{flex:0 0 auto;min-height:44px;border:1px solid var(--line);border-radius:8px;background:var(--soft);color:var(--ink);padding:8px 13px;font-size:14px;font-weight:700;white-space:nowrap}",
    "#menu15-community .cm-filter[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}",
    "#menu15-community .cm-count{color:var(--muted);font-size:13px;margin:0 0 10px}",
    "#menu15-community .cm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
    "#menu15-community .cm-card{display:block;padding:0;overflow:hidden;text-align:left;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:10px;width:100%}",
    "#menu15-community .cm-cover{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;background:var(--soft);color:var(--blue);overflow:hidden}",
    "#menu15-community .cm-cover svg{width:48px;height:48px}",
    "#menu15-community .cm-cover img{display:block;width:100%;height:100%;object-fit:cover}",
    "#menu15-community .cm-body{display:block;padding:10px}",
    "#menu15-community .cm-name{display:block;font-family:var(--head);font-size:15px;font-weight:700;line-height:1.3;margin-bottom:4px}",
    "#menu15-community .cm-by{display:block;font-size:13px;color:var(--muted)}",
    "#menu15-community .cm-tag{display:block;font-size:13px;color:#A64331;font-weight:700;margin-top:5px}",
    "#menu15-community .cm-empty{text-align:center;color:var(--muted);padding:24px 10px}",
    "#menu15-community .cm-more{display:block;width:100%;min-height:48px;margin-top:14px;border:1px solid var(--blue);border-radius:8px;background:#fff;color:var(--blue);font-size:15px;font-weight:700}",
    "#menu15-community .cm-detail{max-width:720px;margin:auto}",
    "#menu15-community .cm-back{display:inline-flex;align-items:center;gap:7px;background:none;border:0;min-height:44px;padding:0;margin-bottom:10px;font-size:15px;font-weight:700;color:var(--blue)}",
    "#menu15-community .cm-back svg{width:18px;height:18px}",
    "#menu15-community .cm-hero{aspect-ratio:16/10;border-radius:10px;margin-bottom:18px}",
    "#menu15-community .cm-hero svg{width:68px;height:68px}",
    "#menu15-community .cm-eyebrow{color:var(--blue);font-size:13px;font-weight:700;margin:0 0 4px}",
    "#menu15-community .cm-dtitle{font-size:26px;font-weight:800;line-height:1.25;margin:0 0 8px}",
    "#menu15-community .cm-byline{color:var(--muted);font-size:15px;margin:0}",
    "#menu15-community .cm-pills{display:flex;flex-wrap:wrap;gap:7px;margin:14px 0 18px}",
    "#menu15-community .cm-pill{background:var(--soft);color:var(--blue);border:1px solid var(--line);border-radius:6px;padding:4px 9px;font-size:13px}",
    "#menu15-community .cm-lead{font-size:17px;line-height:1.65;color:var(--muted);border-left:3px solid var(--coral);padding:2px 0 2px 14px;margin:0 0 20px}",
    "#menu15-community .cm-text p{margin:0 0 16px;line-height:1.8}",
    "#menu15-community .cm-reading{font-size:17px}",
    "#menu15-community .cm-block{border-top:1px solid var(--line);margin:20px 0 0;padding-top:16px}",
    "#menu15-community .cm-block h3{font-size:16px;font-weight:700;margin:0 0 8px}",
    "#menu15-community .cm-block h4{font-family:var(--head);font-size:15px;margin:14px 0 6px}",
    "#menu15-community .cm-block p{margin:0}",
    "#menu15-community .cm-block ul{padding-left:22px;margin:0}",
    "#menu15-community .cm-block li{margin-bottom:6px}",
    "#menu15-community .cm-quote{background:var(--soft);padding:16px 18px;border-radius:8px;font-size:18px;font-style:italic;line-height:1.6;margin:20px 0}",
    "#menu15-community .cm-tip{padding:14px 16px;background:var(--soft);border-radius:8px;margin:20px 0}",
    "#menu15-community .cm-tip strong{color:var(--blue);display:block;margin-bottom:4px}",
    "#menu15-community .cm-link{display:flex;align-items:center;justify-content:center;min-height:48px;text-decoration:none;border:1px solid var(--blue);border-radius:8px;padding:10px;color:var(--blue);font-weight:700;margin:12px 0}",
    "#menu15-community .cm-share{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;border:0;border-radius:8px;color:#fff;background:var(--blue);font-weight:700;font-size:15px;margin:20px 0 8px}",
    "#menu15-community .cm-share svg{width:19px;height:19px}",
    "#menu15-community .cm-copy{width:100%;min-height:160px;padding:12px;font:14px/1.5 Lato,Arial,sans-serif;border:1px solid var(--line);border-radius:8px}",
    "#menu15-community .cm-status{color:var(--blue);font-size:14px;margin:0}",
    "#menu15-community .cm-notice{font-size:13px;line-height:1.5;color:var(--muted);margin:18px 0 0}",
    "@media(max-width:360px){#menu15-community .cm-sections{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media(min-width:700px){#menu15-community .cm-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media(min-width:1000px){#menu15-community .cm-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}"
  ].join("\n");

  var fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = FONTS;
  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(fonts, style);

  root.innerHTML =
    '<section class="cm-browse">' +
      '<h1 class="cm-title">Community</h1>' +
      '<p class="cm-intro">Recipes, stories and the people behind your favorite local spots.</p>' +
      '<div class="cm-sections" role="group" aria-label="Community sections"></div>' +
      '<p class="cm-sintro"></p>' +
      '<div class="cm-search">' + icon("search") + '<input type="search" class="cm-q"></div>' +
      '<div class="cm-filters" role="group" aria-label="Recipe types" hidden></div>' +
      '<p class="cm-count" role="status"></p>' +
      '<div class="cm-grid"></div>' +
      '<p class="cm-empty" hidden>Nothing matches your search.</p>' +
      '<button type="button" class="cm-more" hidden>Show more</button>' +
    "</section>" +
    '<section class="cm-detail" hidden>' +
      '<button type="button" class="cm-back" data-back>' + icon("back") + '<span class="cm-back-label"></span></button>' +
      '<div class="cm-content"></div>' +
    "</section>";

  function q(s) { return root.querySelector(s); }
  var browse = q(".cm-browse"), detail = q(".cm-detail"), content = q(".cm-content"), tabs = q(".cm-sections"),
      sIntro = q(".cm-sintro"), search = q(".cm-q"), filters = q(".cm-filters"), count = q(".cm-count"),
      grid = q(".cm-grid"), empty = q(".cm-empty"), more = q(".cm-more");

  var RECIPES = [], STORIES = [];
  var state = { section: "recipes", filter: "All", query: "", shown: PAGE_SIZE, lastId: "" };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) { return /^https:\/\//i.test(u || "") ? u : ""; }
  function section(id) { return SECTIONS.find(function (s) { return s.id === id; }) || SECTIONS[0]; }
  function list(items) { return "<ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }

  function cover(photo, iconName, hero, alt) {
    var url = safeUrl(photo);
    return '<span class="cm-cover' + (hero ? " cm-hero" : "") + '" data-icon="' + iconName + '">' +
      (url ? '<img src="' + esc(url) + '" alt="' + esc(alt || "") + '"' + (hero ? "" : ' loading="lazy"') + ">" : icon(iconName)) + "</span>";
  }
  function fallbacks(box) {
    box.querySelectorAll(".cm-cover img").forEach(function (img) {
      function swap() { var p = img.parentElement; if (p) p.innerHTML = icon(p.dataset.icon); }
      img.addEventListener("error", swap, { once: true });
      if (img.complete && img.naturalWidth === 0) swap();
    });
  }

  /* Browse */
  function renderSections() {
    tabs.innerHTML = SECTIONS.map(function (s) {
      return '<button type="button" class="cm-section" data-section="' + s.id + '" aria-pressed="' + (s.id === state.section) + '">' + icon(s.icon) + esc(s.name) + "</button>";
    }).join("");
    var s = section(state.section);
    sIntro.textContent = s.intro;
    search.placeholder = s.placeholder;
    search.setAttribute("aria-label", s.placeholder);
    filters.hidden = !s.filters;
    filters.innerHTML = (s.filters || []).map(function (f) {
      return '<button type="button" class="cm-filter" data-filter="' + esc(f) + '" aria-pressed="' + (f === state.filter) + '">' + esc(f) + "</button>";
    }).join("");
  }

  function items() {
    var term = state.query.toLowerCase().trim();
    if (state.section === "recipes") {
      return RECIPES.filter(function (r) {
        if (state.filter !== "All" && r.cat !== state.filter) return false;
        return [r.name, r.by, r.cat, r.story].concat(r.ingredients || [], r.extra ? r.extra.items : []).join(" ").toLowerCase().indexOf(term) !== -1;
      });
    }
    return STORIES.filter(function (s) {
      if (s.category !== state.section) return false;
      return [s.title, s.name, s.byline, s.area, s.type, s.lead].concat(s.tags || [], s.body || [], (s.sections || []).map(function (x) { return x.text; }))
        .join(" ").toLowerCase().indexOf(term) !== -1;
    });
  }

  function renderGrid() {
    var all = items(), page = all.slice(0, state.shown), s = section(state.section), recipe = state.section === "recipes";
    grid.innerHTML = page.map(function (x) {
      return '<button type="button" class="cm-card" data-id="' + esc(x.id) + '">' +
        cover(x.photo, s.icon) +
        '<span class="cm-body"><span class="cm-name">' + esc(recipe ? x.name : x.title) + "</span>" +
        '<span class="cm-by">' + esc(recipe ? "By " + x.by : x.byline) + "</span>" +
        '<span class="cm-tag">' + esc(recipe ? x.cat : x.type) + "</span></span></button>";
    }).join("");
    fallbacks(grid);
    count.textContent = all.length + " " + s.noun[all.length === 1 ? 0 : 1];
    empty.hidden = all.length > 0;
    more.hidden = all.length <= page.length;
  }

  function reset() { state.shown = PAGE_SIZE; renderGrid(); }

  /* Detail */
  function block(title, body) { return '<div class="cm-block"><h3>' + esc(title) + "</h3>" + body + "</div>"; }

  function openItem(id) {
    var s = section(state.section), html = "";
    state.lastId = id;
    if (state.section === "recipes") {
      var r = RECIPES.find(function (x) { return x.id === id; });
      if (!r) return;
      html = cover(r.photo, s.icon, true, r.name) +
        '<p class="cm-eyebrow">' + esc(r.cat) + "</p>" +
        '<h2 class="cm-dtitle" tabindex="-1">' + esc(r.name) + "</h2>" +
        '<p class="cm-byline">Shared by ' + esc(r.by) + "</p>" +
        '<div class="cm-pills">' + (r.times || []).map(function (t) { return '<span class="cm-pill">' + esc(t) + "</span>"; }).join("") + "</div>" +
        (r.story ? '<p class="cm-lead">' + esc(r.story) + "</p>" : "") +
        block("Ingredients", list(r.ingredients || []) + (r.extra ? "<h4>" + esc(r.extra.title) + "</h4>" + list(r.extra.items) : "")) +
        block("Preparation", "<p>" + esc(r.prep) + "</p>") +
        block("Cooking", "<p>" + esc(r.cooking) + "</p>") +
        (r.tip ? '<div class="cm-tip"><strong>Serving tip</strong>' + esc(r.tip) + "</div>" : "") +
        [["Instagram", r.instagram], ["TikTok", r.tiktok]].filter(function (l) { return safeUrl(l[1]); }).map(function (l) {
          return '<a class="cm-link" target="_blank" rel="noopener noreferrer" href="' + esc(l[1]) + '">' + l[0] + "</a>";
        }).join("") +
        shareButton("Share Recipe") +
        '<p class="cm-notice">Recipes are shared by community members. Check ingredients for allergens and follow safe food handling.</p>';
    } else {
      var st = STORIES.find(function (x) { return x.id === id; });
      if (!st) return;
      var words = (st.body || []).join(" ").split(/\s+/).length;
      var pills = [st.area].concat(st.tags || [], st.category === "reading" ? [Math.max(1, Math.ceil(words / 200)) + " min read"] : []).filter(Boolean);
      html = cover(st.photo, s.icon, true, st.title) +
        '<p class="cm-eyebrow">' + esc(s.name) + '<span aria-hidden="true"> \u00b7 </span>' + esc(st.type) + "</p>" +
        '<h2 class="cm-dtitle" tabindex="-1">' + esc(st.title) + "</h2>" +
        '<p class="cm-byline">' + esc(st.byline) + "</p>" +
        '<div class="cm-pills">' + pills.map(function (p) { return '<span class="cm-pill">' + esc(p) + "</span>"; }).join("") + "</div>" +
        (st.lead ? '<p class="cm-lead">' + esc(st.lead) + "</p>" : "") +
        '<div class="cm-text' + (st.category === "reading" ? " cm-reading" : "") + '">' + (st.body || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
        (st.quote ? '<div class="cm-quote">\u201c' + esc(st.quote) + "\u201d</div>" : "") +
        (st.sections || []).map(function (x) { return block(x.title, "<p>" + esc(x.text) + "</p>"); }).join("") +
        (st.links || []).filter(function (l) { return safeUrl(l.url); }).map(function (l) {
          return '<a class="cm-link" target="_blank" rel="noopener noreferrer" href="' + esc(l.url) + '">' + esc(l.label) + "</a>";
        }).join("") +
        shareButton("Share Story") +
        (st.demo ? '<p class="cm-notice">Sample content. Names, profiles and stories here are fictional.</p>' : "");
    }
    q(".cm-back-label").textContent = "Back to " + s.name;
    content.innerHTML = html;
    fallbacks(content);
    browse.hidden = true;
    detail.hidden = false;
    q(".cm-dtitle").focus({ preventScroll: true });
    requestAnimationFrame(function () { root.scrollIntoView({ block: "start" }); });
  }

  function shareButton(label) {
    return '<button type="button" class="cm-share" data-share>' + icon("share") + label + "</button>" +
      '<p class="cm-status" role="status"></p><textarea class="cm-copy" aria-label="Text to copy" readonly hidden></textarea>';
  }

  function closeItem() {
    detail.hidden = true;
    content.innerHTML = "";
    browse.hidden = false;
    var card = Array.from(grid.children).find(function (c) { return c.dataset.id === state.lastId; });
    if (card) { card.scrollIntoView({ block: "center" }); card.focus({ preventScroll: true }); }
    else root.scrollIntoView({ block: "start" });
  }

  function shareText() {
    var s = section(state.section), out;
    if (state.section === "recipes") {
      var r = RECIPES.find(function (x) { return x.id === state.lastId; });
      out = [r.name, "Shared by " + r.by, (r.times || []).join(", "), "", r.story, "", "INGREDIENTS"]
        .concat((r.ingredients || []).map(function (i) { return "\u2022 " + i; }),
          r.extra ? ["", r.extra.title].concat(r.extra.items.map(function (i) { return "\u2022 " + i; })) : [],
          ["", "PREPARATION", r.prep, "", "COOKING", r.cooking], r.tip ? ["", "SERVING TIP", r.tip] : []);
    } else {
      var st = STORIES.find(function (x) { return x.id === state.lastId; });
      out = [st.title, st.byline, st.area, "", st.lead, ""]
        .concat((st.body || []).map(function (p) { return p + "\n"; }),
          st.quote ? ["\u201c" + st.quote + "\u201d", ""] : [],
          (st.sections || []).map(function (x) { return x.title + "\n" + x.text + "\n"; }),
          (st.links || []).filter(function (l) { return safeUrl(l.url); }).map(function (l) { return l.label + ": " + l.url; }),
          st.demo ? ["", "Sample content."] : []);
    }
    return out.concat(["", s.name + " on Menu15: " + CARD_URL]).filter(function (v) { return v != null; }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function share() {
    var text = shareText(), status = q(".cm-status"), field = q(".cm-copy");
    function manual() { field.value = text; field.hidden = false; field.focus(); field.select(); status.textContent = "Copy the text below."; }
    function clip() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { status.textContent = "Copied. Paste it into a message."; }, manual);
      } else manual();
    }
    if (navigator.share) {
      navigator.share({ title: q(".cm-dtitle").textContent, text: text }).catch(function (e) { if (!e || e.name !== "AbortError") clip(); });
    } else clip();
  }

  /* Events */
  tabs.addEventListener("click", function (e) {
    var b = e.target.closest("[data-section]");
    if (!b || b.dataset.section === state.section) return;
    state.section = b.dataset.section;
    state.filter = "All";
    state.query = "";
    search.value = "";
    renderSections();
    reset();
  });
  filters.addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]");
    if (!b) return;
    state.filter = b.dataset.filter;
    Array.from(filters.children).forEach(function (t) { t.setAttribute("aria-pressed", String(t === b)); });
    reset();
  });
  search.addEventListener("input", function () { state.query = search.value; reset(); });
  grid.addEventListener("click", function (e) { var c = e.target.closest("[data-id]"); if (c) openItem(c.dataset.id); });
  more.addEventListener("click", function () {
    var first = state.shown;
    state.shown += PAGE_SIZE;
    renderGrid();
    if (grid.children[first]) grid.children[first].focus({ preventScroll: true });
  });
  detail.addEventListener("click", function (e) {
    if (e.target.closest("[data-back]")) closeItem();
    else if (e.target.closest("[data-share]")) share();
  });

  var data = document.createElement("script");
  data.charset = "utf-8";
  data.src = BASE + "community-data.js";
  data.onload = function () {
    RECIPES = window.MENU15_RECIPES || [];
    STORIES = window.MENU15_STORIES || [];
    renderSections();
    renderGrid();
  };
  data.onerror = function () {
    empty.hidden = false;
    empty.textContent = "Community couldn't load. Please refresh the page.";
  };
  document.head.appendChild(data);
})();
