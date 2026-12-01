(function () {
  "use strict";
  var P = window.PORTFOLIO;
  if (!P) { console.error("content.js did not load."); return; }

  /* ---------- helpers (text only: no innerHTML, so content can't inject markup) ---------- */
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
    // allow http(s), mailto, relative paths, and #anchors only
    return /^(https?:|mailto:|#|\.{0,2}\/|[\w-]+[\w\-./]*$)/i.test(u || "") ? u : "#";
  }
  function link(item, cls) {
    var external = /^https?:/i.test(item.url);
    var a = el("a", { cls: cls || "", text: item.label, attrs: { href: safeUrl(item.url) } });
    if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  /* ---------- page meta + hero ---------- */
  document.title = P.name + " | " + P.title;
  $("brand").textContent = P.name;
  $("hero-title").textContent = P.title;
  $("hero-name").textContent = P.name;
  $("hero-tagline").textContent = P.tagline;

  var cta = $("hero-cta");
  cta.appendChild(link({ label: "View projects", url: "#projects" }, "btn primary"));
  if (P.resume) cta.appendChild(link({ label: "Résumé (PDF)", url: P.resume }, "btn"));
  (P.links || []).forEach(function (l) { cta.appendChild(link(l, "btn")); });

  /* ---------- about ---------- */
  var hs = $("headshot");
  if (P.headshot) { hs.src = safeUrl(P.headshot); hs.alt = "Portrait of " + P.name; }
  else { hs.remove(); }
  P.about.paragraphs.forEach(function (t) { $("about-text").appendChild(el("p", { text: t })); });
  P.about.interests.forEach(function (t) { $("interests").appendChild(el("li", { text: t })); });

  /* ---------- current projects (featured) ---------- */
  var current = P.current || [];
  if (!current.length) { $("current").remove(); var nl = document.querySelector('a[href="#current"]'); if (nl) nl.remove(); }
  current.forEach(function (p) {
    var body = el("div", { cls: "feature-body" }, [
      el("div", { cls: "meta", text: [p.status, p.dates].filter(Boolean).join(" · ") }),
      el("h3", { text: p.title }),
      p.org ? el("div", { cls: "org", text: p.org }) : null
    ]);
    (p.paragraphs || []).forEach(function (t) { body.appendChild(el("p", { text: t })); });
    if (p.contributions && p.contributions.length) {
      body.appendChild(el("h4", { cls: "small-h", text: "My contributions" }));
      var ul = el("ul");
      p.contributions.forEach(function (h) { ul.appendChild(el("li", { text: h })); });
      body.appendChild(ul);
    }
    if (p.tags && p.tags.length) {
      var tg = el("div", { cls: "tags" });
      p.tags.forEach(function (t) { tg.appendChild(el("span", { text: t })); });
      body.appendChild(tg);
    }
    if (p.links && p.links.length) {
      var cl = el("div", { cls: "card-links" });
      p.links.forEach(function (l) { cl.appendChild(link(l)); });
      body.appendChild(cl);
    }
    var kids = [];
    if (p.image) {
      var fig = el("figure", { cls: "feature-media" }, [
        el("img", { attrs: { src: safeUrl(p.image), alt: p.imageAlt || p.title, loading: "lazy" } })
      ]);
      if (p.caption) fig.appendChild(el("figcaption", { text: p.caption }));
      kids.push(fig);
    }
    kids.push(body);
    $("current-list").appendChild(el("article", { cls: "feature" + (p.image ? "" : " no-media") }, kids));
  });

  /* ---------- projects + filters ---------- */
  var placeholderSVG =
    '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="7"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/></svg>';

  var cards = [];
  P.projects.forEach(function (p) {
    var thumb = el("div", { cls: "thumb" + (p.imageFit === "contain" ? " contain" : "") + (p.imageFit === "letterbox" ? " letterbox" : "") });
    if (p.image) {
      var img = el("img", { attrs: { src: safeUrl(p.image), alt: p.imageAlt || (p.title + " preview"), loading: "lazy" } });
      thumb.appendChild(img);
    } else {
      thumb.innerHTML = placeholderSVG; // static, trusted string
    }

    var body = el("div", { cls: "card-body" }, [
      el("div", { cls: "meta", text: [p.year, p.role].filter(Boolean).join(" · ") }),
      el("h3", { text: p.title }),
      el("p", { text: p.summary })
    ]);

    if (p.highlights && p.highlights.length) {
      var ul = el("ul");
      p.highlights.forEach(function (h) { ul.appendChild(el("li", { text: h })); });
      body.appendChild(ul);
    }

    var allTags = (p.tags || []).concat(p.tools || []);
    if (allTags.length) {
      var tg = el("div", { cls: "tags" });
      allTags.forEach(function (t) { tg.appendChild(el("span", { text: t })); });
      body.appendChild(tg);
    }

    if (p.links && p.links.length) {
      var cl = el("div", { cls: "card-links" });
      p.links.forEach(function (l) { cl.appendChild(link(l)); });
      body.appendChild(cl);
    }

    var card = el("article", { cls: "card" }, [thumb, body]);
    card._tags = p.tags || [];
    cards.push(card);
    $("project-grid").appendChild(card);
  });

  var tagSet = {};
  P.projects.forEach(function (p) { (p.tags || []).forEach(function (t) { tagSet[t] = true; }); });
  var tags = ["All"].concat(Object.keys(tagSet).sort());
  var filterBtns = [];

  function applyFilter(tag) {
    cards.forEach(function (c) { c.hidden = !(tag === "All" || c._tags.indexOf(tag) !== -1); });
    filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.textContent === tag)); });
  }
  if (tags.length > 2) {
    tags.forEach(function (t) {
      var b = el("button", { cls: "filter", text: t, attrs: { type: "button", "aria-pressed": "false" } });
      b.addEventListener("click", function () { applyFilter(t); });
      filterBtns.push(b);
      $("filters").appendChild(b);
    });
    applyFilter("All");
  } else {
    $("filters").remove();
  }

  /* ---------- experience + education ---------- */
  P.experience.forEach(function (x) {
    var ul = el("ul");
    (x.bullets || []).forEach(function (b) { ul.appendChild(el("li", { text: b })); });
    $("timeline").appendChild(
      el("li", {}, [
        el("div", { cls: "when", text: x.start === x.end || !x.end ? x.start : x.start + " – " + x.end }),
        el("h3", { text: x.role }),
        el("div", { cls: "org", text: [x.org, x.location].filter(Boolean).join(" · ") }),
        ul
      ])
    );
  });
  (P.education || []).forEach(function (e) {
    var li = el("li", {}, [
      el("strong", { text: e.degree }),
      el("span", { text: [e.school, e.years].filter(Boolean).join(" · ") })
    ]);
    if (e.note) li.appendChild(el("span", { text: " — " + e.note }));
    $("education").appendChild(li);
  });

  /* ---------- skills ---------- */
  Object.keys(P.skills).forEach(function (group) {
    var ul = el("ul");
    P.skills[group].forEach(function (s) { ul.appendChild(el("li", { text: s })); });
    $("skill-grid").appendChild(el("div", {}, [el("h3", { cls: "small-h", text: group }), ul]));
  });

  /* ---------- contact + footer ---------- */
  $("contact-text").textContent = P.contactText || "Interested in working together or want to talk about a project? Get in touch.";
  $("contact-cta").appendChild(link({ label: P.email, url: "mailto:" + P.email }, "btn primary"));
  (P.links || []).forEach(function (l) { $("contact-cta").appendChild(link(l, "btn")); });
  $("footer-text").textContent = "© " + new Date().getFullYear() + " " + P.name + (P.location ? " · " + P.location : "");

  /* ---------- theme toggle (remembers choice) ---------- */
  var root = document.documentElement;
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  $("theme").addEventListener("click", function () {
    var current = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();
