// Pharmacology 3: Vasoactive peptides. Everything here comes from the 103 lecture slides.
module.exports = {
  id: "vasopeptides",
  notes: [
    {
      h: "The big picture", s: "2 to 103", b: `
<p>These peptides change the tone of blood vessels. Learn for each one: does it constrict or dilate, which receptor does it use, and which drugs copy or block it.</p>
<div class="tbl"><table>
<thead><tr><th>Peptide</th><th>Main effect on vessels</th><th>Receptors</th></tr></thead>
<tbody>
<tr><td>Angiotensin II</td><td>Constricts</td><td>AT1, AT2</td></tr>
<tr><td>Vasopressin</td><td>Constricts</td><td>V1a, V1b, V2</td></tr>
<tr><td>Neuropeptide Y</td><td>Constricts</td><td>Y1, Y2, Y4, Y5</td></tr>
<tr><td>Urotensin II</td><td>Constricts</td><td>UT</td></tr>
<tr><td>Kinins</td><td>Dilate arterioles, contract veins</td><td>B1, B2</td></tr>
<tr><td>Natriuretic peptides</td><td>Dilate</td><td>NPR-A, NPR-B, NPR-C</td></tr>
<tr><td>VIP</td><td>Dilates</td><td>VPAC1, VPAC2</td></tr>
<tr><td>Substance P</td><td>Mostly dilates</td><td>NK1</td></tr>
<tr><td>Neurotensin</td><td>Dilates</td><td>NTR1, NTR2, NTR3</td></tr>
<tr><td>CGRP</td><td>Dilates</td><td>CGRP receptor (CLR + RAMP1)</td></tr>
<tr><td>Adrenomedullin</td><td>Dilates</td><td>AM1, AM2</td></tr>
<tr><td>Relaxin</td><td>Dilates</td><td>RXFP1</td></tr>
<tr><td>Urocortins</td><td>Dilate</td><td>CRHR1, CRHR2</td></tr>
</tbody></table></div>
<p class="key">Two records from the slides: CGRP is the most potent vasodilator yet discovered, and urotensin II is the most potent known vasoconstrictor.</p>`
    },
    {
      h: "Renin and how it is controlled", s: "2 to 8", b: `
<p>Renin is made, stored and released by the <b>juxtaglomerular cells</b> of the kidney. How fast it is released is the main thing that sets the activity of the whole renin-angiotensin system.</p>
<ul>
<li><b>Active renin</b> leaves by exocytosis right after the juxtaglomerular apparatus is stimulated.</li>
<li><b>Prorenin</b> is released all the time and makes up 80 to 90% of the total renin in blood. Some of it comes from outside the kidney: adrenal gland, ovaries, testes, placenta and retina. It acts through its own prorenin receptor.</li>
</ul>
<p>Active renin release is controlled by the macula densa, a renal vascular receptor, the sympathetic nervous system and ANG II.</p>
<div class="two">
<div><h4>More renin</h4><ul><li>Vasodilators: hydralazine, minoxidil, nitroprusside</li><li>β agonists</li><li>α antagonists</li><li>Phosphodiesterase inhibitors: theophylline, milrinone, rolipram</li><li>Most diuretics and anesthetics</li><li>Adrenomedullin, bradykinin, CGRP</li></ul></div>
<div><h4>Less renin</h4><ul><li>Atrial natriuretic peptide</li><li>Endothelin</li><li>Substance P</li><li>Vasopressin</li></ul></div>
</div>`
    },
    {
      h: "From angiotensinogen to angiotensin II", s: "2, 9 to 12", b: `
<ol>
<li><b>Angiotensinogen</b> is made in the liver.</li>
<li><b>Renin</b> cuts it to <b>ANG I</b>, which has little or no activity.</li>
<li><b>Converting enzyme (ACE)</b> turns ANG I into <b>ANG II</b>.</li>
<li>An aminopeptidase makes ANG III, and angiotensinases break it down to fragments.</li>
</ol>
<p>Angiotensinogen rises with corticosteroids, estrogens, thyroid hormones and ANG II. It is high in pregnancy and with estrogen-containing contraceptives.</p>
<p class="key">ACE does two jobs: it makes ANG II and it inactivates bradykinin.</p>
<h4>ACE2 is different</h4>
<ul>
<li>It turns ANG I into ANG 1-9 and ANG II into <b>ANG 1-7</b>.</li>
<li>ANG 1-7 <b>dilates</b> vessels through the Mas receptor, which may balance ANG II.</li>
<li>It doesn't break down bradykinin and isn't blocked by ACE inhibitors.</li>
<li>ACE inhibitors and ANG II receptor blockers <b>raise</b> the amount of ACE2 (seen in animal studies).</li>
<li>It binds SARS-CoV-2 and helps it enter cells.</li>
</ul>`
    },
    {
      h: "How kinins are made and broken down", s: "13 to 17", b: `
<p>Kinins are potent vasodilators. <b>Kallikreins</b> (enzymes) cut them out of <b>kininogens</b> (substrates).</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Plasma route</th><th>Tissue route</th></tr></thead>
<tbody>
<tr><td>Enzyme</td><td>Plasma kallikrein, activated by factor XIIa</td><td>Tissue kallikrein</td></tr>
<tr><td>Substrate</td><td>HMW kininogen, stays in the blood</td><td>LMW kininogen, crosses capillary walls</td></tr>
<tr><td>Product</td><td><b>Bradykinin</b></td><td><b>Kallidin</b> (Lys-bradykinin)</td></tr>
<tr><td>Main form in</td><td>Plasma</td><td>Urine</td></tr>
</tbody></table></div>
<p>An arginine aminopeptidase can turn kallidin into bradykinin. <b>Kininase I and II</b> break kinins down. Bradykinin is almost completely destroyed in one pass through the lungs.</p>`
    },
    {
      h: "What kinins do", s: "18 to 25", b: `
<ul>
<li><b>Arterioles dilate</b>. Kinins are about 10 times more potent than histamine here, partly through nitric oxide and the prostaglandins PGE2 and PGI2.</li>
<li><b>Veins contract</b>, and so does most visceral smooth muscle.</li>
<li>An IV injection drops blood pressure <b>fast but briefly</b>. Heart rate, contractility and output rise by reflex and undo it.</li>
<li>Capillary pressure and permeability rise, so fluid leaks out: <b>edema</b>.</li>
<li>Bradykinin causes the four signs of inflammation: redness, heat, swelling and pain. Kinins are strong pain-producing substances.</li>
<li>In glands and the gut they may change the tone of the salivary and pancreatic ducts, help regulate motility and control local blood flow. Kallikreins may activate proinsulin and prorenin.</li>
<li>They may play a part in <b>low blood pressure after exercise</b>, and in <b>septic shock, acute lung injury and respiratory distress syndrome</b>.</li>
</ul>
<h4>Hereditary angioedema</h4>
<p>A rare autosomal dominant disorder. The <b>C1 esterase inhibitor</b> normally holds back the proteases of the complement, coagulation and kallikrein-kinin systems. Here it is missing or doesn't work, so kallikrein is active and too much bradykinin forms. The result is repeated swelling of the airways, gut, limbs and genitals.</p>`
    },
    {
      h: "Kinin receptors and drugs", s: "26 to 30", b: `
<div class="two">
<div><h4>B1 receptors</h4><ul><li>Hardly present normally</li><li>Go up quickly after injury, infection or inflammation</li></ul></div>
<div><h4>B2 receptors</h4><ul><li>Always present in many tissues</li><li>Highest affinity for bradykinin</li></ul></div>
</div>
<p>Both are G protein-coupled and activate phospholipase C.</p>
<h4>Drugs for hereditary angioedema</h4>
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How it works</th><th>Route</th></tr></thead>
<tbody>
<tr><td>Icatibant</td><td>B2 antagonist. May also help in drug-induced angioedema and pancreatitis</td><td>Subcutaneous, can be used at home</td></tr>
<tr><td>Cinryze, Berinert</td><td>C1 esterase inhibitor from human plasma</td><td>IV</td></tr>
<tr><td>Ecallantide</td><td>Recombinant plasma kallikrein inhibitor</td><td>Subcutaneous</td></tr>
<tr><td>Lanadelumab</td><td>Antibody against plasma kallikrein</td><td>In early trials, according to the slides</td></tr>
</tbody></table></div>
<p><b>Aprotinin</b> also inhibits kallikrein and so blocks kinin synthesis.</p>`
    },
    {
      h: "Vasopressin", s: "31 to 35", b: `
<p>Vasopressin (AVP, also called ADH) controls blood pressure in two ways: it makes the kidney reabsorb water, and it constricts vessels.</p>
<div class="tbl"><table>
<thead><tr><th>Receptor</th><th>Effect</th></tr></thead>
<tbody>
<tr><td>V1a (Gq)</td><td>Vasoconstriction</td></tr>
<tr><td>V1b</td><td>ACTH release from the pituitary</td></tr>
<tr><td>V2 (Gs)</td><td>Antidiuresis</td></tr>
</tbody></table></div>
<ul>
<li><b>dDAVP and dVDAVP</b>: selective V2 agonists.</li>
<li><b>AVP</b>, often with norepinephrine: septic and other vasodilatory shock. <b>Terlipressin</b> works too.</li>
<li>Both also stimulate renal V2 receptors, which may be unwanted. <b>Selepressin</b> is a short-acting, selective V1a agonist, so it is of interest in septic shock.</li>
<li><b>Tolvaptan</b> (V2 antagonist) and <b>conivaptan</b> (V1a and V2 antagonist): approved for <b>hyponatremia</b>.</li>
<li><b>Vasotocin</b>: named on slide 33 as a specific V1 agonist (vasoconstrictor).</li>
<li><b>Relcovaptan and SRX251</b>: oral V1a antagonists.</li>
</ul>`
    },
    {
      h: "Natriuretic peptides", s: "36 to 40", b: `
<div class="tbl"><table>
<thead><tr><th>Peptide</th><th>Made mainly in</th><th>Remember</th></tr></thead>
<tbody>
<tr><td>ANP</td><td>Atria</td><td>Released mainly by atrial stretch</td></tr>
<tr><td>BNP</td><td>Ventricles</td><td>Same actions as ANP, lower level in blood</td></tr>
<tr><td>CNP</td><td>Vascular endothelium</td><td>Weak on salt and water, strong vasodilator</td></tr>
<tr><td>Urodilatin</td><td>Distal tubules of the kidney</td><td>ANP plus four amino acids, lasts longer</td></tr>
</tbody></table></div>
<p>They are released when blood volume rises, and they answer with natriuresis, diuresis and vasodilation.</p>
<ul>
<li><b>NPR-A</b>: ANP and BNP. <b>NPR-B</b>: CNP. Both make cGMP.</li>
<li><b>NPR-C</b>: takes the peptides into the cell to be degraded.</li>
<li><b>Neprilysin</b> breaks them down, and also bradykinin, adrenomedullin, endothelin and ANG II.</li>
</ul>`
    },
    {
      h: "Drugs based on natriuretic peptides", s: "41 to 44", b: `
<ul>
<li><b>Carperitide</b>: recombinant ANP. <b>Nesiritide</b>: recombinant BNP, approved for decompensated acute heart failure. <b>Ularitide</b>: synthetic urodilatin.</li>
<li><b>M-ANP</b>: as potent as ANP and very resistant to neprilysin. It may be useful in <b>acute hypertension</b>.</li>
<li><b>Omapatrilat</b>: a vasopeptidase inhibitor. It lowers blood pressure and helps in heart failure, but it causes <b>angioedema and cough</b> because less bradykinin is broken down. Not approved. <b>Sampatrilat and fasidotrilat</b> belong to the same group.</li>
<li><b>Sacubitril-valsartan</b>: a neprilysin inhibitor prodrug with an ANG II receptor blocker. It reduces death and hospital stays in heart failure better than an ACE inhibitor or an ARB alone.</li>
<li><b>Vosoritide</b>: a CNP analog given once a day under the skin to children with <b>achondroplasia</b>. It increases growth. It lasts longer because it resists neprilysin. It can lower blood pressure for a short time.</li>
<li><b>TransCon CNP</b>: a CNP analog and prodrug in development for achondroplasia.</li>
</ul>
<p class="key">Why add an ARB to a neprilysin inhibitor? Neprilysin also breaks down ANG II, so blocking it raises ANG II. The ARB blocks what that ANG II would do.</p>`
    },
    {
      h: "Vasoactive intestinal peptide (VIP)", s: "45 to 49", b: `
<ul>
<li>28 amino acids, in the glucagon-secretin family. It works mainly as a neurotransmitter, not as a hormone.</li>
<li>Strong vasodilator, more potent than acetylcholine. In the heart it dilates the coronaries and raises force and rate.</li>
<li>Receptors <b>VPAC1 and VPAC2</b> are Gs: more cAMP.</li>
<li>Its short half-life limits its use. <b>PB1046 (Vasomera)</b> is a stable, long-acting form selective for VPAC2, studied in pulmonary arterial hypertension.</li>
</ul>`
    },
    {
      h: "Substance P and capsaicin", s: "50 to 57", b: `
<p>Substance P is a <b>tachykinin</b> with 11 amino acids. It is found in pain fibers, the brain and the gut, and it plays a part in pain, stress, anxiety, depression, nausea and vomiting.</p>
<ul>
<li>It prefers the <b>NK1</b> receptor (Gq). Neurokinins A and B prefer NK2 and NK3.</li>
<li>Vessels mostly dilate, through nitric oxide from the endothelium. Veins, gut and bronchi contract.</li>
<li>It stimulates the <b>salivary glands</b>, causes <b>diuresis and natriuresis</b> and takes part in inflammation.</li>
<li><b>Aprepitant</b> blocks NK1 and prevents vomiting after chemotherapy and surgery. <b>Fosaprepitant</b> is its IV prodrug.</li>
</ul>
<h4>Capsaicin</h4>
<p>It activates <b>TRPV1</b>, an ion channel on C and A-delta pain fibers. Temperature, physical abrasion and pH changes open it too. Sodium and calcium flow in. At first substance P is released and causes neurogenic inflammation. With repeated use the nerve runs <b>out of substance P</b>, and pain signalling drops.</p>`
    },
    {
      h: "Neurotensin", s: "58 to 64", b: `
<ul>
<li>13 amino acids, found in the brain and gut. It is released into the blood after eating.</li>
<li>In the brain it is released together with <b>neuromedin N</b>. It causes hypothermia, less pain and changes in <b>dopamine and glutamate</b> signalling. In rodents it acts like an antipsychotic.</li>
<li>Given IV: tachycardia, vasodilation and hypotension. It may add to the low pressure in <b>shock</b>.</li>
<li>It also raises vascular permeability and <b>inhibits gastric acid, pepsin and gastric motility</b>.</li>
<li><b>NTR1</b> does most of the work. NTR1 and NTR2 are Gq coupled. NTR3 (sortilin) is a different kind of protein.</li>
<li>Agonists: NT69L, NT79, PD149163. They act like antipsychotics in animals and may be useful for pain.</li>
<li>Antagonists: meclinertant (SR48692) and SR142948A, which blocks the hypothermia and the pain relief.</li>
</ul>`
    },
    {
      h: "CGRP and migraine", s: "65 to 72", b: `
<p>Calcitonin gene-related peptide (CGRP) is found in the <b>C cells of the thyroid</b>, in nerves, in the heart and in the gut. It causes hypotension, tachycardia and a stronger heartbeat. The coronary circulation is especially sensitive to it. It doesn't seem to control blood pressure normally.</p>
<p><b>Migraine</b>: CGRP released from <b>trigeminal nerves</b> plays a central role. CGRP given IV can bring on migraine-like headaches in people with migraine.</p>
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>Target</th></tr></thead>
<tbody>
<tr><td>Erenumab</td><td>The CGRP <b>receptor</b></td></tr>
<tr><td>Eptinezumab, fremanezumab, galcanezumab</td><td>CGRP <b>itself</b></td></tr>
<tr><td>Olcegepant, telcagepant ("gepants")</td><td>The receptor. They work, but liver toxicity limited them</td></tr>
</tbody></table></div>
<p>The antibodies are well tolerated but expensive, and the slides list them as subcutaneous.</p>`
    },
    {
      h: "Adrenomedullin", s: "73 to 78", b: `
<ul>
<li>First found in pheochromocytoma tissue. Highest in the adrenal medulla, kidneys, atria and lungs.</li>
<li>Dilates resistance vessels, so pressure falls. Heart rate, output, norepinephrine and renin rise to compensate. It also causes diuresis and natriuresis.</li>
<li>In the endothelium it raises <b>NO</b>. In smooth muscle it raises <b>cAMP</b>.</li>
<li>It also has a positive inotropic effect.</li>
<li>Broken down by neprilysin. Half-life about 22 minutes. The receptor antagonist is AM(22-52).</li>
<li>Levels rise in sepsis, heart failure, hypertension, infarction and renal failure, where it may be protective.</li>
<li><b>Adrecizumab</b> is an antibody that binds it without neutralizing it. The net activity in blood goes up. Its half-life is 15 days. According to the slides it improves outcomes in sepsis without causing hypotension. It is being tested in early septic shock.</li>
</ul>`
    },
    {
      h: "Neuropeptide Y", s: "79 to 87", b: `
<p>The family has three members: pancreatic polypeptide (PP), peptide YY (PYY) and neuropeptide Y (NPY). PP and PYY <b>reduce</b> appetite. PP comes from the islets of the pancreas, PYY from the <b>L cells</b> at the end of the gut. NPY <b>increases</b> appetite and is one of the strongest hunger signals in the brain.</p>
<ul>
<li>NPY is released together with <b>norepinephrine</b> from sympathetic nerves and constricts vessels.</li>
<li>It strongly constricts renal vessels, suppresses renin and can cause diuresis and natriuresis.</li>
<li>In the brain it can cause hypotension, hypothermia and respiratory depression.</li>
<li>Receptors Y1, Y2, Y4 and Y5 are all <b>Gi</b>. Y5 is mainly in the brain and may control food intake.</li>
<li><b>Leptin</b> lowers appetite by blocking NPY synthesis and release in the arcuate nucleus.</li>
<li>Y5 antagonists such as MK-0557 and S-2367 have been tested in obesity.</li>
</ul>`
    },
    {
      h: "Relaxin, urocortins and urotensin II", s: "88 to 103", b: `
<h4>Relaxin</h4>
<p>A hormone of pregnancy, built like insulin. RLX-2 is the main form in blood. It dilates systemic and renal vessels, raises cardiac output and GFR, and reduces collagen. <b>Serelaxin</b> is the recombinant form. Large trials in acute heart failure were mostly negative.</p>
<h4>Urocortins</h4>
<p>UCN1, UCN2 and UCN3 belong to the CRH family. UCN2 raises heart rate and output and lowers resistance and pressure. UCN2 and UCN3 bind only <b>CRHR2</b>. UCN1 binds both receptors but prefers CRHR2. They seem to protect the endothelium. They are studied for heart failure: <b>stresscopin</b> (RT-400) is UCN3 as an infusion for acute decompensated heart failure.</p>
<h4>Urotensin II</h4>
<p>First found in fish. It constricts mainly arteries and depresses the heart, through the <b>UT</b> receptor (Gq). It plays only a small part in health. Levels are higher in hypertension, heart failure, atherosclerosis, diabetes and renal failure. <b>Urantide</b> ("urotensin antagonist peptide") blocks its receptor. <b>Palosuran</b> is an oral antagonist that didn't help patients with diabetic nephropathy.</p>`
    }
  ],
  cards: [
    ["Where is renin made, stored and released?", "In the juxtaglomerular cells of the kidney.", "3"],
    ["How much of the renin in blood is prorenin?", "80 to 90%.", "6"],
    ["Four things that control active renin release", "Macula densa, renal vascular receptor, sympathetic nervous system, ANG II.", "7"],
    ["Peptides that inhibit renin release", "Atrial natriuretic peptide, endothelin, substance P, vasopressin.", "8"],
    ["What raises angiotensinogen?", "Corticosteroids, estrogens, thyroid hormones and ANG II.", "9"],
    ["Two main substrates of ACE", "ANG I, which it converts to ANG II, and bradykinin, which it inactivates.", "11"],
    ["What does ACE2 make from ANG II, and what does it do?", "ANG 1-7, which dilates vessels through the Mas receptor.", "12"],
    ["Do ACE inhibitors block ACE2?", "No. ACE2 also doesn't break down bradykinin.", "12"],
    ["Plasma kallikrein makes which kinin, and from what?", "Bradykinin, from HMW kininogen.", "16"],
    ["Tissue kallikrein makes which kinin, and from what?", "Kallidin (Lys-bradykinin), from LMW kininogen.", "16"],
    ["What activates plasma prekallikrein?", "Factor XIIa.", "14"],
    ["Kinins: effect on arterioles and on veins", "Arterioles dilate, veins contract.", "18, 19"],
    ["What is missing in hereditary angioedema?", "Working C1 esterase inhibitor. Too much bradykinin forms.", "24"],
    ["B1 or B2: which appears mainly after injury?", "B1. B2 receptors are always there.", "27"],
    ["Icatibant", "B2 antagonist for hereditary angioedema, given subcutaneously.", "29"],
    ["Ecallantide", "Recombinant plasma kallikrein inhibitor, given subcutaneously.", "30"],
    ["V1a, V1b and V2: main effects", "V1a vasoconstriction, V1b ACTH release, V2 antidiuresis.", "32"],
    ["Tolvaptan and conivaptan: use", "Hyponatremia. Tolvaptan blocks V2, conivaptan blocks V1a and V2.", "35"],
    ["Selepressin", "Short-acting selective V1a agonist, of interest in septic shock.", "33, 34"],
    ["Main trigger for ANP release", "Atrial stretch.", "37"],
    ["Where is BNP mainly made?", "In the ventricles.", "38"],
    ["Which natriuretic peptide is weak on salt but strong on vessels?", "CNP.", "38"],
    ["Which enzyme breaks down natriuretic peptides?", "Neprilysin. It also breaks down bradykinin, adrenomedullin, endothelin and ANG II.", "40"],
    ["Nesiritide", "Recombinant BNP, approved for decompensated acute heart failure.", "41"],
    ["Why was omapatrilat not approved?", "It causes angioedema and cough, because less bradykinin is broken down.", "42"],
    ["What are the two parts of an ARNI?", "Sacubitril (neprilysin inhibitor prodrug) and valsartan (ANG II receptor blocker).", "43"],
    ["Vosoritide", "CNP analog for children with achondroplasia. Increases growth.", "44"],
    ["VIP receptors and second messenger", "VPAC1 and VPAC2, both Gs, more cAMP.", "48"],
    ["Preferred receptor of substance P", "NK1.", "53"],
    ["Aprepitant", "Oral NK1 antagonist against vomiting after chemotherapy and surgery. Fosaprepitant is the IV prodrug.", "54"],
    ["How does repeated capsaicin reduce pain?", "It empties the nerve fibers of substance P.", "56"],
    ["Which channel does capsaicin activate?", "TRPV1, on C and A-delta fibers.", "57"],
    ["Most potent vasodilator yet discovered", "CGRP.", "67"],
    ["Erenumab: target", "The CGRP receptor.", "72"],
    ["Eptinezumab, fremanezumab, galcanezumab: target", "CGRP itself.", "72"],
    ["Adrecizumab", "Non-neutralizing antibody that increases adrenomedullin activity in blood. Tested in early septic shock.", "77, 78"],
    ["NPY and appetite", "Increases feeding. Leptin works against it by blocking NPY synthesis and release.", "81, 87"],
    ["Serelaxin", "Recombinant relaxin. Large acute heart failure trials were mostly negative.", "92"],
    ["Most potent known vasoconstrictor", "Urotensin II.", "100"],
    ["Where does prorenin act?", "On its own prorenin receptor.", "5"],
    ["What do ACE inhibitors and ARBs do to ACE2?", "They raise the amount of it. They don't block it.", "12"],
    ["Three vasopeptidase inhibitors", "Omapatrilat, sampatrilat, fasidotrilat.", "42"],
    ["M-ANP", "As potent as ANP and very resistant to neprilysin. Possible use: acute hypertension.", "41"],
    ["TransCon CNP", "CNP analog and prodrug in development for achondroplasia.", "44"],
    ["Neurotensin in the stomach", "Inhibits gastric acid, pepsin and motility.", "61"],
    ["Which endocrine cells contain CGRP?", "The C cells of the thyroid.", "65"],
    ["Which cells release peptide YY?", "L cells at the end of the gut, after food.", "79"],
    ["Stresscopin", "Urocortin 3 as a drug (RT-400), an infusion studied in acute decompensated heart failure.", "98"],
    ["Urantide", "Peptide antagonist of urotensin II.", "103"]
  ],
  quiz: [
    { q: "Which cells make, store and release renin?", o: ["Juxtaglomerular cells", "Macula densa cells", "Podocytes", "Liver cells"], why: "The macula densa helps control release, but the juxtaglomerular cells hold the renin. The liver makes angiotensinogen.", s: "3, 4, 9" },
    { q: "Which of these lowers renin release?", o: ["Atrial natriuretic peptide", "Hydralazine", "A β agonist", "Theophylline"], why: "ANP, endothelin, substance P and vasopressin inhibit release. Vasodilators, β agonists and phosphodiesterase inhibitors stimulate it.", s: "8" },
    { q: "What does ACE do to bradykinin?", o: ["Inactivates it", "Activates it", "Turns it into ANG II", "Nothing"], why: "ACE makes ANG II and also inactivates bradykinin. ACE2 doesn't break down bradykinin.", s: "11, 12" },
    { q: "ANG 1-7 acts on which receptor, with which effect?", o: ["Mas receptor, vasodilation", "AT1 receptor, vasoconstriction", "B2 receptor, pain", "V2 receptor, antidiuresis"], why: "ACE2 makes ANG 1-7, which may balance the vasoconstriction of ANG II.", s: "12" },
    { q: "Which pair belongs together?", o: ["Tissue kallikrein and LMW kininogen", "Tissue kallikrein and HMW kininogen", "Plasma kallikrein and LMW kininogen", "Factor XIIa and angiotensinogen"], why: "Tissue kallikrein makes kallidin from LMW kininogen. Plasma kallikrein makes bradykinin from HMW kininogen.", s: "15, 16" },
    { q: "Why does an IV injection of a kinin lower blood pressure only briefly?", o: ["Heart rate, contractility and output rise by reflex", "Kinins turn into ANG II", "The arterioles never dilate", "The kidneys keep back water within seconds"], why: "The slides give the reflex response of the heart as the main reason.", s: "20" },
    { q: "A patient has recurrent swelling of the airway and gut from C1 esterase inhibitor deficiency. Which drug blocks the bradykinin receptor?", o: ["Icatibant", "Ecallantide", "Aprotinin", "Nesiritide"], why: "Icatibant is a B2 antagonist. Ecallantide and aprotinin inhibit kallikrein.", s: "24, 29, 30" },
    { q: "Which vasopressin receptor causes the antidiuretic effect?", o: ["V2", "V1a", "V1b", "NK1"], why: "V2 is Gs coupled and sits in the kidney. V1a constricts vessels and V1b releases ACTH.", s: "32" },
    { q: "Which drug blocks both V1a and V2 receptors?", o: ["Conivaptan", "Tolvaptan", "Relcovaptan", "Terlipressin"], why: "Tolvaptan blocks V2, relcovaptan blocks V1a, and terlipressin is an agonist.", s: "34, 35" },
    { q: "Where is BNP mainly made?", o: ["Ventricles", "Atria", "Vascular endothelium", "Distal tubules"], why: "ANP comes mainly from the atria, CNP from the endothelium and urodilatin from the distal tubules.", s: "37 to 39" },
    { q: "Why is sacubitril combined with valsartan?", o: ["Neprilysin inhibition also raises ANG II, and valsartan blocks its actions", "Valsartan activates sacubitril", "Sacubitril is destroyed by ACE", "Valsartan prevents hypotension"], why: "Neprilysin breaks down ANG II as well as natriuretic peptides.", s: "40, 43" },
    { q: "Omapatrilat was not approved because it caused:", o: ["Angioedema and cough", "Liver failure", "Hyponatremia", "Seizures"], why: "Less bradykinin is broken down when both ACE and neprilysin are inhibited.", s: "42" },
    { q: "Which drug prevents chemotherapy-induced vomiting by blocking NK1 receptors?", o: ["Aprepitant", "Erenumab", "Palosuran", "Icatibant"], why: "NK1 is the main receptor for substance P. Fosaprepitant is the IV prodrug.", s: "53, 54" },
    { q: "Why does pain fall after repeated use of capsaicin?", o: ["The nerve fibers run out of substance P", "TRPV1 becomes a sodium pump", "NK1 receptors are blocked", "CGRP is broken down"], why: "The first applications release substance P. Later the store is empty.", s: "56" },
    { q: "Which migraine antibody binds the CGRP receptor and not CGRP itself?", o: ["Erenumab", "Fremanezumab", "Galcanezumab", "Eptinezumab"], why: "The other three bind the peptide.", s: "72" },
    { q: "Which peptide increases appetite?", o: ["Neuropeptide Y", "Peptide YY", "Pancreatic polypeptide", "Leptin"], why: "PP and PYY reduce appetite, and leptin blocks NPY synthesis and release.", s: "79, 81, 87" },
    { q: "Which peptide is called the most potent known vasoconstrictor?", o: ["Urotensin II", "CGRP", "VIP", "Relaxin"], why: "It can be more potent than ET-1. The other three dilate vessels.", s: "67, 100" },
    { q: "Serelaxin is a recombinant form of which hormone?", o: ["Relaxin", "Urodilatin", "Urocortin 2", "Adrenomedullin"], why: "It copies the effects of relaxin. Large acute heart failure trials were mostly negative.", s: "92" },
    { q: "Which drug is a vasopeptidase inhibitor like omapatrilat?", o: ["Sampatrilat", "Selepressin", "Vosoritide", "Conivaptan"], why: "Sampatrilat and fasidotrilat belong to the same group. Selepressin is a V1a agonist, vosoritide a CNP analog and conivaptan a V1a and V2 antagonist.", s: "33, 35, 42, 44" },
    { q: "What does neurotensin do in the stomach?", o: ["Inhibits acid, pepsin and motility", "Increases acid and pepsin", "Only speeds up emptying", "Nothing"], why: "It also raises vascular permeability and may add to the low pressure in shock.", s: "61" },
    { q: "Which one blocks the effects of urotensin II?", o: ["Urantide", "Stresscopin", "Ularitide", "Adrecizumab"], why: "The name stands for urotensin antagonist peptide. Stresscopin is urocortin 3, ularitide is urodilatin, and adrecizumab binds adrenomedullin.", s: "41, 77, 98, 103" }
  ],
  drills: [
    {
      type: "sort", title: "Constrict or dilate?", how: "Choose the main effect on arteries or arterioles.", s: "18 to 100",
      options: ["Constricts", "Dilates"],
      items: [["Angiotensin II", "Constricts"], ["Vasopressin (V1a)", "Constricts"], ["Neuropeptide Y", "Constricts"], ["Urotensin II", "Constricts"], ["Bradykinin", "Dilates"], ["ANP", "Dilates"], ["VIP", "Dilates"], ["CGRP", "Dilates"], ["Adrenomedullin", "Dilates"], ["ANG 1-7", "Dilates"]]
    },
    {
      type: "order", title: "Making angiotensin III", how: "Tap the steps in the right order.", s: "2, 9 to 11",
      items: ["The liver makes angiotensinogen", "Renin cuts it to ANG I", "ACE turns ANG I into ANG II", "An aminopeptidase makes ANG III", "Angiotensinases leave peptide fragments"]
    },
    {
      type: "sort", title: "More or less renin?", how: "Does it raise or lower renin release?", s: "8",
      options: ["Raises renin", "Lowers renin"],
      items: [["Minoxidil", "Raises renin"], ["β agonists", "Raises renin"], ["Milrinone", "Raises renin"], ["Most diuretics", "Raises renin"], ["Bradykinin", "Raises renin"], ["Endothelin", "Lowers renin"], ["Vasopressin", "Lowers renin"], ["Substance P", "Lowers renin"], ["Atrial natriuretic peptide", "Lowers renin"]]
    },
    {
      type: "type", title: "Name the drug", how: "Type the drug that fits. Small spelling slips are fine.",
      items: [["B2 receptor antagonist", ["icatibant"], "29"], ["V2 antagonist approved for hyponatremia", ["tolvaptan"], "35"], ["Recombinant BNP", ["nesiritide"], "41"], ["CNP analog for achondroplasia", ["vosoritide"], "44"], ["Oral NK1 antagonist against vomiting", ["aprepitant"], "54"], ["Antibody against the CGRP receptor", ["erenumab"], "72"], ["Recombinant relaxin", ["serelaxin"], "92"], ["Neprilysin inhibitor combined with valsartan", ["sacubitril"], "43"]]
    }
  ],
  match: [
    ["Icatibant", "Blocks B2 receptors"], ["Ecallantide", "Inhibits plasma kallikrein"], ["Conivaptan", "Blocks V1a and V2 receptors"], ["Aprepitant", "Blocks NK1 receptors"], ["Erenumab", "Blocks the CGRP receptor"], ["Palosuran", "Blocks the urotensin II receptor"],
    ["Juxtaglomerular cells", "Release renin"], ["Liver", "Makes angiotensinogen"], ["Atria", "Main source of ANP"], ["Ventricles", "Main source of BNP"], ["Vascular endothelium", "Main source of CNP"], ["Trigeminal nerves", "Release CGRP in migraine"]
  ],
  exam: [
    {
      q: "Compare ACE and ACE2: what does each one act on, what does it produce, and how do ACE inhibitors affect it?", m: 6, s: "11, 12",
      p: [["ACE converts ANG I to ANG II", 1], ["ACE inactivates bradykinin", 1], ["ACE2 converts ANG II to ANG 1-7 (or ANG I to ANG 1-9)", 1], ["ANG 1-7 dilates vessels through the Mas receptor", 1], ["ACE2 doesn't break down bradykinin", 1], ["ACE inhibitors block ACE but not ACE2", 1]]
    },
    {
      q: "Explain the cause of hereditary angioedema and name three drugs that treat it, with the target of each.", m: 6, s: "24, 29, 30",
      p: [["C1 esterase inhibitor is deficient or doesn't work (autosomal dominant)", 1], ["Kallikrein is activated and more bradykinin forms", 1], ["Bradykinin raises vascular permeability and causes swelling", 1], ["Icatibant blocks B2 receptors", 1], ["Cinryze or Berinert replaces C1 esterase inhibitor", 1], ["Ecallantide (or lanadelumab) inhibits plasma kallikrein", 1]]
    },
    {
      q: "Name the three vasopressin receptors and the effect of each. Give one drug that acts on V2 receptors and say what it is used for or does.", m: 5, s: "32 to 35",
      p: [["V1a: vasoconstriction", 1], ["V1b: ACTH release from the pituitary", 1], ["V2: antidiuretic effect in the kidney", 1], ["A correct V2 drug: tolvaptan or conivaptan (antagonists), dDAVP or dVDAVP (agonists)", 1], ["Its use or action: hyponatremia for the antagonists, antidiuretic effect for the agonists", 1]]
    },
    {
      q: "Why does sacubitril-valsartan help in heart failure, and why isn't a neprilysin inhibitor given alone?", m: 5, s: "40, 43",
      p: [["Sacubitril inhibits neprilysin", 1], ["Natriuretic peptide levels rise", 1], ["This causes natriuresis, diuresis or vasodilation", 1], ["Neprilysin also breaks down ANG II, so ANG II would rise", 1], ["Valsartan blocks the ANG II receptor", 1]]
    },
    {
      q: "Describe the role of substance P in vomiting and pain, and how aprepitant and capsaicin make use of it.", m: 5, s: "51 to 57",
      p: [["Substance P is present in pain fibers and takes part in nociception", 1], ["It acts mainly on NK1 receptors and is involved in nausea and vomiting", 1], ["Aprepitant blocks NK1 and prevents vomiting after chemotherapy or surgery", 1], ["Capsaicin activates TRPV1 on pain fibers and first releases substance P", 1], ["Repeated use empties the fibers of substance P, so pain falls", 1]]
    },
    {
      q: "Name four natriuretic peptides and where each is mainly made.", m: 4, s: "36 to 39",
      p: [["ANP: atria", 1], ["BNP: ventricles", 1], ["CNP: vascular endothelium", 1], ["Urodilatin: distal tubules of the kidney", 1]]
    }
  ]
};
