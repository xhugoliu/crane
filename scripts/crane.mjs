import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateSync, inflateSync } from 'node:zlib';

// Pure compass-and-straightedge construction inside the unit inscribed circle
// centered at O = (0, 0) with radius R = 1 (viewBox "-1 -1 2 2", Y downward).
const R = 1;
const r1 = R / Math.SQRT2;            // Incircle of the inscribed square.
const r2 = r1 / 2;                    // Half of r1.
const cos60 = 0.5;
const sin60 = Math.sqrt(3) / 2;

// A 60° diameter (11–5 o'clock) and its perpendicular (2–8 o'clock) meet r1 and r2:
const F = [-r1 * cos60, -r1 * sin60]; // Far wing tip (11 o'clock on r1).
const M = [ r2 * cos60,  r2 * sin60]; // Shared lower vertex (5 o'clock on r2; F-O-M collinear).
const P = [-M[1],        M[0]];       // Pivot (8 o'clock on r2; ∠POM = 90°, |PM| = R/2, 15° tilt).

// Three equal R/2 segments form the polyline H → P → M → T:
const T = [2 * M[0] - P[0], 2 * M[1] - P[1]]; // Tail end (MT = PM = R/2, PT = R).
const H = [P[0] - R / 2,    P[1]];            // Beak end (horizontal left, PH = R/2).

// Perpendicular to PT at M of length MN = PT = R (identically T rotated 90° CCW around O):
const N = [T[1], -T[0]];              // Near wing tip (∠PMN = 90°, ∠PFN = 90°, ∠TON = 90°).

const design = {
  radius: R,
  size: 1024,
  palette: ['#eee', '#ccc', '#aaa'],
  points: { F, M, P, T, H, N },
  wings: [
    { color: 1, points: [P, F, M] },
    { color: 2, points: [P, N, M] },
  ],
  line: { color: 2, width: R / 16, points: [H, P, T] },
};

const asset = name => new URL(`../assets/${name}`, import.meta.url);
const fmt = value => String(Number(value.toFixed(4)) || 0);
const coordinates = points => points.map(point => point.map(fmt).join(',')).join(' ');
const palette = Buffer.from(design.palette.flatMap(color =>
  [...color.slice(1)].map(digit => Number.parseInt(digit + digit, 16))));

function verifyGeometry() {
  const eps = 1e-12;
  const near = (actual, expected, message) =>
    assert.ok(Math.abs(actual - expected) < eps, `${message}: ${actual} vs ${expected}`);
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dot = (a, b, c) => (a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1]);
  const O = [0, 0];

  near(dist(H, P), R / 2, 'PH = R/2');
  near(dist(P, M), R / 2, 'PM = R/2');
  near(dist(M, T), R / 2, 'MT = R/2');
  near(dist(P, T), R, 'PT = R');
  near(dist(M, N), R, 'MN = R');
  near(dist(O, F), r1, 'OF = R/sqrt(2)');
  near(dist(O, M), r2, 'OM = OF/2');
  near(dist(O, P), r2, 'OP = OM');
  near(F[0] + 2 * M[0], 0, 'F-O-M collinear (x)');
  near(F[1] + 2 * M[1], 0, 'F-O-M collinear (y)');
  near(dot(P, O, M), 0, '∠POM = 90°');
  near(dot(P, M, N), 0, '∠PMN = 90°');
  near(dot(P, F, N), 0, '∠PFN = 90°');
  near(dot(T, O, N), 0, '∠TON = 90°');
  near(dist(P, F), dist(F, N), 'PF = FN (isosceles right △PFN)');
  near(dist(O, T), dist(O, N), 'OT = ON');
  near(dist(P, F), dist(O, T), 'PF = FN = OT = ON');
}

function makeSvg() {
  // Clip a doubled stroke to the lower side or the near wing. Including the
  // wing in one continuous clip path allows the paint to overlap internally,
  // avoiding an antialiasing seam along their shared edge.
  const upper = design.line.points;
  const clip = [[-R, upper[0][1]], ...upper.slice(1),
    [R, upper.at(-1)[1]], [R, R], [-R, R]];
  const path = points => `M${points.map(point => point.map(fmt).join(' ')).join('L')}Z`;
  const [far, near] = design.wings;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-R} ${-R} ${2 * R} ${2 * R}">\n`
    + '  <defs>\n'
    + `    <clipPath id="silhouette"><path d="${path(clip)}${path(near.points)}"/></clipPath>\n`
    + '  </defs>\n'
    + `  <rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="${design.palette[0]}"/>\n`
    + `  <polygon fill="${design.palette[far.color]}" points="${coordinates(far.points)}"/>\n`
    + '  <g clip-path="url(#silhouette)">\n'
    + `    <polygon fill="${design.palette[near.color]}" points="${coordinates(near.points)}"/>\n`
    + `    <polyline fill="none" stroke="${design.palette[design.line.color]}" stroke-width="${fmt(design.line.width * 2)}" points="${coordinates(upper)}"/>\n`
    + '  </g>\n'
    + '</svg>\n';
}

// The given points form the visible upper edge. Offset only toward the lower
// side, retaining perpendicular end caps and a miter join at the corner.
function bandOutline({ points, width }) {
  const normals = points.slice(1).map(([x, y], index) => {
    const dx = x - points[index][0], dy = y - points[index][1];
    const length = Math.hypot(dx, dy);
    return [-dy / length, dx / length];
  });
  const lower = [];
  points.forEach(([x, y], index) => {
    const before = normals[Math.max(0, index - 1)];
    const after = normals[Math.min(normals.length - 1, index)];
    const scale = width / (1 + before[0] * after[0] + before[1] * after[1]);
    const dx = (before[0] + after[0]) * scale;
    const dy = (before[1] + after[1]) * scale;
    lower.push([x + dx, y + dy]);
  });
  return [...points, ...lower.reverse()];
}

function contains(points, x, y) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i], [xj, yj] = points[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function rasterize() {
  const { size, radius } = design;
  const shapes = [...design.wings, { color: design.line.color, points: bandOutline(design.line) }];
  // Each row starts with PNG filter type 0, followed by palette indices.
  const rows = Buffer.alloc((size + 1) * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const gx = -radius + (x + 0.5) * (2 * radius) / size;
    const gy = -radius + (y + 0.5) * (2 * radius) / size;
    for (const shape of shapes) {
      if (contains(shape.points, gx, gy)) {
        rows[y * (size + 1) + x + 1] = shape.color;
      }
    }
  }
  return rows;
}

function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4), checksum = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
}

const signature = Buffer.from('89504e470d0a1a0a', 'hex');
function header() {
  const bytes = Buffer.alloc(13);
  bytes.writeUInt32BE(design.size, 0);
  bytes.writeUInt32BE(design.size, 4);
  bytes[8] = 8; // Eight-bit palette indices.
  bytes[9] = 3; // Indexed color, no alpha.
  return bytes;
}

function makePng(rows) {
  return Buffer.concat([
    signature, chunk('IHDR', header()), chunk('PLTE', palette),
    chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

function verifyPng(png, expectedRows) {
  assert.ok(png.subarray(0, 8).equals(signature), 'PNG signature');
  const types = [], imageData = [];
  let offset = 8;
  while (offset < png.length) {
    assert.ok(offset + 12 <= png.length, 'Truncated chunk');
    const length = png.readUInt32BE(offset);
    const end = offset + 8 + length;
    assert.ok(end + 4 <= png.length, 'Truncated chunk data');
    const type = png.toString('ascii', offset + 4, offset + 8);
    const data = png.subarray(offset + 8, end);
    assert.equal(png.readUInt32BE(end), crc32(png.subarray(offset + 4, end)), `${type} checksum`);
    types.push(type);
    if (type === 'IHDR') assert.ok(data.equals(header()), '1024 × 1024, 8-bit indexed PNG');
    if (type === 'PLTE') assert.ok(data.equals(palette), 'Exact E/C/A palette');
    if (type === 'IDAT') imageData.push(data);
    if (type === 'IEND') assert.equal(length, 0, 'Empty IEND');
    offset = end + 4;
  }
  assert.equal(types[0], 'IHDR');
  assert.equal(types[1], 'PLTE');
  assert.equal(types.at(-1), 'IEND');
  assert.ok(types.length >= 4 && types.slice(2, -1).every(type => type === 'IDAT'), 'Only image chunks');
  const rows = inflateSync(Buffer.concat(imageData));
  assert.ok(rows.equals(expectedRows), 'Every pixel matches the design');
  const used = new Set();
  for (let y = 0; y < design.size; y++) for (let x = 0; x < design.size; x++) {
    used.add(rows[y * (design.size + 1) + x + 1]);
  }
  assert.deepEqual([...used].sort(), [0, 1, 2], 'All and only three colors are used');
}

const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== '--check')) {
  console.error('Usage: node scripts/crane.mjs [--check]');
  process.exit(1);
}
verifyGeometry();
const svg = makeSvg();
const rows = rasterize();
if (args[0] === '--check') {
  assert.equal(readFileSync(asset('CrAnE.svg'), 'utf8'), svg, 'SVG matches the design');
  verifyPng(readFileSync(asset('CrAnE.png')), rows);
  console.log('Verified: compass-and-straightedge invariants, R/16 one-sided band, 1024 × 1024, three ACE colors, every pixel matches.');
} else {
  const png = makePng(rows);
  verifyPng(png, rows);
  mkdirSync(new URL('../assets/', import.meta.url), { recursive: true });
  writeFileSync(asset('CrAnE.svg'), svg);
  writeFileSync(asset('CrAnE.png'), png);
  console.log('Built assets/CrAnE.svg and assets/CrAnE.png.');
}
