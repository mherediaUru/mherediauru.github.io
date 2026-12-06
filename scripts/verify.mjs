import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname } from "node:path";
import { chromium, firefox, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const root = new URL("../out/", import.meta.url);
const types = { ".html": "text/html", ".txt": "text/plain", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".woff2": "font/woff2", ".woff": "font/woff" };
const screenshots = process.env.CV_SCREENSHOTS;
if (screenshots) await mkdir(screenshots, { recursive: true });
let server;
let origin = process.env.CV_TEST_URL;
if (!origin) {
  server = createServer(async (request, response) => {
    try {
      const path = new URL(request.url, "http://localhost").pathname;
      const file = new URL("." + (path.endsWith("/") ? path + "index.html" : path), root);
      if (!file.href.startsWith(root.href)) throw new Error("Invalid path");
      const bytes = await readFile(file);
      response.writeHead(200, { "Content-Type": types[extname(file.pathname)] ?? "application/octet-stream" });
      response.end(bytes);
    } catch {
      if (!response.headersSent) response.writeHead(404);
      response.end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  origin = `http://127.0.0.1:${server.address().port}`;
}
const url = new URL(origin);

try {
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    if (!(process.env.BROWSERS ?? "chromium,firefox,webkit").split(",").includes(name)) continue;
    const browser = await engine.launch();
    try {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (entry) => { if (entry.type() === "error") errors.push(entry.text()); });
      const links = new Set();
      for (const path of ["/", "/work/hiro-ai/", "/work/agent-workbench/", "/work/ambassador/", "/work/slice/", "/workbench-demo/"]) {
        const response = await page.goto(new URL(path, url).href);
        assert.equal(response.status(), 200, path);
        assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
        assert.equal(await page.locator("html").getAttribute("lang"), "en-US");
        assert.doesNotMatch(await page.locator("body").innerText(), /r[\u00e9]sum[\u00e9]/iu);
        for (const href of await page.locator("a[href]").evaluateAll((items) => items.map((item) => item.href))) {
          if (new URL(href).origin === url.origin) links.add(href);
        }
        if (path === "/") {
          await page.keyboard.press(name === "webkit" ? "Alt+Tab" : "Tab");
          assert.equal(await page.getByRole("link", { name: "Skip to content" }).evaluate((node) => document.activeElement === node), true);
          const downloads = page.getByRole("link", { name: "Download CV", exact: true });
          assert.equal(await downloads.count(), 2);
          if (name === "chromium") {
            const downloaded = page.waitForEvent("download");
            await downloads.first().click();
            assert.equal((await downloaded).suggestedFilename(), "matias-heredia-cv.pdf");
          }
          const featured = page.getByRole("navigation", { name: "Featured projects" });
          for (const label of ["Hiro AI", "Agent Workbench"]) {
            const link = featured.getByRole("link", { name: label, exact: true });
            assert.equal(await link.isVisible(), true);
            assert.ok((await link.boundingBox()).y < 900, `${label} is below the first desktop viewport`);
          }
          assert.equal(await page.getByText("Editing workflow", { exact: true }).count(), 0);
          assert.ok(await page.getByText("Currently at Ambassador Software", { exact: true }).isVisible());
        }
        if (path === "/work/hiro-ai/") {
          const steps = page.getByRole("list", { name: "Hiro AI editing steps" });
          assert.equal(await steps.getByRole("listitem").count(), 4);
        }
        if (path === "/workbench-demo/") {
          await page.getByRole("button", { name: "Approve change" }).click();
          await page.getByText(/added needs-review/).waitFor();
          await page.getByRole("button", { name: "Replay the decision" }).click();
          await page.getByRole("button", { name: "Reject change" }).click();
          await page.getByText(/left order #1042 unchanged/).waitFor();
          await page.getByRole("button", { name: "Commerce analytics", exact: true }).click();
          await page.getByRole("table").waitFor();
          await page.getByRole("button", { name: "Customer support", exact: true }).click();
          await page.getByText("Returns", { exact: true }).waitFor();
        }
        if (path === "/" || path === "/workbench-demo/") {
          const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()
            .catch((cause) => { throw new Error(`${name}: accessibility scan failed for ${path}`, { cause }); });
          assert.deepEqual(scan.violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), []);
          for (const width of [320, 390, 768, 1440, 1619, 1920]) {
            await page.setViewportSize({ width, height: 900 });
            const layout = await page.evaluate(async () => {
              await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
              const work = document.getElementById("work")?.getBoundingClientRect();
              return { viewport: innerWidth, document: document.documentElement.scrollWidth, work: work?.toJSON() };
            });
            assert.equal(layout.viewport, width, `Unexpected viewport for ${path}`);
            assert.ok(layout.document <= width, `${path} overflows at ${width}px`);
            if (path === "/" && width === 390) {
              const featured = page.getByRole("navigation", { name: "Featured projects" });
              const bounds = await featured.getByRole("link", { name: "Agent Workbench", exact: true }).boundingBox();
              assert.ok(bounds && bounds.y + bounds.height <= 844, "Workbench link is below a typical mobile viewport");
            }
            if (path === "/" && width >= 1440) {
              assert.ok(layout.work && layout.work.width >= width * 0.92, `Selected work is too narrow at ${width}px`);
              assert.ok(Math.abs(layout.work.left - (width - layout.work.right)) < 1, "Selected work has unequal side margins");
            }
          }
          if (screenshots && name === "chromium") {
            await page.setViewportSize({ width: 1619, height: 921 });
            if (path === "/") {
              await page.screenshot({ path: `${screenshots}/cv-hero.png` });
              await page.getByRole("region", { name: "Selected work" }).screenshot({ path: `${screenshots}/cv-selected-work.png` });
              await page.evaluate(() => window.scrollTo(0, 0));
            }
            await page.screenshot({ path: `${screenshots}/${path === "/" ? "cv" : "replay"}-desktop.png`, fullPage: true });
            await page.setViewportSize({ width: 390, height: 844 });
            await page.screenshot({ path: `${screenshots}/${path === "/" ? "cv" : "replay"}-mobile.png`, fullPage: true });
            await page.setViewportSize({ width: 1440, height: 900 });
          }
          await page.setViewportSize({ width: 1440, height: 900 });
        }
      }
      for (const href of links) {
        const target = new URL(href);
        const response = await page.request.get(target.href);
        assert.equal(response.status(), 200, href);
        if (target.hash) assert.ok((await response.text()).includes(`id="${target.hash.slice(1)}"`), href);
        if (target.pathname.endsWith(".pdf")) assert.match(response.headers()["content-type"], /application\/pdf/);
      }
      assert.deepEqual(errors, []);
      console.log(`${name}: 6 pages, ${links.size} internal links, keyboard access, replay, layout and axe verified`);
    } finally { await browser.close(); }
  }
} finally {
  if (server) await new Promise((done) => server.close(done));
}
