// All artwork is drawn here as SVG. No game assets, no textbook figures.
const line = d => `<path d="${d}"/>`;
const icon = (id, body) => `<symbol id="${id}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</g></symbol>`;

const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="mark" viewBox="0 0 32 32"><path d="M3 2h26v23H20.5L16 30.5 11.5 25H3z" fill="#fff"/><path d="M6.5 14h4.6l2.2-6 4.6 12 2.5-6h5.1" fill="none" stroke="#0a0e15" stroke-width="2.6"/></symbol>
${icon("i-sun", `<circle cx="12" cy="12" r="4.2"/>${line("M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7")}`)}
${icon("i-moon", line("M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"))}
${icon("i-user", `<circle cx="12" cy="8.2" r="3.8"/>${line("M4.6 20c1.2-3.9 4-5.8 7.4-5.8s6.2 1.9 7.4 5.8")}`)}
${icon("i-x", line("M6 6l12 12M18 6 6 18"))}
${icon("i-check", line("M4.5 12.8 9.6 18 19.5 7"))}
${icon("i-mic", `<rect x="9" y="3" width="6" height="11" rx="3"/>${line("M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3")}`)}
${icon("i-scan", line("M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7.5 12h2.2l1.6-3.4 2.4 6.8 1.5-3.4h1.8"))}
${icon("i-clock", `<circle cx="12" cy="12" r="8.5"/>${line("M12 7.2V12l3.2 2.2")}`)}
${icon("i-eye", `${line("M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z")}<circle cx="12" cy="12" r="2.8"/>`)}
${icon("i-back", line("M14.5 5 7.5 12l7 7"))}
</defs></svg>`;

const icon32 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0a0e15"/><path d="M6 5h20v18h-6.5L16 27.5 12.5 23H6z" fill="#fff"/><path d="M8.5 14.2h3.7l1.7-4.7 3.6 9.4 1.9-4.7h4.1" fill="none" stroke="#0a0e15" stroke-width="2.2"/></svg>`;

/* ---------- the map on the home page ---------- */
const hero = require("./map.js");

/* ---------- diagrams used in the notes ---------- */
// A life cycle as one loop: down the right side in the human, back up the left side in the insect.
const cycle = (label, insect, human, bite, meal) => {
  const top = 92, h = 52, gap = 28, n = Math.max(insect.steps.length, human.steps.length), end = top + n * h + (n - 1) * gap;
  const y = (i, k) => k === 1 ? top : top + i * (end - top - h) / (k - 1);
  const col = (x, c, tone) => `<text x="${x + 82}" y="20" text-anchor="middle" font-weight="700" fill="${tone}">${c.name}</text><text x="${x + 82}" y="40" text-anchor="middle" font-size="14.5" opacity=".8">${c.role}</text>` + c.steps.map(([a, b], i, all) => `<g transform="translate(${x} ${y(i, all.length)})"><rect width="164" height="${h}" rx="6" fill="none" stroke="${tone}" stroke-width="2"/><text x="82" y="${b ? 22 : 32}" text-anchor="middle" font-weight="700">${a}</text>${b ? `<text x="82" y="41" text-anchor="middle" font-size="14.5" opacity=".85">${b}</text>` : ""}</g>`).join("");
  const down = human.steps.slice(1).map((_, i) => `M294 ${y(i, human.steps.length) + h + 3}V${y(i + 1, human.steps.length) - 4}m-6-7 6 7 6-7`).join(""), up = insect.steps.slice(1).map((_, i) => `M86 ${y(i + 1, insect.steps.length) - 3}V${y(i, insect.steps.length) + h + 4}m-6 7 6-7 6 7`).join("");
  return `<figure class="fig slim"><svg viewBox="0 0 380 ${end + 34}" role="img" aria-label="${label}"><g font-family="inherit" font-size="16.5" fill="currentColor">
${col(4, insect, "var(--ember)")}${col(212, human, "var(--sky)")}
<text x="190" y="74" text-anchor="middle" font-size="15.5" font-weight="700">${bite}</text><text x="190" y="${end + 26}" text-anchor="middle" font-size="15.5" font-weight="700">${meal}</text>
<path d="M172 ${top + h / 2}h34m-7-6 7 6-7 6M208 ${end - h / 2}h-34m7-6-7 6 7 6${down}${up}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</g></svg></figure>`;
};
const figures = {
  malaria: cycle("Life cycle of Plasmodium. The mosquito bite brings sporozoites to the liver, merozoites infect red cells, some become gametocytes, the mosquito takes them up, they mate in its gut and new sporozoites reach the salivary glands.",
    { name: "Female Anopheles", role: "definitive host", steps: [["Salivary glands", "after 10 to 18 days"], ["Oocyst"], ["Ookinete"], ["Mating in the gut"]] },
    { name: "Human", role: "intermediate host", steps: [["Liver cell", "hypnozoites sleep here"], ["Merozoites", "leave the liver"], ["Red cells burst", "again and again"], ["Gametocytes"]] },
    "Bite: sporozoites go in", "Next bite: gametocytes go out"),
  leishmania: cycle("Life cycle of Leishmania. The sandfly injects promastigotes, macrophages take them up, they become amastigotes and multiply, the sandfly takes up infected macrophages and they become promastigotes again in its gut.",
    { name: "Sandfly", role: "vector", steps: [["Proboscis", "ready to infect"], ["Promastigotes", "divide in the gut"]] },
    { name: "Human", role: "or animal host", steps: [["Macrophage", "takes them up"], ["Amastigotes", "diagnostic form"], ["Multiply", "infect other cells"]] },
    "Bite: promastigotes go in", "Next bite: infected macrophages go out"),
  digoxin: `<figure class="fig"><svg viewBox="0 0 680 372" role="img" aria-label="Heart muscle cell. Digoxin blocks the sodium pump, sodium rises inside, the exchanger removes less calcium, and the sarcoplasmic reticulum releases more calcium.">
<g font-family="inherit" font-size="17" fill="currentColor">
<rect x="70" y="84" width="540" height="240" rx="26" fill="none" stroke="currentColor" stroke-width="3" opacity=".55"/>
<text x="92" y="312" opacity=".75">Inside the heart muscle cell</text>
<text x="92" y="60" opacity=".75">Outside</text>
<g transform="translate(200 84)"><path d="M0-34 34 0 0 34-34 0z" fill="var(--ember)"/><path d="M-13-13 13 13M13-13-13 13" stroke="#12181d" stroke-width="5" stroke-linecap="round"/></g>
<text x="200" y="24" text-anchor="middle" font-weight="700">1. Digoxin blocks the pump</text>
<text x="200" y="146" text-anchor="middle">Na<tspan dy="-6" font-size="12">+</tspan><tspan dy="6">/K</tspan><tspan dy="-6" font-size="12">+</tspan><tspan dy="6"> ATPase</tspan></text>
<g fill="var(--sky)" font-weight="700"><text x="138" y="192">2. Na<tspan dy="-6" font-size="12">+</tspan><tspan dy="6"> rises</tspan></text><circle cx="150" cy="216" r="7"/><circle cx="176" cy="226" r="7"/><circle cx="203" cy="214" r="7"/><circle cx="229" cy="227" r="7"/></g>
<g transform="translate(470 84)"><rect x="-36" y="-26" width="72" height="52" rx="8" fill="var(--sheet)" stroke="currentColor" stroke-width="3"/><path d="M-14 14v-28m-6 7 6-7 6 7" fill="none" stroke="var(--ember)" stroke-width="3.4" stroke-dasharray="5 5"/><path d="M14-14v28m-6-7 6 7 6-7" fill="none" stroke="var(--sky)" stroke-width="3.4"/></g>
<text x="470" y="24" text-anchor="middle" font-weight="700">3. Less Ca<tspan dy="-6" font-size="12">2+</tspan><tspan dy="6"> leaves</tspan></text>
<text x="470" y="146" text-anchor="middle">NCX: 1 Ca<tspan dy="-6" font-size="12">2+</tspan><tspan dy="6"> out, 3 Na</tspan><tspan dy="-6" font-size="12">+</tspan><tspan dy="6"> in</tspan></text>
<path d="M300 220h70m-12-9 12 9-12 9" fill="none" stroke="currentColor" stroke-width="2.5"/>
<rect x="392" y="180" width="180" height="84" rx="20" fill="none" stroke="var(--ember)" stroke-width="3"/>
<text x="482" y="172" text-anchor="middle" font-weight="700">4. SR stores more Ca<tspan dy="-6" font-size="12">2+</tspan></text>
<g fill="var(--ember)"><circle cx="424" cy="212" r="7"/><circle cx="452" cy="234" r="7"/><circle cx="480" cy="210" r="7"/><circle cx="508" cy="236" r="7"/><circle cx="538" cy="214" r="7"/><circle cx="426" cy="242" r="7"/></g>
<text x="482" y="296" text-anchor="middle" font-weight="700">5. Stronger contraction</text>
<text x="340" y="356" text-anchor="middle" opacity=".75">SR: sarcoplasmic reticulum. NCX: sodium-calcium exchanger.</text>
</g></svg></figure>`
};

/* ---------- icons: solid side views with thin cut-out lines ---------- */
// "cut" is really removed from the shape, so an icon works on dark and on white tiles
const solid = (id, shape, cut) => `<symbol id="i-${id}" viewBox="0 0 24 24"><mask id="k-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><g fill="none" stroke="#000" stroke-width="1.1">${cut}</g></mask><g fill="currentColor" mask="url(#k-${id})">${shape}</g></symbol>`;
const icons = [
  // field notebook with rings and a strap
  solid("notes", line("M5 1.5h15.5v21H5zM2.5 4.2H6v2H2.5zM2.5 8.7H6v2H2.5zM2.5 13.2H6v2H2.5zM2.5 17.7H6v2H2.5z"), line("M7.3 1v22M17.6 1v22M9.5 6.5h6M9.5 9.5h6M9.5 12.5h4")),
  // a stack of cards
  solid("cards", line("M8.6 1.2 22 4.8l-3.7 13.8-1.8-.5V5.5H7.6z") + line("M2 7h13v15.8H2z"), line("M4.5 11.5h8M4.5 14.5h8M4.5 17.5h5")),
  // clipboard with ticked lines
  solid("quiz", line("M3.5 3.5h17v19.3h-17zM9 .8h6v2H9z"), line("M7.5 3v3.2h9V3M6.3 11l1.5 1.6 2.5-3M6.3 17l1.5 1.6 2.5-3M12.5 11.5h5.5M12.5 17.5h5.5")),
  // dumbbell
  solid("drills", line("M.5 9.5h2v5h-2zM2.8 6.5h3.4v11H2.8zM6.5 4.5h3v15h-3zM9.5 10.5h5v3h-5zM14.5 4.5h3v15h-3zM17.8 6.5h3.4v11h-3.4zM21.5 9.5h2v5h-2z"), line("M8 4v16M16 4v16")),
  // jigsaw piece
  solid("match", line("M2 7.2h5.2a3 3 0 1 1 5.3 0H18v5a3 3 0 1 1 0 5.3v5.3h-5.8a3 3 0 1 0-4.7 0H2v-5.3a3 3 0 1 0 0-5z"), ""),
  // fountain pen and a written line
  solid("written", line("M17.3 1.2l5.5 5.5-3 3-5.5-5.5zM13.4 5.1l5.5 5.5-7.3 7.3-7.8 2.7-.4-.4 2.7-7.8zM3 21.5h18V23H3z"), line("M3.5 20.5l6.7-6.7M11 9.3l3.7 3.7")),
  // stopwatch, for timed exams
  solid("exam", `<circle cx="12" cy="13.8" r="9.2"/>${line("M9 .6h6v2.2H9zM10.9 2.5h2.2V5h-2.2zM18.7 3.7l2.6 2.6-1.6 1.6-2.6-2.6z")}`, `<circle cx="12" cy="13.8" r="6.7"/>${line("M12 13.8V9.3M12 13.8l3 1.8")}`),
  // syringe, microscope, virus: the three subjects
  solid("pharm", `<g transform="rotate(-42 12 12)">${line("M-3.2 7.4h1.7v3.7h4V7h12.5v2h2.2v2.2H27.5v1.6H17.2V15H15v2H2.5v-4.1h-4v3.7h-1.7z")}</g>`, `<g transform="rotate(-42 12 12)">${line("M5 6.5v3.3M7.5 6.5v4.6M10 6.5v3.3M12.5 6.5v4.6M15 6.5v11")}</g>`),
  solid("path", line("M9.2 1.5l3.6-1 3.6 11.7-3.6 1.1zM12.8 14.8l3.4-1 .6 1.9-3.4 1zM15 3.7c5 1 7.7 5 7.5 9.3-.2 3-1.5 5-3.3 6.5h2.3V23H4v-3.5h10.5c3-1 4.8-3.5 4.8-6.7 0-2.6-1.3-4.6-3.4-5.7zM5 16.5h9v1.7H5z"), line("M9.8 4.3l4.2-1.2M3.5 21.2H22")),
  solid("micro", `<circle cx="12" cy="12" r="6.8"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, c = Math.cos(a), s = Math.sin(a), f = v => v.toFixed(1); return `<circle cx="${f(12 + c * 10.2)}" cy="${f(12 + s * 10.2)}" r="1.4"/><path d="M${f(12 + c * 6)} ${f(12 + s * 6)}L${f(12 + c * 10)} ${f(12 + s * 10)}" stroke="currentColor" stroke-width="1.2"/>`; }).join("")}`, `<circle cx="9.8" cy="10" r="1.7"/><circle cx="14.5" cy="11" r="1"/><circle cx="12.3" cy="15" r="1.5"/>`)
].join("");
let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const scene = (id, body) => `<symbol id="s-${id}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="url(#p-sky)"/>${body}<rect width="400" height="260" fill="url(#p-heat)"/><path d="${Array.from({ length: 16 }, () => `M${250 + rnd() * 150 | 0} ${20 + rnd() * 220 | 0}l${2 + rnd() * 5 | 0}-2`).join("")}" stroke="#ffd2a0" stroke-width="1.5" stroke-linecap="round"/></symbol>`;
// bottles and an ampoule on a field table, lit from the left
const bottle = (x, w, h, neck) => { const y = 214 - h, n = w * .28; return `<path d="M${x} 214V${y + 16}q0-12 ${w / 2 - n}-15v-${neck}h${n * 2}v${neck}q${w / 2 - n} 3 ${w / 2 - n} 15V214z" fill="url(#p-glass)"/><path d="M${x + w / 2 - n - 4} ${y - neck}h${n * 2 + 8}v-13h-${n * 2 + 8}z" fill="#dff1fb"/><path d="M${x} ${y + h * .42}h${w}v${h * .34}h-${w}z" fill="#eef8fd"/><path d="M${x + 7} ${y + h * .52}h${w * .62}m-${w * .62} 9h${w * .4}" stroke="#2f6d9f" stroke-width="3"/><path d="M${x + 5} ${y + 22}V208" stroke="#e8f7ff" stroke-width="3" opacity=".8"/>`; };
const pharm = scene("pharm", `<path d="M0 214h400v46H0z" fill="#0c2136"/><path d="M0 214h400" stroke="#8fd0f2" stroke-width="2"/>${bottle(62, 72, 128, 16)}${bottle(150, 56, 92, 12)}${bottle(300, 62, 110, 14)}<g transform="translate(222 208)rotate(-58)"><path d="M0-9h84v18H0zM84-4h12v8H84z" fill="url(#p-glass)"/><path d="M34-9h46v18H34z" fill="#ff9a5e" opacity=".85"/><path d="M96 0h46" stroke="#dff1fb" stroke-width="2.5"/><path d="M-22-13v26M-20 0H0M0-14v28" stroke="#dff1fb" stroke-width="5"/><path d="M14-9v8M26-9v8M38-9v8M50-9v8M62-9v8" stroke="#0c2136" stroke-width="2"/></g>`);
// a tree of blood vessels
const twig = (x, y, a, l, w, out) => { if (w < .9) return out; const bend = (rnd() - .5) * .5, x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; out.push([w, `M${x | 0} ${y | 0}Q${x + Math.cos(a + bend) * l * .6 | 0} ${y + Math.sin(a + bend) * l * .6 | 0} ${x2 | 0} ${y2 | 0}`]); twig(x2, y2, a - .28 - rnd() * .35, l * .8, w * .7, out); twig(x2, y2, a + .25 + rnd() * .4, l * .78, w * .66, out); return out; };
const vessels = (x, y, a, w, c) => { const by = {}; twig(x, y, a, 62, w, []).forEach(([k, d]) => { const s = k.toFixed(1); by[s] = (by[s] || "") + d; }); return `<g fill="none" stroke="${c}" stroke-linecap="round">${Object.entries(by).map(([k, d]) => `<path d="${d}" stroke-width="${k}"/>`).join("")}</g>`; };
const path = scene("path", `<circle cx="200" cy="130" r="170" fill="url(#p-lens)"/>${vessels(-10, 190, -.35, 15, "#a9dcf5")}${vessels(410, 215, -2.75, 15, "#ff7a55")}`);
// a virus as big as a planet
const spikes = Array.from({ length: 30 }, (_, i) => { const a = Math.PI * (1.04 + .92 * i / 29), c = Math.cos(a), s = Math.sin(a), k = i % 2 ? 24 : 15; return `<path d="M${200 + c * 214 | 0} ${330 + s * 214 | 0}l${c * k | 0} ${s * k | 0}" stroke-width="4"/><circle cx="${200 + c * (219 + k) | 0}" cy="${330 + s * (219 + k) | 0}" r="${i % 2 ? 6 : 4.5}"/>`; }).join("");
const micro = scene("micro", `<g stroke="#a9dcf5" fill="#a9dcf5">${spikes}</g><circle cx="200" cy="330" r="216" fill="url(#p-globe)" stroke="#c9ecfb" stroke-width="2.5"/>${Array.from({ length: 26 }, () => { const a = Math.PI * (1.1 + rnd() * .8), d = 60 + rnd() * 138; return `<circle cx="${200 + Math.cos(a) * d | 0}" cy="${330 + Math.sin(a) * d | 0}" r="${3 + rnd() * 8 | 0}" fill="${rnd() < .3 ? "#ff7a45" : "#6db7dd"}" opacity="${(.25 + rnd() * .5).toFixed(2)}"/>`; }).join("")}`);
const paint = `<linearGradient id="p-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fb4e2"/><stop offset=".55" stop-color="#235b8d"/><stop offset="1" stop-color="#11243f"/></linearGradient><radialGradient id="p-heat" cx="1.05" cy=".45" r=".75"><stop offset="0" stop-color="#ff5326" stop-opacity=".75"/><stop offset="1" stop-color="#ff5326" stop-opacity="0"/></radialGradient><linearGradient id="p-glass" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#bfe6f8" stop-opacity=".95"/><stop offset=".5" stop-color="#5a9cc6" stop-opacity=".85"/><stop offset="1" stop-color="#c2593c" stop-opacity=".9"/></linearGradient><radialGradient id="p-lens"><stop offset="0" stop-color="#8fd3f5" stop-opacity=".75"/><stop offset="1" stop-color="#8fd3f5" stop-opacity="0"/></radialGradient><radialGradient id="p-globe" cx=".3" cy=".1" r=".95"><stop offset="0" stop-color="#8ed4f5"/><stop offset=".25" stop-color="#2a6ea3"/><stop offset="1" stop-color="#0a1930"/></radialGradient>`;
const allDefs = defs.replace("</defs></svg>", () => paint + icons + pharm + path + micro + "</defs></svg>");

module.exports = { defs: allDefs, icon: icon32, hero, figures };
