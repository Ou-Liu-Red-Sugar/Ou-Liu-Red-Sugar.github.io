// Local Playwright fixture only. No login, real clipboard, network or posts.
const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright-core');
const {open, origin, chrome} = require('./test_reader.cjs');

async function provider(page) {
  const state = {requests: 0, offline: false};
  await page.route('https://giscus.app/**', async route => {
    const request = route.request(), url = new URL(request.url());
    state.requests++;
    assert.equal(request.method(), 'GET');
    if (state.offline) return route.abort();
    if (url.pathname === '/client.js') {
      return route.fulfill({headers: {'Access-Control-Allow-Origin':'*'}, contentType: 'text/javascript',
        body: `(() => {
          const script = document.currentScript;
          const url = new URL(location.href);
          if (url.searchParams.has('giscus')) {
            url.searchParams.delete('giscus');
            url.hash = '';
            history.replaceState(null, '', url);
          }
          window.initialThread = {
            ...script.dataset, description:document.querySelector('meta[property="og:description"],meta[name="description"]').content,
            backLink:document.querySelector('meta[name="giscus:backlink"]').content
          };
          const frame = document.createElement('iframe');
          frame.className = 'giscus-frame';
          frame.src = 'https://giscus.app/mock-widget';
          document.querySelector('.giscus').replaceChildren(frame);
        })();`});
    }
    assert.equal(url.pathname, '/mock-widget');
    return route.fulfill({contentType: 'text/html', body:`<!doctype html>
      <html lang="en"><title>Local discussion</title><label>Comment <textarea></textarea></label>
      <script>
        window.addEventListener('message', e => { window.active = e.data?.giscus?.setConfig; });
        parent.postMessage({giscus:{resizeHeight:175}}, '*');
      </script></html>`});
  });
  return state;
}

const dialog = '#discussion-dialog';
const close = '[data-close-discussion]';
const pick = '[data-note-pick]';
const selection = '[data-note-selection]';
const quote = '#discussion-context';
async function select(page, selector, start = 0, end, to) {
  await page.locator(selector).first().scrollIntoViewIfNeeded();
  await page.evaluate(({selector, start, end, to}) => {
    const node = document.querySelector(selector);
    const range = document.createRange();
    if (end != null) {
      range.setStart(node.firstChild, start);
      range.setEnd((to ? document.querySelector(to) : node).firstChild, end);
    } else range.selectNodeContents(node);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
  }, {selector, start, end, to});
  await page.locator(selection).waitFor();
}
async function fits(page) {
  const bad = await page.evaluate(() => {
    const all = [...document.querySelectorAll('#discussion-dialog[open],.discussion-panel-body,.w-talk-tools,.w-status-row,#w-note-bar,.m-entry .section-discuss')];
    return all.filter(el => el.offsetWidth && (el.getBoundingClientRect().right > innerWidth+1 ||
      el.getBoundingClientRect().left < -1 || el.scrollWidth > el.clientWidth+1)).map(el=>el.className||el.id);
  });
  assert.deepEqual(bad, []);
}
async function thread(page, term) {
  await page.locator(dialog+'[open]').waitFor();
  assert.equal(await page.locator(dialog).getAttribute('data-thread'), term);
  await page.locator('iframe.giscus-frame').waitFor();
  await fits(page);
}
async function check(browser, width, lang, errors) {
  const page = await open(browser, width, errors);
  page.setDefaultTimeout(9500);
  const stub = await provider(page);
  const click = locator => width < 700 ? locator.tap() : locator.click();
  const go = path => page.goto(origin+'/'+lang+'/wiki/'+path+'/');
  const root = 'wiki:'+lang+':going-concern:';
  const feedback = page.locator('.m-title [data-discuss-entry]');
  const section = page.locator('[data-discussion-anchor=definition]');
  const goingConcern = origin+'/'+lang+'/wiki/going-concern/';
  await page.goto(goingConcern+'?q=private-test');
  await feedback.waitFor();
  await fits(page);
  const letter = page.locator('.m-title .w-reader-letter');
  const summary = letter.locator('summary');
  assert.equal(await letter.evaluate(d => d.open), false);
  await click(summary);
  assert.ok(await letter.locator('.w-reader-note').isVisible());
  assert.match(await letter.innerText(), lang === "zh" ? /许愿/ : /request/i);
  await click(summary);
  assert.equal(stub.requests, 0);
  const originalMeta = await page.evaluate(()=>document.querySelector('meta[name=description]')?.content);
  if (width < 700) await click(feedback);
  else {
    await feedback.focus();
    await page.keyboard.press('Enter');
  }
  await thread(page, root+'entry');
  await page.waitForFunction(()=>window.initialThread);
  const boot = await page.evaluate(()=>window.initialThread);
  assert.equal(boot.term, root+'entry');
  assert.equal(boot.mapping,'specific');
  assert.equal(boot.strict,'1');
  assert.equal(boot.lang,lang==='zh'?'zh-CN':'en');
  // The selected accounting basis belongs in the public URL, search terms do not.
  assert.equal(boot.backLink,goingConcern+'?basis=cn');
  assert.equal(await page.evaluate(()=>document.querySelector('meta[name=description]')?.content),originalMeta);
  assert.equal(await page.locator(quote).isVisible(),false);
  await page.keyboard.press('Escape');
  await page.locator(dialog).waitFor({state:'hidden'});
  if (width >= 700) assert.ok(await feedback.evaluate(el=>document.activeElement===el));
  await click(section);
  await thread(page,root+'section:definition');
  const widget = page.frames().find(f=>f.url().includes('mock-widget'));
  await widget.waitForFunction(term => window.active?.term === term,root+'section:definition');
  assert.equal(await widget.evaluate(()=>window.active.backLink),boot.backLink+'#definition');
  await widget.evaluate(term=>{
    parent.postMessage({giscus:{discussion:{url:'https://example.org/wrong-link',title:term}}},'*');
  },root+'section:definition');
  assert.ok(await page.locator('#discussion-on-github').isHidden());
  await widget.evaluate(({term,repo})=>{
    parent.postMessage({giscus:{discussion:{url:'https://github.com/'+repo+'/discussions/42',title:term}}},'*');
  },{term:root+'section:definition',repo:boot.repo});
  await page.locator('#discussion-on-github').waitFor();
  await click(page.locator('[data-note-here]'));
  await page.locator(dialog).waitFor({state:'hidden'});
  await page.locator('#w-note-bar').waitFor();
  await click(page.locator('#definition p').first());
  await page.locator(dialog+'[open]').waitFor();
  assert.ok((await page.locator(dialog).getAttribute('data-thread')).startsWith(root+'note:definition.'));
  await click(page.locator(close));
  const first = '#intro p';
  await select(page,first,0,4);
  const selectedText = await page.evaluate(()=>window.getSelection().toString().trim());
  await click(page.locator(selection));
  const term = await page.locator(dialog).getAttribute('data-thread');
  assert.ok(term.startsWith(root+'note:intro.'),term);
  await thread(page,term);
  assert.equal(await page.locator(quote).innerText(),selectedText);
  await widget.waitForFunction(term=>window.active?.term === term,term);
  const note = await widget.evaluate(()=>window.active);
  assert.ok(note.description.endsWith('> '+selectedText));
  assert.ok(note.backLink.startsWith(boot.backLink+'#note-intro.'));
  assert.equal(new URL(note.backLink).search,'?basis=cn');
  await click(page.locator('[data-copy-discussion-link]'));
  assert.equal(await page.evaluate(()=>window.packet),note.backLink);
  await click(page.locator(close));
  const callback = new URL(boot.backLink);
  callback.searchParams.set('giscus','FAKE-CALLBACK');
  callback.hash = 'discussion-thread';
  await page.goto(callback.href);
  await thread(page,term);
  await page.waitForFunction(()=>!location.search.includes('giscus'));
  assert.equal(await page.locator(quote).innerText(),selectedText);
  assert.equal(await page.evaluate(()=>window.initialThread.backLink),note.backLink);
  await click(page.locator(close));
  await page.goto(note.backLink);
  await page.locator('.w-noted').waitFor();
  assert.equal(new URL(await page.locator('[data-translate]').getAttribute('href'),origin).hash,'#intro');
  await click(page.locator(selection));
  await thread(page,term);
  await click(page.locator(close));
  await page.goto(note.backLink.replace(/intro\.[a-z0-9]+\./,'intro.1234.'));
  await page.locator('#w-note-bar').waitFor();
  assert.ok(await page.locator(selection).isHidden());
  await click(page.locator('[data-note-cancel]'));
  await click(page.locator(pick));
  assert.equal(await page.locator(pick).getAttribute('aria-pressed'),'true');
  await click(page.locator(first).first());
  await page.locator(dialog+'[open]').waitFor();
  assert.equal(await page.locator(quote).innerText(),await page.locator(first).first().innerText());
  assert.notEqual(await page.locator(dialog).getAttribute('data-thread'),term);
  await click(page.locator(close));
  await click(page.locator(pick));
  await page.keyboard.press('Escape');
  assert.equal(await page.locator(pick).getAttribute('aria-pressed'),'false');
  await page.locator('.m-title [data-copy]').click();
  await page.locator('.m-manual #copy-confirm').click();
  const copied = await page.evaluate(()=>window.packet);
  assert.ok(!copied.includes('章说') && !copied.includes('Public annotation') && !copied.includes('#note-'));
  await go('complete-segal-anima');
  await page.locator(pick).waitFor();
  await page.evaluate(()=>document.documentElement.dataset.theme='dark');
  await click(page.locator(pick));
  const formula = page.locator('.m-text .formula').first();
  await click(formula);
  await page.locator(dialog+'[open]').waitFor();
  await page.waitForFunction(()=>window.initialThread);
  assert.ok((await page.locator('#discussion-context math').count())>0);
  const math = await page.evaluate(()=>window.initialThread);
  assert.equal(new URL(math.backLink).search,'');
  assert.equal(math.theme,'dark');
  assert.ok(math.description.includes('$'));
  assert.ok(!math.description.includes('<math'));
  await fits(page);
  await click(page.locator(close));
  await click(page.locator(pick));
  await click(page.locator('.w-diagram img').first());
  await page.locator(dialog+'[open]').waitFor();
  assert.ok((await page.locator(quote).innerText()).trim());
  await click(page.locator(close));
  await select(page,'#intro p:nth-child(2)');
  await click(page.locator(selection));
  await page.locator(quote+' math').first().waitFor();
  await fits(page);
  await click(page.locator(close));
  stub.offline = true;
  await go('lp-spaces');
  await click(feedback);
  await page.locator('[data-discussion-retry]').waitFor();
  assert.ok(await page.locator('[data-all-discussions]').isVisible());
  stub.offline=false;
  await click(page.locator('[data-discussion-retry]'));
  await thread(page,'wiki:'+lang+':lp-spaces:entry');
  await click(page.locator(close));
  await page.locator('#more-1 summary').click();
  await click(page.locator(pick));
  await click(page.locator('#more-1 p').first());
  await page.locator(dialog+'[open]').waitFor();
  await click(page.locator('[data-copy-discussion-link]'));
  const more = await page.evaluate(()=>window.packet);
  await go('going-concern');
  await page.goto(more);
  await page.locator('#more-1[open] .w-noted').waitFor();
  assert.ok(await page.locator(selection).isVisible());
  // A local question and its selected accounting policy belong to the same passage.
  const revenue = origin+'/'+lang+'/wiki/revenue-recognition/';
  await page.goto(revenue+'?basis=us&shipping=fulfill#more-8');
  await page.locator('#more-8[open]').waitFor();
  await click(page.locator('[data-discussion-anchor=definition]'));
  await thread(page, 'wiki:'+lang+':revenue-recognition:section:definition');
  await click(page.locator(close));
  await click(page.locator(pick));
  await click(page.locator('#more-8 [data-mode=fulfill] p').first());
  await page.locator(dialog+'[open]').waitFor();
  await click(page.locator('[data-copy-discussion-link]'));
  const usNote = new URL(await page.evaluate(()=>window.packet));
  assert.equal(usNote.searchParams.get('basis'),'us');
  assert.equal(usNote.searchParams.get('shipping'),'fulfill');
  assert.ok(usNote.hash.startsWith('#note-definition.'));
  // A locator recovered from a thread title has a fragment but no query.
  for (const link of [usNote.href, revenue+usNote.hash]) {
    await go('going-concern');
    await page.goto(link);
    await page.locator('#more-8[open] [data-mode=fulfill] .w-noted').waitFor();
    await page.locator('[data-ask="8"][aria-expanded="true"]').waitFor();
    assert.equal(await page.locator('#rc-version').inputValue(), 'us');
    assert.equal(await page.locator('input[name=shipping]:checked').inputValue(), 'fulfill');
  }
  // Directory wishes have their own thread and a stable public link.
  const home = origin+'/'+lang+'/wiki/';
  const count = stub.requests;
  await page.goto(home+'?domain=math&q=category');
  const wish = page.locator('#wiki-feedback');
  await wish.waitFor();
  const homeLetter = page.locator('.w-front .w-reader-letter');
  assert.equal(await homeLetter.evaluate(d => d.open),false);
  await click(homeLetter.locator('summary'));
  assert.match(await homeLetter.innerText(),lang === 'zh' ? /许愿/ : /request/i);
  await click(homeLetter.locator('summary'));
  assert.equal(stub.requests,count);
  const indexThread='wiki:'+lang+':index:entry';
  await click(wish);
  await thread(page,indexThread);
  assert.equal(await page.locator('[data-note-here]').count(),0);
  assert.match(await page.locator('#w-public-note').textContent(),/GitHub/);
  await click(page.locator('[data-copy-discussion-link]'));
  const publicLink = home+'#wiki-feedback';
  assert.equal(await page.evaluate(()=>window.packet),publicLink);
  assert.equal(await page.evaluate(()=>window.initialThread.backLink),publicLink);
  await click(page.locator(close));
  assert.equal(await page.locator('.m-query input').inputValue(),'category');
  await page.goto(home+'?giscus=test-only');
  await thread(page,indexThread);
  assert.ok(!(await page.locator('.masthead-language').getAttribute('href')).includes('giscus'));
  await page.context().close();
  console.log(browser.browserType().name(), lang, width, 'feedback, note, formula, diagram, auth, offline, deep link OK');
}

async function main() {
  const errors=[];
  const isWebkit=process.argv.includes('--webkit');
  const browser = isWebkit ? await webkit.launch() : await chromium.launch({executablePath:chrome});
  try {
    for (const [width,lang] of [[390,'zh'],[320,'en'],[1150,'zh']]) {
      await check(browser,width,lang,errors);
    }
  } finally {
    await browser.close();
    if (errors.length) console.error(errors.slice(0,8));
  }
  assert.deepEqual(errors,[]);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
