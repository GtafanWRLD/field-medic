// Draws the snow map on the home page: an invented coast, seen from above, made from a height field.
// Nothing is traced from a real place or a game. The random numbers are seeded, so every build gives the same map.
const W = 1600, H = 760, C = 20, X = W / C + 1, Y = H / C + 1;
let seed = 41; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const smooth = t => t * t * (3 - 2 * t), clamp = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t));
const lattice = Array.from({ length: 64 * 64 }, rnd);
const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), at = (a, b) => lattice[((b & 63) << 6) + (a & 63)];
  return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
};
const coast = x => 560 + 46 * Math.sin(x / 190) - 60 * Math.exp(-(((x - 420) / 130) ** 2)) + 34 * Math.sin(x / 71 + 1);
const height = (x, y) => {
  const n = noise(x / 210 + 3, y / 170 + 9) * .62 + noise(x / 90 + 20, y / 80 + 4) * .27 + noise(x / 42, y / 42 + 30) * .11;
  const inland = clamp((coast(x) - y) / 420, -1, 1), valley = Math.exp(-(((y - 300 - 40 * Math.sin(x / 260)) / 90) ** 2)) * .2;
  return inland * .5 + (n - .42) * 1.5 * clamp(.3 + inland, .1, 1) - valley + .07 * Math.sign(inland) * Math.min(1, Math.abs(inland) * 14);
};

/* marching squares: closed outlines of everything above a level */
function bands(level) {
  const v = (i, j) => i < 0 || j < 0 || i >= X || j >= Y ? -9 : height(i * C, j * C) - level;
  const next = new Map(), pt = new Map();
  const edge = (i, j, side) => { // 0 top, 1 right, 2 bottom, 3 left, as points shared by neighbouring cells
    const [a, b, c, d] = side === 0 ? [i, j, i + 1, j] : side === 1 ? [i + 1, j, i + 1, j + 1] : side === 2 ? [i, j + 1, i + 1, j + 1] : [i, j, i, j + 1];
    const k = `${a},${b},${c},${d}`;
    if (!pt.has(k)) { const p = v(a, b), q = v(c, d), t = clamp(p / (p - q), .05, .95); pt.set(k, [Math.round((a + (c - a) * t) * C), Math.round((b + (d - b) * t) * C)]); }
    return k;
  };
  const T = { 1: [[3, 2]], 2: [[2, 1]], 3: [[3, 1]], 4: [[1, 0]], 5: [[3, 0], [1, 2]], 6: [[2, 0]], 7: [[3, 0]], 8: [[0, 3]], 9: [[0, 2]], 10: [[0, 1], [2, 3]], 11: [[0, 1]], 12: [[1, 3]], 13: [[1, 2]], 14: [[2, 3]] };
  for (let j = -1; j < Y; j++) for (let i = -1; i < X; i++) {
    const n = (v(i, j) > 0 ? 8 : 0) + (v(i + 1, j) > 0 ? 4 : 0) + (v(i + 1, j + 1) > 0 ? 2 : 0) + (v(i, j + 1) > 0 ? 1 : 0);
    (T[n] || []).forEach(([a, b]) => next.set(edge(i, j, a), edge(i, j, b)));
  }
  let d = "";
  while (next.size) {
    const loop = []; let k = next.keys().next().value;
    while (next.has(k)) { loop.push(pt.get(k)); const n = next.get(k); next.delete(k); k = n; }
    if (loop.length < 6) continue;
    const mid = i => { const a = loop[i % loop.length], b = loop[(i + 1) % loop.length]; return [Math.round((a[0] + b[0]) / 2), Math.round((a[1] + b[1]) / 2)]; };
    let p = mid(0); d += `M${p}`;
    for (let i = 1; i <= loop.length; i++) { const c = loop[i % loop.length], m = mid(i); d += `q${c[0] - p[0]} ${c[1] - p[1]} ${m[0] - p[0]} ${m[1] - p[1]}`; p = m; }
    d += "z";
  }
  return d;
}

const tones = [[-.12, "#13283c"], [0, "#5f7b94"], [.07, "#748fa7"], [.16, "#859fb5"], [.26, "#96afc4"], [.37, "#a8bed0"], [.49, "#bbcddc"], [.62, "#d0dde8"], [.76, "#e4edf4"]];
const terrain = tones.map(([l, c]) => { const d = bands(l); return l < 0 ? `<path d="${d}" fill="${c}"/>` : `<path d="${d}" fill="#2d4760" opacity=".42" transform="translate(5 7)"/><path d="${d}" fill="${c}"/>`; }).join("");

/* roads, a small town, woods */
const roadA = x => 330 + 40 * Math.sin(x / 260) + 26 * Math.sin(x / 97), roadB = x => coast(x) - 62;
const road = (f, a, b) => { let d = ""; for (let x = a; x <= b; x += 40) d += (d ? "L" : "M") + x + " " + Math.round(f(x)); return d; };
const town = []; const roofs = [];
[[600, 330, 50], [830, 352, 90], [1060, 390, 50], [380, 340, 16], [1290, 330, 22]].forEach(([cx, cy, n]) => { for (let i = 0; i < n; i++) town.push([cx + (rnd() - .5) * 270, cy + (rnd() - .5) * 130]); });
const free = [];
for (const [x, y] of town) {
  if (height(x, y) < .03 || Math.abs(y - roadA(x)) < 13 || free.some(([a, b]) => Math.abs(a - x) < 22 && Math.abs(b - y) < 17)) continue;
  free.push([x, y]); const w = 11 + rnd() * 9, h = 8 + rnd() * 5, a = Math.round((rnd() - .5) * 24);
  roofs.push(`<g transform="translate(${x | 0} ${y | 0})rotate(${a})"><path d="M${-w / 2 + 3 | 0} ${-h / 2 + 4 | 0}h${w | 0}v${h | 0}h${-w | 0}z" fill="#1c3146" opacity=".55"/><path d="M${-w / 2 | 0} ${-h / 2 | 0}h${w | 0}v${h | 0}h${-w | 0}z" fill="#33424f"/><path d="M${-w / 2 | 0} ${-h / 2 | 0}h${w | 0}v${h / 2 | 0}h${-w | 0}z" fill="#dfe9f1"/></g>`);
}
let woods = "";
for (let i = 0; i < 5200; i++) {
  const x = rnd() * W | 0, y = rnd() * H | 0; if (noise(x / 120 + 40, y / 95 + 50) < .57 || height(x, y) < .04 || Math.abs(y - roadA(x)) < 14 || free.some(([a, b]) => Math.abs(a - x) < 26 && Math.abs(b - y) < 24)) continue;
  woods += `M${x} ${y}l3-9 3 9z`;
}
// smoke drifts the same way everywhere, up and to the right
const fire = (x, y, s) => `<g transform="translate(${x} ${y})scale(${s})"><path d="M-8 2c-6-26 14-34 22-58s34-30 52-62 58-30 96-60c-4 36-34 46-46 70s-44 26-54 52-34 24-44 44-18 14-26 14z" fill="url(#m-smoke)"/><circle r="34" fill="url(#m-fire)"/><circle cx="17" cy="9" r="17" fill="url(#m-fire)"/></g>`;
module.exports = `<svg class="hero-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="m-fire"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".18" stop-color="#ff7a35" stop-opacity=".85"/><stop offset="1" stop-color="#e2461c" stop-opacity="0"/></radialGradient><linearGradient id="m-smoke" x1="0" y1="1" x2=".8" y2="0"><stop offset="0" stop-color="#14202c" stop-opacity=".9"/><stop offset="1" stop-color="#22374a" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="#0b1a29"/>${terrain}
<g fill="none" stroke-linejoin="round"><path d="${road(roadA, 0, W)}" stroke="#4a637b" stroke-width="5"/><path d="${road(roadA, 0, W)}" stroke="#a9bdce" stroke-width="2.4"/><path d="M700 ${roadA(700) | 0}L716 420 690 ${roadB(690) | 0}M1080 ${roadA(1080) | 0}L1066 400 1100 ${roadB(1100) | 0}" stroke="#58718a" stroke-width="4"/></g>
<path d="${woods}" fill="#1f3a4d"/>${roofs.join("")}
${fire(1196, 236, 1.15)}${fire(1010, 300, .6)}${fire(318, 410, .75)}</svg>`;
