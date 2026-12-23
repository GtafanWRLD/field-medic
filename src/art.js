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
<symbol id="s-pharm" viewBox="0 0 120 56"><path d="M2 14h6v10h13v-9h62v5h8v5h27l-1 3H91v5h-8v5H21v-9H8v10H2z" fill="currentColor"/><path d="M31 20v5M39 20v8M47 20v5M55 20v8M63 20v5M71 20v8" stroke="var(--tile)" stroke-width="2"/></symbol>
<symbol id="s-path" viewBox="33 0 120 56"><path d="M52 3l10-3 3 8 3 9-10 4-3-9zM59 22l9-3 2 5-9 3zM71 9c14 3 21 14 18 25-1 5-4 9-8 11h13v7H36v-7h30c9-1 15-6 16-14 1-7-3-13-9-15zM44 31h27v5H44z" fill="currentColor"/></symbol>
<symbol id="s-micro" viewBox="33 0 120 56"><g stroke="currentColor" stroke-width="3.5"><path d="M60 3v50M35 28h50M42.3 10.3l35.4 35.4M77.7 10.3 42.3 45.7M50.5 5l19 46M69.5 5l-19 46M37 18.5l46 19M83 18.5l-46 19"/></g><circle cx="60" cy="28" r="17" fill="currentColor"/><g fill="var(--tile)"><circle cx="54" cy="23" r="3.5"/><circle cx="66" cy="25" r="2.5"/><circle cx="61" cy="35" r="4"/></g></symbol>
</defs></svg>`;

const icon32 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0a0e15"/><path d="M6 5h20v18h-6.5L16 27.5 12.5 23H6z" fill="#fff"/><path d="M8.5 14.2h3.7l1.7-4.7 3.6 9.4 1.9-4.7h4.1" fill="none" stroke="#0a0e15" stroke-width="2.2"/></svg>`;

/* ---------- the map on the home page ---------- */
const hero = require("./map.js");

/* ---------- diagrams used in the notes ---------- */
const figures = {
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

module.exports = { defs, icon: icon32, hero, figures };
