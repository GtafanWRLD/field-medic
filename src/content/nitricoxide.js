// Pharmacology 5: Nitric oxide. Everything here comes from the 40 lecture slides.
module.exports = {
  id: "nitricoxide",
  notes: [
    {
      h: "The big picture", s: "2, 10", b: `
<p>Nitric oxide (NO) is a gas that works as a signal. It passes easily through cell membranes and acts in the heart and vessels, in inflammation and in nerves.</p>
<p class="key">NO activates soluble guanylyl cyclase (sGC). sGC makes cGMP from GTP. cGMP relaxes smooth muscle, so vessels dilate.</p>
<h4>Don't mix these up</h4>
<div class="tbl"><table>
<thead><tr><th>Gas</th><th>What it is</th></tr></thead>
<tbody>
<tr><td>Nitric oxide, NO</td><td>The signaling molecule</td></tr>
<tr><td>Nitrous oxide, N<sub>2</sub>O</td><td>An anesthetic gas</td></tr>
<tr><td>Nitrogen dioxide, NO<sub>2</sub></td><td>A toxic gas that irritates the lungs</td></tr>
</tbody></table></div>`
    },
    {
      h: "The three NO synthases", s: "3 to 8", b: `
<p>NO synthase (NOS) makes NO from <b>L-arginine</b>. The reaction needs O<sub>2</sub>, NADPH and the cofactors heme, tetrahydrobiopterin and FAD.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>NOS-1</th><th>NOS-2</th><th>NOS-3</th></tr></thead>
<tbody>
<tr><td>Name</td><td>nNOS (neuronal)</td><td>iNOS (inducible)</td><td>eNOS (endothelial)</td></tr>
<tr><td>Where</td><td>Neurons, skeletal muscle</td><td>Macrophages, smooth muscle cells</td><td>Endothelial cells, neurons</td></tr>
<tr><td>Expression</td><td>Constitutive</td><td>Switched on by inflammation</td><td>Constitutive</td></tr>
<tr><td>Calcium</td><td>Needed</td><td>Not needed</td><td>Needed</td></tr>
</tbody></table></div>
<ul>
<li><b>nNOS and eNOS</b>: calcium rises, binds <b>calmodulin</b>, and the complex switches the enzyme on.</li>
<li><b>iNOS</b>: hardly present until inflammatory mediators switch on its gene. Then it makes <b>large amounts</b> of NO without needing calcium.</li>
</ul>`
    },
    {
      h: "How NO signals and how it ends", s: "9 to 12", b: `
<p>NO changes proteins by binding to them. Its main target is the iron in <b>sGC</b>. cGMP then activates <b>protein kinase G</b>. Under oxidative stress NO can also react with superoxide and nitrate tyrosine.</p>
<h4>How NO is inactivated</h4>
<ul>
<li>It reacts with metals, O<sub>2</sub> and reactive oxygen species, so it acts only for a short time.</li>
<li>With heme iron it is oxidized to <b>nitrate</b>.</li>
<li>With O<sub>2</sub> it forms <b>nitrogen dioxide</b>.</li>
<li>With superoxide it forms <b>peroxynitrite</b>, which is highly reactive.</li>
<li>With hemoglobin it forms products that let red cells carry NO activity around the body.</li>
</ul>
<p><b>Superoxide dismutase</b> removes superoxide. Less peroxynitrite forms, so NO is stronger and lasts longer.</p>`
    },
    {
      h: "Endothelial NO, step by step", s: "26, 27", b: `
<ol>
<li>Acetylcholine or bradykinin acts on the endothelial cell.</li>
<li>Calcium in the cell rises and binds calmodulin.</li>
<li>eNOS is activated and makes NO from L-arginine.</li>
<li>NO diffuses into the smooth muscle cell and activates sGC.</li>
<li>cGMP rises and activates protein kinase G.</li>
<li>Less calcium enters, and the muscle relaxes.</li>
<li>Phosphodiesterases turn cGMP into GMP, and the signal ends.</li>
</ol>
<p>Mice without the eNOS gene have higher vascular tone and higher mean arterial pressure.</p>`
    },
    {
      h: "Blocking NO", s: "13, 14, 32, 36", b: `
<div class="tbl"><table>
<thead><tr><th>Inhibitor</th><th>How it works</th></tr></thead>
<tbody>
<tr><td>L-NMMA, L-NAME</td><td>Compete with arginine. Not selective</td></tr>
<tr><td>7-Nitroindazole</td><td>Competes at the tetrahydrobiopterin and arginine sites. Partly selective for NOS-1 in vivo</td></tr>
<tr><td>Methylene blue</td><td>Inhibits soluble guanylyl cyclase</td></tr>
<tr><td>Hemoglobin</td><td>Scavenges NO</td></tr>
</tbody></table></div>
<p>NOS inhibitors <b>aren't approved</b> for any use, and trials have failed so far. One likely reason is that they block all three enzymes in all tissues, including the helpful eNOS.</p>`
    },
    {
      h: "NO donors: nitrates and nitrites", s: "15 to 18", b: `
<p>NO donors release NO to relax smooth muscle. Many are prodrugs, so they act most where the tissue has the enzyme to convert them.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Organic nitrates</th><th>Organic nitrites</th></tr></thead>
<tbody>
<tr><td>Example</td><td>Nitroglycerin, isosorbide dinitrate</td><td>Amyl nitrite (inhaled)</td></tr>
<tr><td>Dilates</td><td>Mostly <b>veins</b>, and coronary arteries</td><td><b>Arteries</b></td></tr>
<tr><td>Rapid tolerance</td><td>Yes, with continuous use</td><td>No</td></tr>
</tbody></table></div>
<ul>
<li>Nitroglycerin is converted by <b>mitochondrial aldehyde dehydrogenase 2</b>, which is rich in venous smooth muscle.</li>
<li>Dilated veins lower the <b>preload</b>. Together with the coronary dilation, this explains the effect in angina.</li>
<li>Nitrates have little effect on platelets, which seem to lack the enzymes.</li>
<li>Tolerance may come from reactive oxygen species that inhibit aldehyde dehydrogenase 2.</li>
<li>Amyl nitrite is misused for euphoria and sex. It has mostly been replaced by nitrates.</li>
</ul>
<p class="key">Amyl nitrite together with a phosphodiesterase inhibitor such as sildenafil can cause lethal hypotension.</p>`
    },
    {
      h: "NO donors: nitroprusside and NO gas", s: "19 to 21", b: `
<h4>Sodium nitroprusside</h4>
<p>It dilates <b>both arterioles and venules</b> and is used to lower blood pressure fast. Each molecule gives <b>one NO and five cyanide</b>.</p>
<h4>Inhaled NO</h4>
<ul>
<li>Infants: <b>hypoxic respiratory failure</b>.</li>
<li>Adults: pulmonary hypertension, acute hypoxemia and cardiopulmonary resuscitation, based on short-term improvement in lung function.</li>
<li>It is stored mixed with <b>nitrogen</b>, which hardly reacts with it, and diluted before use.</li>
</ul>
<p class="key">Two things to monitor during inhaled NO: nitrogen dioxide, which irritates the lungs, and methemoglobin, which has Fe<sup>3+</sup> and can't bind O<sub>2</sub>.</p>`
    },
    {
      h: "Making the body's own NO work better", s: "22 to 25", b: `
<div class="two">
<div><h4>PDE5 inhibitors</h4><p>Sildenafil, tadalafil, vardenafil</p><ul><li>Stop cGMP from being broken down</li><li>PDE5 is rich in the corpora cavernosa and in lung vessels</li></ul></div>
<div><h4>sGC stimulators</h4><p>Riociguat</p><ul><li>Bind sGC directly</li><li>Raise its affinity for NO, so more cGMP is made</li><li>For some forms of pulmonary hypertension</li></ul></div>
</div>`
    },
    {
      h: "NO protects blood vessels", s: "28 to 30", b: `
<h4>Against thrombosis</h4>
<ul><li>NO inhibits platelet activation through cGMP.</li><li>It may also increase fibrinolysis.</li><li>In diabetes the endothelium makes less NO, so clots form more easily.</li></ul>
<h4>Against atherosclerosis</h4>
<ul>
<li>Stops vascular smooth muscle cells from growing and moving.</li>
<li>Reduces adhesion molecules, so fewer monocytes and leukocytes stick to the wall.</li>
<li>Blocks oxidation of LDL, so fewer foam cells form.</li>
<li>Makes the endothelium less permeable to lipoproteins.</li>
</ul>
<p>Smoking, high blood lipids, diabetes and hypertension all go with <b>less</b> endothelial NO.</p>`
    },
    {
      h: "Septic shock and inflammation", s: "31, 33", b: `
<p>In sepsis, bacterial <b>endotoxin</b> and cytokines such as tumor necrosis factor α switch on <b>iNOS</b> in many cells. The flood of NO causes severe hypotension, shock and sometimes death. NOS inhibitors reduce or reverse this hypotension in humans and animals.</p>
<p>NO also has a good side: together with <b>peroxynitrite</b> it kills microbes. Too much for too long makes tissue damage worse.</p>`
    },
    {
      h: "NO in the nervous system", s: "34 to 37", b: `
<ul>
<li>NO is <b>not stored in vesicles</b>. It is made on demand and diffuses straight to nearby cells.</li>
<li>Glutamate opens <b>NMDA</b> receptors, calcium enters and nNOS is activated.</li>
<li>NO can travel back to the presynaptic ending (<b>retrograde messenger</b>) and increase transmitter release. This supports learning and memory.</li>
<li>Too much NMDA activity and NO is linked to nerve cell death in <b>stroke, ALS and Parkinson disease</b>.</li>
</ul>
<h4>Peripheral nerves and erection</h4>
<p>Some <b>NANC</b> neurons (nonadrenergic, noncholinergic) release NO. In the penis it relaxes the smooth muscle of the corpora cavernosa and starts an erection. PDE5 inhibitors make this effect stronger.</p>`
    },
    {
      h: "NO in the lungs", s: "38, 39", b: `
<p>Inhaled NO dilates vessels in the parts of the lung that are <b>well ventilated</b>. Blood moves there from poorly ventilated areas, so the ventilation-perfusion mismatch shrinks and oxygenation improves. It has little effect on the rest of the circulation.</p>
<p>In newborns with severe failure, the slides give ECMO as the current treatment. ECMO doesn't act on pulmonary pressure directly, but NO does.</p>`
    },
    {
      h: "Drug table", s: "20, 25, 40", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Mechanism</th><th>Used for</th><th>Route</th><th>Toxicity</th></tr></thead>
<tbody>
<tr><td>Nitric oxide</td><td>Activates sGC, raises cGMP</td><td>Hypoxic respiratory failure, pulmonary hypertension</td><td>Inhaled gas</td><td>Methemoglobinemia</td></tr>
<tr><td>Sildenafil</td><td>Inhibits PDE5</td><td>Erectile dysfunction, pulmonary hypertension</td><td>Oral</td><td>Hypotension</td></tr>
<tr><td>Riociguat</td><td>Stimulates sGC</td><td>Pulmonary hypertension</td><td>Oral</td><td>Hypotension, upset stomach and bowels</td></tr>
</tbody></table></div>`
    }
  ],
  cards: [
    ["Main target of NO", "Soluble guanylyl cyclase (sGC).", "10"],
    ["What does sGC make?", "cGMP from GTP.", "10"],
    ["NO, N₂O and NO₂: which is which?", "NO is the signal, N₂O is an anesthetic gas, NO₂ is toxic to the lungs.", "2"],
    ["What is NO made from?", "L-arginine, with O₂ and NADPH.", "4"],
    ["Three cofactors of NO synthase", "Heme, tetrahydrobiopterin, FAD.", "5"],
    ["Which NOS isoforms need calcium?", "nNOS (NOS-1) and eNOS (NOS-3).", "6"],
    ["Which NOS isoform is switched on by inflammation?", "iNOS (NOS-2). It makes large amounts of NO without needing calcium.", "7"],
    ["What does calcium bind to before it activates eNOS?", "Calmodulin.", "6"],
    ["NO plus superoxide gives", "Peroxynitrite.", "12"],
    ["What does superoxide dismutase do for NO?", "Removes superoxide, so NO is stronger and lasts longer.", "12"],
    ["L-NMMA and L-NAME", "Nonselective NOS inhibitors that compete with arginine.", "32"],
    ["Methylene blue: action on the NO pathway", "Inhibits soluble guanylyl cyclase.", "32"],
    ["Hemoglobin: action on NO", "Scavenges it.", "32"],
    ["Are NOS inhibitors approved for clinical use?", "No. Trials have been unsuccessful so far.", "13"],
    ["Which enzyme converts nitroglycerin to NO?", "Mitochondrial aldehyde dehydrogenase 2.", "16"],
    ["Why does nitroglycerin act mostly on veins?", "Its converting enzyme is rich in venous smooth muscle.", "16"],
    ["How does nitroglycerin help in angina?", "It lowers preload by dilating veins, and it dilates coronary arteries.", "16"],
    ["Nitrates or nitrites: which cause rapid tolerance?", "Nitrates, during continuous use.", "17, 18"],
    ["Amyl nitrite plus sildenafil", "Can cause lethal hypotension.", "18"],
    ["What does one molecule of nitroprusside release?", "One NO and five cyanide.", "19"],
    ["Nitroprusside: use", "Rapid pressure reduction in arterial hypertension.", "19"],
    ["What do you monitor during inhaled NO?", "Nitrogen dioxide and methemoglobin.", "21"],
    ["Why is methemoglobin a problem?", "It has Fe³⁺ instead of Fe²⁺ and can't bind O₂.", "21"],
    ["Why is NO gas stored with nitrogen?", "Nitrogen doesn't readily react with NO.", "21"],
    ["How does sildenafil raise cGMP?", "It inhibits PDE5, which breaks cGMP down.", "24"],
    ["How does riociguat work?", "It binds sGC directly, raises its affinity for NO and increases cGMP synthesis.", "25"],
    ["Two endogenous vasodilators that work through endothelial NO", "Acetylcholine and bradykinin.", "26"],
    ["How does NO act on platelets?", "It inhibits their activation through cGMP.", "28"],
    ["How does NO reduce foam cells?", "It blocks the oxidation of LDL.", "30"],
    ["Which NOS causes the hypotension of septic shock?", "iNOS, switched on by endotoxin and cytokines.", "31"],
    ["How is NO different from classic transmitters?", "It isn't stored in vesicles. It is made on demand and diffuses away.", "34"],
    ["Which receptor most often triggers NO synthesis in neurons?", "The NMDA glutamate receptor, through calcium entry.", "34"],
    ["What starts a penile erection?", "NO from NANC neurons relaxes smooth muscle in the corpora cavernosa.", "37"],
    ["Why does inhaled NO improve oxygenation?", "It dilates vessels in well-ventilated areas and reduces ventilation-perfusion mismatch.", "38"]
  ],
  quiz: [
    { q: "Which enzyme does NO activate to relax smooth muscle?", o: ["Soluble guanylyl cyclase", "Adenylyl cyclase", "Phosphodiesterase 5", "Phospholipase C"], why: "sGC makes cGMP. PDE5 breaks cGMP down.", s: "10, 24" },
    { q: "Which NO synthase works without calcium regulation?", o: ["iNOS", "eNOS", "nNOS", "None of them"], why: "iNOS is controlled by switching on its gene. The other two are activated by calcium and calmodulin.", s: "6, 7" },
    { q: "NO is made from which amino acid?", o: ["L-arginine", "L-tyrosine", "Glycine", "Glutamate"], why: "That is why arginine analogs such as L-NMMA inhibit the synthesis.", s: "4, 13" },
    { q: "Which gas is an anesthetic?", o: ["Nitrous oxide", "Nitric oxide", "Nitrogen dioxide", "Peroxynitrite"], why: "Nitric oxide is the signaling molecule and nitrogen dioxide is a toxic lung irritant.", s: "2" },
    { q: "Why does nitroglycerin dilate veins more than most arteries?", o: ["Venous smooth muscle is rich in mitochondrial aldehyde dehydrogenase 2", "Veins have more iNOS", "Arteries have no guanylyl cyclase", "It is destroyed in arterial blood"], why: "The enzyme converts nitroglycerin to NO.", s: "16" },
    { q: "A man who uses amyl nitrite takes sildenafil. What is the danger?", o: ["Lethal hypotension", "Hypertensive crisis", "Cyanide poisoning", "Bronchospasm"], why: "One drug supplies NO and the other stops cGMP from being broken down, so vessels dilate too much.", s: "18, 23" },
    { q: "Which drug releases cyanide?", o: ["Sodium nitroprusside", "Nitroglycerin", "Riociguat", "Isosorbide dinitrate"], why: "Each molecule gives five cyanide and one NO.", s: "19" },
    { q: "Which two substances are monitored during inhaled NO treatment?", o: ["Nitrogen dioxide and methemoglobin", "Cyanide and lactate", "Nitrous oxide and carbon dioxide", "cGMP and arginine"], why: "Nitrogen dioxide irritates the lungs and methemoglobin can't carry O₂.", s: "21" },
    { q: "How does riociguat work?", o: ["It stimulates soluble guanylyl cyclase", "It inhibits PDE5", "It releases NO", "It inhibits eNOS"], why: "It makes sGC more sensitive to NO, so more cGMP is formed.", s: "25" },
    { q: "How does acetylcholine dilate a vessel with a healthy endothelium?", o: ["It raises endothelial calcium, which activates eNOS", "It blocks calcium in smooth muscle directly", "It switches on the iNOS gene", "It inhibits phosphodiesterase"], why: "The NO made in the endothelium then diffuses to the smooth muscle.", s: "26, 27" },
    { q: "Which change is typical of septic shock?", o: ["iNOS is induced and NO rises sharply", "eNOS disappears and NO falls", "nNOS is blocked by endotoxin", "PDE5 is induced and cGMP falls"], why: "Endotoxin and cytokines induce iNOS in many cell types, which leads to severe hypotension.", s: "31" },
    { q: "Which of these is an anti-atherosclerotic effect of NO?", o: ["Less adhesion of monocytes to the endothelium", "More LDL oxidation", "More growth of smooth muscle cells", "Higher permeability to lipoproteins"], why: "NO reduces adhesion molecules. It also lowers LDL oxidation, smooth muscle growth and permeability.", s: "29, 30" },
    { q: "How does NO differ from glutamate as a transmitter?", o: ["It is made on demand and not stored in vesicles", "It is released by vesicle fusion", "It acts only on ion channels", "It can't cross membranes"], why: "NO diffuses straight to neighboring cells.", s: "34" },
    { q: "What does methylene blue do in the NO pathway?", o: ["Inhibits soluble guanylyl cyclase", "Donates NO", "Inhibits arginine uptake", "Activates PDE5"], why: "Hemoglobin is the scavenger, and L-NMMA and L-NAME block NO synthase.", s: "32" },
    { q: "Why does inhaled NO help match ventilation and perfusion?", o: ["It dilates vessels only where air reaches", "It constricts vessels in healthy lung", "It opens collapsed alveoli", "It raises systemic blood pressure"], why: "Blood is redirected from poorly ventilated to well-ventilated areas.", s: "38" },
    { q: "Which statement about nitrates and nitrites is right?", o: ["Nitrates cause rapid tolerance, nitrites don't", "Nitrites cause rapid tolerance, nitrates don't", "Both cause rapid tolerance", "Neither needs metabolic activation"], why: "Tolerance develops during continuous nitrate use. Both groups need activation in the body.", s: "17, 18" }
  ],
  drills: [
    {
      type: "sort", title: "Which NO synthase?", how: "Choose the isoform that fits.", s: "3 to 8",
      options: ["NOS-1 (nNOS)", "NOS-2 (iNOS)", "NOS-3 (eNOS)"],
      items: [["Found in macrophages", "NOS-2 (iNOS)"], ["Induced by inflammatory mediators", "NOS-2 (iNOS)"], ["Not regulated by calcium", "NOS-2 (iNOS)"], ["Activated through NMDA receptors in neurons", "NOS-1 (nNOS)"], ["Found in skeletal muscle", "NOS-1 (nNOS)"], ["Activated by acetylcholine in vessels", "NOS-3 (eNOS)"], ["Keeps blood pressure down in mice", "NOS-3 (eNOS)"], ["Main cause of hypotension in sepsis", "NOS-2 (iNOS)"]]
    },
    {
      type: "order", title: "From acetylcholine to relaxation", how: "Tap the steps in the right order.", s: "26, 27",
      items: ["Acetylcholine acts on the endothelial cell", "Calcium rises and binds calmodulin", "eNOS makes NO from L-arginine", "NO activates guanylyl cyclase in the smooth muscle", "cGMP activates protein kinase G", "Smooth muscle relaxes"]
    },
    {
      type: "sort", title: "More or less NO effect?", how: "Does it strengthen or weaken the NO pathway?", s: "12, 15 to 25, 32",
      options: ["Strengthens", "Weakens"],
      items: [["Sildenafil", "Strengthens"], ["Riociguat", "Strengthens"], ["Nitroglycerin", "Strengthens"], ["Superoxide dismutase", "Strengthens"], ["Sodium nitroprusside", "Strengthens"], ["L-NAME", "Weakens"], ["Methylene blue", "Weakens"], ["Hemoglobin", "Weakens"], ["7-Nitroindazole", "Weakens"]]
    },
    {
      type: "type", title: "Name it", how: "Type the answer. Small spelling slips are fine.",
      items: [["sGC stimulator for pulmonary hypertension", ["riociguat"], "25"], ["NO donor that also releases cyanide", ["sodium nitroprusside", "nitroprusside"], "19"], ["Inhaled organic nitrite", ["amyl nitrite"], "18"], ["Product of NO and superoxide", ["peroxynitrite"], "12"], ["Form of hemoglobin that can't bind oxygen", ["methemoglobin", "methaemoglobin"], "21"], ["Second messenger made by guanylyl cyclase", ["cgmp", "cyclic gmp"], "10"], ["PDE5 inhibitor in the drug table", ["sildenafil"], "40"], ["Protein that carries calcium to eNOS", ["calmodulin"], "6"]]
    }
  ],
  match: [
    ["Nitroglycerin", "Organic nitrate, dilates mostly veins"], ["Amyl nitrite", "Inhaled organic nitrite, dilates arteries"], ["Nitroprusside", "Dilates arterioles and venules, releases cyanide"], ["Sildenafil", "Inhibits PDE5"], ["Riociguat", "Stimulates soluble guanylyl cyclase"], ["L-NMMA", "Competes with arginine at NO synthase"],
    ["cGMP", "Second messenger of NO"], ["Calmodulin", "Binds calcium and activates eNOS"], ["Peroxynitrite", "NO plus superoxide"], ["Methemoglobin", "Contains Fe³⁺"], ["NMDA receptor", "Lets calcium in and activates nNOS"], ["NANC neurons", "Release NO in the penis and gut"]
  ],
  exam: [
    {
      q: "Compare the three NO synthase isoforms by location, expression and calcium.", m: 6, s: "3 to 8",
      p: [["NOS-1 (nNOS): neurons or skeletal muscle", 1], ["NOS-2 (iNOS): macrophages or smooth muscle cells", 1], ["NOS-3 (eNOS): endothelial cells or neurons", 1], ["NOS-1 and NOS-3 are constitutive", 1], ["NOS-2 is induced by inflammatory mediators", 1], ["NOS-1 and NOS-3 are regulated by calcium and calmodulin, NOS-2 isn't", 1]]
    },
    {
      q: "Describe how acetylcholine relaxes a blood vessel through nitric oxide.", m: 6, s: "26, 27",
      p: [["It raises calcium in the endothelial cell", 1], ["Calcium-calmodulin activates eNOS", 1], ["eNOS makes NO from L-arginine", 1], ["NO diffuses into smooth muscle and activates soluble guanylyl cyclase", 1], ["cGMP rises and activates protein kinase G", 1], ["Calcium entry falls and the muscle relaxes", 1]]
    },
    {
      q: "Why does nitroglycerin relieve angina, and why does its effect fade during continuous use?", m: 5, s: "16, 17",
      p: [["It is converted to NO by mitochondrial aldehyde dehydrogenase 2", 1], ["Venous dilation lowers preload", 1], ["Coronary arteries dilate", 1], ["Tolerance develops during continuous use", 1], ["Reactive oxygen species may inhibit aldehyde dehydrogenase 2 (or the body's own NO synthesis)", 1]]
    },
    {
      q: "A newborn is treated with inhaled NO. Explain how it helps and what must be monitored, and why.", m: 5, s: "20, 21, 38",
      p: [["It dilates pulmonary vessels and lowers pulmonary artery pressure or resistance", 1], ["Blood goes to well-ventilated areas, so oxygenation improves", 1], ["Nitrogen dioxide must be monitored", 1], ["Methemoglobin must be monitored", 1], ["Reason: nitrogen dioxide irritates the lung, or methemoglobin can't bind O₂", 1]]
    },
    {
      q: "Explain the role of NO in septic shock.", m: 4, s: "31",
      p: [["Endotoxin and cytokines such as TNF-α are the trigger", 1], ["They induce iNOS in macrophages and many other cells", 1], ["Large amounts of NO are made", 1], ["This causes severe hypotension and shock", 1]]
    },
    {
      q: "Compare how sildenafil and riociguat increase the effect of NO, and give one use of each.", m: 4, s: "22 to 25, 40",
      p: [["Sildenafil inhibits PDE5, so cGMP is broken down more slowly", 1], ["Sildenafil is used for erectile dysfunction or pulmonary hypertension", 1], ["Riociguat stimulates soluble guanylyl cyclase, so more cGMP is made", 1], ["Riociguat is used for pulmonary hypertension", 1]]
    }
  ]
};
