// Draws the three maps, one per subject: a frozen town, a river valley and a desert, seen from the air.
// They are invented places, projected from simple 3D shapes. Nothing is traced from a real place or a game.
// The random numbers are seeded, so every build gives the same maps. Colours are CSS variables (--m-*), set per map in style.css.
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, between = (a, b) => a + rnd() * (b - a);
const W = 1600, H = 800, F = 1500, FAR = 1500, TILT = 47 * Math.PI / 180, SIN = Math.sin(TILT), COS = Math.cos(TILT);
const depth = (v, h = 0) => FAR + v * COS - h * SIN, k = v => F / depth(v); // k: how big one unit looks at that distance
const see = ([u, v, h = 0]) => { const z = depth(v, h); return [Math.round(W / 2 + F * u / z), Math.round(395 - F * (v * SIN + h * COS) / z)]; };
const flat = (pts, close = "z") => { let p = pts[0], d = `M${p}l`; const o = []; for (const s of pts.slice(1)) { o.push(`${s[0] - p[0]} ${s[1] - p[1]}`); p = s; } return d + o.join(" ") + close; };
const poly = pts => flat(pts.map(see)), inked = (c, d) => d ? `<path class="${c}" d="${d}"/>` : "";
const f1 = n => +n.toFixed(1);

/* a street grid turned by an angle, and the shapes that stand on it */
function grid(angle) {
  const ca = Math.cos(angle), sa = Math.sin(angle), at = (x, y) => [x * ca - y * sa, x * sa + y * ca], G = { at, shadows: "" };
  const wall = (c, a0, b0, a1, b1, h) => { const n = 4, top = []; for (let i = n; i >= 0; i--) top.push(c(a0 + (a1 - a0) * i / n, b0 + (b1 - b0) * i / n, h * between(.35, 1.25))); return poly([c(a0, b0, 0), c(a1, b1, 0), ...top]); };
  // w along the ridge, d across it, h to the eaves, r extra to the ridge
  G.house = (x, y, w, d, h, r, { ruin, far } = {}) => {
    const c = (a, b, z) => [...at(x + a * w / 2, y + b * d / 2), z];
    G.shadows += ruin ? poly([c(-1, -1, 0), c(1, -1, 0), c(1, 1, 0), c(-1, 1, 0)]) : poly([c(1, -1, 0), c(1.5, -.4, 0), c(1.5, 1.4, 0), c(0, 1.4, 0)]);
    if (ruin) return inked("e", wall(c, -1, 1, 1, 1, h)) + inked("l", wall(c, -1, -1, 1, -1, h)) + inked("e", wall(c, -1, 1, -1, -1, h));
    const R1 = c(-1, 0, h + r), R2 = c(1, 0, h + r);
    return (far ? "" : inked("d", poly([c(-1, 1, h), c(1, 1, h), R2, R1]))) + inked("r", poly([c(-1, -1, h), c(1, -1, h), R2, R1]))
      + (h ? inked("l", poly([c(-1, -1, 0), c(1, -1, 0), c(1, -1, h), c(-1, -1, h)])) : "") + inked("e", poly([c(-1, -1, 0), c(-1, -1, h), R1, c(-1, 1, h), c(-1, 1, 0)]));
  };
  G.box = (x, y, w, d, h, z = 0) => { // flat roof
    const c = (a, b, q) => [...at(x + a * w / 2, y + b * d / 2), z + q];
    if (!z) G.shadows += poly([c(1, -1, 0), [...at(x + w / 2 + h * .5, y - d / 2 + h * .25), 0], [...at(x + w / 2 + h * .5, y + d / 2 + h * .25), 0], c(-1, 1, 0)]);
    return inked("e", poly([c(-1, -1, 0), c(-1, 1, 0), c(-1, 1, h), c(-1, -1, h)])) + inked("l", poly([c(-1, -1, 0), c(1, -1, 0), c(1, -1, h), c(-1, -1, h)])) + inked("r", poly([c(-1, -1, h), c(1, -1, h), c(1, 1, h), c(-1, 1, h)]));
  };
  G.windows = (x0, x1, y, z0, dz, rows, n, tall, wide = 3) => { let d = ""; for (let q = 0; q < rows; q++) for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, z = z0 + q * dz; d += poly([[...at(x - wide, y), z], [...at(x + wide, y), z], [...at(x + wide, y), z + tall], [...at(x - wide, y), z + tall]]); } return inked("w", d); };
  // a round tower: cap is the height of its cone, 0 gives a flat top
  G.tower = (x, y, r, h, cap = 0, slim = 1) => {
    const [u, v] = at(x, y), [bx, by] = see([u, v]), [tx, ty] = see([u, v, h]), R = f1(r * k(v)), q = f1(R * SIN), T = f1(R * slim), p = f1(T * SIN);
    G.shadows += `M${f1(bx - R)} ${by}l${f1(R * 2 + h * .45)} ${f1(-h * .3)} ${f1(R * .8)} ${f1(q)}L${bx} ${f1(by + q)}z`;
    const side = `M${f1(bx - R)} ${by}A${R} ${q} 0 0 0 ${f1(bx + R)} ${by}L${f1(tx + T)} ${ty}H${f1(tx - T)}z`, lit = `M${f1(bx - R * .2)} ${f1(by + q * .97)}A${R} ${q} 0 0 0 ${f1(bx + R)} ${by}L${f1(tx + T)} ${ty}H${f1(tx - T * .2)}z`;
    const top = see([u, v, h + cap]), O = f1(T * 1.16), o = f1(O * SIN);
    return inked("e", side) + inked("l", lit) + (cap ? inked("d", `M${f1(tx - O)} ${ty}A${O} ${o} 0 0 0 ${f1(tx + O)} ${ty}L${top}z`) + inked("r", `M${f1(tx - O * .1)} ${f1(ty + o)}A${O} ${o} 0 0 0 ${f1(tx + O)} ${ty}L${top}z`) : `<ellipse class="r" cx="${tx}" cy="${ty}" rx="${T}" ry="${p}"/>`);
  };
  G.dome = (x, y, r, h) => { const [u, v] = at(x, y), [cx, cy] = see([u, v, h]), R = f1(r * k(v)), q = f1(R * SIN * .6); return inked("d", `M${f1(cx - R)} ${cy}A${R} ${R} 0 0 1 ${f1(cx + R)} ${cy}A${R} ${q} 0 0 1 ${f1(cx - R)} ${cy}z`) + inked("r", `M${f1(cx - R * .25)} ${f1(cy + q)}Q${f1(cx - R * .5)} ${f1(cy - R * .6)} ${cx} ${f1(cy - R)}A${R} ${R} 0 0 1 ${f1(cx + R)} ${cy}A${R} ${q} 0 0 1 ${f1(cx - R * .25)} ${f1(cy + q)}z`); };
  return G;
}

/* roads and rivers: a smooth line on the ground with a width */
function curve(p, step = 10) { // through all points
  const o = []; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
    for (let s = 0; s < step; s++) { const t = s / step, q = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); o.push([q(0), q(1)]); } }
  return [...o, p[p.length - 1]];
}
function ribbon(p, w, w2 = w) {
  const c = curve(p), L = [], R = []; c.forEach(([x, y], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = (w + (w2 - w) * i / c.length) / 2, dx = -(b[1] - a[1]) / n * q, dy = (b[0] - a[0]) / n * q; L.push([x + dx, y + dy]); R.unshift([x - dx, y - dy]); });
  return poly([...L, ...R]);
}
const near = (line, u, v) => Math.min(...line.map(([x, y]) => Math.hypot(x - u, y - v)));
function woods(list) { // round trees: shadow, dark side, lit side
  list.sort((a, b) => b[1] - a[1]); let s = "", d = "", l = ""; const n = Math.round;
  for (const [u, v, r] of list) { const [x, y] = see([u, v]), q = r * k(v), a = f1(q), b = f1(q * .62); s += `M${n(x - q * .4)} ${n(y - q * .3)}l${n(q * 2.1)} ${n(-q * .5)} 2 ${a}-${n(q * 1.9)} 3z`; d += `M${n(x - q)} ${n(y - q)}a${a} ${a} 0 1 1 0 .1`; l += `M${n(x - q * .3)} ${n(y - q * 1.35)}a${b} ${b} 0 1 1 0 .1`; }
  return inked("s", s) + inked("t1", d) + inked("t2", l);
}

/* fog at the edges and the border of the playing area, the same on every map */
const stop = (o, c, a) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`;
const rim = () => { let d = ""; const n = 72; for (let i = 0; i <= n; i++) { const t = 2 * Math.PI * i / n, q = 1 + .06 * Math.sin(3 * t + 1) + .05 * Math.sin(5 * t); const [x, y] = see([Math.cos(t) * 690 * q, 30 + Math.sin(t) * 335 * q]); d += `${i ? "L" : "M"}${x} ${y}`; } return d + "z"; };
const frame = (id, body, fogs) => `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><radialGradient id="${id}-f">${stop(0, "var(--m-fog)")}${stop(.45, "var(--m-fog)", .6)}${stop(1, "var(--m-fog)", 0)}</radialGradient><radialGradient id="${id}-e" cx=".5" cy=".5" r=".64">${stop(.5, "var(--m-fog)", 0)}${stop(.84, "var(--m-fog)", .7)}${stop(1, "var(--m-fog)")}</radialGradient></defs>
<rect width="${W}" height="${H}" fill="var(--m-ground)"/>${body}<path d="${rim()}" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" opacity=".7"/><rect width="${W}" height="${H}" fill="url(#${id}-e)"/>${fogs.map(([x, y, rx, ry, o]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id}-f)" opacity="${o}"/>`).join("")}</svg>`;
const byDepth = things => things.sort((a, b) => b[0] - a[0]).map(t => t[1]).join("");

/* ---------- Pharmacology: a frozen town around an old hospital ---------- */
function town() {
  seed = 77; const G = grid(-27 * Math.PI / 180), { at, house, windows } = G, BW = 190, BH = 132, things = [], HX = 30, HY = 10, pines = []; let blocks = "";
  for (let i = -7; i <= 7; i++) for (let j = -5; j <= 8; j++) {
    const x = i * BW, y = j * BH, [u, v] = at(x, y); if (Math.hypot(u / 1.5, v - 60) > 640 || v < -470) continue;
    blocks += poly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => at(x + a * (BW / 2 - 13), y + b * (BH / 2 - 12))));
    if (Math.abs(x - HX) < 215 && Math.abs(y - HY) < 130) { for (let q = 0; q < 9; q++) { const a = between(-85, 85), b = y < 0 ? between(-50, 0) : between(5, 50); if (y !== 0) pines.push(at(x + a, y + b)); } continue; }
    const edge = Math.hypot(u / 1.5, v - 60) / 610, gap = .1 + edge * edge * .45;
    if (rnd() < .07) { for (let q = 0; q < 13; q++) pines.push(at(x + between(-70, 70), y + between(-45, 45))); continue; } // a small park
    for (const side of [-1, 1]) for (let q = 0; q < 4; q++) { if (rnd() < gap) continue; const w = between(29, 38), hx = x + (q - 1.5) * 40, hy = y + side * 31; things.push([at(hx, hy)[1], house(hx, hy, w, between(24, 31), between(18, 38), between(10, 17), { ruin: rnd() < .2, far: v > 330 })]); }
  }
  const x = HX, y = HY, wing = s => { const wx = x + s * 142, c = (a, b, z) => [...at(wx + a * 29, y - 20 + b * 72), z]; // ridge runs front to back
    return inked("s", poly([c(-1, -1, 0), c(1, -1, 0), c(1.9, -.7, 0), c(1.9, 1.2, 0), c(-1, 1, 0)])) + inked("d", poly([c(1, -1, 74), c(1, 1, 74), c(0, 1, 104), c(0, -1, 104)])) + inked("r", poly([c(-1, -1, 74), c(-1, 1, 74), c(0, 1, 104), c(0, -1, 104)]))
      + inked("e", poly([c(-1, -1, 0), c(-1, 1, 0), c(-1, 1, 74), c(-1, -1, 74)])) + inked("l", poly([c(-1, -1, 0), c(1, -1, 0), c(1, -1, 74), c(0, -1, 104), c(-1, -1, 74)])) + windows(wx - 24, wx + 24, y - 92, 12, 30, 2, 4, 17); };
  const t = (a, b, z) => [...at(x + a * 25, y - 34 + b * 25), z], face = see([...at(x, y - 59), 176]);
  things.push([at(HX, HY - 60)[1], wing(1) + house(x, y, 250, 62, 70, 28) + windows(x - 112, x - 28, y - 31, 12, 28, 2, 6, 16) + windows(x + 28, x + 112, y - 31, 12, 28, 2, 6, 16) + wing(-1)
    + inked("e", poly([t(-1, -1, 0), t(-1, 1, 0), t(-1, 1, 205), t(-1, -1, 205)])) + inked("l", poly([t(-1, -1, 0), t(1, -1, 0), t(1, -1, 205), t(-1, -1, 205)]))
    + inked("d", poly([t(1.15, -1.15, 205), t(1.15, 1.15, 205), t(0, 0, 292)])) + inked("e", poly([t(-1.15, -1.15, 205), t(-1.15, 1.15, 205), t(0, 0, 292)])) + inked("r", poly([t(-1.15, -1.15, 205), t(1.15, -1.15, 205), t(0, 0, 292)]))
    + `<circle class="r" cx="${face[0]}" cy="${face[1]}" r="13"/><path d="M${face[0]} ${face[1] - 8}v8l6 3" fill="none" stroke="var(--m-window)" stroke-width="2.4"/>` + windows(x - 12, x + 12, y - 59, 20, 46, 3, 2, 26)]);
  const trees = pines.map(p => { const [a, b] = see(p); return `M${a} ${b}l4-11 4 11z`; }).join(""), town = byDepth(things);
  return { svg: frame("pharm", inked("g1", blocks) + inked("s", G.shadows + trees) + town, [[150, 210, 420, 170, .7], [1450, 170, 460, 150, .7], [230, 690, 420, 130, .7], [1360, 690, 420, 110, .5]]),
    pts: [[235, 498], [462, 550], [706, 560], [962, 568], [1222, 535], [1392, 440], [1140, 411], [868, 436], [578, 428], [330, 371], [222, 248], [486, 262], [1078, 272], [1318, 290]] };
}

/* ---------- Pathology: a river valley with a steel bridge ---------- */
function valley() {
  seed = 41; const G = grid(-14 * Math.PI / 180), { at, house, box, tower, dome, windows } = G, things = [], trees = [];
  const river = [[-300, 900], [-420, 640], [-300, 420], [-380, 230], [-360, 90], [-250, -60], [-290, -240], [-200, -400], [-260, -560]], arms = [[[-300, 420], [-120, 500], [60, 640], [260, 820]], [[-380, 230], [-560, 300], [-720, 420], [-980, 460]], [[-120, 500], [60, 470], [240, 520], [420, 660]]];
  const wet = [...curve(river), ...arms.flatMap(a => curve(a))], road = [[-820, -260], [-520, -210], [-60, -210], [200, -60], [330, 90], [480, 130], [900, 260]], road2 = [[200, -60], [420, -190], [700, -260], [980, -240]], lanes = [...curve(road), ...curve(road2)];
  const rail = u => 92 + (u + 360) * .09, spots = [[-30, -128, 95], [335, 150, 80], [500, -140, 90], [-360, 90, 60]], clear = (u, v, m = 0) => near(wet, u, v) > 48 + m && near(lanes, u, v) > 20 + m && Math.abs(v - rail(u)) > 20 + m && spots.every(([a, b, r]) => Math.hypot(a - u, b - v) > r + m);
  // fields: a patchwork with shared corners, some ploughed
  const cw = 176, ch = 142, C = {}, corner = (i, j) => C[i + "," + j] ||= at(i * cw + between(-34, 34), j * ch + between(-26, 26)), tone = ["", "", "", ""]; let furrows = "", hedges = [];
  for (let i = -8; i < 8; i++) for (let j = -5; j < 7; j++) {
    const q = [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)], m = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]; if (m[1] < -520 || Math.abs(m[0]) > 1150) continue;
    const kind = Math.min(3, rnd() * 4 | 0); tone[kind] += poly(q); const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    if (rnd() < .55) for (let t = .1; t < .95; t += .1) furrows += rnd() < 0 ? "" : (kind & 1 ? flat([see(mix(q[0], q[1], t)), see(mix(q[3], q[2], t))], "") : flat([see(mix(q[0], q[3], t)), see(mix(q[1], q[2], t))], ""));
    if (rnd() < .75) for (let t = 0; t < 1; t += .085) { const [u, v] = mix(q[0], q[rnd() < .5 ? 1 : 1], t); if (clear(u, v) && rnd() < .8) hedges.push([u + between(-4, 4), v + between(-4, 4), between(6, 9)]); }
  }
  trees.push(...hedges);
  for (const [cu, cv, r, n] of [[430, 300, 130, 62], [180, 330, 90, 30], [-620, 60, 110, 40], [-90, 120, 70, 26], [240, -330, 100, 34], [-560, -330, 120, 34], [720, 60, 90, 30], [-700, 520, 160, 26], [680, 480, 170, 32]]) for (let q = 0; q < n; q++) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r, u = cu + Math.cos(a) * d * 1.4, v = cv + Math.sin(a) * d; if (clear(u, v)) trees.push([u, v, between(8, 13)]); }
  for (let q = 0; q < 60; q++) { const t = wet[rnd() * wet.length | 0], u = t[0] + (rnd() < .5 ? -1 : 1) * between(52, 74), v = t[1]; if (clear(u, v, -4)) trees.push([u, v, between(6, 10)]); }
  // farms
  for (const [x, y] of [[-640, -120], [-560, 200], [120, 250], [640, 330], [250, -250], [820, -60], [-120, 330]]) for (let q = 0; q < 3; q++) { const hx = x + between(-46, 46), hy = y + q * 40 - 40, [u, v] = at(hx, hy); if (clear(u, v, 6)) things.push([v, house(hx, hy, between(34, 50), 26, between(15, 21), 14)]); }
  // the heart of the valley: a walled castle
  { const [cu, cv] = [-30, -112], a = -14 * Math.PI / 180, x = cu * Math.cos(a) + cv * Math.sin(a), y = -cu * Math.sin(a) + cv * Math.cos(a), L = 78, D = 54;
    things.push([cv, box(x, y + D, L * 2, 9, 34) + tower(x - L, y + D, 17, 54, 26) + tower(x + L, y + D, 17, 54, 26) + box(x - L, y, 9, D * 2, 34) + house(x + 14, y + 10, 72, 40, 48, 26) + windows(x - 16, x + 44, y - 10, 14, 0, 1, 5, 18) + tower(x - 36, y + 16, 21, 92, 34) + box(x + L, y, 9, D * 2, 34) + box(x - 48, y - D, 60, 9, 34) + box(x + 48, y - D, 60, 9, 34) + tower(x - 18, y - D, 11, 46, 18) + tower(x + 18, y - D, 11, 46, 18) + tower(x - L, y - D, 17, 54, 26) + tower(x + L, y - D, 17, 54, 26)]); }
  // three windmills on the breezy side, the sails are drawn by the page so they can turn
  const mills = []; for (const [u, v, s] of [[270, 185, 1], [350, 225, .92], [392, 150, 1.05]]) { const a = -14 * Math.PI / 180, x = u * Math.cos(a) + v * Math.sin(a), y = -u * Math.sin(a) + v * Math.cos(a); things.push([v, tower(x, y, 17 * s, 62 * s, 16 * s, .66)]); const [mx, my] = see([u, v - 14, 64 * s]); mills.push([mx, my, f1(40 * s * k(v))]); }
  // the laboratory: a long modern block with an observatory dome
  { const [cu, cv] = [505, -128], a = -14 * Math.PI / 180, x = cu * Math.cos(a) + cv * Math.sin(a), y = -cu * Math.sin(a) + cv * Math.cos(a);
    things.push([cv, box(x + 60, y + 28, 60, 64, 46) + box(x, y, 170, 46, 40) + windows(x - 80, x + 80, y - 23, 9, 17, 2, 11, 9, 5) + tower(x - 52, y + 2, 24, 58) + dome(x - 52, y + 2, 24, 58)]); }
  // the railway bridge: two trusses and a deck
  const line = (a, b) => flat([see(a), see(b)], ""), U0 = -470, U1 = -250, n = 11, hgt = u => 30 + 34 * Math.sin(Math.PI * (u - U0) / (U1 - U0)); let track = "", steel = ["", ""];
  for (const o of [-9, 9]) { let t = ""; for (let i = 0; i < n; i++) { const u = U0 + (U1 - U0) * i / n, w = U0 + (U1 - U0) * (i + 1) / n, v = rail(u) - o, v2 = rail(w) - o; t += line([u, v, 14], [u, v, 14 + hgt(u)]) + line([u, v, 14 + hgt(u)], [w, v2, 14 + hgt(w)]) + (i < n / 2 ? line([u, v, 14 + hgt(u)], [w, v2, 14]) : line([u, v, 14], [w, v2, 14 + hgt(w)])); } steel[o > 0 ? 1 : 0] = t + line([U0, rail(U0) - o, 14], [U1, rail(U1) - o, 14]); }
  const bed = (a, b, h, w) => poly([[a, rail(a) - w, h], [b, rail(b) - w, h], [b, rail(b) + w, h], [a, rail(a) + w, h]]); for (let u = -1100; u < 1100; u += 13) track += line([u, rail(u) - 7, u > U0 && u < U1 ? 14 : 3], [u, rail(u) + 7, u > U0 && u < U1 ? 14 : 3]);
  let piers = ""; for (const u of [-440, -360, -282]) piers += poly([[u - 6, rail(u) - 10, 0], [u + 6, rail(u) - 10, 0], [u + 6, rail(u) - 10, 14], [u - 6, rail(u) - 10, 14]]);
  const fields = tone.map((d, i) => inked("g" + (i + 1), d)).join("") + `<path d="${furrows}" fill="none" stroke="var(--m-shade)" stroke-width="1.3" opacity=".34"/>`;
  const bank = [river, ...arms].map((p, i) => ribbon(p, i ? 44 : 92, i ? 26 : 92)).join(""), water = [river, ...arms].map((p, i) => ribbon(p, i ? 30 : 74, i ? 15 : 74)).join("");
  const stand = byDepth(things), wood = woods(trees);
  return { mills, svg: frame("path", fields + inked("bank", bank) + inked("water", water) + inked("road", ribbon(road, 13) + ribbon(road2, 11)) + inked("bank", bed(-1100, U0, 2, 14) + bed(U1, 1100, 2, 14)) + inked("s", G.shadows) + inked("e", piers) + inked("road", bed(U0, U1, 14, 10))
    + `<path d="${track}" stroke="var(--m-window)" stroke-width="1.6" opacity=".75"/><g fill="none" stroke-width="2.6" stroke-linejoin="round"><path d="${steel[0]}" stroke="var(--m-window)"/></g>` + wood + stand + `<path d="${steel[1]}" fill="none" stroke="var(--m-steel)" stroke-width="3"/>`, [[120, 180, 420, 170, .7], [1500, 170, 460, 150, .7], [190, 720, 420, 130, .6], [1430, 720, 420, 110, .5]]),
    pts: [see([-300, 70]), see([-30, -200]), see([322, 108]), see([500, -185])] };
}

/* ---------- Microbiology: a hot desert with an oasis ---------- */
function desert() {
  seed = 23; const G = grid(-19 * Math.PI / 180), { at, house, box, tower, dome, windows } = G, things = [], back = (u, v) => { const a = -19 * Math.PI / 180; return [u * Math.cos(a) + v * Math.sin(a), -u * Math.sin(a) + v * Math.cos(a)]; };
  const track = [[-900, -60], [-430, -150], [-160, 40], [160, -190], [440, 60], [980, 120]], lane = curve(track), spots = [[-430, -80, 130], [-130, 165, 150], [170, -110, 140], [455, 130, 130]];
  // dunes: a lit back, a sharp crest and a shaded slope towards the viewer
  let lit = "", dark = "", ripple = ""; const dunes = [];
  for (let q = 0; q < 900 && dunes.length < 62; q++) { const u = between(-1100, 1100), v = between(-440, 760), w = between(60, 150); if (near(lane, u, v) < w * .75 || spots.some(([a, b, r]) => Math.hypot(a - u, b - v) < r + w * .8) || dunes.some(d => Math.hypot(d[0] - u, (d[1] - v) * 1.7) < (d[2] + w) * .78)) continue; dunes.push([u, v, w]); }
  for (const [u, v, w] of dunes.sort((a, b) => b[1] - a[1])) { const h = w * .3, n = 12, B = [], C = [], D = []; for (let i = 0; i <= n; i++) { const t = -1 + 2 * i / n, s = 1 - t * t, x = u + t * w, y = v + t * w * .22; B.push(see([x, y + s * w * .62, 0])); C.push(see([x, y - s * w * .1 + Math.sin(i * 1.1) * w * .03, h * s])); D.push(see([x, y - s * w * .42, 0])); } lit += flat([...B, ...C.slice().reverse()]); dark += flat([...C, ...D.reverse()]); }
  for (let q = 0; q < 120; q++) { const u = between(-1000, 1000), v = between(-430, 640), w = between(20, 60); if (spots.some(([a, b, r]) => Math.hypot(a - u, b - v) < r)) continue; ripple += flat([see([u - w, v]), see([u - w * .3, v + 5]), see([u + w * .4, v - 1]), see([u + w, v + 4])], ""); }
  // the oasis
  const pond = r => { const o = []; for (let i = 0; i < 26; i++) { const t = i / 26 * 6.283, q = r * (1 + .12 * Math.sin(2 * t + .6) + .09 * Math.sin(3 * t)); o.push([-120 + Math.cos(t) * q * 1.75, 175 + Math.sin(t) * q * .8]); } return poly(o); };
  const palms = []; for (let q = 0; q < 46; q++) { const t = rnd() * 6.283, d = between(1.12, 1.6); palms.push([-120 + Math.cos(t) * 74 * 1.75 * d, 175 + Math.sin(t) * 74 * .85 * d]); } for (const [u, v] of [[-520, 40], [-500, 52], [60, -30], [300, -40], [560, 40], [585, 52], [380, 250], [-330, 330], [-700, 220]]) palms.push([u, v], [u + 16, v - 9]);
  let shade = "", trunk = "", frond = "", frond2 = ""; for (const [u, v] of palms.sort((a, b) => b[1] - a[1])) { const h = between(26, 40), lean = between(-7, 7), [bx, by] = see([u, v]), [tx, ty] = see([u + lean, v, h]), s = k(v) * between(12, 16); trunk += `M${bx} ${by}Q${bx} ${f1((by + ty) / 2)} ${tx} ${ty}`; shade += `M${bx} ${by}l${f1(h * .6)} ${f1(-h * .3)} 9-4 5 6-9 3z`;
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + .3, x = Math.cos(a) * s, y = Math.sin(a) * s * .55; const d = `M${tx} ${ty}q${f1(x * .5)} ${f1(y * .5 - s * .42)} ${f1(x)} ${f1(y + s * .12)}q${f1(-x * .35)} ${f1(-y * .4 - s * .06)} ${f1(-x)} ${f1(-y - s * .12)}z`; if (i % 2) frond2 += d; else frond += d; } }
  // the field camp: rows of tents
  { const [x, y] = back(-430, -85); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const hx = x - 78 + i * 50, hy = y - 40 + j * 46; if (i === 1 && j === 1) continue; things.push([at(hx, hy)[1], house(hx, hy, 34, 27, 5, 17)]); } things.push([at(x - 28, y + 6)[1], house(x - 20, y + 6, 58, 34, 9, 24)]); }
  // the closed ward: a walled compound with a watchtower
  { const [x, y] = back(170, -105), L = 92, D = 58; things.push([at(x, y)[1], box(x, y + D, L * 2, 7, 22) + box(x - L, y, 7, D * 2, 22) + box(x + 20, y + 18, 92, 38, 36) + windows(x - 20, x + 62, y - 1, 12, 0, 1, 7, 12) + box(x - 52, y + 4, 32, 58, 26) + tower(x + 66, y - 30, 13, 66) + dome(x + 66, y - 30, 13, 66) + box(x + L, y, 7, D * 2, 22) + box(x - 54, y - D, 76, 7, 22) + box(x + 54, y - D, 76, 7, 22)]); }
  // the old village: flat houses, domes and ruins
  { const [x, y] = back(455, 135); for (const [a, b, w, d, h, kind] of [[-80, 44, 44, 38, 30], [-24, 50, 40, 34, 24, 1], [36, 46, 46, 40, 36], [84, 30, 34, 34, 22, 2], [-90, -6, 40, 34, 24, 2], [-34, -2, 46, 42, 34, 1], [30, -4, 40, 38, 26], [82, -26, 42, 34, 30, 1], [-60, -50, 40, 30, 22], [2, -54, 38, 32, 26, 2], [50, -58, 34, 28, 20]]) things.push([at(x + a, y + b)[1], kind === 2 ? house(x + a, y + b, w, d, h, 0, { ruin: true }) : box(x + a, y + b, w, d, h) + (kind ? dome(x + a, y + b, 13, h) : windows(x + a - w / 2 + 4, x + a + w / 2 - 4, y + b - d / 2, 9, 0, 1, 3, 9))]); things.push([at(x + 6, y + 18)[1], tower(x + 6, y + 18, 9, 78, 14)]); }
  const stand = byDepth(things);
  return { svg: frame("micro", `<path d="${ripple}" fill="none" stroke="var(--m-shade)" stroke-width="1.6" opacity=".4"/>` + inked("road", ribbon(track, 22)) + inked("t0", pond(92)) + inked("bank", pond(80)) + inked("water", pond(70)) + inked("g2", lit) + inked("s", dark) + inked("s", G.shadows + shade)
    + `<path d="${trunk}" fill="none" stroke="var(--m-dark)" stroke-width="3" stroke-linecap="round"/>` + inked("t1", frond) + inked("t2", frond2) + stand, [[120, 180, 420, 170, .7], [1500, 170, 460, 150, .7], [190, 720, 420, 130, .55], [1430, 720, 420, 110, .5]]),
    pts: [see([-440, -165]), see([-120, 78]), see([170, -192]), see([440, 45])] };
}
module.exports = { pharm: town(), path: valley(), micro: desert() };
