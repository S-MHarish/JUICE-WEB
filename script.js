(function () {
  'use strict';

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  /* ============================================================
     PART A: CORA SLIDER (unchanged)
     ============================================================ */
  const FLAVOURS = [
    {
      name: 'Berry',
      bg: '#C2B0DC',
      sheet: './assets/berry-cora.png',
      items: [
        [233, 60, 598, 917],
        [1209, 272, 569, 573],
        [265, 1230, 579, 572],
        [1192, 1192, 626, 641]
      ],
      bottle: { x: 518, y: 138, w: 372 },
      pieces: [
        { item: 2, x: 383, y: 178, w: 104, rot: 0, mirror: false, layer: 'fruit' },
        { item: 3, x: 960, y: 232, w: 118, rot: 0, mirror: false, layer: 'fruit' },
        { item: 1, x: 295, y: 478, w: 129, rot: -8, mirror: false, layer: 'fruit' },
        { item: 1, x: 1247, y: 455, w: 123, rot: 15, mirror: false, layer: 'fruit' },
        { item: 2, x: 968, y: 590, w: 110, rot: 30, mirror: false, layer: 'fruit' },
        { item: 1, x: -15, y: 590, w: 255, rot: 0, mirror: false, layer: 'corner' },
        { item: 3, x: 1282, y: 40, w: 200, rot: 0, mirror: false, layer: 'corner' }
      ]
    },
    {
      name: 'Kiwi',
      bg: '#B4D58A',
      sheet: './assets/kiwi-cora.png',
      items: [
        [217, 90, 610, 874],
        [1204, 257, 619, 601],
        [250, 1197, 619, 522],
        [1200, 1186, 633, 650]
      ],
      bottle: { x: 504, y: 135, w: 403 },
      pieces: [
        { item: 2, x: 376, y: 170, w: 144, rot: -150, mirror: true, layer: 'fruit' },
        { item: 3, x: 960, y: 228, w: 152, rot: 0, mirror: false, layer: 'fruit' },
        { item: 1, x: 303, y: 460, w: 168, rot: 0, mirror: false, layer: 'fruit' },
        { item: 2, x: 1187, y: 462, w: 148, rot: -25, mirror: false, layer: 'fruit' },
        { item: 2, x: 946, y: 606, w: 150, rot: 10, mirror: true, layer: 'fruit' },
        { item: 1, x: -10, y: 575, w: 260, rot: 0, mirror: false, layer: 'corner' },
        { item: 3, x: 1285, y: 30, w: 200, rot: 0, mirror: false, layer: 'corner' }
      ]
    },
    {
      name: 'Banana',
      bg: '#F3DA8A',
      sheet: './assets/banana-cora.png',
      items: [
        [194, 76, 579, 873],
        [1205, 228, 596, 597],
        [230, 1181, 624, 648],
        [1193, 1182, 646, 659]
      ],
      bottle: { x: 512, y: 135, w: 383 },
      pieces: [
        { item: 1, x: 387, y: 147, w: 123, rot: 0, mirror: false, layer: 'fruit' },
        { item: 2, x: 970, y: 223, w: 136, rot: -10, mirror: true, layer: 'fruit' },
        { item: 3, x: 298, y: 483, w: 132, rot: 15, mirror: false, layer: 'fruit' },
        { item: 2, x: 1245, y: 462, w: 150, rot: 20, mirror: false, layer: 'fruit' },
        { item: 3, x: 950, y: 582, w: 130, rot: -12, mirror: false, layer: 'fruit' },
        { item: 3, x: 0, y: 585, w: 235, rot: 0, mirror: false, layer: 'corner' },
        { item: 1, x: 1280, y: 30, w: 190, rot: 0, mirror: false, layer: 'corner' }
      ]
    },
    {
      name: 'Strawberry',
      bg: '#F2AFC0',
      sheet: './assets/strawberry-cora.png',
      items: [
        [226, 88, 594, 887],
        [1190, 216, 561, 653],
        [257, 1168, 604, 662],
        [1240, 1169, 632, 686]
      ],
      bottle: { x: 512, y: 135, w: 386 },
      pieces: [
        { item: 1, x: 372, y: 142, w: 128, rot: 0, mirror: false, layer: 'fruit' },
        { item: 2, x: 955, y: 225, w: 117, rot: 20, mirror: false, layer: 'fruit' },
        { item: 3, x: 290, y: 455, w: 140, rot: -10, mirror: false, layer: 'fruit' },
        { item: 3, x: 1250, y: 432, w: 135, rot: 15, mirror: false, layer: 'fruit' },
        { item: 2, x: 962, y: 558, w: 146, rot: -15, mirror: false, layer: 'fruit' },
        { item: 1, x: -10, y: 555, w: 245, rot: 0, mirror: false, layer: 'corner' },
        { item: 1, x: 1285, y: 35, w: 200, rot: 20, mirror: false, layer: 'corner' }
      ]
    }
  ];

  const SHADOWS = [
    { cx: 345, cy: 650, w: 170, h: 24 },
    { cx: 720, cy: 708, w: 320, h: 30 },
    { cx: 1318, cy: 638, w: 160, h: 22 },
    { cx: 1045, cy: 760, w: 150, h: 22 }
  ];

  const COVER_TABLE = [
    [0, 0], [0.031, 0.006], [0.134, 0.012], [0.206, 0.023],
    [0.278, 0.047], [0.34, 0.07], [0.412, 0.105], [0.485, 0.158],
    [0.546, 0.246], [0.583, 0.55], [0.62, 0.825], [0.69, 0.9],
    [0.79, 0.94], [0.85, 0.956], [0.93, 0.975], [1, 1]
  ];

  const PARALLAX_FACTORS = {
    word: 0.40,
    shadow: 0.30,
    bottle: 0.15,
    fruit: 0.55,
    corner: 0.75
  };

  const WIPE_DURATION = 970;
  const AUTOPLAY_INTERVAL = 2600;
  const INTERACTION_PAUSE = 6000;
  const STRAWBERRY_INDEX = 3;

  const stage = document.getElementById('stage');
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const tabUnderline = document.getElementById('tab-underline');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const uiRoot = document.getElementById('ui');
  const uiLogo = document.getElementById('ui-logo');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');

  const slideRecords = [];
  let currentIndex = 0;
  let isTransitioning = false;
  let currentU = 1;
  let isMobileMode = false;
  let lastInteractionTime = 0;
  let introAnimations = [];
  let introDone = false;

  let stableH = window.innerHeight;
  let lastW = window.innerWidth;

  function applyCropStyle(el, sheet, box, targetW) {
    const [bx, by, bw, bh] = box;
    const s = targetW / bw;
    const h = bh * s;
    const bgSize = 2048 * s;
    const bgX = -bx * s;
    const bgY = -by * s;

    el.style.width = `calc(${targetW} * var(--u))`;
    el.style.height = `calc(${h.toFixed(4)} * var(--u))`;
    el.style.backgroundImage = `url("${sheet}")`;
    el.style.backgroundSize = `calc(${bgSize.toFixed(4)} * var(--u)) calc(${bgSize.toFixed(4)} * var(--u))`;
    el.style.backgroundPosition = `calc(${bgX.toFixed(4)} * var(--u)) calc(${bgY.toFixed(4)} * var(--u))`;
    el.style.backgroundRepeat = 'no-repeat';
  }

  function buildSlides() {
    FLAVOURS.forEach((flavour, idx) => {
      const section = document.createElement('section');
      section.className = 'slide' + (idx === 0 ? ' is-active' : '');
      section.style.backgroundColor = flavour.bg;
      section.setAttribute('aria-label', flavour.name);
      section.setAttribute('aria-hidden', idx === 0 ? 'false' : 'true');

      const frame = document.createElement('div');
      frame.className = 'frame';

      const layerWord = document.createElement('div');
      layerWord.className = 'layer layer-word';
      const wordEl = document.createElement('h1');
      wordEl.className = 'word';
      wordEl.textContent = flavour.name;
      layerWord.appendChild(wordEl);

      const layerShadow = document.createElement('div');
      layerShadow.className = 'layer layer-shadow';
      SHADOWS.forEach((sh) => {
        const shEl = document.createElement('div');
        shEl.className = 'floor-shadow';
        shEl.style.left = `calc(${sh.cx - sh.w / 2} * var(--u))`;
        shEl.style.top = `calc(${sh.cy - sh.h / 2} * var(--u))`;
        shEl.style.width = `calc(${sh.w} * var(--u))`;
        shEl.style.height = `calc(${sh.h} * var(--u))`;
        layerShadow.appendChild(shEl);
      });

      const layerBottle = document.createElement('div');
      layerBottle.className = 'layer layer-bottle';
      const bottleEl = document.createElement('div');
      bottleEl.className = 'bottle';
      bottleEl.style.left = `calc(${flavour.bottle.x} * var(--u))`;
      bottleEl.style.top = `calc(${flavour.bottle.y} * var(--u))`;
      applyCropStyle(bottleEl, flavour.sheet, flavour.items[0], flavour.bottle.w);
      layerBottle.appendChild(bottleEl);

      const layerFruit = document.createElement('div');
      layerFruit.className = 'layer layer-fruit';

      const layerCorner = document.createElement('div');
      layerCorner.className = 'layer layer-corner';

      flavour.pieces.forEach((p) => {
        const outer = document.createElement('div');
        outer.className = 'piece' + (p.mirror ? ' is-mirrored' : '');
        outer.style.left = `calc(${p.x} * var(--u))`;
        outer.style.top = `calc(${p.y} * var(--u))`;

        const box = flavour.items[p.item];
        const s = p.w / box[2];
        const h = box[3] * s;
        outer.style.width = `calc(${p.w} * var(--u))`;
        outer.style.height = `calc(${h.toFixed(4)} * var(--u))`;

        const inner = document.createElement('div');
        inner.className = 'piece-inner';
        applyCropStyle(inner, flavour.sheet, box, p.w);
        inner.style.width = '100%';
        inner.style.height = '100%';

        const dur = (3.2 + Math.random() * 1.8).toFixed(3);
        const delay = (-Math.random() * 4.0).toFixed(3);
        inner.style.setProperty('--rot', `${p.rot}deg`);
        inner.style.setProperty('--bob-dur', `${dur}s`);
        inner.style.setProperty('--bob-delay', `${delay}s`);

        outer.appendChild(inner);
        if (p.layer === 'corner') {
          layerCorner.appendChild(outer);
        } else {
          layerFruit.appendChild(outer);
        }
      });

      frame.appendChild(layerWord);
      frame.appendChild(layerShadow);
      frame.appendChild(layerBottle);
      frame.appendChild(layerFruit);
      frame.appendChild(layerCorner);
      section.appendChild(frame);
      stage.appendChild(section);

      slideRecords.push({
        section,
        frame,
        wordEl,
        layers: {
          word: layerWord,
          shadow: layerShadow,
          bottle: layerBottle,
          fruit: layerFruit,
          corner: layerCorner
        }
      });
    });
  }

  function measureInkWidthAt100(word, letterSpacingEm) {
    measureCtx.font = '700 100px Poppins, system-ui, sans-serif';
    if ('letterSpacing' in measureCtx) {
      measureCtx.letterSpacing = `${letterSpacingEm * 100}px`;
    }
    const m = measureCtx.measureText(word);
    let width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    if (!Number.isFinite(width) || width <= 0) {
      width = m.width;
    }
    return width;
  }

  function layoutWords() {
    const vw = window.innerWidth;
    const maxDefaultWidth = isMobileMode
      ? Math.min(1440, vw / currentU) * 0.92
      : 1330;
    const targetTightWidth = isMobileMode
      ? Math.min(1440, vw / currentU) * 0.92
      : 1400;

    FLAVOURS.forEach((flavour, i) => {
      const wordEl = slideRecords[i].wordEl;
      const inkDefault100 = measureInkWidthAt100(flavour.name, 0.005);
      const widthAt445 = inkDefault100 * 4.45;

      let F = 445;
      let letterSpacing = '0.005em';

      if (widthAt445 > maxDefaultWidth) {
        letterSpacing = '-0.035em';
        const inkTight100 = measureInkWidthAt100(flavour.name, -0.035);
        F = Math.min(445, (targetTightWidth * 100) / inkTight100);
      }

      const baseline = 403.5 + (0.698 * F) / 2;
      const top = baseline - 0.85 * F;

      wordEl.style.fontSize = `calc(${F.toFixed(4)} * var(--u))`;
      wordEl.style.top = `calc(${top.toFixed(4)} * var(--u))`;
      wordEl.style.letterSpacing = letterSpacing;
    });
  }

  function updateUnderline(index) {
    const activeTab = tabs[index];
    if (!activeTab) return;
    tabUnderline.style.width = `${activeTab.offsetWidth}px`;
    tabUnderline.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function updateScaleAndLayout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    isMobileMode = vw <= 820 || vh > vw;

    const isPortraitStory = vw <= 820 || (vh > vw && vw <= 1100);
    if (!isPortraitStory || vw !== lastW || Math.abs(vh - stableH) > 120) {
      stableH = vh;
      lastW = vw;
    }

    document.documentElement.classList.toggle('is-mobile', isMobileMode);
    document.documentElement.classList.toggle('pt', isPortraitStory);
    document.documentElement.style.setProperty('--H', `${stableH}px`);

    let u;
    let fy = 0;
    if (isMobileMode) {
      u = Math.max(0.1, Math.min(vw / 640, (vh - 200) / 620));
      fy = 8;
    } else {
      u = Math.min(vw / 1440, vh / 900);
      fy = 0;
    }

    currentU = u;
    document.documentElement.style.setProperty('--u', `${u}px`);
    document.documentElement.style.setProperty('--fy', `${fy}px`);

    layoutWords();
    updateUnderline(currentIndex);
  }

  function cover(t) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    for (let i = 0; i < COVER_TABLE.length - 1; i++) {
      const [t0, c0] = COVER_TABLE[i];
      const [t1, c1] = COVER_TABLE[i + 1];
      if (t >= t0 && t <= t1) {
        const u = (t - t0) / (t1 - t0);
        const s = u * u * (3 - 2 * u);
        return c0 + (c1 - c0) * s;
      }
    }
    return 1;
  }

  function easeOutQuad(x) {
    return 1 - (1 - x) * (1 - x);
  }

  function cancelIntroAnimations() {
    if (introDone) return;
    introDone = true;
    introAnimations.forEach((anim) => {
      try {
        anim.finish();
        anim.cancel();
      } catch (_) {
        // ignore
      }
    });
    introAnimations = [];
    document.querySelectorAll('.is-intro-hidden').forEach((el) => {
      el.classList.remove('is-intro-hidden');
      el.style.opacity = '';
      el.style.translate = '';
    });
  }

  function setActiveTab(index) {
    tabs.forEach((tab, i) => {
      if (i === index) {
        tab.setAttribute('aria-current', 'true');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
    updateUnderline(index);
  }

  function goTo(targetIndex, dir, instant) {
    if (isTransitioning || targetIndex === currentIndex) return;
    cancelIntroAnimations();

    const fromIndex = currentIndex;
    const fromSlide = slideRecords[fromIndex];
    const toSlide = slideRecords[targetIndex];

    setActiveTab(targetIndex);

    if (reducedMotionQuery.matches || instant) {
      fromSlide.section.classList.remove('is-active', 'is-incoming');
      fromSlide.section.setAttribute('aria-hidden', 'true');
      toSlide.section.classList.add('is-active');
      toSlide.section.classList.remove('is-incoming');
      toSlide.section.setAttribute('aria-hidden', 'false');
      currentIndex = targetIndex;
      return;
    }

    isTransitioning = true;
    toSlide.section.classList.add('is-incoming');
    toSlide.section.setAttribute('aria-hidden', 'false');

    const frameW = 1440 * currentU;
    const startTime = performance.now();

    Object.keys(PARALLAX_FACTORS).forEach((key) => {
      const offset = dir * PARALLAX_FACTORS[key] * frameW;
      toSlide.layers[key].style.transform = `translateX(${offset}px)`;
    });

    function step(now) {
      const elapsed = now - startTime;
      const t = elapsed / WIPE_DURATION;
      const c = cover(t);

      if (dir === 1) {
        fromSlide.section.style.clipPath = `inset(0 ${c * 100}% 0 0)`;
      } else {
        fromSlide.section.style.clipPath = `inset(0 0 0 ${c * 100}%)`;
      }

      const driftX = -dir * c * 0.14 * frameW;
      Object.keys(fromSlide.layers).forEach((key) => {
        fromSlide.layers[key].style.transform = `translateX(${driftX}px)`;
      });

      const rawK = Math.max(0, Math.min(1, (t - 0.5) / 0.42));
      const k = easeOutQuad(rawK);
      Object.keys(PARALLAX_FACTORS).forEach((key) => {
        const offset = dir * (1 - k) * PARALLAX_FACTORS[key] * frameW;
        toSlide.layers[key].style.transform = `translateX(${offset}px)`;
      });

      if (t < 1 || rawK < 1) {
        requestAnimationFrame(step);
      } else {
        fromSlide.section.classList.remove('is-active', 'is-incoming');
        fromSlide.section.setAttribute('aria-hidden', 'true');
        fromSlide.section.style.clipPath = '';
        Object.keys(fromSlide.layers).forEach((key) => {
          fromSlide.layers[key].style.transform = '';
        });

        toSlide.section.classList.remove('is-incoming');
        toSlide.section.classList.add('is-active');
        Object.keys(toSlide.layers).forEach((key) => {
          toSlide.layers[key].style.transform = '';
        });

        currentIndex = targetIndex;
        isTransitioning = false;
      }
    }

    requestAnimationFrame(step);
  }

  function recordInteraction() {
    lastInteractionTime = performance.now();
  }

  function enterStoryFromSlider() {
    const target = stableH;
    if (reducedMotionQuery.matches) {
      window.scrollTo(0, target);
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }

  function scrollBackToSlider(targetIndex) {
    wasInStrawberrySection = false;
    suppressStrawberryReturn = true;
    if (typeof targetIndex === 'number' && targetIndex !== currentIndex) {
      const dir = targetIndex > currentIndex ? 1 : -1;
      goTo(targetIndex, dir, true);
    }
    if (reducedMotionQuery.matches) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function nextFlavour(fromUser) {
    if (fromUser) recordInteraction();
    if (currentIndex === STRAWBERRY_INDEX) {
      if (fromUser) enterStoryFromSlider();
      return;
    }
    goTo(currentIndex + 1, 1);
  }

  function prevFlavour(fromUser) {
    if (fromUser) recordInteraction();
    const prevIdx = (currentIndex - 1 + FLAVOURS.length) % FLAVOURS.length;
    goTo(prevIdx, -1);
  }

  function runOpeningSequence() {
    if (introDone) return;
    updateScaleAndLayout();

    if (reducedMotionQuery.matches) {
      cancelIntroAnimations();
      return;
    }

    const easing = 'cubic-bezier(0.22, 0.8, 0.3, 1)';
    const frameW = 1440 * currentU;
    const berryLayers = slideRecords[0].layers;

    Object.keys(PARALLAX_FACTORS).forEach((key) => {
      const el = berryLayers[key];
      const startX = PARALLAX_FACTORS[key] * frameW;
      const anim = el.animate(
        [
          { transform: `translateX(${startX}px)` },
          { transform: 'translateX(0px)' }
        ],
        { duration: 900, delay: 0, easing, fill: 'both' }
      );
      anim.onfinish = () => anim.cancel();
      introAnimations.push(anim);
    });

    const uiSequence = [
      { el: uiLogo, delay: 250 },
      { el: document.getElementById('ui-tabs'), delay: 330 },
      { el: btnPrev, delay: 490 },
      { el: document.getElementById('ui-shop'), delay: 570 },
      { el: btnNext, delay: 650 }
    ];

    let remaining = uiSequence.length;
    uiSequence.forEach(({ el, delay }) => {
      el.classList.remove('is-intro-hidden');
      const anim = el.animate(
        [
          { opacity: 0, translate: '0 14px' },
          { opacity: 1, translate: '0 0' }
        ],
        { duration: 1000, delay, easing, fill: 'both' }
      );
      anim.onfinish = () => {
        anim.cancel();
        remaining -= 1;
        if (remaining === 0) {
          introDone = true;
          introAnimations = [];
        }
      };
      introAnimations.push(anim);
    });
  }

  /* ============================================================
     PART B: STRAWBERRY SECTION (pinned 300vh, coraex-1080p-sharp.mp4)
     Native 1920x1080, 24 fps, 240 frames, non-green backdrop -> no key.
     ============================================================ */
  const strawberrySection = document.getElementById('strawberry-section');
  const coraCanvas = document.getElementById('cora-canvas');
  const coraCtx = coraCanvas.getContext('2d', { alpha: false });
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const VIDEO_SRC = './assets/coraex-1080p-sharp.mp4';

  let decodedFrames = [];
  let totalFrames = 0;
  let sourceFps = 24;
  let targetP = 0;
  let currentP = 0;
  let lastDrawnIdx = -1;
  let wasInStrawberrySection = false;
  let suppressStrawberryReturn = false;

  function drawFrame(bmp) {
    if (!bmp || !coraCtx) return;
    coraCtx.imageSmoothingEnabled = true;
    coraCtx.imageSmoothingQuality = 'high';
    coraCtx.drawImage(bmp, 0, 0, coraCanvas.width, coraCanvas.height);
  }

  // Lightweight ISO BMFF (MP4) reader for single-pass WebCodecs VideoDecoder
  function parseMp4VideoTrack(buffer) {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);

    function readType(pos) {
      return String.fromCharCode(bytes[pos], bytes[pos + 1], bytes[pos + 2], bytes[pos + 3]);
    }

    function findBoxes(start, end) {
      const list = [];
      let pos = start;
      while (pos + 8 <= end) {
        let size = view.getUint32(pos);
        const type = readType(pos + 4);
        let hdr = 8;
        if (size === 1) {
          size = Number(view.getBigUint64(pos + 8));
          hdr = 16;
        } else if (size === 0) {
          size = end - pos;
        }
        if (size < hdr || pos + size > end) break;
        list.push({ type, start: pos + hdr, end: pos + size });
        pos += size;
      }
      return list;
    }

    function firstChild(start, end, type) {
      return findBoxes(start, end).find((b) => b.type === type) || null;
    }

    const moov = firstChild(0, buffer.byteLength, 'moov');
    if (!moov) throw new Error('Missing moov box');

    const traks = findBoxes(moov.start, moov.end).filter((b) => b.type === 'trak');
    let videoStbl = null;
    let timescale = 90000;
    let durationTicks = 0;
    let width = 0;
    let height = 0;

    for (const trak of traks) {
      const mdia = firstChild(trak.start, trak.end, 'mdia');
      if (!mdia) continue;
      const hdlr = firstChild(mdia.start, mdia.end, 'hdlr');
      if (!hdlr || readType(hdlr.start + 8) !== 'vide') continue;
      const tkhd = firstChild(trak.start, trak.end, 'tkhd');
      if (tkhd) {
        const ver = view.getUint8(tkhd.start);
        const wOff = tkhd.start + (ver === 1 ? 88 : 76);
        width = view.getUint32(wOff) >>> 16;
        height = view.getUint32(wOff + 4) >>> 16;
      }
      const mdhd = firstChild(mdia.start, mdia.end, 'mdhd');
      if (mdhd) {
        const ver = view.getUint8(mdhd.start);
        timescale = view.getUint32(mdhd.start + (ver === 1 ? 20 : 12));
        durationTicks = ver === 1
          ? Number(view.getBigUint64(mdhd.start + 24))
          : view.getUint32(mdhd.start + 16);
      }
      const minf = firstChild(mdia.start, mdia.end, 'minf');
      videoStbl = minf ? firstChild(minf.start, minf.end, 'stbl') : null;
      break;
    }
    if (!videoStbl) throw new Error('Missing video stbl');

    const stsd = firstChild(videoStbl.start, videoStbl.end, 'stsd');
    if (!stsd) throw new Error('Missing stsd');
    const entryStart = stsd.start + 8;
    const entrySize = view.getUint32(entryStart);
    const avcC = firstChild(entryStart + 86, entryStart + entrySize, 'avcC');
    if (!avcC) throw new Error('Missing avcC');
    const avcCBytes = bytes.slice(avcC.start, avcC.end);
    const hex2 = (n) => n.toString(16).padStart(2, '0');
    const codec = `avc1.${hex2(avcCBytes[1])}${hex2(avcCBytes[2])}${hex2(avcCBytes[3])}`;

    // Sample sizes (stsz)
    const stsz = firstChild(videoStbl.start, videoStbl.end, 'stsz');
    const fixedSize = view.getUint32(stsz.start + 4);
    const sampleCount = view.getUint32(stsz.start + 8);
    const sizes = new Uint32Array(sampleCount);
    for (let i = 0; i < sampleCount; i++) {
      sizes[i] = fixedSize || view.getUint32(stsz.start + 12 + i * 4);
    }

    // Chunk offsets (stco or co64)
    const stco = firstChild(videoStbl.start, videoStbl.end, 'stco');
    const co64 = firstChild(videoStbl.start, videoStbl.end, 'co64');
    const chunkOffsets = [];
    if (stco) {
      const cnt = view.getUint32(stco.start + 4);
      for (let i = 0; i < cnt; i++) chunkOffsets.push(view.getUint32(stco.start + 8 + i * 4));
    } else if (co64) {
      const cnt = view.getUint32(co64.start + 4);
      for (let i = 0; i < cnt; i++) chunkOffsets.push(Number(view.getBigUint64(co64.start + 8 + i * 8)));
    }

    // Sample-to-chunk (stsc)
    const stsc = firstChild(videoStbl.start, videoStbl.end, 'stsc');
    const stscCount = view.getUint32(stsc.start + 4);
    const stscEntries = [];
    for (let i = 0; i < stscCount; i++) {
      const base = stsc.start + 8 + i * 12;
      stscEntries.push({
        firstChunk: view.getUint32(base),
        samplesPerChunk: view.getUint32(base + 4)
      });
    }

    // Sample durations (stts)
    const stts = firstChild(videoStbl.start, videoStbl.end, 'stts');
    const sttsCount = view.getUint32(stts.start + 4);
    const deltas = [];
    for (let i = 0; i < sttsCount; i++) {
      const cnt = view.getUint32(stts.start + 8 + i * 8);
      const d = view.getUint32(stts.start + 12 + i * 8);
      for (let j = 0; j < cnt; j++) deltas.push(d);
    }

    // Composition time offsets (ctts) for B-frame presentation order
    const cttsOffsets = new Int32Array(sampleCount);
    const ctts = firstChild(videoStbl.start, videoStbl.end, 'ctts');
    if (ctts) {
      const ver = view.getUint8(ctts.start);
      const cnt = view.getUint32(ctts.start + 4);
      let idx = 0;
      for (let i = 0; i < cnt && idx < sampleCount; i++) {
        const sampleCnt = view.getUint32(ctts.start + 8 + i * 8);
        const off = ver === 1
          ? view.getInt32(ctts.start + 12 + i * 8)
          : view.getUint32(ctts.start + 12 + i * 8);
        for (let j = 0; j < sampleCnt && idx < sampleCount; j++) {
          cttsOffsets[idx++] = off;
        }
      }
    }

    // Sync samples (stss)
    const keyframes = new Set();
    const stss = firstChild(videoStbl.start, videoStbl.end, 'stss');
    if (stss) {
      const cnt = view.getUint32(stss.start + 4);
      for (let i = 0; i < cnt; i++) keyframes.add(view.getUint32(stss.start + 8 + i * 4) - 1);
    } else {
      for (let i = 0; i < sampleCount; i++) keyframes.add(i);
    }

    // Build sample table in decode order with true presentation timestamps (PTS)
    const samples = [];
    let sampleIdx = 0;
    let dtsTicks = 0;
    for (let c = 0; c < chunkOffsets.length && sampleIdx < sampleCount; c++) {
      const chunkNum = c + 1;
      let spc = stscEntries[0].samplesPerChunk;
      for (let e = 0; e < stscEntries.length; e++) {
        if (chunkNum >= stscEntries[e].firstChunk) spc = stscEntries[e].samplesPerChunk;
      }
      let offset = chunkOffsets[c];
      for (let s = 0; s < spc && sampleIdx < sampleCount; s++) {
        const size = sizes[sampleIdx];
        const durTick = deltas[sampleIdx] || deltas[deltas.length - 1] || 1;
        const ptsTick = dtsTicks + cttsOffsets[sampleIdx];
        samples.push({
          offset,
          size,
          isKey: keyframes.has(sampleIdx),
          timestamp: Math.round((ptsTick / timescale) * 1e6),
          duration: Math.round((durTick / timescale) * 1e6)
        });
        offset += size;
        dtsTicks += durTick;
        sampleIdx++;
      }
    }

    return { codec, description: avcCBytes, width, height, durationTicks, timescale, samples };
  }

  async function decodeWithWebCodecs() {
    const res = await fetch(VIDEO_SRC);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = await res.arrayBuffer();
    const track = parseMp4VideoTrack(buffer);
    const count = track.samples.length;
    totalFrames = count;
    decodedFrames = new Array(count).fill(null);

    if (track.durationTicks > 0 && track.timescale > 0) {
      sourceFps = count / (track.durationTicks / track.timescale);
    }

    if (track.width > 0 && track.height > 0) {
      coraCanvas.width = track.width;
      coraCanvas.height = track.height;
    }

    // Map each presentation timestamp to its true display frame index (handles B-frames)
    const sortedPts = track.samples.map((s) => s.timestamp).sort((a, b) => a - b);
    const ptsToIdx = new Map();
    for (let i = 0; i < sortedPts.length; i++) {
      ptsToIdx.set(sortedPts[i], i);
    }

    let fallbackOutIdx = 0;
    const bitmapPromises = [];

    const decoder = new VideoDecoder({
      output: (videoFrame) => {
        const idx = ptsToIdx.has(videoFrame.timestamp) ? ptsToIdx.get(videoFrame.timestamp) : fallbackOutIdx;
        fallbackOutIdx++;
        // Decode at full native resolution (no downscale)
        const p = createImageBitmap(videoFrame).then((bmp) => {
          decodedFrames[idx] = bmp;
          if (idx === 0 && lastDrawnIdx === -1) {
            drawFrame(bmp);
            lastDrawnIdx = 0;
          }
        });
        bitmapPromises.push(p);
        videoFrame.close();
      },
      error: (err) => {
        console.error('VideoDecoder error:', err);
      }
    });

    decoder.configure({
      codec: track.codec,
      codedWidth: track.width,
      codedHeight: track.height,
      description: track.description
    });

    const raw = new Uint8Array(buffer);
    for (let i = 0; i < count; i++) {
      while (decoder.decodeQueueSize > 32) {
        await new Promise((r) => setTimeout(r, 4));
      }
      const s = track.samples[i];
      decoder.decode(new EncodedVideoChunk({
        type: s.isKey ? 'key' : 'delta',
        timestamp: s.timestamp,
        duration: s.duration,
        data: raw.subarray(s.offset, s.offset + s.size)
      }));
    }

    await decoder.flush();
    decoder.close();
    await Promise.all(bitmapPromises);
  }

  async function decodeWithVideoFallback() {
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.src = VIDEO_SRC;

    await new Promise((resolve, reject) => {
      video.addEventListener('loadeddata', resolve, { once: true });
      video.addEventListener('error', () => reject(new Error('Video load failed')), { once: true });
    });

    const dur = video.duration;
    const fps = sourceFps || 24;
    const count = Math.max(2, Math.round(dur * fps));
    const outW = video.videoWidth || 1920;
    const outH = video.videoHeight || 1080;
    coraCanvas.width = outW;
    coraCanvas.height = outH;

    const off = document.createElement('canvas');
    off.width = outW;
    off.height = outH;
    const offCtx = off.getContext('2d');

    totalFrames = count;
    decodedFrames = new Array(count).fill(null);

    const seekTo = (t) => new Promise((resolve) => {
      const clamped = clamp(t, 0, Math.max(0, dur - 0.001));
      if (Math.abs(video.currentTime - clamped) < 0.001) {
        resolve();
        return;
      }
      video.addEventListener('seeked', resolve, { once: true });
      video.currentTime = clamped;
    });

    for (let i = 0; i < count; i++) {
      await seekTo((i / (count - 1)) * dur);
      offCtx.drawImage(video, 0, 0, outW, outH);
      const bmp = await createImageBitmap(off);
      decodedFrames[i] = bmp;
      if (i === 0 && lastDrawnIdx === -1) {
        drawFrame(bmp);
        lastDrawnIdx = 0;
      }
    }
    video.pause();
  }

  async function initCoraVideo() {
    if (typeof VideoDecoder === 'function' && typeof EncodedVideoChunk === 'function') {
      try {
        await decodeWithWebCodecs();
        return;
      } catch (err) {
        console.warn('WebCodecs decode unavailable, using fallback:', err);
      }
    }
    await decodeWithVideoFallback();
  }

  initCoraVideo();

  function computeTargetP() {
    const vh = Math.max(1, stableH);
    const scrollY = window.scrollY;
    if (scrollY > vh * 0.5) {
      if (!suppressStrawberryReturn) {
        wasInStrawberrySection = true;
      }
    } else if (scrollY <= 10) {
      suppressStrawberryReturn = false;
      if (wasInStrawberrySection) {
        wasInStrawberrySection = false;
        if (currentIndex !== STRAWBERRY_INDEX && !isTransitioning) {
          goTo(STRAWBERRY_INDEX, 1, true);
        }
      }
    }
    const rect = strawberrySection.getBoundingClientRect();
    const sectionTop = rect.top + scrollY;
    targetP = clamp((scrollY - sectionTop) / (2 * vh), 0, 1);
  }

  window.addEventListener('scroll', computeTargetP, { passive: true });
  window.addEventListener('resize', computeTargetP);
  computeTargetP();

  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (window.scrollY <= 10 && currentIndex === STRAWBERRY_INDEX && e.deltaY > 0) {
      e.preventDefault();
      enterStoryFromSlider();
    }
  }, { passive: false });

  function updateStrawberrySection() {
    if (reducedMotionQuery.matches) {
      currentP = targetP;
    } else {
      currentP += (targetP - currentP) * 0.15;
      if (Math.abs(targetP - currentP) < 0.0001) {
        currentP = targetP;
      }
    }

    if (totalFrames > 0) {
      const targetIdx = clamp(Math.round(currentP * (totalFrames - 1)), 0, totalFrames - 1);
      let drawIdx = targetIdx;
      let bmp = decodedFrames[drawIdx];
      if (!bmp) {
        for (let k = drawIdx - 1; k >= 0; k--) {
          if (decodedFrames[k]) {
            drawIdx = k;
            bmp = decodedFrames[k];
            break;
          }
        }
      }
      if (bmp && drawIdx !== lastDrawnIdx) {
        drawFrame(bmp);
        lastDrawnIdx = drawIdx;
      }
    }

    requestAnimationFrame(updateStrawberrySection);
  }

  requestAnimationFrame(updateStrawberrySection);

  /* ============================================================
     PART C: SPECIALTY DRINKS SECTION (pinned 200vh, ID cards)
     ============================================================ */
  const SPECIALTY_CARDS = [
    {
      num: '01 / 04',
      name: 'Berry',
      light: '#DFD4F0',
      bg: '#C2B0DC',
      sheet: './assets/berry-cora.png',
      box: [233, 60, 598, 917],
      tagline: 'Three berries, one deep and velvety sip.',
      special: 'A deep-berry blend of three berries.',
      ingredients: ['Blueberry', 'Raspberry', 'Blackberry'],
      health: 'Rich in antioxidants and fibre.',
      pair: 0,
      side: 'left'
    },
    {
      num: '02 / 04',
      name: 'Kiwi',
      light: '#D5EAB8',
      bg: '#B4D58A',
      sheet: './assets/kiwi-cora.png',
      box: [217, 90, 610, 874],
      tagline: 'Bright, tangy and green, with a light tea finish.',
      special: 'A bright, tangy green blend with a light tea note.',
      ingredients: ['Kiwi', 'Apple', 'Lime', 'Green tea'],
      health: 'A source of vitamin C.',
      pair: 0,
      side: 'right'
    },
    {
      num: '03 / 04',
      name: 'Banana',
      light: '#FBF0C3',
      bg: '#F3DA8A',
      sheet: './assets/banana-cora.png',
      box: [194, 76, 579, 873],
      tagline: 'Creamy, naturally sweet, no added sugar.',
      special: 'A creamy, naturally sweet blend with no added sugar.',
      ingredients: ['Banana', 'Natural yogurt', 'Honey'],
      health: 'A source of potassium.',
      pair: 1,
      side: 'left'
    },
    {
      num: '04 / 04',
      name: 'Strawberry',
      light: '#F9D2DD',
      bg: '#F2AFC0',
      sheet: './assets/strawberry-cora.png',
      box: [226, 88, 594, 887],
      tagline: 'Fresh, fruity and made with real strawberries.',
      special: 'A fresh, fruity blend with real strawberries.',
      ingredients: ['Strawberry', 'Banana', 'Apple'],
      health: 'A source of vitamin C.',
      pair: 1,
      side: 'right'
    }
  ];

  const specialtySection = document.getElementById('specialty-section');
  const specialtyDeck = document.getElementById('specialty-deck');
  const specialtyPairEls = [];
  const specialtyCardRefs = [];
  const allCardSlots = [];
  const phoneQuery = window.matchMedia('(max-width: 640px)');

  function applyCardCrop(el, sheet, box, targetH) {
    const [bx, by, bw, bh] = box;
    const s = targetH / bh;
    const targetW = bw * s;
    const bgSize = 2048 * s;
    const bgX = -bx * s;
    const bgY = -by * s;

    el.style.width = `calc(${targetW.toFixed(4)} * var(--cu))`;
    el.style.height = `calc(${targetH.toFixed(4)} * var(--cu))`;
    el.style.backgroundImage = `url("${sheet}")`;
    el.style.backgroundSize = `calc(${bgSize.toFixed(4)} * var(--cu)) calc(${bgSize.toFixed(4)} * var(--cu))`;
    el.style.backgroundPosition = `calc(${bgX.toFixed(4)} * var(--cu)) calc(${bgY.toFixed(4)} * var(--cu))`;
    el.style.backgroundRepeat = 'no-repeat';
  }

  for (let p = 0; p < 2; p++) {
    const pairEl = document.createElement('div');
    pairEl.className = 'specialty-pair';
    pairEl.dataset.pair = String(p);
    const cardsInPair = SPECIALTY_CARDS.filter((c) => c.pair === p);
    const refs = [];

    cardsInPair.forEach((data) => {
      const slot = document.createElement('div');
      slot.className = 'id-card-slot';

      const card = document.createElement('article');
      card.className = 'id-card';
      card.style.setProperty('--card-light', data.light);
      card.style.setProperty('--card-bg', data.bg);

      const top = document.createElement('div');
      top.className = 'id-card-top';
      const brand = document.createElement('span');
      brand.className = 'id-card-brand';
      brand.textContent = 'CORA';
      const num = document.createElement('span');
      num.className = 'id-card-num';
      num.textContent = `Specialty ${data.num}`;
      top.append(brand, num);

      const body = document.createElement('div');
      body.className = 'id-card-body';

      const visual = document.createElement('div');
      visual.className = 'id-card-visual';
      const halo = document.createElement('div');
      halo.className = 'id-card-halo';
      halo.setAttribute('aria-hidden', 'true');
      const bottle = document.createElement('div');
      bottle.className = 'id-card-bottle';
      bottle.setAttribute('role', 'img');
      bottle.setAttribute('aria-label', `CORA ${data.name} smoothie bottle`);
      applyCardCrop(bottle, data.sheet, data.box, 300);
      visual.append(halo, bottle);

      const info = document.createElement('div');
      info.className = 'id-card-info';
      const label = document.createElement('span');
      label.className = 'id-card-label';
      label.textContent = 'SPECIALTY';
      const title = document.createElement('h3');
      title.className = 'id-card-title';
      title.textContent = data.name;

      const tagline = document.createElement('p');
      tagline.className = 'id-card-tagline';
      tagline.textContent = data.tagline;

      const desc = document.createElement('p');
      desc.className = 'id-card-desc';
      desc.textContent = data.special;

      const pills = document.createElement('div');
      pills.className = 'id-card-pills';
      data.ingredients.forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'id-card-pill';
        chip.textContent = item;
        pills.appendChild(chip);
      });

      const divider = document.createElement('hr');
      divider.className = 'id-card-divider';
      divider.setAttribute('aria-hidden', 'true');

      const whyLabel = document.createElement('span');
      whyLabel.className = 'id-card-why-label';
      whyLabel.textContent = "Why it's good for you";

      const why = document.createElement('p');
      why.className = 'id-card-why';
      why.textContent = data.health;

      const cta = document.createElement('a');
      cta.href = '#shop';
      cta.className = 'id-card-cta';
      cta.textContent = 'Shop this flavour';

      info.append(label, title, tagline, desc, pills, divider, whyLabel, why, cta);
      body.append(visual, info);
      card.append(top, body);
      slot.appendChild(card);
      pairEl.appendChild(slot);

      const ref = { slot, card, side: data.side, sheenPlayed: false };
      refs.push(ref);
      allCardSlots.push(ref);
    });

    specialtyDeck.appendChild(pairEl);
    specialtyPairEls.push(pairEl);
    specialtyCardRefs.push(refs);
  }

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  let specTargetP = 0;
  let specCurrentP = 0;
  let lastSpecP = -1;

  function syncDesktopCu() {
    if (window.innerWidth > 1100) {
      const w = document.documentElement.clientWidth || window.innerWidth;
      const fit = Math.max(0.5, (w - 32 - 48) / 1360);
      specialtySection.style.setProperty('--cu', `${Math.min(currentU, fit).toFixed(4)}px`);
    } else {
      specialtySection.style.removeProperty('--cu');
    }
  }

  function computeSpecialtyTargetP() {
    syncDesktopCu();
    const vh = Math.max(1, stableH);
    const rect = specialtySection.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    specTargetP = clamp((window.scrollY - sectionTop) / vh, 0, 1);
  }

  function setCardSheen(ref, alpha) {
    if (alpha > 0.72 && !ref.sheenPlayed) {
      ref.card.classList.add('is-sheen');
      ref.sheenPlayed = true;
    } else if (alpha < 0.05 && ref.sheenPlayed) {
      ref.card.classList.remove('is-sheen');
      ref.sheenPlayed = false;
    }
  }

  function applySpecialtyState(p) {
    if (reducedMotionQuery.matches) {
      specialtyCardRefs[0].forEach(({ slot }) => {
        slot.style.transform = 'translate3d(0, 0, 0)';
        slot.style.opacity = '1';
      });
      specialtyPairEls[0].style.visibility = 'visible';
      specialtyPairEls[1].style.visibility = 'hidden';
      return;
    }

    // Phone: one card at a time across the pinned scroll (0-0.25, 0.25-0.50, 0.50-0.75, 0.75-1.00)
    if (phoneQuery.matches) {
      specialtyPairEls.forEach((pe) => { pe.style.visibility = 'visible'; });
      allCardSlots.forEach((ref, i) => {
        const start = i * 0.25;
        const end = start + 0.25;
        const enterDir = i % 2 === 0 ? -1 : 1;
        const exitDir = -enterDir;
        let shift = 1;
        let dir = enterDir;
        let alpha = 0;

        if (p >= start - 0.02 && p <= end + 0.02) {
          if (p < start + 0.09) {
            const u = easeOutCubic(clamp((p - start) / 0.09, 0, 1));
            shift = 1 - u;
            dir = enterDir;
            alpha = clamp(u * 1.4, 0, 1);
          } else if (p <= end - 0.08 || i === 3) {
            shift = 0;
            alpha = 1;
          } else {
            const u = easeOutCubic(clamp((p - (end - 0.08)) / 0.08, 0, 1));
            shift = u;
            dir = exitDir;
            alpha = 1 - u;
          }
        }

        ref.slot.style.visibility = alpha > 0.005 ? 'visible' : 'hidden';
        ref.slot.style.transform = `translate3d(${(dir * shift * 115).toFixed(3)}vw, 0, 0)`;
        ref.slot.style.opacity = alpha.toFixed(4);
        ref.slot.style.pointerEvents = alpha > 0.5 ? 'auto' : 'none';
        setCardSheen(ref, alpha);
      });
      return;
    }

    // Desktop & Tablet: Berry (left) + Kiwi (right), then Banana (left) + Strawberry (right)
    let p0Shift = 0;
    let p0Alpha = 1;
    if (p <= 0.40) {
      const u = easeOutCubic(clamp(p / 0.40, 0, 1));
      p0Shift = 1 - u;
      p0Alpha = clamp(u * 1.4, 0, 1);
    } else if (p < 0.50) {
      p0Shift = 0;
      p0Alpha = 1;
    } else {
      const u = easeOutCubic(clamp((p - 0.50) / 0.22, 0, 1));
      p0Shift = u;
      p0Alpha = 1 - u;
    }

    specialtyPairEls[0].style.visibility = p0Alpha > 0.005 ? 'visible' : 'hidden';
    specialtyCardRefs[0].forEach((ref) => {
      const dir = ref.side === 'left' ? -1 : 1;
      ref.slot.style.visibility = '';
      ref.slot.style.transform = `translate3d(${(dir * p0Shift * 115).toFixed(3)}vw, 0, 0)`;
      ref.slot.style.opacity = p0Alpha.toFixed(4);
      ref.slot.style.pointerEvents = p0Alpha > 0.5 ? 'auto' : 'none';
      setCardSheen(ref, p0Alpha);
    });

    let p1Shift = 1;
    let p1Alpha = 0;
    if (p >= 0.66) {
      const u = easeOutCubic(clamp((p - 0.66) / 0.30, 0, 1));
      p1Shift = 1 - u;
      p1Alpha = clamp(u * 1.4, 0, 1);
    }

    specialtyPairEls[1].style.visibility = p1Alpha > 0.005 ? 'visible' : 'hidden';
    specialtyCardRefs[1].forEach((ref) => {
      const dir = ref.side === 'left' ? -1 : 1;
      ref.slot.style.visibility = '';
      ref.slot.style.transform = `translate3d(${(dir * p1Shift * 115).toFixed(3)}vw, 0, 0)`;
      ref.slot.style.opacity = p1Alpha.toFixed(4);
      ref.slot.style.pointerEvents = p1Alpha > 0.5 ? 'auto' : 'none';
      setCardSheen(ref, p1Alpha);
    });
  }

  window.addEventListener('scroll', computeSpecialtyTargetP, { passive: true });
  window.addEventListener('resize', computeSpecialtyTargetP);
  computeSpecialtyTargetP();
  specCurrentP = specTargetP;
  applySpecialtyState(specCurrentP);
  lastSpecP = specCurrentP;

  function updateSpecialtySection() {
    if (reducedMotionQuery.matches) {
      specCurrentP = specTargetP;
    } else {
      specCurrentP += (specTargetP - specCurrentP) * 0.15;
      if (Math.abs(specTargetP - specCurrentP) < 0.0002) {
        specCurrentP = specTargetP;
      }
    }
    if (Math.abs(specCurrentP - lastSpecP) > 0.0001) {
      applySpecialtyState(specCurrentP);
      lastSpecP = specCurrentP;
    }
    requestAnimationFrame(updateSpecialtySection);
  }

  requestAnimationFrame(updateSpecialtySection);

  /* ============================================================
     PART C0: SHOP GRID CARDS
     ============================================================ */
  const SHOP_PRODUCTS = [
    {
      name: 'Berry',
      bg: '#C2B0DC',
      sheet: './assets/berry-cora.png',
      box: [233, 60, 598, 917],
      desc: 'Blueberry, raspberry, blackberry',
      price: '₹49'
    },
    {
      name: 'Kiwi',
      bg: '#B4D58A',
      sheet: './assets/kiwi-cora.png',
      box: [217, 90, 610, 874],
      desc: 'Kiwi, apple, lime, green tea',
      price: '₹49'
    },
    {
      name: 'Banana',
      bg: '#F3DA8A',
      sheet: './assets/banana-cora.png',
      box: [194, 76, 579, 873],
      desc: 'Banana, natural yogurt, honey',
      price: '₹49'
    },
    {
      name: 'Strawberry',
      bg: '#F2AFC0',
      sheet: './assets/strawberry-cora.png',
      box: [226, 88, 594, 887],
      desc: 'Strawberry, banana, apple',
      price: '₹49'
    }
  ];

  const CART_KEY = 'cora-cart';
  const WHATSAPP_NUMBER = '911234567777';
  const shopSection = document.getElementById('shop');
  const shopGrid = document.getElementById('shop-grid');
  const cartPill = document.getElementById('shop-cart-pill');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartCloseBtn = document.getElementById('cart-close');
  const cartBody = document.getElementById('cart-body');
  const cartFooter = document.getElementById('cart-footer');
  const cartTotalEl = document.getElementById('cart-total');
  const cartBottleCountEl = document.getElementById('cart-bottle-count');
  const cartBuyNow = document.getElementById('cart-buy-now');
  const cartContinueBtn = document.getElementById('cart-continue');

  function loadCart() {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((it) => it && typeof it.flavour === 'string' && Number(it.qty) > 0)
        .map((it) => ({
          flavour: it.flavour,
          price: 49,
          qty: Math.max(1, Math.round(Number(it.qty)))
        }));
    } catch (_) {
      return [];
    }
  }

  let cart = loadCart();

  function saveCart() {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {
      // Fall back to in-memory cart if localStorage is unavailable
    }
  }

  function buildWhatsAppUrl() {
    const parts = cart.map((it) => `${it.qty} x ${it.flavour} (₹${it.price * it.qty})`);
    const total = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
    const message = `Hi CORA, I want to order: ${parts.join(', ')}. Total ₹${total}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, it) => sum + it.qty, 0);
    const totalAmt = cart.reduce((sum, it) => sum + it.price * it.qty, 0);

    if (cartPill) {
      cartPill.textContent = `Cart (${totalQty})`;
    }
    if (cartTotalEl) {
      cartTotalEl.textContent = `₹${totalAmt}`;
    }
    if (cartBottleCountEl) {
      cartBottleCountEl.textContent = totalQty === 1 ? '1 bottle' : `${totalQty} bottles`;
    }
    if (cartBuyNow) {
      cartBuyNow.href = buildWhatsAppUrl();
    }

    if (!cartBody || !cartFooter) return;
    cartBody.innerHTML = '';

    if (cart.length === 0) {
      cartFooter.classList.add('is-hidden');
      const empty = document.createElement('div');
      empty.className = 'cart-empty';
      const msg = document.createElement('p');
      msg.textContent = 'Your cart is empty.';
      const backLink = document.createElement('button');
      backLink.type = 'button';
      backLink.className = 'cart-empty-link';
      backLink.textContent = 'Shop the flavours';
      backLink.addEventListener('click', closeCartDrawer);
      empty.append(msg, backLink);
      cartBody.appendChild(empty);
      return;
    }

    cartFooter.classList.remove('is-hidden');
    const list = document.createElement('ul');
    list.className = 'cart-items';

    cart.forEach((item) => {
      const prod = SHOP_PRODUCTS.find((p) => p.name === item.flavour) || SHOP_PRODUCTS[0];
      const li = document.createElement('li');
      li.className = 'cart-row';

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'cart-thumb-wrap';
      thumbWrap.style.setProperty('--flavour-bg', prod.bg);
      const thumb = document.createElement('div');
      thumb.className = 'cart-thumb';
      const [bx, by, bw, bh] = prod.box;
      const thumbH = 52;
      const thumbW = (bw * thumbH) / bh;
      const s = thumbW / bw;
      thumb.style.width = `${thumbW.toFixed(2)}px`;
      thumb.style.height = `${thumbH}px`;
      thumb.style.backgroundImage = `url("${prod.sheet}")`;
      thumb.style.backgroundSize = `${(2048 * s).toFixed(2)}px ${(2048 * s).toFixed(2)}px`;
      thumb.style.backgroundPosition = `${(-bx * s).toFixed(2)}px ${(-by * s).toFixed(2)}px`;
      thumb.style.backgroundRepeat = 'no-repeat';
      thumbWrap.appendChild(thumb);

      const info = document.createElement('div');
      info.className = 'cart-row-info';

      const rowName = document.createElement('p');
      rowName.className = 'cart-row-name';
      rowName.textContent = item.flavour;

      const rowPrice = document.createElement('p');
      rowPrice.className = 'cart-row-price';
      rowPrice.textContent = `₹${item.price} each`;

      const actions = document.createElement('div');
      actions.className = 'cart-row-actions';

      const qtyBox = document.createElement('div');
      qtyBox.className = 'cart-qty';
      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'cart-qty-btn';
      minusBtn.setAttribute('aria-label', `Decrease ${item.flavour} quantity`);
      minusBtn.textContent = '−';
      minusBtn.addEventListener('click', () => updateCartQty(item.flavour, -1));

      const qtyVal = document.createElement('span');
      qtyVal.className = 'cart-qty-val';
      qtyVal.textContent = String(item.qty);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'cart-qty-btn';
      plusBtn.setAttribute('aria-label', `Increase ${item.flavour} quantity`);
      plusBtn.textContent = '+';
      plusBtn.addEventListener('click', () => updateCartQty(item.flavour, 1));

      qtyBox.append(minusBtn, qtyVal, plusBtn);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'cart-remove';
      removeBtn.textContent = 'Remove';
      removeBtn.addEventListener('click', () => removeCartItem(item.flavour));

      actions.append(qtyBox, removeBtn);
      info.append(rowName, rowPrice, actions);
      li.append(thumbWrap, info);
      list.appendChild(li);
    });

    cartBody.appendChild(list);
  }

  function addToCart(flavour) {
    const existing = cart.find((it) => it.flavour === flavour);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ flavour, price: 49, qty: 1 });
    }
    saveCart();
    renderCart();
  }

  function updateCartQty(flavour, delta) {
    const idx = cart.findIndex((it) => it.flavour === flavour);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(flavour) {
    cart = cart.filter((it) => it.flavour !== flavour);
    saveCart();
    renderCart();
  }

  function openCartDrawer() {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.classList.add('is-open');
    cartDrawer.classList.add('is-open');
    cartBackdrop.setAttribute('aria-hidden', 'false');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    if (!cartDrawer || !cartBackdrop) return;
    cartBackdrop.classList.remove('is-open');
    cartDrawer.classList.remove('is-open');
    cartBackdrop.setAttribute('aria-hidden', 'true');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  if (shopSection && cartPill) {
    if (typeof IntersectionObserver === 'function') {
      const shopObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            cartPill.classList.toggle('is-visible', entry.isIntersecting);
          }
        },
        { threshold: 0.05 }
      );
      shopObserver.observe(shopSection);
    } else {
      const fallbackPill = () => {
        const rect = shopSection.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        cartPill.classList.toggle('is-visible', rect.top < vh && rect.bottom > 0);
      };
      window.addEventListener('scroll', fallbackPill, { passive: true });
      window.addEventListener('resize', fallbackPill);
      fallbackPill();
    }
  }

  if (cartPill) {
    cartPill.addEventListener('click', openCartDrawer);
  }
  if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', closeCartDrawer);
  }
  if (cartContinueBtn) {
    cartContinueBtn.addEventListener('click', closeCartDrawer);
  }
  if (cartBackdrop) {
    cartBackdrop.addEventListener('click', closeCartDrawer);
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartDrawer && cartDrawer.classList.contains('is-open')) {
      closeCartDrawer();
    }
  });

  if (shopGrid) {
    SHOP_PRODUCTS.forEach((prod) => {
      const card = document.createElement('article');
      card.className = 'shop-card';
      card.style.setProperty('--flavour-bg', prod.bg);

      const topWrap = document.createElement('div');

      const visual = document.createElement('div');
      visual.className = 'shop-visual';
      const halo = document.createElement('div');
      halo.className = 'shop-halo';
      halo.setAttribute('aria-hidden', 'true');
      const bottle = document.createElement('div');
      bottle.className = 'shop-bottle';
      bottle.setAttribute('role', 'img');
      bottle.setAttribute('aria-label', `CORA ${prod.name} smoothie bottle`);

      const [bx, by, bw, bh] = prod.box;
      const targetH = 260;
      const targetW = (bw * targetH) / bh;
      const s = targetW / bw;
      bottle.style.width = `calc(${targetW.toFixed(4)} * var(--sb))`;
      bottle.style.height = `calc(${targetH} * var(--sb))`;
      bottle.style.backgroundImage = `url("${prod.sheet}")`;
      bottle.style.backgroundSize = `calc(${(2048 * s).toFixed(4)} * var(--sb)) calc(${(2048 * s).toFixed(4)} * var(--sb))`;
      bottle.style.backgroundPosition = `calc(${(-bx * s).toFixed(4)} * var(--sb)) calc(${(-by * s).toFixed(4)} * var(--sb))`;
      bottle.style.backgroundRepeat = 'no-repeat';
      visual.append(halo, bottle);

      const name = document.createElement('h3');
      name.className = 'shop-name';
      name.textContent = prod.name;

      const desc = document.createElement('p');
      desc.className = 'shop-desc';
      desc.textContent = prod.desc;

      const price = document.createElement('p');
      price.className = 'shop-price';
      price.textContent = prod.price;

      topWrap.append(visual, name, desc, price);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shop-btn';
      btn.textContent = 'Add to cart';

      let addedTimer = null;
      btn.addEventListener('click', () => {
        addToCart(prod.name);
        btn.textContent = 'Added ✓';
        if (addedTimer) clearTimeout(addedTimer);
        if (!reducedMotionQuery.matches) {
          addedTimer = setTimeout(() => {
            btn.textContent = 'Add to cart';
            addedTimer = null;
          }, 1200);
        }
      });

      card.append(topWrap, btn);
      shopGrid.appendChild(card);
    });
  }

  renderCart();

  /* ============================================================
     BOOT & EVENT WIRING
     ============================================================ */
  buildSlides();
  updateScaleAndLayout();

  uiLogo.addEventListener('click', (e) => {
    if (window.scrollY > 10) {
      e.preventDefault();
      scrollBackToSlider(0);
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      recordInteraction();
      const targetIdx = Number(tab.dataset.index);
      if (window.scrollY > 10) {
        scrollBackToSlider(targetIdx);
        return;
      }
      if (targetIdx === currentIndex || isTransitioning) return;
      const dir = targetIdx > currentIndex ? 1 : -1;
      goTo(targetIdx, dir);
    });
  });

  document.querySelectorAll('#site-footer a[data-flavour]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      recordInteraction();
      const targetIdx = Number(link.dataset.flavour);
      scrollBackToSlider(targetIdx);
    });
  });

  btnPrev.addEventListener('click', () => prevFlavour(true));
  btnNext.addEventListener('click', () => nextFlavour(true));

  window.addEventListener('keydown', (e) => {
    if (window.scrollY > 10) return;
    if (e.key === 'ArrowLeft') {
      prevFlavour(true);
    } else if (e.key === 'ArrowRight') {
      nextFlavour(true);
    }
  });

  let pointerStartX = null;
  let pointerStartY = null;

  stage.addEventListener('pointerdown', (e) => {
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
  });

  window.addEventListener('pointerup', (e) => {
    if (pointerStartX === null || pointerStartY === null) return;
    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;
    pointerStartX = null;
    pointerStartY = null;

    if (window.scrollY > 10) return;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        nextFlavour(true);
      } else {
        prevFlavour(true);
      }
    }
  });

  window.addEventListener('pointercancel', () => {
    pointerStartX = null;
    pointerStartY = null;
  });

  function updateNavVisibility() {
    if (!uiRoot) return;
    const hideNav = window.scrollY > 20;
    uiRoot.classList.toggle('is-hidden', hideNav);
    uiRoot.inert = hideNav;
  }

  window.addEventListener('scroll', updateNavVisibility, { passive: true });
  window.addEventListener('resize', updateNavVisibility);
  updateNavVisibility();

  window.addEventListener('resize', updateScaleAndLayout);

  setInterval(() => {
    if (document.hidden || isTransitioning) return;
    if (window.scrollY > 10 || currentIndex >= STRAWBERRY_INDEX) return;
    if (performance.now() - lastInteractionTime < INTERACTION_PAUSE) return;
    nextFlavour(false);
  }, AUTOPLAY_INTERVAL);

  if (reducedMotionQuery.matches) {
    cancelIntroAnimations();
  } else {
    const failsafe = setTimeout(() => {
      updateScaleAndLayout();
      cancelIntroAnimations();
    }, 3000);

    document.fonts.ready.then(() => {
      clearTimeout(failsafe);
      runOpeningSequence();
    });
  }
})();
