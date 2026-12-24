// Run with: node tools/test_home.cjs <built directory> [--webkit]
const assert = require("node:assert/strict");
const { chromium, webkit } = require("playwright-core");
const { open, origin, chrome } = require("./anima/test_reader.cjs");
const { reading_route: route } = require("../data/notebook_map.json");
const recent = require("../data/notebook.json").entries.filter(row => row.lang === "zh")
  .sort((a, b) => b.revised.localeCompare(a.revised)).slice(0, 8);
const catalog = require("../data/fieldnotes/catalog.json");
const states = require("../data/fieldnotes/states.json");
const wk = process.argv.includes("--webkit");
const errors = [];
const total = Object.keys(catalog.companies).length;
const frequencies = states.map(s => [s.id, Object.values(catalog.companies).filter(c => c.status === s.id).length]);

async function checkHeader(page) {
  await page.evaluate(() => document.fonts.ready);
  const metrics = await page.locator(".masthead-nav").evaluate(nav => {
    const targets = [...nav.querySelectorAll(":scope > details > summary, :scope > .masthead-wiki > a, :scope > a")];
    const text = targets.map(el => {
      const range = document.createRange();
      range.selectNodeContents((el.querySelector("span") || el).firstChild);
      return range.getBoundingClientRect();
    });
    const arrows = [...nav.querySelectorAll("summary svg")].map(el => el.getBoundingClientRect());
    const delta = boxes => {
      const centers = boxes.map(r => r.y + r.height / 2);
      return Math.max(...centers) - Math.min(...centers);
    };
    return [targets.length, delta(text), delta(arrows), document.documentElement.scrollWidth - innerWidth];
  });
  assert.equal(metrics[0], 5);
  assert(metrics[1] < 1 && metrics[2] < 1 && metrics[3] <= 0, "Nav/overflow " + metrics);
}

async function checkIllustrations(page) {
  const reader = page.locator("[data-knot-reader]");
  const caption = page.locator("[data-read-plate]");
  await caption.press("Enter");
  await reader.locator("[data-model-ready]").waitFor();
  for (const [shape, count] of [["trefoil", 3], ["figure-eight", 4], ["hopf", 2]]) {
    if (shape !== "trefoil") {
      await reader.locator("[data-next-knot]").click();
      await page.locator('.plate-print img[data-shape="' + shape + '"]:visible').waitFor();
    }
    assert.equal(await reader.locator("#knot-name").textContent(), await caption.locator("[data-plate-title]").textContent());
    assert.equal(await reader.locator("[data-knot-reference]").getAttribute("href"), await caption.getAttribute("href"));
    await reader.locator("[data-marks]").check();
    await page.waitForFunction(n => document.querySelector("[data-total]").textContent.includes(n), count);
    assert(await reader.evaluate(el => el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1),
      "Knot figure and controls do not fit");
    await reader.locator("[data-rotate]").press("End");
    await page.waitForFunction(() => document.querySelector("[data-degrees]").value === "90°");
    await reader.locator("[data-reset-knot]").click();
    await page.waitForFunction(() => document.querySelector("[data-degrees]").value === "0°");
  }
  await page.keyboard.press("Escape");
  await reader.waitFor({state:"hidden"});
  assert(await caption.evaluate(el => document.activeElement === el), "Return focus to caption");
}

async function checkReading(page, lang) {
  const questions = page.locator("#questions details");
  assert(await questions.first().evaluate(el => el.open));
  assert.equal(await questions.first().locator('a[href$="#COST"]').getAttribute("href"), "/" + lang + "/fieldnotes/register/#COST");
  for (const question of (await questions.all()).slice(1)) {
    await question.locator("summary").click();
    assert(await question.locator("p").isVisible());
    assert(await question.locator("a").count() >= 2);
  }
  const updates = page.locator("#updates");
  await updates.locator("details summary").click();
  const displayed = await updates.locator("li:visible a").evaluateAll(links => links.map(a => [a.href, a.querySelector("span").textContent]));
  const feed = await updates.locator(".updates-rss").evaluate(async a => {
    const xml = await (await fetch(a.href)).text();
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    return [a.pathname, [...doc.querySelectorAll("channel > item")].map(el =>
      [el.querySelector("link").textContent, el.querySelector("title").textContent])];
  });
  assert.deepEqual(feed, ["/" + lang + "/updates.xml", displayed]);
}

async function checkAbout(page, lang) {
  await page.goto(origin + "/" + lang + "/about/#about-timeline");
  await checkHeader(page);
  const future = page.locator(".timeline li.is-upcoming");
  assert.equal(await future.count(), 1);
  assert.equal(await future.locator("time").textContent(), "2027");
  assert.equal(await future.locator("span, small").count(), 0);
  assert.match(await future.locator("strong").textContent(), lang === "zh" ? /^即将出任.*CFO/ : /^Incoming .*CFO/);
  assert.equal(await future.evaluate(el => getComputedStyle(el).borderLeftStyle), "dashed");
  assert(await page.locator(".timeline li:not(.is-upcoming)").evaluateAll(items =>
    items.length > 0 && items.every(el => getComputedStyle(el).borderLeftStyle === "solid")));
}

async function checkHome(page, lang, width) {
  const $ = s => page.locator(s);
  const urls = [];
  page.on("request", req => urls.push(new URL(req.url()).pathname));
  const base = origin + "/" + lang + "/";
  await page.goto(base);
  await checkHeader(page);
  assert.equal(await $(".home-seal").textContent(), "红糖");
  if (lang === "en") {
    const investing = $("details.masthead-dropdown").filter({hasText: "Investment Notebook"});
    await investing.locator("summary").click();
    const menu = await investing.locator(".masthead-dropdown-menu").boundingBox();
    assert(menu.x >= 0 && menu.x + menu.width <= width, "Investing menu clips the viewport");
    assert.equal(await investing.locator('a[href="/en/notebook/"] .md-item-meta').innerText(), "Chinese only");
    await investing.locator("summary").click();
    assert.equal(await $("[data-desk-next]").innerText(), "Chinese only");
    assert.match(await $("#investment-notebook .home-sec-sub").innerText(), /currently available in Chinese only/i);
  }
  assert.deepEqual(await $(".home-entry-title").evaluateAll(links => links.map(a => a.pathname)),
    ["/" + lang + "/notes/", "/" + lang + "/fieldnotes/", "/zh/notebook/", "/" + lang + "/wiki/"]);
  assert.equal(await $(".ft-shelf li a").count(), 8);
  assert(!urls.some(url => /tree-\w+\.|fieldnotes-tree\.js|d3-hierarchy|glossary-|search-engine|MathJax/.test(url)));
  assert.equal(urls.filter(u => /frontispiece\/.*\.svg$/.test(u)).length, 1);
  const shown = () => $(".plate-print img:visible").getAttribute("src");
  const first = await shown();
  assert(first.includes("trefoil"));
  const dir = await $(".home-directory").boundingBox();
  await $('[data-turn="1"]').click();
  await $('.plate-print img[src*="figure-eight"]:visible').waitFor();
  await page.locator('[data-turn="1"]').press("ArrowRight");
  await $('.plate-print img[src*="hopf"]:visible').waitFor();
  await $('[data-turn="1"]').click();
  await $('.plate-print img[src*="trefoil"]:visible').waitFor();
  assert.equal(await shown(), first);
  assert.deepEqual(await $(".home-directory").boundingBox(), dir, "Plate changed directory position");
  assert(!urls.some(url => url.endsWith("/knots.js")));
  await checkIllustrations(page);
  await $("[data-copy-email]").click();
  assert.equal(await page.evaluate(() => window.packet), await $("[data-copy-email]").getAttribute("data-copy-email"));

  await checkReading(page, lang);
  assert.equal(await $(".home-route a:visible").getAttribute("href"), route.steps[0].url);

  const search = $("[data-lookup]");
  await search.fill("楼门钥匙");
  await $('[data-go="stock-RBA"]').waitFor();
  await $('[data-go="stock-RBA"]').click();
  assert.equal(await $(".ft-record:visible").getAttribute("href"), "/" + lang + "/fieldnotes/register/#RBA");
  if (width <= 930) await $("[data-close-note]").click();
  await search.fill("");
  await $(".ft-shelf").waitFor();
  for (const state of [...states, {mark: "revisited"}]) {
    const filter = $('[data-kind="' + state.mark + '"]').first();
    await filter.click();
    assert.equal(await filter.getAttribute("aria-pressed"), "true");
    assert(await $(".ft-unit").count());
  }
  await $("[data-clear]").click();
  await $(".ft-shelf").waitFor();
  assert.equal(urls.filter(u => /\/tree-\w+\..*json/.test(u)).length, 1);
  for (const tab of ["graph", "recent", "start", "volumes"]) {
    const trigger = $('[data-home-tab="' + tab + '"]');
    await trigger.click();
    await $('[data-home-panel="' + tab + '"]').waitFor();
    assert.equal(await trigger.getAttribute("aria-selected"), "true");
    assert.equal(await $("[data-home-panel]:visible").count(), 1);
    if (tab === "recent") {
      const ids = await $(".home-note-list li").evaluateAll(links => links.map(a => a.dataset.article));
      assert.deepEqual(ids.sort(), recent.map(item => item.node_id).sort());
      const dates = await $(".home-revision-date time").evaluateAll(times => times.map(t => t.dateTime));
      assert.deepEqual(dates, [...new Set(recent.map(item => item.revised))]);
    }
    if (tab === "graph") {
      await $('[data-hg-node="A"]').click();
      assert(await $("[data-hg-svg] path").count() > 1);
    }
  }
  const saved = route.steps[3];
  await page.evaluate(step => localStorage.setItem("nb.last", JSON.stringify(step)), saved);
  await page.reload();
  await $(".home-resume").waitFor();
  assert.equal(await $(".home-resume").getAttribute("href"), saved.url);
  assert.equal(await $(".home-route a:visible").getAttribute("href"), saved.url);
  assert(await $("[data-desk-next]").isHidden());
  await checkHeader(page);
  if (lang === "en") {
    await page.goto(base + "notebook/");
    assert.match(await $("main").innerText(), /currently available in Chinese only/i);
    assert.equal(await $('main a[hreflang="zh"]').getAttribute("href"), "/zh/notebook/");
    assert(await $('main a[href="/en/notebook/notation/"]').isVisible());
  }
}

async function checkRegister(page, lang) {
  const $ = s => page.locator(s);
  const base = origin + "/" + lang + "/fieldnotes/register/";
  const count = () => $("[data-fn-row]:not([hidden])").count();
  await page.goto(base);
  await checkHeader(page);
  assert.equal(await count(), total);
  assert.equal(await $(".masthead-language").evaluate(a => a.pathname),
    (lang === "zh" ? "/en/" : "/zh/") + "fieldnotes/register/");
  for (const [filter, n] of [...frequencies, ["recent", 14], ["revisited", 27], ["shortlist", 12], ["price", 9], ["archive", 9], ["all", total]]) {
    await $('[data-filter="' + filter + '"]').click();
    assert.equal(await count(), n, filter);
  }
  for (const [q, n] of [["ADP JPM", 2], ["2026-12-21", 57], ["2026-12-22", 14], ["楼门钥匙", 1], ["brk.b", 1], ["CMG", 1]]) {
    await $("[data-fn-query]").fill(q);
    assert.equal(await count(), n, q);
  }
  await $("[data-fn-clear]").click();
  await $("#RBA .fn-id").click();
  await $('#RBA .fn-related a[href="#CPRT"]').click();
  await $("#record-CPRT").waitFor();
  assert.equal(await $(".masthead-language").evaluate(a => a.hash), "#CPRT");
  await page.goBack();
  await $("#record-RBA").waitFor();
  await $(".masthead-language").click();
  await $("#record-RBA").waitFor();
  assert.equal(new URL(page.url()).hash, "#RBA");
  await page.goto(base + "#TinyTapeout");
  await $("#record-TinyTapeout").waitFor();
  await page.goto(base + "#CMG");
  await $("#record-CMG").waitFor();
  assert.equal(await count(), 9);
}

async function checkTree(page, lang, width) {
  const $ = s => page.locator(s);
  const base = origin + "/" + lang + "/fieldnotes/";
  await page.goto(base);
  await $('[data-ready="true"]').waitFor();
  await checkHeader(page);
  for (const [mark, count] of [["k",44],["w",14],["c",9],["s",160],["revisited",27]]) {
    assert.equal(Number(await $('button[data-kind="' + mark + '"] span').textContent()), count);
  }
  for (const code of ["RBA", "BRK.B", "TinyTapeout", "CMG", "TXRH", "IDXX", "ROL", "喜诗"]) {
    await page.goto(base + "#" + code);
    await page.locator('.ft-record[href$="#' + code + '"]:visible').waitFor();
    if (width <= 930) await $("[data-close-note]").click();
  }
  await $("[data-reset]").click();
  await $("[data-lookup]").fill("楼门钥匙");
  await $('[data-go="stock-RBA"]').waitFor();
  await $("[data-lookup]").fill("zzznosuchphrase");
  assert.equal(await $(".ft-unit").count(), 0);
  await $("[data-clear]").click();
  await $("[data-expand]").click();
  assert(await $(".ft-node").count() >= total);
  await checkHeader(page);
}

(async () => {
  const browser = await (wk ? webkit : chromium).launch(wk ? {} : {executablePath: chrome});
  try {
    for (const [width, lang] of [[390, "zh"], [320, "en"], [390, "en"], [700, "zh"], [1440, "zh"], [1150, "en"]]) {
      const page = await open(browser, width, errors);
      try {
        await checkHome(page, lang, width);
        await checkAbout(page, lang);
        await checkRegister(page, lang);
        await checkTree(page, lang, width);
        console.log(wk ? "WebKit" : "Chromium", width, lang, "OK");
      } catch (error) {
        console.error(width, lang, page.url(), error.stack);
        errors.push(width + " " + lang + ": " + error.message);
      }
      await page.context().close();
    }
  } finally {
    await browser.close();
  }
  assert.deepEqual(errors, []);
})().catch(error => {console.error(error); process.exitCode = 1;});
