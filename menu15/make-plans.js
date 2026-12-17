/* Menu15 Make Plans. Saves on the visitor's device only. */
(function(){

  "use strict";

  const FONTS = "https://fonts.googleapis.com/css2?family=Lato:wght@400;700&family=Montserrat:wght@700;800&display=swap";

  const CSS = "\n#menu15-make-plans {\n  --blue:#176B87;\n  --coral:#C25440;\n  --ink:#1E2930;\n  --muted:#566570;\n  --bg:#F7F9FA;\n  --soft:#E9EFF2;\n  --line:#D5DFE5;\n  max-width:760px;\n  margin:0 auto;\n  padding:16px 14px 24px;\n  background:var(--bg);\n  color:var(--ink);\n  font-family:Lato,Arial,Helvetica,sans-serif;\n  font-size:16px;\n  line-height:1.6;\n}\n#menu15-make-plans * {\n  box-sizing:border-box;\n}\n#menu15-make-plans [hidden] {\n  display:none!important;\n}\n#menu15-make-plans .mp-eyebrow {\n  color:var(--blue);\n  font-size:12px;\n  font-weight:700;\n  letter-spacing:1.5px;\n  text-transform:uppercase;\n  margin:0 0 5px;\n}\n#menu15-make-plans h1 {\n  font:700 30px/1.2 Montserrat,Arial,sans-serif;\n  margin:0 0 12px;\n}\n#menu15-make-plans .mp-intro {\n  color:var(--muted);\n  font-size:16px;\n  margin:0 0 12px;\n}\n#menu15-make-plans .mp-storage {\n  display:flex;\n  align-items:flex-start;\n  gap:8px;\n  color:var(--muted);\n  font-size:13px;\n  line-height:1.5;\n  margin:0 0 24px;\n}\n#menu15-make-plans .mp-storage svg {\n  flex:none;\n  margin-top:2px;\n  color:var(--blue);\n}\n#menu15-make-plans .mp-card {\n  background:#fff;\n  border:1px solid var(--line);\n  border-radius:10px;\n  padding:18px;\n  margin:0 0 16px;\n}\n#menu15-make-plans h2 {\n  font:700 22px/1.3 Montserrat,Arial,sans-serif;\n  margin:0 0 14px;\n}\n#menu15-make-plans .mp-copy {\n  color:var(--muted);\n  font-size:14px;\n  margin:0 0 14px;\n}\n#menu15-make-plans .mp-field {\n  min-width:0;\n  margin-bottom:16px;\n}\n#menu15-make-plans .mp-field:last-child {\n  margin-bottom:0;\n}\n#menu15-make-plans label,\n#menu15-make-plans legend {\n  display:block;\n  font-size:15px;\n  font-weight:700;\n  margin:0 0 7px;\n}\n#menu15-make-plans input,\n#menu15-make-plans textarea,\n#menu15-make-plans button {\n  font-family:inherit;\n  font-size:16px;\n}\n#menu15-make-plans input[type=\"text\"],\n#menu15-make-plans input[type=\"date\"],\n#menu15-make-plans input[type=\"time\"],\n#menu15-make-plans textarea {\n  display:block;\n  width:100%;\n  min-width:0;\n  min-height:48px;\n  padding:11px 12px;\n  border:1px solid var(--line);\n  border-radius:8px;\n  background:#fff;\n  color:var(--ink);\n}\n#menu15-make-plans textarea {\n  min-height:110px;\n  resize:vertical;\n}\n#menu15-make-plans input::placeholder,\n#menu15-make-plans textarea::placeholder {\n  color:var(--muted);\n  opacity:1;\n}\n#menu15-make-plans input[type=\"checkbox\"],\n#menu15-make-plans input[type=\"radio\"] {\n  accent-color:var(--blue);\n  flex:none;\n  width:20px;\n  height:20px;\n  margin:0;\n}\n#menu15-make-plans :focus-visible {\n  outline:2px solid var(--blue);\n  outline-offset:3px;\n}\n#menu15-make-plans .mp-date-grid {\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:12px;\n  margin-bottom:16px;\n}\n#menu15-make-plans .mp-date-grid .mp-field {\n  margin:0;\n}\n#menu15-make-plans fieldset {\n  border:0;\n  padding:0;\n  margin:0 0 16px;\n  min-width:0;\n}\n#menu15-make-plans .mp-options {\n  display:flex;\n  flex-wrap:wrap;\n  gap:8px;\n}\n#menu15-make-plans .mp-option {\n  display:flex;\n  align-items:center;\n  gap:8px;\n  padding:10px 13px;\n  min-height:44px;\n  border:1px solid var(--line);\n  border-radius:8px;\n  background:#fff;\n  font-size:14px;\n  font-weight:400;\n  margin:0;\n  cursor:pointer;\n}\n#menu15-make-plans .mp-option:has(input:checked) {\n  background:var(--soft);\n  border-color:var(--blue);\n}\n#menu15-make-plans button,\n#menu15-make-plans .mp-button {\n  display:inline-flex;\n  align-items:center;\n  justify-content:center;\n  gap:8px;\n  min-height:48px;\n  padding:11px 16px;\n  border:1px solid var(--blue);\n  border-radius:8px;\n  background:var(--blue);\n  color:#fff;\n  font-size:15px;\n  font-weight:700;\n  line-height:1.4;\n  text-align:center;\n  text-decoration:none;\n  cursor:pointer;\n}\n#menu15-make-plans .mp-secondary {\n  background:#fff;\n  color:var(--blue);\n}\n#menu15-make-plans .mp-coral {\n  background:var(--coral);\n  border-color:var(--coral);\n  color:#fff;\n}\n#menu15-make-plans .mp-danger {\n  background:#fff;\n  border-color:var(--coral);\n  color:var(--coral);\n}\n#menu15-make-plans .mp-full {\n  width:100%;\n}\n#menu15-make-plans .mp-actions {\n  display:flex;\n  flex-direction:column;\n  gap:10px;\n}\n#menu15-make-plans .mp-add-row {\n  display:flex;\n  align-items:stretch;\n  gap:8px;\n}\n#menu15-make-plans .mp-add-row input {\n  flex:1;\n}\n#menu15-make-plans .mp-add-row button {\n  flex:none;\n}\n#menu15-make-plans .mp-list {\n  list-style:none;\n  padding:0;\n  margin:12px 0 0;\n}\n#menu15-make-plans .mp-list li {\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:10px;\n  padding:10px 0;\n  border-bottom:1px solid var(--line);\n  overflow-wrap:anywhere;\n}\n#menu15-make-plans .mp-list li:last-child {\n  border-bottom:0;\n}\n#menu15-make-plans .mp-remove {\n  flex:none;\n  min-height:40px;\n  padding:8px 10px;\n  border-color:var(--line);\n  background:#fff;\n  color:var(--muted);\n  font-size:12px;\n}\n#menu15-make-plans .mp-check-label {\n  display:flex;\n  align-items:center;\n  gap:10px;\n  font-size:15px;\n  font-weight:400;\n  margin:0;\n  min-height:32px;\n  cursor:pointer;\n}\n#menu15-make-plans .mp-check-label:has(input:checked) span {\n  color:var(--muted);\n  text-decoration:line-through;\n}\n#menu15-make-plans .mp-empty {\n  font-size:14px;\n  color:var(--muted);\n}\n#menu15-make-plans .mp-rides {\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:10px;\n}\n#menu15-make-plans .mp-status {\n  font-size:13px;\n  color:var(--muted);\n  margin:10px 0 0;\n}\n#menu15-make-plans .mp-status:empty {\n  display:none;\n}\n#menu15-make-plans .mp-destination {\n  background:var(--soft);\n  border-color:var(--line);\n}\n#menu15-make-plans .mp-destination-name {\n  font:700 24px/1.3 Montserrat,Arial,sans-serif;\n  margin:0 0 5px;\n}\n#menu15-make-plans .mp-destination-cross {\n  color:var(--muted);\n  font-size:14px;\n  margin:0 0 12px;\n}\n#menu15-make-plans .mp-conflict {\n  border-top:1px solid var(--line);\n  padding-top:14px;\n  margin-top:14px;\n}\n#menu15-make-plans .mp-warning {\n  padding:12px;\n  background:#FBEDE9;\n  color:#A64331;\n  border:1px solid #EBCFC7;\n  border-radius:8px;\n  font-size:14px;\n  margin:0 0 16px;\n}\n#menu15-make-plans .mp-confirm {\n  background:#FBEDE9;\n  border:1px solid #EBCFC7;\n  border-radius:8px;\n  padding:14px;\n  margin-top:14px;\n}\n#menu15-make-plans .mp-confirm p {\n  font-size:14px;\n  margin:0 0 12px;\n}\n#menu15-make-plans .mp-confirm-buttons {\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:8px;\n}\n#menu15-make-plans .mp-copy-wrap {\n  margin-top:14px;\n}\n#menu15-make-plans .mp-copy-wrap textarea {\n  min-height:200px;\n}\n#menu15-make-plans .mp-fine-print {\n  font-size:12px;\n  line-height:1.6;\n  color:var(--muted);\n  margin:16px 0 0;\n}\n@media(max-width:360px) {\n  #menu15-make-plans .mp-date-grid {\n    grid-template-columns:1fr;\n  }\n  #menu15-make-plans .mp-card {\n    padding:14px;\n  }\n}\n";

  const MARKUP = "<!-- HEADER -->\n\n<header>\n  <p class=\"mp-eyebrow\">\n    Breakfast, Lunch, Dinner or Drinks\n  </p>\n\n  <h1>Make Plans</h1>\n\n  <p class=\"mp-intro\">\n    Pick a spot, then share it with the group.\n  </p>\n\n  <div class=\"mp-storage\">\n    <svg width=\"17\" height=\"17\"\n         viewBox=\"0 0 24 24\"\n         fill=\"none\"\n         stroke=\"currentColor\"\n         stroke-width=\"1.7\"\n         stroke-linecap=\"round\"\n         aria-hidden=\"true\">\n      <circle cx=\"12\" cy=\"12\" r=\"9\"/>\n      <path d=\"M12 11v6M12 7h.01\"/>\n    </svg>\n    <span>\n      Automatically saved on this device.\n      Your plans do not sync across devices or browsers.\n    </span>\n  </div>\n</header>\n\n<div id=\"mp-storage-warning\"\n     class=\"mp-warning\"\n     role=\"alert\"\n     hidden>\n  Device storage is unavailable. Copy or share your\n  plans before leaving this page.\n</div>\n\n<!-- RESTAURANT DESTINATION -->\n\n<section id=\"mp-destination\"\n         class=\"mp-card mp-destination\"\n         hidden>\n\n  <p class=\"mp-eyebrow\">Destination</p>\n\n  <div id=\"mp-destination-name\"\n       class=\"mp-destination-name\"></div>\n\n  <p id=\"mp-destination-cross\"\n     class=\"mp-destination-cross\"></p>\n\n  <div id=\"mp-conflict\"\n       class=\"mp-conflict\"\n       hidden>\n\n    <p class=\"mp-copy\" id=\"mp-conflict-text\"></p>\n\n    <div class=\"mp-actions\">\n      <button type=\"button\" id=\"mp-use-destination\">\n        Start New Plan\n      </button>\n\n      <button type=\"button\"\n              id=\"mp-keep-plan\"\n              class=\"mp-secondary\">\n        Keep Current Plan\n      </button>\n    </div>\n  </div>\n</section>\n\n<!-- GETTING STARTED -->\n\n<section class=\"mp-card\">\n\n  <h2>Getting Started</h2>\n\n  <div class=\"mp-field\">\n    <label for=\"mp-occasion\">What's the occasion?</label>\n\n    <input type=\"text\"\n           id=\"mp-occasion\"\n           maxlength=\"60\"\n           placeholder=\"Birthday, date night, lunch with friends...\">\n  </div>\n\n  <div class=\"mp-field\">\n    <label for=\"mp-ideas\">Ideas &amp; personal notes</label>\n\n    <p class=\"mp-copy\">\n      Just for you. These notes are not shared.\n    </p>\n\n    <textarea id=\"mp-ideas\"\n              maxlength=\"2000\"\n              placeholder=\"Gift ideas, things to remember, possible plans...\"></textarea>\n  </div>\n\n</section>\n\n<!-- WHERE AND WHEN -->\n\n<section class=\"mp-card\">\n\n  <h2>Where &amp; When</h2>\n\n  <div class=\"mp-field\">\n    <label for=\"mp-place\">Where are we going?</label>\n\n    <input type=\"text\"\n           id=\"mp-place\"\n           maxlength=\"150\"\n           placeholder=\"Restaurant, caf\u00e9, bar or meeting place\">\n  </div>\n\n  <div class=\"mp-date-grid\">\n\n    <div class=\"mp-field\">\n      <label for=\"mp-date\">Date</label>\n      <input type=\"date\" id=\"mp-date\">\n    </div>\n\n    <div class=\"mp-field\">\n      <label for=\"mp-time\">Meet Time</label>\n      <input type=\"time\" id=\"mp-time\">\n    </div>\n\n  </div>\n\n  <fieldset>\n\n    <legend>Reservation made?</legend>\n\n    <div class=\"mp-options\">\n\n      <label class=\"mp-option\">\n        <input type=\"radio\"\n               name=\"mp-reservation\"\n               value=\"Yes\">\n        Yes\n      </label>\n\n      <label class=\"mp-option\">\n        <input type=\"radio\"\n               name=\"mp-reservation\"\n               value=\"No\">\n        No\n      </label>\n\n      <label class=\"mp-option\">\n        <input type=\"radio\"\n               name=\"mp-reservation\"\n               value=\"N/A\">\n        N/A\n      </label>\n\n    </div>\n\n  </fieldset>\n\n  <div id=\"mp-reservation-wrap\"\n       class=\"mp-field\"\n       hidden>\n\n    <label for=\"mp-reservation-name\">\n      Reservation under\n    </label>\n\n    <input type=\"text\"\n           id=\"mp-reservation-name\"\n           maxlength=\"100\"\n           placeholder=\"Name on the reservation\">\n\n  </div>\n\n</section>\n\n<!-- GUEST LIST -->\n\n<section class=\"mp-card\">\n\n  <h2>Who's Going?</h2>\n\n  <p class=\"mp-copy\">\n    Keep track of everyone joining you.\n  </p>\n\n  <form id=\"mp-crew-form\">\n\n    <label for=\"mp-guest\">Add a person</label>\n\n    <div class=\"mp-add-row\">\n\n      <input type=\"text\"\n             id=\"mp-guest\"\n             maxlength=\"80\"\n             placeholder=\"Name\"\n             autocomplete=\"off\">\n\n      <button type=\"submit\">Add</button>\n\n    </div>\n\n  </form>\n\n  <ul id=\"mp-crew-list\" class=\"mp-list\"></ul>\n\n  <p id=\"mp-crew-status\"\n     class=\"mp-status\"\n     role=\"status\"></p>\n\n</section>\n\n<!-- TRANSPORTATION -->\n\n<section class=\"mp-card\">\n\n  <h2>Getting There &amp; Home</h2>\n\n  <p class=\"mp-copy\">\n    Arrange a ride when you're ready to leave.\n  </p>\n\n  <div class=\"mp-rides\">\n\n    <a class=\"mp-button mp-secondary\"\n       href=\"https://m.uber.com/\"\n       target=\"_blank\"\n       rel=\"noopener noreferrer\">\n      Uber\n    </a>\n\n    <a class=\"mp-button mp-secondary\"\n       href=\"https://www.lyft.com/\"\n       target=\"_blank\"\n       rel=\"noopener noreferrer\">\n      Lyft\n    </a>\n\n  </div>\n\n</section>\n\n<!-- PERSONAL CHECKLIST -->\n\n<section class=\"mp-card\">\n\n  <h2>Before You Leave</h2>\n\n  <p class=\"mp-copy\">\n    Your personal checklist. These items are not shared\n    with the group.\n  </p>\n\n  <ul id=\"mp-checklist\" class=\"mp-list\"></ul>\n\n  <form id=\"mp-check-form\">\n\n    <label for=\"mp-new-check\">\n      Add a reminder\n    </label>\n\n    <div class=\"mp-add-row\">\n\n      <input type=\"text\"\n             id=\"mp-new-check\"\n             maxlength=\"100\"\n             placeholder=\"Something to remember\"\n             autocomplete=\"off\">\n\n      <button type=\"submit\">Add</button>\n\n    </div>\n\n  </form>\n\n  <p id=\"mp-check-status\"\n     class=\"mp-status\"\n     role=\"status\"></p>\n\n</section>\n\n<!-- SHARED NOTES -->\n\n<section class=\"mp-card\">\n\n  <h2>Shared Notes</h2>\n\n  <p class=\"mp-copy\">\n    Include anything everyone should know.\n    These notes will be included when you share your plans.\n  </p>\n\n  <label for=\"mp-notes\">Notes for the group</label>\n\n  <textarea id=\"mp-notes\"\n            maxlength=\"3000\"\n            placeholder=\"Parking instructions, meeting point, dress code, special arrangements...\"></textarea>\n\n</section>\n\n<!-- SHARE AND CALENDAR -->\n\n<section class=\"mp-card\">\n\n  <h2>Share or Start Over</h2>\n\n  <p class=\"mp-copy\">\n    Send your plans to the group or add them to your calendar.\n  </p>\n\n  <div class=\"mp-actions\">\n\n    <button type=\"button\"\n            id=\"mp-share\"\n            class=\"mp-full\">\n\n      <svg width=\"19\" height=\"19\"\n           viewBox=\"0 0 24 24\"\n           fill=\"none\"\n           stroke=\"currentColor\"\n           stroke-width=\"1.7\"\n           stroke-linecap=\"round\"\n           stroke-linejoin=\"round\"\n           aria-hidden=\"true\">\n        <path d=\"M12 16V3M7 8l5-5 5 5\"/>\n        <path d=\"M5 13v7h14v-7\"/>\n      </svg>\n\n      Share Plans\n\n    </button>\n\n    <a id=\"mp-calendar\"\n       class=\"mp-button mp-secondary mp-full\"\n       target=\"_blank\"\n       rel=\"noopener noreferrer\"\n       hidden>\n\n      <svg width=\"19\" height=\"19\"\n           viewBox=\"0 0 24 24\"\n           fill=\"none\"\n           stroke=\"currentColor\"\n           stroke-width=\"1.7\"\n           stroke-linecap=\"round\"\n           stroke-linejoin=\"round\"\n           aria-hidden=\"true\">\n        <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/>\n        <path d=\"M7 3v4M17 3v4M3 10h18\"/>\n      </svg>\n\n      Add to Google Calendar\n\n    </a>\n\n    <button type=\"button\"\n            id=\"mp-clear\"\n            class=\"mp-danger mp-full\">\n      Clear Plans\n    </button>\n\n  </div>\n\n  <p id=\"mp-calendar-hint\"\n     class=\"mp-status\">\n    Select a date to add your plans to your calendar.\n  </p>\n\n  <div id=\"mp-confirm-clear\"\n       class=\"mp-confirm\"\n       hidden>\n\n    <p>\n      Clear your current plans? Your custom checklist\n      reminders will be kept, but all checkboxes will reset.\n    </p>\n\n    <div class=\"mp-confirm-buttons\">\n\n      <button type=\"button\"\n              id=\"mp-cancel-clear\"\n              class=\"mp-secondary\">\n        Cancel\n      </button>\n\n      <button type=\"button\"\n              id=\"mp-confirm-button\"\n              class=\"mp-coral\">\n        Clear Plans\n      </button>\n\n    </div>\n\n  </div>\n\n  <p id=\"mp-status\"\n     class=\"mp-status\"\n     role=\"status\"\n     aria-live=\"polite\"></p>\n\n  <div id=\"mp-copy-wrap\"\n       class=\"mp-copy-wrap\"\n       hidden>\n\n    <label for=\"mp-copy\">\n      Copy your plans\n    </label>\n\n    <textarea id=\"mp-copy\" readonly></textarea>\n\n  </div>\n\n  <p class=\"mp-fine-print\">\n    Make Plans is a personal planning tool.\n    Reservations, transportation and other arrangements\n    must be confirmed directly with the service provider.\n  </p>\n\n</section>";

  function addStyles(){

    const fonts = document.createElement("link");

    fonts.rel = "stylesheet";
    fonts.href = FONTS;

    const style = document.createElement("style");

    style.textContent = CSS;

    document.head.append(fonts,style);

  }

  const root = document.getElementById("menu15-make-plans");

  if(!root || root.dataset.ready) return;

  root.innerHTML = MARKUP;

  addStyles();

  root.dataset.ready = "true";

  const STORAGE_KEY = "menu15_make_plans_v1";

  const HANDOFF_KEY = "menu15_destination";

  const CARD_URL = "https://go.menu15.com/lasvegas";

  const $ = id => root.querySelector("#"+id);

  const DEFAULT_CHECKS = [
    "Keys: car, house, fob",
    "Wallet, ID, cards, cash",
    "Phone charged, bring a charger",
    "Lip balm, mints, hand lotion"
  ];

  let pendingDestination = null;
  let storageAvailable = true;

  /* ==========================================
     PLAN DATA
     ========================================== */

  function freshPlan(customChecks=[]){

    return {
      occasion:"",
      ideas:"",
      place:"",
      date:"",
      time:"",
      reservationChoice:"",
      reservationName:"",
      notes:"",
      crew:[],
      checks:[
        ...DEFAULT_CHECKS.map(name=>({
          name:name,
          done:false,
          custom:false
        })),
        ...customChecks.map(item=>({
          name:item.name,
          done:false,
          custom:true
        }))
      ],
      venueName:"",
      venueCross:""
    };

  }

  function cleanText(value,max){

    return typeof value==="string"
      ? value.slice(0,max)
      : "";

  }

  function samePlace(a,b){

    return String(a || "").trim().toLowerCase() ===
           String(b || "").trim().toLowerCase();

  }

  function validDate(value){

    if(!/^\d{4}-\d{2}-\d{2}$/.test(value)){
      return false;
    }

    const date = new Date(value+"T00:00:00Z");

    return Number.isFinite(date.getTime()) &&
           date.toISOString().slice(0,10)===value;

  }

  function validTime(value){

    return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

  }

  function validatePlan(data){

    const result = freshPlan();

    if(!data || typeof data!=="object"){
      return result;
    }

    const fields = {
      occasion:60,
      ideas:2000,
      place:150,
      reservationName:100,
      notes:3000,
      venueName:150,
      venueCross:200
    };

    Object.keys(fields).forEach(key=>{

      result[key] = cleanText(data[key],fields[key]);

    });

    result.date = validDate(data.date || "")
      ? data.date
      : "";

    result.time = validTime(data.time || "")
      ? data.time
      : "";

    result.reservationChoice =
      ["Yes","No","N/A"].includes(data.reservationChoice)
        ? data.reservationChoice
        : "";

    if(Array.isArray(data.crew)){

      const seen = new Set();

      result.crew = data.crew
        .map(name=>cleanText(name,80).trim())
        .filter(name=>{

          const key = name.toLowerCase();

          if(!name || seen.has(key)) return false;

          seen.add(key);

          return true;

        })
        .slice(0,100);

    }

    if(Array.isArray(data.checks)){

      DEFAULT_CHECKS.forEach((name,index)=>{

        const saved = data.checks.find(item=>
          item &&
          item.custom!==true &&
          samePlace(item.name,name)
        );

        if(saved){
          result.checks[index].done = saved.done===true;
        }

      });

      const seen = new Set(
        DEFAULT_CHECKS.map(name=>name.toLowerCase())
      );

      data.checks
        .filter(item=>item && item.custom===true)
        .slice(0,100)
        .forEach(item=>{

          const name = cleanText(item.name,100).trim();
          const key = name.toLowerCase();

          if(!name || seen.has(key)) return;

          seen.add(key);

          result.checks.push({
            name:name,
            done:item.done===true,
            custom:true
          });

        });

    }

    return result;

  }

  /* ==========================================
     LOCAL STORAGE
     ========================================== */

  function showStorageWarning(){

    storageAvailable = false;

    $("mp-storage-warning").hidden = false;

    root.querySelector(".mp-storage").hidden = true;

  }

  function loadPlan(){

    try {

      const saved = localStorage.getItem(STORAGE_KEY);

      return saved
        ? validatePlan(JSON.parse(saved))
        : freshPlan();

    } catch(error){

      showStorageWarning();

      return freshPlan();

    }

  }

  let plan = loadPlan();

  function savePlan(){

    try {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(plan)
      );

      storageAvailable = true;

      $("mp-storage-warning").hidden = true;

      root.querySelector(".mp-storage").hidden = false;

    } catch(error){

      showStorageWarning();

    }

  }

  function changed(){

    savePlan();
    updateCalendar();

    $("mp-copy-wrap").hidden = true;
    $("mp-status").textContent = "";

  }

  /* ==========================================
     GUEST LIST
     ========================================== */

  function renderCrew(){

    const list = $("mp-crew-list");

    list.replaceChildren();

    if(!plan.crew.length){

      const empty = document.createElement("li");

      empty.className = "mp-empty";
      empty.textContent = "No guests added yet.";

      list.appendChild(empty);

      return;

    }

    plan.crew.forEach((name,index)=>{

      const li = document.createElement("li");

      const text = document.createElement("span");

      text.textContent = name;

      const remove = document.createElement("button");

      remove.type = "button";
      remove.className = "mp-remove";
      remove.textContent = "Remove";
      remove.dataset.removeGuest = index;

      remove.setAttribute(
        "aria-label",
        "Remove "+name
      );

      li.append(text,remove);

      list.appendChild(li);

    });

  }

  $("mp-crew-form").addEventListener("submit",event=>{

    event.preventDefault();

    const input = $("mp-guest");

    const name = input.value.trim().slice(0,80);

    if(!name){

      input.focus();

      return;

    }

    if(plan.crew.some(item=>samePlace(item,name))){

      $("mp-crew-status").textContent =
        "That name is already listed.";

      return;

    }

    if(plan.crew.length>=100){

      $("mp-crew-status").textContent =
        "The guest list is full.";

      return;

    }

    plan.crew.push(name);

    input.value = "";

    renderCrew();
    changed();

    $("mp-crew-status").textContent = name+" added.";

    input.focus();

  });

  $("mp-crew-list").addEventListener("click",event=>{

    const button = event.target.closest("[data-remove-guest]");

    if(!button) return;

    const index = Number(button.dataset.removeGuest);

    if(!Number.isInteger(index) ||
       index<0 ||
       index>=plan.crew.length) return;

    const name = plan.crew.splice(index,1)[0];

    renderCrew();
    changed();

    $("mp-crew-status").textContent = name+" removed.";

    $("mp-guest").focus({preventScroll:true});

  });

  /* ==========================================
     PERSONAL CHECKLIST
     ========================================== */

  function renderChecks(){

    const list = $("mp-checklist");

    list.replaceChildren();

    plan.checks.forEach((item,index)=>{

      const li = document.createElement("li");

      const label = document.createElement("label");

      label.className = "mp-check-label";

      const checkbox = document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.checked = item.done;
      checkbox.dataset.checkIndex = index;

      const text = document.createElement("span");

      text.textContent = item.name;

      label.append(checkbox,text);

      li.appendChild(label);

      if(item.custom){

        const remove = document.createElement("button");

        remove.type = "button";
        remove.className = "mp-remove";
        remove.textContent = "Remove";
        remove.dataset.removeCheck = index;

        remove.setAttribute(
          "aria-label",
          "Remove "+item.name
        );

        li.appendChild(remove);

      }

      list.appendChild(li);

    });

  }

  $("mp-check-form").addEventListener("submit",event=>{

    event.preventDefault();

    const input = $("mp-new-check");

    const name = input.value.trim().slice(0,100);

    if(!name){

      input.focus();

      return;

    }

    if(plan.checks.some(item=>samePlace(item.name,name))){

      $("mp-check-status").textContent =
        "That reminder is already listed.";

      return;

    }

    if(plan.checks.filter(item=>item.custom).length>=100){

      $("mp-check-status").textContent =
        "The checklist is full.";

      return;

    }

    plan.checks.push({
      name:name,
      done:false,
      custom:true
    });

    input.value = "";

    renderChecks();
    changed();

    $("mp-check-status").textContent = name+" added.";

    input.focus();

  });

  $("mp-checklist").addEventListener("change",event=>{

    const checkbox = event.target.closest("[data-check-index]");

    if(!checkbox) return;

    const index = Number(checkbox.dataset.checkIndex);

    if(!Number.isInteger(index) || !plan.checks[index]){
      return;
    }

    plan.checks[index].done = checkbox.checked;

    changed();

  });

  $("mp-checklist").addEventListener("click",event=>{

    const button = event.target.closest("[data-remove-check]");

    if(!button) return;

    const index = Number(button.dataset.removeCheck);

    if(!Number.isInteger(index) ||
       !plan.checks[index] ||
       !plan.checks[index].custom) return;

    const item = plan.checks.splice(index,1)[0];

    renderChecks();
    changed();

    $("mp-check-status").textContent =
      item.name+" removed.";

    $("mp-new-check").focus({preventScroll:true});

  });

  /* ==========================================
     DATE AND TIME FORMATTING
     ========================================== */

  function formatDate(value){

    if(!validDate(value)) return "";

    return new Intl.DateTimeFormat("en-US",{
      weekday:"long",
      month:"long",
      day:"numeric",
      year:"numeric",
      timeZone:"UTC"
    }).format(new Date(value+"T12:00:00Z"));

  }

  function formatTime(value){

    if(!validTime(value)) return "";

    const [hours,minutes] = value.split(":").map(Number);

    return (hours%12 || 12)+":"+
      String(minutes).padStart(2,"0")+
      (hours>=12 ? " PM" : " AM");

  }

  /* ==========================================
     SHARED PLAN SUMMARY

     Personal ideas and checklist are excluded.
     ========================================== */

  function hasMatchingVenue(){

    return !!plan.venueName &&
      samePlace(plan.place,plan.venueName);

  }

  function buildSummary(){

    const lines = [];

    lines.push(
      plan.occasion.trim() || "Let's Make Plans"
    );

    lines.push("");

    if(plan.place.trim()){

      lines.push("Where: "+plan.place.trim());

    }

    if(hasMatchingVenue() && plan.venueCross){

      lines.push("Cross streets: "+plan.venueCross);

    }

    if(plan.date){

      lines.push("Date: "+formatDate(plan.date));

    }

    if(plan.time){

      lines.push("Meet time: "+formatTime(plan.time));

    }

    if(plan.reservationChoice){

      lines.push("Reservation: "+plan.reservationChoice);

    }

    if(plan.reservationChoice==="Yes" &&
       plan.reservationName.trim()){

      lines.push(
        "Reservation under: "+plan.reservationName.trim()
      );

    }

    if(plan.crew.length){

      lines.push("");
      lines.push("Who's going:");

      plan.crew.forEach(name=>{

        lines.push("\u2022 "+name);

      });

    }

    if(plan.notes.trim()){

      lines.push("");
      lines.push("Notes:");
      lines.push(plan.notes.trim());

    }

    lines.push("");
    lines.push("Planned with Menu15: "+CARD_URL);

    return lines.join("\n");

  }

  /* ==========================================
     SHARE PLANS
     ========================================== */

  function showManualCopy(text){

    $("mp-copy-wrap").hidden = false;

    const field = $("mp-copy");

    field.value = text;
    field.focus();
    field.select();

    $("mp-status").textContent =
      "Select and copy the plan text below.";

  }

  async function sharePlans(){

    if(!plan.place.trim() &&
       !plan.occasion.trim() &&
       !plan.date &&
       !plan.time &&
       !plan.crew.length &&
       !plan.notes.trim()){

      $("mp-status").textContent =
        "Add some plan details before sharing.";

      return;

    }

    const text = buildSummary();

    $("mp-copy-wrap").hidden = true;

    $("mp-status").textContent = "";

    if(typeof navigator.share==="function"){

      try {

        await navigator.share({
          title:plan.occasion.trim() || "Make Plans",
          text:text
        });

        $("mp-status").textContent = "Plans shared.";

        return;

      } catch(error){

        if(error && error.name==="AbortError"){

          return;

        }

      }

    }

    try {

      if(navigator.clipboard &&
         typeof navigator.clipboard.writeText==="function"){

        await navigator.clipboard.writeText(text);

        $("mp-status").textContent =
          "Plans copied. Paste them into a message.";

        return;

      }

    } catch(error){

      // Use manual copy if clipboard access is unavailable.

    }

    showManualCopy(text);

  }

  $("mp-share").addEventListener("click",sharePlans);

  /* ==========================================
     GOOGLE CALENDAR

     Timed events default to two hours.
     Events without a time are all-day events.
     Las Vegas timezone.
     ========================================== */

  function calendarStamp(date){

    return date.toISOString()
      .replace(/[-:]/g,"")
      .slice(0,15);

  }

  function calendarDates(){

    if(!validDate(plan.date)) return "";

    if(!validTime(plan.time)){

      const start = new Date(plan.date+"T00:00:00Z");

      const end = new Date(
        start.getTime()+86400000
      );

      return start.toISOString()
        .slice(0,10)
        .replace(/-/g,"")+
        "/"+
        end.toISOString()
        .slice(0,10)
        .replace(/-/g,"");

    }

    /*
      UTC is used here only for date arithmetic.
      Google Calendar interprets these wall-clock
      times using the supplied Las Vegas timezone.
    */

    const start = new Date(
      plan.date+"T"+plan.time+":00Z"
    );

    const end = new Date(
      start.getTime()+7200000
    );

    return calendarStamp(start)+"/"+calendarStamp(end);

  }

  function updateCalendar(){

    const link = $("mp-calendar");

    const hint = $("mp-calendar-hint");

    const dates = calendarDates();

    if(!dates){

      link.hidden = true;

      link.removeAttribute("href");

      hint.hidden = false;

      return;

    }

    const title =
      plan.occasion.trim() ||
      plan.place.trim() ||
      "Make Plans";

    const params = new URLSearchParams({
      action:"TEMPLATE",
      text:title,
      dates:dates,
      ctz:"America/Los_Angeles",
      details:buildSummary(),
      location:plan.place.trim()
    });

    link.href =
      "https://calendar.google.com/calendar/render?"+
      params.toString();

    link.hidden = false;

    hint.hidden = true;

  }

  /* ==========================================
     RESTAURANT DESTINATION HANDOFF

     Fallback: ?venue=Name&cross=Streets on the card URL.
     ========================================== */

  function normalizeDestination(data){

    if(!data || typeof data!=="object") return null;

    const name = cleanText(
      data.name || data.venue,
      150
    ).trim();

    if(!name) return null;

    return {
      name:name,
      cross:cleanText(data.cross,200).trim()
    };

  }

  function readDestination(){

    const contexts = [window];

    try {

      if(window.parent!==window){

        contexts.push(window.parent);

      }

      if(window.top!==window &&
         window.top!==window.parent){

        contexts.push(window.top);

      }

    } catch(error){}

    for(const context of contexts){

      try {

        const sources = [
          new URLSearchParams(context.location.search)
        ];

        for(const params of sources){

          const destination = normalizeDestination({
            name:params.get("venue"),
            cross:params.get("cross")
          });

          if(destination) return destination;

        }

      } catch(error){

        // A cross-origin parent cannot be inspected.

      }

    }

    return null;

  }

  function renderDestination(){

    const card = $("mp-destination");

    const conflict = $("mp-conflict");

    let destination = null;

    if(pendingDestination){

      destination = pendingDestination;

    } else if(hasMatchingVenue()){

      destination = {
        name:plan.venueName,
        cross:plan.venueCross
      };

    }

    if(!destination){

      card.hidden = true;

      conflict.hidden = true;

      return;

    }

    card.hidden = false;

    $("mp-destination-name").textContent =
      destination.name;

    const cross = $("mp-destination-cross");

    cross.textContent = destination.cross || "";

    cross.hidden = !destination.cross;

    conflict.hidden = !pendingDestination;

    if(pendingDestination){

      $("mp-conflict-text").textContent =
        "You already have a plan"+
        (plan.place ? " for "+plan.place : "")+
        ". Start a new plan for "+
        pendingDestination.name+
        " or keep your current plan.";

    }

  }

  function applyDestination(destination,startNew){

    if(startNew){

      const custom = plan.checks.filter(
        item=>item.custom
      );

      plan = freshPlan(custom);

    }

    plan.place = destination.name;

    plan.venueName = destination.name;

    plan.venueCross = destination.cross;

    pendingDestination = null;

    renderPlan();
    changed();

  }

  function receiveDestination(data){

    const destination = normalizeDestination(data);

    if(!destination) return false;

    const differentPlace =
      plan.place.trim() &&
      !samePlace(plan.place,destination.name);

    const otherPlanDetails =
      plan.occasion.trim() ||
      plan.date ||
      plan.time ||
      plan.crew.length ||
      plan.notes.trim() ||
      plan.ideas.trim() ||
      plan.reservationChoice ||
      plan.reservationName.trim() ||
      plan.checks.some(item=>item.done);

    if(differentPlace ||
       (!plan.place.trim() && otherPlanDetails)){

      pendingDestination = destination;

      renderDestination();

    } else {

      applyDestination(destination,false);

    }

    return true;

  }

  $("mp-use-destination").addEventListener("click",()=>{

    if(pendingDestination){

      applyDestination(pendingDestination,true);

    }

  });

  $("mp-keep-plan").addEventListener("click",()=>{

    pendingDestination = null;

    renderDestination();

  });

  /*
    The restaurant listing leaves its name here, then
    switches the card to this tab. Used once, then removed.
  */

  function takeHandoff(){

    try {

      const raw = localStorage.getItem(HANDOFF_KEY);

      if(!raw) return null;

      localStorage.removeItem(HANDOFF_KEY);

      const data = JSON.parse(raw);

      return data && Date.now()-data.at < 120000 ? data : null;

    } catch(error){

      return null;

    }

  }

  window.addEventListener("storage",event=>{

    if(event.key===HANDOFF_KEY && event.newValue){

      receiveDestination(takeHandoff());

    }

  });

  /* ==========================================
     FORM RENDERING AND AUTOMATIC SAVING
     ========================================== */

  const FIELD_MAP = {
    "mp-occasion":"occasion",
    "mp-ideas":"ideas",
    "mp-place":"place",
    "mp-date":"date",
    "mp-time":"time",
    "mp-reservation-name":"reservationName",
    "mp-notes":"notes"
  };

  function renderPlan(){

    Object.keys(FIELD_MAP).forEach(id=>{

      $(id).value = plan[FIELD_MAP[id]] || "";

    });

    root.querySelectorAll(
      'input[name="mp-reservation"]'
    ).forEach(radio=>{

      radio.checked =
        radio.value===plan.reservationChoice;

    });

    $("mp-reservation-wrap").hidden =
      plan.reservationChoice!=="Yes";

    renderCrew();

    renderChecks();

    renderDestination();

    updateCalendar();

  }

  Object.keys(FIELD_MAP).forEach(id=>{

    const field = $(id);

    function update(){

      const key = FIELD_MAP[id];

      plan[key] = field.value;

      if(key==="place"){

        if(!samePlace(plan.place,plan.venueName)){

          plan.venueName = "";
          plan.venueCross = "";

        }

        renderDestination();

      }

      changed();

    }

    field.addEventListener("input",update);

    if(field.type==="date" || field.type==="time"){

      field.addEventListener("change",update);

    }

  });

  root.querySelectorAll(
    'input[name="mp-reservation"]'
  ).forEach(radio=>{

    radio.addEventListener("change",()=>{

      if(!radio.checked) return;

      plan.reservationChoice = radio.value;

      $("mp-reservation-wrap").hidden =
        radio.value!=="Yes";

      changed();

    });

  });

  /* ==========================================
     CLEAR PLANS WITH CONFIRMATION
     ========================================== */

  $("mp-clear").addEventListener("click",()=>{

    $("mp-confirm-clear").hidden = false;

    $("mp-clear").setAttribute("aria-expanded","true");

    $("mp-cancel-clear").focus({preventScroll:true});

  });

  $("mp-cancel-clear").addEventListener("click",()=>{

    $("mp-confirm-clear").hidden = true;

    $("mp-clear").setAttribute("aria-expanded","false");

    $("mp-clear").focus({preventScroll:true});

  });

  $("mp-confirm-button").addEventListener("click",()=>{

    const custom = plan.checks.filter(
      item=>item.custom
    );

    plan = freshPlan(custom);

    pendingDestination = null;

    $("mp-confirm-clear").hidden = true;

    $("mp-clear").setAttribute("aria-expanded","false");

    $("mp-copy-wrap").hidden = true;

    $("mp-copy").value = "";

    $("mp-guest").value = "";

    $("mp-new-check").value = "";

    $("mp-crew-status").textContent = "";

    $("mp-check-status").textContent = "";

    renderPlan();

    savePlan();

    $("mp-status").textContent = storageAvailable
      ? "Plans cleared."
      : "Plans cleared on this page. Device storage is unavailable.";

    $("mp-clear").focus({preventScroll:true});

  });

  /* ==========================================
     INITIALIZATION
     ========================================== */

  $("mp-clear").setAttribute(
    "aria-controls",
    "mp-confirm-clear"
  );

  $("mp-clear").setAttribute(
    "aria-expanded",
    "false"
  );

  renderPlan();

  savePlan();

  const incoming = takeHandoff() || readDestination();

  if(incoming){

    receiveDestination(incoming);

  }

})();
