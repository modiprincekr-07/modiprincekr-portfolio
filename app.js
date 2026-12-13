/* ==========================================================================
   Prince Kumar Modi (@modiprincekr) — Portfolio & Donation Hub Runtime
   Zero-dependency vanilla JS + ISO/IEC 18004 QR SVG encoder
   ========================================================================== */

(function () {
  'use strict';

  const DEFAULT_CONFIG = {
    creatorName: 'Prince Kumar Modi',
    handle: '@modiprincekr',
    upiId: '7044050521-1@nyes',
    upiPayeeName: 'Prince Kumar Modi',
    buyMeACoffeeUrl: 'https://buymeacoffee.com/modiprince5',
    githubProfileUrl: 'https://github.com/modiprincekr-0',
    githubRepoUrl: 'https://github.com/modiprincekr-0/The-Dialer',
    telegramUrl: 'https://t.me/modiprincekr'
  };

  let activeConfig = { ...DEFAULT_CONFIG };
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
        metaTheme.setAttribute('content', next === 'light' ? '#FAFAFA' : '#0A0A0C');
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
      } catch (e) {
        /* Ignore storage quota/privacy mode errors */
      }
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
      } catch (e) {
        /* Fallback below */
      }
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
     Tactile Keypad Study (Hero Companion Card)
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
        if (buffer.length < 16) {
          buffer += digit;
        } else {
          buffer = buffer.slice(1) + digit;
        }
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

  /* ------------------------------------------------------------------------
     The-Dialer Interactive 4-Skin Switcher
     ------------------------------------------------------------------------ */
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
     Pure Vanilla JS ISO/IEC 18004 QR Code Generator (Level M, Byte Mode, V1-V10)
     ------------------------------------------------------------------------ */
  const QR = (function () {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      EXP[i] = EXP[i - 255];
    }

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return EXP[LOG[a] + LOG[b]];
    }

    function rsGenerator(degree) {
      let poly = [1];
      for (let i = 0; i < degree; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    }

    function rsCompute(data, ecCount) {
      const gen = rsGenerator(ecCount);
      const res = new Uint8Array(data.length + ecCount);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return res.slice(data.length);
    }

    // Version specs for Error Correction Level M (V1 .. V10)
    // [totalDataCodewords, ecPerBlock, g1Blocks, g1Len, g2Blocks, g2Len, remainderBits]
    const SPECS_M = [
      null,
      [16, 10, 1, 16, 0, 0, 0],
      [28, 16, 1, 28, 0, 0, 7],
      [44, 26, 1, 44, 0, 0, 7],
      [64, 18, 2, 32, 0, 0, 7],
      [86, 24, 2, 43, 0, 0, 7],
      [108, 16, 4, 27, 0, 0, 7],
      [124, 18, 4, 31, 0, 0, 0],
      [154, 22, 2, 38, 2, 39, 0],
      [182, 22, 3, 36, 2, 37, 0],
      [216, 26, 4, 43, 1, 44, 0]
    ];

    const ALIGN_COORDS = [
      [],
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50]
    ];

    function pickVersion(byteLength) {
      for (let v = 1; v <= 10; v++) {
        const countBits = v < 10 ? 8 : 16;
        const maxBytes = Math.floor((SPECS_M[v][0] * 8 - 4 - countBits) / 8);
        if (byteLength <= maxBytes) return v;
      }
      throw new Error('QR payload exceeds supported length');
    }

    function encodeBits(bytes, version) {
      const spec = SPECS_M[version];
      const totalData = spec[0];
      const bits = [];

      function pushBits(val, len) {
        for (let i = len - 1; i >= 0; i--) {
          bits.push((val >>> i) & 1);
        }
      }

      pushBits(0b0100, 4); // Byte mode
      pushBits(bytes.length, version < 10 ? 8 : 16);
      for (let i = 0; i < bytes.length; i++) {
        pushBits(bytes[i], 8);
      }

      const maxBits = totalData * 8;
      const terminator = Math.min(4, maxBits - bits.length);
      for (let i = 0; i < terminator; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const padBytes = [0xec, 0x11];
      let padIdx = 0;
      while (bits.length < maxBits) {
        pushBits(padBytes[padIdx % 2], 8);
        padIdx++;
      }

      const codewords = new Uint8Array(totalData);
      for (let i = 0; i < totalData; i++) {
        let b = 0;
        for (let j = 0; j < 8; j++) {
          b = (b << 1) | bits[i * 8 + j];
        }
        codewords[i] = b;
      }
      return codewords;
    }

    function buildFinalBits(codewords, version) {
      const [, ecPerBlock, g1Blocks, g1Len, g2Blocks, g2Len, remBits] = SPECS_M[version];
      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;

      for (let i = 0; i < g1Blocks; i++) {
        const block = codewords.slice(offset, offset + g1Len);
        offset += g1Len;
        dataBlocks.push(block);
        ecBlocks.push(rsCompute(block, ecPerBlock));
      }
      for (let i = 0; i < g2Blocks; i++) {
        const block = codewords.slice(offset, offset + g2Len);
        offset += g2Len;
        dataBlocks.push(block);
        ecBlocks.push(rsCompute(block, ecPerBlock));
      }

      const outBits = [];
      const maxDataLen = Math.max(g1Len, g2Len);
      for (let i = 0; i < maxDataLen; i++) {
        for (let b = 0; b < dataBlocks.length; b++) {
          if (i < dataBlocks[b].length) {
            const cw = dataBlocks[b][i];
            for (let k = 7; k >= 0; k--) outBits.push((cw >>> k) & 1);
          }
        }
      }
      for (let i = 0; i < ecPerBlock; i++) {
        for (let b = 0; b < ecBlocks.length; b++) {
          const cw = ecBlocks[b][i];
          for (let k = 7; k >= 0; k--) outBits.push((cw >>> k) & 1);
        }
      }
      for (let i = 0; i < remBits; i++) outBits.push(0);
      return outBits;
    }

    function createMatrix(version) {
      const size = 17 + 4 * version;
      const modules = Array.from({ length: size }, () => new Uint8Array(size));
      const isFunction = Array.from({ length: size }, () => new Uint8Array(size));

      function setFunc(r, c, val) {
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        modules[r][c] = val ? 1 : 0;
        isFunction[r][c] = 1;
      }

      function drawFinder(top, left) {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const r = top + dr;
            const c = left + dc;
            if (r < 0 || r >= size || c < 0 || c >= size) continue;
            const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const onOuterBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            setFunc(r, c, inOuter && (onOuterBorder || inInner));
          }
        }
      }

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      // Alignment patterns
      const coords = ALIGN_COORDS[version];
      for (let i = 0; i < coords.length; i++) {
        for (let j = 0; j < coords.length; j++) {
          const rCenter = coords[i];
          const cCenter = coords[j];
          if (isFunction[rCenter][cCenter]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dist = Math.max(Math.abs(dr), Math.abs(dc));
              setFunc(rCenter + dr, cCenter + dc, dist !== 1);
            }
          }
        }
      }

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        const dark = i % 2 === 0;
        if (!isFunction[6][i]) setFunc(6, i, dark);
        if (!isFunction[i][6]) setFunc(i, 6, dark);
      }

      // Dark module
      setFunc(4 * version + 9, 8, 1);

      // Reserve format info
      for (let i = 0; i < 9; i++) {
        if (!isFunction[8][i]) setFunc(8, i, 0);
        if (!isFunction[i][8]) setFunc(i, 8, 0);
      }
      for (let i = size - 8; i < size; i++) {
        if (!isFunction[8][i]) setFunc(8, i, 0);
        if (i < size - 7 || !isFunction[i][8]) setFunc(i, 8, 0);
      }

      // Reserve & write version info for V7+
      if (version >= 7) {
        let rem = version;
        for (let i = 0; i < 12; i++) {
          rem = (rem << 1) ^ (((rem >>> 11) & 1) * 0x1f25);
        }
        const verBits = (version << 12) | rem;
        for (let i = 0; i < 18; i++) {
          const bit = (verBits >>> i) & 1;
          const a = size - 11 + (i % 3);
          const b = Math.floor(i / 3);
          setFunc(a, b, bit);
          setFunc(b, a, bit);
        }
      }

      return { size, modules, isFunction };
    }

    function placeData(matrix, dataBits) {
      const { size, modules, isFunction } = matrix;
      let bitIdx = 0;
      let upward = true;

      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let step = 0; step < size; step++) {
          const r = upward ? size - 1 - step : step;
          for (let offset = 0; offset < 2; offset++) {
            const c = right - offset;
            if (!isFunction[r][c]) {
              modules[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
            }
          }
        }
        upward = !upward;
      }
    }

    function applyMask(matrix, maskId) {
      const { size, modules, isFunction } = matrix;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (isFunction[r][c]) continue;
          let invert = false;
          switch (maskId) {
            case 0: invert = (r + c) % 2 === 0; break;
            case 1: invert = r % 2 === 0; break;
            case 2: invert = c % 3 === 0; break;
            case 3: invert = (r + c) % 3 === 0; break;
            case 4: invert = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
            case 5: invert = ((r * c) % 2) + ((r * c) % 3) === 0; break;
            case 6: invert = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
            case 7: invert = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
          }
          if (invert) modules[r][c] ^= 1;
        }
      }
    }

    function writeFormatBits(matrix, maskId) {
      const { size, modules } = matrix;
      // ECC M = 00
      const data = maskId;
      let rem = data;
      for (let i = 0; i < 10; i++) {
        rem = (rem << 1) ^ (((rem >>> 9) & 1) * 0x537);
      }
      const bits = ((data << 10) | rem) ^ 0x5412;

      for (let i = 0; i <= 5; i++) modules[8][i] = (bits >>> i) & 1;
      modules[8][7] = (bits >>> 6) & 1;
      modules[8][8] = (bits >>> 7) & 1;
      modules[7][8] = (bits >>> 8) & 1;
      for (let i = 9; i < 15; i++) modules[14 - i][8] = (bits >>> i) & 1;

      for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = (bits >>> i) & 1;
      for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = (bits >>> i) & 1;
    }

    function penaltyScore(matrix) {
      const { size, modules } = matrix;
      let penalty = 0;

      // N1: 5+ consecutive same color in row/col
      for (let r = 0; r < size; r++) {
        let runColor = modules[r][0];
        let runLen = 1;
        for (let c = 1; c < size; c++) {
          if (modules[r][c] === runColor) {
            runLen++;
          } else {
            if (runLen >= 5) penalty += 3 + (runLen - 5);
            runColor = modules[r][c];
            runLen = 1;
          }
        }
        if (runLen >= 5) penalty += 3 + (runLen - 5);
      }
      for (let c = 0; c < size; c++) {
        let runColor = modules[0][c];
        let runLen = 1;
        for (let r = 1; r < size; r++) {
          if (modules[r][c] === runColor) {
            runLen++;
          } else {
            if (runLen >= 5) penalty += 3 + (runLen - 5);
            runColor = modules[r][c];
            runLen = 1;
          }
        }
        if (runLen >= 5) penalty += 3 + (runLen - 5);
      }

      // N2: 2x2 blocks
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const sum = modules[r][c] + modules[r][c + 1] + modules[r + 1][c] + modules[r + 1][c + 1];
          if (sum === 0 || sum === 4) penalty += 3;
        }
      }

      // N3: finder-like patterns 1:1:3:1:1 with 4 light modules
      function checkLine(arr) {
        let score = 0;
        for (let i = 0; i <= arr.length - 11; i++) {
          if (
            arr[i] === 1 && arr[i + 1] === 0 && arr[i + 2] === 1 &&
            arr[i + 3] === 1 && arr[i + 4] === 1 && arr[i + 5] === 0 &&
            arr[i + 6] === 1 && arr[i + 7] === 0 && arr[i + 8] === 0 &&
            arr[i + 9] === 0 && arr[i + 10] === 0
          ) score += 40;
          if (
            arr[i] === 0 && arr[i + 1] === 0 && arr[i + 2] === 0 &&
            arr[i + 3] === 0 && arr[i + 4] === 1 && arr[i + 5] === 0 &&
            arr[i + 6] === 1 && arr[i + 7] === 1 && arr[i + 8] === 1 &&
            arr[i + 9] === 0 && arr[i + 10] === 1
          ) score += 40;
        }
        return score;
      }

      for (let r = 0; r < size; r++) penalty += checkLine(modules[r]);
      for (let c = 0; c < size; c++) {
        const col = new Uint8Array(size);
        for (let r = 0; r < size; r++) col[r] = modules[r][c];
        penalty += checkLine(col);
      }

      // N4: dark module balance
      let darkCount = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) darkCount += modules[r][c];
      }
      const pct = (darkCount * 100) / (size * size);
      const k = Math.floor(Math.abs(pct - 50) / 5);
      penalty += k * 10;

      return penalty;
    }

    function encode(text) {
      const bytes = new TextEncoder().encode(text);
      const version = pickVersion(bytes.length);
      const codewords = encodeBits(bytes, version);
      const finalBits = buildFinalBits(codewords, version);

      let bestMatrix = null;
      let bestScore = Infinity;

      for (let mask = 0; mask < 8; mask++) {
        const candidate = createMatrix(version);
        placeData(candidate, finalBits);
        applyMask(candidate, mask);
        writeFormatBits(candidate, mask);
        const score = penaltyScore(candidate);
        if (score < bestScore) {
          bestScore = score;
          bestMatrix = candidate;
        }
      }

      return bestMatrix;
    }

    function toSvgString(text, quietZone = 3) {
      const matrix = encode(text);
      const size = matrix.size;
      const total = size + quietZone * 2;
      const paths = [];

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (matrix.modules[r][c]) {
            paths.push('M' + (c + quietZone) + ',' + (r + quietZone) + 'h1v1h-1z');
          }
        }
      }

      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
        total +
        ' ' +
        total +
        '" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect width="100%" height="100%" fill="#FFFFFF"/>' +
        '<path d="' +
        paths.join('') +
        '" fill="#0A0A0C"/>' +
        '</svg>'
      );
    }

    return { encode, toSvgString };
  })();

  /* ------------------------------------------------------------------------
     Dynamic Donate Configuration & QR Rendering
     ------------------------------------------------------------------------ */
  function buildUpiUri(config) {
    const pa = (config.upiId || DEFAULT_CONFIG.upiId).trim();
    const pn = encodeURIComponent((config.upiPayeeName || DEFAULT_CONFIG.upiPayeeName).trim());
    return 'upi://pay?pa=' + pa + '&pn=' + pn + '&cu=INR';
  }

  function applyConfigToDom(config) {
    activeConfig = { ...DEFAULT_CONFIG, ...config };

    const upiUri = buildUpiUri(activeConfig);
    const upiIdText = document.getElementById('upi-id-text');
    const upiPayLink = document.getElementById('upi-pay-link');
    const qrContainer = document.getElementById('upi-qr-container');
    const bmacLink = document.getElementById('bmac-link');
    const bmacPreview = document.getElementById('bmac-url-preview');
    const ghSponsorLink = document.getElementById('github-sponsor-link');
    const ghStarLink = document.getElementById('github-star-link');

    if (upiIdText) upiIdText.textContent = activeConfig.upiId;
    if (upiPayLink) upiPayLink.setAttribute('href', upiUri);

    if (qrContainer) {
      try {
        qrContainer.innerHTML = QR.toSvgString(upiUri, 3);
      } catch (err) {
        qrContainer.textContent = activeConfig.upiId;
      }
    }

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
    } catch (e) {
      /* Inline fallback already applied */
    }
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initDialpadStudy();
    initSkinSwitcher();
    loadDonateConfig();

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
