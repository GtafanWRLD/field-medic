// Pharmacology 2: Sympatholytics. Everything here comes from the 25 lecture slides.
// The file stops before the effects, uses and toxicity of beta blockers. Those two sections come from
// Pharmacology 4, 11 and 12, and each line names its lecture and slide.
module.exports = {
  id: "sympatholytics",
  notes: [
    {
      h: "The big picture", s: "2, 3", b: `
<p>Sympatholytics here means drugs that <b>block adrenoceptors</b>. They are antagonists or partial agonists, and most are reversible and competitive. Alpha and beta blockers have very different effects and uses, so learn them separately.</p>
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Subgroup</th><th>Prototype</th></tr></thead>
<tbody>
<tr><td>Alpha blockers</td><td>Nonselective, irreversible</td><td>Phenoxybenzamine</td></tr>
<tr><td></td><td>Nonselective, reversible</td><td>Phentolamine</td></tr>
<tr><td></td><td>α1 selective</td><td>Prazosin</td></tr>
<tr><td></td><td>α2 selective</td><td>Yohimbine</td></tr>
<tr><td>Beta blockers</td><td>Nonselective</td><td>Propranolol</td></tr>
<tr><td></td><td>β1 selective</td><td>Metoprolol</td></tr>
<tr><td></td><td>β2 selective</td><td>Butoxamine</td></tr>
</tbody></table></div>`
    },
    {
      h: "Alpha blockers: the groups", s: "3, 4, 6", b: `
<p>They are sorted by α1 or α2 selectivity, by reversibility and by how long they act.</p>
<ul>
<li><b>Phenoxybenzamine</b>: irreversible and long acting. The only irreversible adrenoceptor blocker in clinical use. Slightly α1 selective.</li>
<li><b>Phentolamine</b>: competitive and reversible. Doesn't distinguish α1 from α2.</li>
<li><b>Prazosin</b>: highly α1 selective and reversible. <b>Doxazosin, terazosin and tamsulosin</b> are similar.</li>
<li><b>Yohimbine and rauwolscine</b>: α2 selective, mainly used in research.</li>
</ul>
<h4>Why reversibility matters</h4>
<p>Phenoxybenzamine binds <b>covalently</b>, so its block is insurmountable. The others are competitive, so enough agonist can overcome them. In <b>pheochromocytoma</b> the tumor can release huge amounts of catecholamines, and that may overcome a reversible block.</p>`
    },
    {
      h: "Pharmacokinetics of alpha blockers", s: "5", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How long it acts</th></tr></thead>
<tbody>
<tr><td>Phenoxybenzamine</td><td>About 48 h, although its half-life is short</td></tr>
<tr><td>Phentolamine, oral</td><td>2 to 4 h</td></tr>
<tr><td>Phentolamine, parenteral</td><td>20 to 40 min</td></tr>
<tr><td>Prazosin and other α1 blockers</td><td>8 to 24 h</td></tr>
</tbody></table></div>
<p>All alpha blockers work by mouth and by injection, but phentolamine is rarely given orally.</p>
<p class="key">Phenoxybenzamine lasts far longer than its half-life because it is bound covalently to the receptor.</p>`
    },
    {
      h: "What nonselective alpha blockers do", s: "7", b: `
<ul>
<li>Vascular tone falls, so <b>arterial and venous pressure both drop</b>.</li>
<li>There is no significant direct effect on the heart.</li>
<li>The fall in mean arterial pressure triggers a <b>baroreceptor reflex tachycardia</b>.</li>
</ul>
<p class="key">The tachycardia can be exaggerated. α2 receptors on cardiac nerve endings normally hold back norepinephrine release, and these drugs block them too.</p>`
    },
    {
      h: "Epinephrine reversal", s: "8, 9, 11", b: `
<p>A large dose of epinephrine normally <b>raises</b> blood pressure through α receptors. After an alpha blocker the same dose <b>lowers</b> it, because only the β2 vasodilation is left.</p>
<div class="tbl"><table>
<thead><tr><th>Agonist</th><th>Before alpha blockade</th><th>After alpha blockade</th></tr></thead>
<tbody>
<tr><td>Epinephrine (large dose)</td><td>Pressure rises</td><td>Pressure falls: <b>reversed</b></td></tr>
<tr><td>Phenylephrine</td><td>Pressure rises</td><td>Little change: <b>suppressed</b>, not reversed</td></tr>
</tbody></table></div>
<p>Phenylephrine and norepinephrine don't show reversal, because they lack enough β2 effect.</p>
<p>It can also turn up as <b>orthostatic hypotension</b> with drugs that block α receptors as a side effect, such as some phenothiazine antipsychotics and some antihistamines.</p>`
    },
    {
      h: "Selective α1 blockers", s: "10, 16", b: `
<p>Prazosin and its relatives block vascular α1 receptors much better than the α2 receptors on cardiac sympathetic nerve endings. So blood pressure falls with <b>much less reflex tachycardia</b>. They also relax smooth muscle in the <b>prostate</b>.</p>
<div class="two">
<div><h4>Hypertension</h4><ul><li>Prazosin</li><li>Doxazosin</li><li>Terazosin</li></ul></div>
<div><h4>Benign prostatic hyperplasia</h4><ul><li>The same three</li><li>Tamsulosin</li><li>Silodosin</li></ul></div>
</div>
<p>In BPH they reduce urinary hesitancy and prevent urinary retention.</p>`
    },
    {
      h: "Uses of nonselective alpha blockers", s: "12 to 15", b: `
<h4>Pheochromocytoma, before surgery</h4>
<p>This is the best-documented use. Patients may have severe hypertension and low blood volume, and both should be corrected before surgery. <b>Phenoxybenzamine</b> is usually used to prepare the patient. <b>Phentolamine</b> is sometimes used during the operation.</p>
<h4>Other uses</h4>
<ul>
<li><b>Carcinoid tumor</b>: phenoxybenzamine, because it also blocks serotonin receptors.</li>
<li><b>Mastocytosis</b>: phenoxybenzamine, because it also blocks H1 receptors.</li>
<li><b>Leaked norepinephrine</b> or another strong α agonist in the tissue: phentolamine is infiltrated to prevent ischemia and necrosis.</li>
<li><b>Overdose</b> of amphetamine, cocaine or phenylpropanolamine: the hypertension usually responds well to alpha blockers.</li>
<li><b>Clonidine stopped suddenly</b>: the rebound hypertension is often treated with phentolamine.</li>
<li><b>Raynaud phenomenon</b>: sometimes responds, but this isn't well documented.</li>
<li><b>Erectile dysfunction</b>: phentolamine or yohimbine by direct injection. Oral phosphodiesterase inhibitors are used more often.</li>
</ul>`
    },
    {
      h: "Toxicity of alpha blockers", s: "11, 18", b: `
<ul>
<li><b>Orthostatic hypotension</b>: pressure drops when standing, because blood pools in the veins.</li>
<li><b>Marked reflex tachycardia</b> with the nonselective drugs. It is less common and milder with α1-selective ones. In coronary disease it can bring on <b>angina</b>.</li>
<li><b>Nausea and vomiting</b> with some of them by mouth.</li>
</ul>
<p>Phentolamine also dilates vessels in ways that don't depend on α receptors.</p>
<p class="key">First-dose effect: α1 blockers can cause an exaggerated drop in pressure on standing after the first dose. Start with a small dose, taken just before bed.</p>`
    },
    {
      h: "Beta blockers: how they are classified", s: "19, 20, 21", b: `
<p>All beta blockers in clinical use are <b>competitive antagonists</b>, and <b>propranolol</b> is the prototype. They are grouped by four things: β1 selectivity, partial agonist activity, local anesthetic action and lipid solubility. Metoprolol and betaxolol seem to be inverse agonists.</p>
<div class="two">
<div><h4>β1 selective</h4><ul><li>Acebutolol</li><li>Atenolol</li><li>Esmolol</li><li>Metoprolol</li></ul></div>
<div><h4>Nonselective</h4><ul><li>Nadolol</li><li>Propranolol</li><li>Timolol</li></ul></div>
</div>
<p class="key">Memory aid from the slides: names starting with A to M are β1 selective, except the ones starting with C.</p>
<p>β1 selectivity may help in <b>asthma</b>, because working β2 receptors are needed to prevent bronchospasm.</p>
<ul>
<li><b>Labetalol and carvedilol</b> block both α and β receptors. Different isomers do each job.</li>
<li><b>Nebivolol</b> is β1 selective, depending on dose, and also dilates vessels by releasing nitric oxide from the endothelium.</li>
</ul>`
    },
    {
      h: "Partial agonists and local anesthetic action", s: "11, 22, 23", b: `
<h4>Partial agonist activity (ISA)</h4>
<p>ISA means intrinsic sympathomimetic activity. <b>Pindolol and acebutolol</b> have it. In theory they are less likely to cause bronchospasm in asthma. A full antagonist such as propranolol is more likely to cause severe bronchospasm in airway disease.</p>
<h4>Local anesthetic activity (MSA)</h4>
<p>MSA means membrane-stabilizing activity, typical of <b>propranolol</b>. It is a disadvantage in eye drops: it weakens the protective reflexes and raises the risk of <b>corneal ulceration</b>. <b>Timolol</b> doesn't have it, which is why it suits glaucoma.</p>`
    },
    {
      h: "Beta blocker table and pharmacokinetics", s: "24, 25", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Selectivity</th><th>Partial agonist</th><th>Local anesthetic</th><th>Lipid solubility</th><th>Half-life</th></tr></thead>
<tbody>
<tr><td>Acebutolol</td><td>β1</td><td>Yes</td><td>Yes</td><td>Low</td><td>3 to 4 h</td></tr>
<tr><td>Atenolol</td><td>β1</td><td>No</td><td>No</td><td>Low</td><td>6 to 9 h</td></tr>
<tr><td>Carvedilol (also α)</td><td>None</td><td>No</td><td>No</td><td>Moderate</td><td>7 to 10 h</td></tr>
<tr><td>Esmolol</td><td>β1</td><td>No</td><td>No</td><td>Low</td><td>10 min, IV only</td></tr>
<tr><td>Labetalol (also α)</td><td>None</td><td>Yes, β2 only</td><td>Yes</td><td>Low</td><td>5 h</td></tr>
<tr><td>Metoprolol</td><td>β1</td><td>No</td><td>Yes</td><td>Moderate</td><td>3 to 4 h</td></tr>
<tr><td>Nadolol</td><td>None</td><td>No</td><td>No</td><td>Low</td><td>14 to 24 h</td></tr>
<tr><td>Nebivolol (also NO)</td><td>β1 at low doses</td><td>No</td><td>No</td><td>Low</td><td>11 to 20 h</td></tr>
<tr><td>Pindolol</td><td>None</td><td>Yes</td><td>Yes</td><td>Moderate</td><td>3 to 4 h</td></tr>
<tr><td>Propranolol</td><td>None</td><td>No</td><td>Yes</td><td>High</td><td>3.5 to 6 h</td></tr>
<tr><td>Timolol</td><td>None</td><td>No</td><td>No</td><td>Moderate</td><td>4 to 5 h</td></tr>
</tbody></table></div>
<ul>
<li><b>Esmolol</b>: a short-acting ester, given only parenterally.</li>
<li><b>Nadolol</b>: the longest acting.</li>
<li><b>Acebutolol, atenolol and nadolol</b> are less lipid soluble, so they probably enter the brain less.</li>
</ul>
<p><b>Slide note:</b> This file ends here, at slide 25. The slides on what beta blockers do, what they treat and their side effects are missing. The next two sections fill the gap from Pharmacology 4, 11 and 12. No lecture explains how timolol lowers eye pressure.</p>`
    },
    {
      h: "Beta blockers: effects and uses (from other lectures)", s: "20, 21, 23", b: `
<h4>What they do</h4>
<ul>
<li><b>Heart</b>: rate, contractility and blood pressure fall. Diastole gets longer and the heart needs less oxygen (Pharmacology 12, slide 37).</li>
<li><b>Conduction</b>: less β1 signaling and less cAMP, so the SA node fires more slowly and the AV node conducts more slowly (Pharmacology 12, slide 15).</li>
<li><b>Kidney</b>: less renin (Pharmacology 11, slide 27).</li>
</ul>
<h4>What they treat</h4>
<div class="tbl"><table>
<thead><tr><th>Use</th><th>Details</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Hypertension</td><td>Best when there is also a heart reason. Usually <b>not the only first drug</b> in uncomplicated hypertension. <b>Labetalol</b> in pregnancy. Labetalol or esmolol IV in some acute cases</td><td>Pharmacology 11, slides 9, 28, 30, 36, 41</td></tr>
<tr><td>Angina</td><td><b>Exertional</b> angina and selected patients after an infarction. Not alone in <b>vasospastic</b> angina</td><td>Pharmacology 12, slide 37</td></tr>
<tr><td>Arrhythmia</td><td>Rate control, as in atrial fibrillation, and arrhythmias driven by adrenergic tone. Metoprolol, esmolol</td><td>Pharmacology 12, slides 15, 28</td></tr>
<tr><td>Chronic heart failure</td><td><b>Bisoprolol, carvedilol, metoprolol succinate</b>. They slow the progression. No value in <b>acute</b> failure</td><td>Pharmacology 11, slide 28. Pharmacology 4, slide 22</td></tr>
<tr><td>Glaucoma</td><td>Timolol eye drops</td><td>This lecture, slide 23</td></tr>
</tbody></table></div>
<p><b>Slide note:</b> For chronic heart failure, Pharmacology 4, slide 22, names carvedilol, labetalol and metoprolol. Pharmacology 11, slide 28, names bisoprolol, carvedilol and metoprolol succinate. Learn the list from Pharmacology 11.</p>`
    },
    {
      h: "Beta blockers: side effects (from other lectures)", s: "20, 22", b: `
<ul>
<li><b>Bradycardia and hypotension</b> (Pharmacology 12, slide 15).</li>
<li><b>Bronchospasm</b>, above all with nonselective drugs (Pharmacology 11, slide 29).</li>
<li><b>Fatigue</b> and less tolerance for exercise (Pharmacology 11, slide 29).</li>
<li>Take care in patients who can get <b>hypoglycemia</b>, because they may notice it less (Pharmacology 11, slide 29).</li>
<li><b>Labetalol and carvedilol</b> also block α1, so watch for orthostatic symptoms (Pharmacology 11, slide 30).</li>
</ul>
<h4>When to be careful</h4>
<ul>
<li>Avoid them or take great care in <b>acute decompensated heart failure</b> and <b>advanced AV block</b> (Pharmacology 12, slide 16).</li>
<li>With <b>verapamil or diltiazem</b> they can cause severe bradycardia or AV block (Pharmacology 12, slide 40).</li>
<li><b>Sotalol</b> also blocks potassium channels: long QT and torsades, more so with poor kidney function (Pharmacology 12, slide 20).</li>
</ul>
<p class="key">Never stop a beta blocker suddenly (Pharmacology 11, slide 29, and Pharmacology 12, slide 37).</p>`
    }
  ],
  cards: [
    ["Only irreversible adrenoceptor blocker in clinical use", "Phenoxybenzamine.", "3"],
    ["Phentolamine: type of block", "Competitive and reversible. It doesn't distinguish α1 from α2.", "3"],
    ["Prazosin: selectivity", "Highly α1 selective and reversible.", "4"],
    ["Three drugs similar to prazosin", "Doxazosin, terazosin, tamsulosin.", "4"],
    ["α2-selective blockers", "Yohimbine and rauwolscine. Mainly for research.", "4"],
    ["Why does phenoxybenzamine act for about 48 h?", "It binds covalently to its receptor, even though its half-life is short.", "5"],
    ["Phentolamine: duration of action", "2 to 4 h orally, 20 to 40 min parenterally.", "5"],
    ["Prazosin and other α1 blockers: duration", "8 to 24 h.", "5"],
    ["Why might a reversible alpha blocker fail in pheochromocytoma?", "The tumor can release so much catecholamine that it overcomes the block.", "6"],
    ["Nonselective alpha blockers: effect on pressure", "Vascular tone falls, so arterial and venous pressure both fall.", "7"],
    ["Why do nonselective alpha blockers cause tachycardia?", "Baroreceptor reflex, made worse because α2 receptors that limit norepinephrine release are blocked too.", "7"],
    ["What is epinephrine reversal?", "After alpha blockade, a large dose of epinephrine lowers blood pressure instead of raising it.", "8"],
    ["Which receptor causes the pressure drop in epinephrine reversal?", "β2, by vasodilation.", "8"],
    ["Why is there no reversal with phenylephrine?", "It has no β action, so the response is only suppressed.", "9"],
    ["Why do α1-selective blockers cause less reflex tachycardia?", "They leave the α2 receptors on cardiac sympathetic nerve endings mostly free.", "10"],
    ["Best-documented use of nonselective alpha blockers", "Preparing patients with pheochromocytoma for surgery.", "12"],
    ["Pheochromocytoma: which alpha blocker when?", "Phenoxybenzamine before surgery, phentolamine sometimes during it.", "12"],
    ["Why phenoxybenzamine in carcinoid tumor?", "It also blocks serotonin receptors.", "13"],
    ["Why phenoxybenzamine in mastocytosis?", "It also blocks H1 histamine receptors.", "13"],
    ["Norepinephrine has leaked into the tissue. What do you infiltrate?", "Phentolamine, to prevent ischemia and necrosis.", "14"],
    ["Rebound hypertension after stopping clonidine", "Often treated with phentolamine.", "15"],
    ["α1 blockers used in hypertension", "Prazosin, doxazosin, terazosin.", "16"],
    ["α1 blockers used in BPH", "Prazosin, doxazosin, terazosin, tamsulosin, silodosin.", "16"],
    ["How do you avoid the first-dose effect of α1 blockers?", "A small first dose, taken just before bed.", "18"],
    ["Prototype beta blocker", "Propranolol.", "19"],
    ["Four β1-selective blockers", "Acebutolol, atenolol, esmolol, metoprolol.", "20"],
    ["Three nonselective beta blockers", "Nadolol, propranolol, timolol.", "21"],
    ["Beta blockers that also block α receptors", "Labetalol and carvedilol.", "21"],
    ["What else does nebivolol do?", "It dilates vessels by releasing nitric oxide from the endothelium.", "24"],
    ["Beta blockers with partial agonist activity", "Pindolol and acebutolol. Labetalol too, but only at β2.", "24"],
    ["Why is local anesthetic activity bad in eye drops?", "It weakens protective reflexes and raises the risk of corneal ulceration.", "23"],
    ["Shortest and longest acting beta blockers", "Esmolol (half-life 10 min, IV only) and nadolol (14 to 24 h).", "24"],
    ["Most lipid-soluble beta blocker in the table", "Propranolol.", "24"],
    ["How do beta blockers lower blood pressure?", "β1 block lowers cardiac output and renin release (Pharmacology 11, slide 27).", "19"],
    ["Why do beta blockers help in exertional angina?", "Lower heart rate, contractility and pressure, so the heart needs less oxygen (Pharmacology 12, slide 37).", "19"],
    ["Three beta blockers with evidence in chronic heart failure", "Bisoprolol, carvedilol, metoprolol succinate (Pharmacology 11, slide 28).", "21"],
    ["Beta blocker used for hypertension in pregnancy", "Labetalol (Pharmacology 11, slides 30 and 41).", "21"],
    ["Main side effects of beta blockers", "Bradycardia, hypotension, bronchospasm, fatigue (Pharmacology 11, slide 29, and 12, slide 15).", "22"],
    ["How should a patient come off a beta blocker?", "Never suddenly (Pharmacology 11, slide 29).", "19"]
  ],
  quiz: [
    { q: "Which alpha blocker binds covalently to its receptor?", o: ["Phenoxybenzamine", "Phentolamine", "Prazosin", "Yohimbine"], why: "It is the only irreversible adrenoceptor blocker in clinical use.", s: "3, 6" },
    { q: "Which drug is highly selective for α1 receptors?", o: ["Prazosin", "Phentolamine", "Yohimbine", "Rauwolscine"], why: "Prazosin is the α1-selective prototype. Yohimbine and rauwolscine are α2 selective, and phentolamine is nonselective.", s: "3, 4" },
    { q: "Phenoxybenzamine has a short half-life but acts for about 48 h. Why?", o: ["It is bound covalently to the receptor", "It is stored in fat", "It has a long-acting active metabolite", "It blocks its own elimination"], why: "The receptor stays blocked long after the drug has left the blood.", s: "5" },
    { q: "After phentolamine, a large dose of epinephrine is injected. What happens to blood pressure?", o: ["It falls", "It rises more than usual", "It rises as usual", "It doesn't change"], why: "This is epinephrine reversal. The α response is blocked, so β2 vasodilation wins.", s: "8, 9" },
    { q: "Why doesn't phenylephrine show reversal after alpha blockade?", o: ["It lacks β2 action", "It is broken down too fast", "It blocks α2 receptors", "It acts only on the heart"], why: "Without a β2 effect the pressor response is suppressed but not reversed.", s: "8, 9" },
    { q: "Why can reflex tachycardia be especially strong with nonselective alpha blockers?", o: ["They also block α2 receptors that limit norepinephrine release in the heart", "They stimulate β1 receptors directly", "They block the vagus nerve", "They raise blood volume"], why: "Losing that α2 brake means more norepinephrine is released in the heart.", s: "7" },
    { q: "Which drug is usually used to prepare a patient with pheochromocytoma for surgery?", o: ["Phenoxybenzamine", "Propranolol alone", "Yohimbine", "Tamsulosin"], why: "Phenoxybenzamine is used in the preparatory phase. Phentolamine is sometimes used during surgery.", s: "12" },
    { q: "Norepinephrine from an IV line leaks into the skin. What can prevent tissue damage?", o: ["Infiltrating the area with phentolamine", "Infiltrating the area with phenylephrine", "Oral prazosin at bedtime", "IV esmolol"], why: "Strong α agonists cause severe ischemia and necrosis, which phentolamine can reverse.", s: "14" },
    { q: "A man with BPH has urinary hesitancy. Which drug group fits?", o: ["α1-selective blockers", "α2-selective blockers", "Nonselective beta blockers", "β1-selective blockers"], why: "They relax prostatic smooth muscle. Examples are tamsulosin and silodosin.", s: "10, 16" },
    { q: "How should an α1-selective blocker be started?", o: ["Small first dose just before bed", "Large first dose in the morning", "Only by IV infusion", "Together with epinephrine"], why: "The first dose can cause an exaggerated orthostatic drop in blood pressure.", s: "18" },
    { q: "Which beta blocker is β1 selective?", o: ["Atenolol", "Nadolol", "Propranolol", "Timolol"], why: "Atenolol is β1 selective. The other three are the typical nonselective ones.", s: "20, 21" },
    { q: "A patient with asthma needs a beta blocker. Why might β1 selectivity help?", o: ["Working β2 receptors help prevent bronchospasm", "β1 receptors dilate the bronchi", "β1 blockers are not absorbed", "β2 receptors constrict the bronchi"], why: "Leaving β2 receptors free protects the airways, at least in part.", s: "20" },
    { q: "Which two drugs block both α and β receptors?", o: ["Labetalol and carvedilol", "Pindolol and acebutolol", "Esmolol and nadolol", "Atenolol and timolol"], why: "Their different isomers have α-blocking or β-blocking action.", s: "21" },
    { q: "Why is timolol suitable for glaucoma eye drops?", o: ["It has no local anesthetic activity", "It has strong partial agonist activity", "It is an α2 agonist", "It is an ester with a 10 minute half-life"], why: "Local anesthetic action would weaken protective reflexes and risk corneal ulceration.", s: "23" },
    { q: "Which beta blocker has a half-life of about 10 minutes?", o: ["Esmolol", "Nadolol", "Nebivolol", "Metoprolol"], why: "Esmolol is a short-acting ester used only parenterally.", s: "24, 25" },
    { q: "Which beta blocker is most lipid soluble?", o: ["Propranolol", "Atenolol", "Nadolol", "Acebutolol"], why: "Propranolol is listed as high. The other three are low and probably enter the brain less.", s: "24, 25" },
    { q: "Besides lowering cardiac output, how does β1 blockade reduce blood pressure?", o: ["Less renin is released", "More sodium is lost in the loop", "Calcium channels are blocked", "Bradykinin builds up"], why: "This is in Pharmacology 11, slide 27. Bradykinin builds up with ACE inhibitors.", s: "19" },
    { q: "In which kind of angina should you generally not use a beta blocker alone?", o: ["Vasospastic angina", "Exertional angina", "Angina after an infarction", "Angina with a fast heart rate"], why: "Beta blockers fit exertional angina and selected patients after an infarction. See Pharmacology 12, slides 37 and 47.", s: "19" },
    { q: "In which patient should you avoid a beta blocker or be very careful?", o: ["Advanced AV block", "Stable exertional angina", "Atrial fibrillation with a fast rate", "Stable chronic heart failure"], why: "Beta blockers slow AV conduction. The other three are uses. See Pharmacology 12, slides 15, 16 and 37.", s: "19" },
    { q: "Which drug makes severe bradycardia more likely when it is added to a beta blocker?", o: ["Verapamil", "Amlodipine", "Losartan", "Hydrochlorothiazide"], why: "Verapamil and diltiazem also slow the AV node. See Pharmacology 11, slide 25, and Pharmacology 12, slide 40.", s: "19" }
  ],
  drills: [
    {
      type: "sort", title: "Which kind of alpha blocker?", how: "Choose the group for each drug.", s: "3, 4, 16",
      options: ["Nonselective or irreversible", "α1 selective", "α2 selective"],
      items: [["Phenoxybenzamine", "Nonselective or irreversible"], ["Phentolamine", "Nonselective or irreversible"], ["Prazosin", "α1 selective"], ["Doxazosin", "α1 selective"], ["Terazosin", "α1 selective"], ["Tamsulosin", "α1 selective"], ["Yohimbine", "α2 selective"], ["Rauwolscine", "α2 selective"]]
    },
    {
      type: "sort", title: "Which kind of beta blocker?", how: "Choose the receptors each drug blocks.", s: "21, 24",
      options: ["β1 selective", "Nonselective β", "α and β"],
      items: [["Acebutolol", "β1 selective"], ["Atenolol", "β1 selective"], ["Esmolol", "β1 selective"], ["Metoprolol", "β1 selective"], ["Nadolol", "Nonselective β"], ["Pindolol", "Nonselective β"], ["Propranolol", "Nonselective β"], ["Timolol", "Nonselective β"], ["Carvedilol", "α and β"], ["Labetalol", "α and β"]]
    },
    {
      type: "order", title: "Epinephrine reversal, step by step", how: "Tap the steps in the right order.", s: "8, 11",
      items: ["An alpha blocker is given", "Vascular α receptors are blocked", "A large dose of epinephrine is injected", "Only β2 receptors in the vessels can respond", "Vessels dilate and blood pressure falls"]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Prototype beta blocker", ["propranolol"], "19"], ["Longest-acting beta blocker", ["nadolol"], "25"], ["Beta blocker given only IV", ["esmolol"], "24"], ["Beta blocker that releases nitric oxide", ["nebivolol"], "24"], ["Alpha blocker sometimes used during pheochromocytoma surgery", ["phentolamine"], "12"], ["α1 blocker prototype", ["prazosin"], "4"], ["Used before pheochromocytoma surgery and in mastocytosis", ["phenoxybenzamine"], "12, 13"], ["β2-selective blocker in the classification diagram", ["butoxamine"], "2"]]
    }
  ],
  match: [
    ["Phenoxybenzamine", "Irreversible alpha blocker"], ["Phentolamine", "Reversible nonselective alpha blocker"], ["Tamsulosin", "α1 blocker for BPH"], ["Yohimbine", "α2-selective blocker"], ["Propranolol", "Nonselective beta blocker with high lipid solubility"], ["Esmolol", "Short-acting ester beta blocker"],
    ["Epinephrine reversal", "A pressor response turns into a depressor one"], ["ISA", "Partial agonist activity, as in pindolol"], ["MSA", "Local anesthetic action, as in propranolol"], ["Orthostatic hypotension", "Pressure drops most when standing"], ["Pheochromocytoma", "Tumor that releases catecholamines"], ["Competitive blocker", "Can be overcome with more agonist"]
  ],
  exam: [
    {
      q: "Explain epinephrine reversal and why it doesn't happen with phenylephrine.", m: 5, s: "8, 9",
      p: [["A large dose of epinephrine normally raises blood pressure through α receptors", 1], ["An alpha blocker removes this pressor effect", 1], ["The β2 vasodilation is left unopposed", 1], ["So the same dose now lowers blood pressure", 1], ["Phenylephrine lacks β action, so its effect is suppressed but not reversed", 1]]
    },
    {
      q: "Compare phenoxybenzamine and phentolamine: receptor binding, duration of action and role in pheochromocytoma.", m: 6, s: "3, 5, 6, 12",
      p: [["Phenoxybenzamine binds covalently, so its block is irreversible", 1], ["Phentolamine is a reversible, competitive blocker", 1], ["Phenoxybenzamine acts for about 48 h", 1], ["Phentolamine acts for 2 to 4 h orally or 20 to 40 min parenterally", 1], ["Phenoxybenzamine is used to prepare the patient before surgery", 1], ["Phentolamine is sometimes used during surgery", 1]]
    },
    {
      q: "Why do nonselective alpha blockers cause more tachycardia than prazosin?", m: 4, s: "7, 10",
      p: [["The fall in blood pressure triggers a baroreceptor reflex", 1], ["Presynaptic α2 receptors normally reduce norepinephrine release in the heart", 1], ["Nonselective blockers block these α2 receptors as well, so more norepinephrine is released", 1], ["Prazosin mainly blocks vascular α1 receptors and largely spares α2", 1]]
    },
    {
      q: "Name four clinical uses of nonselective alpha blockers.", m: 4, s: "12 to 15", pick: 4,
      p: [["Preparing for pheochromocytoma surgery, or controlling pressure during it", 1], ["Carcinoid tumor", 1], ["Mastocytosis", 1], ["Local infiltration of a strong α agonist such as norepinephrine", 1], ["Hypertension from overdose of amphetamine, cocaine or phenylpropanolamine", 1], ["Rebound hypertension after stopping clonidine", 1], ["Raynaud phenomenon", 1], ["Erectile dysfunction, by direct injection", 1]]
    },
    {
      q: "Give the main adverse effects of alpha blockers and explain how to start an α1-selective blocker safely.", m: 5, s: "18",
      p: [["Orthostatic hypotension", 1], ["Reflex tachycardia, most marked with nonselective drugs", 1], ["Angina may be brought on in coronary disease, or nausea and vomiting may occur (either one)", 1], ["The first dose can cause an exaggerated orthostatic drop in pressure", 1], ["Start with a small dose just before bed", 1]]
    },
    {
      q: "Beta blockers differ in four properties used to classify them. Name each one and give one drug example for each.", m: 4, s: "19 to 25",
      p: [["β1 selectivity, e.g. atenolol, metoprolol, esmolol or acebutolol", 1], ["Partial agonist activity, e.g. pindolol or acebutolol", 1], ["Local anesthetic (membrane-stabilizing) activity, e.g. propranolol", 1], ["Lipid solubility, e.g. propranolol high, or atenolol or nadolol low", 1]]
    },
    {
      q: "Give three clinical uses of beta blockers, three side effects and one rule for stopping them. (The answer is in Pharmacology 11, slides 27 to 30, and Pharmacology 12, slides 15 and 37.)", m: 7, s: "19 to 23",
      p: [["First use, e.g. exertional angina", 1], ["Second use, e.g. arrhythmia or rate control in atrial fibrillation", 1], ["Third use, e.g. stable chronic heart failure, hypertension or glaucoma", 1], ["Bradycardia, hypotension or AV block", 1], ["Bronchospasm, above all with nonselective drugs", 1], ["Fatigue or poor exercise tolerance", 1], ["Never stop them suddenly", 1]]
    }
  ]
};
