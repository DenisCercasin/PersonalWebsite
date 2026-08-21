#!/usr/bin/env node
/* Generates a minimal, valid one-page PDF CV into /public with correct xref
   offsets. Placeholder content mirrors the site's experience data. Replace
   with a designed CV export when available. */

import { writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "denis-cercasin-cv.pdf");

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

// [text, size, bold, gapBefore]
const lines = [
  ["Denis Cercasin", 22, true, 0],
  ["Business Informatics — Software, AI & Product", 11, false, 6],
  ["deniscercasin@gmail.com  ·  Vienna, Austria  ·  linkedin.com/in/deniscercasin", 9.5, false, 4],
  ["EDUCATION", 10, true, 26],
  ["BSc Business Informatics — TU Wien  (2022–Present)", 11, true, 10],
  ["Software engineering, data science, information management. Top quartile.", 9.5, false, 3],
  ["Exchange — Copenhagen Business School  (2024)", 11, true, 8],
  ["Platform strategy, digital product management, product analytics.", 9.5, false, 3],
  ["EXPERIENCE", 10, true, 20],
  ["AI Engineering Intern — Northbound  (2025)", 11, true, 10],
  ["Built a retrieval-augmented support assistant; owned retrieval & evaluation.", 9.5, false, 3],
  ["Working Student, Product & Data — Meridian Labs  (2024–2025)", 11, true, 8],
  ["Analytics and lightweight frontend work across a small product team.", 9.5, false, 3],
  ["Teaching Assistant — TU Wien  (2023–2024)", 11, true, 8],
  ["Ran labs and graded coursework for first-year programming students.", 9.5, false, 3],
  ["SKILLS", 10, true, 20],
  ["TypeScript · React/Next.js · Node.js · Python · SQL/PostgreSQL", 9.5, false, 8],
  ["scikit-learn · PyTorch · RAG systems · model evaluation · pandas", 9.5, false, 3],
  ["Figma · design systems · product discovery · accessibility", 9.5, false, 3],
  ["LANGUAGES", 10, true, 20],
  ["English (C2) · German (C1) · Romanian (native) · Russian (B1)", 9.5, false, 8],
];

let content = "";
let y = 800;
for (const [text, size, bold, gap] of lines) {
  y -= gap + size * 1.2;
  const font = bold ? "F2" : "F1";
  content += `BT /${font} ${size} Tf 1 0 0 1 56 ${y.toFixed(1)} Tm (${esc(text)}) Tj ET\n`;
}

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}endstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefStart = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const off of offsets) {
  pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, Buffer.from(pdf, "latin1"));
console.log("Generated public/denis-cercasin-cv.pdf");
