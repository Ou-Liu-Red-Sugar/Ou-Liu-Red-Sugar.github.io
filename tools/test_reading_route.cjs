// node tools/test_reading_route.cjs <Hugo destination>
const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const {open, origin, chrome} = require("./anima/test_reader.cjs");
const {phases} = require("../data/notebook_map.json").reading_route;
const route = origin + "/zh/notebook/reading-route/";
const steps = phases.flatMap(phase => phase.steps);
const published = steps.filter(step => step.status === "available");

async function check(browser, width, errors) {
  const page = await open(browser, width, errors);
  const rows = page.locator(".notebook-route .nb-row");
  const volumes = page.locator(".notebook-route details");
  const read = page.locator(".nb-card-read:visible");
  const visible = async selector => page.waitForFunction(sel => {
    const rect = document.querySelector(sel)?.getBoundingClientRect();
    const header = document.querySelector("header.header")?.getBoundingClientRect();
    return rect && rect.top >= (header?.bottom || 0) && rect.bottom <= innerHeight;
  }, selector);
  await page.goto(route);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  assert.equal(await page.locator("main h1").count(), 1);
  assert.equal(await volumes.count(), phases.length);
  assert.equal(await read.count(), 0);
  assert.deepEqual(await rows.evaluateAll(nodes => nodes.map(el => [
    el.dataset.routeEntry, el.querySelector("a")?.getAttribute("href") || null
  ])), steps.map(s => [s.id, s.status === "available" ? s.url : null]));
  // Include collapsed topics and widths on both sides of the layout breakpoints.
  await volumes.evaluateAll(nodes => nodes.forEach(el => { el.open = true; }));
  const bad = await rows.evaluateAll(nodes => nodes.filter(row => {
    const note = row.querySelector(".nb-row-note");
    return row.offsetWidth < row.parentElement.clientWidth * 0.9 ||
      row.scrollWidth > row.clientWidth + 1 || note.offsetWidth < 160 ||
      note.scrollWidth > note.clientWidth + 1;
  }).map(row => row.dataset.routeEntry));
  assert.deepEqual(bad, [], "Narrow or overflowing summaries at " + width + "px: " + bad.join(", "));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  if ([390, 1280].includes(width)) {
    const summary = volumes.first().locator("summary");
    await summary.click();
    assert.equal(await rows.first().isVisible(), false);
    await summary.click();
    assert(await rows.first().isVisible());
    await page.locator('.route-heading a[href="#topics"]').click();
    await visible("#topics");
    await page.evaluate(id => localStorage.setItem("nb.read", JSON.stringify([id])), published[0].id);
    await page.reload();
    await read.first().waitFor();
    assert.deepEqual(await read.allTextContents(), ["已读"]);
    const step = width < 600 ? published.at(-1) : published[Math.floor(published.length / 2)];
    const hash = "#entry-" + step.id;
    await page.locator(hash + " > a").click();
    await page.waitForURL(origin + step.url);
    const back = page.locator('a[href="/zh/notebook/reading-route/' + hash + '"]');
    assert.equal(await back.count(), 2);
    await (width < 600 ? back.last() : back.first()).click();
    await page.waitForURL(route + hash);
    await visible(hash);
    assert.equal(await page.locator(hash + ":target").count(), 1);
  }
  await page.context().close();
}

(async () => {
  const errors = [], widths = [320, 390, 600, 601, 768, 900, 901, 1024, 1280, 1440];
  const browser = await chromium.launch({executablePath:chrome, headless:true});
  try {
    for (const width of widths) await check(browser, width, errors);
    assert.deepEqual(errors, []);
    console.log({widths, phases:phases.length, entries:steps.length, published:published.length});
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
