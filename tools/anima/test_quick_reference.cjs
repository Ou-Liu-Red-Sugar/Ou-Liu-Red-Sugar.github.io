// Run with the same local Hugo output and clipboard fixture as test_library.cjs.
const assert = require("node:assert/strict");
const { chromium, webkit } = require("playwright-core");
const { open, origin, chrome, folder } = require("./test_reader.cjs");
const codes = require("../../data/anima/glossary.json");
const terms = require("../../data/anima/terms.json");
const entry = terms["accounting-standards"];
const hasCode = id => codes.some(row=>row.id===id);
const rev = hasCode("std-rev-606");
const intang = hasCode("std-intang-38");
const wk = process.argv.includes("--webkit");
const errors = [];

async function checkSearch(page, lang) {
  // Stall the large file, including across a language change. The small
  // directory must be useful on its own and keep the keyboard selection.
  const base = origin + "/" + lang + "/";
  const dialog = page.locator("#search-dialog");
  const input = dialog.locator("[data-search-input]");
  const selected = dialog.locator('a.search-result[aria-selected="true"]');
  const status = dialog.locator("[data-search-status]");
  const search = async (query, slug, language = lang) => {
    await input.fill(query);
    await dialog.locator('a[aria-selected="true"][href="/' + language + '/wiki/' + slug + '/"]').waitFor();
  };
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route("**/notebook/site-search-*.json", async route => {
    await pending;
    await route.fallback();
  });
  let directories = 0;
  page.on("request", r => { if (r.url().includes("/notebook/wiki-titles.")) directories++; });
  await page.goto(base);
  assert.equal(directories, 0);
  await page.keyboard.press("Control+k");
  let target;
  try {
    if (terms["risk-reward-ratio"]) await search("风险收益比", "risk-reward-ratio");
    else await search("等化子", "equalizer");
    for (const name of ["(∞,1)-category", "(∞,1)-范畴", "无穷范畴", "∞-范畴", "∞-category"]) {
      await search(name, "category");
    }
    await search("Dr", "double-entry-bookkeeping");
    await search("DR", "deferred-revenue");
    if (intang) await search("IAS38", "capitalization-expensing");
    else await search("IFRS16", "lease-accounting");
    if (rev) await search("ASC 606", "revenue-recognition");
    else await search("ASC 842", "lease-accounting");
    assert.match(await status.textContent(), /Wiki/);
    const other = lang === "zh" ? "en" : "zh";
    await dialog.locator("[data-search-lang]").selectOption(other);
    await search("ROIC", "roic", other);
    await dialog.locator("[data-search-lang]").selectOption(lang);
    await dialog.locator('[data-search-kind="blog"]').click();
    assert.equal(await selected.count(), 0);
    await dialog.locator('[data-search-kind="wiki"]').click();
    if (terms["distinguished-square"] && terms["nisnevich-cover"])
      await search("Nisnevich", lang === "zh" ? "distinguished-square" : "nisnevich-cover");
    else await search("equalizer", "equalizer");
    await input.press("ArrowDown");
    target = await selected.getAttribute("href");
  } finally {
    release();
  }
  await dialog.locator(".search-kind-count").first().waitFor();
  assert.equal(await selected.getAttribute("href"), target);
  await search("Dr", "double-entry-bookkeeping");
  await search("DR", "deferred-revenue");
  if (rev) await search("ASC606", "revenue-recognition");
  else await search("ASC842", "lease-accounting");
  if (intang) await search("IAS 38", "capitalization-expensing");
  else await search("IFRS 16", "lease-accounting");
  await input.press("Escape");
  await page.keyboard.press("Control+k");
  await search("ROIC", "roic");
  assert.equal(directories, 1);
  await input.press("Enter");
  await page.waitForURL(base + "wiki/roic/");
}

async function check(page, lang, width) {
  const base = origin + "/" + lang + "/";
  const sheet = page.locator("[data-glossary-dialog]");
  const query = sheet.locator("[data-glossary-query]");
  const results = sheet.locator("[data-gl-item]");
  const close = () => sheet.locator("[data-glossary-close]").click();
  const first = async id => {
    await results.first().waitFor();
    assert.equal(await results.first().getAttribute("data-gl-item"), id);
    assert(await results.first().evaluate(row => row.open));
  };
  const layout = async () => {
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), page.url());
    if (await sheet.isVisible()) {
      assert(await sheet.evaluate(el => {
        const box = el.getBoundingClientRect();
        return box.left >= -1 && box.right <= innerWidth + 1 && box.bottom <= innerHeight + 1 &&
          el.scrollWidth <= el.clientWidth + 1 && el.querySelector(".w-gl-body").clientHeight > 100;
      }), "lookup panel must fit");
    }
  };
  let requests = 0;
  page.on("request", request => {
    if (/\/glossary-(zh|en)\..*\.json/.test(request.url())) requests++;
  });
  await page.goto(base);
  assert.equal(requests, 0);
  assert.equal(await page.locator(".masthead-wiki > a").evaluate(a => a.href), base + "wiki/");
  await page.locator(".wiki-dropdown summary").click();
  await page.locator(".wiki-dropdown [data-glossary-open]").click();
  await results.first().waitFor();
  assert.equal(await results.count(), codes.length);
  assert.equal(await sheet.getAttribute("aria-modal"), "false");
  await layout();
  for (const [text,id,slug] of [
    ["FCF","fcf","free-cash-flow"], ["ROIC","roic","roic"],
    ["β","market-beta","portfolio-beta"],["Beta","market-beta","portfolio-beta"],
    ["CAPM","capm","portfolio-beta"],["Perp","perp","perpetual-futures"]
  ]) {
    if (!terms[slug]) {
      assert(!hasCode(id), "hidden Wiki article in quick reference " + id);
      continue;
    }
    await query.fill(text);
    await first(id);
    assert.equal(await results.first().locator(".w-gl-link").evaluate(a=>a.href),base+"wiki/"+slug+"/");
    await layout();
  }
  await query.fill("");
  await close();
  await page.locator(".hld-wiki [data-glossary-open]").click();
  assert.equal(requests, 1);
  await page.keyboard.press("Escape");
  assert(await sheet.isHidden());

  // Let the user get ahead of the directory's module, as on a slow connection.
  let resume;
  const gate = new Promise(resolve => { resume = resolve; });
  await page.route("**/notebook/math-library.js*", async route => {
    await gate;
    await route.fulfill({path:folder + "/notebook/math-library.js"});
  }, {times:1});
  const navigation = page.goto(base + "wiki/");
  const filter = page.locator(".m-filter [name=q]");
  const lookup = rev ? "ASC606" : "ASC842";
  try { await filter.fill(lookup); } finally { resume(); }
  await navigation;
  assert.equal(new URL(page.url()).searchParams.get("q"), lookup);
  assert.equal(await filter.inputValue(), lookup);
  assert(await page.locator(rev ? "#term-revenue-recognition" : "#term-lease-accounting").isVisible());
  const bar = page.locator(".w-search-row");
  assert.equal(await bar.locator("[data-glossary-open]").count(), 0);
  if (width <= 820) {
    const row = await bar.boundingBox();
    const box = await bar.locator(".m-query").boundingBox();
    assert(Math.abs(row.x - box.x) < 1 && Math.abs(row.width - box.width) < 1 && box.height >= 44);
  }
  const reference = page.locator(".masthead-reference");
  await reference.click();
  assert.equal(await query.inputValue(), lookup);
  await first(rev ? "std-rev-606" : "std-lease-842");
  await close();
  await filter.fill(lang === "zh" ? "滤链" : "filtration");
  await reference.click();
  assert.equal(await query.inputValue(), lookup, "Keep the last lookup for an unrelated Wiki query");
  await close();
  await page.locator(".m-filter [data-reset]").click();
  await page.locator('[data-domain-tab="accounting"]').click();
  assert(await page.locator("#term-accounting-standards").isVisible());
  await layout();

  const from = "/zh/accounting/double-entry-debits-credits-coa/#AC-02";
  await page.goto(base + "wiki/accounting-standards/?from=" + encodeURIComponent(from));
  await page.locator(".w-end:visible").waitFor();
  assert.equal(new URL(page.url()).search, "");
  assert.equal(await page.locator(".m-return").evaluate(a => a.href), origin + from);
  assert.equal(requests, 2);
  const map = page.locator("#standards-map");
  await map.scrollIntoViewIfNeeded();
  await map.locator("img").evaluate(img => img.decode());
  assert(await map.evaluate(el => {
    const img = el.querySelector("img");
    const box = img.getBoundingClientRect();
    return img.alt && box.width > 200 && box.height > 140 && box.height <= innerHeight &&
      box.left >= 0 && box.right <= innerWidth && !/[«»¦]/.test(el.dataset.tex);
  }), "standards comparison");
  const y = await page.evaluate(() => scrollY);
  await page.keyboard.press("Shift+G");
  await results.first().waitFor();
  assert.equal(await page.evaluate(() => scrollY), y);
  assert.equal(await results.count(), codes.length);
  assert.equal(await results.first().getAttribute("data-gl-item"), entry.codes[0]);
  await layout();
  if (width >= 1100) {
    const graphic = await map.boundingBox();
    assert(graphic.x + graphic.width <= (await sheet.boundingBox()).x, "map obscured");
  }
  await sheet.locator('[data-glossary-tab="here"]').click();
  assert.deepEqual(await results.evaluateAll(rows => rows.map(row => row.dataset.glItem)), entry.codes);
  await query.fill("DEALER");
  await sheet.locator("[data-glossary-all]").click();
  await first("dealer");
  for (const [term, id] of [["Dr","dr-cr"],["DR","dr-liab"],["ASC 842","std-lease-842"],["COGS","cogs"],
    ["IAS38","std-intang-38"],["ASC 606","std-rev-606"]]) {
    if (!hasCode(id)) continue;
    await query.fill(term);
    await first(id);
  }
  const onward = await results.first().locator(".w-gl-link").evaluate(a => new URL(a.href).search);
  assert.equal(onward, "");
  await query.press("Shift+G");
  assert(await sheet.isVisible(), "allow capital G in a query");
  await query.press("Escape");
  assert(await sheet.isHidden());
  const label = intang ? "IAS 38" : "IAS";
  const code = page.locator('code[data-lookup-code="' + label + '"]').last();
  // On the short version the example lives in a reader-selected supplement.
  const supplement = await code.evaluate(el => el.closest("details:not([open])")?.id);
  if (supplement) await page.locator('.rc-prompts button[aria-controls="' + supplement + '"]').click();
  await code.waitFor({state:"visible"});
  await code.evaluate(el => scrollBy(0, el.getBoundingClientRect().top - innerHeight * .8));
  const before = await page.evaluate(() => scrollY);
  await code.click();
  await first(intang ? "std-intang-38" : "ifrs-ias");
  if (width < 1100) assert((await code.boundingBox()).y < (await sheet.boundingBox()).y);
  await close();
  assert(Math.abs(await page.evaluate(() => scrollY) - before) < 2, "restore reading position");
  await code.evaluate(el => getSelection().selectAllChildren(el));
  await page.keyboard.press("Shift+G");
  assert.equal(await query.inputValue(), label);
  await close();
  if (rev) {
    await map.locator("[data-lookup-code]").click();
    await first("std-rev-606");
    await close();
  } else {
    assert.equal(await map.locator("[data-lookup-code]").count(), 0);
  }
  assert.equal(requests, 3);
  await layout();
  const region = page.locator("#rc-version");
  if (await region.count()) {
    await region.selectOption("us");
    await reference.click();
    await sheet.locator(".w-gl-guide").click();
    await page.waitForURL(url => url.hash === "#standards-map" && url.searchParams.get("basis") === "us");
    assert.equal(await region.inputValue(), "us");
    assert(await sheet.isHidden());
  }

  if (terms["risk-reward-ratio"]) {
    await page.goto(base + "wiki/risk-reward-ratio/#risk-reward-map");
    const risk = page.locator("#risk-reward-map");
    await risk.locator("img").evaluate(img => img.decode());
    assert(await risk.evaluate(el => {
      const box = el.getBoundingClientRect();
      return el.querySelector("img").alt.includes("0.25") &&
        box.top >= document.querySelector(".masthead").getBoundingClientRect().bottom &&
        box.bottom <= innerHeight && el.scrollWidth <= el.clientWidth + 1;
    }), "risk/reward figure and caption visible on arrival");
  }

  if (lang === "zh") {
    await page.goto(base + "notebook/profit-capex-cash/");
    if (width === 390) {
      await page.route("**/notebook/glossary-*.json", route => route.fulfill({status:503,body:""}), {times:1});
    }
    await page.locator(".masthead-reference").click();
    if (width === 390) await sheet.locator("[data-glossary-retry]").click();
    await results.first().waitFor();
    assert.equal(await results.count(), codes.length);
    await sheet.locator('[data-glossary-tab="here"]').click();
    assert(await results.count() < codes.length && await sheet.locator(hasCode("ebit") ? '[data-gl-item="ebit"]' : '[data-gl-item="fcf"]').count());
    if (width === 1440) {
      const panel = await sheet.boundingBox(), text = await page.locator(".entry-body").boundingBox();
      assert(panel.x + panel.width <= text.x || panel.x >= text.x + text.width, "article obscured");
    }
    await layout();
    await close();
  }
}

(async () => {
  const browser = wk ? await webkit.launch() : await chromium.launch({executablePath:chrome});
  try {
    for (const [width, lang] of [[390,"zh"], [1440,"zh"], [320,"en"], [1150,"en"]]) {
      const page = await open(browser, width, errors);
      try {
        await check(page, lang, width);
        if (width < 700) await checkSearch(page, lang);
        console.log(wk ? "WebKit" : "Chromium", width, lang, "OK");
      } catch (error) {
        errors.push([width, lang, page.url(), error.stack].join(" "));
      }
      await page.context().close();
    }
  } finally {
    await browser.close();
  }
  assert.deepEqual(errors, []);
})().catch(error => { console.error(error); process.exitCode = 1; });
