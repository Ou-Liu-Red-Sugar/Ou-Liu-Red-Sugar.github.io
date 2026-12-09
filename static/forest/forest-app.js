// Investing Forest & Market Graph Interactive Engine (D3.js v7 SVG)
// Renders 4 focused views: Module Transmission Graph, Entity & 3-Statement Network,
// Feedback Loops & Chokepoints, and Researched Company Forests Atlas with Compare mode.

const studio = document.querySelector('[data-forest-studio]');
if (studio) {
  initForestStudio(studio);
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function postureClass(basis) {
  if (basis === '对冲') return 'hedge';
  if (basis === '投机') return 'spec';
  if (basis === '庞氏') return 'ponzi';
  return 'hedge';
}

function stmtLabel(stmt, zh) {
  const map = {
    income: zh ? '表一 · 利润表' : 'Income',
    balance: zh ? '表二 · 资产负债表' : 'Balance Sheet',
    cashflow: zh ? '表三 · 现金流' : 'Cash Flow',
  };
  return map[stmt] || stmt;
}

function fmtPct(w) {
  if (typeof w !== 'number' || Number.isNaN(w)) return '—';
  return `${Math.round(w * 100)}%`;
}

function fmtBillion(val, unit = '十亿美元') {
  if (typeof val !== 'number' || Number.isNaN(val)) return '—';
  return `${val.toFixed(val >= 100 ? 1 : 2)} ${unit === '十亿美元' ? 'B' : unit}`;
}

async function initForestStudio(root) {
  const zh = (root.dataset.lang || document.documentElement.lang || 'zh').startsWith('zh');
  const t = (a, b) => (zh ? a : b);

  const tablist = root.querySelector('[data-forest-tabs]');
  const tabs = [...root.querySelectorAll('[data-forest-tabs] [role="tab"]')];
  const thumb = root.querySelector('.forest-tab-thumb');
  const sysGaugesStrip = root.querySelector('[data-sys-gauges]');
  const workbench = root.querySelector('[data-forest-workbench]');
  const checksBoard = root.querySelector('[data-checks-board]');
  const mirrorFiltersWrap = root.querySelector('[data-mirror-filters]');
  const checksRail = root.querySelector('[data-checks-rail]');
  const checksDetail = root.querySelector('[data-checks-detail]');
  const atlasSection = root.querySelector('[data-forest-atlas]');
  const sysSubmodeWrap = root.querySelector('[data-sys-submode]');
  const sysFiltersWrap = root.querySelector('[data-sys-filters]');
  const sysTableHost = root.querySelector('[data-sys-table-host]');
  const mirrorSubmodeWrap = root.querySelector('[data-mirror-submode]');
  const channelFiltersWrap = root.querySelector('[data-channel-filters]');
  const auditSubmodeWrap = root.querySelector('[data-audit-submode]');
  const stmtFiltersWrap = root.querySelector('[data-stmt-filters]');
  const atlasSubmodeWrap = root.querySelector('[data-atlas-submode]');
  const netControlsWrap = root.querySelector('[data-net-controls]');
  const netScopeSel = root.querySelector('[data-net-scope]');
  const canvasControlsWrap = root.querySelector('[data-canvas-controls]');
  const toolbarWrap = root.querySelector('[data-forest-toolbar]');
  const loopsListEl = root.querySelector('[data-loops-list]');
  const svgHost = root.querySelector('[data-svg-host]');
  const svgEl = root.querySelector('[data-forest-svg]');
  const tooltipEl = root.querySelector('[data-forest-tooltip]');
  const legendEl = root.querySelector('[data-forest-legend]');
  const loadingEl = root.querySelector('[data-forest-loading]');
  const inspectorEl = root.querySelector('[data-forest-inspector]');
  const clearFocusBtn = root.querySelector('[data-clear-focus]');

  const jumpInput = root.querySelector('[data-forest-jump]');
  const jumpList = root.querySelector('[data-forest-jump-list]');

  const drawer = root.querySelector('[data-forest-drawer]');
  const drawerBackdrop = root.querySelector('[data-drawer-backdrop]');
  const drawerKicker = root.querySelector('[data-drawer-kicker]');
  const drawerBody = root.querySelector('[data-drawer-body]');
  const closeDrawerBtn = root.querySelector('[data-close-drawer]');

  const atlasGrid = root.querySelector('[data-atlas-grid]');
  const atlasTierBtns = [...root.querySelectorAll('[data-atlas-tier] button')];
  const atlasSectorBtns = [...root.querySelectorAll('[data-atlas-sectors] button')];
  const atlasPostureBtns = [...root.querySelectorAll('[data-atlas-posture] button')];
  const atlasSortSel = root.querySelector('[data-atlas-sort]');
  const compareBar = root.querySelector('[data-compare-bar]');
  const compareInfo = root.querySelector('[data-compare-info]');
  const comparePanel = root.querySelector('[data-compare-panel]');
  const openCompareBtn = root.querySelector('[data-open-compare]');
  const clearCompareBtn = root.querySelector('[data-clear-compare]');

  // Wait for vendored d3 global if deferred
  let waitCount = 0;
  while (!window.d3 && waitCount < 60) {
    await new Promise((r) => setTimeout(r, 50));
    waitCount++;
  }
  const d3 = window.d3;
  if (!d3) {
    if (loadingEl) loadingEl.textContent = t('D3.js 加载失败，请刷新重试。', 'Failed to load D3.js.');
    return;
  }

  let data;
  try {
    const res = await fetch('/forest/forest-data.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (err) {
    if (loadingEl) loadingEl.textContent = t(`加载图谱数据失败：${err.message}`, `Failed to load data: ${err.message}`);
    return;
  }
  if (loadingEl) loadingEl.hidden = true;

  // Build fast lookup indexes
  const modulesById = new Map(data.modules.map((m) => [m.id, m]));
  const companiesById = new Map(data.companies.map((c) => [c.id, c]));
  const companiesByEntity = new Map(data.companies.map((c) => [c.entity_id, c]));
  const sensorsList = data.sensors || [];
  const sensorsById = new Map(sensorsList.map((s) => [s.id, s]));
  const entitiesById = new Map(data.entities.map((e) => [e.id, e]));
  const hubsById = new Map((data.hub_nodes || []).map((h) => [h.id, h]));
  const loopsById = new Map(data.loops.map((l) => [l.id, l]));
  const chokepointsById = new Map(data.chokepoints.map((c) => [c.quantity, c]));
  const mirrorsById = new Map((data.mirror_entries || []).map((m) => [m.id, m]));
  const consolidationsById = new Map((data.consolidations || []).map((c) => [c.id, c]));
  const systemsList = data.systems_report?.systems || [];
  const couplingsList = data.systems_report?.couplings || [];
  const systemsById = new Map(systemsList.map((s) => [s.id, s]));
  const couplingsById = new Map(couplingsList.map((c) => [c.id, c]));
  const identitiesByEntity = new Map();
  for (const idObj of data.statements?.identities || []) {
    if (idObj.id && idObj.id.startsWith('I.FUNDING.')) {
      identitiesByEntity.set(idObj.id.replace('I.FUNDING.', ''), idObj);
    }
  }

  const state = {
    view: 'systems', // systems | mirrors | audit | atlas
    sysSub: 'graph', // graph | table
    sysKind: 'all', // all | 强化 | 制衡 | uncoupled
    mirrorSub: 'ledger', // ledger | consolidations | flow
    mirrorMismatch: 'all', // all | 时间差 | 入表边界差 | 分类差异 | 循环抵销
    selectedMirrorId: (data.mirror_entries || [])[0]?.id || '',
    selectedConsId: (data.consolidations || [])[0]?.id || '',
    fundingChannel: 'all', // all | financing | guarantee_jv | prepayment | terms | delivery
    auditSub: 'modules', // modules | identities | loops | chokepoints
    stmt: 'all', // all | income | balance | cashflow
    selectedLoopId: data.loops[0]?.id || '',
    selectedChokepointId: data.chokepoints[0]?.quantity || '',
    atlasSub: 'cards', // cards | network
    netScope: 'SYS.CREDIT-NDFI', // SYS.* | focus-1hop | focus-2hop | all
    focus: null, // { kind: 'system'|'coupling'|'company'|'sensor'|'module'|'entity'|'hub'|'edge', id }
    atlasTier: 'all', // all | forest | sensor
    atlasSector: 'all',
    atlasPosture: 'all',
    atlasSort: 'ticker',
    compareIds: [],
    compareOpen: false,
  };

  let currentZoom = null;
  let currentSvg = null;
  let currentBounds = { width: 1120, height: 680 };

  // --- Sliding Tab Thumb ---
  function moveThumb(tab, instant = false) {
    if (!thumb || !tab || !tablist) return;
    const listRect = tablist.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const borderLeft = parseFloat(getComputedStyle(tablist).borderLeftWidth) || 0;
    const left = tabRect.left - listRect.left - borderLeft + tablist.scrollLeft;
    if (instant) tablist.classList.add('is-instant');
    thumb.style.width = `${tabRect.width}px`;
    thumb.style.transform = `translateX(${left}px)`;
    tablist.classList.add('is-ready');
    if (instant) requestAnimationFrame(() => tablist.classList.remove('is-instant'));
  }

  function syncTabUI(instant = false) {
    const activeTab = tabs.find((b) => b.dataset.view === state.view) || tabs[0];
    for (const b of tabs) {
      const on = b === activeTab;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    }
    moveThumb(activeTab, instant);
  }

  if (window.ResizeObserver && tablist) {
    new ResizeObserver(() => requestAnimationFrame(() => syncTabUI(true))).observe(tablist);
  }

  // --- Tooltip helpers ---
  let suppressTooltipUntilMove = false;
  svgHost?.addEventListener('pointermove', () => {
    suppressTooltipUntilMove = false;
  });

  function showTooltip(event, title, subtitle) {
    if (!tooltipEl || !svgHost || suppressTooltipUntilMove) return;
    const rect = svgHost.getBoundingClientRect();
    tooltipEl.innerHTML = `<strong>${escapeHTML(title)}</strong>${subtitle ? `<span>${escapeHTML(subtitle)}</span>` : ''}`;
    tooltipEl.hidden = false;
    const x = Math.min(rect.width - 280, Math.max(12, event.clientX - rect.left + 14));
    const y = Math.min(rect.height - 86, Math.max(12, event.clientY - rect.top + 14));
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function hideTooltip(suppress = false) {
    if (suppress) suppressTooltipUntilMove = true;
    if (tooltipEl) tooltipEl.hidden = true;
  }

  // --- Zoom & Fit ---
  function setupZoom(svg, rootG, contentW, contentH) {
    currentBounds = { width: contentW, height: contentH };
    const zoom = d3
      .zoom()
      .scaleExtent([0.45, 2.8])
      .on('zoom', (event) => {
        rootG.attr('transform', event.transform);
      });
    svg.call(zoom);
    currentZoom = zoom;
    currentSvg = svg;
    fitCanvas(false);
  }

  function fitCanvas(animate = true, forceFull = false) {
    if (!currentSvg || !currentZoom || !svgHost) return;
    const box = svgHost.getBoundingClientRect();
    if (box.width < 60 || box.height < 60) return;
    const padX = 16;
    const padY = 16;
    const fitScale = Math.min(
      (box.width - padX * 2) / currentBounds.width,
      (box.height - padY * 2) / currentBounds.height,
      1.22
    );
    const isNarrow = box.width < 520 && !forceFull;
    const scale = isNarrow ? Math.max(fitScale, 0.56) : fitScale;
    const tx = isNarrow ? 12 : (box.width - currentBounds.width * scale) / 2;
    const spareY = box.height - currentBounds.height * scale;
    const ty = isNarrow ? 12 : spareY > 24 ? Math.min(spareY * 0.2, 20) : spareY / 2;
    const transform = d3.zoomIdentity.translate(tx, ty).scale(scale);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && !reduced) {
      currentSvg.transition().duration(200).call(currentZoom.transform, transform);
    } else {
      currentSvg.call(currentZoom.transform, transform);
    }
  }

  root.querySelectorAll('[data-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentSvg || !currentZoom) return;
      const act = btn.dataset.zoom;
      if (act === 'reset') {
        fitCanvas(true, true);
      } else {
        const factor = act === 'in' ? 1.25 : 0.8;
        currentSvg.transition().duration(180).call(currentZoom.scaleBy, factor);
      }
    });
  });

  if (clearFocusBtn) {
    clearFocusBtn.addEventListener('click', () => {
      state.focus = null;
      clearFocusBtn.hidden = true;
      renderActiveView();
      renderEmptyInspector();
      syncHash();
    });
  }

  // --- URL Query + Hash Synchronization (supports both new semantic routes & legacy aliases) ---
  function syncHash() {
    const params = new URLSearchParams();
    if (state.view !== 'systems') params.set('view', state.view);
    if (state.view === 'systems') {
      if (state.sysSub !== 'graph') params.set('ssub', state.sysSub);
      if (state.sysKind !== 'all') params.set('kind', state.sysKind);
      if (state.focus?.kind === 'system') params.set('sys', state.focus.id);
      else if (state.focus?.kind === 'coupling') params.set('sc', state.focus.id);
    } else if (state.view === 'mirrors') {
      if (state.mirrorSub !== 'ledger') params.set('sub', state.mirrorSub);
      if (state.mirrorSub === 'ledger') {
        if (state.mirrorMismatch !== 'all') params.set('mm', state.mirrorMismatch);
        if (state.selectedMirrorId) params.set('me', state.selectedMirrorId);
      } else if (state.mirrorSub === 'consolidations' && state.selectedConsId) {
        params.set('cons', state.selectedConsId);
      } else if (state.mirrorSub === 'flow' && state.fundingChannel !== 'all') {
        params.set('ch', state.fundingChannel);
      }
    } else if (state.view === 'audit') {
      if (state.auditSub !== 'modules') params.set('asub', state.auditSub);
      if (state.auditSub === 'modules' && state.stmt !== 'all') params.set('stmt', state.stmt);
      if (state.auditSub === 'loops' && state.selectedLoopId) params.set('loop', state.selectedLoopId);
      if (state.auditSub === 'chokepoints' && state.selectedChokepointId) params.set('q', state.selectedChokepointId);
    } else if (state.view === 'atlas') {
      if (state.atlasSub !== 'cards') params.set('esub', state.atlasSub);
      if (state.atlasSub === 'cards' && state.atlasTier !== 'all') params.set('tier', state.atlasTier);
      if (state.atlasSub === 'network') {
        if (state.stmt !== 'all') params.set('stmt', state.stmt);
        if (state.netScope !== 'SYS.CREDIT-NDFI') params.set('scope', state.netScope);
      }
    }
    if (state.focus?.kind === 'company') params.set('company', state.focus.id);
    else if (state.focus?.kind === 'sensor') params.set('sensor', state.focus.id);
    else if (state.focus?.kind === 'module') params.set('module', state.focus.id);
    else if (state.focus?.kind === 'hub') params.set('hub', state.focus.id);
    const str = params.toString();
    const targetUrl = str ? `${location.pathname}?${str}` : location.pathname;
    if (location.pathname + location.search !== targetUrl) {
      history.replaceState(null, '', targetUrl);
    }
  }

  function applyHash(initial = false) {
    const rawHash = location.hash.replace(/^#/, '');
    const rawSearch = location.search.replace(/^\?/, '');
    const raw = rawSearch || rawHash;
    if (!raw) return;
    if (companiesById.has(raw.toUpperCase())) {
      state.view = 'atlas';
      state.atlasSub = 'network';
      state.focus = { kind: 'company', id: raw.toUpperCase() };
      return;
    }
    const params = new URLSearchParams(raw);
    const v = params.get('view');
    if (v && ['systems', 'mirrors', 'audit', 'atlas'].includes(v)) state.view = v;
    // Legacy view aliases for zero broken links
    if (v === 'modules') { state.view = 'audit'; state.auditSub = 'modules'; }
    else if (v === 'funding') { state.view = 'mirrors'; state.mirrorSub = 'flow'; }
    else if (v === 'entities') { state.view = 'atlas'; state.atlasSub = 'network'; }
    else if (v === 'loops') { state.view = 'audit'; state.auditSub = 'loops'; }

    const ssub = params.get('ssub');
    if (ssub && ['graph', 'table'].includes(ssub)) state.sysSub = ssub;
    const kind = params.get('kind');
    if (kind && ['all', '强化', '制衡', 'uncoupled'].includes(kind)) state.sysKind = kind;
    const stmt = params.get('stmt');
    if (stmt && ['all', 'income', 'balance', 'cashflow'].includes(stmt)) state.stmt = stmt;
    const ch = params.get('ch');
    if (ch && ['all', 'financing', 'guarantee_jv', 'prepayment', 'terms', 'delivery'].includes(ch)) state.fundingChannel = ch;
    const sub = params.get('sub');
    if (sub === 'chokepoints') { state.view = 'audit'; state.auditSub = 'chokepoints'; }
    if (sub === 'checks' || sub === 'ledger') { state.view = 'mirrors'; state.mirrorSub = 'ledger'; }
    if (sub === 'consolidations') { state.view = 'mirrors'; state.mirrorSub = 'consolidations'; }
    if (sub === 'flow') { state.view = 'mirrors'; state.mirrorSub = 'flow'; }
    const asub = params.get('asub');
    if (asub && ['modules', 'identities', 'loops', 'chokepoints'].includes(asub)) state.auditSub = asub;
    const esub = params.get('esub');
    if (esub && ['cards', 'network'].includes(esub)) state.atlasSub = esub;
    const tier = params.get('tier');
    if (tier && ['all', 'forest', 'sensor'].includes(tier)) state.atlasTier = tier;
    const scope = params.get('scope');
    if (scope && (scope === 'all' || scope === 'focus-1hop' || scope === 'focus-2hop' || systemsById.has(scope))) {
      state.netScope = scope;
    }
    const mm = params.get('mm');
    if (mm && ['all', '时间差', '入表边界差', '分类差异', '循环抵销'].includes(mm)) state.mirrorMismatch = mm;

    const sys = params.get('sys');
    if (sys && systemsById.has(sys)) { state.view = 'systems'; state.focus = { kind: 'system', id: sys }; }
    const sc = params.get('sc');
    if (sc && couplingsById.has(sc)) { state.view = 'systems'; state.focus = { kind: 'coupling', id: sc }; }
    const me = params.get('me') || (params.get('xc') ? params.get('xc').replace(/^XC\./, 'ME.') : null);
    if (me && mirrorsById.has(me)) {
      state.view = 'mirrors';
      state.mirrorSub = 'ledger';
      state.mirrorMismatch = 'all';
      state.selectedMirrorId = me;
    }
    const cons = params.get('cons');
    if (cons && consolidationsById.has(cons)) {
      state.view = 'mirrors';
      state.mirrorSub = 'consolidations';
      state.selectedConsId = cons;
    }
    const lp = params.get('loop');
    if (lp && loopsById.has(lp)) {
      state.view = 'audit';
      state.auditSub = 'loops';
      state.selectedLoopId = lp;
    }
    const q = params.get('q');
    if (q && chokepointsById.has(q)) {
      state.view = 'audit';
      state.auditSub = 'chokepoints';
      state.selectedChokepointId = q;
    }
    const comp = params.get('company');
    if (comp && companiesById.has(comp.toUpperCase())) {
      state.focus = { kind: 'company', id: comp.toUpperCase() };
      if (!v && initial) { state.view = 'atlas'; state.atlasSub = 'network'; state.netScope = 'focus-2hop'; }
    }
    const sensParam = params.get('sensor');
    if (sensParam && sensorsById.has(sensParam.toUpperCase())) {
      state.focus = { kind: 'sensor', id: sensParam.toUpperCase() };
      if (!v && initial) { state.view = 'atlas'; state.atlasSub = 'cards'; state.atlasTier = 'sensor'; }
    }
    const mod = params.get('module');
    if (mod && modulesById.has(mod)) {
      state.view = 'audit';
      state.auditSub = 'modules';
      state.focus = { kind: 'module', id: mod };
    }
    const hub = params.get('hub');
    if (hub && hubsById.has(hub)) {
      if (!v) { state.view = 'atlas'; state.atlasSub = 'network'; }
      state.focus = { kind: 'hub', id: hub };
    }
  }

  // --- VIEW 1: MODULE TRANSMISSION GRAPH ---
  function renderModuleGraph() {
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const defs = svg.append('defs');
    for (const st of ['income', 'balance', 'cashflow']) {
      defs
        .append('marker')
        .attr('id', `arrow-${st}`)
        .attr('viewBox', '0 -4 8 8')
        .attr('refX', 7)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-3.5L7.5,0L0,3.5Z')
        .attr('fill', `var(--stmt-${st})`);
    }

    const rootG = svg.append('g').attr('class', 'fg-root');

    const tiers = [
      { id: 0, label: t('上游 · 宏观与金融水源', 'UPSTREAM · MACRO & FINANCE') },
      { id: 1, label: t('中游 · 资本支出与预算', 'CAPITAL ALLOCATORS') },
      { id: 2, label: t('供给 · 算力晶圆存储电力', 'COMPUTE, FAB & POWER') },
      { id: 3, label: t('变现 · 实体与终端产业', 'MONETIZATION & REAL ECONOMY') },
    ];

    const colW = 244;
    const colGap = 86;
    const padX = 18;
    const padY = 34;
    const rowGap = 11;

    const byTier = new Map(tiers.map((tr) => [tr.id, []]));
    for (const m of data.modules) {
      byTier.get(m.tier ?? 3)?.push(m);
    }

    const modBoxes = new Map();
    let maxH = 0;

    for (const tr of tiers) {
      const colX = padX + tr.id * (colW + colGap);
      rootG
        .append('text')
        .attr('class', 'fg-tier-label')
        .attr('x', colX)
        .attr('y', 18)
        .text(tr.label);

      let curY = padY;
      const list = byTier.get(tr.id) || [];
      for (const m of list) {
        const comps = m.companies || [];
        const rows = Math.ceil(comps.length / 4);
        const cardH = 48 + (rows > 0 ? rows * 22 + 5 : 0);
        modBoxes.set(m.id, { x: colX, y: curY, w: colW, h: cardH, mod: m });
        curY += cardH + rowGap;
      }
      if (curY > maxH) maxH = curY;
    }

    const totalW = padX * 2 + tiers.length * colW + (tiers.length - 1) * colGap;
    const totalH = Math.max(520, maxH + 14);

    // Filter edges by statement
    const visibleEdges = data.module_edges.filter((e) => {
      if (state.stmt === 'all') return true;
      return e.statements.includes(state.stmt) || e.primary_statement === state.stmt;
    });

    // Determine focused modules set
    let activeModIds = null;
    let activeEdgeKeys = null;
    if (state.focus?.kind === 'module') {
      const fid = state.focus.id;
      activeModIds = new Set([fid]);
      activeEdgeKeys = new Set();
      for (const e of visibleEdges) {
        if (e.from === fid || e.to === fid) {
          activeModIds.add(e.from);
          activeModIds.add(e.to);
          activeEdgeKeys.add(`${e.from}->${e.to}`);
        }
      }
    } else if (state.focus?.kind === 'company') {
      const comp = companiesById.get(state.focus.id);
      if (comp) {
        activeModIds = new Set([comp.primary_module, ...comp.exposures.map((x) => x.module)]);
        activeEdgeKeys = new Set();
        for (const e of visibleEdges) {
          if (activeModIds.has(e.from) && activeModIds.has(e.to)) {
            activeEdgeKeys.add(`${e.from}->${e.to}`);
          }
        }
      }
    }

    const edgeG = rootG.append('g').attr('class', 'fg-edges');
    for (const e of visibleEdges) {
      const a = modBoxes.get(e.from);
      const b = modBoxes.get(e.to);
      if (!a || !b) continue;

      let pathD = '';
      if (a.mod.tier < b.mod.tier) {
        const x1 = a.x + a.w;
        const y1 = a.y + a.h * 0.5;
        const x2 = b.x;
        const y2 = b.y + b.h * 0.5;
        const dx = Math.max(42, (x2 - x1) * 0.45);
        pathD = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
      } else if (a.mod.tier > b.mod.tier) {
        // Feedback edge running back upstream: arch gently over/under
        const x1 = a.x;
        const y1 = a.y + a.h * 0.32;
        const x2 = b.x + b.w;
        const y2 = b.y + b.h * 0.72;
        const midX = (x1 + x2) / 2;
        const lift = -Math.min(54, Math.abs(x1 - x2) * 0.14);
        pathD = `M${x1},${y1} Q${midX},${(y1 + y2) / 2 + lift} ${x2},${y2}`;
      } else {
        // Same-column vertical edge: gentle right-side curve
        const x1 = a.x + a.w;
        const y1 = a.y + a.h * 0.5;
        const x2 = b.x + b.w;
        const y2 = b.y + b.h * 0.5;
        const bow = Math.min(44, 18 + Math.abs(y2 - y1) * 0.14);
        pathD = `M${x1},${y1} C${x1 + bow},${y1} ${x2 + bow},${y2} ${x2},${y2}`;
      }

      const stmt = state.stmt === 'all' ? e.primary_statement : state.stmt;
      const key = `${e.from}->${e.to}`;
      const isHighlight = activeEdgeKeys ? activeEdgeKeys.has(key) : false;
      const isDim = activeEdgeKeys ? !isHighlight : false;

      edgeG
        .append('path')
        .attr('class', `fg-edge is-${stmt}${isHighlight ? ' is-highlight' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('data-edge-from', e.from)
        .attr('data-edge-to', e.to)
        .attr('d', pathD)
        .attr('stroke-width', Math.min(2.8, 1.1 + Math.log2(e.count + 1) * 0.55))
        .attr('stroke-opacity', isHighlight ? 0.92 : 0.22)
        .attr('stroke-dasharray', a.mod.tier > b.mod.tier ? '4 3' : null)
        .attr('marker-end', `url(#arrow-${stmt})`)
        .on('pointerenter', (event) => {
          showTooltip(
            event,
            `${e.from_name} → ${e.to_name}`,
            `${e.count} ${t('条传导边', 'links')} · ${Object.keys(e.types).join(' / ')}`
          );
        })
        .on('pointermove', (event) => showTooltip(event, `${e.from_name} → ${e.to_name}`, `${e.count} ${t('条传导边', 'links')}`))
        .on('pointerleave', hideTooltip)
        .on('click', (event) => {
          event.stopPropagation();
          selectEdge(e);
        });
    }

    const applyModuleHover = (hoverId) => {
      if (activeModIds) return; // keep locked selection intact
      if (!hoverId) {
        edgeG.selectAll('.fg-edge').classed('is-highlight', false).classed('is-dim', false);
        nodeG.selectAll('.fg-module-card').classed('is-dim', false);
        return;
      }
      const nbrs = new Set([hoverId]);
      edgeG.selectAll('.fg-edge').each(function () {
        const el = d3.select(this);
        const f = el.attr('data-edge-from');
        const to = el.attr('data-edge-to');
        const hit = f === hoverId || to === hoverId;
        if (hit) { nbrs.add(f); nbrs.add(to); }
        el.classed('is-highlight', hit).classed('is-dim', !hit);
      });
      nodeG.selectAll('.fg-module-card').each(function () {
        const el = d3.select(this);
        el.classed('is-dim', !nbrs.has(el.attr('data-mod-id')));
      });
    };

    const nodeG = rootG.append('g').attr('class', 'fg-nodes');
    for (const [mid, box] of modBoxes.entries()) {
      const m = box.mod;
      const isSelected = state.focus?.kind === 'module' && state.focus.id === mid;
      const isDim = activeModIds ? !activeModIds.has(mid) : false;

      const g = nodeG
        .append('g')
        .attr('class', `fg-module-card${isSelected ? ' is-selected' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('data-mod-id', mid)
        .attr('transform', `translate(${box.x},${box.y})`)
        .on('pointerenter', (event) => {
          applyModuleHover(mid);
          showTooltip(event, m.name, m.scope);
        })
        .on('pointerleave', () => {
          applyModuleHover(null);
          hideTooltip();
        })
        .on('click', () => selectModule(mid));

      g.append('rect').attr('class', 'fg-module-box').attr('width', box.w).attr('height', box.h);

      g.append('rect')
        .attr('class', 'fg-module-bar')
        .attr('x', 10)
        .attr('y', 10)
        .attr('width', 7)
        .attr('height', 7)
        .attr('fill', `var(--stmt-${m.statement})`);

      g.append('text')
        .attr('class', 'fg-module-title')
        .attr('x', 22)
        .attr('y', 18)
        .text(m.name.length > 15 ? m.name.slice(0, 15) + '…' : m.name);

      g.append('text')
        .attr('class', 'fg-module-meta')
        .attr('x', 10)
        .attr('y', 34)
        .text(`${m.quantity_count} ${t('量', 'qty')}${m.monsoons.length ? ` · ${m.monsoons.length} ${t('季风', 'monsoon')}` : ''}${m.boundaries_count ? ` · ${m.boundaries_count} ${t('边界', 'bounds')}` : ''}`);

      // Embedded clickable company ticker pills
      const comps = m.companies || [];
      comps.forEach((sym, i) => {
        const comp = companiesById.get(sym);
        const col = i % 4;
        const row = Math.floor(i / 4);
        const pw = 51;
        const px = 10 + col * (pw + 5);
        const py = 43 + row * 22;
        const isPonzi = comp?.financing?.fcf_basis === '庞氏';
        const isCompSel = state.focus?.kind === 'company' && state.focus.id === sym;

        const pg = g
          .append('g')
          .attr('class', `fg-ticker-pill${isPonzi ? ' is-ponzi' : ''}${isCompSel ? ' is-selected' : ''}`)
          .attr('transform', `translate(${px},${py})`)
          .on('pointerenter', (event) => {
            event.stopPropagation();
            showTooltip(event, `${sym} · ${comp?.name || ''}`, comp?.present_short || '');
          })
          .on('pointerleave', hideTooltip)
          .on('click', (event) => {
            event.stopPropagation();
            selectCompany(sym);
          });

        pg.append('rect').attr('width', pw).attr('height', 19);
        pg.append('text')
          .attr('x', pw / 2)
          .attr('y', 13)
          .attr('text-anchor', 'middle')
          .text(sym === 'ADVANCED-NODE' ? 'NODE' : sym);
      });
    }

    setupZoom(svg, rootG, totalW, totalH);
  }

  // --- VIEW 2: ENTITY & THREE-STATEMENT NETWORK ---
  function renderEntityGraph() {
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const defs = svg.append('defs');
    for (const st of ['income', 'balance', 'cashflow']) {
      defs
        .append('marker')
        .attr('id', `earrow-${st}`)
        .attr('viewBox', '0 -4 8 8')
        .attr('refX', 18)
        .attr('refY', 0)
        .attr('markerWidth', 5.5)
        .attr('markerHeight', 5.5)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-3.2L7,0L0,3.2Z')
        .attr('fill', `var(--stmt-${st})`);
    }

    const rootG = svg.append('g').attr('class', 'fg-root');
    const W = 1100;
    const H = 680;

    // Filter edges by statement
    const allStmtEdges = data.entity_edges
      .filter((e) => state.stmt === 'all' || e.statement === state.stmt)
      .map((e) => ({ ...e }));

    // Resolve active focus entity (supports company, sensor, entity, hub)
    let focusEntityId = null;
    if (state.focus?.kind === 'company') {
      focusEntityId = companiesById.get(state.focus.id)?.entity_id || state.focus.id;
    } else if (state.focus?.kind === 'sensor') {
      focusEntityId = sensorsById.get(state.focus.id)?.entity_id || state.focus.id;
    } else if (state.focus?.kind === 'entity' || state.focus?.kind === 'hub') {
      focusEntityId = state.focus.id;
    }

    // Roadmap 4.3: filter 46+ entity canvas by Market System or 1–2 hop neighborhood so canvas stays readable on 1 screen
    let scopeAllowedIds = null;
    let activeScope = state.netScope || 'SYS.CREDIT-NDFI';
    if ((activeScope === 'focus-1hop' || activeScope === 'focus-2hop') && !focusEntityId) {
      activeScope = 'SYS.CREDIT-NDFI';
    }
    if (activeScope !== 'all') {
      const adj = new Map();
      for (const e of allStmtEdges) {
        if (!adj.has(e.source)) adj.set(e.source, new Set());
        if (!adj.has(e.target)) adj.set(e.target, new Set());
        adj.get(e.source).add(e.target);
        adj.get(e.target).add(e.source);
      }
      if (activeScope === 'focus-1hop' || activeScope === 'focus-2hop') {
        const maxHops = activeScope === 'focus-1hop' ? 1 : 2;
        scopeAllowedIds = new Set([focusEntityId]);
        let frontier = new Set([focusEntityId]);
        for (let h = 0; h < maxHops; h++) {
          const next = new Set();
          for (const nid of frontier) {
            for (const nb of adj.get(nid) || []) {
              if (!scopeAllowedIds.has(nb)) {
                scopeAllowedIds.add(nb);
                next.add(nb);
              }
            }
          }
          frontier = next;
        }
      } else if (systemsById.has(activeScope)) {
        const sysObj = systemsById.get(activeScope);
        scopeAllowedIds = new Set(sysObj.entities || []);
        // Include directly connected systemic hubs (Q.*) touching >= 1 system entity
        for (const nid of [...scopeAllowedIds]) {
          for (const nb of adj.get(nid) || []) {
            if (nb.startsWith('Q.')) scopeAllowedIds.add(nb);
          }
        }
        if (focusEntityId) scopeAllowedIds.add(focusEntityId);
      }
    }

    const edges = scopeAllowedIds
      ? allStmtEdges.filter((e) => scopeAllowedIds.has(e.source) && scopeAllowedIds.has(e.target))
      : allStmtEdges;

    const connectedIds = new Set();
    for (const e of edges) {
      connectedIds.add(e.source);
      connectedIds.add(e.target);
    }

    // Build nodes: researched forests + L0 sensors + connected peer entities + connected systemic hubs
    const nodes = [];
    const sectorAnchorX = {
      finance: W * 0.16,
      'ai-cloud': W * 0.42,
      'semis-memory': W * 0.67,
      'industrial-power': W * 0.84,
      'energy-materials': W * 0.56,
      healthcare: W * 0.25,
      'consumer-retail': W * 0.34,
      niche: W * 0.72,
    };
    const sectorAnchorY = {
      finance: H * 0.28,
      'ai-cloud': H * 0.36,
      'semis-memory': H * 0.44,
      'industrial-power': H * 0.66,
      'energy-materials': H * 0.82,
      healthcare: H * 0.76,
      'consumer-retail': H * 0.62,
      niche: H * 0.6,
    };

    for (const e of data.entities) {
      if (scopeAllowedIds && !scopeAllowedIds.has(e.id)) continue;
      if (!e.has_forest && !e.has_sensor && !connectedIds.has(e.id)) continue;
      const comp = companiesByEntity.get(e.id);
      const sens = sensorsById.get(e.id);
      const sec = e.sector_group || 'industrial-power';
      nodes.push({
        id: e.id,
        ticker: e.ticker,
        name: comp?.name || sens?.name || e.name,
        isHub: false,
        hasForest: e.has_forest,
        hasSensor: Boolean(e.has_sensor || sens),
        escalationTriggered: Boolean(e.escalation_triggered || sens?.escalation_check?.triggered),
        ponzi: comp?.financing?.fcf_basis === '庞氏' || sens?.minsky?.fcf_basis === '庞氏',
        sector: sec,
        module: e.primary_module,
        tx: sectorAnchorX[sec] || W * 0.5,
        ty: sectorAnchorY[sec] || H * 0.5,
        r: e.has_forest ? 15 : sens ? 12 : 9,
      });
    }

    for (const h of data.hub_nodes || []) {
      if (scopeAllowedIds && !scopeAllowedIds.has(h.id)) continue;
      if (!connectedIds.has(h.id)) continue;
      const mod = modulesById.get(h.primary_module);
      const tx = mod ? 160 + (mod.tier || 0) * 260 : W * 0.5;
      const ty = h.statement === 'cashflow' ? H * 0.22 : h.primary_module?.includes('HEALTH') ? H * 0.78 : H * 0.5;
      nodes.push({
        id: h.id,
        ticker: h.name.length > 10 ? h.name.slice(0, 10) + '…' : h.name,
        name: h.name,
        isHub: true,
        hasForest: false,
        hasSensor: false,
        statement: h.statement,
        module: h.primary_module,
        tx,
        ty,
        r: 12,
      });
    }

    const nodeById = new Map(nodes.map((n) => [n.id, n]));
    const simEdges = edges.filter((e) => nodeById.has(e.source) && nodeById.has(e.target));

    // Deterministic seeded initial positions + synchronous pre-tick for zero initial jump
    nodes.forEach((n, idx) => {
      const angle = (idx * 2.39996) % (Math.PI * 2);
      const rad = 24 + (idx % 5) * 18;
      n.x = n.tx + Math.cos(angle) * rad;
      n.y = n.ty + Math.sin(angle) * rad;
    });

    const sim = d3
      .forceSimulation(nodes)
      .force('link', d3.forceLink(simEdges).id((d) => d.id).distance(108).strength(0.32))
      .force('charge', d3.forceManyBody().strength(-340))
      .force('x', d3.forceX((d) => d.tx).strength(0.24))
      .force('y', d3.forceY((d) => d.ty).strength(0.24))
      .force('collide', d3.forceCollide((d) => d.r + 22))
      .stop();

    for (let i = 0; i < 190; i++) sim.tick();

    // Normalize bounding box
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of nodes) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }
    const shiftX = 80 - minX;
    const shiftY = 70 - minY;
    for (const n of nodes) {
      n.x += shiftX;
      n.y += shiftY;
    }
    const bw = Math.max(820, maxX - minX + 160);
    const bh = Math.max(540, maxY - minY + 140);

    // Focus neighborhood check (focusEntityId already resolved above)
    const neighborIds = focusEntityId ? new Set([focusEntityId]) : null;
    if (focusEntityId) {
      for (const e of simEdges) {
        if (e.source.id === focusEntityId) neighborIds.add(e.target.id);
        if (e.target.id === focusEntityId) neighborIds.add(e.source.id);
      }
    }

    const edgeG = rootG.append('g');
    const edgeSel = edgeG
      .selectAll('path')
      .data(simEdges)
      .join('path')
      .attr('class', (d) => {
        const hi = focusEntityId && (d.source.id === focusEntityId || d.target.id === focusEntityId);
        const dim = focusEntityId && !hi;
        return `fg-edge is-${d.statement}${hi ? ' is-highlight' : ''}${dim ? ' is-dim' : ''}`;
      })
      .attr('stroke-width', (d) => Math.min(3, 1.3 + Math.log2(d.count + 1) * 0.6))
      .attr('stroke-opacity', 0.56)
      .attr('marker-end', (d) => `url(#earrow-${d.statement})`)
      .on('pointerenter', (event, d) => {
        showTooltip(
          event,
          `${d.source.ticker} → ${d.target.ticker}`,
          `${stmtLabel(d.statement, zh)} · ${d.types.join(' / ')} (${d.count})`
        );
      })
      .on('pointerleave', hideTooltip)
      .on('click', (event, d) => {
        event.stopPropagation();
        renderEntityEdgeInspector(d);
      });

    function edgePath(d) {
      const dx = d.target.x - d.source.x;
      const dy = d.target.y - d.source.y;
      const dist = Math.hypot(dx, dy) || 1;
      const bend = d.statement === 'cashflow' ? 24 : d.statement === 'balance' ? -20 : 12;
      const cx = (d.source.x + d.target.x) / 2 - (dy / dist) * bend;
      const cy = (d.source.y + d.target.y) / 2 + (dx / dist) * bend;
      return `M${d.source.x.toFixed(1)},${d.source.y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${d.target.x.toFixed(1)},${d.target.y.toFixed(1)}`;
    }
    edgeSel.attr('d', edgePath);

    const nodeG = rootG.append('g');
    const nodeSel = nodeG
      .selectAll('g')
      .data(nodes)
      .join('g')
      .attr('class', (d) => `fg-ent-node${neighborIds && !neighborIds.has(d.id) ? ' is-dim' : ''}`)
      .attr('transform', (d) => `translate(${d.x.toFixed(1)},${d.y.toFixed(1)})`)
      .on('pointerenter', (event, d) => {
        const sub = d.isHub
          ? t('市场聚合枢纽量（点击查看上下游）', 'Systemic market hub')
          : d.hasForest
          ? t('核心路径森林（点击查看档案）', 'Core path forest')
          : d.hasSensor
          ? (d.escalationTriggered
              ? t('L0 会计探针 · 红线触发（点击查看客观台账）', 'L0 Sensor · Escalation triggered')
              : t('L0 会计探针（点击查看客观台账）', 'L0 Accounting Sensor'))
          : t('图谱关联实体', 'Linked market entity');
        showTooltip(event, `${d.ticker} · ${d.name}`, sub);
      })
      .on('pointerleave', hideTooltip)
      .on('click', (event, d) => {
        event.stopPropagation();
        if (d.isHub) selectHub(d.id);
        else if (d.hasForest) selectCompany(d.ticker);
        else if (d.hasSensor) selectSensor(d.id);
        else selectEntity(d.id);
      });

    // Draw diamonds for systemic hubs, ringed circles for L0 sensors, filled circles for core forests
    nodeSel.each(function (d) {
      const g = d3.select(this);
      const isFocused = d.id === focusEntityId;
      if (d.isHub) {
        g.append('rect')
          .attr('class', 'fg-hub-shape')
          .attr('x', -9)
          .attr('y', -9)
          .attr('width', 18)
          .attr('height', 18)
          .attr('rx', 3)
          .attr('transform', 'rotate(45)')
          .attr('stroke', isFocused ? 'var(--f-ink)' : `var(--stmt-${d.statement || 'cashflow'})`)
          .attr('stroke-width', isFocused ? 2.6 : 1.8);
      } else if (d.hasSensor && !d.hasForest) {
        if (d.escalationTriggered) {
          g.append('circle')
            .attr('r', d.r + 4)
            .attr('fill', 'none')
            .attr('stroke', 'var(--stmt-cashflow)')
            .attr('stroke-width', 1.4)
            .attr('stroke-dasharray', '3 2');
        }
        g.append('circle')
          .attr('class', 'fg-ent-circle')
          .attr('r', d.r)
          .attr('fill', d.escalationTriggered ? 'var(--stmt-amber-soft)' : 'var(--stmt-balance-soft)')
          .attr('stroke', isFocused ? 'var(--f-ink)' : d.escalationTriggered ? 'var(--stmt-cashflow)' : 'var(--stmt-balance)')
          .attr('stroke-width', isFocused ? 2.8 : 1.8);
      } else {
        const fill = d.hasForest
          ? d.ponzi
            ? 'var(--stmt-cashflow-soft)'
            : 'var(--stmt-income-soft)'
          : 'var(--f-surface)';
        const stroke = isFocused
          ? 'var(--f-ink)'
          : d.hasForest
          ? d.ponzi
            ? 'var(--stmt-cashflow)'
            : 'var(--stmt-income)'
          : 'var(--f-rule-strong)';
        g.append('circle')
          .attr('class', 'fg-ent-circle')
          .attr('r', d.r)
          .attr('fill', fill)
          .attr('stroke', stroke)
          .attr('stroke-width', isFocused ? 3 : d.hasForest ? 2 : 1.3);
      }

      g.append('text')
        .attr('class', 'fg-ent-label')
        .attr('y', d.r + 13)
        .attr('text-anchor', 'middle')
        .text(d.ticker);
    });

    // Interactive drag without restarting full chaos
    const drag = d3
      .drag()
      .on('drag', (event, d) => {
        d.x = event.x;
        d.y = event.y;
        nodeSel.filter((n) => n.id === d.id).attr('transform', `translate(${d.x.toFixed(1)},${d.y.toFixed(1)})`);
        edgeSel.attr('d', edgePath);
      });
    nodeSel.call(drag);

    setupZoom(svg, rootG, bw, bh);
  }

  // --- VIEW 3C/D: LOOPS & CHOKEPOINTS ---
  function renderLoopsAndChokepoints() {
    if (!loopsListEl) return;
    loopsListEl.hidden = false;

    if (state.auditSub === 'loops') {
      loopsListEl.innerHTML = data.loops
        .map((lp) => {
          const isReinforce = lp.kind === '加强' || lp.kind === '增强';
          const sel = lp.id === state.selectedLoopId;
          return `
            <button type="button" class="sublist-item${sel ? ' is-selected' : ''}" data-pick-loop="${escapeHTML(lp.id)}">
              <div class="sublist-top">
                <span>${escapeHTML(lp.id)}</span>
                <span class="loop-kind-tag ${isReinforce ? 'is-reinforce' : 'is-balance'}">${escapeHTML(lp.kind)}回路</span>
              </div>
              <span class="sublist-title">${escapeHTML(lp.title)}</span>
              <span class="sublist-meta">${lp.nodes.length} ${t('量节点', 'nodes')} · ${lp.links.length} ${t('传导边', 'links')} · ${escapeHTML(lp.scope)}</span>
            </button>
          `;
        })
        .join('');

      loopsListEl.querySelectorAll('[data-pick-loop]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedLoopId = btn.dataset.pickLoop;
          renderLoopsAndChokepoints();
          syncHash();
        });
      });

      const loop = loopsById.get(state.selectedLoopId) || data.loops[0];
      if (loop) {
        drawLoopDiagram(loop);
        renderLoopInspector(loop);
      }
    } else {
      loopsListEl.innerHTML = data.chokepoints
        .map((cp) => {
          const sel = cp.quantity === state.selectedChokepointId;
          return `
            <button type="button" class="sublist-item${sel ? ' is-selected' : ''}" data-pick-cp="${escapeHTML(cp.quantity)}">
              <div class="sublist-top">
                <span>${escapeHTML(cp.module_name)}</span>
                <span class="loop-kind-tag is-reinforce">${cp.company_count} ${t('家暴露', 'exposed')}</span>
              </div>
              <span class="sublist-title">${escapeHTML(cp.name)}</span>
              <span class="sublist-meta">${escapeHTML(cp.quantity)} · ${cp.from_modules.length} ${t('上游模块经此传导', 'upstream modules')}</span>
            </button>
          `;
        })
        .join('');

      loopsListEl.querySelectorAll('[data-pick-cp]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedChokepointId = btn.dataset.pickCp;
          renderLoopsAndChokepoints();
          syncHash();
        });
      });

      const cp = chokepointsById.get(state.selectedChokepointId) || data.chokepoints[0];
      if (cp) {
        drawChokepointDiagram(cp);
        renderChokepointInspector(cp);
      }
    }
  }

  function drawLoopDiagram(loop) {
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const defs = svg.append('defs');
    for (const st of ['income', 'balance', 'cashflow']) {
      defs
        .append('marker')
        .attr('id', `larrow-${st}`)
        .attr('viewBox', '0 -5 10 10')
        .attr('refX', 9)
        .attr('refY', 0)
        .attr('markerWidth', 7)
        .attr('markerHeight', 7)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-4L9,0L0,4Z')
        .attr('fill', `var(--stmt-${st})`);
    }

    const rootG = svg.append('g');
    const W = 760;
    const H = 540;
    const cx = W / 2;
    const cy = H / 2;
    const n = Math.max(loop.nodes.length, 2);
    const rx = n <= 2 ? 200 : 235;
    const ry = n <= 2 ? 120 : 165;

    const pos = new Map();
    loop.nodes.forEach((node, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      pos.set(node.id, { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry, node });
    });

    // Center badge showing loop polarity
    const isReinforce = loop.kind === '加强' || loop.kind === '增强';
    const centerG = rootG.append('g').attr('transform', `translate(${cx},${cy})`);
    centerG
      .append('circle')
      .attr('r', 46)
      .attr('fill', isReinforce ? 'var(--stmt-cashflow-soft)' : 'var(--stmt-balance-soft)')
      .attr('stroke', isReinforce ? 'var(--stmt-cashflow)' : 'var(--stmt-balance)')
      .attr('stroke-width', 1.6);
    centerG
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', -4)
      .attr('font-size', 13)
      .attr('font-weight', 700)
      .attr('fill', isReinforce ? 'var(--stmt-cashflow)' : 'var(--stmt-balance)')
      .text(`${loop.kind}回路`);
    centerG
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', 14)
      .attr('font-size', 10.5)
      .attr('fill', 'var(--f-muted)')
      .text(loop.id);

    // Curved directed edges around the loop
    const edgeG = rootG.append('g');
    for (const l of loop.links) {
      const a = pos.get(l.from);
      const b = pos.get(l.to);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const x1 = a.x + ux * 92;
      const y1 = a.y + uy * 32;
      const x2 = b.x - ux * 96;
      const y2 = b.y - uy * 34;
      const bend = n === 2 ? 78 : 42;
      const mx = (x1 + x2) / 2 - uy * bend;
      const my = (y1 + y2) / 2 + ux * bend;

      edgeG
        .append('path')
        .attr('class', `fg-edge is-${l.statement}`)
        .attr('d', `M${x1},${y1} Q${mx},${my} ${x2},${y2}`)
        .attr('stroke-width', 2.4)
        .attr('stroke-opacity', 0.88)
        .attr('marker-end', `url(#larrow-${l.statement})`)
        .on('pointerenter', (event) => showTooltip(event, `${l.from_name} → ${l.to_name}`, l.mechanism))
        .on('pointerleave', hideTooltip);

      // Sign pill at curve midpoint
      const px = 0.25 * x1 + 0.5 * mx + 0.25 * x2;
      const py = 0.25 * y1 + 0.5 * my + 0.25 * y2;
      const sg = edgeG.append('g').attr('transform', `translate(${px},${py})`);
      sg.append('circle')
        .attr('r', 12)
        .attr('fill', l.sign === '-' ? 'var(--stmt-cashflow)' : 'var(--stmt-income)');
      sg.append('text')
        .attr('class', 'fg-loop-sign')
        .attr('text-anchor', 'middle')
        .attr('y', 4)
        .text(l.sign || '→');
    }

    // Quantity nodes
    const nodeG = rootG.append('g');
    for (const { x, y, node } of pos.values()) {
      const nw = 188;
      const nh = 56;
      const g = nodeG
        .append('g')
        .attr('class', 'fg-loop-node')
        .attr('transform', `translate(${x - nw / 2},${y - nh / 2})`)
        .on('click', () => {
          if (node.module && modulesById.has(node.module)) {
            state.view = 'audit';
            state.auditSub = 'modules';
            selectModule(node.module);
          }
        });

      g.append('rect')
        .attr('class', 'fg-loop-rect')
        .attr('width', nw)
        .attr('height', nh)
        .attr('stroke', `var(--stmt-${node.statement || 'income'})`);

      g.append('text')
        .attr('x', 12)
        .attr('y', 21)
        .attr('font-size', 10)
        .attr('font-weight', 650)
        .attr('fill', `var(--stmt-${node.statement || 'income'})`)
        .text(node.module_name || node.module);

      g.append('text')
        .attr('x', 12)
        .attr('y', 40)
        .attr('font-size', 12)
        .attr('font-weight', 650)
        .attr('fill', 'var(--f-ink)')
        .text(node.name.length > 14 ? node.name.slice(0, 14) + '…' : node.name);
    }

    setupZoom(svg, rootG, W, H);
  }

  function drawChokepointDiagram(cp) {
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const rootG = svg.append('g');
    const leftMods = cp.from_modules || [];
    const rightComps = cp.affected_companies || [];
    const rows = Math.max(leftMods.length, rightComps.length, 4);
    const H = Math.max(500, rows * 44 + 80);
    const W = 820;

    const centerX = W * 0.48;
    const centerY = H / 2;

    const edgeG = rootG.append('g');
    const nodeG = rootG.append('g');

    // Left: upstream modules
    const lStep = (H - 80) / Math.max(leftMods.length, 1);
    leftMods.forEach((mid, i) => {
      const mod = modulesById.get(mid);
      const y = 40 + lStep * (i + 0.5);
      const x = 30;
      const bw = 185;
      edgeG
        .append('path')
        .attr('class', `fg-edge is-${mod?.statement || 'income'}`)
        .attr('d', `M${x + bw},${y} C${centerX - 110},${y} ${centerX - 110},${centerY} ${centerX - 105},${centerY}`)
        .attr('stroke-width', 1.8)
        .attr('stroke-opacity', 0.6);

      const g = nodeG
        .append('g')
        .attr('class', 'fg-loop-node')
        .attr('transform', `translate(${x},${y - 16})`)
        .on('click', () => {
          state.view = 'audit';
          state.auditSub = 'modules';
          selectModule(mid);
        });
      g.append('rect').attr('class', 'fg-loop-rect').attr('width', bw).attr('height', 32);
      g.append('text')
        .attr('x', 11)
        .attr('y', 20)
        .attr('font-size', 11.5)
        .attr('font-weight', 600)
        .attr('fill', 'var(--f-ink)')
        .text((mod?.name || mid).slice(0, 14));
    });

    // Right: affected companies
    const rStep = (H - 80) / Math.max(rightComps.length, 1);
    rightComps.forEach((sym, i) => {
      const comp = companiesById.get(sym);
      const y = 40 + rStep * (i + 0.5);
      const x = W - 200;
      const bw = 172;
      const isPonzi = comp?.financing?.fcf_basis === '庞氏';

      edgeG
        .append('path')
        .attr('class', `fg-edge is-${isPonzi ? 'cashflow' : 'income'}`)
        .attr('d', `M${centerX + 105},${centerY} C${centerX + 165},${centerY} ${x - 65},${y} ${x},${y}`)
        .attr('stroke-width', 1.8)
        .attr('stroke-opacity', 0.62);

      const g = nodeG
        .append('g')
        .attr('class', 'fg-loop-node')
        .attr('transform', `translate(${x},${y - 15})`)
        .on('click', () => selectCompany(sym, true));
      g.append('rect')
        .attr('class', 'fg-loop-rect')
        .attr('width', bw)
        .attr('height', 30)
        .attr('stroke', isPonzi ? 'var(--stmt-cashflow)' : 'var(--f-rule-strong)');
      g.append('text')
        .attr('x', 10)
        .attr('y', 19)
        .attr('font-size', 11.5)
        .attr('font-weight', 700)
        .attr('fill', 'var(--f-ink)')
        .text(sym === 'ADVANCED-NODE' ? 'ADVANCED-NODE' : `${sym} · ${(comp?.primary_module_name || '').slice(0, 6)}`);
    });

    // Center chokepoint card
    const cg = nodeG.append('g').attr('transform', `translate(${centerX - 105},${centerY - 40})`);
    cg.append('rect')
      .attr('width', 210)
      .attr('height', 80)
      .attr('rx', 11)
      .attr('fill', 'var(--stmt-cashflow-soft)')
      .attr('stroke', 'var(--stmt-cashflow)')
      .attr('stroke-width', 2);
    cg.append('text')
      .attr('x', 105)
      .attr('y', 23)
      .attr('text-anchor', 'middle')
      .attr('font-size', 10)
      .attr('font-weight', 700)
      .attr('fill', 'var(--stmt-cashflow)')
      .text(t('系统性传导卡点', 'SYSTEMIC CHOKEPOINT'));
    cg.append('text')
      .attr('x', 105)
      .attr('y', 45)
      .attr('text-anchor', 'middle')
      .attr('font-size', 13)
      .attr('font-weight', 700)
      .attr('fill', 'var(--f-ink)')
      .text(cp.name.length > 13 ? cp.name.slice(0, 13) + '…' : cp.name);
    cg.append('text')
      .attr('x', 105)
      .attr('y', 65)
      .attr('text-anchor', 'middle')
      .attr('font-size', 10.5)
      .attr('fill', 'var(--f-muted)')
      .text(`${cp.quantity} · ${cp.company_count} ${t('家受影响', 'affected')}`);

    setupZoom(svg, rootG, W, H);
  }

  // --- INSPECTOR RENDERERS ---
  function buildCompanyDetailHTML(comp) {
    const fin = comp.financing;
    const postureHTML = fin
      ? `
        <div class="ins-section">
          <h3>${t('明斯基双口径融资姿态', 'Minsky Financing Posture')} (${escapeHTML(fin.observed)})</h3>
          <div class="posture-strip">
            <div class="posture-box is-${postureClass(fin.ocf_basis)}">
              <span>${t('经营现金流口径 (OCF)', 'OCF Basis')}</span>
              <strong>${escapeHTML(fin.ocf_basis || '—')}</strong>
            </div>
            <div class="posture-box is-${postureClass(fin.fcf_basis)}">
              <span>${t('扣资本开支口径 (FCF)', 'Post-CapEx Basis')}</span>
              <strong>${escapeHTML(fin.fcf_basis || '—')}</strong>
            </div>
          </div>
          <div class="posture-nums">
            <span>OCF: <strong>${escapeHTML(fmtBillion(fin.ocf, fin.unit))}</strong></span>
            <span>CapEx: <strong>${escapeHTML(fmtBillion(fin.capex, fin.unit))}</strong></span>
            ${fin.interest != null ? `<span>${t('利息', 'Int')}: <strong>${escapeHTML(fmtBillion(fin.interest, fin.unit))}</strong></span>` : ''}
            ${fin.runway_months != null ? `<span>Runway: <strong>${fin.runway_months}m</strong></span>` : ''}
          </div>
          ${fin.why ? `<p class="ins-prose">${escapeHTML(fin.why)}</p>` : ''}
        </div>`
      : '';

    const pathsHTML = comp.paths?.length
      ? `
        <div class="ins-section">
          <h3>${t('路径森林权重分布', 'Path Forest Distribution')}</h3>
          <div class="path-bar-lg" aria-label="${t('路径权重比例', 'Path weight bar')}">
            ${comp.paths
              .map((p, i) =>
                p.weight
                  ? `<span class="path-seg-btn seg-${i % 5}" style="width:${(p.weight * 100).toFixed(1)}%" title="${escapeHTML(p.id)} (${fmtPct(p.weight)}): ${escapeHTML(p.name)}"></span>`
                  : ''
              )
              .join('')}
            ${comp.residual > 0 ? `<span class="path-seg-btn seg-res" style="width:${(comp.residual * 100).toFixed(1)}%" title="${t('余量', 'Residual')} (${fmtPct(comp.residual)})"></span>` : ''}
          </div>
          <div class="path-list">
            ${comp.paths
              .map(
                (p, i) => `
              <details class="path-item"${i === 0 ? ' open' : ''}>
                <summary>
                  <i class="path-dot seg-${i % 5}" aria-hidden="true"></i>
                  <span><strong>${escapeHTML(p.id)}</strong> · ${escapeHTML(p.name)}</span>
                  <span class="path-weight">${fmtPct(p.weight)}</span>
                </summary>
                <div class="path-body">
                  ${p.horizon ? `<p><strong>${t('推演终点', 'Horizon')}:</strong> ${escapeHTML(p.horizon)}</p>` : ''}
                  ${p.why_this_evolution ? `<p>${escapeHTML(p.why_this_evolution)}</p>` : ''}
                  ${p.would_change_my_mind ? `<div class="path-falsify"><strong>${t('证伪触发', 'Would change mind')}:</strong> ${escapeHTML(p.would_change_my_mind)}</div>` : ''}
                </div>
              </details>`
              )
              .join('')}
            ${
              comp.residual > 0
                ? `<div class="ins-prose" style="font-size:0.75rem;color:var(--f-muted)">${t('尾部余量权重', 'Residual tail weight')}: <strong>${fmtPct(comp.residual)}</strong></div>`
                : ''
            }
          </div>
        </div>`
      : '';

    const exposuresHTML = comp.exposures?.length
      ? `
        <div class="ins-section">
          <h3>${t('上游模块暴露与最短传导跳数', 'Upstream Module Exposure')}</h3>
          <div class="ins-chip-list">
            ${comp.exposures
              .slice(0, 10)
              .map(
                (ex) => `
              <button type="button" class="ins-chip" data-jump-module="${escapeHTML(ex.module)}" title="${escapeHTML(ex.nearest_name)}">
                <span>${escapeHTML(ex.module_name)}</span>
                <span class="ins-chip-dist">${ex.distance === 0 ? t('直挂', 'direct') : `${ex.distance} ${t('跳', 'hop')}`}</span>
              </button>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const chokepointsHTML = comp.chokepoints?.length
      ? `
        <div class="ins-section">
          <h3>${t('系统性传导卡点', 'Upstream Chokepoints')}</h3>
          <div class="ins-chip-list">
            ${comp.chokepoints
              .map(
                (cp) => `
              <button type="button" class="ins-chip" data-jump-chokepoint="${escapeHTML(cp.quantity)}">
                <span>${escapeHTML(cp.quantity_name)}</span>
                <span class="ins-chip-dist">${cp.from_modules.length} ${t('源', 'src')}</span>
              </button>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const relsHTML = comp.relations?.length
      ? `
        <div class="ins-section">
          <h3>${t('表二 · 跨主体业务、资金、账期与交付关系', 'Balance-Sheet Business, Funding, Terms & Delivery')} (${comp.relations.length})</h3>
          <div class="ins-link-list">
            ${comp.relations
              .slice(0, 14)
              .map((r) => {
                const peerComp = companiesByEntity.get(r.peer);
                const peerLabel = peerComp ? peerComp.id : r.peer;
                const roleClass = ['融资', '担保', '合资出资', '垫资', '账期', '交付'].includes(r.type) ? ' is-funding-role' : '';
                return `
                  <div class="ins-link-card${roleClass}">
                    <div class="ins-link-head">
                      <span>${r.direction === 'out' ? '→' : '←'} <strong>${escapeHTML(peerLabel)}</strong> <em class="role-badge is-${escapeHTML(r.type)}">${escapeHTML(r.type)}</em></span>
                      ${peerComp ? `<button type="button" class="ac-btn" data-open-company="${escapeHTML(peerComp.id)}">${t('查看', 'Open')}</button>` : ''}
                    </div>
                    ${r.mechanism ? `<p class="ins-link-mech">${escapeHTML(r.mechanism)}</p>` : ''}
                  </div>`;
              })
              .join('')}
          </div>
        </div>`
      : '';

    const identObj = identitiesByEntity.get(comp.entity_id) || identitiesByEntity.get(comp.id);
    const identityHTML = identObj
      ? `
        <div class="ins-section">
          <h3>${t('表四 · 资金来源与去向恒等式（近四季）', 'Sources & Uses Identity (TTM)')} · <span class="id-status is-${identObj.status === '跳动' ? 'warn' : 'ok'}">${escapeHTML(identObj.status)}</span></h3>
          <div class="ins-ident-table">
            ${(identObj.terms || [])
              .filter((tm) => tm.value !== null && tm.value !== undefined)
              .map(
                (tm) => `
              <div class="ins-ident-row">
                <span>${escapeHTML(tm.sign)} ${escapeHTML(tm.name)}</span>
                <strong>${typeof tm.value === 'number' ? `${tm.value.toFixed(2)} B` : '—'}</strong>
              </div>`
              )
              .join('')}
            <div class="ins-ident-row is-residual">
              <span>= ${escapeHTML(identObj.residual_name || t('其他去向/残差', 'Residual'))}</span>
              <strong>${typeof identObj.residual === 'number' ? `${identObj.residual.toFixed(2)} B` : '—'}</strong>
            </div>
            ${(identObj.memo || [])
              .filter((mm) => mm.value !== null && mm.value !== undefined)
              .map(
                (mm) => `
              <div class="ins-ident-row is-memo">
                <span>${t('备忘', 'Memo')} · ${escapeHTML(mm.name)}</span>
                <span>${typeof mm.value === 'number' ? `${mm.value.toFixed(2)} B` : '—'}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const fundingLinksHTML = comp.funding_links?.length
      ? `
        <div class="ins-section">
          <h3>${t('表三 · 资金来源、预收与担保通道', 'Cash-Flow Funding, Prepay & Guarantee Channels')} (${comp.funding_links.length})</h3>
          <div class="ins-link-list">
            ${comp.funding_links
              .slice(0, 12)
              .map((fl) => {
                const scopeTag = fl.scope === 'internal' ? t('内部筹资', 'Internal') : fl.scope === 'in' ? t('外部输入', 'Inflow') : t('对外输出', 'Outflow');
                return `
                  <div class="ins-link-card">
                    <div class="ins-link-head">
                      <span>${escapeHTML(fl.from_name)} → ${escapeHTML(fl.to_name)}</span>
                      <span class="ins-date">${escapeHTML(scopeTag)} · ${escapeHTML(fl.type)} ${escapeHTML(fl.sign)}</span>
                    </div>
                    ${fl.mechanism ? `<p class="ins-link-mech">${escapeHTML(fl.mechanism)}</p>` : ''}
                    ${fl.lag || fl.conditions ? `<p class="ins-link-cond">${fl.lag ? `${t('时滞', 'Lag')}: ${escapeHTML(fl.lag)}` : ''}${fl.lag && fl.conditions ? ' · ' : ''}${escapeHTML(fl.conditions || '')}</p>` : ''}
                  </div>`;
              })
              .join('')}
          </div>
        </div>`
      : '';

    const companyMirrors = (comp.mirror_ids || []).map((id) => mirrorsById.get(id)).filter(Boolean);
    const temporalLeadsHTML = buildTemporalLeadsHTML(comp.temporal_leads, comp.fiscal_as_of);
    const mirrorsHTML = companyMirrors.length
      ? `
        <div class="ins-section">
          <h3>${t('③ 参与的跨公司对手镜像账本（ME.*）', '③ Counterparty Mirror Entries')} (${companyMirrors.length})</h3>
          <div class="ins-link-list">
            ${companyMirrors
              .map(
                (me) => `
              <button type="button" class="ins-xc-btn" data-jump-me="${escapeHTML(me.id)}">
                <div class="ins-link-head">
                  <strong>${escapeHTML(me.title)}</strong>
                  <span class="ins-date">${escapeHTML(me.mismatch_kind)} · ${escapeHTML(me.channel)} ↗</span>
                </div>
                <p class="ins-link-cond">${escapeHTML(me.elimination_or_plug)}</p>
              </button>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const companySystems = (comp.system_ids || []).map((id) => systemsById.get(id)).filter(Boolean);
    const systemsHTML = companySystems.length
      ? `
        <div class="ins-section">
          <h3>${t('所属运行系统与共因暴露（SYS.*）', 'Active Market Systems & Co-Exposure')} (${companySystems.length})</h3>
          <div class="ins-chip-list">
            ${companySystems
              .map(
                (sy) => `
              <button type="button" class="ins-chip" data-jump-sys="${escapeHTML(sy.id)}">
                <span>${escapeHTML(sy.name)}</span>
                <span class="ins-chip-dist">${sy.boundary_counts?.crossed ?? 0} ${t('越界', 'hit')}</span>
              </button>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    const weatherHTML = comp.system?.readings?.length
      ? `
        <div class="ins-section">
          <h3>${t('所处 Market Graph 天气读数', 'Market Graph Weather Context')}</h3>
          ${comp.system.state ? `<p class="ins-prose">${escapeHTML(comp.system.state)}</p>` : ''}
          <div class="ins-link-list">
            ${comp.system.readings
              .slice(0, 4)
              .map(
                (r) => `
              <div class="ins-link-card">
                <div class="ins-link-head"><span>${escapeHTML(r.what)}</span><span class="ins-date">${escapeHTML(r.observed_at)}</span></div>
                <p class="ins-link-mech">${escapeHTML(r.now)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';

    return `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-income">${escapeHTML(comp.id)} · ${escapeHTML(comp.primary_module_name)}</span>
          <span class="ins-date">${t('截至', 'As of')} ${escapeHTML(comp.as_of)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(comp.name)}</h2>
        <div class="ins-actions">
          <button type="button" class="ac-btn is-accent" data-locate-company="${escapeHTML(comp.id)}">${t('在三表实体图中聚焦', 'Focus in Entity Graph')}</button>
          <button type="button" class="ac-btn" data-toggle-compare="${escapeHTML(comp.id)}">${state.compareIds.includes(comp.id) ? t('已加入对比 ✓', 'In Compare ✓') : t('+ 加入对比', '+ Compare')}</button>
        </div>
      </header>
      ${postureHTML}
      ${temporalLeadsHTML}
      ${identityHTML}
      ${fundingLinksHTML}
      ${relsHTML}
      ${mirrorsHTML}
      ${systemsHTML}
      <div class="ins-section">
        <h3>${t('④ 当前基本面位置', '④ Current Position')}</h3>
        <p class="ins-prose">${escapeHTML(comp.present)}</p>
      </div>
      ${pathsHTML}
      ${exposuresHTML}
      ${chokepointsHTML}
      ${weatherHTML}
    `;
  }

  function wireInspectorActions(container) {
    container.querySelectorAll('[data-open-company]').forEach((btn) => {
      btn.addEventListener('click', () => selectCompany(btn.dataset.openCompany, state.view === 'atlas' && state.atlasSub === 'cards'));
    });
    container.querySelectorAll('[data-open-sensor]').forEach((btn) => {
      btn.addEventListener('click', () => selectSensor(btn.dataset.openSensor, state.view === 'atlas' && state.atlasSub === 'cards'));
    });
    container.querySelectorAll('[data-locate-sensor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'atlas';
        state.atlasSub = 'network';
        state.netScope = 'focus-2hop';
        state.focus = { kind: 'sensor', id: btn.dataset.locateSensor };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        activateView('atlas');
        renderSensorInspector(sensorsById.get(btn.dataset.locateSensor));
      });
    });
    container.querySelectorAll('[data-jump-me]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'mirrors';
        state.mirrorSub = 'ledger';
        state.mirrorMismatch = 'all';
        state.selectedMirrorId = btn.dataset.jumpMe;
        activateView('mirrors');
      });
    });
    container.querySelectorAll('[data-jump-cons]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'mirrors';
        state.mirrorSub = 'consolidations';
        state.selectedConsId = btn.dataset.jumpCons;
        activateView('mirrors');
      });
    });
    container.querySelectorAll('[data-jump-sys]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'systems';
        state.sysSub = 'graph';
        state.focus = { kind: 'system', id: btn.dataset.jumpSys };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        activateView('systems');
        renderSystemInspector(systemsById.get(btn.dataset.jumpSys));
      });
    });
    container.querySelectorAll('[data-jump-sc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'systems';
        state.focus = { kind: 'coupling', id: btn.dataset.jumpSc };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        activateView('systems');
        renderCouplingInspector(couplingsById.get(btn.dataset.jumpSc));
      });
    });
    container.querySelectorAll('[data-locate-company]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'atlas';
        state.atlasSub = 'network';
        state.focus = { kind: 'company', id: btn.dataset.locateCompany };
        activateView('atlas');
        renderCompanyInspector(companiesById.get(btn.dataset.locateCompany));
      });
    });
    container.querySelectorAll('[data-jump-module]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'audit';
        state.auditSub = 'modules';
        selectModule(btn.dataset.jumpModule);
      });
    });
    container.querySelectorAll('[data-jump-chokepoint]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDrawer();
        state.view = 'audit';
        state.auditSub = 'chokepoints';
        state.selectedChokepointId = btn.dataset.jumpChokepoint;
        activateView('audit');
      });
    });
    container.querySelectorAll('[data-toggle-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleCompare(btn.dataset.toggleCompare);
        btn.textContent = state.compareIds.includes(btn.dataset.toggleCompare)
          ? t('已加入对比 ✓', 'In Compare ✓')
          : t('+ 加入对比', '+ Compare');
      });
    });
  }

  function buildTemporalLeadsHTML(leads, targetFiscal) {
    if (!leads || !leads.length) return '';
    return `
      <div class="ins-section">
        <h3>${t('跨财报时差领先读数（最新对手财报）', 'Cross-Filing Temporal Lead Signals')} (${leads.length})</h3>
        <p class="ins-link-cond" style="margin-bottom:0.45rem">${t('本主体财报季末', 'Fiscal quarter-end')} ${escapeHTML(targetFiscal || '—')}；${t('以下关联对手/上下游已发布更晚季末财报，可领先校验当期景气与传导：', 'linked counterparties have fresher fiscal filings:')}</p>
        <div class="ins-link-list">
          ${leads
            .map((ld) => {
              const peerAttr = ld.lead_tier === 'sensor' ? `data-open-sensor="${escapeHTML(ld.lead_ticker)}"` : `data-open-company="${escapeHTML(ld.lead_ticker)}"`;
              return `
            <div class="ins-link-card is-temporal-lead">
              <div class="ins-link-head">
                <span>
                  <button type="button" class="fi-ticker-chip${ld.lead_tier === 'sensor' ? ' is-sensor-chip' : ''}" ${peerAttr}>${escapeHTML(ld.lead_ticker)}</button>
                  <span class="temporal-lead-badge">+${ld.lead_days}${t(' 天', 'd')}</span>
                  <span class="role-badge">${escapeHTML(ld.relation_kind)}</span>
                </span>
                <span class="ins-date">${escapeHTML(ld.lead_fiscal_as_of)}${ld.lead_filed_at ? ` · ${t('披', 'F')} ${escapeHTML(ld.lead_filed_at.slice(5))}` : ''}</span>
              </div>
              <p class="ins-link-mech">${escapeHTML(ld.summary)}</p>
              ${ld.lead_signal && ld.lead_signal !== ld.summary ? `<p class="ins-link-cond">${escapeHTML(ld.lead_signal)}</p>` : ''}
              ${ld.mirror_id ? `<button type="button" class="ac-btn" style="margin-top:0.25rem" data-jump-me="${escapeHTML(ld.mirror_id)}">${t('查看对应镜像账本 ↗', 'Open Mirror Ledger ↗')}</button>` : ''}
            </div>`;
            })
            .join('')}
        </div>
      </div>`;
  }

  function renderCompanyInspector(comp) {
    if (!comp || !inspectorEl) return;
    inspectorEl.innerHTML = buildCompanyDetailHTML(comp);
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function buildSensorDetailHTML(sens) {
    const mk = sens.minsky || {};
    const esc = sens.escalation_check || { triggered: false, reasons: [] };
    const unit = mk.unit || '十亿美元';
    const fmtVal = (v, u) => (v === null || v === undefined ? '—' : `${v} ${u || ''}`.trim());
    const mirrors = (sens.mirrors_supported || []).map((id) => mirrorsById.get(id)).filter(Boolean);
    const systems = (sens.system_ids || []).map((id) => systemsById.get(id)).filter(Boolean);
    const consList = (sens.consolidation_ids || []).map((id) => consolidationsById.get(id)).filter(Boolean);
    return `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-sensor-code">L0 会计传感探针 · ${escapeHTML(sens.primary_module_name)}</span>
          <span class="ins-date">${t('截面', 'As of')} ${escapeHTML(sens.as_of)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(sens.id)} · ${escapeHTML(sens.name)}</h2>
        <p class="ins-prose">${escapeHTML(sens.admission_reason)}</p>
        <div class="ins-actions-row">
          <button type="button" class="ac-btn is-accent" data-locate-sensor="${escapeHTML(sens.id)}">${t('在网络图谱中定位 (2 跳)', 'Locate in Graph (2-hop)')}</button>
          <span class="ins-meta-pill">${sens.facts_count || 0} ${t('条原句核验事实', 'verified facts')} · ${t('申报日', 'Filed')} ${escapeHTML(sens.filed_at)}</span>
        </div>
      </header>

      ${buildTemporalLeadsHTML(sens.temporal_leads, sens.as_of)}

      <div class="ins-section">
        <h3>${t('客观防火墙与升级触发检查', 'Objective Firewall & Escalation Check')}</h3>
        <div class="sensor-esc-box ${esc.triggered ? 'is-triggered' : 'is-calm'}">
          <strong>${esc.triggered ? t('红线触发 · 建议复审是否升级 L2 路径森林', 'Escalation Triggered · Candidate for L2 Forest') : t('未触发红线 · 保持 L0 客观会计台账监测', 'No Escalation Triggered · L0 Ledger Monitoring')}</strong>
          ${
            esc.reasons?.length
              ? `<ul>${esc.reasons.map((r) => `<li>${escapeHTML(r)}</li>`).join('')}</ul>`
              : `<p>${t('当前未命中升级条件；L0 探针仅承载经 0-based 原句校验的客观财报数据，严禁包含主观路径、权重或目标价。', 'Strictly objective filing ledger; zero subjective paths, weights, or price targets.')}</p>`
          }
        </div>
      </div>

      <div class="ins-section">
        <h3>${t('明斯基融资姿态（客观台账）', 'Minsky Financing Posture')}</h3>
        <div class="ac-posture-row">
          <span class="posture-tag is-${postureClass(mk.ocf_basis)}">OCF ${escapeHTML(mk.ocf_basis || '—')}</span>
          <span class="posture-tag is-${postureClass(mk.fcf_basis)}">${t('扣 CapEx', 'FCF')} ${escapeHTML(mk.fcf_basis || '—')}</span>
          ${mk.basis_note ? `<span class="ins-meta-pill">${escapeHTML(mk.basis_note)}</span>` : ''}
        </div>
        <div class="ins-ident-table">
          <div class="ins-ident-row"><span>OCF</span><strong>${fmtVal(mk.ocf, unit)}</strong></div>
          <div class="ins-ident-row"><span>CapEx</span><strong>${fmtVal(mk.capex, unit)}</strong></div>
          <div class="ins-ident-row"><span>FCF</span><strong>${fmtVal(mk.fcf, unit)}</strong></div>
          <div class="ins-ident-row"><span>${t('有息债务', 'Debt')}</span><strong>${fmtVal(mk.debt, unit)}</strong></div>
          <div class="ins-ident-row"><span>${t('现金及流动性', 'Cash / Liquidity')}</span><strong>${fmtVal(mk.cash, unit)}</strong></div>
          <div class="ins-ident-row"><span>${t('一年内到期本金', 'Due <= 12m')}</span><strong>${fmtVal(mk.due_12m, unit)}</strong></div>
        </div>
        ${mk.why ? `<p class="ins-prose">${escapeHTML(mk.why)}</p>` : ''}
      </div>

      ${
        sens.sector_kpis?.length
          ? `<div class="ins-section">
              <h3>${t('行业硬指标（Sector Hard KPIs）', 'Sector Hard KPIs')} (${sens.sector_kpis.length})</h3>
              <div class="sensor-kpi-grid">
                ${sens.sector_kpis
                  .map(
                    (kp) => `
                  <div class="sensor-kpi-card">
                    <div class="sk-top">
                      <span class="sk-name">${escapeHTML(kp.name)}</span>
                      <span class="sk-period">${escapeHTML(kp.period)}</span>
                    </div>
                    <strong class="sk-val">${escapeHTML(String(kp.value ?? '—'))}${kp.unit ? ` <small>${escapeHTML(kp.unit)}</small>` : ''}</strong>
                    <p class="sk-note">${escapeHTML(kp.interpretation)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        sens.counterparty_accounts?.length
          ? `<div class="ins-section">
              <h3>${t('跨公司对手方账户（Counterparty Plumbing）', 'Counterparty Plumbing Accounts')}</h3>
              <div class="ins-link-list">
                ${sens.counterparty_accounts
                  .map(
                    (ac) => `
                  <div class="ins-link-card is-funding-role">
                    <div class="ins-link-head">
                      <span>${escapeHTML(ac.label)}</span>
                      <strong>${escapeHTML(String(ac.value ?? '—'))} ${escapeHTML(ac.unit || '')}</strong>
                    </div>
                    <p class="ins-link-cond">${escapeHTML(ac.period ? `[${ac.period}] ` : '')}${escapeHTML(ac.note)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        mirrors.length || systems.length || consList.length
          ? `<div class="ins-section">
              <h3>${t('已接入的对手镜像、运行系统与生态合并', 'Linked Mirrors, Systems & Consolidations')}</h3>
              <div class="fi-quick-tickers">
                ${systems.map((sy) => `<button type="button" class="fi-ticker-chip" data-jump-sys="${escapeHTML(sy.id)}">${escapeHTML(sy.name)}</button>`).join('')}
                ${consList.map((cs) => `<button type="button" class="fi-ticker-chip" data-jump-cons="${escapeHTML(cs.id)}">${escapeHTML(cs.name)}</button>`).join('')}
              </div>
              <div class="ins-link-list" style="margin-top:0.45rem">
                ${mirrors
                  .map(
                    (me) => `
                  <button type="button" class="ins-xc-btn" data-jump-me="${escapeHTML(me.id)}">
                    <strong>${escapeHTML(me.title)}</strong>
                    <span class="cr-item-sub">${escapeHTML(me.mismatch_kind)} · ${escapeHTML(me.channel)}</span>
                  </button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        sens.gaps?.length
          ? `<div class="ins-section">
              <h3>${t('诚实记录的口径缺口', 'Logged Disclosure Gaps')}</h3>
              <ul class="sensor-gap-list">${sens.gaps.map((gp) => `<li>${escapeHTML(gp)}</li>`).join('')}</ul>
            </div>`
          : ''
      }
    `;
  }

  function renderSensorInspector(sens) {
    if (!sens || !inspectorEl) return;
    inspectorEl.innerHTML = buildSensorDetailHTML(sens);
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function openSensorDrawer(sens) {
    if (!sens || !drawer || !drawerBody || !drawerBackdrop) return;
    if (drawerKicker) drawerKicker.textContent = `${sens.id} · L0 会计传感探针 · ${sens.sector_label}`;
    drawerBody.innerHTML = buildSensorDetailHTML(sens);
    drawerBody.scrollTop = 0;
    wireInspectorActions(drawerBody);
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
  }

  function openCompanyDrawer(comp) {
    if (!comp || !drawer || !drawerBody || !drawerBackdrop) return;
    if (drawerKicker) drawerKicker.textContent = `${comp.id} · ${comp.sector_label}`;
    drawerBody.innerHTML = buildCompanyDetailHTML(comp);
    drawerBody.scrollTop = 0;
    wireInspectorActions(drawerBody);
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
  }

  function closeDrawer() {
    if (drawer) drawer.hidden = true;
    if (drawerBackdrop) drawerBackdrop.hidden = true;
  }

  closeDrawerBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  function renderModuleInspector(mod) {
    if (!mod || !inspectorEl) return;
    const incoming = data.module_edges.filter((e) => e.to === mod.id);
    const outgoing = data.module_edges.filter((e) => e.from === mod.id);

    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-${escapeHTML(mod.statement)}">${escapeHTML(mod.id)} · ${escapeHTML(stmtLabel(mod.statement, zh))}</span>
          <span class="ins-date">${mod.quantity_count} ${t('个量节点', 'quantities')}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(mod.name)}</h2>
        <p class="ins-prose">${escapeHTML(mod.scope)}</p>
      </header>
      ${
        mod.companies.length
          ? `<div class="ins-section">
              <h3>${t('挂接的已研究公司森林', 'Researched Companies')}</h3>
              <div class="fi-quick-tickers">
                ${mod.companies.map((sym) => `<button type="button" class="fi-ticker-chip" data-open-company="${escapeHTML(sym)}">${escapeHTML(sym)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }
      ${
        mod.monsoons.length
          ? `<div class="ins-section">
              <h3>${t('模块季风监测', 'Monsoon Regimes')}</h3>
              <div class="ins-link-list">
                ${mod.monsoons
                  .map(
                    (mn) => `<div class="ins-link-card"><div class="ins-link-head"><span>${escapeHTML(mn.name)}</span><span class="ins-date">${mn.member_count} ${t('成员', 'members')}</span></div><p class="ins-link-cond">${escapeHTML(mn.poles.join(' ⇄ '))}</p></div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
      <div class="ins-section">
        <h3>${t(`上游输入模块（${incoming.length}）`, `Upstream Inputs (${incoming.length})`)}</h3>
        <div class="ins-link-list">
          ${
            incoming.length
              ? incoming
                  .map(
                    (e) => `<div class="ins-link-card" style="cursor:pointer" data-inspect-mod-edge="${escapeHTML(e.from)}|${escapeHTML(e.to)}">
                      <div class="ins-link-head"><span>← ${escapeHTML(e.from_name)}</span><span class="sign-badge is-neutral">${e.count} ${t('条', 'links')}</span></div>
                      <p class="ins-link-cond">${escapeHTML(Object.keys(e.types).join(' / '))}</p>
                    </div>`
                  )
                  .join('')
              : `<p class="ins-prose">${t('位于当前图谱最上游起点。', 'Top-level upstream module.')}</p>`
          }
        </div>
      </div>
      <div class="ins-section">
        <h3>${t(`下游传导模块（${outgoing.length}）`, `Downstream Outputs (${outgoing.length})`)}</h3>
        <div class="ins-link-list">
          ${
            outgoing.length
              ? outgoing
                  .map(
                    (e) => `<div class="ins-link-card" style="cursor:pointer" data-inspect-mod-edge="${escapeHTML(e.from)}|${escapeHTML(e.to)}">
                      <div class="ins-link-head"><span>→ ${escapeHTML(e.to_name)}</span><span class="sign-badge is-neutral">${e.count} ${t('条', 'links')}</span></div>
                      <p class="ins-link-cond">${escapeHTML(Object.keys(e.types).join(' / '))}</p>
                    </div>`
                  )
                  .join('')
              : `<p class="ins-prose">${t('位于当前图谱末端。', 'Terminal downstream module.')}</p>`
          }
        </div>
      </div>
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
    inspectorEl.querySelectorAll('[data-inspect-mod-edge]').forEach((el) => {
      el.addEventListener('click', () => {
        const [f, to] = el.dataset.inspectModEdge.split('|');
        const edge = data.module_edges.find((x) => x.from === f && x.to === to);
        if (edge) selectEdge(edge);
      });
    });
  }

  function renderEdgeInspector(edge) {
    if (!inspectorEl) return;
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-${escapeHTML(edge.primary_statement)}">${escapeHTML(stmtLabel(edge.primary_statement, zh))}</span>
          <span class="ins-date">${edge.count} ${t('条底层传导边', 'underlying links')}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(edge.from_name)} → ${escapeHTML(edge.to_name)}</h2>
        <div class="ins-actions">
          <button type="button" class="ac-btn" data-jump-module="${escapeHTML(edge.from)}">← ${escapeHTML(edge.from_name)}</button>
          <button type="button" class="ac-btn" data-jump-module="${escapeHTML(edge.to)}">${escapeHTML(edge.to_name)} →</button>
        </div>
      </header>
      <div class="ins-section">
        <h3>${t('底层量传导机制明细', 'Quantity-Level Transmission Mechanisms')}</h3>
        <div class="ins-link-list">
          ${edge.links
            .map(
              (l) => `
            <div class="ins-link-card">
              <div class="ins-link-head">
                <span>${escapeHTML(l.from_name)} → ${escapeHTML(l.to_name)}</span>
                <span class="sign-badge ${l.sign === '+' ? 'is-plus' : l.sign === '-' ? 'is-minus' : 'is-neutral'}">${escapeHTML(l.sign || l.type)}</span>
              </div>
              <p class="ins-link-mech">${escapeHTML(l.mechanism)}</p>
              ${l.lag || l.conditions ? `<p class="ins-link-cond">${l.lag ? `${t('滞后', 'Lag')}: ${escapeHTML(l.lag)} · ` : ''}${escapeHTML(l.conditions || '')}</p>` : ''}
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function renderEntityEdgeInspector(edge) {
    if (!inspectorEl) return;
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-${escapeHTML(edge.statement)}">${escapeHTML(stmtLabel(edge.statement, zh))}</span>
          <span class="ins-date">${edge.count} ${t('条关系', 'links')}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(edge.source.name)} → ${escapeHTML(edge.target.name)}</h2>
      </header>
      <div class="ins-section">
        <h3>${t('传导与业务关系明细', 'Link Details')}</h3>
        <div class="ins-link-list">
          ${edge.links
            .map(
              (l) => `
            <div class="ins-link-card">
              <div class="ins-link-head">
                <span>${escapeHTML(l.from_name || l.from || '')} → ${escapeHTML(l.to_name || l.to || '')}</span>
                <span class="sign-badge ${l.sign === '+' ? 'is-plus' : l.sign === '-' ? 'is-minus' : 'is-neutral'}">${escapeHTML(l.type || l.sign || '')}</span>
              </div>
              <p class="ins-link-mech">${escapeHTML(l.mechanism || '')}</p>
              ${l.size || l.lag ? `<p class="ins-link-cond">${escapeHTML(l.size || l.lag)}</p>` : ''}
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
    inspectorEl.scrollTop = 0;
  }

  function renderHubInspector(hub) {
    if (!hub || !inspectorEl) return;
    const cp = chokepointsById.get(hub.id);
    const mod = modulesById.get(hub.primary_module);
    const fnEdges = (data.funding_network?.edges || []).filter((e) => e.source === hub.id || e.target === hub.id);
    const derivedTouched = [];
    const seenTouched = new Set(hub.touched_entities || []);
    for (const e of fnEdges) {
      if (e.source !== hub.id) seenTouched.add(e.source);
      if (e.target !== hub.id) seenTouched.add(e.target);
    }
    for (const x of seenTouched) derivedTouched.push(x);

    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-${escapeHTML(hub.statement || 'cashflow')}">${t('市场聚合枢纽', 'SYSTEMIC HUB')}</span>
          <span class="ins-date">${escapeHTML(hub.id)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(hub.name)}</h2>
        ${mod ? `<p class="ins-prose">${t('所属模块', 'Module')}: <strong>${escapeHTML(mod.name)}</strong></p>` : ''}
      </header>
      <div class="ins-section">
        <h3>${t(`直接关联实体（${derivedTouched.length}）`, `Connected Entities (${derivedTouched.length})`)}</h3>
        <div class="fi-quick-tickers">
          ${derivedTouched
            .map((eid) => {
              const comp = companiesByEntity.get(eid) || companiesById.get(eid);
              return comp
                ? `<button type="button" class="fi-ticker-chip" data-open-company="${escapeHTML(comp.id)}">${escapeHTML(comp.id)}</button>`
                : `<span class="fi-ticker-chip" style="cursor:default">${escapeHTML(eid)}</span>`;
            })
            .join('')}
        </div>
      </div>
      ${
        fnEdges.length
          ? `<div class="ins-section">
              <h3>${t(`经此枢纽的资金/账期/交付通道（${fnEdges.length}）`, `Funding & Terms Channels (${fnEdges.length})`)}</h3>
              <div class="ins-link-list">
                ${fnEdges
                  .slice(0, 10)
                  .map(
                    (e) => `<div class="ins-link-card"><div class="ins-link-head"><span>${escapeHTML(e.source)} → ${escapeHTML(e.target)}</span><span class="ins-date">${escapeHTML(e.type)}</span></div><p class="ins-link-mech">${escapeHTML(e.mechanism)}</p></div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
      ${
        cp
          ? `<div class="ins-section">
              <h3>${t(`受此卡点影响的公司森林（${cp.company_count}）`, `Affected Company Forests (${cp.company_count})`)}</h3>
              <div class="ins-actions">
                <button type="button" class="ac-btn is-accent" data-jump-chokepoint="${escapeHTML(cp.quantity)}">${t('打开卡点辐射视图 →', 'Open Chokepoint Fan →')}</button>
              </div>
            </div>`
          : ''
      }
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function renderLoopInspector(loop) {
    if (!loop || !inspectorEl) return;
    const isReinforce = loop.kind === '加强' || loop.kind === '增强';
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code ${isReinforce ? 'is-cashflow' : 'is-balance'}">${escapeHTML(loop.id)} · ${escapeHTML(loop.kind)}回路</span>
          <span class="ins-date">${escapeHTML(loop.scope)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(loop.title)}</h2>
        <p class="ins-prose">${t('涉及模块', 'Modules')}: ${escapeHTML(loop.module_names.join('、'))}</p>
      </header>
      <div class="ins-section">
        <h3>${t('闭环传导链条', 'Causal Chain Steps')}</h3>
        <div class="ins-link-list">
          ${loop.links
            .map(
              (l) => `
            <div class="ins-link-card">
              <div class="ins-link-head">
                <span>${escapeHTML(l.from_name)} → ${escapeHTML(l.to_name)}</span>
                <span class="sign-badge ${l.sign === '+' ? 'is-plus' : 'is-minus'}">${escapeHTML(l.sign || '→')}</span>
              </div>
              <p class="ins-link-mech">${escapeHTML(l.mechanism)}</p>
              ${l.lag || l.conditions ? `<p class="ins-link-cond">${l.lag ? `${t('滞后', 'Lag')}: ${escapeHTML(l.lag)} · ` : ''}${escapeHTML(l.conditions || '')}</p>` : ''}
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
    inspectorEl.scrollTop = 0;
  }

  function renderChokepointInspector(cp) {
    if (!cp || !inspectorEl) return;
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-cashflow">${t('系统性卡点', 'CHOKEPOINT')}</span>
          <span class="ins-date">${escapeHTML(cp.quantity)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(cp.name)}</h2>
        <p class="ins-prose">${t('位于模块', 'Module')}: <strong>${escapeHTML(cp.module_name)}</strong> · ${t(`处于 ${cp.company_count} 个研究森林的上游传导咽喉。`, `Bottleneck for ${cp.company_count} researched forests.`)}</p>
      </header>
      <div class="ins-section">
        <h3>${t(`受影响公司森林（${cp.company_count}）`, `Exposed Companies (${cp.company_count})`)}</h3>
        <div class="fi-quick-tickers">
          ${cp.affected_companies
            .map((sym) => `<button type="button" class="fi-ticker-chip" data-open-company="${escapeHTML(sym)}">${escapeHTML(sym)}</button>`)
            .join('')}
        </div>
      </div>
      <div class="ins-section">
        <h3>${t(`途经此卡点的上游源模块（${cp.from_modules.length}）`, `Upstream Origin Modules (${cp.from_modules.length})`)}</h3>
        <div class="ins-chip-list">
          ${cp.from_modules
            .map((mid) => `<button type="button" class="ins-chip" data-jump-module="${escapeHTML(mid)}">${escapeHTML(modulesById.get(mid)?.name || mid)}</button>`)
            .join('')}
        </div>
      </div>
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  // --- TAB 1: MARKET SYSTEMS (REINFORCING / BALANCING) & TWO-LAYER PROTECTION ---
  function renderGaugesStrip() {
    if (!sysGaugesStrip) return;
    const gMap = data.systems_report?.gauges || {};
    const order = [
      ['B.RISK.VIX', t('VIX 波动率', 'VIX')],
      ['B.RISK.SPX-DD', t('SPX 回撤', 'SPX DD')],
      ['B.CREDIT.BAA', t('Baa 利差', 'Baa Spread')],
      ['B.CREDIT.HY-IG-SPREAD', t('HY−IG 分层', 'HY−IG')],
      ['B.RATES.REAL', t('10Y 实际利率', '10Y Real')],
      ['B.OIL.BRENT', t('布伦特油价', 'Brent')],
      ['B.AI.CAPEX-OCF-SCISSORS', t('CapEx−OCF 剪刀差', 'CapEx−OCF')],
    ];
    const items = order
      .filter(([id]) => gMap[id])
      .map(([id, label]) => {
        const g = gMap[id];
        const stCls = g.status === '已越过' ? 'is-crossed' : g.status === '接近' ? 'is-near' : 'is-safe';
        let valStr = '—';
        if (typeof g.value === 'number') {
          if (id === 'B.RISK.SPX-DD' || id === 'B.AI.CAPEX-OCF-SCISSORS') valStr = `${(g.value * 100).toFixed(1)}%`;
          else if (id === 'B.OIL.BRENT') valStr = `$${g.value.toFixed(0)}`;
          else if (id === 'B.RISK.VIX') valStr = g.value.toFixed(1);
          else valStr = `${g.value.toFixed(2)}%`;
        }
        return `<span class="fgauge-item ${stCls}" title="${escapeHTML(g.name)} (${escapeHTML(g.status || '')})"><i aria-hidden="true"></i><span class="fgauge-lbl">${escapeHTML(label)}</span><strong>${escapeHTML(valStr)}</strong><em>${escapeHTML(g.status || '')}</em></span>`;
      });
    sysGaugesStrip.innerHTML = `<span class="fgauge-kicker">${t('NB-M03 客观标尺', 'NB-M03 Gauges')}</span><div class="fgauge-list">${items.join('')}</div>`;
  }

  function renderSystemsOverviewInspector() {
    if (!inspectorEl) return;
    const asOf = data.meta?.snapshot_date || '';
    const uncoupled = couplingsList.filter((c) => c.status === '已越界未传导' || c.status === '潜伏开关');
    const reinCount = couplingsList.filter((c) => c.kind === '强化').length;
    const balCount = couplingsList.filter((c) => c.kind === '制衡').length;
    inspectorEl.innerHTML = `
      <div class="forest-inspector-empty">
        <p class="fi-title">${t('运行系统与两层防线', 'Active Systems & Protection')} · ${escapeHTML(asOf)}</p>
        <p class="fi-desc">${t(`图内当前运行 ${systemsList.length} 大系统，形成 ${reinCount} 条强化与 ${balCount} 条制衡耦合。右侧大框是共模联动集群，左下虚线框是低相关独立链。`, `${systemsList.length} active systems with ${reinCount} reinforcing and ${balCount} balancing couplings. Right frame: coupled core; bottom-left: decoupled chains.`)}</p>
        <div class="ins-section">
          <h3>${t('四步读图顺序', '4-Step Reading Order')}</h3>
          <ol class="fi-guide-list">
            <li><span class="fi-guide-num">1</span><span>${t('先看顶部标尺与两颗 ⚡ 开关（利率→信用未传导、股市→信用潜伏），决定要不要进第二层对冲。', 'Check top gauges & two ⚡ switches first to judge Layer-2 hedging conditions.')}</span></li>
            <li><span class="fi-guide-num">2</span><span>${t('区分右侧「共模集群」与左下「独立链」，悬停任意系统即可隔离它的直接上下游。', 'Separate the coupled Finance–AI core (right) from decoupled chains (bottom-left).')}</span></li>
            <li><span class="fi-guide-num">3</span><span>${t('切「对手镜像账本」核对 Dr / Cr 失配与三大生态合并抵销表，看透表外与账期。', 'Switch to Mirror Ledger to verify Dr / Cr mismatches and ecosystem consolidations.')}</span></li>
            <li><span class="fi-guide-num">4</span><span>${t('进「单体账本与森林」核查具体公司的 Minsky 融资姿态、路径权重与横向共因对比。', 'Open Entity Forests to inspect Minsky financing posture, path weights, and side-by-side co-exposure.')}</span></li>
          </ol>
        </div>
        ${
          uncoupled.length
            ? `<div class="ins-section">
                <h3>${t('关键未传导 / 潜伏开关（决定第二层保护）', 'Key Uncoupled / Latent Switches')}</h3>
                <div class="ins-link-list">
                  ${uncoupled
                    .map(
                      (c) => `<button type="button" class="ins-xc-btn is-switch" data-jump-sc="${escapeHTML(c.id)}">
                        <div class="ins-link-head"><strong>${escapeHTML(systemsById.get(c.from)?.name || c.from)} → ${escapeHTML(systemsById.get(c.to)?.name || c.to)}</strong><span class="id-status is-warn">${escapeHTML(c.status)}</span></div>
                        <p class="ins-link-cond">${escapeHTML(c.hedge_implication)}</p>
                      </button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
        <div class="ins-section">
          <h3>${t('三大生态虚拟合并抵销表（CONS.*）', 'Ecosystem Consolidations (CONS.*)')}</h3>
          <div class="ins-link-list">
            ${(data.consolidations || [])
              .map(
                (cs) => `<button type="button" class="ins-xc-btn" data-jump-cons="${escapeHTML(cs.id)}">
                  <div class="ins-link-head"><strong>${escapeHTML(cs.name)}</strong><span class="ins-date">${cs.eliminations.length} ${t('项抵销', 'elims')} ↗</span></div>
                  <p class="ins-link-cond">${escapeHTML(cs.net_position)}</p>
                </button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
    wireInspectorActions(inspectorEl);
  }

  function renderSystemInspector(sys) {
    if (!sys || !inspectorEl) return;
    const bc = sys.boundary_counts || {};
    const pf = sys.protection_frame || {};
    const sysMirrors = (sys.mirror_ids || []).map((id) => mirrorsById.get(id)).filter(Boolean);
    const sysCons = (sys.consolidation_ids || []).map((id) => consolidationsById.get(id)).filter(Boolean);
    const touchedCouplings = couplingsList.filter((c) => c.from === sys.id || c.to === sys.id);
    const ponziSet = new Set(sys.ponzi_entities || []);
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code ${bc.crossed > 0 ? 'is-cashflow' : 'is-income'}">${escapeHTML(sys.id)} · ${t(`${bc.crossed || 0} 越界`, `${bc.crossed || 0} hit`)}</span>
          <span class="ins-date">${(sys.entities || []).length} ${t('主体', 'entities')}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(sys.name)}</h2>
        <p class="ins-prose"><strong>${escapeHTML(sys.regime_summary)}</strong></p>
        <p class="ins-prose">${escapeHTML(sys.mechanism)}</p>
      </header>

      <div class="ins-section">
        <h3>${t('NB-M03 两层组合保护客观门槛（非交易指令）', 'NB-M03 Two-Layer Protection Conditions')}</h3>
        <div class="prot-card is-layer1">
          <div class="prot-head"><strong>${t('第一层 · 共因暴露与日常零保费防线', 'Layer 1 · Common Exposure & Daily Defense')}</strong>${pf.diversification_role ? `<span>${escapeHTML(pf.diversification_role)}</span>` : ''}</div>
          <p>${escapeHTML(pf.common_exposure_note || '')}</p>
        </div>
        <div class="prot-card is-layer2">
          <div class="prot-head"><strong>${t('第二层 · 跨表裂痕与阶段性对冲门槛', 'Layer 2 · Accounting Cracks & Hedge Trigger')}</strong></div>
          <p>${escapeHTML(pf.crack_condition || '')}</p>
        </div>
        <div class="prot-card is-exit">
          <div class="prot-head"><strong>${t('保费标尺与撤防锚点', 'Cost Gauge & Exit Anchor')}</strong></div>
          <p>${escapeHTML(pf.cost_and_exit_anchor || '')}</p>
        </div>
      </div>

      ${
        (sys.entities || []).length
          ? `<div class="ins-section">
              <h3>${t('同系统共因暴露主体（红点为扣 CapEx 庞氏）', 'Co-Exposed Entities')}</h3>
              <div class="fi-quick-tickers">
                ${sys.entities
                  .map((eid) => {
                    const comp = companiesByEntity.get(eid) || companiesById.get(eid);
                    const sens = sensorsById.get(eid);
                    const isP = ponziSet.has(eid);
                    if (comp) {
                      return `<button type="button" class="fi-ticker-chip${isP ? ' is-ponzi-chip' : ''}" data-open-company="${escapeHTML(comp.id)}">${escapeHTML(comp.id)}${isP ? ' · 庞氏' : ''}</button>`;
                    }
                    if (sens) {
                      const trig = sens.escalation_check?.triggered;
                      return `<button type="button" class="fi-ticker-chip is-sensor-chip${trig ? ' is-esc-chip' : ''}" data-open-sensor="${escapeHTML(sens.id)}">${escapeHTML(sens.id)} · L0${trig ? '!' : ''}</button>`;
                    }
                    return `<span class="xc-plain-ent">${escapeHTML(eid)}</span>`;
                  })
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        touchedCouplings.length
          ? `<div class="ins-section">
              <h3>${t('跨系统强化 / 制衡耦合', 'Inter-System Couplings')} (${touchedCouplings.length})</h3>
              <div class="ins-link-list">
                ${touchedCouplings
                  .map((c) => {
                    const other = c.from === sys.id ? systemsById.get(c.to)?.name || c.to : systemsById.get(c.from)?.name || c.from;
                    const arrow = c.from === sys.id ? '→' : '←';
                    return `<button type="button" class="ins-xc-btn" data-jump-sc="${escapeHTML(c.id)}">
                      <div class="ins-link-head"><strong>${arrow} ${escapeHTML(other)}</strong><span class="role-badge is-sc-${escapeHTML(c.kind)}">${escapeHTML(c.kind)} · ${escapeHTML(c.status)}</span></div>
                      <p class="ins-link-cond">${escapeHTML(c.hedge_implication)}</p>
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        (sys.boundary_details || []).length
          ? `<div class="ins-section">
              <h3>${t('系统实时边界读数', 'Live Boundary Telemetry')} (${sys.boundary_details.length})</h3>
              <div class="ins-ident-table">
                ${sys.boundary_details
                  .map(
                    (b) => `<div class="ins-ident-row">
                      <span>${escapeHTML(b.name)}</span>
                      <span class="id-status is-${b.status === '已越过' ? 'warn' : b.status === '接近' ? 'near' : 'ok'}">${escapeHTML(b.status || '—')}</span>
                    </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        sysMirrors.length
          ? `<div class="ins-section">
              <h3>${t('关联对手镜像账本（ME.*）', 'Linked Counterparty Mirrors')} (${sysMirrors.length})</h3>
              <div class="ins-link-list">
                ${sysMirrors
                  .map(
                    (m) => `<button type="button" class="ins-xc-btn" data-jump-me="${escapeHTML(m.id)}">
                      <div class="ins-link-head"><strong>${escapeHTML(m.title)}</strong><span class="ins-date">${escapeHTML(m.mismatch_kind)} ↗</span></div>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        sysCons.length
          ? `<div class="ins-section">
              <h3>${t('所属生态合并抵销表', 'Consolidation Ledger')}</h3>
              <div class="ins-actions">
                ${sysCons.map((cs) => `<button type="button" class="ac-btn is-accent" data-jump-cons="${escapeHTML(cs.id)}">${escapeHTML(cs.name)} →</button>`).join('')}
              </div>
            </div>`
          : ''
      }
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function renderCouplingInspector(sc) {
    if (!sc || !inspectorEl) return;
    const fromSys = systemsById.get(sc.from);
    const toSys = systemsById.get(sc.to);
    const scMirrors = (sc.mirror_ids || []).map((id) => mirrorsById.get(id)).filter(Boolean);
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code ${sc.kind === '强化' ? 'is-cashflow' : sc.kind === '制衡' ? 'is-income' : 'is-ch-terms'}">${escapeHTML(sc.kind)} · ${escapeHTML(sc.status)}</span>
          <span class="ins-date">${escapeHTML(sc.id)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(fromSys?.name || sc.from)} → ${escapeHTML(toSys?.name || sc.to)}</h2>
        <div class="ins-actions">
          ${fromSys ? `<button type="button" class="ac-btn" data-jump-sys="${escapeHTML(fromSys.id)}">← ${escapeHTML(fromSys.name)}</button>` : ''}
          ${toSys ? `<button type="button" class="ac-btn" data-jump-sys="${escapeHTML(toSys.id)}">${escapeHTML(toSys.name)} →</button>` : ''}
        </div>
      </header>
      <div class="ins-section">
        <h3>${t('跨系统传导机制', 'Cross-System Mechanism')}</h3>
        <p class="ins-prose">${escapeHTML(sc.mechanism)}</p>
      </div>
      <div class="ins-section">
        <h3>${t('NB-M03 两层保护与对冲含义', 'Two-Layer Protection & Hedge Implication')}</h3>
        <div class="prot-card is-layer2"><p>${escapeHTML(sc.hedge_implication)}</p></div>
      </div>
      ${
        (sc.switch_states || []).length
          ? `<div class="ins-section">
              <h3>${t('开关判定边界（实时状态）', 'Switch Boundaries')}</h3>
              <div class="ins-ident-table">
                ${sc.switch_states
                  .map(
                    (b) => `<div class="ins-ident-row"><span>${escapeHTML(b.name)}</span><span class="id-status is-${b.status === '已越过' ? 'warn' : b.status === '接近' ? 'near' : 'ok'}">${escapeHTML(b.status || '—')}</span></div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
      ${
        scMirrors.length
          ? `<div class="ins-section">
              <h3>${t('会计镜像证据（ME.*）', 'Accounting Mirror Evidence')}</h3>
              <div class="ins-link-list">
                ${scMirrors
                  .map(
                    (m) => `<button type="button" class="ins-xc-btn" data-jump-me="${escapeHTML(m.id)}">
                      <div class="ins-link-head"><strong>${escapeHTML(m.title)}</strong><span class="ins-date">${escapeHTML(m.mismatch_kind)} ↗</span></div>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function renderSystemsTable() {
    renderGaugesStrip();
    if (!sysTableHost) return;
    const visibleCouplings = couplingsList.filter((c) => {
      if (state.sysKind === 'all') return true;
      if (state.sysKind === 'uncoupled') return c.status === '已越界未传导' || c.status === '潜伏开关';
      return c.kind === state.sysKind;
    });
    const focusScId = state.focus?.kind === 'coupling' ? state.focus.id : null;
    const l2 = t('性质与状态', 'Type & State');
    const l3 = t('跨系统传导机制', 'Mechanism');
    const l4 = t('NB-M03 对冲含义', 'NB-M03 Implication');

    sysTableHost.innerHTML = `
      <div class="sys-table-wrap" tabindex="0" role="region" aria-labelledby="sys-couplings-caption">
        <table class="sys-table" style="--label-2:'${escapeHTML(l2)}';--label-3:'${escapeHTML(l3)}';--label-4:'${escapeHTML(l4)}'">
          <caption id="sys-couplings-caption">${t(`当前显示 ${visibleCouplings.length} 条跨系统强化 / 制衡耦合（点击任意行查看右侧详细开关与会计镜像）`, `Showing ${visibleCouplings.length} inter-system couplings (click any row to inspect)`)}</caption>
          <thead>
            <tr>
              <th scope="col">${t('传导路径', 'Transmission Path')}</th>
              <th scope="col">${escapeHTML(l2)}</th>
              <th scope="col">${escapeHTML(l3)}</th>
              <th scope="col">${escapeHTML(l4)}</th>
            </tr>
          </thead>
          <tbody>
            ${visibleCouplings
              .map((c) => {
                const fromName = systemsById.get(c.from)?.name || c.from;
                const toName = systemsById.get(c.to)?.name || c.to;
                const isSwitch = c.status === '已越界未传导' || c.status === '潜伏开关';
                const sel = focusScId === c.id;
                return `<tr class="${sel ? 'is-selected' : ''}" data-sc-row="${escapeHTML(c.id)}">
                  <th scope="row">
                    <div class="sys-t-path">
                      <span class="sys-t-from">${escapeHTML(fromName)}</span>
                      <span class="sys-t-to">→ ${escapeHTML(toName)}</span>
                    </div>
                  </th>
                  <td>
                    <div class="sys-t-badges">
                      <span class="role-badge is-sc-${escapeHTML(c.kind)}">${escapeHTML(c.kind)}</span>
                      <span class="id-status is-${isSwitch ? 'warn' : c.status === '已减弱' ? 'ok' : 'near'}">${escapeHTML(c.status)}</span>
                    </div>
                  </td>
                  <td>${escapeHTML(c.mechanism)}</td>
                  <td>${escapeHTML(c.hedge_implication)}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    sysTableHost.querySelectorAll('[data-sc-row]').forEach((row) => {
      row.addEventListener('click', () => {
        const sc = couplingsById.get(row.dataset.scRow);
        if (!sc) return;
        state.focus = { kind: 'coupling', id: sc.id };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        renderSystemsTable();
        renderCouplingInspector(sc);
        syncHash();
      });
    });
  }

  function renderSystemsGraph() {
    renderGaugesStrip();
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const defs = svg.append('defs');
    const markerDefs = [
      ['reinforce', '--ch-financing'],
      ['balance', '--ch-prepay'],
      ['oneway', '--ch-delivery'],
      ['uncoupled', '--ch-terms'],
      ['weak', '--f-muted'],
    ];
    for (const [key, cv] of markerDefs) {
      defs
        .append('marker')
        .attr('id', `sarrow-${key}`)
        .attr('viewBox', '0 -4 8 8')
        .attr('refX', 7.2)
        .attr('refY', 0)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-3.2L7.2,0L0,3.2Z')
        .attr('fill', `var(${cv})`);
    }

    const rootG = svg.append('g').attr('class', 'fg-root');

    // Click empty background to clear persistent focus
    svg.on('click', () => {
      if (state.focus) {
        state.focus = null;
        if (clearFocusBtn) clearFocusBtn.hidden = true;
        renderSystemsGraph();
        renderSystemsOverviewInspector();
        syncHash();
      }
    });

    // Zero-crossing 3-column, 2-zone planar layout (compact 1006 x 534 -> ~0.9x crisp scale on desktop)
    const PLANAR_SLOTS = {
      'SYS.RATES-OIL': { x: 78, y: 54, w: 224, h: 114 },
      'SYS.AERO-DEFENSE': { x: 78, y: 262, w: 224, h: 108 },
      'SYS.HEALTH-PAYER': { x: 78, y: 392, w: 224, h: 108 },
      'SYS.EQUITY-VOL': { x: 408, y: 54, w: 224, h: 114 },
      'SYS.CREDIT-NDFI': { x: 408, y: 378, w: 224, h: 114 },
      'SYS.AI-CAPEX-FUNDING': { x: 746, y: 54, w: 224, h: 114 },
      'SYS.SEMIS-POWER': { x: 746, y: 378, w: 224, h: 114 },
    };

    const totalW = 1006;
    let totalH = 534;
    const boxes = new Map();
    let extraIdx = 0;
    for (const sy of systemsList) {
      const slot = PLANAR_SLOTS[sy.id];
      if (slot) {
        boxes.set(sy.id, { ...slot, sys: sy });
      } else {
        const ex = 78 + (extraIdx % 3) * 330;
        const ey = 548 + Math.floor(extraIdx / 3) * 134;
        boxes.set(sy.id, { x: ex, y: ey, w: 224, h: 110, sys: sy });
        totalH = Math.max(totalH, ey + 130);
        extraIdx++;
      }
    }

    // Architectural NB-M03 Zone Frames (behind edges and cards)
    const zoneG = rootG.append('g').attr('class', 'fg-zones');
    zoneG
      .append('text')
      .attr('class', 'fg-zone-label is-anchor')
      .attr('x', 78)
      .attr('y', 38)
      .text(t('全局折现与能源锚', 'MACRO & ENERGY ANCHOR'));

    zoneG
      .append('rect')
      .attr('class', 'fg-zone-box is-decoupled')
      .attr('x', 66)
      .attr('y', 228)
      .attr('width', 248)
      .attr('height', 286)
      .attr('rx', 14);
    zoneG
      .append('text')
      .attr('class', 'fg-zone-label is-decoupled')
      .attr('x', 78)
      .attr('y', 248)
      .text(t('低相关独立链 · 第一层分散源', 'DECOUPLED CHAINS · LAYER 1'));

    zoneG
      .append('rect')
      .attr('class', 'fg-zone-box is-core')
      .attr('x', 390)
      .attr('y', 20)
      .attr('width', 598)
      .attr('height', 494)
      .attr('rx', 14);
    zoneG
      .append('text')
      .attr('class', 'fg-zone-label is-core')
      .attr('x', 408)
      .attr('y', 39)
      .text(t('高耦合金融—AI 共模集群 · 第一层合并计入共因上限', 'COUPLED FINANCE–AI CORE · SHARED CO-CAUSE CAP'));

    const visibleCouplings = couplingsList.filter((c) => {
      if (state.sysKind === 'all') return true;
      if (state.sysKind === 'uncoupled') return c.status === '已越界未传导' || c.status === '潜伏开关';
      return c.kind === state.sysKind;
    });

    const focusSysId = state.focus?.kind === 'system' ? state.focus.id : null;
    const focusScId = state.focus?.kind === 'coupling' ? state.focus.id : null;

    const edgeG = rootG.append('g').attr('class', 'fg-edges');
    const quadPt = (tVal, x1, y1, mx, my, x2, y2) => {
      const u = 1 - tVal;
      return [u * u * x1 + 2 * u * tVal * mx + tVal * tVal * x2, u * u * y1 + 2 * u * tVal * my + tVal * tVal * y2];
    };

    // Dedicated zero-crossing route table for all 11 couplings (with clean geometric fallback)
    function routeCoupling(c, a, b) {
      const key = `${c.from}->${c.to}`;
      switch (key) {
        case 'SYS.RATES-OIL->SYS.EQUITY-VOL':
          return { x1: a.x + a.w, y1: a.y + 48, mx: (a.x + a.w + b.x) / 2, my: a.y + 48, x2: b.x, y2: b.y + 48, pt: 0.5 };
        case 'SYS.RATES-OIL->SYS.CREDIT-NDFI':
          return { x1: a.x + a.w, y1: a.y + 92, mx: 356, my: 268, x2: b.x, y2: b.y + 30, pt: 0.5 };
        case 'SYS.RATES-OIL->SYS.AERO-DEFENSE':
          return { x1: a.x + a.w / 2, y1: a.y + a.h, mx: a.x + a.w / 2, my: 215, x2: b.x + b.w / 2, y2: b.y, pillPos: [a.x + a.w / 2, 198] };
        case 'SYS.RATES-OIL->SYS.HEALTH-PAYER':
          return { x1: a.x, y1: a.y + 68, mx: -6, my: 284, x2: b.x, y2: b.y + 54, pt: 0.5 };
        case 'SYS.EQUITY-VOL->SYS.CREDIT-NDFI':
          return { x1: a.x + a.w / 2, y1: a.y + a.h, mx: a.x + a.w / 2, my: (a.y + a.h + b.y) / 2, x2: b.x + b.w / 2, y2: b.y, pt: 0.5 };
        case 'SYS.EQUITY-VOL->SYS.AI-CAPEX-FUNDING':
          return { x1: a.x + a.w, y1: a.y + 56, mx: (a.x + a.w + b.x) / 2, my: a.y + 56, x2: b.x, y2: b.y + 56, pt: 0.5 };
        case 'SYS.CREDIT-NDFI->SYS.AI-CAPEX-FUNDING':
          return { x1: a.x + a.w, y1: a.y + 16, mx: 660, my: 240, x2: b.x, y2: b.y + 80, pt: 0.5 };
        case 'SYS.AI-CAPEX-FUNDING->SYS.CREDIT-NDFI':
          return { x1: a.x, y1: a.y + 110, mx: 718, my: 318, x2: b.x + b.w, y2: b.y + 46, pt: 0.5 };
        case 'SYS.CREDIT-NDFI->SYS.SEMIS-POWER':
          return { x1: a.x + a.w, y1: a.y + 58, mx: (a.x + a.w + b.x) / 2, my: a.y + 58, x2: b.x, y2: b.y + 58, pt: 0.5 };
        case 'SYS.AI-CAPEX-FUNDING->SYS.SEMIS-POWER':
          return { x1: a.x + 74, y1: a.y + a.h, mx: a.x + 48, my: (a.y + a.h + b.y) / 2, x2: b.x + 74, y2: b.y, pt: 0.5 };
        case 'SYS.SEMIS-POWER->SYS.AI-CAPEX-FUNDING':
          return { x1: a.x + 150, y1: a.y, mx: a.x + 176, my: (a.y + b.y + b.h) / 2, x2: b.x + 150, y2: b.y + b.h, pt: 0.5 };
        default: {
          const x1 = a.x + a.w / 2;
          const y1 = a.y + a.h / 2;
          const x2 = b.x + b.w / 2;
          const y2 = b.y + b.h / 2;
          return { x1, y1, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 - 28, x2, y2, pt: 0.5 };
        }
      }
    }

    const edgeEls = [];
    const nodeEls = new Map();

    function applySysHover(hoverSpec) {
      if (state.focus) return; // Persistent click focus takes precedence
      if (!hoverSpec) {
        edgeEls.forEach(({ g }) => g.classed('is-hover-dim', false).classed('is-hover-focus', false));
        nodeEls.forEach((g) => g.classed('is-hover-dim', false).classed('is-hover-focus', false));
        return;
      }
      if (hoverSpec.kind === 'system') {
        const sid = hoverSpec.id;
        const neighbors = new Set([sid]);
        for (const item of edgeEls) {
          const hit = item.c.from === sid || item.c.to === sid;
          item.g.classed('is-hover-focus', hit).classed('is-hover-dim', !hit);
          if (hit) {
            neighbors.add(item.c.from);
            neighbors.add(item.c.to);
          }
        }
        nodeEls.forEach((g, id) => {
          g.classed('is-hover-focus', id === sid).classed('is-hover-dim', !neighbors.has(id));
        });
      } else if (hoverSpec.kind === 'coupling') {
        const sc = hoverSpec.sc;
        for (const item of edgeEls) {
          const hit = item.c.id === sc.id;
          item.g.classed('is-hover-focus', hit).classed('is-hover-dim', !hit);
        }
        nodeEls.forEach((g, id) => {
          const hit = id === sc.from || id === sc.to;
          g.classed('is-hover-focus', hit).classed('is-hover-dim', !hit);
        });
      }
    }

    for (const c of visibleCouplings) {
      const a = boxes.get(c.from);
      const b = boxes.get(c.to);
      if (!a || !b) continue;

      const isUncoupled = c.status === '已越界未传导' || c.status === '潜伏开关';
      const isWeak = c.status === '已减弱';
      const styleKey = isUncoupled
        ? 'uncoupled'
        : isWeak
          ? 'weak'
          : c.kind === '强化'
            ? 'reinforce'
            : c.kind === '制衡'
              ? 'balance'
              : 'oneway';

      const rt = routeCoupling(c, a, b);
      const pathD = `M${rt.x1.toFixed(1)},${rt.y1.toFixed(1)} Q${rt.mx.toFixed(1)},${rt.my.toFixed(1)} ${rt.x2.toFixed(1)},${rt.y2.toFixed(1)}`;
      const isHi = focusScId ? c.id === focusScId : focusSysId ? c.from === focusSysId || c.to === focusSysId : false;
      const isDim = (focusScId && !isHi) || (focusSysId && !isHi);

      const gEdge = edgeG
        .append('g')
        .attr('class', `fg-sc-group${isHi ? ' is-highlight' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('data-sc-id', c.id)
        .attr('data-sc-from', c.from)
        .attr('data-sc-to', c.to);
      edgeEls.push({ c, g: gEdge });

      const onEnterEdge = (event) => {
        applySysHover({ kind: 'coupling', sc: c });
        showTooltip(event, `${a.sys.name} → ${b.sys.name}（${c.kind} · ${c.status}）`, c.mechanism.slice(0, 120));
      };
      const onLeaveEdge = () => {
        applySysHover(null);
        hideTooltip();
      };
      const onClickEdge = (event) => {
        event.stopPropagation();
        hideTooltip(true);
        state.focus = { kind: 'coupling', id: c.id };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        renderSystemsGraph();
        renderCouplingInspector(c);
        syncHash();
      };

      // Invisible wide hit-area path for effortless pointer interaction
      gEdge
        .append('path')
        .attr('d', pathD)
        .attr('fill', 'none')
        .attr('stroke', 'transparent')
        .attr('stroke-width', 14)
        .style('cursor', 'pointer')
        .on('pointerenter', onEnterEdge)
        .on('pointerleave', onLeaveEdge)
        .on('click', onClickEdge);

      gEdge
        .append('path')
        .attr('class', `fg-edge fg-sedge is-sc-${styleKey}${isHi ? ' is-highlight' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('d', pathD)
        .attr('stroke-width', isHi ? 2.7 : isUncoupled ? 2.25 : isWeak ? 1.45 : 1.75)
        .attr('stroke-opacity', isHi ? 0.98 : isUncoupled ? 0.92 : isWeak ? 0.48 : 0.62)
        .attr('stroke-dasharray', isUncoupled ? '6 3.5' : isWeak ? '2.5 3.5' : c.kind === '制衡' ? '4 2.5' : null)
        .attr('marker-end', `url(#sarrow-${styleKey})`)
        .style('pointer-events', 'none');

      const badgeTxt =
        c.status === '已越界未传导'
          ? '⚡未传导'
          : c.status === '潜伏开关'
            ? '⚡潜伏'
            : isWeak
              ? '已减弱'
              : c.kind === '强化'
                ? '+ 强化'
                : c.kind === '制衡'
                  ? '⊣ 制衡'
                  : '→ 冲击';
      const bw = isUncoupled ? Math.max(58, badgeTxt.length * 11 + 18) : Math.max(46, badgeTxt.length * 9 + 14);
      const bh = 20;
      const [px, py] = rt.pillPos ? rt.pillPos : quadPt(rt.pt ?? 0.5, rt.x1, rt.y1, rt.mx, rt.my, rt.x2, rt.y2);

      const bg = gEdge
        .append('g')
        .attr('class', `fg-sc-pill is-sc-${styleKey}`)
        .attr('transform', `translate(${px.toFixed(1)},${py.toFixed(1)})`)
        .style('cursor', 'pointer')
        .on('pointerenter', onEnterEdge)
        .on('pointerleave', onLeaveEdge)
        .on('click', onClickEdge);
      bg.append('rect').attr('x', -bw / 2).attr('y', -bh / 2).attr('width', bw).attr('height', bh).attr('rx', 9.5);
      bg.append('text').attr('text-anchor', 'middle').attr('y', 3.4).text(badgeTxt);
    }

    const nodeG = rootG.append('g').attr('class', 'fg-nodes');
    for (const [sid, box] of boxes.entries()) {
      const sy = box.sys;
      const bc = sy.boundary_counts || {};
      const isSelected = focusSysId === sid;
      const isDim = focusSysId
        ? !(sid === focusSysId || visibleCouplings.some((c) => (c.from === focusSysId && c.to === sid) || (c.to === focusSysId && c.from === sid)))
        : focusScId
          ? !(couplingsById.get(focusScId)?.from === sid || couplingsById.get(focusScId)?.to === sid)
          : false;
      const tone = bc.crossed >= 4 ? 'var(--ch-financing)' : bc.crossed > 0 ? 'var(--ch-terms)' : 'var(--ch-prepay)';
      const mFirst = (sy.monsoon_states || [])[0];
      const ponziN = (sy.ponzi_entities || []).length;

      const g = nodeG
        .append('g')
        .attr('class', `fg-module-card fg-sys-card${isSelected ? ' is-selected' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('transform', `translate(${box.x},${box.y})`)
        .on('pointerenter', (event) => {
          applySysHover({ kind: 'system', id: sid });
          showTooltip(event, sy.name, sy.regime_summary);
        })
        .on('pointerleave', () => {
          applySysHover(null);
          hideTooltip();
        })
        .on('click', (event) => {
          event.stopPropagation();
          hideTooltip(true);
          state.focus = { kind: 'system', id: sid };
          if (clearFocusBtn) clearFocusBtn.hidden = false;
          renderSystemsGraph();
          renderSystemInspector(sy);
          syncHash();
        });
      nodeEls.set(sid, g);

      g.append('rect').attr('class', 'fg-module-box').attr('width', box.w).attr('height', box.h);
      g.append('rect').attr('x', 0).attr('y', 0).attr('width', box.w).attr('height', 4).attr('rx', 2).attr('fill', tone);
      g.append('text').attr('class', 'fg-module-title').attr('x', 12).attr('y', 26).text(sy.name);

      const subLine = mFirst ? `${mFirst.name}：${mFirst.direction} (${mFirst.score})` : sy.id;
      g.append('text').attr('class', 'fg-module-meta').attr('x', 12).attr('y', 46).text(subLine);

      // Boundary status row + optional right-aligned Ponzi badge
      g.append('text')
        .attr('class', 'fg-sys-stat')
        .attr('x', 12)
        .attr('y', 68)
        .attr('fill', bc.crossed > 0 ? 'var(--ch-financing)' : 'var(--ch-prepay)')
        .text(t(`越过 ${bc.crossed || 0} · 接近 ${bc.near || 0} · 未到 ${bc.notyet || 0}`, `${bc.crossed || 0} hit · ${bc.near || 0} near`));

      if (ponziN > 0) {
        const pTxt = t(`${ponziN} 庞氏`, `${ponziN} Ponzi`);
        const pw = pTxt.length * 8 + 12;
        const pg = g.append('g').attr('transform', `translate(${box.w - pw - 10}, 55)`);
        pg.append('rect')
          .attr('class', 'fg-sys-badge-rect')
          .attr('width', pw)
          .attr('height', 17)
          .attr('fill', 'var(--ch-financing-soft)')
          .attr('stroke', 'var(--ch-financing)')
          .attr('stroke-width', 0.9);
        pg.append('text')
          .attr('class', 'fg-sys-badge-txt')
          .attr('x', pw / 2)
          .attr('y', 11.8)
          .attr('text-anchor', 'middle')
          .attr('fill', 'var(--ch-financing)')
          .text(pTxt);
      }

      const entPreview = (sy.entities || []).slice(0, 4).join(' · ') + ((sy.entities || []).length > 4 ? ` +${sy.entities.length - 4}` : '');
      g.append('text')
        .attr('class', 'fg-module-meta')
        .attr('x', 12)
        .attr('y', box.h - 16)
        .text(entPreview);
    }

    setupZoom(svg, rootG, totalW, totalH);
  }

  function renderEmptyInspector() {
    if (state.view === 'systems') {
      renderSystemsOverviewInspector();
      return;
    }
    if (!inspectorEl) return;
    const asOf = data.meta?.snapshot_date || data.meta?.latest_company_as_of || '';
    const groups = new Map();
    for (const c of data.companies) {
      if (c.kind !== 'forest') continue;
      if (!groups.has(c.sector_label)) groups.set(c.sector_label, []);
      groups.get(c.sector_label).push(c);
    }

    inspectorEl.innerHTML = `
      <div class="forest-inspector-empty">
        <p class="fi-title">Market Graph · ${escapeHTML(asOf)}</p>
        <p class="fi-desc">${t('点击左侧模块、公司代码或连线可按会计审计顺序展开资金守恒、账期与交付约束、关联对手镜像与路径森林。红点标示扣资本开支口径为庞氏姿态的公司。', 'Click any module, ticker, or link to inspect funding conservation, terms & delivery, counterparty mirrors, and path forest.')}</p>
        <div class="ins-section">
          <h3>${t('按板块速查公司森林（21 家 + 1 生态位）', 'Companies by Sector (21 + 1 Niche)')}</h3>
          <div>
            ${[...groups.entries()]
              .map(
                ([sec, list]) => `
              <div class="fi-sector-group">
                <span class="fi-sector-name">${escapeHTML(sec)}</span>
                <div class="fi-ticker-row">
                  ${list
                    .map(
                      (c) => `<button type="button" class="fi-ticker-link${c.financing?.fcf_basis === '庞氏' ? ' is-ponzi' : ''}" data-open-company="${escapeHTML(c.id)}">${escapeHTML(c.id)}</button>`
                    )
                    .join('')}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <div class="ins-section">
          <h3>${t('跨表互验实时张力（表四）', 'Live Cross-Statement Reconciliations')}</h3>
          <div class="ins-link-list">
            ${(data.statements?.reconciliations || [])
              .map(
                (r) => `<div class="ins-link-card"><div class="ins-link-head"><span>${escapeHTML(r.name)}</span>${r.status ? `<span class="id-status is-${['张力', '解释力残差'].includes(r.status) ? 'warn' : 'ok'}">${escapeHTML(r.status)}</span>` : ''}</div><p class="ins-link-cond">${escapeHTML(r.summary || r.basis)}</p></div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
    wireInspectorActions(inspectorEl);
  }

  // --- TAB 2C: SINGLE-SOURCE DERIVED FUNDING / TERMS / DELIVERY FLOW GRAPH ---
  const CHANNEL_META = {
    financing: { label: t('资金融资', 'Financing'), colorVar: '--ch-financing' },
    guarantee_jv: { label: t('担保/合资', 'Guarantee/JV'), colorVar: '--ch-guarantee' },
    prepayment: { label: t('预付垫资', 'Prepayment'), colorVar: '--ch-prepay' },
    terms: { label: t('账期占压', 'Payment Terms'), colorVar: '--ch-terms' },
    delivery: { label: t('交付瓶颈', 'Delivery'), colorVar: '--ch-delivery' },
  };

  function renderFundingEdgeInspector(edge) {
    if (!edge || !inspectorEl) return;
    const chMeta = CHANNEL_META[edge.channel] || { label: edge.type };
    const srcComp = companiesByEntity.get(edge.source) || companiesById.get(edge.source);
    const dstComp = companiesByEntity.get(edge.target) || companiesById.get(edge.target);
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code is-ch-${escapeHTML(edge.channel)}">${escapeHTML(chMeta.label)} · ${escapeHTML(edge.mismatch_kind || edge.type)}</span>
          <span class="ins-date">${escapeHTML(edge.id)}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(edge.source)} → ${escapeHTML(edge.target)}</h2>
        <p class="ins-prose">${escapeHTML(edge.label)}</p>
        <div class="ins-actions">
          ${edge.source_mirror ? `<button type="button" class="ac-btn is-accent" data-jump-me="${escapeHTML(edge.source_mirror)}">${t('打开单源镜像账本', 'Open Mirror Entry')} (${escapeHTML(edge.source_mirror)}) →</button>` : ''}
          ${srcComp ? `<button type="button" class="ac-btn" data-open-company="${escapeHTML(srcComp.id)}">${t('起点', 'From')} ${escapeHTML(srcComp.id)}</button>` : ''}
          ${dstComp ? `<button type="button" class="ac-btn" data-open-company="${escapeHTML(dstComp.id)}">${t('终点', 'To')} ${escapeHTML(dstComp.id)}</button>` : ''}
        </div>
      </header>
      <div class="ins-section">
        <h3>${t('传导机制与申报依据', 'Mechanism & Filing Basis')}</h3>
        <p class="ins-prose">${escapeHTML(edge.mechanism || '—')}</p>
        ${edge.lag ? `<p class="ins-link-cond">${t('时滞/排期', 'Lag / Horizon')}: ${escapeHTML(edge.lag)}</p>` : ''}
      </div>
    `;
    inspectorEl.scrollTop = 0;
    wireInspectorActions(inspectorEl);
  }

  function renderFundingFlowGraph() {
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const fn = data.funding_network || { nodes: [], edges: [] };
    const visibleEdges = fn.edges.filter((e) => state.fundingChannel === 'all' || e.channel === state.fundingChannel);
    const activeIds = new Set();
    if (state.fundingChannel !== 'all') {
      for (const e of visibleEdges) {
        activeIds.add(e.source);
        activeIds.add(e.target);
      }
    }
    const visibleNodes = state.fundingChannel === 'all' ? fn.nodes : fn.nodes.filter((n) => activeIds.has(n.id));

    const defs = svg.append('defs');
    for (const [ch, meta] of Object.entries(CHANNEL_META)) {
      defs
        .append('marker')
        .attr('id', `farrow-${ch}`)
        .attr('viewBox', '0 -4 8 8')
        .attr('refX', 7)
        .attr('refY', 0)
        .attr('markerWidth', 5.8)
        .attr('markerHeight', 5.8)
        .attr('orient', 'auto')
        .append('path')
        .attr('d', 'M0,-3.2L7,0L0,3.2Z')
        .attr('fill', `var(${meta.colorVar})`);
    }

    const rootG = svg.append('g').attr('class', 'fg-root');
    const tiers = [
      { id: 0, label: t('水源 · 宏观利率与金融机构', 'FAUCETS · MACRO & FINANCIALS') },
      { id: 1, label: t('枢纽 · 市场信贷与表外资金池', 'HUBS · CREDIT & OFF-BS POOLS') },
      { id: 2, label: t('使用 · 买方 CapEx 与非 AI 融资主体', 'ALLOCATORS · BUYERS & BORROWERS') },
      { id: 3, label: t('卖方 · 预收垫资 · 担保 · 账期 · 交付', 'SELLERS · PREPAY, TERMS & DELIVERY') },
    ];

    const colW = 204;
    const colGap = 96;
    const padX = 18;
    const padY = 34;
    const cardH = 44;
    const rowGap = 9;

    const byTier = new Map(tiers.map((tr) => [tr.id, []]));
    for (const n of visibleNodes) {
      byTier.get(n.tier ?? 2)?.push(n);
    }

    const boxes = new Map();
    let maxH = 0;
    for (const tr of tiers) {
      const colX = padX + tr.id * (colW + colGap);
      rootG.append('text').attr('class', 'fg-tier-label').attr('x', colX).attr('y', 18).text(tr.label);
      let curY = padY;
      for (const n of byTier.get(tr.id)) {
        boxes.set(n.id, { x: colX, y: curY, w: colW, h: cardH, node: n });
        curY += cardH + rowGap;
      }
      if (curY > maxH) maxH = curY;
    }

    const totalW = padX * 2 + tiers.length * colW + (tiers.length - 1) * colGap;
    const totalH = Math.max(520, maxH + 22);

    // Focus entity resolution
    let focusId = null;
    if (state.focus?.kind === 'company') {
      const c = companiesById.get(state.focus.id);
      if (c && boxes.has(c.entity_id)) focusId = c.entity_id;
    } else if (state.focus?.kind === 'hub' && boxes.has(state.focus.id)) {
      focusId = state.focus.id;
    } else if (state.focus?.kind === 'entity' && boxes.has(state.focus.id)) {
      focusId = state.focus.id;
    }

    const focusNeighbors = focusId ? new Set([focusId]) : null;
    if (focusId) {
      for (const e of visibleEdges) {
        if (e.source === focusId) focusNeighbors.add(e.target);
        if (e.target === focusId) focusNeighbors.add(e.source);
      }
    }

    const edgeG = rootG.append('g').attr('class', 'fg-edges');
    const pairSeen = new Map();
    for (const e of visibleEdges) {
      const a = boxes.get(e.source);
      const b = boxes.get(e.target);
      if (!a || !b) continue;
      const pk = `${e.source}->${e.target}`;
      const dupIdx = pairSeen.get(pk) || 0;
      pairSeen.set(pk, dupIdx + 1);
      const yShift = (dupIdx % 3 - 1) * 7;

      let pathD = '';
      if (a.node.tier < b.node.tier) {
        const x1 = a.x + a.w;
        const y1 = a.y + a.h * 0.5 + yShift;
        const x2 = b.x;
        const y2 = b.y + b.h * 0.5 + yShift;
        const dx = Math.max(40, (x2 - x1) * 0.44);
        pathD = `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
      } else if (a.node.tier > b.node.tier) {
        // Feedback / guarantee / delivery upstream link
        const x1 = a.x;
        const y1 = a.y + a.h * 0.34 + yShift;
        const x2 = b.x + b.w;
        const y2 = b.y + b.h * 0.68 + yShift;
        const midX = (x1 + x2) / 2;
        const lift = -Math.min(48, 16 + Math.abs(x1 - x2) * 0.1 + dupIdx * 10);
        pathD = `M${x1},${y1} Q${midX},${(y1 + y2) / 2 + lift} ${x2},${y2}`;
      } else {
        const x1 = a.x + a.w;
        const y1 = a.y + a.h * 0.5;
        const x2 = b.x + b.w;
        const y2 = b.y + b.h * 0.5;
        const bow = Math.min(46, 18 + Math.abs(y2 - y1) * 0.14 + dupIdx * 9);
        pathD = `M${x1},${y1} C${x1 + bow},${y1} ${x2 + bow},${y2} ${x2},${y2}`;
      }

      const isHi = focusId ? e.source === focusId || e.target === focusId : false;
      const isDim = focusId ? !isHi : false;

      edgeG
        .append('path')
        .attr('class', `fg-edge fg-fedge is-ch-${e.channel}${isHi ? ' is-highlight' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('data-edge-from', e.source)
        .attr('data-edge-to', e.target)
        .attr('d', pathD)
        .attr('stroke-width', isHi ? 2.4 : 1.55)
        .attr('stroke-opacity', isHi ? 0.94 : 0.28)
        .attr('stroke-dasharray', e.channel === 'guarantee_jv' || e.channel === 'terms' ? '5 3' : null)
        .attr('marker-end', `url(#farrow-${e.channel})`)
        .on('pointerenter', (event) => {
          showTooltip(event, `${e.source} → ${e.target}（${e.type}）`, e.mechanism.slice(0, 120));
        })
        .on('pointerleave', hideTooltip)
        .on('click', (event) => {
          event.stopPropagation();
          hideTooltip(true);
          renderFundingEdgeInspector(e);
        });
    }

    const applyNodeHover = (hoverId) => {
      if (focusId) return;
      if (!hoverId) {
        edgeG.selectAll('.fg-fedge').classed('is-highlight', false).classed('is-dim', false);
        nodeG.selectAll('.fg-fnode').classed('is-dim', false);
        return;
      }
      const nbrs = new Set([hoverId]);
      edgeG.selectAll('.fg-fedge').each(function () {
        const el = d3.select(this);
        const f = el.attr('data-edge-from');
        const to = el.attr('data-edge-to');
        const hit = f === hoverId || to === hoverId;
        if (hit) { nbrs.add(f); nbrs.add(to); }
        el.classed('is-highlight', hit).classed('is-dim', !hit);
      });
      nodeG.selectAll('.fg-fnode').each(function () {
        const el = d3.select(this);
        el.classed('is-dim', !nbrs.has(el.attr('data-fnode-id')));
      });
    };

    const nodeG = rootG.append('g').attr('class', 'fg-nodes');
    for (const [nid, box] of boxes.entries()) {
      const n = box.node;
      const isSelected = focusId === nid;
      const isDim = focusNeighbors ? !focusNeighbors.has(nid) : false;
      const isPonzi = n.fcf_basis === '庞氏';
      const isSpec = n.fcf_basis === '投机';

      const g = nodeG
        .append('g')
        .attr('class', `fg-module-card fg-fnode${n.is_hub ? ' is-hub-card' : ''}${isPonzi ? ' is-ponzi-card' : ''}${isSelected ? ' is-selected' : ''}${isDim ? ' is-dim' : ''}`)
        .attr('data-fnode-id', nid)
        .attr('transform', `translate(${box.x},${box.y})`)
        .on('pointerenter', (event) => {
          applyNodeHover(nid);
          const sub = n.is_hub
            ? `${n.name} · ${t('市场枢纽量', 'Systemic hub')}`
            : `${n.name}${n.fcf_basis ? ` · 扣CapEx ${n.fcf_basis}` : ''} · ${n.internal_cf_count} ${t('条现金流边', 'CF links')} · ${n.mirror_count ?? 0} ${t('组镜像', 'mirrors')}`;
          showTooltip(event, n.ticker, sub);
        })
        .on('pointerleave', () => {
          applyNodeHover(null);
          hideTooltip();
        })
        .on('click', (event) => {
          event.stopPropagation();
          hideTooltip(true);
          if (n.is_hub) {
            state.focus = { kind: 'hub', id: nid };
            if (clearFocusBtn) clearFocusBtn.hidden = false;
            renderFundingFlowGraph();
            const hubObj = hubsById.get(nid) || { id: nid, ticker: n.ticker, name: n.name, primary_module: '', statement: 'cashflow' };
            renderHubInspector(hubObj);
            syncHash();
          } else if (n.has_forest) {
            selectCompany(n.ticker);
          } else {
            selectEntity(nid);
          }
        });

      g.append('rect').attr('class', 'fg-module-box').attr('width', box.w).attr('height', box.h);

      g.append('rect')
        .attr('class', 'fg-module-bar')
        .attr('x', 9)
        .attr('y', 10)
        .attr('width', 6)
        .attr('height', 6)
        .attr('fill', isPonzi ? 'var(--ch-financing)' : isSpec ? 'var(--ch-terms)' : n.is_hub ? 'var(--ch-guarantee)' : 'var(--ch-prepay)');

      g.append('text')
        .attr('class', 'fg-module-title')
        .attr('x', 21)
        .attr('y', 18)
        .text(n.is_hub ? (n.name.length > 13 ? n.name.slice(0, 13) + '…' : n.name) : `${n.ticker}${isPonzi ? ' · 庞氏' : isSpec ? ' · 投机' : ''}`);

      const subLine = n.is_hub
        ? nid
        : `${n.internal_cf_count} ${t('现金流边', 'CF')} · ${n.mirror_count ?? 0} ${t('对手镜像', 'mirrors')}`;
      g.append('text').attr('class', 'fg-module-meta').attr('x', 9).attr('y', 34).text(subLine);
    }

    setupZoom(svg, rootG, totalW, totalH);
  }

  // --- TAB 2A: DUAL-BOOK COUNTERPARTY MIRROR LEDGER (Dr / Cr) ---
  function renderMirrorLedgerBoard() {
    if (!checksRail || !checksDetail) return;
    const mirrors = data.mirror_entries || [];
    const filtered = state.mirrorMismatch === 'all' ? mirrors : mirrors.filter((m) => m.mismatch_kind === state.mirrorMismatch);
    if (!filtered.some((m) => m.id === state.selectedMirrorId)) {
      state.selectedMirrorId = filtered[0]?.id || '';
    }
    const cur = mirrorsById.get(state.selectedMirrorId) || filtered[0];

    checksRail.innerHTML = filtered
      .map(
        (me) => `
      <button type="button" class="cr-item${me.id === cur?.id ? ' is-active' : ''}" data-select-me="${escapeHTML(me.id)}" role="option" aria-selected="${me.id === cur?.id}">
        <div class="cr-item-top">
          <span class="cr-xc-id">${escapeHTML(me.id)}</span>
          <span class="mm-tag is-${escapeHTML(me.mismatch_kind)}">${escapeHTML(me.mismatch_kind)}</span>
        </div>
        <strong class="cr-item-title">${escapeHTML(me.title)}</strong>
        <div class="cr-item-ents">${(me.entities || []).slice(0, 6).map((e) => `<span>${escapeHTML(e)}</span>`).join('')}${(me.entities || []).length > 6 ? `<span>+${me.entities.length - 6}</span>` : ''}</div>
      </button>`
      )
      .join('');

    checksRail.querySelectorAll('[data-select-me]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedMirrorId = btn.dataset.selectMe;
        renderMirrorLedgerBoard();
        syncHash();
      });
    });

    if (!cur) {
      checksDetail.innerHTML = `<p class="ins-prose">${t('暂无匹配对手镜像。', 'No matching mirror entries.')}</p>`;
      return;
    }

    const renderEntBtns = (ents) =>
      (ents || [])
        .map((eid) => {
          const comp = companiesByEntity.get(eid) || companiesById.get(eid);
          if (comp) return `<button type="button" class="fi-ticker-chip" data-open-company-drawer="${escapeHTML(comp.id)}">${escapeHTML(comp.id)}</button>`;
          const sens = sensorsById.get(eid);
          if (sens) return `<button type="button" class="fi-ticker-chip is-sensor-chip" data-open-company-drawer="${escapeHTML(sens.id)}">${escapeHTML(sens.id)} · L0</button>`;
          return `<span class="xc-plain-ent">${escapeHTML(eid)}</span>`;
        })
        .join('');

    const stripDir = (s) => String(s || '').replace(/^(Dr|Cr)\s+/i, '');
    const renderPartyCard = (party, sideClass, fallbackRole) => `
      <section class="xc-side-card ${sideClass}">
        <div class="xc-side-head">
          <span class="xc-side-label">${escapeHTML(party?.role || fallbackRole)}</span>
          <span class="ins-date">${escapeHTML(party?.as_of || '')}</span>
        </div>
        <div class="me-stmt-pill">${escapeHTML(party?.statement || '')}</div>
        <div class="me-tledger">
          <div class="me-trow is-dr"><span class="me-dir">Dr</span><span>${escapeHTML(stripDir(party?.entry_dr))}</span></div>
          <div class="me-trow is-cr"><span class="me-dir">Cr</span><span>${escapeHTML(stripDir(party?.entry_cr))}</span></div>
        </div>
        <h3 class="xc-side-metric">${escapeHTML(party?.metric || '')}</h3>
        <p class="xc-side-value">${escapeHTML(party?.value || '')}</p>
      </section>`;

    checksDetail.innerHTML = `
      <header class="xc-detail-head">
        <div class="xc-dim-row">
          <span class="xc-code">${escapeHTML(cur.id)}</span>
          <span class="mm-tag is-${escapeHTML(cur.mismatch_kind)}">${escapeHTML(cur.mismatch_kind)}</span>
          <span class="xc-dim-tag">${escapeHTML(cur.channel)}</span>
          <span class="ins-date">${t('已知日期', 'Known')} ${escapeHTML(cur.known_at || '')}</span>
        </div>
        <h2>${escapeHTML(cur.title)}</h2>
        <div class="fi-quick-tickers">${renderEntBtns(cur.entities)}</div>
      </header>

      <div class="xc-compare-grid">
        ${renderPartyCard(cur.party_a, 'is-left', t('甲方账本', 'Party A Book'))}
        ${renderPartyCard(cur.party_b, 'is-right', t('乙方账本', 'Party B Book'))}
      </div>

      <section class="xc-analysis-block is-tension">
        <h3>${t('合并抵销与残差缺口（Elimination & Plug）', 'Elimination & Structural Plug')}</h3>
        <p>${escapeHTML(cur.elimination_or_plug)}</p>
      </section>

      <section class="xc-analysis-block is-watch">
        <h3>${t('可证伪观测边界（Falsifiable Watch）', 'Falsifiable Watch & Verification Triggers')}</h3>
        <p>${escapeHTML(cur.falsifiable_watch)}</p>
      </section>

      ${
        (cur.derived_flows || []).length
          ? `<section class="me-derived-block">
              <h3>${t('单源派生流向边（自动映射至资金流向图）', 'Derived Counterparty Flows')} (${cur.derived_flows.length})</h3>
              <div class="me-derived-list">
                ${cur.derived_flows
                  .map((df) => `<div class="me-derived-row"><strong>${escapeHTML(df.from)} → ${escapeHTML(df.to)}</strong><span class="role-badge">${escapeHTML(df.channel)}</span><span>${escapeHTML(df.summary)}</span></div>`)
                  .join('')}
              </div>
            </section>`
          : ''
      }
    `;

    checksDetail.querySelectorAll('[data-open-company-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => selectCompany(btn.dataset.openCompanyDrawer, true));
    });
  }

  // --- TAB 2B: ECOSYSTEM CONSOLIDATIONS & ELIMINATIONS WORKSHEET ---
  function renderConsolidationsBoard() {
    if (!checksRail || !checksDetail) return;
    const list = data.consolidations || [];
    if (!list.some((c) => c.id === state.selectedConsId)) state.selectedConsId = list[0]?.id || '';
    const cur = consolidationsById.get(state.selectedConsId) || list[0];

    checksRail.innerHTML = `
      <div class="cr-group-title">${t('生态级虚拟合并抵销表（AC-13）', 'Ecosystem Consolidation Ledgers (3)')}</div>
      ${list
        .map(
          (cs) => `
        <button type="button" class="cr-item${cs.id === cur?.id ? ' is-active' : ''}" data-select-cons="${escapeHTML(cs.id)}" role="option" aria-selected="${cs.id === cur?.id}">
          <div class="cr-item-top">
            <span class="cr-xc-id">${escapeHTML(cs.id)}</span>
            <span class="cr-xc-dims">${cs.eliminations.length} ${t('项抵销', 'elims')} · ${cs.mirror_ids.length} ${t('镜像', 'mirrors')}</span>
          </div>
          <strong class="cr-item-title">${escapeHTML(cs.name)}</strong>
          <div class="cr-item-ents">${(cs.entities || []).slice(0, 6).map((e) => `<span>${escapeHTML(e)}</span>`).join('')}${(cs.entities || []).length > 6 ? `<span>+${cs.entities.length - 6}</span>` : ''}</div>
        </button>`
        )
        .join('')}
    `;

    checksRail.querySelectorAll('[data-select-cons]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedConsId = btn.dataset.selectCons;
        renderConsolidationsBoard();
        syncHash();
      });
    });

    if (!cur) return;
    const linkedMirrors = (cur.mirror_ids || []).map((id) => mirrorsById.get(id)).filter(Boolean);
    checksDetail.innerHTML = `
      <header class="xc-detail-head">
        <div class="xc-dim-row">
          <span class="xc-code">${escapeHTML(cur.id)}</span>
          <span class="xc-dim-tag">4_reconciliation/consolidations.toml</span>
          <span class="ins-date">${t('截至', 'As of')} ${escapeHTML(cur.known_at || '')}</span>
        </div>
        <h2>${escapeHTML(cur.name)}</h2>
        <p class="ins-prose">${escapeHTML(cur.scope)}</p>
        <div class="fi-quick-tickers">
          ${(cur.entities || [])
            .map((eid) => {
              const comp = companiesByEntity.get(eid) || companiesById.get(eid);
              if (comp) return `<button type="button" class="fi-ticker-chip" data-open-company-drawer="${escapeHTML(comp.id)}">${escapeHTML(comp.id)}</button>`;
              const sens = sensorsById.get(eid);
              if (sens) return `<button type="button" class="fi-ticker-chip is-sensor-chip" data-open-company-drawer="${escapeHTML(sens.id)}">${escapeHTML(sens.id)} · L0</button>`;
              return `<span class="xc-plain-ent">${escapeHTML(eid)}</span>`;
            })
            .join('')}
        </div>
      </header>

      <section class="cons-stage">
        <h3>${t('第一步 · 单体加总（Gross Combined）', 'Step 1 · Gross Combined Totals')}</h3>
        <div class="ins-ident-table">
          ${(cur.gross_items || [])
            .map(
              (gi) => `<div class="ins-ident-row">
                <span><strong>${escapeHTML(gi.label)}</strong>${gi.note ? ` <em class="cons-note">${escapeHTML(gi.note)}</em>` : ''}</span>
                <strong>${escapeHTML(gi.value)}</strong>
              </div>`
            )
            .join('')}
        </div>
      </section>

      <section class="cons-stage">
        <h3>${t('第二步 · 内部往来抵销分录（Intercompany Eliminations）', 'Step 2 · Intercompany Eliminations')}</h3>
        <div class="cons-elim-list">
          ${(cur.eliminations || [])
            .map(
              (el) => `<article class="cons-elim-card">
                <div class="cons-elim-head"><span class="xc-code">${escapeHTML(el.code)}</span><strong>${escapeHTML(el.title)}</strong></div>
                <p>${escapeHTML(el.detail)}</p>
              </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="xc-analysis-block is-tension">
        <h3>${t('第三步 · 合并后净外部敞口（Consolidated Net Position）', 'Step 3 · Consolidated Net External Position')}</h3>
        <p>${escapeHTML(cur.net_position)}</p>
      </section>

      ${
        cur.watch_trigger
          ? `<section class="xc-analysis-block is-watch">
              <h3>${t('合并拐点监测触发器', 'Consolidation Watch Trigger')}</h3>
              <p>${escapeHTML(cur.watch_trigger)}</p>
            </section>`
          : ''
      }

      ${
        linkedMirrors.length
          ? `<section class="cons-stage">
              <h3>${t('底层支撑的单源对手镜像（ME.*）', 'Underlying Counterparty Mirrors')} (${linkedMirrors.length})</h3>
              <div class="ins-link-list">
                ${linkedMirrors
                  .map(
                    (m) => `<button type="button" class="ins-xc-btn" data-jump-me="${escapeHTML(m.id)}">
                      <div class="ins-link-head"><strong>${escapeHTML(m.title)}</strong><span class="mm-tag is-${escapeHTML(m.mismatch_kind)}">${escapeHTML(m.mismatch_kind)} ↗</span></div>
                    </button>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }
    `;

    checksDetail.querySelectorAll('[data-open-company-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => selectCompany(btn.dataset.openCompanyDrawer, true));
    });
    wireInspectorActions(checksDetail);
  }

  // --- TAB 3B: TRIAL BALANCE IDENTITIES & CROSS-STATEMENT RECONCILIATIONS ---
  function renderIdentitiesBoard() {
    if (!checksRail || !checksDetail) return;
    const idents = data.statements?.identities || [];
    const recs = data.statements?.reconciliations || [];

    checksRail.innerHTML = `
      <div class="cr-group-title">${t('跨表互验规则（4）', 'Cross-Statement Rules (4)')}</div>
      ${recs
        .map(
          (r) => `
        <div class="cr-item is-static">
          <div class="cr-item-top"><strong>${escapeHTML(r.name)}</strong><span class="id-status is-${['张力', '解释力残差'].includes(r.status) ? 'warn' : 'ok'}">${escapeHTML(r.status || '—')}</span></div>
          <p class="cr-item-sub">${escapeHTML(r.summary || r.basis)}</p>
        </div>`
        )
        .join('')}
    `;

    checksDetail.innerHTML = `
      <div class="xc-detail-head">
        <div class="xc-dim-row"><span class="xc-code">4_reconciliation/identities.toml</span><span class="ins-date">${t('截至', 'As of')} ${escapeHTML(data.meta?.snapshot_date || '')}</span></div>
        <h2>${t('市场三表资金来源与去向恒等式（试算平衡与残差实时计算）', 'Live Computed Sources & Uses Identities')}</h2>
        <p class="ins-prose">${t('以下全部读数均由 Investing-forest 工具按冻结 SEC XBRL 与美联储 H.4.1 / Z.1 机械算得，不人工修饰残差。', 'Computed deterministically from frozen SEC XBRL and Federal Reserve H.4.1 / Z.1 series.')}</p>
      </div>
      <div class="ident-grid">
        ${idents
          .map((idObj) => {
            const isFedMillions = idObj.id === 'I.FED-BS';
            const fmtVal = (v) =>
              typeof v !== 'number'
                ? '—'
                : isFedMillions
                ? `${Math.round(v).toLocaleString('en-US')} M`
                : `${v.toFixed(2)} B`;
            const unitNote = isFedMillions ? t('单位：M 美元', 'USD M') : t('单位：十亿美元', 'USD B');
            return `
          <article class="ident-card">
            <header class="ident-card-head">
              <div>
                <strong>${escapeHTML(idObj.name)}</strong>
                <span class="ins-date">${escapeHTML(idObj.id)} · ${escapeHTML(idObj.observed || '—')} · ${unitNote}</span>
              </div>
              <span class="id-status is-${idObj.status === '跳动' ? 'warn' : 'ok'}">${escapeHTML(idObj.status || '—')}</span>
            </header>
            <div class="ins-ident-table">
              ${(idObj.terms || [])
                .filter((tm) => tm.value !== null && tm.value !== undefined)
                .map(
                  (tm) => `
                <div class="ins-ident-row">
                  <span>${escapeHTML(tm.sign)} ${escapeHTML(tm.name)}</span>
                  <strong>${fmtVal(tm.value)}</strong>
                </div>`
                )
                .join('')}
              <div class="ins-ident-row is-residual">
                <span>= ${escapeHTML(idObj.residual_name || t('残差', 'Residual'))}</span>
                <strong>${fmtVal(idObj.residual)}</strong>
              </div>
              ${(idObj.memo || [])
                .filter((mm) => mm.value !== null && mm.value !== undefined)
                .map(
                  (mm) => `
                <div class="ins-ident-row is-memo">
                  <span>${t('备忘', 'Memo')} · ${escapeHTML(mm.name)}</span>
                  <span>${fmtVal(mm.value)}</span>
                </div>`
                )
                .join('')}
            </div>
          </article>`;
          })
          .join('')}
      </div>
    `;
  }

  // --- SELECTION HANDLERS ---
  function selectCompany(sym, useDrawer = false) {
    hideTooltip(true);
    const comp = companiesById.get(sym);
    if (!comp) {
      if (sensorsById.has(sym)) { selectSensor(sym, useDrawer); return; }
      return;
    }
    state.focus = { kind: 'company', id: sym };
    if (clearFocusBtn) clearFocusBtn.hidden = false;
    const isBoardMode =
      (state.view === 'atlas' && state.atlasSub === 'cards') ||
      (state.view === 'mirrors' && state.mirrorSub !== 'flow') ||
      (state.view === 'audit' && state.auditSub === 'identities');
    if (useDrawer || isBoardMode) {
      openCompanyDrawer(comp);
    } else {
      renderActiveView();
      renderCompanyInspector(comp);
    }
    syncHash();
  }

  function selectSensor(sym, useDrawer = false) {
    hideTooltip(true);
    const sens = sensorsById.get(sym);
    if (!sens) return;
    state.focus = { kind: 'sensor', id: sym };
    if (clearFocusBtn) clearFocusBtn.hidden = false;
    const isBoardMode =
      (state.view === 'atlas' && state.atlasSub === 'cards') ||
      (state.view === 'mirrors' && state.mirrorSub !== 'flow') ||
      (state.view === 'audit' && state.auditSub === 'identities');
    if (useDrawer || isBoardMode) {
      openSensorDrawer(sens);
    } else {
      renderActiveView();
      renderSensorInspector(sens);
    }
    syncHash();
  }

  function selectModule(mid) {
    hideTooltip(true);
    const mod = modulesById.get(mid);
    if (!mod) return;
    state.focus = { kind: 'module', id: mid };
    if (clearFocusBtn) clearFocusBtn.hidden = false;
    if (state.view !== 'audit' || state.auditSub !== 'modules') {
      state.view = 'audit';
      state.auditSub = 'modules';
      activateView('audit');
    } else {
      renderModuleGraph();
    }
    renderModuleInspector(mod);
    syncHash();
  }

  function selectEntity(eid) {
    hideTooltip(true);
    const ent = entitiesById.get(eid);
    if (!ent || !inspectorEl) return;
    state.focus = { kind: 'entity', id: eid };
    if (clearFocusBtn) clearFocusBtn.hidden = false;
    if (state.view === 'mirrors' && state.mirrorSub === 'flow') renderFundingFlowGraph();
    else renderEntityGraph();
    inspectorEl.innerHTML = `
      <header class="ins-head">
        <div class="ins-head-top">
          <span class="ins-code">${escapeHTML(ent.id)}</span>
          <span class="ins-date">${ent.quantity_count} ${t('量', 'qty')}</span>
        </div>
        <h2 class="ins-name">${escapeHTML(ent.name)}</h2>
        <p class="ins-prose">${t('图谱参考实体（尚未建立独立路径森林），通过三表与资金/账期/交付关系与已研究公司相连。', 'Linked reference entity in Market Graph.')}</p>
      </header>
      ${
        ent.businesses?.length
          ? `<div class="ins-section"><h3>${t('业务线', 'Businesses')}</h3><div class="ins-link-list">${ent.businesses.map((b) => `<div class="ins-link-card"><div class="ins-link-head"><span>${escapeHTML(b.name)}</span></div><p class="ins-link-cond">${escapeHTML(b.unit)} ${b.payer ? `· ${escapeHTML(b.payer)}` : ''}</p></div>`).join('')}</div></div>`
          : ''
      }
    `;
  }

  function selectHub(hid) {
    hideTooltip(true);
    const hub = hubsById.get(hid);
    if (!hub) return;
    state.focus = { kind: 'hub', id: hid };
    if (clearFocusBtn) clearFocusBtn.hidden = false;
    renderEntityGraph();
    renderHubInspector(hub);
    syncHash();
  }

  function selectEdge(edge) {
    hideTooltip(true);
    renderEdgeInspector(edge);
  }

  // --- TAB 4A: COMPANY FORESTS & L0 SENSORS ATLAS + COMPARE ---
  function renderAtlas() {
    if (!atlasGrid) return;
    const forestEntries = data.companies.map((c) => ({ _kind: 'forest', item: c }));
    const sensorEntries = sensorsList.map((s) => ({ _kind: 'sensor', item: s }));
    const combined = [...forestEntries, ...sensorEntries].filter(({ _kind, item }) => {
      if (state.atlasTier === 'forest' && _kind !== 'forest') return false;
      if (state.atlasTier === 'sensor' && _kind !== 'sensor') return false;
      if (state.atlasSector !== 'all' && item.sector_group !== state.atlasSector) return false;
      const fin = _kind === 'forest' ? item.financing : item.minsky;
      if (state.atlasPosture === 'ponzi' && fin?.fcf_basis !== '庞氏') return false;
      if (state.atlasPosture === 'hedge' && !(fin?.ocf_basis === '对冲' && fin?.fcf_basis === '对冲')) return false;
      return true;
    });

    combined.sort((a, b) => {
      const ia = a.item, ib = b.item;
      if (state.atlasSort === 'as_of') return (ib.as_of || '').localeCompare(ia.as_of || '') || ia.id.localeCompare(ib.id);
      if (state.atlasSort === 'chokepoints') {
        const sa = a._kind === 'forest' ? ia.chokepoints.length + (ia.mirror_ids || []).length : (ia.mirrors_supported || []).length;
        const sb = b._kind === 'forest' ? ib.chokepoints.length + (ib.mirror_ids || []).length : (ib.mirrors_supported || []).length;
        return sb - sa || ia.id.localeCompare(ib.id);
      }
      const rank = (x) => (x._kind === 'sensor' ? 2 : x.item.kind === 'niche' ? 1 : 0);
      return rank(a) - rank(b) || ia.id.localeCompare(ib.id);
    });

    atlasGrid.innerHTML = combined
      .map(({ _kind, item }) => {
        if (_kind === 'sensor') {
          const mk = item.minsky || {};
          const trig = Boolean(item.escalation_check?.triggered);
          const topKpis = (item.sector_kpis || []).slice(0, 3);
          return `
            <article class="atlas-card is-sensor-card${trig ? ' is-sensor-esc' : ''}" data-sensor-card="${escapeHTML(item.id)}">
              <header class="ac-head">
                <div class="ac-id-wrap">
                  <strong class="ac-ticker">${escapeHTML(item.id)}</strong>
                  <span class="ac-tier-badge">L0 探针</span>
                  <span class="ac-module">${escapeHTML(item.primary_module_name)}</span>
                </div>
                <time class="ac-date">${escapeHTML(item.as_of)}</time>
              </header>
              <h3 class="ac-name">${escapeHTML(item.name)}</h3>
              <div class="ac-posture-row">
                <span class="posture-tag is-${postureClass(mk.ocf_basis)}">OCF ${escapeHTML(mk.ocf_basis || '—')}</span>
                <span class="posture-tag is-${postureClass(mk.fcf_basis)}">${t('扣 CapEx', 'FCF')} ${escapeHTML(mk.fcf_basis || '—')}</span>
                ${trig ? `<span class="posture-tag is-ponzi">${t('触发升级红线', 'Escalation')}</span>` : ''}
                ${item.temporal_leads?.length ? `<span class="posture-tag is-lead" title="${escapeHTML(item.temporal_leads[0].lead_ticker)} (${escapeHTML(item.temporal_leads[0].lead_fiscal_as_of)})">${t('领先读数', 'Lead')} +${item.temporal_leads[0].lead_days}${t('天', 'd')}</span>` : ''}
              </div>
              <div class="ac-kpi-strip">
                ${topKpis
                  .map(
                    (kp) => `<span class="ac-kpi-chip" title="${escapeHTML(kp.interpretation)}"><b>${escapeHTML(kp.name)}</b> ${escapeHTML(String(kp.value ?? ''))}${escapeHTML(kp.unit || '')}</span>`
                  )
                  .join('')}
              </div>
              <p class="ac-summary">${escapeHTML(item.admission_short)}</p>
              <footer class="ac-foot">
                <span class="ac-meta">${item.sector_kpis.length} KPI · ${(item.mirrors_supported || []).length} ${t('镜像', 'mirrors')} · ${item.facts_count} ${t('事实', 'facts')}</span>
                <div class="ac-actions">
                  <button type="button" class="ac-btn" data-open-sensor="${escapeHTML(item.id)}">${t('探针台账', 'Ledger')}</button>
                  <button type="button" class="ac-btn is-accent" data-locate-sensor="${escapeHTML(item.id)}">${t('图谱', 'Graph')}</button>
                </div>
              </footer>
            </article>
          `;
        }
        const c = item;
        const fin = c.financing;
        const compared = state.compareIds.includes(c.id);
        return `
          <article class="atlas-card${compared ? ' is-compared' : ''}" data-company-card="${escapeHTML(c.id)}">
            <header class="ac-head">
              <div class="ac-id-wrap">
                <strong class="ac-ticker">${escapeHTML(c.id)}</strong>
                <span class="ac-module">${escapeHTML(c.primary_module_name)}</span>
              </div>
              <time class="ac-date">${escapeHTML(c.as_of)}</time>
            </header>
            <h3 class="ac-name">${escapeHTML(c.name)}</h3>
            ${
              fin
                ? `<div class="ac-posture-row">
                    <span class="posture-tag is-${postureClass(fin.ocf_basis)}">OCF ${escapeHTML(fin.ocf_basis)}</span>
                    <span class="posture-tag is-${postureClass(fin.fcf_basis)}">${t('扣 CapEx', 'FCF')} ${escapeHTML(fin.fcf_basis)}</span>
                    ${c.temporal_leads?.length ? `<span class="posture-tag is-lead" title="${escapeHTML(c.temporal_leads[0].lead_ticker)} (${escapeHTML(c.temporal_leads[0].lead_fiscal_as_of)})">${t('领先读数', 'Lead')} +${c.temporal_leads[0].lead_days}${t('天', 'd')}</span>` : ''}
                  </div>`
                : `<div class="ac-posture-row"><span class="posture-tag is-hedge">${escapeHTML(c.sector_label)}</span></div>`
            }
            ${
              c.paths.length
                ? `<div class="ac-path-bar">
                    ${c.paths.map((p, i) => (p.weight ? `<span class="ac-seg seg-${i % 5}" style="width:${(p.weight * 100).toFixed(1)}%" title="${escapeHTML(p.id)} (${fmtPct(p.weight)}): ${escapeHTML(p.name)}"></span>` : '')).join('')}
                    ${c.residual > 0 ? `<span class="ac-seg seg-res" style="width:${(c.residual * 100).toFixed(1)}%" title="${t('余量', 'Residual')} (${fmtPct(c.residual)})"></span>` : ''}
                  </div>`
                : ''
            }
            <p class="ac-summary">${escapeHTML(c.present_short)}</p>
            <footer class="ac-foot">
              <span class="ac-meta">${c.paths.length} ${t('路径', 'paths')} · ${(c.mirror_ids || []).length} ${t('镜像', 'mirrors')} · ${c.chokepoints.length} ${t('卡点', 'CP')}</span>
              <div class="ac-actions">
                <button type="button" class="ac-btn${compared ? ' is-active' : ''}" data-toggle-compare="${escapeHTML(c.id)}">${compared ? t('已选', 'Picked') : t('对比', 'Diff')}</button>
                <button type="button" class="ac-btn" data-open-company="${escapeHTML(c.id)}">${t('账本', 'Ledger')}</button>
                <button type="button" class="ac-btn is-accent" data-locate-company="${escapeHTML(c.id)}">${t('图谱', 'Graph')}</button>
              </div>
            </footer>
          </article>
        `;
      })
      .join('');

    atlasGrid.querySelectorAll('[data-open-company]').forEach((b) => {
      b.addEventListener('click', () => selectCompany(b.dataset.openCompany, true));
    });
    atlasGrid.querySelectorAll('[data-open-sensor]').forEach((b) => {
      b.addEventListener('click', () => selectSensor(b.dataset.openSensor, true));
    });
    atlasGrid.querySelectorAll('[data-locate-company]').forEach((b) => {
      b.addEventListener('click', () => {
        state.view = 'atlas';
        state.atlasSub = 'network';
        state.netScope = 'focus-2hop';
        state.focus = { kind: 'company', id: b.dataset.locateCompany };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        activateView('atlas');
        renderCompanyInspector(companiesById.get(b.dataset.locateCompany));
      });
    });
    atlasGrid.querySelectorAll('[data-locate-sensor]').forEach((b) => {
      b.addEventListener('click', () => {
        state.view = 'atlas';
        state.atlasSub = 'network';
        state.netScope = 'focus-2hop';
        state.focus = { kind: 'sensor', id: b.dataset.locateSensor };
        if (clearFocusBtn) clearFocusBtn.hidden = false;
        activateView('atlas');
        renderSensorInspector(sensorsById.get(b.dataset.locateSensor));
      });
    });
    atlasGrid.querySelectorAll('[data-toggle-compare]').forEach((b) => {
      b.addEventListener('click', () => toggleCompare(b.dataset.toggleCompare));
    });

    renderCompareUI();
  }

  function toggleCompare(sym) {
    const idx = state.compareIds.indexOf(sym);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
      if (state.compareIds.length < 2) state.compareOpen = false;
    } else {
      if (state.compareIds.length >= 2) state.compareIds.shift();
      state.compareIds.push(sym);
      if (state.compareIds.length === 2) state.compareOpen = true;
    }
    if (state.view === 'atlas' && state.atlasSub === 'cards') renderAtlas();
    else renderCompareUI();
  }

  function renderCompareUI() {
    if (!compareBar || !compareInfo || !comparePanel) return;
    if (state.compareIds.length === 0) {
      compareBar.hidden = true;
      comparePanel.hidden = true;
      return;
    }
    compareBar.hidden = false;
    compareInfo.innerHTML =
      state.compareIds.length === 1
        ? `${t('已选对比对象：', 'Selected: ')}<strong>${escapeHTML(state.compareIds[0])}</strong> — ${t('再勾选 1 家公司即可横向诊断共同运行系统、共因暴露与对手镜像', 'pick 1 more company to compare co-exposure & mirrors')}`
        : `${t('正在对比：', 'Comparing: ')}<strong>${escapeHTML(state.compareIds[0])}</strong> vs <strong>${escapeHTML(state.compareIds[1])}</strong>`;

    if (openCompareBtn) openCompareBtn.hidden = state.compareIds.length < 2;

    if (!state.compareOpen || state.compareIds.length < 2) {
      comparePanel.hidden = true;
      return;
    }
    const a = companiesById.get(state.compareIds[0]);
    const b = companiesById.get(state.compareIds[1]);
    if (!a || !b) return;

    const cpA = new Set(a.chokepoints.map((x) => x.quantity));
    const sharedCp = b.chokepoints.filter((x) => cpA.has(x.quantity));
    const modA = new Set(a.exposures.map((x) => x.module));
    const sharedMods = b.exposures.filter((x) => modA.has(x.module));
    const directRel = a.relations.filter((r) => r.peer === b.entity_id);
    const meA = new Set(a.mirror_ids || []);
    const sharedME = (b.mirror_ids || []).filter((id) => meA.has(id)).map((id) => mirrorsById.get(id)).filter(Boolean);
    const sysA = new Set(a.system_ids || []);
    const sharedSys = (b.system_ids || []).filter((id) => sysA.has(id)).map((id) => systemsById.get(id)).filter(Boolean);

    const renderCol = (c) => `
      <div class="compare-col">
        <div class="ac-head"><strong>${escapeHTML(c.id)} · ${escapeHTML(c.name)}</strong><span class="ac-date">${escapeHTML(c.as_of)}</span></div>
        ${
          c.financing
            ? `<div class="ac-posture-row">
                <span class="posture-tag is-${postureClass(c.financing.ocf_basis)}">OCF ${escapeHTML(c.financing.ocf_basis)} (${escapeHTML(fmtBillion(c.financing.ocf, c.financing.unit))})</span>
                <span class="posture-tag is-${postureClass(c.financing.fcf_basis)}">${t('扣 CapEx', 'FCF')} ${escapeHTML(c.financing.fcf_basis)} (${escapeHTML(fmtBillion(c.financing.capex, c.financing.unit))})</span>
              </div>`
            : ''
        }
        <div class="ac-path-bar">
          ${c.paths.map((p, i) => (p.weight ? `<span class="ac-seg seg-${i % 5}" style="width:${(p.weight * 100).toFixed(1)}%"></span>` : '')).join('')}
        </div>
        <div class="ins-link-list">
          ${c.paths
            .slice(0, 3)
            .map((p) => `<div class="ins-link-card"><div class="ins-link-head"><span>${escapeHTML(p.id)} · ${escapeHTML(p.name)}</span><span>${fmtPct(p.weight)}</span></div></div>`)
            .join('')}
        </div>
      </div>`;

    comparePanel.hidden = false;
    comparePanel.innerHTML = `
      <div class="compare-shared">
        <strong>${t('共因暴露与会计交叉诊断（NB-M03 第一层防线校验）', 'Co-Exposure & Accounting Cross-Diagnosis')}</strong>
        <div>${t('共同运行系统', 'Shared Market Systems')}: ${
          sharedSys.length
            ? sharedSys.map((x) => `<code>${escapeHTML(x.name)}</code>`).join(' · ') + ` — ${t('须按同一共因计算组合上限', 'Count under shared co-exposure cap')}`
            : t('无直接共享系统（结构分散度较高）', 'No shared active system (higher structural diversification)')
        }</div>
        <div>${t('共同系统卡点', 'Shared Chokepoints')}: ${
          sharedCp.length ? sharedCp.map((x) => `<code>${escapeHTML(x.quantity_name)}</code>`).join(' · ') : t('无重合卡点', 'None')
        }</div>
        <div>${t('共同上游暴露模块', 'Shared Upstream Modules')}: ${
          sharedMods.length ? sharedMods.slice(0, 6).map((x) => escapeHTML(x.module_name)).join('、') : t('无', 'None')
        }</div>
        ${
          directRel.length
            ? `<div>${t('表二直接业务/资金关系', 'Direct Balance-Sheet Relation')}: ${directRel.map((r) => `${escapeHTML(r.type)}（${escapeHTML(r.mechanism)}）`).join('；')}</div>`
            : ''
        }
        ${
          sharedME.length
            ? `<div>${t('共同对手镜像账本', 'Shared Counterparty Mirrors')}: ${sharedME.map((x) => `<code>${escapeHTML(x.title)}</code>`).join(' · ')}</div>`
            : ''
        }
      </div>
      <div class="compare-grid">${renderCol(a)}${renderCol(b)}</div>
    `;
  }

  openCompareBtn?.addEventListener('click', () => {
    state.compareOpen = !state.compareOpen;
    renderCompareUI();
  });

  clearCompareBtn?.addEventListener('click', () => {
    state.compareIds = [];
    state.compareOpen = false;
    renderAtlas();
  });

  // --- 4-TAB VIEW SWITCHER ---
  function renderActiveView() {
    hideTooltip();
    const isSystems = state.view === 'systems';
    const isMirrors = state.view === 'mirrors';
    const isAudit = state.view === 'audit';
    const isAtlas = state.view === 'atlas';

    const showSysTable = isSystems && state.sysSub === 'table';
    const showSysGraph = isSystems && state.sysSub === 'graph';
    const showAtlasCards = isAtlas && state.atlasSub === 'cards';
    const showMirrorBoard = isMirrors && (state.mirrorSub === 'ledger' || state.mirrorSub === 'consolidations');
    const showIdentBoard = isAudit && state.auditSub === 'identities';
    const showBoard = showMirrorBoard || showIdentBoard;
    const showWorkbench = !showAtlasCards && !showBoard;
    const showLoopsRail = isAudit && (state.auditSub === 'loops' || state.auditSub === 'chokepoints');
    const showStmtFilter = (isAudit && state.auditSub === 'modules') || (isAtlas && state.atlasSub === 'network');

    if (sysGaugesStrip) sysGaugesStrip.hidden = !isSystems;
    if (atlasSection) atlasSection.hidden = !showAtlasCards;
    if (checksBoard) checksBoard.hidden = !showBoard;
    if (mirrorFiltersWrap) mirrorFiltersWrap.hidden = !(isMirrors && state.mirrorSub === 'ledger');
    if (workbench) workbench.hidden = !showWorkbench;
    if (toolbarWrap) toolbarWrap.hidden = false;

    if (sysSubmodeWrap) sysSubmodeWrap.hidden = !isSystems;
    if (sysFiltersWrap) sysFiltersWrap.hidden = !isSystems;
    if (sysTableHost) sysTableHost.hidden = !showSysTable;
    if (svgHost) svgHost.hidden = showSysTable;
    if (mirrorSubmodeWrap) mirrorSubmodeWrap.hidden = !isMirrors;
    if (channelFiltersWrap) channelFiltersWrap.hidden = !(isMirrors && state.mirrorSub === 'flow');
    if (auditSubmodeWrap) auditSubmodeWrap.hidden = !isAudit;
    if (stmtFiltersWrap) stmtFiltersWrap.hidden = !showStmtFilter;
    if (atlasSubmodeWrap) atlasSubmodeWrap.hidden = !isAtlas;
    if (netControlsWrap) netControlsWrap.hidden = !(isAtlas && state.atlasSub === 'network');
    if (netScopeSel && netScopeSel.value !== state.netScope) netScopeSel.value = state.netScope;
    if (canvasControlsWrap) canvasControlsWrap.hidden = !showWorkbench || showSysTable;
    if (loopsListEl) loopsListEl.hidden = !showLoopsRail;
    if (legendEl) {
      legendEl.hidden = !(showSysGraph || showStmtFilter);
      if (showSysGraph) {
        legendEl.innerHTML = `
          <span class="leg-item is-sys-reinforce"><span class="leg-line"></span>${t('+ 强化', '+ Reinforce')}</span>
          <span class="leg-item is-sys-balance"><span class="leg-line"></span>${t('⊣ 制衡', '⊣ Balance')}</span>
          <span class="leg-item is-sys-uncoupled"><span class="leg-line"></span>${t('⚡ 未传导/潜伏', '⚡ Latent')}</span>
          <span class="leg-item is-sys-oneway"><span class="leg-line"></span>${t('→ 单向冲击', '→ Shock')}</span>
          <span class="leg-hint">${t('悬停聚焦 · 点击看对冲门槛', 'Hover to focus · Click to inspect')}</span>
        `;
      } else if (showStmtFilter) {
        legendEl.innerHTML = `
          <span class="leg-item is-income"><i></i>${t('利润表传导', 'Income')}</span>
          <span class="leg-item is-balance"><i></i>${t('资产负债关系', 'Balance')}</span>
          <span class="leg-item is-cashflow"><i></i>${t('现金流融资', 'Cash Flow')}</span>
          ${isAtlas && state.atlasSub === 'network' ? `<span class="leg-item is-sensor"><i></i>${t('L0 会计探针', 'L0 Sensor')}</span>` : ''}
          <span class="leg-item is-hub"><i></i>${t('市场枢纽量', 'Hub')}</span>
        `;
      }
    }

    // Sync active pill states
    sysSubmodeWrap?.querySelectorAll('[data-ssub]').forEach((b) => {
      const on = b.dataset.ssub === state.sysSub;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    sysFiltersWrap?.querySelectorAll('[data-sc-kind]').forEach((b) => {
      const on = b.dataset.scKind === state.sysKind;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    mirrorSubmodeWrap?.querySelectorAll('[data-msub]').forEach((b) => {
      const on = b.dataset.msub === state.mirrorSub;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    mirrorFiltersWrap?.querySelectorAll('[data-mismatch]').forEach((b) => {
      const on = b.dataset.mismatch === state.mirrorMismatch;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    channelFiltersWrap?.querySelectorAll('[data-channel]').forEach((b) => {
      const on = b.dataset.channel === state.fundingChannel;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    auditSubmodeWrap?.querySelectorAll('[data-asub]').forEach((b) => {
      const on = b.dataset.asub === state.auditSub;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    stmtFiltersWrap?.querySelectorAll('[data-stmt]').forEach((b) => {
      const on = b.dataset.stmt === state.stmt;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    atlasSubmodeWrap?.querySelectorAll('[data-esub]').forEach((b) => {
      const on = b.dataset.esub === state.atlasSub;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    if (showAtlasCards) { renderAtlas(); return; }
    if (isMirrors && state.mirrorSub === 'ledger') { renderMirrorLedgerBoard(); return; }
    if (isMirrors && state.mirrorSub === 'consolidations') { renderConsolidationsBoard(); return; }
    if (showIdentBoard) { renderIdentitiesBoard(); return; }

    if (isSystems) {
      if (state.sysSub === 'table') renderSystemsTable();
      else renderSystemsGraph();
    } else if (isMirrors && state.mirrorSub === 'flow') renderFundingFlowGraph();
    else if (isAudit && state.auditSub === 'modules') renderModuleGraph();
    else if (showLoopsRail) renderLoopsAndChokepoints();
    else if (isAtlas && state.atlasSub === 'network') renderEntityGraph();
  }

  function activateView(view, instant = false) {
    hideTooltip();
    state.view = view;
    syncTabUI(instant);
    renderActiveView();
    const isGraphOpen =
      view === 'systems' ||
      (view === 'mirrors' && state.mirrorSub === 'flow') ||
      (view === 'audit' && state.auditSub === 'modules') ||
      (view === 'atlas' && state.atlasSub === 'network');
    if (isGraphOpen) {
      if (state.focus?.kind === 'system' && view === 'systems') renderSystemInspector(systemsById.get(state.focus.id));
      else if (state.focus?.kind === 'coupling' && view === 'systems') renderCouplingInspector(couplingsById.get(state.focus.id));
      else if (state.focus?.kind === 'company' && view !== 'systems') renderCompanyInspector(companiesById.get(state.focus.id));
      else if (state.focus?.kind === 'sensor' && view !== 'systems') renderSensorInspector(sensorsById.get(state.focus.id));
      else if (state.focus?.kind === 'module' && view === 'audit' && state.auditSub === 'modules') renderModuleInspector(modulesById.get(state.focus.id));
      else renderEmptyInspector();
    }
    syncHash();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateView(tab.dataset.view, false));
    tab.addEventListener('keydown', (event) => {
      let next = -1;
      if (event.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      if (next >= 0) {
        event.preventDefault();
        tabs[next].focus();
        activateView(tabs[next].dataset.view, false);
      }
    });
  });

  // Toolbar event bindings
  sysSubmodeWrap?.querySelectorAll('[data-ssub]').forEach((btn) => {
    btn.addEventListener('click', () => { state.sysSub = btn.dataset.ssub; renderActiveView(); syncHash(); });
  });
  sysFiltersWrap?.querySelectorAll('[data-sc-kind]').forEach((btn) => {
    btn.addEventListener('click', () => { state.sysKind = btn.dataset.scKind; renderActiveView(); syncHash(); });
  });
  mirrorSubmodeWrap?.querySelectorAll('[data-msub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mirrorSub = btn.dataset.msub;
      renderActiveView();
      if (state.mirrorSub === 'flow' && !state.focus) renderEmptyInspector();
      syncHash();
    });
  });
  mirrorFiltersWrap?.querySelectorAll('[data-mismatch]').forEach((btn) => {
    btn.addEventListener('click', () => { state.mirrorMismatch = btn.dataset.mismatch; renderActiveView(); syncHash(); });
  });
  channelFiltersWrap?.querySelectorAll('[data-channel]').forEach((btn) => {
    btn.addEventListener('click', () => { state.fundingChannel = btn.dataset.channel; renderActiveView(); syncHash(); });
  });
  auditSubmodeWrap?.querySelectorAll('[data-asub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.auditSub = btn.dataset.asub;
      renderActiveView();
      if (state.auditSub === 'modules' && !state.focus) renderEmptyInspector();
      syncHash();
    });
  });
  stmtFiltersWrap?.querySelectorAll('[data-stmt]').forEach((btn) => {
    btn.addEventListener('click', () => { state.stmt = btn.dataset.stmt; renderActiveView(); syncHash(); });
  });
  atlasSubmodeWrap?.querySelectorAll('[data-esub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.atlasSub = btn.dataset.esub;
      renderActiveView();
      if (state.atlasSub === 'network') {
        if (state.focus?.kind === 'company') renderCompanyInspector(companiesById.get(state.focus.id));
        else if (state.focus?.kind === 'sensor') renderSensorInspector(sensorsById.get(state.focus.id));
        else renderEmptyInspector();
      }
      syncHash();
    });
  });

  netScopeSel?.addEventListener('change', () => {
    state.netScope = netScopeSel.value;
    renderActiveView();
    syncHash();
  });

  // Atlas filters
  atlasTierBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.atlasTier = btn.dataset.tier;
      atlasTierBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderAtlas();
      syncHash();
    });
  });
  atlasSectorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.atlasSector = btn.dataset.sector;
      atlasSectorBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderAtlas();
    });
  });

  atlasPostureBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.atlasPosture = btn.dataset.posture;
      atlasPostureBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderAtlas();
    });
  });

  atlasSortSel?.addEventListener('change', () => {
    state.atlasSort = atlasSortSel.value;
    renderAtlas();
  });

  // --- QUICK JUMP AUTOCOMPLETE ---
  const jumpIndex = [
    ...systemsList.map((sy) => ({
      kind: 'system',
      id: sy.id,
      label: `${sy.name} (${sy.boundary_counts?.crossed ?? 0} ${t('越界', 'hit')})`,
      badge: t('运行系统', 'System'),
      hay: `${sy.id} ${sy.name} ${sy.regime_summary} ${(sy.entities || []).join(' ')} 对冲 强化 制衡`.toLowerCase(),
    })),
    ...(data.mirror_entries || []).map((me) => ({
      kind: 'mirror',
      id: me.id,
      label: me.title,
      badge: `${t('镜像', 'Mirror')} · ${me.mismatch_kind}`,
      hay: `${me.id} ${me.title} ${me.mismatch_kind} ${me.channel} ${(me.entities || []).join(' ')} ${me.elimination_or_plug}`.toLowerCase(),
    })),
    ...(data.consolidations || []).map((cs) => ({
      kind: 'consolidation',
      id: cs.id,
      label: cs.name,
      badge: t('生态合并', 'Consolidation'),
      hay: `${cs.id} ${cs.name} ${cs.scope} ${(cs.entities || []).join(' ')} 合并 抵销`.toLowerCase(),
    })),
    ...data.companies.map((c) => ({
      kind: 'company',
      id: c.id,
      label: `${c.id} · ${c.name}`,
      badge: c.financing?.fcf_basis === '庞氏' ? t('核心森林 · 扣CapEx庞氏', 'Forest · FCF Ponzi') : t('核心森林', 'Core Forest'),
      hay: `${c.id} ${c.name} ${c.primary_module_name} ${c.sector_label} ${c.present_short}`.toLowerCase(),
    })),
    ...sensorsList.map((sn) => ({
      kind: 'sensor',
      id: sn.id,
      label: `${sn.id} · ${sn.name}`,
      badge: sn.escalation_check?.triggered ? t('L0 探针 · 红线触发', 'L0 Sensor · Triggered') : t('L0 会计探针', 'L0 Sensor'),
      hay: `${sn.id} ${sn.name} ${sn.primary_module_name} ${sn.sector_label} ${sn.admission_reason} ${(sn.sector_kpis || []).map((k) => k.name).join(' ')} 探针 sensor pik`.toLowerCase(),
    })),
    ...data.modules.map((m) => ({
      kind: 'module',
      id: m.id,
      label: `${m.name} (${m.id})`,
      badge: stmtLabel(m.statement, zh),
      hay: `${m.id} ${m.name} ${m.scope}`.toLowerCase(),
    })),
    ...data.chokepoints.map((cp) => ({
      kind: 'chokepoint',
      id: cp.quantity,
      label: `${cp.name} (${cp.company_count} ${t('家暴露', 'exposed')})`,
      badge: t('系统卡点', 'Chokepoint'),
      hay: `${cp.quantity} ${cp.name} ${cp.module_name}`.toLowerCase(),
    })),
    ...data.loops.map((lp) => ({
      kind: 'loop',
      id: lp.id,
      label: `${lp.id} · ${lp.title}`,
      badge: `${lp.kind}回路`,
      hay: `${lp.id} ${lp.title} ${lp.kind} ${lp.module_names.join(' ')}`.toLowerCase(),
    })),
  ];

  function triggerJumpItem(item) {
    if (!item) return;
    if (jumpInput) jumpInput.value = '';
    if (jumpList) jumpList.hidden = true;
    if (item.kind === 'system') {
      state.view = 'systems';
      state.sysSub = 'graph';
      state.focus = { kind: 'system', id: item.id };
      if (clearFocusBtn) clearFocusBtn.hidden = false;
      activateView('systems');
      renderSystemInspector(systemsById.get(item.id));
    } else if (item.kind === 'mirror') {
      state.view = 'mirrors';
      state.mirrorSub = 'ledger';
      state.mirrorMismatch = 'all';
      state.selectedMirrorId = item.id;
      activateView('mirrors');
    } else if (item.kind === 'consolidation') {
      state.view = 'mirrors';
      state.mirrorSub = 'consolidations';
      state.selectedConsId = item.id;
      activateView('mirrors');
    } else if (item.kind === 'company') {
      selectCompany(item.id, true);
    } else if (item.kind === 'sensor') {
      selectSensor(item.id, true);
    } else if (item.kind === 'module') {
      selectModule(item.id);
    } else if (item.kind === 'chokepoint') {
      state.view = 'audit';
      state.auditSub = 'chokepoints';
      state.selectedChokepointId = item.id;
      activateView('audit');
    } else if (item.kind === 'loop') {
      state.view = 'audit';
      state.auditSub = 'loops';
      state.selectedLoopId = item.id;
      activateView('audit');
    }
  }

  let jumpActiveIdx = 0;
  let currentMatches = [];

  jumpInput?.addEventListener('input', () => {
    const q = jumpInput.value.trim().toLowerCase();
    if (!q) {
      jumpList.hidden = true;
      currentMatches = [];
      return;
    }
    currentMatches = jumpIndex.filter((it) => it.hay.includes(q)).slice(0, 9);
    jumpActiveIdx = 0;
    if (!currentMatches.length) {
      jumpList.hidden = false;
      jumpList.innerHTML = `<div class="forest-jump-item" style="color:var(--f-muted);cursor:default">${t('未找到匹配项', 'No matches')}</div>`;
      return;
    }
    jumpList.hidden = false;
    jumpList.innerHTML = currentMatches
      .map(
        (it, idx) => `
      <button type="button" class="forest-jump-item${idx === 0 ? ' is-active' : ''}" data-jump-idx="${idx}" role="option">
        <span>${escapeHTML(it.label)}</span>
        <span class="forest-jump-badge">${escapeHTML(it.badge)}</span>
      </button>`
      )
      .join('');
    jumpList.querySelectorAll('[data-jump-idx]').forEach((b) => {
      b.addEventListener('click', () => triggerJumpItem(currentMatches[Number(b.dataset.jumpIdx)]));
    });
  });

  jumpInput?.addEventListener('keydown', (event) => {
    if (!currentMatches.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      jumpActiveIdx = (jumpActiveIdx + 1) % currentMatches.length;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      jumpActiveIdx = (jumpActiveIdx - 1 + currentMatches.length) % currentMatches.length;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      triggerJumpItem(currentMatches[jumpActiveIdx]);
      return;
    } else if (event.key === 'Escape') {
      jumpList.hidden = true;
      return;
    } else return;
    jumpList.querySelectorAll('[data-jump-idx]').forEach((b, i) => b.classList.toggle('is-active', i === jumpActiveIdx));
  });

  document.addEventListener('click', (event) => {
    if (jumpList && !jumpList.hidden && !event.target.closest('.forest-quick-jump')) {
      jumpList.hidden = true;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && !drawer.hidden) closeDrawer();
  });

  window.addEventListener('hashchange', () => {
    applyHash(false);
    activateView(state.view, true);
  });

  // Boot!
  applyHash(true);
  activateView(state.view, true);
  if (state.focus) {
    if (clearFocusBtn) clearFocusBtn.hidden = false;
  }
}
