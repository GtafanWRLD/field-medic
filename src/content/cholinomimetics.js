// Pharmacology 9: Cholinoceptor-activating and cholinesterase-inhibiting drugs.
// Everything here comes from the 46 slides in the file. Slides printed 46 to 48 and 50 are missing from it.
module.exports = {
  id: "cholinomimetics",
  notes: [
    {
      h: "The big picture", s: "13, 46", b: `
<p>There are two ways to boost acetylcholine (ACh). <b>Direct agonists</b> bind the receptor. <b>Indirect drugs</b> block acetylcholinesterase, so the body's own ACh builds up.</p>
<div class="two">
<div><h4>Direct</h4><ul><li>Acetylcholine, methacholine, carbachol, bethanechol</li><li>Pilocarpine, cevimeline</li><li>Nicotine, varenicline</li></ul></div>
<div><h4>Indirect</h4><ul><li>Neostigmine, pyridostigmine, physostigmine, edrophonium</li><li>Donepezil, rivastigmine, galantamine</li><li>Organophosphates</li></ul></div>
</div>
<p class="key">For every drug ask: which receptor, does it reach the brain, and how long does it last?</p>
<p><b>Slide note:</b> Slides printed 46 to 48 and 50 are missing from the file, and nothing in the other lectures replaces them. Slides 46 to 48 stood between drug interactions and the key takeaways, so they were probably cases. The key takeaways are page 46 here, printed 49.</p>`
    },
    {
      h: "Acetylcholine from start to finish", s: "3 to 5", b: `
<ol>
<li>Choline enters the nerve ending through a high-affinity transporter.</li>
<li><b>Choline acetyltransferase</b> joins it with acetyl-CoA.</li>
<li>The vesicular ACh transporter packs ACh into vesicles.</li>
<li>An action potential opens <b>calcium channels</b>, and the vesicles release ACh.</li>
<li><b>Acetylcholinesterase</b> quickly splits ACh into acetate and choline.</li>
<li>Choline is taken back up and used again.</li>
</ol>
<h4>Which nerves use ACh</h4>
<ul>
<li>All preganglionic autonomic neurons.</li>
<li>Most parasympathetic postganglionic neurons.</li>
<li>Sympathetic nerves to <b>sweat glands</b>.</li>
<li>Somatic motor neurons to skeletal muscle.</li>
</ul>`
    },
    {
      h: "The receptors", s: "6 to 9", b: `
<div class="tbl"><table>
<thead><tr><th>Receptor</th><th>Signal</th><th>Where it matters</th></tr></thead>
<tbody>
<tr><td>M1</td><td>Gq/11, IP3 and DAG</td><td>Neurons</td></tr>
<tr><td>M2</td><td>Gi/o, opens K<sup>+</sup> channels</td><td><b>Heart</b>: slower pacemaker</td></tr>
<tr><td>M3</td><td>Gq/11, IP3 and DAG</td><td><b>Glands and smooth muscle</b></td></tr>
<tr><td>M4</td><td>Gi/o</td><td>Brain</td></tr>
<tr><td>M5</td><td>Gq/11, IP3 and DAG</td><td></td></tr>
<tr><td>Nm</td><td>Cation channel</td><td>Skeletal muscle end plate</td></tr>
<tr><td>Nn</td><td>Cation channel</td><td>Autonomic ganglia, adrenal medulla</td></tr>
</tbody></table></div>
<p class="key">Odd muscarinic numbers (1, 3, 5) use Gq. Even numbers (2, 4) use Gi.</p>
<p>Nicotinic receptors that are activated for too long stop responding (desensitization).</p>`
    },
    {
      h: "What happens in each organ", s: "10 to 12", b: `
<div class="tbl"><table>
<thead><tr><th>Organ</th><th>Effect</th></tr></thead>
<tbody>
<tr><td>Heart (M2)</td><td>Slower sinus rate and AV conduction</td></tr>
<tr><td>Vessels (endothelial M3)</td><td>NO release, vasodilation, pressure can fall. A reflex may change the heart rate</td></tr>
<tr><td>Iris sphincter (M3)</td><td>Contracts: <b>miosis</b></td></tr>
<tr><td>Ciliary muscle</td><td>Contracts: near vision, better trabecular outflow</td></tr>
<tr><td>Lung</td><td>Bronchoconstriction, more secretions</td></tr>
<tr><td>Gut</td><td>More motility and secretion. Too much: cramps, diarrhea</td></tr>
<tr><td>Bladder</td><td>Detrusor contracts, bladder empties</td></tr>
<tr><td>Glands</td><td>More saliva and tears</td></tr>
</tbody></table></div>`
    },
    {
      h: "Direct muscarinic agonists", s: "14 to 20", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Acts on</th><th>Used for</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>Acetylcholine</td><td>M and N</td><td>Miosis in eye surgery</td><td>Broken down too fast for systemic use</td></tr>
<tr><td>Methacholine</td><td>Mostly M</td><td>Bronchial challenge test</td><td>Keep a rescue bronchodilator ready. A positive test alone doesn't prove asthma</td></tr>
<tr><td>Carbachol</td><td>M and N</td><td>Miosis in the eye</td><td>Carbamate, resists hydrolysis</td></tr>
<tr><td>Bethanechol</td><td>M</td><td>Nonobstructive urinary retention</td><td>Exclude mechanical obstruction first</td></tr>
<tr><td>Pilocarpine</td><td>M</td><td>Dry mouth; eye: miosis and outflow</td><td>Tertiary alkaloid. Sweating, visual disturbance</td></tr>
<tr><td>Cevimeline</td><td>M1 and M3</td><td>Dry mouth in Sjögren syndrome</td><td>Care in lung or heart disease</td></tr>
</tbody></table></div>
<p><b>Quaternary</b> choline esters barely enter the brain. <b>Tertiary</b> amines can.</p>`
    },
    {
      h: "Nicotine and varenicline", s: "21, 22", b: `
<ul>
<li><b>Nicotine</b> activates neuronal nicotinic receptors, reward pathways and ganglia. Repeated use leads to dependence. Replacement therapy eases withdrawal.</li>
<li><b>Varenicline</b> is a <b>partial agonist at α4β2</b>. It reduces withdrawal and makes nicotine less rewarding. Give it with behavioral support. Nausea and abnormal dreams can occur.</li>
</ul>`
    },
    {
      h: "Cholinesterase inhibitors", s: "23 to 31", b: `
<p>They keep ACh in the synapse longer, at muscarinic <b>and</b> nicotinic synapses.</p>
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Reaches the brain?</th><th>Used for</th></tr></thead>
<tbody>
<tr><td>Neostigmine</td><td>Hardly (quaternary)</td><td>Reversing nondepolarizing block, colonic pseudo-obstruction</td></tr>
<tr><td>Pyridostigmine</td><td>Not stated</td><td>Myasthenia gravis, by mouth</td></tr>
<tr><td>Physostigmine</td><td><b>Yes</b> (tertiary)</td><td>Severe antimuscarinic delirium in selected cases</td></tr>
<tr><td>Edrophonium</td><td>Not stated</td><td>Old test for myasthenia gravis, very short acting</td></tr>
<tr><td>Donepezil</td><td>Yes</td><td>Alzheimer disease, once a day</td></tr>
<tr><td>Rivastigmine</td><td>Yes</td><td>Alzheimer and Parkinson dementia, oral or patch. Also blocks butyrylcholinesterase</td></tr>
<tr><td>Galantamine</td><td>Yes</td><td>Mild to moderate Alzheimer dementia</td></tr>
</tbody></table></div>
<p>Edrophonium binds noncovalently. Carbamates attach to the enzyme for a while. Donepezil and galantamine are reversible.</p>
<p class="key">Physostigmine: check the ECG and ask a toxicology expert. Avoid it if sodium channel blocker poisoning or conduction problems are suspected.</p>`
    },
    {
      h: "Dementia: what to expect", s: "29 to 32", b: `
<p>These drugs may <b>modestly</b> improve or steady the symptoms. They don't reverse the nerve damage. Check cognition, daily function and what caregivers see, and review the treatment regularly.</p>
<ul>
<li>Donepezil: stomach upset, weight loss, bradycardia.</li>
<li>Rivastigmine: the patch may upset the stomach less but can irritate the skin.</li>
<li>Galantamine: nausea, weight loss, <b>syncope</b>. Kidney and liver function matter.</li>
</ul>`
    },
    {
      h: "Myasthenia gravis", s: "26, 28, 33, 34", b: `
<p>Autoantibodies, mostly against the <b>ACh receptor</b> or <b>MuSK</b>, damage transmission at the muscle. The typical sign is <b>weakness that gets worse with use</b>.</p>
<ul>
<li><b>Pyridostigmine</b> helps the symptoms but doesn't correct the autoimmunity. Diarrhea, cramps and secretions may limit it.</li>
<li><b>Immunotherapy</b> treats the cause.</li>
<li><b>Thymectomy</b> suits some patients.</li>
<li>Antibody tests and electrophysiology have mostly replaced the edrophonium test.</li>
</ul>
<p class="key">Trouble swallowing, speaking or breathing is urgent.</p>`
    },
    {
      h: "Neostigmine in the hospital", s: "25, 35, 36", b: `
<h4>Reversing muscle relaxants</h4>
<ul>
<li>More ACh competes with the <b>nondepolarizing</b> blocker.</li>
<li>Wait for enough spontaneous recovery and use <b>train-of-four</b> monitoring.</li>
<li>Give an antimuscarinic with it.</li>
<li><b>Sugammadex</b> is another choice for some aminosteroid blockers.</li>
</ul>
<h4>Acute colonic pseudo-obstruction</h4>
<p>Neostigmine can get the colon moving. First exclude mechanical obstruction and perforation. Monitor the patient, because of <b>bradycardia</b>.</p>`
    },
    {
      h: "Organophosphate poisoning", s: "37 to 40, 43", b: `
<p>Organophosphates (farm chemicals, nerve agents) <b>phosphorylate</b> acetylcholinesterase. ACh floods all its receptors.</p>
<div class="tbl"><table>
<thead><tr><th>Muscarinic</th><th>Nicotinic</th><th>Brain</th></tr></thead>
<tbody><tr>
<td>Bronchorrhea, bronchospasm, saliva, tears, sweat, miosis, vomiting, diarrhea, sometimes bradycardia</td>
<td>Fasciculations, then weakness and paralysis. Blood pressure and heart rate vary</td>
<td>Confusion, seizures, coma</td>
</tr></tbody></table></div>
<p><b>Aging</b>: the phosphorylated enzyme changes chemically and oximes can no longer rescue it. How fast depends on the compound.</p>
<p><b>Late problems</b>: intermediate syndrome (proximal and respiratory muscle weakness) and delayed neuropathy.</p>`
    },
    {
      h: "Treating the poisoning", s: "41, 42", b: `
<ol>
<li>Protect the staff and remove the source.</li>
<li>Airway, oxygen, ventilation.</li>
<li><b>Atropine</b> for life-threatening muscarinic effects. Adjust it to <b>breathing and bronchial secretions</b>.</li>
<li><b>Pralidoxime</b> can free the enzyme if it hasn't aged.</li>
<li>Call a poison center.</li>
</ol>
<p class="key">Atropine doesn't reverse the nicotinic muscle weakness. That is why an oxime is added.</p>`
    },
    {
      h: "Precautions and interactions", s: "44, 45", b: `
<ul>
<li>Too much muscarinic effect: sweating, diarrhea, urinary urgency. Bradycardia and bronchospasm can be serious.</li>
<li>Don't use direct agonists in mechanical obstruction of the gut or urinary tract.</li>
<li>Antimuscarinics work against them.</li>
<li>Other drugs that slow the heart add to the bradycardia.</li>
<li>Cholinesterase inhibitors <b>prolong succinylcholine</b>. Check this before surgery.</li>
</ul>`
    }
  ],
  cards: [
    ["Which enzyme makes acetylcholine?", "Choline acetyltransferase, from choline and acetyl-CoA.", "4"],
    ["Which ion triggers ACh release?", "Calcium, through voltage-gated channels.", "5"],
    ["Which sympathetic nerves use ACh at the target?", "Those to the sweat glands.", "3"],
    ["M1, M3, M5: G protein", "Gq/11.", "7"],
    ["M2, M4: G protein", "Gi/o.", "8"],
    ["How does M2 slow the heart?", "It opens potassium channels and slows the pacemaker.", "8"],
    ["Where are Nm and Nn receptors?", "Nm at the muscle end plate, Nn in ganglia and the adrenal medulla.", "9"],
    ["M3 in the eye", "Contracts the iris sphincter: miosis.", "11"],
    ["How do muscarinic drugs help aqueous outflow?", "The ciliary muscle contracts and trabecular outflow improves.", "11"],
    ["Methacholine: use", "Bronchial challenge test. Keep a rescue bronchodilator ready.", "15"],
    ["Bethanechol: use and what to exclude first", "Nonobstructive urinary retention. Exclude mechanical obstruction.", "17"],
    ["Pilocarpine: two uses", "Dry mouth, and miosis with better trabecular outflow in the eye.", "18"],
    ["Cevimeline: receptors and use", "M1 and M3. Dry mouth in Sjögren syndrome.", "19"],
    ["Quaternary and tertiary: which enters the brain?", "Tertiary amines may. Quaternary compounds hardly do.", "20"],
    ["Varenicline", "Partial agonist at α4β2 nicotinic receptors, for stopping smoking.", "22"],
    ["Two products of ACh breakdown", "Acetate and choline.", "23"],
    ["Which inhibitor binds noncovalently and acts briefly?", "Edrophonium.", "24"],
    ["Why give an antimuscarinic with neostigmine during reversal?", "To limit muscarinic effects such as bradycardia, bronchospasm and secretions.", "25, 44"],
    ["Oral drug for symptoms of myasthenia gravis", "Pyridostigmine.", "26"],
    ["Which carbamate crosses the blood-brain barrier on slide 27?", "Physostigmine.", "27"],
    ["When should physostigmine be avoided?", "Suspected sodium channel blocker toxicity or conduction abnormalities.", "27"],
    ["Three cholinesterase inhibitors for dementia", "Donepezil, rivastigmine, galantamine.", "29 to 31"],
    ["Which dementia drug also blocks butyrylcholinesterase?", "Rivastigmine.", "30"],
    ["Do dementia drugs stop the disease?", "No. They may modestly improve or stabilize symptoms.", "32"],
    ["Two antibody targets in myasthenia gravis", "ACh receptor and MuSK.", "33"],
    ["Alternative to neostigmine for aminosteroid blockers", "Sugammadex.", "35"],
    ["How do organophosphates block the enzyme?", "They phosphorylate it.", "37"],
    ["What is enzyme aging?", "A chemical change that makes the blocked enzyme resistant to oximes.", "38"],
    ["Which signs of poisoning are nicotinic?", "Fasciculations, weakness and paralysis.", "40"],
    ["How do you titrate atropine in poisoning?", "To ventilation and bronchial secretions.", "42"],
    ["What does pralidoxime do?", "Reactivates inhibited acetylcholinesterase that hasn't aged.", "42"],
    ["What doesn't atropine fix in organophosphate poisoning?", "The nicotinic muscle weakness.", "42"],
    ["What is the intermediate syndrome?", "Delayed proximal and respiratory muscle weakness after organophosphate poisoning.", "43"],
    ["Cholinesterase inhibitors and succinylcholine", "They can prolong its block.", "45"]
  ],
  quiz: [
    { q: "Which receptor slows the heart when acetylcholine binds?", o: ["M2", "M3", "M1", "Nm"], why: "M2 couples to Gi/o and opens potassium channels.", s: "8, 10" },
    { q: "Which G protein does the M3 receptor use?", o: ["Gq/11", "Gi/o", "Gs", "None, it is an ion channel"], why: "M1, M3 and M5 activate phospholipase C, IP3 and DAG.", s: "7" },
    { q: "Why can't acetylcholine be used as a systemic drug?", o: ["It is hydrolyzed too fast", "It only enters the brain", "It has no receptors outside the eye", "It blocks its own receptor"], why: "It is given inside the eye for miosis during surgery.", s: "14" },
    { q: "A man can't empty his bladder after surgery. There is no obstruction. Which drug may help?", o: ["Bethanechol", "Atropine", "Methacholine", "Varenicline"], why: "It contracts the detrusor. Always rule out mechanical obstruction first.", s: "17" },
    { q: "Which drug is used for dry mouth in Sjögren syndrome and prefers M1 and M3?", o: ["Cevimeline", "Carbachol", "Edrophonium", "Nicotine"], why: "It increases saliva. Take care in lung or heart disease.", s: "19" },
    { q: "Which cholinesterase inhibitor crosses the blood-brain barrier and can treat severe antimuscarinic delirium?", o: ["Physostigmine", "Neostigmine", "Pyridostigmine", "Bethanechol"], why: "It is tertiary. Neostigmine is quaternary and hardly enters the brain. Bethanechol is a direct agonist.", s: "25, 27" },
    { q: "How does varenicline help smokers quit?", o: ["Partial agonist at α4β2 receptors", "Full antagonist at M3 receptors", "It inhibits acetylcholinesterase", "It blocks Nm receptors"], why: "It eases withdrawal and makes nicotine less rewarding.", s: "22" },
    { q: "Which drug is given with neostigmine when a muscle relaxant is reversed?", o: ["An antimuscarinic", "Succinylcholine", "Pralidoxime", "Methacholine"], why: "It prevents unwanted muscarinic effects such as bradycardia.", s: "25" },
    { q: "Which statement about pyridostigmine in myasthenia gravis is right?", o: ["It helps symptoms but not the autoimmune cause", "It cures the disease", "It removes the thymus antibodies", "It must be given only by IV"], why: "Immunotherapy addresses the cause.", s: "26, 34" },
    { q: "A farm worker has pinpoint pupils, heavy bronchial secretions and fasciculations. What is the likely cause?", o: ["Organophosphate poisoning", "Atropine poisoning", "Opioid withdrawal", "Myasthenia gravis"], why: "Miosis and secretions are muscarinic, fasciculations are nicotinic.", s: "37 to 40" },
    { q: "What guides the atropine dose in organophosphate poisoning?", o: ["Ventilation and bronchial secretions", "Muscle strength", "Body temperature", "Pupil size only"], why: "The goal is to control the life-threatening muscarinic effects.", s: "41, 42" },
    { q: "Why does pralidoxime work best early?", o: ["Aged enzyme can no longer be reactivated", "It is destroyed by atropine", "It only acts in the brain", "ACh levels fall by themselves"], why: "Aging makes the phosphorylated enzyme resistant to oximes.", s: "38, 42" },
    { q: "Which poisoning sign will atropine not reverse?", o: ["Muscle weakness", "Salivation", "Bronchorrhea", "Vomiting"], why: "The weakness comes from nicotinic receptors at the muscle.", s: "40, 42" },
    { q: "Which test has mostly replaced edrophonium for myasthenia gravis?", o: ["Antibody and electrophysiological testing", "Methacholine challenge", "Train-of-four monitoring", "Urinary 5-HIAA"], why: "Edrophonium can cause bradycardia and bronchospasm.", s: "28" },
    { q: "A patient takes donepezil and needs surgery with succinylcholine. What is the concern?", o: ["The block may last longer", "The block won't start", "Severe hypertension", "Loss of consciousness from donepezil"], why: "Cholinesterase inhibitors can prolong succinylcholine blockade.", s: "45" },
    { q: "What must be ruled out before neostigmine is used for colonic pseudo-obstruction?", o: ["Mechanical obstruction and perforation", "Myasthenia gravis", "Sjögren syndrome", "Glaucoma"], why: "Give it with monitoring, because bradycardia is an important risk.", s: "36" }
  ],
  drills: [
    {
      type: "sort", title: "Direct or indirect?", how: "Does the drug bind the receptor or block the enzyme?", s: "13 to 31",
      options: ["Direct agonist", "Cholinesterase inhibitor"],
      items: [["Bethanechol", "Direct agonist"], ["Pilocarpine", "Direct agonist"], ["Methacholine", "Direct agonist"], ["Carbachol", "Direct agonist"], ["Cevimeline", "Direct agonist"], ["Neostigmine", "Cholinesterase inhibitor"], ["Donepezil", "Cholinesterase inhibitor"], ["Physostigmine", "Cholinesterase inhibitor"], ["Rivastigmine", "Cholinesterase inhibitor"], ["Edrophonium", "Cholinesterase inhibitor"]]
    },
    {
      type: "sort", title: "Sort the poisoning signs", how: "Which receptor group or place causes each sign?", s: "39, 40",
      options: ["Muscarinic", "Nicotinic", "Brain"],
      items: [["Miosis", "Muscarinic"], ["Bronchorrhea", "Muscarinic"], ["Salivation", "Muscarinic"], ["Diarrhea", "Muscarinic"], ["Fasciculations", "Nicotinic"], ["Muscle paralysis", "Nicotinic"], ["Seizures", "Brain"], ["Confusion", "Brain"]]
    },
    {
      type: "order", title: "The acetylcholine cycle", how: "Tap the steps in the right order.", s: "4, 5",
      items: ["Choline is taken into the nerve ending", "Choline acetyltransferase makes ACh", "ACh is packed into vesicles", "Calcium enters and ACh is released", "Acetylcholinesterase splits ACh", "Choline is recycled"]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Bronchial challenge test", ["methacholine"], "15"], ["Oral treatment for myasthenia gravis symptoms", ["pyridostigmine"], "26"], ["Patch for dementia", ["rivastigmine"], "30"], ["Once-daily drug for Alzheimer disease", ["donepezil"], "29"], ["Partial agonist for smoking cessation", ["varenicline"], "22"], ["Oxime that reactivates the enzyme", ["pralidoxime"], "42"], ["Blocks muscarinic receptors in poisoning", ["atropine"], "42"], ["Alternative reversal drug for aminosteroid blockers", ["sugammadex"], "35"]]
    }
  ],
  match: [
    ["Methacholine", "Bronchial challenge test"], ["Bethanechol", "Nonobstructive urinary retention"], ["Cevimeline", "Dry mouth in Sjögren syndrome"], ["Pyridostigmine", "Myasthenia gravis"], ["Donepezil", "Alzheimer disease"], ["Varenicline", "Smoking cessation"],
    ["M2", "Slows the heart"], ["M3", "Glands and smooth muscle"], ["Nm", "Skeletal muscle end plate"], ["Nn", "Ganglia and adrenal medulla"], ["Aging", "Enzyme becomes resistant to oximes"], ["Train-of-four", "Monitors reversal of muscle relaxants"]
  ],
  exam: [
    {
      q: "Compare muscarinic and nicotinic receptors: type of receptor, subtypes with their signaling, and location.", m: 6, s: "6 to 9",
      p: [["Muscarinic receptors are G protein-coupled", 1], ["Nicotinic receptors are ligand-gated cation channels", 1], ["M1, M3, M5 couple to Gq/11", 1], ["M2, M4 couple to Gi/o", 1], ["M2 in the heart, or M3 in glands and smooth muscle", 1], ["Nm at the muscle end plate, Nn in ganglia and adrenal medulla", 1]]
    },
    {
      q: "A patient has severe organophosphate poisoning. Describe the mechanism, the signs and the treatment.", m: 8, s: "37 to 42",
      p: [["Acetylcholinesterase is phosphorylated, so ACh accumulates", 1], ["Muscarinic signs, e.g. bronchorrhea, miosis, salivation, diarrhea", 1], ["Nicotinic signs, e.g. fasciculations, weakness, paralysis", 1], ["CNS signs, e.g. confusion, seizures, coma", 1], ["Protect staff and remove exposure", 1], ["Airway, oxygen and ventilation", 1], ["Atropine for muscarinic effects, titrated to breathing and secretions", 1], ["Pralidoxime reactivates enzyme that hasn't aged", 1]]
    },
    {
      q: "Explain the difference between neostigmine and physostigmine, and give one use of each.", m: 4, s: "25, 27, 36",
      p: [["Neostigmine is quaternary and hardly enters the brain", 1], ["Physostigmine is tertiary and crosses the blood-brain barrier", 1], ["Neostigmine: reversal of nondepolarizing block, or colonic pseudo-obstruction", 1], ["Physostigmine: selected severe antimuscarinic delirium", 1]]
    },
    {
      q: "Describe the cause and treatment of myasthenia gravis.", m: 5, s: "26, 33, 34",
      p: [["Autoantibodies against the ACh receptor or MuSK", 1], ["Impaired neuromuscular transmission with fatigable weakness", 1], ["Pyridostigmine for symptoms", 1], ["Immunotherapy for the autoimmune process", 1], ["Thymectomy in selected patients, or urgent care for respiratory or bulbar weakness", 1]]
    },
    {
      q: "Name three drugs used in dementia, say how they work and what the patient can realistically expect.", m: 5, s: "29 to 32",
      p: [["Donepezil, rivastigmine and galantamine", 1], ["They inhibit acetylcholinesterase and raise ACh in the brain", 1], ["Rivastigmine also inhibits butyrylcholinesterase", 1], ["Symptoms may improve modestly or stay stable", 1], ["They don't reverse neurodegeneration", 1]]
    },
    {
      q: "Name four direct cholinoceptor agonists and one clinical use of each.", m: 4, s: "14 to 22", pick: 4,
      p: [["Acetylcholine: miosis in eye surgery", 1], ["Methacholine: bronchial challenge test", 1], ["Carbachol: miosis", 1], ["Bethanechol: nonobstructive urinary retention", 1], ["Pilocarpine: dry mouth, or miosis and trabecular outflow", 1], ["Cevimeline: dry mouth in Sjögren syndrome", 1], ["Varenicline or nicotine: smoking cessation", 1]]
    }
  ]
};
