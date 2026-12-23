// Pharmacology 14: Diuretics and fluid-electrolyte therapy. Everything here comes from the 48 slides in the file.
// Slide refs are page numbers in the file. Slides printed 29 and 50 are missing, so from page 29 on
// the printed number is one higher than the page number.
module.exports = {
  id: "diuretics",
  notes: [
    {
      h: "The big picture", s: "5, 6", b: `
<p>Learn the nephron first. If you know which transporter sits where, you can work out what each diuretic does.</p>
<div class="tbl"><table>
<thead><tr><th>Part of the nephron</th><th>Transporter</th><th>Drugs</th></tr></thead>
<tbody>
<tr><td>Proximal tubule</td><td>NHE3, carbonic anhydrase</td><td>Acetazolamide</td></tr>
<tr><td>Proximal tubule</td><td>SGLT2</td><td>SGLT2 inhibitors</td></tr>
<tr><td>Thick ascending limb</td><td>NKCC2</td><td>Furosemide, bumetanide, torsemide</td></tr>
<tr><td>Distal tubule</td><td>NCC</td><td>Hydrochlorothiazide, chlorthalidone, indapamide</td></tr>
<tr><td>Collecting duct</td><td>ENaC</td><td>Amiloride, triamterene; spironolactone, eplerenone through aldosterone</td></tr>
<tr><td>Collecting duct</td><td>Aquaporin-2 (vasopressin)</td><td>Tolvaptan</td></tr>
</tbody></table></div>
<p><b>Slide note:</b> Slides printed 29 and 50 are missing from the file, and nothing in the other lectures replaces them. Slide 29 stood between drug interactions and fluid assessment, so its topic is unclear. Slide 50 came after the last case, so it was probably the key takeaways. The numbers on this site are PDF pages: from page 29 on, the printed number is one higher.</p>`
    },
    {
      h: "Body water and the kidney", s: "3, 4", b: `
<ul>
<li>About <b>two thirds</b> of body water is inside the cells.</li>
<li>The fluid outside the cells is plasma plus interstitial fluid.</li>
<li>The glomerulus filters, and the tubules decide what really leaves the body.</li>
<li>The renin-angiotensin-aldosterone system and vasopressin control sodium and water.</li>
</ul>`
    },
    {
      h: "Acetazolamide and mannitol", s: "7 to 11", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Acetazolamide</th><th>Mannitol</th></tr></thead>
<tbody>
<tr><td>How</td><td>Blocks carbonic anhydrase, so bicarbonate and sodium leave</td><td>Filtered but hardly reabsorbed. It holds water in the tubule</td></tr>
<tr><td>Result</td><td><b>Alkaline urine</b>, hyperchloremic metabolic <b>acidosis</b></td><td>More water out. At first the extracellular volume <b>expands</b></td></tr>
<tr><td>Used for</td><td>Glaucoma, mountain sickness, some metabolic alkalosis, add-on in some acute heart failure</td><td>Selected cases of high intracranial pressure</td></tr>
<tr><td>Watch for</td><td>Tingling, low K, <b>kidney stones</b>. Avoid in severe liver disease</td><td>Can worsen <b>pulmonary edema</b>. Watch osmolality, kidneys, volume</td></tr>
</tbody></table></div>`
    },
    {
      h: "Loop diuretics", s: "12 to 16", b: `
<p><b>Furosemide, bumetanide, torsemide</b> block NKCC2 and weaken the concentration gradient of the medulla. Sodium, potassium, <b>calcium</b> and magnesium leave with the urine.</p>
<ul>
<li>They must be secreted into the tubule to work.</li>
<li>Furosemide is absorbed unevenly by mouth. Torsemide is more predictable.</li>
<li><b>Used for</b>: pulmonary edema, heart failure, kidney edema, and some hypercalcemia after hydration.</li>
<li><b>Adverse effects</b>: low K, low Mg, metabolic <b>alkalosis</b>, low volume, hypotension, <b>ototoxicity</b>.</li>
</ul>
<h4>When they stop working</h4>
<p>Less drug reaches the kidney, or the distal nephron adapts. Check adherence, salt intake and other drugs. Adding a second diuretic further down the nephron needs close monitoring.</p>`
    },
    {
      h: "Thiazides", s: "17 to 20", b: `
<p><b>Hydrochlorothiazide</b> blocks NCC. <b>Chlorthalidone and indapamide</b> act longer.</p>
<ul>
<li>More sodium and chloride in the urine, but <b>less calcium</b>.</li>
<li><b>Used for</b>: hypertension, mild edema, prevention of <b>calcium stones</b>, and nephrogenic diabetes insipidus in selected settings.</li>
<li><b>Adverse effects</b>: low Na, low K, high uric acid, possible glucose intolerance, <b>high calcium</b>.</li>
</ul>
<p class="key">Calcium: loops lose it, thiazides keep it.</p>`
    },
    {
      h: "Potassium-sparing drugs", s: "21 to 24", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Aldosterone blockers</th><th>ENaC blockers</th></tr></thead>
<tbody>
<tr><td>Drugs</td><td>Spironolactone, eplerenone</td><td>Amiloride, triamterene</td></tr>
<tr><td>Action</td><td>Less aldosterone signal, so less sodium taken up and less K<sup>+</sup> and H<sup>+</sup> secreted</td><td>Block the sodium channel directly</td></tr>
<tr><td>Special uses</td><td>Selected HFrEF. Spironolactone: primary aldosteronism, ascites in cirrhosis</td><td>Amiloride: <b>lithium-induced</b> nephrogenic diabetes insipidus</td></tr>
</tbody></table></div>
<p class="key">Main danger: hyperkalemia, above all with ACE inhibitors, ARBs or potassium supplements. Check potassium and creatinine after starting or changing the dose.</p>`
    },
    {
      h: "Tolvaptan and SGLT2 inhibitors", s: "25, 26", b: `
<ul>
<li><b>Tolvaptan</b> blocks V2 receptors. Water leaves without salt (<b>aquaresis</b>). For some euvolemic or hypervolemic hyponatremia. Don't correct sodium too fast, and mind the liver.</li>
<li><b>SGLT2 inhibitors</b> cut glucose and sodium uptake in the proximal tubule. The diuresis is mild, but they protect heart and kidney beyond that. Watch volume and <b>ketoacidosis</b>.</li>
</ul>`
    },
    {
      h: "Compare at a glance", s: "7, 12, 17, 20, 24, 27, 42", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Blood K</th><th>Urine Ca</th><th>Acid-base</th></tr></thead>
<tbody>
<tr><td>Acetazolamide</td><td>Down</td><td></td><td>Acidosis</td></tr>
<tr><td>Loop</td><td>Down</td><td><b>Up</b></td><td>Alkalosis</td></tr>
<tr><td>Thiazide</td><td>Down</td><td><b>Down</b></td><td>Alkalosis</td></tr>
<tr><td>Potassium-sparing</td><td><b>Up</b></td><td></td><td></td></tr>
</tbody></table></div>
<h4>Interactions</h4>
<ul>
<li><b>NSAIDs</b> weaken diuretics.</li>
<li>Thiazides and other diuretics raise the risk of <b>lithium</b> toxicity.</li>
<li>Low potassium makes <b>digoxin</b> toxicity more likely.</li>
</ul>`
    },
    {
      h: "Giving fluids", s: "29 to 33", b: `
<p>First decide what the fluid is for: <b>resuscitation, maintenance or replacement</b>. Look at perfusion, congestion and losses.</p>
<div class="tbl"><table>
<thead><tr><th>Fluid</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>Isotonic saline</td><td>154 mmol/L sodium and 154 mmol/L chloride</td></tr>
<tr><td>Balanced crystalloid</td><td>Less chloride, plus buffer anions</td></tr>
<tr><td>Dextrose 5%</td><td>Becomes free water after the glucose is used. <b>Not for shock</b></td></tr>
<tr><td>Hypotonic fluids</td><td>Can make hyponatremia worse</td></tr>
</tbody></table></div>
<ul>
<li>Resuscitation: isotonic crystalloid, and check perfusion after <b>each bolus</b>. Be careful in heart or kidney failure.</li>
<li>Maintenance: work it out for each patient and review it at least <b>daily</b> in hospital.</li>
</ul>`
    },
    {
      h: "Sodium problems", s: "34 to 36", b: `
<h4>Hyponatremia</h4>
<ol>
<li>Confirm the tonicity and rule out a shift from high glucose.</li>
<li>Check urine osmolality and urine sodium.</li>
<li>Decide: hypovolemic, euvolemic or hypervolemic.</li>
</ol>
<p>Severe neurologic symptoms need urgent, monitored <b>hypertonic saline</b>. Treat the cause. <b>Don't correct too fast</b>, above all in chronic cases.</p>
<h4>Hypernatremia</h4>
<p>Usually too little water. If there is hypovolemic shock, restore the circulation first. Then replace free water and measure sodium again and again.</p>`
    },
    {
      h: "Potassium, magnesium, calcium, phosphate", s: "37 to 41", b: `
<h4>Hypokalemia</h4>
<p>Often from diuretics or gut losses. Check ECG <b>and magnesium</b>. Replace by mouth if possible. IV only with a protocol and monitoring.</p>
<h4>Hyperkalemia</h4>
<ol>
<li><b>IV calcium</b> protects the heart when indicated.</li>
<li><b>Insulin with glucose</b> moves potassium into cells.</li>
<li>Binders, diuresis or dialysis <b>remove</b> it.</li>
</ol>
<p>Confirm the result, but don't delay emergency treatment.</p>
<h4>The others</h4>
<ul>
<li><b>Low magnesium</b> (loops, thiazides) keeps potassium low and can lead to torsades.</li>
<li><b>Severe low calcium</b> with symptoms may need IV calcium. High calcium: fluids and antiresorptive drugs, depending on the cause.</li>
<li><b>Low phosphate</b> comes with refeeding and insulin. Severe cases weaken the <b>breathing muscles</b>.</li>
</ul>`
    },
    {
      h: "Diuretics in heart, liver and kidney disease", s: "43 to 45", b: `
<ul>
<li><b>Heart failure</b>: loop diuretics relieve congestion and symptoms. That isn't the same as disease-modifying treatment.</li>
<li><b>Cirrhosis with ascites</b>: an aldosterone blocker is the center, a loop diuretic can be added. Tense ascites may need paracentesis.</li>
<li><b>Kidney disease</b>: loops often still work at the right dose. Diuretics don't reverse acute kidney injury. Dialysis if complications don't respond.</li>
</ul>`
    },
    {
      h: "The three cases from the slides", s: "46 to 48", b: `
<ol>
<li><b>Heart failure with low oxygen and congestion.</b> Check pressure and perfusion at once. An IV loop diuretic may be right. Watch the response and electrolytes.</li>
<li><b>Older patient confused after starting a thiazide.</b> Think hyponatremia. Stop the drug, check tonicity and severity. Severe symptoms need urgent monitored treatment. Don't overcorrect.</li>
<li><b>High potassium on spironolactone plus an ACE inhibitor.</b> ECG first, judge the urgency, hold the drugs that contribute, treat the potassium, check the kidneys and plan monitoring.</li>
</ol>`
    }
  ],
  cards: [
    ["Share of body water inside the cells", "About two thirds.", "3"],
    ["Transporter in the thick ascending limb", "NKCC2.", "5"],
    ["Transporter in the distal tubule", "NCC.", "5"],
    ["Two targets in the collecting duct", "ENaC and aquaporin-2.", "5"],
    ["Acetazolamide: effect on urine and blood pH", "Alkaline urine, metabolic acidosis in blood.", "7"],
    ["Three uses of acetazolamide", "Glaucoma, acute mountain sickness, selected metabolic alkalosis.", "8"],
    ["Acetazolamide: three adverse effects", "Paresthesia, hypokalemia, kidney stones.", "9"],
    ["Why can mannitol worsen pulmonary edema?", "It expands the extracellular volume at first.", "10, 11"],
    ["Mannitol: main use on the slides", "Selected cases of raised intracranial pressure.", "11"],
    ["Three loop diuretics", "Furosemide, bumetanide, torsemide.", "12"],
    ["Which loop diuretic has more predictable oral absorption?", "Torsemide.", "13"],
    ["Loop diuretics: acid-base effect", "Metabolic alkalosis.", "15"],
    ["Loop diuretics and hearing", "Ototoxicity, more likely at high doses or with other ototoxic drugs.", "15"],
    ["Thiazides and urinary calcium", "They reduce it. That helps against calcium stones.", "17, 19"],
    ["Loops and urinary calcium", "They increase it.", "27"],
    ["Which diuretic can cause hypercalcemia?", "Thiazides.", "20"],
    ["Spironolactone: two uses outside heart failure", "Primary aldosteronism and ascites in cirrhosis.", "22"],
    ["Amiloride: special use", "Lithium-induced nephrogenic diabetes insipidus.", "23"],
    ["Main danger of potassium-sparing drugs", "Hyperkalemia.", "24"],
    ["Tolvaptan: target and effect", "V2 receptor. Water leaves without salt (aquaresis).", "25"],
    ["SGLT2 inhibitors: two things to monitor", "Volume status and ketoacidosis.", "26"],
    ["Three diuretic interactions", "NSAIDs weaken them, lithium toxicity rises, low potassium favors digoxin toxicity.", "28"],
    ["Sodium and chloride in isotonic saline", "154 mmol/L each.", "30"],
    ["Why is dextrose 5% wrong for shock?", "It turns into free water once the glucose is used.", "31"],
    ["Hyponatremia with severe neurologic symptoms", "Urgent monitored hypertonic saline.", "35"],
    ["What must you avoid when correcting hyponatremia?", "Correcting too fast, above all in chronic or high-risk cases.", "35"],
    ["Hypernatremia usually means", "Too little water relative to sodium.", "36"],
    ["Which other electrolyte do you check in hypokalemia?", "Magnesium.", "37, 39"],
    ["What does IV calcium do in hyperkalemia?", "It stabilizes the heart. It doesn't lower potassium.", "38"],
    ["How does insulin with glucose help in hyperkalemia?", "It shifts potassium into the cells.", "38"],
    ["Three ways to remove potassium", "Binders, diuresis, dialysis.", "38"],
    ["Severe phosphate depletion can cause", "Respiratory muscle weakness.", "41"],
    ["Central diuretic in cirrhotic ascites", "An aldosterone antagonist.", "44"],
    ["Do diuretics reverse acute kidney injury?", "No, don't assume so.", "45"]
  ],
  quiz: [
    { q: "Which diuretic blocks NKCC2?", o: ["Bumetanide", "Indapamide", "Triamterene", "Acetazolamide"], why: "Loop diuretics act on NKCC2 in the thick ascending limb.", s: "5, 12" },
    { q: "A patient has recurrent calcium kidney stones. Which diuretic can help prevent them?", o: ["Hydrochlorothiazide", "Furosemide", "Acetazolamide", "Mannitol"], why: "Thiazides lower urinary calcium. Loops raise it, and acetazolamide itself can cause stones.", s: "9, 17, 19, 27" },
    { q: "Which blood gas picture fits acetazolamide?", o: ["Hyperchloremic metabolic acidosis", "Metabolic alkalosis", "Respiratory alkalosis", "No change"], why: "Bicarbonate is lost in the urine.", s: "7, 42" },
    { q: "Why should mannitol be avoided in pulmonary edema?", o: ["It first expands the extracellular volume", "It blocks vasopressin", "It causes hyperkalemia", "It is not filtered"], why: "More fluid in the circulation can make the edema worse.", s: "10, 11" },
    { q: "Which drug is a good base for ascites in cirrhosis?", o: ["Spironolactone", "Hydrochlorothiazide", "Tolvaptan", "Mannitol"], why: "Aldosterone antagonism is central. A loop diuretic may be added.", s: "22, 44" },
    { q: "A patient on lithium has nephrogenic diabetes insipidus. Which diuretic is useful?", o: ["Amiloride", "Furosemide", "Acetazolamide", "Bumetanide"], why: "The slides name amiloride for lithium-induced cases.", s: "23" },
    { q: "Which combination is most likely to cause hyperkalemia?", o: ["Eplerenone and an ACE inhibitor", "Furosemide and hydrochlorothiazide", "Indapamide and digoxin", "Acetazolamide and mannitol"], why: "Both reduce potassium excretion.", s: "24, 48" },
    { q: "How does tolvaptan raise low sodium?", o: ["It makes the kidney excrete water without salt", "It adds sodium to the blood", "It blocks NCC", "It stops water intake"], why: "It blocks V2 receptors, so aquaporin-2 can't bring water back.", s: "5, 25" },
    { q: "What is the first job of IV calcium in severe hyperkalemia?", o: ["Protect the heart", "Move potassium into cells", "Remove potassium", "Raise the pH"], why: "Insulin with glucose shifts potassium, and binders, diuresis or dialysis remove it.", s: "38" },
    { q: "Potassium stays low although you replace it. What should you check?", o: ["Magnesium", "Phosphate only", "Uric acid", "Lithium"], why: "Low magnesium can keep potassium low and favors torsades.", s: "37, 39" },
    { q: "An older woman gets confused two weeks after starting indapamide. What is likely?", o: ["Hyponatremia", "Hyperkalemia", "Metabolic acidosis", "Hypocalcemia"], why: "Stop the drug, check tonicity and severity, and avoid overcorrection.", s: "20, 47" },
    { q: "Which fluid is wrong for the first treatment of shock?", o: ["Dextrose 5%", "Isotonic saline", "A balanced crystalloid", "Any isotonic crystalloid"], why: "It provides free water that doesn't stay in the vessels.", s: "31, 32" },
    { q: "Which effect do loop and thiazide diuretics share?", o: ["Hypokalemia and metabolic alkalosis", "Hypercalcemia", "Hyperkalemia", "Alkaline urine"], why: "They differ in calcium: loops lose it, thiazides keep it.", s: "15, 20, 27, 42" },
    { q: "Which problem should be watched for with SGLT2 inhibitors?", o: ["Ketoacidosis", "Ototoxicity", "Gynecomastia", "Lithium toxicity"], why: "Volume status needs attention too.", s: "26" },
    { q: "Why does furosemide work less well by mouth in some patients?", o: ["Its oral bioavailability varies", "It isn't secreted into the tubule", "It acts only when injected", "Food turns it into torsemide"], why: "Torsemide is absorbed more predictably.", s: "13" },
    { q: "What do you do first in hypernatremia with hypovolemic shock?", o: ["Restore the circulation", "Give free water only", "Give tolvaptan", "Restrict fluids"], why: "Free water comes next, with repeated sodium checks.", s: "36" }
  ],
  drills: [
    {
      type: "sort", title: "Where does it act?", how: "Choose the part of the nephron.", s: "5 to 26",
      options: ["Proximal tubule", "Thick ascending limb", "Distal tubule", "Collecting duct"],
      items: [["Acetazolamide", "Proximal tubule"], ["SGLT2 inhibitors", "Proximal tubule"], ["Furosemide", "Thick ascending limb"], ["Torsemide", "Thick ascending limb"], ["Hydrochlorothiazide", "Distal tubule"], ["Chlorthalidone", "Distal tubule"], ["Amiloride", "Collecting duct"], ["Spironolactone", "Collecting duct"], ["Tolvaptan", "Collecting duct"]]
    },
    {
      type: "sort", title: "Loop, thiazide or both?", how: "Which diuretic group causes this?", s: "12 to 20, 42",
      options: ["Loop only", "Thiazide only", "Both"],
      items: [["More calcium in the urine", "Loop only"], ["Ototoxicity", "Loop only"], ["Less calcium in the urine", "Thiazide only"], ["Hypercalcemia", "Thiazide only"], ["Hypokalemia", "Both"], ["Metabolic alkalosis", "Both"], ["Magnesium depletion", "Both"]]
    },
    {
      type: "order", title: "Dangerous hyperkalemia", how: "Tap the steps in the right order.", s: "38, 48",
      items: ["Check the ECG and the urgency", "Give IV calcium to protect the heart", "Give insulin with glucose to shift potassium", "Remove potassium with binders, diuresis or dialysis", "Review drugs and kidney function for the future"]
    },
    {
      type: "type", title: "Name it", how: "Type the answer. Small spelling slips are fine.",
      items: [["Carbonic anhydrase inhibitor", ["acetazolamide"], "7"], ["Osmotic diuretic", ["mannitol"], "10"], ["Blocks V2 receptors", ["tolvaptan"], "25"], ["Channel blocked by triamterene", ["enac", "epithelial sodium channel"], "23"], ["Useful in primary aldosteronism", ["spironolactone"], "22"], ["Loss of water without salt", ["aquaresis"], "25"], ["Mineral that falls with refeeding", ["phosphate", "phosphorus"], "41"], ["Transporter blocked by thiazides", ["ncc", "na-cl cotransporter", "nacl cotransporter"], "17"]]
    }
  ],
  match: [
    ["Acetazolamide", "Kidney stones and tingling"], ["Mannitol", "Can worsen pulmonary edema"], ["Furosemide", "Hearing damage at high doses"], ["Hydrochlorothiazide", "High uric acid and high calcium"], ["Eplerenone", "Hyperkalemia"], ["SGLT2 inhibitor", "Ketoacidosis"],
    ["Isotonic saline", "154 mmol/L sodium"], ["Dextrose 5%", "Free water after metabolism"], ["Hypertonic saline", "Severe symptoms from hyponatremia"], ["IV calcium", "Protects the heart in hyperkalemia"], ["Insulin with glucose", "Moves potassium into cells"], ["Low magnesium", "Keeps potassium low"]
  ],
  exam: [
    {
      q: "Compare loop and thiazide diuretics: site, transporter, calcium, one use each and shared adverse effects.", m: 7, s: "12 to 20, 27, 42",
      p: [["Loop: thick ascending limb, NKCC2", 1], ["Thiazide: distal tubule, NCC", 1], ["Loop: more calcium in the urine", 1], ["Thiazide: less calcium in the urine", 1], ["Loop use, e.g. pulmonary edema or heart failure", 1], ["Thiazide use, e.g. hypertension or calcium stone prevention", 1], ["Shared: hypokalemia, low magnesium or metabolic alkalosis", 1]]
    },
    {
      q: "A patient on spironolactone and an ACE inhibitor has a potassium of 7 mmol/L. What do you do?", m: 6, s: "24, 38, 48",
      p: [["ECG and assessment of urgency", 1], ["Hold spironolactone and the ACE inhibitor as appropriate", 1], ["IV calcium to stabilize the heart when indicated", 1], ["Insulin with glucose to shift potassium into cells", 1], ["Remove potassium with binders, diuresis or dialysis", 1], ["Check kidney function and plan monitoring", 1]]
    },
    {
      q: "How do you approach hyponatremia, from diagnosis to treatment?", m: 6, s: "34, 35",
      p: [["Confirm tonicity and exclude high glucose", 1], ["Measure urine osmolality and urine sodium", 1], ["Decide whether it is hypovolemic, euvolemic or hypervolemic", 1], ["Severe neurologic symptoms: urgent monitored hypertonic saline", 1], ["Treat the cause", 1], ["Avoid correcting too fast", 1]]
    },
    {
      q: "Describe acetazolamide: mechanism, effect on acid-base balance, two uses and two adverse effects.", m: 6, s: "7 to 9",
      p: [["It inhibits carbonic anhydrase in the proximal tubule", 1], ["Bicarbonate and sodium excretion rise, so urine becomes alkaline", 1], ["It causes hyperchloremic metabolic acidosis", 1], ["First use: glaucoma, mountain sickness, metabolic alkalosis or acute heart failure add-on", 1], ["Second use from the same list", 1], ["Two of: paresthesia, hypokalemia, kidney stones", 1]]
    },
    {
      q: "Compare isotonic saline, a balanced crystalloid and dextrose 5%. Which would you use in shock?", m: 5, s: "30 to 32",
      p: [["Isotonic saline: 154 mmol/L sodium and chloride", 1], ["Balanced crystalloid: less chloride and buffer anions", 1], ["Dextrose 5%: becomes free water after glucose metabolism", 1], ["In shock use an isotonic crystalloid, not dextrose 5%", 1], ["Reassess perfusion after each bolus, care in heart or kidney failure", 1]]
    }
  ]
};
