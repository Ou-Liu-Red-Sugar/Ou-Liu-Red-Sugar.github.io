// A non-modal reading companion. Only the code labels are present in articles.
const sheet = document.querySelector('[data-glossary-dialog]');
const find = selector => sheet.querySelector(selector);
const input = find('[data-glossary-query]');
const list = find('[data-glossary-list]');
const body = find('.w-gl-body');
const status = find('[data-glossary-count]');
const retry = find('[data-glossary-retry]');
const tabs = [...sheet.querySelectorAll('[data-glossary-tab]')];
const article = document.querySelector('[data-entry]');
const reading = document.querySelector('.masthead-reference') && document.querySelector('.entry-body');
const prose = reading || article?.querySelector('.m-text');
const here = (article?.dataset.entryCodes || '').split(' ').filter(Boolean);
const zh = document.documentElement.lang.startsWith('zh');
const tr = (z, e) => zh ? z : e;
const compactCode = text => text.normalize('NFKC').replace(/[\s.‐‑‒–—-]+/g, '');
const normalize = text => compactCode(text).toLowerCase();
const names = text => text.split(/\s*·\s*|\s+\/\s+/).filter(Boolean);
const aliases = text => names(text).map(compactCode);
const openers = [...document.querySelectorAll('[data-glossary-open]')];
const compact = matchMedia('(max-width: 1099px)');
let current = 'all', origin, items, pending, savedScroll = 0, pan;

function updateHere(rows) {
  // Wiki pages ship curated IDs. In a notebook, use literal occurrences
  // in visible prose, in reading order, without touching the article DOM.
  if (reading && !article) {
    const text = reading.innerText.normalize('NFKC');
    const found = [];
    for (const item of rows) {
      const labels = names(item.code).map(label => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*'));
      const pattern = new RegExp('(?:^|[^a-zA-Z0-9])(?:' + labels.join('|') + ')(?![a-zA-Z0-9])');
      const pos = text.search(pattern);
      if (pos >= 0) found.push({id:item.id, pos});
    }
    here.splice(0, here.length, ...found.sort((a,b) => a.pos - b.pos).map(hit => hit.id));
  }
  const tab = find('[data-glossary-tab=here]');
  tab.hidden = !here.length;
  tab.querySelector('small').textContent = here.length;
}

// Keep existing links, formulas, copied text and authored examples intact.
if (article?.hasAttribute('data-lookup-labels')) {
  const known = new Set(aliases(article.dataset.lookupLabels).map(normalize));
  for (const code of article.querySelectorAll('.m-text code')) {
    if (code.closest('a,button,pre,summary,math') || code.childElementCount) continue;
    const label = code.textContent.trim();
    if (!known.has(normalize(label))) continue;
    code.setAttribute('role', 'button');
    code.tabIndex = 0;
    code.classList.add('w-code-lookup');
    code.dataset.lookupCode = label;
    code.title = tr('速查 ', 'Look up ') + label;
    code.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat) code.click();
    });
    openers.push(code);
  }
}

function add(parent, tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}

function entryURL(slug) {
  const url = new URL(sheet.dataset.base + slug + '/', location.origin);
  // On a reading page, attach the entry's return anchor; within Wiki entries, keep clean URLs.
  if (reading && !article) {
    const link = document.querySelector('a[data-lookup-slug="' + CSS.escape(slug) + '"]');
    if (link) url.search = link.search;
  }
  return url.href;
}

function card(item, expand) {
  const row = document.createElement('details');
  row.dataset.glItem = item.id;
  row.open = expand;
  const summary = add(row, 'summary', 'w-gl-summary');
  add(summary, 'strong', 'w-gl-code', item.code);
  add(summary, 'span', 'w-gl-name', zh ? item.title : item.full);
  if (zh && item.full !== item.title) add(row, 'div', 'w-gl-full', item.full).lang = 'en';
  add(row, 'p', 'w-gl-desc', item.desc);
  const links = add(row, 'div', 'w-gl-links');
  if (item.slug && item.slug !== article?.dataset.entry) {
    add(links, 'a', 'w-gl-link', item.term + ' →').href = entryURL(item.slug);
  }
  if (item.url) {
    const source = add(links, 'a', 'w-gl-ext', item.label + ' ↗');
    source.href = item.url;
    source.target = '_blank';
    source.rel = 'noopener';
  }
  return row;
}

function render() {
  for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.glossaryTab === current));
  if (!items) return;
  const query = normalize(input.value);
  const exact = compactCode(input.value);
  const words = input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const matches = [];
  for (const item of items) {
    if (current === 'here' ? item.order < 0 : current !== 'all' && item.kind !== current) continue;
    // Match ASC606 and ASC 606 equally. An exact code outranks a mention
    // in another entry's explanation, even when that entry is on this page.
    // In particular, keep Dr (debit) distinct from DR (deferred revenue).
    const rank = !query || item.labels.includes(exact) ? 0 : item.keys.includes(query) ? 1 :
      item.keys.some(k => k.includes(query)) ? 2 :
      item.name.includes(query) ? 3 : words.every(w => item.search.includes(w)) ? 4 : -1;
    if (rank !== -1) matches.push({item, rank});
  }
  matches.sort((a,b) => a.rank - b.rank);
  const fragment = document.createDocumentFragment();
  let section = '';
  for (const [index, {item}] of matches.entries()) {
    if (!query && current === 'all' && here.length) {
      const label = item.order >= 0 ? tr('本页用到', 'On this page') : tr('其他条目', 'Other entries');
      if (section !== label) add(fragment, 'h3', 'w-gl-section', section = label);
    }
    fragment.append(card(item, Boolean(query) && index === 0));
  }
  list.replaceChildren(fragment);
  status.textContent = String(matches.length) + tr(' 项', ' found');
  find('[data-glossary-empty]').hidden = matches.length > 0;
  find('[data-glossary-all]').hidden = current === 'all';
  body.scrollTop = savedScroll = 0;
}

async function load() {
  if (items || pending) return;
  retry.hidden = true;
  status.textContent = tr('载入中', 'Loading');
  body.setAttribute('aria-busy', 'true');
  try {
    pending = fetch(sheet.dataset.source);
    const res = await pending;
    if (!res.ok) throw new Error(String(res.status));
    const rows = await res.json();
    updateHere(rows);
    items = rows.map(item => {
      const labels = aliases(item.code);
      return {
        ...item, labels, keys:labels.map(normalize), order:here.indexOf(item.id),
        name:normalize([item.full,item.title].join(' ')),
        search:normalize([item.code,item.title,item.full,item.desc,item.other].join(' '))
      };
    });
    items.sort((a,b) => (a.order < 0 ? here.length : a.order) - (b.order < 0 ? here.length : b.order));
    render();
  } catch {
    items = null;
    status.textContent = '';
    retry.hidden = false;
  } finally {
    pending = null;
    body.removeAttribute('aria-busy');
  }
}

// On phones the keyboard may shrink only the visual viewport, leaving
// viewport units and position:fixed tied to the full page height.
const viewport = window.visualViewport;
function fitKeyboard() {
  if (sheet.hidden || sheet.dataset.dock !== 'bottom' || !viewport) return;
  if (viewport.scale === 1 && innerHeight - viewport.height > 80) {
    const bottom = Math.max(0, innerHeight - viewport.height - viewport.offsetTop);
    sheet.style.setProperty('--gl-bottom', bottom + 'px');
    sheet.style.setProperty('--gl-visible', viewport.height + 'px');
  } else {
    sheet.style.removeProperty('--gl-bottom');
    sheet.style.removeProperty('--gl-visible');
  }
}

function placeSheet() {
  if (sheet.hidden) return;
  let dock = compact.matches ? 'bottom' : 'right';
  sheet.style.removeProperty('max-width');
  if (!compact.matches && prose) {
    sheet.dataset.dock = 'right';
    const box = prose.getBoundingClientRect();
    // Measure against the fixed panel itself, excluding any reserved
    // scrollbar gutter and its outer margin.
    const right = sheet.getBoundingClientRect().right - box.right - 12;
    const left = box.left - 28;
    dock = right >= 306 ? 'right' : left >= 306 ? 'left' : 'bottom';
    if (dock !== 'bottom') sheet.style.maxWidth = Math.floor(dock === 'left' ? left : right) + 'px';
  }
  sheet.dataset.dock = dock;
  fitKeyboard();
}
window.addEventListener('resize', placeSheet);
viewport?.addEventListener('resize', fitKeyboard);
viewport?.addEventListener('scroll', fitKeyboard);

function close(restore = true) {
  if (sheet.hidden) return;
  savedScroll = body.scrollTop;
  sheet.hidden = true;
  if (restore && pan && Math.abs(scrollY - pan.to) < 2) scrollTo({top:pan.from, behavior:'instant'});
  pan = undefined;
  if (origin?.hasAttribute('aria-haspopup')) origin.setAttribute('aria-expanded', 'false');
  if (restore && origin?.isConnected) origin.focus({preventScroll:true});
}

function show(button, term = '', selection) {
  if (!sheet.hidden && !term && button === origin) return close();
  if (origin?.hasAttribute('aria-haspopup')) origin.setAttribute('aria-expanded', 'false');
  origin = button?.closest('details.wiki-dropdown')?.querySelector('summary') || button;
  if (origin?.hasAttribute('aria-haspopup')) origin.setAttribute('aria-expanded', 'true');
  sheet.hidden = false;
  placeSheet();
  // Keep the tapped line above the bottom sheet. Only undo our own
  // scroll on dismissal, never a scroll made by the reader.
  const line = selection || (button?.dataset.lookupCode && button.getBoundingClientRect());
  if (line && sheet.dataset.dock === 'bottom') {
    const top = sheet.getBoundingClientRect().top;
    if (top && line.bottom > top - 16) {
      const from = scrollY;
      scrollBy({top:line.bottom - top + 40, behavior:'instant'});
      pan = {from, to:scrollY};
    }
  }
  if (term || button?.dataset.glossaryOpen === 'here') {
    current = term ? 'all' : 'here';
    input.value = term;
    render();
  } else {
    body.scrollTop = savedScroll;
  }
  if (!items) load();
  const guide = find('.w-gl-guide');
  // On the standards page, keep the selected reporting framework in the URL.
  guide.href = article?.dataset.entry === 'accounting-standards'
    ? '#standards-map'
    : entryURL('accounting-standards') + '#standards-map';
  if (!term && !matchMedia('(pointer:coarse)').matches) {
    input.focus({preventScroll:true});
    input.select();
  } else {
    find('[data-glossary-close]').focus({preventScroll:true});
  }
}

for (const opener of openers) {
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-controls', sheet.id);
  opener.addEventListener('click', () => {
    // Carry over an exact code, never an unrelated Wiki search.
    const row = opener.matches('.masthead-reference') && document.querySelector('.w-search-row[data-lookup-labels]');
    const term = row && row.querySelector('[name=q]').value.trim();
    const isCode = term && aliases(row.dataset.lookupLabels).some(code => normalize(code) === normalize(term));
    show(opener, isCode && sheet.hidden ? term : opener.dataset.lookupCode);
  });
}
for (const tab of tabs) tab.addEventListener('click', () => {
  current = tab.dataset.glossaryTab;
  render();
});
find('[data-glossary-all]').addEventListener('click', () => {
  current = 'all';
  render();
  tabs[0].focus({preventScroll:true});
});
input.addEventListener('input', render);
input.addEventListener('keydown', e => {
  if (e.key !== 'ArrowDown' && e.key !== 'Enter' || e.isComposing) return;
  const first = list.querySelector('summary');
  if (first) { e.preventDefault(); first.focus(); }
});
find('[data-glossary-close]').addEventListener('click', () => close());
retry.addEventListener('click', load);
find('.w-gl-guide').addEventListener('click', () => close(false));
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey ||
      document.querySelector('dialog[open]')) return;
  if (event.key === 'Escape' && !sheet.hidden) {
    event.preventDefault();
    close();
  } else if (event.shiftKey && event.key.toLowerCase() === 'g' &&
             !event.target.closest('input,textarea,select,[contenteditable]')) {
    event.preventDefault();
    const selection = window.getSelection();
    const term = selection?.toString().trim() || '';
    if (term && term.length <= 64 && selection.rangeCount) {
      show(event.target, term, selection.getRangeAt(0).getBoundingClientRect());
    } else show(event.target);
  }
});
document.addEventListener('click', event => {
  if (sheet.hidden || sheet.contains(event.target) || event.target.closest('[aria-controls="w-glossary-dialog"]')) return;
  if (sheet.dataset.dock === 'bottom' || event.target.closest('[data-open-search],[data-reference],[data-pinpoint]')) close(false);
});
