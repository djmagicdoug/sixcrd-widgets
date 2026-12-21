/* PinCrd corkboard, presented by SixCrd */
(function () {
  var me = document.currentScript;
  var root = document.getElementById('pincrd-pins');
  if (!root || root.getAttribute('data-ready')) return;
  root.setAttribute('data-ready', '1');

  var BASE = me && me.src ? me.src.replace(/[^\/]*$/, '') : 'https://sixcrd-widgets.pages.dev/pincrd/board/';
  var IMAGE_BASE = BASE.replace(/[^\/]+\/$/, '') + 'images/';
  var PAGE_SIZE = 30;
  var TYPES = [{ key: 'special', label: 'Specials' }, { key: 'announcement', label: 'Announcements' }];
  var TYPE_LABEL = { special: 'Special', announcement: 'Announcement' };
  var CATS = ['Eat & Drink', 'Retail', 'Services', 'Arts & Entertainment'];
  var CAT_ICON = { 'Eat & Drink': '\uD83C\uDF7D\uFE0F', 'Retail': '\uD83D\uDECD\uFE0F', 'Services': '\uD83D\uDEE0\uFE0F', 'Arts & Entertainment': '\uD83C\uDFB5' };
  var PIN_COLOR = { special: '#b7443c', announcement: '#d5a127' };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (!document.getElementById('pc-fonts')) {
    var lf = document.createElement('link');
    lf.id = 'pc-fonts'; lf.rel = 'stylesheet';
    lf.href = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@600;700;800&display=swap';
    document.head.appendChild(lf);
  }

  var H = 'Montserrat,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
  var css = '' +
    '#pincrd-pins{--ink:#24344a;--muted:#5f5b54;--paper:#fffefa;--edge:#ded5c6;--line:#e3dbd0;--navy:#17365d;' +
    'box-sizing:border-box;font-family:Lato,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;font-size:16px;line-height:1.4;color:var(--ink);max-width:620px;margin:0 auto;padding:8px 6px;}' +
    '#pincrd-pins *,#pincrd-pins *::before,#pincrd-pins *::after{box-sizing:border-box;}' +
    '#pincrd-pins button,#pincrd-pins input{font:inherit;}' +
    '#pincrd-pins button,#pincrd-pins a{-webkit-tap-highlight-color:transparent;}' +
    '#pincrd-pins button:focus-visible,#pincrd-pins a:focus-visible,#pincrd-pins input:focus-visible{outline:3px solid #477ca9;outline-offset:2px;}' +
    '#pincrd-pins [hidden]{display:none !important;}' +
    '#pincrd-pins .pc-search{position:relative;display:block;margin:0 0 8px;}' +
    '#pincrd-pins .pc-search svg{position:absolute;left:12px;top:13px;pointer-events:none;color:var(--muted);}' +
    '#pincrd-pins .pc-search input{width:100%;height:42px;padding:0 12px 0 36px;border:1px solid #c9bfaf;border-radius:6px;background:var(--paper);color:var(--ink);font-size:16px;}' +
    '#pincrd-pins .pc-filters{display:flex;align-items:center;gap:5px;overflow-x:auto;padding:2px 1px 6px;margin-bottom:6px;scrollbar-width:none;}' +
    '#pincrd-pins .pc-filters::-webkit-scrollbar{display:none;}' +
    '#pincrd-pins .pc-group{display:flex;align-items:center;gap:5px;flex:none;}' +
    '#pincrd-pins .pc-divider{flex:none;width:1px;height:22px;background:#c9bfaf;margin:0 3px;}' +
    '#pincrd-pins .pc-filter{flex:none;border:1px solid #c9bfaf;border-radius:20px;background:var(--paper);color:var(--ink);white-space:nowrap;font-family:' + H + ';font-size:12px;font-weight:700;padding:7px 11px;cursor:pointer;}' +
    '#pincrd-pins .pc-filter[aria-pressed="true"]{background:var(--navy);color:#fff;border-color:var(--navy);}' +
    '#pincrd-pins .pc-count{font-size:13px;color:var(--muted);margin:0 2px 6px;}' +
    '#pincrd-pins .pc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}' +
    '#pincrd-pins .pc-card{position:relative;display:flex;flex-direction:column;text-align:left;min-width:0;min-height:140px;padding:12px 10px 9px;background:var(--paper);border:1px solid var(--edge);border-radius:4px;color:var(--ink);box-shadow:1px 3px 5px rgba(48,32,13,.16);cursor:pointer;overflow:hidden;}' +
    '#pincrd-pins .pc-card:hover{border-color:#9e8e79;}' +
    '#pincrd-pins .pc-top{display:flex;gap:7px;align-items:center;min-height:42px;margin-bottom:8px;padding-right:14px;}' +
    '#pincrd-pins .pc-thumb{width:40px;height:40px;flex:none;display:grid;place-items:center;background:#eeeae3;border:1px solid #ded8ce;border-radius:3px;overflow:hidden;font-size:20px;line-height:1;}' +
    '#pincrd-pins .pc-thumb img{width:100%;height:100%;object-fit:cover;background:#fff;display:block;}' +
    '#pincrd-pins .pc-thumb img.pc-logo{object-fit:contain;padding:2px;}' +
    '#pincrd-pins .pc-id{min-width:0;flex:1;}' +
    '#pincrd-pins .pc-name{display:block;font-family:' + H + ';font-size:13px;font-weight:700;line-height:1.18;overflow-wrap:anywhere;}' +
    '#pincrd-pins .pc-kind{display:block;font-size:13px;line-height:1.2;color:var(--muted);margin-top:2px;overflow-wrap:anywhere;}' +
    '#pincrd-pins .pc-pin{position:absolute;top:2px;right:3px;width:22px;height:27px;pointer-events:none;filter:drop-shadow(1px 1px 1px rgba(0,0,0,.2));}' +
    '#pincrd-pins .pc-head{font-family:' + H + ';font-size:18px;line-height:1.15;color:var(--navy);font-weight:800;letter-spacing:-.3px;overflow-wrap:anywhere;}' +
    '#pincrd-pins .pc-sub{font-size:14px;line-height:1.25;color:#383a36;margin-top:3px;overflow-wrap:anywhere;}' +
    '#pincrd-pins .pc-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:auto;padding-top:7px;color:var(--muted);font-size:12px;}' +
    '#pincrd-pins .pc-flag{font-family:' + H + ';font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--navy);border:1px solid #c9d6e4;background:#e8edf4;border-radius:4px;padding:1px 5px;margin-left:4px;}' +
    '#pincrd-pins .pc-sr{position:absolute !important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}' +
    '#pincrd-pins .pc-flyer{margin:0 0 14px;}' +
    '#pincrd-pins .pc-flyer a{display:block;border-radius:6px;overflow:hidden;border:1px solid var(--edge);background:#f3efe8;}' +
    '#pincrd-pins .pc-flyer img{display:block;width:100%;height:auto;}' +
    '#pincrd-pins .pc-flyer figcaption{margin-top:5px;font-size:13px;color:var(--muted);text-align:center;}' +
    '#pincrd-pins .pc-empty{grid-column:1 / -1;background:var(--paper);border:1px solid var(--edge);padding:18px;text-align:center;border-radius:4px;color:var(--muted);}' +
    '#pincrd-pins .pc-more{display:block;width:100%;margin-top:12px;font-family:' + H + ';font-size:14px;font-weight:700;padding:11px;border-radius:20px;border:1px solid #c9bfaf;background:var(--paper);color:var(--navy);cursor:pointer;}' +
    '#pincrd-pins .pc-modal{position:fixed;inset:auto;left:var(--pc-x,50%);top:var(--pc-y,50%);transform:translate(-50%,-50%);margin:0;border:0;padding:0;width:var(--pc-w,min(430px,calc(100% - 24px)));max-width:none;max-height:var(--pc-h,calc(100dvh - 24px));border-radius:10px;background:var(--paper);color:var(--ink);box-shadow:0 12px 40px rgba(0,0,0,.33);overflow:hidden;}' +
    '#pincrd-pins .pc-modal[open]{display:flex;flex-direction:column;}' +
    '#pincrd-pins .pc-modal::backdrop{background:rgba(32,25,15,.6);}' +
    '#pincrd-pins .pc-inner{display:flex;flex-direction:column;min-height:0;max-height:var(--pc-h,calc(100dvh - 24px));width:100%;overflow:hidden;}' +
    '#pincrd-pins .pc-mhead{position:relative;display:flex;align-items:center;gap:11px;padding:14px 50px 12px 16px;flex:none;border-bottom:1px solid var(--line);}' +
    '#pincrd-pins .pc-mhead .pc-thumb{width:54px;height:54px;font-size:26px;}' +
    '#pincrd-pins .pc-mhead .pc-name{font-size:17px;}' +
    '#pincrd-pins .pc-mhead .pc-kind{font-size:14px;}' +
    '#pincrd-pins .pc-close{position:absolute;right:9px;top:9px;width:38px;height:38px;border:0;border-radius:50%;background:#eeeae3;color:var(--ink);display:grid;place-items:center;cursor:pointer;}' +
    '#pincrd-pins .pc-mbody{padding:16px;overflow:auto;min-height:0;overscroll-behavior:contain;}' +
    '#pincrd-pins .pc-tags{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px;}' +
    '#pincrd-pins .pc-tag{font-family:' + H + ';font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);background:#f3efe8;border:1px solid var(--edge);padding:3px 8px;border-radius:20px;}' +
    '#pincrd-pins .pc-mtitle{font-family:' + H + ';font-size:26px;color:var(--navy);font-weight:800;line-height:1.12;margin:0;}' +
    '#pincrd-pins .pc-msub{font-size:17px;font-weight:700;margin:5px 0 0;}' +
    '#pincrd-pins .pc-ends{display:inline-block;margin-top:10px;font-family:' + H + ';font-size:13px;font-weight:700;color:var(--navy);background:#e8edf4;padding:5px 10px;border-radius:6px;}' +
    '#pincrd-pins .pc-detail{padding-top:11px;margin-top:12px;border-top:1px solid var(--line);font-size:16px;line-height:1.45;}' +
    '#pincrd-pins .pc-detail strong{display:block;margin-bottom:3px;font-family:' + H + ';font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--navy);}' +
    '#pincrd-pins .pc-detail-muted{color:var(--muted);}' +
    '#pincrd-pins .pc-fine{margin:14px 0 0;font-size:12px;line-height:1.45;color:var(--muted);}' +
    '#pincrd-pins .pc-fine a{color:var(--muted);}' +
    '#pincrd-pins .pc-links{flex:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:12px 16px 14px;border-top:1px solid var(--line);background:var(--paper);}' +
    '#pincrd-pins .pc-links:empty{display:none;}' +
    '#pincrd-pins .pc-action{display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;padding:9px 6px;border:1px solid var(--navy);border-radius:6px;background:var(--paper);color:var(--navy);text-decoration:none;font-family:' + H + ';font-size:14px;font-weight:700;}' +
    '#pincrd-pins .pc-action-main{background:var(--navy);color:#fff;}' +
    '#pincrd-pins .pc-links .pc-action:last-child:nth-child(odd){grid-column:1 / -1;}' +
    '#pincrd-pins.pc-page{max-width:1200px;padding:8px 12px 16px;}' +
    '@media(min-width:700px){#pincrd-pins.pc-page .pc-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;}}' +
    '@media(min-width:1024px){#pincrd-pins.pc-page .pc-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;}}' +
    '@media(min-width:700px){#pincrd-pins.pc-page .pc-search{max-width:520px;}}' +
    '@media(max-width:350px){#pincrd-pins{padding:6px 3px;}#pincrd-pins .pc-grid{gap:6px;}#pincrd-pins .pc-card{padding:10px 7px 8px;}#pincrd-pins .pc-top{gap:5px;padding-right:10px;}#pincrd-pins .pc-thumb{width:34px;height:34px;font-size:17px;}#pincrd-pins .pc-head{font-size:16px;}}';
  if (root.getAttribute('data-layout') === 'page') root.classList.add('pc-page');
  var st = document.createElement('style');
  st.textContent = css;
  root.appendChild(st);

  var shell = document.createElement('div');
  shell.innerHTML =
    '<label class="pc-search"><svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.7" cy="10.7" r="7"/><path d="m16 16 5 5"/></svg>' +
    '<input type="search" aria-label="Search pins" placeholder="Search pins, businesses, areas" autocomplete="off"></label>' +
    '<div class="pc-filters"></div>' +
    '<div class="pc-count" aria-live="polite"></div>' +
    '<div class="pc-grid"></div>' +
    '<button type="button" class="pc-more" hidden>Load more pins</button>' +
    '<dialog class="pc-modal" aria-labelledby="pc-mtitle"><div class="pc-inner"></div></dialog>';
  while (shell.firstChild) root.appendChild(shell.firstChild);

  var search = root.querySelector('.pc-search input');
  var filters = root.querySelector('.pc-filters');
  var count = root.querySelector('.pc-count');
  var grid = root.querySelector('.pc-grid');
  var more = root.querySelector('.pc-more');
  var modal = root.querySelector('.pc-modal');
  var inner = root.querySelector('.pc-inner');
  var state = { type: 'all', cat: 'all', shown: PAGE_SIZE };
  var PINS = [];
  var lastCard = null;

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
    } catch (e) { return new Date().toISOString().slice(0, 16); }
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
  function shortDate(v) {
    var a = String(v).split('-');
    return MONTHS[+a[1] - 1] + ' ' + (+a[2]);
  }
  function endsText(p) {
    if (p.ends && p.supplies) return 'Ends ' + niceDate(p.ends) + ' or while supplies last';
    if (p.ends) return 'Ends ' + niceDate(p.ends);
    if (p.supplies) return 'While supplies last';
    return '';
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
  function telHref(ph) { var d = String(ph || '').replace(/[^0-9+]/g, ''); return d.length >= 7 ? 'tel:' + d : ''; }
  function mapHref(a) {
    var full = /,\s*NV\b/i.test(a) ? a : a + ', Las Vegas, NV';
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(full);
  }
  function pinColor(p) { return PIN_COLOR[p.type] || '#3e4142'; }

  function thumb(p) {
    var src = imgSrc(p.image) || imgSrc(p.flyer);
    var icon = '<span aria-hidden="true">' + (CAT_ICON[p.category] || '\uD83D\uDCCC') + '</span>';
    if (!src) return '<span class="pc-thumb" aria-hidden="true">' + icon + '</span>';
    return '<span class="pc-thumb" aria-hidden="true" data-icon="' + esc(CAT_ICON[p.category] || '\uD83D\uDCCC') + '">' +
      '<img class="' + (p.image && p.imageType === 'logo' ? 'pc-logo' : '') + '" src="' + esc(src) + '" alt="" loading="lazy"></span>';
  }
  function identity(p, tagName) {
    return '<span class="pc-id"><span class="pc-name"' + (tagName ? ' id="pc-mname"' : '') + '>' + esc(p.poster) + '</span>' +
      (p.kind || p.category ? '<span class="pc-kind">' + esc(p.kind || p.category) + '</span>' : '') + '</span>';
  }
  function pushpin(p) {
    var c = pinColor(p);
    return '<svg class="pc-pin" viewBox="0 0 28 34" aria-hidden="true" focusable="false"><g transform="rotate(25 14 16)"><path d="M14 19v12" stroke="#77736e" stroke-width="1.8" stroke-linecap="round"/><path d="M9 8L10 16 6 19Q14 23 22 19L18 16 19 8Z" fill="' + c + '"/><ellipse cx="14" cy="19" rx="8" ry="3.2" fill="' + c + '"/><ellipse cx="14" cy="19.7" rx="7" ry="2" fill="#000" opacity=".11"/><ellipse cx="14" cy="7" rx="7" ry="4.5" fill="' + c + '"/><ellipse cx="12" cy="5.8" rx="3.5" ry="1.5" fill="#fff" opacity=".4"/></g></svg>';
  }

  function matches(p, words) {
    if (state.type !== 'all' && p.type !== state.type) return false;
    if (state.cat !== 'all' && p.category !== state.cat) return false;
    if (!words.length) return true;
    var text = [p.poster, p.kind, p.category, TYPE_LABEL[p.type], p.headline, p.sub, p.area, p.keywords, p.details, p.about].join(' ').toLowerCase();
    return words.every(function (w) { return text.indexOf(w) > -1; });
  }
  function order(a, b) {
    if (a.starts !== b.starts) return a.starts < b.starts ? 1 : -1;
    return a._i - b._i;
  }

  function renderFilters() {
    var cats = CATS.filter(function (c) { return PINS.some(function (p) { return p.category === c; }); });
    function btn(group, key, label, on) {
      return '<button type="button" class="pc-filter" data-group="' + group + '" data-key="' + esc(key) + '" aria-pressed="' + on + '">' + esc(label) + '</button>';
    }
    var allOn = state.type === 'all' && state.cat === 'all';
    filters.innerHTML =
      '<div class="pc-group" role="group" aria-label="Filter pins">' +
        btn('type', 'all', 'All', allOn) +
        TYPES.map(function (t) { return btn('type', t.key, t.label, state.type === t.key); }).join('') +
        (cats.length > 1 ? '<span class="pc-divider" aria-hidden="true"></span>' +
          cats.map(function (c) { return btn('cat', c, c, state.cat === c); }).join('') : '') +
      '</div>';
  }

  function card(p) {
    var ends = p.ends ? 'Ends ' + shortDate(p.ends) : (p.supplies ? 'While supplies last' : '');
    var hasFlyer = !!imgSrc(p.flyer);
    return '<button type="button" class="pc-card" data-i="' + p._i + '">' +
      pushpin(p) +
      '<span class="pc-top">' + thumb(p) + identity(p) + '</span>' +
      '<span class="pc-head">' + esc(p.headline) + '</span>' +
      (p.sub ? '<span class="pc-sub">' + esc(p.sub) + '</span>' : '') +
      '<span class="pc-sr">, ' + esc(TYPE_LABEL[p.type] || 'Pin') + ', </span>' +
      '<span class="pc-foot"><span>' + esc(ends) + (hasFlyer ? '<span class="pc-sr">, </span><span class="pc-flag">Flyer</span>' : '') + '<span class="pc-sr">. View details</span></span><svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 5 7 7-7 7"/></svg></span>' +
    '</button>';
  }
  function renderGrid() {
    var words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var list = PINS.filter(function (p) { return matches(p, words); }).sort(order);
    count.textContent = list.length + (list.length === 1 ? ' pin' : ' pins');
    if (!list.length) {
      grid.innerHTML = '<div class="pc-empty">' + (words.length ? 'No pins match that search.' : 'Nothing pinned here right now. New pins go up every Thursday.') + '</div>';
      more.hidden = true;
      return;
    }
    grid.innerHTML = list.slice(0, state.shown).map(card).join('');
    more.hidden = list.length <= state.shown;
  }

  var NEWTAB = '<span class="pc-sr"> (opens in a new tab)</span>';
  function detail(label, value, muted) {
    return value ? '<div class="pc-detail' + (muted ? ' pc-detail-muted' : '') + '"><strong>' + esc(label) + '</strong>' + esc(value) + '</div>' : '';
  }
  function detailHtml(p) {
    var links = [];
    (p.buttons || []).slice(0, 2).forEach(function (b, n) {
      var u = b && webUrl(b.url);
      if (u && b.label) links.push('<a class="pc-action' + (n === 0 ? ' pc-action-main' : '') + '" href="' + esc(tag(u, p)) + '" target="_blank" rel="noopener noreferrer">' + esc(b.label) + NEWTAB + '</a>');
    });
    if (telHref(p.phone)) links.push('<a class="pc-action' + (links.length ? '' : ' pc-action-main') + '" href="' + esc(telHref(p.phone)) + '">Call</a>');
    if (p.address) links.push('<a class="pc-action' + (links.length ? '' : ' pc-action-main') + '" href="' + esc(mapHref(p.address)) + '" target="_blank" rel="noopener noreferrer">Directions' + NEWTAB + '</a>');
    var where = p.address || '';
    var fsrc = imgSrc(p.flyer);
    var flyer = fsrc ? '<figure class="pc-flyer"><a href="' + esc(fsrc) + '" target="_blank" rel="noopener noreferrer">' +
      '<img src="' + esc(fsrc) + '" alt="Flyer for ' + esc(p.headline + ', ' + p.poster) + '. All details are written below.">' +
      '<span class="pc-sr"> Open the flyer full size (opens in a new tab)</span></a>' +
      '<figcaption aria-hidden="true">Tap the flyer to see it full size</figcaption></figure>' : '';
    var ends = endsText(p);
    return '<div class="pc-mhead">' + thumb(p) + identity(p, true) +
        '<button type="button" class="pc-close" aria-label="Close pin details"><svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>' +
      '<div class="pc-mbody">' + flyer +
        '<div class="pc-tags">' +
          '<span class="pc-tag">' + esc(TYPE_LABEL[p.type] || 'Pin') + '</span>' +
          (p.category ? '<span class="pc-tag">' + esc(p.category) + '</span>' : '') +
          (p.area ? '<span class="pc-tag">' + esc(p.area) + '</span>' : '') +
        '</div>' +
        '<h3 class="pc-mtitle" id="pc-mtitle">' + esc(p.headline) + '</h3>' +
        (p.sub ? '<p class="pc-msub">' + esc(p.sub) + '</p>' : '') +
        (ends ? '<span class="pc-ends">' + esc(ends) + '</span>' : '') +
        detail('Details', p.details) +
        detail('Good to know', p.goodToKnow) +
        detail('Where', where) +
        detail('About ' + p.poster, p.about, true) +
        '<p class="pc-fine">Pins are paid listings posted by local businesses and independent pros. Each poster is responsible for their pin. Details may change, so please confirm before you go. <a href="https://sixcrdpolicies.sixcrd.com/" target="_blank" rel="noopener noreferrer">Terms and Privacy' + NEWTAB + '</a></p>' +
      '</div>' +
      '<div class="pc-links">' + links.join('') + '</div>';
  }

  /* Pop-up sizing: fits the visible part of the page, even inside an embedded frame */
  var probe = null, positionTimer = null, observer = null, measureTimeout = null, opening = false;
  function localViewport() {
    var v = window.visualViewport;
    return { left: v ? v.offsetLeft : 0, top: v ? v.offsetTop : 0, width: v ? v.width : window.innerWidth, height: v ? v.height : window.innerHeight };
  }
  function placeDialog(r) {
    if (!r || r.width < 1 || r.height < 1) r = localViewport();
    var gap = Math.min(12, r.height / 8, r.width / 8);
    modal.style.setProperty('--pc-x', (r.left + r.width / 2) + 'px');
    modal.style.setProperty('--pc-y', (r.top + r.height / 2) + 'px');
    modal.style.setProperty('--pc-w', Math.max(1, Math.min(430, r.width - gap * 2)) + 'px');
    modal.style.setProperty('--pc-h', Math.max(1, r.height - gap * 2) + 'px');
  }
  function measureVisible(done) {
    if (observer) return;
    if (!('IntersectionObserver' in window) || !document.body) { placeDialog(localViewport()); if (done) done(); return; }
    if (!probe) {
      probe = document.createElement('div');
      probe.setAttribute('aria-hidden', 'true');
      probe.style.cssText = 'position:fixed;inset:0;pointer-events:none;opacity:0;z-index:-1;';
      document.body.appendChild(probe);
    }
    var complete = false;
    function finish(r) {
      if (complete) return;
      complete = true;
      clearTimeout(measureTimeout);
      if (observer) observer.disconnect();
      observer = null;
      placeDialog(r);
      if (done) done();
    }
    observer = new IntersectionObserver(function (entries) {
      var r = entries[0] && entries[0].intersectionRect;
      finish(r && r.width > 0 && r.height > 0 ? r : localViewport());
    });
    observer.observe(probe);
    measureTimeout = setTimeout(function () { finish(localViewport()); }, 200);
  }
  function openPin(i, cardEl) {
    if (opening || modal.open) return;
    var p = PINS.filter(function (x) { return x._i === i; })[0];
    if (!p) return;
    opening = true; lastCard = cardEl;
    inner.innerHTML = detailHtml(p);
    measureVisible(function () {
      opening = false;
      if (!root.isConnected) return;
      if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
      var mb = inner.querySelector('.pc-mbody'); if (mb) mb.scrollTop = 0;
      var cb = inner.querySelector('.pc-close');
      try { cb.focus({ preventScroll: true }); } catch (e) { cb.focus(); }
      positionTimer = setInterval(function () { if (modal.open) measureVisible(); }, 250);
    });
  }
  function closePin() { if (typeof modal.close === 'function') modal.close(); else { modal.removeAttribute('open'); onClosed(); } }
  function onClosed() {
    clearInterval(positionTimer); clearTimeout(measureTimeout);
    if (observer) observer.disconnect();
    observer = null;
    if (probe) { probe.remove(); probe = null; }
    if (lastCard && lastCard.isConnected) { try { lastCard.focus({ preventScroll: true }); } catch (e) { lastCard.focus(); } }
  }

  filters.addEventListener('click', function (e) {
    var b = e.target.closest('[data-group]');
    if (!b) return;
    var g = b.getAttribute('data-group'), k = b.getAttribute('data-key');
    /* One filter at a time: picking any button clears the others */
    if (g === 'type') { state.type = k; state.cat = 'all'; }
    else { state.cat = k; state.type = 'all'; }
    state.shown = PAGE_SIZE;
    renderFilters(); renderGrid();
  });
  search.addEventListener('input', function () { state.shown = PAGE_SIZE; renderGrid(); });
  more.addEventListener('click', function () { state.shown += PAGE_SIZE; renderGrid(); });
  grid.addEventListener('click', function (e) {
    var c = e.target.closest('[data-i]');
    if (c) openPin(parseInt(c.getAttribute('data-i'), 10), c);
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal || e.target.closest('.pc-close')) closePin();
  });
  modal.addEventListener('close', onClosed);
  root.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.parentElement && t.parentElement.classList.contains('pc-thumb')) {
      var th = t.parentElement;
      th.textContent = th.getAttribute('data-icon') || '';
    }
  }, true);

  function start() {
    var raw = Array.isArray(window.PINCRD_BOARD) ? window.PINCRD_BOARD : [];
    PINS = raw.map(function (p, i) { var o = {}; for (var k in p) o[k] = p[k]; o._i = i; return o; })
      .filter(function (p) { return p && p.headline && p.poster && isLive(p); });
    renderFilters(); renderGrid();
  }
  if (Array.isArray(window.PINCRD_BOARD)) { start(); return; }
  count.textContent = 'Loading pins\u2026';
  var ds = document.createElement('script');
  ds.src = BASE + 'pins-data.js?v=' + vegasNow().slice(0, 13).replace(/[^0-9]/g, '');
  ds.onload = start;
  ds.onerror = function () {
    count.textContent = '';
    grid.innerHTML = '<div class="pc-empty">Pins could not load right now. Please try again in a moment.</div>';
  };
  document.head.appendChild(ds);
})();
