// A single dependency-free ES module needs no bundler. Emit the cf CLI's
// Build Output v1 files, then validate them with cf deploy --prebuilt --dry-run.
import { copyFile, mkdir, writeFile } from "node:fs/promises";

const output = new URL("./.cloudflare/output/v1/", import.meta.url);
const worker = new URL("workers/default/", output);
const zone = "ou-liu-redsugar.com";
const entry = "index.mjs";
await mkdir(new URL("bundle/", worker), { recursive: true });
await copyFile(new URL(entry, import.meta.url), new URL("bundle/" + entry, worker));
await writeFile(new URL("config.json", output), JSON.stringify({ buildContext: { isPreview: false } }));
await writeFile(new URL("worker.config.json", worker), JSON.stringify({
  name: "ou-liu-homepage",
  compatibilityDate: "2026-12-24",
  workersDev: false,
  previewUrls: false,
  triggers: [zone + "/*", "www." + zone + "/*", "*." + zone + "/robots.txt"]
    .map(pattern => ({ type: "fetch", pattern, zone })),
  observability: {
    enabled: true,
    redactQueryString: true,
    logs: { enabled: true, invocationLogs: false },
    traces: { enabled: true, headSamplingRate: 0.01 },
  },
  manifest: { type: "complete", mainModule: entry, modules: { [entry]: { type: "esm" } } },
}));
