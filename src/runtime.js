/**
 * 浮光 · Lumea — Void Aurora & Dawn Pearl Browser Runtime
 * Standalone Clean-Room Injection Engine · MIT License
 *
 * Features:
 *   1. Void Aurora (Dark) & Dawn Pearl (Light) dual-mode styling + Aurora Silk Canvas
 *   2. Sidebar Control Dock (极夜/晨露 · 流丝 · 用量 · 黑体/宋体 · A-/A+)
 *   3. Pure real-time SQLite telemetry pill + hover HUD (click to open Token Dashboard)
 *   4. 26-week Daily Token Usage Calendar Heatmap Dashboard (budget, model split, CSV export)
 *   5. Global hotkeys (Alt+Shift+D dark/light, Alt+Shift+T dashboard, Ctrl+-/=/0 zoom) & settings deadlock healer
 *   6. WeakMap lossless reversible UI Chinese localization
 */
((boot) => {
  if (window.top !== window) return;
  if (!boot || typeof boot !== 'object') return;

  const VERSION = boot.version || '1.1.0';
  const ENABLED = boot.enabled !== false;
  const CFG = boot.config || {};
  const FEATURES = Object.assign(
    { theme: true, fx: true, metrics: true, dashboard: true, healer: true, i18n: true, toolbar: true },
    CFG.features || {}
  );
  const CSS_TEXT = boot.cssText || '';
  const DICT_RAW = boot.dict && typeof boot.dict === 'object' ? boot.dict : {};
  const TOKEN_STATS = boot.tokenStats && typeof boot.tokenStats === 'object' ? boot.tokenStats : null;
  window.__lm_token_stats = TOKEN_STATS;

  const MODE_KEY = 'lm_skin_mode';
  const FX_KEY = 'lm_skin_fx';
  const FONT_KEY = 'lm_skin_font';
  const SIZE_KEY = 'lm_skin_font_size';
  const BUDGET_KEY = 'lm_daily_token_budget';
  const root = document.documentElement;

  if (!window.__lm_orig_map) {
    window.__lm_orig_map = new WeakMap();
  }
  const origMap = window.__lm_orig_map;

  function restoreTranslations(container) {
    if (!container) return;
    try {
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const rec = origMap.get(node);
        if (rec && node.nodeValue === rec.translated) {
          node.nodeValue = rec.original;
          origMap.delete(node);
        }
      }
      const attrEls = container.querySelectorAll
        ? container.querySelectorAll('[data-lm-orig-title], [data-lm-orig-placeholder], [data-lm-orig-aria-label]')
        : [];
      for (let i = 0; i < attrEls.length; i++) {
        const el = attrEls[i];
        for (const attr of ['title', 'placeholder', 'aria-label']) {
          const k = 'data-lm-orig-' + attr;
          if (el.hasAttribute(k)) {
            el.setAttribute(attr, el.getAttribute(k));
            el.removeAttribute(k);
          }
        }
      }
    } catch {}
  }

  function clearRuntimeHooks() {
    if (window.__lm_aurora_stop) {
      try { window.__lm_aurora_stop(); } catch {}
      window.__lm_aurora_stop = null;
    }
    for (const k of ['__lm_i18n_observer', '__lm_composer_ro', '__lm_footer_mo', '__lm_body_class_observer', '__lm_effort_observer']) {
      if (window[k]) {
        try { window[k].disconnect(); } catch {}
        window[k] = null;
      }
    }
    window.__lm_composer_ro_target = null;
    window.__lm_footer_mo_target = null;
    for (const t of ['__lm_toolbar_timer', '__lm_metrics_timer']) {
      if (window[t]) {
        try { clearInterval(window[t]); } catch {}
        window[t] = null;
      }
    }
    if (window.__lm_mql && window.__lm_mql_fn) {
      try { window.__lm_mql.removeEventListener('change', window.__lm_mql_fn); } catch {}
      window.__lm_mql = null;
      window.__lm_mql_fn = null;
    }
  }

  function sweepOtherSkinResidue() {
    for (const prefix of ['__yz_', '__lumina_', '__ag_']) {
      try {
        for (const k of Object.keys(window)) {
          if (!k.startsWith(prefix)) continue;
          const v = window[k];
          if (!v) continue;
          try {
            if (typeof v === 'number') {
              clearInterval(v);
              clearTimeout(v);
            } else if (typeof v.disconnect === 'function') {
              v.disconnect();
            }
            window[k] = null;
          } catch {}
        }
      } catch {}
    }
    for (const id of [
      'ag-custom-fonts',
      'antigravity-user-custom-style',
      'ag-live-metrics-pill',
      'ag-live-metrics-tooltip',
      'lumina-theme-style',
      'lumina-dock',
      'lumina-metrics-pill',
      'lumina-metrics-tooltip'
    ]) {
      const el = document.getElementById(id);
      if (el) el.remove();
    }
    try {
      const legacyNodes = document.querySelectorAll('[id^="yz-"], [id^="lumina-"], [id^="ag-"]');
      for (let i = 0; i < legacyNodes.length; i++) legacyNodes[i].remove();
    } catch {}
    root.removeAttribute('data-yz-mode');
    root.removeAttribute('data-yz-font');
    root.removeAttribute('data-lm-flavor');
    root.removeAttribute('data-lm-mode-pref');
  }

  if (!ENABLED) {
    clearRuntimeHooks();
    window.__lm_keydown_fn = null;
    window.__lm_settings_click_fn = null;
    for (const id of [
      'lm-theme-style',
      'lm-aurora-canvas',
      'lm-control-dock',
      'lm-metrics-pill',
      'lm-metrics-tooltip',
      'lm-token-dashboard-backdrop',
      'lm-heat-tip'
    ]) {
      const el = document.getElementById(id);
      if (el) el.remove();
    }
    try {
      const cards = document.querySelectorAll('.lm-effort-slider-card');
      for (let i = 0; i < cards.length; i++) cards[i].remove();
      const enhanced = document.querySelectorAll('.lm-effort-enhanced');
      for (let i = 0; i < enhanced.length; i++) enhanced[i].classList.remove('lm-effort-enhanced');
      const xh = document.querySelectorAll('[data-lm-xhigh]');
      for (let i = 0; i < xh.length; i++) xh[i].removeAttribute('data-lm-xhigh');
    } catch {}
    root.removeAttribute('data-lm-mode');
    root.removeAttribute('data-lm-fx');
    root.removeAttribute('data-lm-font');
    root.style.removeProperty('--lm-chat-font-size');
    if (document.body && window.__lm_orig_body_dark !== undefined) {
      const wasDark = Boolean(window.__lm_orig_body_dark);
      document.body.classList.toggle('dark', wasDark);
      document.body.classList.toggle('theme-dark', wasDark);
      document.body.classList.toggle('theme-light', !wasDark);
      root.style.colorScheme = wasDark ? 'dark' : 'light';
    }
    try {
      if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
        const nativeDark = Boolean(
          window.__lm_orig_body_dark !== undefined
            ? window.__lm_orig_body_dark
            : document.body && document.body.classList.contains('theme-dark')
        );
        window.electronNative.setTitleBarOverlay({
          color: nativeDark ? '#18181B' : '#F3F3F3',
          symbolColor: nativeDark ? '#E4E4E7' : '#27272A',
          height: 30
        });
      }
    } catch {}
    restoreTranslations(document.body);
    window.__lm_version = VERSION + '-disabled';
    return;
  }

  sweepOtherSkinResidue();

  if (document.body && window.__lm_orig_body_dark === undefined) {
    window.__lm_orig_body_dark =
      document.body.classList.contains('dark') || document.body.classList.contains('theme-dark');
  }

  // --------------------------------------------------------------------------
  // 1. 注入主题 CSS
  // --------------------------------------------------------------------------
  const head = document.head || document.getElementsByTagName('head')[0] || root;
  let styleEl = document.getElementById('lm-theme-style');
  if (FEATURES.theme !== false && CSS_TEXT) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'lm-theme-style';
      if (head) head.appendChild(styleEl);
    }
    if (styleEl.textContent !== CSS_TEXT) {
      styleEl.textContent = CSS_TEXT;
    }
  } else if (styleEl) {
    styleEl.remove();
  }

  // --------------------------------------------------------------------------
  // 2. 深渊极光丝 Canvas（仅在 Dark 模式渲染；Light 模式保持纯澈无干扰线条）
  // --------------------------------------------------------------------------
  const DARK_RIBBONS = [
    { yBase: 0.21, amp1: 44, amp2: 18, freq1: 0.0022, freq2: 0.0049, speed: 0.00023, phase: 0.0, width: 1.4, glow: 22, colors: ['rgba(86,230,206,0)', 'rgba(98,236,214,0.74)', 'rgba(110,174,255,0.68)', 'rgba(162,140,248,0.42)', 'rgba(162,140,248,0)'] },
    { yBase: 0.24, amp1: 48, amp2: 20, freq1: 0.0020, freq2: 0.0045, speed: 0.00019, phase: 0.6, width: 1.1, glow: 16, colors: ['rgba(86,230,206,0)', 'rgba(120,242,222,0.54)', 'rgba(126,186,255,0.58)', 'rgba(176,154,252,0.32)', 'rgba(176,154,252,0)'] },
    { yBase: 0.268, amp1: 38, amp2: 21, freq1: 0.0024, freq2: 0.0042, speed: 0.00025, phase: 1.2, width: 0.85, glow: 10, colors: ['rgba(94,218,238,0)', 'rgba(94,218,238,0.40)', 'rgba(142,190,255,0.46)', 'rgba(182,162,250,0.26)', 'rgba(182,162,250,0)'] },
    { yBase: 0.185, amp1: 34, amp2: 15, freq1: 0.0019, freq2: 0.0052, speed: 0.00018, phase: 2.0, width: 0.85, glow: 12, colors: ['rgba(126,245,212,0)', 'rgba(126,245,212,0.44)', 'rgba(116,204,255,0.38)', 'rgba(154,142,240,0.20)', 'rgba(154,142,240,0)'] },
    { yBase: 0.80, amp1: 32, amp2: 14, freq1: 0.0019, freq2: 0.0040, speed: -0.00017, phase: 3.1, width: 1.0, glow: 16, colors: ['rgba(98,176,255,0)', 'rgba(98,176,255,0.20)', 'rgba(112,232,212,0.38)', 'rgba(136,174,248,0.24)', 'rgba(136,174,248,0)'] },
    { yBase: 0.825, amp1: 28, amp2: 15, freq1: 0.0021, freq2: 0.0044, speed: -0.00020, phase: 3.7, width: 0.75, glow: 10, colors: ['rgba(112,232,212,0)', 'rgba(112,232,212,0.14)', 'rgba(132,194,255,0.28)', 'rgba(164,148,242,0.14)', 'rgba(164,148,242,0)'] }
  ];

  let auroraController = null;

  function setupAuroraCanvas() {
    if (FEATURES.theme === false || FEATURES.fx === false || !document.body) {
      const old = document.getElementById('lm-aurora-canvas');
      if (old) old.remove();
      return null;
    }

    let canvas = document.getElementById('lm-aurora-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'lm-aurora-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(canvas, document.body.firstChild);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let W = window.innerWidth || 1280;
    let H = window.innerHeight || 800;
    let rafId = 0;

    function resize() {
      W = Math.max(1, window.innerWidth || 1280);
      H = Math.max(1, window.innerHeight || 800);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, W, H);
      if (root.getAttribute('data-lm-mode') !== 'dark') return;

      const fxOn = root.getAttribute('data-lm-fx') !== 'off';
      const time = fxOn ? t : 18500;

      const primary = DARK_RIBBONS[0];
      ctx.save();
      ctx.beginPath();
      for (let x = -20; x <= W + 20; x += 14) {
        const y =
          H * primary.yBase +
          Math.sin(x * primary.freq1 + time * primary.speed + primary.phase) * primary.amp1 +
          Math.cos(x * primary.freq2 - time * primary.speed * 0.7 + primary.phase) * primary.amp2 -
          (x / W - 0.5) * 75;
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 20, 0);
      ctx.lineTo(-20, 0);
      ctx.closePath();

      const curtainGrad = ctx.createLinearGradient(0, H * 0.02, 0, H * 0.36);
      curtainGrad.addColorStop(0, 'rgba(92, 168, 255, 0)');
      curtainGrad.addColorStop(0.55, 'rgba(98, 224, 206, 0.042)');
      curtainGrad.addColorStop(0.88, 'rgba(112, 182, 255, 0.08)');
      curtainGrad.addColorStop(1, 'rgba(98, 236, 214, 0)');
      ctx.fillStyle = curtainGrad;
      ctx.fill();
      ctx.restore();

      for (let i = 0; i < DARK_RIBBONS.length; i++) {
        const r = DARK_RIBBONS[i];
        ctx.save();
        ctx.beginPath();
        for (let x = -20; x <= W + 20; x += 12) {
          const slope = r.yBase < 0.5 ? -(x / W - 0.5) * 75 : (x / W - 0.5) * 55;
          const y =
            H * r.yBase +
            Math.sin(x * r.freq1 + time * r.speed + r.phase) * r.amp1 +
            Math.cos(x * r.freq2 - time * r.speed * 0.72 + r.phase * 1.3) * r.amp2 +
            slope;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const grad = ctx.createLinearGradient(0, 0, W, 0);
        grad.addColorStop(0.0, r.colors[0]);
        grad.addColorStop(0.24, r.colors[1]);
        grad.addColorStop(0.55, r.colors[2]);
        grad.addColorStop(0.82, r.colors[3]);
        grad.addColorStop(1.0, r.colors[4]);

        if (r.glow > 0) {
          ctx.strokeStyle = grad;
          ctx.lineWidth = r.width * 5;
          ctx.globalAlpha = 0.15;
          ctx.filter = 'blur(6px)';
          ctx.stroke();
          ctx.filter = 'none';
          ctx.globalAlpha = 1;
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = r.width;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function loop(now) {
      rafId = 0;
      drawFrame(now);
      const keepRunning =
        !document.hidden &&
        root.getAttribute('data-lm-mode') === 'dark' &&
        root.getAttribute('data-lm-fx') !== 'off';
      if (keepRunning) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function sync() {
      stopLoop();
      drawFrame(performance.now());
      if (
        !document.hidden &&
        root.getAttribute('data-lm-mode') === 'dark' &&
        root.getAttribute('data-lm-fx') !== 'off'
      ) {
        rafId = requestAnimationFrame(loop);
      }
    }

    const onResize = () => { resize(); sync(); };
    const onVisibility = () => sync();
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    sync();

    window.__lm_aurora_stop = () => {
      stopLoop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };

    return { sync };
  }

  // --------------------------------------------------------------------------
  // 3. 偏好状态机、标题栏无缝透明同步、body 类同步与侧栏中控坞 (#lm-control-dock)
  // --------------------------------------------------------------------------
  function getSaved(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v !== null && v !== '' ? v : fallback;
    } catch {
      return fallback;
    }
  }
  function setSaved(key, val) {
    try { localStorage.setItem(key, String(val)); } catch {}
  }

  function parseFontSizePx(raw, fallback = 15.5) {
    const n = parseFloat(String(raw || ''));
    if (!Number.isFinite(n)) return fallback;
    return Math.min(18, Math.max(13, Math.round(n * 2) / 2));
  }

  function resolveEffectiveMode() {
    const raw = getSaved(MODE_KEY, CFG.mode || 'auto');
    if (raw === 'dark' || raw === 'light') return raw;
    try {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return window.__lm_orig_body_dark ? 'dark' : 'light';
    }
  }

  let syncingBodyClass = false;
  function syncBodyThemeClasses(mode) {
    const body = document.body;
    if (!body) return;
    const isDark = mode === 'dark';
    const wantAdd = isDark ? ['dark', 'theme-dark'] : ['theme-light'];
    const wantRemove = isDark ? ['theme-light'] : ['dark', 'theme-dark'];
    let dirty = false;
    for (const c of wantAdd) if (!body.classList.contains(c)) dirty = true;
    for (const c of wantRemove) if (body.classList.contains(c)) dirty = true;
    if (!dirty) return;
    syncingBodyClass = true;
    try {
      for (const c of wantRemove) body.classList.remove(c);
      for (const c of wantAdd) body.classList.add(c);
    } finally {
      syncingBodyClass = false;
    }
  }

  let lastOverlayMode = '';
  function syncTitleBarOverlay(mode, force = false) {
    if (!force && lastOverlayMode === mode) return;
    try {
      const fn = window.electronNative && window.electronNative.setTitleBarOverlay;
      if (typeof fn !== 'function') return;
      const isDark = mode === 'dark';
      const height =
        (navigator.windowControlsOverlay && navigator.windowControlsOverlay.getTitlebarAreaRect?.().height) || 30;
      lastOverlayMode = mode;
      fn({
        color: '#00000000',
        symbolColor: isDark ? '#E6E7EB' : '#1F2736',
        height: Math.round(height) || 30
      });
    } catch {}
  }

  let lastAppliedMode = '';
  let lastAppliedFx = '';
  function applyVisualPrefs() {
    const mode = resolveEffectiveMode();
    const defaultFx = CFG.fx === false || FEATURES.fx === false ? 'off' : 'on';
    const fx = getSaved(FX_KEY, defaultFx) === 'off' ? 'off' : 'on';
    const font = getSaved(FONT_KEY, CFG.font === 'serif' ? 'serif' : 'sans') === 'serif' ? 'serif' : 'sans';
    const sizeNum = parseFontSizePx(getSaved(SIZE_KEY, CFG.fontSize || '15.5px'), 15.5);

    syncTitleBarOverlay(mode);
    root.setAttribute('data-lm-mode', mode);
    root.setAttribute('data-lm-fx', fx);
    root.setAttribute('data-lm-font', font);
    root.style.colorScheme = mode;
    root.style.setProperty('--lm-chat-font-size', `${sizeNum}px`);
    syncBodyThemeClasses(mode);

    const dock = document.getElementById('lm-control-dock');
    if (dock) {
      const btns = dock.querySelectorAll('button[data-lm-action]');
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        const act = b.getAttribute('data-lm-action');
        const val = b.getAttribute('data-lm-value');
        const active =
          (act === 'mode' && val === mode) ||
          (act === 'font' && val === font) ||
          (act === 'fx' && fx === 'on');
        b.setAttribute('data-active', active ? 'true' : 'false');
      }
      const sizeSpan = dock.querySelector('.lm-size-val');
      if (sizeSpan) sizeSpan.textContent = String(sizeNum);
    }

    const modeChanged = mode !== lastAppliedMode;
    const fxChanged = fx !== lastAppliedFx;
    lastAppliedMode = mode;
    lastAppliedFx = fx;

    if (auroraController && (modeChanged || fxChanged)) auroraController.sync();
    if (modeChanged && !dashBudgetEditing) renderTokenDashboard();
  }

  if (document.body) {
    if (window.__lm_body_class_observer) {
      try { window.__lm_body_class_observer.disconnect(); } catch {}
    }
    window.__lm_body_class_observer = new MutationObserver(() => {
      if (syncingBodyClass) return;
      syncBodyThemeClasses(resolveEffectiveMode());
    });
    window.__lm_body_class_observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  if (window.matchMedia) {
    if (window.__lm_mql && window.__lm_mql_fn) {
      try { window.__lm_mql.removeEventListener('change', window.__lm_mql_fn); } catch {}
    }
    window.__lm_mql = window.matchMedia('(prefers-color-scheme: dark)');
    window.__lm_mql_fn = () => {
      if (getSaved(MODE_KEY, CFG.mode || 'auto') === 'auto') applyVisualPrefs();
    };
    try { window.__lm_mql.addEventListener('change', window.__lm_mql_fn); } catch {}
  }

  function makeDockBtn(action, value, label, title) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.title = title;
    btn.setAttribute('data-lm-action', action);
    btn.setAttribute('data-lm-value', String(value));
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (action === 'mode') {
        setSaved(MODE_KEY, value);
        applyVisualPrefs();
      } else if (action === 'font') {
        setSaved(FONT_KEY, value);
        applyVisualPrefs();
      } else if (action === 'fx') {
        const cur = root.getAttribute('data-lm-fx') === 'off' ? 'off' : 'on';
        setSaved(FX_KEY, cur === 'on' ? 'off' : 'on');
        applyVisualPrefs();
      } else if (action === 'size') {
        const cur = parseFontSizePx(getSaved(SIZE_KEY, CFG.fontSize || '15.5px'), 15.5);
        const next = parseFontSizePx(cur + Number(value) * 0.5, cur);
        setSaved(SIZE_KEY, `${next}px`);
        applyVisualPrefs();
      } else if (action === 'dashboard') {
        openTokenDashboard();
      }
    });
    return btn;
  }

  function ensureToolbar() {
    if (FEATURES.toolbar === false) {
      const old = document.getElementById('lm-control-dock');
      if (old) old.remove();
      return;
    }
    const settingsBtn = document.querySelector('[data-testid="settings-button"]');
    const host = settingsBtn && settingsBtn.parentElement;
    if (!host) return;

    let dock = document.getElementById('lm-control-dock');
    if (dock && FEATURES.dashboard !== false && !dock.querySelector('[data-lm-action="dashboard"]')) {
      dock.remove();
      dock = null;
    }
    let dirty = false;
    if (!dock) {
      dirty = true;
      dock = document.createElement('div');
      dock.id = 'lm-control-dock';

      const row1 = document.createElement('div');
      row1.className = 'lm-dock-row';
      const gMode = document.createElement('div');
      gMode.className = 'lm-btn-group';
      gMode.appendChild(makeDockBtn('mode', 'dark', '极夜', '深渊极光丝深色模式 (Alt+Shift+D)'));
      gMode.appendChild(makeDockBtn('mode', 'light', '晨露', '浮光晨露浅色模式 (Alt+Shift+D)'));
      row1.appendChild(gMode);

      const gRight1 = document.createElement('div');
      gRight1.className = 'lm-dock-actions';
      gRight1.appendChild(makeDockBtn('fx', 'toggle', '流丝', '开关极光流丝与边框微光动效（关闭即零耗电静谧态）'));
      if (FEATURES.dashboard !== false) {
        gRight1.appendChild(makeDockBtn('dashboard', 'open', '用量', '打开每日 Token 用量日历热力图看板 (Alt+Shift+T)'));
      }
      row1.appendChild(gRight1);

      const row2 = document.createElement('div');
      row2.className = 'lm-dock-row';
      const gFont = document.createElement('div');
      gFont.className = 'lm-btn-group';
      gFont.appendChild(makeDockBtn('font', 'sans', '黑体', '正文：Anthropic Sans + Noto Sans SC'));
      gFont.appendChild(makeDockBtn('font', 'serif', '宋体', '正文：Anthropic Serif + Noto Serif SC'));

      const gSize = document.createElement('div');
      gSize.className = 'lm-btn-group';
      gSize.appendChild(makeDockBtn('size', -1, 'A-', '减小正文字号'));
      const sizeVal = document.createElement('span');
      sizeVal.className = 'lm-size-val';
      sizeVal.textContent = '15.5';
      gSize.appendChild(sizeVal);
      gSize.appendChild(makeDockBtn('size', 1, 'A+', '增大正文字号'));

      row2.appendChild(gFont);
      row2.appendChild(gSize);

      dock.appendChild(row1);
      dock.appendChild(row2);
      host.insertBefore(dock, settingsBtn);
    } else if (dock.parentElement !== host) {
      dirty = true;
      host.insertBefore(dock, settingsBtn);
    }
    if (dirty) applyVisualPrefs();
  }

  // --------------------------------------------------------------------------
  // 3.5 GPT 风格星云推理强度滑块 (.lm-effort-slider-card)
  // --------------------------------------------------------------------------
  function tierForEffortIndex(idx, count) {
    if (count <= 1) return 3;
    if (count === 2) return idx === 0 ? 1 : 3;
    if (count === 3) return idx === 0 ? 0 : idx === 1 ? 1 : 3;
    return Math.min(3, Math.max(0, Math.round((idx / (count - 1)) * 3)));
  }

  function descForEffort(key, tier) {
    if (key === 'low' || tier === 0) return '极速响应 · 低额度消耗';
    if (key === 'medium' || tier === 1) return '均衡速度 · 日常推荐';
    if (key === 'high' || tier === 2) return '深度推理 · 复杂任务';
    return '极限思考 · 高额度消耗';
  }

  const EFFORT_OPT_SELECTOR =
    '[data-testid="model-selector-effort-option"], [data-testid="orchestrator-picker-effort"], [role="menuitemradio"] [data-effort]';

  function enhanceEffortMenu(menu) {
    if (!menu || menu.querySelector('.lm-effort-slider-card')) return;
    const radios = Array.from(menu.querySelectorAll('[role="menuitemradio"]'));
    if (radios.length < 2 || !radios.every((el) => !!el.querySelector('[data-effort]'))) return;

    const options = radios.map((el) => {
      const optSpan = el.querySelector('[data-effort]');
      const label = (optSpan ? optSpan.textContent : el.textContent || '').trim();
      const key = ((optSpan && optSpan.getAttribute('data-effort')) || label).toLowerCase();
      return { el, label, key };
    });

    const openRows = Array.from(
      document.querySelectorAll('[role="menuitem"][data-popup-open], [role="menuitem"][aria-expanded="true"]')
    ).filter((el) => !menu.contains(el));
    const openRow = openRows[openRows.length - 1] || null;

    const modelName =
      (openRow && openRow.querySelector('[data-model-base]')?.getAttribute('data-model-base')) ||
      (openRow && openRow.querySelector('span.truncate.text-left')?.textContent?.trim()) ||
      'Thinking Effort';

    let activeIdx = radios.findIndex((el) => el.getAttribute('aria-checked') === 'true');
    if (activeIdx < 0 && openRow) {
      const hint = (openRow.querySelector('span.opacity-70')?.textContent || '').trim().toLowerCase();
      if (hint) {
        activeIdx = options.findIndex((o) => o.key === hint || o.label.toLowerCase() === hint);
      }
    }
    if (activeIdx < 0) {
      const medIdx = options.findIndex((o) => o.key === 'medium');
      activeIdx = medIdx >= 0 ? medIdx : 0;
    }

    const card = document.createElement('div');
    card.className = 'lm-effort-slider-card';
    for (const evName of ['mousedown', 'pointerdown', 'click']) {
      card.addEventListener(evName, (e) => e.stopPropagation());
    }

    const top = document.createElement('div');
    top.className = 'lm-ef-top';

    const badge = document.createElement('div');
    badge.className = 'lm-ef-badge';
    const badgeHead = document.createElement('div');
    badgeHead.className = 'lm-ef-badge-head';
    const levelEl = document.createElement('div');
    levelEl.className = 'lm-ef-level';
    const modelEl = document.createElement('div');
    modelEl.className = 'lm-ef-model';
    modelEl.textContent = modelName;
    badgeHead.appendChild(levelEl);
    badgeHead.appendChild(modelEl);
    const descEl = document.createElement('div');
    descEl.className = 'lm-ef-desc';
    badge.appendChild(badgeHead);
    badge.appendChild(descEl);

    top.appendChild(badge);

    const track = document.createElement('div');
    track.className = 'lm-ef-track';
    const dots = document.createElement('div');
    dots.className = 'lm-ef-dots';
    for (let i = 0; i < options.length; i++) {
      const dot = document.createElement('span');
      dot.className = 'lm-ef-dot';
      dots.appendChild(dot);
    }

    const fill = document.createElement('div');
    fill.className = 'lm-ef-fill';
    const stars = document.createElement('div');
    stars.className = 'lm-ef-stars';
    const thumb = document.createElement('div');
    thumb.className = 'lm-ef-thumb';
    fill.appendChild(stars);
    fill.appendChild(thumb);
    track.appendChild(dots);
    track.appendChild(fill);

    const labelsRow = document.createElement('div');
    labelsRow.className = 'lm-ef-labels';
    const stepBtns = options.map((opt, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lm-ef-step-btn';
      b.textContent = opt.label.replace(/^Extra High$/i, 'XHigh');
      b.title = opt.label;
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        activeIdx = idx;
        updateVisual(idx, null);
        options[idx].el.click();
      });
      labelsRow.appendChild(b);
      return b;
    });

    function updateVisual(idx, dragRatio = null) {
      const count = options.length;
      const tier = tierForEffortIndex(idx, count);
      const frac = dragRatio !== null ? Math.min(1, Math.max(0, dragRatio)) : (count > 1 ? idx / (count - 1) : 1);
      card.setAttribute('data-tier', String(tier));
      levelEl.textContent = options[idx].label;
      descEl.textContent = descForEffort(options[idx].key, tier);
      fill.style.width = `calc(30px + (100% - 30px) * ${frac.toFixed(4)})`;
      for (let i = 0; i < stepBtns.length; i++) {
        stepBtns[i].setAttribute('data-active', i === idx ? 'true' : 'false');
      }
    }

    let dragging = false;
    let dragIdx = activeIdx;
    function calcFromPointer(clientX) {
      const rect = track.getBoundingClientRect();
      const usable = Math.max(1, rect.width - 30);
      const frac = Math.min(1, Math.max(0, (clientX - rect.left - 15) / usable));
      const idx = Math.round(frac * (options.length - 1));
      return { frac, idx };
    }

    track.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      card.setAttribute('data-dragging', 'true');
      try { track.setPointerCapture(e.pointerId); } catch {}
      const { frac, idx } = calcFromPointer(e.clientX);
      dragIdx = idx;
      updateVisual(idx, frac);
    });

    track.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      e.preventDefault();
      const { frac, idx } = calcFromPointer(e.clientX);
      dragIdx = idx;
      updateVisual(idx, frac);
    });

    const endDrag = (commit) => {
      if (!dragging) return;
      dragging = false;
      card.removeAttribute('data-dragging');
      activeIdx = dragIdx;
      updateVisual(activeIdx, null);
      if (commit && options[activeIdx]) {
        options[activeIdx].el.click();
      }
    };

    track.addEventListener('pointerup', (e) => {
      e.stopPropagation();
      endDrag(true);
    });
    track.addEventListener('pointercancel', () => endDrag(false));

    updateVisual(activeIdx, null);
    card.appendChild(top);
    card.appendChild(track);
    card.appendChild(labelsRow);
    menu.classList.add('lm-effort-enhanced');
    menu.appendChild(card);
  }

  function syncXHighBadges(scope) {
    const rootScope = scope && scope.querySelectorAll ? scope : document;
    try {
      const spans = rootScope.querySelectorAll(
        '[data-testid="model-selector-trigger"] span.opacity-70, [data-testid="model-selector-effort-group"] + span.opacity-70'
      );
      for (let i = 0; i < spans.length; i++) {
        const sp = spans[i];
        const txt = (sp.textContent || '').trim();
        const isXHigh = /^(extra\s*high|xhigh)$/i.test(txt);
        if (isXHigh) {
          if (sp.getAttribute('data-lm-xhigh') !== 'true') sp.setAttribute('data-lm-xhigh', 'true');
        } else if (sp.hasAttribute('data-lm-xhigh')) {
          sp.removeAttribute('data-lm-xhigh');
        }
      }
    } catch {}
  }

  function setupEffortSliderEnhancer() {
    if (window.__lm_effort_observer) {
      try { window.__lm_effort_observer.disconnect(); } catch {}
    }
    const scanNode = (rootEl) => {
      if (!rootEl || rootEl.nodeType !== 1) return;
      syncXHighBadges(rootEl);
      if (rootEl.matches && rootEl.matches(EFFORT_OPT_SELECTOR)) {
        const m = rootEl.closest('[role="menu"]');
        if (m) enhanceEffortMenu(m);
      } else if (rootEl.querySelectorAll) {
        const opts = rootEl.querySelectorAll(EFFORT_OPT_SELECTOR);
        const seen = new Set();
        for (let k = 0; k < opts.length; k++) {
          const m = opts[k].closest('[role="menu"]');
          if (m && !seen.has(m)) {
            seen.add(m);
            enhanceEffortMenu(m);
          }
        }
      }
    };
    scanNode(document.body);
    if (!document.body || typeof MutationObserver !== 'function') return;
    window.__lm_effort_observer = new MutationObserver((muts) => {
      let needBadgeSync = false;
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === 'characterData') {
          if (m.target?.parentElement?.closest?.('[data-testid="model-selector-trigger"]')) {
            needBadgeSync = true;
          }
          continue;
        }
        const added = m.addedNodes;
        for (let j = 0; j < added.length; j++) {
          scanNode(added[j]);
        }
      }
      if (needBadgeSync) syncXHighBadges(document);
    });
    window.__lm_effort_observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // --------------------------------------------------------------------------
  // 4. 全局快捷键（Alt+Shift+D / Alt+Shift+T / Ctrl+-/=/0 缩放）与设置死锁自愈
  // --------------------------------------------------------------------------
  window.__lm_keydown_fn = (e) => {
    if (e.key === 'Escape') {
      const bd = document.getElementById('lm-token-dashboard-backdrop');
      if (bd && bd.getAttribute('data-open') === 'true') {
        e.preventDefault();
        e.stopPropagation();
        closeTokenDashboard();
        return;
      }
    }
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey) {
      if (e.code === 'KeyD' || e.key === 'D' || e.key === 'd') {
        e.preventDefault();
        e.stopPropagation();
        const cur = resolveEffectiveMode();
        setSaved(MODE_KEY, cur === 'dark' ? 'light' : 'dark');
        applyVisualPrefs();
        return;
      }
      if (FEATURES.dashboard !== false && (e.code === 'KeyT' || e.key === 'T' || e.key === 't')) {
        e.preventDefault();
        e.stopPropagation();
        const bd = document.getElementById('lm-token-dashboard-backdrop');
        if (bd && bd.getAttribute('data-open') === 'true') closeTokenDashboard();
        else openTokenDashboard();
        return;
      }
    }
    if (FEATURES.healer === false) return;
    const isMac = /Mac/i.test(navigator.platform || '');
    const mod = isMac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey;
    if (mod && !e.altKey) {
      if (!e.shiftKey && (e.key === '-' || e.code === 'Minus' || e.code === 'NumpadSubtract')) {
        e.preventDefault();
        e.stopPropagation();
        window.electronNative?.zoomOut?.();
      } else if (e.key === '=' || e.key === '+' || e.code === 'Equal' || e.code === 'NumpadAdd') {
        e.preventDefault();
        e.stopPropagation();
        window.electronNative?.zoomIn?.();
      } else if (!e.shiftKey && (e.key === '0' || e.code === 'Digit0' || e.code === 'Numpad0')) {
        e.preventDefault();
        e.stopPropagation();
        window.electronNative?.zoomReset?.();
      }
    }
  };

  if (!window.__lm_keydown_installed) {
    window.__lm_keydown_installed = true;
    window.addEventListener('keydown', (e) => window.__lm_keydown_fn?.(e), true);
  }

  window.__lm_settings_click_fn = (e) => {
    if (FEATURES.healer === false) return;
    const btn = e.target?.closest?.('[data-testid="settings-button"]');
    if (!btn) return;
    if (!document.querySelector('[role="dialog"]') && window.location.search.includes('settingsOpen=true')) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('settingsOpen');
        url.searchParams.delete('settingsScreen');
        window.history.replaceState(window.history.state, '', url.toString());
      } catch {}
    }
  };

  if (!window.__lm_settings_guard_installed) {
    window.__lm_settings_guard_installed = true;
    document.addEventListener('click', (e) => window.__lm_settings_click_fn?.(e), true);
  }

  // --------------------------------------------------------------------------
  // 5. 纯净实时性能遥测微胶囊 (#lm-metrics-pill + #lm-metrics-tooltip)
  // --------------------------------------------------------------------------
  function fmtK(n) {
    const v = Number(n) || 0;
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(2).replace(/\.?0+$/, '') + 'M';
    if (v >= 1_000) return (v / 1_000).toFixed(v >= 10_000 ? 0 : 1).replace(/\.0$/, '') + 'k';
    return String(Math.round(v));
  }

  function getActiveCascadeId() {
    try {
      const m = window.location.pathname.match(/\/c\/([0-9a-f-]{36})/i);
      if (m) return m[1];
      const q = new URLSearchParams(window.location.search).get('cascadeId');
      if (q && /^[0-9a-f-]{36}$/i.test(q)) return q;
      const sel = document.querySelector('[data-testid="conversation-row-sidebar"][data-selected="true"]');
      if (sel) {
        const cid = sel.getAttribute('data-cascade-id');
        if (cid && /^[0-9a-f-]{36}$/i.test(cid)) return cid;
      }
    } catch {}
    return '';
  }

  function findComposerFooter(box) {
    if (!box) return null;
    const rows = box.querySelectorAll('div.flex.w-full.items-center.justify-between');
    for (let i = rows.length - 1; i >= 0; i--) {
      if (rows[i].querySelector('[data-testid="model-selector-trigger"], [data-testid="send-button"]')) {
        return rows[i];
      }
    }
    return rows[rows.length - 1] || null;
  }

  function ensureMetricsTooltip() {
    let tt = document.getElementById('lm-metrics-tooltip');
    if (!tt && document.body) {
      tt = document.createElement('div');
      tt.id = 'lm-metrics-tooltip';
      document.body.appendChild(tt);
    }
    return tt;
  }

  function addTipRow(parent, label, value, tone) {
    const row = document.createElement('div');
    row.className = 'lm-tt-row';
    const l = document.createElement('span');
    l.className = 'lm-tt-lbl';
    l.textContent = label;
    const v = document.createElement('span');
    v.className = tone === 'warn' ? 'lm-tt-val lm-tt-warn' : tone === 'accent' ? 'lm-tt-val lm-tt-accent' : 'lm-tt-val';
    v.textContent = value;
    row.appendChild(l);
    row.appendChild(v);
    parent.appendChild(row);
  }

  function renderTooltipContent(data) {
    const tt = ensureMetricsTooltip();
    if (!tt || !data || !data.outputTokens) return;
    tt.textContent = '';

    const hdr = document.createElement('div');
    hdr.className = 'lm-tt-hdr';
    const title = document.createElement('span');
    title.textContent = data.model || 'Lumea · 实时遥测';
    const speed = document.createElement('span');
    speed.className = 'lm-tt-accent';
    speed.textContent = data.tokPerSec ? `${data.tokPerSec.toFixed(1)} tok/s` : '—';
    hdr.appendChild(title);
    hdr.appendChild(speed);
    tt.appendChild(hdr);

    const durStr = data.durationSec != null ? ` · 生成 ${data.durationSec.toFixed(2)}s` : '';
    addTipRow(tt, '首字 / 耗时', `${data.ttftSec != null ? data.ttftSec.toFixed(2) + 's' : '—'}${durStr}`);

    const thinkPct = data.outputTokens > 0 ? Math.round((data.thinkingTokens / data.outputTokens) * 100) : 0;
    addTipRow(
      tt,
      '本轮输出 (思考占比)',
      `${fmtK(data.outputTokens)} (正文 ${fmtK(data.visibleTokens)} + 思考 ${fmtK(data.thinkingTokens)} · ${thinkPct}%)`
    );
    addTipRow(
      tt,
      '新输入 / 缓存命中',
      `${fmtK(data.inputUncached)} 新 · ${fmtK(data.inputCached)} 缓存 (${data.cacheHitPct != null ? data.cacheHitPct.toFixed(1) + '%' : '—'})`
    );

    const warnThreshold = Number(CFG.contextWarnTokens) || 220000;
    const ctxPct = data.ctxLimit > 0 ? Math.round((data.ctxUsed / data.ctxLimit) * 100) : 0;
    const healthLabel =
      data.ctxUsed >= warnThreshold
        ? '临近压缩阈值，建议 /compact'
        : data.ctxUsed >= Math.round(warnThreshold * 0.72)
          ? '上下文偏高，可适时收尾'
          : '上下文充沛';

    addTipRow(
      tt,
      '上下文水位',
      `${fmtK(data.ctxUsed)} / ${fmtK(data.ctxLimit)} (${ctxPct}%)`,
      data.ctxUsed >= warnThreshold ? 'warn' : ''
    );
    const track = document.createElement('div');
    track.className = 'lm-tt-bar-track';
    const fill = document.createElement('div');
    fill.className = 'lm-tt-bar-fill';
    fill.style.width = `${Math.min(100, ctxPct)}%`;
    fill.setAttribute('data-warn', data.ctxUsed >= warnThreshold ? 'true' : 'false');
    track.appendChild(fill);
    tt.appendChild(track);

    addTipRow(tt, '压缩建议', healthLabel, data.ctxUsed >= warnThreshold ? 'warn' : 'accent');

    const div = document.createElement('div');
    div.className = 'lm-tt-div';
    tt.appendChild(div);

    addTipRow(tt, '本会话累计', `${fmtK(data.totalOutputTokens)} 输出 · ${data.turnCount} 次模型调用`);
    if (FEATURES.dashboard !== false) {
      addTipRow(tt, '每日热力图', '点击胶囊打开 Token 用量看板', 'accent');
    }
  }

  function positionTooltip(pill, tt) {
    const rect = pill.getBoundingClientRect();
    const ttRect = tt.getBoundingClientRect();
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - (ttRect.width || 330) - 12));
    const top = Math.max(12, rect.top - (ttRect.height || 215) - 8);
    tt.style.left = left + 'px';
    tt.style.top = top + 'px';
  }

  function createTinyIcon(pathD) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'lm-m-ico');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', pathD);
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.45');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
    return svg;
  }

  function makeSep() {
    const s = document.createElement('span');
    s.className = 'lm-m-sep';
    s.textContent = '·';
    return s;
  }

  function ensureComposerObservers(box, leftGroup) {
    if (box && typeof ResizeObserver === 'function' && (!window.__lm_composer_ro || window.__lm_composer_ro_target !== box)) {
      if (window.__lm_composer_ro) {
        try { window.__lm_composer_ro.disconnect(); } catch {}
      }
      let rafId = 0;
      const ro = new ResizeObserver(() => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          renderMetricsPill();
        });
      });
      ro.observe(box);
      window.__lm_composer_ro = ro;
      window.__lm_composer_ro_target = box;
    }
    if (leftGroup && typeof MutationObserver === 'function' && (!window.__lm_footer_mo || window.__lm_footer_mo_target !== leftGroup)) {
      if (window.__lm_footer_mo) {
        try { window.__lm_footer_mo.disconnect(); } catch {}
      }
      let mutRaf = 0;
      const mo = new MutationObserver((muts) => {
        const selfOnly = muts.every(
          (m) =>
            m.target.id === 'lm-metrics-pill' ||
            Array.from(m.addedNodes).concat(Array.from(m.removedNodes)).every((n) => n.id === 'lm-metrics-pill')
        );
        if (selfOnly || mutRaf) return;
        mutRaf = requestAnimationFrame(() => {
          mutRaf = 0;
          renderMetricsPill();
        });
      });
      mo.observe(leftGroup, { childList: true, subtree: true, characterData: true });
      window.__lm_footer_mo = mo;
      window.__lm_footer_mo_target = leftGroup;
    }
  }

  function measureFooterSpace(footer, leftGroup, rightGroup, pill) {
    const prevDisplay = pill ? pill.style.display : '';
    const wasInLeft = pill && pill.parentElement === leftGroup;
    if (pill && wasInLeft) pill.style.display = 'none';

    let naturalLeft = 0;
    for (let i = 0; i < leftGroup.children.length; i++) {
      const ch = leftGroup.children[i];
      if (ch.id === 'lm-metrics-pill') continue;
      const w = ch.getBoundingClientRect().width;
      if (w > 0) naturalLeft += Math.ceil(w);
    }
    const rightWidth = rightGroup ? Math.ceil(rightGroup.getBoundingClientRect().width) : 0;
    const footerWidth = Math.floor(footer.getBoundingClientRect().width || footer.clientWidth || 0);

    if (pill && wasInLeft) pill.style.display = prevDisplay;
    return { footerWidth, avail: footerWidth - naturalLeft - rightWidth - 16 };
  }

  function mountMetricsPill() {
    if (FEATURES.metrics === false) {
      const old = document.getElementById('lm-metrics-pill');
      if (old) old.remove();
      return null;
    }
    const box = document.getElementById('antigravity.agentSidePanelInputBox');
    if (!box) return null;
    const footer = findComposerFooter(box);
    if (!footer || !footer.children[0]) return null;

    const leftGroup = footer.children[0];
    const rightGroup = footer.children[1] || null;
    ensureComposerObservers(box, leftGroup);

    let pill = document.getElementById('lm-metrics-pill');
    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'lm-metrics-pill';
    }

    pill.onmouseenter = () => {
      if (!window.__lm_last_metrics || !window.__lm_last_metrics.outputTokens) return;
      const tt = ensureMetricsTooltip();
      if (!tt) return;
      renderTooltipContent(window.__lm_last_metrics);
      positionTooltip(pill, tt);
      tt.setAttribute('data-visible', 'true');
    };
    pill.onmouseleave = () => {
      const tt = document.getElementById('lm-metrics-tooltip');
      if (tt) tt.setAttribute('data-visible', 'false');
    };
    pill.onclick = () => {
      if (FEATURES.dashboard !== false) {
        const tt = document.getElementById('lm-metrics-tooltip');
        if (tt) tt.setAttribute('data-visible', 'false');
        openTokenDashboard();
      }
    };

    const { avail } = measureFooterSpace(footer, leftGroup, rightGroup, pill);
    return { pill, footer, leftGroup, avail };
  }

  function buildPillNodes(containerLeft, containerRight, m, tier) {
    const dot = document.createElement('span');
    dot.className = 'lm-pill-dot';
    containerLeft.appendChild(dot);

    const ctxPct = m.ctxLimit > 0 ? Math.min(100, Math.round((m.ctxUsed / m.ctxLimit) * 100)) : 0;

    if (tier === 'full' || tier === 'compact' || tier === 'wrapped') {
      if (m.tokPerSec) {
        const item = document.createElement('span');
        item.className = 'lm-m-item';
        item.appendChild(createTinyIcon('M9.2 1.8L3.6 9.2h4.2L6.8 14.2l5.6-7.4H8.2z'));
        const tps = document.createElement('span');
        tps.className = 'lm-m-tps';
        tps.textContent = `${Math.round(m.tokPerSec)}/s`;
        item.appendChild(tps);
        containerLeft.appendChild(item);
      }

      if ((tier === 'full' || tier === 'wrapped') && m.ttftSec != null) {
        if (tier !== 'wrapped' && m.tokPerSec) containerRight.appendChild(makeSep());
        const item = document.createElement('span');
        item.className = 'lm-m-item';
        item.appendChild(createTinyIcon('M8 4.5V8l2.3 1.4M8 14a6 6 0 100-12 6 6 0 000 12z'));
        const ttft = document.createElement('span');
        ttft.className = 'lm-m-ttft';
        ttft.textContent = `${m.ttftSec.toFixed(1)}s`;
        item.appendChild(ttft);
        containerRight.appendChild(item);
      }

      if (m.tokPerSec || ((tier === 'full' || tier === 'wrapped') && m.ttftSec != null)) {
        containerRight.appendChild(makeSep());
      }

      const ctxWrap = document.createElement('span');
      ctxWrap.className = 'lm-ctx-wrap';
      const track = document.createElement('span');
      track.className = 'lm-ctx-track';
      const fill = document.createElement('span');
      fill.className = 'lm-ctx-fill';
      fill.style.width = `${ctxPct}%`;
      track.appendChild(fill);
      const ctxTxt = document.createElement('span');
      ctxTxt.className = 'lm-m-ctx';
      ctxTxt.textContent = `${ctxPct}%`;
      ctxWrap.appendChild(track);
      ctxWrap.appendChild(ctxTxt);
      containerRight.appendChild(ctxWrap);

      if (tier === 'full' || tier === 'wrapped') {
        containerRight.appendChild(makeSep());
        const item = document.createElement('span');
        item.className = 'lm-m-item';
        item.appendChild(createTinyIcon('M8 12.5V3.5M4.5 6.8L8 3.3l3.5 3.5'));
        const out = document.createElement('span');
        out.className = 'lm-m-out';
        out.textContent = fmtK(m.outputTokens);
        item.appendChild(out);
        containerRight.appendChild(item);
      }
    } else {
      const ctxTxt = document.createElement('span');
      ctxTxt.className = 'lm-m-ctx';
      ctxTxt.textContent = `${ctxPct}%`;
      containerRight.appendChild(ctxTxt);
    }

    const warnTokens = Number(CFG.contextWarnTokens) || 220000;
    return ctxPct >= 85 ? 'crit' : (ctxPct >= 60 || m.ctxUsed >= warnTokens) ? 'warn' : 'ok';
  }

  function renderMetricsPill(data) {
    if (data !== undefined) window.__lm_last_metrics = data;
    const m = window.__lm_last_metrics;
    const mounted = mountMetricsPill();
    if (!mounted) return;
    const { pill, footer, leftGroup, avail } = mounted;

    if (!m || !m.outputTokens) {
      pill.style.display = 'none';
      return;
    }

    pill.title = FEATURES.dashboard !== false ? '悬停查看实时遥测 · 点击打开 Token 用量热力图' : '悬停查看实时遥测';

    const tierOrder =
      avail >= 210 ? ['full', 'compact', 'micro', 'wrapped']
        : avail >= 120 ? ['compact', 'micro', 'wrapped']
          : avail >= 64 ? ['micro', 'wrapped']
            : ['wrapped'];

    let chosenTier = tierOrder[tierOrder.length - 1];
    for (let idx = 0; idx < tierOrder.length; idx++) {
      const tier = tierOrder[idx];
      pill.textContent = '';
      if (tier === 'wrapped') {
        pill.classList.add('lm-pill-wrapped');
        if (pill.parentElement !== footer.parentElement && footer.parentElement) {
          footer.after(pill);
        }
        const leftBox = document.createElement('span');
        leftBox.className = 'lm-pill-left';
        const rightBox = document.createElement('span');
        rightBox.className = 'lm-pill-right';
        const ctxLevel = buildPillNodes(leftBox, rightBox, m, 'wrapped');
        pill.appendChild(leftBox);
        pill.appendChild(rightBox);
        pill.setAttribute('data-ctx-level', ctxLevel);
        pill.style.display = 'flex';
        chosenTier = 'wrapped';
        break;
      } else {
        pill.classList.remove('lm-pill-wrapped');
        if (pill.parentElement !== leftGroup) {
          leftGroup.appendChild(pill);
        }
        const ctxLevel = buildPillNodes(pill, pill, m, tier);
        pill.setAttribute('data-ctx-level', ctxLevel);
        pill.style.display = 'inline-flex';
        const realW = Math.ceil(pill.getBoundingClientRect().width) + 8;
        if (realW <= avail) {
          chosenTier = tier;
          break;
        }
      }
    }
    pill.setAttribute('data-tier', chosenTier);
  }

  // --------------------------------------------------------------------------
  // 6. 每日 Token 用量日历热力图看板 (#lm-token-dashboard)
  // --------------------------------------------------------------------------
  let dashMetricMode = 'total'; // 'total' | 'net' | 'output'
  let dashModelRange = 'day'; // 'day' | '7d' | '30d' | 'all'
  let dashSelectedDate = '';
  let dashBudgetEditing = false;

  function getDailyBudget() {
    try {
      const raw = localStorage.getItem(BUDGET_KEY);
      if (raw !== null) {
        const n = Number(raw);
        return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
      }
    } catch {}
    const cfgVal = Number(CFG.dailyTokenBudget || 0);
    return Number.isFinite(cfgVal) && cfgVal > 0 ? Math.round(cfgVal) : 0;
  }

  function setDailyBudget(tokens) {
    try {
      if (tokens > 0) localStorage.setItem(BUDGET_KEY, String(Math.round(tokens)));
      else localStorage.removeItem(BUDGET_KEY);
    } catch {}
  }

  function fmtModelName(raw) {
    const s = String(raw || '').trim();
    if (!s || s === 'unknown') return '未知模型';
    if (s === '__other__') return '其他模型';
    return s.replace(/^gemini-/i, '').replace(/^MODEL_/, '');
  }

  function fmtHitPct(uncached, cached) {
    const totalIn = (uncached || 0) + (cached || 0);
    if (totalIn <= 0) return '—';
    return ((cached / totalIn) * 100).toFixed(1) + '%';
  }

  function formatDateYmd(dt) {
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function parseYmdLocal(ymd) {
    const [y, m, d] = String(ymd || '').split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function getMetricVal(arr, mode) {
    if (!Array.isArray(arr)) return 0;
    if (mode === 'net') return (arr[1] || 0) + (arr[3] || 0);
    if (mode === 'output') return arr[3] || 0;
    return arr[0] || 0;
  }

  function getModelMetricVal(mArr, mode) {
    if (!Array.isArray(mArr)) return 0;
    if (mode === 'net') return mArr[1] || 0;
    if (mode === 'output') return mArr[2] || 0;
    return mArr[0] || 0;
  }

  function aggregateModels(stats, selectedDate, range, mode) {
    const dayModels = (stats && stats.dayModels) || {};
    const todayDt = parseYmdLocal((stats && stats.today) || formatDateYmd(new Date()));
    let dateKeys = [];
    if (range === 'day') {
      dateKeys = selectedDate && dayModels[selectedDate] ? [selectedDate] : [];
    } else if (range === '7d' || range === '30d') {
      const span = range === '7d' ? 7 : 30;
      for (let i = 0; i < span; i++) {
        const dt = new Date(todayDt);
        dt.setDate(dt.getDate() - i);
        const k = formatDateYmd(dt);
        if (dayModels[k]) dateKeys.push(k);
      }
    } else {
      dateKeys = Object.keys(dayModels);
    }

    const sums = Object.create(null);
    for (const dk of dateKeys) {
      const map = dayModels[dk];
      if (!map) continue;
      for (const [mk, mv] of Object.entries(map)) {
        const v = getModelMetricVal(mv, mode);
        const c = (mv && mv[3]) || 0;
        if (v <= 0 && c <= 0) continue;
        if (!sums[mk]) sums[mk] = [0, 0];
        sums[mk][0] += v;
        sums[mk][1] += c;
      }
    }

    const rows = Object.entries(sums)
      .map(([model, pair]) => ({ model, val: pair[0], calls: pair[1] }))
      .sort((a, b) => b.val - a.val);

    if (rows.length > 6) {
      const head = rows.slice(0, 5);
      const rest = rows.slice(5).reduce(
        (acc, r) => {
          acc.val += r.val;
          acc.calls += r.calls;
          return acc;
        },
        { model: '__other__', val: 0, calls: 0 }
      );
      head.push(rest);
      return head;
    }
    return rows;
  }

  function exportTokenCsv(stats) {
    const daysMap = (stats && stats.days) || {};
    const dayModels = (stats && stats.dayModels) || {};
    const dates = Object.keys(daysMap).sort().reverse();
    const lines = ['date,total_tokens,net_tokens,uncached_input,cached_input,cache_hit_pct,output_tokens,thinking_tokens,calls,top_model'];
    for (const d of dates) {
      const a = daysMap[d] || [0, 0, 0, 0, 0, 0];
      const totalIn = (a[1] || 0) + (a[2] || 0);
      const hit = totalIn > 0 ? ((a[2] / totalIn) * 100).toFixed(1) + '%' : '0%';
      let topModel = '';
      if (dayModels[d]) {
        let bestV = -1;
        for (const [mk, mv] of Object.entries(dayModels[d])) {
          const v = (mv && mv[0]) || 0;
          if (v > bestV) {
            bestV = v;
            topModel = mk;
          }
        }
      }
      lines.push([d, a[0] || 0, (a[1] || 0) + (a[3] || 0), a[1] || 0, a[2] || 0, hit, a[3] || 0, a[4] || 0, a[5] || 0, topModel].join(','));
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumea-token-usage-${(stats && stats.today) || formatDateYmd(new Date())}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function ensureHeatTip() {
    let tip = document.getElementById('lm-heat-tip');
    if (!tip && document.body) {
      tip = document.createElement('div');
      tip.id = 'lm-heat-tip';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function hideHeatTip() {
    const tip = document.getElementById('lm-heat-tip');
    if (tip) tip.setAttribute('data-visible', 'false');
  }

  function renderTokenDashboard() {
    const backdrop = document.getElementById('lm-token-dashboard-backdrop');
    if (!backdrop || backdrop.getAttribute('data-open') !== 'true') return;
    let card = document.getElementById('lm-token-dashboard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'lm-token-dashboard';
      backdrop.appendChild(card);
    }
    card.textContent = '';

    const stats = window.__lm_token_stats || { today: formatDateYmd(new Date()), days: {}, dayModels: {} };
    const daysMap = stats.days || {};
    const todayStr = stats.today || formatDateYmd(new Date());
    if (!dashSelectedDate) dashSelectedDate = todayStr;
    const budget = getDailyBudget();

    const header = document.createElement('div');
    header.className = 'lm-db-hdr';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'lm-db-title-wrap';
    const titleEl = document.createElement('span');
    titleEl.className = 'lm-db-title';
    titleEl.textContent = '每日 Token 用量看板';
    const subEl = document.createElement('span');
    subEl.className = 'lm-db-sub';
    subEl.textContent = root.getAttribute('data-lm-mode') === 'dark' ? '· 极夜 · Void Aurora' : '· 晨露 · Dawn Pearl';
    titleWrap.appendChild(titleEl);
    titleWrap.appendChild(subEl);

    const controls = document.createElement('div');
    controls.className = 'lm-db-controls';
    const seg = document.createElement('div');
    seg.className = 'lm-db-seg';
    for (const [mKey, mLabel] of [['total', '全部'], ['net', '净消耗'], ['output', '仅输出']]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = mLabel;
      btn.setAttribute('data-active', dashMetricMode === mKey ? 'true' : 'false');
      btn.addEventListener('click', () => {
        dashMetricMode = mKey;
        renderTokenDashboard();
      });
      seg.appendChild(btn);
    }

    const budgetBtn = document.createElement('button');
    budgetBtn.type = 'button';
    budgetBtn.className = 'lm-db-action-btn';
    budgetBtn.textContent = budget > 0 ? `预算 ${fmtK(budget)}` : '设预算';
    budgetBtn.title = '设置每日 Token 预算上限';
    budgetBtn.setAttribute('data-active', dashBudgetEditing || budget > 0 ? 'true' : 'false');
    budgetBtn.addEventListener('click', () => {
      dashBudgetEditing = !dashBudgetEditing;
      renderTokenDashboard();
    });

    const csvBtn = document.createElement('button');
    csvBtn.type = 'button';
    csvBtn.className = 'lm-db-action-btn';
    csvBtn.textContent = '导出 CSV';
    csvBtn.title = '导出每日 Token 用量与模型分布 CSV';
    csvBtn.addEventListener('click', () => exportTokenCsv(stats));

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lm-db-close';
    closeBtn.title = '关闭看板 (Esc)';
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', closeTokenDashboard);

    controls.appendChild(seg);
    controls.appendChild(budgetBtn);
    controls.appendChild(csvBtn);
    controls.appendChild(closeBtn);
    header.appendChild(titleWrap);
    header.appendChild(controls);
    card.appendChild(header);

    if (dashBudgetEditing) {
      const bRow = document.createElement('div');
      bRow.className = 'lm-db-budget-row';
      const bLbl = document.createElement('span');
      bLbl.textContent = '每日预算上限 (M Tokens，如 50 表示 50M)：';
      const bInput = document.createElement('input');
      bInput.type = 'number';
      bInput.min = '0';
      bInput.step = '1';
      bInput.placeholder = '例如 50';
      bInput.className = 'lm-db-budget-input';
      if (budget > 0) bInput.value = String(Math.round((budget / 1e6) * 10) / 10);

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'lm-db-action-btn';
      saveBtn.setAttribute('data-active', 'true');
      saveBtn.textContent = '保存';
      const commitBudget = () => {
        const m = Number(bInput.value);
        setDailyBudget(Number.isFinite(m) && m > 0 ? m * 1e6 : 0);
        dashBudgetEditing = false;
        renderTokenDashboard();
      };
      saveBtn.addEventListener('click', commitBudget);
      bInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') commitBudget();
      });

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'lm-db-action-btn';
      clearBtn.textContent = '清除';
      clearBtn.addEventListener('click', () => {
        setDailyBudget(0);
        dashBudgetEditing = false;
        renderTokenDashboard();
      });

      bRow.appendChild(bLbl);
      bRow.appendChild(bInput);
      bRow.appendChild(saveBtn);
      bRow.appendChild(clearBtn);
      card.appendChild(bRow);
      setTimeout(() => bInput.focus(), 0);
    }

    const todayDt = parseYmdLocal(todayStr);
    let sum7 = 0, uncached7 = 0, cached7 = 0;
    let sum30 = 0, uncached30 = 0, cached30 = 0, max30 = 0, over30 = 0;
    for (let i = 0; i < 30; i++) {
      const dt = new Date(todayDt);
      dt.setDate(dt.getDate() - i);
      const a = daysMap[formatDateYmd(dt)];
      const v = getMetricVal(a, dashMetricMode);
      if (i < 7) {
        sum7 += v;
        if (a) { uncached7 += a[1] || 0; cached7 += a[2] || 0; }
      }
      sum30 += v;
      if (a) { uncached30 += a[1] || 0; cached30 += a[2] || 0; }
      if (v > max30) max30 = v;
      if (budget > 0 && v > budget) over30++;
    }

    let sumAll = 0, uncachedAll = 0, cachedAll = 0, activeDays = 0, allCalls = 0;
    for (const arr of Object.values(daysMap)) {
      const v = getMetricVal(arr, dashMetricMode);
      if (v > 0) activeDays++;
      sumAll += v;
      if (arr) {
        uncachedAll += arr[1] || 0;
        cachedAll += arr[2] || 0;
        allCalls += arr[5] || 0;
      }
    }

    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const dt = new Date(todayDt);
      dt.setDate(dt.getDate() - i);
      const v = getMetricVal(daysMap[formatDateYmd(dt)], dashMetricMode);
      if (v > 0) streak++;
      else if (i > 0) break;
    }

    const todayArr = daysMap[todayStr] || [0, 0, 0, 0, 0, 0];
    const todayVal = getMetricVal(todayArr, dashMetricMode);
    const todayBudgetPct = budget > 0 ? Math.round((todayVal / budget) * 100) : 0;

    const kpis = document.createElement('div');
    kpis.className = 'lm-db-kpis';
    const kpiData = [
      [
        '今日用量',
        fmtK(todayVal),
        budget > 0 ? `${todayArr[5] || 0} 次 · 预算 ${todayBudgetPct}%` : `${todayArr[5] || 0} 次 · 缓存 ${fmtHitPct(todayArr[1], todayArr[2])}`,
        budget > 0 ? todayBudgetPct : null
      ],
      ['近 7 天累计', fmtK(sum7), `日均 ${fmtK(sum7 / 7)} · 命中 ${fmtHitPct(uncached7, cached7)}`, null],
      [
        '近 30 天累计',
        fmtK(sum30),
        budget > 0 ? `峰值 ${fmtK(max30)} · 超预算 ${over30} 天` : `峰值 ${fmtK(max30)} · 命中 ${fmtHitPct(uncached30, cached30)}`,
        null
      ],
      ['全库累计', fmtK(sumAll), `${activeDays} 天 · 连续 ${streak} 天 · 命中 ${fmtHitPct(uncachedAll, cachedAll)}`, null]
    ];
    for (const [lbl, val, sub, barPct] of kpiData) {
      const box = document.createElement('div');
      box.className = 'lm-db-kpi';
      const l = document.createElement('div');
      l.className = 'lm-db-kpi-lbl';
      l.textContent = lbl;
      const v = document.createElement('div');
      v.className = 'lm-db-kpi-val';
      v.textContent = val;
      const s = document.createElement('div');
      s.className = 'lm-db-kpi-sub';
      s.textContent = sub;
      box.appendChild(l);
      box.appendChild(v);
      box.appendChild(s);
      if (barPct !== null) {
        const bar = document.createElement('div');
        bar.className = 'lm-db-budget-bar';
        const fill = document.createElement('div');
        fill.className = 'lm-db-budget-fill';
        fill.style.width = `${Math.min(100, barPct)}%`;
        if (barPct >= 100) fill.setAttribute('data-tone', 'over');
        else if (barPct >= 80) fill.setAttribute('data-tone', 'warn');
        bar.appendChild(fill);
        box.appendChild(bar);
      }
      kpis.appendChild(box);
    }
    card.appendChild(kpis);

    // 近 26 周 GitHub 风格日历热力图
    const WEEKS = 26;
    const dowMon0 = (todayDt.getDay() + 6) % 7;
    const startDt = new Date(todayDt);
    startDt.setDate(startDt.getDate() - dowMon0 - (WEEKS - 1) * 7);

    const cells = [];
    const activeVals = [];
    for (let w = 0; w < WEEKS; w++) {
      for (let d = 0; d < 7; d++) {
        const dt = new Date(startDt);
        dt.setDate(startDt.getDate() + w * 7 + d);
        const ymd = formatDateYmd(dt);
        const isFuture = dt.getTime() > todayDt.getTime();
        const arr = !isFuture ? (daysMap[ymd] || null) : null;
        const val = arr ? getMetricVal(arr, dashMetricMode) : 0;
        if (!isFuture && val > 0) activeVals.push(val);
        cells.push({ w, d, dt, ymd, isFuture, arr, val });
      }
    }

    activeVals.sort((a, b) => a - b);
    let q1 = 1, q2 = 2, q3 = 3;
    if (activeVals.length >= 4) {
      q1 = activeVals[Math.floor((activeVals.length - 1) * 0.25)];
      q2 = activeVals[Math.floor((activeVals.length - 1) * 0.50)];
      q3 = activeVals[Math.floor((activeVals.length - 1) * 0.78)];
    } else if (activeVals.length > 0) {
      const mx = activeVals[activeVals.length - 1];
      q1 = mx * 0.25;
      q2 = mx * 0.50;
      q3 = mx * 0.75;
    }
    const levelOf = (v) => (v <= 0 ? 0 : v <= q1 ? 1 : v <= q2 ? 2 : v <= q3 ? 3 : 4);

    const heatWrap = document.createElement('div');
    heatWrap.className = 'lm-heat-wrap';

    const monthsRow = document.createElement('div');
    monthsRow.className = 'lm-heat-months';
    monthsRow.style.gridTemplateColumns = `repeat(${WEEKS}, 13px)`;
    let lastMonth = -1;
    for (let w = 0; w < WEEKS; w++) {
      const colDt = cells[w * 7].dt;
      const mEl = document.createElement('span');
      const mNum = colDt.getMonth() + 1;
      if (mNum !== lastMonth) {
        mEl.textContent = `${mNum}月`;
        lastMonth = mNum;
      }
      monthsRow.appendChild(mEl);
    }
    heatWrap.appendChild(monthsRow);

    const bodyRow = document.createElement('div');
    bodyRow.className = 'lm-heat-body';

    const dayAxis = document.createElement('div');
    dayAxis.className = 'lm-heat-days';
    for (const lbl of ['一', '', '三', '', '五', '', '日']) {
      const s = document.createElement('span');
      s.textContent = lbl;
      dayAxis.appendChild(s);
    }

    const grid = document.createElement('div');
    grid.className = 'lm-heat-grid';
    const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

    for (const c of cells) {
      const cell = document.createElement('div');
      cell.className = 'lm-heat-cell';
      if (c.isFuture) {
        cell.setAttribute('data-empty', 'true');
      } else {
        cell.setAttribute('data-level', String(levelOf(c.val)));
        cell.setAttribute('data-date', c.ymd);
        if (c.ymd === dashSelectedDate) cell.setAttribute('data-selected', 'true');
        if (budget > 0 && c.val > budget) cell.setAttribute('data-over-budget', 'true');

        cell.addEventListener('mouseenter', () => {
          const tip = ensureHeatTip();
          if (!tip) return;
          const a = c.arr || [0, 0, 0, 0, 0, 0];
          const bPct = budget > 0 ? Math.round((c.val / budget) * 100) : 0;
          tip.textContent = '';
          const l1 = document.createElement('div');
          l1.style.fontWeight = '600';
          l1.textContent = `${c.ymd} (${weekNames[c.dt.getDay()]})${budget > 0 ? ` · 预算 ${bPct}%` : ''}`;
          const l2 = document.createElement('div');
          l2.textContent = `总计: ${fmtK(a[0])} · 净消耗: ${fmtK(a[1] + a[3])} · 输出: ${fmtK(a[3])}`;
          const l3 = document.createElement('div');
          l3.style.color = 'var(--lm-muted)';
          l3.textContent = `缓存命中 ${fmtHitPct(a[1], a[2])} · ${a[5]} 次调用`;
          tip.appendChild(l1);
          tip.appendChild(l2);
          tip.appendChild(l3);
          const rect = cell.getBoundingClientRect();
          tip.style.left = `${Math.min(window.innerWidth - 270, Math.max(10, rect.left - 80))}px`;
          tip.style.top = `${Math.max(10, rect.top - 64)}px`;
          tip.setAttribute('data-visible', 'true');
        });
        cell.addEventListener('mouseleave', hideHeatTip);
        cell.addEventListener('click', () => {
          dashSelectedDate = c.ymd;
          hideHeatTip();
          renderTokenDashboard();
        });
      }
      grid.appendChild(cell);
    }

    bodyRow.appendChild(dayAxis);
    bodyRow.appendChild(grid);
    heatWrap.appendChild(bodyRow);

    const heatFooter = document.createElement('div');
    heatFooter.className = 'lm-heat-footer';
    const rangeTxt = document.createElement('span');
    rangeTxt.textContent = `近 ${WEEKS} 周（共 ${allCalls} 次调用）· 点击方块查看单日详情`;
    const legend = document.createElement('div');
    legend.className = 'lm-heat-legend';
    const lessSpan = document.createElement('span');
    lessSpan.textContent = '少';
    legend.appendChild(lessSpan);
    for (let lv = 0; lv <= 4; lv++) {
      const b = document.createElement('span');
      b.className = 'lm-heat-legend-box';
      b.setAttribute('data-level', String(lv));
      b.title = lv === 0 ? '0 Tokens' : lv === 1 ? `≤ ${fmtK(q1)}` : lv === 2 ? `≤ ${fmtK(q2)}` : lv === 3 ? `≤ ${fmtK(q3)}` : `> ${fmtK(q3)}`;
      legend.appendChild(b);
    }
    const moreSpan = document.createElement('span');
    moreSpan.textContent = '多';
    legend.appendChild(moreSpan);
    heatFooter.appendChild(rangeTxt);
    heatFooter.appendChild(legend);
    heatWrap.appendChild(heatFooter);
    card.appendChild(heatWrap);

    // 单日明细
    const selArr = daysMap[dashSelectedDate] || [0, 0, 0, 0, 0, 0];
    const selDt = parseYmdLocal(dashSelectedDate);
    const totalIn = selArr[1] + selArr[2];
    const hitPct = totalIn > 0 ? ((selArr[2] / totalIn) * 100).toFixed(1) + '%' : '—';
    const selVal = getMetricVal(selArr, dashMetricMode);
    const pctOfPeak = max30 > 0 ? Math.min(100, Math.round((selVal / max30) * 100)) : 0;

    const detail = document.createElement('div');
    detail.className = 'lm-day-detail';
    const dHdr = document.createElement('div');
    dHdr.className = 'lm-day-detail-hdr';
    const dTitle = document.createElement('span');
    dTitle.textContent = `${dashSelectedDate} (${weekNames[selDt.getDay()]}) 明细`;
    const dPeak = document.createElement('span');
    dPeak.style.color = 'var(--lm-accent)';
    dPeak.style.fontSize = '11.5px';
    dPeak.textContent = `${selArr[5]} 次调用 · 达近30天峰值 ${pctOfPeak}%`;
    dHdr.appendChild(dTitle);
    dHdr.appendChild(dPeak);
    detail.appendChild(dHdr);

    const dGrid = document.createElement('div');
    dGrid.className = 'lm-day-detail-grid';
    for (const [lbl, val] of [
      ['全部 Token', fmtK(selArr[0])],
      ['净消耗 (非缓存+输出)', fmtK(selArr[1] + selArr[3])],
      ['缓存输入 (命中率)', `${fmtK(selArr[2])} · ${hitPct}`],
      ['输出 (含思考)', `${fmtK(selArr[3])} (思考 ${fmtK(selArr[4])})`]
    ]) {
      const box = document.createElement('div');
      const l = document.createElement('div');
      l.className = 'lm-day-stat-lbl';
      l.textContent = lbl;
      const v = document.createElement('div');
      v.className = 'lm-day-stat-val';
      v.textContent = val;
      box.appendChild(l);
      box.appendChild(v);
      dGrid.appendChild(box);
    }
    detail.appendChild(dGrid);
    card.appendChild(detail);

    // 模型用量拆分
    const modelSec = document.createElement('div');
    modelSec.className = 'lm-model-section';
    const mHdr = document.createElement('div');
    mHdr.className = 'lm-model-hdr';
    const mTitle = document.createElement('span');
    mTitle.textContent = '模型用量拆分';
    const mSeg = document.createElement('div');
    mSeg.className = 'lm-db-seg';
    for (const [rKey, rLabel] of [
      ['day', `当日 (${dashSelectedDate.slice(5)})`],
      ['7d', '近 7 天'],
      ['30d', '近 30 天'],
      ['all', '全库']
    ]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = rLabel;
      btn.setAttribute('data-active', dashModelRange === rKey ? 'true' : 'false');
      btn.addEventListener('click', () => {
        dashModelRange = rKey;
        renderTokenDashboard();
      });
      mSeg.appendChild(btn);
    }
    mHdr.appendChild(mTitle);
    mHdr.appendChild(mSeg);
    modelSec.appendChild(mHdr);

    const modelRows = aggregateModels(stats, dashSelectedDate, dashModelRange, dashMetricMode);
    if (modelRows.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'lm-model-empty';
      emptyEl.textContent = '该时间段暂无模型调用记录';
      modelSec.appendChild(emptyEl);
    } else {
      const mTotal = modelRows.reduce((s, r) => s + r.val, 0);
      const mMax = modelRows[0].val || 1;
      const mList = document.createElement('div');
      mList.className = 'lm-model-list';
      for (const r of modelRows) {
        const row = document.createElement('div');
        row.className = 'lm-model-row';
        const nm = document.createElement('span');
        nm.className = 'lm-model-name';
        nm.textContent = fmtModelName(r.model);
        nm.title = r.model;

        const barWrap = document.createElement('div');
        barWrap.className = 'lm-model-bar-wrap';
        const fill = document.createElement('div');
        fill.className = 'lm-model-bar-fill';
        fill.style.width = `${Math.max(2, Math.round((r.val / mMax) * 100))}%`;
        barWrap.appendChild(fill);

        const share = mTotal > 0 ? Math.round((r.val / mTotal) * 100) : 0;
        const valEl = document.createElement('span');
        valEl.className = 'lm-model-val';
        valEl.textContent = `${fmtK(r.val)} (${share}%) · ${r.calls}次`;

        row.appendChild(nm);
        row.appendChild(barWrap);
        row.appendChild(valEl);
        mList.appendChild(row);
      }
      modelSec.appendChild(mList);
    }
    card.appendChild(modelSec);
  }

  function closeTokenDashboard() {
    hideHeatTip();
    const backdrop = document.getElementById('lm-token-dashboard-backdrop');
    if (backdrop) backdrop.setAttribute('data-open', 'false');
  }

  function openTokenDashboard() {
    if (!document.body || FEATURES.dashboard === false) return;
    let backdrop = document.getElementById('lm-token-dashboard-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'lm-token-dashboard-backdrop';
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeTokenDashboard();
      });
      document.body.appendChild(backdrop);
    }
    backdrop.setAttribute('data-open', 'true');
    renderTokenDashboard();
    if (typeof window.__lmMetricsQuery === 'function') {
      try {
        window.__lmMetricsQuery(JSON.stringify({ reqId: ++reqCounter, cascadeId: getActiveCascadeId(), wantDaily: true }));
      } catch {}
    }
  }

  window.__lm_open_dashboard = openTokenDashboard;
  window.__lmOnDailyTokensResult = (payload) => {
    try {
      const stats = typeof payload === 'string' ? JSON.parse(payload) : payload;
      if (!stats) return;
      window.__lm_token_stats = stats;
      if (!dashBudgetEditing) renderTokenDashboard();
    } catch {}
  };

  let reqCounter = 0;
  window.__lmOnMetricsResult = (payload) => {
    try {
      const data = typeof payload === 'string' ? JSON.parse(payload) : payload;
      if (!data) return;
      const activeCid = getActiveCascadeId();
      if (data.cascadeId && activeCid && data.cascadeId !== activeCid) return;
      renderMetricsPill(data);
    } catch {}
  };

  function requestMetricsUpdate() {
    if (FEATURES.metrics === false) return;
    const cid = getActiveCascadeId();
    if (!cid) {
      window.__lm_last_metrics = null;
      renderMetricsPill(null);
      return;
    }
    if (typeof window.__lmMetricsQuery !== 'function') {
      renderMetricsPill();
      return;
    }
    try {
      window.__lmMetricsQuery(JSON.stringify({ reqId: ++reqCounter, cascadeId: cid }));
    } catch {}
  }

  // --------------------------------------------------------------------------
  // 7. 原创无损中文界面汉化引擎（WeakMap 可逆还原 + 严密隔离正文/代码/公式）
  // --------------------------------------------------------------------------
  const exactMap = Object.create(null);
  const normMap = Object.create(null);
  const rawSource = DICT_RAW.exact && typeof DICT_RAW.exact === 'object' ? DICT_RAW.exact : DICT_RAW;
  let dictCount = 0;
  for (const [k, v] of Object.entries(rawSource)) {
    if (k.startsWith('_') || typeof v !== 'string') continue;
    exactMap[k] = v;
    normMap[k.replace(/\s+/g, ' ').trim()] = v;
    dictCount++;
  }

  const EXCLUDE_SELECTOR = [
    'code', 'pre', 'kbd', 'samp', 'textarea', 'input', 'style', 'script', 'noscript', 'svg',
    '[contenteditable="true"]', '.ProseMirror', '.katex', '.prose', '.markdown',
    '.monaco-editor', '.xterm', '[class*="file-title"]', '[class*="file-path"]', '[data-testid="file-path"]',
    '.select-text.text-base', '.select-text.whitespace-pre-wrap',
    '[data-testid="conversation-row-sidebar"] a[href^="/c/"]',
    '[data-testid="conversation-row-sidebar"] span.truncate',
    '#lm-metrics-pill', '#lm-metrics-tooltip', '#lm-control-dock',
    '#lm-token-dashboard-backdrop', '#lm-heat-tip', '.lm-effort-slider-card'
  ].join(', ');

  function isExcluded(el) {
    if (!el || el.nodeType !== 1) return false;
    return !!(el.closest && el.closest(EXCLUDE_SELECTOR));
  }

  function fmtTimeZh(s) {
    return String(s || '')
      .replace(/(\d+)\s*days?/gi, '$1 天')
      .replace(/(\d+)\s*hours?/gi, '$1 小时')
      .replace(/(\d+)\s*minutes?/gi, '$1 分钟')
      .replace(/(\d+)\s*seconds?/gi, '$1 秒')
      .replace(/\s*,\s*/g, ' ');
  }

  function lookupTranslation(raw, isAttr = false) {
    if (!raw || typeof raw !== 'string') return null;
    if (exactMap[raw]) return exactMap[raw];
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (exactMap[trimmed]) return raw.replace(trimmed, exactMap[trimmed]);
    const collapsed = trimmed.replace(/\s+/g, ' ');
    if (normMap[collapsed]) return normMap[collapsed];

    let m;
    if ((m = collapsed.match(/^Version\s+([\d.]+(?:-[\w.-]+)?)$/i))) return `版本 ${m[1]}`;
    if (isAttr && (m = collapsed.match(/^Close\s+(.+)$/))) return `关闭 ${m[1]}`;
    if ((m = collapsed.match(/^Your Plan:\s*(.+)$/i))) return `当前方案：${m[1]}`;
    if (/^Your Plan:?$/i.test(collapsed)) return '当前方案：';
    if ((m = collapsed.match(/^Available AI Credits:\s*(.+)$/i))) return `可用 AI 点数：${m[1]}`;
    if (/^Available AI Credits:?$/i.test(collapsed)) return '可用 AI 点数：';
    if ((m = collapsed.match(/^Project ID:\s*(.+)$/i))) return `项目 ID：${m[1]}`;
    if ((m = collapsed.match(/^You have used some of your (weekly|5-hour) limit, it will fully refresh in (.+)\.$/i))) {
      const prefix = m[1].toLowerCase() === 'weekly' ? '本周额度已使用部分，将在 ' : '5 小时额度已使用部分，将在 ';
      return prefix + fmtTimeZh(m[2]) + ' 后完全重置。';
    }
    if ((m = collapsed.match(/^You have not used any of your (weekly|5-hour) limit\.$/i))) {
      return m[1].toLowerCase() === 'weekly' ? '本周额度尚未消耗。' : '5 小时额度尚未消耗。';
    }
    if ((m = collapsed.match(/^You have reached your (weekly|5-hour) limit, it will fully refresh in (.+)\.$/i))) {
      const prefix = m[1].toLowerCase() === 'weekly' ? '本周额度已用尽，将在 ' : '5 小时额度已用尽，将在 ';
      return prefix + fmtTimeZh(m[2]) + ' 后完全重置。';
    }
    if ((m = collapsed.match(/^(\d+)\s+active conversations?$/i))) return `${m[1]} 个活跃对话`;
    if ((m = collapsed.match(/^(\d+)\s+files?\s+changed$/i))) return `${m[1]} 个文件变更`;
    if ((m = collapsed.match(/^(\d+)\s+tools?$/i))) return `${m[1]} 个工具`;
    if ((m = collapsed.match(/^See all\s*\((\d+)\)$/i))) return `查看全部 (${m[1]})`;
    if ((m = collapsed.match(/^Worked for\s+(\d+[smhd])$/i))) return `已执行 ${m[1]}`;
    if ((m = collapsed.match(/^Thought for\s+(\d+[smhd])$/i))) return `已思考 ${m[1]}`;
    if ((m = collapsed.match(/^(Show|Hide)\s+(\d+)\s+breakdowns?$/i))) {
      return `${m[1].toLowerCase() === 'show' ? '展开' : '收起'} ${m[2]} 项明细`;
    }
    if ((m = collapsed.match(/^(.+)\s+Weekly Limit$/i))) return `${m[1]} 每周额度`;
    return null;
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const parent = node.parentElement;
    if (!parent || isExcluded(parent)) return;
    const cur = node.nodeValue;
    if (!cur || !/[A-Za-z]/.test(cur)) return;

    const existing = origMap.get(node);
    if (existing && cur === existing.translated) return;

    const zh = lookupTranslation(cur);
    if (zh && zh !== cur) {
      origMap.set(node, { original: cur, translated: zh });
      node.nodeValue = zh;
    }
  }

  function translateAttrs(el) {
    if (!el || el.nodeType !== 1 || isExcluded(el)) return;
    for (const attr of ['title', 'placeholder', 'aria-label']) {
      const val = el.getAttribute(attr);
      if (!val || !/[A-Za-z]/.test(val)) continue;
      const zh = lookupTranslation(val, true);
      if (zh && zh !== val) {
        const origKey = 'data-lm-orig-' + attr;
        if (!el.hasAttribute(origKey)) {
          el.setAttribute(origKey, val);
        }
        el.setAttribute(attr, zh);
      }
    }
  }

  function translateSubtree(rootNode) {
    if (!rootNode) return;
    if (rootNode.nodeType === 3) {
      translateTextNode(rootNode);
      return;
    }
    if (rootNode.nodeType !== 1 || isExcluded(rootNode)) return;
    translateAttrs(rootNode);
    const attrTargets = rootNode.querySelectorAll
      ? rootNode.querySelectorAll('[title], [placeholder], [aria-label]')
      : [];
    for (let i = 0; i < attrTargets.length; i++) {
      translateAttrs(attrTargets[i]);
    }
    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      translateTextNode(walker.currentNode);
    }
  }

  // --------------------------------------------------------------------------
  // 8. 启动注入、定时守护与 CLI 状态接口
  // --------------------------------------------------------------------------
  clearRuntimeHooks();
  applyVisualPrefs();
  auroraController = setupAuroraCanvas();
  ensureToolbar();
  setupEffortSliderEnhancer();
  mountMetricsPill();
  renderMetricsPill();
  requestMetricsUpdate();

  window.__lm_toolbar_timer = setInterval(ensureToolbar, 2000);
  window.__lm_metrics_timer = setInterval(requestMetricsUpdate, 2500);

  if (FEATURES.i18n !== false) {
    translateSubtree(document.body);
    const dirty = new Set();
    let scheduled = false;

    const flush = () => {
      scheduled = false;
      const batch = Array.from(dirty).slice(0, 120);
      for (const n of batch) {
        dirty.delete(n);
        translateSubtree(n);
      }
      if (dirty.size > 0) schedule();
    };
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      setTimeout(() => requestAnimationFrame(flush), 40);
    };

    window.__lm_i18n_observer = new MutationObserver((muts) => {
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === 'characterData') {
          if (m.target && m.target.parentElement && !isExcluded(m.target.parentElement)) {
            dirty.add(m.target);
          }
        } else if (m.type === 'attributes') {
          translateAttrs(m.target);
        } else if (m.type === 'childList') {
          if (m.target && m.target.nodeType === 1 && isExcluded(m.target)) continue;
          for (let j = 0; j < m.addedNodes.length; j++) {
            dirty.add(m.addedNodes[j]);
          }
        }
      }
      if (dirty.size > 0) schedule();
    });

    if (document.body) {
      window.__lm_i18n_observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['title', 'placeholder', 'aria-label']
      });
    }
  } else {
    restoreTranslations(document.body);
  }

  window.__lm_version = VERSION;
  window.__lm_state = () => ({
    version: VERSION,
    mode: root.getAttribute('data-lm-mode'),
    fx: root.getAttribute('data-lm-fx'),
    font: root.getAttribute('data-lm-font'),
    fontSize: root.style.getPropertyValue('--lm-chat-font-size'),
    styleMounted: !!document.getElementById('lm-theme-style'),
    auroraMounted: !!document.getElementById('lm-aurora-canvas'),
    dockMounted: !!document.getElementById('lm-control-dock'),
    pillMounted: !!document.getElementById('lm-metrics-pill'),
    pillText: document.getElementById('lm-metrics-pill')?.textContent || '',
    dashboardDays: Object.keys((window.__lm_token_stats && window.__lm_token_stats.days) || {}).length,
    dictCount
  });
  window.__lm_set_prefs = (opts = {}) => {
    if (opts.mode && ['dark', 'light', 'auto'].includes(opts.mode)) setSaved(MODE_KEY, opts.mode);
    if (opts.font && ['sans', 'serif'].includes(opts.font)) setSaved(FONT_KEY, opts.font);
    if (opts.fx && ['on', 'off'].includes(opts.fx)) setSaved(FX_KEY, opts.fx);
    applyVisualPrefs();
    return window.__lm_state();
  };
})(__LM_BOOT__);
