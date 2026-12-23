// Pharmacology 1: Sympathomimetics. Everything here comes from the 26 lecture slides.
module.exports = {
  id: "sympathomimetics",
  notes: [
    {
      h: "The big picture", s: "2", b: `
<p>Sympathomimetics act like the sympathetic nervous system. They are sorted in two ways: by <b>which receptor</b> they act on (α, β or dopamine) and by <b>how</b> they act (direct or indirect).</p>
<div class="two">
<div><h4>Direct acting</h4><ul>
<li>Nonselective α: norepinephrine</li><li>α1 selective: phenylephrine</li><li>α2 selective: clonidine</li><li>Nonselective β: isoproterenol</li><li>β1 selective: dobutamine</li><li>β2 selective: albuterol</li></ul></div>
<div><h4>Indirect acting</h4><ul><li><b>Releasers</b>: amphetamine pushes stored catecholamines out of nerve endings</li><li><b>Reuptake inhibitors</b>: cocaine stops them being taken back up</li></ul></div>
</div>`
    },
    {
      h: "Receptors and their G proteins", s: "5", b: `
<div class="tbl"><table>
<thead><tr><th>Receptor</th><th>G protein</th></tr></thead>
<tbody>
<tr><td>α1</td><td>Gq</td></tr>
<tr><td>α2</td><td>Gi</td></tr>
<tr><td>β1, β2, β3</td><td>Gs</td></tr>
<tr><td>D1</td><td>Gs</td></tr>
<tr><td>D2</td><td>Gi</td></tr>
</tbody></table></div>
<p>For α1, direct opening of membrane calcium channels may also play a part.</p>
<p><b>Biased agonism</b> means that different agonists at the same receptor can give somewhat different effects downstream. Why this happens isn't understood, but each agonist may change the shape of the receptor in its own way.</p>`
    },
    {
      h: "Where the receptors are and what they do", s: "3, 4", b: `
<div class="tbl"><table>
<thead><tr><th>Receptor</th><th>Tissue</th><th>Action</th></tr></thead>
<tbody>
<tr><td>α1</td><td>Most vascular smooth muscle</td><td>Contracts, raises resistance</td></tr>
<tr><td></td><td>Pupillary dilator</td><td>Contracts: mydriasis</td></tr>
<tr><td></td><td>Pilomotor muscle</td><td>Contracts: hair stands up</td></tr>
<tr><td></td><td>Bladder trigone, prostate</td><td>Contracts</td></tr>
<tr><td></td><td>Liver (some species, e.g. rat)</td><td>Glycogenolysis</td></tr>
<tr><td>α2</td><td>Adrenergic and cholinergic nerve endings</td><td>Inhibits transmitter release</td></tr>
<tr><td></td><td>Platelets</td><td>Aggregation</td></tr>
<tr><td></td><td>Some vascular smooth muscle</td><td>Contracts</td></tr>
<tr><td></td><td>Fat cells</td><td>Inhibits lipolysis</td></tr>
<tr><td></td><td>Pancreatic B cells</td><td>Inhibits insulin release</td></tr>
<tr><td>β1</td><td>Heart</td><td>Raises rate and force</td></tr>
<tr><td></td><td>Juxtaglomerular cells</td><td>Renin release</td></tr>
<tr><td>β2</td><td>Airways, uterus, vessels</td><td>Relaxes smooth muscle</td></tr>
<tr><td></td><td>Human liver</td><td>Glycogenolysis</td></tr>
<tr><td></td><td>Pancreatic B cells</td><td>Stimulates insulin release</td></tr>
<tr><td></td><td>Somatic motor nerve endings</td><td>Tremor</td></tr>
<tr><td></td><td>Heart</td><td>Raises rate and force</td></tr>
<tr><td>β3</td><td>Fat cells</td><td>Lipolysis</td></tr>
<tr><td>D1</td><td>Renal and splanchnic vessels</td><td>Dilates, lowers resistance</td></tr>
<tr><td>D2</td><td>Nerve endings</td><td>Inhibits adenylyl cyclase</td></tr>
</tbody></table></div>`
    },
    {
      h: "Brain, eye and bronchi", s: "6, 7", b: `
<h4>Central nervous system</h4>
<p><b>Catecholamines don't enter the brain easily.</b> Amphetamines and cocaine do. The effects go from mild alertness and less fatigue to anorexia, euphoria and insomnia. Very high doses of amphetamine cause anxiety or aggression, paranoia and, less often, seizures. Cocaine overdose very commonly causes <b>seizures</b>.</p>
<p>Some α2 agonists such as <b>clonidine</b> constrict vessels when given IV or into the eye. Given long term, they enter the brain and <b>reduce sympathetic outflow</b>, so they can lower blood pressure.</p>
<h4>Eye</h4>
<ul>
<li>α agonists such as phenylephrine contract the pupillary dilator: <b>mydriasis</b>. Accommodation is hardly affected.</li>
<li>Nonselective α agonists may improve the <b>outflow</b> of aqueous humor, probably through the uveoscleral route.</li>
<li>α2 agonists seem to reduce its <b>production</b>. Both lower intraocular pressure.</li>
</ul>
<h4>Bronchi</h4>
<p>β2 agonists relax the bronchi markedly. They are the most effective and reliable drugs for reversing <b>bronchospasm</b>.</p>`
    },
    {
      h: "Gut, urinary tract and uterus", s: "8", b: `
<ul>
<li><b>Gut</b>: both α and β receptors relax its smooth muscle. α2 agonists may also reduce salt and water secretion into the intestine.</li>
<li><b>Bladder</b>: α receptors in the trigone and sphincter contract the sphincter, so sympathomimetics are sometimes used to raise sphincter tone.</li>
<li><b>Prostate</b>: α1 receptors contract its smooth muscle.</li>
<li><b>Uterus</b>: β2 agonists can relax it near term, but the doses needed also cause marked tachycardia.</li>
</ul>`
    },
    {
      h: "Blood vessels", s: "9, 10", b: `
<p>Each vascular bed responds according to its main receptor.</p>
<ul>
<li><b>α1 agonists</b> (phenylephrine) constrict mostly skin and splanchnic vessels. Resistance and venous pressure rise. The higher blood pressure often causes a <b>reflex bradycardia</b> through the vagus.</li>
<li><b>α2 agonists</b> (clonidine) constrict vessels when given IV or topically, e.g. as a nasal spray. By mouth they build up in the brain and <b>lower</b> blood pressure.</li>
<li><b>β2 and nonselective β agonists</b> relax arterioles in skeletal muscle, so resistance and blood pressure can fall.</li>
<li><b>β1 agonists</b> (dobutamine) do less to vessels but strongly stimulate the heart.</li>
</ul>
<h4>Dopamine depends on the dose</h4>
<ol>
<li>Low dose: <b>D1</b> receptors, dilates renal and splanchnic vessels. This can help in renal failure with shock.</li>
<li>Higher dose: <b>β</b> receptors in the heart and elsewhere.</li>
<li>Still higher: <b>α</b> receptors as well.</li>
</ol>`
    },
    {
      h: "Heart rate and reflexes", s: "11, 12", b: `
<p>β1 and β2 receptors both raise pacemaker rate, AV conduction velocity and force. What you actually see also depends on the <b>baroreceptor reflex</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Skin, splanchnic resistance</th><th>Skeletal muscle resistance</th><th>Renal resistance</th><th>Mean pressure</th><th>Heart rate</th></tr></thead>
<tbody>
<tr><td>Phenylephrine</td><td>↑↑↑</td><td>↑</td><td>↑</td><td>↑↑</td><td>↓ (reflex)</td></tr>
<tr><td>Isoproterenol</td><td>No change</td><td>↓↓</td><td>No change</td><td>↓↓</td><td>↑↑</td></tr>
<tr><td>Norepinephrine</td><td>↑↑↑↑</td><td>↑↑</td><td>↑</td><td>↑↑↑</td><td>↓ (reflex), ↑ if reflexes are blocked</td></tr>
</tbody></table></div>
<p class="key">A slow norepinephrine infusion usually causes high blood pressure with bradycardia. Block the reflex with a ganglion blocker or an antimuscarinic, and the direct β1 effect shows up as tachycardia.</p>`
    },
    {
      h: "Metabolic and hormonal effects", s: "13", b: `
<ul>
<li><b>β1</b>: more renin.</li>
<li><b>β2</b>: more insulin. They also increase glycogenolysis in the liver. The extra insulin works against the high blood sugar this causes.</li>
<li><b>β3</b>: lipolysis. All current β agonists seem to do this.</li>
</ul>`
    },
    {
      h: "Uses: anaphylaxis, brain and eye", s: "14 to 16", b: `
<h4>Anaphylaxis</h4>
<p class="key">Epinephrine is the drug of choice for the immediate treatment of anaphylactic shock (hypotension, bronchospasm, angioedema).</p>
<p>It is a <b>physiologic antagonist</b> of many of the mediators. Antihistamines and corticosteroids may be added, but they are less effective and slower.</p>
<h4>Central nervous system</h4>
<ul>
<li>Amphetamines: <b>narcolepsy</b>, and weight loss together with other treatment. They help start weight loss but can't maintain it without a strict diet.</li>
<li>Methylphenidate and other analogs: <b>ADHD</b>.</li>
<li>Amphetamines are misused to stay awake and for euphoria, cocaine for its effect on mood. All have a high addiction liability.</li>
</ul>
<h4>Eye</h4>
<ul>
<li><b>Phenylephrine and tetrahydrozoline</b>: conjunctival itching and congestion.</li>
<li><b>Phenylephrine</b>: dilates the pupil without cycloplegia.</li>
<li><b>Apraclonidine and brimonidine</b> (α2): glaucoma.</li>
</ul>`
    },
    {
      h: "Uses: airways", s: "17, 25", b: `
<div class="two">
<div><h4>Short acting: for attacks</h4><ul><li>Albuterol</li><li>Metaproterenol</li><li>Terbutaline</li></ul><p>For acute bronchospasm, where they can be lifesaving. Not recommended for prophylaxis.</p></div>
<div><h4>Long acting: for prevention</h4><ul><li>Salmeterol</li><li>Formoterol</li><li>Indacaterol</li><li>Olodaterol</li><li>Vilanterol</li></ul><p>With corticosteroids in asthma or antimuscarinics in COPD. <b>Not for acute symptoms.</b></p></div>
</div>`
    },
    {
      h: "Uses: heart and circulation", s: "18 to 20", b: `
<h4>When tissues need more blood flow</h4>
<p>In acute heart failure and some types of shock, <b>β1 agonists</b> raise contractility and slightly lower afterload through a small β2 effect. <b>Norepinephrine</b> works in septic and cardiogenic shock when used properly. Dobutamine and dopamine are used too, but arrhythmias may limit the dose.</p>
<h4>When you need less flow or more pressure</h4>
<ul>
<li>Local bleeding: epinephrine.</li>
<li>Congestion: phenylephrine.</li>
<li>Shock: norepinephrine or phenylephrine, to keep the brain, heart and kidneys perfused for a while. High doses can make shock from sepsis or infarction worse, because the heart has little reserve.</li>
<li>Local anesthesia: an α agonist is mixed in so less anesthetic is carried away by the blood.</li>
<li>Chronic orthostatic hypotension: oral <b>ephedrine</b> or <b>midodrine</b>, an α1 agonist.</li>
</ul>
<h4>When the heart must be stimulated right away</h4>
<ul><li>Cardiac arrest: <b>epinephrine</b>.</li><li>AV block: <b>isoproterenol</b>.</li></ul>`
    },
    {
      h: "Uses: uterus and bladder", s: "21", b: `
<ul>
<li><b>Premature labor</b>: ritodrine and terbutaline (β2) are sometimes used. The effect on the heart, with arrhythmias, may be dangerous for mother and fetus. NSAIDs, calcium channel blockers and magnesium are also used.</li>
<li><b>Urinary continence</b> in the elderly and <b>enuresis</b> in children: long-acting oral drugs such as ephedrine, through α receptors in the bladder trigone and, in men, the prostate.</li>
</ul>`
    },
    {
      h: "Toxicity", s: "22, 23", b: `
<p>Catecholamines barely enter the brain, so they have little CNS toxicity. Their other adverse effects are too much α or β action: excessive vasoconstriction, arrhythmias, myocardial infarction, hemorrhagic stroke, and pulmonary edema or hemorrhage.</p>
<div class="tbl"><table>
<thead><tr><th>Drugs</th><th>Main toxicity</th></tr></thead>
<tbody>
<tr><td>α1 agonists</td><td>Hypertension</td></tr>
<tr><td>β1 agonists</td><td>Sinus tachycardia, serious arrhythmias</td></tr>
<tr><td>β2 agonists</td><td>Skeletal muscle tremor</td></tr>
<tr><td>Amphetamines</td><td>Nervousness, anorexia, insomnia. Higher doses: anxiety, aggression, paranoia, sometimes convulsions</td></tr>
<tr><td>Cocaine</td><td>Arrhythmias or infarction, seizures</td></tr>
</tbody></table></div>
<p>No drug is perfectly selective. At high doses β1 drugs act on β2 receptors, and the other way round.</p>
<p class="key">Acute cocaine overdose is fatal more often than overdose with any other sympathomimetic.</p>`
    },
    {
      h: "Drug table", s: "24 to 26", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Acts on</th><th>Used for</th><th>Route and duration</th></tr></thead>
<tbody>
<tr><td>Epinephrine</td><td>All α and β</td><td>Anaphylaxis, hemostasis, cardiac arrest</td><td>Parenteral and topical, short</td></tr>
<tr><td>Norepinephrine</td><td>α1, α2, β1, β3</td><td>Shock</td><td>IV only</td></tr>
<tr><td>Dopamine</td><td>D1, α, β1, β3</td><td>Shock, especially with renal shutdown; sometimes heart failure</td><td>IV only</td></tr>
<tr><td>Isoproterenol</td><td>β1, β2, β3</td><td>Acute asthma, AV block</td><td>Nebulizer, IV</td></tr>
<tr><td>Dobutamine</td><td>β1</td><td>Acute heart failure</td><td>Not listed</td></tr>
<tr><td>Phenylephrine</td><td>α1, α2</td><td>Decongestant, mydriatic, neurogenic hypotension</td><td>Oral, topical, parenteral; 15 to 60 min</td></tr>
<tr><td>Albuterol, metaproterenol, terbutaline</td><td>β2</td><td>Acute bronchospasm</td><td>Inhaled; 2 to 6 h</td></tr>
<tr><td>Amphetamine, methamphetamine</td><td>Releases stored catecholamines</td><td>Anorexiant, ADHD, narcolepsy</td><td>Oral, parenteral; at least 4 to 6 h</td></tr>
<tr><td>Ephedrine</td><td>Releaser plus some direct action</td><td>Narcolepsy, postural hypotension, enuresis</td><td>Oral; 4 to 6 h</td></tr>
<tr><td>Cocaine</td><td>Blocks NET and DAT</td><td>Local anesthetic that also stops bleeding</td><td>Parenteral only; 2 h</td></tr>
<tr><td>Tyramine</td><td>Releases stored catecholamines</td><td>No clinical use</td><td>High first-pass effect</td></tr>
</tbody></table></div>
<p class="key">Tyramine is found in fermented foods. It is normally destroyed by the first-pass effect, but it is absorbed in patients taking MAO inhibitors and can cause hypertension, arrhythmias, stroke or infarction.</p>`
    }
  ],
  cards: [
    ["Two ways an indirect sympathomimetic can work", "Release stored catecholamines (amphetamine) or block their reuptake (cocaine).", "2"],
    ["α1 receptor: G protein", "Gq", "5"],
    ["α2 receptor: G protein", "Gi", "5"],
    ["β1, β2 and β3 receptors: G protein", "Gs", "5"],
    ["D1 and D2 receptors: G proteins", "D1 is Gs, D2 is Gi.", "5"],
    ["What is biased agonism?", "Different agonists at the same receptor give somewhat different downstream effects.", "5"],
    ["What do α2 receptors on nerve endings do?", "They inhibit transmitter release.", "3"],
    ["Which receptor releases renin?", "β1, on the juxtaglomerular cells.", "4"],
    ["Which receptor causes tremor?", "β2, on somatic motor nerve endings.", "4"],
    ["Insulin release: α2 or β2?", "α2 inhibits it, β2 stimulates it.", "3, 4"],
    ["What does D1 do in renal and splanchnic vessels?", "Dilates them and lowers resistance.", "4"],
    ["Why does clonidine lower blood pressure when taken long term?", "It enters the brain and reduces sympathetic outflow, probably through presynaptic α2 receptors.", "6"],
    ["Phenylephrine in the eye", "Mydriasis with hardly any effect on accommodation.", "7"],
    ["How do α2 agonists lower eye pressure?", "They seem to reduce the production of aqueous humor.", "7"],
    ["Effect of α and β agonists on gut smooth muscle", "Both relax it.", "8"],
    ["Why does phenylephrine slow the heart?", "Blood pressure rises, and the baroreceptor reflex works through the vagus.", "9, 12"],
    ["Dopamine: receptors from low to high dose", "D1, then β, then α.", "10"],
    ["Isoproterenol: blood pressure and heart rate", "Pressure falls, heart rate rises.", "11"],
    ["Norepinephrine after an antimuscarinic: heart rate", "Tachycardia. The reflex is blocked, so the direct β1 effect shows.", "12"],
    ["Drug of choice in anaphylactic shock", "Epinephrine.", "14"],
    ["Why are antihistamines not enough in anaphylaxis?", "They are less effective and slower than epinephrine.", "14"],
    ["Two legitimate uses of amphetamines on slide 15", "Narcolepsy, and weight reduction with other therapy.", "15"],
    ["Methylphenidate", "Amphetamine analog heavily used in ADHD.", "15"],
    ["Two α2 agonists for glaucoma", "Apraclonidine and brimonidine.", "16"],
    ["Three short-acting β2 agonists", "Albuterol, metaproterenol, terbutaline.", "17"],
    ["Five long-acting β2 agonists", "Salmeterol, formoterol, indacaterol, olodaterol, vilanterol.", "17"],
    ["Why mix an α agonist with a local anesthetic?", "Vasoconstriction slows the loss of anesthetic into the blood.", "19"],
    ["Oral α1 agonist for chronic orthostatic hypotension", "Midodrine. Ephedrine is also used.", "19"],
    ["Which drug has been used for AV block?", "Isoproterenol.", "20"],
    ["Two β2 agonists used in premature labor", "Ritodrine and terbutaline.", "21"],
    ["Main toxicity of α1, β1 and β2 agonists", "α1: hypertension. β1: tachycardia and arrhythmias. β2: tremor.", "23"],
    ["Cocaine: mechanism", "Blocks norepinephrine (NET) and dopamine (DAT) reuptake.", "26"],
    ["Tyramine and MAO inhibitors", "Tyramine from fermented foods is absorbed and can cause hypertension, arrhythmias, stroke or infarction.", "26"]
  ],
  quiz: [
    { q: "A patient has hypotension, bronchospasm and angioedema after a bee sting. What do you give first?", o: ["Epinephrine", "An antihistamine", "A corticosteroid", "Albuterol only"], why: "Epinephrine is the drug of choice for anaphylactic shock. The others are slower and less effective.", s: "14" },
    { q: "Which G protein do β receptors use?", o: ["Gs", "Gq", "Gi", "None, they are ion channels"], why: "All β receptors couple to Gs. α1 uses Gq and α2 uses Gi.", s: "5" },
    { q: "Phenylephrine is infused. What happens to heart rate, and why?", o: ["It falls, by the baroreceptor reflex", "It rises, by β1 stimulation", "It rises, by the baroreceptor reflex", "It falls, by direct α action on the SA node"], why: "A pure α agonist raises blood pressure, and the vagal reflex slows the heart.", s: "9, 11, 12" },
    { q: "Norepinephrine is given after an antimuscarinic drug. What happens to heart rate?", o: ["It rises", "It falls", "It doesn't change", "The heart stops"], why: "The vagal reflex is blocked, so the direct β1 effect causes tachycardia.", s: "12" },
    { q: "Which drug lowers mean blood pressure and raises heart rate?", o: ["Isoproterenol", "Phenylephrine", "Norepinephrine", "Midodrine"], why: "It is a pure β agonist: β2 dilates skeletal muscle vessels and β1 speeds up the heart.", s: "11, 12" },
    { q: "Which receptor does dopamine activate at low doses to dilate renal vessels?", o: ["D1", "α1", "β1", "D2"], why: "β receptors are activated at higher doses, and α receptors at still higher doses.", s: "10" },
    { q: "A patient with asthma has an acute attack. Which inhaled drug is right?", o: ["Albuterol", "Salmeterol", "Vilanterol", "Indacaterol"], why: "Short-acting β2 agonists treat attacks. The long-acting ones are only for prophylaxis.", s: "17" },
    { q: "How should salmeterol be used in asthma?", o: ["Together with a corticosteroid, for prophylaxis", "Alone, during an attack", "By IV injection", "Together with propranolol"], why: "Long-acting β2 agonists are combined with corticosteroids or antimuscarinics and don't treat acute symptoms.", s: "17, 25" },
    { q: "How does clonidine lower blood pressure?", o: ["It reduces sympathetic outflow from the brain", "It blocks α1 receptors in vessels", "It blocks β1 receptors in the heart", "It dilates vessels directly"], why: "Taken long term it enters the brain and activates presynaptic α2 receptors.", s: "6, 9" },
    { q: "Which drug can be used for mydriasis without cycloplegia?", o: ["Phenylephrine", "Brimonidine", "Salmeterol", "Dobutamine"], why: "α agonists contract the pupillary dilator but hardly affect accommodation.", s: "7, 16" },
    { q: "Skeletal muscle tremor is a typical adverse effect of which group?", o: ["β2 agonists", "α1 agonists", "α2 agonists", "D1 agonists"], why: "β2 receptors on somatic motor nerve endings cause the tremor.", s: "4, 23" },
    { q: "How does cocaine act?", o: ["It blocks reuptake of norepinephrine and dopamine", "It displaces stored catecholamines", "It inhibits monoamine oxidase", "It stimulates α1 receptors directly"], why: "It blocks NET and DAT. Displacing stored catecholamines is how amphetamine and tyramine work.", s: "26" },
    { q: "Why is tyramine dangerous for someone taking an MAO inhibitor?", o: ["It escapes first-pass metabolism and releases catecholamines", "It blocks α receptors", "It stops norepinephrine synthesis", "It turns into cocaine"], why: "Normally tyramine has a very high first-pass effect. With an MAO inhibitor it is absorbed.", s: "26" },
    { q: "Why can high doses of vasoconstrictors make septic shock worse?", o: ["Cardiac reserve is marginal", "They lower blood pressure", "They block β1 receptors", "They cause bronchospasm"], why: "The slides warn about this in shock from septicemia or myocardial infarction.", s: "19" },
    { q: "Which drug is an oral α1 agonist for chronic orthostatic hypotension?", o: ["Midodrine", "Terbutaline", "Clonidine", "Isoproterenol"], why: "Midodrine or oral ephedrine can be used when sympathetic tone is inadequate.", s: "19" },
    { q: "Overdose with which drug is most often fatal?", o: ["Cocaine", "Ephedrine", "Albuterol", "Phenylephrine"], why: "The slides say a fatal outcome is more common with acute cocaine overdose than with any other sympathomimetic.", s: "23" }
  ],
  drills: [
    {
      type: "sort", title: "Which G protein?", how: "Choose the G protein for each receptor.", s: "5",
      options: ["Gq", "Gi", "Gs"],
      items: [["α1", "Gq"], ["α2", "Gi"], ["β1", "Gs"], ["β2", "Gs"], ["β3", "Gs"], ["D1", "Gs"], ["D2", "Gi"]]
    },
    {
      type: "sort", title: "Which receptor does it?", how: "Choose the receptor behind each effect.", s: "3, 4",
      options: ["α1", "α2", "β1", "β2"],
      items: [["Mydriasis", "α1"], ["Contraction of the prostate", "α1"], ["Less transmitter release from nerve endings", "α2"], ["Platelet aggregation", "α2"], ["Inhibition of insulin release", "α2"], ["Renin release", "β1"], ["Relaxation of the airways", "β2"], ["Relaxation of the uterus", "β2"], ["Tremor", "β2"], ["Stimulation of insulin release", "β2"]]
    },
    {
      type: "sort", title: "Attack or prevention?", how: "Is this β2 agonist for acute bronchospasm or for prophylaxis?", s: "17, 25",
      options: ["Acute bronchospasm", "Prophylaxis"],
      items: [["Albuterol", "Acute bronchospasm"], ["Metaproterenol", "Acute bronchospasm"], ["Terbutaline", "Acute bronchospasm"], ["Salmeterol", "Prophylaxis"], ["Formoterol", "Prophylaxis"], ["Indacaterol", "Prophylaxis"], ["Olodaterol", "Prophylaxis"], ["Vilanterol", "Prophylaxis"]]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["First choice in anaphylactic shock", ["epinephrine", "adrenaline"], "14"], ["β1 agonist for acute heart failure", ["dobutamine"], "24"], ["Amphetamine analog used in ADHD", ["methylphenidate"], "15"], ["Nonselective β agonist used for AV block", ["isoproterenol", "isoprenaline"], "20"], ["Found in fermented foods, dangerous with MAO inhibitors", ["tyramine"], "26"], ["α2 agonist that lowers blood pressure through the brain", ["clonidine"], "6"], ["α agonist used as a decongestant and to dilate the pupil", ["phenylephrine"], "25"], ["Oral drug for enuresis that releases catecholamines and also acts directly", ["ephedrine"], "26"]]
    }
  ],
  match: [
    ["Epinephrine", "Anaphylactic shock"], ["Dobutamine", "Acute heart failure"], ["Albuterol", "Acute bronchospasm"], ["Brimonidine", "Glaucoma"], ["Midodrine", "Chronic orthostatic hypotension"], ["Methylphenidate", "ADHD"],
    ["Amphetamine", "Releases stored catecholamines"], ["Cocaine", "Blocks NET and DAT"], ["Phenylephrine", "Raises pressure, reflex bradycardia"], ["Isoproterenol", "Lowers pressure, raises heart rate"], ["Low-dose dopamine", "Dilates renal vessels through D1"], ["Clonidine", "Reduces sympathetic outflow from the brain"]
  ],
  exam: [
    {
      q: "Explain why a slow infusion of norepinephrine causes bradycardia, and what happens if the patient has been given an antimuscarinic drug.", m: 5, s: "11, 12",
      p: [["Norepinephrine raises blood pressure through α receptors", 1], ["The baroreceptor reflex is activated", 1], ["Vagal outflow increases and slows the heart, outweighing the direct β1 effect", 1], ["An antimuscarinic drug blocks this reflex", 1], ["The direct β1 effect then causes tachycardia", 1]]
    },
    {
      q: "Describe the dose-dependent effects of dopamine.", m: 4, s: "10",
      p: [["At low doses it activates D1 receptors", 1], ["This dilates renal and splanchnic vessels", 1], ["At higher doses it activates β receptors in the heart and elsewhere", 1], ["At still higher doses it also activates α receptors", 1]]
    },
    {
      q: "Compare short-acting and long-acting β2 agonists in airway disease. Give one example of each.", m: 6, s: "17, 25",
      p: [["Short-acting example: albuterol, metaproterenol or terbutaline", 1], ["Used to treat acute bronchospasm", 1], ["Not recommended for prophylaxis", 1], ["Long-acting example: salmeterol, formoterol, indacaterol, olodaterol or vilanterol", 1], ["Used for prophylaxis together with corticosteroids or antimuscarinics", 1], ["Not used for acute symptoms", 1]]
    },
    {
      q: "Why is epinephrine the drug of choice in anaphylactic shock?", m: 3, s: "14",
      p: [["It is a physiologic antagonist of many of the mediators of anaphylaxis", 1], ["It treats hypotension, bronchospasm and angioedema", 1], ["It is more effective and faster than antihistamines and corticosteroids", 1]]
    },
    {
      q: "Compare the mechanisms of amphetamine, cocaine and tyramine, and explain why tyramine is dangerous with MAO inhibitors.", m: 5, s: "26",
      p: [["Amphetamine displaces stored catecholamines from nerve endings", 1], ["Cocaine blocks reuptake of norepinephrine and dopamine", 1], ["Tyramine displaces stored catecholamines", 1], ["Tyramine normally has a very high first-pass effect, but it is absorbed in patients taking MAO inhibitors", 1], ["The result can be hypertension, arrhythmias, stroke or myocardial infarction", 1]]
    },
    {
      q: "Name four clinical situations where α agonists are used for vasoconstriction or to raise blood pressure.", m: 4, s: "16, 19", pick: 4,
      p: [["To stop local bleeding (epinephrine)", 1], ["As a decongestant (phenylephrine)", 1], ["In shock, to maintain blood pressure (norepinephrine, phenylephrine)", 1], ["Mixed with local anesthetics", 1], ["Chronic orthostatic hypotension (midodrine, ephedrine)", 1], ["Conjunctival congestion (phenylephrine, tetrahydrozoline)", 1]]
    }
  ]
};
