/* IRES — interactions and motion.
   Motion uses GSAP + ScrollTrigger + Lenis (self-hosted in assets/vendor).
   If they fail to load, or the visitor prefers reduced motion, every element
   is shown in its final state and the plain interactions still work. */
(function () {
  "use strict";

  var html = document.documentElement;
  var body = document.body;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var motion = !!(G && ST) && !reduce;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  if (!motion) html.classList.remove("anim", "first-visit");

  /* ======================================================================
     Plain interactions (always on)
     ====================================================================== */

  /* header state + progress bar */
  var header = $(".site-header");
  var progress = $(".progress");
  var lastY = window.scrollY;
  function onScroll(y) {
    if (header) {
      header.classList.toggle("is-scrolled", y > 20);
      header.classList.toggle("is-hidden", y > lastY + 2 && y > 400 && !body.classList.contains("menu-open"));
      if (y < lastY - 2) header.classList.remove("is-hidden");
    }
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
    lastY = y;
  }

  /* mobile menu */
  var toggle = $(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = !body.classList.contains("menu-open");
      body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (open && header) header.classList.remove("is-hidden");
      if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
      if (open) {
        var firstLink = $(".mobile-menu a");
        if (firstLink) firstLink.focus();
      } else {
        toggle.focus();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (!body.classList.contains("menu-open")) return;
      if (e.key === "Escape") toggle.click();
      if (e.key === "Tab") {
        var links = $$(".mobile-menu a");
        var last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === toggle) { e.preventDefault(); last.focus(); }
        else if (e.shiftKey && document.activeElement === links[0]) { e.preventDefault(); toggle.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggle.focus(); }
        else if (!e.shiftKey && document.activeElement === toggle) { e.preventDefault(); links[0].focus(); }
      }
    });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function (e) {
      if (e.matches && body.classList.contains("menu-open")) {
        toggle.click();
        var brand = $(".site-header .brand"); if (brand) brand.focus();
      }
    });
    $$(".mobile-menu a").forEach(function (a) { a.addEventListener("click", function () { if (body.classList.contains("menu-open")) toggle.click(); }); });
  }

  /* nav labels for the roll-over effect */
  $$(".nav-links a").forEach(function (a) {
    var t = a.textContent;
    a.innerHTML = '<span data-t="' + t + '">' + t + "</span>";
  });

  /* card glow follows the pointer */
  if (finePointer) {
    $$(".card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* scrollspy for the services index */
  var indexLinks = $$(".detail-index a");
  if (indexLinks.length && "IntersectionObserver" in window) {
    var map = {};
    indexLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        indexLinks.forEach(function (a) { a.classList.remove("is-active"); });
        if (map[e.target.id]) map[e.target.id].classList.add("is-active");
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* split headings into words (needed for the rise animation) */
  function splitWords(el) {
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span"); w.className = "w";
            var i = document.createElement("span"); i.textContent = p;
            w.appendChild(i); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) walk(child);
      });
    })(el);
  }

  if (!motion) {
    window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
    onScroll(window.scrollY);
    // timeline: show all dots as reached
    $$(".timeline li").forEach(function (li) { li.classList.add("is-on"); });
    var tf = $(".timeline-fill"); if (tf) tf.style.transform = "scaleY(1)";
    return;
  }

  /* ======================================================================
     Motion
     ====================================================================== */
  G.registerPlugin(ST);
  G.defaults({ ease: "power3.out" });

  /* smooth scroll */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -90 } });
    window.__lenis = lenis;
    lenis.on("scroll", function (e) { ST.update(); onScroll(e.scroll); });
    G.ticker.add(function (t) { lenis.raf(t * 1000); });
    G.ticker.lagSmoothing(0);
  } else {
    window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
  }

  /* ---------- prepare initial states ---------- */
  $$("[data-split]").forEach(splitWords);
  G.set("[data-split] .w > span", { yPercent: 115, visibility: "visible" });
  G.set("[data-reveal], [data-intro]", { autoAlpha: 0, y: 40 });
  G.set("[data-stagger] > *", { autoAlpha: 0, y: 46 });
  $$("[data-img]").forEach(function (fig) {
    var pic = $("picture", fig) || $("img", fig);
    G.set(pic, { clipPath: "inset(100% 0% 0% 0%)", visibility: "visible" });
    G.set($("img", fig), { scale: 1.3 });
  });

  /* ---------- page intro (with first-visit strata loader) ---------- */
  var hero = $(".hero, .contact-hero");
  function heroIntro(delay) {
    var tl = G.timeline({ delay: delay || 0 });
    var media = hero && $(".hero-media img", hero);
    if (media) tl.fromTo(media, { scale: 1.35 }, { scale: 1.06, duration: 2.4, ease: "expo.out" }, 0);
    if (header) tl.from($(".header-inner", header), { yPercent: -120, autoAlpha: 0, duration: 1.1, ease: "expo.out" }, .2);
    if (hero) {
      var words = $$("[data-split] .w > span", hero);
      tl.to(words, { yPercent: 0, duration: 1.2, stagger: .045, ease: "expo.out" }, .25);
      var intros = $$("[data-intro]", hero);
      tl.to(intros, { autoAlpha: 1, y: 0, duration: 1.1, stagger: .09, ease: "expo.out" }, .6);
      $$("[data-split]", hero).forEach(function (el) { el.dataset.done = "1"; });
    }
    return tl;
  }

  if (html.classList.contains("first-visit") && $(".loader")) {
    var loader = $(".loader");
    var layers = $$(".layer", loader); // DOM order runs bottom → top
    var lt = G.timeline({ onComplete: function () { loader.style.display = "none"; } });
    lt.to(layers, { scaleY: 1, duration: .55, stagger: .11, ease: "power4.inOut" })
      .to(".loader .mark span", { autoAlpha: 1, y: 0, duration: .6 }, "-=.25")
      .to(".loader .mark span", { autoAlpha: 0, y: -20, duration: .4, ease: "power2.in" }, "+=.35")
      .set(layers, { transformOrigin: "top" })
      .to(layers.slice().reverse(), { scaleY: 0, duration: .75, stagger: .08, ease: "power4.inOut" }, "-=.05")
      .add(heroIntro(0), "-=.7");
    G.set(".loader .mark span", { y: 20 });
  } else {
    heroIntro(.05);
  }

  /* ---------- scroll reveals ---------- */
  $$("[data-split]").forEach(function (el) {
    if (el.dataset.done) return;
    ST.create({ trigger: el, start: "top 88%", once: true, onEnter: function () {
      G.to($$(".w > span", el), { yPercent: 0, duration: 1.15, stagger: .05, ease: "expo.out" });
    } });
  });
  $$("[data-reveal]").forEach(function (el) {
    if (el.closest(".hero")) return;
    G.to(el, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", delay: (parseFloat(el.dataset.delay) || 0),
      scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });
  $$("[data-stagger]").forEach(function (group) {
    ST.batch(group.children, {
      start: "top 90%", once: true,
      onEnter: function (els) { G.to(els, { autoAlpha: 1, y: 0, duration: 1.05, stagger: .09, ease: "expo.out", overwrite: true }); }
    });
  });
  $$("[data-img]").forEach(function (fig) {
    var tl = G.timeline({ scrollTrigger: { trigger: fig, start: "top 88%", once: true } });
    tl.to($("picture", fig) || $("img", fig), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" })
      .to($("img", fig), { scale: 1, duration: 2, ease: "expo.out" }, 0);
  });

  /* ---------- parallax ---------- */
  $$("[data-speed]").forEach(function (el) {
    var s = parseFloat(el.dataset.speed) || 1;
    var target = el.matches("img") ? el : ($("img", el) || el);
    G.fromTo(target, { yPercent: -8 * s }, { yPercent: 8 * s, ease: "none",
      scrollTrigger: { trigger: el.closest("section, figure, .hero, .cta") || el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  // hero media drifts down and the copy lifts away as you leave the hero
  if (hero && $(".hero-media", hero)) {
    G.to($(".hero-media", hero), { yPercent: 14, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    G.to($(".shell", hero), { yPercent: -10, autoAlpha: .2, ease: "none", scrollTrigger: { trigger: hero, start: "40% top", end: "bottom top", scrub: true } });
    if (finePointer) {
      var hx = G.quickTo($(".hero-media picture", hero) || $(".hero-media", hero), "x", { duration: 1.4, ease: "power3" });
      var hy = G.quickTo($(".hero-media picture", hero) || $(".hero-media", hero), "y", { duration: 1.4, ease: "power3" });
      hero.addEventListener("pointermove", function (e) {
        hx((e.clientX / window.innerWidth - .5) * -26);
        hy((e.clientY / window.innerHeight - .5) * -18);
      });
    }
  }
  var ctaMedia = $(".cta-media");
  if (ctaMedia) G.fromTo(ctaMedia, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });

  /* ---------- statement: words fill in as you read ---------- */
  $$("[data-fill]").forEach(function (el) {
    splitFill(el);
    G.to($$(".fw", el), { opacity: 1, color: getComputedStyle(el).color, stagger: .1, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: .6 } });
  });
  function splitFill(el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="fw">' + w + "</span>"; }).join(" ");
  }

  /* ---------- counters ---------- */
  $$("[data-count]").forEach(function (el) {
    var end = parseFloat(el.dataset.count);
    var fmt = function (v) { return Math.round(v).toLocaleString("en-US"); };
    var o = { v: 0 }; el.firstChild.nodeValue = "0";
    G.to(o, { v: end, duration: 2.2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: function () { el.firstChild.nodeValue = fmt(o.v); } });
  });

  /* ---------- marquee reacting to scroll velocity ---------- */
  $$(".marquee").forEach(function (m) {
    var track = $(".marquee-track", m);
    var group = $(".marquee-group", track);
    track.appendChild(group.cloneNode(true)); track.appendChild(group.cloneNode(true));
    var w = group.offsetWidth, x = 0, dir = -1, boost = 0;
    G.ticker.add(function (t, dt) {
      x += dir * (0.9 + boost) * (dt / 16.67);
      boost *= 0.93;
      if (x <= -w) x += w; if (x > 0) x -= w;
      track.style.transform = "translate3d(" + x + "px,0,0)";
    });
    ST.create({ trigger: m, start: "top bottom", end: "bottom top", onUpdate: function (self) {
      dir = self.direction === 1 ? -1 : 1;
      boost = Math.min(14, Math.abs(self.getVelocity()) / 180);
    } });
    window.addEventListener("resize", function () { w = group.offsetWidth; });
  });

  /* ---------- sticky media: second image wipes in over the first ---------- */
  $$(".sticky-split").forEach(function (sec) {
    var figs = $$(".sticky-media figure", sec);
    if (figs.length < 2 || window.innerWidth < 861) { if (figs[1]) G.set(figs[1], { clipPath: "inset(0% 0 0 0)" }); return; }
    G.to(figs[1], { clipPath: "inset(0% 0 0 0)", ease: "none", scrollTrigger: { trigger: sec, start: "30% center", end: "70% center", scrub: .8 } });
    G.fromTo($$("img", figs[0]), { scale: 1 }, { scale: 1.15, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- horizontal gallery (pinned on desktop) ---------- */
  var mm = G.matchMedia();
  mm.add("(min-width: 861px)", function () {
    $$(".hgallery").forEach(function (g) {
      var track = $(".hgallery-track", g);
      var bar = $(".hgallery-bar i", g.parentNode);
      var dist = function () { return track.scrollWidth - window.innerWidth; };
      var tween = G.to(track, { x: function () { return -dist(); }, ease: "none",
        scrollTrigger: { trigger: g, start: "center center", end: function () { return "+=" + dist(); }, pin: g.closest("section"), scrub: .8, invalidateOnRefresh: true,
          onUpdate: function (self) { if (bar) bar.style.transform = "scaleX(" + self.progress + ")"; } } });
      $$(".hpanel img", g).forEach(function (img) {
        G.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentNode, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    });
  });

  /* ---------- timeline ---------- */
  var tl = $(".timeline");
  if (tl) {
    G.to(".timeline-fill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: tl, start: "top 65%", end: "bottom 65%", scrub: .5 } });
    $$("li", tl).forEach(function (li) {
      ST.create({ trigger: li, start: "top 65%", onEnter: function () { li.classList.add("is-on"); }, onLeaveBack: function () { li.classList.remove("is-on"); } });
    });
  }

  /* ---------- footer word rises letter by letter ---------- */
  $$(".footer-word").forEach(function (el) {
    el.innerHTML = el.textContent.split("").map(function (c) { return "<span>" + (c === " " ? "&nbsp;" : c) + "</span>"; }).join("");
    G.from($$("span", el), { yPercent: 100, autoAlpha: 0, duration: 1.2, stagger: .04, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
  });

  /* ---------- pointer-only niceties ---------- */
  if (finePointer) {
    /* custom cursor */
    var cur = document.createElement("div");
    cur.className = "cursor"; cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<div class="cursor-ring"></div><div class="cursor-dot"></div>';
    body.appendChild(cur); html.classList.add("has-cursor");
    var ring = $(".cursor-ring", cur), dot = $(".cursor-dot", cur);
    var dx = G.quickTo(dot, "x", { duration: .12, ease: "power3" }), dy = G.quickTo(dot, "y", { duration: .12, ease: "power3" });
    var rx = G.quickTo(ring, "x", { duration: .5, ease: "power3" }), ry = G.quickTo(ring, "y", { duration: .5, ease: "power3" });
    window.addEventListener("pointermove", function (e) { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener("pointerover", function (e) {
      var view = e.target.closest("[data-cursor='view']");
      var link = e.target.closest("a, button, select, label, input, textarea");
      cur.classList.toggle("is-view", !!view);
      cur.classList.toggle("is-link", !view && !!link);
      ring.textContent = view ? "View" : "";
    });
    document.addEventListener("pointerleave", function () { G.to(cur, { autoAlpha: 0, duration: .3 }); });
    document.addEventListener("pointerenter", function () { G.to(cur, { autoAlpha: 1, duration: .3 }); });

    /* magnetic buttons */
    $$(".btn, .svc-list .go, .text-link .arr").forEach(function (b) {
      var bx = G.quickTo(b, "x", { duration: .6, ease: "elastic.out(1, .4)" }), by = G.quickTo(b, "y", { duration: .6, ease: "elastic.out(1, .4)" });
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        bx((e.clientX - r.left - r.width / 2) * .3); by((e.clientY - r.top - r.height / 2) * .4);
      });
      b.addEventListener("pointerleave", function () { bx(0); by(0); });
    });

    /* gentle 3D tilt on cards */
    $$(".card:not(.partner-card), .glass-card, .chip").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        G.to(c, { rotateY: px * 7, rotateX: py * -7, y: -6, transformPerspective: 900, duration: .6, ease: "power3.out" });
      });
      c.addEventListener("pointerleave", function () { G.to(c, { rotateY: 0, rotateX: 0, y: 0, duration: .9, ease: "elastic.out(1, .5)" }); });
    });

    /* services list: floating image follows the cursor */
    var svc = $(".svc-list");
    var float = $(".svc-float");
    if (svc && float) {
      var imgs = $$("img", float);
      var fx = G.quickTo(float, "x", { duration: .7, ease: "power3" }), fy = G.quickTo(float, "y", { duration: .7, ease: "power3" });
      var rot = G.quickTo(float, "rotation", { duration: .9, ease: "power3" });
      var px0 = 0;
      svc.addEventListener("pointermove", function (e) { fx(e.clientX); fy(e.clientY); rot(G.utils.clamp(-12, 12, (e.clientX - px0) * .6)); px0 = e.clientX; });
      $$("a", svc).forEach(function (a, i) {
        a.addEventListener("pointerenter", function () { imgs.forEach(function (im, j) { im.classList.toggle("on", j === i); }); });
      });
      svc.addEventListener("pointerenter", function (e) { G.set(float, { x: e.clientX, y: e.clientY }); G.to(float, { autoAlpha: 1, scale: 1, duration: .5, ease: "back.out(1.6)" }); });
      svc.addEventListener("pointerleave", function () { G.to(float, { autoAlpha: 0, scale: .6, duration: .4 }); });
    }
  }

  /* ---------- keep measurements right once fonts and images settle ---------- */
  window.addEventListener("load", function () { ST.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  onScroll(window.scrollY);
})();
