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
        for (const href of await page.locator("a[href]").evaluateAll((items) => items.map((item) => item.href))) {
          if (new URL(href).origin === url.origin) links.add(href);
        }
        if (path === "/") {
          await page.keyboard.press(name === "webkit" ? "Alt+Tab" : "Tab");
          assert.equal(await page.getByRole("link", { name: "Skip to content" }).evaluate((node) => document.activeElement === node), true);
          await page.getByRole("button", { name: "Review", exact: true }).click();
          await page.getByText("Awaiting approval", { exact: true }).waitFor();
          await page.getByRole("button", { name: "Applied", exact: true }).click();
          await page.getByText("Change applied", { exact: true }).waitFor();
          await page.evaluate(() => window.scrollTo(0, 0));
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
          for (const width of [320, 390, 768, 1440]) {
            await page.setViewportSize({ width, height: 900 });
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${path} overflows at ${width}px`);
          }
          const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
          assert.deepEqual(scan.violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), []);
          if (screenshots && name === "chromium") {
            await page.screenshot({ path: `${screenshots}/${path === "/" ? "cv" : "replay"}-desktop.png`, fullPage: true });
            await page.setViewportSize({ width: 390, height: 844 });
            await page.screenshot({ path: `${screenshots}/${path === "/" ? "cv" : "replay"}-mobile.png`, fullPage: true });
            await page.setViewportSize({ width: 1440, height: 900 });
          }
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
