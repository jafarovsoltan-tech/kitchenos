import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, resolve, normalize } from "node:path";
import sharp from "sharp";
import { chromium } from "playwright";

const root = process.cwd();
const out = resolve(root, "store-assets");
await mkdir(out, { recursive: true });

const iconSvg = [
'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">',
'<rect width="512" height="512" rx="112" fill="#43d6a0"/>',
'<path d="M128 112h256v58H186v58h168v58H186v114h-58z" fill="#08271d"/>',
'<path d="M220 112h58v288h-58z" fill="#08271d"/></svg>'
].join("");
const featureSvg = [
'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">',
'<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0b1220"/><stop offset="1" stop-color="#173d3a"/></linearGradient></defs>',
'<rect width="1024" height="500" fill="url(#bg)"/><circle cx="880" cy="100" r="210" fill="#43d6a0" opacity=".12"/><circle cx="980" cy="430" r="170" fill="#77aaff" opacity=".12"/>',
'<rect x="64" y="70" width="100" height="100" rx="24" fill="#43d6a0"/><path d="M89 91h51v12h-39v12h34v12h-34v31H89z" fill="#08271d"/><path d="M108 91h12v67h-12z" fill="#08271d"/>',
'<text x="64" y="250" fill="#f4f8fb" font-family="Arial,sans-serif" font-size="68" font-weight="700">KitchenOS</text>',
'<text x="66" y="312" fill="#43d6a0" font-family="Arial,sans-serif" font-size="31" font-weight="700">Kitchen intelligence for better margins</text>',
'<text x="66" y="372" fill="#d4e0e9" font-family="Arial,sans-serif" font-size="24">Recipe costing · Inventory · Events · Menu analysis</text>',
'<g transform="translate(700 130)"><rect width="250" height="270" rx="24" fill="#131f31" stroke="#2c4059" stroke-width="3"/><rect x="24" y="26" width="202" height="52" rx="12" fill="#1a2a40"/><rect x="42" y="44" width="90" height="12" rx="6" fill="#43d6a0"/><rect x="24" y="100" width="92" height="70" rx="12" fill="#1a2a40"/><rect x="134" y="100" width="92" height="70" rx="12" fill="#1a2a40"/><rect x="40" y="120" width="60" height="10" rx="5" fill="#77aaff"/><rect x="150" y="120" width="58" height="10" rx="5" fill="#43d6a0"/><rect x="24" y="192" width="202" height="50" rx="12" fill="#12382f"/><path d="M48 220l22-13 22 7 26-21 26 8 24-18 32 8" fill="none" stroke="#43d6a0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'
].join("");
await sharp(Buffer.from(iconSvg)).png().toFile(resolve(out, "play-icon-512.png"));
await sharp(Buffer.from(featureSvg)).removeAlpha().png().toFile(resolve(out, "feature-graphic-1024x500.png"));

const mime = { ".html":"text/html", ".webmanifest":"application/manifest+json", ".svg":"image/svg+xml", ".js":"text/javascript", ".css":"text/css" };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const safe = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "");
    const file = resolve(root, "." + safe);
    if (!file.startsWith(root)) throw new Error("bad path");
    const data = await readFile(file);
    res.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("Not found");
  }
});
await new Promise(resolveListen => server.listen(4173, "127.0.0.1", resolveListen));

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 432, height: 960 }, deviceScaleFactor: 2 });
  await page.addInitScript(() => {
    localStorage.setItem("kos_recipes", JSON.stringify([
      {id:1,name:"Creamy mushroom linguine",portions:4,price:18,total:16.8,per:4.2,fc:23.3,rows:[]},
      {id:2,name:"Grilled salmon",portions:1,price:28,total:8.4,per:8.4,fc:30,rows:[]}
    ]));
    localStorage.setItem("kos_stock", JSON.stringify([
      {id:1,name:"Fresh salmon",qty:8,cost:18,unit:"kg"},
      {id:2,name:"Parmesan",qty:3,cost:22,unit:"kg"},
      {id:3,name:"Linguine",qty:12,cost:4.5,unit:"kg"}
    ]));
    localStorage.setItem("kos_events", JSON.stringify([
      {id:1,name:"Corporate dinner",date:"2026-12-18",guests:80,perGuest:220,allowance:10,requiredKg:19.36}
    ]));
  });
  await page.goto("http://127.0.0.1:4173/index.html", { waitUntil: "networkidle" });
  const capture = async name => sharp(await page.screenshot()).removeAlpha().png().toFile(resolve(out, name));
  await capture("phone-dashboard.png");
  for (const [tab, name] of [["recipes","phone-recipes.png"],["stock","phone-inventory.png"],["events","phone-events.png"]]) {
    await page.locator('button[data-tab="' + tab + '"]').click();
    await page.waitForTimeout(250);
    await capture(name);
  }
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
console.log("Generated Play Store icon, feature graphic and four app screenshots.");
