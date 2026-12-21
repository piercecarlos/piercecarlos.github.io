(function () {
  var P = window.PROFILE, LIST = window.PROJECTS;
  var app = document.getElementById("app");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function hue(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360; return h; }
  var GLYPH = { Aerodynamics: "✈", Spaceflight: "🛰", Experimental: "🌬", default: "⚙" };
  function glyph(p) { for (var i = 0; i < p.tags.length; i++) if (GLYPH[p.tags[i]]) return GLYPH[p.tags[i]]; return GLYPH.default; }
  function coverStyle(p) {
    if (p.cover) return "background-image:url('" + esc(p.cover) + "')";
    var h = hue(p.slug);
    return "background:linear-gradient(135deg,hsl(" + h + " 55% 28%),hsl(" + ((h + 50) % 360) + " 60% 38%))";
  }
  function statusClass(p) { return p.status.toLowerCase().indexOf("progress") > -1 ? "inprogress" : p.status; }
  function badge(p) { return '<span class="badge ' + statusClass(p) + '">' + esc(p.status) + "</span>"; }
  function tags(arr) { return '<div class="tags">' + arr.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>"; }

  function card(p) {
    return '<a class="card" href="#/project/' + esc(p.slug) + '">' +
      '<div class="cover" style="' + coverStyle(p) + '"><span class="glyph">' + (p.cover ? "" : glyph(p)) + "</span>" + badge(p) + "</div>" +
      '<div class="body"><h3>' + esc(p.title) + '</h3><div class="meta">' + esc(p.subtitle) + " · " + esc(p.date) + "</div>" +
      "<p>" + esc(p.summary.split(". ")[0].replace(/\.$/, "")) + ".</p>" + tags(p.tags) + "</div></a>";
  }

  function allTags() {
    var s = {}; LIST.forEach(function (p) { p.tags.forEach(function (t) { s[t] = 1; }); });
    return Object.keys(s).sort();
  }

  function home() {
    var done = LIST.filter(function (p) { return p.status === "Completed"; }).length;
    return '<section class="hero"><h1>Hi, I\'m <span>' + esc(P.name.split(" ")[0]) + ".</span><br>" + esc(P.tagline) + "</h1>" +
      "<p>" + esc(P.intro) + "</p>" +
      '<div class="btns"><a class="btn primary" href="#/projects">See my projects</a>' +
      (P.resume ? '<a class="btn" href="' + esc(P.resume) + '">Resume (PDF)</a>' : "") +
      '<a class="btn" href="#/contact">Get in touch</a></div></section>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + LIST.length + "</b><small>projects (" + done + " done, " + (LIST.length - done) + " in progress)</small></div>" +
      '<div class="stat"><b>' + esc(P.gpa) + "</b><small>GPA · " + esc(P.degree.replace("B.S. ", "")) + "</small></div>" +
      '<div class="stat"><b>' + esc(P.grad.replace("Expected ", "")) + "</b><small>expected graduation · CU Boulder</small></div></div>" +
      '<h2 class="sec">Featured work</h2><p class="sub">Most recent first.</p><div class="grid">' + LIST.slice(0, 4).map(card).join("") + "</div>";
  }

  function projects(filter) {
    var shown = filter ? LIST.filter(function (p) { return p.tags.indexOf(filter) > -1; }) : LIST;
    return '<h2 class="sec" style="margin-top:20px">All projects</h2><p class="sub">Every project I\'ve worked on, with honest status.</p>' +
      '<div class="filters"><button class="chip ' + (filter ? "" : "on") + '" data-f="">All</button>' +
      allTags().map(function (t) { return '<button class="chip ' + (t === filter ? "on" : "") + '" data-f="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") +
      '</div><div class="grid">' + shown.map(card).join("") + "</div>";
  }

  function fact(label, v) { return v ? '<div class="fact"><small>' + label + "</small>" + esc(v) + "</div>" : ""; }

  function detail(slug) {
    var i = LIST.findIndex(function (p) { return p.slug === slug; });
    if (i < 0) return '<p>Project not found. <a href="#/projects">Back to projects</a></p>';
    var p = LIST[i], prev = LIST[i - 1], next = LIST[i + 1];
    var gal = p.gallery && p.gallery.length
      ? '<h2>Gallery</h2><div class="gallery">' + p.gallery.map(function (g) {
          return "<figure><img loading=\"lazy\" src=\"" + esc(g.src) + "\" alt=\"" + esc(g.caption || p.title) + "\"><figcaption>" + esc(g.caption || "") + "</figcaption></figure>";
        }).join("") + "</div>"
      : '<h2>Gallery</h2><div class="empty">Photos, CAD, and plots coming soon. Add files to <code>assets/projects/' + esc(p.slug) + "/</code> and list them in <code>data/projects.js</code>.</div>";
    var links = p.links && p.links.length
      ? '<h2>Links</h2><ul>' + p.links.map(function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a></li>"; }).join("") + "</ul>" : "";
    return '<article class="detail"><a class="back" href="#/projects">← All projects</a>' +
      '<div class="cover" style="' + coverStyle(p) + '"><span class="glyph" style="font-size:80px">' + (p.cover ? "" : glyph(p)) + "</span>" + badge(p) + "</div>" +
      "<h1>" + esc(p.title) + '</h1><p class="lede">' + esc(p.subtitle) + "</p>" +
      '<div class="facts">' + fact("Date", p.date) + fact("Context", p.context) + fact("My role", p.role) + fact("Team", p.team) + "</div>" +
      "<p>" + esc(p.summary) + "</p>" + tags(p.tools.concat(p.tags)) +
      "<h2>What I did</h2><ul>" + p.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
      "<h2>" + (p.status === "Completed" ? "Results" : "Status & what's next") + '</h2><div class="callout"><ul>' +
      p.results.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul></div>" + gal + links +
      '<div class="pager"><span>' + (prev ? '<a href="#/project/' + esc(prev.slug) + '">← ' + esc(prev.title) + "</a>" : "") + "</span><span>" +
      (next ? '<a href="#/project/' + esc(next.slug) + '">' + esc(next.title) + " →</a>" : "") + "</span></div></article>";
  }

  function about() {
    return '<h2 class="sec" style="margin-top:20px">About</h2><p class="sub">' + esc(P.intro) + "</p>" +
      '<div class="cols"><div class="box"><h3>Education</h3><b>' + esc(P.school) + "</b><br>" + esc(P.degree) + "<br>" + esc(P.grad) + " · GPA " + esc(P.gpa) + "<br>" + esc(P.languages) + "</div>" +
      P.skills.map(function (g) { return '<div class="box"><h3>' + esc(g.group) + "</h3><ul>" + g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>"; }).join("") +
      '<div class="box"><h3>Relevant coursework</h3><ul>' + P.coursework.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div></div>";
  }

  function contact() {
    return '<h2 class="sec" style="margin-top:20px">Contact</h2><p class="sub">Looking for a summer 2027 internship in aerospace. I\'m happy to talk about any project here.</p>' +
      '<div class="cols"><div class="box"><h3>Email</h3><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a></div>" +
      '<div class="box"><h3>LinkedIn</h3><a href="' + esc(P.linkedin) + '" target="_blank" rel="noopener">carlos-pierce</a></div>' +
      '<div class="box"><h3>Location</h3>' + esc(P.location) + "</div>" +
      (P.resume ? '<div class="box"><h3>Resume</h3><a href="' + esc(P.resume) + '">Download PDF</a></div>' : "") + "</div>";
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, ""), parts = h.split("/"), r = parts[0] || "home", html;
    if (r === "project") html = detail(parts[1]);
    else if (r === "projects") html = projects(parts[1] ? decodeURIComponent(parts[1]) : "");
    else if (r === "about") html = about();
    else if (r === "contact") html = contact();
    else html = home();
    app.innerHTML = html;
    document.querySelectorAll(".nav nav a").forEach(function (a) {
      var on = a.getAttribute("href") === "#/" + (r === "project" ? "projects" : r);
      a.classList.toggle("on", on);
    });
    var t = LIST.filter(function (p) { return p.slug === parts[1]; })[0];
    document.title = (r === "project" && t ? t.title + " — " : "") + P.name + " — Portfolio";
    window.scrollTo(0, 0);
  }

  app.addEventListener("click", function (e) {
    var c = e.target.closest(".chip");
    if (c) location.hash = "#/projects" + (c.dataset.f ? "/" + encodeURIComponent(c.dataset.f) : "");
  });
  document.getElementById("foot-text").textContent = "© " + new Date().getFullYear() + " " + P.name + " · " + P.school;
  window.addEventListener("hashchange", route);
  route();
})();
