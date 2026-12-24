# Personal domain

The canonical site is [ou-liu-redsugar.com](https://ou-liu-redsugar.com/). A Cloudflare Worker serves the output of the existing GitHub Pages workflow over HTTPS. Keep Pages on its default github.io hostname so the Worker always has a distinct upstream. The original URLs remain usable, including direct PDF and feed links.

Publishing a new article still only requires the regular Pages build. The Worker has no build credentials or bindings. The two proxied hostnames use exact host routes. More specific routes on the same host stay independent.

For changes to the Worker, run these commands in this folder using a cf profile with access to the zone, Worker and routes.

```sh
node --test index.test.mjs
node build.mjs
cf deploy --prebuilt --no-provision --dry-run
cf deploy --prebuilt --no-provision
```

Check the root redirect, both language homepages, a URL with a query string, a byte-range PDF request, and both feeds after deployment. To roll back the edge code, rebuild and redeploy a known good revision of this folder. A rollback of Pages content does not require changing the routes.
