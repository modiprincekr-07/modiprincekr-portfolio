/* ==========================================================================
   Prince Kumar Modi (@modiprincekr) — Interactive Motion & Media Controller
   ========================================================================== */

(function () {
  "use strict";

  const DEFAULT_CONFIG = {
    creatorName: "Prince Kumar Modi",
    handle: "@modiprincekr",
    upiId: "7044050521-1@nyes",
    upiPayeeName: "Prince Kumar Modi",
    buyMeACoffeeUrl: "https://buymeacoffee.com/modiprince5",
    githubProfileUrl: "https://github.com/modiprincekr-07",
    githubRepoUrl: "https://github.com/modiprincekr-07/The-Dialer",
    telegramUrl: "https://t.me/modiprincekr"
  };

  /* All 25 real media slides (3 Screen Recordings + 22 Screenshots) */
  const GALLERY_SLIDES = [
    {
      type: "video",
      src: "./assets/sr-1.mp4",
      title: "Fluid Recents & Skin Physics",
      tag: "REC • Demo 01",
      desc: "Live screen recording showing elastic touch response, punch-hole ring integration, and isolated skin switching."
    },
    {
      type: "video",
      src: "./assets/sr-2.mp4",
      title: "Live Call Flows & Quick Actions",
      tag: "REC • Demo 02",
      desc: "Hands-on walkthrough of incoming-call surfaces, swipe actions, and tactile Jetpack Compose animations."
    },
    {
      type: "video",
      src: "./assets/sr-3.mp4",
      title: "Deep Customization Studio",
      tag: "REC • Demo 03",
      desc: "Real-time exploration of The-Dialer's 7-category grouped settings, live font previews, and theme engine."
    },
    {
      type: "image",
      src: "./assets/ss-1.png",
      title: "The-Dialer Dark Skin",
      tag: "Skin 01 • Core",
      desc: "Signature dark obsidian Recents & Favourites view with WhatsApp Video shortcuts and floating pill navigation."
    },
    {
      type: "image",
      src: "./assets/ss-2.png",
      title: "EyeOS UI Glass Mode",
      tag: "Skin 02 • Glass",
      desc: "Frosted translucent glass surfaces with quick filter chips for Favorites, Missed calls, and WhatsApp threads."
    },
    {
      type: "image",
      src: "./assets/ss-3.png",
      title: "OxygenOS Clean Hierarchy",
      tag: "Skin 03 • Minimal",
      desc: "Crisp light-mode geometric typography paired with an effortless All / Missed segmented toggle."
    },
    {
      type: "image",
      src: "./assets/ss-4.png",
      title: "Material Expressive Bento",
      tag: "Skin 04 • Expressive",
      desc: "Today, Incoming, and Missed call summaries framed in dynamic Material You bento cards."
    },
    {
      type: "image",
      src: "./assets/ss-5.png",
      title: "Rich Contact Detail Sheet",
      tag: "Contacts • Studio",
      desc: "Scalloped PFP portrait frame, instant Copy/Share/Move tools, WhatsApp/Telegram links, and synced notes."
    },
    {
      type: "image",
      src: "./assets/ss-6.png",
      title: "Smart A–Z Contacts Index",
      tag: "Contacts • Directory",
      desc: "Scalloped contact avatars with Family, Friends, and Imported chips for rapid one-handed filtering."
    },
    {
      type: "image",
      src: "./assets/ss-7.png",
      title: "Customizable SMS Suite",
      tag: "Messages • Suite",
      desc: "Organize conversations across Finance, OTP, Unknown, Starred, and Scheduled tabs inside a calm glass layout."
    },
    {
      type: "image",
      src: "./assets/ss-8.png",
      title: "Alternate Numbers Directory",
      tag: "Contacts • Categories",
      desc: "Tag secondary Shop, Delivery, Studio, and Work numbers with 1-tap Call, SMS, and WhatsApp triggers."
    },
    {
      type: "image",
      src: "./assets/ss-9.png",
      title: "Scheduled Fake Call",
      tag: "Utility • Stealth",
      desc: "Schedule a realistic timed ring from any custom caller identity with a single toggle."
    },
    {
      type: "image",
      src: "./assets/ss-10.png",
      title: "Contacts Hider Vault",
      tag: "Privacy • Vault",
      desc: "Hide sensitive contacts from incoming calls, call logs, and search behind a secret dialpad code."
    },
    {
      type: "image",
      src: "./assets/ss-11.png",
      title: "Native Shizuku Ghost Mode",
      tag: "Privacy • Shizuku",
      desc: "Per-SIM unreachable / out-of-reach stealth routing with automated schedules and carrier diagnostics."
    },
    {
      type: "image",
      src: "./assets/ss-12.png",
      title: "Contact QR Studio",
      tag: "Sharing • QR",
      desc: "Generate styled geometric Contact QR cards, scan contacts live, or export high-resolution PNG cards."
    },
    {
      type: "image",
      src: "./assets/ss-13.png",
      title: "Material Expressive T9 Dialpad",
      tag: "Dialer • Dual-SIM",
      desc: "Frosted translucent spherical keys paired with fast T9 lookup and dual-SIM quick call buttons."
    },
    {
      type: "image",
      src: "./assets/ss-14.png",
      title: "3×3 Speed Dial Grid",
      tag: "Dialer • Shortcuts",
      desc: "Assign long-press keys 1–9 to Voicemail or priority contacts inside tactile circular tiles."
    },
    {
      type: "image",
      src: "./assets/ss-15.png",
      title: "4-Skin Isolated Workspaces",
      tag: "Customization • Skins",
      desc: "Preview and switch between The-Dialer, EyeOS UI, Material Expressive, and OxygenOS with per-skin settings."
    },
    {
      type: "image",
      src: "./assets/ss-16.png",
      title: "Custom Typography Engine",
      tag: "Customization • Fonts",
      desc: "Apply Playwrite, Comfortaa, Advent Pro, Silkscreen, DotGothic16, and more live across the dialer."
    },
    {
      type: "image",
      src: "./assets/ss-17.png",
      title: "Answer Style & Calling Card",
      tag: "Calls • UI Modes",
      desc: "Choose between Google modern buttons, classic swipe gestures, or Full Screen Calling Card mode."
    },
    {
      type: "image",
      src: "./assets/ss-18.png",
      title: "Incoming Call Background & PFP",
      tag: "Calls • Live Canvas",
      desc: "Live preview custom wallpapers, glass overlays, and punch-hole PFP physics on the call screen."
    },
    {
      type: "image",
      src: "./assets/ss-19.png",
      title: "Default Message Quick-Send",
      tag: "Calls • Replies",
      desc: "Route incoming-call message triggers directly to Calling Card, SMS, WhatsApp, or Telegram."
    },
    {
      type: "image",
      src: "./assets/ss-20.png",
      title: "Call Sensors & Popup Card",
      tag: "Behavior • Smart Controls",
      desc: "Floating call popup cards, editable quick replies, swipe actions, and smart 4G/5G network switching."
    },
    {
      type: "image",
      src: "./assets/ss-21.png",
      title: "Hardware Buttons Control",
      tag: "Behavior • Hardware",
      desc: "Intercept Volume Up/Down and Power presses strictly during ringing or active calls via Shizuku."
    },
    {
      type: "image",
      src: "./assets/ss-22.png",
      title: "Call Recording & VoIP Bubble",
      tag: "Recorder • Built-in",
      desc: "Automatic voice call recording alongside a dedicated WhatsApp VoIP recording trigger bubble."
    }
  ];

  const THEME_KEY = "modiprincekr_theme";
  const EMPHASIS_WORDS = new Set(["tactile,", "privacy-first", "Android", "The-Dialer"]);

  /* ------------------------------------------------------------------------
     1. Theme Switcher (Obsidian Dark Default / Lavender Light Mode)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const metaTheme = document.getElementById("meta-theme-color");

    const applyTheme = (theme) => {
      const resolved = theme === "light" ? "light" : "dark";
      html.setAttribute("data-theme", resolved);
      if (metaTheme) {
        metaTheme.setAttribute("content", resolved === "light" ? "#F6F5FA" : "#07070B");
      }
      try {
        localStorage.setItem(THEME_KEY, resolved);
      } catch (_) {}
    };

    let saved = "dark";
    try {
      saved = localStorage.getItem(THEME_KEY) || "dark";
    } catch (_) {}
    applyTheme(saved);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Kinetic Word-by-Word Reveal + Subtle Scroll Word Parallax
     ------------------------------------------------------------------------ */
  function initKineticWords() {
    const targets = Array.from(document.querySelectorAll("[data-kinetic]"));
    const scrollWords = [];

    targets.forEach((el) => {
      const kind = el.getAttribute("data-kinetic");
      const rawText = (el.textContent || "").trim().replace(/\s+/g, " ");
      if (!rawText) return;

      const words = rawText.split(" ");
      el.textContent = "";

      words.forEach((word, idx) => {
        const mask = document.createElement("span");
        mask.className = "kw-mask";

        const span = document.createElement("span");
        span.className = "kw-word";
        span.textContent = word;
        span.style.setProperty("--word-index", String(idx));

        if (kind === "headline" && EMPHASIS_WORDS.has(word)) {
          span.setAttribute("data-word-emphasis", "true");
        }

        if (kind === "headline") {
          scrollWords.push({ span, index: idx });
        }

        mask.appendChild(span);
        el.appendChild(mask);
        if (idx < words.length - 1) {
          el.appendChild(document.createTextNode(" "));
        }
      });
    });

    const revealImmediatelyOrObserve = () => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          requestAnimationFrame(() => el.classList.add("is-revealed"));
        } else {
          io.observe(el);
        }
      });
    };

    if ("IntersectionObserver" in window) {
      revealImmediatelyOrObserve();
    } else {
      targets.forEach((el) => el.classList.add("is-revealed"));
    }

    // Subtle scroll-linked staggered word parallax on hero headline
    if (scrollWords.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let ticking = false;
      const updateWordParallax = () => {
        ticking = false;
        const y = Math.min(window.scrollY, 420);
        scrollWords.forEach(({ span, index }) => {
          const factor = ((index % 3) - 1) * 0.025;
          span.style.setProperty("--word-parallax", (y * factor).toFixed(2) + "px");
        });
      };

      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateWordParallax);
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Driven 3D Android Phone Kinematics + Demo Video Switcher
     ------------------------------------------------------------------------ */
  function initPhone3D() {
    const stage = document.getElementById("phone-3d-stage");
    const phone = document.getElementById("phone-3d");
    const shadow = document.getElementById("phone-floor-shadow");
    const glare = document.getElementById("phone-glare");
    const video = document.getElementById("hero-phone-video");
    const pills = Array.from(document.querySelectorAll(".demo-pill"));

    if (video && pills.length) {
      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const nextSrc = pill.getAttribute("data-demo-src");
          if (!nextSrc || video.getAttribute("src") === nextSrc) return;

          pills.forEach((p) => {
            p.classList.remove("is-active");
            p.setAttribute("aria-selected", "false");
          });
          pill.classList.add("is-active");
          pill.setAttribute("aria-selected", "true");

          video.src = nextSrc;
          video.load();
          video.play().catch(() => {});
        });
      });
    }

    if (!stage || !phone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = { rx: 6, ry: -8, rz: 1.5, ty: 0, gx: 30, gy: 22 };
    const target = { rx: 6, ry: -8, rz: 1.5, ty: 0, gx: 30, gy: 22 };
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let rafId = 0;

    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerOffsetX = nx * 8;
      pointerOffsetY = ny * -6;
    });

    stage.addEventListener("pointerleave", () => {
      pointerOffsetX = 0;
      pointerOffsetY = 0;
    });

    const computeScrollTargets = () => {
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Normalized progress [-1 .. 1] around viewport center
      const center = rect.top + rect.height * 0.5;
      const progress = Math.max(-1.2, Math.min(1.2, (center - vh * 0.52) / (vh * 0.75)));

      target.rx = progress * 14 + pointerOffsetY;
      target.ry = progress * -16 + pointerOffsetX;
      target.rz = progress * 3.2;
      target.ty = progress * -18;
      target.gx = 50 - progress * 24 + pointerOffsetX * 2;
      target.gy = 36 + progress * 18 - pointerOffsetY * 2;
    };

    const tick = () => {
      computeScrollTargets();
      const ease = 0.085;
      current.rx += (target.rx - current.rx) * ease;
      current.ry += (target.ry - current.ry) * ease;
      current.rz += (target.rz - current.rz) * ease;
      current.ty += (target.ty - current.ty) * ease;
      current.gx += (target.gx - current.gx) * ease;
      current.gy += (target.gy - current.gy) * ease;

      phone.style.setProperty("--rx", current.rx.toFixed(2) + "deg");
      phone.style.setProperty("--ry", current.ry.toFixed(2) + "deg");
      phone.style.setProperty("--rz", current.rz.toFixed(2) + "deg");
      phone.style.setProperty("--ty", current.ty.toFixed(2) + "px");
      phone.style.setProperty("--rim-x", (-current.ry * 1.1).toFixed(1) + "px");

      if (shadow) {
        shadow.style.setProperty("--shadow-x", (-current.ry * 1.35).toFixed(1) + "px");
        shadow.style.setProperty("--shadow-y", (12 + current.rx * 0.45).toFixed(1) + "px");
      }

      if (glare) {
        glare.style.setProperty("--glare-x", current.gx.toFixed(1) + "%");
        glare.style.setProperty("--glare-y", current.gy.toFixed(1) + "%");
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Unified Horizontal Swipeable Editorial Gallery (25 Slides + Lightbox)
     ------------------------------------------------------------------------ */
  function initEditorialGallery() {
    const track = document.getElementById("editorial-track");
    const dotsWrap = document.getElementById("gallery-dots");
    const counterEl = document.getElementById("gallery-counter");
    const titleEl = document.getElementById("gallery-active-title");
    const descEl = document.getElementById("gallery-active-desc");
    const metaWrap = document.querySelector(".editorial-meta");
    const progressFill = document.getElementById("gallery-progress-fill");

    if (!track) return;

    const total = GALLERY_SLIDES.length;
    const slideEls = [];
    const dotEls = [];
    let activeIdx = 0;

    const formatCounter = (idx) => {
      return String(idx + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    };

    const setActiveSlide = (idx) => {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      const slideData = GALLERY_SLIDES[clamped];

      slideEls.forEach((el, i) => el.classList.toggle("is-active", i === clamped));
      dotEls.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === clamped);
        dot.setAttribute("aria-selected", i === clamped ? "true" : "false");
      });

      if (progressFill) {
        progressFill.style.width = (((clamped + 1) / total) * 100).toFixed(2) + "%";
      }

      if (counterEl) {
        counterEl.textContent = formatCounter(clamped);
      }

      if (clamped !== activeIdx && metaWrap && titleEl && descEl) {
        metaWrap.classList.add("is-updating");
        setTimeout(() => {
          titleEl.textContent = slideData.title;
          descEl.textContent = slideData.desc;
          metaWrap.classList.remove("is-updating");
        }, 90);
      } else if (titleEl && descEl) {
        titleEl.textContent = slideData.title;
        descEl.textContent = slideData.desc;
      }

      activeIdx = clamped;
    };

    // Build all 25 slides (3 auto-playing SR + 22 SS)
    GALLERY_SLIDES.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "gallery-slide" + (index === 0 ? " is-active" : "");
      card.setAttribute("data-slide-index", String(index));
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect ${item.title} (${formatCounter(index)})`);

      if (item.type === "video") {
        const badge = document.createElement("span");
        badge.className = "slide-rec-badge";
        badge.innerHTML = '<span class="rec-dot" aria-hidden="true"></span>REC • LIVE';
        card.appendChild(badge);

        const vid = document.createElement("video");
        vid.className = "gallery-media";
        vid.src = item.src;
        vid.autoplay = true;
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.preload = "metadata";
        card.appendChild(vid);
      } else {
        const img = document.createElement("img");
        img.className = "gallery-media";
        img.src = item.src;
        img.alt = `${item.title} — ${item.desc}`;
        img.loading = index < 6 ? "eager" : "lazy";
        img.decoding = "async";
        card.appendChild(img);
      }

      const cap = document.createElement("div");
      cap.className = "slide-overlay-cap";
      cap.innerHTML = `<span class="slide-overlay-title">${item.title}</span><span class="slide-overlay-tag">${item.tag}</span>`;
      card.appendChild(cap);

      track.appendChild(card);
      slideEls.push(card);

      if (dotsWrap) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "gallery-dot" + (index === 0 ? " is-active" : "");
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-selected", index === 0 ? "true" : "false");
        dot.setAttribute("aria-label", `Go to slide ${index + 1}: ${item.title}`);
        dot.addEventListener("click", () => {
          card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          setActiveSlide(index);
        });
        dotsWrap.appendChild(dot);
        dotEls.push(dot);
      }
    });

    setActiveSlide(0);

    // Track horizontal scroll position to sync active slide & caption cleanly
    let scrollRaf = 0;
    const syncNearestToCenter = () => {
      scrollRaf = 0;
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width * 0.5;
      let bestIdx = 0;
      let bestDist = Infinity;

      slideEls.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        const center = r.left + r.width * 0.5;
        const dist = Math.abs(center - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== activeIdx) {
        setActiveSlide(bestIdx);
      }
    };

    track.addEventListener(
      "scroll",
      () => {
        if (!scrollRaf) {
          scrollRaf = requestAnimationFrame(syncNearestToCenter);
        }
      },
      { passive: true }
    );

    // Desktop mouse-drag horizontal swipe (alongside 100% native touch swipe)
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let draggedDistance = 0;

    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return; // Keep native momentum touch swipe untouched
      isPointerDown = true;
      startX = e.clientX;
      startScrollLeft = track.scrollLeft;
      draggedDistance = 0;
      track.classList.add("is-dragging");
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener("pointermove", (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      draggedDistance = Math.abs(dx);
      track.scrollLeft = startScrollLeft - dx * 1.15;
    });

    const endDrag = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      track.classList.remove("is-dragging");
      if (e && track.hasPointerCapture && track.hasPointerCapture(e.pointerId)) {
        track.releasePointerCapture(e.pointerId);
      }
    };

    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);

    // Lightbox Modal Open/Close
    const lightbox = document.getElementById("media-lightbox");
    const lightboxStage = document.getElementById("lightbox-stage");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxDesc = document.getElementById("lightbox-desc");
    const lightboxIndex = document.getElementById("lightbox-index");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxBackdrop = document.getElementById("lightbox-backdrop");

    const openLightbox = (index) => {
      const item = GALLERY_SLIDES[index];
      if (!lightbox || !lightboxStage || !item) return;

      lightboxStage.innerHTML = "";
      if (item.type === "video") {
        const v = document.createElement("video");
        v.src = item.src;
        v.controls = true;
        v.autoplay = true;
        v.loop = true;
        v.muted = true;
        v.playsInline = true;
        lightboxStage.appendChild(v);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title;
        lightboxStage.appendChild(img);
      }

      if (lightboxIndex) lightboxIndex.textContent = formatCounter(index);
      if (lightboxTitle) lightboxTitle.textContent = item.title;
      if (lightboxDesc) lightboxDesc.textContent = item.desc;

      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.hidden = true;
      if (lightboxStage) lightboxStage.innerHTML = "";
      document.body.style.overflow = "";
    };

    slideEls.forEach((card, index) => {
      card.addEventListener("click", () => {
        if (draggedDistance > 8) return;
        openLightbox(index);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(index);
        }
      });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Dynamic donate.json Loader, Copy Handlers & Toast
     ------------------------------------------------------------------------ */
  let toastTimer = 0;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  async function copyText(value, successMsg) {
    try {
      await navigator.clipboard.writeText(value);
      showToast(successMsg);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  async function initDonateHub() {
    let config = { ...DEFAULT_CONFIG };
    try {
      const res = await fetch("./donate.json", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        config = { ...config, ...json };
      }
    } catch (_) {}

    const upiEl = document.getElementById("upi-id-text");
    const upiLink = document.getElementById("upi-pay-link");
    const bmcLink = document.getElementById("bmc-link");
    const ghSponsorLink = document.getElementById("gh-sponsor-link");
    const ghStarLink = document.getElementById("gh-star-link");

    const upiUri = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.upiPayeeName)}&cu=INR`;

    if (upiEl) upiEl.textContent = config.upiId;
    if (upiLink) upiLink.href = upiUri;
    if (bmcLink) bmcLink.href = config.buyMeACoffeeUrl;
    if (ghSponsorLink) ghSponsorLink.href = config.githubProfileUrl;
    if (ghStarLink) ghStarLink.href = config.githubRepoUrl;

    const copyUpiBtn = document.getElementById("copy-upi-btn");
    const copyBmcBtn = document.getElementById("copy-bmc-btn");

    if (copyUpiBtn) {
      copyUpiBtn.addEventListener("click", () => {
        copyText(config.upiId, "Copied! UPI ID ready to paste");
      });
    }

    if (copyBmcBtn) {
      copyBmcBtn.addEventListener("click", () => {
        copyText(config.buyMeACoffeeUrl, "Copied Buy Me a Coffee link!");
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initKineticWords();
    initPhone3D();
    initEditorialGallery();
    initDonateHub();
  });
})();
