// Renders public/og.jpg (1200x630) with the site's own fonts. Run: node scripts/make-og.mjs
import { createRequire } from "node:module";
// Uses an installed Playwright (local, or global via NODE_PATH).
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync } from "node:fs";

const font = (p) => readFileSync(p).toString("base64");
const display = font("node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2");
const body = font("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2");
const mark = readFileSync("app/icon.svg", "utf8");

const html = `<!doctype html><html><head><style>
@font-face{font-family:D;src:url(data:font/woff2;base64,${display}) format("woff2");font-weight:200 800}
@font-face{font-family:I;src:url(data:font/woff2;base64,${body}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#07070b;font-family:I;color:#fff;position:relative;overflow:hidden;padding:72px 80px}
.g1{position:absolute;right:-120px;top:-160px;width:720px;height:620px;background:radial-gradient(closest-side,rgba(242,107,29,.6),transparent);filter:blur(30px)}
.g2{position:absolute;left:-160px;bottom:-200px;width:600px;height:500px;background:radial-gradient(closest-side,rgba(124,108,255,.35),transparent);filter:blur(30px)}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.05) 1px,transparent 1px);background-size:64px 64px}
.top{position:relative;display:flex;align-items:center;gap:18px;font-family:D;font-size:34px;font-weight:600}
.top svg{width:64px;height:64px}
h1{position:relative;font-family:D;font-weight:600;font-size:84px;line-height:.98;letter-spacing:-.03em;margin-top:70px;max-width:900px}
h1 span{background:linear-gradient(100deg,#ff8a42,#ffc15e 55%,#f26b1d);-webkit-background-clip:text;color:transparent}
p{position:relative;margin-top:34px;font-size:26px;color:#b4b4c8}
.url{position:absolute;right:80px;bottom:72px;font-size:22px;color:#ff8a42;font-weight:600}
</style></head><body><div class=grid></div><div class=g1></div><div class=g2></div>
<div class=top>${mark}<span>Emerging <span style="color:#f26b1d">Edge</span></span></div>
<h1>We build digital products that <span>grow your business.</span></h1>
<p>Web · Mobile · SaaS · UI/UX · Growth</p><div class=url>emergingedge.tech</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 86 });
await browser.close();
console.log("public/og.jpg written");
