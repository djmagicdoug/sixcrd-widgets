/* Menu15 restaurant menus. Listings come from restaurants.js in this folder. */
(function () {
  "use strict";

  var root = document.getElementById("menu15-menus");
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "true";

  var BASE = (document.currentScript && document.currentScript.src || "https://sixcrd-widgets.pages.dev/menu15/menus.js").replace(/menus\.js.*$/, "");
  var HOURS_SCRIPT = BASE.replace(/menu15\/$/, "shared/open-close/status.js");
  var PHOTO_BASE = "https://images.sixcrd.com/images/";
  var FONTS = "https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@700;800&display=swap";
  var CARD_URL = "https://go.menu15.com/lasvegas";
  var PLANS_TAB = "Make Plans";
  var HANDOFF_KEY = "menu15_destination";
  var PAGE_SIZE = 12;
  var ROTATE_BY = 8;
  var DOT = '<span aria-hidden="true"> \u00b7 </span>';

  var CSS = `
#menu15-menus{--accent:#176B87;--coral:#C25440;--ink:#1E2930;--muted:#566570;--bg:#F7F9FA;--soft:#E9EFF2;--line:#D5DFE5;--head:Montserrat,Arial,sans-serif;font-family:Lato,Arial,Helvetica,sans-serif;color:var(--ink);background:var(--bg);max-width:1100px;margin:auto;padding:16px 14px 24px;font-size:16px;line-height:1.5;scroll-margin-top:125px;overflow-anchor:none}
#menu15-menus *{box-sizing:border-box}
#menu15-menus [hidden]{display:none!important}
#menu15-menus button,#menu15-menus input,#menu15-menus select{font-family:inherit}
#menu15-menus button{cursor:pointer}
#menu15-menus h1,#menu15-menus h2,#menu15-menus h3{font-family:var(--head);color:var(--ink)}
#menu15-menus .m15-title{font-size:26px;font-weight:800;line-height:1.2;margin:0 0 6px}
#menu15-menus .m15-intro{color:var(--muted);margin:0 0 14px}
#menu15-menus .m15-input{display:block;width:100%;height:48px;padding:0 12px;border:1px solid #7D8D97;border-radius:8px;background:#fff;color:var(--ink);font-size:16px}
#menu15-menus .m15-area{margin-top:8px}
#menu15-menus .m15-area label{display:block;font-size:14px;font-weight:700;margin-bottom:5px}
#menu15-menus .m15-tabs{display:flex;gap:7px;overflow-x:auto;padding:12px 2px;scrollbar-width:none}
#menu15-menus .m15-tabs::-webkit-scrollbar{display:none}
#menu15-menus .m15-tab{flex:0 0 auto;min-height:44px;padding:9px 14px;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:8px;font-size:14px;font-weight:700;white-space:nowrap}
#menu15-menus .m15-tab[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#fff}
#menu15-menus .m15-locbar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;font-size:13px;color:var(--muted)}
#menu15-menus .m15-refresh{border:0;background:transparent;color:var(--accent);font-size:13px;font-weight:700;min-height:44px;padding:0 0 0 8px;white-space:nowrap}
#menu15-menus .m15-refresh:disabled{opacity:.5}
#menu15-menus .m15-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#menu15-menus .m15-card{display:flex;flex-direction:column;width:100%;padding:0;overflow:hidden;text-align:left;background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:10px}
#menu15-menus .m15-photo{display:block;width:100%;aspect-ratio:3/2;object-fit:cover;background:var(--soft)}
#menu15-menus .m15-copy{display:flex;flex-direction:column;flex:1;gap:3px;width:100%;padding:9px 10px 10px}
#menu15-menus .m15-name{font-family:var(--head);font-size:15px;font-weight:700;line-height:1.3}
#menu15-menus .m15-meta{font-size:13px;color:var(--muted);line-height:1.35}
#menu15-menus .m15-dist{margin-top:auto;padding-top:3px;font-size:14px;font-weight:700;color:#A64331}
#menu15-menus .m15-empty{padding:24px 12px;text-align:center;color:var(--muted)}
#menu15-menus .m15-more{display:block;width:100%;min-height:48px;margin-top:14px;border:1px solid var(--accent);border-radius:8px;background:#fff;color:var(--accent);font-size:15px;font-weight:700}
#menu15-menus .m15-detail{max-width:620px;margin:auto}
#menu15-menus .m15-back{background:transparent;border:0;color:var(--accent);min-height:44px;padding:0;font-size:15px;font-weight:700}
#menu15-menus .m15-kicker{color:var(--accent);font-size:13px;font-weight:700;margin:4px 0}
#menu15-menus .m15-biz{font-size:25px;font-weight:800;line-height:1.2;margin:0 0 8px}
#menu15-menus .m15-addr{display:flex;align-items:center;gap:10px;margin-bottom:12px}
#menu15-menus .m15-addr>div{flex:1;min-width:0;font-size:15px;line-height:1.45}
#menu15-menus .m15-muted{color:var(--muted)}
#menu15-menus .m15-dir{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px;color:var(--accent);text-decoration:none;font-size:13px;font-weight:700}
#menu15-menus svg{flex:none}
#menu15-menus .m15-hours{margin-bottom:10px;min-height:62px}
#menu15-menus .m15-box{background:var(--soft);padding:10px 12px;border-radius:8px;font-size:15px;margin-bottom:8px}
#menu15-menus .m15-box strong{color:var(--accent)}
#menu15-menus .m15-perk{background:#FBEDE9}
#menu15-menus .m15-perk strong{color:#A64331}
#menu15-menus .m15-h3{font-size:18px;font-weight:700;margin:18px 0 0}
#menu15-menus .m15-item{padding:13px 0;border-bottom:1px solid var(--line)}
#menu15-menus .m15-ihead{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:17px;font-weight:700;line-height:1.35}
#menu15-menus .m15-price{color:var(--accent);white-space:nowrap}
#menu15-menus .m15-desc{font-size:15px;color:var(--muted);margin-top:3px}
#menu15-menus .m15-labels{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#menu15-menus .m15-label{background:var(--soft);border:1px solid var(--line);border-radius:6px;padding:3px 8px;font-size:13px}
#menu15-menus .m15-latest{font-size:15px;margin:14px 0 10px}
#menu15-menus .m15-latest a,#menu15-menus .m15-reviews a{color:var(--accent);font-weight:700}
#menu15-menus .m15-note{color:var(--muted);font-size:13px;line-height:1.5;margin:0 0 18px}
#menu15-menus .m15-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#menu15-menus .m15-btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:8px;border:1px solid var(--accent);border-radius:8px;background:#fff;color:var(--accent);font-size:15px;font-weight:700;text-align:center;text-decoration:none}
#menu15-menus .m15-btn:only-child,#menu15-menus .m15-btn:last-child:nth-child(odd){grid-column:1/-1}
#menu15-menus .m15-call{background:var(--coral);border-color:var(--coral);color:#fff}
#menu15-menus .m15-reviews{margin:14px 0 0;text-align:center}
#menu15-menus .m15-about{margin:6px 0 0}
#menu15-menus :is(button,a,input,select,h2):focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media(min-width:700px){#menu15-menus .m15-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1000px){#menu15-menus .m15-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
`;

  function icon(paths, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
  }
  var ICON_DIR = icon('<path d="m22 2-7 20-4-9-9-4 20-7Z"/>', 23);
  var ICON_CALL = icon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z"/>', 19);
  var ICON_CAL = icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>', 19);

  var fonts = document.createElement("link");
  fonts.rel = "stylesheet";
  fonts.href = FONTS;
  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.append(fonts, style);

  root.innerHTML =
    '<section class="m15-browse">' +
      '<h1 class="m15-title">Local Menus</h1>' +
      '<p class="m15-intro">Las Vegas restaurants, caf\u00e9s and neighborhood spots.</p>' +
      '<input class="m15-input m15-search" type="search" placeholder="Search restaurants or cuisines" aria-label="Search restaurants or cuisines">' +
      '<div class="m15-tabs m15-cuisines" role="group" aria-label="Cuisines"></div>' +
      '<div class="m15-locbar"><span class="m15-loc" role="status"></span><button type="button" class="m15-refresh">Refresh distance</button></div>' +
      '<div class="m15-area" hidden><label for="m15-area">Choose an area</label><select id="m15-area" class="m15-input"></select></div>' +
      '<p class="m15-count m15-muted" role="status" style="font-size:13px;margin:8px 0"></p>' +
      '<div class="m15-grid"></div>' +
      '<div class="m15-empty" hidden>No restaurants match your search.</div>' +
      '<button type="button" class="m15-more" hidden>Show more restaurants</button>' +
    "</section>" +
    '<section class="m15-detail" hidden></section>';

  function q(s) { return root.querySelector(s); }
  var browse = q(".m15-browse"), detail = q(".m15-detail"), grid = q(".m15-grid"), search = q(".m15-search"),
      cuisines = q(".m15-cuisines"), loc = q(".m15-loc"), refresh = q(".m15-refresh"), areaWrap = q(".m15-area"),
      areaSelect = q("#m15-area"), count = q(".m15-count"), empty = q(".m15-empty"), more = q(".m15-more");

  var LIST = [];
  var state = { cuisine: "All", area: "", query: "", shown: PAGE_SIZE, openId: null, menu: 0, here: null };
  var locRequest = 0;

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) { return /^https:\/\//i.test(u || "") ? u : ""; }
  function find(id) { return LIST.find(function (r) { return r.id === id; }); }
  function labels(list) {
    return '<div class="m15-labels">' + list.map(function (l) { return '<span class="m15-label">' + esc(l) + "</span>"; }).join("") + "</div>";
  }

  /* Distance */
  function miles(r) {
    if (!state.here) return null;
    var rad = Math.PI / 180, a = state.here;
    var h = Math.pow(Math.sin((r.lat - a.lat) * rad / 2), 2) +
      Math.cos(a.lat * rad) * Math.cos(r.lat * rad) * Math.pow(Math.sin((r.lng - a.lng) * rad / 2), 2);
    return 7917.52 * Math.asin(Math.sqrt(Math.min(1, h)));
  }
  function distText(r) {
    var m = miles(r);
    return m === null ? "" : m.toFixed(1) + " miles away";
  }

  /* Fair order when location is off: one fixed mix, moved up every day (Las Vegas date) */
  function mix(id) {
    var h = 2166136261;
    for (var i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function dayNumber() {
    var d = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    return Math.floor(Date.parse(d + "T00:00:00Z") / 86400000);
  }
  function rotate(list) {
    list.sort(function (a, b) { return mix(a.id) - mix(b.id); });
    var step = list.length > ROTATE_BY ? ROTATE_BY : 1;
    var start = list.length ? (dayNumber() * step) % list.length : 0;
    return list.slice(start).concat(list.slice(0, start));
  }

  function visible() {
    var query = state.query.trim().toLowerCase();
    var list = LIST.filter(function (r) {
      if (state.cuisine !== "All" && r.cuisine !== state.cuisine) return false;
      return [r.name, r.cuisine, r.area, r.street, r.city].join(" ").toLowerCase().indexOf(query) !== -1;
    });
    if (state.here) {
      return list.sort(function (a, b) { return miles(a) - miles(b) || a.name.localeCompare(b.name); });
    }
    list = rotate(list);
    return state.area ? list.filter(function (r) { return r.area === state.area; }) : list;
  }

  function renderCuisines() {
    var names = LIST.map(function (r) { return r.cuisine; }).filter(function (c, i, all) { return all.indexOf(c) === i; }).sort();
    cuisines.innerHTML = ["All"].concat(names).map(function (c) {
      return '<button type="button" class="m15-tab" data-cuisine="' + esc(c) + '" aria-pressed="' + (c === state.cuisine) + '">' + esc(c) + "</button>";
    }).join("");
  }
  function renderAreas() {
    var names = LIST.map(function (r) { return r.area; }).filter(function (c, i, all) { return all.indexOf(c) === i; }).sort();
    areaSelect.innerHTML = '<option value="">All areas</option>' + names.map(function (a) { return "<option>" + esc(a) + "</option>"; }).join("");
  }

  function renderGrid() {
    var list = visible(), page = list.slice(0, state.shown);
    grid.innerHTML = page.map(function (r) {
      var d = distText(r);
      return '<button type="button" class="m15-card" data-id="' + esc(r.id) + '">' +
        '<img class="m15-photo" src="' + esc(PHOTO_BASE + encodeURIComponent(r.photo || "")) + '" alt="" loading="lazy">' +
        '<span class="m15-copy"><span class="m15-name">' + esc(r.name) + "</span>" +
        '<span class="m15-meta">' + esc(r.cuisine) + DOT + esc(r.tier) + "</span>" +
        '<span class="m15-meta">' + esc(r.area) + "</span>" +
        (d ? '<span class="m15-dist">' + esc(d) + "</span>" : "") + "</span></button>";
    }).join("");
    count.textContent = list.length + (list.length === 1 ? " restaurant" : " restaurants");
    empty.hidden = list.length > 0;
    more.hidden = list.length <= page.length;
  }
  function filterChanged() { state.shown = PAGE_SIZE; renderGrid(); }

  function locationDone(here, message) {
    state.here = here;
    loc.textContent = message;
    refresh.disabled = false;
    areaWrap.hidden = !!here;
    renderGrid();
    var el = q(".m15-ddist"), r = find(state.openId);
    if (el && r) { el.textContent = distText(r); el.hidden = !here; }
  }
  function locate() {
    var id = ++locRequest;
    loc.textContent = "Finding what's closest to you...";
    refresh.disabled = true;
    if (!navigator.geolocation) return locationDone(null, "Location isn't available. Order changes daily.");
    navigator.geolocation.getCurrentPosition(function (p) {
      if (id === locRequest) locationDone({ lat: p.coords.latitude, lng: p.coords.longitude }, "Closest to you first");
    }, function () {
      if (id === locRequest) locationDone(null, "Location is off. Order changes daily.");
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }

  /* Listing */
  function renderMenu(r) {
    q(".m15-menutabs").innerHTML = r.menu.map(function (c, i) {
      return '<button type="button" class="m15-tab" data-menu="' + i + '" aria-pressed="' + (i === state.menu) + '">' + esc(c.title) + "</button>";
    }).join("");
    q(".m15-items").innerHTML = r.menu[state.menu].items.map(function (i) {
      var price = typeof i[1] === "number" ? "$" + i[1] : i[1];
      return '<div class="m15-item"><div class="m15-ihead"><span>' + esc(i[0]) + '</span><span class="m15-price">' + esc(price) + "</span></div>" +
        (i[2] ? '<div class="m15-desc">' + esc(i[2]) + "</div>" : "") + (i.length > 3 ? labels(i.slice(3)) : "") + "</div>";
    }).join("");
  }

  function open(id) {
    var r = find(id);
    if (!r) return;
    state.openId = id;
    state.menu = 0;
    var hours = Object.keys(r.hours || {}).map(function (d) { return "data-" + esc(d) + '="' + esc(r.hours[d]) + '"'; }).join(" ");
    var website = safeUrl(r.website), reviews = safeUrl(r.reviews);
    var links = (r.buttons || []).slice(0, 2).filter(function (b) { return safeUrl(b.url); });

    detail.innerHTML =
      '<button type="button" class="m15-back" data-back><span aria-hidden="true">\u2190 </span>All restaurants</button>' +
      '<div class="m15-kicker">' + esc(r.area) + DOT + esc(r.cuisine) + DOT + esc(r.tier) + "</div>" +
      '<h2 class="m15-biz" tabindex="-1">' + esc(r.name) + "</h2>" +
      '<div class="m15-addr"><div>' + esc(r.street) + '<br><span class="m15-muted">' + esc(r.city) + "</span>" +
        (r.crossStreets ? '<br><span class="m15-muted">' + esc(r.crossStreets) + "</span>" : "") +
        '<div class="m15-dist m15-ddist"' + (state.here ? "" : " hidden") + ">" + esc(distText(r)) + "</div></div>" +
        '<a class="m15-dir" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&amp;destination=' +
          encodeURIComponent(r.street + ", " + r.city) + '">' + ICON_DIR + "Directions</a></div>" +
      (hours ? '<div class="m15-hours"><div class="sixcrd-hours" data-tz="America/Los_Angeles" ' + hours + ' style="background:#E9EFF2!important;border-color:#D5DFE5!important"></div></div>' : "") +
      (r.happy ? '<div class="m15-box"><strong>Happy Hour:</strong> ' + esc(r.happy) + "</div>" : "") +
      (r.perk ? '<div class="m15-box m15-perk"><strong>Neighbor Perk:</strong> ' + esc(r.perk) + "</div>" : "") +
      '<h3 class="m15-h3">Menu</h3>' +
      '<div class="m15-tabs m15-menutabs" role="group" aria-label="Menu sections"></div><div class="m15-items"></div>' +
      '<p class="m15-latest">Menu items and prices may change. ' + (website
        ? 'See the <a target="_blank" rel="noopener noreferrer" href="' + esc(website) + '">restaurant\'s website</a> for the latest menu.'
        : "Check with the restaurant for the latest menu.") + "</p>" +
      '<p class="m15-note">Dietary labels come from the restaurant and are a guide, not a guarantee. Gluten-Free means made without gluten ingredients. Kitchens may also handle nuts, shellfish, gluten, dairy and other allergens. If you have a food allergy, please tell your server before ordering, or contact the restaurant before ordering online. Consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness.</p>' +
      '<div class="m15-acts">' +
        (r.phone ? '<a class="m15-btn m15-call" href="tel:' + esc(String(r.phone).replace(/[^\d+]/g, "")) + '">' + ICON_CALL + "Call</a>" : "") +
        '<button type="button" class="m15-btn" data-plans>' + ICON_CAL + "Make Plans</button>" +
        links.map(function (b) { return '<a class="m15-btn" target="_blank" rel="noopener noreferrer" href="' + esc(b.url) + '">' + esc(b.label) + "</a>"; }).join("") +
      "</div>" +
      (reviews ? '<p class="m15-reviews"><a target="_blank" rel="noopener noreferrer" href="' + esc(reviews) + '">Read reviews on Google</a></p>' : "") +
      (r.about ? '<h3 class="m15-h3">About</h3><p class="m15-about">' + esc(r.about) + "</p>" : "") +
      ((r.services || []).length ? '<h3 class="m15-h3">Service options</h3>' + labels(r.services) : "") +
      ((r.amenities || []).length ? '<h3 class="m15-h3">Amenities</h3>' + labels(r.amenities.slice(0, 6)) : "");

    browse.hidden = true;
    detail.hidden = false;
    renderMenu(r);
    q(".m15-biz").focus({ preventScroll: true });
    requestAnimationFrame(function () { root.scrollIntoView({ block: "start" }); });
  }

  function close() {
    var id = state.openId;
    state.openId = null;
    detail.hidden = true;
    detail.innerHTML = "";
    browse.hidden = false;
    var card = Array.from(grid.children).find(function (c) { return c.dataset.id === id; });
    if (card) { card.scrollIntoView({ block: "center" }); card.focus({ preventScroll: true }); }
    else root.scrollIntoView({ block: "start" });
  }

  /* Make Plans lives in another tab of the card: leave the name, then switch tabs */
  function makePlans(r) {
    var tab = null;
    try {
      localStorage.setItem(HANDOFF_KEY, JSON.stringify({ name: r.name, cross: r.crossStreets || "", at: Date.now() }));
      tab = Array.from(window.parent.document.querySelectorAll('[role="tab"]')).find(function (t) {
        return t.textContent.trim().toLowerCase() === PLANS_TAB.toLowerCase();
      });
    } catch (e) {}
    if (tab && window.parent !== window) { tab.click(); return; }
    window.open(CARD_URL + "?venue=" + encodeURIComponent(r.name) + "&cross=" + encodeURIComponent(r.crossStreets || "") + "#make-plans", "_top");
  }

  search.addEventListener("input", function () { state.query = search.value; filterChanged(); });
  areaSelect.addEventListener("change", function () { state.area = areaSelect.value; filterChanged(); });
  refresh.addEventListener("click", locate);
  more.addEventListener("click", function () {
    var first = state.shown;
    state.shown += PAGE_SIZE;
    renderGrid();
    if (grid.children[first]) grid.children[first].focus({ preventScroll: true });
  });
  cuisines.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cuisine]");
    if (!b) return;
    state.cuisine = b.dataset.cuisine;
    Array.from(cuisines.children).forEach(function (t) { t.setAttribute("aria-pressed", String(t === b)); });
    filterChanged();
  });
  grid.addEventListener("click", function (e) {
    var card = e.target.closest("[data-id]");
    if (card) open(card.dataset.id);
  });
  detail.addEventListener("click", function (e) {
    var r = find(state.openId);
    if (e.target.closest("[data-back]")) return close();
    if (e.target.closest("[data-plans]")) return makePlans(r);
    var t = e.target.closest("[data-menu]");
    if (!t) return;
    state.menu = Number(t.dataset.menu);
    var strip = t.parentNode.scrollLeft;
    renderMenu(r);
    q(".m15-menutabs").scrollLeft = strip;
    q('[data-menu="' + state.menu + '"]').focus({ preventScroll: true });
  });

  function load(src, done, failed) {
    var s = document.createElement("script");
    s.charset = "utf-8";
    s.src = src;
    s.onload = done;
    s.onerror = failed || null;
    document.head.appendChild(s);
  }
  load(BASE + "restaurants.js", function () {
    LIST = window.MENU15_RESTAURANTS || [];
    renderCuisines();
    renderAreas();
    locate();
    renderGrid();
    load(HOURS_SCRIPT);
  }, function () {
    loc.textContent = "";
    empty.hidden = false;
    empty.textContent = "Menus couldn't load. Please refresh the page.";
  });
})();
