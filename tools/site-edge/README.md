# Personal domain

The canonical site is [ou-liu-redsugar.com](https://ou-liu-redsugar.com/). A Cloudflare Worker serves the output of the existing GitHub Pages workflow over HTTPS. Keep Pages on its default github.io hostname so the Worker always has a distinct upstream. The original URLs remain usable, including direct PDF and feed links.

Publishing a new article still only requires the regular Pages build. The Worker has no build credentials or bindings. The root and www use exact host routes. More specific routes stay independent. On other proxied subdomains, only the exact `/robots.txt` path is handled here. Keep any stricter origin rules and avoid advertising a sitemap from a different host.

For changes to the Worker, run these commands in this folder using a cf profile with access to the zone, Worker and routes.

```sh
node --test index.test.mjs
node build.mjs
cf deploy --prebuilt --no-provision --dry-run
cf deploy --prebuilt --no-provision
```

Check the root redirect, both language homepages, a URL with a query string, a byte-range PDF request, and both feeds after deployment. To roll back the edge code, rebuild and redeploy a known good revision of this folder. A rollback of Pages content does not require changing the routes.

The site supplies its own `robots.txt` on both hosts. Leave the zone-wide blanket AI training block off. The Worker denies requests identified as Claude training traffic, with an exception for `/robots.txt` so that the crawler can read the opt-out. Verify that `ClaudeBot` receives 403 for content, that `Claude-User` and `Claude-SearchBot` can read it, and that Google and OpenAI access agrees with the published file. The zone also blocks declared Claude training agents and automated retrieval of non-public paths through WAF custom rules. These controls cannot identify every automated client. Check excluded paths with a nonexistent test URL, without requesting a private page.
