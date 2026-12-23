// The address carries the visible set, its order and the last opened record.
const root = document.querySelector('[data-fieldnotes]');
const find = selector => root.querySelector(selector);
const all = selector => [...root.querySelectorAll(selector)];
const zh = document.documentElement.lang.startsWith('zh');
const filters = all('[data-filter]');
const rows = all('[data-fn-row]');
const table = find('.fn-table');
const sorters = all('[data-fn-sort]');
const query = find('[data-fn-query]');
const topics = find('[data-fn-topic]');
const desks = find('[data-fn-desks]');
const overview = find('[data-fn-overview]');
const ranges = find('[data-fn-ranges]');
const lines = find('[data-fn-lines]');
const scale = find('[data-fn-scale]');
const spot = find('[data-fn-spot]');
const results = find('[data-fn-results]');
const back = find('.fn-back');
const language = document.querySelector('.masthead-language');
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[\s.·’'\-]/g, '');
const searchText = new Map(rows.map(row => [row, normalize([
  row.dataset.keywords, row.dataset.alias, row.querySelector('.fn-id').textContent,
  row.querySelector('.fn-clue').textContent,
  ...[...row.querySelectorAll('.fn-readings li > span:first-child, .fn-detail p, .fn-selection h3, .fn-selection .fn-side, .fn-trail, .fn-sources')].map(el => el.textContent)
].join(' '))]));
const tickers = new Map(rows.map(row => [normalize(row.id), row.id]));
const byCode = new Map(rows.map(row => [row.id, row]));
let active = 'all', order = '';
const companyKey = hash => {
  try { return tickers.get(normalize(decodeURIComponent(hash.slice(1)))) || ''; }
  catch { return ''; }
};
const isTarget = row => row.id === companyKey(location.hash);

function lookup() {
  const terms = query.value.trim().split(/[\s,，、/]+/).map(normalize).filter(Boolean);
  return terms.length && terms.every(term => tickers.has(term)) ? new Set(terms) : normalize(query.value);
}

function matches(row, term) {
  // Keep the previous sample reachable by topic, search and old permalinks.
  const inIndex = row.dataset.status !== 'archive';
  const status = (active === 'all' && (inIndex || term || topics.value)) ||
    row.dataset.status === active || (active === 'recent' && row.hasAttribute('data-recent')) ||
    (active === 'revisited' && row.hasAttribute('data-revisited')) ||
    (active === 'price' && row.hasAttribute('data-cash')) ||
    (active === 'shortlist' && row.hasAttribute('data-shortlist'));
  return status && (!topics.value || row.dataset.topic === topics.value) &&
    (!term || (term instanceof Set ? term.has(normalize(row.id)) : searchText.get(row).includes(term)));
}

// One horizontal scale for all the companies on view. Pull the exact fiscal
// closing months from the rows, including 52/53-week filers.
let rank = 'low', plotted = [], highlighted = desks.dataset.initial;
const month = (row, key) => row.querySelector('[data-month="' + key + '"]').textContent;
const formatted = (row, key) => Number(row.dataset[key]).toFixed(1);
function focusCompany(code) {
  const row = byCode.get(code);
  if (!row || row.hidden || ranges.hidden) return;
  for (const link of lines.children) link.classList.toggle('is-current', link.hash === '#' + code);
  if (desks.hidden) return;
  highlighted = code;
  const anchor = spot.querySelector('a');
  anchor.href = '#' + code;
  anchor.textContent = code + ' · ' + row.querySelector('.fn-id span').textContent;
  spot.querySelector('p').textContent = row.querySelector('.fn-reading')?.textContent ||
    row.querySelector('.fn-change')?.textContent ||
    row.querySelector('.fn-clue').textContent;
  spot.querySelector('small').textContent = (zh ? '最低 ' : 'Low ') + month(row, 'low') +
    (zh ? '　最近 ' : '　Latest ') + month(row, 'latest');
  spot.hidden = false;
}

function plot() {
  const minimum = Math.min(0, ...plotted.map(row => Number(row.dataset.low)));
  const maximum = Math.max(0, ...plotted.map(row => Number(row.dataset.latest)));
  const step = [1, 2, 5, 10, 20, 25, 50, 100].find(unit => (maximum - minimum) / unit <= 4) || 100;
  const edge = step / 4;
  const lower = Math.floor(minimum / edge) * edge;
  const upper = Math.ceil(maximum / edge) * edge;
  const left = value => (100 * (value - lower) / (upper - lower || 1)) + '%';
  scale.style.setProperty('--n', plotted.length);
  scale.replaceChildren();
  for (let value = Math.ceil(lower / step) * step; value <= upper; value += step) {
    const tick = document.createElement('span');
    tick.style.left = left(value);
    tick.textContent = value;
    if (!value) tick.className = 'is-zero';
    scale.append(tick);
  }
  const ordered = [...plotted].sort((a,b) => b.dataset[rank] - a.dataset[rank] || a.id.localeCompare(b.id));
  const currency = zh ? ' 美元' : ' USD';
  const links = ordered.map(row => {
    const a = document.createElement('a');
    a.href = '#' + row.id;
    const low = formatted(row, 'low'), latest = formatted(row, 'latest');
    a.title = row.id + (zh ? ' · 最低 ' : ' · Low ') + month(row, 'low') + ' · ' + low + currency +
      (zh ? '　最近 ' : '　Latest ') + month(row, 'latest') + ' · ' + latest + currency;
    a.setAttribute('aria-description', a.title);
    const code = document.createElement('b'), track = document.createElement('span');
    code.textContent = row.id;
    track.className = 'fn-track';
    track.setAttribute('aria-hidden', 'true');
    const line = document.createElement('i');
    line.style.left = left(Number(low));
    line.style.right = (100 - parseFloat(left(Number(latest)))) + '%';
    track.append(line);
    a.append(code, track);
    for (const value of [low,latest]) {
      const label = document.createElement('span');
      label.textContent = value;
      if (Number(value) < 0) label.className = 'is-loss';
      a.append(label);
    }
    return a;
  });
  lines.replaceChildren(...links);
  for (const button of all('[data-rank]')) button.setAttribute('aria-pressed', String(rank === button.dataset.rank));
  const twoPoints = plotted.filter(row => row.hasAttribute('data-endpoints')).map(row => row.id).join(' · ');
  const mixed = new Set(plotted.map(row => row.querySelectorAll('.fn-years li').length)).size > 1;
  const label = zh ? (mixed ? '各家覆盖的年数不同。' : '') + '点公司查看逐年数据和财年截止月。' :
    (mixed ? 'Periods vary. ' : '') + 'Select a company for dates and annual figures.';
  const omitted = rows.filter(row => !row.hidden && !row.hasAttribute('data-low')).map(row => row.id).join(' · ');
  find('[data-fn-caption]').textContent = label + (twoPoints ? (zh ? ' ' + twoPoints + ' 的平均资产只取年初和年末两点。' :
    ' Opening and closing balances only for ' + twoPoints + '.') : '') + (omitted ?
      (zh ? ' ' + omitted + ' 未按此口径计算，见下表。' : ' See the table for ' + omitted + ', outside this comparison.') : '');
  if (!desks.hidden) focusCompany(plotted.find(isTarget)?.id || highlighted);
}
for (const event of ['pointermove', 'focusin']) overview.addEventListener(event, e => {
  const link = e.target.closest('a');
  if (link && e.pointerType !== 'touch' && !lines.querySelector('.is-current[href="' + link.hash + '"]')) {
    focusCompany(link.hash.slice(1));
  }
});
for (const button of all('[data-rank]')) button.addEventListener('click', () => {
  rank = button.dataset.rank;
  plot();
  syncAddress();
});

function syncAddress(hash, push = false) {
  const url = new URL(location.href);
  if (hash !== undefined) url.hash = hash;
  const target = byCode.get(companyKey(url.hash));
  const fy = target?.querySelector('.fn-calc:not([hidden])')?.dataset.fy;
  const params = {status: active === 'all' ? '' : active, topic: topics.value, q: query.value.trim(),
    sort: order, rank: !ranges.hidden && rank === 'latest' ? rank : '', fy};
  for (const [name, value] of Object.entries(params)) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  if (url.href !== location.href) {
    if (push) history.pushState(history.state, '', url);
    else history.replaceState(history.state, '', url);
  }
  back.hash = target?.id || '';
  back.search = back.hash && active === 'revisited' ? '?mark=revisited' : '';
  if (language) {
    language.search = url.search;
    language.hash = url.hash;
  }
}

function refresh(hash) {
  const term = lookup();
  const pricing = active === 'price';
  root.toggleAttribute('data-pricing', pricing);
  find('[data-fn-price-head]').hidden = !pricing;
  for (const el of all('[data-fn-context]')) el.hidden = active !== el.dataset.fnContext || Boolean(term || topics.value);
  find('[data-fn-recent]').hidden = active !== 'all' || Boolean(term || topics.value);
  let found = 0;
  for (const row of rows) {
    row.hidden = !matches(row, term);
    row.querySelector('.fn-panel td').colSpan = pricing ? 5 : 7;
    if (!row.hidden) found++;
  }
  for (const button of filters) button.setAttribute('aria-pressed', String(active === button.dataset.filter));
  desks.hidden = active !== 'shortlist' || Boolean(query.value || topics.value);
  plotted = rows.filter(row => !row.hidden && row.hasAttribute('data-low'));
  ranges.hidden = pricing || !(!desks.hidden || topics.value || term instanceof Set) ||
    plotted.length < 2 || found > 12;
  overview.hidden = desks.hidden && ranges.hidden;
  if (!ranges.hidden) plot();
  find('[data-fn-empty]').hidden = found !== 0;
  const count = zh ? found + ' 条记录' : found + (found === 1 ? ' entry' : ' entries');
  results.hidden = !query.value && !topics.value && found > 0;
  find('[data-fn-count]').textContent = count;
  find('[data-fn-status]').textContent = count;
  syncAddress(hash);
}

// Only add controls to an opened company. Without scripting the full series
// and the most recent filing are still readable in the document.
const amount = new Intl.NumberFormat('en-US', {maximumFractionDigits: 3});
const restoreYear = new Map();
function prepareYears(figure) {
  const check = figure.querySelector('.fn-check');
  if (!check.hidden) return;
  const years = [...figure.querySelectorAll('.fn-years li')];
  const code = figure.closest('tbody').id;
  const calc = figure.querySelector('.fn-calc');
  const filing = figure.querySelector('.fn-filing');
  const initialLabel = filing.querySelector('span').textContent;
  const firstLabel = check.textContent;
  const combined = calc.querySelector('.fn-all-years');
  const sum = key => years.reduce((s, y) => s + Number(y.dataset[key]), 0);
  const period = year => year.querySelector('time').dateTime.slice(0,7);
  let selected = null;
  function display(year, update = true) {
    selected = year;
    const open = year !== null;
    const total = year === 'total';
    calc.hidden = !open;
    check.setAttribute('aria-expanded', String(open));
    check.textContent = open ? (zh ? '收起计算' : 'Hide calculation') : firstLabel;
    for (const y of years) y.querySelector('button').setAttribute('aria-pressed', String(year === y));
    const single = open && !total;
    calc.dataset.fy = single ? year.querySelector('time').dateTime : 'all';
    if (update) syncAddress(code);
    filing.href = single ? year.dataset.filing : years.at(-1).dataset.filing;
    filing.querySelector('span').textContent = single ?
      period(year) + (zh ? ' 所用申报文件' : ' source filing') : initialLabel;
    if (!open) return;
    calc.querySelector('.fn-period strong').textContent = code + ' · ' + (total ?
      (zh ? '各项按 ' + years.length + ' 年加总' : 'Sums over ' + years.length + ' years') :
      calc.dataset.fy);
    calc.querySelector('[data-profit-value]').textContent = amount.format(total ? sum('profit') : year.dataset.profit);
    calc.querySelector('[data-asset-value]').textContent = amount.format(total ? sum('assets') : year.dataset.assets);
    calc.querySelector('.fn-equals b').textContent = total ? calc.dataset.total : year.dataset.value;
    combined.textContent = total ? (zh ? '看最低一年' : 'Lowest year') : (zh ? '看全期' : 'Full period');
  }
  restoreYear.set(code, fy => display(fy === 'all' ? 'total' :
    years.find(y => y.querySelector('time').dateTime === fy) || null, false));
  check.hidden = false;
  check.addEventListener('click', () => display(selected === null ? 'total' : null));
  combined.addEventListener('click', () => display(selected === 'total' ?
    figure.querySelector('[data-lowest]') : 'total'));
  for (const year of years) {
    const hit = document.createElement('button');
    hit.type = 'button';
    hit.setAttribute('aria-controls', calc.id);
    hit.setAttribute('aria-pressed', 'false');
    hit.title = (zh ? '核对计算 · ' : 'Check calculation · ') + period(year) + ' · ' + year.dataset.value +
      (zh ? ' 美元' : ' USD');
    hit.setAttribute('aria-label', hit.title);
    hit.addEventListener('click', () => display(selected === year ? null : year));
    year.append(hit);
  }
}

function setOpen(row, open) {
  row.querySelector('.fn-id').setAttribute('aria-expanded', String(open));
  row.querySelector('.fn-panel').hidden = !open;
  const figure = row.querySelector('.fn-figures');
  if (open && figure) prepareYears(figure);
}

function arrange() {
  const descending = order.startsWith('-');
  const key = order.replace(/^-/, '');
  for (const th of sorters) {
    if (th.dataset.fnSort === key) th.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
    else th.removeAttribute('aria-sort');
  }
  const sorted = [...rows];
  if (key) sorted.sort((a, b) => {
    const x = a.dataset[key], y = b.dataset[key];
    if (x === undefined || y === undefined) return Number(x === undefined) - Number(y === undefined);
    const delta = key === 'code' ? x.localeCompare(y) : Number(x) - Number(y);
    return (descending ? -delta : delta) || a.id.localeCompare(b.id);
  });
  table.append(...sorted);
}

function clearFilters() {
  if (active === 'price') order = '';
  active = 'all';
  topics.value = query.value = '';
}

function restore() {
  const params = new URLSearchParams(location.search);
  const wanted = params.get('status');
  active = filters.some(b => b.dataset.filter === wanted) ? wanted : 'all';
  topics.value = params.get('topic') || '';
  if (topics.selectedIndex < 0) topics.selectedIndex = 0;
  query.value = params.get('q') || '';
  order = params.get('sort') || '';
  rank = params.get('rank') === 'latest' ? 'latest' : 'low';
  if (!sorters.some(th => th.dataset.fnSort === order.replace(/^-/, ''))) order = '';
  const target = rows.find(isTarget);
  if (target) {
    if (!matches(target, lookup())) {
      clearFilters();
      if (target.dataset.status === 'archive') active = 'archive';
    }
    setOpen(target, true);
    restoreYear.get(target.id)?.(params.get('fy'));
  }
  if (active === 'price' && !['code','low','cash'].includes(order.replace(/^-/, ''))) order = '-low';
  if (active !== 'price' && order.replace(/^-/, '') === 'cash') order = '';
  arrange();
  refresh();
  if (target) requestAnimationFrame(() => {
    const figure = target.querySelector('.fn-calc:not([hidden])')?.closest('.fn-figures');
    if (figure && target.getBoundingClientRect().height > innerHeight - 96) {
      figure.scrollIntoView({block:'center', behavior:'instant'});
    } else target.scrollIntoView({block:'start', behavior:'instant'});
  });
}

for (const button of filters) button.addEventListener('click', () => {
  if (active === 'price' || button.dataset.filter === 'price') {
    order = button.dataset.filter === 'price' ? '-low' : '';
    arrange();
  }
  active = button.dataset.filter;
  if (['shortlist', 'price', 'recent', 'archive'].includes(active)) topics.value = query.value = '';
  refresh('');
});
query.addEventListener('input', () => refresh(''));
topics.addEventListener('change', () => refresh(''));
find('[data-fn-clear]').addEventListener('click', () => {
  clearFilters();
  arrange();
  refresh('');
  query.focus();
});
overview.addEventListener('click', event => {
  const anchor = event.target.closest('a');
  if (!anchor || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  const row = rows.find(item => '#' + item.id === anchor.hash);
  if (!row) return;
  setOpen(row, true);
  focusCompany(row.id);
  syncAddress(row.id, true);
  row.querySelector('.fn-id').focus({preventScroll:true});
  row.scrollIntoView({block:'start'});
});
table.addEventListener('click', event => {
  const anchor = event.target.closest('.fn-return');
  if (!anchor || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  const code = anchor.closest('tbody').id;
  syncAddress('');
  lines.querySelector('a[href="#' + code + '"]').focus({preventScroll:true});
  ranges.scrollIntoView({block:'center'});
});

for (const row of rows) {
  const main = row.querySelector('.fn-main');
  const link = main.querySelector('.fn-id');
  setOpen(row, false);
  main.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || window.getSelection()?.type === 'Range') return;
    event.preventDefault();
    const open = link.getAttribute('aria-expanded') !== 'true';
    setOpen(row, open);
    syncAddress(open ? row.id : (isTarget(row) ? '' : undefined));
  });
  link.addEventListener('keydown', event => {
    if (event.key === ' ') { event.preventDefault(); link.click(); }
  });
}
for (const heading of sorters) {
  const key = heading.dataset.fnSort;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = heading.textContent;
  heading.replaceChildren(button);
  button.addEventListener('click', () => {
    const primary = key === 'code' ? key : '-' + key;
    const reverse = key === 'code' ? '-' + key : key;
    order = order === primary ? reverse : order === reverse ? '' : primary;
    arrange();
    syncAddress();
  });
}

root.classList.add('is-ready');
for (const element of all('[data-fn-tools]')) element.hidden = false;
restore();
window.addEventListener('hashchange', restore);
window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
