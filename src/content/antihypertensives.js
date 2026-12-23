// Pharmacology 11: Antihypertensive drugs. Everything here comes from the 49 lecture slides.
module.exports = {
  id: "antihypertensives",
  notes: [
    {
      h: "The big picture", s: "5, 9", b: `
<p>Blood pressure depends on how much the heart pumps and how tight the vessels are.</p>
<p class="key">Mean arterial pressure ≈ cardiac output × systemic vascular resistance. Cardiac output = heart rate × stroke volume.</p>
<p>So every drug lowers <b>volume</b>, <b>cardiac output</b> or <b>resistance</b>.</p>
<div class="two">
<div><h4>First line</h4><ul><li>ACE inhibitor or ARB</li><li>Dihydropyridine calcium channel blocker (CCB)</li><li>Thiazide-type diuretic</li></ul></div>
<div><h4>For special reasons</h4><ul><li>Beta blockers: heart disease</li><li>Spironolactone: resistant hypertension</li><li>α1 blockers, clonidine, methyldopa, hydralazine, minoxidil</li></ul></div>
</div>`
    },
    {
      h: "What counts as hypertension", s: "3, 4, 6, 10", b: `
<div class="tbl"><table>
<thead><tr><th>Guideline</th><th>Limit in the office</th></tr></thead>
<tbody>
<tr><td>ESC 2024</td><td>140/90 mmHg or more</td></tr>
<tr><td>US guidelines</td><td>130/80 mmHg or more</td></tr>
</tbody></table></div>
<p>ESC 2024 aims for a treated systolic pressure of <b>120 to 129 mmHg</b> if the patient tolerates it.</p>
<h4>Measuring</h4>
<ul><li>Validated upper-arm device with the right cuff size.</li><li>Five minutes of rest, then repeat and average.</li><li>Home or 24-hour measurement finds <b>white-coat</b> and <b>masked</b> hypertension.</li></ul>
<h4>Causes</h4>
<p>Essential hypertension: genes, kidneys, nerves and environment. Secondary: kidney disease, primary aldosteronism, medicines.</p>
<h4>Lifestyle</h4>
<p>Less salt, more movement, weight loss, less alcohol. Think of sleep apnea.</p>`
    },
    {
      h: "Two systems that raise pressure", s: "7, 8", b: `
<div class="two">
<div><h4>Renin-angiotensin</h4><ol><li>Renin makes ANG I from angiotensinogen</li><li>ACE makes ANG II</li><li>ANG II activates AT1 receptors</li><li>Vessels constrict, aldosterone keeps sodium</li></ol></div>
<div><h4>Sympathetic</h4><ul><li>β1: rate, force and renin go up</li><li>α1: vessels constrict</li><li>Central α2: turns the outflow <b>down</b></li></ul></div>
</div>`
    },
    {
      h: "Diuretics", s: "11 to 16", b: `
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Target</th><th>Use</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Thiazide: hydrochlorothiazide</td><td>Na-Cl cotransporter, distal convoluted tubule</td><td>Uncomplicated hypertension, combinations</td><td>Low K, low Na, high uric acid, more <b>lithium</b></td></tr>
<tr><td>Thiazide-like: chlorthalidone, indapamide</td><td>Same</td><td>Longer effect</td><td>Chlorthalidone may disturb electrolytes more</td></tr>
<tr><td>Loop: furosemide, torsemide</td><td>NKCC2, thick ascending limb</td><td>Volume overload, advanced kidney disease</td><td>Low volume, low K, <b>ototoxicity</b></td></tr>
<tr><td>Amiloride, triamterene</td><td>Epithelial Na channel</td><td>Save potassium</td><td><b>High K</b>, mostly with kidney disease or RAAS blockers</td></tr>
<tr><td>Spironolactone, eplerenone</td><td>Aldosterone receptor</td><td>Resistant hypertension</td><td>High K. Spironolactone: <b>gynecomastia</b></td></tr>
</tbody></table></div>
<p>Thiazides first lower plasma volume. Later the pressure stays down because <b>resistance</b> falls. NSAIDs can weaken them.</p>`
    },
    {
      h: "ACE inhibitors and ARBs", s: "17 to 22, 37", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>ACE inhibitors</th><th>ARBs</th></tr></thead>
<tbody>
<tr><td>Drugs</td><td>Enalapril, lisinopril, ramipril</td><td>Losartan, valsartan, candesartan, telmisartan</td></tr>
<tr><td>Action</td><td>Less ANG II, <b>more bradykinin</b></td><td>Block AT1, no direct effect on bradykinin</td></tr>
<tr><td>Cough</td><td>Yes, dry</td><td>Use instead when cough is a problem</td></tr>
<tr><td>Details</td><td>Enalapril is a prodrug, lisinopril is already active</td><td>Losartan has an active metabolite and lowers uric acid</td></tr>
</tbody></table></div>
<ul>
<li>Good in albuminuric kidney disease, heart failure and after an infarction.</li>
<li>Watch <b>potassium and creatinine</b>. Angioedema: stop at once.</li>
<li><b>Never in pregnancy.</b> Generally avoid in bilateral renal artery stenosis.</li>
<li>Don't routinely combine two RAAS blockers.</li>
</ul>
<p><b>Aliskiren</b> blocks renin directly. It has a limited role. Don't combine it with an ACE inhibitor or ARB in diabetes, and avoid it in pregnancy.</p>`
    },
    {
      h: "Calcium channel blockers", s: "23 to 26", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Dihydropyridines</th><th>Non-dihydropyridines</th></tr></thead>
<tbody>
<tr><td>Drugs</td><td>Amlodipine, felodipine, long-acting nifedipine</td><td>Verapamil, diltiazem</td></tr>
<tr><td>Main target</td><td>Arteries</td><td>Heart too: AV node and force</td></tr>
<tr><td>Extra use</td><td></td><td>Angina, supraventricular arrhythmias</td></tr>
<tr><td>Adverse effects</td><td>Ankle edema, flushing, headache</td><td>Bradycardia, AV block. Verapamil: constipation</td></tr>
<tr><td>Avoid</td><td></td><td><b>HFrEF</b>. Care with beta blockers</td></tr>
</tbody></table></div>
<p>They block L-type calcium channels. Many are broken down by <b>CYP3A4</b>. Verapamil raises <b>digoxin</b> levels.</p>`
    },
    {
      h: "Beta blockers", s: "27 to 30", b: `
<ul>
<li>Less cardiac output, less renin.</li>
<li><b>β1 selective</b>: metoprolol, bisoprolol. <b>Nonselective</b>: propranolol.</li>
<li><b>α and β</b>: labetalol (acute settings, pregnancy) and carvedilol (stable HFrEF).</li>
<li>Useful in angina, arrhythmias and heart failure. For HFrEF: <b>bisoprolol, carvedilol, metoprolol succinate</b>.</li>
<li>Not the usual first drug alone in uncomplicated hypertension.</li>
</ul>
<p class="key">Never stop suddenly. Watch for bradycardia, fatigue, bronchospasm with nonselective drugs, conduction disease and hidden hypoglycemia.</p>`
    },
    {
      h: "Other drugs", s: "31 to 35", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How it works</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>Prazosin, doxazosin, terazosin</td><td>Block α1</td><td>Help in BPH. First-dose syncope</td></tr>
<tr><td>Clonidine</td><td>Central α2 agonist</td><td>Sedation, dry mouth, bradycardia. <b>Rebound</b> if stopped suddenly</td></tr>
<tr><td>Methyldopa</td><td>Becomes α-methylnorepinephrine, acts centrally</td><td><b>Pregnancy</b>. Sedation, liver damage, rare hemolytic anemia</td></tr>
<tr><td>Hydralazine</td><td>Dilates arterioles</td><td>Reflex tachycardia, fluid retention, <b>drug-induced lupus</b></td></tr>
<tr><td>Minoxidil</td><td>Opens ATP-sensitive K<sup>+</sup> channels</td><td>Severe refractory cases. <b>Hair growth</b>, fluid, pericardial effusion</td></tr>
</tbody></table></div>`
    },
    {
      h: "Emergency or just very high?", s: "36, 39, 40", b: `
<div class="two">
<div><h4>Hypertensive emergency</h4><ul><li>Very high pressure <b>with acute organ damage</b></li><li>Monitored, urgent treatment</li><li>For many emergencies: mean pressure down by no more than about <b>25% in the first hour</b></li><li>Aortic dissection, stroke and pregnancy have their own targets</li></ul></div>
<div><h4>Severe but no symptoms</h4><ul><li>No acute organ damage: not automatically an emergency</li><li>Measure again, check adherence and other drugs</li><li>Don't drop the pressure fast. Follow up soon</li></ul></div>
</div>
<p>IV drugs: <b>nicardipine, clevidipine</b> (arteries), <b>labetalol, esmolol</b>, and <b>nitroprusside</b> with its cyanide and thiocyanate risk.</p>`
    },
    {
      h: "Which drug for which patient", s: "37, 38, 41 to 45", b: `
<div class="tbl"><table>
<thead><tr><th>Patient</th><th>Think of</th></tr></thead>
<tbody>
<tr><td>Starting treatment</td><td>ACE inhibitor or ARB plus CCB or thiazide-type diuretic, one pill if possible</td></tr>
<tr><td>Albuminuric kidney disease or diabetes</td><td>ACE inhibitor or ARB. Creatinine up by more than 30% within 4 weeks needs a check</td></tr>
<tr><td>Pregnancy</td><td>Labetalol, extended-release nifedipine, methyldopa. <b>No ACE inhibitor, ARB or aliskiren</b></td></tr>
<tr><td>HFrEF</td><td>Beta blocker with evidence. No verapamil or diltiazem</td></tr>
<tr><td>BPH</td><td>α1 blocker may help both</td></tr>
<tr><td>Older adult</td><td>Falls, standing pressure, many drugs. Go slowly</td></tr>
<tr><td>Resistant hypertension</td><td>High despite 3 drugs including a diuretic. Check adherence and home readings, look for secondary causes, then consider spironolactone</td></tr>
</tbody></table></div>
<p>NSAIDs raise pressure and harm the kidney together with RAAS blockers and diuretics. Potassium supplements and aldosterone blockers add up to hyperkalemia.</p>`
    },
    {
      h: "The three cases from the slides", s: "46 to 48", b: `
<ol>
<li><b>55 years old, 156/94 mmHg on repeated visits, nothing else.</b> Confirm at home or with 24-hour monitoring, assess cardiovascular risk, consider two first-line drugs plus lifestyle, then check the response.</li>
<li><b>Dry cough after ramipril.</b> Look for other causes and for signs of angioedema. Switch to an ARB. Watch kidney function and potassium.</li>
<li><b>Still high on an ARB, amlodipine and a thiazide-like diuretic.</b> Confirm adherence and out-of-office pressure, screen for secondary causes, then consider spironolactone if kidney function and potassium allow.</li>
</ol>`
    }
  ],
  cards: [
    ["Mean arterial pressure: formula", "About cardiac output × systemic vascular resistance.", "5"],
    ["Office limit for hypertension: ESC 2024 and US", "ESC 140/90 mmHg, US 130/80 mmHg.", "3"],
    ["Systolic goal in ESC 2024", "120 to 129 mmHg if tolerated.", "10"],
    ["What do home readings help to find?", "White-coat and masked hypertension.", "4"],
    ["Three first-line drug groups", "ACE inhibitor or ARB, dihydropyridine CCB, thiazide-type diuretic.", "9"],
    ["Thiazides: target", "Na-Cl cotransporter in the distal convoluted tubule.", "11"],
    ["Why does pressure stay low on long-term thiazides?", "Vascular resistance falls.", "11"],
    ["Three lab changes with thiazides", "Hypokalemia, hyponatremia, hyperuricemia.", "13"],
    ["Which drug level can thiazides raise?", "Lithium.", "13"],
    ["Loop diuretics: target", "NKCC2 in the thick ascending limb.", "14"],
    ["Dose-related ear problem of loop diuretics", "Ototoxicity.", "14"],
    ["Amiloride and triamterene: target", "Epithelial sodium channels.", "15"],
    ["Which diuretic can cause gynecomastia?", "Spironolactone.", "16"],
    ["Why do ACE inhibitors cause cough?", "Bradykinin rises.", "17"],
    ["Enalapril or lisinopril: which is a prodrug?", "Enalapril.", "18"],
    ["ACE inhibitors: two situations to avoid", "Pregnancy and, in general, bilateral renal artery stenosis.", "19"],
    ["ARBs: target", "AT1 receptors.", "20"],
    ["Special property of losartan", "It lowers uric acid and has an active metabolite.", "21"],
    ["Aliskiren", "Direct renin inhibitor.", "22"],
    ["Three dihydropyridines", "Amlodipine, felodipine, nifedipine.", "24"],
    ["Typical adverse effects of dihydropyridines", "Ankle edema, flushing, headache.", "24"],
    ["Verapamil and diltiazem: avoid in", "HFrEF. Be careful with beta blockers.", "25"],
    ["Verapamil and digoxin", "Verapamil can raise digoxin exposure.", "26"],
    ["Beta blockers with evidence in HFrEF", "Bisoprolol, carvedilol, metoprolol succinate.", "28"],
    ["Which drug causes rebound hypertension when stopped?", "Clonidine.", "32"],
    ["Hydralazine: special adverse effect", "Drug-induced lupus.", "34"],
    ["Minoxidil: mechanism and visible effect", "Opens ATP-sensitive potassium channels. Hypertrichosis.", "35"],
    ["Danger of nitroprusside", "Cyanide and thiocyanate toxicity.", "36"],
    ["Hypertensive emergency: how fast to lower pressure", "In many cases, mean pressure by no more than about 25% in the first hour.", "39"],
    ["What makes high pressure an emergency?", "Acute target-organ injury.", "39, 40"],
    ["Three established drugs in pregnancy", "Labetalol, extended-release nifedipine, methyldopa.", "41"],
    ["Creatinine rise that needs a check after a RAAS blocker", "More than 30% within four weeks.", "42"],
    ["Resistant hypertension: definition", "Above goal despite three appropriate drugs including a diuretic, at tolerated doses.", "38"],
    ["Fourth drug to consider in resistant hypertension", "Spironolactone, if potassium and kidney function allow.", "38, 48"]
  ],
  quiz: [
    { q: "A woman with hypertension is pregnant. Which drug must be avoided?", o: ["Losartan", "Labetalol", "Methyldopa", "Extended-release nifedipine"], why: "ACE inhibitors, ARBs and direct renin inhibitors are avoided in pregnancy.", s: "21, 41" },
    { q: "A patient on ramipril has a dry cough. Which drug is a good replacement?", o: ["Valsartan", "Lisinopril", "Aliskiren with ramipril", "Verapamil with digoxin"], why: "ARBs don't directly inhibit bradykinin breakdown. Lisinopril is also an ACE inhibitor.", s: "20, 21, 47" },
    { q: "Where does hydrochlorothiazide act?", o: ["Distal convoluted tubule", "Thick ascending limb", "Proximal tubule", "Glomerulus"], why: "It blocks the Na-Cl cotransporter. Loop diuretics act in the thick ascending limb.", s: "11, 14" },
    { q: "Which drug may cause gynecomastia?", o: ["Spironolactone", "Amlodipine", "Furosemide", "Hydrochlorothiazide"], why: "The slides name this effect for spironolactone.", s: "16" },
    { q: "A patient with HFrEF needs blood pressure treatment. Which drug should be avoided?", o: ["Verapamil", "Bisoprolol", "Carvedilol", "Enalapril"], why: "Non-dihydropyridine CCBs weaken the heart.", s: "25, 28" },
    { q: "Which adverse effect fits amlodipine?", o: ["Ankle edema", "Dry cough", "Hair growth", "Drug-induced lupus"], why: "Flushing and headache are also typical.", s: "24" },
    { q: "A patient stops clonidine suddenly. What can happen?", o: ["Rebound hypertension", "Severe hypotension", "Hyperkalemia", "Cyanide toxicity"], why: "The sympathetic outflow returns.", s: "32" },
    { q: "Which drug opens ATP-sensitive potassium channels?", o: ["Minoxidil", "Hydralazine", "Clonidine", "Prazosin"], why: "It is kept for severe refractory hypertension.", s: "35" },
    { q: "Which pair raises the risk of hyperkalemia most clearly?", o: ["Lisinopril and spironolactone", "Amlodipine and hydrochlorothiazide", "Furosemide and nifedipine", "Clonidine and chlorthalidone"], why: "Both reduce potassium loss by lowering aldosterone's effect.", s: "15, 16, 19, 45" },
    { q: "Pressure is 210/120 mmHg, the patient has no symptoms and no organ damage. What is right?", o: ["Measure again, check adherence and arrange early follow-up", "Drop the pressure to normal within minutes", "Start nitroprusside at home", "Do nothing for a year"], why: "Without acute organ injury it isn't automatically an emergency.", s: "40" },
    { q: "How much should mean arterial pressure fall in the first hour of many hypertensive emergencies?", o: ["No more than about 25%", "At least 50%", "To 120 mmHg systolic", "Not at all"], why: "Some conditions, such as aortic dissection, have their own targets.", s: "39" },
    { q: "Pressure stays high on losartan, amlodipine and indapamide. What do you do first?", o: ["Check adherence and home readings", "Add ramipril", "Stop all drugs", "Give IV labetalol"], why: "Then look for secondary causes and consider spironolactone. Don't combine an ACE inhibitor and an ARB.", s: "37, 38, 48" },
    { q: "Why aren't beta blockers usually the only first drug in uncomplicated hypertension?", o: ["They are most useful when there is a cardiac reason", "They raise renin", "They cause lupus", "They can't be taken by mouth"], why: "Angina, arrhythmias and heart failure are good reasons to choose them.", s: "9, 28" },
    { q: "Which drug raises lithium levels?", o: ["Hydrochlorothiazide", "Amlodipine", "Clonidine", "Methyldopa"], why: "This is a listed interaction of thiazides.", s: "13" },
    { q: "Which drug is a prodrug?", o: ["Enalapril", "Lisinopril", "Amlodipine", "Valsartan"], why: "Lisinopril is given in its active form.", s: "18" },
    { q: "Which combination is a common starting treatment?", o: ["ARB plus dihydropyridine CCB", "ACE inhibitor plus ARB", "Verapamil plus propranolol", "Minoxidil plus hydralazine"], why: "Two RAAS blockers aren't combined routinely, and verapamil with a beta blocker risks AV block.", s: "25, 37" }
  ],
  drills: [
    {
      type: "sort", title: "Which drug class?", how: "Choose the class for each drug.", s: "11 to 32",
      options: ["ACE inhibitor", "ARB", "Calcium channel blocker", "Diuretic", "Beta blocker"],
      items: [["Ramipril", "ACE inhibitor"], ["Lisinopril", "ACE inhibitor"], ["Candesartan", "ARB"], ["Telmisartan", "ARB"], ["Felodipine", "Calcium channel blocker"], ["Diltiazem", "Calcium channel blocker"], ["Chlorthalidone", "Diuretic"], ["Torsemide", "Diuretic"], ["Bisoprolol", "Beta blocker"], ["Propranolol", "Beta blocker"]]
    },
    {
      type: "sort", title: "Potassium: up or down?", how: "What does the drug tend to do to potassium?", s: "13 to 21",
      options: ["Raises potassium", "Lowers potassium"],
      items: [["Hydrochlorothiazide", "Lowers potassium"], ["Furosemide", "Lowers potassium"], ["Chlorthalidone", "Lowers potassium"], ["Amiloride", "Raises potassium"], ["Triamterene", "Raises potassium"], ["Spironolactone", "Raises potassium"], ["Enalapril", "Raises potassium"], ["Losartan", "Raises potassium"]]
    },
    {
      type: "order", title: "Resistant hypertension", how: "Tap the steps in the right order.", s: "38, 48",
      items: ["Pressure is above goal on three drugs including a diuretic", "Confirm adherence and correct measurement", "Confirm out-of-office pressure", "Screen for secondary causes", "Consider spironolactone if potassium and kidneys allow"]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Direct renin inhibitor", ["aliskiren"], "22"], ["Central α2 agonist with rebound", ["clonidine"], "32"], ["Vasodilator that can cause lupus", ["hydralazine"], "34"], ["Vasodilator that makes hair grow", ["minoxidil"], "35"], ["ARB that lowers uric acid", ["losartan"], "21"], ["Can cause gynecomastia", ["spironolactone"], "16"], ["Central drug established in pregnancy", ["methyldopa"], "33"], ["CCB with a long half-life, once a day", ["amlodipine"], "24"]]
    }
  ],
  match: [
    ["Ramipril", "Dry cough"], ["Amlodipine", "Ankle edema"], ["Hydralazine", "Drug-induced lupus"], ["Minoxidil", "Hypertrichosis"], ["Furosemide", "Ototoxicity"], ["Nitroprusside", "Cyanide toxicity"],
    ["Labetalol", "Blocks α1 and β receptors"], ["Eplerenone", "Blocks the aldosterone receptor"], ["Amiloride", "Blocks epithelial sodium channels"], ["Telmisartan", "Blocks AT1 receptors"], ["Aliskiren", "Inhibits renin"], ["Clonidine", "Activates central α2 receptors"]
  ],
  exam: [
    {
      q: "Compare ACE inhibitors and ARBs: mechanism, cough, and monitoring. When must both be avoided?", m: 6, s: "17 to 21",
      p: [["ACE inhibitors reduce ANG II formation", 1], ["ARBs block AT1 receptors", 1], ["ACE inhibitors raise bradykinin, which causes cough", 1], ["ARBs don't directly inhibit bradykinin breakdown, so they are the alternative", 1], ["Monitor potassium and creatinine", 1], ["Avoid both in pregnancy", 1]]
    },
    {
      q: "Compare dihydropyridine and non-dihydropyridine calcium channel blockers.", m: 6, s: "23 to 26",
      p: [["Both block L-type calcium channels", 1], ["Dihydropyridine example: amlodipine, felodipine or nifedipine", 1], ["They mainly relax arterial smooth muscle", 1], ["Adverse effects: ankle edema, flushing or headache", 1], ["Non-dihydropyridines (verapamil, diltiazem) also slow the AV node and weaken contraction", 1], ["Avoid them in HFrEF, and take care with beta blockers", 1]]
    },
    {
      q: "What is resistant hypertension, and how do you proceed?", m: 5, s: "38, 48",
      p: [["Above goal despite three appropriate drugs including a diuretic", 1], ["Confirm adherence and measurement", 1], ["Confirm out-of-office pressure", 1], ["Look for secondary causes, e.g. kidney disease or primary aldosteronism", 1], ["Consider spironolactone if potassium and kidney function allow", 1]]
    },
    {
      q: "How do you tell a hypertensive emergency from severe asymptomatic hypertension, and how does treatment differ?", m: 5, s: "36, 39, 40",
      p: [["An emergency has acute target-organ injury", 1], ["It needs monitored urgent treatment, usually with IV drugs", 1], ["Often lower mean pressure by no more than about 25% in the first hour", 1], ["Without organ injury: repeat the measurement and check adherence and other drugs", 1], ["Avoid a rapid drop and arrange early follow-up", 1]]
    },
    {
      q: "Name four groups of diuretics used in hypertension with one drug and one important adverse effect each.", m: 4, s: "11 to 16",
      p: [["Thiazide or thiazide-like, e.g. hydrochlorothiazide: hypokalemia, hyponatremia or hyperuricemia", 1], ["Loop, e.g. furosemide: hypovolemia, hypokalemia or ototoxicity", 1], ["Epithelial sodium channel blocker, e.g. amiloride: hyperkalemia", 1], ["Mineralocorticoid antagonist, e.g. spironolactone: hyperkalemia or gynecomastia", 1]]
    },
    {
      q: "Which antihypertensives are options in pregnancy, and which are avoided?", m: 4, s: "41",
      p: [["Labetalol", 1], ["Extended-release nifedipine", 1], ["Methyldopa", 1], ["Avoid ACE inhibitors, ARBs and direct renin inhibitors", 1]]
    }
  ]
};
