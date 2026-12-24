// GitHub Actions still publishes one Hugo build. Only the HTTP host changes.
const SITE = "ou-liu-redsugar.com";
const PAGES = "ou-liu-red-sugar.github.io";
// Keep training separate from Claude-User, Claude-SearchBot and Claude-Agent.
const claudeTraining = /\b(?:ClaudeBot|anthropic-ai|Claude-Web)\b/i;
const trainingOptOut = "User-agent: ClaudeBot\nUser-agent: anthropic-ai\nUser-agent: Claude-Web\nDisallow: /\n";
const nonPublicPaths = "User-agent: *\nDisallow: /wish/\n";
const forwarded = [
  "Accept", "Range", "If-Range", "If-Match", "If-None-Match",
  "If-Modified-Since", "If-Unmodified-Since",
];

function failure(status) {
  return new Response(status === 404 ? "Not found" : "Unable to load this page. Please try again.", {
    status,
    headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
  });
}

// Other hosts keep their own applications, sitemaps and any stricter rules.
// Only the exact /robots.txt route uses this handler. Do not pass cookies,
// redirects or an application's HTML fallback through as a text file.
async function subdomainRobots(hostname, method) {
  const headers = {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300"};
  const reply = (policy, status = 200) => new Response(method === "HEAD" ? null : policy, {status, headers});
  const reserved = trainingOptOut + "\n" + nonPublicPaths;
  try {
    const upstream = await fetch("https://" + hostname + "/robots.txt", {
      redirect: "manual", headers: {Accept: "text/plain"},
    });
    if (upstream.status === 404 || upstream.status === 410) return reply(reserved);
    if (upstream.status !== 200) return reply(trainingOptOut + "\nUser-agent: *\nDisallow: /\n");
    const type = upstream.headers.get("Content-Type") || "";
    if (/^text\/html\b/i.test(type)) return reply(reserved);
    if (!/^text\/plain\b/i.test(type)) return reply("User-agent: *\nDisallow: /\n", 503);
    const rules = (await upstream.text()).trim();
    if (/<(?:!doctype|html|script)\b/i.test(rules)) return reply(reserved);
    // Keep existing wildcard restrictions first for clients that use only
    // the first matching group. Standards-compliant clients merge both.
    return reply(rules ? trainingOptOut + "\n" + rules + "\n\n" + nonPublicPaths : reserved);
  } catch {
    return reply("User-agent: *\nDisallow: /\n", 503);
  }
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const homepage = url.hostname === SITE || url.hostname === "www." + SITE;
    const hostRules = url.hostname.endsWith("." + SITE) && url.pathname === "/robots.txt";
    if (!homepage && !hostRules) return failure(404);
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    if (!homepage) return subdomainRobots(url.hostname, request.method);

    const target = new URL("https://" + SITE);
    target.pathname = url.pathname === "/" ? "/zh/" : url.pathname;
    target.search = url.search;
    if (url.origin !== target.origin || url.pathname !== target.pathname) {
      return Response.redirect(target.href, 301);
    }
    if (url.pathname !== "/robots.txt" && claudeTraining.test(request.headers.get("User-Agent") || "")) {
      return new Response("Forbidden", {
        status: 403, headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    // Keep the host fixed even for paths beginning with two slashes. A static
    // file never needs a visitor's cookies, login headers or search history.
    const upstream = new URL("https://" + PAGES);
    upstream.pathname = url.pathname;
    const version = url.searchParams.get("v");
    if (version && /^[a-zA-Z0-9._-]{1,80}$/.test(version)) upstream.searchParams.set("v", version);
    const headers = new Headers();
    for (const name of forwarded) {
      const value = request.headers.get(name);
      if (value !== null) headers.set(name, value);
    }

    try {
      const page = await fetch(upstream.href, {
        method: request.method, headers, redirect: "manual",
      });
      const response = new Response(page.body, page);
      response.headers.delete("Set-Cookie");
      const location = page.headers.get("Location");
      if (location) {
        const next = new URL(location, upstream);
        if (next.hostname !== PAGES || !["https:", "http:"].includes(next.protocol)) {
          return failure(502);
        }
        // Pages adds trailing slashes. Preserve client-side filters and the
        // reader's original query string on the public URL.
        target.pathname = next.pathname;
        target.hash = next.hash;
        if (target.href === url.href) return failure(502);
        response.headers.set("Location", target.href);
      }
      return response;
    } catch {
      console.error(JSON.stringify({ message: "Pages fetch failed" }));
      return failure(502);
    }
  },
};
