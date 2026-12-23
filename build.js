// Puts src/ together into docs/ (served by GitHub Pages). Run: node build.js
// site-config.json holds the public Firebase web config and the public reCAPTCHA site key.
// Without it the site still builds and works, only without sign-in and the tutor.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const S = f => path.join(__dirname, "src", f), D = f => path.join(__dirname, "docs", f);
const read = f => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const hash = s => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);

const subjects = require(S("content/subjects.js"));
const load = dir => fs.existsSync(S(dir)) ? fs.readdirSync(S(dir)).filter(f => f.endsWith(".js") && f !== "subjects.js").sort().map(f => require(S(dir + "/" + f))) : [];
const chapters = Object.fromEntries(load("content").map(c => [c.id, c]));
const papers = load("papers");
const ART = require(S("art.js")), MAPS = require(S("maps.js"));

fs.rmSync(D(""), { recursive: true, force: true });
for (const d of ["data", "maps"]) fs.mkdirSync(D(d), { recursive: true });
const files = [];
const out = (name, text) => { fs.writeFileSync(D(name), text); files.push(name); };

/* ---------- maps: one drawing per subject, with a point for every lecture ---------- */
const map = s => {
  const { svg, pts, mills } = MAPS[s.id]; if (pts.length !== s.chapters.length) throw new Error(`the ${s.id} map has ${pts.length} points for ${s.chapters.length} lectures`);
  out(`maps/${s.id}.svg`, svg); return { v: hash(svg), pts, mills };
};

/* ---------- content: one small file per chapter, loaded when it is opened ---------- */
const index = {
  subjects: subjects.map(s => ({
    id: s.id, title: s.title, map: map(s),
    chapters: s.chapters.map((c, i) => {
      const x = chapters[c.id], meta = { id: c.id, title: c.title, short: c.short, slides: c.slides, n: i + 1 };
      if (!x) return meta;
      const full = { ...x, notes: x.notes.map(n => n.fig ? { ...n, fig: ART.figures[n.fig] } : n) };
      const json = JSON.stringify(full), v = hash(json);
      out(`data/${c.id}.json`, json);
      return { ...meta, v, count: { notes: x.notes.length, cards: x.cards.length, quiz: x.quiz.length, drills: x.drills.length, match: x.match.length, exam: x.exam.length } };
    })
  })),
  papers: papers.map(p => {
    const json = JSON.stringify(p), v = hash(json);
    out(`data/${p.id}.json`, json);
    const marks = p.sections.reduce((a, s) => a + s.items.reduce((b, i) => b + (i.m || s.each), 0), 0);
    return { id: p.id, subject: p.subject, kind: p.kind, title: p.title, minutes: p.minutes, from: p.from, marks, v };
  })
};

/* ---------- scripts ---------- */
const cfgFile = path.join(__dirname, "site-config.json");
const cfg = fs.existsSync(cfgFile) ? JSON.parse(read(cfgFile)) : null;
if (cfg) for (const k of ["apiKey", "authDomain", "projectId", "appId"]) if (!cfg.firebase || !cfg.firebase[k]) throw new Error("site-config.json needs firebase." + k);
const fill = (src, slot, val) => { if (!src.includes(slot)) throw new Error("slot missing: " + slot); return src.replace(slot, () => JSON.stringify(val)); };
const app = fill(read(S("app.js")), "/*INDEX*/null", index);
const sync = fill(read(S("sync.js")), "/*FIREBASE_CONFIG*/null", cfg && cfg.firebase);
const TUTOR = !!(cfg && cfg.recaptcha && cfg.tutor); // "tutor": true in site-config.json switches the AI marker and voice typing on
const tutor = fill(fill(read(S("tutor.js")), "/*FIREBASE_CONFIG*/null", TUTOR ? cfg.firebase : null), "/*RECAPTCHA_KEY*/null", TUTOR ? cfg.recaptcha : null);
const css = read(S("style.css")), field = read(S("field.js"));
out("field.js", field); out("app.js", app); out("sync.js", sync); out("tutor.js", tutor); out("style.css", css);
out("icon.svg", ART.icon);
out("site.webmanifest", JSON.stringify({ name: "Field Medic", short_name: "Field Medic", start_url: "./", scope: "./", display: "standalone", background_color: "#0a0e15", theme_color: "#0a0e15", icons: [{ src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }] }));

let html = read(S("index.html"));
for (const [k, v] of Object.entries({ DEFS: ART.defs, V_CSS: hash(css), V_FIELD: hash(field), V_APP: hash(app), V_SYNC: hash(sync), V_TUTOR: hash(tutor) })) html = html.split(`{{${k}}}`).join(v);
if (/\{\{\w+\}\}/.test(html)) throw new Error("unfilled slot in index.html");
out("index.html", html);

/* ---------- offline copy ---------- */
const urls = ["./", `style.css?v=${hash(css)}`, `field.js?v=${hash(field)}`, `app.js?v=${hash(app)}`, `sync.js?v=${hash(sync)}`, `tutor.js?v=${hash(tutor)}`, "icon.svg", "site.webmanifest",
  ...index.subjects.map(s => `maps/${s.id}.svg?v=${s.map.v}`),
  ...index.subjects.flatMap(s => s.chapters.filter(c => c.v).map(c => `data/${c.id}.json?v=${c.v}`)), ...index.papers.map(p => `data/${p.id}.json?v=${p.v}`)];
const sw = read(S("sw.js"));
out("sw.js", fill(fill(sw, "/*VERSION*/null", hash(html + urls.join())), "/*URLS*/null", urls));
fs.writeFileSync(D(".nojekyll"), "");

for (const f of ["field.js", "app.js"]) new Function(read(D(f))); // syntax check of the classic script
console.log(`built docs/: ${files.length} files, ${Object.keys(chapters).length} of ${subjects.reduce((a, s) => a + s.chapters.length, 0)} lectures, ${papers.length} papers, sign-in ${cfg ? "on" : "off"}, tutor ${TUTOR ? "on" : "off"}`);
