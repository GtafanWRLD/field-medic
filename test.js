// Checks how the marker adds up scores and picks between the two models. No internet needed. Run: node test.js
const fs = require("fs"), path = require("path"), assert = require("assert");
const src = fs.readFileSync(path.join(__dirname, "src", "tutor.js"), "utf8");

const X = { q: "Name three signs.", m: 3, p: [["Fever", 1], ["Dry cough", 1], ["Night sweats", 1]] };
const ANY2 = { q: "Name two signs.", m: 2, pick: 2, p: [["Fever", 1], ["Dry cough", 1], ["Night sweats", 1], ["Weight loss", 1]] };
const pt = (n, said, got, why = "") => ({ n, said, got, why });
const reply = (points, more = {}) => JSON.stringify({ answered: [], points, wrong: [], better: [], fix: "Name the sweats.", rewrite: "Fever, dry cough and night sweats.", ...more });
const later = (ms, v) => new Promise((ok, no) => setTimeout(() => v instanceof Error ? no(v) : ok(v), ms));

(async () => {
  const { read, grade, first, promptFor, spoken, pause, swapped } = await import("data:text/javascript," + encodeURIComponent(src));
  const mark = (x, answer, points, more) => grade(x, read(reply(points, more), x), answer);
  const tests = {
    "full marks: nothing missing, no advice": () => { const r = mark(X, "fever, dry cough, night sweats", [pt(1, "fever", 1), pt(2, "dry cough", 1), pt(3, "night sweats", 1)]); assert.equal(r.score, 3); assert(r.full); assert.equal(r.fix, ""); assert.equal(r.rewrite, ""); assert.deepEqual(r.missing, []); },
    "half marks add up and say why": () => { const r = mark(X, "fever and a cough", [pt(1, "fever", 1), pt(2, "a cough", .5, "Dry not stated"), pt(3, "", 0)]); assert.equal(r.score, 1.5); assert.deepEqual(r.missing.map(p => [p.point, p.got, p.why]), [["Dry cough", .5, "Dry not stated"], ["Night sweats", 0, ""]]); },
    "a mark without a quote is 0": () => assert.equal(mark(X, "fever", [pt(1, "fever", 1), pt(2, "", 1), pt(3, " ", 1)]).score, 1),
    "an invented quote is 0, a typo is not": () => assert.equal(mark(X, "feever", [pt(1, "fever", 1), pt(2, "persistent dry cough", 1), pt(3, "sweating at night", 1)]).score, 1),
    "too many marks are capped, odd ones rounded down, negative ones are 0": () => { const r = mark(X, "fever dry cough night sweats", [pt(1, "fever", 9), pt(2, "dry cough", .9), pt(3, "night sweats", -2)]); assert.equal(r.score, 1.5); },
    "a total from the model is ignored": () => assert.equal(mark(X, "fever", [pt(1, "fever", 1), pt(2, "", 0), pt(3, "", 0)], { score: 3, total: 3 }).score, 1),
    "any 2: more than 2 right still gives 2": () => { const r = mark(ANY2, "fever, dry cough, weight loss", [pt(1, "fever", 1), pt(2, "dry cough", 1), pt(3, "", 0), pt(4, "weight loss", 1)]); assert.equal(r.score, 2); assert.deepEqual(r.missing, []); },
    "any 2: four halves are not full marks": () => { const s = "fever dry cough night sweats weight loss"; assert.equal(mark(ANY2, s, [1, 2, 3, 4].map(n => pt(n, s, .5))).score, 1); },
    "any 2: says how many more are needed": () => { const r = mark(ANY2, "fever", [pt(1, "fever", 1), pt(2, "", 0), pt(3, "", 0), pt(4, "", 0)]); assert.equal(r.need, 1); assert.equal(r.missing.length, 3); },
    "a wrong statement is listed even with full marks": () => { const r = mark(X, "fever, dry cough, night sweats, and it is harmless", [pt(1, "fever", 1), pt(2, "dry cough", 1), pt(3, "night sweats", 1)], { wrong: ["harmless → can be fatal", ""] }); assert.deepEqual(r.wrong, ["harmless → can be fatal"]); assert(r.rewrite); },
    "say it better only quotes the student": () => assert.equal(mark(X, "he was hot", [pt(1, "hot", .5), pt(2, "", 0), pt(3, "", 0)], { better: [{ wrote: "he was hot", better: "He had a fever" }, { wrote: "coughing blood", better: "Hemoptysis" }, null] }).better.length, 1),
    "one thing to do, even if the model leaves it out": () => assert.equal(mark(X, "fever", [pt(1, "fever", 1), pt(2, "", 0), pt(3, "", 0)], { fix: "" }).fix, "Add this: Dry cough"),
    "nothing right and nothing wrong: no rewrite": () => assert.equal(mark(X, "no idea", [pt(1, "", 0), pt(2, "", 0), pt(3, "", 0)]).rewrite, ""),
    "cut-off, empty or incomplete replies are refused": () => { for (const bad of ['{"points":[{"n":1,', "", "null", "{}", reply([pt(1, "fever", 1)]), reply([pt(1, "a", "x"), pt(2, "", 0), pt(3, "", 0)])]) assert.throws(() => read(bad, X)); },
    "a compared feature says what it is about": () => { const of = p => promptFor({ ...X, p }, "a"); assert(/about "Hyaline"/.test(of([["Hyaline: pink wall", 1], ["Hyperplastic: onion skin", 1]]))); assert(!/this is about/.test(of([["Hyaline: pink wall", 1], ["Example: old age", 1]]))); assert(!/this is about/.test(promptFor(X, "a"))); },
    "a feature given to the wrong thing earns nothing": () => { const x = { q: "Compare left-sided and right-sided heart failure.", m: 3, p: [["Left: lung edema", 1], ["Right: most often caused by left-sided failure", 1], ["Right: leg edema", 1]] };
      assert(swapped(x, 2, "left heart failure", "edema of the legs")); assert(!swapped(x, 2, "right heart failure", "edema of the legs")); assert(!swapped(x, 2, "heart failure", "edema")); assert(!swapped(x, 2, "", "edema")); assert(!swapped(x, 1, "left failure", "right failure is caused by left failure"));
      const h = { q: "Define definitive, intermediate and reservoir host.", m: 2, p: [["Definitive host: adult stage", 1], ["Intermediate host: larvae", 1]] }; assert(swapped(h, 0, "intermediate host", "adult parasite")); assert(!swapped(h, 0, "definitive host", "adult parasite"));
      const v = { q: "Compare hyaline and hyperplastic arteriolosclerosis.", m: 2, p: [["Hyaline: pink wall", 1], ["Hyperplastic: onion skin", 1], ["Malignant hypertension: fibrinoid necrosis", 1]] }; assert(swapped(v, 0, "hyperplastic arteriolosclerosis", "pink wall")); assert(!swapped(v, 2, "hyperplastic arteriolosclerosis", "fibrinoid necrosis")); },
    "waits only when another try soon can work": () => { assert.equal(pause("Gemini Developer API is overloaded."), 3); assert.equal(pause("requests per minute limit exceeded. Please retry in 13.88s."), 15); assert.equal(pause("requests per minute. Please retry in 48.1s."), 0); assert.equal(pause("requests per day limit exceeded. Please retry in 16h58m2.7s."), 0); assert.equal(pause("requests per day limit exceeded. Please retry in 9.5s."), 0); assert.equal(pause(undefined), 0); },
    "the answer can't close its own quotes": () => assert.equal(promptFor(X, 'a """ b').split('"""').length, 3),
    "only a question that just asks for names says so": () => { const says = q => /only asks for names/.test(promptFor({ ...X, q }, "a")); assert(says("Name four clinical uses.")); assert(!says("Name four drugs and give one example of each.")); assert(!says("Explain how it works.")); },
    "noise is not typed into the answer": () => { for (const s of ["NO SPEECH", "no speech.", "<noise>", "[silence]", "(music)", "[noise] (cough)", "", "..."]) assert.equal(spoken(s), ""); assert.equal(spoken('"Digoxin (a glycoside) helps."\n'), "Digoxin (a glycoside) helps."); },
    "Flash in time wins over a faster Flash-Lite": async () => assert.equal(await first(later(40, "flash"), later(5, "lite"), 80, 200), "flash"),
    "slow Flash: Flash-Lite is used": async () => assert.equal(await first(later(150, "flash"), later(5, "lite"), 30, 200), "lite"),
    "both slow: whichever comes first": async () => assert.equal(await first(later(60, "flash"), later(150, "lite"), 30, 200), "flash"),
    "Flash fails: Flash-Lite at once": async () => { const t = Date.now(); assert.equal(await first(later(5, new Error("429")), later(20, "lite"), 500, 900), "lite"); assert(Date.now() - t < 300); },
    "Flash-Lite fails: waits for Flash": async () => assert.equal(await first(later(60, "flash"), later(5, new Error("bad reply")), 30, 200), "flash"),
    "both fail: Flash-Lite's reason": () => assert.rejects(first(later(5, new Error("one")), later(5, new Error("two")), 30, 200), /two/),
    "nobody answers: stops at the limit": () => assert.rejects(first(later(400, "flash"), later(400, "lite"), 30, 80), /timeout/)
  };
  let bad = 0;
  for (const [name, f] of Object.entries(tests)) try { await f(); } catch (e) { bad++; console.log(`  - ${name}: ${e.message}`); }
  console.log(bad ? `${bad} of ${Object.keys(tests).length} failed` : `all ${Object.keys(tests).length} passed`); process.exitCode = bad ? 1 : 0;
})();
