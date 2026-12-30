// Unified minimalist fuzzy search + live knowledge-graph relation studio.
// Powers both the global #search-dialog command palette and the standalone /search/ page.
import {readingTerms} from './wiki-links.js';

const HISTORY_KEY = 'nb.searchHistory';
const MAX_HISTORY = 6;
const HIGHLIGHT_NAME = 'nb-search-match';

// Bilingual finance, accounting, valuation & mathematics synonym / abbreviation / pinyin-initial bridge.
const SYNONYM_GROUPS = [
  ['pe', 'p/e', '市盈率', '倍数', 'valuation', 'multiple'],
  ['pb', 'p/b', '市净率', '净资产', 'book value'],
  ['ps', 'p/s', '市销率'],
  ['ev', '企业价值', 'ebitda', '息税折旧摊销前利润', 'ebit'],
  ['fcf', '自由现金流', '现金流', 'cash flow', 'ocf', '经营现金流', 'xjl'],
  ['capex', '资本开支', '资本支出', '折旧', 'depreciation'],
  ['roe', '净资产收益率', 'roic', '投入资本回报率', '资本回报', 'roa'],
  ['wacc', '折现率', '贴现率', 'dcf', '折现', '估值', '价值', 'valuation', 'gz'],
  ['etf', '指数基金', '指数', 'index', 'fund', 'passive'],
  ['rpo', '剩余履约义务', '积压订单', 'backlog', '递延收入', '预收款'],
  ['gmv', '商品交易总额', '抽佣', 'take rate', '平台'],
  ['float', '浮存金', '保险', 'insurance', '承保', '综合成本率'],
  ['moat', '护城河', '竞争优势', '竞争壁垒', '壁垒'],
  ['dividend', '股息', '分红', '派息', 'buyback', '回购', '股东回报'],
  ['leverage', '杠杆', '债务', 'debt', '融资', '利率', 'interest'],
  ['option', '期权', 'call', 'put', '看涨', '看跌', '波动率', 'volatility'],
  ['hedge', '对冲', 'short', '做空', '卖空', '多空', '期货', 'futures', 'perp', '永续'],
  ['bond', '债券', '固收', '国债', 'yield', '收益率', '久期'],
  ['bank', '银行', '净息差', 'nim', '存款', '贷款', '拨备', 'jpm', 'jpmorgan'],
  ['retail', '零售', '会员', '超市', 'cost', 'costco', '存货', '周转'],
  ['semi', 'semiconductor', '半导体', '晶圆', '代工', '光刻', 'tsm', 'tsmc', 'asml', 'intc', 'nvda'],
  ['cloud', '云', '算力', 'ai', 'amzn', 'amazon', 'msft', 'googl', 'meta'],
  ['buffett', '巴菲特', 'berkshire', 'brk', '伯克希尔', 'munger', '芒格'],
  ['财报', '财务报表', '三表', '利润表', '资产负债表', '现金流量表', 'accounting', 'financial statements', 'cb'],
  ['股票', '股份', '股权', 'equity', 'stock', 'share', 'gp'],
  ['组合', '仓位', '配置', '分散', 'portfolio', 'allocation', 'zh'],
  ['风险', '回撤', '波动', '不确定性', 'risk', 'drawdown', 'fx'],
  ['净利率', '毛利率', '利润率', 'margin', 'jzl', 'mll'],
  ['周转率', '营运资本', '应收', '应付', '存货', 'working capital', 'zzl'],
  ['随机过程', 'stochastic', '布朗运动', '鞅', 'martingale', 'ito', '伊藤', '概率', 'probability', 'sjgc'],
  ['代数几何', 'algebraic geometry', '概形', 'scheme', '层', 'sheaf', 'dsjh'],
  ['范畴论', 'category', '函子', 'functor', '同伦', 'homotopy', '谱', 'spectrum', 'fcl'],
  ['agent', 'ai助手', '教学', '复盘', '实验', 'lab', 'llm'],
];

const SYNONYM_MAP = new Map();
for (const group of SYNONYM_GROUPS) {
  const normGroup = group.map(s => normalize(s));
  for (const term of normGroup) {
    if (!SYNONYM_MAP.has(term)) SYNONYM_MAP.set(term, new Set());
    for (const peer of normGroup) {
      if (peer !== term) SYNONYM_MAP.get(term).add(peer);
    }
  }
}

const RELATION_KIND_LABEL = {
  main: { zh: '学习衔接', en: 'Main path' },
  knowledge: { zh: '知识支持', en: 'Supports' },
  economic: { zh: '经济联系', en: 'Economic link' },
  decision: { zh: '决策用途', en: 'Decision link' },
  research: { zh: '研究与反馈', en: 'Research feedback' },
};

const QUICK_TOPICS_ZH = [
  { label: '现金流', query: '现金流' },
  { label: '估值与折现', query: '估值 折现' },
  { label: '股票与回报', query: '股票 回报' },
  { label: '护城河', query: '护城河' },
  { label: '组合与风控', query: '组合 防线' },
  { label: 'AMZN', query: 'AMZN' },
  { label: 'TSM', query: 'TSM' },
  { label: '随机过程', query: '随机过程' },
];

const QUICK_TOPICS_EN = [
  { label: 'Stochastic', query: 'stochastic' },
  { label: 'Algebraic Geometry', query: 'algebraic geometry' },
  { label: 'Valuation', query: 'valuation' },
  { label: 'Cash Flow', query: 'cash flow' },
  { label: 'Portfolio', query: 'portfolio' },
  { label: 'Category Theory', query: 'category' },
];

const CJK_STOP = new Set([...'的是在了和与及对中把被让从向到也都很更就都而或什么怎么为什么如何哪些怎样']);

export function normalize(str) {
  return String(str || '').normalize('NFKC').replace(/[‐‑‒–—−]/g, '-').toLocaleLowerCase();
}

function isLatinToken(s) {
  return /^[a-z0-9][a-z0-9._/-]*$/i.test(s);
}

function hasCJK(s) {
  return /[\u4e00-\u9fff]/.test(s);
}

function extractLatinWords(str) {
  const matches = normalize(str).match(/[a-z0-9]{2,}/g);
  return matches ? [...new Set(matches)] : [];
}

function damerauLevenshtein(a, b, maxDist = 2) {
  const al = a.length, bl = b.length;
  if (Math.abs(al - bl) > maxDist) return maxDist + 1;
  if (a === b) return 0;
  const dp = Array.from({ length: al + 1 }, () => new Uint8Array(bl + 1));
  for (let i = 0; i <= al; i++) dp[i][0] = i;
  for (let j = 0; j <= bl; j++) dp[0][j] = j;
  for (let i = 1; i <= al; i++) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[al][bl];
}

// Ordered subsequence fuzzy matcher (fzf-inspired) with span/compactness guard.
function fuzzySubsequenceScore(needle, haystack) {
  if (!needle || !haystack || needle.length < 2 || needle.length > haystack.length) return 0;
  let ni = 0, first = -1, last = -1, consecutive = 0, maxConsec = 0, boundaryBonus = 0;
  for (let hi = 0; hi < haystack.length && ni < needle.length; hi++) {
    if (haystack[hi] === needle[ni]) {
      if (first === -1) first = hi;
      if (last === hi - 1) {
        consecutive++;
        if (consecutive > maxConsec) maxConsec = consecutive;
      } else {
        consecutive = 1;
      }
      if (hi === 0 || /[\s·\-_/()（），。、]/.test(haystack[hi - 1])) boundaryBonus += 1.5;
      last = hi;
      ni++;
    }
  }
  if (ni < needle.length) return 0;
  const span = last - first + 1;
  const maxSpan = Math.max(needle.length * 4, needle.length + 10);
  if (span > maxSpan) return 0;
  const density = needle.length / span;
  return (8 + maxConsec * 2.5 + boundaryBonus) * (0.45 + 0.55 * density);
}

// Chinese character & bigram overlap for natural rephrased or out-of-order CJK queries.
function cjkOverlapScore(token, haystack) {
  if (!hasCJK(token) || token.length < 3 || !haystack) return 0;
  const chars = [...token].filter(ch => /[\u4e00-\u9fff]/.test(ch) && !CJK_STOP.has(ch));
  if (chars.length < 2) return 0;
  const uniqueChars = [...new Set(chars)];
  let charHits = 0;
  for (const ch of uniqueChars) {
    if (haystack.includes(ch)) charHits++;
  }
  const charRatio = charHits / uniqueChars.length;

  let bigramHits = 0;
  const bigramTotal = Math.max(1, chars.length - 1);
  for (let i = 0; i < chars.length - 1; i++) {
    if (haystack.includes(chars[i] + chars[i + 1])) bigramHits++;
  }
  const bigramRatio = bigramHits / bigramTotal;
  if (bigramHits === 0 && charRatio < 0.65) return 0;
  if (bigramHits >= 1 && charRatio < 0.45) return 0;
  if (uniqueChars.length >= 3 && bigramHits === 0 && charRatio < 0.85) return 0;
  return charRatio * 10 + bigramRatio * 20 + bigramHits * 6;
}

function expandSynonyms(token) {
  const expanded = new Set();
  const direct = SYNONYM_MAP.get(token);
  if (direct) direct.forEach(t => expanded.add(t));
  if (token.length >= 2) {
    const isLat = isLatinToken(token);
    const maxDist = token.length >= 6 ? 2 : 1;
    for (const [key, peers] of SYNONYM_MAP.entries()) {
      if (key.length < 2 || key === token) continue;
      // A short ticker inside a word is not an abbreviation ("ev" in "Nisnevich").
      const embedded = token.includes(key) && !(isLat && /^[a-z]{2,3}$/i.test(key) && /^[a-z]+$/i.test(token));
      let hit = embedded || (isLat && token.length >= 3 && key.startsWith(token));
      if (!hit && isLat && isLatinToken(key) && token.length >= 4 && key.length >= 4) {
        hit = damerauLevenshtein(token, key, maxDist) <= maxDist;
      }
      if (!hit && hasCJK(token) && hasCJK(key) && token.length <= 4 && key.length > token.length) {
        hit = fuzzySubsequenceScore(token, key) > 0;
      }
      if (hit) {
        expanded.add(key);
        peers.forEach(p => { if (p !== token) expanded.add(p); });
      }
    }
  }
  return [...expanded].slice(0, 10);
}

// Shared index singleton cache across dialog & standalone search page.
let workspacePromise = null;
let workspaceCache = null;
const searchFiles = new Map();

async function loadReadingPages() {
  const index = document.getElementById('reading-search-pages');
  if (!index) return [];
  // Fall back to the inline index on cached editions of the site.
  const pages = index.content ? await fetchJSON(index.content) : JSON.parse(index.textContent || '[]');
  return Array.isArray(pages) ? pages : [];
}

function fetchJSON(path) {
  if (!searchFiles.has(path)) {
    const request = fetch(path).then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).catch(error => {
      searchFiles.delete(path);
      throw error;
    });
    searchFiles.set(path, request);
  }
  return searchFiles.get(path);
}

// The small directory and full text both use the same glossary codes.
// Prefer matching case (Dr vs DR), but accept IAS38 in place of IAS 38.
const titleKey = value => normalize(value).replace(/\s+/g, '');

// The lightweight title directory and the full index must open the same
// definition. A query for the article itself still opens the introduction.
function definitionHit(doc, query) {
  if (!doc.definitions?.length) return null;
  const key = titleKey(query);
  if (key === titleKey(doc.title) || key === titleKey(doc.translation)) return null;
  const match = doc.definitions.find(d => titleKey(d.zh) === key || titleKey(d.en) === key);
  if (!match) return null;
  return { matchType: 'heading', matchedHeading: { id: match.id, title: match[doc.lang] } };
}

const compactCode = value => value.normalize('NFKC').replace(/[\s.‐‑‒–—-]+/g, '');
const glossaryKeys = codes => (codes || []).flatMap(s => s.split(/\s*·\s*|\s+\/\s+/)).map(compactCode);
function glossaryScore(keys, query) {
  if (!keys?.length) return 0;
  const code = compactCode(query);
  if (keys.includes(code)) return 160;
  return keys.some(key => key.toLowerCase() === code.toLowerCase()) ? 155 : 0;
}

const sourceCodes = text => normalize(text).split(' ').filter(Boolean);

// Source links and cited examples answer different parts of a ticker
// lookup. Use the same destinations before and after the full index loads.
function wikiReference(doc, query, code, restricted) {
  const source = doc.wikiCodes?.includes(code);
  const key = titleKey(query);
  const example = doc.cases?.find(([name, ticker]) =>
    ticker === query || titleKey(name) === key || titleKey(name.replace(/(?: Co\.)?,.*$/, '')) === key);
  if (example) {
    const [name, ticker, id] = example;
    return {score: (source ? 100 : 96) * query.split(/\s+/).length,
      matchType: 'case', matchedHeading: {id, title: name + ' (' + ticker + ')'}, highlights: [query]};
  }
  if (source) return {score: 100, matchType: 'exact', highlights: [code]};
  if (restricted && (doc.keywords?.includes(query) || doc.aliases?.includes(query)))
    return {score: 92, matchType: 'exact', highlights: [query]};
  return null;
}

function indexTitles(rows) {
  return rows.map(term => ({
    ...term,
    wikiCodes: sourceCodes(term.codes),
    names: [term.zh, term.en, ...term.aliases].map(titleKey),
    queryTerms: (term.keywords || []).map(titleKey),
    glossaryKeys: glossaryKeys(term.glossary),
  }));
}

async function sitePagesFor(lang) {
  const index = document.getElementById('site-search-' + lang);
  const pages = await fetchJSON(index.content);
  const parser = new DOMParser();
  return pages.map(({summary = '', codes, ...row}) => {
    const plain = /[<&]/.test(summary) ? parser.parseFromString(summary, 'text/html').body.textContent : summary;
    const wiki = row.readerTerm || row.url.includes('/wiki/');
    return {
      ...row, lang, summary:plain.trim().slice(0, 220), kind:wiki ? 'wiki' : 'page',
      ...(wiki && {wikiCodes:sourceCodes(codes), glossaryKeys:glossaryKeys(row.glossary)}),
    };
  });
}

export async function loadSearchWorkspace(language = 'all') {
  // Serialize upgrades if the language changes while the first index is in flight.
  if (workspacePromise) await workspacePromise;
  if (workspaceCache && (workspaceCache.language === 'all' || workspaceCache.language === language)) {
    if (!workspaceCache.incomplete) return workspaceCache;
  }
  if (workspaceCache && workspaceCache.language !== language) language = 'all';

  workspacePromise = (async () => {
    const results = await Promise.allSettled([
      fetchJSON('/notebook/search.json'),
      fetchJSON('/notebook/search-graph.json'),
      ...['zh', 'en'].map(lang => language === 'all' || language === lang ? sitePagesFor(lang) : []),
      fetchJSON(`/${document.documentElement.lang.startsWith('en') ? 'en' : 'zh'}/fieldnotes/index.json`),
      loadReadingPages(),
    ]);

    const incomplete = results.some(result => result.status === 'rejected');
    const publishedNotebook = results[0].status === 'fulfilled' && Array.isArray(results[0].value) ? results[0].value : [];
    const graphData = results[1].status === 'fulfilled' && results[1].value && typeof results[1].value === 'object' ? results[1].value : null;
    const fieldnotes = results[4].status === 'fulfilled' && Array.isArray(results[4].value) ? results[4].value : [];
    const sitePages = [
      ...(results[2].status === 'fulfilled' && Array.isArray(results[2].value) ? results[2].value : []),
      ...(results[3].status === 'fulfilled' && Array.isArray(results[3].value) ? results[3].value : []),
      ...(results[5].status === 'fulfilled' ? results[5].value : []),
    ];

    // Index graph structures for rich relations.
    const nodesById = new Map();
    const graphEntriesById = new Map();
    const entriesByNode = new Map();
    const dependentsById = new Map();
    const edges = graphData?.edges || [];

    if (graphData) {
      for (const n of graphData.nodes || []) {
        nodesById.set(n.id, n);
        entriesByNode.set(n.id, []);
      }
      for (const ge of graphData.entries || []) {
        graphEntriesById.set(ge.id, ge);
        if (entriesByNode.has(ge.node)) entriesByNode.get(ge.node).push(ge);
        for (const pre of ge.prerequisites || []) {
          if (!dependentsById.has(pre)) dependentsById.set(pre, []);
          dependentsById.get(pre).push(ge.id);
        }
      }
    }

    const docsByKey = new Map();
    const upsert = (raw) => {
      if (!raw.url || !raw.title) return;
      const urlObj = new URL(raw.url, location.origin);
      const key = raw.kind === 'planned' ? `planned:${raw.node_id || raw.id}` : urlObj.href;
      const merged = { ...docsByKey.get(key), ...raw };
      merged.url = raw.url;
      merged.lang = merged.lang || (urlObj.pathname.startsWith('/en/') ? 'en' : 'zh');
      if (merged.url.includes('/notebook/') && !['topic', 'planned', 'company', 'research', 'reference'].includes(merged.kind)) {
        merged.kind = 'notebook';
      }
      docsByKey.set(key, merged);
    };

    for (const item of publishedNotebook) upsert(item);
    for (const item of sitePages) upsert(item);

    // Enrich published notebook entries with graph metadata & relations.
    for (const doc of docsByKey.values()) {
      const ge = doc.node_id ? graphEntriesById.get(doc.node_id) : null;
      if (ge) {
        doc.graphNode = ge.node;
        const nodeObj = nodesById.get(ge.node);
        doc.nodeShort = nodeObj?.short || '';
        doc.nodeTitle = nodeObj?.title || '';
        doc.phaseId = ge.phase_id || '';
        doc.phaseTitle = ge.phase_title || '';
        doc.routeNumber = ge.number || 0;
        doc.optional = Boolean(ge.optional);
        doc.status = ge.status || 'available';
        if (!doc.reading_profile && ge.reading_profile) doc.reading_profile = ge.reading_profile;
        doc.prerequisites = ge.prerequisites || [];
        doc.dependents = dependentsById.get(ge.id) || [];
      }
    }

    // Add 19 Knowledge Graph Topic Nodes as first-class searchable entries.
    if (graphData) {
      for (const n of graphData.nodes || []) {
        const childEntries = entriesByNode.get(n.id) || [];
        const readyCount = childEntries.filter(e => e.status === 'available').length;
        upsert({
          id: `topic-node-${n.id}`,
          node_id: `节点 ${n.id}`,
          graphNode: n.id,
          nodeShort: n.short,
          nodeTitle: n.title,
          lang: 'zh',
          kind: 'topic',
          status: readyCount > 0 ? 'available' : 'planned',
          readyCount,
          totalCount: childEntries.length,
          title: `${n.id} · ${n.title}`,
          summary: n.description,
          url: n.url,
          aliases: [n.id, n.short, ...(n.topics || [])],
          text: [...(n.topics || []), ...childEntries.map(e => `${e.id} ${e.title} ${e.goal}`)].join(' '),
          headings: childEntries
            .filter(e => e.status === 'available' && e.url)
            .slice(0, 6)
            .map(e => ({ id: '', title: `${e.id} · ${e.title}`, url: e.url })),
        });
      }

      // Add planned (not-yet-written) roadmap entries so readers searching upcoming topics see where they live.
      for (const ge of graphData.entries || []) {
        if (ge.status === 'available') continue;
        const nodeObj = nodesById.get(ge.node);
        upsert({
          id: `planned-${ge.id}`,
          node_id: ge.id,
          graphNode: ge.node,
          nodeShort: nodeObj?.short || '',
          nodeTitle: nodeObj?.title || '',
          phaseId: ge.phase_id,
          phaseTitle: ge.phase_title,
          routeNumber: ge.number,
          optional: Boolean(ge.optional),
          lang: 'zh',
          kind: 'planned',
          status: ge.status,
          title: ge.title,
          summary: ge.goal,
          url: ge.url,
          aliases: [ge.id, nodeObj?.short || '', ...(ge.scope || [])],
          text: [ge.goal, ...(ge.scope || []), ge.example || ''].join(' '),
          prerequisites: ge.prerequisites || [],
          dependents: dependentsById.get(ge.id) || [],
          reading_profile: ge.reading_profile || null,
        });
      }
    }

    for (const company of fieldnotes) {
      upsert({ ...company, id: `fieldnotes-${company.node_id}`, lang: 'all', kind: 'fieldnotes', status: 'available' });
    }

    // Precompute normalized fields & Latin word bags for fast fuzzy search.
    const docs = [...docsByKey.values()].map(doc => {
      const headings = Array.isArray(doc.headings) ? doc.headings : [];
      const aliases = Array.isArray(doc.aliases) ? [...doc.aliases] : [];
      if (doc.kind === 'wiki') {
        doc.wikiAliases = aliases.map(normalize);
        if (doc.keywords) {
          doc.wikiKeywords = doc.keywords.map(normalize);
          aliases.push(...doc.keywords);
        }
        if (doc.translation) {
          doc.pairedTitle = normalize(doc.translation);
          aliases.push(doc.translation);
        }
      }
      const aliasesText = aliases.join(' ');
      const headingText = headings.map(h => h.title).join(' ');
      const metaText = [doc.node_id, doc.graphNode, doc.nodeShort, doc.nodeTitle, doc.phaseTitle, doc.format].filter(Boolean).join(' ');
      const _title = normalize(doc.title);
      const _summary = normalize(doc.summary);
      const _headings = headings.map(h => ({ ...h, _title: normalize(h.title) }));
      const _meta = normalize(`${metaText} ${aliasesText}`);
      const _body = normalize(doc.text || '');
      const _all = `${_title} ${_meta} ${normalize(headingText)} ${_summary} ${_body}`;
      const _latinBag = extractLatinWords(`${doc.title} ${metaText} ${aliasesText} ${headingText} ${doc.summary}`);
      return { ...doc, headings: _headings, _title, _summary, _meta, _body, _all, _latinBag };
    });

    workspaceCache = {
      language,
      docs,
      wikiCodes: new Set(docs.flatMap(doc => doc.wikiCodes || [])),
      caseCodes: new Set(docs.flatMap(doc => doc.cases?.map(([,ticker]) => ticker) || [])),
      nodesById,
      graphEntriesById,
      entriesByNode,
      dependentsById,
      edges,
      incomplete,
    };
    return workspaceCache;
  })();

  try {
    return await workspacePromise;
  } finally {
    workspacePromise = null;
  }
}

export function scoreDocument(doc, rawQuery) {
  const cleaned = normalize(rawQuery.trim());
  if (!cleaned) return { score: 1, matchType: 'browse', matchedHeading: null, highlights: [] };

  // Both the selected reading and the full book index have durable Tag anchors.
  if (doc.tagReader || doc.tagCodes) {
    const code = rawQuery.trim().match(/^(?:tag\s*[:：]?\s*)?#?(G[A-HJ-NP-Z1-9]{3})$/i)?.[1].toUpperCase();
    if (code) {
      const section = doc.headings.find(h => h.id === code);
      if (section || doc.tagCodes?.includes(code)) {
        return { score: section ? 300 : 280, matchType: 'heading',
          matchedHeading: section || { id: code, title: 'Tag ' + code }, highlights: [code] };
      }
      return null;
    }
    if (doc.tagReader) {
      const section=doc.headings.find(h=>h._title.endsWith(' '+cleaned) ||
        (/^(?:[^\d ]+ )?\d+(?:\.\d+){1,3}$/.test(cleaned) && h._title.includes(' '+cleaned+' ')));
      if (section) return { score: 145, matchType: 'heading', matchedHeading: section, highlights: [cleaned] };
    }
  }
  if (doc.kind === 'wiki') {
    const definition = definitionHit(doc, cleaned);
    if (definition) return { ...definition, score: 155 * cleaned.split(/\s+/).length, highlights: [cleaned] };
    const exact = doc._title === cleaned ? 180 : doc.pairedTitle === cleaned ? 170 :
      glossaryScore(doc.glossaryKeys, rawQuery) ||
      (doc.wikiAliases?.includes(cleaned) ? 155 : doc.wikiKeywords?.includes(cleaned) ? 92 : 0);
    if (exact) {
      // Partial matches below accumulate a score for every word. Use the
      // same scale for full matches. Related keywords rank below title prefixes.
      const score = exact * cleaned.split(/\s+/).length;
      return { score, matchType: 'exact', matchedHeading: null, highlights: [cleaned] };
    }
  }
  // Support explicit node filter syntax: "node:D" or "#D"
  const rawTokens = cleaned.split(/\s+/).filter(Boolean);
  let nodeFilter = null;
  const tokens = [];
  for (const tok of rawTokens) {
    const m = tok.match(/^(?:node:|节点:|#)([a-z])$/i);
    if (m) nodeFilter = m[1].toUpperCase();
    else tokens.push(tok);
  }
  if (nodeFilter && doc.graphNode !== nodeFilter) return null;
  if (!tokens.length) {
    return { score: doc.kind === 'topic' ? 200 : 120, matchType: 'node', matchedHeading: null, highlights: [] };
  }

  let total = 0;
  let matchedHeading = null;
  let usedFuzzy = false;
  let usedSynonym = false;
  const highlights = new Set();

  for (const token of tokens) {
    let best = 0;
    let tokenReason = '';

    // 1. Exact / prefix / substring matches on high-signal fields
    if (doc._title === token) { best = Math.max(best, 140); highlights.add(token); }
    else if (doc._title.startsWith(token)) { best = Math.max(best, 105); highlights.add(token); }
    else if (doc._title.includes(token)) { best = Math.max(best, 84); highlights.add(token); }

    const compactId = normalize(doc.node_id).replace(/[-_\s]/g, '');
    const compactTok = token.replace(/[-_\s]/g, '');
    if (compactId && compactTok.length >= 2 && (compactId === compactTok || compactId.endsWith(compactTok))) {
      best = Math.max(best, 125);
      highlights.add(token);
    }

    if (doc._meta.includes(token)) { best = Math.max(best, 62); highlights.add(token); }

    for (const h of doc.headings) {
      if (h._title.includes(token)) {
        if (56 > best) {
          best = 56;
          if (!matchedHeading) matchedHeading = h;
          tokenReason = 'heading';
        }
        highlights.add(token);
      }
    }

    if (doc._summary.includes(token)) { best = Math.max(best, 38); highlights.add(token); }
    if (doc._body.includes(token)) { best = Math.max(best, 18); highlights.add(token); }

    // 2. Ordered subsequence fuzzy match on title, meta & headings
    if (best < 45 && token.length >= 2) {
      const titleFuz = fuzzySubsequenceScore(token, doc._title);
      if (titleFuz > 0) {
        const sc = Math.min(68, titleFuz * 2.4);
        if (sc > best) { best = sc; tokenReason = 'fuzzy'; }
      }
      const metaFuz = fuzzySubsequenceScore(token, doc._meta);
      if (metaFuz > 0) {
        const sc = Math.min(46, metaFuz * 1.8);
        if (sc > best) { best = sc; tokenReason = 'fuzzy'; }
      }
      for (const h of doc.headings) {
        const hf = fuzzySubsequenceScore(token, h._title);
        if (hf > 0) {
          const sc = Math.min(44, hf * 1.7);
          if (sc > best) {
            best = sc;
            if (!matchedHeading) matchedHeading = h;
            tokenReason = 'fuzzy';
          }
        }
      }
    }

    // 3. Typo-tolerant Damerau-Levenshtein match on Latin words / tickers
    if (best < 36 && isLatinToken(token) && token.length >= 3) {
      const maxDist = token.length >= 6 ? 2 : 1;
      for (const word of doc._latinBag) {
        const d = damerauLevenshtein(token, word, maxDist);
        if (d <= maxDist) {
          const sc = d === 0 ? 75 : d === 1 ? 42 : 26;
          if (sc > best) {
            best = sc;
            tokenReason = 'fuzzy';
            highlights.add(word);
          }
        }
      }
    }

    // 4. Chinese character & bigram overlap for rephrased / multi-word CJK phrases
    if (best < 48 && hasCJK(token) && token.length >= 3) {
      const titleOv = cjkOverlapScore(token, doc._title + ' ' + doc._meta);
      if (titleOv > 0) {
        const sc = Math.min(76, titleOv * 2.4);
        if (sc > best) { best = sc; tokenReason = 'fuzzy'; }
      }
      const sumOv = cjkOverlapScore(token, doc._summary + ' ' + doc.headings.map(h => h._title).join(' '));
      if (sumOv > 0) {
        const sc = Math.min(48, sumOv * 1.5);
        if (sc > best) { best = sc; tokenReason = 'fuzzy'; }
      }
    }

    // 5. Bilingual synonym & pinyin-initial bridge
    if (best < 30) {
      const peers = expandSynonyms(token);
      for (const peer of peers) {
        if (doc._title.includes(peer)) {
          if (58 > best) { best = 58; tokenReason = 'synonym'; highlights.add(peer); }
        } else if (doc._meta.includes(peer)) {
          if (44 > best) { best = 44; tokenReason = 'synonym'; highlights.add(peer); }
        } else if (doc._summary.includes(peer)) {
          if (28 > best) { best = 28; tokenReason = 'synonym'; highlights.add(peer); }
        } else if (doc._body.includes(peer)) {
          if (14 > best) { best = 14; tokenReason = 'synonym'; highlights.add(peer); }
        }
      }
    }

    if (best <= 0) return null;
    if (tokenReason === 'fuzzy') usedFuzzy = true;
    if (tokenReason === 'synonym') usedSynonym = true;
    total += best;
  }

  // Ranking priors: prefer completed articles & topic nodes over planned outlines when score ties.
  if (doc.kind === 'notebook') total += 10;
  else if (doc.kind === 'topic') total += 8;
  else if (doc.kind === 'lecture' || doc.kind === 'blog') total += 5;
  else if (doc.kind === 'planned') total -= 12;

  const matchType = matchedHeading && !usedFuzzy ? 'heading' : usedSynonym ? 'synonym' : usedFuzzy ? 'fuzzy' : 'exact';
  return { score: total, matchType, matchedHeading, highlights: [...highlights] };
}

function buildSnippet(doc, highlights) {
  const source = doc.summary || doc.text || '';
  if (!source) return '';
  if (!highlights.length) return source.slice(0, 120);

  const lowerSum = normalize(doc.summary || '');
  for (const term of highlights) {
    if (term.length >= 2 && lowerSum.includes(term)) {
      return doc.summary.slice(0, 130);
    }
  }
  const body = doc.text || '';
  const lowerBody = doc._body || '';
  for (const term of highlights) {
    if (term.length < 2) continue;
    const idx = lowerBody.indexOf(term);
    if (idx !== -1) {
      const start = Math.max(0, idx - 32);
      const end = Math.min(body.length, idx + term.length + 78);
      return (start > 0 ? '…' : '') + body.slice(start, end).trim() + (end < body.length ? '…' : '');
    }
  }
  return source.slice(0, 120);
}

// Highlight matching terms using native CSS Custom Highlight API with safe <mark> DOM fallback.
function applySearchHighlights(containers, terms) {
  const cleanTerms = [...new Set(terms.map(t => normalize(t)).filter(t => t.length >= 2))].slice(0, 8);
  const supportsCustomHighlight = typeof window !== 'undefined' && typeof Highlight !== 'undefined' && Boolean(window.CSS?.highlights);

  if (supportsCustomHighlight) {
    window.CSS.highlights.delete(HIGHLIGHT_NAME);
    if (!cleanTerms.length) return;
    const ranges = [];
    for (const root of containers) {
      if (!root) continue;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const text = node.textContent || '';
        const lower = text.toLocaleLowerCase();
        for (const term of cleanTerms) {
          let pos = lower.indexOf(term);
          while (pos !== -1 && ranges.length < 180) {
            const range = new Range();
            range.setStart(node, pos);
            range.setEnd(node, Math.min(text.length, pos + term.length));
            ranges.push(range);
            pos = lower.indexOf(term, pos + term.length);
          }
        }
        node = walker.nextNode();
      }
    }
    if (ranges.length) {
      window.CSS.highlights.set(HIGHLIGHT_NAME, new Highlight(...ranges));
    }
    return;
  }

  // Fallback for browsers without CSS.highlights: wrap matched text safely in <mark> without innerHTML.
  if (!cleanTerms.length) return;
  for (const root of containers) {
    if (!root) continue;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);
    for (const textNode of nodes) {
      if (textNode.parentElement?.tagName === 'MARK') continue;
      const text = textNode.textContent || '';
      const lower = text.toLocaleLowerCase();
      let hitTerm = null, hitPos = -1;
      for (const term of cleanTerms) {
        const p = lower.indexOf(term);
        if (p !== -1 && (hitPos === -1 || p < hitPos)) { hitPos = p; hitTerm = term; }
      }
      if (hitPos === -1 || !hitTerm) continue;
      const frag = document.createDocumentFragment();
      frag.append(text.slice(0, hitPos));
      const mark = document.createElement('mark');
      mark.className = 'search-mark';
      mark.textContent = text.slice(hitPos, hitPos + hitTerm.length);
      frag.append(mark);
      frag.append(text.slice(hitPos + hitTerm.length));
      textNode.replaceWith(frag);
    }
  }
}

export function clearSearchHighlights() {
  if (typeof window !== 'undefined' && window.CSS?.highlights) {
    window.CSS.highlights.delete(HIGHLIGHT_NAME);
  }
}

function readHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter(s => typeof s === 'string' && s.trim()).slice(0, MAX_HISTORY) : [];
  } catch {
    return [];
  }
}

function saveHistory(query) {
  const q = String(query || '').trim();
  if (q.length < 2) return;
  try {
    const next = [q, ...readHistory().filter(item => item !== q)].slice(0, MAX_HISTORY);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {}
}

function clearHistory() {
  try { localStorage.removeItem(HISTORY_KEY); } catch {}
}

function readLastArticle() {
  const candidates = [];
  for (const [key, scope] of [['nb.last', 'notebook'], ['nb.accounting.last', 'accounting']]) {
    try {
      const item = JSON.parse(localStorage.getItem(key) || 'null');
      if (item && item.url && item.title) {
        const expected = scope === 'accounting' ? '/accounting/' : '/notebook/';
        if (String(item.url).includes(expected)) {
          candidates.push({ ...item, scope: item.scope || scope, ts: Number(item.ts || 0) });
        }
      }
    } catch {}
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => b.ts - a.ts);
  return candidates[0];
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function kindMeta(kind, zh) {
  const map = {
    fieldnotes: zh ? '田野笔记' : 'Fieldnotes',
    notebook: zh ? '投资笔记' : 'Investment note',
    accounting: zh ? '会计学原理' : 'Accounting',
    topic: zh ? '知识节点' : 'Topic node',
    lecture: zh ? '数学讲义' : 'Mathematics',
    wiki: 'Wiki',
    blog: 'Blog',
    planned: zh ? '规划大纲' : 'Planned',
    company: zh ? '公司资料' : 'Company',
    research: zh ? '研究记录' : 'Research',
    reference: zh ? '基础参考' : 'Reference',
    page: zh ? '页面' : 'Page',
  };
  return map[kind] || (zh ? '投资笔记' : 'Note');
}

function getRelationsForDoc(doc, ws) {
  if (!doc || !ws) return { prereqs: [], next: [], siblings: [], graphNodes: [], collectionPeers: [] };
  const prereqs = [];
  const next = [];
  const siblings = [];
  const graphNodes = [];
  const collectionPeers = [];

  if (doc.kind === 'topic' && doc.graphNode) {
    const childList = ws.entriesByNode.get(doc.graphNode) || [];
    for (const child of childList) {
      siblings.push({ id: child.id, title: child.title, url: child.url, status: child.status, number: child.number });
    }
    for (const edge of ws.edges) {
      if (edge.to === doc.graphNode) {
        const src = ws.nodesById.get(edge.from);
        if (src) graphNodes.push({ id: src.id, short: src.short, title: src.title, dir: 'in', kind: edge.kind, label: edge.label, url: src.url });
      } else if (edge.from === doc.graphNode) {
        const dst = ws.nodesById.get(edge.to);
        if (dst) graphNodes.push({ id: dst.id, short: dst.short, title: dst.title, dir: 'out', kind: edge.kind, label: edge.label, url: dst.url });
      }
    }
    return { prereqs, next, siblings: siblings.slice(0, 7), graphNodes: graphNodes.slice(0, 6), collectionPeers };
  }

  if (doc.graphNode) {
    for (const pid of doc.prerequisites || []) {
      const target = ws.graphEntriesById.get(pid);
      if (target) prereqs.push({ id: target.id, title: target.title, url: target.url, status: target.status });
    }
    for (const did of doc.dependents || []) {
      const target = ws.graphEntriesById.get(did);
      if (target) next.push({ id: target.id, title: target.title, url: target.url, status: target.status });
    }
    const peers = (ws.entriesByNode.get(doc.graphNode) || []).filter(e => e.id !== doc.node_id);
    for (const peer of peers.slice(0, 5)) {
      siblings.push({ id: peer.id, title: peer.title, url: peer.url, status: peer.status });
    }
    for (const edge of ws.edges) {
      if (edge.from === doc.graphNode) {
        const dst = ws.nodesById.get(edge.to);
        if (dst) graphNodes.push({ id: dst.id, short: dst.short, title: dst.title, dir: 'out', kind: edge.kind, label: edge.label, url: dst.url });
      } else if (edge.to === doc.graphNode) {
        const src = ws.nodesById.get(edge.from);
        if (src) graphNodes.push({ id: src.id, short: src.short, title: src.title, dir: 'in', kind: edge.kind, label: edge.label, url: src.url });
      }
    }
    return {
      prereqs: prereqs.slice(0, 4),
      next: next.slice(0, 4),
      siblings: siblings.slice(0, 4),
      graphNodes: graphNodes.slice(0, 5),
      collectionPeers,
    };
  }

  // Accounting chapters, mathematics lectures & Blog posts: suggest same-collection peers.
  if (doc.kind === 'accounting' || doc.kind === 'lecture' || doc.kind === 'blog') {
    const peers = ws.docs.filter(d => d.kind === doc.kind && d.url !== doc.url && d.lang === doc.lang);
    for (const peer of peers.slice(0, 5)) {
      collectionPeers.push({ title: peer.title, url: peer.url, format: peer.format || '' });
    }
  }
  return { prereqs, next, siblings, graphNodes, collectionPeers };
}

export function mountSearchUI(root, options = {}) {
  if (!root) return null;
  const zh = options.zh ?? document.documentElement.lang.startsWith('zh');
  const t = (a, b) => (zh ? a : b);
  const mode = options.mode || 'dialog'; // 'dialog' | 'page'
  const onNavigate = options.onNavigate || null;

  const input = root.querySelector('[data-search-input]');
  const mathContext = /^\/(?:zh|en)\/(?:notes|wiki)\//.test(location.pathname);
  const topics = mathContext ? [
    t('射影直线','Projective line'), 'Nisnevich', 'G7QF', 'Brown–Gersten',
    t('缩积','Smash product'), t('挖点仿射空间','Punctured affine spaces')
  ].map(label=>({label,query:label})) : (zh ? QUICK_TOPICS_ZH : QUICK_TOPICS_EN);
  if (mathContext) {
    input.placeholder=t('输入术语、Tag 或命题编号…','Term, Tag or proposition number…');
    input.setAttribute('aria-label',t('搜索术语、Tag、命题编号及全站内容','Search terms, Tags, theorem numbers and the whole site'));
  }
  const clearBtn = root.querySelector('[data-search-clear]');
  const langSelect = root.querySelector('[data-search-lang]');
  const kindButtons = [...root.querySelectorAll('[data-search-kind]')];
  const statusEl = root.querySelector('[data-search-status]');
  const resultsEl = root.querySelector('[data-search-results]');
  const inspectorEl = root.querySelector('[data-search-inspector]');
  const fullPageLink = root.querySelector('[data-search-fullpage]');

  let workspace = null;
  let nearby = new Map();
  let activeKind = 'all';
  let activeIndex = 0;
  let renderedItems = [];
  let activeHighlights = [];
  let lastCompositionEndAt = null;
  let searchTimer = 0;
  let titles = [];
  let selectedUrl = '';
  options.wikiTitles?.then(rows => {
    titles = indexTitles(rows);
    if (!workspace || workspace.incomplete) render(true);
  });

  function syncUrlAndControls() {
    const qVal = input.value.trim();
    if (clearBtn) clearBtn.hidden = !qVal;
    if (fullPageLink) {
      const base = zh ? '/zh/search/' : '/en/search/';
      const params = new URLSearchParams();
      if (qVal) params.set('q', qVal);
      if (activeKind !== 'all') params.set('kind', activeKind);
      if (langSelect && langSelect.value !== (zh ? 'zh' : 'en')) params.set('lang', langSelect.value);
      const qs = params.toString();
      fullPageLink.href = qs ? `${base}?${qs}` : base;
    }
    if (mode === 'page') {
      const params = new URLSearchParams();
      if (qVal) params.set('q', qVal);
      if (activeKind !== 'all') params.set('kind', activeKind);
      if (langSelect && langSelect.value !== (zh ? 'zh' : 'en')) params.set('lang', langSelect.value);
      const qs = params.toString();
      history.replaceState(null, '', qs ? `${location.pathname}?${qs}` : location.pathname);
    }
  }

  function runQuery(queryText) {
    input.value = queryText;
    input.focus();
    render();
  }

  function openEntry(url, queryText) {
    if (queryText) saveHistory(queryText);
    clearSearchHighlights();
    if (onNavigate) onNavigate(url);
    else location.href = url;
  }

  function renderInspector(item) {
    if (!inspectorEl) return;
    inspectorEl.replaceChildren();
    if (!item) {
      const empty = el('div', 'search-ins-empty');
      empty.append(
        el('p', 'search-ins-kicker', t('关联与预览', 'PREVIEW & RELATIONS')),
        el('h3', '', t('选中左侧任意结果', 'Select any result')),
        el('p', 'search-ins-hint', t('上下键切换条目时，这里会同步展示摘要、本篇小节直达，以及它在知识图谱中的上下游关联。', 'Use arrow keys to inspect summaries, section anchors, and knowledge graph relations here.'))
      );
      inspectorEl.append(empty);
      return;
    }

    const { doc, matchedHeading } = item;
    const rel = getRelationsForDoc(doc, workspace);

    // 1. Header & metadata
    const head = el('div', 'search-ins-head');
    const meta = el('div', 'search-ins-meta');
    meta.append(el('span', 'search-ins-kind', kindMeta(doc.kind, zh)));
    if (doc.node_id && doc.kind !== 'topic') meta.append(el('span', 'search-ins-code', doc.node_id));
    if (doc.routeNumber) meta.append(el('span', 'search-ins-code', t(`第 ${String(doc.routeNumber).padStart(2, '0')} 篇`, `No. ${doc.routeNumber}`)));
    if (doc.reading_profile?.difficulty) {
      meta.append(el('span', 'search-ins-pill', `${doc.reading_profile.difficulty} · ${doc.reading_profile.depth}`));
    }
    if (doc.kind === 'planned') meta.append(el('span', 'search-ins-pill is-planned', t('规划中', 'Planned')));
    head.append(meta);

    head.append(el('h3', 'search-ins-title', doc.title));
    if (doc.phaseTitle) head.append(el('p', 'search-ins-phase', doc.phaseTitle));
    const summary = item.matchType === 'case' ? matchedHeading.title : doc.summary;
    if (summary) head.append(el('p', 'search-ins-summary', summary));

    const actions = el('div', 'search-ins-actions');
    const primary = el('a', 'search-ins-primary');
    primary.href = matchedHeading?.id ? `${doc.url}#${matchedHeading.id}` : doc.url;
    if (doc.format === 'PDF') { primary.target = '_blank'; primary.rel = 'noopener'; }
    primary.textContent = doc.kind === 'fieldnotes'
      ? t('在探索树中查看 →', 'Open in the exploration tree →')
      : doc.kind === 'topic'
        ? t('在图谱中打开节点 →', 'Open node in graph →')
        : doc.kind === 'planned'
          ? t('查看所属卷次大纲 →', 'View volume outline →')
          : doc.format === 'PDF'
            ? t('打开 PDF 讲义 ↗', 'Open PDF lecture ↗')
            : t('打开阅读 ↵', 'Open entry ↵');
    primary.addEventListener('click', () => { saveHistory(input.value); clearSearchHighlights(); });
    actions.append(primary);

    if (doc.graphNode && doc.kind !== 'topic') {
      const pivotBtn = el('button', 'search-ins-ghost', t(`聚焦节点 ${doc.graphNode} · ${doc.nodeShort}`, `Filter node ${doc.graphNode}`));
      pivotBtn.type = 'button';
      pivotBtn.addEventListener('click', () => runQuery(`node:${doc.graphNode}`));
      actions.append(pivotBtn);
    }
    head.append(actions);
    inspectorEl.append(head);

    // 2. Sections direct jump (for articles) or Topic entries (for topic nodes)
    if (doc.headings && doc.headings.length) {
      const secBlock = el('div', 'search-ins-block');
      secBlock.append(el('p', 'search-ins-label', doc.kind === 'topic' ? t('节点内已发布篇目', 'PUBLISHED IN THIS NODE') : t('本篇小节直达', 'JUMP TO SECTION')));
      const list = el('ul', 'search-ins-sections');
      const ordered = matchedHeading
        ? [matchedHeading, ...doc.headings.filter(h => h !== matchedHeading)]
        : doc.headings;
      const secLimit = mode === 'dialog' ? 3 : 5;
      for (const h of ordered.slice(0, secLimit)) {
        const li = el('li');
        const a = el('a', h === matchedHeading ? 'is-matched' : '');
        a.href = h.url || `${doc.url}#${h.id}`;
        a.append(el('span', '', h.title), el('span', 'search-ins-arrow', '→'));
        a.addEventListener('click', () => { saveHistory(input.value); clearSearchHighlights(); });
        li.append(a);
        list.append(li);
      }
      secBlock.append(list);
      inspectorEl.append(secBlock);
    }

    // 3. Knowledge Graph Relations & Related Items
    const hasGraphRel = rel.prereqs.length || rel.next.length || rel.siblings.length || rel.graphNodes.length || rel.collectionPeers.length;
    if (hasGraphRel) {
      const relBlock = el('div', 'search-ins-block');
      relBlock.append(el('p', 'search-ins-label', doc.graphNode ? t('知识图谱关联', 'KNOWLEDGE GRAPH RELATIONS') : t('同系列关联', 'RELATED ITEMS')));

      const addEntryGroup = (headingText, arrowChar, items) => {
        if (!items.length) return;
        const sub = el('div', 'search-rel-group');
        sub.append(el('span', 'search-rel-sub', headingText));
        const ul = el('ul', 'search-rel-list');
        for (const it of items) {
          const li = el('li');
          const a = el('a', it.status === 'planned' ? 'is-planned' : '');
          a.href = it.url;
          const badge = el('span', 'search-rel-dir', arrowChar);
          badge.setAttribute('aria-hidden', 'true');
          const textWrap = el('span', 'search-rel-text', it.title);
          const idTag = el('span', 'search-rel-id', it.status === 'planned' ? t('规划', 'Plan') : (it.id || it.format || ''));
          a.append(badge, textWrap, idTag);
          a.addEventListener('click', () => { saveHistory(input.value); clearSearchHighlights(); });
          li.append(a);
          ul.append(li);
        }
        sub.append(ul);
        relBlock.append(sub);
      };

      addEntryGroup(t('上游先修', 'Prerequisites'), '←', rel.prereqs);
      addEntryGroup(t('下游延伸', 'Builds into'), '→', rel.next);
      if (doc.kind !== 'topic') addEntryGroup(t('同主题篇目', 'Same topic'), '·', rel.siblings);
      addEntryGroup(t('更多内容', 'More in collection'), '·', rel.collectionPeers);

      if (rel.graphNodes.length) {
        const nodeWrap = el('div', 'search-rel-group');
        nodeWrap.append(el('span', 'search-rel-sub', t('关联知识节点（点击可按节点检索）', 'Connected topic nodes')));
        const chips = el('div', 'search-rel-nodes');
        for (const gn of rel.graphNodes) {
          const btn = el('button', 'search-rel-node-chip');
          btn.type = 'button';
          const kindText = RELATION_KIND_LABEL[gn.kind]?.[zh ? 'zh' : 'en'] || '';
          btn.title = `${kindText ? kindText + ' · ' : ''}${gn.label}`;
          btn.append(
            el('span', 'search-rel-node-dir', gn.dir === 'in' ? '←' : '→'),
            el('strong', '', `${gn.id} · ${gn.short}`)
          );
          btn.addEventListener('click', () => runQuery(`node:${gn.id}`));
          chips.append(btn);
        }
        nodeWrap.append(chips);
        relBlock.append(nodeWrap);
      }

      inspectorEl.append(relBlock);
    }

    const hlTargets = [
      ...resultsEl.querySelectorAll('.search-hit-title, .search-hit-snippet'),
      ...(inspectorEl ? inspectorEl.querySelectorAll('.search-ins-title, .search-ins-summary, .search-ins-sections a') : []),
    ];
    applySearchHighlights(hlTargets, activeHighlights);
  }

  function setActiveIndex(nextIndex, scrollIntoView = false) {
    if (!renderedItems.length) {
      activeIndex = -1;
      input.removeAttribute('aria-activedescendant');
      renderInspector(null);
      return;
    }
    const clamped = Math.max(0, Math.min(nextIndex, renderedItems.length - 1));
    activeIndex = clamped;
    if (scrollIntoView) selectedUrl = renderedItems[activeIndex].doc.url;
    const rows = [...resultsEl.querySelectorAll('a.search-result[data-search-index]')];
    rows.forEach(row => {
      const isAct = Number(row.dataset.searchIndex) === activeIndex;
      row.classList.toggle('is-active', isAct);
      row.setAttribute('aria-selected', String(isAct));
      if (isAct) {
        input.setAttribute('aria-activedescendant', row.id);
        if (scrollIntoView) row.scrollIntoView({ block: 'nearest' });
      }
    });
    renderInspector(renderedItems[activeIndex]);
  }

  function createResultRow(item, flatIndex) {
    const { doc, matchType, matchedHeading, highlights } = item;
    const a = el('a', 'search-result' + (doc.kind === 'planned' ? ' is-planned' : ''));
    a.id = `${root.id || 'search'}-opt-${flatIndex}`;
    a.href = matchedHeading?.id ? `${doc.url}#${matchedHeading.id}` : doc.url;
    if (doc.format === 'PDF') { a.target = '_blank'; a.rel = 'noopener'; }
    a.setAttribute('role', 'option');
    a.setAttribute('aria-selected', 'false');
    a.dataset.searchIndex = String(flatIndex);

    const top = el('div', 'search-result-meta');
    top.append(el('span', `search-result-kind is-${doc.kind}`, kindMeta(doc.kind, zh)));
    const infoBits = [];
    if (doc.node_id && doc.kind !== 'topic') infoBits.push(doc.node_id);
    if (doc.graphNode && doc.nodeShort && doc.kind !== 'topic') infoBits.push(`${doc.graphNode}·${doc.nodeShort}`);
    if (doc.format) infoBits.push(doc.format);
    if (doc.kind === 'topic' && typeof doc.readyCount === 'number') {
      infoBits.push(t(`${doc.readyCount}/${doc.totalCount} 篇可读`, `${doc.readyCount}/${doc.totalCount} ready`));
    }
    if (langSelect?.value === 'all') infoBits.push(doc.lang === 'all' ? t('双语图谱', 'Graph') : doc.lang === 'zh' ? '中文' : 'EN');
    if (infoBits.length) top.append(el('span', 'search-result-info', infoBits.join(' · ')));

    if (matchType === 'fuzzy') top.append(el('span', 'search-match-tag', t('模糊匹配', 'Fuzzy')));
    else if (matchType === 'synonym') top.append(el('span', 'search-match-tag', t('关联词', 'Related')));
    else if (matchType === 'case') top.append(el('span', 'search-match-tag is-sec', t('案例', 'Case')));
    else if (matchType === 'heading' && matchedHeading) top.append(el('span', 'search-match-tag is-sec', t('小节命中', 'Section')));

    const title = el('strong', 'search-hit-title', doc.title);
    const snippetText = matchType === 'case' ? matchedHeading.title : matchedHeading
      ? `${t('匹配小节', 'Section')}：${matchedHeading.title}`
      : buildSnippet(doc, highlights);
    const snippet = el('p', 'search-hit-snippet', snippetText);
    const arrow = el('span', 'search-result-arrow', doc.format === 'PDF' ? '↗' : '→');
    arrow.setAttribute('aria-hidden', 'true');

    a.append(top, title, snippet, arrow);
    a.addEventListener('pointerenter', () => {
      if (activeIndex !== flatIndex) setActiveIndex(flatIndex, false);
    });
    a.addEventListener('focus', () => {
      selectedUrl = doc.url;
      if (activeIndex !== flatIndex) setActiveIndex(flatIndex, false);
    });
    a.addEventListener('click', () => {
      saveHistory(input.value);
      clearSearchHighlights();
    });
    return a;
  }

  function renderExploreState(docs) {
    const frag = document.createDocumentFragment();
    renderedItems = [];
    activeHighlights = [];

    // 1. Continue reading banner (from nb.last)
    const last = readLastArticle();
    if (last && last.url && last.title) {
      const resumeWrap = el('div', 'search-explore-block');
      resumeWrap.append(el('p', 'search-group-head', t('继续上次阅读', 'CONTINUE READING')));
      const resumeLink = el('a', 'search-resume-card');
      resumeLink.href = last.url;
      const seriesTag = last.scope === 'accounting' ? t('会计学', 'AC') : t('投资笔记', 'NB');
      resumeLink.append(
        el('span', 'search-resume-num', last.number ? `${seriesTag} · NO. ${String(last.number).padStart(2, '0')}` : seriesTag),
        el('strong', '', last.title),
        el('span', 'search-resume-go', '→')
      );
      resumeWrap.append(resumeLink);
      frag.append(resumeWrap);
    }

    // 2. Recent searches
    const history = readHistory();
    if (history.length) {
      const histBlock = el('div', 'search-explore-block');
      const headRow = el('div', 'search-group-head-row');
      headRow.append(el('p', 'search-group-head', t('最近搜索', 'RECENT SEARCHES')));
      const clearHistBtn = el('button', 'search-text-btn', t('清空', 'Clear'));
      clearHistBtn.type = 'button';
      clearHistBtn.addEventListener('click', () => { clearHistory(); render(); });
      headRow.append(clearHistBtn);
      histBlock.append(headRow);
      const chips = el('div', 'search-quick-chips');
      for (const h of history) {
        const chip = el('button', 'search-quick-chip', h);
        chip.type = 'button';
        chip.addEventListener('click', () => runQuery(h));
        chips.append(chip);
      }
      histBlock.append(chips);
      frag.append(histBlock);
    }

    // 3. Curated quick topics
    const topicBlock = el('div', 'search-explore-block');
    topicBlock.append(el('p', 'search-group-head', t('快捷检索主题（支持模糊、代码与中英互搜）', 'QUICK TOPICS · FUZZY & BILINGUAL')));
    const quickChips = el('div', 'search-quick-chips');
    for (const qt of topics) {
      const chip = el('button', 'search-quick-chip is-topic', qt.label);
      chip.type = 'button';
      chip.addEventListener('click', () => runQuery(qt.query));
      quickChips.append(chip);
    }
    topicBlock.append(quickChips);
    frag.append(topicBlock);

    // 4. Structured browse list (grouped by category, hover/arrow populates right-pane relations!)
    const localTerms = docs.filter(d => d.readingLink)
      .sort((a,b) => a.readingLink.distance - b.readingLink.distance || a.readingLink.order - b.readingLink.order);
    const sections = [
      { key: 'fieldnotes', title: t('田野笔记', 'FIELDNOTES'), items: docs.filter(d => d.kind === 'fieldnotes').slice(0, activeKind === 'fieldnotes' ? undefined : 4) },
      { key: 'notebook', title: t('投资学笔记 · 近期与核心', 'INVESTMENT NOTES'), items: docs.filter(d => d.kind === 'notebook').slice(0, 8) },
      { key: 'accounting', title: t('基础会计学原理', 'ACCOUNTING PRINCIPLES'), items: docs.filter(d => d.kind === 'accounting').slice(0, 6) },
      { key: 'topic', title: t('知识图谱主题节点', 'TOPIC NODES'), items: docs.filter(d => d.kind === 'topic').slice(0, 6) },
      { key: 'lecture', title: t('数学讲义', 'MATHEMATICS LECTURES'), items: docs.filter(d => d.kind === 'lecture').slice(0, 5) },
      { key: 'wiki', title: localTerms.length ? t('本页相关词条 · Wiki', 'Wiki · On this page') : 'Wiki',
        items: localTerms.length ? localTerms.slice(0, activeKind === 'wiki' ? undefined : 6) :
          docs.filter(d => d.kind === 'wiki').slice(0, 6) },
      { key: 'blog', title: 'BLOG', items: docs.filter(d => d.kind === 'blog').slice(0, 4) },
      { key: 'planned', title: t('规划大纲', 'PLANNED ROADMAP'), items: docs.filter(d => d.kind === 'planned').slice(0, 6) },
    ];

    if(mathContext)sections.sort((a,b)=>Number(['lecture','wiki'].includes(b.key))-Number(['lecture','wiki'].includes(a.key)));
    if(localTerms.length)sections.sort((a,b)=>Number(b.key==='wiki')-Number(a.key==='wiki'));
    for (const sec of sections) {
      if (activeKind !== 'all' && activeKind !== sec.key) continue;
      if (!sec.items.length) continue;
      const group = el('div', 'search-result-group');
      group.append(el('p', 'search-group-head', `${sec.title} · ${sec.items.length}`));
      for (const doc of sec.items) {
        const entry = { doc, score: 1, matchType: 'browse', matchedHeading: null, highlights: [] };
        const idx = renderedItems.length;
        renderedItems.push(entry);
        group.append(createResultRow(entry, idx));
      }
      frag.append(group);
    }

    resultsEl.replaceChildren(frag);
    if (statusEl) {
      const totalAvail = docs.filter(d => d.kind !== 'planned').length;
      statusEl.textContent = t(`已索引 ${totalAvail} 篇可读内容与 ${workspace.nodesById.size} 个知识节点`, `${totalAvail} readable items indexed`);
    }
    setActiveIndex(renderedItems.length ? 0 : -1, false);
  }

  function updateFilterCounts(scoredAll) {
    const counts = { all: scoredAll.length, fieldnotes: 0, notebook: 0, accounting: 0, topic: 0, lecture: 0, wiki: 0, blog: 0, planned: 0 };
    for (const item of scoredAll) {
      const k = item.doc.kind;
      if (k in counts) counts[k]++;
    }
    for (const btn of kindButtons) {
      const k = btn.dataset.searchKind;
      let badge = btn.querySelector('.search-kind-count');
      if (!badge) {
        badge = el('span', 'search-kind-count');
        btn.append(badge);
      }
      badge.textContent = String(counts[k] ?? 0);
    }
  }

  function titleHits(query, lang, lookup, restricted) {
    // A book tag may also identify a Wiki source. Wait for the actual passage when searching across collections.
    if (activeKind !== 'wiki' && restricted && /^g[a-z0-9]{3}$/.test(lookup)) return [];
    const key = titleKey(query);
    const langs = (lang === 'all' ? ['zh', 'en'] : [lang]).filter(language =>
      !workspace?.docs.some(d => d.kind === 'wiki' && d.lang === language));
    const hits = [];
    if (!langs.length) return hits;
    for (const term of titles) {
      const code = glossaryScore(term.glossaryKeys, query);
      const reference = wikiReference(term, query, lookup, restricted);
      if (!reference && (restricted || (!code && !term.names.some(name => name.includes(key)) &&
          !term.queryTerms.some(word => word.includes(key))))) continue;
      for (const language of langs) {
        const ref = nearby.get(term.slug);
        const doc = {
          kind: 'wiki', lang: language, title: term[language],
          translation: language === 'zh' ? term.en : term.zh, definitions: term.definitions,
          summary: code ? term.glossary.join(' · ') : (language === 'zh' ? term.en : term.zh),
          url: term.readerURL ? term.readerURL + (language === 'en' ? '#def' : '') :
            '/' + language + '/wiki/' + term.slug + '/' + (ref?.search || ''),
        };
        if (reference) {
          hits.push({doc, ...reference});
          continue;
        }
        const title = titleKey(doc.title);
        const definition = definitionHit(doc, query);
        // Keep the same title precedence while the full search index is loading.
        const score = title === key ? 180 : titleKey(doc.translation) === key ? 170 :
          code || (definition || term.names.includes(key) ? 155 :
          title.startsWith(key) ? 105 : term.queryTerms.includes(key) ? 92 : 62);
        hits.push({doc, ...definition, score, highlights: [query]});
      }
    }
    if (lang === 'en') hits.sort((a, b) => a.doc.title.localeCompare(b.doc.title, 'en'));
    return hits;
  }

  function render(keepSelection = false) {
    syncUrlAndControls();
    if (!keepSelection) selectedUrl = '';

    const lang = langSelect ? langSelect.value : (zh ? 'zh' : 'en');
    const langDocs = (workspace?.docs || []).filter(d => lang === 'all' || d.lang === 'all' || d.lang === lang)
      .map(doc => {
        if (!nearby.size || doc.kind !== 'wiki') return doc;
        const ref = nearby.get(doc.url.split('/')[3]);
        return ref ? {...doc, url:doc.url + ref.search, readingLink:ref} : doc;
      });
    const qText = input.value.trim();

    if (!qText && workspace) {
      updateFilterCounts(langDocs.map(doc => ({ doc })));
      renderExploreState(langDocs);
      resultsEl.scrollTop = 0;
      return;
    }

    const partial = !workspace || workspace.incomplete;
    const code = normalize(qText).replace(/^(?:tag\s*[:：]?\s*|#)(?=g[a-z0-9]{3}$)/, '');
    const byCode = workspace?.wikiCodes.has(code) || workspace?.caseCodes.has(qText) ||
      (partial && titles.some(term => term.wikiCodes.includes(code) ||
        term.cases?.some(([,ticker]) => ticker === qText)));
    const scoredAll = qText && partial ? titleHits(qText, lang, code, byCode) : [];
    const query = qText.replace(/^(ASC|ASU|IFRS|IAS|HKFRS|HKAS|CAS)(?=\d)/i, '$1 ');
    for (const doc of langDocs) {
      if (doc.kind === 'wiki') {
        const reference = wikiReference(doc, qText, code, byCode);
        if (reference) scoredAll.push({doc, ...reference});
        if (reference || byCode) continue;
      }
      const res = scoreDocument(doc, query);
      if (res) scoredAll.push({ doc, ...res });
    }
    scoredAll.sort((a, b) => b.score - a.score || (a.doc.routeNumber || 999) - (b.doc.routeNumber || 999));

    if (workspace) updateFilterCounts(scoredAll);

    const filtered = activeKind === 'all' ? scoredAll : scoredAll.filter(item => item.doc.kind === activeKind);
    renderedItems = [];
    if (!workspace && !filtered.length) {
      resultsEl.replaceChildren();
      input.removeAttribute('aria-activedescendant');
      inspectorEl?.replaceChildren();
      if (statusEl) statusEl.textContent = titles.length && !qText && ['all','wiki'].includes(activeKind)
        ? t('可先查 Wiki 词名、缩写或准则号', 'Search Wiki terms, codes or standards')
        : t('正在载入全文索引…', 'Loading full text…');
      return;
    }
    const highlightBag = new Set(normalize(qText).split(/\s+/).filter(tok => tok.length >= 2 && !/^(?:node:|节点:|#)/i.test(tok)));
    filtered.slice(0, 12).forEach(it => it.highlights.forEach(h => highlightBag.add(h)));
    activeHighlights = [...highlightBag];

    const frag = document.createDocumentFragment();
    if (!filtered.length) {
      const empty = el('div', 'search-empty');
      empty.append(
        el('strong', '', t(`未找到“${qText}”的直接或模糊匹配`, `No matches for "${qText}"`)),
        el('p', '', mathContext ? t('可以试试术语的另一种写法，也可以输入 G7QF 或 1.4.6。','Try another name for the term, or enter G7QF or 1.4.6.')
          : t('可以缩短关键词、换用英文缩写（如 FCF / ROE / DCF），或从下方主题继续探索。', 'Try a shorter keyword, switch languages, or pick a topic below.'))
      );
      const chips = el('div', 'search-quick-chips is-centered');
      for (const qt of topics.slice(0,5)) {
        const chip = el('button', 'search-quick-chip is-topic', qt.label);
        chip.type = 'button';
        chip.addEventListener('click', () => runQuery(qt.query));
        chips.append(chip);
      }
      empty.append(chips);
      frag.append(empty);
      resultsEl.replaceChildren(frag);
      if (statusEl) statusEl.textContent = t('0 项匹配', '0 matches');
      setActiveIndex(-1, false);
      clearSearchHighlights();
      return;
    }

    const capped = filtered.slice(0, workspace ? 48 : 8);
    if (activeKind === 'all') {
      const groupOrder = [
        { key: 'fieldnotes', label: t('田野笔记', 'FIELDNOTES') },
        { key: 'notebook', label: t('投资学笔记', 'INVESTMENT NOTES') },
        { key: 'accounting', label: t('基础会计学原理', 'ACCOUNTING PRINCIPLES') },
        { key: 'topic', label: t('知识图谱节点', 'TOPIC NODES') },
        { key: 'lecture', label: t('数学讲义', 'MATHEMATICS') },
        { key: 'wiki', label: t('Wiki', 'WIKI') },
        { key: 'blog', label: 'BLOG' },
        { key: 'planned', label: t('规划大纲', 'PLANNED ROADMAP') },
      ];
      const bestKind = capped[0]?.doc.kind;
      if (['lecture', 'wiki'].includes(bestKind)) {
        const rank = kind => kind === bestKind ? 0 : mathContext && ['lecture','wiki'].includes(kind) ? 1 : 2;
        groupOrder.sort((a,b)=>rank(a.key)-rank(b.key));
      }
      const used = new Set();
      for (const g of groupOrder) {
        const items = capped.filter(it => it.doc.kind === g.key);
        if (!items.length) continue;
        const groupEl = el('div', 'search-result-group');
        groupEl.append(el('p', 'search-group-head', `${g.label} · ${items.length}`));
        for (const it of items) {
          used.add(it);
          const idx = renderedItems.length;
          renderedItems.push(it);
          groupEl.append(createResultRow(it, idx));
        }
        frag.append(groupEl);
      }
      const leftovers = capped.filter(it => !used.has(it));
      if (leftovers.length) {
        const groupEl = el('div', 'search-result-group');
        groupEl.append(el('p', 'search-group-head', t('其他页面', 'OTHER PAGES')));
        for (const it of leftovers) {
          const idx = renderedItems.length;
          renderedItems.push(it);
          groupEl.append(createResultRow(it, idx));
        }
        frag.append(groupEl);
      }
    } else {
      const groupEl = el('div', 'search-result-group');
      for (const it of capped) {
        const idx = renderedItems.length;
        renderedItems.push(it);
        groupEl.append(createResultRow(it, idx));
      }
      frag.append(groupEl);
    }

    const refocus = resultsEl.contains(document.activeElement);
    resultsEl.replaceChildren(frag);
    resultsEl.scrollTop = 0;

    const fuzzyCount = filtered.filter(i => i.matchType === 'fuzzy' || i.matchType === 'synonym').length;
    if (statusEl) {
      statusEl.textContent = !workspace ? t('先显示 Wiki 词名，正在载入全文…', 'Wiki titles · Loading full text…') : t(
        `找到 ${filtered.length} 项${fuzzyCount ? `（含 ${fuzzyCount} 项模糊/关联匹配）` : ''}`,
        `${filtered.length} result${filtered.length === 1 ? '' : 's'}${fuzzyCount ? ` (${fuzzyCount} fuzzy)` : ''}`
      ) + (workspace.incomplete ? t(' · 部分索引未载入', ' · Partial index') : '');
    }

    const keep = selectedUrl ? renderedItems.findIndex(item => item.doc.url === selectedUrl) : -1;
    setActiveIndex(Math.max(0, keep), keep >= 0);
    if (refocus && keep >= 0) resultsEl.querySelector('[aria-selected=true]')?.focus();
    const hlTargets = [
      ...resultsEl.querySelectorAll('.search-hit-title, .search-hit-snippet'),
      ...(inspectorEl ? inspectorEl.querySelectorAll('.search-ins-title, .search-ins-summary, .search-ins-sections a') : []),
    ];
    applySearchHighlights(hlTargets, activeHighlights);
  }

  // Event bindings (with Safari-safe IME guard)
  const scheduleRender = () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(render, 35);
  };
  input.addEventListener('input', scheduleRender);
  input.addEventListener('compositionend', event => {
    lastCompositionEndAt = event.timeStamp;
    scheduleRender();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.focus();
      render();
    });
  }

  if (langSelect) {
    langSelect.addEventListener('change', () => ensureLoaded());
  }

  kindButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeKind = btn.dataset.searchKind || 'all';
      kindButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      render();
    });
  });

  root.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Enter' && (event.keyCode === 229 || (lastCompositionEndAt !== null && Math.abs(event.timeStamp - lastCompositionEndAt) < 50))) {
      return;
    }
    if (!renderedItems.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((activeIndex + 1) % renderedItems.length, true);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((activeIndex - 1 + renderedItems.length) % renderedItems.length, true);
    } else if (event.key === 'Home' && event.target !== input) {
      event.preventDefault();
      setActiveIndex(0, true);
    } else if (event.key === 'End' && event.target !== input) {
      event.preventDefault();
      setActiveIndex(renderedItems.length - 1, true);
    } else if (event.key === 'Enter' && event.target === input && renderedItems[activeIndex]) {
      event.preventDefault();
      const target = renderedItems[activeIndex];
      const href = target.matchedHeading?.id ? `${target.doc.url}#${target.matchedHeading.id}` : target.doc.url;
      if (target.doc.format === 'PDF') {
        saveHistory(input.value);
        window.open(href, '_blank', 'noopener');
      } else {
        openEntry(href, input.value);
      }
    }
  });

  async function ensureLoaded(initialQuery = null, initialKind = null, initialLang = null) {
    if (mode === 'dialog') nearby = readingTerms();
    if (initialLang && langSelect && ['zh', 'en', 'all'].includes(initialLang)) {
      langSelect.value = initialLang;
    }
    if (initialKind && kindButtons.some(b => b.dataset.searchKind === initialKind)) {
      activeKind = initialKind;
      kindButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.searchKind === activeKind)));
    }
    if (typeof initialQuery === 'string') {
      input.value = initialQuery;
    }
    const language = langSelect?.value || (zh ? 'zh' : 'en');
    if (workspace && workspace.language !== 'all' && workspace.language !== language) {
      workspace = null;
      for (const btn of kindButtons) btn.querySelector('.search-kind-count')?.remove();
    }
    if (!workspace) render();
    try {
      const next = await loadSearchWorkspace(language);
      if (langSelect && langSelect.value !== language) return;
      workspace = next;
      render(true);
    } catch {
      if (statusEl) {
        statusEl.textContent = t('搜索索引暂时不可用，请从目录继续阅读。', 'Search index is unavailable.');
      }
    }
  }

  return { ensureLoaded, render, clearHighlights: clearSearchHighlights };
}
