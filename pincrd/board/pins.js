/* PinCrd pins widget, presented by SixCrd */
(function () {
  var me = document.currentScript;
  var root = document.getElementById('pincrd-pins');
  if (!root || root.getAttribute('data-ready')) return;
  root.setAttribute('data-ready', '1');

  var BASE = me && me.src ? me.src.replace(/[^\/]*$/, '') : 'https://sixcrd-widgets.pages.dev/pincrd/board/';
  var IMAGE_BASE = BASE.replace(/[^\/]+\/$/, '') + 'images/';
  var PAGE_SIZE = 16;
  var TABS = [
    { key: 'all', label: 'All' },
    { key: 'special', label: 'Specials' },
    { key: 'announcement', label: 'Announcements' }
  ];
  var CATS = ['Eat & Drink', 'Retail', 'Services', 'Neighbors'];
  var TYPE_LABEL = { special: 'Special', announcement: 'Announcement' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /* Fonts */
  if (!document.getElementById('pc-fonts')) {
    var lf = document.createElement('link');
    lf.id = 'pc-fonts'; lf.rel = 'stylesheet';
    lf.href = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@600;700;800&display=swap';
    document.head.appendChild(lf);
  }

  /* Styles */
  var css = '' +
    '#pincrd-pins{--ink:#1f1f1f;--muted:#5f5f5f;--line:#e4e7eb;--navy:#17365D;--soft:#e8edf4;--field:#f4f5f7;' +
    'font-family:Lato,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:16px;color:var(--ink);' +
    'padding:16px 14px 20px;max-width:720px;margin:0 auto;position:relative;line-height:1.45;}' +
    '#pincrd-pins *{box-sizing:border-box;}' +
    '#pincrd-pins [hidden]{display:none !important;}' +
    '#pincrd-pins .pc-h,#pincrd-pins .pc-title,#pincrd-pins .pc-tab,#pincrd-pins .pc-chip,#pincrd-pins .pc-offer,#pincrd-pins .pc-p-head,#pincrd-pins .pc-label,#pincrd-pins .pc-btn,#pincrd-pins .pc-badge,#pincrd-pins .pc-eyebrow,#pincrd-pins .pc-view,#pincrd-pins .pc-ends,#pincrd-pins .pc-more{font-family:Montserrat,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}' +
    '#pincrd-pins .pc-eyebrow{margin:0;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--navy);}' +
    '#pincrd-pins .pc-title{margin:4px 0 0;font-size:22px;font-weight:800;line-height:1.2;}' +
    '#pincrd-pins .pc-sub{margin:4px 0 14px;font-size:15px;color:var(--muted);}' +
    '#pincrd-pins .pc-tabs{display:flex;width:max-content;max-width:100%;overflow-x:auto;scrollbar-width:none;gap:4px;background:var(--field);border:1px solid var(--line);border-radius:12px;padding:4px;margin-bottom:12px;}' +
    '#pincrd-pins .pc-tabs::-webkit-scrollbar{display:none;}' +
    '#pincrd-pins .pc-tab{flex:0 0 auto;white-space:nowrap;font-size:13px;font-weight:700;padding:9px 14px;border:none;border-radius:9px;background:transparent;color:var(--muted);cursor:pointer;}' +
    '#pincrd-pins .pc-tab[aria-pressed="true"]{background:var(--navy);color:#fff;}' +
    
    '#pincrd-pins .pc-search{position:relative;margin-bottom:12px;}' +
    '#pincrd-pins .pc-search svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--muted);}' +
    '#pincrd-pins .pc-search input{width:100%;font:inherit;font-size:16px;padding:12px 14px 12px 40px;border:1px solid var(--line);border-radius:12px;background:var(--field);color:var(--ink);}' +
    '#pincrd-pins .pc-search input:focus{outline:2px solid var(--navy);outline-offset:1px;background:#fff;}' +
    '#pincrd-pins .pc-chips{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;margin-bottom:6px;scrollbar-width:none;}' +
    '#pincrd-pins .pc-chips::-webkit-scrollbar{display:none;}' +
    '#pincrd-pins .pc-chip{flex:none;font-size:13px;font-weight:600;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink);cursor:pointer;white-space:nowrap;}' +
    '#pincrd-pins .pc-chip[aria-pressed="true"]{background:var(--navy);border-color:var(--navy);color:#fff;}' +
    '#pincrd-pins .pc-count{font-size:13px;color:var(--muted);margin:4px 0 10px;}' +
    '#pincrd-pins .pc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}' +
    '#pincrd-pins .pc-card{display:flex;flex-direction:column;text-align:left;font:inherit;color:inherit;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;cursor:pointer;padding:0;}' +
    '#pincrd-pins .pc-card:hover{border-color:var(--navy);}' +
    '#pincrd-pins .pc-img{position:relative;aspect-ratio:4/3;width:100%;background:linear-gradient(135deg,#3d5f8a,#17365D);overflow:hidden;display:grid;place-items:center;}' +
    '#pincrd-pins .pc-initials{font-family:Montserrat,sans-serif;font-size:28px;font-weight:800;color:rgba(255,255,255,.85);letter-spacing:.04em;}' +
    '#pincrd-pins .pc-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}' +
    '#pincrd-pins .pc-badge{position:absolute;top:8px;left:8px;z-index:1;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:#fff;color:var(--ink);padding:5px 8px;border-radius:999px;box-shadow:0 1px 4px rgba(0,0,0,.15);}' +
    '#pincrd-pins .pc-badge-ann{background:var(--navy);color:#fff;}' +
    '#pincrd-pins .pc-card-body{padding:12px 12px 14px;display:flex;flex-direction:column;gap:4px;flex:1;}' +
    '#pincrd-pins .pc-offer{font-size:15px;font-weight:800;line-height:1.25;}' +
    '#pincrd-pins .pc-biz{font-size:14px;color:var(--muted);}' +
    '#pincrd-pins .pc-ends{font-size:12px;font-weight:600;color:var(--muted);}' +
    '#pincrd-pins .pc-view{margin-top:auto;padding-top:8px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--navy);}' +
    '#pincrd-pins .pc-empty{grid-column:1 / -1;padding:24px 8px;text-align:center;color:var(--muted);font-size:15px;}' +
    '#pincrd-pins .pc-more{display:block;width:100%;margin-top:14px;font-size:14px;font-weight:600;padding:12px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink);cursor:pointer;}' +
    '#pincrd-pins button:focus-visible,#pincrd-pins a:focus-visible{outline:2px solid var(--navy);outline-offset:2px;}' +
    '#pincrd-pins .pc-pop{position:absolute;inset:0;z-index:20;background:rgba(15,20,30,.45);border-radius:4px;}' +
    '#pincrd-pins .pc-sheet{position:absolute;left:10px;right:10px;top:8px;margin:0 auto;max-width:460px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.25);}' +
    '#pincrd-pins .pc-close{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--ink);display:grid;place-items:center;cursor:pointer;z-index:2;}' +
    '#pincrd-pins .pc-body{padding:18px 18px 16px;}' +
    '#pincrd-pins .pc-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 44px 10px 0;}' +
    '#pincrd-pins .pc-tag{font-size:12px;font-weight:600;color:var(--muted);background:var(--field);border:1px solid var(--line);padding:3px 9px;border-radius:999px;}' +
    '#pincrd-pins .pc-tag-type{color:var(--navy);background:var(--soft);border-color:#c9d6e4;}' +
    '#pincrd-pins .pc-p-head{margin:0 0 6px;font-size:21px;font-weight:800;line-height:1.2;}' +
    '#pincrd-pins .pc-p-biz{font-size:16px;font-weight:700;}' +
    '#pincrd-pins .pc-p-ends{display:inline-block;margin-top:8px;font-size:13px;font-weight:700;color:var(--navy);background:var(--soft);padding:5px 10px;border-radius:8px;}' +
    '#pincrd-pins .pc-sec{border-top:1px solid var(--line);margin-top:14px;padding-top:12px;display:flex;flex-direction:column;gap:10px;}' +
    '#pincrd-pins .pc-h{margin:0;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--navy);}' +
    '#pincrd-pins .pc-text{margin:0;font-size:16px;line-height:1.5;}' +
    '#pincrd-pins .pc-muted{margin:0;font-size:15px;line-height:1.5;color:var(--muted);}' +
    '#pincrd-pins .pc-row{display:flex;flex-direction:column;gap:1px;}' +
    '#pincrd-pins .pc-label{font-size:13px;font-weight:700;}' +
    '#pincrd-pins .pc-val{font-size:15px;color:var(--muted);}' +
    '#pincrd-pins .pc-actions{display:flex;flex-direction:column;gap:10px;margin-top:16px;}' +
    '#pincrd-pins .pc-actions2{display:grid;grid-template-columns:1fr 1fr;gap:10px;}' +
    '#pincrd-pins .pc-actions2 .pc-btn:last-child:nth-child(odd){grid-column:1 / -1;}' +
    '#pincrd-pins .pc-btn{display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;font-weight:600;padding:12px 10px;border-radius:8px;text-decoration:none;background:#fff;color:var(--navy);border:1px solid var(--navy);}' +
    '#pincrd-pins .pc-btn-solid{background:var(--navy);color:#fff;}' +
    '#pincrd-pins .pc-fine{margin:14px 0 0;font-size:12px;line-height:1.45;color:var(--muted);}' +
    '#pincrd-pins .pc-fine a{color:var(--muted);}';
  var st = document.createElement('style');
  st.textContent = css;
  root.appendChild(st);

  /* Markup */
  var shell = document.createElement('div');
  shell.innerHTML =
    '<p class="pc-eyebrow">PinCrd</p>' +
    '<h2 class="pc-title">This week\u2019s pins</h2>' +
    '<p class="pc-sub">Specials and announcements from local businesses and neighbors. Tap a pin for details.</p>' +
    '<div class="pc-tabs" role="group" aria-label="Choose pin type"></div>' +
    '<div class="pc-search">' +
      '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '<input type="search" class="pc-q" placeholder="Search pins, places, or areas" aria-label="Search pins" autocomplete="off">' +
    '</div>' +
    '<div class="pc-chips" role="group" aria-label="Filter by category"></div>' +
    '<div class="pc-count" aria-live="polite"></div>' +
    '<div class="pc-grid"></div>' +
    '<button type="button" class="pc-more" hidden>Load more</button>' +
    '<div class="pc-pop" hidden>' +
      '<div class="pc-sheet" role="dialog" aria-modal="true" aria-labelledby="pc-p-head">' +
        '<button type="button" class="pc-close" aria-label="Close pin details"><svg aria-hidden="true" focusable="false" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
        '<div class="pc-body"></div>' +
      '</div>' +
    '</div>';
  while (shell.firstChild) root.appendChild(shell.firstChild);

  var tabs = root.querySelector('.pc-tabs');
  var q = root.querySelector('.pc-q');
  var chips = root.querySelector('.pc-chips');
  var count = root.querySelector('.pc-count');
  var grid = root.querySelector('.pc-grid');
  var more = root.querySelector('.pc-more');
  var pop = root.querySelector('.pc-pop');
  var sheet = root.querySelector('.pc-sheet');
  var body = root.querySelector('.pc-body');
  var closeBtn = root.querySelector('.pc-close');
  var state = { tab: 'all', cat: 'All', query: '', shown: PAGE_SIZE };
  var PINS = [];
  var lastFocus = null;

  /* Helpers */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function webUrl(u) { return typeof u === 'string' && /^https:\/\//i.test(u) ? u : ''; }
  function vegasNow() {
    try {
      var p = {};
      new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
    } catch (e) {
      var d = new Date();
      function z(n) { return ('0' + n).slice(-2); }
      return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes());
    }
  }
  function isLive(p) {
    var now = vegasNow();
    if (p.starts && now < p.starts + 'T06:00') return false;
    if (p.ends && now >= p.ends + 'T06:00') return false;
    return true;
  }
  function niceDate(v) {
    var a = String(v).split('-');
    var d = new Date(+a[0], +a[1] - 1, +a[2]);
    return DAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate();
  }
  function endsText(p) {
    if (p.ends && p.supplies) return 'Ends ' + niceDate(p.ends) + ' or while supplies last';
    if (p.ends) return 'Ends ' + niceDate(p.ends);
    if (p.supplies) return 'While supplies last';
    return '';
  }
  function initials(n) {
    return String(n).replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function (w) { return w[0]; }).join('').toUpperCase();
  }
  function imgSrc(v) {
    if (!v) return '';
    if (/^https:\/\//i.test(v)) return v;
    return /^[A-Za-z0-9._-]+$/.test(v) ? IMAGE_BASE + v : '';
  }
  function slug(v) { return String(v || 'pincrd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tag(url, p) {
    var sep = url.indexOf('?') > -1 ? '&' : '?';
    return url + sep + 'utm_source=pincrd&utm_medium=referral&utm_campaign=' + encodeURIComponent(slug(p.area));
  }
  function telHref(ph) { var d = String(ph).replace(/[^0-9+]/g, ''); return d ? 'tel:' + d : ''; }
  function mapHref(a) {
    var full = /,\s*NV\b/i.test(a) ? a : a + ', Las Vegas, NV';
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(full);
  }

  /* Filtering */
  function inTab(p) { return state.tab === 'all' || p.type === state.tab; }
  function matches(p) {
    if (!inTab(p)) return false;
    if (state.cat !== 'All' && p.category !== state.cat) return false;
    if (!state.query) return true;
    return [p.poster, p.headline, p.category, p.area, p.about, p.details].join(' ').toLowerCase().indexOf(state.query) > -1;
  }
  function order(a, b) {
    if (a.starts !== b.starts) return a.starts < b.starts ? 1 : -1;
    return a._i - b._i;
  }

  /* Render */
  function renderTabs() {
    tabs.innerHTML = TABS.map(function (t) {
      return '<button type="button" class="pc-tab" data-tab="' + t.key + '" aria-pressed="' + (state.tab === t.key) + '">' + esc(t.label) + '</button>';
    }).join('');
  }
  function renderChips() {
    var present = CATS.filter(function (c) {
      return PINS.some(function (p) { return inTab(p) && p.category === c; });
    });
    if (present.length < 2) { chips.hidden = true; chips.innerHTML = ''; state.cat = 'All'; return; }
    chips.hidden = false;
    chips.innerHTML = ['All'].concat(present).map(function (c) {
      return '<button type="button" class="pc-chip" data-cat="' + esc(c) + '" aria-pressed="' + (state.cat === c) + '">' + esc(c) + '</button>';
    }).join('');
  }
  function card(p) {
    var src = imgSrc(p.image);
    var ann = p.type === 'announcement';
    var ends = endsText(p);
    return '<button type="button" class="pc-card" data-i="' + p._i + '">' +
      '<span class="pc-img">' +
        '<span class="pc-initials" aria-hidden="true">' + esc(initials(p.poster)) + '</span>' +
        (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()">' : '') +
        '<span class="pc-badge' + (ann ? ' pc-badge-ann' : '') + '">' + esc(TYPE_LABEL[p.type] || 'Pin') + '</span>' +
      '</span>' +
      '<span class="pc-card-body">' +
        '<span class="pc-offer">' + esc(p.headline) + '</span>' +
        '<span class="pc-biz">' + esc(p.poster) + '</span>' +
        (ends ? '<span class="pc-ends">' + esc(ends) + '</span>' : '') +
        '<span class="pc-view">View pin</span>' +
      '</span>' +
    '</button>';
  }
  function renderGrid() {
    var list = PINS.filter(matches).sort(order);
    count.textContent = list.length + (list.length === 1 ? ' pin' : ' pins');
    if (!list.length) {
      grid.innerHTML = '<div class="pc-empty">' + (state.query ? 'No pins match that search.' : 'Nothing pinned here right now. New pins go up every Thursday.') + '</div>';
      more.hidden = true;
      return;
    }
    grid.innerHTML = list.slice(0, state.shown).map(card).join('');
    more.hidden = list.length <= state.shown;
  }
  function renderAll() { renderTabs(); renderChips(); renderGrid(); }

  /* Popup */
  function detailBody(p) {
    var ends = endsText(p);
    var btns = [];
    var main = p.button && webUrl(p.button.url);
    var solid = main ? ('<a class="pc-btn pc-btn-solid" href="' + esc(tag(main, p)) + '" target="_blank" rel="noopener noreferrer">' + esc(p.button.label || 'Learn more') + '</a>') : '';
    if (p.phone && telHref(p.phone)) btns.push('<a class="pc-btn" href="' + esc(telHref(p.phone)) + '">Call</a>');
    if (p.address) btns.push('<a class="pc-btn" href="' + esc(mapHref(p.address)) + '" target="_blank" rel="noopener noreferrer">Directions</a>');
    var site = webUrl(p.website);
    if (site) btns.push('<a class="pc-btn" href="' + esc(tag(site, p)) + '" target="_blank" rel="noopener noreferrer">Website</a>');

    return '<div class="pc-tags">' +
        '<span class="pc-tag pc-tag-type">' + esc(TYPE_LABEL[p.type] || 'Pin') + '</span>' +
        (p.category ? '<span class="pc-tag">' + esc(p.category) + '</span>' : '') +
        (p.area ? '<span class="pc-tag">' + esc(p.area) + '</span>' : '') +
      '</div>' +
      '<h3 class="pc-p-head" id="pc-p-head">' + esc(p.headline) + '</h3>' +
      '<div class="pc-p-biz">' + esc(p.poster) + '</div>' +
      (ends ? '<div class="pc-p-ends">' + esc(ends) + '</div>' : '') +
      '<div class="pc-sec">' +
        '<p class="pc-h">Details</p>' +
        '<p class="pc-text">' + esc(p.details) + '</p>' +
        (p.howTo ? '<div class="pc-row"><span class="pc-label">Good to know</span><span class="pc-val">' + esc(p.howTo) + '</span></div>' : '') +
        (p.address ? '<div class="pc-row"><span class="pc-label">Where</span><span class="pc-val">' + esc(p.address) + '</span></div>' : '') +
        (p.phone ? '<div class="pc-row"><span class="pc-label">Phone</span><span class="pc-val">' + esc(p.phone) + '</span></div>' : '') +
      '</div>' +
      (p.about ? '<div class="pc-sec"><p class="pc-h">About ' + esc(p.poster) + '</p><p class="pc-muted">' + esc(p.about) + '</p></div>' : '') +
      ((solid || btns.length) ? '<div class="pc-actions">' + solid + (btns.length ? '<div class="pc-actions2">' + btns.join('') + '</div>' : '') + '</div>' : '') +
      '<p class="pc-fine">Pins are paid listings posted by local businesses and neighbors; nonprofits post free. Each poster is responsible for their pin. Details may change, so please confirm before you go. <a href="https://sixcrdpolicies.sixcrd.com/" target="_blank" rel="noopener noreferrer">Terms and Privacy</a></p>';
  }
  function placeSheet(cardEl) {
    var rootRect = root.getBoundingClientRect();
    var cardTop = cardEl ? cardEl.getBoundingClientRect().top - rootRect.top : 0;
    var sheetH = sheet.offsetHeight;
    if (root.offsetHeight < sheetH + 16) root.style.minHeight = (sheetH + 16) + 'px';
    var top = Math.max(8, Math.min(cardTop - 8, root.offsetHeight - sheetH - 8));
    sheet.style.top = top + 'px';
    try { sheet.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }
  function openPop(i, cardEl) {
    var p = PINS.filter(function (x) { return x._i === i; })[0];
    if (!p) return;
    body.innerHTML = detailBody(p);
    lastFocus = document.activeElement;
    pop.hidden = false;
    placeSheet(cardEl);
    try { closeBtn.focus({ preventScroll: true }); } catch (e) { closeBtn.focus(); }
  }
  function closePop() {
    pop.hidden = true;
    root.style.minHeight = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); } }
  }

  /* Events */
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (!b) return;
    state.tab = b.getAttribute('data-tab'); state.cat = 'All'; state.shown = PAGE_SIZE;
    renderAll();
  });
  chips.addEventListener('click', function (e) {
    var c = e.target.closest('[data-cat]');
    if (!c) return;
    state.cat = c.getAttribute('data-cat'); state.shown = PAGE_SIZE;
    renderChips(); renderGrid();
  });
  q.addEventListener('input', function () {
    state.query = q.value.trim().toLowerCase(); state.shown = PAGE_SIZE;
    renderGrid();
  });
  more.addEventListener('click', function () { state.shown += PAGE_SIZE; renderGrid(); });
  grid.addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]');
    if (c) openPop(parseInt(c.getAttribute('data-i'), 10), c);
  });
  closeBtn.addEventListener('click', closePop);
  pop.addEventListener('click', function (e) { if (e.target === pop) closePop(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) closePop(); });

  /* Data */
  function start() {
    var raw = Array.isArray(window.PINCRD_BOARD) ? window.PINCRD_BOARD : [];
    PINS = raw.map(function (p, i) { var o = {}; for (var k in p) o[k] = p[k]; o._i = i; return o; })
      .filter(function (p) { return p && p.headline && p.poster && isLive(p); });
    renderAll();
  }
  if (Array.isArray(window.PINCRD_BOARD)) { start(); return; }
  count.textContent = 'Loading pins\u2026';
  var ds = document.createElement('script');
  var stamp = vegasNow().slice(0, 13).replace(/[^0-9]/g, '');
  ds.src = BASE + 'pins-data.js?v=' + stamp;
  ds.onload = start;
  ds.onerror = function () {
    count.textContent = '';
    grid.innerHTML = '<div class="pc-empty">Pins could not load right now. Please try again in a moment.</div>';
  };
  document.head.appendChild(ds);
})();
