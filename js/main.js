(function () {
  "use strict";
  var P = window.PORTFOLIO;
  if (!P) { console.error("content.js did not load."); return; }
  var page = document.body.getAttribute("data-page");

  /* ---------- helpers (text only: no innerHTML for content, so it can't inject markup) ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, opts, children) {
    var n = document.createElement(tag);
    opts = opts || {};
    if (opts.cls) n.className = opts.cls;
    if (opts.text) n.textContent = opts.text;
    if (opts.attrs) Object.keys(opts.attrs).forEach(function (k) { n.setAttribute(k, opts.attrs[k]); });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function safeUrl(u) {
    return /^(https?:|mailto:|#|\.{0,2}\/|[\w-]+[\w\-./?=&]*$)/i.test(u || "") ? u : "#";
  }
  function link(item, cls) {
    var external = /^https?:/i.test(item.url) || /\.(pdf|png)$/i.test(item.url);
    var a = el("a", { cls: cls || "", text: item.label, attrs: { href: safeUrl(item.url) } });
    if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  function projectUrl(p) { return "project.html?p=" + encodeURIComponent(p.id); }
  var current = P.projects.filter(function (p) { return p.current; });
  var past = P.projects.filter(function (p) { return !p.current; });

  /* ---------- dropdown menu (every page) ---------- */
  (function buildMenu() {
    var panel = $("menu-panel"), btn = $("menu-btn");
    function list(items) {
      var ul = el("ul");
      items.forEach(function (it) { ul.appendChild(el("li", {}, [link(it)])); });
      return ul;
    }
    function group(nodes) {
      var g = el("div", { cls: "menu-group" });
      nodes.forEach(function (n) { if (n) g.appendChild(n); });
      panel.appendChild(g);
      return g;
    }
    group([list([
      { label: "Home", url: "index.html" },
      { label: "About & Interests", url: "about.html" }
    ])]);
    group([
      list([{ label: "Current Projects", url: "current.html" }]),
      list(current.map(function (p) { return { label: p.title, url: projectUrl(p) }; }))
    ]).classList.add("menu-sub-list");

    var topics = (P.filters || []).filter(function (t) { return P.projects.some(function (p) { return (p.tags || []).indexOf(t) !== -1; }); });
    var g = group([list([{ label: "All Projects", url: "projects.html" }])]);
    topics.forEach(function (t) {
      var d = el("details", { cls: "menu-topic" }, [el("summary", { text: t })]);
      d.appendChild(list(P.projects.filter(function (p) { return (p.tags || []).indexOf(t) !== -1; })
        .map(function (p) { return { label: p.title, url: projectUrl(p) }; })));
      g.appendChild(d);
    });
    group([list([{ label: "Contact", url: "index.html#contact" }])]);

    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(panel.hidden); });
    document.addEventListener("click", function (e) { if (!panel.hidden && !panel.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); } });
    panel.addEventListener("click", function (e) { e.stopPropagation(); if (e.target.tagName === "A") setOpen(false); });
  })();

  /* ---------- shared blocks ---------- */
  function renderAbout(paragraphs) {
    var hs = $("headshot");
    if (P.headshot) { hs.src = P.headshot; hs.alt = "Portrait of " + P.name; } else { hs.remove(); }
    paragraphs.forEach(function (t) { $("about-text").appendChild(el("p", { text: t })); });
    P.about.interests.forEach(function (t) { $("interests").appendChild(el("li", { text: t })); });
  }
  var ICONS = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.2c0-1.6 1.1-2.7 2.5-2.7s2.5 1 2.5 2.7V17"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" class="fill"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };
  function iconFor(url) {
    if (/^mailto:/i.test(url)) return "email";
    if (/linkedin\.com/i.test(url)) return "linkedin";
    if (/youtube\.com|youtu\.be/i.test(url)) return "youtube";
    return "link";
  }
  function renderContact() {
    var ul = $("contact-links");
    if (!ul) return;
    var items = [{ label: P.email, url: "mailto:" + P.email }].concat(P.links || []);
    items.forEach(function (it) {
      var a = link(it, "contact-item");
      var icon = el("span", { cls: "contact-icon" });
      icon.innerHTML = ICONS[iconFor(it.url)]; // static, trusted SVG
      var kind = { email: "Email", linkedin: "LinkedIn", youtube: "YouTube", link: "Link" }[iconFor(it.url)];
      a.textContent = "";
      a.appendChild(icon);
      a.appendChild(el("span", { cls: "contact-kind", text: kind }));
      a.appendChild(el("span", { cls: "contact-value", text: it.label === kind ? (it.display || it.label) : it.label }));
      ul.appendChild(el("li", {}, [a]));
    });
  }
  function aspectRows(p) {
    var a = p.aspects || {}, rows = [];
    if (a.application) rows.push(["Application", a.application]);
    if (a.software && a.software.length) rows.push(["Software", a.software.join(", ")]);
    if (a.products && a.products.length) rows.push(["Core Products", a.products.join(", ")]);
    return rows;
  }
  function thumb(p, cls) {
    var t = el("div", { cls: cls + (p.imageFit ? " " + p.imageFit : "") });
    if (p.image) {
      t.appendChild(el("img", { attrs: { src: safeUrl(p.image), alt: p.imageAlt || p.title, loading: "lazy" } }));
    } else {
      t.classList.add("empty");
      t.appendChild(el("span", { text: p.category || "" }));
    }
    return t;
  }

  /* ---------- overview card (home page) ---------- */
  function card(p) {
    var body = el("div", { cls: "card-body" }, [
      el("div", { cls: "meta", text: [p.category, p.dates].filter(Boolean).join(" · ") }),
      el("h3", { text: p.title })
    ]);
    var teamText = p.people && p.people.length ? p.people.join(", ") : (p.team || "");
    if (teamText) body.appendChild(el("p", { cls: "people", text: teamText }));
    body.appendChild(el("p", { cls: "summary", text: p.summary }));
    var rows = aspectRows(p);
    if (rows.length) {
      var dl = el("dl", { cls: "aspects" });
      rows.forEach(function (r) { dl.appendChild(el("dt", { text: r[0] })); dl.appendChild(el("dd", { text: r[1] })); });
      body.appendChild(dl);
    }
    body.appendChild(el("span", { cls: "card-more", text: "View Project →" }));
    var a = el("a", { cls: "card", attrs: { href: projectUrl(p), "aria-label": p.title } }, [thumb(p, "thumb"), body]);
    a._tags = p.tags || [];
    return a;
  }

  function renderGrid(projects) {
    var cards = projects.map(function (p) { var c = card(p); $("project-grid").appendChild(c); return c; });
    var tagSet = {};
    projects.forEach(function (p) { (p.tags || []).forEach(function (t) { tagSet[t] = true; }); });
    var tags = ["All"].concat(P.filters && P.filters.length ? P.filters.filter(function (t) { return tagSet[t]; }) : Object.keys(tagSet).sort());
    var btns = [];
    function applyFilter(tag) {
      cards.forEach(function (c) { c.hidden = !(tag === "All" || c._tags.indexOf(tag) !== -1); });
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === tag)); });
    }
    if (tags.length > 2) {
      tags.forEach(function (t) {
        var b = el("button", { cls: "filter", text: t, attrs: { type: "button", "aria-pressed": "false" } });
        b.addEventListener("click", function () { applyFilter(t); });
        btns.push(b); $("filters").appendChild(b);
      });
      var want = decodeURIComponent((location.hash || "").replace(/^#topic=/, ""));
      applyFilter(tags.indexOf(want) !== -1 ? want : "All");
    } else { $("filters").remove(); }
  }

  /* ---------- HOME ---------- */
  if (page === "home") {
    document.title = P.name + " | Mechanical & Robotics Engineering";
    $("hero-title").textContent = P.title;
    $("hero-name").textContent = P.name;
    $("hero-tagline").textContent = P.tagline;
    renderAbout(P.about.paragraphs.slice(0, 2));

    if (current.length) current.forEach(function (p) { $("current-grid").appendChild(card(p)); });
    else $("current").remove();

    renderGrid(P.projects);
    renderContact();
  }

  /* ---------- ALL PROJECTS / CURRENT PROJECTS pages ---------- */
  if (page === "projects") renderGrid(P.projects);
  if (page === "current") current.forEach(function (p) { $("current-grid").appendChild(card(p)); });

  /* ---------- ABOUT ---------- */
  if (page === "about") {
    renderAbout(P.about.paragraphs);
    P.experience.forEach(function (x) {
      var ul = el("ul");
      (x.bullets || []).forEach(function (b) { ul.appendChild(el("li", { text: b })); });
      $("timeline").appendChild(el("li", {}, [
        el("div", { cls: "when", text: !x.end || x.start === x.end ? x.start : x.start + " – " + x.end }),
        el("h3", { text: x.role }),
        el("div", { cls: "org", text: [x.org, x.location].filter(Boolean).join(" · ") }),
        ul
      ]));
    });
    (P.education || []).forEach(function (e) {
      $("education-list").appendChild(el("li", {}, [
        el("strong", { text: e.degree }),
        el("span", { cls: "edu-school", text: [e.school, e.years].filter(Boolean).join(" · ") }),
        e.note ? el("span", { cls: "edu-note", text: e.note }) : null
      ]));
    });
    Object.keys(P.skills).forEach(function (g) {
      var ul = el("ul");
      P.skills[g].forEach(function (s) { ul.appendChild(el("li", { text: s })); });
      $("skill-grid").appendChild(el("div", {}, [el("h3", { cls: "small-h", text: g }), ul]));
    });
  }

  /* ---------- PROJECT PAGE ---------- */
  if (page === "project") {
    var id = new URLSearchParams(location.search).get("p");
    var idx = -1;
    P.projects.forEach(function (p, i) { if (p.id === id) idx = i; });
    var root = $("project");
    if (idx === -1) {
      root.appendChild(el("p", { cls: "crumb" }, [link({ label: "← Home", url: "index.html" })]));
      root.appendChild(el("h1", { text: "Project Not Found" }));
      root.appendChild(el("p", { cls: "lead", text: "Use the menu to choose a project." }));
    } else {
      var p = P.projects[idx];
      document.title = p.title + " | " + P.name;
      root.appendChild(el("p", { cls: "crumb" }, [link({ label: "← All Projects", url: "projects.html" })]));
      root.appendChild(el("p", { cls: "eyebrow", text: [p.category, p.dates].filter(Boolean).join(" · ") }));
      root.appendChild(el("h1", { cls: "project-title", text: p.title }));
      root.appendChild(el("p", { cls: "lead", text: p.summary }));

      var facts = el("dl", { cls: "facts" });
      function fact(label, value) { if (value) { facts.appendChild(el("dt", { text: label })); facts.appendChild(el("dd", { text: value })); } }
      fact("Team", p.people && p.people.length ? p.people.join(", ") : p.team);
      fact("Advisors", (p.advisors || []).join(", "));
      fact("Contributors", (p.contributors || []).join(", "));
      aspectRows(p).forEach(function (r) { fact(r[0], r[1]); });
      root.appendChild(facts);

      if (p.image && p.showImageOnPage !== false) root.appendChild(el("figure", { cls: "hero-media" + (p.imageFit ? " " + p.imageFit : "") }, [
        el("img", { attrs: { src: safeUrl(p.image), alt: p.imageAlt || p.title } })
      ]));

      function section(title, nodes) {
        var s = el("section", { cls: "p-section" }, [el("h2", { text: title })]);
        nodes.forEach(function (n) { s.appendChild(n); });
        root.appendChild(s);
      }
      function list(items) { var ul = el("ul"); items.forEach(function (t) { ul.appendChild(el("li", { text: t })); }); return ul; }

      if (p.description && p.description.length) section("Overview", p.description.map(function (t) { return el("p", { text: t }); }));
      if (p.contributions && p.contributions.length) section("My Contributions", [list(p.contributions)]);
      if (p.results && p.results.length) section("Key Results", [list(p.results)]);

      var mats = [];
      if (p.documents && p.documents.length) {
        mats.push(el("h3", { cls: "small-h", text: "Reports" }));
        var du = el("ul", { cls: "materials" });
        p.documents.forEach(function (d) { du.appendChild(el("li", {}, [link(d)])); });
        mats.push(du);
      }
      if (p.videos && p.videos.length) {
        mats.push(el("h3", { cls: "small-h", text: "Videos" }));
        var vu = el("ul", { cls: "materials" });
        p.videos.forEach(function (v) { vu.appendChild(el("li", {}, [link(v)])); });
        mats.push(vu);
      }
      if (mats.length) section("Reports & Videos", mats);

      if (p.gallery && p.gallery.length) {
        var gal = el("div", { cls: "gallery" });
        p.gallery.forEach(function (g) {
          gal.appendChild(el("figure", { cls: "gallery-item" }, [
            el("a", { attrs: { href: safeUrl(g.src), target: "_blank", rel: "noopener" } }, [
              el("img", { attrs: { src: safeUrl(g.src), alt: g.alt || "", loading: "lazy" } })
            ])
          ]));
        });
        section("Gallery", [gal]);
      }

      var pager = $("pager");
      var prev = P.projects[(idx - 1 + P.projects.length) % P.projects.length];
      var next = P.projects[(idx + 1) % P.projects.length];
      pager.appendChild(el("a", { cls: "pager-link", attrs: { href: projectUrl(prev) } }, [el("span", { cls: "small-h", text: "← Previous" }), el("span", { text: prev.title })]));
      pager.appendChild(el("a", { cls: "pager-link next", attrs: { href: projectUrl(next) } }, [el("span", { cls: "small-h", text: "Next →" }), el("span", { text: next.title })]));
    }
  }

  /* ---------- footer ---------- */
  $("footer-text").textContent = "© " + new Date().getFullYear() + " " + P.name + (P.location ? " · " + P.location : "");
})();
