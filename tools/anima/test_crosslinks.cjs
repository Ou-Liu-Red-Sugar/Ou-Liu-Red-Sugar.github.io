// Run against Hugo output using test_reader.cjs's offline network and clipboard.
const assert = require("node:assert/strict");
const { chromium, webkit } = require("playwright-core");
const { open, origin, chrome } = require("./test_reader.cjs");
const { filters, glossaries, book, sources } = require("../../data/anima/crosslinks.json");
const terms = require("../../data/anima/terms.json");
const wk = process.argv.includes("--webkit");
const errors = [];
const geometry = "/zh/notes/anima-of-geometry/";

async function visit(page, path) {
  await page.goto(origin + path);
  await page.evaluate(() => document.fonts.ready);
}

async function layout(page) {
  const overflow = await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert(overflow <= 2, page.url() + " overflows by " + overflow);
}

async function lookup(page, slug) {
  const link = page.locator('[data-lookup-slug="' + slug + '"]').first();
  const toggle = link.locator("xpath=ancestor::details[not(@open)]/summary");
  if (await toggle.count()) await toggle.first().click();
  await layout(page);
  await link.click();
}

async function toWiki(page, slug, preview = true) {
  await lookup(page, slug);
  if (preview) {
    const panel = page.locator("#reference-content");
    const jump = panel.locator(".reference-open");
    await jump.waitFor();
    assert(await panel.locator("[data-reference-title]").isVisible());
    assert(await panel.locator(".m-preview").count());
    await layout(page);
    await jump.click();
  }
  await page.locator(".m-return:visible").waitFor();
  const cleanUrl = new URL(page.url());
  assert(cleanUrl.pathname.endsWith("/wiki/" + slug + "/"));
  assert.equal(cleanUrl.search, "");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), origin + cleanUrl.pathname);
  assert(await page.evaluate(() =>
    [...document.querySelectorAll("[data-next], .m-text a[data-reference], [data-translate], .masthead-language")]
      .every(a => !new URL(a.href).searchParams.has("from"))
  ));
  await layout(page);
}

async function previewMath(page) {
  // The EBIT definition now contains MathML. Use a text-only preview
  // to verify that plain definitions never load the formula module.
  await visit(page, "/zh/notebook/revenue-collections-working-capital/");
  const preview = page.locator("#reference-content .m-preview");
  await lookup(page, terms["revenue-recognition"] ? "revenue-recognition" : "accrual-accounting");
  await preview.waitFor();
  assert.equal(await preview.locator("math").count(), 0);
  assert.equal(await page.evaluate(() => performance.getEntriesByType("resource")
    .some(r => r.name.includes("/notebook/anima-type.js"))), false);
  await page.locator("#reference-close").click();

  // Switch from prose to formulas in the first note, then replace a
  // formula preview with another one in the second note.
  for (const slug of ["working-capital", "free-cash-flow", terms.ebit ? "ebit" : "invested-capital"]) {
    if (slug === "free-cash-flow") await visit(page, "/zh/notebook/profit-capex-cash/");
    await lookup(page, slug);
    await preview.locator(".formula.a-measured").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    const check = await preview.evaluate((root, slug) => {
      const source = document.querySelector('template[data-ref="wiki-' + slug + '"]').content;
      const tex = el => [...el.querySelectorAll("annotation")].map(a => a.textContent);
      return {
        original: tex(source), actual: tex(root),
        overflow: [root, ...root.querySelectorAll(".formula,.line-math,.m-atom")].some(el =>
          el.classList.contains("w-wide") || el.scrollWidth > el.clientWidth + 1),
        formulasFit: [...root.querySelectorAll(".formula")].every(line =>
          line.classList.contains("a-reflowed") ? !!line.querySelector("mtable") :
            line.querySelector("math").getBoundingClientRect().width <= line.clientWidth + 1),
        outside: [...document.querySelectorAll(".a-measured")].some(el => !root.contains(el))
      };
    }, slug);
    assert(check.original.length && !check.overflow && !check.outside, slug);
    assert.deepEqual(check.actual, check.original);
    assert(check.formulasFit, slug);
    await layout(page);
    await page.locator("#reference-close").click();
  }

  await visit(page, "/zh/notes/stochastic-processes-financial-markets/");
  const filtration = !!terms["filtration-and-stopping-time"];
  await lookup(page, filtration ? "filtration-and-stopping-time" : "lebesgue-integral");
  await preview.locator(".formula.a-measured").first().waitFor();
  const annotations = await preview.locator(filtration ? '[data-definition="def-filtration"] annotation' : "annotation").allTextContents();
  if (filtration) {
    assert.ok(annotations.some(s => s.includes("s\\le t\\implies\\mathcal F_s\\subseteq\\mathcal F_t")));
  } else {
    assert.ok(annotations.includes("(X,\\mathcal F,\\mu)"));
  }
  await page.locator("#reference-close").click();
  if (!terms["credit-spread-and-repo-funding"]) {
    assert.equal(await page.locator('[data-lookup-slug="credit-spread-and-repo-funding"]').count(), 0);
    return;
  }
  await lookup(page, "credit-spread-and-repo-funding");
  const atom = preview.locator(".m-atom").filter({hasText: "0<h<1"});
  await atom.waitFor();
  assert.match(await atom.textContent(), /^[（(].+[）)]/s);
  assert.equal(await atom.evaluate(el => el.getClientRects().length), 1);
}

async function checkReturn(page, target, end = false) {
  for (const selector of [".m-return", ".w-end a"]) {
    assert.equal(await page.locator(selector).evaluate(a => a.href), origin + target);
  }
  await page.locator(end ? ".w-end a" : ".m-return").click();
  await page.waitForURL(origin + target);
  // Returning to a long note can start a second font load at the fragment.
  // Let WebKit lay out that text before measuring the document width.
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await document.fonts.ready;
  });
  assert.equal(await page.evaluate(() => sessionStorage.getItem("wiki.return")), null);
  await layout(page);
}

async function inlineNote(page) {
  // The section list and the word in the sentence share a preview, but
  // returning from the word must target that exact place in the paragraph.
  const lang = page.viewportSize().width < 700 ? "zh" : "en";
  const note = "/" + lang + "/notes/from-trace-to-thh/";
  await visit(page, note);
  const slug = terms.span ? "span" : "anima";
  const link = page.locator(".post-content #term-" + slug);
  assert.equal(await page.locator('[data-ref="wiki-' + slug + '"]').count(), 1);
  if (!terms.span) assert.equal(await page.locator("#term-span,[data-ref=wiki-span]").count(), 0);
  await link.click();
  const entry = page.locator("#reference-content .reference-open");
  await entry.waitFor();
  assert.equal(await page.locator("#reference-content .m-preview").count(), 1);
  await entry.click();
  await page.locator(".m-return:visible").waitFor();
  assert.equal(new URL(page.url()).pathname, "/" + lang + "/wiki/" + slug + "/");
  await checkReturn(page, note + "#term-" + slug);
  await page.waitForFunction(slug => {
    const rect = document.getElementById("term-" + slug).getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight && rect.width > 0;
  }, slug);
}

async function reading(page) {
  const nb = "/zh/notebook/capital-allocation-incentives-per-share/";
  await visit(page, nb);
  await toWiki(page, "roic");
  await page.locator("[data-translate]").click();
  await page.locator(".m-return:visible").waitFor();
  assert(new URL(page.url()).pathname.startsWith("/en/wiki/"));
  await page.locator(".m-related [data-next]").first().click();
  await page.locator(".m-return:visible").waitFor();
  await page.locator(".m-title [data-copy]").click();
  const text = await page.locator(".m-manual textarea").inputValue();
  // A canonical citation may point to this very same section. Only the
  // encoded navigation state should be absent from the exported text.
  assert(!/[?&]from=|%23nb-e07-roic/i.test(text));
  await page.keyboard.press("Escape");
  await checkReturn(page, nb + "#nb-e07-roic", true);
  // A reader does not need to scroll up to the article header to look up a word.
  await page.keyboard.press("Control+k");
  const first = page.locator("#search-dialog .search-result").first();
  await first.waitFor();
  const wiki = new URL(await first.evaluate(a => a.href));
  assert.equal(wiki.pathname, "/zh/wiki/roic/");
  assert.equal(wiki.searchParams.get("from"), nb + "#nb-e07-roic");
  await page.keyboard.press("Enter");
  await page.locator(".m-return:visible").waitFor();
  await checkReturn(page, nb + "#nb-e07-roic");
  // After returning, an independent visit to Wiki must not inherit the old origin.
  await visit(page, "/zh/wiki/roic/");
  await page.locator(".w-end:visible").waitFor();
  assert(await page.locator(".m-return").isHidden());

  for (const [slug, href] of [
    ["double-entry-bookkeeping", sources["double-entry-bookkeeping"].find(x=>x.includes("#ac-02-"))],
    terms["affine-scheme"] ? ["affine-scheme", "/en/notes/from-equations-to-quasi-coherent-modules/#affine-schemes"]
      : ["faithfully-flat", "/en/notes/sheaf-cohomology-as-sheafification/#faithfully-flat-descent"],
    ["accessible-category", book["accessible-category"][0]],
    terms["affine-scheme"] ? ["affine-scheme", geometry + "tag/G6PV/#G6PV"]
      : ["residue-field", geometry + "tag/GRNN/#GRNN"],
  ]) {
    await visit(page, href.split("#")[0]);
    await toWiki(page, slug);
    await checkReturn(page, href);
    const inView = await page.evaluate(() => {
      const point = document.getElementById(location.hash.slice(1)).getBoundingClientRect().top;
      return point >= 0 && point < innerHeight;
    });
    assert(inView, "Target not in viewport " + href);
  }
  const landing = "/zh/notes/stochastic-processes-financial-markets/";
  await visit(page, landing);
  const [name,num] = terms["ito-lemma"] ? ["ito-lemma",112] : ["sigma-algebra-and-measurable-space",9];
  const pages = await page.locator("#wiki-" + name + " .wk-page").evaluateAll(links => links.map(a => a.getAttribute("href")));
  assert.equal(pages.filter(href => href === "/learning/stochastic.pdf#page=" + num).length, 1);
  await toWiki(page, name);
  await checkReturn(page, landing + "#wiki-" + name);
}

async function fieldnotes(page) {
  const register = "/zh/fieldnotes/register/";
  await visit(page, register + "?q=MSFT#MSFT");
  const year = page.locator("#MSFT .fn-years li").nth(2);
  const fy = await year.locator("time").getAttribute("datetime");
  await year.locator("button").click();
  await toWiki(page, "lease-accounting");
  await page.locator(".m-title [data-copy]").click();
  const text = await page.locator(".m-manual textarea").inputValue();
  assert(!/[?&](from|fy|q)=|%23MSFT/i.test(text));
  assert(text.includes("/fieldnotes/register/#MSFT"));
  await page.keyboard.press("Escape");
  await checkReturn(page, register + "?q=MSFT&fy=" + fy + "#MSFT");
  assert(await page.locator("#MSFT .fn-calc").isVisible());
  assert.equal(await year.locator("button").getAttribute("aria-pressed"), "true");
  await visit(page, "/en/fieldnotes/#stock-MSFT");
  // Loading the company tree resolves the legacy anchor and its status filter.
  // Fonts can be ready before the tree's data request completes in WebKit.
  await page.locator('[data-tree][data-ready="true"]').waitFor({state:"attached"});
  const selected = page.url().slice(origin.length);
  assert.equal(new URL(page.url()).hash, "#stock-MSFT");
  await toWiki(page, "lease-accounting", false);
  await checkReturn(page, selected);
  assert(await page.locator(".ft-note .wk-term").isVisible());
}

async function glossary(page) {
  for (const [id, names] of Object.entries(glossaries)) {
    const path = geometry + id.replace("-", "/") + "/";
    await visit(page, path);
    const rows = page.locator(".b-gloss .wk-gloss-link");
    assert.deepEqual(await rows.evaluateAll(list => list.map(a => a.dataset.lookupSlug)), names.filter(Boolean));
    await layout(page);
    if (id !== "i-terms") continue;
    const input = page.locator("[data-term-filter]");
    await input.fill("abelian");
    const hash = await rows.first().getAttribute("id");
    await toWiki(page, "abelian-category", false);
    await checkReturn(page, path + "?term=abelian#" + hash);
    assert.equal(await input.inputValue(), "abelian");
  }
}

async function domainNavigation(page) {
  const touch = await page.evaluate(() => navigator.maxTouchPoints > 0);
  const keys = [...new Set(Object.values(terms).map(t => t.domain))];
  const tabs = page.locator(".w-domains");
  for (const lang of ["zh", "en"]) {
    await visit(page, "/" + lang + "/wiki/");
    const y = (await tabs.boundingBox()).y;
    for (const key of [...keys, "", ...keys.slice().reverse(), ""]) {
      const tab = tabs.locator('[data-domain-tab="' + key + '"]');
      if (touch) {
        const tap = (await tab.getAttribute("aria-current")) ? tab : tab.locator("small");
        await tap.tap();
      } else {
        await tab.press("Enter");
      }
      const expected = Object.values(terms).filter(t => !key || t.domain === key).length;
      const active = await tabs.locator("[aria-current]").getAttribute("data-domain-tab");
      assert.equal(active, key);
      assert.equal(new URL(page.url()).searchParams.get("domain") || "", key);
      assert.equal(Number(await page.locator("[data-count]").textContent()), expected);
      assert.equal(await page.locator(".m-terms li:visible").count(), expected);
      if (touch) assert(Math.abs((await tabs.boundingBox()).y - y) <= 1, "Domain row moved");
    }
    await layout(page);
  }
  if (!touch) return;
  // Simulate a mobile webview without history writes or synthesized mouse clicks.
  await visit(page, "/zh/wiki/?domain=" + keys[0]);
  await page.evaluate(() => {
    history.replaceState = () => { throw new DOMException("Blocked", "SecurityError"); };
    document.addEventListener("click", event => {
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  });
  const next = tabs.locator('[data-domain-tab="' + keys[1] + '"]');
  await next.tap();
  assert.equal(await next.getAttribute("aria-current"), "true");
  assert.equal(await page.locator(".m-terms li:visible").count(),
    Object.values(terms).filter(t => t.domain === keys[1]).length);
  await visit(page, "/zh/wiki/abelian-category/");
  const firstLine = await page.locator("#intro p").first().evaluate(p => {
    const r = document.createRange();
    r.selectNodeContents(p);
    // A bold term or link at the start has its own fragment on this line.
    const rects = [...r.getClientRects()].filter(box => box.width > 0);
    const middle = (rects[0].top + rects[0].bottom) / 2;
    const line = rects.filter(box => box.top <= middle && middle <= box.bottom);
    const left = Math.min(...line.map(box => box.left));
    const right = Math.max(...line.map(box => box.right));
    return (right - left) / p.getBoundingClientRect().width;
  });
  assert(firstLine > 0.9, "Early line break in Chinese introduction: " + firstLine);
}

async function sectionLanguage(page) {
  // Two sections can share the viewport after jumping to a short last section.
  const slug = terms["limit-order"]?.sectionHeadings ? "limit-order" : "roic";
  await visit(page, "/zh/wiki/" + slug + "/#connections");
  await page.locator(".m-library [data-copy]:visible").waitFor();
  const toggle = page.locator(".masthead-language");
  for (const lang of ["en", "zh"]) {
    await page.evaluate(() => document.fonts.ready);
    await page.locator("#connections").evaluate(el => {
      scrollBy({top:el.getBoundingClientRect().top - innerHeight*.38, behavior:"instant"});
    });
    // A locator click may scroll the sticky header's original box into view
    // and move the selected section offscreen before the handler runs.
    const box = await toggle.boundingBox();
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    assert(y > 0 && y < page.viewportSize().height);
    if (page.viewportSize().width < 700) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await page.waitForURL(url => url.pathname === "/" + lang + "/wiki/" + slug + "/");
    await page.locator(".m-library [data-copy]:visible").waitFor();
    assert.equal(new URL(page.url()).hash, "#connections", slug);
  }
}

async function reportingBasis(page) {
  // Check navigation itself. The click handler can change the URL
  // after both language links have received the correct fragment.
  for (const slug of ["balance-sheet", "income-statement"]) {
    await visit(page, "/zh/wiki/" + slug + "/?basis=us");
    const panel = page.locator('[data-statements] [data-standard="us"]');
    await panel.waitFor();
    const id = await panel.getAttribute("id");
    await visit(page, "/zh/wiki/" + slug + "/#" + id);
    for (const lang of ["en", "zh"]) {
      const toggle = page.locator(".masthead-language");
      if (page.viewportSize().width < 700) await toggle.tap();
      else await toggle.click();
      await page.waitForURL(url => url.pathname === "/" + lang + "/wiki/" + slug + "/");
      await panel.waitFor();
      const current = new URL(page.url());
      assert.equal(current.hash, "#" + id, slug);
      assert.equal(current.searchParams.get("basis"), "us", slug);
      assert.equal(await page.locator("#rc-version").inputValue(), "us", slug);
    }
  }
}

async function directory(page) {
  await visit(page, "/zh/wiki/");
  const select = page.locator("select[name=collection]");
  await select.waitFor();
  for (const group of ["book", "notes", "notebook", "accounting", "fieldnotes"]) {
    await select.selectOption(group);
    const expected = Object.values(filters).filter(([groups]) => groups.split(" ").includes(group));
    assert.equal(Number(await page.locator("[data-count]").textContent()), expected.length);
    assert.equal(Number(await page.locator('[data-domain-tab=""] small').textContent()), expected.length);
    await layout(page);
  }
  await page.locator("input[name=q]").fill("MSFT");
  assert.equal(await page.locator(".m-terms li:visible").count(), 1);
  await page.locator(".masthead-language").click();
  await page.waitForURL(url => url.pathname === "/en/wiki/" && url.searchParams.get("collection") === "fieldnotes");
  await page.locator(".m-filter:visible").waitFor();
  assert.equal(await select.inputValue(), "fieldnotes");
  assert.equal(await page.locator(".m-terms li:visible").getAttribute("id"), "term-lease-accounting");
  await page.locator("[data-reset]").click();
  // An identifier with no entries is an ordinary substring, e.g. "ui" in "equity".
  const codes = new Set(Object.values(filters).flatMap(item=>item[1].split(" ")));
  for (const code of ["NB-E07", "AC-02", "G6PV", "GRNN", "UI", "MSFT"].filter(c=>codes.has(c))) {
    await page.locator("input[name=q]").fill(code.toLowerCase());
    // A company can identify both a cited source and a named example.
    const expected = Object.keys(filters).filter(slug =>
      filters[slug][1].split(" ").includes(code) ||
      terms[slug].cases?.some(([,ticker]) => ticker === code) ||
      terms[slug].keywords?.includes(code));
    const actual = await page.locator(".m-terms li:visible").evaluateAll(items => items.map(li => li.id.slice(5)));
    assert.deepEqual(actual.sort(), expected.sort());
  }
  // The same symbol is a keyword for common stock and a source for earnings quality.
  if (terms["common-stock"] && terms["earnings-quality"]) {
    for (const lang of ["zh", "en"]) {
      await visit(page, "/"+lang+"/wiki/");
      const query = page.locator("input[name=q]");
      const results = page.locator(".m-terms li:visible");
      await query.fill("googl");
      assert(await results.locator("a[href$='/wiki/common-stock/']").count());
      assert(await results.locator("a[href$='/wiki/earnings-quality/']").count());
      await select.selectOption("fieldnotes");
      assert.equal(await page.locator("#term-common-stock").isVisible(), false);
      assert(await page.locator("#term-earnings-quality").isVisible());
    }
  }
  await visit(page, "/zh/notes/?q=ROIC");
  await page.locator("[data-try-wiki]").click();
  await page.waitForURL(url => url.pathname === "/zh/wiki/" && url.searchParams.get("q") === "ROIC");
  await page.locator(".m-filter:visible").waitFor();
  assert.equal(await page.locator(".m-filter input").inputValue(), "ROIC");
  assert(await page.locator("#term-roic").isVisible());
  for (const from of ["//example.org/zh/notes/#intro", "/zh/notes/../../#a", "/unrelated/", "javascript:void(0)"]) {
    await visit(page, "/zh/wiki/roic/?from=" + encodeURIComponent(from));
    await page.locator(".w-end:visible").waitFor();
    assert(await page.locator(".m-return").isHidden());
  }
}

(async () => {
  const browser = wk ? await webkit.launch() : await chromium.launch({executablePath:chrome});
  try {
    for (const width of [390, 1150]) {
      const page = await open(browser, width, errors);
      page.setDefaultNavigationTimeout(25000);
      for (const test of [domainNavigation, directory, sectionLanguage, reportingBasis, reading, inlineNote, fieldnotes, glossary, previewMath]) {
        try {
          await test(page);
          console.log(wk ? "WebKit" : "Chromium", width, test.name, "OK");
        } catch (error) {
          errors.push([width, test.name, page.url(), error.stack].join(" "));
        }
      }
      await page.context().close();
    }
  } finally { await browser.close(); }
  assert.deepEqual(errors, []);
})().catch(e => { console.error(e); process.exitCode = 1; });
