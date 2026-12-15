// A soft contrast curve retains light pencil and notebook rules.
// Apply a small unsharp mask to the luminance only, avoiding colored edge halos.
const clamp = v => Math.max(0, Math.min(255, v));
const levels = Uint8ClampedArray.from({length:256}, (_, n) => {
  const x = clamp((n - 6) * 255 / 245) / 255;
  return 255 * (x + .52 * x * (1 - x) * (2 * x - 1));
});

export function enhanceScan({data, width, height}, grayscale) {
  const luminance = new Uint8Array(width * height);
  for (let k = 0, i = 0; k < luminance.length; k++, i += 4) {
    luminance[k] = (54 * data[i] + 183 * data[i + 1] + 19 * data[i + 2]) >> 8;
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const k = y * width + x, i = k * 4, value = luminance[k];
      const nearby = (luminance[x ? k-1 : k] + luminance[x+1 < width ? k+1 : k]
        + luminance[y ? k-width : k] + luminance[y+1 < height ? k+width : k]) / 4;
      const edge = Math.round(Math.max(-16, Math.min(12, (value - nearby) * .48)));
      if (grayscale) {
        data[i] = data[i+1] = data[i+2] = levels[clamp(value + edge)];
      } else {
        data[i] = levels[clamp(data[i] + edge)];
        data[i+1] = levels[clamp(data[i+1] + edge)];
        data[i+2] = levels[clamp(data[i+2] + edge)];
      }
    }
  }
}
