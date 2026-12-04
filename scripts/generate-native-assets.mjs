import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const resources = resolve(root, "resources");
await mkdir(resources, { recursive: true });
const icon = [
'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 512 512">',
'<rect width="512" height="512" rx="112" fill="#43d6a0"/>',
'<path d="M128 112h256v58H186v58h168v58H186v114h-58z" fill="#08271d"/>',
'<path d="M220 112h58v288h-58z" fill="#08271d"/></svg>'
].join("");
const splash = [
'<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 512 512">',
'<rect width="512" height="512" fill="#0b1220"/>',
'<rect x="128" y="96" width="256" height="256" rx="64" fill="#43d6a0"/>',
'<path d="M176 144h160v36H212v36h104v36H212v64h-36z" fill="#08271d"/>',
'<path d="M234 144h36v172h-36z" fill="#08271d"/>',
'<text x="256" y="420" text-anchor="middle" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#eef4fb">KitchenOS</text></svg>'
].join("");
await sharp(Buffer.from(icon)).png().toFile(resolve(resources, "icon.png"));
await sharp(Buffer.from(splash)).png().toFile(resolve(resources, "splash.png"));
console.log("Generated Capacitor launcher and splash source images.");
