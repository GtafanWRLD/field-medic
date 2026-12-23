// Pharmacology 8: Serotonin, histamine and related drugs. Everything here comes from the 42 lecture slides.
module.exports = {
  id: "serotonin",
  notes: [
    {
      h: "The big picture", s: "3, 7, 27", b: `
<p>Serotonin (5-HT) and histamine are <b>autacoids</b>: they are stored in special cells, released on a stimulus and act close by. What they do depends on the receptor subtype and the tissue.</p>
<div class="tbl"><table>
<thead><tr><th>Receptor</th><th>Couples to</th><th>Think of</th></tr></thead>
<tbody>
<tr><td>5-HT1</td><td>Gi/o</td><td>Migraine (1B, 1D, 1F), anxiety (1A)</td></tr>
<tr><td>5-HT2</td><td>Gq/11</td><td>Platelets, smooth muscle, appetite</td></tr>
<tr><td>5-HT3</td><td><b>Ion channel</b></td><td>Vomiting</td></tr>
<tr><td>5-HT4</td><td>Gs</td><td>Gut motility</td></tr>
<tr><td>5-HT5</td><td>Gi/o</td><td></td></tr>
<tr><td>5-HT6, 5-HT7</td><td>Gs</td><td>Cognition (6), circadian rhythm (7)</td></tr>
<tr><td>H1</td><td>Gq/11</td><td>Allergy</td></tr>
<tr><td>H2</td><td>Gs</td><td>Gastric acid</td></tr>
<tr><td>H3</td><td>Gi/o</td><td>Brain, wakefulness</td></tr>
<tr><td>H4</td><td>Gi/o</td><td>Immune cells</td></tr>
</tbody></table></div>
<p class="key">5-HT3 is the only serotonin receptor that is an ion channel.</p>
<p><b>Slide numbers:</b> this site counts the slides in your file. From slide 24 on, the printed number is higher: slide 24 has 25 printed on it, and slide 42 has 49.</p>`
    },
    {
      h: "How serotonin is made, stored and removed", s: "4 to 6", b: `
<ol>
<li>Tryptophan → 5-hydroxytryptophan by <b>tryptophan hydroxylase</b>. This is the <b>rate-limiting step</b>.</li>
<li>5-hydroxytryptophan → 5-HT by aromatic L-amino acid decarboxylase.</li>
<li><b>VMAT</b> packs it into vesicles.</li>
<li><b>SERT</b> takes it back up into cells.</li>
<li><b>MAO-A</b> breaks it down, and the end product is <b>5-HIAA</b>.</li>
</ol>
<p>TPH1 is the main form in the body, TPH2 in serotonergic neurons. Urinary 5-HIAA helps when you suspect a serotonin-secreting tumor.</p>
<h4>Where it is</h4>
<ul>
<li><b>Enterochromaffin cells</b> make most of the peripheral serotonin.</li>
<li><b>Platelets</b> don't make it. They take it up through SERT.</li>
<li><b>Raphe nuclei</b> supply the brain. Peripheral serotonin doesn't cross the blood-brain barrier easily.</li>
</ul>`
    },
    {
      h: "What the serotonin receptors do", s: "8 to 12", b: `
<ul>
<li><b>5-HT1A</b>: autoreceptors that regulate firing of serotonergic neurons.</li>
<li><b>5-HT1B/1D</b>: trigeminovascular signaling, the target of <b>triptans</b>.</li>
<li><b>5-HT1F</b>: calms migraine signaling <b>without</b> directly constricting vessels.</li>
<li><b>5-HT2A</b>: cortex, platelets, smooth muscle. <b>5-HT2B</b>: drug-induced <b>heart valve disease</b>. <b>5-HT2C</b>: appetite and hormones.</li>
<li><b>5-HT3</b>: fast depolarization, vomiting through vagal afferents and the brainstem.</li>
<li><b>5-HT4</b>: releases acetylcholine in the gut and increases motility.</li>
</ul>
<p>Overall, serotonin affects mood, sleep, appetite, pain and behavior in the brain, and secretion, peristalsis and sensation in the gut.</p>`
    },
    {
      h: "Antidepressants", s: "14 to 16, 22", b: `
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Drugs</th><th>Mechanism</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>SSRI</td><td>Fluoxetine, sertraline, escitalopram, paroxetine</td><td>Block SERT</td><td>Nausea, sexual dysfunction, hyponatremia, discontinuation symptoms</td></tr>
<tr><td>SNRI</td><td>Venlafaxine, duloxetine</td><td>Block serotonin and norepinephrine reuptake</td><td>Blood pressure</td></tr>
<tr><td>Tricyclics</td><td>No examples on the slides</td><td>Also act on muscarinic, histamine and adrenergic receptors</td><td><b>Cardiac toxicity</b> in overdose</td></tr>
<tr><td>MAO inhibitors</td><td>Phenelzine, tranylcypromine</td><td>Block monoamine breakdown</td><td>Serotonin toxicity, <b>tyramine</b> and hypertensive crisis</td></tr>
<tr><td>Trazodone</td><td></td><td>Blocks serotonin receptors and reuptake</td><td></td></tr>
<tr><td>Mirtazapine</td><td></td><td>Blocks α2, 5-HT2, 5-HT3 and H1</td><td>Sedation, weight gain</td></tr>
</tbody></table></div>
<p>With SSRIs, serotonin rises early but the benefit takes time. Keep the washout interval when you switch to or from an MAO inhibitor.</p>
<p>Many second-generation antipsychotics block <b>5-HT2A</b> and change dopamine D2 signaling.</p>`
    },
    {
      h: "Buspirone", s: "17", b: `
<p>A partial agonist at <b>5-HT1A</b> for generalized anxiety disorder. It starts working <b>slowly</b>, so it can't stop an acute anxiety attack. It can cause dizziness and nausea, and it interacts through <b>CYP3A4</b>.</p>`
    },
    {
      h: "Migraine drugs", s: "18, 19", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Triptans</th><th>Lasmiditan</th><th>Ergot derivatives</th></tr></thead>
<tbody>
<tr><td>Receptor</td><td>5-HT1B/1D</td><td>5-HT1F only</td><td>Several</td></tr>
<tr><td>Vessels</td><td>Can constrict</td><td>No direct constriction</td><td>Can constrict for a long time</td></tr>
<tr><td>Limits</td><td>Ischemic vascular disease, uncontrolled hypertension</td><td>Sedation, unsafe to drive</td><td>Interactions</td></tr>
</tbody></table></div>
<p>Triptans: sumatriptan, rizatriptan, zolmitriptan. They also reduce release of trigeminal neuropeptides.</p>`
    },
    {
      h: "Vomiting and constipation", s: "10, 20, 21", b: `
<h4>5-HT3 antagonists</h4>
<p><b>Ondansetron, granisetron, palonosetron</b> for vomiting after chemotherapy and surgery. In chemotherapy they are often combined with dexamethasone and an NK1 antagonist (aprepitant). Headache and constipation are common. Some prolong the <b>QT interval</b>.</p>
<h4>5-HT4 agonist</h4>
<p><b>Prucalopride</b> for chronic idiopathic constipation. It pushes the colon forward. Headache, nausea and diarrhea can occur. Check kidney function.</p>`
    },
    {
      h: "Serotonin syndrome", s: "23", b: `
<p>Too much serotonergic activity from an interaction, an overdose or a dose increase.</p>
<p class="key">Look for clonus, hyperreflexia, agitation, sweating and hyperthermia.</p>
<ol>
<li>Stop the drugs that cause it.</li>
<li>Urgent supportive care.</li>
<li>Benzodiazepines, and <b>cyproheptadine</b> in selected cases.</li>
</ol>`
    },
    {
      h: "Carcinoid syndrome", s: "5, 24", b: `
<p>A serotonin-secreting neuroendocrine tumor can cause <b>diarrhea, flushing and heart complications</b>.</p>
<ul>
<li><b>Somatostatin analogues</b> reduce the release of mediators.</li>
<li><b>Telotristat</b> blocks tryptophan hydroxylase and can help with diarrhea that doesn't respond.</li>
</ul>`
    },
    {
      h: "How histamine is made and released", s: "25, 26", b: `
<ul>
<li><b>Histidine decarboxylase</b> makes histamine from histidine.</li>
<li>Stored in granules of <b>mast cells and basophils</b>. Enterochromaffin-like cells in the stomach and neurons in the hypothalamus make it too.</li>
<li>In allergy, <b>IgE</b> activates mast cells. They can also be activated without IgE.</li>
<li>Broken down by histamine N-methyltransferase and diamine oxidase.</li>
</ul>`
    },
    {
      h: "What the histamine receptors do", s: "28 to 31", b: `
<div class="tbl"><table>
<thead><tr><th>Receptor</th><th>Effect</th></tr></thead>
<tbody>
<tr><td>H1</td><td>Vasodilation through nitric oxide, more permeability, edema and wheal, itch, bronchoconstriction</td></tr>
<tr><td>H2</td><td>More cAMP in parietal cells and more acid through the proton pump. Also heart and immune effects</td></tr>
<tr><td>H3</td><td>Presynaptic brake on histamine and other transmitters. Linked to wakefulness and attention</td></tr>
<tr><td>H4</td><td>Attracts immune cells and supports inflammation. Drugs are still being studied</td></tr>
</tbody></table></div>`
    },
    {
      h: "H1 antihistamines", s: "32 to 34, 38", b: `
<p>Most are <b>inverse agonists</b>: they hold the receptor in its inactive form. They reduce itching, sneezing and wheals.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>First generation</th><th>Second generation</th></tr></thead>
<tbody>
<tr><td>Drugs</td><td>Diphenhydramine, chlorpheniramine, hydroxyzine, promethazine</td><td>Cetirizine, loratadine, fexofenadine, desloratadine</td></tr>
<tr><td>Brain</td><td>Cross the blood-brain barrier</td><td>Enter less</td></tr>
<tr><td>Adverse effects</td><td>Sedation and antimuscarinic effects</td><td>Sedation still possible, mostly with cetirizine</td></tr>
<tr><td>Care</td><td>Older adults, drivers, urinary retention, glaucoma</td><td>Dose may need adjusting for kidney or liver</td></tr>
</tbody></table></div>
<p><b>Dimenhydrinate and meclizine</b> help motion sickness and vertigo through H1 and antimuscarinic effects. They make people sleepy and don't treat every cause of dizziness.</p>`
    },
    {
      h: "Allergic rhinitis, urticaria and anaphylaxis", s: "35 to 37, 41", b: `
<ul>
<li><b>Allergic rhinitis</b>: H1 antihistamines help sneezing, itching and a runny nose. For lasting congestion, <b>nasal corticosteroids</b> often work better. Azelastine nasal spray works fast.</li>
<li><b>Chronic spontaneous urticaria</b>: second-generation antihistamines first. The dose may be raised under supervision. Omalizumab if it doesn't respond.</li>
<li><b>Prevention</b>: cromolyn reduces mediator release. Ketotifen blocks H1 and stabilizes mast cells.</li>
</ul>
<p class="key">Anaphylaxis: intramuscular epinephrine first. Never delay it for an antihistamine. Antihistamines only help skin symptoms after the patient is stable.</p>`
    },
    {
      h: "H2 blockers and pitolisant", s: "39, 40", b: `
<h4>H2 antagonists</h4>
<p><b>Famotidine, cimetidine, nizatidine</b> reduce acid. PPIs are stronger in many situations. Repeated use may lead to <b>tolerance</b>. Adjust the dose in renal impairment.</p>
<h4>Pitolisant</h4>
<p>An <b>H3 inverse agonist</b> for narcolepsy. It takes the brake off, so more histamine is released in the brain. Think of insomnia, QT prolongation and CYP interactions.</p>`
    }
  ],
  cards: [
    ["Rate-limiting enzyme of serotonin synthesis", "Tryptophan hydroxylase.", "4"],
    ["TPH1 and TPH2: where?", "TPH1 in the periphery, TPH2 in serotonergic neurons.", "4"],
    ["End product of serotonin breakdown", "5-HIAA.", "5"],
    ["Which enzyme breaks down serotonin?", "MAO-A.", "5"],
    ["Which cells make most peripheral serotonin?", "Enterochromaffin cells.", "6"],
    ["How do platelets get serotonin?", "They take it up through SERT. They don't make it.", "6"],
    ["Which serotonin receptor is an ion channel?", "5-HT3.", "7"],
    ["Serotonin receptors that couple to Gs", "5-HT4, 5-HT6 and 5-HT7.", "7"],
    ["Which receptor is linked to drug-induced valve disease?", "5-HT2B.", "9"],
    ["What does 5-HT4 do in the gut?", "Promotes acetylcholine release and motility.", "11"],
    ["Four SSRIs on the slides", "Fluoxetine, sertraline, escitalopram, paroxetine.", "14"],
    ["Which electrolyte problem can SSRIs cause?", "Hyponatremia.", "14"],
    ["Two SNRIs", "Venlafaxine and duloxetine.", "15"],
    ["Main danger of tricyclic overdose", "Serious cardiac toxicity.", "15"],
    ["Two MAO inhibitors", "Phenelzine and tranylcypromine.", "16"],
    ["Tyramine plus an MAO inhibitor", "Hypertensive crisis.", "16"],
    ["Buspirone: receptor and use", "5-HT1A partial agonist for generalized anxiety disorder. Slow onset.", "17"],
    ["Triptans: receptors", "5-HT1B and 5-HT1D agonists.", "18"],
    ["When should triptans be avoided?", "Ischemic vascular disease and uncontrolled hypertension.", "18"],
    ["Lasmiditan: receptor and main limit", "5-HT1F agonist. Sedation and impaired driving.", "19"],
    ["Three 5-HT3 antagonists", "Ondansetron, granisetron, palonosetron.", "20"],
    ["Common adverse effects of 5-HT3 antagonists", "Headache and constipation. Some prolong QT.", "20"],
    ["Prucalopride", "Selective 5-HT4 agonist for chronic idiopathic constipation.", "21"],
    ["Mirtazapine: receptors it blocks", "α2, 5-HT2, 5-HT3 and H1.", "22"],
    ["Five signs of serotonin syndrome", "Clonus, hyperreflexia, agitation, diaphoresis, hyperthermia.", "23"],
    ["Drug for selected cases of serotonin syndrome", "Cyproheptadine. Benzodiazepines may also be used.", "23"],
    ["Telotristat", "Blocks tryptophan hydroxylase. For refractory carcinoid diarrhea.", "24"],
    ["Which enzyme makes histamine?", "Histidine decarboxylase.", "25"],
    ["H1 to H4: G proteins", "H1 Gq/11, H2 Gs, H3 and H4 Gi/o.", "27"],
    ["Which histamine receptor raises gastric acid?", "H2.", "29"],
    ["How do most H1 antihistamines work?", "As inverse agonists. They stabilize the inactive receptor.", "32"],
    ["Why do first-generation antihistamines cause sleepiness?", "They cross the blood-brain barrier.", "33"],
    ["Which second-generation antihistamine is most likely to cause sedation?", "Cetirizine.", "34"],
    ["First-line drug for chronic spontaneous urticaria", "A second-generation H1 antihistamine.", "36"],
    ["First-line treatment of anaphylaxis", "Intramuscular epinephrine.", "37"],
    ["Pitolisant", "H3 inverse agonist for narcolepsy.", "40"],
    ["Ketotifen", "Blocks H1 and stabilizes mast cells.", "41"]
  ],
  quiz: [
    { q: "Which step limits the rate of serotonin synthesis?", o: ["Tryptophan to 5-hydroxytryptophan", "5-hydroxytryptophan to 5-HT", "5-HT to 5-HIAA", "Uptake through SERT"], why: "Tryptophan hydroxylase does this step.", s: "4" },
    { q: "A patient has flushing and diarrhea. Which urine test supports a serotonin-secreting tumor?", o: ["5-HIAA", "Methemoglobin", "Histidine", "Tyramine"], why: "5-HIAA is the end product of serotonin breakdown.", s: "5, 24" },
    { q: "Which receptor is a ligand-gated ion channel?", o: ["5-HT3", "5-HT1A", "5-HT4", "H2"], why: "All other serotonin receptors, and all histamine receptors, couple to G proteins.", s: "7, 27" },
    { q: "Which drug treats migraine without directly constricting vessels?", o: ["Lasmiditan", "Sumatriptan", "An ergot derivative", "Rizatriptan"], why: "It acts on 5-HT1F. Triptans act on 5-HT1B/1D and can constrict cranial vessels.", s: "8, 18, 19" },
    { q: "Who shouldn't take sumatriptan?", o: ["A patient with ischemic heart disease", "A patient with allergic rhinitis", "A patient with constipation", "A patient with generalized anxiety"], why: "Triptans can constrict vessels. Uncontrolled hypertension is also a reason to avoid them.", s: "18" },
    { q: "A patient on phenelzine starts sertraline and develops clonus, sweating and fever. What is this?", o: ["Serotonin syndrome", "Hypertensive crisis from tyramine", "Carcinoid syndrome", "Tricyclic overdose"], why: "An MAO inhibitor with another serotonergic drug can cause serotonin toxicity.", s: "16, 23" },
    { q: "Which drug may be used in selected cases of serotonin syndrome?", o: ["Cyproheptadine", "Fluoxetine", "Ondansetron", "Prucalopride"], why: "It is a serotonin antagonist. Stopping the cause and supportive care come first.", s: "13, 23" },
    { q: "Why isn't buspirone useful in a panic attack happening now?", o: ["Its onset is delayed", "It causes panic", "It isn't absorbed orally", "It blocks 5-HT3"], why: "It is a 5-HT1A partial agonist for generalized anxiety disorder, not a rescue drug.", s: "17" },
    { q: "Which combination is common against chemotherapy-induced vomiting?", o: ["Ondansetron, dexamethasone and aprepitant", "Sumatriptan, buspirone and cetirizine", "Prucalopride, famotidine and codeine", "Fluoxetine, phenelzine and loratadine"], why: "It combines a 5-HT3 antagonist, a corticosteroid and an NK1 antagonist.", s: "20" },
    { q: "Which drug helps chronic idiopathic constipation through 5-HT4?", o: ["Prucalopride", "Palonosetron", "Telotristat", "Meclizine"], why: "5-HT3 antagonists such as palonosetron can cause constipation instead.", s: "20, 21" },
    { q: "Which receptor makes gastric parietal cells secrete acid?", o: ["H2", "H1", "H3", "H4"], why: "H2 raises cAMP, which stimulates the proton pump pathway.", s: "29" },
    { q: "A truck driver has allergic rhinitis. Which antihistamine group is preferred?", o: ["Second generation, because less enters the brain", "First generation, because it works on H2", "First generation, because it is stronger in the brain", "None, antihistamines don't help rhinitis"], why: "First-generation drugs are more sedating. Sedation is still possible with second-generation drugs.", s: "33 to 35" },
    { q: "A patient has a swollen throat and low blood pressure after eating nuts. What comes first?", o: ["Intramuscular epinephrine", "Oral cetirizine", "IV famotidine", "Nasal azelastine"], why: "Antihistamines don't reverse airway obstruction or shock.", s: "32, 37" },
    { q: "How does pitolisant keep people awake?", o: ["It blocks H3 autoreceptor activity, so more histamine is released", "It activates H1 receptors directly", "It inhibits histidine decarboxylase", "It blocks 5-HT2A receptors"], why: "H3 autoreceptors normally hold back histamine release in the brain.", s: "30, 40" },
    { q: "Which drug blocks α2, 5-HT2, 5-HT3 and H1 receptors?", o: ["Mirtazapine", "Venlafaxine", "Buspirone", "Trazodone"], why: "The H1 block helps explain the sedation. Weight gain can occur too.", s: "22" },
    { q: "Drug-induced heart valve disease is linked to which receptor?", o: ["5-HT2B", "5-HT2C", "5-HT1A", "5-HT7"], why: "5-HT2C is about appetite, 5-HT1A about neuronal firing.", s: "9" }
  ],
  drills: [
    {
      type: "sort", title: "Which signaling?", how: "Choose what each receptor couples to.", s: "7, 27",
      options: ["Gi/o", "Gq/11", "Gs", "Ion channel"],
      items: [["5-HT1", "Gi/o"], ["5-HT2", "Gq/11"], ["5-HT3", "Ion channel"], ["5-HT4", "Gs"], ["5-HT7", "Gs"], ["H1", "Gq/11"], ["H2", "Gs"], ["H3", "Gi/o"], ["H4", "Gi/o"]]
    },
    {
      type: "sort", title: "Which drug group?", how: "Choose the group for each drug.", s: "14 to 21",
      options: ["SSRI", "SNRI", "MAO inhibitor", "Triptan", "5-HT3 antagonist"],
      items: [["Escitalopram", "SSRI"], ["Paroxetine", "SSRI"], ["Duloxetine", "SNRI"], ["Venlafaxine", "SNRI"], ["Phenelzine", "MAO inhibitor"], ["Tranylcypromine", "MAO inhibitor"], ["Zolmitriptan", "Triptan"], ["Rizatriptan", "Triptan"], ["Granisetron", "5-HT3 antagonist"], ["Palonosetron", "5-HT3 antagonist"]]
    },
    {
      type: "sort", title: "First or second generation?", how: "Which generation of H1 antihistamine is it?", s: "33, 34",
      options: ["First generation", "Second generation"],
      items: [["Diphenhydramine", "First generation"], ["Hydroxyzine", "First generation"], ["Promethazine", "First generation"], ["Chlorpheniramine", "First generation"], ["Cetirizine", "Second generation"], ["Loratadine", "Second generation"], ["Fexofenadine", "Second generation"], ["Desloratadine", "Second generation"]]
    },
    {
      type: "order", title: "The life of serotonin", how: "Tap the steps in the right order.", s: "4, 5",
      items: ["Tryptophan hydroxylase acts on tryptophan", "The decarboxylase makes 5-HT", "VMAT packs 5-HT into vesicles", "SERT takes released 5-HT back up", "MAO-A breaks it down", "5-HIAA appears in the urine"]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["5-HT1A partial agonist for anxiety", ["buspirone"], "17"], ["5-HT1F agonist for migraine", ["lasmiditan"], "19"], ["Blocks tryptophan hydroxylase", ["telotristat"], "24"], ["H3 inverse agonist for narcolepsy", ["pitolisant"], "40"], ["Nasal antihistamine with fast relief", ["azelastine"], "35"], ["Serotonin antagonist for serotonin syndrome", ["cyproheptadine"], "23"], ["5-HT4 agonist for constipation", ["prucalopride"], "21"], ["First drug in anaphylaxis", ["epinephrine", "adrenaline"], "37"]]
    }
  ],
  match: [
    ["Sumatriptan", "Agonist at 5-HT1B/1D"], ["Buspirone", "Partial agonist at 5-HT1A"], ["Ondansetron", "Antagonist at 5-HT3"], ["Prucalopride", "Agonist at 5-HT4"], ["Famotidine", "Antagonist at H2"], ["Pitolisant", "Inverse agonist at H3"],
    ["Enterochromaffin cells", "Make most peripheral serotonin"], ["Platelets", "Take up serotonin but don't make it"], ["Raphe nuclei", "Source of serotonin in the brain"], ["Mast cells", "Store histamine and release it in allergy"], ["Enterochromaffin-like cells", "Make histamine in the stomach"], ["Hypothalamic neurons", "Make histamine in the brain"]
  ],
  exam: [
    {
      q: "Describe serotonin synthesis, storage and breakdown. Name the enzymes and transporters.", m: 5, s: "4, 5",
      p: [["Tryptophan hydroxylase makes 5-hydroxytryptophan (rate-limiting step)", 1], ["Aromatic L-amino acid decarboxylase makes 5-HT", 1], ["VMAT packs it into vesicles", 1], ["SERT takes it up into cells", 1], ["MAO-A breaks it down to 5-HIAA", 1]]
    },
    {
      q: "How do you recognize serotonin syndrome, and how do you treat it?", m: 6, s: "23",
      p: [["Cause: interaction, overdose or dose increase of serotonergic drugs", 1], ["Clonus or hyperreflexia", 1], ["Agitation, sweating or hyperthermia", 1], ["Stop the causative drugs", 1], ["Urgent supportive care", 1], ["Benzodiazepines, or cyproheptadine in selected cases", 1]]
    },
    {
      q: "Compare first- and second-generation H1 antihistamines.", m: 5, s: "32 to 34",
      p: [["First-generation example: diphenhydramine, chlorpheniramine, hydroxyzine or promethazine", 1], ["They cross the blood-brain barrier and cause sedation", 1], ["They have antimuscarinic effects, so care in glaucoma, urinary retention or older adults", 1], ["Second-generation example: cetirizine, loratadine, fexofenadine or desloratadine", 1], ["They enter the brain less and are preferred in rhinitis or urticaria", 1]]
    },
    {
      q: "Compare triptans and lasmiditan in acute migraine.", m: 5, s: "18, 19",
      p: [["Triptans activate 5-HT1B/1D receptors", 1], ["They reduce trigeminal neuropeptide release and can constrict cranial vessels", 1], ["Avoid them in ischemic vascular disease or uncontrolled hypertension", 1], ["Lasmiditan is a selective 5-HT1F agonist without direct vasoconstriction", 1], ["It causes sedation and impairs driving", 1]]
    },
    {
      q: "Give the effect of each histamine receptor H1 to H4, and one drug that acts on H1, one on H2 and one on H3.", m: 7, s: "28 to 40",
      p: [["H1: vasodilation, permeability, itch or bronchoconstriction", 1], ["H2: gastric acid secretion", 1], ["H3: presynaptic inhibition of histamine release, linked to wakefulness", 1], ["H4: immune cells, chemotaxis or inflammation", 1], ["H1 drug, e.g. cetirizine or diphenhydramine", 1], ["H2 drug: famotidine, cimetidine or nizatidine", 1], ["H3 drug: pitolisant", 1]]
    },
    {
      q: "Why are antihistamines not enough in anaphylaxis, and what is the right treatment?", m: 4, s: "32, 37",
      p: [["They don't reliably reverse airway obstruction or shock", 1], ["Intramuscular epinephrine is first-line", 1], ["Airway support, emergency assessment or fluids may be needed", 1], ["Antihistamines are only an add-on for skin symptoms after stabilization", 1]]
    }
  ]
};
