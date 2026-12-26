// A Wiki entry can take the reader back to a specific passage or company.
// Keep only reading controls. An external address is never a return target.
const WIKI_RETURN_KEY = "wiki.return";
const controls = {
  fieldnotes: ["status", "topic", "q", "sort", "rank", "fy", "mark", "mode"],
  notes: ["route", "stop", "proof", "view", "node", "test", "diagram", "break", "term"],
};

export function readingURL(value) {
  if (!value || value.length > 2048 ||
      !/^\/(zh|en)\/(fieldnotes|notes|notebook|accounting)\/(?:[\w-]+\/)*(?:\?[^#]*)?#[\w-]+$/.test(value)) return null;
  const url = new URL(value, location.origin);
  const collection = url.pathname.split("/")[2];
  const params = new URLSearchParams(url.search);
  url.search = "";
  for (const key of controls[collection] || []) {
    const v = params.get(key);
    if (v && v.length <= 300) url.searchParams.set(key, v);
  }
  return url;
}

export function clearReadingReturn() {
  try { sessionStorage.removeItem(WIKI_RETURN_KEY); } catch {}
}

export function saveReadingReturn(state) {
  try {
    if (state) sessionStorage.setItem(WIKI_RETURN_KEY, JSON.stringify(state));
    else sessionStorage.removeItem(WIKI_RETURN_KEY);
  } catch {}
}

export function loadReadingReturn() {
  try {
    const raw = sessionStorage.getItem(WIKI_RETURN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.kind === "from") {
      const url = readingURL(parsed.url);
      return url ? { kind: "from", url: url.pathname + url.search + url.hash } : null;
    }
    if (parsed?.kind === "read" && /^G[A-Z0-9]{3}$/.test(parsed.tag || "")) {
      return { kind: "read", tag: parsed.tag, params: String(parsed.params || "") };
    }
  } catch {}
  return null;
}

// The register, the tree and the book can change state without a page load.
// Refresh before the existing reference popover or a modified click reads href.
function updateSource(link) {
  const url = new URL(location.href);
  url.hash = link.dataset.at;
  const record = link.closest("[data-fn-row]");
  if (record) {
    const year = record.querySelector(".fn-calc:not([hidden])")?.dataset.fy;
    if (year) url.searchParams.set("fy", year);
    else url.searchParams.delete("fy");
  }
  const filter = document.querySelector("[data-term-filter]");
  if (filter) url.searchParams.set("term", filter.value.trim());
  const from = readingURL(url.pathname + url.search + url.hash);
  if (from) link.search = new URLSearchParams({from: from.pathname + from.search + from.hash});
}

function refresh(event) {
  const link = event.target.closest?.("a[data-lookup-slug][data-at]");
  if (link) updateSource(link);
}

if (typeof document !== "undefined" && document.querySelector("[data-wiki-lookup], [data-wiki-code], .wk-gloss-link")) {
  for (const type of ["mouseover", "focusin", "pointerdown", "click", "contextmenu"]) {
    document.addEventListener(type, refresh, true);
  }
}

// Use the same links for Ctrl+K, even halfway through a long chapter. A
// register with several expanded records follows only the selected company.
export function readingTerms() {
  const terms = new Map();
  for (const a of document.querySelectorAll("[data-wiki-lookup] a[data-lookup-slug]")) {
    const row = a.closest("[data-fn-row]");
    if (row && (row.hidden || "#" + row.id !== location.hash)) continue;
    updateSource(a);
    const section = document.getElementById(a.dataset.at);
    const top = section?.getBoundingClientRect().top ?? 0;
    terms.set(a.dataset.lookupSlug, {
      search:a.search, distance:Math.abs(top - innerHeight / 4), order:terms.size,
    });
  }
  return terms;
}
