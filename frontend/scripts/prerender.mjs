// Post-build pre-rendering: visits each real route of the already-built
// SPA in a headless browser, waits for the client-side fetch/render cycle
// to finish, then writes the resulting HTML back to disk as that route's
// own static file. This is what gives search engines and non-JS crawlers
// (ChatGPT, Perplexity, etc.) actual content instead of an empty
// <div id="root"></div> on first response, without migrating off Vite/CSR.
//
// Run after `vite build`, against the `dist/` folder it produced.

import { preview } from "vite";
import puppeteer from "puppeteer";
import { mkdir, copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

// Every real, static route in the app. (Product detail opens as a modal
// on the Products page rather than its own route, so there's nothing
// dynamic left to enumerate here.)
const routes = [
  "/",
  "/about",
  "/career",
  "/contact",
  "/products",
  "/products/construction-materials",
  "/products/wood-industry-suppliers",
  "/products/building-cladding-materials",
  "/news",
  "/reference",
];

function outputPathForRoute(route) {
  if (route === "/") return path.join(distDir, "index.html");
  return path.join(distDir, route.replace(/^\//, ""), "index.html");
}

async function main() {
  // Snapshot the plain SPA shell as the 404 page *before* "/" gets
  // overwritten with prerendered content below — a dead link should still
  // boot the app (so client-side routing can show the real NotFound page),
  // just with a genuine 404 status instead of a soft 200.
  await copyFile(path.join(distDir, "index.html"), path.join(distDir, "404.html"));

  const server = await preview({
    root,
    preview: { port: 4578, strictPort: false },
  });
  const url = server.resolvedUrls.local[0].replace(/\/$/, "");

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  // Phase 1: render every route and hold the results in memory. Writing
  // a route's output straight to disk mid-loop would corrupt the clean
  // SPA shell that the *next* route's request falls back to (Vite's
  // preview server reads dist/index.html from disk for unmatched paths),
  // so nothing touches disk until every route has been captured.
  const rendered = new Map();

  for (const route of routes) {
    const page = await browser.newPage();
    try {
      await page.goto(`${url}${route}`, {
        waitUntil: "networkidle0",
        timeout: 45000,
      });

      // The Products family's content depends on a live fetch to the
      // (separately hosted, free-tier) backend, which can be asleep and
      // slow to wake at build time — networkidle0 alone can fire before
      // that fetch resolves. Wait for the page's own "settled" marker
      // (set once loading finishes, success or failure) before capturing.
      if (route.startsWith("/products")) {
        await page.waitForSelector('main[data-prerender-ready="true"]', { timeout: 60000 });
        const cardCount = await page
          .$$eval("[data-product-card]", (els) => els.length)
          .catch(() => 0);
        if (cardCount === 0) {
          console.warn(`  ⚠️  ${route} — rendered with zero product cards (backend cold/slow/empty?)`);
        }
      }

      // Give React a moment past network-idle to flush its final render
      // (e.g. a state update that follows a resolved fetch).
      await new Promise((resolve) => setTimeout(resolve, 300));

      rendered.set(route, await page.content());
      console.log(`  ✅ ${route}`);
    } catch (err) {
      // Never fail the whole deploy over one route (e.g. the backend
      // API being slow/unreachable from the build environment) — that
      // route just keeps shipping as a plain, client-rendered SPA page,
      // same as before this script existed.
      console.warn(`  ⚠️  ${route} — skipped (${err.message})`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));

  // Phase 2: now that the server is done serving from disk, write every
  // captured route to its own static file.
  for (const [route, html] of rendered) {
    const outPath = outputPathForRoute(route);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, html, "utf-8");
  }

  console.log(`\nPre-render complete: ${rendered.size} rendered, ${routes.length - rendered.size} skipped.`);
}

main().catch((err) => {
  console.error("Pre-render script failed:", err);
  // Pre-rendering is an enhancement, not a hard requirement — exit 0 so a
  // tooling failure here (e.g. Chromium couldn't launch in this CI image)
  // never blocks the actual deploy of the working client-rendered build.
  process.exit(0);
});
