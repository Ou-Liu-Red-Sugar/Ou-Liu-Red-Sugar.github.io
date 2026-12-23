// Web adaptation of the Fieldnotes exploration tree. The source files stay offline.
const root = document.querySelector('[data-tree]');
const get = selector => root.querySelector(selector);
const all = selector => [...root.querySelectorAll(selector)];
const preview = root.hasAttribute('data-preview');
const zh = document.documentElement.lang.startsWith('zh');
const tr = (cn, en) => zh ? cn : en;
// On the homepage this module is imported only when a reader searches
// or chooses a filter. Both views reuse the same versioned tree data.
export async function loadTree() {
  const [response] = await Promise.all([fetch(root.dataset.treeSource), import(root.dataset.hierarchy)]);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  renderTree(await response.json());
}
if (!preview) loadTree().catch(error => {
  root.dataset.error = 'true';
  console.error('Fieldnotes:', error);
});

function renderTree({ routes, companies, topics, roundDate, states }) {
  const base = root.dataset.base;
  const wiki = new Map(all('template[data-wiki-code]').map(t => [t.dataset.wikiCode, t.content]));
  const initial = root.dataset.initial;
  const chart = get('.ft-chart'), scroll = get('.ft-scroll');
  const panel = get('.ft-side'), sheet = get('.ft-sheet'), note = get('.ft-note');
  const input = get('[data-lookup]'), hint = get('.ft-tip');
  const language = document.querySelector('.masthead-language');
  const mobile = matchMedia('(max-width: 930px)');
  const narrow = matchMedia('(max-width: 740px)');
  const kinds = {
    r: tr('来路', 'Path'), v: tr('沿途', 'Clue'), x: tr('到此为止', 'Stopped'),
    q: tr('待查', 'Open question'), h: tr('往期样本', 'Earlier sample'),
    ...Object.fromEntries(states.map(s => [s.mark, tr(s.zh, s.en)]))
  };
  const aliases = {
    gggback: '双黄线', idxx: '爱德士', rol: 'Orkin'
  };
  const cross = {
    graco: ['gggback', '去看养路队怎么选机器'], gggback: ['graco', '去看纸箱上的胶'],
    pot: ['checkglue', '转去看验胶'], checkglue: ['beer', '回到饮料厂的胶锅'],
    paint: ['itw', '另一张三家同款的报价单'], gww: ['pay', '回到企业采购'],
    pay: ['gww', '日本工厂怎样买一把起子'], mtd: ['repair', '厨房里的跨品牌维修'],
    repair: ['mtd', '回到实验室'], sna: ['gloves', '再看卖手套的人为什么劝人少领'],
    gloves: ['sna', '另一位劝顾客少买的人']
  };

  // Preserve the routes of discovery (including both GGG paths) and the
  // older stock-<code> links. The remaining names are grouped by business.
  const subjectName = topic => tr(topic.zh, topic.en);
  const topicId = topic => 'topic-' + topic.id;
  const topicOf = new Map(topics.map(topic => [topic.id, topic]));
  routes.push({
    id: 'compared', p: 'map', kind: 'r', label: tr('按生意找', 'By business'), fold: true,
    note: tr('从一门生意找到公司。点公司名看线索，再到登记表里接着找。',
      'Choose a business and then a name to see the clues and open the register.')
  });
  for (const topic of topics) {
    const members = topic.codes.map(code => companies[code]).filter(item => !item.entry);
    if (!members.length) continue;
    routes.push({id: topicId(topic), p: 'compared', kind: 'v', label: subjectName(topic), topic: topic.id, fold: true});
    for (const item of members) {
      routes.push({id: 'stock-' + item.code, p: topicId(topic), kind: item.mark, label: item.name, code: item.code, note: item.clue});
    }
  }
  for (const [id, code] of [['idxx', 'IDXX'], ['rol', 'ROL']]) {
    cross[id] = ['stock-' + code, '去看 ' + code + ' 的记录'];
    cross['stock-' + code] = [id, '回到探索时留下的问题'];
  }
  const d3 = window.d3;
  const hierarchy = d3.stratify().id(d => d.id).parentId(d => d.p)(routes);
  const byId = new Map(hierarchy.descendants().map(n => [n.id, n]));
  if (!zh) {
    Object.assign(byId.get('selected').data, {
      label: 'Picks', note: 'One find from each of the four AI bylines.'
    });
  }
  const nodes = hierarchy.descendants().slice(1);
  const byCode = code => routes.find(d => d.code === code)?.id;
  const scopeOf = n => n.ancestors().find(parent => parent.depth === 1)?.id;
  const normal = text => text.normalize('NFKC').toLowerCase().replace(/[\s.·’'\-]/g, '');
  const codes = new Map(Object.keys(companies).map(code => [normal(code), code]));
  const searchText = new Map(routes.map(d => {
    const company = companies[d.code];
    const topic = topicOf.get(company?.topic);
    return [d.id, normal([d.label, d.code, d.note, d.think, aliases[d.id], company?.name, company?.alias,
      company?.clue, company?.reading, company?.entry?.first, company?.entry?.question, company?.aliases, topic?.zh, topic?.en,
      company?.pick?.by, company?.pick?.title, company?.pick?.en, company?.pick?.note, company?.pick?.question,
      company?.discussion?.note, company?.priceQuestion, company?.discussion ? '四人同桌 Roundtable' : '',
      ...(company?.trails || []), ...(company?.dates || []),
      ...(company?.visits || []).flatMap(v => [v.subject, v.change, v.observation, ...(v.sources || []).map(s => s.label)])].join(' '))];
  }));
  function defaults() {
    const folded = new Set(routes.filter(d => d.fold).map(d => d.id));
    // Fold secondary branches on short screens.
    if (!mobile.matches && !preview) {
      const available = parseFloat(getComputedStyle(scroll).maxHeight);
      if (available < 715) folded.add('cards');
      if (available < 655) folded.add('itw');
      if (available < 610) folded.add('gggback');
    } else if (!preview) {
      for (const key of ['cards', 'itw', 'gggback', 'roper']) folded.add(key);
    }
    return folded;
  }
  const state = {
    mode: 'all', kind: preview ? 'k' : '', selected: initial, term: '',
    folded: preview ? new Set() : defaults(), expanded: false
  };
  // On a phone, bring the registered companies together. The directional views
  // use the full hierarchy, including paths that lead to no company.
  function overview() {
    return narrow.matches && state.mode === 'all' && !state.term && !state.expanded &&
      (!state.kind || state.kind === 'k');
  }
  function briefClue(d) {
    const pick = companies[d.code].pick;
    if (pick) return tr(pick.title, pick.en);
    const path = companies[d.code].entry?.paths.find(p => p.id === d.id);
    if (!path) return companies[d.code].clue;
    const i = path.steps.indexOf(d.label);
    return path.steps[i + (path.direction === 'f' ? -1 : 1)] || path.steps[0];
  }
  let rendered = [], allowed = new Set(), selectedAncestors = new Set();

  function element(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text != null) item.textContent = text;
    return item;
  }
  function button(className, label, action) {
    const item = element('button', className, label);
    item.type = 'button';
    item.addEventListener('click', action);
    return item;
  }
  function link(className, label, href) {
    const item = element('a', className, label);
    item.href = href;
    return item;
  }
  function mark(kind) {
    const item = element('i', 'ft-mark ' + kind, ({ x: '×', q: '?' })[kind]);
    item.setAttribute('aria-hidden', 'true');
    return item;
  }

  function addSources(parent, sources) {
    if (!sources?.length) return;
    const links = element('div', 'ft-sources');
    for (const source of sources) {
      const a = link('', (!zh && source.en) || source.label, source.url);
      a.rel = 'noreferrer noopener';
      a.target = '_blank';
      a.lang = !zh && source.en ? 'en' : 'zh';
      links.append(a);
    }
    parent.append(links);
  }

  function addVisits(visits) {
    const block = element('details', 'ft-extra ft-visits');
    block.open = state.kind === 'revisited' || Boolean(state.term && visits.some(v =>
      normal(v.subject || (v.observation + v.change)).includes(state.term)));
    block.append(element('summary', '', tr('回头看', 'Revisited') + ' · ' + visits[0].date));
    for (const visit of visits) {
      const copy = element('div');
      copy.lang = 'zh';
      if (visits.length > 1) copy.append(element('time', '', visit.date));
      if (visit.subject) copy.append(element('p', '', visit.subject));
      else copy.append(element('p', '', visit.observation), element('strong', '', '看法有什么变化'),
        element('p', '', visit.change));
      if (!preview) addSources(copy, visit.sources);
      block.append(copy);
    }
    note.append(block);
  }

  function showRecord(node) {
    note.replaceChildren();
    if (!node) return;
    const d = node.data;
    const company = companies[d.code];
    const pick = company?.pick;
    const path = node.ancestors().reverse().slice(1, -1);
    const head = element('div', 'ft-meta');
    const key = element('span');
    key.append(mark(d.kind), pick ? pick.by + ' · AI' : d.topic ? tr('同一门生意', 'Business group') : kinds[d.kind]);
    head.append(key);
    if (d.code) head.append(element('strong', 'ft-ticker', d.code));
    const title = element(preview ? 'h3' : 'h2', 'ft-title', pick ? tr(pick.title, pick.en) : d.label);
    if (pick) title.lang = tr('zh', 'en');
    else if (d.code && !/[\u4e00-\u9fff]/.test(d.label)) title.lang = 'en';
    else if (!d.topic && d.id !== 'compared' && d.id !== 'selected') title.lang = 'zh';
    note.append(head, title);
    if (path.length && !pick) {
      const crumbs = element('div', 'ft-crumbs');
      for (const p of path) {
        if (crumbs.childNodes.length) crumbs.append('›');
        crumbs.append(preview ? link('', p.data.label, base + '#' + p.id) :
          button('', p.data.label, e => select(p.id, e.detail === 0)));
      }
      note.append(crumbs);
    }
    const copy = element('div', 'ft-copy');
    copy.lang = (pick || d.id === 'selected') && !zh ? 'en' : 'zh';
    if (d.at && !preview) copy.append(element('time', '', d.at));
    const visits = company?.visits || [];
    const followUp = state.kind === 'revisited' && visits.length;
    if (d.note && !followUp) copy.append(element('p', '', pick?.note || d.note));
    if (company?.trails && !followUp) {
      const rest = company.trails.filter(value => value !== d.note);
      if (rest.length) {
        const list = element('ul', 'ft-clues');
        for (const value of rest) list.append(element('li', '', value));
        if (preview && !state.term) {
          const extra = element('details', 'ft-extra');
          extra.append(element('summary', '', tr('更多线索', 'More clues') + ' · ' + rest.length), list);
          copy.append(extra);
        } else copy.append(list);
      }
    }
    if (pick && !followUp && !preview) {
      copy.append(element('p', 'ft-thought', pick.question || d.think));
      addSources(copy, pick.sources || d.sources);
    } else if (d.think && !followUp && !preview) {
      const follow = element('div', 'ft-follow');
      follow.append(element('strong', '', ({ x: '为什么停在这儿', q: '还缺什么', k: '当时想到的' })[d.kind] || '顺着往下想'),
        element('p', '', d.think));
      copy.append(follow);
    }
    if (d.topic) {
      const list = element('div', 'ft-members');
      for (const code of topicOf.get(d.topic).codes) {
        const item = companies[code];
        if (state.kind && !hasKind(byId.get(byCode(code)), state.kind)) continue;
        const b = button('', '', () => select(byCode(code), true));
        b.append(mark(item.mark), element('b', '', code), element('span', '', item.name));
        list.append(b);
      }
      copy.append(list);
    }
    if (!followUp && company?.period && !company.entry && company.method !== 'payroll') {
      const metric = element('div', 'ft-amount');
      metric.append(element('strong', '', company.total.toFixed(1) + ' 美元'),
        element('span', '', '每 100 美元平均总资产的年均税后营业利润（估算）'),
        element('small', '', '截至 ' + company.end.slice(0,7) + ' · ' + company.period + ' 个财年' +
          (company.method === 'endpoints' ? ' · 取年初和年末资产' : '')));
      copy.append(metric);
    }
    note.append(copy);
    if (followUp && preview) {
      const recent = element('div', 'ft-follow');
      recent.append(element('strong', '', tr('回头看', 'Revisited') + ' · ' + visits[0].date),
        element('p', '', visits[0].subject || visits[0].observation));
      recent.lang = 'zh';
      note.append(recent);
    } else if (followUp) addVisits(visits);

    const go = element('div', 'ft-go');
    const children = (node.children || []).filter(n => allowed.has(n.id));
    if (overview() && !preview) {
      const scope = scopeOf(node);
      go.append(button('', scope === 'compared' ? tr('按生意找公司', 'Browse by business') : tr('展开完整来路', 'Show complete path'), () => {
        closeSheet();
        showDirection(scope, d.id);
      }));
    } else if ((!preview || d.topic) && children.length && state.folded.has(d.id)) {
      go.append(button('', tr('展开下面的 ' + children.length + ' 条分枝', 'Expand ' + children.length + ' branches'), () => {
        closeSheet();
        toggle(d.id, true);
      }));
    }
    const other = cross[d.id];
    if (other && byId.has(other[0])) {
      // The home preview omits many intermediate nodes and open questions.
      // Open those in the full tree rather than landing on a different leaf.
      const outside = preview && !byId.get(other[0]).data.code;
      go.append(outside ? link('', other[1], base + '#' + other[0]) :
        button('', other[1], e => select(other[0], e.detail === 0)));
    }
    if (preview && !company) go.append(link('', tr('在探索树中查看', 'Open full tree'), base + '#' + d.id));
    if (d.topic) go.append(link('', tr('在登记表里一起看', 'Compare in register'), base + 'register/?topic=' + d.topic));
    if (d.id === 'compared') go.append(link('', tr('两桌的选择与七年对照', 'Picks and seven-year figures'), base + 'register/?status=shortlist'),
      link('', tr('翻开股价前后', 'Price comparison'), base + 'register/?status=price'));
    if (company) {
      const label = tr('查看' + (d.code === '喜诗' ? '喜诗' : ' ' + d.code + ' ') + '的记录', 'View ' + (d.code === '喜诗' ? 'See’s' : d.code)) +
        (visits.length && !followUp ? tr(' · ' + visits.length + ' 次回访', ' · Revisited') : '');
      const recordLabel = followUp ? tr('回访记录', 'Follow-ups') : tr('查看记录', 'Record');
      const record = link('ft-record', preview ? recordLabel : label, base + 'register/#' + d.code);
      if (preview) {
        record.setAttribute('aria-label', recordLabel + ' · ' + d.code);
        go.classList.add('ft-shortcuts');
        go.prepend(record, link('ft-open', tr('查看全树', 'Full tree'), base + (followUp ? '?mark=revisited' : '') + '#' + d.id));
      } else {
        go.append(record, link('ft-group', tr('同组对照 · ', 'Compare · ') + subjectName(topicOf.get(company.topic)),
          base + 'register/?topic=' + company.topic));
      }
    }
    if (go.childNodes.length) note.append(go);
    if (!preview && company && wiki.has(d.code)) {
      const links = wiki.get(d.code).cloneNode(true);
      for (const a of links.querySelectorAll('a[data-at]')) {
        a.dataset.at = d.id;
        a.search = new URLSearchParams({from: base + '#' + d.id});
      }
      note.append(links);
    }
    if (!preview && !followUp && company?.discussion) {
      const extra = element('details', 'ft-extra ft-round');
      extra.open = !company.period || Boolean(state.term && normal(company.discussion.note).includes(state.term));
      const text = element('p', '', company.discussion.note);
      text.lang = 'zh';
      extra.append(element('summary', '', tr('四人同桌', 'Roundtable') + ' · ' + roundDate), text);
      addSources(extra, company.discussion.sources);
      note.append(extra);
    }
    if (visits.length && !followUp && !preview) addVisits(visits);
    if (!preview && company?.entry) {
      const extra = element('details', 'ft-extra');
      extra.append(element('summary', '', tr('第一眼与下回想问的事', 'First look and question')),
        element('p', '', company.entry.first), element('p', '', company.entry.question));
      note.append(extra);
    }
    if (company?.reading && !preview && !followUp) {
      const extra = element('details', 'ft-extra');
      extra.append(element('summary', '', tr('接着查什么', 'What to check next')), element('p', '', company.reading));
      note.append(extra);
    }
    if (!preview && !pick) addSources(note, d.sources);
    panel.dataset.kind = sheet.dataset.kind = d.kind;
    panel.scrollTop = sheet.scrollTop = 0;
  }

  function hasKind(node, kind) {
    return kind === 'revisited' ? Boolean(companies[node.data.code]?.visits?.length) : node.data.kind === kind;
  }
  function filteredTree() {
    const scope = nodes.filter(n => state.mode === 'all' || scopeOf(n) === state.mode);
    const exact = codes.get(state.term);
    const results = scope.filter(n => (!state.kind || hasKind(n, state.kind)) &&
      (!state.term || (exact ? n.data.code === exact : searchText.get(n.id).includes(state.term))));
    const hits = new Set(results.map(n => n.id));
    allowed = new Set(['map']);
    for (const result of results) for (const ancestor of result.ancestors()) allowed.add(ancestor.id);
    for (const b of all('[data-mode]')) b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode));
    for (const b of all('button[data-kind]')) {
      const kind = b.dataset.kind;
      b.setAttribute('aria-pressed', String(kind === state.kind));
      const group = scope.filter(n => hasKind(n, kind));
      b.querySelector('span').textContent = new Set(group.map(n => n.data.code || n.id)).size;
      b.disabled = !group.length;
    }
    hint.hidden = results.length > 0 && !state.term && !state.kind;
    let message = tr('找到 ' + results.length + ' 处', results.length + ' matches');
    if (!results.length) message = tr('没找到这条线索。', 'No matching clues.');
    else if (['c', 'w', 's', 'revisited'].includes(state.kind)) {
      const count = new Set(results.map(n => n.data.code)).size;
      message = tr(count + ' 条记录', count + (count === 1 ? ' entry' : ' entries'));
    } else if (state.kind === 'k') {
      const count = new Set(results.map(n => n.data.code)).size;
      message = tr('已登记 ' + count + ' 条', count + ' registered entries');
    }
    get('[data-summary]').textContent = message;
    const visible = d3.hierarchy(hierarchy, n => {
      if (overview() && n.depth) {
        if (n.depth !== 1 || (n.id === 'compared' && !state.kind)) return [];
        return n.descendants().filter(child => child.data.kind === 'k');
      }
      return state.folded.has(n.id) ? [] : (n.children || []).filter(m => allowed.has(m.id));
    });
    rendered = [];
    visible.eachBefore(n => { if (n.depth) rendered.push(n); });
    if (!rendered.some(n => n.data.id === state.selected)) {
      state.selected = (rendered.find(n => hits.has(n.data.id) && n.depth > 1)
        || rendered.find(n => n.data.data.topic) || rendered[0])?.data.id;
    }
    selectedAncestors = new Set(byId.get(state.selected)?.ancestors().map(a => a.id));
    if (!preview) {
      const closed = overview() || rendered.some(n => state.folded.has(n.data.id) && n.data.children?.some(child => allowed.has(child.id)));
      const expand = get('[data-expand]');
      expand.disabled = !rendered.length;
      expand.dataset.action = closed ? 'expand' : 'collapse';
      expand.textContent = closed ? tr('全部展开', 'Expand all') : tr('收起旁枝', 'Collapse');
    }
    return visible;
  }

  function draw() {
    if (preview) {
      const cover = !state.kind && !state.term;
      root.toggleAttribute('data-cover', cover);
      if (cover) {
        for (const node of all('button[data-kind]')) node.setAttribute('aria-pressed', 'false');
        return;
      }
    }
    const visible = filteredTree();
    const brief = overview();
    chart.classList.toggle('brief', brief);
    chart.classList.remove('vertical', 'tight', 'dense');
    chart.replaceChildren();
    showRecord(byId.get(state.selected));
    chart.hidden = !rendered.length;
    panel.hidden = !rendered.length;
    if (!rendered.length) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    const frag = document.createDocumentFragment();
    frag.append(svg);
    for (const n of rendered) {
      const d = n.data.data;
      const unit = n.box = element('div', 'ft-unit');
      unit.dataset.id = d.id;
      const active = state.selected === d.id;
      const node = button('ft-node ' + d.kind + (selectedAncestors.has(d.id) ? ' lit' : ''), '', event => {
        if (d.topic && !mobile.matches && !state.term && state.folded.has(d.id)) {
          state.selected = d.id;
          toggle(d.id, event.detail === 0);
        } else if (!preview && !mobile.matches && active && n.data.children && !state.term && !state.kind) {
          toggle(d.id, event.detail === 0);
        } else select(d.id, event.detail === 0);
      });
      node.dataset.go = d.id;
      node.setAttribute('aria-description', [kinds[d.kind], ...n.data.ancestors().reverse().slice(1,-1).map(p => p.data.label)].join(tr('，', ', ')));
      node.setAttribute('aria-current', String(active));
      if (d.kind !== 'r') node.append(mark(d.kind));
      const label = element('span', 'ft-label', d.label);
      const start = state.term ? d.label.toLowerCase().indexOf(state.term) : -1;
      if (start >= 0) label.replaceChildren(d.label.slice(0, start), element('mark', '', d.label.slice(start, start + state.term.length)), d.label.slice(start + state.term.length));
      node.append(label);
      if (d.code && d.code !== d.label) node.append(' ', element('span', 'ft-code', d.code));
      if (companies[d.code]?.visits?.length && state.kind !== 'revisited') {
        const revisit = element('span', 'ft-return', '↺');
        revisit.setAttribute('aria-hidden', 'true');
        revisit.title = tr('有回访', 'Revisited');
        node.append(revisit);
        node.setAttribute('aria-description', node.getAttribute('aria-description') + ' · ' + revisit.title);
      }
      if (brief && d.code) node.append(element('small', 'ft-brief-clue', briefClue(d)));
      else if (companies[d.code]?.pick && !preview && !mobile.matches) {
        const caption = element('small', 'ft-caption', briefClue(d));
        caption.lang = tr('zh', 'en');
        node.append(caption);
      }
      unit.append(node);
      const count = (n.data.children || []).filter(c => allowed.has(c.id)).length;
      if (brief && n.depth === 1 && !preview) {
        const expand = button('ft-fold', '+', () => showDirection(d.id));
        expand.title = tr('展开「' + d.label + '」的完整路线', 'Show full branch for ' + d.label);
        expand.setAttribute('aria-label', expand.title);
        unit.append(expand);
      } else if (!brief && count && (!preview || d.topic)) {
        const folded = state.folded.has(d.id);
        const fold = button('ft-fold' + (folded ? '' : ' open'), folded ? '+' : '−', e => toggle(d.id, e.detail === 0));
        fold.dataset.fold = d.id;
        fold.title = tr((folded ? '展开' : '收起') + '「' + d.label + '」下的 ' + count + ' 条分枝',
          (folded ? 'Expand ' : 'Collapse ') + count + (count === 1 ? ' branch under ' : ' branches under ') + d.label);
        fold.setAttribute('aria-label', fold.title);
        fold.setAttribute('aria-expanded', String(!folded));
        if (folded) fold.append(element('small', '', count));
        unit.append(fold);
      }
      frag.append(unit);
    }
    chart.append(frag);
    layout(visible, svg);
  }

  // Measure the actual labels, then reserve enough space for every subtree.
  // This follows the same branches and elbows as the standalone Fieldnotes tree.
  function layout(visible, svg) {
    const w = scroll.clientWidth;
    if (!w) return;
    const brief = overview();
    const gap = brief ? 12 : preview ? 13 : 20;
    const cols = Array(visible.height + 1).fill(0);
    const measure = () => {
      cols.fill(0);
      for (const n of rendered) {
        n.w = Math.ceil(n.box.getBoundingClientRect().width);
        if (!(brief && n.depth === 1 && !n.children)) cols[n.depth] = Math.max(n.w, cols[n.depth]);
      }
      visible.eachAfter(n => {
        if (n.depth) n.min = n.w + (n.children?.length ? gap + Math.max(...n.children.map(child => child.min)) : 0);
      });
      return Math.max(...visible.children.map(child => child.min)) + 8;
    };
    let needed = measure();
    if (w < needed && !mobile.matches) {
      chart.classList.add('dense');
      needed = measure();
    }
    const vertical = w < needed || (!brief && mobile.matches && w < Math.min(820, needed + 48));
    const line = (points, kind = '') => {
      const path = document.createElementNS(svg.namespaceURI, 'path');
      path.setAttribute('d', points);
      if (kind) path.setAttribute('class', kind);
      svg.append(path);
    };
    const style = n => selectedAncestors.has(n.data.id) ? 'lit' : 'end-' + n.data.data.kind;
    let height;
    if (vertical) {
      const indent = Math.min(26, Math.max(12, Math.floor((w - 210) / Math.max(visible.height - 1, 1))));
      let y = 5;
      for (const n of rendered) {
        if (n.depth === 1 && y > 5) y += 14;
        n.x = Math.max(2, Math.min(4 + indent * (n.depth - 1), w - n.w - 3));
        const step = Math.max(43, Math.ceil(n.box.getBoundingClientRect().height) + 6);
        n.y = y + step / 2;
        y += step;
        if (n.depth < 2) continue;
        const p = n.parent, a = p.x + (p.depth === 1 ? 13 : 10), b = n.x + 5;
        line(`M${a} ${p.y + 10} V${n.y - 7} Q${a} ${n.y} ${Math.min(a + 6, b)} ${n.y} H${b}`, style(n));
      }
      height = y + 5;
    } else {
      const space = Math.max(gap, Math.min(156, (w - 8 - cols.reduce((a, b) => a + b, 0)) / Math.max(1, cols.length - 2)));
      const left = [0, 4];
      for (let z = 2; z < cols.length; z++) left[z] = left[z - 1] + cols[z - 1] + space;
      visible.eachBefore(n => {
        if (n.depth) n.x = n.depth === 1 ? 4 : Math.max(n.parent.x + n.parent.w + gap, Math.min(left[n.depth], w - 4 - n.min));
      });
      const leaves = visible.leaves();
      const available = brief && !preview ? innerHeight - scroll.getBoundingClientRect().top - window.scrollY - 12 :
        parseFloat(getComputedStyle(scroll).maxHeight) || innerHeight - 265;
      const breaks = new Set(leaves.map(n => scopeOf(n.data))).size - 1;
      const divider = !mobile.matches && available < 600 ? 10 : 16;
      const target = Math.floor((available - 8 - divider * breaks) / leaves.length);
      const desired = brief ? Math.max(46, Math.min(58, target)) :
        preview ? Math.max(mobile.matches ? 39 : 30, Math.min(50, target)) :
        Math.max(25, Math.min(leaves.length < 8 ? 66 : 54, target));
      chart.classList.toggle('tight', desired < 34);
      // Touch controls and wrapped clues can be taller than the label itself.
      const step = Math.max(desired, ...rendered.filter(n => n.depth > 1).map(n => n.box.offsetHeight + 1));
      let y = step / 2 + 4, last;
      for (const leaf of leaves) {
        const scope = scopeOf(leaf.data);
        if (last && scope !== last) {
          line(`M0 ${y - step / 2 + divider / 2} H${w}`, 'axis');
          y += divider;
        }
        leaf.y = y;
        last = scope;
        y += step;
      }
      visible.eachAfter(n => {
        if (n.depth && n.children) n.y = (n.children[0].y + n.children.at(-1).y) / 2;
      });
      height = Math.ceil(y - step / 2 + 4);
      for (const n of rendered) {
        if (n.depth < 2) continue;
        const p = n.parent, a = p.x + p.w + 1, b = n.x + 3;
        if (p.y === n.y) {
          line(`M${a} ${p.y} H${b}`, style(n));
          continue;
        }
        const pivot = brief ? (a + b) / 2 : Math.max(a + 7, b - space * 0.55);
        const side = n.y > p.y ? 1 : -1;
        const r = Math.max(0, Math.min(12, Math.abs(n.y - p.y) / 2 - 0.2, (b - pivot) * 0.72, (pivot - a) * 0.95));
        line(`M${a} ${p.y} H${pivot - r} Q${pivot} ${p.y} ${pivot} ${p.y + side * r} V${n.y - side * r} Q${pivot} ${n.y} ${pivot + r} ${n.y} H${b}`, style(n));
      }
    }
    for (const path of svg.querySelectorAll('.lit')) svg.append(path);
    svg.setAttribute('width', w);
    svg.setAttribute('height', height);
    chart.style.height = height + 'px';
    chart.classList.toggle('vertical', vertical);
    for (const n of rendered) {
      n.box.style.left = n.x + 'px';
      n.box.style.top = n.y + 'px';
    }
  }

  function syncHash(push = false) {
    if (preview) return;
    const url = new URL(location.href);
    url.hash = state.selected || '';
    for (const [key, value] of Object.entries({mode: state.mode === 'all' ? '' : state.mode, mark: state.kind, q: input.value.trim()})) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history[push ? 'pushState' : 'replaceState'](history.state, '', url);
    if (language) {
      language.search = url.search;
      language.hash = url.hash;
    }
  }

  function reveal(id, focus = false, fold = false) {
    const unit = rendered.find(n => n.data.id === id)?.box;
    if (!unit) return;
    const rect = unit.getBoundingClientRect(), bounds = scroll.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom) {
      scroll.scrollTop += rect.top - bounds.top - (bounds.height - rect.height) / 2;
    }
    if (focus) (unit.querySelector(fold ? '.ft-fold' : '.ft-node') || unit.querySelector('.ft-node')).focus({preventScroll: true});
  }
  function returnFromSheet() {
    panel.append(note);
    if (!mobile.matches || document.activeElement === input) return;
    reveal(state.selected, true);
    const current = get('[data-go][aria-current="true"]');
    if (current && (current.getBoundingClientRect().top < 86 || current.getBoundingClientRect().bottom > innerHeight)) {
      current.scrollIntoView({block: 'center', behavior: 'instant'});
    }
  }
  function closeSheet() {
    if (!sheet.open) return;
    sheet.close();
    returnFromSheet();
  }
  function openSheet() {
    sheet.append(note);
    if (!sheet.open) sheet.showModal();
    else get('[data-close-note]').focus({preventScroll:true});
  }
  function showDirection(scope, id = scope) {
    if (scope === 'compared') {
      state.kind = '';
      state.mode = 'all';
      state.expanded = true;
      state.folded = defaults();
      for (const other of ['f', 'r', 'selected']) state.folded.add(other);
      for (const ancestor of byId.get(id).ancestors()) state.folded.delete(ancestor.id);
      state.selected = id;
      draw();
      syncHash(true);
      reveal(id, true);
      return;
    }
    state.kind = '';
    state.mode = scope;
    state.expanded = false;
    state.folded = defaults();
    for (const parent of byId.get(id).ancestors().slice(1)) state.folded.delete(parent.id);
    state.selected = id;
    draw();
    syncHash(true);
    reveal(id, true);
  }
  function select(id, keyboard = false, fromLocation = false) {
    if (!byId.has(id) || id === 'map') return;
    const target = byId.get(id);
    const grouped = scopeOf(target) === 'compared';
    if (!allowed.has(id) || (overview() && target.depth > 1 && (grouped || target.data.kind !== 'k'))) {
      state.mode = grouped ? 'all' : (target.data.code ? 'all' : scopeOf(target));
      state.kind = target.data.code && target.data.kind !== 'h' ? target.data.kind : '';
      state.term = input.value = '';
      state.expanded = grouped && !state.kind;
      state.folded = filterFolds();
    }
    for (const a of byId.get(id).ancestors().slice(1)) state.folded.delete(a.id);
    state.selected = id;
    draw();
    syncHash(!fromLocation);
    reveal(id, keyboard);
    if (mobile.matches) openSheet();
  }
  function toggle(id, focus) {
    const target = rendered.find(n => n.data.id === id);
    const oldY = target?.y;
    if (state.folded.has(id)) {
      if (preview && byId.get(id)?.data.topic) {
        for (const topic of topics) state.folded.add(topicId(topic));
        state.selected = id;
      }
      state.folded.delete(id);
    }
    else {
      state.folded.add(id);
      if (selectedAncestors.has(id)) state.selected = id;
    }
    draw();
    const newY = rendered.find(n => n.data.id === id)?.y;
    if (oldY != null && newY != null) scroll.scrollTop += newY - oldY;
    reveal(id, focus, true);
    syncHash();
  }
  function filterFolds() {
    if (state.term) return new Set();
    if (state.kind === 's') {
      const folded = new Set(topics.map(topicId));
      if (!mobile.matches && !state.selected) folded.delete(topicId(topics[0]));
      return folded;
    }
    return state.kind ? new Set() : defaults();
  }
  function filter() {
    state.selected = null;
    state.expanded = false;
    state.folded = filterFolds();
    chart.classList.remove('dense');
    draw();
    scroll.scrollTop = 0;
    syncHash();
  }
  function reset(mode = 'all') {
    closeSheet();
    state.expanded = false;
    state.mode = mode;
    state.kind = '';
    state.term = input.value = '';
    state.folded = preview ? new Set() : defaults();
    state.selected = mode === 'r' ? 'fast' : mode === 'f' ? 'graco' : initial;
    chart.classList.remove('dense');
    draw();
    scroll.scrollTop = 0;
    syncHash();
  }

  chart.addEventListener('keydown', event => {
    const id = event.target.closest('[data-go]')?.dataset.go;
    const index = rendered.findIndex(n => n.data.id === id);
    if (index < 0) return;
    const n = rendered[index];
    let to;
    switch (event.key) {
      case 'ArrowDown': to = rendered[index + 1]; break;
      case 'ArrowUp': to = rendered[index - 1]; break;
      case 'ArrowRight':
        if (overview() && n.depth === 1 && !preview) showDirection(id);
        else if (n.box.querySelector('.ft-fold') && state.folded.has(id)) { toggle(id, false); to = n; }
        else to = n.children?.[0];
        break;
      case 'ArrowLeft':
        if (!overview() && n.box.querySelector('.ft-fold') && n.children?.length) { toggle(id, false); to = n; }
        else if (n.depth > 1) to = n.parent;
        break;
      case 'Home': to = rendered[0]; break;
      case 'End': to = rendered.at(-1); break;
      default: return;
    }
    event.preventDefault();
    if (to) reveal(to.data.id, true);
  });
  get('[data-close-note]').onclick = closeSheet;
  sheet.addEventListener('click', event => {
    if (event.target === sheet && event.clientY < sheet.getBoundingClientRect().top) closeSheet();
  });
  sheet.addEventListener('close', () => {
    // Escape closes the native dialog. A click has already returned focus
    // synchronously, and the reader may now be typing in the search field.
    if (!sheet.open && sheet.contains(note)) returnFromSheet();
  });
  sheet.addEventListener('keydown', event => event.stopPropagation());
  input.addEventListener('input', () => {
    state.term = normal(input.value.trim());
    if (preview || codes.has(state.term)) { state.kind = ''; state.mode = 'all'; }
    filter();
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Enter' && state.selected) {
      // Opening the sheet moves focus to its close button. Consume this key
      // here so that the same Enter cannot activate that button too.
      event.preventDefault();
      select(state.selected, true);
    }
    if (event.key === 'Escape') { event.preventDefault(); reset(state.mode); }
  });
  for (const button of all('[data-mode]')) button.onclick = () => reset(button.dataset.mode);
  for (const button of all('button[data-kind]')) button.onclick = () => {
    if (preview) input.value = state.term = '';
    state.kind = state.kind === button.dataset.kind ? '' : button.dataset.kind;
    filter();
  };
  get('[data-clear]').onclick = () => reset(state.mode);
  if (!preview) {
    get('[data-reset]').onclick = () => reset();
    get('[data-expand]').onclick = event => {
      if (event.target.dataset.action === 'expand') {
        state.expanded = true;
        state.folded.clear();
        draw();
      } else if (state.term || state.kind) {
        state.expanded = false;
        state.folded = new Set(rendered.filter(n => n.depth === 1).map(n => n.data.id));
        draw();
      } else reset(state.mode);
      reveal(state.selected);
      syncHash();
    };
    get('[data-print]').onclick = () => window.print();
    // The screen diagram is absolutely positioned and may span multiple
    // sheets. Print just the visible outline, allowing a break between nodes.
    const paper = element('div', 'ft-paper');
    root.append(paper);
    window.addEventListener('beforeprint', () => {
      paper.replaceChildren();
      for (const n of rendered) {
        const d = n.data.data;
        const row = element('div', 'ft-line');
        row.style.setProperty('--level', n.depth - 1);
        row.append(mark(d.kind), element(n.depth === 1 || d.code ? 'strong' : 'span', '', d.label));
        if (d.code && d.code !== d.label) row.append(element('span', 'ft-code', d.code));
        paper.append(row);
      }
    });
    window.addEventListener('afterprint', () => paper.replaceChildren());
  }
  function followLocation() {
    state.expanded = false;
    const params = new URLSearchParams(location.search);
    let key = location.hash.slice(1);
    try { key = decodeURIComponent(key); } catch { /* Ignore malformed fragments. */ }
    const code = codes.get(normal(key));
    const id = byId.has(key) ? key : code && byCode(code);
    state.mode = all('[data-mode]').find(b => b.dataset.mode === params.get('mode'))?.dataset.mode || 'all';
    state.kind = all('button[data-kind]').find(b => b.dataset.kind === params.get('mark'))?.dataset.kind || '';
    input.value = params.get('q') || '';
    state.term = normal(input.value.trim());
    if (id && !state.kind && !state.term && scopeOf(byId.get(id)) === 'compared') {
      const leaf = byId.get(id).data;
      if (leaf.code && leaf.kind !== 'h') state.kind = leaf.kind;
      else state.expanded = true;
    }
    state.selected = id || (state.kind || state.term ? null : state.mode === 'r' ? 'fast' : state.mode === 'f' ? 'graco' : initial);
    state.folded = filterFolds();
    if (id && id !== 'map') for (const a of byId.get(id).ancestors().slice(1)) state.folded.delete(a.id);
    filteredTree();
    if (id && id !== 'map') {
      select(id, false, true);
    } else {
      closeSheet();
      draw();
      if (language) {
        language.search = location.search;
        language.hash = location.hash;
      }
    }
  }
  if (!preview) window.addEventListener('hashchange', followLocation);
  mobile.addEventListener('change', () => { closeSheet(); draw(); });
  narrow.addEventListener('change', () => { draw(); });
  // A preview starts hidden. A redraw can change the scroll bar width,
  // so let the observer finish measuring before touching the tree.
  let width = scroll.clientWidth;
  let resizeFrame;
  new ResizeObserver(() => {
    if (scroll.clientWidth === width || matchMedia('print').matches) return;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      width = scroll.clientWidth;
      if (width > 0) draw();
    });
  }).observe(scroll);
  if (preview) {
    state.term = normal(input.value.trim());
    state.kind = state.term ? '' : get('button[data-kind][aria-pressed=true]')?.dataset.kind || '';
    filter();
  } else followLocation();
  root.dataset.ready = 'true';
  if (!preview || document.fonts.status === 'loading') document.fonts.ready.then(() => {
    if (!matchMedia('print').matches) { draw(); reveal(state.selected); }
  });

}
