// Pharmacology 7: Antitussive and expectorant drugs. Everything here comes from the 15 slides in the file.
// Slides printed 8, 10 and 18 to 20 are missing from the file, and no other lecture covers them.
// Slide refs are page numbers: page 8 is printed 9, and from page 9 on the printed number is two higher.
module.exports = {
  id: "cough",
  notes: [
    {
      h: "The big picture", s: "2, 5", b: `
<p>First ask whether the cough is <b>dry</b> or <b>productive</b>. A dry cough can be suppressed. A productive cough clears mucus, so you help it instead of stopping it.</p>
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Drugs</th><th>Goal</th></tr></thead>
<tbody>
<tr><td>Central antitussives</td><td>Dextromethorphan, codeine</td><td>Calm the cough pathways in the brain</td></tr>
<tr><td>Peripheral antitussives</td><td>Benzonatate, levodropropizine</td><td>Calm the sensors in the airway</td></tr>
<tr><td>Expectorant</td><td>Guaifenesin</td><td>Loosen mucus so it can be coughed up</td></tr>
<tr><td>Mucolytics</td><td>Acetylcysteine, carbocisteine, bromhexine, ambroxol</td><td>Make mucus thinner or easier to move</td></tr>
</tbody></table></div>
<p><b>Slide note:</b> Slides printed 8, 10 and 18 to 20 are missing from the file, and no other lecture covers them. Slide 8 was probably more on dextromethorphan, slide 10 more on codeine, and 18 to 20 cases or a summary. The interactions promised on slide 2 are probably among them. The numbers on this site are PDF pages, so page 8 is printed 9.</p>`
    },
    {
      h: "Why we cough", s: "3", b: `
<ol>
<li>Sensory receptors in the airway react to mechanical and chemical stimuli.</li>
<li>Vagal afferents carry the signal to the brainstem.</li>
<li>The glottis closes and the expiratory muscles contract.</li>
<li>A fast stream of air comes out.</li>
</ol>
<p>Cough protects against <b>aspiration</b> and against mucus staying in the airway.</p>`
    },
    {
      h: "Types of cough", s: "4", b: `
<div class="tbl"><table>
<thead><tr><th>Type (adults)</th><th>Duration</th></tr></thead>
<tbody>
<tr><td>Acute</td><td>Less than 3 weeks</td></tr>
<tr><td>Subacute</td><td>3 to 8 weeks</td></tr>
<tr><td>Chronic</td><td>More than 8 weeks</td></tr>
</tbody></table></div>
<p>A dry cough has no substantial sputum. A productive cough clears mucus. <b>Look for the cause before you treat the symptom.</b></p>`
    },
    {
      h: "Central antitussives", s: "6 to 8", b: `
<p>They can be considered for a distressing <b>dry</b> cough in selected patients. Don't routinely suppress a cough that is needed to clear mucus.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Dextromethorphan</th><th>Codeine</th></tr></thead>
<tbody>
<tr><td>Type</td><td>Not an opioid at therapeutic doses</td><td>Opioid agonist</td></tr>
<tr><td>CYP2D6</td><td>Makes exposure vary</td><td>Turns some of it into <b>morphine</b>, so response varies with genes</td></tr>
<tr><td>Extra</td><td>Metabolite dextrorphan blocks <b>NMDA</b> receptors</td><td>Little evidence in acute viral cough. Avoid routine use</td></tr>
<tr><td>Adverse effects</td><td>Dizziness, nausea, sleepiness</td><td>Sedation, constipation, dependence, <b>respiratory depression</b></td></tr>
</tbody></table></div>`
    },
    {
      h: "Peripheral antitussives", s: "9, 10", b: `
<h4>Benzonatate</h4>
<ul>
<li>Works like a local anesthetic and makes airway <b>stretch receptors</b> less sensitive.</li>
<li><b>Swallow the capsule whole.</b> Chewing it numbs the mouth and throat.</li>
<li>Accidental ingestion can cause <b>seizures, arrhythmias and death</b>. Keep it away from children. The US label is for patients older than 10.</li>
</ul>
<h4>Levodropropizine</h4>
<p>Changes sensory signaling in the airway. Used for dry cough in some countries. It can cause dizziness, stomach and bowel symptoms or hypersensitivity.</p>`
    },
    {
      h: "Expectorants and guaifenesin", s: "11, 12", b: `
<p>Mucus clears when it is hydrated and the cilia work. Drinking enough may help if the patient is dehydrated. Treat the cause of the extra mucus and don't rely only on symptom drugs.</p>
<p><b>Guaifenesin</b> is an oral expectorant meant to loosen mucus. It may increase the water in secretions, but the mechanism isn't fully known. The evidence in acute cough is <b>mixed</b>. It can cause nausea, vomiting and dizziness.</p>`
    },
    {
      h: "Mucolytics", s: "13 to 15", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How it works</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Acetylcysteine (NAC)</td><td>Its free sulfhydryl group breaks <b>disulfide bonds</b> in mucus. Also a glutathione precursor</td><td>Inhaled: <b>bronchospasm</b>. Oral: upset stomach</td></tr>
<tr><td>Carbocisteine</td><td>Changes the composition and flow of mucus (mucoregulator)</td><td>Avoid in active peptic ulcer where the label says so</td></tr>
<tr><td>Bromhexine, ambroxol</td><td>Loosen secretions and help move them. <b>Ambroxol is the active metabolite of bromhexine</b></td><td>Rare severe allergic and skin reactions</td></tr>
</tbody></table></div>
<p>Carbocisteine may help some patients with chronic productive airway disease. It isn't a rescue drug for acute bronchospasm.</p>`
    }
  ],
  cards: [
    ["Which nerve carries the cough signal to the brainstem?", "The vagus (vagal afferents).", "3"],
    ["What does cough protect against?", "Aspiration and retained secretions.", "3"],
    ["Acute cough in adults", "Less than 3 weeks.", "4"],
    ["Subacute cough in adults", "3 to 8 weeks.", "4"],
    ["Chronic cough in adults", "More than 8 weeks.", "4"],
    ["Two central antitussives", "Dextromethorphan and codeine.", "5"],
    ["Two peripheral antitussives", "Benzonatate and levodropropizine.", "5"],
    ["The one expectorant on the slides", "Guaifenesin.", "5"],
    ["Four mucolytics", "Acetylcysteine, carbocisteine, bromhexine, ambroxol.", "5"],
    ["When shouldn't you suppress a cough?", "When it is needed to clear secretions.", "6"],
    ["Is dextromethorphan an opioid?", "Not at therapeutic doses.", "7"],
    ["What does dextrorphan do?", "It is the metabolite of dextromethorphan and blocks NMDA receptors.", "7"],
    ["Which enzyme affects both dextromethorphan and codeine?", "CYP2D6.", "7, 8"],
    ["What does CYP2D6 make from codeine?", "Morphine.", "8"],
    ["Four adverse effects of codeine", "Sedation, constipation, dependence, respiratory depression.", "8"],
    ["How does benzonatate work?", "Like a local anesthetic. It makes airway stretch receptors less sensitive.", "9"],
    ["Why must benzonatate capsules be swallowed whole?", "Chewing them can numb the mouth and throat.", "9"],
    ["What can happen if a child swallows benzonatate?", "Seizures, arrhythmias and death.", "9"],
    ["Levodropropizine", "Peripheral antitussive for dry cough, used in some countries.", "10"],
    ["Guaifenesin: evidence in acute cough", "Mixed.", "12"],
    ["How does acetylcysteine thin mucus?", "Its free sulfhydryl group breaks disulfide bonds in mucus glycoproteins.", "13"],
    ["What else is acetylcysteine a precursor of?", "Glutathione.", "13"],
    ["Risk of inhaled acetylcysteine", "Bronchospasm.", "13"],
    ["When should carbocisteine be avoided?", "In active peptic ulcer, where the label says so.", "14"],
    ["Ambroxol and bromhexine: how are they related?", "Ambroxol is the active metabolite of bromhexine.", "15"],
    ["Rare but severe reactions to ambroxol and bromhexine", "Allergic and skin reactions.", "15"]
  ],
  quiz: [
    { q: "A patient has coughed for 5 weeks. How is this cough classified?", o: ["Subacute", "Acute", "Chronic", "Productive"], why: "Subacute is 3 to 8 weeks. Productive describes sputum, not duration.", s: "4" },
    { q: "Which cough is a poor choice for a central antitussive?", o: ["A cough that brings up a lot of mucus", "A distressing dry cough", "A dry cough that disturbs sleep", "A cough without sputum"], why: "A cough needed to clear secretions shouldn't be suppressed routinely.", s: "4, 6" },
    { q: "Which drug is a peripheral antitussive?", o: ["Benzonatate", "Codeine", "Dextromethorphan", "Guaifenesin"], why: "Codeine and dextromethorphan act centrally. Guaifenesin is an expectorant.", s: "5" },
    { q: "Which receptor does dextrorphan block?", o: ["NMDA", "M3", "β2", "CysLT1"], why: "Dextrorphan is the metabolite of dextromethorphan.", s: "7" },
    { q: "Why does the response to codeine vary between people?", o: ["CYP2D6 converts it to morphine at different rates", "It is excreted only in sweat", "It is absorbed only at night", "It binds IgE"], why: "The slides say the response varies genetically.", s: "8" },
    { q: "Which adverse effect is most worrying with codeine?", o: ["Respiratory depression", "Hair loss", "Hypokalemia", "Bronchospasm"], why: "It is an opioid. Sedation, constipation and dependence can also occur.", s: "8" },
    { q: "A patient chews a benzonatate capsule. What happens?", o: ["The mouth and throat go numb", "The drug has no effect", "Morphine is formed", "Mucus gets thinner"], why: "It acts like a local anesthetic, so it has to be swallowed whole.", s: "9" },
    { q: "Which drug breaks disulfide bonds in mucus?", o: ["Acetylcysteine", "Guaifenesin", "Levodropropizine", "Dextromethorphan"], why: "Its free sulfhydryl group does this and lowers the viscosity.", s: "13" },
    { q: "What can inhaled acetylcysteine trigger?", o: ["Bronchospasm", "Constipation", "Seizures", "Glaucoma"], why: "The oral form is more likely to upset the stomach.", s: "13" },
    { q: "Ambroxol is the active metabolite of which drug?", o: ["Bromhexine", "Carbocisteine", "Codeine", "Benzonatate"], why: "Both help loosen and move secretions.", s: "15" },
    { q: "Which statement about guaifenesin is right?", o: ["Evidence of benefit in acute cough is mixed", "It is a proven cure for viral cough", "It is an opioid", "It must be inhaled"], why: "It is an oral expectorant and its mechanism isn't fully established.", s: "12" },
    { q: "Who should avoid carbocisteine, where the label says so?", o: ["People with an active peptic ulcer", "People with a dry cough", "People who smoke", "People with low potassium"], why: "GI adverse effects occur with this drug.", s: "14" }
  ],
  drills: [
    {
      type: "sort", title: "Which group?", how: "Choose the group for each drug.", s: "5",
      options: ["Central antitussive", "Peripheral antitussive", "Expectorant", "Mucolytic"],
      items: [["Dextromethorphan", "Central antitussive"], ["Codeine", "Central antitussive"], ["Benzonatate", "Peripheral antitussive"], ["Levodropropizine", "Peripheral antitussive"], ["Guaifenesin", "Expectorant"], ["Acetylcysteine", "Mucolytic"], ["Carbocisteine", "Mucolytic"], ["Ambroxol", "Mucolytic"], ["Bromhexine", "Mucolytic"]]
    },
    {
      type: "order", title: "The cough reflex", how: "Tap the steps in the right order.", s: "3",
      items: ["A stimulus reaches airway sensory receptors", "Vagal afferents carry the signal", "Brainstem networks respond", "The glottis closes and expiratory muscles contract", "Air leaves at high flow"]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["Opioid cough suppressant", ["codeine"], "8"], ["Capsule that must not be chewed", ["benzonatate"], "9"], ["Mucolytic that is also a glutathione precursor", ["acetylcysteine", "nac", "n-acetylcysteine"], "13"], ["Oral expectorant", ["guaifenesin"], "12"], ["Active metabolite of bromhexine", ["ambroxol"], "15"], ["Its metabolite blocks NMDA receptors", ["dextromethorphan"], "7"]]
    }
  ],
  match: [
    ["Codeine", "Partly converted to morphine"], ["Dextromethorphan", "Metabolite blocks NMDA receptors"], ["Benzonatate", "Numbs airway stretch receptors"], ["Guaifenesin", "Oral expectorant"], ["Acetylcysteine", "Breaks disulfide bonds in mucus"], ["Ambroxol", "Active metabolite of bromhexine"]
  ],
  exam: [
    {
      q: "Compare dextromethorphan and codeine: type of drug, metabolism and adverse effects.", m: 6, s: "7, 8",
      p: [["Both suppress cough through central pathways", 1], ["Dextromethorphan isn't an opioid at therapeutic doses", 1], ["Codeine is an opioid agonist", 1], ["CYP2D6 affects both, and turns some codeine into morphine", 1], ["Dextromethorphan: dizziness, nausea or sleepiness", 1], ["Codeine: sedation, constipation, dependence or respiratory depression", 1]]
    },
    {
      q: "Which safety advice do you give a patient who gets benzonatate, and why?", m: 4, s: "9",
      p: [["Swallow the capsule whole", 1], ["Chewing it can numb the mouth and throat", 1], ["Keep it away from children", 1], ["Accidental ingestion can cause seizures, arrhythmias and death", 1]]
    },
    {
      q: "Explain how acetylcysteine works and give one adverse effect of the inhaled form and one of the oral form.", m: 4, s: "13",
      p: [["Its free sulfhydryl group breaks disulfide bonds in mucus glycoproteins", 1], ["This lowers mucus viscosity", 1], ["Inhaled: bronchospasm", 1], ["Oral: stomach or bowel upset", 1]]
    },
    {
      q: "A patient has a productive cough. Why shouldn't you simply give a cough suppressant, and what would you do instead?", m: 4, s: "3, 4, 6, 11",
      p: [["Cough clears mucus and protects against retained secretions or aspiration", 1], ["Suppressing it keeps mucus in the airway", 1], ["Find and treat the underlying cause", 1], ["Help clearance, e.g. enough fluids if dehydrated, or an expectorant or mucolytic", 1]]
    }
  ]
};
