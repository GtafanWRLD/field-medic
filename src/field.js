// The map on the home page: a camera over the drawn map, one point per lecture, and everything that moves.
// The map itself never redraws. The camera only moves and scales it, and the small moving things are painted on a canvas above it.
window.FieldMap = (stage, o) => { // o: { kind, map: { pts, mills }, points: [{ held }], at, from, free(), pick(i), open(i) }
  "use strict";
  const MW = 1600, MH = 800, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const world = stage.querySelector(".world"), cv = stage.querySelector("canvas"), g = cv.getContext("2d"), veil = stage.querySelector(".veil"), pins = [...stage.querySelectorAll(".pt")];
  const P = o.map.pts, clampTo = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v));
  let W = 0, H = 0, fx = 0, fy = 0, base = 1, cam = null, trip = null, at = o.at, raf = 0, shown = true, last = 0, dead = false, pings = [], t0 = performance.now();

  /* ---------- camera ---------- */
  function measure() {
    W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
    const f = o.free(); fx = W / 2; fy = (f.top + H - f.bottom) / 2; base = Math.max(W / MW, H / MH);
    world.style.width = MW * base + "px"; world.style.height = MH * base + "px";
    const q = Math.min(devicePixelRatio || 1, 1.5); cv.width = W * q; cv.height = H * q; g.setTransform(q, 0, 0, q, 0, 0);
  }
  // how near the camera goes to a chosen lecture: at least so near that the names don't touch
  const close = () => { const many = P.length > 6; return Math.max(many ? 1.05 : 1.2, (many ? .78 : .6) / base); };
  function hold(c) { const s = base * c.z; return { x: clampTo(c.x, fx / s, MW - (W - fx) / s), y: clampTo(c.y, fy / s, MH - (H - fy) / s), z: c.z }; } // never look past the edge of the map
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), inside = (v, lo, hi) => lo > hi ? v : Math.max(lo, Math.min(hi, v));
  function over(i, z = close()) { // when there is room for every point and its name, all of them stay in view
    const c = { x: P[i][0], y: P[i][1], z }; { const s = base * z, f = o.free(); c.x = inside(c.x, Math.max(...xs) - (W - fx - 100) / s, Math.min(...xs) + (fx - 100) / s); c.y = inside(c.y, Math.max(...ys) - (H - f.bottom - 52 - fy) / s, Math.min(...ys) + (fy - f.top - 34) / s); }
    return hold(c);
  }
  const toX = x => (x - cam.x) * base * cam.z + fx, toY = y => (y - cam.y) * base * cam.z + fy;
  function place() {
    world.style.transform = `translate(${toX(0)}px, ${toY(0)}px) scale(${cam.z})`;
    pins.forEach((p, i) => { p.style.transform = `translate(${toX(P[i][0]).toFixed(1)}px, ${toY(P[i][1]).toFixed(1)}px)`; });
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
  function fly(to, ms, done) {
    if (still || !ms) { cam = to; trip = null; place(); draw(performance.now()); return done && done(); }
    const far = Math.hypot(to.x - cam.x, to.y - cam.y); // on a long way it rises a little first, like a plane
    trip = { from: cam, to, ms, start: performance.now(), rise: to.z > cam.z * 1.5 ? 0 : Math.min(.16, far / 4000), done }; world.style.willChange = "transform"; wake();
  }

  /* ---------- moving things ---------- */
  const rand = (a, b) => a + Math.random() * (b - a), kind = o.kind;
  const bits = Array.from({ length: kind === "path" ? 26 : 60 }, () => ({ x: Math.random(), y: Math.random(), r: rand(.8, 2.6), s: rand(.5, 1.3), w: rand(0, 6.3) }));
  const puff = document.createElement("canvas"); puff.width = puff.height = 128; { const c = puff.getContext("2d"), r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(10,20,34,.26)"); r.addColorStop(.6, "rgba(10,20,34,.1)"); r.addColorStop(1, "rgba(10,20,34,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); }
  const shades = Array.from({ length: 3 }, (_, i) => ({ x: i * 640 + rand(0, 200), y: rand(80, 640), r: rand(170, 280) }));
  const flock = Array.from({ length: 5 }, (_, i) => ({ dx: -Math.abs(i - 2) * 15, dy: (i - 2) * 12, w: rand(0, 6) }));
  function plane(x, y, a, s, shadow) { // seen from above
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = shadow ? "rgba(8,18,30,.26)" : "#142131"; g.beginPath();
    g.moveTo(26, 0); g.quadraticCurveTo(24, -4.5, 14, -4.5); g.lineTo(9, -4.5); g.lineTo(4, -42); g.lineTo(-5, -42); g.lineTo(-6, -4.5); g.lineTo(-22, -3); g.lineTo(-25, -15); g.lineTo(-31, -15); g.lineTo(-30, 0);
    g.lineTo(-31, 15); g.lineTo(-25, 15); g.lineTo(-22, 3); g.lineTo(-6, 4.5); g.lineTo(-5, 42); g.lineTo(4, 42); g.lineTo(9, 4.5); g.lineTo(14, 4.5); g.quadraticCurveTo(24, 4.5, 26, 0); g.fill();
    if (!shadow) { g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(-3, -36, 3.4, 9); g.fillRect(-3, 27, 3.4, 9); g.fillStyle = "rgba(255,255,255,.35)"; for (const e of [-17, 17]) { g.beginPath(); g.ellipse(9, e, 1.4, 7, 0, 0, 7); g.fill(); } }
    g.restore();
  }
  function route(s, t) { // the way through the subject: blue behind you, dots ahead
    if (P.length < 2) return; g.lineCap = "round";
    const X = i => toX(P[i][0]), Y = i => toY(P[i][1]);
    for (let i = 0; i < P.length - 1; i++) {
      const a = Math.max(0, i - 1), d = Math.min(P.length - 1, i + 2), done = o.points[i].held && o.points[i + 1].held;
      g.beginPath(); g.moveTo(X(i), Y(i)); g.bezierCurveTo(X(i) + (X(i + 1) - X(a)) / 7, Y(i) + (Y(i + 1) - Y(a)) / 7, X(i + 1) - (X(d) - X(i)) / 7, Y(i + 1) - (Y(d) - Y(i)) / 7, X(i + 1), Y(i + 1));
      g.setLineDash(done ? [] : [1, 11]); g.lineDashOffset = still ? 0 : -t / 90; g.lineWidth = done ? 4 : 4.4; g.strokeStyle = "rgba(8,18,30,.35)"; g.stroke(); g.lineWidth = done ? 2.8 : 3.4; g.strokeStyle = done ? "#8bdcff" : "rgba(255,255,255,.92)"; g.stroke();
    }
    g.setLineDash([]);
  }
  function draw(now) {
    if (!cam) return; const t = now - t0, s = base * cam.z; g.clearRect(0, 0, W, H);
    if (!still) for (const c of shades) { const x = (c.x + t * .011) % (MW + 700) - 350, r = c.r * s; g.drawImage(puff, toX(x) - r * 1.5, toY(c.y) - r * .7, r * 3, r * 1.4); }
    o.points.forEach((p, i) => { if (!p.held) return; const x = toX(P[i][0]), y = toY(P[i][1]), r = 105 * s * (still ? 1 : 1 + .05 * Math.sin(t / 700 + i)), c = g.createRadialGradient(0, 0, 0, 0, 0, r); c.addColorStop(0, "rgba(70,190,250,.62)"); c.addColorStop(.7, "rgba(70,190,250,.22)"); c.addColorStop(1, "rgba(70,190,250,0)"); g.save(); g.translate(x, y); g.scale(1, .62); g.fillStyle = c; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); });
    route(s, t);
    for (const [x, y, r] of o.map.mills || []) { const a = still ? .5 : t / 1500 + x; g.save(); g.translate(toX(x), toY(y)); g.scale(s, s); g.rotate(a); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.fillStyle = "#4d4438"; g.fillRect(-1, 0, 2, r); g.fillStyle = "rgba(255,250,238,.94)"; g.fillRect(1, r * .22, r * .24, r * .74); } g.restore(); }
    pings = pings.filter(p => now - p.t < 1100); for (const p of pings) for (const lag of [0, 190]) { const q = (now - p.t - lag) / 900; if (q < 0 || q > 1) continue; g.beginPath(); g.ellipse(toX(P[p.i][0]), toY(P[p.i][1]), 24 + 110 * q, (24 + 110 * q) * .62, 0, 0, 7); g.lineWidth = 3.4 * (1 - q); g.strokeStyle = p.won ? `rgba(110,210,255,${1 - q})` : `rgba(255,255,255,${1 - q})`; g.stroke(); }
    if (still) return;
    if (kind !== "pharm") { // birds: a flock over the valley, a pair circling the desert
      const n = kind === "path" ? flock : flock.slice(0, 2), q = (t / 26000) % 1; g.strokeStyle = kind === "path" ? "rgba(255,255,255,.95)" : "rgba(48,26,12,.85)"; g.lineWidth = 2; g.lineCap = "round";
      n.forEach((b, i) => { const x = kind === "path" ? -120 + q * (MW + 240) + b.dx : 684 + Math.cos(t / 3600 + i * 3) * 170, y = kind === "path" ? 470 - q * 260 + b.dy : 300 + Math.sin(t / 3600 + i * 3) * 80, f = Math.sin(t / 130 + b.w) * (kind === "path" ? 4 : 1.2), z = kind === "path" ? 7 : 10, X = toX(x), Y = toY(y); g.beginPath(); g.moveTo(X - z, Y - f); g.quadraticCurveTo(X - z * .4, Y - 3, X, Y); g.quadraticCurveTo(X + z * .4, Y - 3, X + z, Y - f); g.stroke(); });
    }
    { const T = (t + 9000) % 24000 / 11000; if (T < 1) { const x = -200 + T * (MW + 400), y = 640 - T * 520, a = Math.atan2(-520, MW + 400), z = Math.max(.6, s * .85); plane(toX(x + 60), toY(y + 95), a, z * .8, true); plane(toX(x), toY(y), a, z, false); } }
    if (kind === "pharm") { g.fillStyle = "rgba(255,255,255,.85)"; for (const b of bits) { const x = ((b.x + t * .000012 * b.s + Math.sin(t / 1400 + b.w) * .006) % 1) * W, y = ((b.y + t * .00005 * b.s) % 1) * H; g.beginPath(); g.arc(x, y, b.r, 0, 7); g.fill(); } }
    else if (kind === "micro") { g.strokeStyle = "rgba(255,240,208,.55)"; g.lineWidth = 1.4; g.beginPath(); for (const b of bits) { const x = ((b.x + t * .00011 * b.s) % 1.1 - .05) * W, y = b.y * H + Math.sin(t / 900 + b.w) * 7; g.moveTo(x, y); g.lineTo(x + 9 * b.s + b.r * 5, y - 1); } g.stroke(); }
    else { g.fillStyle = "rgba(255,255,240,.7)"; for (const b of bits) { const x = ((b.x + t * .00002 * b.s) % 1) * W, y = ((b.y - t * .000008 * b.s + 1) % 1) * H + Math.sin(t / 1100 + b.w) * 9; g.beginPath(); g.arc(x, y, b.r * .7, 0, 7); g.fill(); } }
  }
  function tick(now) {
    raf = 0; if (dead) return;
    if (trip) { const j = trip, q = Math.min(1, (now - j.start) / j.ms), e = ease(q); cam = hold({ x: j.from.x + (j.to.x - j.from.x) * e, y: j.from.y + (j.to.y - j.from.y) * e, z: j.from.z * (j.to.z / j.from.z) ** e * (1 - j.rise * Math.sin(Math.PI * q)) }); if (cam.z < 1) cam = hold({ ...cam, z: 1 }); place(); if (q === 1) { trip = null; world.style.willChange = ""; if (j.done) j.done(); if (dead) return; } }
    else if (now - last < 15) return wake(); // no need for more than 60 pictures a second
    last = now; draw(now); wake();
  }
  function wake() { if (!raf && !dead && shown && !document.hidden && (!still || trip)) raf = requestAnimationFrame(tick); }

  /* ---------- choosing and looking around ---------- */
  const ping = (i, won) => { if (!still) { pings.push({ i, won, t: performance.now() }); wake(); } };
  function select(i, quick) { at = i; if (cam) { fly(over(i), quick ? 0 : 750); ping(i); } }
  let drag = null, moved = false;
  stage.addEventListener("pointerdown", e => { moved = false; if (e.button || !cam) return; drag = { x: e.clientX, y: e.clientY, cam: null, id: e.pointerId }; });
  stage.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.cam) { if (Math.hypot(dx, dy) < 7) return; drag.cam = cam; trip = null; moved = true; stage.classList.add("dragging"); try { stage.setPointerCapture(e.pointerId); } catch (x) {} }
    const s = base * cam.z; cam = hold({ x: drag.cam.x - dx / s, y: drag.cam.y - dy / s, z: cam.z }); place(); if (still) draw(performance.now());
  });
  const drop = () => { drag = null; stage.classList.remove("dragging"); }; stage.addEventListener("pointerup", drop); stage.addEventListener("pointercancel", drop);
  pins.forEach((p, i) => { p.onclick = e => { if (moved && e.detail) return; /* the end of a swipe, not a press */ i === at ? o.open(i) : o.pick(i); }; p.onfocus = () => { if (p.matches(":focus-visible") && cam) { const x = toX(P[i][0]), y = toY(P[i][1]); if (x < 60 || x > W - 60 || y < 30 || y > H - 60) fly(over(i), 400); } }; });

  /* ---------- start ---------- */
  measure(); const size = new ResizeObserver(() => { if (dead) return; const w = W, h = H; measure(); if (!W || !H || !cam || (w === W && h === H)) return; trip = null; cam = over(at); place(); draw(performance.now()); }); size.observe(stage);
  const eye = new IntersectionObserver(es => { shown = es[es.length - 1].isIntersecting; wake(); }); eye.observe(stage); document.addEventListener("visibilitychange", wake);
  return {
    show(svg) { // the drawing has arrived: lift the fog and come down to the lecture
      if (dead) return; world.innerHTML = svg; measure(); stage.classList.add("ready");
      cam = o.from === "far" && !still ? hold({ x: MW / 2, y: MH / 2, z: 1 }) : over(at); place(); draw(performance.now());
      if (o.from === "far") fly(over(at), 1500); wake();
    },
    select, ping,
    dive(i, go) { if (still || !cam) return go(); at = i; veil.classList.add("down"); fly({ x: P[i][0], y: P[i][1], z: Math.max(2.3, close() * 1.7) }, 420, go); },
    stop() { dead = true; cancelAnimationFrame(raf); size.disconnect(); eye.disconnect(); document.removeEventListener("visibilitychange", wake); }
  };
};
