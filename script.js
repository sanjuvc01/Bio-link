/* script.js — builds the page from config.js. You normally don't edit this. */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG;
  if (!cfg) { return; }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Icons (inline SVG, no external requests) ---------- */
  var ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    letterboxd: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="12" r="5" fill="#ff8000"/><circle cx="17.5" cy="12" r="5" fill="#40bcf4"/><path d="M12 7.6a5 5 0 0 1 0 8.8 5 5 0 0 1 0-8.8z" fill="#00e054"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/></svg>'
  };
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text) { node.textContent = text; }
    return node;
  }

  // Only allow http, https and mailto links. Blank or invalid -> null (card hidden).
  function safeUrl(value) {
    if (typeof value !== "string" || !value.trim()) { return null; }
    try {
      var u = new URL(value.trim());
      return ["http:", "https:", "mailto:"].indexOf(u.protocol) > -1 ? u.href : null;
    } catch (e) {
      return null;
    }
  }

  function setLink(a, url) {
    a.href = url;
    if (url.indexOf("mailto:") !== 0) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  }

  /* ---------- Identity ---------- */
  if (cfg.accent) { document.documentElement.style.setProperty("--accent", cfg.accent); }
  $("name").textContent = cfg.name;
  $("handle").textContent = cfg.username;
  $("tagline").textContent = cfg.tagline;
  $("intro").textContent = cfg.intro;
  $("quote").textContent = cfg.quote;
  $("footer-name").textContent = cfg.name;
  $("footer-handle").textContent = cfg.username + " ·";
  $("year").textContent = new Date().getFullYear() + " " + (cfg.copyrightName || cfg.name);

  /* Avatar, with an initials fallback if the image file is missing */
  var avatar = $("avatar");
  avatar.alt = cfg.profileAlt || "";
  avatar.addEventListener("error", function () {
    var fallback = el("div", "avatar avatar--fallback", (cfg.name || "?").trim().charAt(0).toUpperCase());
    fallback.setAttribute("role", "img");
    fallback.setAttribute("aria-label", cfg.profileAlt || cfg.name);
    avatar.replaceWith(fallback);
  });
  avatar.src = cfg.profileImage;

  /* ---------- Social cards ---------- */
  var cardList = $("cards");
  var urls = cfg.links || {};
  var shown = 0;

  (cfg.cards || []).forEach(function (card) {
    var url = safeUrl(urls[card.key]);
    if (!url) { return; } // blank or invalid -> hidden automatically
    shown += 1;

    var li = el("li", "card-item" + (card.featured ? " card-item--featured" : ""));
    var a = el("a", "card card--" + card.icon);
    setLink(a, url);
    a.setAttribute("aria-label", card.label + (card.handle ? ", " + card.handle : ""));

    var icon = el("span", "card__icon");
    icon.innerHTML = ICONS[card.icon] || "";

    var body = el("span", "card__body");
    body.appendChild(el("span", "card__label", card.label));
    if (card.handle) { body.appendChild(el("span", "card__handle", card.handle)); }
    if (card.note && card.featured) { body.appendChild(el("span", "card__note", card.note)); }

    var arrow = el("span", "card__arrow");
    arrow.innerHTML = ARROW;

    a.appendChild(icon);
    a.appendChild(body);
    a.appendChild(arrow);
    li.appendChild(a);
    cardList.appendChild(li);
  });

  if (!shown) { $("links").hidden = true; }

  /* Pointer spotlight on cards (desktop only) */
  if (canHover && !reduceMotion) {
    cardList.addEventListener("pointermove", function (e) {
      var target = e.target.closest ? e.target.closest(".card") : null;
      if (!target) { return; }
      var r = target.getBoundingClientRect();
      target.style.setProperty("--mx", (e.clientX - r.left) + "px");
      target.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* ---------- Interests ---------- */
  $("into-title").textContent = cfg.interestsTitle || "Beyond the feed";
  var interestWrap = $("interests");

  (cfg.interests || []).forEach(function (item) {
    var art = el("article", "interest interest--" + item.id);
    art.appendChild(el("div", "interest__art")).setAttribute("aria-hidden", "true");

    var text = el("div", "interest__text");
    text.appendChild(el("h3", "interest__title", item.title));
    text.appendChild(el("p", "", item.text));

    var linkUrl = item.linkKey ? safeUrl(urls[item.linkKey]) : null;
    if (linkUrl) {
      var a = el("a", "interest__link", item.linkText || "Open");
      setLink(a, linkUrl);
      text.appendChild(a);
    }
    art.appendChild(text);
    interestWrap.appendChild(art);
  });

  /* ---------- Scroll reveal (one gentle fade per section) ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (node) { io.observe(node); });
  }
})();
