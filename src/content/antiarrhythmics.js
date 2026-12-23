// Pharmacology 12: Antiarrhythmic and antianginal drugs. Everything here comes from the 48 lecture slides.
module.exports = {
  id: "antiarrhythmics",
  notes: [
    {
      h: "The big picture", s: "7, 32", b: `
<p>This lecture is really two topics. <b>Antiarrhythmics</b> change the ion currents behind the heartbeat. <b>Antianginals</b> fix the balance between the oxygen the heart needs and the oxygen it gets.</p>
<div class="tbl"><table>
<thead><tr><th>Class</th><th>Blocks</th><th>Drugs</th></tr></thead>
<tbody>
<tr><td>IA</td><td>Na<sup>+</sup> (moderate) and K<sup>+</sup></td><td>Quinidine, procainamide, disopyramide</td></tr>
<tr><td>IB</td><td>Na<sup>+</sup> (inactivated channels)</td><td>Lidocaine, mexiletine</td></tr>
<tr><td>IC</td><td>Na<sup>+</sup> (strong slowing)</td><td>Flecainide, propafenone</td></tr>
<tr><td>II</td><td>β receptors</td><td>Metoprolol, esmolol</td></tr>
<tr><td>III</td><td>Mostly K<sup>+</sup></td><td>Amiodarone, dronedarone, sotalol, dofetilide, ibutilide</td></tr>
<tr><td>IV</td><td>L-type Ca<sup>2+</sup></td><td>Verapamil, diltiazem</td></tr>
<tr><td>Others</td><td></td><td>Adenosine, digoxin, magnesium</td></tr>
</tbody></table></div>`
    },
    {
      h: "The action potential", s: "3, 4", b: `
<div class="tbl"><table>
<thead><tr><th>Phase</th><th>What happens in heart muscle</th></tr></thead>
<tbody>
<tr><td>0</td><td>Na<sup>+</sup> rushes in</td></tr>
<tr><td>1</td><td>K<sup>+</sup> flows out for a moment</td></tr>
<tr><td>2</td><td>Ca<sup>2+</sup> in balances K<sup>+</sup> out</td></tr>
<tr><td>3</td><td>K<sup>+</sup> out: repolarization</td></tr>
<tr><td>4</td><td>Rest, or slow depolarization in pacemaker cells</td></tr>
</tbody></table></div>
<p class="key">In the SA and AV node, phase 0 depends on calcium, not sodium. The funny current helps with phase 4.</p>
<p>Sympathetic activity raises cAMP and automaticity. The vagus slows the nodes.</p>`
    },
    {
      h: "How arrhythmias start, and what the ECG shows", s: "5, 6", b: `
<ul>
<li><b>Enhanced automaticity</b>: a spot fires by itself.</li>
<li><b>Early afterdepolarizations</b>: when repolarization takes too long.</li>
<li><b>Delayed afterdepolarizations</b>: after calcium overload.</li>
<li><b>Reentry</b>: the impulse runs in a circle. It needs a circuit with differences in conduction and refractoriness.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>ECG change</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Longer PR</td><td>Slower AV conduction</td></tr>
<tr><td>Wider QRS</td><td>Sodium channels blocked</td></tr>
<tr><td>Longer QT</td><td>Late repolarization, risk of <b>torsades de pointes</b></td></tr>
</tbody></table></div>`
    },
    {
      h: "Class I: sodium channel blockers", s: "8 to 14", b: `
<p>They block more when the heart beats faster (<b>use dependence</b>) and flatten phase 0.</p>
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>Procainamide (IA)</td><td>Selected stable wide-complex tachycardias. Metabolite NAPA acts like class III. <b>Lupus</b> with long use. Watch kidneys, pressure, QRS, QT</td></tr>
<tr><td>Quinidine (IA)</td><td>Diarrhea, <b>cinchonism</b>, long QT. Raises <b>digoxin</b> by blocking P-glycoprotein</td></tr>
<tr><td>Disopyramide (IA)</td><td>Antimuscarinic, weakens the heart. Special role in obstructive hypertrophic cardiomyopathy</td></tr>
<tr><td>Lidocaine (IB)</td><td>IV, acute <b>ventricular</b> arrhythmias. Cleared by the liver, less in low output. Neurologic toxicity</td></tr>
<tr><td>Mexiletine (IB)</td><td>Oral. Nausea, tremor</td></tr>
<tr><td>Flecainide, propafenone (IC)</td><td>Rhythm control in selected atrial fibrillation. An AV nodal blocker lowers the risk of 1:1 flutter</td></tr>
</tbody></table></div>
<p class="key">No class IC after a myocardial infarction or in significant structural heart disease.</p>`
    },
    {
      h: "Class II: beta blockers", s: "15, 16", b: `
<p>Less β1 signaling, less cAMP: slower SA node and AV conduction. Good for <b>rate control</b> and arrhythmias driven by adrenaline.</p>
<ul>
<li><b>Esmolol</b>: IV, very short, broken down by esterases. Easy to adjust on a monitor.</li>
<li><b>Metoprolol</b>: oral and IV.</li>
<li>Bradycardia, hypotension, bronchospasm. Avoid or be careful in acute decompensated heart failure and advanced AV block.</li>
</ul>`
    },
    {
      h: "Class III: potassium channel blockers", s: "17 to 21", b: `
<p>They delay repolarization and lengthen the refractory period, so reentry is broken. Check the QT with many of them.</p>
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>Amiodarone</td><td>Blocks several channels. Very long half-life. Toxic to <b>lungs, thyroid, liver, eyes</b></td></tr>
<tr><td>Dronedarone</td><td>Only nonpermanent AF. Avoid in permanent AF and severe or recently decompensated heart failure. Liver injury</td></tr>
<tr><td>Sotalol</td><td>Also a nonselective beta blocker. Cleared by the kidney. Torsades</td></tr>
<tr><td>Dofetilide</td><td>Selective IKr block. Start in a monitored hospital (US label)</td></tr>
<tr><td>Ibutilide</td><td>IV, converts atrial flutter or AF</td></tr>
</tbody></table></div>
<p>With dofetilide and ibutilide, correct low potassium and magnesium first.</p>`
    },
    {
      h: "Class IV, adenosine, digoxin, magnesium", s: "22 to 25", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How it works</th><th>Use</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Verapamil, diltiazem</td><td>Block L-type Ca<sup>2+</sup>, slow the AV node</td><td>Some SVTs, rate control in AF</td><td>Avoid in <b>pre-excited AF</b> and systolic heart failure</td></tr>
<tr><td>Adenosine</td><td>A1 receptors, stops AV conduction for a moment</td><td>Regular narrow-complex tachycardia that needs the AV node</td><td>Fast IV push. Flushing, chest discomfort, bronchospasm. Not in irregular pre-excited tachycardia</td></tr>
<tr><td>Digoxin</td><td>Blocks Na<sup>+</sup>/K<sup>+</sup>-ATPase, more vagal effect</td><td>Slows the AV node, mostly at rest</td><td>Nausea, vision, arrhythmias. Severe: digoxin immune <b>Fab</b></td></tr>
<tr><td>Magnesium IV</td><td></td><td><b>Torsades de pointes</b></td><td>Also correct potassium</td></tr>
</tbody></table></div>`
    },
    {
      h: "What to do in a tachycardia", s: "26 to 29", b: `
<ol>
<li><b>No pulse</b> (VT or VF): resuscitation and defibrillation.</li>
<li><b>Pulse but unstable</b>: urgent synchronized cardioversion.</li>
<li><b>Stable, regular, narrow</b>: vagal maneuvers or adenosine.</li>
<li><b>Wide and unclear</b>: treat it with care, as possible VT.</li>
</ol>
<h4>Atrial fibrillation</h4>
<p>Rate or rhythm control depends on the patient. For fast AF with preserved ventricular function, a beta blocker or diltiazem may fit. <b>Decide on anticoagulation separately</b>, even if the rhythm is back to normal. Catheter ablation is an option.</p>
<h4>Drug-induced torsades</h4>
<p>Stop the drug, correct electrolytes, give IV <b>magnesium</b>. If unstable or pulseless: electrical therapy at once.</p>`
    },
    {
      h: "Angina: supply and demand", s: "30, 31", b: `
<div class="two">
<div><h4>Demand</h4><ul><li>Heart rate</li><li>Contractility</li><li>Wall stress</li></ul></div>
<div><h4>Supply</h4><ul><li>Coronary perfusion</li><li>Oxygen content of arterial blood</li></ul></div>
</div>
<div class="tbl"><table>
<thead><tr><th>Type</th><th>Problem</th></tr></thead>
<tbody>
<tr><td>Stable exertional</td><td>Demand rises, fixed stenosis limits flow</td></tr>
<tr><td>Vasospastic</td><td>Coronary artery spasm, often at rest with brief ST elevation</td></tr>
<tr><td>Microvascular</td><td>Small coronary vessels don't work well</td></tr>
</tbody></table></div>
<p class="key">New or worse pain at rest: rule out an acute coronary syndrome.</p>`
    },
    {
      h: "Nitrates", s: "33 to 36", b: `
<p>NO → soluble guanylyl cyclase → cGMP. <b>Veins dilate</b>, preload and wall stress fall. Coronary dilation can relieve spasm.</p>
<ul>
<li><b>Nitroglycerin</b>: under the tongue for an attack, patch for prevention. Swallowed, it is lost in the first pass.</li>
<li><b>Isosorbide dinitrate</b> becomes active metabolites in the liver. <b>Isosorbide mononitrate</b> has more predictable oral absorption.</li>
<li>Headache, flushing, hypotension, reflex tachycardia.</li>
<li><b>Tolerance</b>: leave a daily low-nitrate interval.</li>
</ul>
<p class="key">Never with PDE5 inhibitors or riociguat: severe hypotension.</p>`
    },
    {
      h: "Other antianginal drugs", s: "37 to 43", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Effect</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Beta blockers</td><td>Slower, weaker beat, longer diastole</td><td>Don't stop suddenly. <b>Not alone in vasospastic angina</b></td></tr>
<tr><td>Amlodipine, long-acting nifedipine</td><td>Dilate arteries, less afterload</td><td>Ankle edema, headache, flushing. No short-acting nifedipine for routine use</td></tr>
<tr><td>Verapamil, diltiazem</td><td>Slow the heart and dilate</td><td>Not in reduced-EF heart failure. Danger with beta blockers</td></tr>
<tr><td>Ranolazine</td><td>Blocks the late Na<sup>+</sup> current. Hardly changes rate or pressure</td><td>Long QT, dizziness, constipation, CYP3A, liver</td></tr>
<tr><td>Ivabradine</td><td>Blocks the funny current, slows the SA node</td><td>Needs sinus rhythm. Bradycardia, light flashes, AF</td></tr>
<tr><td>Nicorandil</td><td>Opens K<sup>+</sup> channels plus a nitrate-like effect</td><td>Serious <b>ulcers</b> in the mouth or gut</td></tr>
<tr><td>Trimetazidine</td><td>Changes the heart's energy use</td><td>Not in Parkinsonism or movement disorders</td></tr>
</tbody></table></div>`
    },
    {
      h: "Choosing treatment for angina", s: "44 to 48", b: `
<ul>
<li>Common first choice: <b>beta blocker or calcium channel blocker</b>. If symptoms stay, add or switch class.</li>
<li><b>Exertional angina with a fast heart</b>: beta blocker, if nothing speaks against it, plus a rescue drug.</li>
<li><b>Vasospastic angina</b>: calcium channel blocker first. Add a long-acting nitrate if needed. Ask about smoking and vasoconstricting substances.</li>
<li><b>Prevention is separate</b>: relief of pain doesn't necessarily prevent an infarction. Statins and risk-factor control do the long-term work, plus antiplatelet drugs in established coronary disease.</li>
</ul>`
    }
  ],
  cards: [
    ["Phase 0 in heart muscle and in the nodes", "Muscle: sodium. SA and AV node: L-type calcium.", "3, 4"],
    ["Phase 3: which ion?", "Potassium flows out.", "3"],
    ["Which current helps phase 4 in the pacemaker?", "The funny current.", "4"],
    ["When do early afterdepolarizations occur?", "When repolarization is prolonged.", "5"],
    ["When do delayed afterdepolarizations occur?", "After calcium overload.", "5"],
    ["What does a wide QRS suggest?", "Sodium channel blockade.", "6"],
    ["Class I to IV in one line", "I sodium, II beta, III potassium, IV calcium.", "7"],
    ["What is use dependence?", "The drug blocks more at faster heart rates.", "8"],
    ["Three class IA drugs", "Quinidine, procainamide, disopyramide.", "9"],
    ["Procainamide: long-term problem", "Drug-induced lupus.", "10"],
    ["Active metabolite of procainamide", "N-acetylprocainamide, with class III activity.", "10"],
    ["Quinidine and digoxin", "Quinidine inhibits P-glycoprotein and can raise digoxin.", "11"],
    ["Lidocaine: use and main toxicity", "IV for selected acute ventricular arrhythmias. Neurologic toxicity.", "13"],
    ["When must class IC drugs be avoided?", "After myocardial infarction or in significant structural heart disease.", "14"],
    ["Which beta blocker is broken down by esterases?", "Esmolol.", "16"],
    ["Amiodarone: four organs to watch", "Lungs, thyroid, liver, eyes.", "18"],
    ["Dronedarone: avoid in", "Permanent AF and severe or recently decompensated heart failure.", "19"],
    ["Sotalol: two actions", "Nonselective beta blocker and potassium channel blocker.", "20"],
    ["Ibutilide", "IV drug that can convert atrial flutter or AF. Risk of torsades.", "21"],
    ["Adenosine: receptor and use", "A1. Ends many regular narrow-complex tachycardias that depend on the AV node.", "23"],
    ["Digoxin: mechanism", "Blocks Na⁺/K⁺-ATPase and increases vagal influence.", "24"],
    ["Antidote for severe digoxin toxicity", "Digoxin immune Fab.", "24"],
    ["Key drug in torsades de pointes", "IV magnesium.", "25, 29"],
    ["Unstable tachycardia with a pulse", "Urgent synchronized cardioversion.", "27"],
    ["Three factors that set oxygen demand", "Heart rate, contractility, wall stress.", "30"],
    ["How do nitrates reduce demand?", "Venodilation lowers preload and wall stress.", "33"],
    ["Why isn't nitroglycerin swallowed for an attack?", "Extensive first-pass metabolism.", "34"],
    ["How do you prevent nitrate tolerance?", "A daily low-nitrate interval.", "36"],
    ["Drugs that must not be combined with nitrates", "PDE5 inhibitors and riociguat.", "36"],
    ["Which antianginal is wrong as the only drug in vasospastic angina?", "A beta blocker.", "37"],
    ["Ranolazine: mechanism", "Blocks the late inward sodium current.", "41"],
    ["Ivabradine needs which rhythm?", "Sinus rhythm.", "42"],
    ["Nicorandil: serious adverse effect", "Mucosal or gastrointestinal ulcers.", "43"],
    ["Who shouldn't take trimetazidine?", "Patients with Parkinsonian or movement disorders.", "43"],
    ["First-line drugs in vasospastic angina", "Calcium channel blockers.", "45"]
  ],
  quiz: [
    { q: "Which ion carries phase 0 in the AV node?", o: ["Calcium", "Sodium", "Potassium", "Chloride"], why: "Nodal phase 0 uses L-type calcium channels, so class IV drugs slow the node.", s: "4, 22" },
    { q: "A patient had a myocardial infarction last year. Which drug should be avoided for his atrial fibrillation?", o: ["Flecainide", "Metoprolol", "Amiodarone", "Digoxin"], why: "Class IC drugs are avoided after an infarction and in structural heart disease.", s: "14" },
    { q: "Which drug belongs to class IB?", o: ["Lidocaine", "Procainamide", "Propafenone", "Sotalol"], why: "Lidocaine and mexiletine are IB.", s: "12" },
    { q: "Which test follow-up fits amiodarone?", o: ["Thyroid and liver function", "Uric acid and glucose", "Lithium and calcium", "Hemoglobin and iron"], why: "Also check the ECG and ask about lung symptoms.", s: "18" },
    { q: "A stable patient has a regular narrow-complex tachycardia. Vagal maneuvers fail. What next?", o: ["Rapid IV adenosine", "Defibrillation", "Oral flecainide", "IV lidocaine"], why: "Adenosine briefly stops AV nodal conduction.", s: "23, 27" },
    { q: "Which patient shouldn't get verapamil?", o: ["One with pre-excited atrial fibrillation", "One with vasospastic angina", "One with stable angina and hypertension", "One with a regular SVT"], why: "It is also avoided in significant systolic heart failure.", s: "22, 38" },
    { q: "A patient on sotalol gets polymorphic VT with a long QT. Which drug is key?", o: ["IV magnesium", "IV verapamil", "More sotalol", "Ivabradine"], why: "Stop the offending drug and correct potassium and magnesium.", s: "25, 29" },
    { q: "Why is sotalol riskier in kidney disease?", o: ["It is cleared by the kidneys, so QT prolongation increases", "It is destroyed by dialysis", "It blocks aldosterone", "It turns into NAPA"], why: "NAPA is the metabolite of procainamide.", s: "10, 20" },
    { q: "A patient on long-term procainamide has joint pain and a rash. What is likely?", o: ["Drug-induced lupus", "Cinchonism", "Thyroid toxicity", "Digoxin toxicity"], why: "Cinchonism belongs to quinidine.", s: "10, 11" },
    { q: "Anticoagulation in atrial fibrillation depends on:", o: ["Stroke risk, separate from the rhythm", "Whether sinus rhythm is back", "Heart rate only", "The size of the QRS"], why: "The slides say to assess stroke risk independently.", s: "26, 28" },
    { q: "How do nitrates mainly relieve stable angina?", o: ["They dilate veins and lower preload", "They slow the SA node", "They block β1 receptors", "They raise contractility"], why: "Less wall stress means less oxygen demand.", s: "33" },
    { q: "A man takes sildenafil. Which drug could cause severe hypotension with it?", o: ["Nitroglycerin", "Ranolazine", "Metoprolol", "Ivabradine"], why: "Nitrates must not be combined with PDE5 inhibitors or riociguat.", s: "36" },
    { q: "Pain at rest at night with brief ST elevation. Which preventive drug fits?", o: ["Diltiazem", "Propranolol alone", "Flecainide", "Digoxin"], why: "Calcium channel blockers are first-line for vasospasm. Beta blockers alone are generally avoided.", s: "37, 45, 48" },
    { q: "Which antianginal drug hardly changes heart rate and blood pressure?", o: ["Ranolazine", "Metoprolol", "Verapamil", "Nitroglycerin"], why: "It blocks the late sodium current. Watch the QT.", s: "41" },
    { q: "Which drug causes light flashes (luminous phenomena)?", o: ["Ivabradine", "Nicorandil", "Amlodipine", "Trimetazidine"], why: "It also causes bradycardia and can lead to AF.", s: "42" },
    { q: "A patient with tachycardia has a pulse but is hypotensive and confused. What is the priority?", o: ["Synchronized cardioversion", "Oral metoprolol", "Wait for blood results", "Thyroid tests"], why: "Hemodynamic instability needs urgent electrical treatment.", s: "27" }
  ],
  drills: [
    {
      type: "sort", title: "Which Vaughan Williams class?", how: "Choose the class for each drug.", s: "7 to 22",
      options: ["Class I", "Class II", "Class III", "Class IV"],
      items: [["Disopyramide", "Class I"], ["Mexiletine", "Class I"], ["Propafenone", "Class I"], ["Esmolol", "Class II"], ["Metoprolol", "Class II"], ["Dofetilide", "Class III"], ["Ibutilide", "Class III"], ["Dronedarone", "Class III"], ["Verapamil", "Class IV"], ["Diltiazem", "Class IV"]]
    },
    {
      type: "order", title: "Phases of the action potential", how: "Put the events in heart muscle in order, from phase 0 to phase 4.", s: "3",
      items: ["Sodium rushes in", "Potassium flows out briefly", "Calcium in balances potassium out", "Potassium repolarizes the cell", "Resting potential"]
    },
    {
      type: "sort", title: "Which adverse effect fits?", how: "Choose the drug behind each problem.", s: "10, 11, 18, 43",
      options: ["Amiodarone", "Procainamide", "Quinidine", "Nicorandil"],
      items: [["Lung toxicity", "Amiodarone"], ["Thyroid disease", "Amiodarone"], ["Eye toxicity", "Amiodarone"], ["Drug-induced lupus", "Procainamide"], ["Cinchonism", "Quinidine"], ["Higher digoxin levels", "Quinidine"], ["Gut ulcers", "Nicorandil"]]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Rapid IV push for SVT", ["adenosine"], "23"], ["Under the tongue for an angina attack", ["nitroglycerin", "glyceryl trinitrate", "gtn"], "34"], ["Blocks the late sodium current", ["ranolazine"], "41"], ["Blocks the funny current", ["ivabradine"], "42"], ["IV class IB drug", ["lidocaine", "lignocaine"], "13"], ["Beta blocker plus class III action", ["sotalol"], "20"], ["Treats torsades de pointes", ["magnesium", "iv magnesium", "magnesium sulfate"], "25"], ["Narrow therapeutic index, treated with Fab in toxicity", ["digoxin"], "24"]]
    }
  ],
  match: [
    ["Flecainide", "Not after a myocardial infarction"], ["Lidocaine", "Neurologic toxicity"], ["Amiodarone", "Lung and thyroid toxicity"], ["Adenosine", "Flushing and brief chest discomfort"], ["Digoxin", "Nausea and visual disturbances"], ["Procainamide", "Drug-induced lupus with long use"],
    ["Stable angina", "Fixed stenosis, pain on effort"], ["Vasospastic angina", "Coronary spasm, often at rest"], ["Microvascular angina", "Small coronary vessels don't work well"], ["Ranolazine", "Late sodium current"], ["Ivabradine", "Funny current"], ["Trimetazidine", "Avoid in movement disorders"]
  ],
  exam: [
    {
      q: "Name the four Vaughan Williams classes with their target and one drug each.", m: 4, s: "7 to 22",
      p: [["Class I: sodium channels, e.g. lidocaine, flecainide or procainamide", 1], ["Class II: beta receptors, e.g. metoprolol or esmolol", 1], ["Class III: mainly potassium channels, e.g. amiodarone or sotalol", 1], ["Class IV: L-type calcium channels, verapamil or diltiazem", 1]]
    },
    {
      q: "Compare class IA, IB and IC: effect, one drug and one important risk each.", m: 6, s: "9 to 14",
      p: [["IA: moderate sodium block plus potassium block, longer QT", 1], ["IA example and risk: e.g. procainamide with lupus or torsades", 1], ["IB: acts on inactivated channels and leaves them quickly", 1], ["IB example and risk: lidocaine or mexiletine, neurologic toxicity", 1], ["IC: slows conduction markedly", 1], ["IC example and risk: flecainide or propafenone, dangerous after infarction or in structural heart disease", 1]]
    },
    {
      q: "Describe the toxicity of amiodarone and how you monitor it.", m: 5, s: "18",
      p: [["Pulmonary toxicity", 1], ["Thyroid toxicity", 1], ["Liver or eye toxicity", 1], ["Very long half-life with accumulation in tissues", 1], ["Monitor ECG, thyroid and liver function and ask about lung symptoms", 1]]
    },
    {
      q: "A patient on a QT-prolonging drug develops torsades de pointes. What do you do?", m: 4, s: "25, 29",
      p: [["Stop the offending drug", 1], ["Correct potassium and magnesium", 1], ["Give IV magnesium", 1], ["Immediate electrical therapy if unstable or pulseless", 1]]
    },
    {
      q: "Explain how nitrates, beta blockers and dihydropyridines each relieve angina.", m: 6, s: "33, 37 to 39",
      p: [["Nitrates act through NO and cGMP", 1], ["Venodilation lowers preload and wall stress", 1], ["Beta blockers lower heart rate and contractility", 1], ["They lengthen diastole and reduce oxygen demand", 1], ["Dihydropyridines dilate arteries", 1], ["They reduce afterload or relieve coronary spasm", 1]]
    },
    {
      q: "How does the treatment of vasospastic angina differ from stable exertional angina?", m: 4, s: "37, 45, 47, 48",
      p: [["Vasospastic: calcium channel blocker first", 1], ["Long-acting nitrates may be added", 1], ["Beta blockers alone are generally avoided in vasospasm", 1], ["Exertional angina: beta blocker (or calcium channel blocker) to reduce demand", 1]]
    }
  ]
};
