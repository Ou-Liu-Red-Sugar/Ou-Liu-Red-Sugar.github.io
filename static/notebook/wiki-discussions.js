// Wiki articles share the notebook's GitHub Discussions client. The only
// data in a link or a login continuation is a locator, never the reader's text.
const block = 'p,li,.formula,.w-diagram,summary,.m-cite,table,figure[data-geometry],.w-see';
const area = '.w-part[id],#sources';
const skip = 'button,input,select,textarea,svg,script,style,[data-note-skip]';
const clean = value => value.replace(/\s+/gu, ' ').trim();

function plain(node) {
  const copy = node.cloneNode(true);
  for (const el of copy.querySelectorAll(skip)) el.remove();
  for (const math of copy.querySelectorAll('math')) {
    math.replaceWith('$' + clean(math.querySelector('annotation')?.textContent || math.textContent) + '$');
  }
  for (const img of copy.querySelectorAll('img')) img.replaceWith(img.alt);
  for (const part of copy.querySelectorAll('br,p,li,h2,summary,.formula,.w-diagram,.m-cite')) part.after(' ');
  return clean(copy.textContent);
}

// Identify a paragraph by its contents, not by its position in today's text.
// Only identical passages within the same section need a tie-breaker.
function fingerprint(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

function fromNode(node) {
  return node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
}

// Keep the discussion above the phone keyboard, including on the Wiki index.
function fitDialog(dialog) {
  const viewport = window.visualViewport;
  if (!viewport) return;
  const fit = () => {
    if (viewport.scale !== 1) return;
    dialog.style.setProperty('--w-vh', viewport.height + 'px');
    dialog.style.setProperty('--w-keyboard', Math.max(0, innerHeight - viewport.height - viewport.offsetTop) + 'px');
  };
  viewport.addEventListener('resize', fit);
  viewport.addEventListener('scroll', fit);
  fit();
}

export function wikiDiscussions(config) {
  const dialog = document.getElementById('discussion-dialog');
  const t = (zh, en) => config.lang === 'zh' ? zh : en;
  const root = 'wiki:' + config.lang + ':' + config.nodeId + ':';
  const storageKey = root + 'return';
  const list = new URL('https://github.com/' + config.repo + '/discussions');
  list.searchParams.set('discussions_q', 'in:title "' + root + '"');
  dialog.querySelector('[data-all-discussions]').href = list;
  fitDialog(dialog);
  // The index has one public feedback thread per language. It has no
  // annotatable passages and its public link never contains a search query.
  if (config.wikiIndex) {
    return {
      thread: () => ({term: root + 'entry', title: config.title, url: config.url,
        description: config.title, section: false, scope: t('公开讨论', 'Public discussion'), quote: ''}),
      showQuote: () => {},
      retry() {
        remember('retry:entry');
        location.reload();
      },
      attach(open) {
        const trigger = document.getElementById('wiki-feedback');
        trigger.hidden = false;
        if (location.hash === '#wiki-feedback') trigger.scrollIntoView({block: 'center'});
        let retrying = false;
        try {
          retrying = sessionStorage.getItem(storageKey) === 'retry:entry';
          if (retrying) sessionStorage.removeItem(storageKey);
        } catch {}
        if (retrying || new URLSearchParams(location.search).has('giscus')) open(null);
      }
    };
  }
  const article = document.querySelector('.m-entry');
  const reading = article.querySelector('.w-reading');
  const pick = article.querySelector('[data-note-pick]');
  const here = dialog.querySelector('[data-note-here]');
  const bar = document.getElementById('w-note-bar');
  const action = bar.querySelector('[data-note-selection]');
  const cancel = bar.querySelector('[data-note-cancel]');
  const hint = bar.querySelector('[role=status]');
  const areas = new Map([...reading.querySelectorAll(area)].map(el => [el.id, el]));
  let picking = false, target, marked, opener, currentSlot;

  function sectionTitle(id) {
    if (id === 'sources') return t('出处与相关', 'Sources');
    if (id === 'intro') return t('引言', 'Introduction');
    return areas.get(id)?.querySelector('h2')?.textContent.trim() || '';
  }

  function blocks(section) {
    return [...section.querySelectorAll(block)].filter(node => !node.closest('figure') || node.matches('figure'));
  }

  function textOf(node) {
    if (node.matches('figure[data-geometry]')) return t('交互图', 'Interactive figure') + ' · ' + node.dataset.geometry;
    return plain(node);
  }

  function locate(node, range) {
    let section = node.closest(area);
    if (!section || !reading.contains(section)) return null;
    if (range && !node.contains(range.endContainer)) {
      // Usually a selection lies in one paragraph. A cross-paragraph excerpt
      // is relative to the enclosing section (or article for a longer range).
      node = section.contains(range.endContainer) ? section : reading;
    }
    const text = textOf(node);
    if (!text) return null;
    let quote = text, offset = 0;
    if (range && !node.matches('figure[data-geometry]')) {
      // Never cut a MathML tree in two, or include hidden annotation text twice.
      const startMath = fromNode(range.startContainer).closest('math');
      const endMath = fromNode(range.endContainer).closest('math');
      if (startMath) range.setStartBefore(startMath);
      if (endMath) range.setEndAfter(endMath);
      const prefix = document.createRange();
      prefix.selectNodeContents(node);
      prefix.setEnd(range.startContainer, range.startOffset);
      quote = plain(range.cloneContents());
      offset = text.indexOf(quote, plain(prefix.cloneContents()).length);
      if (!quote || offset < 0) return null;
    }
    const scope = node === reading ? 'article' : section.id;
    const position = node === reading || node === section ? 's' :
      blocks(section).filter(b => b !== node && (b.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING)
        && textOf(b) === text).length;
    const key = [scope, fingerprint(text), position, offset, quote.length].join('.');
    return {id: section.id, key, node, quote};
  }

  function resolve(key) {
    if (!/^[a-z-]{1,32}\.[a-z0-9]{1,7}\.(s|\d{1,5})\.\d{1,7}\.\d{1,7}$/.test(key)) return null;
    const [id, hash, pos, start, length] = key.split('.');
    const section = id === 'article' ? reading : areas.get(id);
    if (!section) return null;
    const node = pos === 's' ? section :
      blocks(section).filter(b => fingerprint(textOf(b)) === hash)[Number(pos)];
    if (!node) return null;
    const text = textOf(node);
    const end = Number(start) + Number(length);
    if (!Number(length) || fingerprint(text) !== hash || end > text.length) return null;
    if (node.closest('[data-edition] [hidden]')) {
      node.dispatchEvent(new CustomEvent('wiki-note-reveal', {bubbles:true}));
    }
    return {id, key, node, quote: text.slice(Number(start), end)};
  }

  function selection() {
    const sel = window.getSelection();
    if (!sel?.rangeCount || sel.isCollapsed || dialog.open) return null;
    const range = sel.getRangeAt(0).cloneRange();
    if (!reading.contains(range.commonAncestorContainer)) return null;
    const start = fromNode(range.startContainer);
    const node = start.closest(block) || start.closest(area);
    if (!node || start.closest(skip) || start.closest('figure')) return null;
    return locate(node, range);
  }

  function remember(value) {
    try { sessionStorage.setItem(storageKey, value); } catch { /* storage may be disabled */ }
  }

  function retry() {
    remember('retry:' + currentSlot);
    location.reload();
  }

  function showQuote(container, quote) {
    container.replaceChildren();
    if (!quote) return;
    // The thread gets TeX. In the reader, use the already typeset MathML.
    const formulas = new Map();
    if (quote.includes('$')) {
      for (const math of reading.querySelectorAll('math')) {
        const token = '$' + clean(math.querySelector('annotation')?.textContent || math.textContent) + '$';
        if (quote.includes(token)) formulas.set(token, math);
      }
    }
    let cursor = 0;
    while (cursor < quote.length) {
      const start = quote.indexOf('$', cursor);
      if (start === -1) break;
      const match = [...formulas.keys()].find(token => quote.startsWith(token, start));
      if (!match) {
        container.append(quote.slice(cursor, start + 1));
        cursor = start + 1;
        continue;
      }
      const formula = formulas.get(match).cloneNode(true);
      formula.removeAttribute('id');
      for (const el of formula.querySelectorAll('[id]')) el.removeAttribute('id');
      container.append(quote.slice(cursor, start), formula);
      cursor = start + match.length;
    }
    container.append(quote.slice(cursor));
  }

  function thread(item) {
    reset();
    const url = new URL(config.url);
    const edition = reading.querySelector('[data-edition]')?.dataset.edition;
    if (edition) url.search = edition;
    const id = item?.id;
    const part = sectionTitle(id);
    here.hidden = !part || Boolean(item?.key);
    here.dataset.section = id || '';
    const name = part ? config.title + ' · ' + part : config.title;
    const quote = item?.quote || '';
    const slot = item?.key ? 'note:' + item.key : id ? 'section:' + id : 'entry';
    if (item?.key) url.hash = 'note-' + item.key;
    else if (id) url.hash = id;
    currentSlot = slot;
    remember(slot);
    const scope = item?.key ? t('公开批注', 'Public annotation') :
      id ? t('章说', 'Section discussion') : t('词条反馈', 'Entry feedback');
    // Keep the original wording in the public discussion even after an edit.
    const quoted = [...quote];
    const excerpt = quoted.length > 480 ? quoted.slice(0, 480).join('') + '…' : quote;
    return {term: root + slot, title: name, url: url.href, section: Boolean(id),
      description: name + (excerpt ? '\n\n> ' + excerpt : ''), scope, quote};
  }

  function reset() {
    picking = false;
    target = null;
    bar.hidden = true;
    bar.classList.remove('near-top');
    pick.setAttribute('aria-pressed', 'false');
    reading.classList.remove('w-picking');
    marked?.classList.remove('w-noted');
    marked = null;
    for (const node of reading.querySelectorAll('[data-note-tab]')) {
      node.removeAttribute('tabindex');
      node.removeAttribute('data-note-tab');
    }
  }

  function offer(item, label, message) {
    target = item;
    hint.textContent = message;
    action.textContent = label;
    action.hidden = !item;
    bar.hidden = false;
  }
  function attach(open) {
    article.querySelector('.w-talk-tools').hidden = false;
    for (const [id, el] of areas) {
      const heading = el.querySelector(':scope > h2, :scope > * > h2[data-edition-title]');
      if (!heading) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'section-discuss';
      button.textContent = t('章说', 'Discuss');
      button.prepend(article.querySelector('.w-talk-tools svg').cloneNode(true));
      button.dataset.discussionAnchor = id;
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-controls', dialog.id);
      button.setAttribute('aria-label', t('章说 · ', 'Discuss · ') + sectionTitle(id));
      button.addEventListener('click', () => open({id}));
      const header = heading.parentElement === el ? heading : heading.parentElement;
      header.before(button);
    }

    function dismiss() {
      reset();
      window.getSelection()?.removeAllRanges();
      opener?.focus({preventScroll: true});
      opener = null;
    }
    function annotate(item) {
      if (!item) return;
      window.getSelection()?.removeAllRanges();
      open(item);
    }
    function beginPicking(section, keyboard) {
      reset();
      opener = section?.querySelector('.section-discuss') || pick;
      picking = true;
      reading.classList.add('w-picking');
      pick.setAttribute('aria-pressed', 'true');
      const nodes = blocks(reading).filter(node => !node.matches('a,summary,[tabindex]'));
      for (const node of nodes) {
        node.tabIndex = 0;
        node.dataset.noteTab = '';
      }
      offer(null, '', t('点选要批注的段落、公式或图。', 'Tap a paragraph, formula or figure.'));
      if (keyboard) {
        const first = nodes.find(node => (!section || section.contains(node)) && node.getClientRects().length);
        first?.focus({preventScroll: true});
        first?.scrollIntoView({block: 'nearest'});
      }
    }
    pick.addEventListener('click', event => {
      if (picking) return dismiss();
      if (target && !marked) return annotate(target);
      beginPicking(null, event.detail === 0);
    });
    here.addEventListener('click', event => {
      const section = areas.get(here.dataset.section);
      dialog.addEventListener('close', () => beginPicking(section, event.detail === 0), {once: true});
      dialog.close();
    });
    function pickBlock(event) {
      if (!picking || event.target.closest('button,input,select,textarea')) return;
      const node = event.target.closest('figure') || event.target.closest(block);
      if (!node) return;
      const item = locate(node);
      if (!item) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      annotate(item);
    }
    reading.addEventListener('click', pickBlock, true);
    reading.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) pickBlock(event);
    }, true);
    cancel.addEventListener('click', dismiss);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !bar.hidden) dismiss();
    });
    dialog.addEventListener('close', () => {
      opener?.focus({preventScroll: true});
      opener = null;
    });
    let pending;
    document.addEventListener('selectionchange', () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        if (dialog.open || picking || (marked && window.getSelection()?.isCollapsed)) return;
        const item = selection();
        if (item) {
          opener = pick;
          const rect = window.getSelection().getRangeAt(0).getBoundingClientRect();
          bar.classList.toggle('near-top', rect.top > innerHeight - 116 && innerHeight > 400);
          offer(item, t('批注', 'Annotate'), '');
        } else if (!marked && target) reset();
      });
    });
    // Keep the selected passage intact until a tap reaches the action.
    bar.addEventListener('pointerdown', event => event.preventDefault());
    action.addEventListener('click', () => annotate(target));

    function showPassage() {
      reset();
      if (!location.hash.startsWith('#note-')) return;
      const item = resolve(location.hash.slice(6));
      if (!item) {
        offer(null, '', t('原文已改动，未找到所引段落。', 'This passage has changed.'));
        return;
      }
      marked = item.node;
      const details = marked.closest('details');
      if (details) details.open = true;
      marked.classList.add('w-noted');
      marked.scrollIntoView({block: 'center'});
      offer(item, t('查看批注', 'View note'), '');
    }
    window.addEventListener('hashchange', showPassage);
    // giscus removes URL fragments on sign-in. Reopen the same passage in
    // this tab before its client processes the callback.
    const auth = new URLSearchParams(location.search).has('giscus');
    let slot;
    try { slot = sessionStorage.getItem(storageKey); } catch {}
    if (auth || slot?.startsWith('retry:')) {
      slot = slot?.replace(/^retry:/, '');
      const section = slot?.startsWith('section:') ? slot.slice(8) : '';
      const item = slot?.startsWith('note:') ? resolve(slot.slice(5)) : null;
      const source = item?.node || areas.get(section);
      if (source) {
        const details = source.closest('details');
        if (details) details.open = true;
        source.scrollIntoView({block: 'center'});
      }
      open(item || (areas.has(section) ? {id: section} : null));
    } else showPassage();
  }

  return {thread, attach, showQuote, retry};
}
