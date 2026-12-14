// These functions have no browser dependencies. They are tested independently.
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 8 });
const format = value => number.format(Object.is(value, -0) ? 0 : value);
const percent = value => format(value) + '%';
const metric = (label, value) => ({ label, value: String(value) });

function decimal(value, label, min, max) {
  const raw = String(value).trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)) throw new Error(label + ' must be a number.');
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < min || parsed > max) throw new Error(label + ' must be between ' + min + ' and ' + max + '.');
  return parsed;
}

function pairs(value, first, second, firstMax, secondMax) {
  const lines = value.trim().split(/\r?\n/).filter(line => line.trim());
  if (!lines.length || lines.length > 200) throw new Error('Enter 1–200 rows, one pair per line.');
  return lines.map((line, index) => {
    const values = line.trim().split(/\s*,\s*|\s+/);
    if (values.length !== 2) throw new Error('Row ' + (index + 1) + ' needs exactly two values.');
    return [decimal(values[0], first + ' on row ' + (index + 1), 0, firstMax), decimal(values[1], second + ' on row ' + (index + 1), 0.000001, secondMax)];
  });
}

export function gpa({ courses, scale }) {
  const max = decimal(scale, 'Scale', 0.01, 100);
  const rows = pairs(courses, 'Grade points', 'Credits', max, 1000);
  const credits = rows.reduce((sum, [, credit]) => sum + credit, 0);
  const quality = rows.reduce((sum, [points, credit]) => sum + points * credit, 0);
  return { metrics: [metric('Weighted GPA', (quality / credits).toFixed(4) + ' / ' + max), metric('Total credits', format(credits)), metric('Quality points', format(quality)), metric('Courses', rows.length)] };
}

export function finalGrade({ coursework, target }) {
  const rows = pairs(coursework, 'Score (%)', 'Weight (%)', 100, 100);
  const goal = decimal(target, 'Target grade', 0, 100);
  const weight = rows.reduce((sum, [, w]) => sum + w, 0);
  if (weight > 100 + 1e-8) throw new Error('Completed assessment weights cannot exceed 100%.');
  const earned = rows.reduce((sum, [s, w]) => sum + s * w / 100, 0);
  const remaining = Math.max(0, 100 - weight);
  const needed = remaining > 1e-8 ? (goal - earned) * 100 / remaining : null;
  const message = needed === null
    ? (earned + 1e-8 >= goal ? 'Target reached; all assessments complete.' : 'All assessments complete; target not reached.')
    : needed <= 0 ? 'Target already secured even with zero on remaining work.'
    : needed > 100 + 1e-8 ? 'The target is unreachable with the remaining weight.' : 'Required average across all remaining assessments.';
  return { metrics: [metric('Required remaining score', needed === null ? 'No remaining work' : needed > 100 + 1e-8 ? percent(needed) + ' (unreachable)' : percent(Math.max(0, Math.min(100, needed)))), metric('Current weighted average', percent(earned * 100 / weight)), metric('Final-grade points earned', percent(earned)), metric('Remaining weight', percent(remaining))], note: message };
}

function cents(raw, label) {
  const value = String(raw).trim();
  if (!/^\d{1,12}(?:\.\d{1,2})?$/.test(value)) throw new Error(label + ' must be non-negative, with up to two decimal places.');
  const [whole, fraction = ''] = value.split('.');
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
}
function money(value) {
  const negative = value < 0n;
  const digits = (negative ? -value : value).toString().padStart(3, '0');
  return (negative ? '-' : '') + digits.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + digits.slice(-2);
}
export function breakEven({ fixed, price, variable, units }) {
  const f = cents(fixed, 'Fixed costs');
  const p = cents(price, 'Selling price');
  const v = cents(variable, 'Variable cost');
  const count = String(units).trim();
  if (!/^\d{1,12}$/.test(count)) throw new Error('Planned sales must be a non-negative whole number (up to 12 digits).');
  const quantity = BigInt(count);
  const contribution = p - v;
  if (contribution <= 0n) throw new Error('Selling price must exceed variable cost to calculate a positive contribution and break-even quantity.');
  const threshold = (f + contribution - 1n) / contribution;
  return { metrics: [metric('Break-even units', threshold.toLocaleString('en-US')), metric('Revenue at minimum whole-unit threshold', money(threshold * p)), metric('Contribution per unit', money(contribution)), metric('Profit at planned sales', money(quantity * contribution - f))], note: 'Fixed costs and sales must cover the same period. All amounts use your chosen currency and are rounded only to its two decimal places.' };
}

export function utm({ url, source, medium, campaign, term, content }) {
  let parsed;
  try { parsed = new URL(url.trim()); } catch { throw new Error('Enter a complete destination URL, including https://.'); }
  if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error('Use an HTTP or HTTPS URL without embedded login details.');
  for (const [key, val] of Object.entries({ source, medium, campaign, term, content })) {
    const value = val.trim();
    if (['source', 'medium', 'campaign'].includes(key) && !value) throw new Error('Enter campaign ' + key + '.');
    if (value) parsed.searchParams.set('utm_' + key, value);
    else parsed.searchParams.delete('utm_' + key);
  }
  if (parsed.href.length > 8192) throw new Error('The resulting URL is too long; shorten the campaign values.');
  return { metrics: [], output: parsed.href, note: 'Existing non-UTM query parameters and the URL fragment are preserved. These tags label traffic when analytics is configured on the destination.' };
}

export function wordCount({ text, speed }) {
  if (text.length > 100000) throw new Error('Enter no more than 100,000 UTF-16 code units.');
  const wpm = decimal(speed, 'Reading speed', 1, 1500);
  if (typeof Intl.Segmenter !== 'function') throw new Error('This tool requires a browser with Unicode text segmentation. Update your browser and try again.');
  let words = 0, characters = 0, nonSpace = 0;
  for (const part of new Intl.Segmenter(undefined, { granularity: 'word' }).segment(text)) {
    if (part.isWordLike) words++;
  }
  for (const part of new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)) {
    characters++;
    if (!/^\s+$/u.test(part.segment)) nonSpace++;
  }
  const seconds = Math.ceil(words / wpm * 60);
  const paragraphs = text.trim() ? text.trim().split(/\r?\n\s*\r?\n/).length : 0;
  return { metrics: [metric('Words', format(words)), metric('Characters', format(characters)), metric('Characters excluding whitespace', format(nonSpace)), metric('Paragraphs', format(paragraphs)), metric('Estimated reading time', Math.floor(seconds / 60) + 'm ' + seconds % 60 + 's')], note: 'Word and character boundaries follow the browser’s Unicode segmentation. Reading time is an estimate.' };
}

export function jsonFormat({ text, indent }) {
  if (text.length > 200000) throw new Error('JSON input is limited to 200,000 characters.');
  if (!['0', '2', '4'].includes(indent)) throw new Error('Choose a valid indentation option.');
  try { JSON.parse(text); } catch { throw new Error('Invalid JSON. Check quoted keys, commas, brackets and escape sequences.'); }
  // Tokenize valid JSON rather than reserializing parsed JS numbers. This preserves
  // large integers, escaped strings, duplicate keys and exponent notation exactly.
  const tokens = text.match(/"(?:\\[\s\S]|[^"\\])*"|[{}[\],:]|[^\s{}[\],:"]+/g) ?? [];
  let depth = 0;
  const spaces = Number(indent);
  const out = [];
  const newline = () => spaces ? '\n' + ' '.repeat(depth * spaces) : '';
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i], prev = tokens[i - 1], next = tokens[i + 1];
    if (token === '{' || token === '[') {
      out.push(token); depth++;
      if (depth > 100) throw new Error('Nested JSON exceeds 100 levels.');
      if (next !== '}' && next !== ']') out.push(newline());
    } else if (token === '}' || token === ']') {
      depth--;
      if (prev !== '{' && prev !== '[') out.push(newline());
      out.push(token);
    } else if (token === ',') out.push(',', newline());
    else if (token === ':') out.push(':', spaces ? ' ' : '');
    else out.push(token);
  }
  const output = out.join('');
  if (output.length > 2000000) throw new Error('Formatted output exceeds 2,000,000 characters. Use compact mode.');
  return { metrics: [metric('Validation', 'Valid JSON'), metric('Input characters', format(text.length)), metric('Output characters', format(output.length))], output, note: 'Formatting preserves original numeric literals and key order. Validate duplicate-key behavior against the consuming system because JSON implementations may treat duplicates differently.' };
}

function color(raw) {
  const value = raw.trim();
  if (!/^#?(?:[\da-f]{3}|[\da-f]{6})$/i.test(value)) throw new Error('Enter a three- or six-digit hexadecimal color, such as #FFFFFF.');
  let hex = value.replace('#', '');
  if (hex.length === 3) hex = [...hex].map(x => x + x).join('');
  return '#' + hex.toUpperCase();
}
function luminance(hex) {
  const rgba = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255);
  const linear = rgba.map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
export function contrast({ foreground, background }) {
  const fg = color(foreground), bg = color(background);
  const a = luminance(fg), b = luminance(bg);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const pass = threshold => ratio >= threshold ? 'Pass' : 'Fail';
  return { metrics: [metric('Contrast ratio', ratio.toFixed(4) + ':1'), metric('AA normal text (4.5:1)', pass(4.5)), metric('AA large text (3:1)', pass(3)), metric('AAA normal text (7:1)', pass(7)), metric('AAA large text (4.5:1)', pass(4.5))], colors: { foreground: fg, background: bg }, note: 'WCAG thresholds are evaluated before rounding. This check assumes opaque, uniform sRGB colors; it does not test an entire page for accessibility.' };
}

function fixedMeasure(raw, label, min, max) {
  const value = String(raw).trim();
  if (!/^\d+(?:\.\d{1,6})?$/.test(value)) throw new Error(label + ' must be a decimal with up to six fractional digits.');
  const measurement = decimal(value, label, min, max);
  const [whole, fraction = ''] = value.split('.');
  return { measurement, scaled: BigInt(whole) * 1000000n + BigInt(fraction.padEnd(6, '0')) };
}

export function tiles({ length, width, tileLength, tileWidth, waste, perBox }) {
  const l = fixedMeasure(length, 'Room length (m)', 0.001, 10000);
  const w = fixedMeasure(width, 'Room width (m)', 0.001, 10000);
  const a = fixedMeasure(tileLength, 'Tile length (cm)', 0.1, 10000);
  const b = fixedMeasure(tileWidth, 'Tile width (cm)', 0.1, 10000);
  const extra = fixedMeasure(waste, 'Waste allowance', 0, 100);
  const pack = decimal(perBox, 'Tiles per box', 1, 1000000);
  if (!Number.isInteger(pack)) throw new Error('Tiles per box must be a whole number.');
  const area = l.measurement * w.measurement, planned = area * (1 + extra.measurement / 100);
  // Exact rational arithmetic prevents an off-by-one when a decimal area
  // divides exactly into tiles or is slightly greater than a whole tile.
  const numerator = l.scaled * w.scaled * (100000000n + extra.scaled) * 10000n;
  const denominator = a.scaled * b.scaled * 100000000n;
  const count = (numerator + denominator - 1n) / denominator;
  const boxSize = BigInt(pack);
  const boxes = (count + boxSize - 1n) / boxSize;
  return { metrics: [metric('Floor area', format(area) + ' m²'), metric('Area with allowance', format(planned) + ' m²'), metric('Estimated tiles', count.toLocaleString('en-US')), metric('Boxes to buy', boxes.toLocaleString('en-US')), metric('Tiles in full boxes', (boxes * boxSize).toLocaleString('en-US'))], note: 'This is an area-based estimate for a rectangle. Actual cutting patterns, joints, obstacles and supplier pack coverage can change the quantity.' };
}

function calendarDate(value, label) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) throw new Error('Enter a valid ' + label + ' (year 0001–9999).');
  const date = new Date(value + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== value) throw new Error('Enter a valid ' + label + '.');
  return date;
}
export function dates({ start, end, inclusive }) {
  const a = calendarDate(start, 'start date'), b = calendarDate(end, 'end date');
  if (b < a) throw new Error('End date must be on or after the start date.');
  const days = (b - a) / 86400000 + (inclusive === 'yes' ? 1 : 0);
  const fullWeeks = Math.floor(days / 7);
  let weekdays = fullWeeks * 5;
  for (let i = 0; i < days % 7; i++) {
    const day = (a.getUTCDay() + i) % 7;
    if (day > 0 && day < 6) weekdays++;
  }
  return { metrics: [metric('Calendar days', format(days)), metric('Weeks and days', fullWeeks + ' weeks, ' + days % 7 + ' days'), metric('Monday–Friday days', format(weekdays))], note: 'Dates are counted by UTC calendar day. Weekdays include Monday through Friday and exclude weekends, but do not subtract public holidays.' };
}

export function statistics({ data }) {
  const raw = data.trim();
  if (!raw) throw new Error('Enter at least one data value.');
  const parts = raw.split(/[\s,;]+/).filter(Boolean);
  if (parts.length > 10000) throw new Error('Enter up to 10,000 values.');
  const values = parts.map((part, index) => decimal(part, 'Value ' + (index + 1), -1e100, 1e100));
  const sorted = [...values].sort((a, b) => a - b);
  const n = values.length;
  // Compensated summation reduces lost precision when large magnitudes cancel.
  function sum(numbers) {
    let total = 0, correction = 0;
    for (const value of numbers) {
      const next = total + value;
      correction += Math.abs(total) >= Math.abs(value) ? (total - next) + value : (value - next) + total;
      total = next;
    }
    return total + correction;
  }
  const mean = sum(values) / n;
  const m2 = sum(values.map(value => (value - mean) ** 2));
  const median = n % 2 ? sorted[Math.floor(n / 2)] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const show = value => Number.isFinite(value) ? String(Number(value.toPrecision(12))) : 'Not available';
  return { metrics: [metric('Count', n), metric('Mean', show(mean)), metric('Median', show(median)), metric('Minimum', show(sorted[0])), metric('Maximum', show(sorted[n - 1])), metric('Population SD', show(Math.sqrt(Math.max(0, m2) / n))), metric('Sample SD', n > 1 ? show(Math.sqrt(Math.max(0, m2) / (n - 1))) : 'Requires at least 2 values')], note: 'Population SD divides by n; sample SD divides by n−1. Results use IEEE-754 floating-point arithmetic and are displayed to up to 12 significant digits.' };
}

export function aspectRatio({ width, height, target, dimension }) {
  const integer = (value, label) => {
    const raw = String(value).trim();
    if (!/^\d{1,7}$/.test(raw)) throw new Error(label + ' must be a whole number of pixels.');
    return decimal(raw, label, 1, 1000000);
  };
  const w = integer(width, 'Original width');
  const h = integer(height, 'Original height');
  const t = integer(target, 'Target dimension');
  if (!['width', 'height'].includes(dimension)) throw new Error('Select the target dimension.');
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const divisor = gcd(w, h);
  const other = dimension === 'width' ? t * h / w : t * w / h;
  const rounded = Math.round(other);
  if (rounded < 1 || rounded > 1000000) throw new Error('The calculated dimension is outside 1–1,000,000 pixels. Choose a different target.');
  const newWidth = dimension === 'width' ? t : rounded;
  const newHeight = dimension === 'height' ? t : rounded;
  return {
    metrics: [metric('Original aspect ratio', (w / divisor) + ':' + (h / divisor)), metric('New width', format(newWidth) + ' px'), metric('New height', format(newHeight) + ' px'), metric('Scale', percent(t / (dimension === 'width' ? w : h) * 100))],
    note: other === rounded ? 'The dimensions preserve the ratio exactly.' : 'The calculated dimension is rounded to the nearest whole pixel, so the final ratio is approximate.',
  };
}

export function percentageChange({ original, updated }) {
  const before = decimal(original, 'Original value', 0.000001, 1e12);
  const after = decimal(updated, 'New value', 0, 1e12);
  const difference = after - before;
  const change = difference / before * 100;
  const formatChange = value => Math.abs(value) >= 1e12 || (value !== 0 && Math.abs(value) < 1e-8) ? value.toExponential(8) : format(value);
  return { metrics: [
    metric('Percentage change', (change > 0 ? '+' : '') + formatChange(change) + '%'),
    metric('Absolute change (signed)', formatChange(difference)),
    metric('Direction', difference > 0 ? 'Increase' : difference < 0 ? 'Decrease' : 'No change'),
    metric('New value as % of original', formatChange(after / before * 100) + '%'),
  ], note: 'Percentage change uses the original positive value as the reference. Reverse comparisons may have a different percentage.' };
}
