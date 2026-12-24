import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.mjs";

const site = "https://ou-liu-redsugar.com";
const upstream = "https://ou-liu-red-sugar.github.io";
const send = (url, init) => worker.fetch(new Request(url, init));

test("root, HTTPS and www redirects retain the page and its query", async () => {
  for (const [link, path] of [
    [site + "/?ref=home", "/zh/?ref=home"],
    ["https://www.ou-liu-redsugar.com/en/notes/?subject=ag", "/en/notes/?subject=ag"],
    ["http://ou-liu-redsugar.com/zh/wiki/", "/zh/wiki/"],
  ]) {
    const response = await send(link);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get("Location"), site + path);
  }
  assert.equal((await send("https://other.invalid/")).status, 404);
  assert.equal((await send(site + "/zh/", {method: "POST"})).status, 405);
});

test("training preference keeps robots, search and user-requested pages available", async t => {
  const get = t.mock.method(globalThis, "fetch", async () => new Response("ok"));
  const as = (name, path) => send(site + path, {
    headers: {"User-Agent": "Mozilla/5.0 (compatible; " + name + "/1.0)"},
  });
  for (const name of ["ClaudeBot", "claudebot", "anthropic-ai", "Claude-Web"]) {
    const blocked = await as(name, "/zh/");
    assert.equal(blocked.status, 403);
    assert.equal(blocked.headers.get("Cache-Control"), "no-store");
  }
  assert.equal(get.mock.callCount(), 0);
  assert.equal((await as("ClaudeBot", "/robots.txt")).status, 200);
  for (const name of ["Claude-User", "Claude-SearchBot", "Claude-Agent", "Googlebot",
                      "GoogleOther", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "CCBot"]) {
    assert.equal((await as(name, "/agent/index.json")).status, 200);
  }
});

test("subdomain robots exclude training without relaxing a host's own rules", async t => {
  const host = "https://journal.ou-liu-redsugar.com";
  const robots = host + "/robots.txt";
  const get = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, robots);
    assert.deepEqual(options, {headers: {Accept:"text/plain"}, redirect:"manual"});
    return new Response("User-agent: *\nDisallow: /\n", {headers: {"Content-Type":"text/plain"}});
  });
  assert.equal((await send(host + "/zh/")).status, 404);
  assert.equal((await send("https://other.invalid/robots.txt")).status, 404);
  assert.equal(get.mock.callCount(), 0);
  const file = await send(robots, {headers: {Cookie: "private=1", "User-Agent":"ClaudeBot/1.0"}});
  const content = await file.text();
  assert.match(content, /User-agent: ClaudeBot[\s\S]*?Disallow: \//);
  assert.match(content, /User-agent: \*\nDisallow: \/\n/);
  assert(content.indexOf("User-agent: *\nDisallow: /\n") < content.indexOf("Disallow: /wish/"));
  assert.equal((await send(robots, {method:"HEAD"})).body, null);
  get.mock.mockImplementation(async () => new Response(null, {status:404}));
  const defaultRules = await (await send(robots)).text();
  assert.match(defaultRules, /User-agent: \*\nDisallow: \/wish\//);
  assert.doesNotMatch(defaultRules, /User-agent: \*\nDisallow: \/\n/);
  get.mock.mockImplementation(async () => new Response("<html>application</html>", {headers:{"Content-Type":"text/html"}}));
  assert.equal(await (await send(robots)).text(), defaultRules);
  get.mock.mockImplementation(async () => new Response(null, {status:403}));
  assert.match(await (await send(robots)).text(), /User-agent: \*\nDisallow: \/\n/);
  get.mock.mockImplementation(async () => { throw Error("unavailable"); });
  assert.equal((await send(robots)).status, 503);
});

test("stream byte ranges and send only public request headers", async t => {
  const range = "bytes=0-3";
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, upstream + "/papers/notes/AG-zh.pdf?v=123");
    assert.equal(init.redirect, "manual");
    assert.deepEqual([...init.headers], [["range", range]]);
    return new Response("%PDF", {
      status: 206, headers: {"Content-Range": "bytes 0-3/500", "Set-Cookie": "value=x"},
    });
  });
  const response = await send(site + "/papers/notes/AG-zh.pdf?v=123&q=private", {
    headers: {Range: range, Cookie: "ignore=1", Authorization: "ignore", Referer: site},
  });
  assert.equal(response.status, 206);
  assert.equal(response.headers.get("Content-Range"), "bytes 0-3/500");
  assert(!response.headers.has("Set-Cookie"));
  assert.equal(await response.text(), "%PDF");
});

test("preserve redirects for folders and reject other origins", async t => {
  const get = t.mock.method(globalThis, "fetch", async () =>
    Response.redirect(upstream + "/zh/fieldnotes/register/", 301));
  const page = await send(site + "/zh/fieldnotes/register?q=RBA");
  assert.equal(page.headers.get("Location"), site + "/zh/fieldnotes/register/?q=RBA");
  get.mock.mockImplementation(async (url) => {
    assert.equal(new URL(url).origin, upstream);
    return Response.redirect("https://other.invalid/", 302);
  });
  assert.equal((await send(site + "//other.invalid/path")).status, 502);
});

test("HEAD, non-ASCII links and cache validators pass through", async t => {
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, upstream + "/zh/" + encodeURIComponent("几何") + "/");
    assert.equal(init.method, "HEAD");
    assert.equal(init.headers.get("If-None-Match"), '"abc"');
    return new Response(null, {status: 304, headers: {ETag: '"abc"'}});
  });
  const result = await send(site + "/zh/几何/", {method: "HEAD", headers: {"If-None-Match": '"abc"'}});
  assert.equal(result.status, 304);
  assert.equal(result.body, null);
  assert.equal(result.headers.get("ETag"), '"abc"');
});
