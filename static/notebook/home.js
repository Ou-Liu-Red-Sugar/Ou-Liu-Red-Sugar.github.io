// Homepage tactile interactions: sliding segmented controls,
// one-click email copy, reading position, and topic graph preview.
// (Global scroll-reactive .masthead.is-scrolled is handled in site.js.)
const zh = document.documentElement.lang.startsWith("zh");

// Recent finds and their links are served as HTML. Load the interactive
// tree once, on demand, preserving input entered while the files arrive.
const field = document.querySelector('[data-tree][data-preview]');
if (field) {
  const input = field.querySelector('[data-lookup]');
  const filters = [...field.querySelectorAll('button[data-kind]')];
  const controller = new AbortController();
  const options = { signal: controller.signal };
  async function activate(kind) {
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button.dataset.kind === kind));
    }
    if (field.hasAttribute('aria-busy')) return;
    field.setAttribute('aria-busy', 'true');
    try {
      const tree = await import(field.dataset.renderer);
      await tree.loadTree();
      controller.abort();
    } catch {
      // Keep the static links accessible if the interactive preview fails.
      field.removeAttribute('data-cover');
      field.dataset.error = 'true';
    } finally {
      field.removeAttribute('aria-busy');
    }
  }
  for (const button of filters) button.addEventListener('click', () => {
    input.value = '';
    activate(button.dataset.kind);
  }, options);
  input.addEventListener('input', () => activate(''), options);
}

// The engraving remains the first view. Open a larger, rotatable drawing
// only when someone follows the caption. The link works without JavaScript.
const plate = document.querySelector("[data-plates]");
if (plate) {
  const prints = [...plate.querySelectorAll("[data-plate-name]")];
  const caption = plate.querySelector("[data-read-plate]");
  const title = plate.querySelector("[data-plate-title]");
  const error = plate.querySelector("[data-plate-error]");
  const reader = document.querySelector("[data-knot-reader]");
  const still = reader.querySelector("[data-still]");
  const nextButton = reader.querySelector("[data-next-knot]");
  let current = 0;
  let wanted = 0;
  let version = 0;
  let model;
  let loading;

  function describe() {
    const image = prints[current];
    const info = image.dataset;
    reader.querySelector("#knot-name").textContent = info.plateName;
    reader.querySelector("#knot-text").textContent = info.description;
    reader.querySelector("[data-knot-reference]").href = info.source;
    still.src = image.src;
    still.alt = info.plateName;
    reader.querySelector("[data-reader-error]").hidden = true;
    if (model) model(info);
  }
  if (typeof reader.showModal === "function") {
    caption.setAttribute("aria-haspopup", "dialog");
    caption.title = zh ? "转动图形，看看绳子怎样交叉" : "Turn the figure to see how the strands cross";
    caption.addEventListener("click", async event => {
      if (event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
      event.preventDefault();
      describe();
      reader.showModal();
      reader.scrollTop = 0;
      if (model) return;
      try {
        loading ??= import(reader.dataset.renderer).then(m => m.setupKnot(reader));
        model = await loading;
        if (reader.open) model(prints[current].dataset);
      } catch {
        loading = null;
        // A static engraving, its caption and the reference still work offline.
      }
    });
    reader.addEventListener("click", event => {
      if (event.target === reader) reader.close();
    });
  }

  async function turn(step) {
    const id = ++version;
    wanted = (wanted + step + prints.length) % prints.length;
    const next = prints[wanted];
    plate.setAttribute("data-busy", "");
    reader.setAttribute("aria-busy", "true");
    error.hidden = true;
    reader.querySelector("[data-reader-error]").hidden = true;
    try {
      if (!next.hasAttribute("src")) next.src = next.dataset.src;
      await next.decode();
    } catch {
      if (version !== id) return;
      wanted = current;
      if (next.dataset.src) next.removeAttribute("src");
      (reader.open ? reader.querySelector("[data-reader-error]") : error).hidden = false;
      return;
    } finally {
      if (version === id) {
        plate.removeAttribute("data-busy");
        reader.removeAttribute("aria-busy");
      }
    }
    if (version !== id) return;
    prints[current].hidden = true;
    next.hidden = false;
    current = wanted;
    title.textContent = next.dataset.plateName;
    caption.href = next.dataset.source;
    plate.querySelector(".plate-number").textContent = "Fig. " + (current + 1);
    if (reader.open) describe();
  }

  nextButton.addEventListener("click", () => turn(1));
  for (const button of plate.querySelectorAll("[data-turn]")) {
    button.hidden = false;
    button.addEventListener("click", () => turn(Number(button.dataset.turn)));
  }
  plate.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    turn(event.key === "ArrowRight" ? 1 : -1);
  });
}

// Helper: bind sliding thumb + keyboard navigation to any .home-tabs group
// Supports both ARIA tablists ([role="tab"] + aria-selected) and segmented filter groups (button + aria-pressed).
function bindSegmentedTabs(tablist, onSelect) {
  const isTablist = tablist.getAttribute("role") === "tablist";
  const tabs = [...tablist.querySelectorAll(isTablist ? '[role="tab"]' : "button")];
  const stateAttr = isTablist ? "aria-selected" : "aria-pressed";
  const thumb = tablist.querySelector(".home-tab-thumb");
  if (!tabs.length) return null;

  const moveThumb = (tab, instant = false) => {
    if (!thumb || !tab) return;
    const listRect = tablist.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const borderLeft = parseFloat(getComputedStyle(tablist).borderLeftWidth) || 0;
    const left = tabRect.left - listRect.left - borderLeft + tablist.scrollLeft;
    if (instant) tablist.classList.add("is-instant");
    thumb.style.width = `${tabRect.width}px`;
    thumb.style.transform = `translateX(${left}px)`;
    tablist.classList.add("is-ready");
    if (instant) {
      requestAnimationFrame(() => tablist.classList.remove("is-instant"));
    }
  };

  const activate = (tab, moveFocus = false, instant = false) => {
    if (!tab) return;
    for (const item of tabs) {
      const active = item === tab;
      item.setAttribute(stateAttr, String(active));
      if (isTablist) item.tabIndex = active ? 0 : -1;
    }
    moveThumb(tab, instant);
    if (!instant && tablist.scrollWidth > tablist.clientWidth + 2) {
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    onSelect(tab);
    if (moveFocus) tab.focus({ preventScroll: true });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab, false, false));
    if (isTablist) {
      tab.addEventListener("keydown", (event) => {
        let next = -1;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next >= 0) {
          event.preventDefault();
          activate(tabs[next], true, false);
        }
      });
    }
  });

  const syncCurrent = () => {
    const active = tabs.find((t) => t.getAttribute(stateAttr) === "true") || tabs[0];
    moveThumb(active, true);
  };

  syncCurrent();
  document.fonts?.ready?.then(syncCurrent);
  if (window.ResizeObserver) {
    new ResizeObserver(() => requestAnimationFrame(syncCurrent)).observe(tablist);
  } else {
    window.addEventListener("resize", syncCurrent);
  }
  return { tabs, activate };
}

// 2. Investment Notebook view tabs (7 Volumes / Topic Graph / Recent / Start here)
for (const section of document.querySelectorAll("[data-home-tabs]")) {
  const tablist = section.querySelector(".home-tabs");
  const panels = [...section.querySelectorAll("[data-home-panel]")];
  if (!tablist || !panels.length) continue;

  const ctrl = bindSegmentedTabs(tablist, (tab) => {
    const target = tab.dataset.homeTab;
    for (const panel of panels) {
      const show = panel.dataset.homePanel === target;
      if (show) {
        panel.hidden = false;
      } else {
        panel.setAttribute("hidden", "until-found");
      }
      panel.classList.remove("is-entering");
      if (show) {
        void panel.offsetWidth;
        panel.classList.add("is-entering");
      }
    }
    section.dispatchEvent(new CustomEvent("home:tab-change", { detail: { target } }));
  });

  // Sync browser Find-in-Page matches inside hidden="until-found" homepage tab panels.
  if (ctrl) {
    panels.forEach((panel) => {
      panel.addEventListener("beforematch", () => {
        const matchTab = ctrl.tabs.find((t) => t.dataset.homeTab === panel.dataset.homePanel);
        if (matchTab) ctrl.activate(matchTab, false, true);
      });
    });
  }
}

// One-click email copy micro-interaction
for (const btn of document.querySelectorAll("[data-copy-email]")) {
  const label = btn.querySelector(".home-copy-label");
  let timer = 0;

  btn.addEventListener("click", async () => {
    const email = btn.dataset.copyEmail;
    if (!email) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const helper = document.createElement("textarea");
      helper.value = email;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.append(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      helper.remove();
    }
    if (!copied) return;
    btn.classList.add("is-copied");
    if (label) label.textContent = zh ? "已复制" : "Copied";
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      btn.classList.remove("is-copied");
      if (label) label.textContent = "";
    }, 1800);
  });
}

// Replace the notebook shortcut with the saved reading position.
const resumeLink = document.querySelector(".home-ledger-desk [data-continue-reading]");
const deskNext = document.querySelector(".home-ledger-desk [data-desk-next]");
if (resumeLink && deskNext) {
  const syncDeskFooter = () => {
    deskNext.hidden = !resumeLink.hidden;
  };
  syncDeskFooter();
  new MutationObserver(syncDeskFooter).observe(resumeLink, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
}

// 6. Interactive Topic Graph preview inside Homepage Notebook Band
const homeGraph = document.querySelector("[data-home-graph]");
if (homeGraph) {
  let gData = null;
  try {
    gData = JSON.parse(homeGraph.querySelector("[data-home-graph-data]")?.textContent || "null");
  } catch {
    gData = null;
  }
  if (gData?.nodes?.length) {
    const canvas = homeGraph.querySelector("[data-hg-canvas]");
    const svg = homeGraph.querySelector("[data-hg-svg]");
    const card = homeGraph.querySelector("[data-hg-card]");
    const nodeBtns = [...homeGraph.querySelectorAll("[data-hg-node]")];
    const nodesById = new Map(gData.nodes.map((n) => [n.id, n]));
    const btnById = new Map(nodeBtns.map((b) => [b.dataset.hgNode, b]));
    const edges = gData.edges || [];
    const entries = gData.entries || [];
    const ns = "http://www.w3.org/2000/svg";
    let activeId = nodesById.has(gData.default_node) ? gData.default_node : gData.nodes[0].id;

    const svgEl = (tag, attrs) => {
      const node = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      return node;
    };

    const drawEdges = (focusId = activeId) => {
      if (!canvas || !svg || canvas.offsetParent === null) return;
      const box = canvas.getBoundingClientRect();
      if (box.width < 120) return;
      svg.setAttribute("viewBox", `0 0 ${Math.ceil(box.width)} ${Math.ceil(box.height)}`);
      svg.replaceChildren();

      const relatedEdges = edges.filter((e) => e.from === focusId || e.to === focusId);
      const neighborIds = new Set([focusId, ...relatedEdges.flatMap((e) => [e.from, e.to])]);
      const drawnKeys = new Set();

      // Draw subtle main spine + crisp highlighted incident edges
      const toDraw = [...edges.filter((e) => e.kind === "main"), ...relatedEdges];
      for (const edge of toDraw) {
        const key = `${edge.from}->${edge.to}`;
        if (drawnKeys.has(key)) continue;
        drawnKeys.add(key);
        const aBtn = btnById.get(edge.from);
        const bBtn = btnById.get(edge.to);
        if (!aBtn || !bBtn) continue;
        const ar = aBtn.getBoundingClientRect();
        const br = bBtn.getBoundingClientRect();
        const ax = ar.left - box.left + ar.width / 2;
        const ay = ar.top - box.top + ar.height / 2;
        const bx = br.left - box.left + br.width / 2;
        const by = br.top - box.top + br.height / 2;
        const dx = bx - ax;
        const dy = by - ay;
        const dist = Math.hypot(dx, dy) || 1;
        const bend = Math.min(26, dist * 0.14);
        const cx = (ax + bx) / 2 - (dy / dist) * bend;
        const cy = (ay + by) / 2 + (dx / dist) * bend;
        const isOut = edge.from === focusId;
        const isIn = edge.to === focusId;
        let cls = "home-graph-edge";
        if (isOut) cls += " is-out";
        else if (isIn) cls += " is-in";
        else if (edge.kind === "main") cls += " is-main is-dim";
        svg.append(svgEl("path", { class: cls, d: `M${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}` }));
      }

      for (const btn of nodeBtns) {
        const nid = btn.dataset.hgNode;
        btn.classList.toggle("is-neighbor", nid !== focusId && neighborIds.has(nid));
        btn.classList.toggle("is-dim", !neighborIds.has(nid));
      }
    };

    const renderCard = (id) => {
      const node = nodesById.get(id);
      if (!node || !card) return;
      const items = entries.filter((e) => e.node === id);
      const ready = items.filter((e) => e.status === "available");
      const codeEl = card.querySelector("[data-hg-code]");
      const statEl = card.querySelector("[data-hg-stat]");
      const titleEl = card.querySelector("[data-hg-title]");
      const descEl = card.querySelector("[data-hg-desc]");
      const listEl = card.querySelector("[data-hg-entries]");
      const nbEl = card.querySelector("[data-hg-neighbors]");
      const openEl = card.querySelector("[data-hg-open]");

      if (codeEl) codeEl.textContent = zh ? `节点 ${node.id}` : `Node ${node.id}`;
      if (statEl) statEl.textContent = zh ? `${ready.length} / ${items.length} 篇可读` : `${ready.length} / ${items.length} ready`;
      if (titleEl) titleEl.textContent = node.title;
      if (descEl) descEl.textContent = node.description;
      if (openEl) openEl.href = `/zh/notebook/#topic-${encodeURIComponent(node.id)}`;

      if (listEl) {
        listEl.replaceChildren();
        for (const item of ready.slice(0, 4)) {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = item.url;
          a.append(document.createTextNode(item.title + " "));
          const arrow = document.createElement("span");
          arrow.className = "home-arrow";
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "↗";
          a.append(arrow);
          li.append(a);
          listEl.append(li);
        }
        const remaining = items.length - ready.length;
        if (!ready.length) {
          const li = document.createElement("li");
          li.className = "hg-entry-muted";
          li.textContent = zh ? `共 ${items.length} 篇规划中，将沿主线陆续更新` : `${items.length} planned entries`;
          listEl.append(li);
        } else if (remaining > 0) {
          const li = document.createElement("li");
          li.className = "hg-entry-muted";
          li.textContent = zh ? `另有 ${remaining} 篇规划中` : `+ ${remaining} planned`;
          listEl.append(li);
        }
      }

      if (nbEl) {
        nbEl.replaceChildren();
        const related = edges.filter((e) => e.from === id || e.to === id);
        const seen = new Set();
        for (const e of related) {
          const otherId = e.from === id ? e.to : e.from;
          if (seen.has(otherId) || !nodesById.has(otherId)) continue;
          seen.add(otherId);
          if (seen.size > 5) break;
          const other = nodesById.get(otherId);
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "hg-neighbor-chip";
          chip.textContent = `${e.from === id ? "→" : "←"} ${other.id}·${other.short}`;
          chip.title = e.label;
          chip.addEventListener("click", () => selectHomeNode(otherId));
          nbEl.append(chip);
        }
      }
      window.__nbEnhanceReferences?.(card);
    };

    const selectHomeNode = (id) => {
      if (!nodesById.has(id)) return;
      activeId = id;
      for (const btn of nodeBtns) {
        btn.setAttribute("aria-pressed", String(btn.dataset.hgNode === id));
      }
      renderCard(id);
      drawEdges(id);
    };

    nodeBtns.forEach((btn) => {
      btn.addEventListener("click", () => selectHomeNode(btn.dataset.hgNode));
      btn.addEventListener("pointerenter", () => drawEdges(btn.dataset.hgNode));
      btn.addEventListener("pointerleave", () => drawEdges(activeId));
    });

    const parentBand = homeGraph.closest("[data-home-tabs]");
    parentBand?.addEventListener("home:tab-change", (event) => {
      if (event.detail?.target === "graph") {
        requestAnimationFrame(() => drawEdges(activeId));
      }
    });
    if (window.ResizeObserver && canvas) {
      new ResizeObserver(() => requestAnimationFrame(() => drawEdges(activeId))).observe(canvas);
    }
    selectHomeNode(activeId);
  }
}
