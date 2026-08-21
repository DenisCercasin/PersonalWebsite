#!/usr/bin/env node
/* ==========================================================================
   Editorial placeholder generator
   --------------------------------------------------------------------------
   Writes self-contained, on-brand SVG placeholders (covers, portrait, OG,
   favicon) into /public. These stand in for real photography/screenshots and
   are intentionally restrained: warm paper, ink, hairlines, one terracotta
   accent — the same tokens as the site. Deterministic per filename so builds
   are stable. Replace with real assets when available; the markup that
   consumes them (next/image) does not change.
   ========================================================================== */

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, "..", "public");

const C = {
  paper: "#f6f5f1",
  sunken: "#eeece5",
  ink: "#16150f",
  n200: "#e4e1d8",
  n300: "#d3cfc3",
  n400: "#b4af9f",
  n500: "#8a867a",
  accent: "#a6482b",
};

// ---- deterministic RNG -----------------------------------------------------
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n) => Math.round(n * 100) / 100;

// ---- composition styles ----------------------------------------------------
function styleArcs(w, h, rnd) {
  const cx = w * (0.7 + rnd() * 0.2);
  const cy = h * (rnd() * 0.35);
  let s = "";
  const rings = 5 + Math.floor(rnd() * 4);
  for (let i = 0; i < rings; i++) {
    const r = round((Math.min(w, h) * (0.16 + i * 0.13)));
    const stroke = i === rings - 2 ? C.accent : C.n300;
    const sw = i === rings - 2 ? 2 : 1;
    s += `<circle cx="${round(cx)}" cy="${round(cy)}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  return s;
}

function styleGrid(w, h, rnd) {
  const cols = 6;
  const rows = 4;
  const cw = w / cols;
  const ch = h / rows;
  const accCol = Math.floor(rnd() * cols);
  const accRow = Math.floor(rnd() * rows);
  let s = "";
  for (let c = 0; c <= cols; c++) {
    s += `<line x1="${round(c * cw)}" y1="0" x2="${round(c * cw)}" y2="${h}" stroke="${C.n200}" stroke-width="1"/>`;
  }
  for (let r = 0; r <= rows; r++) {
    s += `<line x1="0" y1="${round(r * ch)}" x2="${w}" y2="${round(r * ch)}" stroke="${C.n200}" stroke-width="1"/>`;
  }
  s += `<rect x="${round(accCol * cw)}" y="${round(accRow * ch)}" width="${round(cw)}" height="${round(ch)}" fill="${C.accent}" opacity="0.9"/>`;
  // a couple of quiet filled cells
  for (let k = 0; k < 3; k++) {
    const c = Math.floor(rnd() * cols);
    const r = Math.floor(rnd() * rows);
    s += `<rect x="${round(c * cw)}" y="${round(r * ch)}" width="${round(cw)}" height="${round(ch)}" fill="${C.n300}" opacity="0.5"/>`;
  }
  return s;
}

function styleLedger(w, h, rnd) {
  const rows = 9 + Math.floor(rnd() * 4);
  const pad = h * 0.16;
  const gap = (h - pad * 2) / rows;
  let s = "";
  for (let i = 0; i < rows; i++) {
    const y = pad + i * gap;
    const lw = w * (0.3 + rnd() * 0.55);
    const stroke = i === Math.floor(rows / 2) ? C.accent : C.n300;
    const sw = i === Math.floor(rows / 2) ? 2 : 1;
    s += `<line x1="${round(w * 0.12)}" y1="${round(y)}" x2="${round(w * 0.12 + lw)}" y2="${round(y)}" stroke="${stroke}" stroke-width="${sw}"/>`;
    s += `<circle cx="${round(w * 0.12 + lw + 16)}" cy="${round(y)}" r="3" fill="${i % 3 === 0 ? C.accent : C.n400}"/>`;
  }
  return s;
}

function styleOrbit(w, h, rnd) {
  const cx = w * (0.32 + rnd() * 0.12);
  const cy = h * (0.5 + (rnd() - 0.5) * 0.2);
  const R = Math.min(w, h) * 0.34;
  let s = `<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(R)}" fill="none" stroke="${C.n300}" stroke-width="1.5"/>`;
  s += `<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(R * 0.55)}" fill="none" stroke="${C.n300}" stroke-width="1"/>`;
  const ang = rnd() * Math.PI * 2;
  s += `<circle cx="${round(cx + Math.cos(ang) * R)}" cy="${round(cy + Math.sin(ang) * R)}" r="10" fill="${C.accent}"/>`;
  const ang2 = ang + Math.PI * (0.6 + rnd() * 0.6);
  s += `<circle cx="${round(cx + Math.cos(ang2) * R * 0.55)}" cy="${round(cy + Math.sin(ang2) * R * 0.55)}" r="5" fill="${C.ink}"/>`;
  s += `<line x1="${round(cx)}" y1="0" x2="${round(cx)}" y2="${h}" stroke="${C.n200}" stroke-width="1"/>`;
  return s;
}

const STYLES = [styleArcs, styleGrid, styleLedger, styleOrbit];

function label(slug) {
  return slug
    .replace(/-(cover|\d+)$/i, "")
    .replace(/-/g, " ")
    .toUpperCase();
}

function cover(slug, w, h, kind = "PROJECT") {
  const seed = hash(slug);
  const rnd = mulberry32(seed);
  const style = STYLES[seed % STYLES.length];
  const initial = label(slug).charAt(0);
  const tag = label(slug);

  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect width="${w}" height="${h}" fill="${C.paper}"/>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${C.n200}"/>
  <g opacity="0.95">${style(w, h, rnd)}</g>
  <text x="${w * 0.06}" y="${h * 0.9}" font-family="Georgia, 'Times New Roman', serif" font-size="${h * 0.34}" fill="${C.ink}" opacity="0.05">${initial}</text>
  <text x="${w * 0.06}" y="${h * 0.13}" font-family="ui-monospace, monospace" font-size="${Math.round(h * 0.032)}" letter-spacing="3" fill="${C.n500}">${tag}</text>
  <text x="${w * 0.94}" y="${h * 0.13}" text-anchor="end" font-family="ui-monospace, monospace" font-size="${Math.round(h * 0.03)}" letter-spacing="2" fill="${C.n400}">${kind}</text>
</svg>`;
}

function portrait(w, h) {
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.sunken}"/>
      <stop offset="1" stop-color="${C.n300}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#pg)"/>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${C.n300}"/>
  <g fill="none" stroke="${C.n400}" stroke-width="1" opacity="0.7">
    <circle cx="${w * 0.5}" cy="${h * 0.42}" r="${w * 0.19}"/>
    <path d="M ${w * 0.2} ${h * 0.9} Q ${w * 0.5} ${h * 0.62} ${w * 0.8} ${h * 0.9}"/>
  </g>
  <circle cx="${w * 0.5}" cy="${h * 0.42}" r="6" fill="${C.accent}"/>
  <text x="${w * 0.5}" y="${h * 0.5}" text-anchor="middle" font-family="Georgia, serif" font-size="${w * 0.16}" fill="${C.ink}" opacity="0.08">DC</text>
  <text x="${w * 0.5}" y="${h * 0.955}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="${Math.round(w * 0.032)}" letter-spacing="3" fill="${C.n500}">DENIS CERCASIN</text>
</svg>`;
}

function og(w, h) {
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect width="${w}" height="${h}" fill="${C.paper}"/>
  <g opacity="0.9">${styleArcs(w, h, mulberry32(42))}</g>
  <line x1="80" y1="${h - 150}" x2="${w - 80}" y2="${h - 150}" stroke="${C.n200}"/>
  <text x="80" y="150" font-family="ui-monospace, monospace" font-size="26" letter-spacing="5" fill="${C.n500}">DENIS CERCASIN · BUSINESS INFORMATICS</text>
  <text x="76" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="86" fill="${C.ink}">Software, intelligence, and</text>
  <text x="76" y="430" font-family="Georgia, 'Times New Roman', serif" font-size="86" fill="${C.ink}">the craft in between.</text>
  <circle cx="94" cy="${h - 95}" r="7" fill="${C.accent}"/>
  <text x="120" y="${h - 88}" font-family="ui-monospace, monospace" font-size="24" letter-spacing="2" fill="${C.n500}">Selected work · writing · background</text>
</svg>`;
}

function favicon() {
  return `<svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" rx="14" fill="${C.ink}"/>
  <text x="32" y="43" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="${C.paper}">D</text>
  <circle cx="49" cy="18" r="4.5" fill="${C.accent}"/>
</svg>`;
}

// ---- manifest --------------------------------------------------------------
const projectSlugs = [
  "ledger-ai",
  "atlas-course-planner",
  "signal-support-ai",
  "facet-design-system",
  "marketpulse",
  "kern-reader",
  "grid-playground",
];
const projectGalleries = [
  "ledger-ai-1",
  "ledger-ai-2",
  "atlas-course-planner-1",
  "signal-support-ai-1",
  "facet-design-system-1",
];
const articleImages = [
  "designing-for-when-the-model-is-wrong-cover",
  "designing-for-when-the-model-is-wrong-1",
  "business-informatics-is-a-translation-discipline-cover",
  "in-praise-of-boring-technology-cover",
  "notes-on-editorial-interfaces-cover",
];

async function run() {
  const files = [];

  for (const slug of projectSlugs) {
    files.push([`images/projects/${slug}-cover.svg`, cover(`${slug}-cover`, 1600, 1000, "PROJECT")]);
  }
  for (const slug of projectGalleries) {
    files.push([`images/projects/${slug}.svg`, cover(slug, 1600, 1000, "FIGURE")]);
  }
  for (const slug of articleImages) {
    files.push([`images/articles/${slug}.svg`, cover(slug, 1600, 900, "ESSAY")]);
  }
  files.push(["images/portrait.svg", portrait(1000, 1250)]);
  files.push(["images/og-default.svg", og(1200, 630)]);
  files.push(["favicon.svg", favicon()]);

  for (const [rel, contents] of files) {
    const abs = join(PUBLIC, rel);
    await mkdir(dirname(abs), { recursive: true });
    await writeFile(abs, contents, "utf8");
  }
  console.log(`Generated ${files.length} placeholder assets into /public.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
