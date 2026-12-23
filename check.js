// Checks the content for mistakes the site can't catch by itself, and keeps personal info out. Run: node check.js
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "src"), subjects = require("./src/content/subjects.js");
const list = d => fs.existsSync(path.join(dir, d)) ? fs.readdirSync(path.join(dir, d)).filter(f => f.endsWith(".js") && f !== "subjects.js").map(f => require(path.join(dir, d, f))) : [];
const bad = [], say = (where, what) => bad.push(where + ": " + what);
const slides = {}; subjects.forEach(s => s.chapters.forEach(c => { slides[c.id] = c.slides; }));

const ref = (id, where, s, max) => {
  if (!s) return say(where, "no slide number");
  for (const n of String(s).match(/\d+/g) || []) if (+n < 1 || +n > max) say(where, `slide ${n} doesn't exist (1 to ${max})`);
};
const mcq = (where, x, max) => {
  if (x.o.length !== 4 || new Set(x.o.map(o => o.toLowerCase())).size !== 4) say(where, "needs 4 different options: " + x.q);
  if (!x.why) say(where, "no explanation: " + x.q);
  ref(null, where + " " + x.q.slice(0, 40), x.s, max);
};
const written = (where, x, max) => {
  const sum = x.p.reduce((a, p) => a + p[1], 0);
  if (x.pick ? x.p.length <= x.pick || x.m !== x.p.slice(0, x.pick).reduce((a, p) => a + p[1], 0) : sum !== x.m) say(where, `marks don't add up (${sum} for ${x.m}): ${x.q.slice(0, 50)}`);
  ref(null, where + " " + x.q.slice(0, 40), x.s, max);
};
const tags = (where, html) => {
  const stack = [];
  for (const m of html.matchAll(/<(\/?)([a-z0-9]+)[^>]*?(\/?)>/gi)) {
    if (m[3] || /^(br|hr|img)$/i.test(m[2])) continue;
    if (!m[1]) stack.push(m[2]); else if (stack.pop() !== m[2]) return say(where, "broken HTML near </" + m[2] + ">");
  }
  if (stack.length) say(where, "unclosed <" + stack.pop() + ">");
};

const n = { lectures: 0, notes: 0, cards: 0, quiz: 0, drillItems: 0, match: 0, written: 0, papers: 0 };
for (const c of list("content")) {
  const max = slides[c.id]; if (!max) { say(c.id, "not in subjects.js"); continue; }
  n.lectures++;
  c.notes.forEach(x => { n.notes++; tags(c.id + " / " + x.h, x.b); ref(null, c.id + " / " + x.h, x.s, max); });
  c.cards.forEach(x => { n.cards++; if (!x[0] || !x[1]) say(c.id, "empty card"); ref(null, c.id + " card " + x[0], x[2], max); });
  if (new Set(c.cards.map(x => x[0])).size !== c.cards.length) say(c.id, "two cards with the same front");
  c.quiz.forEach(x => { n.quiz++; mcq(c.id + " quiz", x, max); });
  c.drills.forEach(d => {
    n.drillItems += d.items.length;
    if (d.type === "sort") d.items.forEach(i => { if (!d.options.includes(i[1])) say(c.id + " " + d.title, "answer isn't an option: " + i[0]); });
    if (d.type === "type") d.items.forEach(i => ref(null, c.id + " " + d.title + " " + i[0], i[2], max)); else ref(null, c.id + " " + d.title, d.s, max);
  });
  for (const k of [0, 1]) if (new Set(c.match.map(m => m[k])).size !== c.match.length) say(c.id, "match pairs repeat");
  if (c.match.length % 6) say(c.id, "match pairs should come in sets of 6"); n.match += c.match.length;
  c.exam.forEach(x => { n.written++; written(c.id + " written", x, max); });
}
for (const p of list("papers")) {
  n.papers++;
  if (!["mock", "past"].includes(p.kind)) say(p.id, "kind must be mock or past");
  const sub = subjects.find(s => s.id === p.subject); if (!sub) { say(p.id, "unknown subject " + p.subject); continue; }
  // "12 in lecture 3" points into one lecture, otherwise the paper covers the single lecture named in "from"
  const last = x => { const n = (/ in lecture (\d+)$/.exec(x.s) || /(\d+)(?= slides|$)/.exec(p.from) || [])[1], c = sub.chapters[n - 1]; if (!c) say(p.id, "which lecture is slide " + x.s + "?"); return c ? c.slides : 0; };
  p.sections.forEach(s => s.items.forEach(x => (s.type === "mcq" ? mcq : written)(p.id, { ...x, s: String(x.s).replace(/ in lecture \d+$/, "") }, last(x))));
}

/* nothing personal, no secret keys, no lecture files */
// .private-words is a local list (one per line) that git ignores: names and places that must never be published
const pw = path.join(__dirname, ".private-words"), PRIVATE = fs.existsSync(pw) ? fs.readFileSync(pw, "utf8").split(/\r?\n/).map(w => w.trim().toLowerCase()).filter(Boolean) : [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.name === ".git" || e.name === "node_modules" ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(__dirname)) {
  const rel = path.relative(__dirname, f);
  if (/\.(pdf|pptx?|jpe?g|png|mp4)$/i.test(f)) say(rel, "lecture files and photos don't belong in the public repo");
  const t = fs.readFileSync(f, "utf8");
  for (const m of t.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi) || []) if (!/@(example\.com|users\.noreply\.github\.com)$/i.test(m)) say(rel, "email address: " + m.replace(/^[^@]+/, "***"));
  if (rel !== ".private-words" && PRIVATE.some(w => t.toLowerCase().includes(w))) say(rel, "a private name or place is mentioned");
  if (/-----BEGI[N]|"private_ke[y]"/.test(t)) say(rel, "a private key");
}
console.log(n);
if (bad.length) { console.log("\n" + bad.map(b => "  - " + b).join("\n")); process.exit(1); }
console.log("no problems found");
