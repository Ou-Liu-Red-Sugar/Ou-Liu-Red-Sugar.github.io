// Run with the compiled site path, optionally --webkit. Uses the existing offline fixture.
const assert = require("node:assert/strict");
const {chromium, webkit} = require("playwright-core");
const {open, origin, chrome} = require("./anima/test_reader.cjs");
const useWebKit = process.argv.includes("--webkit");
const errors = [];

async function ready(page) {
  await page.waitForFunction(() => document.querySelectorAll('.post-content mjx-container[display]').length === 8);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("mjx-merror,.MathJax_Error").count(), 0);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
}

async function check(page, lang) {
  const note = "/" + lang + "/notes/from-beta-to-conditional-expectation/";
  const width = page.viewportSize().width;
  await page.goto(origin + note);
  await ready(page);
  const figure = page.locator(".beta-lab");
  const inputs = figure.locator('input[type="range"]');
  const pair = figure.locator("[data-pair]");
  const reset = figure.locator("[data-reset]");
  const values = () => inputs.evaluateAll(nodes => nodes.map(n => n.valueAsNumber));
  await reset.waitFor();
  const area = await figure.boundingBox();
  assert(area.width <= width && area.height <= page.viewportSize().height - (width < 700 ? 150 : 100));
  assert.equal(await inputs.count(), 3);
  assert.deepEqual(await values(), [-2,4,-2]);
  assert.equal(await figure.locator("[data-beta]").textContent(), "0");
  assert.deepEqual(await figure.locator("[data-gap]").allTextContents(), ["−2","+4","−2"]);
  await inputs.first().press("ArrowDown");
  assert.deepEqual(await values(), [-2.5,4,-2.5]);
  await inputs.first().press("End");
  assert.deepEqual(await values(), [6,4,6]);
  await inputs.nth(1).press("Home");
  assert.deepEqual(await values(), [6,-6,6]);
  await reset.click();
  // Use the visible dot, not a hard-coded thumb coordinate.
  await figure.evaluate(f => f.scrollIntoView({block:"center", behavior:"instant"}));
  const dot = await figure.locator(".bl-point").first().boundingBox();
  const x = dot.x + dot.width / 2, y = dot.y + dot.height / 2;
  const delta = (await figure.locator(".bl-chart").boundingBox()).height * 3 / 16;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + delta, {steps:6});
  await page.mouse.up();
  assert.deepEqual(await values(), [-5,4,-5]);
  assert.equal(await figure.locator("[data-alpha]").textContent(), "−2%");
  assert.equal(await figure.locator("[data-beta]").textContent(), "0");
  await pair.uncheck();
  for (let i=0; i<6; i++) await inputs.last().press("ArrowUp");
  assert.deepEqual(await values(), [-5,4,-2]);
  assert.equal(await figure.locator("[data-beta]").textContent(), "0.3");
  assert.deepEqual(await figure.locator("[data-fit]").allTextContents(), ["−2.5%","−1%","+0.5%"]);
  await inputs.nth(1).press("ArrowUp");
  assert.equal(await figure.locator("[data-beta]").textContent(), "0.3");
  await reset.click();
  assert(await pair.isChecked());
  assert.deepEqual(await values(), [-2,4,-2]);
  assert.equal(await page.locator(".post-content a.wk-inline").count(),3);

  const slug = lang === "en" ? "conditional-expectation" : "portfolio-beta";
  await page.locator("#term-"+slug).click();
  await page.locator("#reference-content .reference-open").click();
  await page.waitForURL(url => url.pathname === "/" + lang + "/wiki/" + slug + "/");
  const back = page.locator(".m-return");
  await back.waitFor();
  const anchor = slug === "portfolio-beta" ? "regression-line" : "conditional-means";
  assert(await page.locator('a[href="' + note + '#' + anchor + '"]').count());
  await back.click();
  await page.waitForURL(origin + note + "#term-" + slug);
  await ready(page);
  await page.waitForFunction(id => {
    const r = document.getElementById(id).getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight;
  }, "term-" + slug);
  console.log(lang, width, "paired / independent / keyboard / reset / Wiki round trip");
}

(async () => {
  const browser = await (useWebKit ? webkit : chromium).launch(useWebKit ? {} : {executablePath:chrome});
  try {
    for (const [lang, width, height] of [["zh",320,568],["en",390,844],["en",768,980],["zh",1150,800],["en",1280,900]]) {
      const page = await open(browser, width, errors);
      await page.setViewportSize({width,height});
      await check(page, lang);
      await page.context().close();
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
