// All artwork is drawn here as SVG. No game assets, no textbook figures.
const line = d => `<path d="${d}"/>`;
const icon = (id, body) => `<symbol id="${id}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</g></symbol>`;

const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="mark" viewBox="0 0 32 32"><path d="M16 1.5 30.5 16 16 30.5 1.5 16z" fill="var(--ember)"/><path d="M5.5 16h5.2l2.3-6 4.4 12 2.6-6h6.5" fill="none" stroke="#12181d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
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

const icon32 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#12181d"/><path d="M16 3 29 16 16 29 3 16z" fill="#ff7a1a"/><path d="M7 16h4.4l2-5.2 3.9 10.4 2.2-5.2H25" fill="none" stroke="#12181d" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* ---------- the landscape on the home page ---------- */
const hedgehog = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="butt"><path d="M-46 0 34-92" stroke-width="11"/><path d="M44 2-30-88" stroke-width="11"/><path d="M-58-34 60-52" stroke-width="10"/></g>`;
const wire = (() => {
  let d = "", b = "";
  for (let i = 0; i <= 44; i++) { const x = i * 38, y = 520 + Math.sin(i * 1.3) * 7 + Math.sin(i * 0.4) * 8; d += (i ? "L" : "M") + x + " " + y.toFixed(1); b += `M${x - 6} ${(y - 7).toFixed(1)}l12 14m0-14l-12 14`; }
  return `<path d="${d}" stroke-width="2.2"/><path d="${b}" stroke-width="2"/>`;
})();
const posts = [70, 392, 730, 1010, 1330, 1580].map((x, i) => `<path d="M${x} ${566 + (i % 2) * 8}l${i % 2 ? 7 : -6}-84" stroke-width="8"/>`).join("");
const hero = `<svg class="hero-svg" viewBox="0 0 1600 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
<linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2831"/><stop offset=".45" stop-color="#3d4b52"/><stop offset=".7" stop-color="#a3603a"/><stop offset=".84" stop-color="#ff8a2b"/></linearGradient>
<radialGradient id="h-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a8"/><stop offset=".22" stop-color="#ffb14d" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
<linearGradient id="h-smoke" x1="0" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="#141b20" stop-opacity=".95"/><stop offset="1" stop-color="#141b20" stop-opacity="0"/></linearGradient>
</defs>
<rect width="1600" height="640" fill="url(#h-sky)"/>
<circle cx="1130" cy="430" r="330" fill="url(#h-sun)"/>
<path d="M1322 420c-30-60 20-96-14-150s34-90 6-140 60-84 130-122l150 0v90c-70 16-116 44-118 92s-46 66-40 118-44 60-52 112z" fill="url(#h-smoke)"/>
<path d="M262 430c-16-40 18-64-4-104s30-66 14-104 40-62 92-92l120-46-22 78c-54 22-78 40-82 78s-36 48-34 88-30 60-34 102z" fill="url(#h-smoke)" opacity=".8"/>
<path d="M0 436l120-42 96 22 130-52 118 40 160-30 126 34 150-46 148 40 132-26 140 36 130-32 150 30V640H0z" fill="#6b4a3a" opacity=".75"/>
<path d="M0 476l150-26 130 18 170-34 160 30 190-22 150 24 200-28 170 26 280-24V640H0z" fill="#36332f"/>
<g fill="#12181d"><path d="M930 470l58-62h118l58 62z"/><path d="M1040 408v-26" stroke="#12181d" stroke-width="5"/><path d="M1042 382h34l-8 9 8 9h-34z" fill="#ff7a1a"/></g>
<path d="M1034 470l12-42 14 42z" fill="#ffb14d"/>
<path d="M0 512c180-22 330 12 520 0s330-22 520 0 380-14 560 2V640H0z" fill="#1a2126"/>
<g stroke="#0c1115" fill="none">${hedgehog(560, 566, 1)}${hedgehog(720, 548, .62)}${hedgehog(1400, 574, 1.15)}${hedgehog(1240, 548, .55)}${posts}${wire}</g>
<path d="M0 566c260-14 420 10 700 2s540-14 900 2V640H0z" fill="#12181d"/>
</svg>`;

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
