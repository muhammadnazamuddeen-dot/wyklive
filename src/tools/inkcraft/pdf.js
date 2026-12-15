// PDF coordinates are in points. Keep the physical sheet size independent of raster resolution.
const sheets = { A4: [595.276, 841.89], A5: [419.528, 595.276], letter: [612, 792] };

// One JPEG per page preserves the preview's textured paper and variable pen strokes.
// Keep compressed blobs intact and track byte offsets for the PDF cross-reference table.
export async function combinedPdf(format, count, renderPage) {
  if (!Object.hasOwn(sheets, format) || !Number.isSafeInteger(count) || count < 1) {
    throw new Error('Invalid sheet size or page count');
  }
  const [w, h] = sheets[format];
  const offsets = [0], parts = [];
  const encoder = new TextEncoder();
  let offset = 0;
  function append(value) {
    const part = typeof value === 'string' ? encoder.encode(value) : value;
    offset += part.size ?? part.byteLength;
    parts.push(part);
  }
  function object(id, text, data) {
    offsets[id] = offset;
    append(id + ' 0 obj\n' + text + '\n');
    if (data) {
      append('stream\n');
      append(data);
      append('\nendstream\n');
    }
    append('endobj\n');
  }
  append('%PDF-1.4\n%âãÏÓ\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  const kids = Array.from({length:count}, (_, i) => (3 + i * 3) + ' 0 R').join(' ');
  object(2, '<< /Type /Pages /Count ' + count + ' /Kids [' + kids + '] >>');
  const commands = encoder.encode('q\n' + w + ' 0 0 ' + h + ' 0 0 cm\n/Sheet Do\nQ');
  for (let i = 0; i < count; i++) {
    const {image, width, height} = await renderPage(i);
    if (!image?.size || image.type !== 'image/jpeg' || !width || !height) {
      throw new Error('Could not encode page ' + (i + 1));
    }
    const id = 3 + 3 * i;
    object(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Sheet ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`);
    object(id+1, `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.size} >>`, image);
    object(id+2, `<< /Length ${commands.length} >>`, commands);
  }
  const xref = offset;
  append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (const n of offsets.slice(1)) append(String(n).padStart(10, '0') + ' 00000 n \n');
  append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, {type:'application/pdf'});
}
