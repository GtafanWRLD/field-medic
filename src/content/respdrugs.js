// Pharmacology 6: Respiratory system pharmacology. Everything here comes from the 41 slides in the file.
// Slides printed 40 to 43 and 46 to 50 are missing from the file. Pages 40 and 41 are printed 44 and 45.
// The section on cough and mucus drugs comes from Pharmacology 7.
module.exports = {
  id: "respdrugs",
  notes: [
    {
      h: "The big picture", s: "3, 4, 7", b: `
<p>The airway has a brake and an accelerator. <b>Acetylcholine</b> from the vagus acts on <b>M3</b> receptors and narrows the bronchi. <b>β2 receptors</b> relax them. Inflammation adds swelling and mucus.</p>
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Drugs</th></tr></thead>
<tbody>
<tr><td>Bronchodilators</td><td>β2 agonists, antimuscarinics, methylxanthines</td></tr>
<tr><td>Anti-inflammatory</td><td>Corticosteroids, leukotriene modifiers</td></tr>
<tr><td>Biologics</td><td>Antibodies against one inflammatory pathway</td></tr>
<tr><td>Others</td><td>Cough, mucus and pulmonary vascular drugs</td></tr>
</tbody></table></div>
<p><b>Slide note:</b> Slides printed 40 to 43 and 46 to 50 are missing from the file. The first group was probably about cough and mucus drugs, because slide 7 lists them and no other slide covers them. The second was probably cases and a summary. The numbers on this site are PDF pages, so page 40 is printed 44.</p>`
    },
    {
      h: "Asthma and COPD compared", s: "5, 6", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Asthma</th><th>COPD</th></tr></thead>
<tbody>
<tr><td>Obstruction</td><td><b>Variable</b>, with overreactive airways</td><td><b>Persistent</b></td></tr>
<tr><td>Cause</td><td>Often type 2 inflammation</td><td>Smoking and other exposures</td></tr>
<tr><td>Typical cells</td><td>Eosinophils (IL-4, IL-5, IL-13)</td><td>Neutrophils</td></tr>
<tr><td>Structure</td><td>Remodeling can develop over time</td><td>Small airway disease and emphysema</td></tr>
<tr><td>Basis of treatment</td><td>Inhaled corticosteroid</td><td>Long-acting bronchodilators</td></tr>
</tbody></table></div>
<p>In COPD, bronchodilators reduce air trapping, and with it the symptoms.</p>`
    },
    {
      h: "Inhalers", s: "8, 9", b: `
<p>Inhaled drugs go straight to the airway, so less reaches the rest of the body. Particle size, inspiratory flow and technique decide how much arrives.</p>
<div class="tbl"><table>
<thead><tr><th>Device</th><th>What it needs</th></tr></thead>
<tbody>
<tr><td>Pressurized metered-dose inhaler</td><td>Coordination, or a spacer</td></tr>
<tr><td>Dry powder inhaler</td><td>A strong enough breath in</td></tr>
<tr><td>Soft mist inhaler</td><td>Makes a slow aerosol</td></tr>
<tr><td>Nebulizer</td><td>For when handheld devices don't suit</td></tr>
</tbody></table></div>`
    },
    {
      h: "β2 agonists", s: "10 to 14", b: `
<p>β2 receptor → Gs → adenylyl cyclase → more cAMP → protein kinase A → relaxed smooth muscle. They <b>don't directly control chronic inflammation</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Type</th><th>Drugs</th><th>Use</th></tr></thead>
<tbody>
<tr><td>Short acting (SABA)</td><td>Albuterol, terbutaline</td><td>Quick relief of acute bronchospasm</td></tr>
<tr><td>Long acting (LABA)</td><td>Formoterol (rapid onset), salmeterol (slower onset)</td><td>Better symptom control</td></tr>
<tr><td>Ultra-long acting</td><td>Indacaterol, olodaterol, vilanterol</td><td>Once a day, mainly in COPD</td></tr>
</tbody></table></div>
<p><b>Adverse effects</b>: tremor, tachycardia, palpitations and <b>hypokalemia</b> at high doses.</p>
<p class="key">In asthma, always give a LABA together with an inhaled corticosteroid, never alone. Needing the rescue inhaler too often means the asthma is poorly controlled.</p>`
    },
    {
      h: "Antimuscarinics", s: "15 to 18", b: `
<p>They block M3 receptors, so acetylcholine can't narrow the bronchi. The inhaled ones are <b>quaternary</b> compounds, so little is absorbed. They are especially useful in <b>COPD</b>.</p>
<ul>
<li><b>Ipratropium</b> (short acting): COPD, and added in severe acute asthma. Dry mouth is common.</li>
<li><b>Tiotropium, umeclidinium, glycopyrronium</b> (long acting, LAMA): maintenance. They reduce COPD symptoms and exacerbations. Tiotropium can be added in some patients with asthma.</li>
<li>Watch for <b>urinary retention and glaucoma</b>.</li>
</ul>
<p><b>LABA + LAMA</b> work on two different pathways and often help COPD symptoms more than either one alone.</p>`
    },
    {
      h: "Theophylline", s: "19 to 21", b: `
<p>A methylxanthine. It inhibits phosphodiesterases and blocks adenosine receptors. The bronchodilation is modest and the <b>therapeutic index is narrow</b>, so safer inhaled drugs are preferred.</p>
<div class="two">
<div><h4>Level goes down</h4><ul><li>Smoking increases clearance</li></ul></div>
<div><h4>Level goes up</h4><ul><li>Some antibiotics</li><li>Illness</li><li>Other interactions</li></ul></div>
</div>
<p>It is broken down in the liver, partly by <b>CYP1A2</b>. Drug levels may need to be measured.</p>
<p class="key">Early toxicity: nausea, vomiting, insomnia. Severe toxicity: arrhythmias and seizures. This is urgent.</p>`
    },
    {
      h: "Corticosteroids", s: "22 to 25", b: `
<h4>Inhaled (ICS)</h4>
<p><b>Budesonide, fluticasone, beclomethasone</b>. They act on glucocorticoid receptors, change gene transcription and calm the inflammation. They reduce asthma exacerbations, but they don't open the airway right away.</p>
<ul>
<li>Local effects: <b>oral candidiasis and hoarseness</b>. Rinse the mouth after use.</li>
<li>High total exposure can cause systemic effects.</li>
<li>In COPD they raise the risk of <b>pneumonia</b>.</li>
</ul>
<h4>Systemic</h4>
<p><b>Prednisone or prednisolone</b> for significant exacerbations. They speed recovery. Repeated courses harm metabolism and bone.</p>
<h4>ICS + LABA</h4>
<p>Example: <b>budesonide-formoterol</b>. Some ICS-formoterol plans use the same inhaler for maintenance and relief.</p>`
    },
    {
      h: "Leukotriene drugs and cromolyn", s: "26 to 28", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How it works</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Montelukast</td><td>Blocks CysLT1 receptors</td><td>Serious neuropsychiatric effects</td></tr>
<tr><td>Zileuton</td><td>Inhibits 5-lipoxygenase</td><td>Liver function, interactions</td></tr>
<tr><td>Cromolyn</td><td>Stops mast cells from releasing mediators</td><td>Limited effect and availability</td></tr>
</tbody></table></div>
<p>Cysteinyl leukotrienes narrow the bronchi and increase mucus. Leukotriene drugs usually control asthma less well than ICS. <b>None of these three helps in an acute attack.</b></p>`
    },
    {
      h: "Biologics for severe asthma", s: "29 to 32", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Target</th><th>Used in</th></tr></thead>
<tbody>
<tr><td>Omalizumab</td><td>Free IgE</td><td>Severe allergic asthma. Anaphylaxis is a rare risk</td></tr>
<tr><td>Mepolizumab, reslizumab</td><td>IL-5</td><td>Severe eosinophilic asthma</td></tr>
<tr><td>Benralizumab</td><td>IL-5 receptor α, depletes eosinophils</td><td>Severe eosinophilic asthma</td></tr>
<tr><td>Dupilumab</td><td>IL-4 receptor α, blocks IL-4 and IL-13</td><td>Type 2 asthma</td></tr>
<tr><td>Tezepelumab</td><td>TSLP, early in the inflammatory chain</td><td>Severe asthma with different biomarker levels</td></tr>
</tbody></table></div>`
    },
    {
      h: "Treating asthma", s: "33, 34", b: `
<h4>Long term</h4>
<ol>
<li>Confirm the diagnosis. Check symptoms and exacerbation risk.</li>
<li>Use a treatment that contains ICS.</li>
<li>Before stepping up, check <b>inhaler technique and adherence</b>.</li>
<li>In severe disease, look at the phenotype and refer to a specialist.</li>
</ol>
<h4>Acute exacerbation</h4>
<ul>
<li>Check severity, oxygenation and response quickly.</li>
<li><b>Rapid-acting inhaled β2 agonist</b> is the core of treatment.</li>
<li>Add <b>ipratropium</b> if it is severe, and systemic steroids when indicated.</li>
<li>Severe or worsening symptoms need emergency care.</li>
</ul>`
    },
    {
      h: "Treating COPD", s: "35 to 39", b: `
<h4>Maintenance</h4>
<ul>
<li>Stop smoking and vaccinate, alongside the drugs.</li>
<li>Long-acting bronchodilators are the base. Consider LABA + LAMA.</li>
<li>ICS <b>isn't used alone</b>. Triple therapy suits some patients with exacerbations. Blood <b>eosinophils</b> help predict who benefits. Weigh this against pneumonia.</li>
</ul>
<h4>Exacerbation</h4>
<p>Short-acting bronchodilators, a short course of systemic steroids, antibiotics only when clinically indicated, and controlled oxygen or ventilatory support if needed.</p>
<h4>PDE inhibitors</h4>
<ul>
<li><b>Roflumilast</b> (PDE4) raises cAMP. Fewer exacerbations in severe COPD with chronic bronchitis. Not for acute relief. Watch for diarrhea, weight loss and psychiatric effects.</li>
<li><b>Ensifentrine</b> (PDE3 and PDE4, inhaled) opens the airways and reduces inflammation.</li>
</ul>`
    },
    {
      h: "Pulmonary hypertension and fibrosis", s: "40, 41", b: `
<h4>Pulmonary arterial hypertension</h4>
<ul>
<li>Endothelin receptor antagonists: less constriction.</li>
<li>PDE5 inhibitors and riociguat: a stronger nitric oxide pathway.</li>
<li>Prostacyclin pathway drugs: vasodilation.</li>
</ul>
<h4>Idiopathic pulmonary fibrosis</h4>
<p><b>Pirfenidone and nintedanib</b> slow the loss of lung function. Nintedanib inhibits several tyrosine kinases. Watch the gut and the liver.</p>`
    },
    {
      h: "Cough and mucus drugs (from Pharmacology 7)", s: "7", b: `
<p>Slide 7 names drugs for cough and mucus as part of this topic, but the file has no slide on them. This is the short version from Pharmacology 7. The full one is in that lecture.</p>
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Drugs</th><th>Pharmacology 7</th></tr></thead>
<tbody>
<tr><td>Central antitussives</td><td>Dextromethorphan, codeine</td><td>Slides 5 to 8</td></tr>
<tr><td>Peripheral antitussives</td><td>Benzonatate, levodropropizine</td><td>Slides 5, 9, 10</td></tr>
<tr><td>Expectorant</td><td>Guaifenesin</td><td>Slides 5, 12</td></tr>
<tr><td>Mucolytics</td><td>Acetylcysteine, carbocisteine, bromhexine, ambroxol</td><td>Slides 5, 13 to 15</td></tr>
</tbody></table></div>
<ul>
<li>Don't routinely suppress a cough that clears mucus (slide 6).</li>
<li><b>Inhaled acetylcysteine can cause bronchospasm</b> (slide 13).</li>
<li>Carbocisteine doesn't relieve acute bronchospasm (slide 14).</li>
</ul>`
    }
  ],
  cards: [
    ["Which receptor narrows the bronchi when the vagus is active?", "M3, activated by acetylcholine.", "4"],
    ["Three cytokines of type 2 inflammation", "IL-4, IL-5 and IL-13.", "5"],
    ["Typical inflammatory cell: asthma and COPD", "Asthma: eosinophils. COPD: neutrophils.", "5, 6"],
    ["What does a dry powder inhaler need from the patient?", "A strong enough breath in.", "9"],
    ["When do you use a spacer?", "With a pressurized metered-dose inhaler, when coordination is a problem.", "9"],
    ["β2 agonist signaling, in order", "Gs, adenylyl cyclase, cAMP, protein kinase A, relaxation.", "10"],
    ["Two short-acting β2 agonists on the slides", "Albuterol and terbutaline.", "11"],
    ["Formoterol and salmeterol: difference", "Formoterol starts fast, salmeterol starts slower. Both last long.", "12"],
    ["Why not give a LABA alone in asthma?", "It must be used with an inhaled corticosteroid. It doesn't control the inflammation.", "10, 12"],
    ["Three once-daily β2 agonists", "Indacaterol, olodaterol, vilanterol.", "13"],
    ["Which electrolyte can β2 agonists lower?", "Potassium.", "11, 14"],
    ["What does frequent rescue inhaler use tell you?", "The asthma is poorly controlled.", "14"],
    ["Why do inhaled antimuscarinics have few systemic effects?", "They are quaternary compounds, so little is absorbed.", "15"],
    ["Ipratropium: two uses", "COPD, and as an add-on in severe acute asthma.", "16"],
    ["Three LAMAs", "Tiotropium, umeclidinium, glycopyrronium.", "17"],
    ["Two risks to monitor with LAMAs", "Urinary retention and glaucoma.", "17"],
    ["Theophylline: two mechanisms", "Inhibits phosphodiesterases and blocks adenosine receptors.", "19"],
    ["Smoking and theophylline", "Smoking can increase its clearance.", "20"],
    ["Serious theophylline toxicity", "Arrhythmias and seizures.", "21"],
    ["Three inhaled corticosteroids", "Budesonide, fluticasone, beclomethasone.", "22"],
    ["Two common local effects of ICS and how to reduce them", "Oral candidiasis and dysphonia. Rinse the mouth after use.", "23"],
    ["ICS risk in COPD", "Pneumonia.", "23"],
    ["Montelukast: mechanism and warning", "Blocks CysLT1 receptors. Warning for serious neuropsychiatric effects.", "26, 27"],
    ["Zileuton: mechanism and what to watch", "Inhibits 5-lipoxygenase. Watch liver function and interactions.", "26, 27"],
    ["Cromolyn", "Stops mast cells releasing mediators. For prophylaxis, not for attacks.", "28"],
    ["Omalizumab: target", "Free IgE.", "29"],
    ["Mepolizumab and benralizumab: difference", "Mepolizumab binds IL-5. Benralizumab binds the IL-5 receptor α and depletes eosinophils.", "30"],
    ["Dupilumab: target", "IL-4 receptor α. It blocks IL-4 and IL-13.", "31"],
    ["Tezepelumab: target", "TSLP (thymic stromal lymphopoietin).", "32"],
    ["What do you check before stepping up asthma treatment?", "Inhaler technique and adherence.", "33"],
    ["Which blood test helps predict ICS benefit in COPD?", "Blood eosinophils.", "36"],
    ["Roflumilast: mechanism and use", "PDE4 inhibitor. Fewer exacerbations in severe COPD with chronic bronchitis.", "38"],
    ["Ensifentrine", "Inhaled PDE3 and PDE4 inhibitor. Bronchodilator and anti-inflammatory.", "39"],
    ["Two drugs that slow idiopathic pulmonary fibrosis", "Pirfenidone and nintedanib.", "41"],
    ["Which mucolytic can cause bronchospasm when inhaled?", "Acetylcysteine (Pharmacology 7, slide 13).", "7"],
    ["Central and peripheral cough suppressants: two of each", "Central: dextromethorphan, codeine. Peripheral: benzonatate, levodropropizine (Pharmacology 7, slide 5).", "7"]
  ],
  quiz: [
    { q: "A patient with asthma uses only salmeterol. What is wrong with that?", o: ["A LABA must be combined with an inhaled corticosteroid", "Salmeterol is only for COPD", "Salmeterol blocks β2 receptors", "It must be given with theophylline"], why: "LABAs open the airways but don't control the inflammation.", s: "10, 12" },
    { q: "Which drug gives quick relief in acute bronchospasm?", o: ["Albuterol", "Montelukast", "Budesonide", "Cromolyn"], why: "The other three don't reverse acute bronchospasm.", s: "11, 22, 27, 28" },
    { q: "Which LABA has a rapid onset?", o: ["Formoterol", "Salmeterol", "Tiotropium", "Theophylline"], why: "That is why some ICS-formoterol inhalers can also be used for relief. Tiotropium is an antimuscarinic.", s: "12, 25" },
    { q: "High doses of β2 agonists can cause which change in the blood?", o: ["Low potassium", "High potassium", "Low calcium", "High sodium"], why: "Tremor and tachycardia are the other typical effects.", s: "11, 14" },
    { q: "How does tiotropium open the airway?", o: ["It blocks M3 receptors", "It activates β2 receptors", "It inhibits 5-lipoxygenase", "It binds IgE"], why: "It is a long-acting antimuscarinic used mainly in COPD.", s: "15, 17" },
    { q: "A patient on theophylline stops smoking. What can happen?", o: ["Theophylline levels rise", "Theophylline levels fall", "Nothing, it leaves the body unchanged", "The drug turns into caffeine"], why: "Smoking increases clearance. Without it, clearance falls and the level can rise.", s: "20" },
    { q: "Which signs point to severe theophylline toxicity?", o: ["Arrhythmias and seizures", "Hoarseness and candidiasis", "Dry mouth and glaucoma", "Diarrhea and weight loss"], why: "Nausea, vomiting and insomnia may come first.", s: "21" },
    { q: "How can a patient lower the risk of oral candidiasis from an inhaled corticosteroid?", o: ["Rinse the mouth after use", "Take it only during attacks", "Use it with ipratropium", "Breathe out into the device"], why: "Candidiasis and dysphonia are common local effects.", s: "23" },
    { q: "Which drug carries a warning for serious neuropsychiatric effects?", o: ["Montelukast", "Zileuton", "Budesonide", "Ipratropium"], why: "Zileuton needs attention to liver function.", s: "27" },
    { q: "Which biologic binds free IgE?", o: ["Omalizumab", "Dupilumab", "Benralizumab", "Tezepelumab"], why: "The others target IL-4 receptor α, IL-5 receptor α and TSLP.", s: "29 to 32" },
    { q: "Which biologic blocks both IL-4 and IL-13 signaling?", o: ["Dupilumab", "Mepolizumab", "Reslizumab", "Omalizumab"], why: "It blocks the IL-4 receptor α, which both pathways use.", s: "31" },
    { q: "Asthma stays uncontrolled on an ICS inhaler. What do you check first?", o: ["Technique and adherence", "Lung biopsy", "Theophylline level", "Whether to stop the ICS"], why: "The slides say to check both before stepping up.", s: "33" },
    { q: "Which drug can be added to a β2 agonist in a severe acute asthma attack?", o: ["Ipratropium", "Roflumilast", "Montelukast", "Nintedanib"], why: "Ipratropium is the add-on bronchodilator. Systemic steroids are given when indicated.", s: "34" },
    { q: "Which statement about ICS in COPD is right?", o: ["They aren't routine monotherapy", "They are the first drug for everyone", "They lower pneumonia risk", "They work best with low eosinophils"], why: "Consider them in triple therapy for patients with exacerbations, and weigh the pneumonia risk.", s: "36" },
    { q: "Which drug is a PDE4 inhibitor for severe COPD with chronic bronchitis?", o: ["Roflumilast", "Sildenafil", "Theophylline", "Zileuton"], why: "It raises cAMP. Diarrhea, weight loss and psychiatric effects need attention.", s: "38" },
    { q: "Which drug slows idiopathic pulmonary fibrosis by inhibiting several tyrosine kinases?", o: ["Nintedanib", "Pirfenidone", "Riociguat", "Ensifentrine"], why: "Pirfenidone also slows the disease, but the slides name the kinase mechanism for nintedanib.", s: "41" },
    { q: "Which mucus drug can trigger bronchospasm when it is inhaled?", o: ["Acetylcysteine", "Guaifenesin", "Carbocisteine", "Ambroxol"], why: "This is in Pharmacology 7, slide 13. By mouth it can upset the stomach instead.", s: "7" }
  ],
  drills: [
    {
      type: "sort", title: "Which drug group?", how: "Choose the group for each drug.", s: "11 to 28",
      options: ["β2 agonist", "Antimuscarinic", "Corticosteroid", "Leukotriene drug"],
      items: [["Terbutaline", "β2 agonist"], ["Vilanterol", "β2 agonist"], ["Olodaterol", "β2 agonist"], ["Ipratropium", "Antimuscarinic"], ["Umeclidinium", "Antimuscarinic"], ["Glycopyrronium", "Antimuscarinic"], ["Fluticasone", "Corticosteroid"], ["Beclomethasone", "Corticosteroid"], ["Montelukast", "Leukotriene drug"], ["Zileuton", "Leukotriene drug"]]
    },
    {
      type: "sort", title: "Relief or control?", how: "Does it give quick relief, or is it for long-term control?", s: "11 to 38",
      options: ["Quick relief", "Long-term control"],
      items: [["Albuterol", "Quick relief"], ["Terbutaline", "Quick relief"], ["Ipratropium in a severe attack", "Quick relief"], ["Budesonide", "Long-term control"], ["Tiotropium", "Long-term control"], ["Montelukast", "Long-term control"], ["Roflumilast", "Long-term control"], ["Omalizumab", "Long-term control"]]
    },
    {
      type: "order", title: "How a β2 agonist opens the airway", how: "Tap the steps in the right order.", s: "10",
      items: ["The drug binds the β2 receptor", "Gs activates adenylyl cyclase", "cAMP rises", "Protein kinase A is activated", "Smooth muscle contracts less", "The bronchi open"]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Binds free IgE", ["omalizumab"], "29"], ["Blocks CysLT1 receptors", ["montelukast"], "26"], ["Inhibits 5-lipoxygenase", ["zileuton"], "26"], ["Methylxanthine with a narrow therapeutic index", ["theophylline"], "19"], ["Short-acting antimuscarinic", ["ipratropium"], "16"], ["PDE4 inhibitor", ["roflumilast"], "38"], ["Targets TSLP", ["tezepelumab"], "32"], ["Stabilizes mast cells", ["cromolyn", "cromoglicate", "cromolyn sodium"], "28"]]
    }
  ],
  match: [
    ["Omalizumab", "Free IgE"], ["Mepolizumab", "IL-5"], ["Benralizumab", "IL-5 receptor α"], ["Dupilumab", "IL-4 receptor α"], ["Tezepelumab", "TSLP"], ["Montelukast", "CysLT1 receptor"],
    ["Theophylline", "Arrhythmias and seizures in toxicity"], ["Budesonide", "Oral candidiasis and hoarseness"], ["Albuterol", "Tremor and low potassium"], ["Tiotropium", "Urinary retention"], ["Zileuton", "Liver function must be watched"], ["Roflumilast", "Diarrhea and weight loss"]
  ],
  exam: [
    {
      q: "Compare asthma and COPD: airflow obstruction, inflammation and the basis of long-term treatment.", m: 6, s: "5, 6, 33, 35",
      p: [["Asthma: variable obstruction with airway hyperresponsiveness", 1], ["COPD: persistent obstruction from small airway disease and emphysema", 1], ["Asthma: often type 2 inflammation with eosinophils", 1], ["COPD: neutrophilic inflammation is common, driven by smoking and other exposures", 1], ["Asthma: treatment that contains an inhaled corticosteroid", 1], ["COPD: long-acting bronchodilators", 1]]
    },
    {
      q: "A patient comes in with a severe acute asthma attack. Which drugs do you use and why? What else do you check?", m: 5, s: "34",
      p: [["Check severity, oxygenation and response quickly", 1], ["Give a rapid-acting inhaled β2 agonist to open the airway", 1], ["Add ipratropium in a severe episode", 1], ["Give systemic corticosteroids when indicated, to reduce inflammation", 1], ["Emergency care if symptoms are severe or getting worse", 1]]
    },
    {
      q: "Explain why theophylline is no longer preferred. Include its mechanism, metabolism and toxicity.", m: 5, s: "19 to 21",
      p: [["It inhibits phosphodiesterases and blocks adenosine receptors", 1], ["It gives only modest bronchodilation", 1], ["It has a narrow therapeutic index", 1], ["Liver metabolism (CYP1A2) varies with smoking, illness, antibiotics or other interactions", 1], ["Toxicity includes arrhythmias and seizures", 1]]
    },
    {
      q: "Name four biologics for severe asthma and the target of each.", m: 4, s: "29 to 32", pick: 4,
      p: [["Omalizumab: free IgE", 1], ["Mepolizumab: IL-5", 1], ["Reslizumab: IL-5", 1], ["Benralizumab: IL-5 receptor α", 1], ["Dupilumab: IL-4 receptor α", 1], ["Tezepelumab: TSLP", 1]]
    },
    {
      q: "When should inhaled corticosteroids be used in COPD, and what are the risks?", m: 4, s: "23, 36",
      p: [["Not as routine monotherapy", 1], ["Consider them as part of triple therapy in patients with exacerbations", 1], ["Blood eosinophils help predict benefit", 1], ["They raise the risk of pneumonia", 1]]
    },
    {
      q: "Compare short-acting and long-acting antimuscarinics: examples, use and adverse effects.", m: 5, s: "15 to 17",
      p: [["Both block M3 receptors and prevent bronchoconstriction by acetylcholine", 1], ["Short acting: ipratropium", 1], ["Used in COPD and added in severe acute asthma", 1], ["Long acting: tiotropium, umeclidinium or glycopyrronium, for maintenance in COPD", 1], ["Adverse effects: dry mouth, urinary retention or glaucoma", 1]]
    }
  ]
};
