/**
 * GB Galaxy Bakery — script.js
 * Renders the whole site from window.GB_DATA (data.js) and handles
 * interactions: nav, tabs, order form → WhatsApp, gallery lightbox,
 * FAQ accordion, scroll reveal animations.
 */
(function () {
  "use strict";

  const D = window.GB_DATA || {};
  const B = D.business || {};
  const SEO = B.seo || {};
  const JSONLD = B.jsonLd || {};

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const html = (el, str) => (el.innerHTML = str);
  const text = (el, str) => (el.textContent = str);
  const show = (el) => el.classList.remove("hidden");
  const hide = (el) => el.classList.add("hidden");

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function fmtPhone(raw) {
    // Display-friendly formatting for +91 93156 57771 style input
    return raw;
  }

  /* ---------- JSON-LD schema ---------- */
  function injectJsonLd() {
    const ld = {
      "@context": "https://schema.org",
      "@type": JSONLD.type || "Bakery",
      name: JSONLD.name || B.name,
      image: JSONLD.image || "/images/og-bakery.svg", // TODO: real image
      telephone: JSONLD.telephone || B.phone,
      address: JSONLD.address || {
        "@type": "PostalAddress",
        streetAddress: B.address?.street || "",
        addressLocality: B.address?.city || "",
        addressRegion: B.address?.state || "",
        postalCode: B.address?.pincode || "",
        addressCountry: "IN"
      },
      openingHours: JSONLD.openingHours || "Mo,Tu,We,Th,Fr,Sa,Su 09:00-22:00", // TODO: confirm
      aggregateRating:
        JSONLD.aggregateRating || {
          "@type": "AggregateRating",
          ratingValue: B.ratings?.google?.stars || "4.1",
          reviewCount: B.ratings?.google?.reviews || "1000+" // TODO: confirm
        },
      sameAs: JSONLD.sameAs || [B.social?.instagram, B.social?.facebook]
    };
    const el = $("#json-ld");
    if (el) el.textContent = JSON.stringify(ld, null, 2);
  }

  /* ---------- Meta title fallback ---------- */
  function setPageMeta() {
    if (SEO.title && document.title !== SEO.title) {
      document.title = SEO.title;
    }
  }

  /* ---------- 1. Hero ---------- */
  function renderHero() {
    const tagline = $("#hero-tagline");
    const sub = $(".hero-sub");
    if (tagline) text(tagline, B.taglinePrimary || "");
    if (sub) text(sub, B.taglineSecondary || "");
  }

  /* ---------- 2. Stats ---------- */
  function renderStats() {
    const list = $("#stats-list");
    if (!list || !D.stats) return;
    html(
      list,
      D.stats.map(
        (s) => `
        <li class="reveal">
          <span class="stat-value">${esc(s.value)}</span>
          <span class="stat-label">${esc(s.label)}${
            s.note ? `<br><span style="font-weight:400;font-size:0.7rem;opacity:0.85">${esc(s.note)}</span>` : ""
          }</span>
        </li>
      `
      ).join("")
    );
  }

  /* ---------- 3. About ---------- */
  function renderAbout() {
    const aboutData = D.about || B.about || {};
    const label = $(".about-label");
    const mission = $(".about-mission");
    const storyEl = $("#about-story");
    const statsList = $("#about-stats-list");
    const whyGrid = $("#why-grid");
    const facilityList = $("#facility-list");
    const quoteText = $("#owner-quote-text");
    const quoteSig = $("#owner-signature");

    if (label && aboutData?.label) text(label, aboutData.label);
    if (mission && aboutData?.mission) text(mission, aboutData.mission);

    // Story paragraphs
    if (storyEl && aboutData?.story) {
      html(
        storyEl,
        aboutData.story.map((p) => `<p class="reveal">${esc(p)}</p>`).join("")
      );
    }

    // Stats with count-up animation
    if (statsList && aboutData?.stats) {
      html(
        statsList,
        aboutData.stats.map(
          (s) => `
          <li class="reveal">
            <span class="stat-count" data-target="${esc(s.value)}">${esc(s.value)}</span>
            <span class="stat-label">${esc(s.label)}</span>
          </li>
        `
        ).join("")
      );
      initCountUp();
    }

    // Why choose us cards
    if (whyGrid && aboutData?.whyChooseUs) {
      const icons = {
        "Wide Variety": "🍰",
        "Custom & Eggless": "🎂",
        "Same-Day Delivery": "🚚",
        "Easy Payments": "💳"
      };
      html(
        whyGrid,
        aboutData.whyChooseUs.map(
          (w) => `
          <div class="why-card reveal">
            <span class="why-icon">${icons[w.title] || "⭐"}</span>
            <div class="why-card-content">
              <h4>${esc(w.title)}</h4>
              <p>${esc(w.text)}</p>
            </div>
          </div>
        `
        ).join("")
      );
    }

    // Facilities chips
    if (facilityList && B.facilities) {
      const facilityIcons = {
        "Free Wi-Fi": "📶",
        "Free parking": "🅿️",
        "Google Pay / NFC": "📱",
        "Credit and debit cards accepted": "💳"
      };
      html(
        facilityList,
        B.facilities.map((f) => {
          const key = Object.keys(facilityIcons).find((k) => f.includes(k.split(" ")[0]));
          const icon = key ? facilityIcons[key] : "⭐";
          return `<li>${icon} ${esc(f)}</li>`;
        }).join("")
      );
    }

    // Owner note quote card
    if (quoteText && aboutData?.ownerNote?.text)
      text(quoteText, aboutData.ownerNote.text);
    if (quoteSig && aboutData?.ownerNote?.signature)
      text(quoteSig, aboutData.ownerNote.signature);
  }

  // Count-up animation for stats when scrolled into view
  function initCountUp() {
    const counters = $$(".stat-count");
    if (!("IntersectionObserver" in window)) {
      counters.forEach((el) => {
        el.textContent = el.getAttribute("data-target");
      });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = el.getAttribute("data-target") || "0";
          const numeric = parseFloat(target);
          if (!Number.isFinite(numeric)) {
            el.textContent = target;
            io.unobserve(el);
            return;
          }
          const suffix = target.replace(/[\d.,]/g, "");
          const decimals = (target.split(".")[1] || "").length;
          const format = (n) => (decimals ? n.toFixed(decimals) : String(Math.round(n)));
          let current = 0;
          const step = numeric / 40;
          const timer = setInterval(() => {
            current += step;
            if (current >= numeric) {
              current = numeric;
              clearInterval(timer);
              io.unobserve(el);
            }
            el.textContent = format(current) + suffix;
          }, 25);
          io.unobserve(el);
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -80px 0px" }
    );
    counters.forEach((el) => io.observe(el));
  }

  /* ---------- 4. Menu tabs ---------- */
  function renderMenu() {
    const tabsEl = $("#menu-tabs");
    const panelsEl = $("#menu-panels");
    const intro = $("#menu-intro");
    if (!tabsEl || !panelsEl || !D.menuTabs) return;

    if (intro && D.menuTabs[0]?.description) text(intro, D.menuTabs[0].description);

    let tabButtonsHtml = "";
    let panelsHtml = "";
    D.menuTabs.forEach((tab, i) => {
      const isActive = i === 0;
      const id = `menu-tab-${tab.id}`;
      const panelId = `menu-panel-${tab.id}`;
      tabButtonsHtml += `
        <button class="tab-btn ${isActive ? "active" : ""}" role="tab" id="${id}" aria-selected="${isActive}" aria-controls="${panelId}" tabindex="${isActive ? 0 : -1}" data-target="${panelId}">
          ${esc(tab.title)}
        </button>
      `;
      panelsHtml += `
        <section class="tab-panel ${isActive ? "active" : ""}" role="tabpanel" id="${panelId}" aria-labelledby="${id}" tabindex="0">
          <h3>${esc(tab.title)}</h3>
          <p class="tab-desc">${esc(tab.description)}</p>
          <div class="menu-items">
            ${tab.items
              .map(
                (it) => `
              <article class="menu-item reveal">
                <div class="menu-item-image">
                  ${it.popular ? '<span class="popular-tag">Popular</span>' : ""}
                  <!-- TODO: replace ${esc(it.image)} with a real photo -->
                  ${it.image ? `<img class="menu-img" src="${esc(it.image)}" alt="${esc(it.name)}" width="400" height="400" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('no-photo');" />` : `<div class="menu-emoji">🍰</div>`}
                </div>
                <div class="menu-item-content">
                  <h4 class="menu-item-name">${esc(it.name)}</h4>
                  <p class="menu-item-desc">${esc(it.desc || "")}</p>
                  <div class="menu-item-footer">
                    <span class="menu-item-price">${esc(it.price || "Price on request")}</span>
                    <button class="menu-item-btn" data-item="${esc(it.name)}" data-price="${esc(it.price || "")}">Add to Order</button>
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
          ${tab.note ? `<p class="menu-note">${esc(tab.note)}</p>` : ""}
        </section>
      `;
    });
    html(tabsEl, tabButtonsHtml);
    html(panelsEl, panelsHtml);

    $$(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.target;
        $$(".tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
          b.setAttribute("tabindex", "-1");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        btn.setAttribute("tabindex", "0");
        $$(".tab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === target);
        });
      });
    });

    // Add to Order buttons — prefill cake order form via WhatsApp
    $$(".menu-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const itemName = btn.getAttribute("data-item");
        const itemPrice = btn.getAttribute("data-price");
        const waNumber = D.orderForm?.whatsappNumber || B.phoneWhatsApp;
        const message = `*Order Request — GB Galaxy Bakery*%0A%0A*Item:* ${itemName}%0A*Price:* ${itemPrice || "Price on request"}%0A%0APlease confirm availability and deliver to Kaithal. Thank you!`;
        location.href = `https://wa.me/${waNumber}?text=${message}`;
      });
    });
  }

  /* ---------- 5. Services ---------- */
  function renderServices() {
    const grid = $("#services-grid");
    if (!grid || !D.services) return;
    html(
      grid,
      D.services.map(
        (s) => `
        <article class="service-card reveal">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </article>
      `
      ).join("")
    );
  }

  /* ---------- 6. Occasions ---------- */
  function renderOccasions() {
    const grid = $("#occasion-grid");
    if (!grid || !D.occasions) return;
    html(
      grid,
      D.occasions.map(
        (o) => `
        <article class="occasion-card reveal">
          <h3>${esc(o.title)}</h3>
          <p>${esc(o.message)} a custom cake</p>
          <a href="#order" class="btn btn-outline">Order ${esc(o.title)} Cake</a>
        </article>
      `
      ).join("")
    );
  }

  /* ---------- 7. Categories ---------- */
  function renderCategories() {
    const grid = $("#category-grid");
    if (!grid || !D.categories) return;
    html(
      grid,
      D.categories.map(
        (c) => `
        <article class="category-card reveal">
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>
          <a href="menu.html" class="btn btn-outline">View ${esc(c.title)}</a>
        </article>
      `
      ).join("")
    );
  }

  /* ---------- 7. Order form ---------- */
  function renderOrderForm() {
    const grid = $("#form-grid");
    const sub = $(".order-sub");
    const form = $("#order-form");
    const confirm = $("#order-confirm");
    if (!grid || !D.orderForm) return;

    if (sub && D.orderForm.subtitle) text(sub, D.orderForm.subtitle);

    const waNumber = D.orderForm.whatsappNumber || B.phoneWhatsApp;

    html(
      grid,
      D.orderForm.fields.map((f) => {
        if (f.type === "radio") {
          const radios = f.options
            .map(
              (opt) => `
            <label class="radio-inline" style="display:inline-flex;align-items:center;gap:0.5rem;margin-right:1rem">
              <input type="radio" name="${esc(f.name)}" value="${esc(opt)}" ${f.required ? "required" : ""}>
              ${esc(opt)}
            </label>
          `
            )
            .join("");
          return `<div class="form-group"><label>${esc(f.label)} ${f.required ? '<span style="color:#c9a227">*</span>' : ""}</label><div class="radio-group">${radios}</div></div>`;
        }
        const inputHtml =
          f.type === "textarea"
            ? `<textarea name="${esc(f.name)}" ${f.required ? "required" : ""}></textarea>`
            : f.type === "select"
              ? `<select name="${esc(f.name)}" ${f.required ? "required" : ""}>
                   <option value="">Select ${esc(f.label)}</option>
                   ${f.options.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}
                 </select>`
              : `<input type="${esc(f.type)}" name="${esc(f.name)}" ${f.required ? "required" : ""} placeholder="${esc(f.label)}">`;
        return `<div class="form-group"><label>${esc(f.label)} ${f.required ? '<span style="color:#c9a227">*</span>' : ""}</label>${inputHtml}</div>`;
      }).join("")
    );

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const values = Object.fromEntries(formData.entries());

      const lines = [
        `*New Cake Order — GB Galaxy Bakery*`,
        `*Name:* ${values.customerName || ""}`,
        `*Phone:* ${values.customerPhone || ""}`,
        `*Cake type:* ${values.cakeType || ""}`,
        `*Flavor:* ${values.flavor || ""}`,
        `*Weight:* ${values.weight || ""}`,
        `*Eggless:* ${values.eggless || ""}`,
        `*Delivery date:* ${values.deliveryDate || ""}`,
        `*Message on cake:* ${values.message || "—"}`,
        `*Delivery address:* ${values.deliveryAddress || "—"}`,
        "",
        "Please confirm availability and price. Thank you!"
      ];
      const message = lines.join("%0A");
      const waUrl = `https://wa.me/${waNumber}?text=${message}`;
      // Open WhatsApp in same tab for mobile-friendliness; _blank fallback handled by browser
      location.href = waUrl;

      if (confirm) {
        text(confirm, D.orderForm.confirmMessage || "Thank you! Opening WhatsApp…");
        confirm.classList.add("show");
        setTimeout(() => confirm.classList.remove("show"), 5000);
      }
    });
  }

  /* ---------- 8. Gallery + lightbox ---------- */
  function renderGallery() {
    const grid = $("#gallery-grid");
    if (!grid || !D.gallery) return;
    html(
      grid,
      D.gallery.map(
        (g) => `
        <article class="gallery-item reveal" data-title="${esc(g.title)}" data-img="${esc(g.image)}" data-alt="${esc(g.alt || g.title)}" role="button" tabindex="0" aria-label="${esc(g.alt || g.title)}">
          <img src="${esc(g.image)}" alt="${esc(g.alt || g.title)}" width="400" height="300" loading="lazy" />
        </article>
      `
      ).join("")
    );

    const lightbox = $("#lightbox");
    const backdrop = $("#lightbox-backdrop");
    const closeBtn = $("#lightbox-close");
    const prevBtn = $("#lightbox-prev");
    const nextBtn = $("#lightbox-next");
    const lightboxImg = $("#lightbox-img");
    const lightboxCaption = $("#lightbox-caption");
    const items = $$(".gallery-item");
    let currentIndex = 0;

    function openLightbox(index) {
      currentIndex = Math.max(0, Math.min(index, items.length - 1));
      const item = items[currentIndex];
      const imgSrc = item.dataset.img;
      const alt = item.dataset.alt;
      const title = item.dataset.title;
      lightboxImg.src = imgSrc;
      lightboxImg.alt = alt;
      lightboxCaption.textContent = title;
      lightbox.classList.add("open");
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    }

    items.forEach((item, i) => {
      const activate = () => openLightbox(i);
      item.addEventListener("click", activate);
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    backdrop.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => openLightbox(currentIndex - 1));
    nextBtn.addEventListener("click", () => openLightbox(currentIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
      if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
    });
  }

  /* ---------- 9. Reviews ---------- */
  function renderReviews() {
    const grid = $("#reviews-grid");
    if (!grid || !D.reviews) return;
    html(
      grid,
      D.reviews.map(
        (r) => `
        <article class="review-card reveal">
          <div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
          <p>${esc(r.text)}</p>
          <div class="review-meta"><span>${esc(r.name)}</span><span>${esc(r.date || "")}</span></div>
        </article>
      `
      ).join("")
    );
  }

  /* ---------- 10. FAQ ---------- */
  function renderFaq() {
    const accordion = $("#accordion");
    if (!accordion || !D.faqs) return;
    html(
      accordion,
      D.faqs.map(
        (f, i) => `
        <div class="faq-item">
          <button class="faq-question" aria-expanded="false" aria-controls="faq-answer-${i}">
            ${esc(f.q)} <span class="faq-toggle">+</span>
          </button>
          <div class="faq-answer" id="faq-answer-${i}">${esc(f.a)}</div>
        </div>
      `
      ).join("")
    );

    $$(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        const answer = document.getElementById(btn.getAttribute("aria-controls"));
        btn.setAttribute("aria-expanded", String(!open));
        btn.parentElement.classList.toggle("open", !open);
      });
    });
  }

  /* ---------- 11. Contact ---------- */
  function renderContact() {
    const address = $(".contact-address");
    const hours = $("#contact-hours");
    if (address && B.address?.full) text(address, B.address.full);
    if (hours) text(hours, B.hours || ""); // TODO: confirm hours
  }

  /* ---------- 12. Footer ---------- */
  function renderFooter() {
    const addr = $("#footer-address");
    const copy = $("#footer-copyright");
    if (addr && B.address?.full) text(addr, B.address.full);
    if (copy && B.name && D.footer?.established) {
      text(copy, `© ${new Date().getFullYear()} ${esc(B.name)}. ${esc(D.footer.established)}. ${esc(D.footer.tagline)}`);
    }
  }

  /* ---------- Sticky header shadow on scroll ---------- */
  function initHeader() {
    const header = $("#site-header");
    const toggle = $(".nav-toggle");
    const nav = $(".main-nav");
    if (!header || !toggle || !nav) return;

    window.addEventListener("scroll", () => {
      header.style.boxShadow = window.scrollY > 10 ? "0 4px 16px rgba(0,0,0,0.08)" : "";
    });

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
    });

    // Highlight current page link
    const current = location.pathname.split("/").pop() || "index.html";
    $$(".nav-link").forEach((link) => {
      const href = (link.getAttribute("href") || "").split("/").pop();
      if (href === current) link.classList.add("active");
    });

    // Close mobile nav when a link is clicked
    $$(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("revealed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------- WhatsApp link normalization ---------- */
  function initWaLinks() {
    $$("a[data-wa]").forEach((a) => {
      const href = a.getAttribute("href");
      if (href && href.startsWith("https://wa.me/")) {
        a.setAttribute("href", href);
      }
    });
  }

  /* ---------- Menu category filter ---------- */
  function initMenuCategories() {
    const tabs = $$(".cat-tab");
    const cards = $$(".menu-cat-card");
    if (!tabs.length || !cards.length) return;

    function slugToCat(hash) {
      return hash.replace(/^#/, "");
    }

    function showCategory(cat) {
      let visible = 0;
      cards.forEach((c) => {
        const match = cat === "all" || c.dataset.category === cat;
        c.style.display = match ? "" : "none";
        if (match) visible++;
      });
      // placeholder for empty categories
      const grid = $("#menu-cards-grid");
      const existingPlaceholder = grid.querySelector(".menu-cat-placeholder");
      if (existingPlaceholder) existingPlaceholder.remove();
      if (visible === 0) {
        const ph = document.createElement("div");
        ph.className = "menu-cat-card menu-cat-placeholder";
        ph.innerHTML = '<div style="padding:2rem;text-align:center;color:#6b523f;">Is category ki details ke liye WhatsApp par poochein<br><br><a href="https://wa.me/919315657771" target="_blank" rel="noopener" style="background:#5d2e1c;color:#fff;border:none;border-radius:10px;padding:0.6rem 1.2rem;text-decoration:none;display:inline-block;">WhatsApp</a></div>';
        grid.appendChild(ph);
      }
    }

    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        tabs.forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
        showCategory(t.dataset.cat);
        history.replaceState(null, "", "#" + t.dataset.cat);
      });
    });

    // initial from hash or All
    let initial = "all";
    const hash = slugToCat(location.hash);
    if (hash && tabs.some((t) => t.dataset.cat === hash)) initial = hash;
    const initialTab = tabs.find((t) => t.dataset.cat === initial) || tabs[0];
    tabs.forEach((x) => x.classList.remove("active"));
    initialTab.classList.add("active");
    showCategory(initial);
  }

  /* ---------- Init ---------- */
  function init() {
    setPageMeta();
    injectJsonLd();
    initHeader();
    initReveal();
    initWaLinks();

    // Detect current page and render only relevant sections
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";

    // Home page
    if (page === "index.html" || page === "") {
      renderHero();
      renderStats();
    }

    // About page
    if (page === "about.html") {
      renderAbout();
    }

    // Menu page
    if (page === "menu.html") {
      renderMenu();
      initMenuCategories();
    }

    // Services page
    if (page === "services.html") {
      renderServices();
      renderOccasions();
      renderCategories();
    }

    // Order page
    if (page === "order.html") {
      renderOrderForm();
    }

    if (page === "gallery.html" || page === "about.html") {
      renderGallery();
    }

    // Reviews page
    if (page === "reviews.html") {
      renderReviews();
    }

    // FAQ page
    if (page === "faq.html") {
      renderFaq();
    }

    // Contact page
    if (page === "contact.html") {
      renderContact();
    }

    // Footer on all pages
    renderFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
