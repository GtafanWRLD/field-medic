// Pharmacology 10: Cholinoceptor-blocking drugs. Everything here comes from the 46 slides in the file.
// Slides printed 47 to 50 are missing from it, so nothing from them is covered here.
module.exports = {
  id: "anticholinergics",
  notes: [
    {
      h: "The big picture", s: "8", b: `
<p>These drugs stop acetylcholine from working. Which receptor they block decides everything.</p>
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Blocks</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Muscarinic antagonists</td><td>M receptors in organs</td><td>Atropine, scopolamine, ipratropium, oxybutynin</td></tr>
<tr><td>Ganglion blockers</td><td>Neuronal nicotinic receptors</td><td>Mecamylamine, hexamethonium</td></tr>
<tr><td>Neuromuscular blockers</td><td>Muscle nicotinic receptors</td><td>Rocuronium, cisatracurium, succinylcholine</td></tr>
</tbody></table></div>
<p class="key">Succinylcholine is the odd one out. It is an agonist that blocks by keeping the muscle depolarized.</p>
<p><b>Slide note:</b> Slides printed 47 to 50 are missing from the file, and nothing in the other lectures replaces them. They came after sugammadex, the last drug, so they were probably cases and the key takeaways.</p>`
    },
    {
      h: "How muscarinic antagonists work", s: "9, 10", b: `
<p>Atropine <b>competes</b> with acetylcholine, so the agonist curve shifts to the <b>right</b>. The effect depends on how many receptors are occupied and how strong the cholinergic tone is.</p>
<div class="two">
<div><h4>Tertiary: enters the brain</h4><ul><li>Atropine</li><li>Scopolamine</li></ul></div>
<div><h4>Quaternary: hardly enters</h4><ul><li>Glycopyrrolate</li><li>Trospium</li></ul></div>
</div>`
    },
    {
      h: "Atropine", s: "11 to 13, 21", b: `
<p>Atropine is <b>nonselective</b>. It takes the vagal brake off the SA and AV nodes and dries up secretions. It spreads widely, also into the brain. In the eye it lasts much longer than in the heart.</p>
<h4>Heart</h4>
<ul>
<li>Blocks M2: faster sinus rate, better AV conduction.</li>
<li>Low doses can briefly <b>slow</b> the heart (paradoxical bradycardia).</li>
<li>It may not work when the block is <b>below the AV node</b>.</li>
</ul>
<h4>Symptomatic bradycardia</h4>
<p>It can help when the vagus is the cause. Check perfusion, ECG and reversible causes. If the patient stays unstable, follow the resuscitation protocol, including pacing when indicated.</p>`
    },
    {
      h: "Organ by organ", s: "13 to 19", b: `
<div class="tbl"><table>
<thead><tr><th>Organ</th><th>Effect</th><th>Danger</th></tr></thead>
<tbody>
<tr><td>Eye</td><td>Mydriasis and cycloplegia (blurred near vision)</td><td>Acute angle closure</td></tr>
<tr><td>Lung</td><td>Less bronchoconstriction, less secretion</td><td>Doesn't treat inflammation</td></tr>
<tr><td>Gut</td><td>Less motility and secretion</td><td>Constipation, worse ileus</td></tr>
<tr><td>Bladder</td><td>Detrusor contracts less</td><td>Urinary retention</td></tr>
<tr><td>Skin</td><td>Less sweat</td><td>Overheating in hot places and in children</td></tr>
<tr><td>Brain</td><td>Sedation, poor memory</td><td>Agitation, hallucinations, delirium, mostly in older adults</td></tr>
</tbody></table></div>
<p>Why does sweating stop? Eccrine sweat glands get <b>sympathetic</b> nerves that release acetylcholine.</p>`
    },
    {
      h: "Which drug for what", s: "20, 22 to 30", b: `
<div class="tbl"><table>
<thead><tr><th>Use</th><th>Drugs</th></tr></thead>
<tbody>
<tr><td>Motion sickness, nausea after surgery</td><td>Scopolamine patch</td></tr>
<tr><td>COPD and severe acute asthma (add-on)</td><td>Ipratropium (short acting)</td></tr>
<tr><td>COPD maintenance</td><td>Tiotropium, umeclidinium, aclidinium, glycopyrronium</td></tr>
<tr><td>Overactive bladder</td><td>Oxybutynin, tolterodine, solifenacin, darifenacin, trospium</td></tr>
<tr><td>Parkinsonian tremor, acute drug-induced dystonia</td><td>Benztropine, trihexyphenidyl</td></tr>
<tr><td>Short mydriasis</td><td>Tropicamide</td></tr>
<tr><td>Cycloplegia for refraction</td><td>Cyclopentolate</td></tr>
<tr><td>Less secretion, and with neostigmine</td><td>Glycopyrrolate</td></tr>
<tr><td>Organophosphate poisoning, vagal bradycardia</td><td>Atropine</td></tr>
</tbody></table></div>
<ul>
<li><b>Bladder</b>: oxybutynin often causes dry mouth and brain effects. Trospium hardly enters the brain. Solifenacin and darifenacin prefer M3, but not perfectly. Behavioral measures and β3 agonists are other options.</li>
<li><b>Benztropine and trihexyphenidyl</b> can make <b>tardive dyskinesia</b> worse. Avoid them in people with memory problems.</li>
<li>Long-acting inhaled drugs aren't rescue drugs.</li>
</ul>`
    },
    {
      h: "Adverse effects and anticholinergic burden", s: "31 to 33", b: `
<p>Common: <b>dry mouth, blurred vision, constipation, urinary retention</b>. Also tachycardia, less sweating, confusion and poor memory.</p>
<p>Take care with angle closure, urinary retention, bowel obstruction and poor cognition.</p>
<p class="key">The effects of several drugs add up. Sedating antihistamines, tricyclic antidepressants and bladder drugs are common contributors. Review the medicine list.</p>`
    },
    {
      h: "Antimuscarinic poisoning", s: "34, 35", b: `
<p>Typical picture: <b>dry skin, wide pupils, tachycardia, delirium</b>. Also hyperthermia, urinary retention and quiet bowel sounds.</p>
<ol>
<li>Airway, breathing, circulation. Watch temperature and ECG.</li>
<li><b>Benzodiazepines</b> for severe agitation or seizures.</li>
<li><b>Physostigmine</b> only in selected severe, pure antimuscarinic delirium, with a toxicologist. Avoid it if conduction toxicity is suspected.</li>
</ol>
<p>In mixed overdoses the picture can be different.</p>`
    },
    {
      h: "Ganglion blockers", s: "36, 37", b: `
<p><b>Mecamylamine and hexamethonium</b> block both sympathetic and parasympathetic ganglia. What you see depends on which system normally dominates the organ.</p>
<ul>
<li>Loss of sympathetic tone in vessels: marked <b>orthostatic hypotension</b>.</li>
<li>Loss of parasympathetic tone: constipation, urinary retention, dry mouth.</li>
</ul>
<p>They are poorly selective, so they have mostly historical or special uses.</p>`
    },
    {
      h: "Neuromuscular blockers", s: "38 to 43", b: `
<p class="key">They paralyze the patient but give no pain relief, no sedation and no amnesia. Anesthesia and ventilation are always needed.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Nondepolarizing</th><th>Succinylcholine</th></tr></thead>
<tbody>
<tr><td>Action</td><td>Competitive antagonist</td><td>Agonist: lasting depolarization (phase I block)</td></tr>
<tr><td>Onset and duration</td><td>Rocuronium has a fairly rapid onset. Vecuronium is intermediate</td><td>Rapid and short</td></tr>
<tr><td>Ends by</td><td>Depends on the drug, see below</td><td>Plasma butyrylcholinesterase</td></tr>
</tbody></table></div>
<h4>Two nondepolarizing families</h4>
<ul>
<li><b>Aminosteroids</b> (rocuronium, vecuronium): handled by liver and bile. Last longer in organ failure.</li>
<li><b>Benzylisoquinoliniums</b>: atracurium breaks down by <b>Hofmann elimination</b> and ester hydrolysis and can release <b>histamine</b>. Cisatracurium uses mostly Hofmann elimination and releases less histamine.</li>
</ul>
<h4>Dangers of succinylcholine</h4>
<ul>
<li><b>Hyperkalemia</b>, severe in burns, denervation and some neuromuscular diseases.</li>
<li><b>Malignant hyperthermia</b> in susceptible people.</li>
<li>Butyrylcholinesterase deficiency: <b>long apnea</b> that needs ventilation.</li>
<li>Long exposure can lead to a phase II block.</li>
</ul>`
    },
    {
      h: "Monitoring and reversal", s: "44 to 46", b: `
<p><b>Train-of-four</b> shows how deep the block is. Measure it with a device. A ratio of at least <b>0.9</b> at the adductor pollicis supports taking the tube out.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Neostigmine</th><th>Sugammadex</th></tr></thead>
<tbody>
<tr><td>How</td><td>Raises acetylcholine at the junction</td><td>Encloses rocuronium and vecuronium</td></tr>
<tr><td>Limits</td><td>Doesn't reliably reverse a very deep block</td><td>The dose depends on the depth of block</td></tr>
<tr><td>Remember</td><td>Give an antimuscarinic with it to reduce bradycardia and secretions</td><td>Hypersensitivity, bradycardia, kidney function, <b>hormonal contraceptives</b></td></tr>
</tbody></table></div>`
    }
  ],
  cards: [
    ["Three groups of cholinoceptor blockers", "Muscarinic antagonists, ganglion blockers, neuromuscular blockers.", "8"],
    ["How does a competitive antagonist shift the agonist curve?", "To the right.", "9"],
    ["Two tertiary antimuscarinics that enter the brain", "Atropine and scopolamine.", "10"],
    ["Quaternary antimuscarinic given with neostigmine", "Glycopyrrolate.", "30"],
    ["Atropine: selectivity", "Nonselective muscarinic antagonist.", "11"],
    ["Paradoxical effect of low-dose atropine", "Brief bradycardia.", "13"],
    ["When may atropine fail in heart block?", "When the block is infranodal (below the AV node).", "13"],
    ["Two effects of M3 blockade in the eye", "Mydriasis and cycloplegia.", "14"],
    ["Eye emergency that antimuscarinics can trigger", "Acute angle closure.", "14"],
    ["Why do antimuscarinics stop sweating?", "Eccrine glands have sympathetic cholinergic nerves.", "18"],
    ["Who is at risk of overheating with antimuscarinics?", "Children and people in hot environments.", "18"],
    ["Scopolamine patch: uses", "Motion sickness and postoperative nausea.", "20"],
    ["Four long-acting inhaled antimuscarinics", "Tiotropium, umeclidinium, aclidinium, glycopyrronium.", "24"],
    ["Bladder drug with many brain effects", "Oxybutynin.", "27"],
    ["Bladder drug that hardly enters the brain", "Trospium.", "27"],
    ["Two bladder drugs that prefer M3", "Solifenacin and darifenacin.", "27"],
    ["Benztropine and trihexyphenidyl: uses", "Parkinsonian tremor and acute drug-induced dystonia.", "28"],
    ["Which movement disorder can antimuscarinics worsen?", "Tardive dyskinesia.", "28"],
    ["Tropicamide or cyclopentolate for refraction?", "Cyclopentolate, because it gives cycloplegia. Tropicamide gives short mydriasis.", "29"],
    ["Drugs that often add to anticholinergic burden", "Sedating antihistamines, tricyclic antidepressants, bladder drugs.", "33"],
    ["Four typical signs of antimuscarinic poisoning", "Dry skin, mydriasis, tachycardia, delirium.", "34"],
    ["Two ganglion blockers", "Mecamylamine and hexamethonium.", "36"],
    ["Main cardiovascular problem of ganglion blockers", "Marked orthostatic hypotension.", "37"],
    ["Do neuromuscular blockers relieve pain?", "No. They cause paralysis without analgesia, sedation or amnesia.", "38"],
    ["Four nondepolarizing blockers", "Rocuronium, vecuronium, atracurium, cisatracurium.", "39"],
    ["Which blocker breaks down mostly by Hofmann elimination?", "Cisatracurium.", "41"],
    ["Which nondepolarizing blocker can release histamine?", "Atracurium.", "41"],
    ["Which enzyme ends the effect of succinylcholine?", "Plasma butyrylcholinesterase.", "42"],
    ["Three dangers of succinylcholine", "Hyperkalemia, malignant hyperthermia, prolonged apnea in enzyme deficiency.", "43"],
    ["Train-of-four ratio needed before extubation", "At least 0.9 at the adductor pollicis.", "44"],
    ["How does sugammadex work?", "It encloses rocuronium and vecuronium, so less free drug is left.", "46"],
    ["Sugammadex and contraception", "It can interact with hormonal contraceptives.", "46"]
  ],
  quiz: [
    { q: "Which drug blocks by keeping the muscle depolarized?", o: ["Succinylcholine", "Rocuronium", "Atracurium", "Vecuronium"], why: "It is an agonist at the muscle nicotinic receptor. The others are competitive antagonists.", s: "39, 42" },
    { q: "An older patient on oxybutynin becomes confused. Which bladder drug enters the brain least?", o: ["Trospium", "Oxybutynin", "Tolterodine", "Scopolamine"], why: "Trospium is quaternary. Scopolamine isn't a bladder drug and acts strongly in the brain.", s: "10, 27" },
    { q: "Why does atropine reduce sweating?", o: ["Sweat glands have sympathetic nerves that release acetylcholine", "It cools the skin", "It blocks α1 receptors", "It blocks the vagus to the skin"], why: "The slides point out this exception twice.", s: "4, 18" },
    { q: "Atropine doesn't improve a patient's heart block. What may explain this?", o: ["The block is below the AV node", "The dose was given IV", "The patient is a child", "Atropine blocks only M3"], why: "Atropine may be ineffective in infranodal conduction block.", s: "13" },
    { q: "Which patient should be careful with antimuscarinic drugs?", o: ["A patient at risk of angle closure", "A patient with diarrhea", "A patient with motion sickness", "A patient with COPD"], why: "Mydriasis and ciliary relaxation can trigger acute angle closure.", s: "14, 32" },
    { q: "Which drug is used as a patch against motion sickness?", o: ["Scopolamine", "Ipratropium", "Benztropine", "Tropicamide"], why: "It can cause dry mouth, blurred vision and confusion.", s: "20" },
    { q: "Which drug treats acute drug-induced dystonia?", o: ["Benztropine", "Mecamylamine", "Neostigmine", "Tiotropium"], why: "But antimuscarinics may worsen tardive dyskinesia.", s: "28" },
    { q: "A child ate berries and has dry red skin, wide pupils, tachycardia and delirium. What is this?", o: ["Antimuscarinic poisoning", "Organophosphate poisoning", "Succinylcholine reaction", "Ganglion blockade by hexamethonium"], why: "Organophosphates would cause small pupils and lots of secretions.", s: "34" },
    { q: "Why were ganglion blockers mostly given up?", o: ["They block both autonomic systems and are poorly selective", "They don't enter the blood", "They cause malignant hyperthermia", "They only work in children"], why: "Severe orthostatic hypotension, constipation and retention follow.", s: "36, 37" },
    { q: "What must always go with a neuromuscular blocker?", o: ["Anesthesia and ventilation", "A β2 agonist", "Physostigmine", "A ganglion blocker"], why: "The patient is paralyzed but can still feel and be awake.", s: "38, 39" },
    { q: "Which neuromuscular blocker breaks down mainly by Hofmann elimination and releases little histamine?", o: ["Cisatracurium", "Atracurium", "Vecuronium", "Succinylcholine"], why: "Atracurium also uses ester hydrolysis and can release histamine.", s: "41" },
    { q: "A patient with severe burns needs a muscle relaxant. Which one is risky because of potassium?", o: ["Succinylcholine", "Cisatracurium", "Rocuronium", "Vecuronium"], why: "It can cause severe hyperkalemia in burns, denervation and some neuromuscular diseases.", s: "43" },
    { q: "After succinylcholine a patient stays apneic for a long time. What is the likely cause?", o: ["Butyrylcholinesterase deficiency", "Too much sugammadex", "Malignant hyperthermia", "Vagal bradycardia"], why: "The enzyme in plasma normally ends the effect.", s: "42, 43" },
    { q: "Which train-of-four ratio supports safe extubation?", o: ["At least 0.9", "At least 0.5", "Exactly 0", "At least 0.25"], why: "It is measured at the adductor pollicis.", s: "44" },
    { q: "Which drug can neutralize rocuronium by enclosing it?", o: ["Sugammadex", "Neostigmine", "Glycopyrrolate", "Pralidoxime"], why: "Neostigmine only raises acetylcholine and doesn't reliably reverse a very deep block.", s: "45, 46" },
    { q: "Which drug is best for a short dilation of the pupil in an eye exam?", o: ["Tropicamide", "Atropine", "Pilocarpine", "Scopolamine patch"], why: "Atropine's effect in the eye lasts long, and pilocarpine constricts the pupil.", s: "29" }
  ],
  drills: [
    {
      type: "sort", title: "Which group?", how: "Choose what each drug blocks.", s: "8 to 46",
      options: ["Muscarinic receptors", "Ganglia", "Muscle end plate"],
      items: [["Atropine", "Muscarinic receptors"], ["Tolterodine", "Muscarinic receptors"], ["Benztropine", "Muscarinic receptors"], ["Aclidinium", "Muscarinic receptors"], ["Mecamylamine", "Ganglia"], ["Hexamethonium", "Ganglia"], ["Rocuronium", "Muscle end plate"], ["Cisatracurium", "Muscle end plate"], ["Succinylcholine", "Muscle end plate"]]
    },
    {
      type: "sort", title: "Atropine: up or down?", how: "What happens after a normal dose of atropine?", s: "11 to 19",
      options: ["Goes up", "Goes down"],
      items: [["Heart rate", "Goes up"], ["Pupil size", "Goes up"], ["AV conduction", "Goes up"], ["Body temperature in the heat", "Goes up"], ["Saliva", "Goes down"], ["Sweating", "Goes down"], ["Gut motility", "Goes down"], ["Detrusor contraction", "Goes down"]]
    },
    {
      type: "sort", title: "Which muscle relaxant?", how: "Choose the drug that fits.", s: "40 to 43",
      options: ["Rocuronium", "Atracurium", "Succinylcholine"],
      items: [["Aminosteroid", "Rocuronium"], ["Reversed by sugammadex", "Rocuronium"], ["Hofmann elimination and ester hydrolysis", "Atracurium"], ["Can release histamine", "Atracurium"], ["Agonist at the receptor", "Succinylcholine"], ["Broken down by butyrylcholinesterase", "Succinylcholine"], ["Can trigger malignant hyperthermia", "Succinylcholine"]]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Nonselective antimuscarinic for vagal bradycardia", ["atropine"], "21"], ["Patch for motion sickness", ["scopolamine", "hyoscine"], "20"], ["Short-acting inhaled antimuscarinic", ["ipratropium"], "23"], ["Quaternary drug given with neostigmine", ["glycopyrrolate", "glycopyrronium"], "30"], ["Gives cycloplegia for refraction", ["cyclopentolate"], "29"], ["Encloses rocuronium", ["sugammadex"], "46"], ["Quaternary bladder drug", ["trospium"], "27"], ["Aminosteroid blocker with rapid onset", ["rocuronium"], "40"]]
    }
  ],
  match: [
    ["Scopolamine", "Motion sickness patch"], ["Tiotropium", "COPD maintenance"], ["Solifenacin", "Overactive bladder"], ["Trihexyphenidyl", "Parkinsonian tremor"], ["Tropicamide", "Short pupil dilation"], ["Glycopyrrolate", "Reduces secretions, hardly enters the brain"],
    ["Hofmann elimination", "How cisatracurium breaks down"], ["Butyrylcholinesterase", "Ends the effect of succinylcholine"], ["Train-of-four", "Shows the depth of muscle block"], ["Malignant hyperthermia", "Rare danger of succinylcholine"], ["Orthostatic hypotension", "Main effect of ganglion blockers on circulation"], ["Angle closure", "Eye emergency from antimuscarinics"]
  ],
  exam: [
    {
      q: "Describe the effects of atropine on six organs or systems.", m: 6, s: "13 to 19",
      p: [["Heart: faster sinus rate and better AV conduction", 1], ["Eye: mydriasis and cycloplegia", 1], ["Lungs: less bronchoconstriction or less secretion", 1], ["Gut: less motility and secretion", 1], ["Bladder: weaker detrusor contraction, retention", 1], ["Skin: less sweating, or CNS: sedation, agitation or delirium", 1]]
    },
    {
      q: "Compare nondepolarizing blockers and succinylcholine: mechanism, how the effect ends, and main dangers.", m: 6, s: "39 to 43",
      p: [["Nondepolarizing drugs are competitive antagonists at muscle nicotinic receptors", 1], ["Succinylcholine is an agonist that causes sustained depolarization", 1], ["Aminosteroids depend on liver and bile, or (cis)atracurium on Hofmann elimination", 1], ["Succinylcholine is broken down by plasma butyrylcholinesterase", 1], ["Succinylcholine: hyperkalemia, or malignant hyperthermia", 1], ["Butyrylcholinesterase deficiency leads to prolonged apnea", 1]]
    },
    {
      q: "How do you recognize and treat antimuscarinic poisoning?", m: 6, s: "34, 35",
      p: [["Dry skin and mydriasis", 1], ["Tachycardia and delirium", 1], ["Hyperthermia, urinary retention or reduced bowel sounds", 1], ["Support airway, breathing and circulation, monitor temperature and ECG", 1], ["Benzodiazepines for severe agitation or seizures", 1], ["Physostigmine only in selected cases with toxicology advice, not with conduction toxicity", 1]]
    },
    {
      q: "Compare neostigmine and sugammadex for reversing muscle relaxants.", m: 5, s: "44 to 46",
      p: [["Neostigmine raises acetylcholine at the neuromuscular junction", 1], ["It doesn't reliably reverse a profound block", 1], ["It is given with an antimuscarinic to reduce bradycardia and secretions", 1], ["Sugammadex encloses rocuronium and vecuronium", 1], ["Sugammadex: hypersensitivity, bradycardia, renal function or contraceptive interaction", 1]]
    },
    {
      q: "Name four drugs for overactive bladder, explain how they work, and say what you would check before giving one to an older patient.", m: 5, s: "17, 26, 27, 33",
      p: [["Any four of oxybutynin, tolterodine, solifenacin, darifenacin, trospium", 1], ["They block M3 receptors, so the detrusor contracts less", 1], ["Check for constipation or urinary retention", 1], ["Check cognition, because some drugs enter the brain", 1], ["Check other medicines that add to the anticholinergic burden", 1]]
    }
  ]
};
