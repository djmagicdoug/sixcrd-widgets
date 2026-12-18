/* Menu15 Nearby. Listings come from nearby-data.js in this folder. */
(function(){

  "use strict";

  const FONTS = "https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@700;800&display=swap";

  const CSS = "\n#menu15-nearby {\n  --accent:#176B87;\n  --coral:#C25440;\n  --ink:#1E2930;\n  --muted:#566570;\n  --bg:#F7F9FA;\n  --soft:#E9EFF2;\n  --line:#D5DFE5;\n  font-family:Lato,Arial,Helvetica,sans-serif;\n  color:var(--ink);\n  background:var(--bg);\n  max-width:1100px;\n  margin:auto;\n  padding:16px 14px 24px;\n  font-size:16px;\n  line-height:1.6;\n}\n#menu15-nearby * {box-sizing:border-box}\n#menu15-nearby [hidden] {display:none!important}\n#menu15-nearby button,\n#menu15-nearby input {font:inherit}\n#menu15-nearby button {cursor:pointer}\n#menu15-nearby a {text-decoration:none}\n\n#menu15-nearby .nb-eyebrow {\n  color:var(--accent);\n  font-size:12px;\n  font-weight:700;\n  letter-spacing:1.5px;\n  text-transform:uppercase;\n  margin:0 0 5px;\n}\n#menu15-nearby .nb-title {\n  font:800 26px/1.2 Montserrat,Arial,sans-serif;\n  margin:0 0 12px;\n}\n#menu15-nearby .nb-intro {\n  font-size:16px;\n  line-height:1.6;\n  color:var(--muted);\n  margin:0 0 20px;\n}\n#menu15-nearby .nb-search {\n  width:100%;\n  height:48px;\n  padding:12px;\n  border:1px solid var(--line);\n  border-radius:8px;\n  background:#fff;\n  color:var(--ink);\n  font-size:16px;\n}\n#menu15-nearby .nb-tabs {\n  display:flex;\n  gap:7px;\n  overflow-x:auto;\n  padding:12px 0;\n  scrollbar-width:thin;\n}\n#menu15-nearby .nb-tab {\n  flex:0 0 auto;\n  padding:9px 13px;\n  border:1px solid var(--line);\n  background:var(--soft);\n  color:var(--ink);\n  border-radius:8px;\n  font-size:14px;\n  font-weight:700;\n  white-space:nowrap;\n}\n#menu15-nearby .nb-tab[aria-pressed=\"true\"] {\n  background:var(--accent);\n  border-color:var(--accent);\n  color:white;\n}\n#menu15-nearby .nb-location-bar {\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:10px;\n  padding:4px 0 12px;\n}\n#menu15-nearby .nb-location-status {\n  font-size:13px;\n  color:var(--muted);\n  display:flex;\n  align-items:center;\n  gap:6px;\n}\n#menu15-nearby .nb-refresh {\n  border:0;\n  background:transparent;\n  color:var(--accent);\n  font-size:13px;\n  font-weight:700;\n  padding:8px 0;\n}\n#menu15-nearby .nb-count {\n  font-size:13px;\n  color:var(--muted);\n  margin:0 0 10px;\n}\n#menu15-nearby .nb-grid {\n  display:grid;\n  grid-template-columns:repeat(2,minmax(0,1fr));\n  gap:12px;\n}\n#menu15-nearby .nb-card {\n  display:flex;\n  flex-direction:column;\n  width:100%;\n  min-width:0;\n  padding:0;\n  text-align:left;\n  background:#fff;\n  color:var(--ink);\n  border:1px solid var(--line);\n  border-radius:10px;\n  overflow:hidden;\n}\n#menu15-nearby .nb-cover {\n  width:100%;\n  aspect-ratio:4/3;\n  background:var(--soft);\n  display:grid;\n  place-items:center;\n  color:var(--accent);\n  overflow:hidden;\n}\n#menu15-nearby .nb-cover img {\n  display:block;\n  width:100%;\n  height:100%;\n  object-fit:cover;\n}\n#menu15-nearby .nb-card-body {\n  padding:11px;\n  width:100%;\n}\n#menu15-nearby .nb-card-name {\n  font-size:16px;\n  line-height:1.3;\n  font-weight:700;\n  margin:0 0 5px;\n}\n#menu15-nearby .nb-card-meta {\n  font-size:12px;\n  color:var(--muted);\n  margin-bottom:7px;\n}\n#menu15-nearby .nb-card-address {\n  display:flex;\n  align-items:flex-start;\n  gap:5px;\n  font-size:12px;\n  color:var(--muted);\n}\n#menu15-nearby .nb-distance {\n  color:var(--coral);\n  font-size:13px;\n  font-weight:700;\n  margin-top:6px;\n}\n#menu15-nearby .nb-empty {\n  padding:28px 10px;\n  text-align:center;\n  color:var(--muted);\n}\n#menu15-nearby .nb-icon {\n  display:inline-flex;\n  flex:none;\n  vertical-align:middle;\n}\n#menu15-nearby .nb-back {\n  display:inline-flex;\n  align-items:center;\n  gap:7px;\n  padding:6px 0 18px;\n  border:0;\n  background:none;\n  color:var(--accent);\n  font-size:14px;\n  font-weight:700;\n}\n#menu15-nearby .nb-detail-inner {\n  max-width:680px;\n  margin:auto;\n}\n#menu15-nearby .nb-area {\n  font-size:12px;\n  font-weight:700;\n  color:var(--accent);\n  text-transform:uppercase;\n  letter-spacing:1px;\n  margin-bottom:10px;\n}\n#menu15-nearby .nb-heading {\n  display:flex;\n  align-items:center;\n  gap:12px;\n  margin-bottom:12px;\n}\n#menu15-nearby .nb-logo {\n  width:54px;\n  height:54px;\n  flex:none;\n  object-fit:contain;\n  border-radius:8px;\n  background:white;\n  border:1px solid var(--line);\n}\n#menu15-nearby .nb-name {\n  font-size:25px;\n  line-height:1.2;\n  margin:0 0 5px;\n  font-weight:700;\n}\n#menu15-nearby .nb-descriptors {\n  font-size:14px;\n  color:var(--muted);\n}\n#menu15-nearby .nb-info-row {\n  display:flex;\n  align-items:flex-start;\n  gap:9px;\n  font-size:14px;\n  margin:10px 0;\n}\n#menu15-nearby .nb-info-row .nb-icon {\n  color:var(--accent);\n  margin-top:2px;\n}\n#menu15-nearby .nb-address-city {\n  color:var(--muted);\n  font-size:13px;\n}\n#menu15-nearby .nb-hours {\n  background:var(--soft);\n  border:1px solid var(--line);\n  border-radius:8px;\n  margin:14px 0;\n}\n#menu15-nearby summary {\n  cursor:pointer;\n  list-style:none;\n}\n#menu15-nearby summary::-webkit-details-marker {\n  display:none;\n}\n#menu15-nearby .nb-hours summary {\n  display:flex;\n  align-items:center;\n  gap:7px;\n  padding:12px;\n  font-size:14px;\n  flex-wrap:wrap;\n}\n#menu15-nearby .nb-dot {\n  width:8px;\n  height:8px;\n  border-radius:50%;\n  flex:none;\n  background:#B23A2B;\n}\n#menu15-nearby .nb-dot.open {\n  background:#22834F;\n}\n#menu15-nearby .nb-status {\n  color:#B23A2B;\n  font-weight:700;\n}\n#menu15-nearby .nb-status.open {\n  color:#22834F;\n}\n#menu15-nearby .nb-hours-note {\n  color:var(--muted);\n  flex:1;\n}\n#menu15-nearby .nb-chevron {\n  margin-left:auto;\n  color:var(--accent);\n  transition:transform .2s;\n}\n#menu15-nearby details[open] > summary .nb-chevron {\n  transform:rotate(180deg);\n}\n#menu15-nearby .nb-week {\n  padding:0 12px 12px;\n}\n#menu15-nearby .nb-week-row {\n  display:flex;\n  justify-content:space-between;\n  gap:10px;\n  padding:7px 0;\n  font-size:14px;\n  border-top:1px solid var(--line);\n}\n#menu15-nearby .nb-week-row.today {\n  font-weight:700;\n  color:var(--accent);\n}\n#menu15-nearby .nb-essentials {\n  display:grid;\n  grid-template-columns:repeat(3,minmax(0,1fr));\n  gap:8px;\n  margin:14px 0 10px;\n}\n#menu15-nearby .nb-essential {\n  display:flex;\n  flex-direction:column;\n  align-items:center;\n  justify-content:center;\n  gap:5px;\n  min-height:68px;\n  padding:10px 4px;\n  background:#fff;\n  color:var(--accent);\n  border:1px solid var(--line);\n  border-radius:8px;\n  font-size:13px;\n  font-weight:700;\n}\n#menu15-nearby .nb-essential.disabled {\n  opacity:.45;\n  cursor:default;\n}\n#menu15-nearby .nb-custom {\n  display:grid;\n  grid-template-columns:repeat(2,minmax(0,1fr));\n  gap:8px;\n  margin-bottom:18px;\n}\n#menu15-nearby .nb-custom.single {\n  grid-template-columns:1fr;\n}\n#menu15-nearby .nb-custom a {\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  text-align:center;\n  min-height:48px;\n  padding:12px 8px;\n  border:1px solid var(--accent);\n  border-radius:8px;\n  color:var(--accent);\n  font-size:14px;\n  font-weight:700;\n}\n#menu15-nearby .nb-custom a:first-child {\n  background:var(--accent);\n  color:#fff;\n}\n#menu15-nearby .nb-offer {\n  background:#FBEDE9;\n  border:1px solid #EBCFC7;\n  border-radius:8px;\n  padding:14px;\n  margin:0 0 20px;\n}\n#menu15-nearby .nb-offer-label {\n  display:flex;\n  align-items:center;\n  gap:6px;\n  font-size:11px;\n  letter-spacing:1px;\n  font-weight:700;\n  color:#A64331;\n}\n#menu15-nearby .nb-offer-title {\n  font-size:18px;\n  font-weight:700;\n  color:#A64331;\n  margin:6px 0;\n}\n#menu15-nearby .nb-offer p {\n  font-size:14px;\n  margin:0;\n}\n#menu15-nearby .nb-section {\n  margin:20px 0;\n}\n#menu15-nearby .nb-section h3 {\n  font-size:16px;\n  margin:0 0 9px;\n  font-weight:700;\n}\n#menu15-nearby .nb-section p {\n  font-size:15px;\n  line-height:1.6;\n  margin:0;\n}\n#menu15-nearby .nb-dropdown {\n  border-top:1px solid var(--line);\n}\n#menu15-nearby .nb-dropdown:last-child {\n  border-bottom:1px solid var(--line);\n}\n#menu15-nearby .nb-dropdown summary {\n  display:flex;\n  align-items:center;\n  gap:9px;\n  padding:15px 0;\n  font-size:15px;\n  font-weight:700;\n}\n#menu15-nearby .nb-dropdown summary .nb-icon {\n  color:var(--accent);\n}\n#menu15-nearby .nb-dropdown-body {\n  padding:0 0 16px;\n  font-size:15px;\n  line-height:1.6;\n}\n#menu15-nearby .nb-dropdown-body ul {\n  margin:0;\n  padding-left:20px;\n}\n#menu15-nearby .nb-dropdown-body li {\n  padding:3px 0;\n}\n#menu15-nearby .nb-price-row {\n  display:flex;\n  justify-content:space-between;\n  gap:12px;\n  padding:9px 0;\n  border-bottom:1px solid var(--line);\n}\n#menu15-nearby .nb-price-row strong {\n  color:var(--accent);\n  white-space:nowrap;\n}\n#menu15-nearby .nb-amenities {\n  display:flex;\n  flex-wrap:wrap;\n  gap:7px;\n}\n#menu15-nearby .nb-chip {\n  background:var(--soft);\n  color:var(--accent);\n  border:1px solid var(--line);\n  border-radius:6px;\n  padding:6px 10px;\n  font-size:13px;\n}\n#menu15-nearby .nb-footer {\n  display:flex;\n  flex-wrap:wrap;\n  align-items:center;\n  justify-content:space-between;\n  gap:14px;\n  padding:16px 0;\n  border-top:1px solid var(--line);\n}\n#menu15-nearby .nb-footer a {\n  display:inline-flex;\n  align-items:center;\n  gap:7px;\n  font-size:14px;\n  color:var(--accent);\n  font-weight:700;\n}\n#menu15-nearby .nb-disclaimer {\n  border-top:1px solid var(--line);\n  padding-top:13px;\n  color:var(--muted);\n  font-size:12px;\n  line-height:1.6;\n}\n#menu15-nearby :focus-visible {\n  outline:2px solid var(--accent);\n  outline-offset:3px;\n}\n@media(min-width:768px) {\n  #menu15-nearby .nb-grid {\n    grid-template-columns:repeat(3,minmax(0,1fr));\n  }\n}\n@media(min-width:1024px) {\n  #menu15-nearby .nb-grid {\n    grid-template-columns:repeat(4,minmax(0,1fr));\n  }\n}\n@media(prefers-reduced-motion:reduce) {\n  #menu15-nearby * {transition:none!important}\n}\n\n#menu15-nearby .nb-title,#menu15-nearby .nb-card-name,#menu15-nearby .nb-name,#menu15-nearby .nb-section h3{font-family:Montserrat,Arial,sans-serif}\n#menu15-nearby .nb-card-name{font-size:15px}\n#menu15-nearby .nb-refresh{min-height:44px}\n#menu15-nearby{scroll-margin-top:125px}\n";

  const MARKUP = "<!-- NEARBY GALLERY -->\n\n<section id=\"nb-browse\">\n\n  <p class=\"nb-eyebrow\">Shop &amp; Support Local</p>\n\n  <h1 class=\"nb-title\">Nearby</h1>\n\n  <p class=\"nb-intro\">\n    Local shops, services and neighborhood businesses around Las Vegas.\n  </p>\n\n  <input\n    id=\"nb-search\"\n    class=\"nb-search\"\n    type=\"search\"\n    placeholder=\"Search nearby businesses...\"\n    aria-label=\"Search nearby businesses\"\n    autocomplete=\"off\"\n  >\n\n  <div id=\"nb-tabs\" class=\"nb-tabs\"\n       aria-label=\"Business categories\"></div>\n\n  <div class=\"nb-location-bar\">\n    <div id=\"nb-location-status\"\n         class=\"nb-location-status\"\n         role=\"status\">\n      Finding your location...\n    </div>\n    <button id=\"nb-refresh\"\n            class=\"nb-refresh\"\n            type=\"button\">\n      Refresh distance\n    </button>\n  </div>\n\n  <div id=\"nb-count\" class=\"nb-count\"\n       aria-live=\"polite\"></div>\n\n  <div id=\"nb-grid\" class=\"nb-grid\"></div>\n\n  <div id=\"nb-empty\" class=\"nb-empty\" hidden>\n    No businesses match your search.\n  </div>\n</section>\n\n<!-- BUSINESS DETAIL -->\n\n<section id=\"nb-detail\" hidden>\n  <div class=\"nb-detail-inner\">\n    <button id=\"nb-back\" class=\"nb-back\"\n            type=\"button\"></button>\n    <div id=\"nb-detail-content\"></div>\n  </div>\n</section>";

  function addStyles(){
    const fonts = document.createElement("link");
    fonts.rel = "stylesheet";
    fonts.href = FONTS;
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.append(fonts,style);
  }

  const root = document.getElementById("menu15-nearby");
  if (!root || root.dataset.initialized) return;
  root.dataset.initialized = "true";

  root.innerHTML = MARKUP;

  addStyles();

  let BUSINESSES = [];

  /* ==========================================
     ICON LIBRARY
     ========================================== */

  const ICONS = {

    pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',

    navigation:'<path d="m3 11 18-8-8 18-2-8-8-2Z"/>',

    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5l3 .7a2 2 0 0 1 1.6 2Z"/>',

    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',

    signpost:'<path d="M12 2v20M4 5h13l4 4-4 4H4V5ZM20 15H7l-4 3 4 3h13v-6Z"/>',

    back:'<path d="m12 19-7-7 7-7M5 12h15"/>',

    chevron:'<path d="m6 9 6 6 6-6"/>',

    tag:'<path d="M20 13 11 22 2 13V3h10l8 8a1.5 1.5 0 0 1 0 2Z"/><circle cx="7" cy="8" r="1.5"/>',

    list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>',

    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',

    instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',

    external:'<path d="M13 5h6v6M19 5l-9 9M19 13v6H5V5h6"/>',

    scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.5 8.5 12 12M8.5 15.5 20 4M14 14l6 6"/>',

    shopping:'<path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',

    paw:'<ellipse cx="5" cy="10" rx="2" ry="3"/><ellipse cx="10" cy="5" rx="2" ry="3"/><ellipse cx="15" cy="5" rx="2" ry="3"/><ellipse cx="20" cy="10" rx="2" ry="3"/><path d="M7 16c0-3 3-5 5-5s5 2 5 5c0 3-2 4-5 3-3 1-5 0-5-3Z"/>',

    book:'<path d="M12 5v16M12 5C9 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 1Z"/>'

  };

  function icon(name,size=18){
    return `<span class="nb-icon" aria-hidden="true">
      <svg width="${size}" height="${size}"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round">
        ${ICONS[name] || ICONS.info}
      </svg>
    </span>`;
  }

  /* ==========================================
     HELPERS AND STATE
     ========================================== */

  const $ = id => root.querySelector("#"+id);

  const state = {
    category:"All",
    query:"",
    location:null,
    openId:null
  };

  let categories = ["All"];

  let locationRequest = 0;
  let hoursTimer = null;

  function esc(value){
    return String(value == null ? "" : value)
      .replace(/[&<>"']/g,c=>({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
      })[c]);
  }

  function safeUrl(value){
    try {
      const url = new URL(value);
      return ["http:","https:"].includes(url.protocol)
        ? url.href : "";
    } catch(e){
      return "";
    }
  }

  function radians(value){
    return value * Math.PI / 180;
  }

  function distanceMiles(a,b){
    const dLat = radians(b.lat-a.lat);
    const dLng = radians(b.lng-a.lng);

    const h =
      Math.sin(dLat/2)**2 +
      Math.cos(radians(a.lat)) *
      Math.cos(radians(b.lat)) *
      Math.sin(dLng/2)**2;

    return 3958.76 * 2 *
      Math.asin(Math.sqrt(Math.min(1,h)));
  }

  function distanceFor(b){
    if(!state.location) return null;
    if(!Number.isFinite(b.lat) ||
       !Number.isFinite(b.lng)) return null;
    return distanceMiles(state.location,b);
  }

  function distanceText(b){
    const distance = distanceFor(b);
    return distance === null
      ? ""
      : distance.toFixed(1)+" miles away";
  }

  function scrollTop(){
    requestAnimationFrame(()=>root.scrollIntoView({block:"start"}));
  }

  /* ==========================================
     GEOLOCATION
     ========================================== */

  function setLocationStatus(message){
    $("nb-location-status").innerHTML =
      icon("pin",15)+esc(message);
  }

  function locate(){
    const request = ++locationRequest;

    if(!navigator.geolocation){
      state.location = null;
      setLocationStatus("Location isn't available. Order changes daily.");
      renderGrid();
      updateDetailDistance();
      return;
    }

    setLocationStatus("Finding your location...");
    $("nb-refresh").disabled = true;

    navigator.geolocation.getCurrentPosition(
      position=>{
        if(request !== locationRequest) return;

        state.location = {
          lat:position.coords.latitude,
          lng:position.coords.longitude
        };

        $("nb-refresh").disabled = false;
        setLocationStatus("Closest to you first");
        renderGrid();
        updateDetailDistance();
      },
      ()=>{
        if(request !== locationRequest) return;

        state.location = null;
        $("nb-refresh").disabled = false;
        setLocationStatus("Location is off. Order changes daily.");
        renderGrid();
        updateDetailDistance();
      },
      {
        enableHighAccuracy:true,
        timeout:15000,
        maximumAge:0
      }
    );
  }

  /* ==========================================
     DIRECTORY GALLERY
     ========================================== */

  function renderTabs(){
    $("nb-tabs").innerHTML = categories.map(category=>
      `<button type="button"
        class="nb-tab"
        data-category="${esc(category)}"
        aria-pressed="${state.category===category}">
        ${esc(category)}
      </button>`
    ).join("");
  }

  function visibleBusinesses(){
    const q = state.query.trim().toLowerCase();

    return BUSINESSES.filter(b=>{
      const categoryMatch =
        state.category==="All" ||
        b.category===state.category;

      const text = [
        b.name,b.category,b.area,b.descriptors,
        b.street,b.city,b.about
      ].join(" ").toLowerCase();

      return categoryMatch && (!q || text.includes(q));
    });
  }

  function mix(id){
    let h = 2166136261;
    for(let i=0;i<id.length;i++){ h ^= id.charCodeAt(i); h = Math.imul(h,16777619); }
    return h >>> 0;
  }

  function dayNumber(){
    const d = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
    return Math.floor(Date.parse(d+"T00:00:00Z")/86400000);
  }

  function ordered(list){
    if(state.location){
      return list.sort((a,b)=>{
        const da = distanceFor(a), db = distanceFor(b);
        if(da!==null && db!==null && da!==db) return da-db;
        if(da!==null && db===null) return -1;
        if(da===null && db!==null) return 1;
        return a.name.localeCompare(b.name);
      });
    }
    list.sort((a,b)=>mix(a.id)-mix(b.id));
    const step = list.length > 8 ? 8 : 1;
    const start = list.length ? (dayNumber()*step) % list.length : 0;
    return list.slice(start).concat(list.slice(0,start));
  }

  function coverMarkup(b){
    const photo = safeUrl(b.photo);

    return `<div class="nb-cover">
      ${photo
        ? `<img src="${esc(photo)}" alt=""
                 loading="lazy"
                 data-fallback="${esc(b.fallbackIcon)}">`
        : icon(b.fallbackIcon,48)}
    </div>`;
  }

  function renderGrid(){
    const businesses = ordered(visibleBusinesses());

    $("nb-count").textContent =
      businesses.length +
      (businesses.length===1
        ? " business" : " businesses");

    $("nb-empty").hidden = businesses.length!==0;

    $("nb-grid").innerHTML = businesses.map(b=>
      `<button type="button"
        class="nb-card"
        data-business="${esc(b.id)}"
        aria-label="${esc(b.name+" "+distanceText(b))}">

        ${coverMarkup(b)}

        <div class="nb-card-body">
          <div class="nb-card-name">
            ${esc(b.name)}
          </div>

          <div class="nb-card-meta">
            ${esc(b.category)}
          </div>

          <div class="nb-card-address">
            ${icon("pin",14)}
            <span>${esc(b.street)}</span>
          </div>

          ${distanceText(b)
            ? `<div class="nb-distance">
                ${esc(distanceText(b))}
               </div>`
            : ""}
        </div>
      </button>`
    ).join("");

    $("nb-grid").querySelectorAll("img").forEach(img=>{
      function fallback(){
        const parent = img.parentElement;
        if(parent){
          parent.innerHTML =
            icon(img.dataset.fallback || "shopping",48);
        }
      }

      img.addEventListener("error",fallback,{once:true});

      if(img.complete && img.naturalWidth===0){
        fallback();
      }
    });
  }

  /* ==========================================
     LIVE BUSINESS HOURS
     Las Vegas timezone
     Supports overnight hours
     ========================================== */

  const DAYS = [
    "sun","mon","tue","wed","thu","fri","sat"
  ];

  const DAY_NAMES = {
    mon:"Monday",
    tue:"Tuesday",
    wed:"Wednesday",
    thu:"Thursday",
    fri:"Friday",
    sat:"Saturday",
    sun:"Sunday"
  };

  function localNow(){
    const parts = new Intl.DateTimeFormat("en-US",{
      timeZone:"America/Los_Angeles",
      weekday:"short",
      hour:"2-digit",
      minute:"2-digit",
      hourCycle:"h23"
    }).formatToParts(new Date());

    const get = type =>
      parts.find(p=>p.type===type).value;

    return {
      day:DAYS.indexOf(get("weekday").toLowerCase()),
      minutes:Number(get("hour"))*60+
              Number(get("minute"))
    };
  }

  function toMinutes(time){
    const [h,m] = time.split(":").map(Number);
    return h*60+m;
  }

  function formatTime(time){
    const [h,m] = time.split(":").map(Number);
    const hour = h%12 || 12;

    return hour+
      (m ? ":"+String(m).padStart(2,"0") : "")+
      (h>=12 && h<24 ? " PM" : " AM");
  }

  function computeStatus(hours){
    if(!hours){
      return {
        open:false,
        unknown:true,
        label:"Hours unavailable",
        note:""
      };
    }

    const now = localNow();
    const today = hours[DAYS[now.day]];
    const yesterday = hours[DAYS[(now.day+6)%7]];

    if(yesterday){
      const start = toMinutes(yesterday[0]);
      const end = toMinutes(yesterday[1]);

      if(end<start && now.minutes<end){
        return {
          open:true,
          label:"Open now",
          note:"Closes at "+formatTime(yesterday[1])
        };
      }
    }

    if(today){
      const start = toMinutes(today[0]);
      const end = toMinutes(today[1]);

      if(now.minutes>=start &&
         (end<start || now.minutes<end)){
        return {
          open:true,
          label:"Open now",
          note:"Closes at "+formatTime(today[1])
        };
      }

      if(now.minutes<start){
        return {
          open:false,
          label:"Closed",
          note:"Opens at "+formatTime(today[0])
        };
      }
    }

    for(let i=1;i<=7;i++){
      const key = DAYS[(now.day+i)%7];
      const next = hours[key];

      if(next){
        return {
          open:false,
          label:"Closed",
          note:"Opens "+
            (i===1 ? "tomorrow" : DAY_NAMES[key])+
            " at "+formatTime(next[0])
        };
      }
    }

    return {
      open:false,
      label:"Closed",
      note:"Hours vary"
    };
  }

  function statusMarkup(b){
    const status = computeStatus(b.hours);

    return `
      <span class="nb-dot ${status.open?"open":""}"
        ${status.unknown?'style="background:#566570"':""}>
      </span>
      <span class="nb-status ${status.open?"open":""}"
        ${status.unknown?'style="color:#566570"':""}>
        ${esc(status.label)}
      </span>
      <span class="nb-hours-note">
        ${status.note ? "\u00b7 "+esc(status.note) : ""}
      </span>
      <span class="nb-chevron">
        ${icon("chevron",17)}
      </span>`;
  }

  function weekMarkup(b){
    const now = localNow();

    return [
      "mon","tue","wed","thu","fri","sat","sun"
    ].map(day=>{
      const hours = b.hours[day];

      return `<div class="nb-week-row
        ${DAYS[now.day]===day?"today":""}">
        <span>${DAY_NAMES[day]}</span>
        <span>${hours
          ? formatTime(hours[0])+" to "+formatTime(hours[1])
          : "Closed"}
        </span>
      </div>`;
    }).join("");
  }

  function hoursMarkup(b){
    if(!b.hours) return "";

    return `<details class="nb-hours">
      <summary id="nb-hours-summary">
        ${statusMarkup(b)}
      </summary>
      <div class="nb-week" id="nb-week">
        ${weekMarkup(b)}
      </div>
    </details>`;
  }

  function updateHours(){
    const b = BUSINESSES.find(x=>x.id===state.openId);
    if(!b || !b.hours) return;

    const summary = $("nb-hours-summary");
    const week = $("nb-week");

    if(summary) summary.innerHTML = statusMarkup(b);
    if(week) week.innerHTML = weekMarkup(b);
  }

  /* ==========================================
     BUSINESS ACTIONS
     ========================================== */

  function essentialButton(label,iconName,url,isPhone){
    if(!url){
      return `<span class="nb-essential disabled"
        aria-disabled="true"
        title="${esc(label)} unavailable">
        ${icon(iconName,22)}
        <span>${esc(label)}</span>
      </span>`;
    }

    return `<a class="nb-essential"
      href="${esc(url)}"
      ${isPhone?'':'target="_blank" rel="noopener noreferrer"'}>
      ${icon(iconName,22)}
      <span>${esc(label)}</span>
    </a>`;
  }

  function actionMarkup(b){
    const directions =
      "https://www.google.com/maps/dir/?api=1&destination="+
      encodeURIComponent(b.lat+","+b.lng);

    const phone = b.phone
      ? "tel:"+b.phone.replace(/[^\d+]/g,"")
      : "";

    const buttons = (b.buttons || [])
      .filter(item=>safeUrl(item.url))
      .slice(0,2);

    return `
      <div class="nb-essentials">
        ${essentialButton(
          "Directions","navigation",directions,false
        )}
        ${essentialButton(
          "Call","phone",phone,true
        )}
        ${essentialButton(
          "Website","globe",safeUrl(b.website),false
        )}
      </div>

      ${buttons.length
        ? `<div class="nb-custom
              ${buttons.length===1?"single":""}">
            ${buttons.map(item=>
              `<a href="${esc(safeUrl(item.url))}"
                  target="_blank"
                  rel="noopener noreferrer">
                ${esc(item.label)}
              </a>`
            ).join("")}
           </div>`
        : ""}
    `;
  }

  /* ==========================================
     OPTIONAL CONTENT SECTIONS
     ========================================== */

  function offerMarkup(b){
    if(!b.offer || !b.offer.title) return "";

    return `<div class="nb-offer">
      <div class="nb-offer-label">
        ${icon("tag",16)} STANDING OFFER
      </div>
      <div class="nb-offer-title">
        ${esc(b.offer.title)}
      </div>
      ${b.offer.details
        ? `<p>${esc(b.offer.details)}</p>`
        : ""}
    </div>`;
  }

  function sectionMarkup(b){
    const sections = (b.sections || []).slice(0,2);

    if(!sections.length) return "";

    return `<div class="nb-section">
      ${sections.map((section,index)=>{
        let content = "";

        if(section.type==="bullets"){
          content = `<ul>
            ${(section.items || []).slice(0,6)
              .map(item=>`<li>${esc(item)}</li>`)
              .join("")}
          </ul>`;
        }
        else if(section.type==="prices"){
          content = (section.items || []).slice(0,6)
            .map(item=>
              `<div class="nb-price-row">
                <span>${esc(item.name)}</span>
                <strong>${esc(item.price)}</strong>
              </div>`
            ).join("");
        }
        else {
          content = esc(section.body || "");
        }

        return `<details class="nb-dropdown">
          <summary>
            ${icon(index===0?"list":"info",19)}
            <span>${esc(section.title)}</span>
            <span class="nb-chevron">
              ${icon("chevron",18)}
            </span>
          </summary>
          <div class="nb-dropdown-body">
            ${content}
          </div>
        </details>`;
      }).join("")}
    </div>`;
  }

  function amenitiesMarkup(b){
    const amenities = (b.amenities || []).slice(0,6);
    if(!amenities.length) return "";

    return `<div class="nb-section">
      <h3>Amenities</h3>
      <div class="nb-amenities">
        ${amenities.map(item=>
          `<span class="nb-chip">${esc(item)}</span>`
        ).join("")}
      </div>
    </div>`;
  }

  function footerMarkup(b){
    const social = b.social && safeUrl(b.social.url);
    const reviews = safeUrl(b.reviews);

    return `
      ${social || reviews
        ? `<div class="nb-footer">
            ${social
              ? `<a href="${esc(social)}"
                  target="_blank"
                  rel="noopener noreferrer">
                  ${icon("instagram",18)}
                  ${esc(b.social.label || "Follow Us")}
                </a>`
              : ""}
            ${reviews
              ? `<a href="${esc(reviews)}"
                  target="_blank"
                  rel="noopener noreferrer">
                  Read Reviews on Google
                  ${icon("external",15)}
                </a>`
              : ""}
           </div>`
        : ""}

      <div class="nb-disclaimer">
        Nearby listings are paid placements.
        Hours, details and links are provided by the
        business and may change. Please confirm
        information with the business before visiting.
      </div>
    `;
  }

  /* ==========================================
     BUSINESS DETAIL VIEW
     ========================================== */

  function openBusiness(id){
    const b = BUSINESSES.find(item=>item.id===id);
    if(!b) return;

    state.openId = id;

    const logo = safeUrl(b.logo);

    $("nb-detail-content").innerHTML = `
      <div class="nb-area">
        ${esc(b.area)}
      </div>

      <div class="nb-heading">
        ${logo
          ? `<img class="nb-logo"
                  src="${esc(logo)}" alt="">`
          : ""}
        <div>
          <h2 class="nb-name">
            ${esc(b.name)}
          </h2>
          <div class="nb-descriptors">
            ${esc(b.descriptors)}
          </div>
        </div>
      </div>

      <div class="nb-info-row">
        ${icon("pin",19)}
        <div>
          <div>${esc(b.street)}</div>
          <div class="nb-address-city">
            ${esc(b.city)}
          </div>
          <div class="nb-distance"
               id="nb-detail-distance"
               ${distanceText(b)?"":"hidden"}>
            ${esc(distanceText(b))}
          </div>
        </div>
      </div>

      ${b.crossStreets
        ? `<div class="nb-info-row">
            ${icon("signpost",19)}
            <span>${esc(b.crossStreets)}</span>
           </div>`
        : ""}

      ${hoursMarkup(b)}
      ${actionMarkup(b)}
      ${offerMarkup(b)}

      ${b.about
        ? `<div class="nb-section">
            <h3>About Us</h3>
            <p>${esc(b.about)}</p>
           </div>`
        : ""}

      ${sectionMarkup(b)}
      ${amenitiesMarkup(b)}
      ${footerMarkup(b)}
    `;

    const logoElement =
      $("nb-detail-content").querySelector(".nb-logo");

    if(logoElement){
      logoElement.addEventListener("error",()=>{
        logoElement.remove();
      },{once:true});
    }

    $("nb-browse").hidden = true;
    $("nb-detail").hidden = false;

    scrollTop();
    $("nb-back").focus({preventScroll:true});

    clearInterval(hoursTimer);
    hoursTimer = setInterval(updateHours,30000);
  }

  function updateDetailDistance(){
    const b = BUSINESSES.find(x=>x.id===state.openId);
    const element = $("nb-detail-distance");

    if(!b || !element) return;

    const text = distanceText(b);
    element.textContent = text;
    element.hidden = !text;
  }

  function closeBusiness(){
    const previousId = state.openId;

    clearInterval(hoursTimer);
    hoursTimer = null;

    state.openId = null;

    $("nb-detail").hidden = true;
    $("nb-browse").hidden = false;
    $("nb-detail-content").innerHTML = "";

    const card = Array.from(
      $("nb-grid").querySelectorAll("[data-business]")
    ).find(item=>item.dataset.business===previousId);

    if(card){
      card.scrollIntoView({block:"center"});
      card.focus({preventScroll:true});
    } else {
      scrollTop();
    }
  }

  /* ==========================================
     EVENTS AND INITIALIZATION
     ========================================== */

  $("nb-back").innerHTML =
    icon("back",18)+" Back to Nearby";

  $("nb-back").addEventListener(
    "click",closeBusiness
  );

  $("nb-refresh").addEventListener(
    "click",locate
  );

  $("nb-search").addEventListener("input",event=>{
    state.query = event.target.value;
    renderGrid();
  });

  $("nb-tabs").addEventListener("click",event=>{
    const button = event.target.closest("[data-category]");
    if(!button) return;

    state.category = button.dataset.category;

    renderTabs();
    renderGrid();

    const selected = Array.from(
      $("nb-tabs").querySelectorAll("[data-category]")
    ).find(item=>item.dataset.category===state.category);

    if(selected){
      selected.focus({preventScroll:true});
    }
  });

  $("nb-grid").addEventListener("click",event=>{
    const card = event.target.closest("[data-business]");
    if(card) openBusiness(card.dataset.business);
  });

  const BASE = (document.currentScript && document.currentScript.src || "https://sixcrd-widgets.pages.dev/menu15/nearby.js").replace(/nearby\.js.*$/,"");

  const data = document.createElement("script");
  data.charset = "utf-8";
  data.src = BASE+"nearby-data.js";
  data.onload = ()=>{
    BUSINESSES = window.MENU15_NEARBY || [];
    categories = ["All"].concat(
      BUSINESSES.map(b=>b.category).filter((c,i,all)=>c && all.indexOf(c)===i).sort()
    );
    renderTabs();
    renderGrid();
    locate();
  };
  data.onerror = ()=>{
    $("nb-location-status").textContent = "";
    $("nb-empty").hidden = false;
    $("nb-empty").textContent = "Businesses couldn't load. Please refresh the page.";
  };
  document.head.appendChild(data);

})();
