/* ==========================================================================
   Prince Kumar Modi (@modiprincekr) — Portfolio, Kinetic Carousel & UPI QR Hub
   ========================================================================== */

(function () {
  'use strict';

  const DEFAULT_CONFIG = {
    creatorName: 'Prince Kumar Modi',
    handle: '@modiprincekr',
    upiId: '7044050521-1@nyes',
    upiPayeeName: 'Prince Kumar Modi',
    buyMeACoffeeUrl: 'https://buymeacoffee.com/modiprince5',
    githubProfileUrl: 'https://github.com/modiprincekr-07',
    githubRepoUrl: 'https://github.com/modiprincekr-07/The-Dialer',
    telegramUrl: 'https://t.me/modiprincekr'
  };

  const DEFAULT_MEDIA = {
    project: 'The-Dialer',
    version: 'v16.6',
    intervalMs: 3500,
    items: [
      {
        id: 'ss-1',
        type: 'image',
        src: './assets/media/ss-1.png',
        title: '4 Distinct UI Skins',
        subtitle: 'The-Dialer, EyeOS UI, Material Expressive & OxygenOS',
        badge: 'SKIN ENGINE',
        fallbackKey: 'skins'
      },
      {
        id: 'ss-2',
        type: 'image',
        src: './assets/media/ss-2.png',
        title: 'Shizuku Ghost Mode',
        subtitle: 'Per-SIM unreachable stealth mode with schedules',
        badge: 'SHIZUKU',
        fallbackKey: 'ghost'
      },
      {
        id: 'core',
        type: 'core',
        title: 'The-Dialer • v16.6',
        subtitle: 'Kotlin • Jetpack Compose • Material You',
        badge: 'CORE ENGINE'
      },
      {
        id: 'ss-3',
        type: 'image',
        src: './assets/media/ss-3.png',
        title: 'Contact QR Studio',
        subtitle: 'Custom punch-hole physics, liquid blur & instant share',
        badge: 'QR STUDIO',
        fallbackKey: 'qr'
      },
      {
        id: 'sr-1',
        type: 'video',
        src: './assets/media/sr-1.mp4',
        title: '7-Category Settings',
        subtitle: '240+ organized preferences & live call recorder',
        badge: 'SCREEN REC',
        fallbackKey: 'settings'
      }
    ]
  };

  let activeConfig = { ...DEFAULT_CONFIG };
  let selectedAmount = '';
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Theme Switcher
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const metaTheme = document.getElementById('meta-theme-color');
    const root = document.documentElement;

    function applyTheme(theme) {
      const next = theme === 'light' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      if (metaTheme) {
        metaTheme.setAttribute('content', next === 'light' ? '#ECECEE' : '#08080A');
      }
      if (toggleBtn) {
        const isLight = next === 'light';
        toggleBtn.setAttribute('aria-pressed', String(isLight));
        toggleBtn.setAttribute(
          'aria-label',
          isLight ? 'Switch to dark theme' : 'Switch to light theme'
        );
      }
      try {
        localStorage.setItem('modiprincekr-theme', next);
      } catch (e) {}
    }

    applyTheme(root.getAttribute('data-theme') || 'dark');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const current = root.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ------------------------------------------------------------------------
     Spring Scroll Reveal & 3D Perspective Card Tilt
     ------------------------------------------------------------------------ */
  function initScrollAndTilt() {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    document.documentElement.classList.add('js-ready');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add('is-revealed');
      });
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer =
      window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isCoarsePointer) return;

    document.querySelectorAll('.tilt-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-x', (-py * 3.8).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', (px * 3.8).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-lift', '-2px');
      });

      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--tilt-lift', '0px');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Toast & Clipboard Utilities
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch (e) {}
    }
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function bindCopyButton(btn, getText, toastMessage) {
    if (!btn) return;
    const labelEl = btn.querySelector('span');
    const originalLabel = labelEl ? labelEl.textContent : '';

    btn.addEventListener('click', async function () {
      const value = getText();
      const copied = await copyText(value);
      if (copied) {
        if (labelEl) labelEl.textContent = 'Copied!';
        showToast(toastMessage(value));
        setTimeout(function () {
          if (labelEl) labelEl.textContent = originalLabel;
        }, 1800);
      } else {
        showToast('Could not copy automatically — please copy manually');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Tactile Keypad Study & 4-Skin Switcher
     ------------------------------------------------------------------------ */
  function initDialpadStudy() {
    const readout = document.getElementById('dialpad-readout');
    const clearBtn = document.getElementById('dialpad-clear');
    const keys = document.querySelectorAll('.dial-key');
    if (!readout || !keys.length) return;

    const DEFAULT_READOUT = 'Ready • 240+ prefs';
    let buffer = '';

    function renderBuffer() {
      if (!buffer) {
        readout.textContent = DEFAULT_READOUT;
        return;
      }
      if (buffer === '*#06#') {
        readout.textContent = 'GPL-3.0 • Android 17';
        return;
      }
      readout.textContent = buffer;
    }

    keys.forEach(function (keyBtn) {
      keyBtn.addEventListener('click', function () {
        const digit = keyBtn.getAttribute('data-key') || '';
        buffer = buffer.length < 16 ? buffer + digit : buffer.slice(1) + digit;
        keyBtn.classList.add('is-pressed');
        setTimeout(function () {
          keyBtn.classList.remove('is-pressed');
        }, 140);
        renderBuffer();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        buffer = buffer.slice(0, -1);
        renderBuffer();
      });
    }
  }

  function initSkinSwitcher() {
    const tabs = document.querySelectorAll('.skin-tab');
    const preview = document.getElementById('skin-preview');
    const workspaceEl = document.getElementById('skin-workspace');
    const titleEl = document.getElementById('skin-title');
    const descEl = document.getElementById('skin-desc');
    const chipEl = document.getElementById('skin-chip');

    if (!tabs.length || !preview) return;

    const SKINS = {
      thedialer: {
        workspace: 'WORKSPACE: THE-DIALER',
        title: 'Tactile Obsidian Grid',
        desc: 'Isolated preferences, liquid blur & crisp punch-hole physics',
        chip: 'HD VoLTE'
      },
      eyeos: {
        workspace: 'WORKSPACE: EYEOS UI',
        title: 'Translucent Glass Layer',
        desc: 'Frosted depth sheets, dynamic contact cards & smooth spring motion',
        chip: 'SHIZUKU READY'
      },
      expressive: {
        workspace: 'WORKSPACE: MATERIAL EXPRESSIVE',
        title: 'Material You Dynamic Tones',
        desc: 'Adaptive wallpaper color tokens, bold shapes & expressive calls',
        chip: 'MONET 17'
      },
      oxygen: {
        workspace: 'WORKSPACE: OXYGENOS',
        title: 'Minimal Speed Dial Canvas',
        desc: 'Clean geometric hierarchy, quick gesture tiles & zero-lag call log',
        chip: 'REC ON'
      }
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const key = tab.getAttribute('data-skin') || 'thedialer';
        const data = SKINS[key] || SKINS.thedialer;

        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        preview.setAttribute('data-skin', key);
        if (workspaceEl) workspaceEl.textContent = data.workspace;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (chipEl) chipEl.textContent = data.chip;
      });
    });
  }

  /* ------------------------------------------------------------------------
     5-Card Kinetic Spatial Morphing Carousel + Local SS/SR Preview + Lightbox
     ------------------------------------------------------------------------ */
  function buildFallbackVisual(fallbackKey) {
    const key = fallbackKey || 'skins';
    const art = document.createElement('div');
    art.className = 'fallback-art fallback-' + key;

    if (key === 'skins') {
      art.innerHTML =
        '<div class="mock-chip-row">' +
        '<span class="mock-chip">The-Dialer</span>' +
        '<span class="mock-chip">EyeOS</span>' +
        '<span class="mock-chip">Expressive</span>' +
        '<span class="mock-chip">OxygenOS</span>' +
        '</div>' +
        '<div class="mock-bar accent"></div>' +
        '<div class="mock-bar short"></div>';
    } else if (key === 'ghost') {
      art.innerHTML =
        '<div class="mock-chip-row">' +
        '<span class="mock-chip">SIM 1: GHOST</span>' +
        '<span class="mock-chip">SHIZUKU UID 2000</span>' +
        '</div>' +
        '<div class="mock-bar accent"></div>' +
        '<div class="mock-bar short"></div>';
    } else if (key === 'qr') {
      art.innerHTML =
        '<div class="mock-chip-row">' +
        '<span class="mock-chip">vCard QR</span>' +
        '<span class="mock-chip">Punch-Hole PFP</span>' +
        '</div>' +
        '<div class="mock-bar"></div>' +
        '<div class="mock-bar accent short"></div>';
    } else {
      art.innerHTML =
        '<div class="mock-chip-row">' +
        '<span class="mock-chip">240+ Prefs</span>' +
        '<span class="mock-chip">Call Rec</span>' +
        '<span class="mock-chip">SMS Suite</span>' +
        '</div>' +
        '<div class="mock-bar accent"></div>' +
        '<div class="mock-bar"></div>';
    }
    return art;
  }

  function buildCoreVisual(item) {
    const wrap = document.createElement('div');
    wrap.className = 'kinetic-core-visual';
    const dots = new Array(25).fill('<span></span>').join('');
    wrap.innerHTML =
      '<div class="dot-matrix-orbit" aria-hidden="true">' +
      dots +
      '</div>' +
      '<span class="core-pill">' +
      escapeHtml(item.title || 'The-Dialer • v16.6') +
      '</span>';
    return wrap;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initKineticCarousel() {
    const stage = document.getElementById('kinetic-stage');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const toggleBtn = document.getElementById('carousel-toggle');
    const localInput = document.getElementById('local-media-input');
    const activeLabel = document.getElementById('kinetic-active-label');

    const lightbox = document.getElementById('media-lightbox');
    const lbBackdrop = document.getElementById('lightbox-backdrop');
    const lbClose = document.getElementById('lightbox-close');
    const lbTitle = document.getElementById('lightbox-title');
    const lbBadge = document.getElementById('lightbox-badge');
    const lbBody = document.getElementById('lightbox-body');
    const lbSubtitle = document.getElementById('lightbox-subtitle');

    if (!stage) return;

    let mediaItems = DEFAULT_MEDIA.items.slice(0, 5);
    let intervalMs = DEFAULT_MEDIA.intervalMs || 3500;
    let isPlaying = true;
    let timerId = null;
    let cardStates = []; // tracks slot index 0..4 and resolved visual state
    const objectUrls = [];

    function openLightbox(item, state) {
      if (!lightbox || !lbBody) return;
      stopAuto();
      lbBody.innerHTML = '';
      if (lbTitle) lbTitle.textContent = item.title || 'The-Dialer';
      if (lbBadge) lbBadge.textContent = item.badge || 'PREVIEW';
      if (lbSubtitle) lbSubtitle.textContent = item.subtitle || '';

      if (item.type === 'core') {
        const coreClone = buildCoreVisual(item);
        coreClone.style.width = '100%';
        coreClone.style.minHeight = '280px';
        lbBody.appendChild(coreClone);
      } else if (state.hasRealMedia && item.type === 'video') {
        const video = document.createElement('video');
        video.src = item.src;
        video.controls = true;
        video.autoplay = true;
        video.loop = true;
        video.playsInline = true;
        lbBody.appendChild(video);
      } else if (state.hasRealMedia && item.type === 'image') {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.title || 'App screenshot';
        lbBody.appendChild(img);
      } else {
        const fallbackClone = buildFallbackVisual(item.fallbackKey);
        fallbackClone.style.width = '100%';
        fallbackClone.style.minHeight = '260px';
        fallbackClone.style.padding = '32px';
        lbBody.appendChild(fallbackClone);
      }

      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      if (lbBody) lbBody.innerHTML = '';
      document.body.style.overflow = '';
      if (isPlaying) startAuto();
    }

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    function renderCards() {
      stage.innerHTML = '';
      cardStates = mediaItems.map(function (item, idx) {
        const card = document.createElement('article');
        card.className = 'kinetic-card';
        card.setAttribute('data-slot', String(idx));
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Inspect ' + (item.title || 'card'));

        const mediaLayer = document.createElement('div');
        mediaLayer.className = 'kinetic-media-layer';

        const state = { item, card, slot: idx, hasRealMedia: false };

        function showFallback() {
          state.hasRealMedia = false;
          card.classList.add('is-fallback');
          mediaLayer.innerHTML = '';
          if (item.type === 'core') {
            mediaLayer.appendChild(buildCoreVisual(item));
          } else {
            mediaLayer.appendChild(buildFallbackVisual(item.fallbackKey));
          }
          appendOverlay();
        }

        function appendOverlay() {
          if (item.type === 'core') return;
          const overlay = document.createElement('div');
          overlay.className = 'kinetic-overlay';
          overlay.innerHTML =
            '<span class="kinetic-badge">' +
            escapeHtml(item.badge || 'THE-DIALER') +
            '</span>' +
            '<h3 class="kinetic-title">' +
            escapeHtml(item.title || '') +
            '</h3>' +
            '<p class="kinetic-subtitle">' +
            escapeHtml(item.subtitle || '') +
            '</p>';
          mediaLayer.appendChild(overlay);
        }

        if (item.type === 'core') {
          showFallback();
        } else if (item.type === 'video') {
          const video = document.createElement('video');
          video.className = 'kinetic-real-media';
          video.muted = true;
          video.loop = true;
          video.autoplay = true;
          video.playsInline = true;
          video.preload = 'metadata';
          video.src = item.src;
          video.addEventListener('loadeddata', function () {
            state.hasRealMedia = true;
            card.classList.remove('is-fallback');
          });
          video.addEventListener('error', showFallback);
          mediaLayer.appendChild(video);
          appendOverlay();
        } else {
          const img = document.createElement('img');
          img.className = 'kinetic-real-media';
          img.alt = item.title || 'The-Dialer preview';
          img.loading = 'lazy';
          img.src = item.src;
          img.addEventListener('load', function () {
            state.hasRealMedia = true;
            card.classList.remove('is-fallback');
          });
          img.addEventListener('error', showFallback);
          mediaLayer.appendChild(img);
          appendOverlay();
        }

        card.appendChild(mediaLayer);
        card.addEventListener('click', function () {
          openLightbox(item, state);
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(item, state);
          }
        });

        stage.appendChild(card);
        return state;
      });
      updateFocusLabel();
    }

    function updateFocusLabel() {
      if (!activeLabel) return;
      const center = cardStates.find(function (s) {
        return s.slot === 2;
      });
      if (center) {
        activeLabel.textContent =
          'Focused: ' + center.item.title + ' • Tap any card to open Lightbox';
      }
    }

    function rotateSlots(delta) {
      const len = cardStates.length;
      if (!len) return;
      cardStates.forEach(function (st) {
        st.slot = (st.slot + delta + len) % len;
        st.card.setAttribute('data-slot', String(st.slot));
      });
      updateFocusLabel();
    }

    function startAuto() {
      stopAuto();
      if (
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      timerId = setInterval(function () {
        rotateSlots(1);
      }, intervalMs);
    }

    function stopAuto() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        rotateSlots(-1);
        if (isPlaying) startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        rotateSlots(1);
        if (isPlaying) startAuto();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isPlaying = !isPlaying;
        toggleBtn.setAttribute('aria-pressed', String(!isPlaying));
        toggleBtn.setAttribute(
          'aria-label',
          isPlaying ? 'Pause morphing carousel' : 'Play morphing carousel'
        );
        if (isPlaying) {
          startAuto();
        } else {
          stopAuto();
        }
      });
    }

    if (localInput) {
      localInput.addEventListener('change', function () {
        const files = Array.from(localInput.files || []);
        if (!files.length) return;

        const nonCoreSlots = [0, 1, 3, 4];
        let applied = 0;
        files.slice(0, 4).forEach(function (file, i) {
          const slotIdx = nonCoreSlots[i];
          const url = URL.createObjectURL(file);
          objectUrls.push(url);
          const isVideo = file.type.startsWith('video/');
          mediaItems[slotIdx] = {
            id: 'local-' + i,
            type: isVideo ? 'video' : 'image',
            src: url,
            title: file.name.replace(/\.[^.]+$/, ''),
            subtitle: isVideo ? 'Local Screen Recording' : 'Local App Screenshot',
            badge: isVideo ? 'LOCAL SR' : 'LOCAL SS',
            fallbackKey: 'skins'
          };
          applied++;
        });

        renderCards();
        if (isPlaying) startAuto();
        showToast('Loaded ' + applied + ' local SS/SR item(s) into carousel!');
      });
    }

    renderCards();
    startAuto();

    fetch('./assets/media/media.json', {
      headers: { Accept: 'application/json' },
      cache: 'no-cache'
    })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (data && Array.isArray(data.items) && data.items.length === 5) {
          mediaItems = data.items;
          if (typeof data.intervalMs === 'number' && data.intervalMs >= 1500) {
            intervalMs = data.intervalMs;
          }
          renderCards();
          if (isPlaying) startAuto();
        }
      })
      .catch(function () {});
  }

  /* ------------------------------------------------------------------------
     Offline-Safe ISO/IEC 18004 Fallback Encoder (used only if QRCode CDN is unavailable)
     ------------------------------------------------------------------------ */
  const FallbackQR = (function () {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) {
      return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
    }

    function rsCompute(data, ecCount) {
      let poly = [1];
      for (let i = 0; i < ecCount; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      const res = new Uint8Array(data.length + ecCount);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < poly.length; j++) res[i + j] ^= gfMul(poly[j], coef);
        }
      }
      return res.slice(data.length);
    }

    const SPECS_M = [
      null,
      [16, 10, 1, 16, 0, 0, 0],
      [28, 16, 1, 28, 0, 0, 7],
      [44, 26, 1, 44, 0, 0, 7],
      [64, 18, 2, 32, 0, 0, 7],
      [86, 24, 2, 43, 0, 0, 7],
      [108, 16, 4, 27, 0, 0, 7],
      [124, 18, 4, 31, 0, 0, 0],
      [154, 22, 2, 38, 2, 39, 0]
    ];

    const ALIGN = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42]];

    function encode(text) {
      const bytes = new TextEncoder().encode(text);
      let v = 1;
      for (; v <= 8; v++) {
        if (bytes.length <= SPECS_M[v][0] - 2) break;
      }
      const spec = SPECS_M[v];
      const bits = [];
      const push = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
      };
      push(4, 4);
      push(bytes.length, 8);
      for (let i = 0; i < bytes.length; i++) push(bytes[i], 8);
      const maxBits = spec[0] * 8;
      for (let i = 0; i < Math.min(4, maxBits - bits.length); i++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      for (let p = 0; bits.length < maxBits; p++) push(p % 2 ? 0x11 : 0xec, 8);

      const cws = new Uint8Array(spec[0]);
      for (let i = 0; i < spec[0]; i++) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
        cws[i] = b;
      }

      const [, ecPer, g1B, g1L, g2B, g2L, rem] = spec;
      const dBlocks = [];
      const eBlocks = [];
      let off = 0;
      for (let i = 0; i < g1B; i++) {
        const blk = cws.slice(off, off + g1L);
        off += g1L;
        dBlocks.push(blk);
        eBlocks.push(rsCompute(blk, ecPer));
      }
      for (let i = 0; i < g2B; i++) {
        const blk = cws.slice(off, off + g2L);
        off += g2L;
        dBlocks.push(blk);
        eBlocks.push(rsCompute(blk, ecPer));
      }
      const out = [];
      for (let i = 0; i < Math.max(g1L, g2L); i++) {
        for (let b = 0; b < dBlocks.length; b++) {
          if (i < dBlocks[b].length) {
            for (let k = 7; k >= 0; k--) out.push((dBlocks[b][i] >>> k) & 1);
          }
        }
      }
      for (let i = 0; i < ecPer; i++) {
        for (let b = 0; b < eBlocks.length; b++) {
          for (let k = 7; k >= 0; k--) out.push((eBlocks[b][i] >>> k) & 1);
        }
      }
      for (let i = 0; i < rem; i++) out.push(0);

      const size = 17 + 4 * v;
      const mod = Array.from({ length: size }, () => new Uint8Array(size));
      const fn = Array.from({ length: size }, () => new Uint8Array(size));
      const setF = (r, c, val) => {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          mod[r][c] = val ? 1 : 0;
          fn[r][c] = 1;
        }
      };
      const finder = (top, left) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const inO = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const onB = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inI = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            setF(top + dr, left + dc, inO && (onB || inI));
          }
        }
      };
      finder(0, 0);
      finder(0, size - 7);
      finder(size - 7, 0);
      ALIGN[v].forEach((rc) =>
        ALIGN[v].forEach((cc) => {
          if (!fn[rc][cc]) {
            for (let dr = -2; dr <= 2; dr++) {
              for (let dc = -2; dc <= 2; dc++) {
                setF(rc + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
              }
            }
          }
        })
      );
      for (let i = 8; i < size - 8; i++) {
        if (!fn[6][i]) setF(6, i, i % 2 === 0);
        if (!fn[i][6]) setF(i, 6, i % 2 === 0);
      }
      setF(4 * v + 9, 8, 1);
      for (let i = 0; i < 9; i++) {
        if (!fn[8][i]) setF(8, i, 0);
        if (!fn[i][8]) setF(i, 8, 0);
      }
      for (let i = size - 8; i < size; i++) {
        if (!fn[8][i]) setF(8, i, 0);
        if (!fn[i][8]) setF(i, 8, 0);
      }
      if (v >= 7) {
        let r = v;
        for (let i = 0; i < 12; i++) r = (r << 1) ^ (((r >>> 11) & 1) * 0x1f25);
        const vb = (v << 12) | r;
        for (let i = 0; i < 18; i++) {
          const bit = (vb >>> i) & 1;
          setF(size - 11 + (i % 3), Math.floor(i / 3), bit);
          setF(Math.floor(i / 3), size - 11 + (i % 3), bit);
        }
      }

      let bi = 0;
      let up = true;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let step = 0; step < size; step++) {
          const r = up ? size - 1 - step : step;
          for (let o = 0; o < 2; o++) {
            const c = right - o;
            if (!fn[r][c]) mod[r][c] = bi < out.length ? out[bi++] : 0;
          }
        }
        up = !up;
      }

      // Apply mask 0 & format bits for M+mask0 (0x5412)
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!fn[r][c] && (r + c) % 2 === 0) mod[r][c] ^= 1;
        }
      }
      const fmt = 0x5412;
      for (let i = 0; i <= 5; i++) mod[8][i] = (fmt >>> i) & 1;
      mod[8][7] = (fmt >>> 6) & 1;
      mod[8][8] = (fmt >>> 7) & 1;
      mod[7][8] = (fmt >>> 8) & 1;
      for (let i = 9; i < 15; i++) mod[14 - i][8] = (fmt >>> i) & 1;
      for (let i = 0; i < 8; i++) mod[8][size - 1 - i] = (fmt >>> i) & 1;
      for (let i = 8; i < 15; i++) mod[size - 15 + i][8] = (fmt >>> i) & 1;

      return { size, mod };
    }

    function drawCanvas(canvas, text) {
      const { size, mod } = encode(text);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.width;
      const margin = 2;
      const total = size + margin * 2;
      const cell = Math.floor(w / total);
      const offset = Math.floor((w - cell * size) / 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, w);
      ctx.fillStyle = '#000000';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (mod[r][c]) ctx.fillRect(offset + c * cell, offset + r * cell, cell, cell);
        }
      }
    }

    return { drawCanvas };
  })();

  /* ------------------------------------------------------------------------
     Dynamic Donate Config, Amount Quick-Chips, QR Canvas & Save PNG
     ------------------------------------------------------------------------ */
  function buildUpiUri(config, amount) {
    const pa = (config.upiId || DEFAULT_CONFIG.upiId).trim();
    const pn = encodeURIComponent((config.upiPayeeName || DEFAULT_CONFIG.upiPayeeName).trim());
    let uri = 'upi://pay?pa=' + pa + '&pn=' + pn + '&cu=INR';
    if (amount) {
      uri += '&am=' + encodeURIComponent(amount);
    }
    return uri;
  }

  function renderUpiQr(uri) {
    const canvas = document.getElementById('upi-qr-canvas');
    if (!canvas) return;

    if (window.QRCode && typeof window.QRCode.toCanvas === 'function') {
      window.QRCode.toCanvas(
        canvas,
        uri,
        {
          width: 240,
          margin: 2,
          errorCorrectionLevel: 'M',
          color: { dark: '#000000', light: '#FFFFFF' }
        },
        function (err) {
          if (err) {
            FallbackQR.drawCanvas(canvas, uri);
          }
        }
      );
    } else {
      FallbackQR.drawCanvas(canvas, uri);
    }
  }

  function applyConfigToDom(config) {
    activeConfig = { ...DEFAULT_CONFIG, ...config };

    const upiUri = buildUpiUri(activeConfig, selectedAmount);
    const upiIdText = document.getElementById('upi-id-text');
    const upiPayLink = document.getElementById('upi-pay-link');
    const bmacLink = document.getElementById('bmac-link');
    const bmacPreview = document.getElementById('bmac-url-preview');
    const ghSponsorLink = document.getElementById('github-sponsor-link');
    const ghStarLink = document.getElementById('github-star-link');

    if (upiIdText) upiIdText.textContent = activeConfig.upiId;
    if (upiPayLink) upiPayLink.setAttribute('href', upiUri);
    renderUpiQr(upiUri);

    if (bmacLink) bmacLink.setAttribute('href', activeConfig.buyMeACoffeeUrl);
    if (bmacPreview) {
      bmacPreview.textContent = activeConfig.buyMeACoffeeUrl.replace(/^https?:\/\//, '');
    }

    if (ghSponsorLink) ghSponsorLink.setAttribute('href', activeConfig.githubProfileUrl);
    if (ghStarLink) ghStarLink.setAttribute('href', activeConfig.githubRepoUrl);

    document.querySelectorAll('[data-link="githubProfile"]').forEach(function (el) {
      el.setAttribute('href', activeConfig.githubProfileUrl);
    });
    document.querySelectorAll('[data-link="githubRepo"]').forEach(function (el) {
      el.setAttribute('href', activeConfig.githubRepoUrl);
    });
    document.querySelectorAll('[data-link="githubReleases"]').forEach(function (el) {
      el.setAttribute('href', activeConfig.githubRepoUrl.replace(/\/+$/, '') + '/releases');
    });
    document.querySelectorAll('[data-link="telegram"]').forEach(function (el) {
      el.setAttribute('href', activeConfig.telegramUrl);
    });
    document.querySelectorAll('[data-link="buyMeACoffee"]').forEach(function (el) {
      el.setAttribute('href', activeConfig.buyMeACoffeeUrl);
    });
  }

  function initDonationControls() {
    const chips = document.querySelectorAll('.amount-chip');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        selectedAmount = chip.getAttribute('data-amount') || '';
        chips.forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        applyConfigToDom(activeConfig);
        showToast(
          selectedAmount
            ? 'UPI QR updated for ₹' + selectedAmount
            : 'UPI QR updated for any amount'
        );
      });
    });

    const saveBtn = document.getElementById('save-qr-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        const srcCanvas = document.getElementById('upi-qr-canvas');
        if (!srcCanvas) return;

        // Add 18px solid white quiet-zone padding in exported PNG
        const pad = 18;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = srcCanvas.width + pad * 2;
        outCanvas.height = srcCanvas.height + pad * 2;
        const ctx = outCanvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);
        ctx.drawImage(srcCanvas, pad, pad);

        const link = document.createElement('a');
        const suffix = selectedAmount ? '-' + selectedAmount : '';
        link.download = 'modiprincekr-upi-qr' + suffix + '.png';
        link.href = outCanvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Saved scannable UPI QR PNG!');
      });
    }
  }

  async function loadDonateConfig() {
    applyConfigToDom(DEFAULT_CONFIG);
    try {
      const response = await fetch('./donate.json', {
        headers: { Accept: 'application/json' },
        cache: 'no-cache'
      });
      if (!response.ok) return;
      const remote = await response.json();
      if (remote && typeof remote === 'object') {
        applyConfigToDom(remote);
      }
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initScrollAndTilt();
    initDialpadStudy();
    initSkinSwitcher();
    initKineticCarousel();
    initDonationControls();
    loadDonateConfig();

    window.addEventListener('load', function () {
      applyConfigToDom(activeConfig);
    });

    bindCopyButton(
      document.getElementById('copy-upi-btn'),
      function () {
        return activeConfig.upiId;
      },
      function (val) {
        return 'Copied! UPI ID: ' + val;
      }
    );

    bindCopyButton(
      document.getElementById('copy-bmac-btn'),
      function () {
        return activeConfig.buyMeACoffeeUrl;
      },
      function () {
        return 'Copied! Buy Me a Coffee link ready';
      }
    );
  });
})();
