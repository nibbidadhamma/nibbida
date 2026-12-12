// Makes the share preview pictures (Open Graph) for every page of the built site:
// src/assets/previews/<name>.jpg, 1200 × 630. Pages get their title on the site's labyrinth card;
// book pages get their cover, title and author. The start page gets the name and tagline.
//
// Run after a normal build, from the repository folder:
//   npx eleventy && node tools/make-previews.js && npx eleventy
// Needs Playwright with Chromium (npm install playwright, then npx playwright install chromium).
// Run it again when a page title, a book or a cover changes. Pages without a picture use home.jpg.
const fs = require("fs");
const path = require("path");
const http = require("http");
const { chromium } = require("playwright");

const SITE = "_site";
const OUT = "src/assets/previews";
const TEMPLATE = fs.readFileSync(path.join(__dirname, "preview-card.html"), "utf8");
const only = process.argv.slice(2); // optional: names to remake, e.g. "about"

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
function serve() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      const u = decodeURIComponent(req.url.split("?")[0]);
      if (u === "/__card") { res.writeHead(200, { "content-type": "text/html" }); return res.end(TEMPLATE); }
      let f = path.join(SITE, u);
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
      if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(res);
    });
    s.listen(0, () => ok(s));
  });
}
function pages(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) pages(f, out);
    else if (e.name === "index.html") out.push("/" + path.relative(SITE, dir).split(path.sep).join("/"));
  }
  return out.map((u) => (u === "/" ? "/" : u + "/")).sort();
}
const nameOf = (url) => url.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home";

(async () => {
  if (!fs.existsSync(path.join(SITE, "index.html"))) throw new Error("Build the site first (npx eleventy).");
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve();
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const site = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await card.goto(base + "/__card");
  let made = 0;
  for (const url of pages(SITE)) {
    const name = nameOf(url);
    if (only.length && !only.includes(name)) continue;
    await site.goto(base + url, { waitUntil: "load" });
    const info = await site.evaluate(() => {
      const meta = (p) => (document.querySelector(`meta[property="${p}"]`) || {}).content || "";
      const txt = (s) => ((document.querySelector(s) || {}).textContent || "").trim();
      return { title: meta("og:title"), text: meta("og:description"), h1: txt("main h1"), author: txt(".book-page .subtitle"),
        kicker: txt("main .eyebrow"), book: !!document.querySelector(".book-page .detail-cover .cv"), robots: !!document.querySelector('meta[name="robots"]') };
    });
    if (!info.title) continue; // e.g. a page without the site layout
    let cover = "";
    if (info.book) {
      const el = await site.$(".book-page .detail-cover .cv");
      await el.evaluate((n) => Promise.all([...n.querySelectorAll("img")].map((i) => i.decode().catch(() => {}))));
      cover = "data:image/png;base64," + (await el.screenshot({ type: "png" })).toString("base64");
    }
    await card.evaluate(({ info, url, cover }) => {
      const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
      const brand = `<div class="brand"><img src="/assets/emblem-A-light.svg" alt="">NIBBIDĀ</div>`;
      const el = document.getElementById("card");
      if (url === "/") {
        el.innerHTML = `<div class="c home"><div class="frame"></div><img src="/assets/emblem-A-light.svg" alt="" style="width:130px;height:130px;margin-bottom:34px">
          <div style="font-size:84px;letter-spacing:.16em">NIBBIDĀ</div><p class="s" style="font-style:italic">${esc(info.text)}</p></div>`;
      } else if (cover) {
        el.innerHTML = `<div class="c book"><div class="frame"></div><img class="cover" src="${cover}" alt="">
          <div class="txt"><p class="k">${esc(info.kicker)}</p><h1 class="t">${esc(info.h1)}</h1><p class="s">${esc(info.author)}</p>${brand}</div></div>`;
      } else {
        el.innerHTML = `<div class="c page"><div class="frame"></div>${brand}
          <div class="txt"><p class="k">${esc(info.kicker)}</p><h1 class="t">${esc(info.title)}</h1><p class="s">${esc(info.text)}</p></div></div>`;
      }
    }, { info, url, cover });
    await card.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      // A page title stays on one line (Nib, 12 December 2026). It may run up to 700 px wide, left of the
      // labyrinth, and shrinks from 92 px to 40 px to fit; only a title too long even then wraps.
      const t = document.querySelector(".page .t");
      if (t) {
        let fs = 92;
        while (t.scrollWidth > 700 && fs > 40) t.style.fontSize = (fs -= 2) + "px";
        if (t.scrollWidth > 700) t.style.whiteSpace = "normal";
      }
      // A long book title gets smaller, so title and author fit beside the cover.
      const b = document.querySelector(".book .txt");
      if (b) { const h = b.querySelector(".t"); let fs = 66; while (b.scrollHeight > 520 && fs > 40) h.style.fontSize = (fs -= 4) + "px"; }
    });
    await card.screenshot({ path: path.join(OUT, name + ".jpg"), type: "jpeg", quality: 82 });
    made++;
  }
  await browser.close();
  server.close();
  console.log(`[previews] ${made} pictures in ${OUT}`);
})();
