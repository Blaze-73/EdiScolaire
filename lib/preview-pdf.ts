export type PreviewImage = {
  data: Buffer;
  width: number;
  height: number;
};

/** Lit la largeur et la hauteur d'une image JPEG (marqueur SOF). */
export function jpegSize(data: Buffer): { width: number; height: number } | null {
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8) return null;

  let offset = 2;
  while (offset + 9 < data.length) {
    if (data[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = data[offset + 1];
    if (marker === 0xff) {
      offset += 1;
      continue;
    }
    // Marqueurs sans longueur : redémarrage et fin d'image.
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const size = data.readUInt16BE(offset + 2);
    if (size < 2) return null;
    const isSof =
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc;
    if (isSof) {
      return {
        height: data.readUInt16BE(offset + 5),
        width: data.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + size;
  }
  return null;
}

/**
 * Assemble un petit PDF : une page par image JPEG, sans texte.
 * Sert d'aperçu public pour les documents envoyés depuis le site.
 */
export function buildPreviewPdf(images: PreviewImage[]): Buffer {
  const chunks: Buffer[] = [];
  let length = 0;

  const push = (chunk: Buffer | string) => {
    const buffer = typeof chunk === "string" ? Buffer.from(chunk, "latin1") : chunk;
    chunks.push(buffer);
    length += buffer.length;
  };

  const offsets: number[] = [];
  const beginObject = (id: number) => {
    offsets[id] = length;
    push(`${id} 0 obj\n`);
  };
  const endObject = () => push("endobj\n");

  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

  beginObject(1);
  push("<< /Type /Catalog /Pages 2 0 R >>\n");
  endObject();

  const kids = images.map((_, index) => `${3 + index * 3} 0 R`).join(" ");
  beginObject(2);
  push(`<< /Type /Pages /Kids [${kids}] /Count ${images.length} >>\n`);
  endObject();

  images.forEach((image, index) => {
    const pageId = 3 + index * 3;
    const contentId = pageId + 1;
    const imageId = pageId + 2;
    // 0,75 point par pixel : une page lisible sans être énorme.
    const width = image.width * 0.75;
    const height = image.height * 0.75;
    const box = `0 0 ${width.toFixed(2)} ${height.toFixed(2)}`;

    beginObject(pageId);
    push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [${box}] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>\n`,
    );
    endObject();

    const content = `q ${width.toFixed(2)} 0 0 ${height.toFixed(2)} 0 0 cm /Im0 Do Q\n`;
    beginObject(contentId);
    push(`<< /Length ${content.length} >>\nstream\n${content}endstream\n`);
    endObject();

    beginObject(imageId);
    push(
      `<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.data.length} >>\nstream\n`,
    );
    push(image.data);
    push("\nendstream\n");
    endObject();
  });

  const xrefAt = length;
  const count = 3 + images.length * 3;
  push(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let id = 1; id < count; id++) {
    push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
  }
  push(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`);

  return Buffer.concat(chunks);
}
