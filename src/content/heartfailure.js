// Pharmacology 4: Drugs used in heart failure. Everything here comes from the 23 lecture slides.
// quiz: the first option is always the right one; the site shuffles them.
module.exports = {
  id: "heartfailure",
  notes: [
    {
      h: "The big picture", s: "2, 8", b: `
<p>Heart failure means <b>cardiac output is too low for what the body needs</b>. Contractility is poor to begin with, and the body's attempts to compensate weaken the heart further.</p>
<p>The drugs fall into three groups:</p>
<ul>
<li><b>Positive inotropes</b> make the heart contract harder: cardiac glycosides (digoxin), beta agonists (dobutamine), PDE inhibitors (milrinone).</li>
<li><b>Vasodilators</b> take load off the heart: nitroprusside, nitrates, hydralazine. PDE inhibitors belong here too, and so do loop diuretics, angiotensin inhibitors, nesiritide, sacubitril and SGLT2 inhibitors.</li>
<li><b>Other drugs for chronic failure</b>: beta blockers and spironolactone, plus the loop diuretic and angiotensin group from above.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Class</th><th>Examples</th><th>What it does</th><th>Used in</th></tr></thead>
<tbody>
<tr><td>Renal sodium transporter inhibitors</td><td>Furosemide, spironolactone, other diuretics, SGLT2 blockers</td><td>Reduce preload and afterload</td><td>Acute and chronic</td></tr>
<tr><td>ACE inhibitors and ARBs</td><td>Captopril; losartan</td><td>Reduce preload, afterload and remodeling</td><td>Chronic</td></tr>
<tr><td>Beta blockers</td><td>Carvedilol</td><td>Reduce afterload and remodeling</td><td>Chronic, stable</td></tr>
<tr><td>Na<sup>+</sup>/K<sup>+</sup> ATPase inhibitor</td><td>Digoxin</td><td>Raises intracellular Ca, raises contractility</td><td>Chronic</td></tr>
<tr><td>Beta agonists</td><td>Dobutamine, dopamine</td><td>Raise intracellular Ca, raise contractility</td><td>Acute</td></tr>
<tr><td>Vasodilators</td><td>Nitroprusside</td><td>Reduce preload and afterload</td><td>Acute</td></tr>
<tr><td>PDE inhibitors</td><td>Milrinone</td><td>Vasodilation, raise contractility</td><td>Acute</td></tr>
<tr><td>Natriuretic peptide</td><td>Nesiritide</td><td>Vasodilation, some diuretic effect</td><td>Acute</td></tr>
<tr><td>Neprilysin inhibitor + ARB</td><td>Sacubitril/valsartan</td><td>More BNP, plus the ARB effects</td><td>Chronic</td></tr>
</tbody></table></div>`
    },
    {
      h: "Acute or chronic: which drug when", s: "9, 10", b: `
<div class="two">
<div><h4>Acute failure</h4>
<ul><li>Start with a <b>loop diuretic</b>.</li>
<li>If it is severe, add a fast positive inotrope: a <b>beta agonist or a PDE inhibitor</b>.</li>
<li>Add <b>vasodilators</b> as needed to get filling pressures and blood pressure right.</li></ul></div>
<div><h4>Chronic failure</h4>
<ul><li><b>Diuretic</b>, usually a loop agent, sometimes with spironolactone.</li>
<li>Plus an <b>ACE inhibitor</b>.</li>
<li>Plus a <b>beta blocker</b> if the patient tolerates it.</li>
<li><b>Digitalis</b> may help if systolic dysfunction is prominent.</li></ul></div>
</div>
<p>What each strategy is for:</p>
<ul>
<li>Diuretics remove retained salt and water.</li>
<li>ACE inhibitors reduce afterload and salt and water retention.</li>
<li>Beta blockers reduce excess sympathetic stimulation.</li>
<li>Vasodilators reduce preload or afterload.</li>
<li>Digitalis directly raises contractility in systolic failure.</li>
</ul>
<p class="key">Long-term benefit: angiotensin antagonists, certain beta blockers, and the aldosterone antagonists spironolactone and eplerenone.</p>`
    },
    {
      h: "Cardiac glycosides: digoxin", s: "11", b: `
<p>All cardiac glycosides are <b>cardenolides</b>: a steroid nucleus plus a lactone ring. Most also carry one or more sugars, which is why they are called glycosides. The name "digitalis" comes from the foxglove plant.</p>
<div class="tbl"><table>
<thead><tr><th>Digoxin</th><th>Value</th></tr></thead>
<tbody>
<tr><td>Oral bioavailability</td><td>60 to 75%</td></tr>
<tr><td>Half-life</td><td>36 to 40 h</td></tr>
<tr><td>Elimination</td><td>Renal excretion about 60%, hepatic metabolism 40%</td></tr>
</tbody></table></div>
<p>Digoxin is the prototype and the only one commonly used in the United States. <b>Digitoxin</b> is very similar but longer acting, and is no longer available there.</p>`
    },
    {
      h: "How digoxin works", s: "3 to 7, 12, 13", fig: "digoxin", b: `
<ol>
<li>Digoxin <b>inhibits Na<sup>+</sup>/K<sup>+</sup> ATPase</b>, the sodium pump in the cell membrane.</li>
<li>Intracellular <b>sodium rises</b> a little.</li>
<li>That weakens the driving force for the <b>Na<sup>+</sup>/Ca<sup>2+</sup> exchanger (NCX)</b>, so <b>less calcium leaves</b> the cell.</li>
<li>The extra calcium is stored in the <b>sarcoplasmic reticulum</b>.</li>
<li>When it is released, the <b>contraction is stronger</b>.</li>
</ol>
<p>The two transporters:</p>
<ul>
<li><b>Sodium pump</b>: uses ATP to keep sodium low and potassium high inside the cell.</li>
<li><b>NCX</b>: moves one calcium out in exchange for three sodium coming in.</li>
</ul>`
    },
    {
      h: "Effects on the heart", s: "14 to 16", b: `
<h4>Mechanical</h4>
<p>Stronger contraction means more ventricular ejection, smaller end-systolic and end-diastolic size, higher cardiac output and better renal perfusion. The body can then relax its compensation: <b>less sympathetic tone</b>, so a lower heart rate, preload and afterload.</p>
<h4>Electrical, early</h4>
<p>AV conduction slows, so the <b>PR interval gets longer</b>, and the <b>T wave flattens</b>. The effects on the atria and AV node are largely parasympathetic (vagal), and atropine can partly block them. The ventricular rate slows. Later you may see a shorter QT, T-wave inversion and ST depression.</p>
<h4>Electrical, toxic</h4>
<p><b>Increased automaticity from calcium overload</b> is the most important sign of toxicity. Calcium overload causes <b>delayed afterdepolarizations</b>, which can trigger extrasystoles, tachycardia or fibrillation anywhere in the heart. A premature ventricular beat after every normal beat (1:1) is called <b>bigeminy</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Digoxin's effect on</th><th>Atrial muscle</th><th>AV node</th><th>Purkinje, ventricles</th></tr></thead>
<tbody>
<tr><td>Effective refractory period</td><td>↓ (vagal)</td><td>↑ (vagal)</td><td>↓ (direct)</td></tr>
<tr><td>Conduction velocity</td><td>↑ (vagal)</td><td>↓ (vagal)</td><td>Negligible</td></tr>
<tr><td>Automaticity</td><td>↑ (direct)</td><td>↑ (direct)</td><td>↑ (direct)</td></tr>
<tr><td>ECG before arrhythmias</td><td>Negligible</td><td>↑ PR interval</td><td>↓ QT, T-wave inversion, ST depression</td></tr>
<tr><td>Arrhythmias</td><td>Atrial tachycardia, fibrillation</td><td>AV nodal tachycardia, AV block</td><td>Premature ventricular beats, bigeminy, ventricular tachycardia and fibrillation</td></tr>
</tbody></table></div>`
    },
    {
      h: "When digoxin is used", s: "17", b: `
<h4>Chronic heart failure</h4>
<p>Digoxin can reduce symptoms, but it <b>does not prolong life</b>. Diuretics, ACE inhibitors and vasodilators may work as well with less toxicity, and some of them do prolong life. Because the half-life is long, the drug builds up in the body, so dosing has to be planned and monitored.</p>
<h4>Atrial flutter and fibrillation</h4>
<p>The aim is to slow conduction or lengthen the refractory period in the AV node, so the ventricles have time to fill and eject. Digoxin's parasympathomimetic action often does this, though high doses may be needed. Beta blockers and calcium channel blockers also control the rate, but they are <b>negative inotropes</b>.</p>`
    },
    {
      h: "Interactions", s: "18", b: `
<ul>
<li><b>Quinidine</b> reduces digoxin clearance and can raise its serum level if the dose isn't adjusted.</li>
<li>Amiodarone, verapamil and others do the same, but the slides call those interactions not clinically significant.</li>
<li>Toxicity gets worse with <b>low potassium, low magnesium and high calcium</b>.</li>
</ul>
<p class="key">Low potassium hits twice: more digoxin binds to the Na<sup>+</sup>/K<sup>+</sup> ATPase, and automaticity goes up directly.</p>
<p>Loop diuretics and thiazides lower potassium, so they can bring on digitalis toxicity. Vomiting caused by digitalis can lower magnesium, which makes things worse again.</p>`
    },
    {
      h: "Digitalis toxicity and how to treat it", s: "19", b: `
<p><b>Main signs:</b> arrhythmias, nausea, vomiting and diarrhea. Rarely: confusion, hallucinations, visual or endocrine problems.</p>
<ol>
<li><b>Correct potassium or magnesium.</b></li>
<li><b>Antiarrhythmics</b> if automaticity is prominent and doesn't settle once potassium is normal. Lidocaine or phenytoin are favored because they don't severely impair contractility. Propranolol has also been used successfully.</li>
<li><b>Digoxin antibodies</b> (Fab fragments, Digibind) are extremely effective. Use them whenever other treatments seem to be failing. They also work for several other cardiac glycosides and may save patients who would otherwise die.</li>
</ol>
<p>A severe acute overdose usually shuts down all the heart's pacemakers, so an <b>electronic pacemaker</b> may be needed.</p>`
    },
    {
      h: "Diuretics and angiotensin drugs", s: "20, 21", b: `
<h4>Diuretics: first line in systolic and diastolic failure</h4>
<ul>
<li><b>Furosemide</b>: immediate relief of pulmonary congestion and severe edema in acute failure, and used in moderate or severe chronic failure.</li>
<li><b>Thiazides</b> (hydrochlorothiazide): sometimes enough in mild chronic failure, but loop agents are usually preferred.</li>
<li><b>Spironolactone and eplerenone</b>: aldosterone antagonists that can reduce mortality in chronic failure, unlike other diuretics.</li>
<li><b>SGLT2 inhibitors</b> (empagliflozin): block sodium and glucose reabsorption in the proximal tubule.</li>
</ul>
<h4>Angiotensin antagonists</h4>
<p>They reduce <b>morbidity and mortality</b> in chronic failure and are first line there, together with diuretics. They have no direct inotropic action. Instead they lower aldosterone secretion, salt and water retention, and vascular resistance. ARBs (losartan) seem to give the same benefit as ACE inhibitors (captopril), but there is less experience with them.</p>`
    },
    {
      h: "Beta agonists, beta blockers and PDE inhibitors", s: "21, 22", b: `
<h4>Beta1 agonists: dobutamine, dopamine</h4>
<p>Useful in <b>acute</b> failure when systolic function is markedly depressed. Not suitable for chronic failure because of <b>tolerance, no oral efficacy and significant arrhythmias</b>.</p>
<h4>Beta blockers: carvedilol, labetalol, metoprolol</h4>
<p>They slow the progression of <b>chronic</b> failure in long-term studies. They are of no value in acute failure and may do harm if systolic dysfunction is marked. Nebivolol, a beta blocker that also dilates vessels, is approved for hypertension and still being studied in heart failure.</p>
<h4>PDE inhibitors: milrinone</h4>
<p>They stop phosphodiesterase breaking down <b>cAMP</b>, so cardiac calcium rises, much as it does with beta agonists. They also dilate vessels, which may be a major part of the benefit. <b>Don't use them in chronic failure</b>: they increase morbidity and mortality. Theophylline (as aminophylline) used to be common in acute failure.</p>`
    },
    {
      h: "Vasodilators, BNP and sacubitril", s: "10, 23", b: `
<ul>
<li><b>Nitroprusside or nitroglycerin</b>: often used in acute severe failure with congestion. They reduce cardiac size and make the heart more efficient by adjusting preload and afterload. They can work dramatically when high afterload is a major cause, for example ongoing hypertension just after a myocardial infarction.</li>
<li><b>ANP and BNP</b> are released from the atria and other tissues, and rise in heart failure. BNP levels are sometimes used to judge severity and follow the response to drugs.</li>
<li><b>Nesiritide</b> is commercial BNP. It mainly dilates vessels and also has natriuretic effects. It is given only by <b>IV infusion</b> in acute failure. It has significant <b>renal toxicity</b>, so monitor kidney function.</li>
<li><b>Neprilysin</b> is the main enzyme that inactivates natriuretic peptides. It also inactivates angiotensin II and bradykinin.</li>
<li><b>Sacubitril</b> inhibits neprilysin, so BNP lasts longer. It is approved together with the ARB <b>valsartan</b>. Studies suggest the combination prolongs life and reduces hospitalizations in severe failure.</li>
</ul>`
    }
  ],
  cards: [
    ["What is heart failure?", "Cardiac output is too low for the needs of the body.", "2"],
    ["Three groups of drugs used in heart failure", "Positive inotropes, vasodilators, and other drugs for chronic failure.", "2"],
    ["First drug in acute heart failure", "A loop diuretic.", "10"],
    ["What do you add if acute failure is severe?", "A fast positive inotrope: a beta agonist or a PDE inhibitor. Vasodilators as needed.", "10"],
    ["Best treatment for chronic heart failure", "Diuretic (usually loop, sometimes with spironolactone) + ACE inhibitor + beta blocker if tolerated.", "10"],
    ["Digoxin: oral bioavailability", "60 to 75%", "11"],
    ["Digoxin: half-life", "36 to 40 hours", "11"],
    ["Digoxin: how is it eliminated?", "Renal excretion about 60%, hepatic metabolism 40%.", "11"],
    ["What does digoxin inhibit?", "Na+/K+ ATPase, the sodium pump in the cell membrane.", "13"],
    ["What does NCX swap?", "One calcium out for three sodium in.", "12"],
    ["Where is the extra calcium stored with digoxin?", "In the sarcoplasmic reticulum. Its release increases contractile force.", "13"],
    ["Digoxin: early ECG changes", "Longer PR interval and a flattened T wave.", "15"],
    ["Which drug partly blocks digoxin's effect on the atria and AV node?", "Atropine, because the effect is largely vagal.", "15"],
    ["Most important manifestation of digitalis toxicity", "Increased automaticity, caused by intracellular calcium overload.", "15"],
    ["What causes delayed afterdepolarizations?", "Intracellular calcium overload.", "15"],
    ["What is bigeminy?", "Premature ventricular beats coupled 1:1 with normal beats.", "15"],
    ["Does digoxin prolong life in heart failure?", "No. It may reduce symptoms, but it does not prolong life.", "17"],
    ["Why is digoxin useful in atrial fibrillation?", "Its parasympathomimetic action slows AV nodal conduction, which controls the ventricular rate.", "17"],
    ["Three ion changes that make digitalis toxicity worse", "Low potassium, low magnesium, high calcium.", "18"],
    ["Which drug clearly reduces digoxin clearance?", "Quinidine.", "18"],
    ["Why can loop diuretics and thiazides bring on digitalis toxicity?", "They lower serum potassium.", "18"],
    ["First step in treating digitalis toxicity", "Correct potassium or magnesium.", "19"],
    ["Favored antiarrhythmics in digitalis toxicity", "Lidocaine or phenytoin, because they don't severely impair contractility.", "19"],
    ["Digibind", "Digoxin antibodies (Fab fragments). Extremely effective when other treatments are failing.", "19"],
    ["Which diuretics can reduce mortality in chronic failure?", "The aldosterone antagonists spironolactone and eplerenone.", "20"],
    ["Where do SGLT2 inhibitors act?", "In the proximal tubule, blocking sodium and glucose reabsorption.", "20"],
    ["Why aren't dobutamine and dopamine used in chronic failure?", "Tolerance, no oral efficacy, and significant arrhythmias.", "21"],
    ["Beta blockers in acute heart failure", "No value, and possibly harmful if systolic dysfunction is marked.", "22"],
    ["How does milrinone work?", "It inhibits phosphodiesterase, so cAMP rises and cardiac calcium rises. It also dilates vessels.", "22"],
    ["Why not give PDE inhibitors in chronic failure?", "They increase morbidity and mortality.", "22"],
    ["Nesiritide", "Commercial BNP. IV infusion for acute failure. Watch the kidneys: significant renal toxicity.", "23"],
    ["What does sacubitril inhibit?", "Neprilysin, the main enzyme that inactivates natriuretic peptides.", "23"]
  ],
  quiz: [
    { q: "A patient has acute heart failure with severe pulmonary congestion. Which drug comes first?", o: ["Furosemide", "Carvedilol", "Digoxin", "Losartan"], why: "Acute failure is treated with a loop diuretic. Furosemide quickly reduces pulmonary congestion and severe edema.", s: "10, 20" },
    { q: "What is the direct target of digoxin?", o: ["Na⁺/K⁺ ATPase", "The Na⁺/Ca²⁺ exchanger", "Phosphodiesterase", "The beta1 receptor"], why: "Digoxin blocks the sodium pump. The exchanger is affected afterwards, because sodium builds up inside the cell.", s: "13" },
    { q: "Why does intracellular calcium rise with digoxin?", o: ["Higher intracellular sodium means less calcium leaves through NCX", "Digoxin opens calcium channels", "Digoxin raises cAMP", "Digoxin blocks calcium uptake into the sarcoplasmic reticulum"], why: "More sodium inside weakens the driving force for the exchanger, so less calcium is removed. The extra calcium is stored in the sarcoplasmic reticulum.", s: "13" },
    { q: "Which ECG change is an early effect of digoxin?", o: ["Longer PR interval", "Shorter PR interval", "Tall, peaked T waves", "Longer QT interval"], why: "Digoxin slows AV conduction, so the PR interval gets longer. The T wave flattens, and QT may shorten later.", s: "15" },
    { q: "Which statement about digoxin in chronic heart failure is true?", o: ["It may reduce symptoms but does not prolong life", "It prolongs life more than ACE inhibitors", "It is first-line therapy for every patient", "It has a short half-life, so it never accumulates"], why: "Studies show better functional status but no longer survival. The half-life is long, so it does accumulate.", s: "17" },
    { q: "Which change makes digitalis toxicity more likely?", o: ["Hypokalemia", "Hypocalcemia", "Hypermagnesemia", "Hyponatremia"], why: "Low potassium, low magnesium and high calcium all increase toxicity.", s: "18" },
    { q: "A patient on digoxin starts quinidine. What should you expect if the dose stays the same?", o: ["The serum digoxin level rises", "The serum digoxin level falls", "Digoxin absorption stops", "Nothing changes"], why: "Quinidine reduces digoxin clearance, so its serum level can rise.", s: "18" },
    { q: "Potassium is back to normal, but a patient with digitalis toxicity still has prominent automaticity. Which drug is favored?", o: ["Lidocaine", "Verapamil", "Quinidine", "Milrinone"], why: "Lidocaine or phenytoin are favored because they don't severely impair cardiac contractility.", s: "19" },
    { q: "Other treatments for digoxin poisoning seem to be failing. What should be used?", o: ["Digoxin antibodies (Fab fragments)", "A higher dose of a loop diuretic", "Atropine alone", "Dobutamine"], why: "Digoxin antibodies are extremely effective and should always be used if other therapies appear to be failing.", s: "19" },
    { q: "Which diuretic can reduce mortality in chronic heart failure?", o: ["Spironolactone", "Furosemide", "Hydrochlorothiazide", "None of them"], why: "Spironolactone and eplerenone, the aldosterone antagonists, have significant long-term benefits, unlike other diuretics.", s: "20" },
    { q: "How do angiotensin antagonists help in chronic heart failure?", o: ["They lower aldosterone, salt and water retention, and vascular resistance", "They have a direct positive inotropic action", "They block Na⁺/K⁺ ATPase", "They inhibit neprilysin"], why: "They have no direct positive inotropic action. The benefit comes from less aldosterone, less retention and lower resistance.", s: "21" },
    { q: "Why is dobutamine not suitable for chronic failure?", o: ["Tolerance, no oral efficacy and arrhythmias", "It lowers contractility", "It causes hyperkalemia", "It is only available as a tablet"], why: "Those are the three reasons on the slide. It is useful in acute failure when systolic function is markedly depressed.", s: "21" },
    { q: "When do beta blockers help in heart failure?", o: ["In chronic failure, where they slow progression", "In acute failure with marked systolic dysfunction", "Only when digoxin has failed", "Only in atrial fibrillation"], why: "They slow the progression of chronic failure. In acute failure they are of no value and may be harmful.", s: "22" },
    { q: "How does milrinone increase cardiac calcium?", o: ["It stops the breakdown of cAMP", "It blocks the sodium pump", "It activates beta1 receptors directly", "It inhibits neprilysin"], why: "Milrinone inhibits phosphodiesterase, so cAMP builds up. The calcium rise is similar to that produced by beta agonists.", s: "22" },
    { q: "What must be monitored during nesiritide treatment?", o: ["Renal function", "Hearing", "Liver enzymes", "Blood glucose"], why: "Nesiritide has significant renal toxicity.", s: "23" },
    { q: "Which drug is sacubitril combined with?", o: ["Valsartan", "Captopril", "Carvedilol", "Digoxin"], why: "Sacubitril is approved in combination with the ARB valsartan.", s: "23" }
  ],
  drills: [
    {
      type: "sort", title: "Acute, chronic or both?", how: "Choose when each drug is used in heart failure.", s: "8",
      options: ["Acute", "Chronic", "Both"],
      items: [["Furosemide", "Both"], ["Captopril", "Chronic"], ["Carvedilol", "Chronic"], ["Digoxin", "Chronic"], ["Dobutamine", "Acute"], ["Nitroprusside", "Acute"], ["Milrinone", "Acute"], ["Nesiritide", "Acute"], ["Sacubitril/valsartan", "Chronic"], ["Losartan", "Chronic"]]
    },
    {
      type: "order", title: "How digoxin strengthens contraction", how: "Tap the steps in the right order.", s: "13",
      items: ["Digoxin inhibits Na⁺/K⁺ ATPase", "Intracellular sodium rises slightly", "The Na⁺/Ca²⁺ exchanger removes less calcium", "Extra calcium is stored in the sarcoplasmic reticulum", "Calcium release increases contractile force"]
    },
    {
      type: "sort", title: "Digoxin: up, down or negligible?", how: "Choose digoxin's effect in each tissue.", s: "16",
      options: ["↑ Increased", "↓ Decreased", "Negligible"],
      items: [["Refractory period, atrial muscle", "↓ Decreased"], ["Refractory period, AV node", "↑ Increased"], ["Refractory period, Purkinje and ventricles", "↓ Decreased"], ["Conduction velocity, atrial muscle", "↑ Increased"], ["Conduction velocity, AV node", "↓ Decreased"], ["Conduction velocity, Purkinje and ventricles", "Negligible"], ["Automaticity, all tissues", "↑ Increased"], ["PR interval", "↑ Increased"], ["QT interval", "↓ Decreased"]]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Commercial form of BNP, given only by IV infusion", ["nesiritide"], "23"], ["Main PDE inhibitor in this lecture", ["milrinone"], "22"], ["Longer-acting relative of digoxin, no longer sold in the United States", ["digitoxin"], "11"], ["Neprilysin inhibitor", ["sacubitril"], "23"], ["Beta blocker with vasodilator effects, still being studied in heart failure", ["nebivolol"], "22"], ["SGLT2 inhibitor named on the slides", ["empagliflozin"], "20"], ["Loop diuretic for immediate relief of pulmonary congestion", ["furosemide"], "20"], ["Aldosterone antagonist named with spironolactone", ["eplerenone"], "20"]]
    }
  ],
  match: [
    ["Digoxin", "Inhibits Na⁺/K⁺ ATPase"], ["Milrinone", "Inhibits phosphodiesterase"], ["Sacubitril", "Inhibits neprilysin"], ["Empagliflozin", "Inhibits SGLT2 in the proximal tubule"], ["Losartan", "Blocks the angiotensin II receptor"], ["Dobutamine", "Beta1 agonist for acute failure"],
    ["Spironolactone", "Aldosterone antagonist"], ["Digibind", "Fab fragments against digoxin"], ["Nesiritide", "Commercial form of BNP"], ["Quinidine", "Reduces digoxin clearance"], ["Atropine", "Partly blocks digoxin's vagal effects"], ["Carvedilol", "Beta blocker that slows chronic failure"]
  ],
  exam: [
    {
      q: "Explain step by step how digoxin increases the force of cardiac contraction.", m: 5, s: "13",
      p: [["Digoxin inhibits Na⁺/K⁺ ATPase (the sodium pump)", 1], ["Intracellular sodium rises slightly", 1], ["The higher sodium reduces the driving force of the Na⁺/Ca²⁺ exchanger, so less calcium leaves the cell", 1], ["The extra calcium is stored in the sarcoplasmic reticulum", 1], ["When it is released, contractile force increases", 1]]
    },
    {
      q: "Compare the drug treatment of acute and chronic heart failure.", m: 6, s: "10",
      p: [["Acute: a loop diuretic first", 1], ["Acute, severe: a fast positive inotrope (beta agonist or PDE inhibitor)", 1], ["Acute: vasodilators as needed to optimize filling pressures and blood pressure", 1], ["Chronic: a diuretic, usually a loop agent, sometimes with spironolactone", 1], ["Chronic: an ACE inhibitor", 1], ["Chronic: a beta blocker if tolerated", 1]]
    },
    {
      q: "A patient taking digoxin and furosemide develops nausea, vomiting and an arrhythmia. Explain why furosemide may have contributed, and describe how you would treat the patient.", m: 6, s: "18, 19",
      p: [["This is digitalis toxicity", 1], ["Furosemide lowers serum potassium", 1], ["Low potassium lets more digoxin bind to Na⁺/K⁺ ATPase or directly increases automaticity (either one)", 1], ["Correct potassium or magnesium", 1], ["Antiarrhythmic such as lidocaine or phenytoin if automaticity stays prominent", 1], ["Digoxin antibodies (Fab fragments) if other treatments are failing", 1]]
    },
    {
      q: "Name four drugs or drug groups with long-term benefit or lower mortality in chronic heart failure, and give one example of each.", m: 4, s: "9, 20 to 23", pick: 4,
      p: [["ACE inhibitors, e.g. captopril", 1], ["Angiotensin receptor blockers, e.g. losartan", 1], ["Certain beta blockers, e.g. carvedilol, labetalol or metoprolol", 1], ["Aldosterone antagonists, e.g. spironolactone or eplerenone", 1], ["Neprilysin inhibitor with an ARB: sacubitril/valsartan", 1]]
    },
    {
      q: "Give three reasons why dobutamine and dopamine are not used in chronic heart failure.", m: 3, s: "21",
      p: [["Tolerance develops", 1], ["No oral efficacy", 1], ["Significant arrhythmogenic effects", 1]]
    },
    {
      q: "Explain how sacubitril/valsartan works and what benefit it has in heart failure.", m: 4, s: "10, 23",
      p: [["Sacubitril inhibits neprilysin", 1], ["Neprilysin normally inactivates natriuretic peptides, so BNP increases", 1], ["Valsartan blocks the angiotensin II receptor", 1], ["It prolongs life and reduces hospitalizations in severe heart failure", 1]]
    }
  ]
};
