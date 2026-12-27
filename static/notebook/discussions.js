const configElement = document.getElementById('discussion-config');
if (configElement) {
  const config = JSON.parse(configElement.textContent);
  if (config.wikiModule) {
    import(config.wikiModule).then(({wikiDiscussions}) => setup(config, wikiDiscussions(config)));
  } else setup(config);
}

function setup(config, wiki) {
  const dialog = document.getElementById('discussion-dialog');
  const container = document.getElementById('discussion-thread');
  const status = document.getElementById('discussion-status');
  const title = document.getElementById('discussion-title');
  const scope = document.getElementById('discussion-scope');
  const context = document.getElementById('discussion-context');
  const githubLink = document.getElementById('discussion-on-github');
  const zh = config.lang === 'zh';
  const t = (a, b) => zh ? a : b;
  const origin = 'https://giscus.app';
  const retry = dialog.querySelector('[data-discussion-retry]');
  const theme = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  let selected, script, loaded = false;
  let timer, observer, initialDescription, initialTerm;

  // The logical node and explicit source anchor survive title and URL changes.
  // Language variants have independent conversations because their text differs.
  function thread(section) {
    const url = new URL(config.url);
    if (section) url.hash = section.id;
    return {
      term: `notebook:${config.lang}:${config.nodeId}:${section ? 'section:' + section.id : 'entry'}`,
      title: section?.title || config.title,
      url: url.href,
      description: `${config.title}${section ? ' · ' + section.title : ''}${config.version ? '\n' + t('正文版本：', 'Text version: ') + config.version : ''}`,
      section: Boolean(section)
    };
  }

  function setBacklink(url) {
    let meta = document.querySelector('meta[name="giscus:backlink"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'giscus:backlink';
      document.head.append(meta);
    }
    meta.content = url;
  }

  function sendConfig() {
    const frame = container.querySelector('iframe.giscus-frame');
    if (!frame || !selected) return;
    frame.contentWindow.postMessage({giscus: {setConfig: {
      term: selected.term, description: selected.description,
      backLink: selected.url, strict: true,
      emitMetadata: true, inputPosition: 'top', theme: theme()
    }}}, origin);
  }

  function failed() {
    clearTimeout(timer);
    status.textContent = t('章说暂时无法载入。', 'The discussion could not load.');
    if (retry) retry.hidden = false;
  }
  function loadThread() {
    if (!config.ready) {
      status.textContent = t('讨论暂未开放。入口已准备好，接通后可使用 GitHub 账号参与。', 'Discussions are not open yet. Once connected, you can join with your GitHub account.');
      return;
    }
    setBacklink(selected.url);
    status.textContent = loaded ? '' : t('正在载入讨论…', 'Loading discussion…');
    if (retry) retry.hidden = true;
    if (script) {
      if (loaded) sendConfig();
      else {
        script.dataset.term = selected.term;
        if (!container.querySelector('iframe.giscus-frame')) initialTerm = selected.term;
        if (initialDescription) initialDescription.content = selected.description;
      }
      return;
    }
    // The client reads the first description meta tag before the frame can
    // receive setConfig. Supply the same context for that very first post.
    if (wiki) {
      initialDescription = document.createElement('meta');
      initialDescription.name = 'description';
      initialDescription.content = selected.description;
      document.head.prepend(initialDescription);
      timer = setTimeout(failed, 15000);
    }
    script = document.createElement('script');
    initialTerm = selected.term;
    script.src = origin + '/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    Object.assign(script.dataset, {
      repo: config.repo, repoId: config.repoId,
      category: config.category, categoryId: config.categoryId,
      mapping: 'specific', term: selected.term, strict: '1',
      reactionsEnabled: wiki ? '0' : '1', emitMetadata: '1', inputPosition: 'top',
      theme: theme(), lang: zh ? 'zh-CN' : 'en', loading: 'eager'
    });
    script.addEventListener('load', () => {
      initialDescription?.remove();
      if (wiki && !container.querySelector('iframe.giscus-frame')) {
        observer.disconnect();
        script.remove(); script = null;
        failed();
      }
    });
    script.addEventListener('error', () => {
      observer.disconnect();
      initialDescription?.remove();
      script.remove(); script = null;
      failed();
    });
    observer = new MutationObserver(() => {
      const frame = container.querySelector('iframe.giscus-frame');
      if (!frame) return;
      observer.disconnect();
      frame.title = t('GitHub 公开讨论', 'Public discussion on GitHub');
      frame.addEventListener('load', () => {
        loaded = true;
        if (!wiki || initialTerm !== selected.term || script.dataset.theme !== theme()) sendConfig();
        if (!wiki) status.textContent = '';
      });
    });
    observer.observe(container, {childList: true, subtree: true});
    container.append(script);
  }

  function open(section) {
    selected = wiki ? wiki.thread(section) : thread(section);
    title.textContent = selected.title;
    if (wiki) {
      scope.textContent = selected.scope;
      wiki.showQuote(context, selected.quote);
      context.hidden = !selected.quote;
      context.scrollTop = 0;
    } else {
      scope.textContent = selected.section ? t('章说 · 就这一节讨论', 'Discuss this section') : t('本篇讨论', 'Entry discussion');
      context.textContent = selected.section ? config.title : t('提出疑问、补充资料，或分享你的推演。', 'Ask a question, contribute a source, or share your reasoning.');
    }
    githubLink.hidden = true;
    dialog.dataset.thread = selected.term;
    dialog.querySelectorAll('[data-discuss-entry]').forEach(b => b.hidden = !selected.section);
    if (!dialog.open) dialog.showModal();
    if (wiki) {
      if (context.scrollHeight > context.clientHeight || context.scrollWidth > context.clientWidth) context.tabIndex = 0;
      else context.removeAttribute('tabindex');
    }
    dialog.querySelector('.discussion-panel-body').scrollTop = 0;
    dialog.querySelector('[data-close-discussion]').focus({preventScroll: true});
    loadThread();
  }

  retry?.addEventListener('click', () => {
    if (script) {
      // Never race a second OAuth client against a pending script.
      wiki.retry();
      return;
    }
    loadThread();
  });
  new MutationObserver(() => {
    if (loaded) sendConfig();
  }).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  document.querySelectorAll('[data-discuss-entry]').forEach(button => button.addEventListener('click', () => open(null)));
  dialog.querySelector('[data-close-discussion]').addEventListener('click', () => dialog.close());
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = event => {
      const r = dialog.getBoundingClientRect();
      return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', event => { pressedOutside = isOutside(event); });
    dialog.addEventListener('pointerup', event => {
      if (pressedOutside && isOutside(event)) dialog.close();
      pressedOutside = false;
    });
  }
  dialog.querySelector('[data-copy-discussion-link]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(selected.url);
      status.textContent = config.wikiIndex
        ? t('已复制反馈入口链接。', 'Feedback link copied.')
        : t('已复制原文链接。', 'Passage link copied.');
    } catch {
      status.textContent = selected.url;
    }
  });

  function blockFor(target) {
    if (target.matches('h2,h3,h4')) return target;
    if (target.matches('section')) return target.querySelector('h2,h3,h4');
    const block = target.closest('p') || target;
    const visibleContent = block.cloneNode(true);
    visibleContent.querySelectorAll('.anchor-alias').forEach(e => e.remove());
    if (visibleContent.textContent.trim()) return block.matches('p') ? block : null;
    const next = block.nextElementSibling;
    return next?.matches('h2,h3,h4') ? next : null;
  }
  const attached = new Set();
  for (const anchor of config.anchors) {
    const target = document.getElementById(anchor.id);
    if (!target || !target.closest('.entry-body,.entry-section')) continue;
    const block = blockFor(target);
    if (!block || attached.has(block) || block.closest('.footnotes,.experiment-embed,table')) continue;
    attached.add(block);
    const section = {id: anchor.id, title: anchor.title || block.textContent.trim()};
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'section-discuss';
    button.textContent = t('章说', 'Discuss');
    button.setAttribute('aria-label', t('讨论这一节：', 'Discuss this section: ') + section.title);
    button.setAttribute('aria-haspopup', 'dialog');
    button.dataset.discussionAnchor = anchor.id;
    button.addEventListener('click', () => open(section));
    block.append(button);
  }

  window.addEventListener('message', event => {
    const frame = container.querySelector('iframe.giscus-frame');
    if (event.origin !== origin || event.source !== frame?.contentWindow || !event.data?.giscus) return;
    const data = event.data.giscus;
    if (wiki && (data.resizeHeight || data.discussion || data.error)) {
      clearTimeout(timer);
      if (!retry.hidden || status.textContent === t('正在载入讨论…', 'Loading discussion…')) status.textContent = '';
      retry.hidden = true;
    }
    if (data.error) {
      if (String(data.error).includes('Discussion not found')) {
        status.textContent = wiki ? '' : t('还没有讨论，可以从你的第一个问题开始。', 'No discussion yet. Start with your first question.');
      } else failed();
    }
    if (data.discussion?.url && data.discussion.title === selected?.term) {
      let url;
      try { url = new URL(data.discussion.url); } catch { return; }
      if (url.origin === 'https://github.com' && url.pathname.startsWith('/' + config.repo + '/discussions/') && /^\d+$/.test(url.pathname.split('/').at(-1))) {
        githubLink.href = url.href;
        githubLink.hidden = false;
        status.textContent = '';
      }
    }
  });
  wiki?.attach(open);
}
