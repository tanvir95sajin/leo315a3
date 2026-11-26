/* =====================================================================
   Lions District 315 A3 website: builds every page from the files in data/.
   You normally never need to edit this file.
   ===================================================================== */
(function () {
  "use strict";
  var S = window.SITE = window.SITE || {};
  var page = document.body.getAttribute("data-page") || "home";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var problems = [];

  /* ---------- small helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function arr(v) { return Array.isArray(v) ? v.filter(Boolean) : []; }
  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function day(iso) { var d = new Date(String(iso) + "T00:00:00"); return isNaN(d) ? null : d; }
  function fmt(iso, o) { var d = day(iso); return d ? d.toLocaleDateString("en-GB", o) : esc(iso || ""); }
  function src(p, dir) { return !p ? "" : (/[\/:]/.test(p) ? p : "assets/img/" + dir + "/" + p); }
  function real(link) { return link && link !== "#"; }
  function initials(name) {
    var words = String(name || "").split(",")[0].split(/\s+/).filter(function (w) {
      return w && !/^(ln\.?|lion|leo|pdg|dr\.?|engr\.?|md\.?|mohammad|mohd\.?|prof\.?|mr\.?|mrs\.?|ms\.?)$/i.test(w);
    });
    return words.slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase() || "?";
  }
  function set(sel, html) { var el = $(sel); if (el) el.innerHTML = html; return el; }
  function hideSection(sel) { var el = $(sel); if (el) { var s = el.closest("section"); if (s) s.hidden = true; } }
  function run(file, fn) { try { fn(); } catch (e) { if (window.console) console.error("[site] problem with " + file, e); problems.push(file); } }

  var site = Object.assign({ name: "Lions District 315 A3", country: "Bangladesh", email: "", phone: "", address: "", facebook: "", instagram: "", youtube: "", formEndpoint: "" }, S.site || {});
  var logos = Object.assign({ lions: "assets/img/logos/lions.png", leo: "assets/img/logos/leo.png", dg: "assets/img/logos/dg-seal.png", president: "assets/img/logos/president-seal.png" }, S.logos || {});
  function logo(k, cls) { return logos[k] ? '<img class="lg ' + (cls || "") + '" src="' + esc(logos[k]) + '" alt="' + esc(k) + ' logo" onerror="this.style.visibility=\'hidden\'">' : ""; }

  /* ---------- check that the data files loaded ---------- */
  var needs = { home: ["home", "service", "news", "leo"], about: ["about"], leadership: ["leadership"], leo: ["leo", "clubs"], clubs: ["clubs"], service: ["service"], gallery: ["gallery"], news: ["news"], join: [] };
  var fileOf = { site: "data/site.js", home: "data/site.js" };
  if (!S.site) problems.push("data/site.js");
  (needs[page] || []).forEach(function (k) { if (S[k] === undefined) problems.push(fileOf[k] || "data/" + k + ".js"); });

  /* ---------- shared: navigation and footer ---------- */
  var links = [["index.html", "Home", "home"], ["about.html", "About", "about"], ["leadership.html", "Leadership", "leadership"], ["leo.html", "Leo", "leo"], ["clubs.html", "Clubs", "clubs"], ["service.html", "Service", "service"], ["gallery.html", "Gallery", "gallery"], ["news.html", "News", "news"]];
  document.body.insertAdjacentHTML("afterbegin",
    '<a class="skip" href="#main" style="position:absolute;left:-999px">Skip to content</a><div class="progress" id="prog"></div>' +
    '<header class="nav' + (page === "home" ? "" : " solid") + '" id="nav">' +
    '<a class="brand" href="index.html">' + logo("lions", "glow") + '<span><b>Lions District 315 A3</b><small>' + esc(site.country) + '</small></span></a>' +
    '<button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>' +
    '<nav id="menu" aria-label="Main">' + links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === page ? ' class="cur" aria-current="page"' : "") + ">" + l[1] + "</a>"; }).join("") +
    '<a class="pill" href="join.html">Join us</a></nav></header>');

  var socials = [["Facebook", site.facebook], ["Instagram", site.instagram], ["YouTube", site.youtube]].filter(function (s) { return real(s[1]); });
  document.body.insertAdjacentHTML("beforeend",
    '<footer><div class="wrap foot">' +
    '<div><div class="fl">' + logo("lions", "glow") + logo("leo", "glow") + '</div><b>' + esc(site.name) + '</b><br>' + esc(site.country) +
    '<small>Part of Lions Clubs International. Leo District 315 A3 is our youth wing.</small></div>' +
    '<div><b>Explore</b><ul>' + links.slice(1, 5).map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + "</a></li>"; }).join("") + "</ul></div>" +
    '<div><b>Get involved</b><ul><li><a href="clubs.html">Find a club</a></li><li><a href="join.html">Join us</a></li><li><a href="service.html">Our service</a></li><li><a href="news.html">Events</a></li></ul></div>' +
    '<div><b>Contact</b><ul>' + (site.email ? '<li><a href="mailto:' + esc(site.email) + '">' + esc(site.email) + "</a></li>" : "") +
    (site.phone ? "<li>" + esc(site.phone) + "</li>" : "") + (site.address ? "<li>" + esc(site.address) + "</li>" : "") +
    (socials.length ? "<li>" + socials.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + s[0] + "</a>"; }).join(" &middot; ") + "</li>" : "") +
    "</ul><small>&copy; " + new Date().getFullYear() + " " + esc(site.name) + "</small></div>" +
    '</div></footer><button class="totop" id="totop" aria-label="Back to top">&uarr;</button>');

  var nav = $("#nav"), burger = $("#burger"), prog = $("#prog"), totop = $("#totop");
  burger.onclick = function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  $("#menu").onclick = function () { nav.classList.remove("open"); };
  totop.onclick = function () { scrollTo({ top: 0, behavior: "smooth" }); };
  function onScroll() {
    if (page === "home") nav.classList.toggle("solid", scrollY > 40);
    var h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
    totop.classList.toggle("on", scrollY > 700);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- shared: building blocks ---------- */
  function pic(p, dir) {
    return '<div class="pic"><span aria-hidden="true">' + esc(initials(p.name)) + "</span>" +
      (p.photo ? '<img src="' + esc(src(p.photo, dir)) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.remove()">' : "") + "</div>";
  }
  function person(p, i, size, full) {
    var meta = "";
    if (full && (p.term || real(p.contact))) meta = '<div class="meta">' + (p.term ? "Term " + esc(p.term) : "") + (p.term && real(p.contact) ? " &middot; " : "") + (real(p.contact) ? '<a href="' + esc(p.contact) + '">Contact</a>' : "") + "</div>";
    return '<article class="person rv tilt-me sz-' + size + '" style="--i:' + i + '">' + pic(p, "leadership") +
      "<h3>" + esc(p.name) + "</h3>" + (p.role ? '<div class="role">' + esc(p.role) + "</div>" : "") + (p.club ? '<div class="club">' + esc(p.club) + "</div>" : "") +
      (full && p.bio ? "<p>" + esc(p.bio) + "</p>" : "") + meta + "</article>";
  }
  function row(list, size, full) {
    list = arr(list);
    return list.length ? '<div class="prow">' + list.map(function (p, i) { return person(p, i, size, full); }).join("") + "</div>" : "";
  }
  function pastList(list, kind) {
    return arr(list).map(function (p) {
      var href = real(p.link) ? ' href="' + esc(p.link) + '" target="_blank" rel="noopener"' : "";
      var right = kind === "team" ? (real(p.link) ? "<em>Open</em>" : "") : (p.club ? "<em>" + esc(p.club) + "</em>" : "");
      return "<li><a" + href + "><b>" + esc(p.year) + "</b><span>" + esc(p.name || p.title) + "</span>" + right + "</a></li>";
    }).join("");
  }
  function messages(list, box, head, single, plural) {
    list = arr(list); var el = $(box);
    if (!el) return;
    if (!list.length) { hideSection(box); return; }
    if (head && $(head)) $(head).textContent = list.length > 1 ? plural : single;
    el.classList.toggle("one", list.length === 1);
    var id = box.replace(/[^a-z]/gi, "");
    el.innerHTML = list.map(function (m, i) {
      var t = arr(m.text);
      return '<article class="msg rv" style="--i:' + i + '"><div class="msg-top">' + pic(m, "messages") +
        '<div class="msg-id">' + (m.logo ? logo(m.logo, "mlogo") : "") + "<h3>" + esc(m.name) + '</h3><div class="role">' + esc(m.role) + "</div></div></div>" +
        '<div class="msg-body">' + (t[0] ? "<p>" + esc(t[0]) + "</p>" : "") +
        (t.length > 1 ? '<div class="more" id="' + id + i + '"><div>' + t.slice(1).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + '</div></div><button class="toggle" aria-expanded="false" aria-controls="' + id + i + '" data-more="Read the full message" data-less="Show less">Read the full message</button>' : "") +
        "</div></article>";
    }).join("");
  }
  function stats(box, note, list, verified, source) {
    list = arr(list); var el = $(box);
    if (!el) return;
    if (!list.length) { hideSection(box); return; }
    el.innerHTML = list.map(function (s) { return '<div class="stat"><strong data-n="' + (Number(s.value) || 0) + '">0</strong><span>' + esc(s.label) + "</span></div>"; }).join("");
    if (note && $(note)) $(note).textContent = verified ? (source || "Source: district records.") : "Sample figures. Replace with verified district records before launch.";
    countWhenSeen(el);
  }
  function eventItem(e, i) {
    var link = real(e.link);
    var sub = [e.place, e.time].filter(Boolean).map(esc).join(" &middot; ");
    return '<li class="rv" style="--i:' + (i % 4) + '"><a' + (link ? ' href="' + esc(e.link) + '"' : "") + ">" +
      "<time><b>" + fmt(e.date, { day: "numeric" }) + "</b>" + fmt(e.date, { month: "short", year: "numeric" }) + "</time>" +
      "<div><h3>" + esc(e.title) + "</h3>" + (sub ? "<span>" + sub + "</span>" : "") + (e.text ? "<p>" + esc(e.text) + "</p>" : "") + "</div>" +
      (link ? '<i class="arr" aria-hidden="true"></i>' : "<i></i>") + "</a></li>";
  }
  function postItem(n, i) {
    return '<article class="post rv" style="--i:' + (i % 3) + '">' + (n.img ? '<div class="post-img" style="background-image:url(\'' + esc(src(n.img, "news")) + '\')"></div>' : "") +
      "<time>" + fmt(n.date, { day: "numeric", month: "long", year: "numeric" }) + "</time><h3>" + esc(n.title) + "</h3>" + (n.text ? "<p>" + esc(n.text) + "</p>" : "") +
      (real(n.link) ? '<a class="lnk" href="' + esc(n.link) + '">Read more</a>' : "") + "</article>";
  }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function splitEvents(list) {
    list = arr(list);
    var up = list.filter(function (e) { var d = day(e.date); return !d || d >= today; }).sort(function (a, b) { return (day(a.date) || 0) - (day(b.date) || 0); });
    var past = list.filter(function (e) { var d = day(e.date); return d && d < today; }).sort(function (a, b) { return day(b.date) - day(a.date); });
    return { up: up, past: past };
  }
  function byNewest(list) { return arr(list).slice().sort(function (a, b) { return (day(b.date) || 0) - (day(a.date) || 0); }); }

  var ICONS = {
    vision: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    diabetes: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M10 15h4M12 13v4"/>',
    hunger: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
    environment: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',
    cancer: '<path d="M12 3a4 4 0 0 0-4 4c0 3 4 6 4 6s4-3 4-6a4 4 0 0 0-4-4z"/><path d="M10.5 12.5 6 21l3-1.5L10.5 22M13.5 12.5 18 21l-3-1.5-1.5 2.5"/>',
    humanitarian: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    disaster: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    youth: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    health: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>',
    education: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[k] || ICONS.humanitarian) + "</svg>"; }

  var service = S.service || {};
  var causes = arr(service.causes);
  function causeName(id) { var c = causes.filter(function (x) { return x.id === id; })[0]; return c ? c.title : (id || ""); }
  function projectCard(p, i, compact) {
    var meta = [causeName(p.cause), p.club, p.place, p.date ? fmt(p.date, { month: "short", year: "numeric" }) : ""].filter(Boolean).map(esc).join(" &middot; ");
    var rows = [["The need", p.problem], ["What we did", p.action], ["Beneficiaries", p.beneficiaries], ["Partners", p.partners], ["Budget", p.budget], ["Outcome", p.outcome]].filter(function (r) { return r[1]; });
    var id = "pd" + slug(p.title).slice(0, 30) + i;
    return '<article class="proj rv tilt-me" style="--i:' + (i % 3) + '"><div class="proj-img"' + (p.img ? ' style="background-image:url(\'' + esc(src(p.img, "projects")) + '\')"' : "") + ">" +
      (p.status ? '<span class="tag st-' + slug(p.status) + '">' + esc(p.status) + "</span>" : "") + "</div>" +
      '<div class="proj-body">' + (meta ? '<div class="proj-meta">' + meta + "</div>" : "") + "<h3>" + esc(p.title) + "</h3>" + (p.summary ? "<p>" + esc(p.summary) + "</p>" : "") +
      (p.result ? '<div class="res">' + esc(p.result) + "</div>" : "") +
      (!compact && rows.length ? '<div class="more" id="' + id + '"><div><dl>' + rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + '</dl></div></div><button class="toggle" aria-expanded="false" aria-controls="' + id + '" data-more="Project details" data-less="Hide details">Project details</button>' : "") +
      "</div></article>";
  }
  function clubCard(c) {
    var t = slug(c.type || "lions");
    var rows = [["Area", [c.place, c.zone, c.region].filter(Boolean).join(", ")], ["Sponsor", c.sponsor], ["Institution", c.institution], ["Meets", c.meeting]].filter(function (r) { return r[1]; });
    var lk = [real(c.contact) ? '<a href="' + esc(/@/.test(c.contact) && !/^mailto:/.test(c.contact) ? "mailto:" + c.contact : c.contact) + '">Contact</a>' : "", real(c.facebook) ? '<a href="' + esc(c.facebook) + '" target="_blank" rel="noopener">Facebook</a>' : ""].filter(Boolean).join("");
    return '<article class="club-card tilt-me t-' + t + '"><div class="cc-top"><span class="badge">' + esc(c.type || "Lions") + ' club</span>' + (c.status ? '<span class="status">' + esc(c.status) + "</span>" : "") + "</div>" +
      "<h3>" + esc(c.name) + "</h3>" + (rows.length ? "<dl>" + rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl>" : "") +
      (lk ? '<div class="cc-links">' + lk + "</div>" : "") + "</article>";
  }

  /* ================= HOME ================= */
  if (page === "home") {
    var H = S.home || {};
    run("data/site.js", function () {
      var h = H.hero || {}, ii = $$("#heroTitle i");
      if (h.line1 && ii[0]) ii[0].textContent = h.line1;
      if (h.line2 && ii[1]) ii[1].textContent = h.line2;
      if (h.lede) $("#heroLede").textContent = h.lede;
      if (h.image) $(".hero-bg").style.backgroundImage = 'linear-gradient(115deg,rgba(5,46,37,.94) 32%,rgba(11,74,58,.55)),url("' + h.image.replace(/"/g, "") + '")';
      set("#sealLogos", logo("lions", "glow") + logo("leo", "glow"));
      var t = arr(H.ticker).length ? arr(H.ticker) : ["We Serve", "Lions District 315 A3", "Leo District 315 A3"];
      var one = t.map(function (x) { return "<span>" + esc(x) + '</span><span aria-hidden="true">&#10022;</span>'; }).join("");
      set("#tk", one + one);
      messages(H.messages, "#homeMsgs", "#homeMsgHead", "Message from the District Governor", "Messages from our leaders");
      stats("#stats", "#statsNote", H.stats, H.statsVerified, H.statsSource);
    });
    run("data/service.js", function () {
      if (!causes.length) hideSection("#causes-list");
      set("#causes-list", causes.map(function (c, i) {
        return '<a class="cause rv" style="--i:' + (i % 4) + '" href="service.html?cause=' + encodeURIComponent(c.id || "") + '"><span class="ico">' + icon(c.icon || c.id) + "</span><h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p></a>";
      }).join(""));
      var f = arr(service.projects).filter(function (p) { return p.featured; }).slice(0, 3);
      if (!f.length) f = arr(service.projects).slice(0, 3);
      if (!f.length) hideSection("#featured");
      set("#featured", f.map(function (p, i) { return projectCard(p, i, true); }).join(""));
    });
    run("data/leo.js", function () {
      var O = S.leo || {};
      set("#leoBandLogo", logo("leo", "glow"));
      if (O.tagline) $("#leoBandText").textContent = O.tagline;
      set("#leoMini", arr(O.stats).slice(0, 3).map(function (s) { return "<div><strong>" + esc(Number(s.value || 0).toLocaleString()) + "</strong>" + esc(s.label) + "</div>"; }).join(""));
    });
    run("data/news.js", function () {
      var N = S.news || {}, ev = splitEvents(N.events).up.slice(0, 3);
      set("#upcoming", ev.length ? ev.map(eventItem).join("") : '<li class="empty">No upcoming events are listed yet.</li>');
      var posts = byNewest(N.posts).slice(0, 3);
      if (!posts.length) hideSection("#latest");
      set("#latest", posts.map(postItem).join(""));
    });
  }

  /* ================= ABOUT ================= */
  if (page === "about") run("data/about.js", function () {
    var A = S.about || {};
    set("#aboutIntro", arr(A.intro).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
    set("#mv", (A.mission ? '<article class="rv"><h3>Mission</h3><p>' + esc(A.mission) + "</p>" + (A.missionNote ? "<small>" + esc(A.missionNote) + "</small>" : "") + "</article>" : "") +
      (A.vision ? '<article class="rv" style="--i:1"><h3>Vision</h3><p>' + esc(A.vision) + "</p></article>" : "") +
      (A.motto ? '<article class="rv" style="--i:2"><h3>Motto</h3><p>' + esc(A.motto) + "</p></article>" : ""));
    var tl = arr(A.timeline);
    if (!tl.length) hideSection("#timeline");
    set("#timeline", tl.map(function (t, i) { return '<li class="rv" style="--i:' + (i % 3) + '"><span class="yr">' + esc(t.year) + "</span><h3>" + esc(t.title) + "</h3>" + (t.text ? "<p>" + esc(t.text) + "</p>" : "") + "</li>"; }).join(""));
    var rg = arr(A.regions);
    if (!rg.length) hideSection("#regions");
    set("#regions", rg.map(function (r, i) {
      return '<article class="region rv" style="--i:' + (i % 3) + '"><h3>' + esc(r.name) + "</h3>" + (r.chair ? '<div class="club">Region Chairperson: ' + esc(r.chair) + "</div>" : "") +
        "<ul>" + arr(r.zones).map(function (z) { return "<li><b>" + esc(z.name) + "</b>" + (z.chair ? " <span>" + esc(z.chair) + "</span>" : "") + (z.clubs ? "<small>" + esc(z.clubs) + "</small>" : "") + "</li>"; }).join("") + "</ul></article>";
    }).join(""));
    set("#leoText", arr(A.leoText).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
    var docs = arr(A.documents);
    if (!docs.length) hideSection("#docs");
    set("#docs", docs.map(function (d) {
      var ok = real(d.link);
      return "<li><a" + (ok ? ' href="' + esc(d.link) + '" target="_blank" rel="noopener"' : "") + "><b>" + esc(d.type || "PDF") + "</b><span>" + esc(d.title) + "</span><em>" + (ok ? "Open" : "Coming soon") + "</em></a></li>";
    }).join(""));
  });

  /* ================= LEADERSHIP ================= */
  if (page === "leadership") run("data/leadership.js", function () {
    var L = S.leadership || {};
    if (L.term) $("#termLine").textContent = "Lions year " + L.term + ". Meet the Lions leading District 315 A3.";
    set("#dgLogo", logo("dg"));
    var dg = '<div class="ladder">' + row([L.governor], "xl", true) + row(L.vdgs, "lg", true) + row(L.officers, "md", false) + "</div>";
    if (!L.governor && !arr(L.vdgs).length && !arr(L.officers).length) hideSection("#dgBody");
    set("#dgBody", dg);
    if (!arr(L.international).length) hideSection("#intlBody");
    set("#intlBody", row(L.international, "sm", true));
    var groups = arr(L.cabinet).filter(function (g) { return arr(g.members).length; });
    if (!groups.length) hideSection("#cabinetBody");
    set("#cabinetBody", groups.map(function (g) { return '<div class="group"><h3 class="sub">' + esc(g.group) + "</h3>" + row(g.members, "xs", false) + "</div>"; }).join(""));
    if (!arr(L.pastGovernors).length) hideSection("#pastGov");
    set("#pastGov", pastList(L.pastGovernors));
  });

  /* ================= LEO ================= */
  if (page === "leo") {
    run("data/leo.js", function () {
      var O = S.leo || {};
      set("#leoHeadLogo", logo("leo", "glow"));
      if (O.term) $("#leoTerm").textContent = "Leo year " + O.term + ". The youth wing of Lions District 315 A3.";
      set("#leoIntro", arr(O.intro).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
      stats("#leoStats", "#leoStatsNote", O.stats, O.statsVerified, O.statsSource);
      messages(O.messages, "#leoMsgs", "#leoMsgHead", "Message from the District President", "Messages from our Leo leaders");
      var s = O.standing || {};
      var st = '<div class="ladder">' + row([s.adviser], "mdp", true) + row([s.chair], "md", true) + row([s.cochair, s.secretary], "md", true) + row(s.members, "md", false) + "</div>";
      if (!s.adviser && !s.chair && !s.cochair && !s.secretary && !arr(s.members).length) hideSection("#standingBody");
      set("#standingBody", st);
      var c = O.committee || {};
      var teams = arr(c.teams).filter(function (t) { return arr(t.members).length; });
      if (!c.president && !arr(c.officers).length && !teams.length) hideSection("#committeeBody");
      set("#committeeBody", '<div class="ladder">' + row([c.president], "lg", true) + row(c.officers, "md", true) + "</div>" +
        teams.map(function (t) { return '<div class="group" style="margin-top:56px"><h3 class="sub">' + esc(t.name) + "</h3>" + row(t.members, "xs", false) + "</div>"; }).join(""));
      if (!arr(O.pastPresidents).length) hideSection("#leoPast");
      set("#leoPast", pastList(O.pastPresidents));
      if (!arr(O.pastTeams).length) { var pt = $("#leoPastTeamsWrap"); if (pt) pt.hidden = true; }
      set("#leoPastTeams", pastList(O.pastTeams, "team"));
    });
    run("data/clubs.js", function () {
      var leoClubs = arr(S.clubs).filter(function (c) { return slug(c.type) === "leo"; });
      if (!leoClubs.length) hideSection("#leoClubs");
      set("#leoClubs", leoClubs.map(clubCard).join(""));
    });
  }

  /* ================= CLUBS ================= */
  if (page === "clubs") run("data/clubs.js", function () {
    var C = arr(S.clubs), q = new URLSearchParams(location.search);
    var type = q.get("type") ? slug(q.get("type")) : "all", region = "all";
    var regions = C.map(function (c) { return c.region; }).filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    set("#typeChips", [["all", "All clubs"], ["lions", "Lions clubs"], ["leo", "Leo clubs"]].map(function (t) { return '<button class="chip' + (t[0] === type ? " on" : "") + '" data-t="' + t[0] + '">' + t[1] + "</button>"; }).join("") +
      (regions.length ? '<select class="sel" id="regionSel" aria-label="Region"><option value="all">All regions</option>' + regions.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") + "</select>" : ""));
    function draw() {
      var s = $("#q").value.trim().toLowerCase();
      var list = C.filter(function (c) {
        return (type === "all" || slug(c.type || "lions") === type) && (region === "all" || c.region === region) &&
          [c.name, c.place, c.institution, c.sponsor, c.zone, c.region].join(" ").toLowerCase().indexOf(s) > -1;
      });
      $("#clubCount").textContent = list.length + (list.length === 1 ? " club" : " clubs");
      set("#clubList", list.length ? list.map(clubCard).join("") : '<p class="empty">No club matches your search. Try a different name or area, or <a class="lnk" href="join.html">ask us</a>.</p>');
      bindTilt();
    }
    $("#q").addEventListener("input", draw);
    $("#typeChips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return; type = b.getAttribute("data-t");
      $$("#typeChips .chip").forEach(function (c) { c.classList.toggle("on", c === b); }); draw();
    });
    if ($("#regionSel")) $("#regionSel").addEventListener("change", function (e) { region = e.target.value; draw(); });
    draw();
  });

  /* ================= SERVICE ================= */
  if (page === "service") run("data/service.js", function () {
    var P = arr(service.projects), q = new URLSearchParams(location.search);
    var cause = q.get("cause") || "all", status = "all";
    var statuses = P.map(function (p) { return p.status; }).filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; });
    set("#causeChips", '<button class="chip' + (cause === "all" ? " on" : "") + '" data-c="all">All causes</button>' + causes.map(function (c) { return '<button class="chip' + (c.id === cause ? " on" : "") + '" data-c="' + esc(c.id) + '">' + esc(c.title) + "</button>"; }).join(""));
    set("#statusChips", statuses.length > 1 ? '<button class="chip on" data-s="all">Any status</button>' + statuses.map(function (s) { return '<button class="chip" data-s="' + esc(s) + '">' + esc(s) + "</button>"; }).join("") : "");
    function draw() {
      var list = P.filter(function (p) { return (cause === "all" || p.cause === cause) && (status === "all" || p.status === status); });
      $("#projCount").textContent = list.length + (list.length === 1 ? " project" : " projects");
      set("#projects", list.length ? list.map(function (p, i) { return projectCard(p, i, false); }).join("") : '<p class="empty">No projects listed for this filter yet.</p>');
      observe(); bindTilt();
    }
    $("#causeChips").addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; cause = b.getAttribute("data-c"); $$("#causeChips .chip").forEach(function (c) { c.classList.toggle("on", c === b); }); draw(); });
    $("#statusChips").addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; status = b.getAttribute("data-s"); $$("#statusChips .chip").forEach(function (c) { c.classList.toggle("on", c === b); }); draw(); });
    draw();
  });

  /* ================= NEWS ================= */
  if (page === "news") run("data/news.js", function () {
    var N = S.news || {}, ev = splitEvents(N.events);
    set("#upcoming", ev.up.length ? ev.up.map(eventItem).join("") : '<li class="empty">No upcoming events are listed yet.</li>');
    var posts = byNewest(N.posts);
    if (!posts.length) hideSection("#posts");
    set("#posts", posts.map(postItem).join(""));
    if (!ev.past.length) hideSection("#pastEvents");
    set("#pastEvents", ev.past.map(eventItem).join(""));
  });

  /* ================= GALLERY ================= */
  if (page === "gallery") run("data/gallery.js", function () {
    var G = arr(S.gallery);
    var all = [];
    G.forEach(function (a, ai) { arr(a.photos).forEach(function (p) { all.push({ src: p.src, cap: p.cap || "", album: a.id || "a" + ai, title: a.title || "" }); }); });
    var sel = "all", shown = all, idx = 0;
    var titled = G.filter(function (a) { return a.title; });
    set("#albumChips", titled.length > 1 ? '<button class="chip on" data-a="all">All photos</button>' + G.map(function (a, ai) { return a.title ? '<button class="chip" data-a="' + esc(a.id || "a" + ai) + '">' + esc(a.title) + "</button>" : ""; }).join("") : "");
    var ratios = ["4/3", "3/4", "1/1", "16/10", "4/5"];
    function draw() {
      shown = sel === "all" ? all : all.filter(function (p) { return p.album === sel; });
      set("#grid", shown.length ? shown.map(function (p, i) {
        var label = p.cap || p.title || "Photo " + (i + 1);
        return '<button class="gi rv" style="--i:' + (i % 6) + '" data-i="' + i + '"' + (p.cap ? ' data-cap="' + esc(p.cap) + '"' : "") + ' aria-label="Open photo: ' + esc(label) + '">' +
          (p.src ? '<img src="' + esc(src(p.src, "gallery")) + '" alt="' + esc(label) + '" loading="lazy">' : '<div class="ph2" style="--r:' + ratios[i % 5] + '">' + esc(p.title || "Photo") + "</div>") + "</button>";
      }).join("") : '<p class="empty">No photos yet.</p>');
      observe();
    }
    $("#albumChips").addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (!b) return; sel = b.getAttribute("data-a"); $$("#albumChips .chip").forEach(function (c) { c.classList.toggle("on", c === b); }); draw(); });
    var lb = $("#lb"), stage = $("#stage"), last = null;
    function show() {
      var p = shown[idx];
      stage.innerHTML = (p.src ? '<img src="' + esc(src(p.src, "gallery")) + '" alt="' + esc(p.cap || p.title || "Photo") + '">' : '<div class="ph3">' + esc(p.title || "Photo") + "</div>") +
        "<p>" + (p.cap ? esc(p.cap) + " &middot; " : "") + (idx + 1) + " / " + shown.length + "</p>";
    }
    function step(d) { idx = (idx + d + shown.length) % shown.length; show(); }
    function close() { lb.hidden = true; document.body.style.overflow = ""; if (last) last.focus(); }
    $("#grid").addEventListener("click", function (e) { var b = e.target.closest(".gi"); if (!b) return; last = b; idx = +b.getAttribute("data-i"); show(); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".x").focus(); });
    lb.querySelector(".x").onclick = close; lb.querySelector(".pv").onclick = function () { step(-1); }; lb.querySelector(".nx").onclick = function () { step(1); };
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    addEventListener("keydown", function (e) { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
    draw();
  });

  /* ================= JOIN ================= */
  if (page === "join") run("data/site.js", function () {
    set("#contactList", (site.email ? '<li><b>Email</b><a class="lnk" href="mailto:' + esc(site.email) + '">' + esc(site.email) + "</a></li>" : "") +
      (site.phone ? "<li><b>Phone</b>" + esc(site.phone) + "</li>" : "") + (site.address ? "<li><b>Office</b>" + esc(site.address) + "</li>" : "") +
      socials.map(function (s) { return "<li><b>" + s[0] + '</b><a class="lnk" href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[1].replace(/^https?:\/\/(www\.)?/, "")) + "</a></li>"; }).join(""));
    var want = new URLSearchParams(location.search).get("type");
    if (want && $("#jfType")) $$("#jfType option").forEach(function (o) { if (slug(o.textContent).indexOf(slug(want)) > -1) o.selected = true; });
    $("#jf").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target, data = {}, msg = $("#fmsg");
      new FormData(f).forEach(function (v, k) { data[k] = v; });
      if (site.formEndpoint) {
        msg.textContent = "Sending...";
        fetch(site.formEndpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw 0; f.reset(); msg.textContent = "Thank you. We have received your message."; })
          .catch(function () { msg.textContent = "Could not send. Please email us directly" + (site.email ? " at " + site.email : "") + "."; });
      } else if (site.email) {
        var body = Object.keys(data).map(function (k) { return k + ": " + data[k]; }).join("\n");
        location.href = "mailto:" + site.email + "?subject=" + encodeURIComponent("Enquiry: " + data.type) + "&body=" + encodeURIComponent(body);
        msg.textContent = "Your email app should open. Press send there to finish.";
      } else {
        msg.textContent = "The contact form is not set up yet.";
      }
    });
  });

  /* ---------- hide jump links whose section is hidden ---------- */
  $$(".jump a[href^='#']").forEach(function (a) { var t = $(a.getAttribute("href")); if (t && (t.hidden || (t.closest("section") || {}).hidden)) a.hidden = true; });

  /* ---------- expand / collapse (messages, project details) ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".toggle"); if (!b) return;
    var box = document.getElementById(b.getAttribute("aria-controls")); if (!box) return;
    var open = box.classList.toggle("open");
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? (b.getAttribute("data-less") || "Show less") : (b.getAttribute("data-more") || "Read more");
  });

  /* ---------- reveal on scroll ---------- */
  var io = null;
  function observe() {
    var els = $$(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    io = io || new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }
  observe();

  /* ---------- number count-up ---------- */
  function countWhenSeen(box) {
    function go() {
      $$("[data-n]", box).forEach(function (el) {
        var n = +el.getAttribute("data-n");
        if (reduce) { el.textContent = n.toLocaleString(); return; }
        var t0 = performance.now();
        (function tick(t) { var p = Math.min((t - t0) / 1800, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 4))).toLocaleString(); if (p < 1) requestAnimationFrame(tick); })(t0);
      });
    }
    if (!("IntersectionObserver" in window)) return go();
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { go(); o.disconnect(); } }, { threshold: 0.35 });
    o.observe(box);
  }

  /* ---------- 3D tilt on cards (mouse only) ---------- */
  function bindTilt() {
    if (reduce || !(window.matchMedia && matchMedia("(hover:hover)").matches)) return;
    $$(".tilt-me:not([data-t])").forEach(function (el) {
      el.setAttribute("data-t", "1");
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "perspective(800px) rotateY(" + ((e.clientX - r.left) / r.width - 0.5) * 7 + "deg) rotateX(" + (0.5 - (e.clientY - r.top) / r.height) * 7 + "deg) translateY(-4px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }
  bindTilt();

  /* ---------- gold sparks ---------- */
  $$(".fx").forEach(function (c) {
    if (reduce || !c.getContext) return;
    var x = c.getContext("2d"), w, h, ps = [], vis = true;
    if (!x) return;
    function size() { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; ps = []; for (var i = 0; i < Math.min(55, Math.round(w / 22)); i++) ps.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2 + 0.6, v: Math.random() * 0.5 + 0.15, a: Math.random() * 6 }); }
    size(); addEventListener("resize", size);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(c);
    (function loop() {
      if (vis) {
        x.clearRect(0, 0, w, h);
        ps.forEach(function (p) {
          p.y -= p.v; p.a += 0.02; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
          x.beginPath(); x.arc(p.x + Math.sin(p.a) * 10, p.y, p.r, 0, 6.3); x.fillStyle = "rgba(242,214,127," + (0.25 + 0.35 * Math.abs(Math.sin(p.a))) + ")"; x.fill();
        });
      }
      requestAnimationFrame(loop);
    })();
  });

  /* ---------- tell the editor when a data file is broken ---------- */
  if (problems.length) {
    var files = problems.filter(function (v, i, a) { return a.indexOf(v) === i; });
    document.body.insertAdjacentHTML("beforeend", '<div class="oops" role="alert"><b>Part of this page could not load.</b> Check ' +
      files.map(function (f) { return "<code>" + esc(f) + "</code>"; }).join(", ") + ". The usual cause is a missing comma, quote or bracket. Press F12 and open Console to see the line number." +
      '<button aria-label="Dismiss">&times;</button></div>');
    $(".oops button").onclick = function () { $(".oops").remove(); };
  }
})();
