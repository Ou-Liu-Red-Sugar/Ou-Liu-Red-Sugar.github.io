// Run against a local Hugo preview. Like build_math_labels.cjs, this can
// use a separate node_modules directory without changing the site's dependencies.
// npm install --prefix <temp> playwright-core
// node tools/check_math_reader.cjs http://127.0.0.1:1313 <temp>/node_modules
// Set CHROME_PATH if Google Chrome is not installed in its usual location.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(require.resolve('playwright-core', {
  paths: [path.resolve(process.argv[3] || 'node_modules')]
}));
const base = new URL(process.argv[2] || 'http://127.0.0.1:1313');
const { CHROME_PATH } = process.env;

async function makeReader(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: 800 },
    isMobile: width < 600,
    hasTouch: width < 600,
    reducedMotion: 'reduce'
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', msg => {
    if (/replaceChild|Math layout could not refresh|MathJax.*error/i.test(msg.text())) errors.push(msg.text());
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    return url.origin === base.origin ? route.continue() : route.abort();
  });
  return {page, errors};
}

// A reader should be able to start and follow each experiment without its
// bottom caption. Check geometry, not just DOM order (some views use grid).
async function checkGuide(page, selector, count) {
  await page.addStyleTag({content:'.post-content figure > figcaption:last-child { display:none !important; }'});
  const rows = await page.locator(selector).evaluateAll(figures => figures.map(figure => {
    const cue = figure.querySelector('.bsg-guide,.bm-guide,.ml-operate,.sct-guide,.eqn-track,.eqn-guide,.mx-result');
    const frames = figure.querySelectorAll('.bsg-frame,.bm-frame,.ml-canvas,.sct-frame,.eqn-trio,.eqn-grid,.dk-drawing,.mx-frame');
    const frame = [...frames].find(el => el.getClientRects().length)?.getBoundingClientRect();
    const guide = cue?.getBoundingClientRect();
    return [figure.id, Boolean(cue?.innerText.trim() && guide.height && frame?.height && guide.bottom <= frame.top + 1)];
  }));
  assert.equal(rows.length, count, selector);
  for (const [id, visible] of rows) assert.ok(visible, 'Missing instructions above ' + id);
}

async function checkAlignedMath(browser, lang, width) {
  const {page, errors} = await makeReader(browser, width);
  try {
    for (const slug of ['the-circle-in-the-trace', 'from-universal-dimension-to-higher-traces',
      'characters-from-higher-traces', 'animation-and-animated-rings']) {
      await page.goto(new URL('/' + lang + '/notes/' + slug + '/', base).href);
      await page.evaluate(async () => { await MathJax.startup.promise; await document.fonts.ready; });
      const result = await page.evaluate(() => {
        const tables = document.querySelectorAll('.post-content mjx-mtable[data-latex-item="{aligned}"]');
        const problems = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('page overflow');
        for (const [i, table] of tables.entries()) {
          const display = table.closest('mjx-container');
          const bounds = display.getBoundingClientRect();
          if (display.scrollWidth > display.clientWidth + 1) problems.push([i, 'overflow']);
          for (const row of table.querySelectorAll(':scope > mjx-table > mjx-itable > mjx-mtr')) {
            // A whole display can fit while two columns paint on top of one another.
            // Measure glyphs, since a nonempty MathJax cell can have zero width.
            const previous = [];
            for (const cell of row.children) {
              const glyphs = [...cell.querySelectorAll('mjx-c, mjx-utext')]
                .map(g => g.getBoundingClientRect()).filter(r => r.width && r.height);
              for (const g of glyphs) {
                if (g.left < bounds.left - 1 || g.right > bounds.right + 1) problems.push([i, 'clipped']);
                if (previous.some(p => p.right > g.left + 1 && p.left < g.right - 1 &&
                  p.bottom > g.top + 1 && p.top < g.bottom - 1)) problems.push([i, 'overlap']);
              }
              previous.push(...glyphs);
            }
          }
        }
        return {count:tables.length, problems};
      });
      const label = [lang, slug, width].join(' ');
      assert.ok(result.count, label + ' missing aligned equations');
      assert.deepEqual(result.problems, [], label);
    }
    assert.deepEqual(errors, []);
    console.log(lang, width, 'aligned equations passed');
  } finally {
    await page.close();
  }
}

async function checkSubjects(page, lang, width) {
  const notes = '/' + lang + '/notes/';
  const bookmark = width < 600 ? 'homotopy' : 'algebra&demo=homotopy';
  await page.goto(new URL(notes + '?subject=' + bookmark, base).href);
  await page.locator('.mn-switcher:visible').waitFor();
  const selected = () => page.locator('.mn-models:visible [aria-pressed=true]').getAttribute('data-model');
  const caption = () => page.locator('.mn-demo .mn-caption').getAttribute('href');
  assert.equal(await selected(), 'homotopy');
  assert.equal(await caption(), '/papers/notes/spectra-basic-ideas.pdf#page=13');
  assert.equal(new URL(page.url()).search, '?subject=k-theory&demo=homotopy');
  assert.match(await page.locator('.masthead-language').getAttribute('href'), /\?subject=k-theory&demo=homotopy$/);
  const visible = await page.locator('.mn-item:visible h3 a').evaluateAll(links => links.map(a => a.pathname));
  for (const slug of ['introduction-to-algebraic-k-theory', 'stable-doldkan-and-descent', 'from-trace-to-thh']) {
    assert(visible.includes(notes + slug + '/'), slug);
  }
  assert(visible.includes('/papers/notes/' + (lang === 'zh' ? 'Motivic-zh.pdf' : 'Motivic.pdf')));
  assert(!visible.includes(notes + 'basic-concepts-on-higher-algebra/'));
  await page.locator('[data-subject=algebra]').click();
  assert.equal(await selected(), 'delta');
  assert.equal(await caption(), notes + 'basic-concepts-on-higher-algebra/#main-28');
  assert(!await page.locator('[data-model=homotopy]').isVisible());
  await page.locator('[data-subject=k-theory]').click();
  assert.equal(await selected(), 'homotopy');
  await page.locator('[data-model=k-theory]').click();
  assert.equal(await caption(), notes + 'introduction-to-algebraic-k-theory/#k0-and-k1');
  assert.equal(new URL(page.url()).search, '?subject=k-theory');
}

async function check(browser, lang, width) {
  const {page, errors} = await makeReader(browser, width);
  try {
    await checkSubjects(page, lang, width);
    await page.goto(new URL('/' + lang + '/notes/from-binomial-trees-to-black-scholes/', base).href);
    await page.evaluate(() => MathJax.startup.promise.then(() => true));
    const melt = page.locator('.bsg-melt');
    const buttons = melt.locator('[data-bsg-ctrl=alpha] button');
    await buttons.first().waitFor();
    const initial = await page.locator('.post-content mjx-container').count();
    assert.ok(initial > 0, 'The article must contain typeset mathematics');
    await checkGuide(page, '.bsg-fig', 4);
    assert.equal(await melt.locator('[data-bsg-parameters]').isVisible(), false);
    await melt.locator('[data-bsg-action=parameters]').click();
    assert.ok(await melt.locator('[data-bsg-input=spot]').isVisible());
    await melt.locator('[data-bsg-action=parameters]').click();
    const replicate = page.locator('.bsg-replicate');
    const solve = replicate.locator('[data-bsg-action=solve]');
    const prompts = new Set();
    for (const field of ['delta','cash','test']) {
      const current = replicate.locator('.bsg-current');
      assert.equal(await current.count(), 1);
      assert.ok(await current.evaluate((el, expected) =>
        (el.dataset.val || el.querySelector('input')?.dataset.bsgInput) === expected, field));
      prompts.add(await replicate.locator('.bsg-guide').innerText());
      if (field !== 'test') await solve.click();
    }
    assert.equal(prompts.size, 3);
    const third = page.locator('#proof-third');
    await third.locator('.bp-action').click();
    for (const [i, price] of [3, 6, 9].entries()) {
      await third.locator('[data-bp-index]').nth(i).click();
      const calculation = third.locator('.bp-plot text').last();
      assert.equal(await calculation.textContent(), 'V0 = 30 × ' + (i+1)*10 + '% = ' + price);
    }
    await third.locator('.bp-toggle').click();
    await buttons.nth(2).click();
    const steps = melt.locator('[data-bsg-ctrl=steps]');
    await steps.locator('[data-val=inf]').click();
    assert.equal(await buttons.nth(2).getAttribute('aria-pressed'), 'true');
    await steps.locator('[data-val="64"]').click();
    await replicate.locator('[data-val=test]').click();
    const prob = replicate.locator('[data-bsg-input=prob]');
    const payoffs = () => replicate.locator('.bsg-frame text').allTextContents()
      .then(labels => labels.filter(t => t.startsWith('$')));
    assert.equal(Number(await prob.inputValue()), 0.70);
    assert.deepEqual(await payoffs(), ['$21.00', '$12.00', '$12.00']);
    for (let i = 0; i < 6; i++) await prob.press('ArrowLeft');
    assert.equal(Number(await prob.inputValue()), 0.40);
    assert.deepEqual(await payoffs(), ['$12.00', '$12.00', '$12.00']);
    const quotes = page.locator('[data-bsg-ctrl=quote]');
    await quotes.locator('[data-val="16"]').click();
    assert.deepEqual(await payoffs(), ['$12.00', '$12.00', '$16.00']);
    // Currency amounts change while the reader resizes the page or opens a derivation.
    for (const [index, next] of [320, 800, width].entries()) {
      await quotes.locator(index % 2 ? '[data-val="8"]' : '[data-val="16"]').click();
      await buttons.nth(index).click();
      await page.setViewportSize({width: next, height: 800});
      await page.locator('.post-content details').first().evaluate((details, open) => {
        details.open = open;
      }, index % 2 === 0);
      await page.locator('.bsg-smile [data-bsg-input=strike]').press('ArrowRight');
      // Let the 250 ms resize debounce run, then await MathJax's actual queue.
      await page.waitForTimeout(350);
      const state = await page.evaluate(async () => {
        await MathJax.whenReady(() => {});
        const count = selector => document.querySelectorAll(selector).length;
        const live = '[data-bsg-readout],[data-bsg-caption],[data-bsg-status],[data-bm-readout],.mx-live';
        // Model an unbreakable display, even on pages where the current
        // equations happen to fit. Only its own scroll position may change.
        const probe = document.createElement('mjx-container');
        probe.setAttribute('jax', 'CHTML');
        probe.setAttribute('display', 'true');
        probe.innerHTML = '<span style="display:inline-block;width:1600px;height:1px"></span>';
        document.querySelector('.post-content').append(probe);
        probe.scrollLeft = 100;
        const localScroll = probe.scrollLeft > 0;
        const pageFits = document.documentElement.scrollWidth <= document.documentElement.clientWidth;
        probe.remove();
        // Overlay scrollbars can occupy zero pixels. Check the computed
        // axis as well as the content height on real typeset equations.
        const displays = [...document.querySelectorAll('.post-content mjx-container[display="true"]')]
          .filter(e => e.clientWidth > 0);
        const verticalBars = displays.filter(e => {
          const axis = getComputedStyle(e).overflowY;
          return axis === 'scroll' || (axis === 'auto' && e.scrollHeight > e.clientHeight);
        });
        return {
          localScroll, pageFits, displaysVisible: displays.length > 0, verticalBars: verticalBars.length,
          connected: count('.post-content mjx-container'),
          detached: [...MathJax.startup.document.math].filter(item => item.typesetRoot && !item.typesetRoot.isConnected).length,
          invalid: count('mjx-lazy,mjx-merror,[data-mjx-error]'),
          captured: count(':is(' + live + ') mjx-container'),
          exposed: [...document.querySelectorAll(live)].filter(e => !e.closest('.tex2jax_ignore')).length,
          visibleSteps: [...document.querySelectorAll('[data-bsg-ctrl=alpha] button svg')].filter(svg =>
            svg.getBoundingClientRect().width > 0 && svg.getBBox().width > 0).length,
          symbols: [...document.querySelectorAll('.bsg-smile .bm-symbol svg')].map(svg => svg.dataset.notation)
        };
      });
      assert.deepEqual(state, {localScroll: true, pageFits: true, displaysVisible: true,
        verticalBars: 0, connected: initial,
        detached: 0, invalid: 0, captured: 0, exposed: 0,
        visibleSteps: 3, symbols: ['K', 'σ', 'q']});
      assert.deepEqual(errors, []);
    }
    console.log(lang, width, initial, 'expressions retained after three updates');
  } finally {
    await page.close();
  }
}

async function checkFigures(browser, lang) {
  const {page, errors} = await makeReader(browser, 390);
  async function visit(slug, selector, count) {
    await page.goto(new URL('/' + lang + '/notes/' + slug + '/', base).href);
    await page.evaluate(() => MathJax.startup.promise.then(() => true));
    await checkGuide(page, selector, count);
    assert.equal(await page.locator('mjx-merror,mjx-lazy').count(), 0, slug);
    assert.deepEqual(errors, []);
  }
  try {
    await visit('stable-doldkan-and-descent', '#dk-bridge', 1);
    const dk = page.locator('#dk-bridge');
    await dk.locator('[data-column="0"]').click();
    const first = await dk.locator('.mx-result').innerText();
    await dk.locator('[data-goal=F]').click();
    assert.notEqual(await dk.locator('.mx-result').innerText(), first);
    await page.locator('.post-content a[href$="#dk-cube"]').first().click();
    await dk.locator('[data-view=cube][aria-pressed=true]').waitFor();
    assert.equal(await dk.locator('.dk-edge.dk-incident').count(), 3);
    assert.equal(await dk.locator('.dk-edge.dk-context').count(), 9);
    const tower = page.locator('#proof-tower');
    await tower.locator('.bp-action').click();
    await tower.locator('[data-bp-index="3"]').click();
    assert.match(await tower.locator('.bp-plot').textContent(), /x0 = 85 \+ 256 x8/);
    await tower.locator('[data-bp-index="4"]').click();
    assert.match(await tower.locator('.bp-plot').textContent(), /x0 = −1\/3 ∉ ℤ/);
    assert.ok(await tower.locator('[data-bp-case="4"]').isVisible());

    await visit('loop-around-the-hole', '.ml-fig', 4);
    const tip = page.locator('.ml-galois .ml-operate');
    const invitation = await tip.innerText();
    const root = page.locator('[data-ml-roots] button').nth(1);
    await root.press('Enter');
    for (const loop of ['gmp','gpm']) {
      await page.locator('.ml-cubic [data-ml-preset=' + loop + ']').click();
      assert.equal(await root.getAttribute('aria-pressed'), 'true');
      const position = loop === 'gmp' ? 3 : 1;
      assert.match(await page.locator('.ml-cubic .ml-operate').innerText(), new RegExp('2.*' + position));
    }
    const leaf = page.locator('[data-ml-leaves] button').nth(1);
    await leaf.press('Space');
    assert.equal(await leaf.getAttribute('aria-pressed'), 'true');
    assert.match(await tip.innerText(), /213.*312/);
    await page.locator('.ml-galois [data-ml-act=deck]').click();
    assert.match(await tip.innerText(), /γ₋/);
    await page.locator('.ml-galois .ml-reset').click();
    assert.equal(await tip.innerText(), invitation);
    // After the first swap the right-hand loop fixes dot 2, not dot 3.
    await page.locator('.ml-galois [data-ml-act=gm]').click();
    await page.locator('.ml-galois [data-ml-act=gp]').click();
    assert.match(await tip.innerText(), /2 号点|Dot 2/);
    await page.locator('.ml-galois [data-val=A3]').click();
    assert.equal(await page.locator('[data-ml-leaves] button').count(), 2);

    await visit('from-binomial-trees-to-brownian-motion', '.bm-fig', 4);
    const pulse = page.locator('.bm-tightness');
    await pulse.locator('[data-bm-ctrl=n] [data-val="64"]').click();
    assert.equal(await pulse.locator('.bm-readout .r-blue').count(), 1);
    assert.equal(await pulse.locator('.bm-readout .r-red').count(), 0);
    await pulse.locator('[data-bm-peak]').click();
    assert.match(await pulse.locator('.bm-readout .r-blue').textContent(), /1\.000/);
    await pulse.locator('[data-val=walk]').click();
    await pulse.locator('[data-val="256"]').click();
    assert.match(await pulse.locator('.bm-readout').textContent(), /3\.000/);
    assert.ok((await pulse.locator('.bm-frame text').allTextContents()).includes('+3'));
    await pulse.locator('[data-val="0.04"]').click();
    assert.match(await pulse.locator('.bm-readout').textContent(), /0\.000/);
    const zoom = page.locator('.bm-roughness');
    await zoom.locator('[data-val=zoom]').click();
    const ticks = () => zoom.locator('.bm-frame .bm-zoom-limit').allTextContents();
    const bounds = await ticks();
    assert.equal(bounds.length, 2);
    for (const key of ['2', 'diffusive', '0']) {
      await zoom.locator('[data-val="'+key+'"]').click();
      assert.deepEqual(await ticks(), bounds);
    }

    await visit('from-equations-to-quasi-coherent-modules', '#eqn-points,#eqn-powers', 2);
    // A proof whose displays already fit must not replace the surrounding
    // article or its controls when the reader opens it.
    const preserved = await page.evaluate(async () => {
      const display = document.querySelector('.post-content details.proof mjx-container[display=true]');
      const proof = display.closest('details');
      const roots = [...document.querySelectorAll('.post-content mjx-container')];
      proof.open = true;
      await new Promise(resolve => setTimeout(resolve, 450));
      await MathJax.whenReady(() => {});
      return display.clientWidth > 0 && display.scrollWidth <= display.clientWidth &&
        roots.every(root => root.isConnected);
    });
    assert.ok(preserved, 'Opening an already measured proof should preserve formulas');
    const point = page.locator('button[data-eqn-point=plus]');
    const diagramOffset = () => page.locator('#eqn-points').evaluate(figure =>
      figure.querySelector('.eqn-trio').getBoundingClientRect().top - figure.getBoundingClientRect().top);
    const start = await diagramOffset();
    const pointBox = await point.boundingBox();
    assert.ok(pointBox.width >= 24 && pointBox.height >= 24);
    await page.locator('button[data-eqn-point=minus]').press('Space');
    assert.ok(Math.abs(await diagramOffset() - start) < 1);
    await point.press('Enter');
    assert.ok(Math.abs(await diagramOffset() - start) < 1);
    assert.ok(await page.locator('.eqn-real[data-eqn-branch=open].is-active').count());
    await page.locator('.eqn-all').click();
    assert.ok(await point.evaluate(el => document.activeElement === el));
    const products = page.locator('.mx-composite svg');
    const readProducts = () => products.evaluateAll(list => list.map(svg => svg.dataset.notation));
    assert.deepEqual(await readProducts(), ['(hg)e₁ = e₃','(gh)e₁ = e₂']);
    await page.locator('.eqn-action button').nth(1).click();
    assert.deepEqual(await readProducts(), ['(hg)e₂ = e₁','(gh)e₂ = e₃']);

    await visit('synthetic-category-theory-and-type-theory', '#sct-eg', 1);
    for (const index of [0,1,2]) {
      await page.locator('#sct-eg input').nth(index).check();
      assert.ok(await page.locator('.sct-guide .sct-' + index).isVisible());
      assert.equal(await page.locator('#sct-eg svg .sct-cue:visible').count(), 1);
    }

    await visit('animation-and-animated-rings', '#mx-lawvere', 1);
    const law = page.locator('#mx-lawvere');
    const beforeLaw = await law.locator('.mx-result').innerText();
    await law.locator('.mx-pick button').first().click();
    assert.notEqual(await law.locator('.mx-result').innerText(), beforeLaw);
    const refl = page.locator('#proof-reflexive');
    await refl.locator('.bp-action').click();
    await refl.locator('[data-bp-index="2"]').click();
    assert.match(await refl.locator('.bp-plot').textContent(), /7/);
    assert.ok(await refl.locator('[data-bp-case="2"]').isVisible());

    assert.deepEqual(errors, []);
    console.log(lang, 'diagram guidance and controls passed');
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({
    ...(CHROME_PATH ? {executablePath:CHROME_PATH} : {channel:'chrome'}),
    ignoreDefaultArgs: ['--hide-scrollbars']
  });
  try {
    for (const lang of ['zh', 'en']) {
      for (const width of [390, 1280]) await check(browser, lang, width);
      await checkFigures(browser, lang);
      for (const width of [393, 320, 1280]) await checkAlignedMath(browser, lang, width);
    }
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error);process.exitCode = 1;});
