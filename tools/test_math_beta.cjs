// Run with the compiled site path, optionally --webkit. Uses the existing offline fixture.
const assert = require("node:assert/strict");
const {chromium, webkit} = require("playwright-core");
const {open, origin, chrome} = require("./anima/test_reader.cjs");
const useWebKit = process.argv.includes("--webkit");
const errors = [];

async function ready(page) {
  await page.waitForFunction(() => document.querySelectorAll('.post-content mjx-container[display]').length >= 15);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("mjx-merror,.MathJax_Error").count(), 0);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
}

async function check(page, lang) {
  const note = "/" + lang + "/notes/from-beta-to-conditional-expectation/";
  const width = page.viewportSize().width;
  const maxHeight = page.viewportSize().height - (width < 700 ? 150 : 100);
  await page.goto(origin + note);
  await ready(page);

  const labs = page.locator(".beta-lab");
  assert.equal(await labs.count(), 3);
  for (let idx = 0; idx < 3; idx++) {
    const box = await labs.nth(idx).boundingBox();
    assert(box.width <= width + 1, `lab ${idx} width ${box.width} > ${width}`);
    assert(box.height <= maxHeight, `lab ${idx} height ${box.height} > ${maxHeight} at ${width}x${page.viewportSize().height}`);
  }

  // Lab 1: Three-state slope & residuals
  const slopeFig = page.locator('.beta-lab[data-beta-kind="slope"]');
  const inputs = slopeFig.locator('input[type="range"]');
  const pair = slopeFig.locator("[data-pair]");
  const reset = slopeFig.locator("[data-reset]");
  const values = () => inputs.evaluateAll(nodes => nodes.map(n => n.valueAsNumber));
  await reset.waitFor();
  assert.equal(await inputs.count(), 3);
  assert.deepEqual(await values(), [-2, 4, -2]);
  assert.equal(await slopeFig.locator("[data-beta]").textContent(), "0");
  assert.equal(await slopeFig.locator("[data-r2]").textContent(), "0%");
  assert.deepEqual(await slopeFig.locator("[data-gap]").allTextContents(), ["−2", "+4", "−2"]);
  await inputs.first().press("ArrowDown");
  assert.deepEqual(await values(), [-2.5, 4, -2.5]);
  await inputs.first().press("End");
  assert.deepEqual(await values(), [6, 4, 6]);
  await inputs.nth(1).press("Home");
  assert.deepEqual(await values(), [6, -6, 6]);
  await reset.click();

  await slopeFig.evaluate(f => f.scrollIntoView({block: "center", behavior: "instant"}));
  const dot = await slopeFig.locator(".bl-point").first().boundingBox();
  const x = dot.x + dot.width / 2, y = dot.y + dot.height / 2;
  const delta = (await slopeFig.locator(".bl-chart").boundingBox()).height * 3 / 16;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + delta, {steps: 6});
  await page.mouse.up();
  assert.deepEqual(await values(), [-5, 4, -5]);
  assert.equal(await slopeFig.locator("[data-alpha]").textContent(), "−2%");
  assert.equal(await slopeFig.locator("[data-beta]").textContent(), "0");
  await pair.uncheck();
  for (let i = 0; i < 6; i++) await inputs.last().press("ArrowUp");
  assert.deepEqual(await values(), [-5, 4, -2]);
  assert.equal(await slopeFig.locator("[data-beta]").textContent(), "0.3");
  assert.deepEqual(await slopeFig.locator("[data-fit]").allTextContents(), ["−2.5%", "−1%", "+0.5%"]);
  await inputs.nth(1).press("ArrowUp");
  assert.equal(await slopeFig.locator("[data-beta]").textContent(), "0.3");
  await reset.click();
  assert(await pair.isChecked());
  assert.deepEqual(await values(), [-2, 4, -2]);

  // Lab 2: L² subspace projection & three-way variance bar
  const projFig = page.locator('.beta-lab[data-beta-kind="projection"]');
  assert.equal(await projFig.locator("[data-proj-beta]").textContent(), "0");
  assert.equal(await projFig.locator("[data-pct-lin]").textContent(), "0%");
  await projFig.locator('[data-regime="gauss"]').click();
  assert.equal(await projFig.locator("[data-proj-beta]").textContent(), "0.75");
  assert.equal(await projFig.locator("[data-pct-nonlin]").textContent(), "0%");
  assert.equal(await projFig.locator("[data-proj-gap]").textContent(), "0 pp");
  await projFig.locator('[data-regime="crash"]').click();
  assert(Number(await projFig.locator("[data-proj-beta]").textContent()) > 0.45);
  assert(await projFig.locator("[data-proj-gap]").textContent().then(t => t.startsWith("−")));

  // Lab 3: Beta hedging & left-tail concavity
  const hedgeFig = page.locator('.beta-lab[data-beta-kind="hedge"]');
  assert.equal(await hedgeFig.locator("[data-h-beta]").textContent(), "0");
  assert.equal(await hedgeFig.locator("[data-h-down]").textContent(), "−1.5%");
  assert.equal(await hedgeFig.locator("[data-h-crash]").textContent(), "−4.2%");
  await hedgeFig.locator('[data-hpreset="0"]').click();
  assert.equal(await hedgeFig.locator("[data-h-beta]").textContent(), "+0.9");
  assert.equal(await hedgeFig.locator("[data-h-down]").textContent(), "−6%");
  await hedgeFig.locator('[data-hpreset="1.8"]').click();
  assert.equal(await hedgeFig.locator("[data-h-beta]").textContent(), "−0.9");
  assert.equal(await hedgeFig.locator("[data-h-down]").textContent(), "+3%");
  assert.equal(await hedgeFig.locator("[data-h-up]").textContent(), "−6%");

  // 7 inline Wiki terms & round-trip return navigation
  assert.equal(await page.locator(".post-content a.wk-inline").count(), 7);
  const [slug, anchor] = lang === "en"
    ? ["radon-nikodym-and-lebesgue-decomposition", "radon-nikodym"]
    : ["portfolio-beta", "regression-line"];
  await page.locator("#term-" + slug).click();
  await page.locator("#reference-content .reference-open").click();
  await page.waitForURL(url => url.pathname === "/" + lang + "/wiki/" + slug + "/");
  const back = page.locator(".m-return");
  await back.waitFor();
  assert(await page.locator('a[href="' + note + '#' + anchor + '"]').count());
  await back.click();
  await page.waitForURL(origin + note + "#term-" + slug);
  await ready(page);
  await page.waitForFunction(id => {
    const r = document.getElementById(id).getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight;
  }, "term-" + slug);
  console.log(lang, width, "3 labs / variance split / hedge tilt / 7 Wiki links round trip");
}

(async () => {
  const browser = await (useWebKit ? webkit : chromium).launch(useWebKit ? {} : {executablePath: chrome});
  try {
    for (const [lang, width, height] of [["zh", 320, 568], ["en", 390, 844], ["en", 768, 980], ["zh", 1150, 800], ["en", 1280, 900]]) {
      const page = await open(browser, width, errors);
      await page.setViewportSize({width, height});
      await check(page, lang);
      await page.context().close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
