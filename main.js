/* ==========================================================
   Zahid Sharif — Portfolio interactions
   Content lives in data.js. This file renders it and adds motion.
   ========================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------------- Icons ---------------- */
  var ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    bag: '<path d="M6 7h12l1 14H5L6 7z"/><path d="M9 7a3 3 0 016 0"/>',
    play: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M10 8.5v7l6-3.5-6-3.5z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7"/><path d="M18 14a6 6 0 013.5 6"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/><circle cx="16" cy="14" r="1"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 01-2-2l1-1-1-2L9 9.5z"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 00-1-2.5c3 0 6-2 6-5.5a4.5 4.5 0 00-1.2-3.2 4 4 0 00-.1-3.2s-1-.3-3.3 1.2a11 11 0 00-6 0C7 2.8 6 3.1 6 3.1a4 4 0 00-.1 3.2A4.5 4.5 0 004.7 9.5C4.7 13 7.7 15 10.7 15a3 3 0 00-1 2.5V21"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUR: '<path d="M7 17L17 7M8 7h9v9"/>',
  };
  var icon = function (name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>"; };

  /* ---------------- Project artwork (lightweight SVG, no images) ---------------- */
  var L = "#c6ff3d";
  var ART = {
    funnel:
      '<defs><linearGradient id="gf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + L + '" stop-opacity=".55"/><stop offset="1" stop-color="' + L + '" stop-opacity=".05"/></linearGradient></defs>' +
      '<g class="float"><path d="M110 50h180l-26 52H136z" fill="url(#gf)" stroke="' + L + '" stroke-opacity=".7"/>' +
      '<path d="M140 112h120l-22 50h-76z" fill="url(#gf)" stroke="' + L + '" stroke-opacity=".6"/>' +
      '<path d="M166 172h68l-16 48h-36z" fill="url(#gf)" stroke="' + L + '" stroke-opacity=".5"/></g>' +
      '<g font-family="JetBrains Mono, monospace" font-size="11" fill="#e8eae5"><text x="186" y="81">TOF</text><text x="186" y="141">MOF</text><text x="187" y="200">BOF</text></g>' +
      '<path class="dash" d="M200 232v28" stroke="' + L + '" stroke-width="2"/><circle cx="200" cy="262" r="5" fill="' + L + '"/>' +
      '<g fill="#9a9d98" font-family="JetBrains Mono, monospace" font-size="9"><text x="306" y="80">Awareness</text><text x="276" y="140">Consideration</text><text x="246" y="200">Conversion</text></g>',
    store:
      '<rect x="120" y="30" width="160" height="220" rx="22" fill="#121418" stroke="rgba(255,255,255,.18)"/>' +
      '<rect x="134" y="52" width="132" height="10" rx="5" fill="rgba(255,255,255,.08)"/>' +
      '<g class="float"><rect x="134" y="74" width="62" height="78" rx="10" fill="' + L + '" fill-opacity=".18" stroke="' + L + '" stroke-opacity=".5"/>' +
      '<rect x="204" y="74" width="62" height="78" rx="10" fill="rgba(255,255,255,.06)"/>' +
      '<rect x="134" y="160" width="62" height="54" rx="10" fill="rgba(255,255,255,.06)"/>' +
      '<rect x="204" y="160" width="62" height="54" rx="10" fill="' + L + '" fill-opacity=".1"/></g>' +
      '<rect x="134" y="222" width="132" height="16" rx="8" fill="' + L + '"/>' +
      '<text x="200" y="234" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="9" fill="#0a0b0d">ORDER NOW · COD</text>' +
      '<g transform="translate(300 70)" class="float"><circle r="24" fill="#0a0b0d" stroke="' + L + '"/><text y="4" text-anchor="middle" font-family="Syne, sans-serif" font-weight="800" font-size="11" fill="' + L + '">MOOROO</text></g>',
    grid:
      '<rect x="60" y="34" width="280" height="200" rx="14" fill="#121418" stroke="rgba(255,255,255,.18)"/>' +
      '<circle cx="78" cy="50" r="4" fill="#ff6b6b"/><circle cx="92" cy="50" r="4" fill="#ffd166"/><circle cx="106" cy="50" r="4" fill="' + L + '"/>' +
      '<rect x="76" y="68" width="248" height="56" rx="8" fill="' + L + '" fill-opacity=".14" stroke="' + L + '" stroke-opacity=".45"/>' +
      '<rect x="90" y="84" width="110" height="10" rx="5" fill="#e8eae5" fill-opacity=".7"/><rect x="90" y="100" width="70" height="12" rx="6" fill="' + L + '"/>' +
      '<g class="float"><rect x="76" y="134" width="76" height="84" rx="8" fill="rgba(255,255,255,.06)"/><rect x="162" y="134" width="76" height="84" rx="8" fill="rgba(255,255,255,.06)"/><rect x="248" y="134" width="76" height="84" rx="8" fill="rgba(255,255,255,.06)"/></g>' +
      '<rect x="84" y="200" width="40" height="6" rx="3" fill="' + L + '" fill-opacity=".6"/><rect x="170" y="200" width="40" height="6" rx="3" fill="' + L + '" fill-opacity=".6"/><rect x="256" y="200" width="40" height="6" rx="3" fill="' + L + '" fill-opacity=".6"/>',
    // Radar centred at (200,138). The sweep rotates around the radar's centre via
    // SMIL (not CSS), so it can never drift off-centre.
    radar:
      '<defs><linearGradient id="gsweep" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="' + L + '" stop-opacity=".35"/><stop offset="1" stop-color="' + L + '" stop-opacity="0"/></linearGradient></defs>' +
      '<g transform="translate(200 138)">' +
      '<circle r="100" fill="none" stroke="rgba(255,255,255,.14)"/><circle r="68" fill="none" stroke="rgba(255,255,255,.11)"/><circle r="36" fill="none" stroke="rgba(255,255,255,.09)"/>' +
      '<path d="M-100 0H100M0-100V100" stroke="rgba(255,255,255,.07)"/>' +
      '<g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite"/>' +
      '<path d="M0 0L100 0A100 100 0 0 0 70.7 -70.7Z" fill="url(#gsweep)"/><path d="M0 0L100 0" stroke="' + L + '" stroke-width="2" stroke-linecap="round"/></g>' +
      // competitors (white)
      '<circle cx="-58" cy="-40" r="4.5" fill="#e8eae5"/><circle cx="-34" cy="60" r="4.5" fill="#e8eae5"/><circle cx="64" cy="44" r="4.5" fill="#e8eae5"/>' +
      // the gap (lime, pulsing)
      '<circle cx="50" cy="-56" r="5.5" fill="' + L + '"/>' +
      '<circle cx="50" cy="-56" r="6" fill="none" stroke="' + L + '" stroke-width="1.5"><animate attributeName="r" values="6;16;6" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="2.4s" repeatCount="indefinite"/></circle>' +
      '<circle r="3" fill="' + L + '"/>' +
      "</g>" +
      '<g font-family="JetBrains Mono, monospace" font-size="9" fill="#9a9d98">' +
      '<text x="132" y="90" text-anchor="end">Brand A</text><text x="156" y="214" text-anchor="end">Brand B</text><text x="274" y="186">Brand C</text>' +
      '<text x="266" y="72" fill="' + L + '" font-weight="500">GAP FOUND</text></g>',
    wave:
      '<rect x="150" y="24" width="100" height="228" rx="20" fill="#121418" stroke="rgba(255,255,255,.18)"/>' +
      '<g class="float"><circle cx="200" cy="122" r="26" fill="' + L + '" fill-opacity=".15" stroke="' + L + '"/><path d="M193 110v24l20-12z" fill="' + L + '"/></g>' +
      '<g fill="' + L + '">' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var h = [14, 26, 40, 22, 34, 18, 30, 12, 24][i]; return '<rect x="' + (164 + i * 8) + '" y="' + (214 - h) + '" width="4" height="' + h + '" rx="2" opacity=".85"><animate attributeName="height" values="' + h + ";" + (h / 3) + ";" + h + '" dur="' + (0.9 + i * 0.13).toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="y" values="' + (214 - h) + ";" + (214 - h / 3) + ";" + (214 - h) + '" dur="' + (0.9 + i * 0.13).toFixed(2) + 's" repeatCount="indefinite"/></rect>'; }).join("") +
      "</g>" +
      '<g font-family="JetBrains Mono, monospace" font-size="9" fill="#9a9d98"><text x="268" y="70">HOOK 0–2s</text><text x="62" y="170">CTA</text></g>' +
      '<path class="dash" d="M252 66h12M138 166h-14" stroke="' + L + '"/>',
    orbit:
      '<g transform="translate(200 138)"><circle r="92" fill="none" stroke="rgba(255,255,255,.12)" stroke-dasharray="4 6"/><circle r="56" fill="none" stroke="rgba(255,255,255,.1)"/>' +
      '<circle r="26" fill="' + L + '" fill-opacity=".18" stroke="' + L + '"/><text y="4" text-anchor="middle" font-family="Syne, sans-serif" font-weight="800" font-size="10" fill="' + L + '">BRAND</text>' +
      '<g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite"/><circle cx="92" cy="0" r="7" fill="' + L + '"/><circle cx="-92" cy="0" r="6" fill="#e8eae5"/><circle cx="0" cy="92" r="6" fill="#e8eae5"/><circle cx="0" cy="-92" r="6" fill="#e8eae5"/><circle cx="40" cy="40" r="4" fill="' + L + '" opacity=".7"/></g></g>' +
      '<g font-family="JetBrains Mono, monospace" font-size="9" fill="#9a9d98"><text x="306" y="60">Paid</text><text x="56" y="60">Content</text><text x="306" y="230">Store</text><text x="56" y="230">Retention</text></g>',
  };
  var artSvg = function (type) { return '<svg class="art" viewBox="0 0 400 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (ART[type] || ART.orbit) + "</svg>"; };

  /* ---------------- Render: Expertise ---------------- */
  var LEVELS = ["", "Fundamentals", "Practising", "Applied"];
  function renderExpertise() {
    var grid = $("#expGrid");
    if (!grid || !SITE.expertise) return;
    grid.innerHTML = SITE.expertise.map(function (e, i) {
      var steps = [1, 2, 3].map(function (n) { return '<i class="' + (n <= e.level ? "on" : "") + '"></i>'; }).join("");
      return '<article class="exp-card reveal tilt" tabindex="0" style="transition-delay:' + (i % 4) * 70 + 'ms">' +
        '<div class="exp-card__icon">' + icon(e.icon) + "</div>" +
        "<h3>" + esc(e.title) + "</h3>" +
        "<p>" + esc(e.blurb) + "</p>" +
        "<ul>" + e.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
        '<div class="exp-level" aria-label="Level: ' + LEVELS[e.level] + '"><div class="exp-level__steps">' + steps + "</div><span>" + LEVELS[e.level] + "</span></div>" +
        "</article>";
    }).join("");
    $$(".exp-card", grid).forEach(function (card) {
      card.addEventListener("click", function () { if (!finePointer) card.classList.toggle("is-open"); });
    });
  }

  /* ---------------- Render: Services ---------------- */
  function renderServices() {
    var list = $("#svcList");
    if (!list || !SITE.services) return;
    list.innerHTML = SITE.services.map(function (s, i) {
      return '<li class="svc reveal" tabindex="0">' +
        '<span class="svc__num">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<h3 class="svc__title">' + esc(s.title) + "</h3>" +
        '<div class="svc__body"><p>' + esc(s.desc) + '</p><div class="svc__tags">' + s.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div></div>" +
        '<span class="svc__arrow" aria-hidden="true">' + icon("arrowUR") + "</span>" +
        "</li>";
    }).join("");
  }

  /* ---------------- Render: Projects ---------------- */
  function renderProjects() {
    var grid = $("#workGrid");
    if (!grid || !SITE.projects) return;
    grid.innerHTML = SITE.projects.map(function (p, i) {
      var media = p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + ' preview" loading="lazy" />' : artSvg(p.visual);
      return '<article class="project reveal tilt" data-category="' + esc(p.category) + '" style="transition-delay:' + (i % 3) * 90 + 'ms">' +
        '<div class="project__media">' + media + '<span class="project__badge">' + esc(p.status) + '</span><span class="project__cat">' + esc(p.category) + "</span></div>" +
        '<div class="project__body"><h3>' + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" +
        '<div class="project__tags">' + p.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
        '<a href="#case-studies" class="project__link" data-case="' + esc(p.id) + '">Read case study ' + icon("arrow") + "</a></div>" +
        '<span class="project__shine" aria-hidden="true"></span>' +
        "</article>";
    }).join("");

    // Filters
    $$(".filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$(".filter").forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        var f = btn.getAttribute("data-filter");
        $$(".project", grid).forEach(function (card) {
          var show = f === "all" || card.getAttribute("data-category") === f;
          card.classList.toggle("is-hidden", !show);
          if (show) card.classList.add("is-in");
        });
      });
    });

    // Case study links
    grid.addEventListener("click", function (e) {
      var link = e.target.closest("[data-case]");
      if (!link) return;
      selectCase(link.getAttribute("data-case"));
    });
  }

  /* ---------------- Render: Case studies ---------------- */
  function list(items) {
    if (Array.isArray(items)) return "<ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    return "<p>" + esc(items) + "</p>";
  }
  function renderCaseTabs() {
    var tabs = $("#caseTabs");
    if (!tabs || !SITE.projects) return;
    tabs.innerHTML = SITE.projects.map(function (p) {
      return '<button class="case-tab" role="tab" data-id="' + esc(p.id) + '" aria-selected="false"><span>' + esc(p.status) + "</span><b>" + esc(p.title) + "</b></button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var t = e.target.closest(".case-tab");
      if (t) selectCase(t.getAttribute("data-id"));
    });
    selectCase(SITE.projects[0].id, true);
  }
  var currentCase = null;
  function selectCase(id, instant) {
    var p = (SITE.projects || []).filter(function (x) { return x.id === id; })[0];
    var panel = $("#casePanel");
    if (!p || !panel || id === currentCase) return;
    currentCase = id;
    $$(".case-tab").forEach(function (t) {
      var on = t.getAttribute("data-id") === id;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      // On narrow screens the tab row scrolls sideways: bring the chosen tab into view (row only, not the page)
      if (on && t.parentElement && t.parentElement.scrollWidth > t.parentElement.clientWidth) {
        var row = t.parentElement;
        var dx = t.getBoundingClientRect().left - row.getBoundingClientRect().left;
        row.scrollTo({ left: row.scrollLeft + dx - (row.clientWidth - t.offsetWidth) / 2, behavior: instant ? "auto" : "smooth" });
      }
    });
    var c = p.case;
    var html =
      '<div class="case__inner">' +
      '<div class="case__head"><span class="chip">' + esc(p.status) + '</span><span class="mono" style="color:var(--muted)">' + esc(p.category) + "</span></div>" +
      '<h3 class="case__title">' + esc(p.title) + "</h3>" +
      '<div class="case__steps">' +
      '<div class="step step--wide"><h4>Project Overview</h4><p>' + esc(c.overview) + "</p></div>" +
      '<div class="step"><h4>Business Challenge</h4>' + list(c.challenge) + "</div>" +
      '<div class="step"><h4>Research</h4>' + list(c.research) + "</div>" +
      '<div class="step"><h4>Marketing Strategy</h4>' + list(c.strategy) + "</div>" +
      '<div class="step"><h4>Campaign Structure</h4>' + list(c.structure) + "</div>" +
      '<div class="step"><h4>Creative Direction</h4>' + list(c.creative) + "</div>" +
      '<div class="step"><h4>Execution Plan</h4>' + list(c.execution) + "</div>" +
      '<div class="step step--outcome"><h4>Expected Outcomes</h4>' + list(c.outcomes) + "</div>" +
      '<div class="step"><h4>Lessons Learned</h4>' + list(c.lessons) + "</div>" +
      "</div>" +
      '<p class="case__note">● ' + esc(p.status) + ": a planning and learning exercise. No real budgets, clients or results are claimed.</p>" +
      "</div>";
    if (instant) { panel.innerHTML = html; return; }
    panel.classList.add("is-switching");
    setTimeout(function () {
      panel.innerHTML = html;
      panel.querySelector(".case__inner").style.opacity = "0";
      requestAnimationFrame(function () {
        panel.classList.remove("is-switching");
        panel.querySelector(".case__inner").style.opacity = "";
      });
    }, 260);
  }

  /* ---------------- Render: Timeline ---------------- */
  var TYPE_LABEL = { work: "Experience", education: "Education", community: "Community", training: "Training" };
  function renderTimeline() {
    var ol = $("#timelineList");
    if (!ol || !SITE.timeline) return;
    ol.innerHTML = SITE.timeline.map(function (t) {
      return '<li class="tl">' +
        '<span class="tl__dot" aria-hidden="true"></span>' +
        '<div class="tl__card reveal">' +
        '<div class="tl__top"><span class="tl__date">' + esc(t.date) + '</span><span class="tl__type">' + esc(TYPE_LABEL[t.type] || t.type) + "</span></div>" +
        "<h3>" + esc(t.title) + '</h3><p class="tl__org">' + esc(t.org) + '</p><p class="tl__desc">' + esc(t.desc) + "</p>" +
        "</div></li>";
    }).join("");
  }

  /* ---------------- Render: Contact ---------------- */
  function contactItems() {
    var c = SITE.contact || {};
    var wa = String(c.whatsapp || "").replace(/\D/g, "");
    return [
      { key: "email", label: "Email", icon: "mail", value: c.email, href: c.email ? "mailto:" + c.email : "" },
      { key: "linkedin", label: "LinkedIn", icon: "linkedin", value: c.linkedin ? c.linkedin.replace(/^https?:\/\/(www\.)?/, "") : "", href: c.linkedin },
      {
        key: "whatsapp", label: "WhatsApp", icon: "whatsapp",
        value: wa ? "+" + wa.slice(0, 2) + " " + wa.slice(2, 5) + " " + wa.slice(5) : "",
        // wa.me opens a chat with this number (app on phones, WhatsApp Web on desktop), greeting pre-typed
        href: wa ? "https://wa.me/" + wa + (c.whatsappMessage ? "?text=" + encodeURIComponent(c.whatsappMessage) : "") : "",
      },
    ];
  }
  function renderContact() {
    var ul = $("#contactLinks");
    if (ul) {
      ul.innerHTML = contactItems().map(function (it, i) {
        var inner = '<span class="contact-link__icon">' + icon(it.icon) + "</span><span><b>" + it.label + "</b><small>" + (it.value ? esc(it.value) : "Details coming soon") + "</small></span>";
        if (it.href) {
          var ext = it.key !== "email" ? ' target="_blank" rel="noopener"' : "";
          return '<li class="reveal" style="transition-delay:' + i * 80 + 'ms"><a class="contact-link" href="' + esc(it.href) + '"' + ext + ">" + inner + '<span class="go">' + icon("arrowUR") + "</span></a></li>";
        }
        return '<li class="reveal" style="transition-delay:' + i * 80 + 'ms"><div class="contact-link">' + inner + '<span class="soon">Soon</span></div></li>';
      }).join("");
    }
    var social = $("#footerSocial");
    if (social) {
      var c = SITE.contact || {};
      var items = contactItems().filter(function (x) { return x.href; });
      if (c.github) items.push({ key: "github", label: "GitHub", icon: "github", href: c.github });
      social.innerHTML = items.map(function (it) {
        var ext = it.key !== "email" ? ' target="_blank" rel="noopener"' : "";
        return '<li><a href="' + esc(it.href) + '" aria-label="' + it.label + '"' + ext + ">" + icon(it.icon) + "</a></li>";
      }).join("");
      if (!items.length) social.style.display = "none";
    }
  }

  /* ---------------- Contact form ---------------- */
  function initForm() {
    var form = $("#contactForm");
    if (!form) return;
    var note = $("#formNote");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["cfName", "cfEmail", "cfMsg"].forEach(function (id) {
        var el = document.getElementById(id);
        var valid = el.value.trim() !== "" && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        el.parentElement.classList.toggle("is-invalid", !valid);
        if (!valid) ok = false;
      });
      note.className = "form-note";
      if (!ok) { note.textContent = "Please fill in your name, a valid email and a message."; note.classList.add("is-err"); return; }

      var name = $("#cfName").value.trim(), email = $("#cfEmail").value.trim(), topic = $("#cfTopic").value, msg = $("#cfMsg").value.trim();
      var body = msg + "\n\n— " + name + " (" + email + ")";
      var c = SITE.contact || {};
      var wa = String(c.whatsapp || "").replace(/\D/g, "");
      if (c.email) {
        window.location.href = "mailto:" + c.email + "?subject=" + encodeURIComponent(topic + " — from " + name) + "&body=" + encodeURIComponent(body);
        note.textContent = "Opening your email app with the message ready to send…";
        note.classList.add("is-ok");
      } else if (wa) {
        window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(topic + "\n\n" + body), "_blank", "noopener");
        note.textContent = "Opening WhatsApp with your message…";
        note.classList.add("is-ok");
      } else {
        note.textContent = "Thanks! Direct contact details are being added very soon. Please check back shortly.";
        note.classList.add("is-err");
      }
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });

    var tlio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) en.target.classList.add("is-in"); });
    }, { threshold: 0.5 });
    $$(".tl").forEach(function (el) { tlio.observe(el); });
  }

  /* ---------------- Nav: active link, hide on scroll, mobile menu ---------------- */
  function initNav() {
    var nav = $("#nav"), toggle = $("#navToggle"), menu = $("#mobileMenu");
    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (!menu.classList.contains("is-open")) nav.classList.toggle("is-hidden", y > lastY && y > 400);
      lastY = y;
    }, { passive: true });

    var links = $$(".nav__links a");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id); });
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { io.observe(s); });
    }

    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) nav.classList.remove("is-hidden");
    }
    toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------------- Timeline progress ---------------- */
  function initTimelineFill() {
    var tl = $("#timeline"), fill = $("#timelineFill");
    if (!tl || !fill) return;
    var ticking = false;
    function update() {
      var r = tl.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh * 0.6 - r.top) / r.height;
      fill.style.height = Math.max(0, Math.min(1, p)) * 100 + "%";
      ticking = false;
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------------- Cursor, magnetic buttons, tilt ---------------- */
  function initPointerFX() {
    if (!finePointer || reducedMotion) return;

    var cursor = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring");
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", function (e) {
      cursor.classList.toggle("is-hover", !!e.target.closest("a, button, .tilt, .svc, input, textarea, select"));
    });

    // Magnetic
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        el.style.transform = "translate(" + x * 0.28 + "px," + y * 0.38 + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });

    // 3D tilt + spotlight (delegated so it works for rendered cards)
    var active = null;
    document.addEventListener("pointermove", function (e) {
      var el = e.target.closest(".tilt");
      if (active && active !== el) { active.style.transform = ""; active = null; }
      if (!el) return;
      active = el;
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      var max = el.classList.contains("ir-card") ? 7 : 9;
      el.style.transform = "rotateX(" + ((0.5 - py) * max).toFixed(2) + "deg) rotateY(" + ((px - 0.5) * max).toFixed(2) + "deg) translateZ(0)";
      el.style.setProperty("--mx", px * 100 + "%");
      el.style.setProperty("--my", py * 100 + "%");
    }, { passive: true });
    document.addEventListener("pointerleave", function () { if (active) { active.style.transform = ""; active = null; } });

    // Hero title 3D tilt
    var title = $("#heroTitle"), hero = $(".hero");
    hero.addEventListener("pointermove", function (e) {
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      title.style.transform = "rotateY(" + x * 8 + "deg) rotateX(" + -y * 6 + "deg)";
    });
    hero.addEventListener("pointerleave", function () { title.style.transform = ""; });
  }

  /* ---------------- Three.js hero scene ---------------- */
  function initHero3D() {
    var canvas = $("#heroCanvas");
    var THREE = window.THREE;
    if (!canvas || !THREE) return;

    var lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4 || innerWidth < 760;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !lowEnd, alpha: true, powerPreference: "low-power" });
    } catch (err) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : 1.75));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    var LIME = 0xc6ff3d;
    var group = new THREE.Group();
    scene.add(group);

    // Core: dark faceted gem + glowing wireframe
    var coreGeo = new THREE.IcosahedronGeometry(1.7, 1);
    var core = new THREE.Mesh(coreGeo, new THREE.MeshStandardMaterial({ color: 0x15181b, metalness: 0.85, roughness: 0.28, flatShading: true }));
    group.add(core);
    var wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.78, 1)),
      new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.75 })
    );
    group.add(wire);
    var shell = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.35, 0)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 })
    );
    group.add(shell);

    // Rings
    var ringMat = new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.45 });
    var ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.012, 6, 180), ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    group.add(ring1);
    var ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.008, 6, 180), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15 }));
    ring2.rotation.set(Math.PI / 1.8, 0.4, 0);
    group.add(ring2);

    // Floating geometric objects
    var limeMat = new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0.35, metalness: 0.3, roughness: 0.35, flatShading: true });
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x22262b, metalness: 0.9, roughness: 0.2, flatShading: true });
    var shapes = [
      new THREE.OctahedronGeometry(0.32), new THREE.BoxGeometry(0.42, 0.42, 0.42), new THREE.TorusGeometry(0.26, 0.09, 10, 28),
      new THREE.TetrahedronGeometry(0.36), new THREE.IcosahedronGeometry(0.3, 0), new THREE.OctahedronGeometry(0.22), new THREE.BoxGeometry(0.28, 0.28, 0.28),
    ];
    var floaters = shapes.map(function (g, i) {
      var m = new THREE.Mesh(g, i % 2 === 0 ? limeMat : darkMat);
      var radius = 3.1 + (i % 3) * 0.55;
      m.userData = { r: radius, a: (i / shapes.length) * Math.PI * 2, s: 0.12 + (i % 4) * 0.035, y: (Math.random() - 0.5) * 2.4, f: Math.random() * Math.PI * 2 };
      group.add(m);
      return m;
    });

    // Particles
    var count = lowEnd ? 320 : 800;
    var pos = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var r = 6 + Math.random() * 10, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
      pos[i * 3 + 2] = r * Math.cos(ph) - 4;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var points = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: LIME, size: 0.035, transparent: true, opacity: 0.55, sizeAttenuation: true }));
    scene.add(points);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    var l1 = new THREE.PointLight(LIME, 2.4, 30); l1.position.set(4, 3, 5); scene.add(l1);
    var l2 = new THREE.PointLight(0x6c8cff, 1.4, 30); l2.position.set(-5, -2, 3); scene.add(l2);
    var dl = new THREE.DirectionalLight(0xffffff, 0.5); dl.position.set(0, 5, 5); scene.add(dl);

    // Centre the 3D object behind the portrait so the rings orbit Zahid's photo
    var baseX = 0, baseY = 0;
    var portraitEl = document.getElementById("heroPortrait");
    function resize() {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      var halfH = camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
      var halfW = halfH * camera.aspect;
      var unitsPerPx = (halfH * 2) / h;
      if (portraitEl) {
        var cr = canvas.getBoundingClientRect(), pr = portraitEl.getBoundingClientRect();
        var cx = pr.left + pr.width / 2 - cr.left, cy = pr.top + pr.height * 0.45 - cr.top;
        baseX = (cx / w) * 2 * halfW - halfW;
        baseY = halfH - (cy / h) * 2 * halfH;
        // core radius ≈ 0.62 × portrait width (0.5 on small screens, so the rings
        // frame the photo instead of cutting across the text below it)
        var factor = w > 900 ? 0.62 : 0.5;
        group.scale.setScalar(Math.max(0.3, (pr.width * unitsPerPx * factor) / 1.7));
      }
      var small = w <= 900;
      wire.material.opacity = small ? 0.5 : 0.75;
      shell.visible = !small;
      ring2.visible = !small;
      points.material.opacity = small ? 0.35 : 0.55;
      floaters.forEach(function (m, i) { m.visible = !small || i % 2 === 0; });
    }
    resize();
    setTimeout(resize, 1800); // re-measure after the portrait's entrance animation and font load
    window.addEventListener("resize", resize);

    var target = { x: 0, y: 0 }, mouse = { x: 0, y: 0 };
    window.addEventListener("pointermove", function (e) {
      target.x = e.clientX / innerWidth - 0.5;
      target.y = e.clientY / innerHeight - 0.5;
    }, { passive: true });

    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: 0 }).observe(canvas);
    }

    var clock = new THREE.Clock();
    function frame() {
      var t = clock.getElapsedTime();
      mouse.x += (target.x - mouse.x) * 0.05;
      mouse.y += (target.y - mouse.y) * 0.05;

      core.rotation.y = t * 0.18; core.rotation.x = t * 0.09;
      wire.rotation.copy(core.rotation);
      shell.rotation.y = -t * 0.06; shell.rotation.z = t * 0.04;
      ring1.rotation.z = t * 0.12;
      ring2.rotation.z = -t * 0.08;

      floaters.forEach(function (m) {
        var d = m.userData;
        var a = d.a + t * d.s;
        m.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 0.8 + d.f) * 0.35, Math.sin(a) * d.r * 0.6);
        m.rotation.x = t * 0.6 + d.f; m.rotation.y = t * 0.4;
      });

      points.rotation.y = t * 0.015 + mouse.x * 0.15;
      points.rotation.x = mouse.y * 0.08;

      group.position.x = baseX + mouse.x * 0.35;
      group.position.y = baseY - mouse.y * 0.25;
      group.rotation.y = mouse.x * 0.5;
      group.rotation.x = mouse.y * 0.3;
      camera.position.x = mouse.x * 0.5;
      camera.position.y = -mouse.y * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    if (reducedMotion) { frame(); return; }
    (function loop() {
      requestAnimationFrame(loop);
      if (visible && !document.hidden) frame();
    })();
  }

  /* ---------------- Smooth anchor scrolling ---------------- */
  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = id === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    renderExpertise();
    renderServices();
    renderProjects();
    renderCaseTabs();
    renderTimeline();
    renderContact();
    initForm();
    initNav();
    initAnchors();
    initReveal();
    initTimelineFill();
    initPointerFX();
    try { initHero3D(); } catch (err) { console.warn("3D hero disabled:", err); }
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

    requestAnimationFrame(function () {
      setTimeout(function () { document.body.classList.add("is-ready"); }, reducedMotion ? 0 : 450);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
