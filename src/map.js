// Draws the town on the home page: an invented place seen from the air, projected from simple 3D boxes.
// Nothing is traced from a real place or a game. The random numbers are seeded, so every build gives the same town.
// The colours are CSS variables (--m-*), so the night theme gets icy light and the day theme gets low sun.
let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, between = (a, b) => a + rnd() * (b - a);
const W = 1600, H = 800, F = 1500, FAR = 1500, TILT = 47 * Math.PI / 180, SIN = Math.sin(TILT), COS = Math.cos(TILT);
const see = ([u, v, h = 0]) => { const z = FAR + v * COS - h * SIN; return [Math.round(W / 2 + F * u / z), Math.round(395 - F * (v * SIN + h * COS) / z)]; };
const poly = pts => { let p = see(pts[0]), d = `M${p}l`; const o = []; for (const q of pts.slice(1)) { const s = see(q); o.push(`${s[0] - p[0]} ${s[1] - p[1]}`); p = s; } return d + o.join(" ") + "z"; };
const area = d => `<path d="${d}"/>`, inked = (c, d) => d ? `<path class=${c} d="${d}"/>` : "";
const A = -27 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
const at = (x, y) => [x * ca - y * sa, x * sa + y * ca]; // street grid to ground

/* one building: x, y in the street grid, w along the ridge, d across it, h to the eaves, r extra to the ridge */
let shadows = ""; // all shadows lie on the ground, so they are one path under the houses
function house(x, y, w, d, h, r, ruin, far) {
  const c = (a, b, z) => [...at(x + a * w / 2, y + b * d / 2), z];
  shadows += ruin ? poly([c(-1, -1, 0), c(1, -1, 0), c(1, 1, 0), c(-1, 1, 0)]) : poly([c(1, -1, 0), c(1.5, -.4, 0), c(1.5, 1.4, 0), c(0, 1.4, 0)]);
  if (ruin) { // walls without a roof, broken along the top
    const wall = (a0, b0, a1, b1) => { const n = 4, top = []; for (let i = n; i >= 0; i--) top.push(c(a0 + (a1 - a0) * i / n, b0 + (b1 - b0) * i / n, h * between(.35, 1.25))); return poly([c(a0, b0, 0), c(a1, b1, 0), ...top]); };
    return inked("e", wall(-1, 1, 1, 1)) + inked("l", wall(-1, -1, 1, -1)) + inked("e", wall(-1, 1, -1, -1));
  }
  const R1 = c(-1, 0, h + r), R2 = c(1, 0, h + r);
  return (far ? "" : inked("d", poly([c(-1, 1, h), c(1, 1, h), R2, R1]))) + inked("r", poly([c(-1, -1, h), c(1, -1, h), R2, R1]))
    + inked("l", poly([c(-1, -1, 0), c(1, -1, 0), c(1, -1, h), c(-1, -1, h)])) + inked("e", poly([c(-1, -1, 0), c(-1, -1, h), R1, c(-1, 1, h), c(-1, 1, 0)]));
}
/* the landmark: an old hospital, two wings and a clock tower */
const windows = (x0, x1, y, z0, dz, rows, n, tall) => { let d = ""; for (let k = 0; k < rows; k++) for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, z = z0 + k * dz; d += poly([[...at(x - 3, y), z], [...at(x + 3, y), z], [...at(x + 3, y), z + tall], [...at(x - 3, y), z + tall]]); } return inked("w", d); };
function hospital(x, y) {
  const wing = s => { const wx = x + s * 142, c = (a, b, z) => [...at(wx + a * 29, y - 20 + b * 72), z]; // ridge runs front to back
    return inked("s", poly([c(-1, -1, 0), c(1, -1, 0), c(1.9, -.7, 0), c(1.9, 1.2, 0), c(-1, 1, 0)])) + inked("d", poly([c(1, -1, 74), c(1, 1, 74), c(0, 1, 104), c(0, -1, 104)])) + inked("r", poly([c(-1, -1, 74), c(-1, 1, 74), c(0, 1, 104), c(0, -1, 104)]))
      + inked("e", poly([c(-1, -1, 0), c(-1, 1, 0), c(-1, 1, 74), c(-1, -1, 74)])) + inked("l", poly([c(-1, -1, 0), c(1, -1, 0), c(1, -1, 74), c(0, -1, 104), c(-1, -1, 74)])) + windows(wx - 24, wx + 24, y - 92, 12, 30, 2, 4, 17); };
  const t = (a, b, z) => [...at(x + a * 25, y - 34 + b * 25), z], face = see([...at(x, y - 59), 176]);
  return wing(1) + house(x, y, 250, 62, 70, 28) + windows(x - 112, x - 28, y - 31, 12, 28, 2, 6, 16) + windows(x + 28, x + 112, y - 31, 12, 28, 2, 6, 16) + wing(-1)
    + inked("e", poly([t(-1, -1, 0), t(-1, 1, 0), t(-1, 1, 205), t(-1, -1, 205)])) + inked("l", poly([t(-1, -1, 0), t(1, -1, 0), t(1, -1, 205), t(-1, -1, 205)]))
    + inked("d", poly([t(1.15, -1.15, 205), t(1.15, 1.15, 205), t(0, 0, 292)])) + inked("e", poly([t(-1.15, -1.15, 205), t(-1.15, 1.15, 205), t(0, 0, 292)])) + inked("r", poly([t(-1.15, -1.15, 205), t(1.15, -1.15, 205), t(0, 0, 292)]))
    + `<circle class="r" cx="${face[0]}" cy="${face[1]}" r="13"/><path d="M${face[0]} ${face[1] - 8}v8l6 3" fill="none" stroke="var(--m-window)" stroke-width="2.4"/>` + windows(x - 12, x + 12, y - 59, 20, 46, 3, 2, 26);
}

/* blocks of houses either side of the streets */
const BW = 190, BH = 132, things = []; let blocks = "";
const HX = 30, HY = 10;
for (let i = -7; i <= 7; i++) for (let j = -5; j <= 8; j++) {
  const x = i * BW, y = j * BH, [u, v] = at(x, y); if (Math.hypot(u / 1.5, v - 60) > 610 || v < -470) continue;
  blocks += poly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => at(x + a * (BW / 2 - 13), y + b * (BH / 2 - 12))));
  if (Math.abs(x - HX) < 215 && Math.abs(y - HY) < 130) { for (let k = 0; k < 9; k++) { const a = between(-85, 85), b = y < 0 ? between(-50, 0) : between(5, 50), p = at(x + a, y + b); if (y !== 0) things.push([p[1], p]); } continue; }
  const edge = Math.hypot(u / 1.5, v - 60) / 610, gap = .1 + edge * edge * .45;
  if (rnd() < .07) { for (let k = 0; k < 13; k++) { const [a, b] = at(x + between(-70, 70), y + between(-45, 45)); things.push([b, [a, b]]); } continue; } // a small park
  for (const side of [-1, 1]) for (let k = 0; k < 4; k++) { if (rnd() < gap) continue; const w = between(29, 38), hx = x + (k - 1.5) * 40, hy = y + side * 31; things.push([at(hx, hy)[1], house(hx, hy, w, between(24, 31), between(18, 38), between(10, 17), rnd() < .26, v > 330)]); }
}
things.push([at(HX, HY - 60)[1], hospital(HX, HY)]);
things.sort((a, b) => b[0] - a[0]);
let trees = ""; const town = things.map(([, t]) => { if (typeof t === "string") return t; const [x, y] = see(t); trees += `M${x} ${y}l4-11 4 11z`; return ""; }).join("");

/* the border of the playing area: red on one side, blue on the other */
const rim = (a, b) => { let d = ""; const n = 16; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180, k = 1 + .07 * Math.sin(3 * t + 1) + .05 * Math.sin(5 * t); const [x, y] = see([Math.cos(t) * 655 * k, 40 + Math.sin(t) * 345 * k]); d += `${i ? "L" : "M"}${x} ${y}`; } return d; };
const fog = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#m-fog)" opacity="${o}"/>`;
const stop = (o, c, a) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`;
let sparks = ""; for (let i = 0; i < 34; i++) { const x = between(1050, 1600) | 0, y = between(120, 700) | 0, l = between(2, 9) | 0; sparks += `M${x} ${y}l${l} ${-l >> 1}`; }

module.exports = `<svg class="hero-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<radialGradient id="m-fog">${stop(0, "var(--m-fog)")}${stop(.45, "var(--m-fog)", .62)}${stop(1, "var(--m-fog)", 0)}</radialGradient>
<radialGradient id="m-edge" cx=".5" cy=".5" r=".62">${stop(.42, "var(--m-fog)", 0)}${stop(.8, "var(--m-fog)", .75)}${stop(1, "var(--m-fog)")}</radialGradient>
<radialGradient id="m-glow">${stop(0, "var(--m-glow)", .8)}${stop(1, "var(--m-glow)", 0)}</radialGradient></defs>
<rect width="${W}" height="${H}" fill="var(--m-street)"/><g fill="var(--m-ground)">${area(blocks)}</g><path d="${shadows}${trees}" fill="var(--m-shade)"/><g class="town">${town}</g>
<rect width="${W}" height="${H}" fill="url(#m-edge)"/>${fog(230, 250, 420, 170, .8)}${fog(1330, 150, 460, 150, .75)}${fog(330, 640, 420, 130, .75)}${fog(1240, 660, 420, 110, .55)}${fog(820, 110, 520, 110, .7)}
<g fill="none" stroke-width="2.2" stroke-linejoin="round"><path d="${rim(52, 128)}M${rim(232, 308).slice(1)}" stroke="#fff"/><path d="${rim(128, 232)}" stroke="#ff5a4e"/><path d="${rim(-52, 52)}" stroke="var(--m-ours)"/></g>
<ellipse cx="1640" cy="430" rx="520" ry="430" fill="url(#m-glow)"/><path d="${sparks}" stroke="#ffd9a8" stroke-width="2" stroke-linecap="round"/></svg>`;
