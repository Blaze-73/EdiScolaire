/**
 * Génère une couverture 1200×630 par ressource dans public/images/covers/.
 * Les couleurs suivent les tons du catalogue (content/resources.ts).
 * Usage : node scripts/generate-covers.mjs
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import { resources } from "../content/resources.ts";

const tones = {
  paper: { surface: "#e9dcc2", text: "#16241f", rule: "#16241f33" },
  sage: { surface: "#2c4a42", text: "#f4ecdb", rule: "#f4ecdb40" },
  saffron: { surface: "#e0a94f", text: "#16241f", rule: "#16241f33" },
  clay: { surface: "#a35c3d", text: "#f4ecdb", rule: "#f4ecdb40" },
  ink: { surface: "#16241f", text: "#f4ecdb", rule: "#f4ecdb33" },
};

const kindLabels = {
  livret: "Livret",
  cours: "Document d’exploitation",
  fiche: "Fiche de leçon",
  formation: "Formation",
};

const cycleLabels = {
  prescolaire: "Préscolaire",
  primaire: "Primaire",
  college: "Collège",
  lycee: "Lycée",
};

const escape = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Coupe le titre en lignes d'environ `width` pixels. */
function wrap(text, size, width) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length * size * 0.5 > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function cover(resource) {
  const tone = tones[resource.tone];
  // Le titre des cartes garde le niveau ; la couverture l'affiche déjà en bas.
  const title = resource.title.split("·")[0].trim();
  const lines = wrap(title, lines0Size(title), 960);
  const size = lines0Size(title);
  const startY = 330 - ((lines.length - 1) * size * 1.1) / 2;

  const titleSvg = lines
    .map(
      (line, index) =>
        `<text x="100" y="${startY + index * size * 1.1}" font-family="Georgia, 'DejaVu Serif', serif" font-size="${size}" font-weight="500" fill="${tone.text}" letter-spacing="-1">${escape(line)}</text>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${tone.surface}"/>
  <rect width="58" height="630" fill="#000000" opacity="0.10"/>
  <line x1="58" y1="0" x2="58" y2="630" stroke="#ffffff" stroke-opacity="0.18"/>
  <g opacity="0.09" stroke="${tone.text}" stroke-width="1">
    ${Array.from({ length: 24 }, (_, i) => `<line x1="0" y1="${26 * i + 40}" x2="1200" y2="${26 * i + 40}"/>`).join("\n    ")}
  </g>
  <g font-family="Georgia, 'DejaVu Serif', serif" fill="${tone.text}" letter-spacing="5">
    <text x="100" y="102" font-size="26" opacity="0.72">ECOLIC</text>
    <text x="1100" y="102" font-size="26" opacity="0.72" text-anchor="end">${escape(cycleLabels[resource.cycle].toUpperCase())}</text>
  </g>
  <text x="100" y="196" font-family="Georgia, 'DejaVu Serif', serif" font-size="24" letter-spacing="6" fill="${tone.text}" opacity="0.62">${escape(kindLabels[resource.kind].toUpperCase())}</text>
  ${titleSvg}
  <line x1="100" y1="520" x2="1100" y2="520" stroke="${tone.rule}"/>
  <g font-family="Georgia, 'DejaVu Serif', serif" font-size="24" letter-spacing="4" fill="${tone.text}" opacity="0.75">
    <text x="100" y="568">${escape(resource.niveau.toUpperCase())}</text>
    <text x="1100" y="568" text-anchor="end">${resource.pages} P.</text>
  </g>
</svg>`;
}

function lines0Size(title) {
  return title.length > 34 ? 62 : 74;
}

await mkdir("public/images/covers", { recursive: true });

for (const resource of resources) {
  const file = `public/images/covers/${resource.slug}.png`;
  await sharp(Buffer.from(cover(resource))).png({ quality: 90 }).toFile(file);
  console.log(file);
}
