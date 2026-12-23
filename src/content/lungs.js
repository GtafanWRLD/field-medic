// Pathology 3: Upper airways and lungs. Everything here comes from the 215 lecture slides.
module.exports = {
  id: "lungs",
  notes: [
    {
      h: "Nose and sinuses", s: "2 to 7", b: `
<div class="tbl"><table>
<thead><tr><th>Disease</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Allergic rhinitis</td><td><b>IgE</b> reaction to pollen, fungi, animals, dust mites. Many <b>eosinophils</b></td></tr>
<tr><td>Nasal polyps</td><td>After repeated allergic inflammation. 3 to 4 cm, swollen loose stroma, can block the sinuses</td></tr>
<tr><td>Chronic rhinitis</td><td>Repeated attacks plus bacteria. A deviated septum or polyps help it along</td></tr>
<tr><td>Sinusitis</td><td>After rhinitis, or from a tooth root (maxillary sinus). Blocked outflow, mostly frontal sinus: empyema or <b>mucocele</b></td></tr>
</tbody></table></div>
<ul>
<li>Sinusitis can spread to the orbit, bone or a dural venous sinus.</li>
<li><b>Kartagener syndrome</b>: sinusitis, bronchiectasis and situs inversus, because the cilia don't work.</li>
<li>Diabetes: think of <b>mucormycosis</b>.</li>
</ul>
<p class="key">Destroyed, ulcerated nose: fungal infection (mucormycosis), granulomatosis with polyangiitis, or EBV-positive extranodal NK/T-cell lymphoma.</p>`
    },
    {
      h: "Throat, nasopharynx and their tumors", s: "9 to 18", b: `
<p>Pharyngitis and tonsillitis are mostly <b>viral</b>. Among bacteria, β-hemolytic streptococci come first. They matter because rheumatic fever and glomerulonephritis can follow.</p>
<div class="tbl"><table>
<thead><tr><th>Tumor</th><th>Who</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Angiofibroma</td><td><b>Adolescent boys</b></td><td>Benign, bleeds heavily. Embolize, then operate. β-catenin, FAP</td></tr>
<tr><td>Sinonasal papilloma</td><td>Men 30 to 60</td><td><b>Inverted</b> type grows inward and comes back. Cancer in 10%. HPV 6 and 11, EGFR</td></tr>
<tr><td>Olfactory neuroblastoma</td><td>Peaks at 15 and 50</td><td>Small round blue cells, synaptophysin, chromogranin, CD56. Nosebleeds</td></tr>
<tr><td>NUT midline carcinoma</td><td>Any age</td><td><b>t(15;19)</b>, BRD4-NUT. Looks like squamous cancer, survival under 1 year</td></tr>
<tr><td>Nasopharyngeal carcinoma</td><td>Children in parts of Africa, adults in southern China</td><td><b>EBV</b>. Neck node metastases in up to 70%</td></tr>
</tbody></table></div>
<p>Nasopharyngeal carcinoma: the <b>undifferentiated</b> type has the strongest EBV link, many T lymphocytes around it, and responds best to radiotherapy. EBER-1 shows the virus. Other risks: nitrosamines, smoking.</p>`
    },
    {
      h: "Larynx", s: "20 to 23", b: `
<div class="tbl"><table>
<thead><tr><th>Lesion</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Laryngoepiglottitis</td><td>Small child, sudden swelling. RSV, <b>H. influenzae</b>, streptococci. <b>Emergency</b></td></tr>
<tr><td>Croup</td><td>Child, laryngotracheobronchitis, <b>inspiratory stridor</b></td></tr>
<tr><td>Vocal cord nodules</td><td>Singers and heavy smokers. Hoarseness, a few millimeters</td></tr>
<tr><td>Squamous papilloma</td><td>One in adults, many in children. <b>HPV 6 and 11</b> from the birth canal. Often goes away at puberty</td></tr>
<tr><td>Laryngeal carcinoma</td><td>95% squamous. Male chronic <b>smoker</b>, alcohol. <b>Persistent hoarseness</b></td></tr>
</tbody></table></div>
<p>The path to cancer: hyperplasia, atypical hyperplasia, dysplasia, carcinoma in situ, invasive carcinoma. Risk over 5 to 10 years: mild dysplasia 1 to 2%, severe 5 to 10%. Early changes can go back after stopping smoking.</p>`
    },
    {
      h: "Normal lung, malformations and collapse", s: "24 to 33", b: `
<p><b>Acinus</b> = respiratory bronchioles, alveolar ducts and alveolar sacs. <b>Type I</b> pneumocytes are flat and cover the surface. <b>Type II</b> pneumocytes repair it and make surfactant.</p>
<p>Malformations: hypoplasia, foregut cysts (mostly bronchogenic), sequestration (inside or outside a lobe).</p>
<div class="tbl"><table>
<thead><tr><th>Atelectasis</th><th>Cause</th><th>Reversible?</th></tr></thead>
<tbody>
<tr><td><b>Resorption</b></td><td>Blocked airway: mucus plug, tumor, foreign body</td><td>Yes</td></tr>
<tr><td><b>Compression</b></td><td>Fluid, blood or air in the pleural space</td><td>Yes</td></tr>
<tr><td><b>Contraction</b></td><td>Scarring</td><td><b>No</b></td></tr>
</tbody></table></div>`
    },
    {
      h: "Pulmonary edema and ARDS", s: "35 to 41", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Cardiogenic edema</th><th>ARDS</th></tr></thead>
<tbody>
<tr><td>Why</td><td>High <b>pressure</b>, left heart failure</td><td>Damaged <b>alveolar-capillary membrane</b>, leaky</td></tr>
<tr><td>Fluid</td><td>Transudate, lower lobes first</td><td>Exudate rich in protein, both lungs</td></tr>
<tr><td>Microscope</td><td>Heart failure cells, later brown induration</td><td><b>Hyaline membranes</b> (diffuse alveolar damage)</td></tr>
</tbody></table></div>
<ul>
<li>Common causes of ARDS: sepsis, diffuse lung infection, gastric aspiration, trauma. Also pancreatitis, transfusion, smoke, drugs.</li>
<li>Sudden shortness of breath, low oxygen that <b>doesn't improve with oxygen</b>, infiltrates on both sides.</li>
<li><b>IL-8</b> calls neutrophils in. They damage the wall and surfactant is lost.</li>
<li>Hyaline membranes = fibrin plus dead epithelial cells.</li>
<li>Later: type II pneumocytes multiply, then fibrosis.</li>
</ul>`
    },
    {
      h: "Obstructive or restrictive?", s: "43 to 48, 77", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Obstructive</th><th>Restrictive</th></tr></thead>
<tbody>
<tr><td>Problem</td><td>Air can't get <b>out</b></td><td>The lung can't <b>expand</b></td></tr>
<tr><td>Spirometry curve</td><td>FEV<sub>1</sub> low, FVC near normal</td><td>FEV<sub>1</sub> and FVC both low</td></tr>
<tr><td>Diseases</td><td>Emphysema, chronic bronchitis, asthma, bronchiectasis</td><td>Interstitial lung diseases, ARDS, or a chest wall problem (obesity, pleura, Guillain-Barré)</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>Disease</th><th>Where</th><th>Change</th></tr></thead>
<tbody>
<tr><td>Chronic bronchitis</td><td>Bronchus</td><td>Large mucous glands, too much mucus</td></tr>
<tr><td>Bronchiectasis</td><td>Bronchus</td><td>Dilation and scarring</td></tr>
<tr><td>Asthma</td><td>Bronchus</td><td>Thick smooth muscle, mucus, inflammation</td></tr>
<tr><td>Emphysema</td><td>Acinus</td><td>Large air spaces, destroyed walls</td></tr>
<tr><td>Small airway disease (bronchiolitis)</td><td>Bronchiole</td><td>Scarring, narrow lumen</td></tr>
</tbody></table></div>
<p>Small airway disease can come with <b>any</b> obstructive lung disease, or alone.</p>
<p><b>Slide note:</b> The footnote on slide 47 is cut in half at the edge. It is still readable and says what the line above says.</p>`
    },
    {
      h: "Emphysema", s: "49 to 58", b: `
<p>Permanent enlargement of air spaces beyond the terminal bronchioles, with <b>destroyed walls and no real fibrosis</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Type</th><th>Part of the acinus</th><th>Typical</th></tr></thead>
<tbody>
<tr><td><b>Centriacinar</b></td><td>Center</td><td><b>Smoking</b>, upper lobes</td></tr>
<tr><td><b>Panacinar</b></td><td>All of it</td><td><b>α1-antitrypsin deficiency</b>, lower zones</td></tr>
<tr><td>Distal acinar</td><td>Outer part, near the pleura</td><td>Bullae</td></tr>
<tr><td>Irregular</td><td>Anywhere</td><td>Scars</td></tr>
</tbody></table></div>
<p>Smoke brings in neutrophils and macrophages. Their <b>elastase</b> and oxidants win over α1-antitrypsin, so the walls are digested.</p>
<ul>
<li>Bullae over 1 cm can rupture: <b>pneumothorax</b>.</li>
<li>Interstitial emphysema: air in the tissue of the lung, mediastinum or skin.</li>
<li>Compensatory hyperinflation after lobectomy isn't true emphysema, because no walls are destroyed.</li>
</ul>`
    },
    {
      h: "Chronic bronchitis and bronchiectasis", s: "59 to 61, 73 to 75", b: `
<h4>Chronic bronchitis</h4>
<p class="key">Cough with sputum for at least 3 months in a row, in at least 2 years in a row.</p>
<ul>
<li>Smokers. Mucous glands grow: the <b>Reid index</b> rises above the normal 0.4.</li>
<li>Lymphocytes, macrophages, neutrophils. <b>No eosinophils</b>.</li>
<li>Obstruction comes from small airway disease and emphysema.</li>
</ul>
<h4>Bronchiectasis</h4>
<ul>
<li>Permanently <b>wide</b> bronchi after infection has destroyed the muscle and support tissue.</li>
<li>Needs two things that feed each other: <b>obstruction</b> and <b>chronic infection</b>.</li>
<li>Causes: tumor, foreign body, <b>cystic fibrosis</b>, Kartagener syndrome, necrotizing pneumonia.</li>
<li>Lower lobes, both sides. Cough with lots of pus. Can form abscesses.</li>
</ul>`
    },
    {
      h: "Asthma", s: "63 to 71", b: `
<p>Chronic inflammation with <b>reversible</b> narrowing. Wheezing, breathlessness, tight chest, cough.</p>
<div class="tbl"><table>
<thead><tr><th>T<sub>H</sub>2 cytokine</th><th>Effect</th></tr></thead>
<tbody>
<tr><td><b>IL-4</b></td><td>IgE production</td></tr>
<tr><td><b>IL-5</b></td><td>Activates eosinophils</td></tr>
<tr><td><b>IL-13</b></td><td>Mucus, and more IgE</td></tr>
</tbody></table></div>
<ul>
<li>Early phase (minutes): mast cells, bronchoconstriction, mucus. Late phase (hours): eosinophils, neutrophils, T cells.</li>
<li><b>Atopic</b>: most common, childhood, type I hypersensitivity. <b>Non-atopic</b>: viruses, air pollution. <b>Aspirin</b>: with nasal polyps and urticaria. <b>Occupational</b>: fumes, dusts, gases.</li>
<li>Microscope: <b>Curschmann spirals</b> (shed epithelium in mucus), <b>Charcot-Leyden crystals</b> (eosinophil protein).</li>
<li>Remodeling: thick wall, more muscle, more glands, fibrosis under the basement membrane.</li>
</ul>`
    },
    {
      h: "Interstitial lung disease: fibrosis", s: "78 to 88", b: `
<p>Stiff lungs, poor gas exchange, "ground glass" on X-ray. End stage: <b>honeycomb lung</b>, pulmonary hypertension, cor pulmonale.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>IPF</th><th>NSIP</th><th>Organizing pneumonia (BOOP)</th></tr></thead>
<tbody>
<tr><td>Clue</td><td>Over 60. Pattern called <b>UIP</b></td><td>Often with connective tissue disease</td><td><b>Mason bodies</b>: plugs of loose tissue</td></tr>
<tr><td>Age of the lesions</td><td><b>Early and late together</b></td><td>All alike</td><td>All alike</td></tr>
<tr><td>Fibroblastic foci, honeycombing</td><td><b>Yes</b></td><td>No</td><td></td></tr>
<tr><td>Outlook</td><td>Poor</td><td>Better</td><td></td></tr>
</tbody></table></div>
<p>IPF: the epithelium is injured again and again, <b>TGF-β1</b> drives fibroblasts, and the pleura looks like cobblestones.</p>
<p>SLE, rheumatoid arthritis, systemic sclerosis and dermatomyositis can involve the lung with any of these patterns.</p>`
    },
    {
      h: "Pneumoconioses", s: "90 to 98", b: `
<p>Particles of <b>1 to 5 µm</b> are the dangerous size: they get stuck where the distal airways divide. <b>Alveolar macrophages</b> take them up and start the fibrosis. Smoking makes all of them worse.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Coal</th><th>Silica</th><th>Asbestos</th></tr></thead>
<tbody>
<tr><td>Work</td><td>Coal mining</td><td>Sandblasting, stone cutting, hard rock mining</td><td>Insulation, shipyards, mining</td></tr>
<tr><td>Where</td><td>Upper zones</td><td>Upper zones</td><td><b>Lower lobes</b>, under the pleura</td></tr>
<tr><td>Clue</td><td>Black macules and nodules</td><td>Round collagen nodules, <b>eggshell calcification</b></td><td><b>Asbestos bodies</b> (golden, beaded), <b>pleural plaques</b></td></tr>
<tr><td>Danger</td><td>Progressive massive fibrosis</td><td><b>Tuberculosis</b>, carcinogenic, goes on after exposure ends</td><td>Lung cancer, <b>mesothelioma</b>, effusions, laryngeal cancer</td></tr>
</tbody></table></div>
<ul>
<li><b>Caplan syndrome</b>: pneumoconiosis plus rheumatoid arthritis.</li>
<li><b>Beryllium</b>: a granulomatous reaction, perhaps lung cancer.</li>
<li>Asbestos: straight <b>amphiboles</b> are worse than curly chrysotile (serpentine).</li>
<li>Also: iron (siderosis), barium (baritosis), tin (stannosis), cotton (byssinosis).</li>
</ul>`
    },
    {
      h: "Sarcoidosis and hypersensitivity pneumonitis", s: "102 to 111", b: `
<h4>Sarcoidosis</h4>
<ul>
<li><b>Noncaseating granulomas</b> in many organs, driven by CD4+ T cells. Cause unknown, other causes must be excluded.</li>
<li>Typical: <b>both hilar lymph nodes</b> enlarged on an X-ray taken for another reason. Lungs in 90%.</li>
<li><b>Schaumann bodies</b> (calcium layers) and <b>asteroid bodies</b> (stars in giant cells).</li>
<li>Skin: erythema nodosum. Eyes: iritis, dry eyes. Parotid and eye: Mikulicz syndrome.</li>
<li><b>High calcium</b>: macrophages make active vitamin D.</li>
<li>65 to 70% recover. 10 to 15% get progressive fibrosis.</li>
</ul>
<h4>Hypersensitivity pneumonitis</h4>
<p>An allergy of the <b>alveoli</b> to inhaled organic dust: immune complexes plus delayed hypersensitivity. Granulomas in two thirds. Goes away if contact stops early, otherwise fibrosis.</p>
<div class="tbl"><table>
<thead><tr><th>Name</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Farmer's lung</td><td>Moldy hay</td></tr>
<tr><td>Bird breeder's lung</td><td>Bird droppings</td></tr>
<tr><td>Bagassosis</td><td>Moldy sugarcane</td></tr>
<tr><td>Humidifier lung</td><td>Cool-mist humidifier</td></tr>
</tbody></table></div>`
    },
    {
      h: "Other interstitial diseases", s: "100, 112 to 119", b: `
<div class="tbl"><table>
<thead><tr><th>Disease</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Drugs and radiation</td><td><b>Bleomycin</b>, <b>amiodarone</b>. Radiation pneumonitis 1 to 6 months later</td></tr>
<tr><td>Acute eosinophilic pneumonia</td><td>Over 25% eosinophils in lavage, quick response to steroids</td></tr>
<tr><td>Loeffler syndrome</td><td>Parasites, benign course</td></tr>
<tr><td>Desquamative interstitial pneumonia</td><td><b>Smoker's macrophages</b> fill the alveoli. Steroids and stopping smoking help</td></tr>
<tr><td>Respiratory bronchiolitis</td><td>Same macrophages, around the bronchioles</td></tr>
<tr><td>Langerhans cell histiocytosis</td><td>Young adult <b>smokers</b>. Grooved nuclei, S100, CD1a, langerin. BRAF</td></tr>
<tr><td>Alveolar proteinosis</td><td>Antibodies against <b>GM-CSF</b> (90%). PAS-positive surfactant, gelatinous sputum. Treat with GM-CSF</td></tr>
<tr><td>Surfactant disorders</td><td>Newborns. ABCA3 and protein B: recessive, fatal. Protein C: dominant, variable</td></tr>
</tbody></table></div>`
    },
    {
      h: "Embolism and pulmonary hypertension", s: "122 to 128", b: `
<h4>Pulmonary embolism</h4>
<ul>
<li>Over 95% come from the <b>deep leg veins</b> (popliteal and above).</li>
<li>Risks: bed rest, knee or hip surgery, trauma, heart failure, birth, estrogen pills, cancer, <b>factor V Leiden</b>.</li>
<li><b>Saddle embolus</b>: sudden death from acute cor pulmonale.</li>
<li>Small emboli: often only bleeding. Infarcts appear when the circulation is already poor. They are <b>red, wedge-shaped</b>, with the base at the pleura.</li>
</ul>
<h4>Pulmonary hypertension</h4>
<p>Mean pressure of <b>25 mm Hg or more</b> at rest.</p>
<div class="tbl"><table>
<thead><tr><th>WHO group</th><th>Cause</th></tr></thead>
<tbody>
<tr><td>1</td><td>Disease of small arteries (idiopathic, autoimmune)</td></tr>
<tr><td>2</td><td>Left heart disease</td></tr>
<tr><td>3</td><td>Lung disease or low oxygen</td></tr>
<tr><td>4</td><td>Chronic thromboembolism</td></tr>
<tr><td>5</td><td>Unclear or many causes</td></tr>
</tbody></table></div>
<p>Familial form: <b>BMPR2</b> mutation, autosomal dominant. Young women with fatigue, fainting and dyspnea. <b>Plexiform lesions</b> in the idiopathic form.</p>`
    },
    {
      h: "Bleeding into the alveoli", s: "130 to 134", b: `
<p>Triad: <b>hemoptysis, anemia, diffuse infiltrates</b>.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Goodpasture</th><th>Idiopathic hemosiderosis</th><th>GPA (Wegener)</th></tr></thead>
<tbody>
<tr><td>Antibody</td><td>Against <b>collagen IV</b> (α3 chain)</td><td>None</td><td><b>PR3-ANCA</b> (95%)</td></tr>
<tr><td>Kidney</td><td>Rapidly progressive glomerulonephritis</td><td><b>Not involved</b></td><td>Can be involved</td></tr>
<tr><td>Clue</td><td><b>Linear</b> IgG</td><td>Mostly children</td><td>Sinuses, nose, necrotizing granulomas</td></tr>
<tr><td>Treatment</td><td>Plasmapheresis, immunosuppression</td><td>Steroids, immunosuppression</td><td></td></tr>
</tbody></table></div>`
    },
    {
      h: "Bacterial pneumonia", s: "136 to 146", b: `
<div class="two">
<div><h4>Lobar</h4><p>A whole lobe. <b>90% pneumococcus</b>.</p></div>
<div><h4>Bronchopneumonia</h4><p>Patches around the bronchi.</p></div>
</div>
<p>Four stages of lobar pneumonia: <b>congestion, red hepatization</b> (red cells, neutrophils, fibrin)<b>, gray hepatization</b> (red cells gone, fibrin stays)<b>, resolution</b>.</p>
<p>Complications: abscess, empyema, scarring, spread to meninges, joints or heart valves.</p>
<div class="tbl"><table>
<thead><tr><th>Germ</th><th>Think of it in</th></tr></thead>
<tbody>
<tr><td>S. pneumoniae</td><td>Heart failure, COPD, diabetes, <b>no spleen</b>, sickle cell disease</td></tr>
<tr><td>H. influenzae</td><td>COPD flare (most common bacterium), epiglottitis in children</td></tr>
<tr><td>M. catarrhalis</td><td>Older people with COPD</td></tr>
<tr><td>S. aureus</td><td>After <b>influenza</b> or measles, IV drugs. Abscess, empyema</td></tr>
<tr><td>K. pneumoniae</td><td><b>Alcoholics</b>, thick gelatinous sputum</td></tr>
<tr><td>P. aeruginosa</td><td><b>Cystic fibrosis</b>, neutropenia, burns, ventilators. Invades vessels</td></tr>
<tr><td>L. pneumophila</td><td>Water systems, transplant patients. Mild form: Pontiac fever</td></tr>
</tbody></table></div>`
    },
    {
      h: "Atypical and other pneumonias, abscess", s: "147 to 155", b: `
<p><b>Atypical</b>: inflammation stays <b>in the alveolar walls</b> (lymphocytes), the air spaces are free of exudate. Little sputum, few physical signs. Most common: <b>Mycoplasma pneumoniae</b>, in young people, schools, camps. Also viruses, Chlamydia pneumoniae, Coxiella burnetii (Q fever).</p>
<ul>
<li><b>Influenza</b>: hemagglutinin and neuraminidase give the subtype. Type A causes pandemics.</li>
<li><b>COVID-19</b>: RT-PCR. Most infectious around the start of symptoms. Can damage lung, heart, vessels (ACE2), kidney and brain.</li>
<li><b>Hospital-acquired</b>: gram-negative rods and S. aureus, above all on ventilators.</li>
<li><b>Aspiration</b>: unconscious or vomiting patient. Acid plus bacteria, necrotizing, often abscess.</li>
</ul>
<h4>Lung abscess</h4>
<p>From aspiration, necrotizing pneumonia, a tumor that blocks a bronchus, or septic emboli. After aspiration mostly in the <b>right</b> lung, because its main bronchus is steeper. X-ray: <b>air-fluid level</b>. Can reach the brain.</p>`
    },
    {
      h: "Tuberculosis", s: "157 to 167", b: `
<p>Acid-fast rods that survive in macrophages by blocking the fusion with lysosomes. After about <b>3 weeks</b>: IL-12, T<sub>H</sub>1 cells, <b>IFN-γ</b>, active macrophages, granuloma with <b>caseous necrosis</b>.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Primary</th><th>Secondary (reactivation)</th></tr></thead>
<tbody>
<tr><td>Host</td><td>Never exposed</td><td>Already sensitized, weak defense</td></tr>
<tr><td>Where</td><td>Lower part of the upper lobe or upper part of the lower lobe, near the pleura</td><td><b>Apex</b> of the upper lobes</td></tr>
<tr><td>Clue</td><td><b>Ghon complex</b> = lung focus plus lymph node. Calcified: <b>Ranke complex</b></td><td><b>Cavities</b></td></tr>
<tr><td>Course</td><td>95% controlled, bacteria can sleep in the scar</td><td>Heals, spreads or becomes miliary</td></tr>
</tbody></table></div>
<ul>
<li><b>Miliary</b>: tiny foci everywhere. Outside the lung most often lymph nodes in the neck (<b>scrofula</b>). Spine: <b>Pott disease</b>.</li>
<li>Risks: HIV, diabetes, <b>silicosis</b>, malnutrition, alcohol, renal failure.</li>
<li>Weak immunity: no good granulomas (nonreactive tuberculosis).</li>
<li><b>M. avium complex</b>: AIDS with CD4 under 100. Foamy macrophages full of bacteria, no granulomas.</li>
</ul>`
    },
    {
      h: "Fungi and infections in weak immunity", s: "168 to 174", b: `
<div class="tbl"><table>
<thead><tr><th>Organism</th><th>How it looks</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Histoplasma</td><td>Tiny yeast, 2 to 5 µm, inside phagocytes</td><td>Bat and bird droppings</td></tr>
<tr><td>Coccidioides</td><td>Spherules 20 to 60 µm with endospores</td><td>No budding</td></tr>
<tr><td>Blastomyces dermatitidis</td><td>Yeast 5 to 25 µm</td><td><b>Broad-based budding</b></td></tr>
<tr><td>Candida</td><td>Yeast, pseudohyphae, hyphae</td><td>Nodules on both sides</td></tr>
<tr><td>Cryptococcus</td><td>Yeast with a thick <b>capsule</b></td><td>Lung and brain</td></tr>
<tr><td>Mucor</td><td><b>No septa, right angles</b></td><td>Invades vessels, infarcts</td></tr>
<tr><td>Aspergillus</td><td><b>Septa, acute angles</b></td><td>Invasive, allergic or a fungus ball</td></tr>
<tr><td>Pneumocystis jiroveci</td><td>Cup-shaped cysts, <b>silver stain</b></td><td><b>AIDS</b>. Foamy pink exudate</td></tr>
<tr><td>Cytomegalovirus</td><td>Huge cell with <b>owl's eye</b> nucleus</td><td>AIDS, transplant, newborns</td></tr>
</tbody></table></div>
<p><b>Slide note:</b> Slide 169 writes "Blastomyces immitis". Learn <b>Blastomyces dermatitidis</b>, as on slide 168. The name "immitis" belongs to Coccidioides.</p>`
    },
    {
      h: "Lung cancer: types", s: "176 to 194", b: `
<p>95% of lung tumors are carcinomas. The most common benign tumor is the <b>hamartoma</b>: a "coin lesion" made mostly of cartilage. 5-year survival of lung cancer is about 16%.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Adeno (50%)</th><th>Squamous (20%)</th><th>Small cell (15%)</th><th>Large cell (2%)</th></tr></thead>
<tbody>
<tr><td>Where</td><td><b>Periphery</b></td><td><b>Central</b></td><td><b>Central</b></td><td></td></tr>
<tr><td>Who</td><td>Women, <b>nonsmokers</b>, but also smokers</td><td>Smokers</td><td>Smokers</td><td></td></tr>
<tr><td>Microscope</td><td>Glands, mucin, <b>TTF1</b></td><td><b>Keratin pearls</b>, intercellular bridges</td><td>Little cytoplasm, <b>molding</b>, crush artifact, neuroendocrine markers</td><td>No features of the others</td></tr>
<tr><td>Before it</td><td>Atypical adenomatous hyperplasia, adenocarcinoma in situ</td><td>Metaplasia, dysplasia, carcinoma in situ</td><td></td><td></td></tr>
</tbody></table></div>
<ul>
<li><b>Adenocarcinoma in situ</b>: 3 cm or less, grows along the alveolar walls (<b>lepidic</b>). Minimally invasive: under 3 cm, invasion 5 mm or less.</li>
<li>Genes: TP53, KRAS, <b>EGFR</b>, EML4-ALK, MET. EGFR and KRAS mutations exclude each other. EGFR and ALK can be treated with tyrosine kinase inhibitors.</li>
<li>Risks: smoking, asbestos, radioactive ores, arsenic, chromium, nickel. Asbestos: 5 times in nonsmokers, <b>55 times</b> together with heavy smoking.</li>
</ul>
<p class="key">Small cell cancer has already spread when it is found: chemotherapy, not surgery. Non-small cell cancer can be cured by surgery if it is still local.</p>`
    },
    {
      h: "Lung cancer: spread and syndromes", s: "195 to 200", b: `
<ul>
<li>Metastases: <b>adrenals</b>, brain, liver, bone. Left supraclavicular node = <b>Virchow node</b>.</li>
<li><b>Pancoast tumor</b> at the apex: ulnar nerve pain and <b>Horner syndrome</b> (ptosis, miosis, anhidrosis, enophthalmos).</li>
<li>Hoarseness: recurrent laryngeal nerve. Paralyzed diaphragm: phrenic nerve. Swollen face: superior vena cava.</li>
<li>Cough is the most common symptom (50 to 75%).</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Paraneoplastic syndrome</th><th>Tumor</th></tr></thead>
<tbody>
<tr><td><b>High calcium</b> (PTH-related peptide)</td><td><b>Squamous</b></td></tr>
<tr><td>Cushing syndrome (ACTH)</td><td><b>Small cell</b></td></tr>
<tr><td>SIADH (ADH)</td><td><b>Small cell</b></td></tr>
<tr><td>Myasthenic syndrome, neuropathy</td><td>Small cell</td></tr>
<tr><td>Clotting: migratory thrombophlebitis, DIC, sterile endocarditis</td><td><b>Adenocarcinoma</b></td></tr>
</tbody></table></div>`
    },
    {
      h: "Carcinoid tumors", s: "201 to 204", b: `
<ul>
<li>Neuroendocrine, mean age 40, about 5% of lung tumors. Mostly resectable and curable.</li>
<li>In a main bronchus: a round polyp, or a <b>collar-button</b> lesion through the wall.</li>
<li><b>Typical</b>: even nests, "salt-and-pepper" chromatin, hardly any mitoses. <b>Atypical</b>: more mitoses, some necrosis, TP53 in 20 to 40%, spreads more often.</li>
<li>From low to high grade: typical carcinoid, atypical carcinoid, small cell carcinoma.</li>
</ul>`
    },
    {
      h: "Pleura and mediastinum", s: "207 to 214", b: `
<div class="tbl"><table>
<thead><tr><th>In the pleural space</th><th>Typical cause</th></tr></thead>
<tbody>
<tr><td>Transudate (hydrothorax)</td><td><b>Heart failure</b></td></tr>
<tr><td>Exudate (protein over 2.9 g/dL)</td><td>Infection, cancer, pulmonary infarct, viral pleuritis</td></tr>
<tr><td>Bloody effusion</td><td>Malignancy</td></tr>
<tr><td>Hemothorax (blood)</td><td>Ruptured aortic aneurysm</td></tr>
<tr><td>Chylothorax (milky)</td><td>Blocked lymph ducts, often lymphoma</td></tr>
<tr><td>Pneumothorax (air)</td><td>Spontaneous, emphysema, broken rib. <b>Tension</b> pushes the mediastinum over</td></tr>
</tbody></table></div>
<h4>Malignant mesothelioma</h4>
<ul>
<li>About half have an <b>asbestos</b> history, <b>25 to 40 years</b> earlier. Smoking does <b>not</b> raise this risk further.</li>
<li>Thick yellow-white tumor around the whole lung. Epithelial, sarcomatous or mixed. CDKN2A (p16) and NF2.</li>
</ul>
<h4>Masses in the mediastinum</h4>
<ul>
<li>Anterior: thymoma, teratoma, thyroid, parathyroid, lymphoma.</li>
<li>Middle: bronchogenic cyst, pericardial cyst, lymphoma.</li>
<li>Posterior: <b>neurogenic tumors</b>.</li>
</ul>`
    }
  ],
  cards: [
    ["Kartagener syndrome", "Sinusitis, bronchiectasis and situs inversus from defective cilia.", "6"],
    ["Nasal tumor in an adolescent boy that bleeds heavily", "Nasopharyngeal angiofibroma.", "11"],
    ["NUT carcinoma: translocation", "t(15;19), BRD4-NUT.", "14"],
    ["Virus behind nasopharyngeal carcinoma", "Epstein-Barr virus.", "15"],
    ["Most radiosensitive nasopharyngeal carcinoma", "The undifferentiated type.", "16"],
    ["Cause of laryngeal papillomas", "HPV 6 and 11.", "22"],
    ["Main symptom of laryngeal cancer", "Persistent hoarseness.", "23"],
    ["Croup: typical sound", "Inspiratory stridor.", "20"],
    ["Which atelectasis can't be reversed?", "Contraction atelectasis, from scarring.", "33"],
    ["Mucus plug causes which atelectasis?", "Resorption atelectasis.", "33"],
    ["Hallmark of ARDS under the microscope", "Hyaline membranes.", "40"],
    ["Cytokine that attracts neutrophils in ARDS", "IL-8.", "38"],
    ["FEV1 low, FVC near normal", "Obstructive disease.", "44"],
    ["Emphysema of smokers: type and site", "Centriacinar, upper lobes.", "51"],
    ["Emphysema in α1-antitrypsin deficiency", "Panacinar, lower zones.", "52"],
    ["Definition of chronic bronchitis", "Productive cough for at least 3 consecutive months in at least 2 consecutive years.", "59"],
    ["Reid index", "Thickness of the mucous gland layer divided by the bronchial wall. Normal 0.4.", "61"],
    ["Asthma: IL-4, IL-5, IL-13", "IL-4: IgE. IL-5: eosinophils. IL-13: mucus and IgE.", "64"],
    ["Curschmann spirals", "Whorls of shed epithelium in mucus plugs in asthma.", "69"],
    ["Charcot-Leyden crystals", "Crystals of eosinophil proteins in asthma.", "69"],
    ["Aspirin asthma goes with", "Rhinitis, nasal polyps and urticaria.", "68"],
    ["Two processes behind bronchiectasis", "Obstruction and chronic infection.", "74"],
    ["Pattern of fibrosis in IPF", "Usual interstitial pneumonia (UIP): early and late lesions together.", "81, 84"],
    ["Mason bodies", "Plugs of loose connective tissue in cryptogenic organizing pneumonia.", "87"],
    ["Most dangerous particle size in dust disease", "1 to 5 µm.", "90"],
    ["Caplan syndrome", "Pneumoconiosis plus rheumatoid arthritis.", "90"],
    ["Eggshell calcification of lymph nodes", "Silicosis.", "95"],
    ["Infection that silicosis favors", "Tuberculosis.", "95"],
    ["Asbestos in the lung: which lobes?", "Lower lobes, under the pleura.", "97"],
    ["Golden brown beaded rods", "Asbestos bodies.", "97"],
    ["Classic X-ray in sarcoidosis", "Bilateral hilar lymphadenopathy.", "102"],
    ["Why is calcium high in sarcoidosis?", "Macrophages make active vitamin D.", "107"],
    ["Farmer's lung", "Hypersensitivity pneumonitis from moldy hay.", "92, 110"],
    ["Langerhans cell markers", "S100, CD1a, langerin (CD207).", "116"],
    ["Cause of most alveolar proteinosis", "Antibodies against GM-CSF (90%).", "117"],
    ["Source of over 95% of pulmonary emboli", "Deep leg veins.", "122"],
    ["Shape and color of a lung infarct", "Wedge-shaped and red, base at the pleura.", "124"],
    ["Gene in familial pulmonary hypertension", "BMPR2.", "127"],
    ["Plexiform lesions", "Idiopathic pulmonary arterial hypertension.", "127"],
    ["Goodpasture syndrome: antibody target", "Collagen IV, α3 chain.", "131"],
    ["Four stages of lobar pneumonia", "Congestion, red hepatization, gray hepatization, resolution.", "141"],
    ["Pneumonia in an alcoholic with thick gelatinous sputum", "Klebsiella pneumoniae.", "146"],
    ["Most common atypical pneumonia", "Mycoplasma pneumoniae.", "147"],
    ["Air-fluid level on X-ray", "Lung abscess that drains into an airway.", "155"],
    ["Ghon complex", "Lung focus plus involved lymph node in primary tuberculosis.", "160"],
    ["Where does secondary tuberculosis sit?", "In the apex of the upper lobes, with cavities.", "163"],
    ["Pott disease", "Tuberculosis of the vertebrae.", "165"],
    ["Aspergillus or Mucor: septa and angle", "Aspergillus: septa, acute angles. Mucor: no septa, right angles.", "173"],
    ["Owl's eye inclusion", "Cytomegalovirus.", "171"],
    ["Foamy pink alveolar exudate in AIDS", "Pneumocystis jiroveci pneumonia.", "172"],
    ["Most common lung cancer, also in nonsmokers", "Adenocarcinoma.", "177, 188"],
    ["Keratin pearls", "Squamous cell carcinoma.", "183"],
    ["Lepidic growth", "Adenocarcinoma in situ, along the alveolar walls.", "189"],
    ["Lung cancer with ACTH or ADH", "Small cell carcinoma.", "197"],
    ["Lung cancer with high calcium", "Squamous cell carcinoma, through PTH-related peptide.", "197"],
    ["Pancoast tumor", "Apical tumor with ulnar pain and Horner syndrome.", "195"],
    ["Most common cause of a pleural transudate", "Congestive heart failure.", "208"],
    ["Time from asbestos to mesothelioma", "25 to 40 years.", "210"],
    ["Typical tumors of the posterior mediastinum", "Neurogenic tumors.", "213, 214"]
  ],
  quiz: [
    { q: "A 15-year-old boy has nosebleeds and a vascular mass in the nasopharynx. What should happen before surgery?", o: ["Embolization", "Radiotherapy", "Chemotherapy", "Antiviral treatment"], why: "This is an angiofibroma. It is benign but bleeds heavily.", s: "11" },
    { q: "An undifferentiated tumor of the nasopharynx is full of T lymphocytes. Which test shows the link to its cause?", o: ["In situ hybridization for EBER-1", "PCR for HPV 16", "Congo red stain", "Test for t(15;19)"], why: "EBER-1 is an EBV RNA. t(15;19) belongs to NUT carcinoma.", s: "14 to 16" },
    { q: "A mucus plug blocks a bronchus after surgery and the lobe collapses. Which atelectasis is it?", o: ["Resorption", "Compression", "Contraction", "Cicatrization"], why: "The trapped air is absorbed. It can be reversed by clearing the airway.", s: "33" },
    { q: "A patient with sepsis has severe hypoxemia that oxygen doesn't fix and infiltrates in both lungs. The heart is normal. What does histology show?", o: ["Hyaline membranes", "Heart failure cells", "Plexiform lesions", "Mason bodies"], why: "ARDS shows diffuse alveolar damage. Heart failure cells belong to cardiogenic edema.", s: "36, 37, 40" },
    { q: "A 40-year-old has emphysema of the lower lobes that involves whole acini. What do you test?", o: ["α1-antitrypsin", "Sweat chloride", "PR3-ANCA", "Anti-GBM antibodies"], why: "Panacinar emphysema occurs in α1-antitrypsin deficiency.", s: "52, 55" },
    { q: "Which cell is typically absent in chronic bronchitis but common in asthma?", o: ["Eosinophil", "Lymphocyte", "Macrophage", "Neutrophil"], why: "The slides list lymphocytes, macrophages and neutrophils for chronic bronchitis, and no eosinophils.", s: "60, 63" },
    { q: "Which cytokine mainly activates eosinophils in asthma?", o: ["IL-5", "IL-4", "IL-13", "IL-8"], why: "IL-4 drives IgE and IL-13 drives mucus.", s: "64" },
    { q: "Permanently wide bronchi in the lower lobes and daily pus in a patient with cystic fibrosis. What is this?", o: ["Bronchiectasis", "Emphysema", "Chronic bronchitis", "Asthma"], why: "Obstruction and infection destroy the bronchial wall.", s: "73 to 75" },
    { q: "A biopsy shows fibroblastic foci, honeycombing, and early and late scars side by side. What is it?", o: ["Idiopathic pulmonary fibrosis", "Nonspecific interstitial pneumonia", "Cryptogenic organizing pneumonia", "Sarcoidosis"], why: "NSIP has no fibroblastic foci, no honeycombing and lesions of the same age.", s: "84, 86, 87" },
    { q: "A former sandblaster has nodules in the upper lungs and eggshell calcification of hilar nodes. Which infection is he at risk for?", o: ["Tuberculosis", "Pneumocystis", "Histoplasmosis", "Influenza"], why: "Silicosis increases the susceptibility to tuberculosis.", s: "95" },
    { q: "Which finding points to asbestos rather than coal or silica?", o: ["Pleural plaques and disease of the lower lobes", "Upper lobe nodules", "Black macules", "Concentric collagen nodules"], why: "Coal and silica prefer the upper zones.", s: "94, 95, 97" },
    { q: "A young woman has enlarged hilar nodes on both sides, red tender nodules on the legs and high calcium. What does a biopsy show?", o: ["Noncaseating granulomas", "Caseating granulomas", "Hyaline membranes", "Small round blue cells"], why: "This is sarcoidosis. Caseation would suggest tuberculosis.", s: "102, 105, 107" },
    { q: "A farmer gets fever and cough some hours after working with moldy hay. Which mechanism is involved?", o: ["Immune complexes and delayed hypersensitivity", "IgE only", "Antibodies against collagen IV", "Lack of α1-antitrypsin"], why: "Hypersensitivity pneumonitis attacks the alveoli, not the bronchi.", s: "109 to 111" },
    { q: "A 25-year-old smoker has cysts and nodules in the lung. The cells have grooved nuclei and express CD1a. What is it?", o: ["Pulmonary Langerhans cell histiocytosis", "Desquamative interstitial pneumonia", "Alveolar proteinosis", "Small cell carcinoma"], why: "More than 95% are young adult smokers. It often gets better after stopping.", s: "116" },
    { q: "A man coughs blood and has kidney failure. IgG lies in a line along the basement membrane. What is it?", o: ["Goodpasture syndrome", "Granulomatosis with polyangiitis", "Idiopathic pulmonary hemosiderosis", "Sarcoidosis"], why: "GPA has PR3-ANCA. Hemosiderosis spares the kidney.", s: "131 to 134" },
    { q: "In which stage of lobar pneumonia are the alveoli full of red cells, neutrophils and fibrin?", o: ["Red hepatization", "Congestion", "Gray hepatization", "Resolution"], why: "In gray hepatization the red cells have already broken down.", s: "142" },
    { q: "A ventilated patient with burns gets pneumonia. Bacteria grow in the walls of dead vessels. Which germ is it?", o: ["Pseudomonas aeruginosa", "Mycoplasma pneumoniae", "Moraxella catarrhalis", "Haemophilus influenzae"], why: "Vessel invasion with necrosis is typical for Pseudomonas.", s: "146" },
    { q: "Several recruits in a military camp have mild fever and dry cough, with few signs on examination. Where is the inflammation?", o: ["In the alveolar walls", "In the alveolar spaces", "In the pleura", "In the main bronchi"], why: "This is atypical pneumonia, most often from Mycoplasma. The alveolar spaces stay free of exudate.", s: "147, 148" },
    { q: "Which cytokine activates macrophages so that granulomas form in tuberculosis?", o: ["IFN-γ", "IL-5", "IL-10", "IL-8"], why: "TH1 cells release it. IL-12 from macrophages drives the TH1 response before that.", s: "158, 159" },
    { q: "A cavity in the apex of the right upper lobe in a man with diabetes. What is the likely form?", o: ["Secondary tuberculosis", "Primary tuberculosis", "Ghon complex", "Nonreactive tuberculosis"], why: "Reactivation sits in the apex and makes cavities.", s: "163, 164" },
    { q: "A leukemia patient has a necrotizing pneumonia with septate hyphae that branch at acute angles. What is it?", o: ["Invasive aspergillosis", "Mucormycosis", "Cryptococcosis", "Candidiasis"], why: "Mucor has no septa and branches at right angles.", s: "173, 174" },
    { q: "A nonsmoking woman has a peripheral tumor with glands that expresses TTF1. Which mutation could be treated with a tyrosine kinase inhibitor?", o: ["EGFR", "TP53", "NF2", "BMPR2"], why: "A subset of adenocarcinomas has EGFR mutations. The other targets on the slides are ALK and MET.", s: "180, 188, 192" },
    { q: "A smoker has low sodium from too much ADH and a central mass. What is the main treatment?", o: ["Chemotherapy", "Lobectomy", "Tyrosine kinase inhibitor", "Embolization"], why: "This is small cell carcinoma. It has already spread at diagnosis.", s: "179, 196, 197" },
    { q: "Ptosis, a small pupil and pain along the ulnar nerve on the same side. Where is the tumor?", o: ["Apex of the lung", "Main bronchus", "Posterior mediastinum", "Diaphragm"], why: "A Pancoast tumor invades the sympathetic and brachial plexus.", s: "195" },
    { q: "A 40-year-old has a round polyp in a main bronchus with salt-and-pepper chromatin and no mitoses. What is it?", o: ["Typical carcinoid", "Atypical carcinoid", "Small cell carcinoma", "Hamartoma"], why: "Atypical carcinoids have more mitoses and focal necrosis.", s: "202" },
    { q: "Which statement about mesothelioma is right?", o: ["Smoking doesn't raise the risk further", "It appears 2 to 5 years after exposure", "It starts in the bronchi", "Distant metastases come early"], why: "The latent period is 25 to 40 years. It starts in the pleura and distant metastases are rare.", s: "210, 212" }
  ],
  drills: [
    {
      type: "sort", title: "Obstructive or restrictive?", how: "Which group does the disease belong to?", s: "43, 47",
      options: ["Obstructive", "Restrictive"],
      items: [["Emphysema", "Obstructive"], ["Asthma", "Obstructive"], ["Bronchiectasis", "Obstructive"], ["Chronic bronchitis", "Obstructive"], ["Sarcoidosis", "Restrictive"], ["Asbestosis", "Restrictive"], ["ARDS", "Restrictive"], ["Guillain-Barré syndrome", "Restrictive"], ["Severe obesity", "Restrictive"]]
    },
    {
      type: "order", title: "Lobar pneumonia", how: "Tap the stages in order.", s: "141, 142",
      items: ["Congestion", "Red hepatization", "Gray hepatization", "Resolution"]
    },
    {
      type: "order", title: "From smoke to squamous cancer", how: "Tap the steps in order.", s: "182, 184",
      items: ["Basal cell hyperplasia", "Squamous metaplasia", "Squamous dysplasia", "Carcinoma in situ", "Invasive carcinoma"]
    },
    {
      type: "sort", title: "Which lung cancer?", how: "Match the clue to the type.", s: "183 to 197",
      options: ["Adenocarcinoma", "Squamous", "Small cell"],
      items: [["Keratin pearls", "Squamous"], ["PTH-related peptide", "Squamous"], ["Most common in nonsmokers", "Adenocarcinoma"], ["TTF1 and mucin", "Adenocarcinoma"], ["Lepidic growth", "Adenocarcinoma"], ["Migratory thrombophlebitis", "Adenocarcinoma"], ["Nuclear molding", "Small cell"], ["Cushing syndrome from ACTH", "Small cell"], ["Always spread at diagnosis", "Small cell"]]
    },
    {
      type: "type", title: "Name the germ or disease", how: "Type the name. Small spelling slips are fine.",
      items: [["Alcoholic, thick gelatinous sputum", ["klebsiella pneumoniae", "klebsiella", "k. pneumoniae"], "146"], ["Yeast with broad-based budding", ["blastomyces dermatitidis", "blastomyces", "blastomycosis"], "168"], ["AIDS, foamy exudate, silver stain", ["pneumocystis jiroveci", "pneumocystis", "p. jiroveci"], "172"], ["Moldy hay", ["farmer's lung", "farmers lung", "farmer lung", "hypersensitivity pneumonitis"], "92"], ["Bilateral hilar nodes, asteroid bodies", ["sarcoidosis", "sarcoid"], "102, 103"], ["Asbestos tumor of the pleura", ["mesothelioma", "malignant mesothelioma"], "210"], ["Coin lesion made of cartilage", ["hamartoma", "pulmonary hamartoma"], "176"], ["Pneumoconiosis with rheumatoid arthritis", ["caplan syndrome", "caplan"], "90"], ["Anti-collagen IV antibodies", ["goodpasture syndrome", "goodpasture", "goodpastures"], "131"]]
    }
  ],
  match: [
    ["Centriacinar emphysema", "Smokers, upper lobes"], ["Panacinar emphysema", "α1-antitrypsin deficiency"], ["Chronic bronchitis", "High Reid index"], ["Asthma", "Curschmann spirals"], ["Bronchiectasis", "Permanently wide bronchi full of pus"], ["ARDS", "Hyaline membranes"],
    ["Silicosis", "Eggshell calcification"], ["Asbestosis", "Beaded golden rods, pleural plaques"], ["Sarcoidosis", "Schaumann and asteroid bodies"], ["Idiopathic pulmonary fibrosis", "Fibroblastic foci and honeycombing"], ["Alveolar proteinosis", "Antibodies against GM-CSF"], ["Organizing pneumonia", "Mason bodies"],
    ["Pneumococcus", "Lobar pneumonia"], ["Staphylococcus aureus", "Pneumonia after influenza"], ["Mycoplasma", "Atypical pneumonia in young people"], ["Mucor", "Hyphae without septa, right angles"], ["Cytomegalovirus", "Owl's eye nucleus"], ["Histoplasma", "Tiny yeast from bat droppings"]
  ],
  exam: [
    {
      q: "Compare centriacinar and panacinar emphysema and explain how the alveolar walls are destroyed.", m: 6, s: "49 to 56",
      p: [["Centriacinar: central part of the acinus (respiratory bronchioles)", 1], ["Centriacinar: smoking, upper lobes", 1], ["Panacinar: whole acinus", 1], ["Panacinar: α1-antitrypsin deficiency, lower zones", 1], ["Inflammatory cells release elastase and oxidants", 1], ["Too little antielastase (α1-antitrypsin), so the walls are digested", 1]]
    },
    {
      q: "Explain the pathogenesis of atopic asthma and name three microscopic findings.", m: 7, s: "64 to 69",
      p: [["TH2 response to an allergen", 1], ["IL-4: IgE that arms mast cells", 1], ["IL-5: eosinophils, IL-13: mucus", 1], ["Early phase: bronchoconstriction and mucus. Late phase: inflammation with eosinophils", 1], ["Curschmann spirals or mucus plugs", 1], ["Charcot-Leyden crystals or many eosinophils", 1], ["Remodeling: thick wall, more smooth muscle, large glands, fibrosis under the basement membrane", 1]]
    },
    {
      q: "What is ARDS? Give two causes, the mechanism and the changes in the acute and organizing stage.", m: 7, s: "36 to 40",
      p: [["Acute respiratory failure with hypoxemia that oxygen doesn't correct and bilateral infiltrates", 1], ["No primary left heart failure", 1], ["Causes, any two: sepsis, lung infection, aspiration, trauma, pancreatitis, transfusion", 1], ["Endothelial and epithelial injury with leaky capillaries", 1], ["Neutrophils (IL-8) and loss of surfactant", 1], ["Acute: edema and hyaline membranes", 1], ["Organizing: type II pneumocytes multiply, fibrosis", 1]]
    },
    {
      q: "Compare silicosis and asbestosis: exposure, site, typical findings and complications.", m: 8, s: "90 to 97",
      p: [["Silicosis: sandblasting, stone work or mining", 1], ["Upper zones", 1], ["Concentric hyalinized collagen nodules, eggshell calcification", 1], ["Tuberculosis or progressive massive fibrosis", 1], ["Asbestosis: insulation, shipyards or mining", 1], ["Lower lobes, subpleural", 1], ["Asbestos bodies and pleural plaques", 1], ["Lung carcinoma and mesothelioma", 1]]
    },
    {
      q: "Compare primary and secondary tuberculosis.", m: 6, s: "157 to 165",
      p: [["Primary: person never exposed before", 1], ["Primary: near the pleura, lower upper lobe or upper lower lobe", 1], ["Primary: Ghon complex (lung focus plus lymph node)", 1], ["Secondary: reactivation in a sensitized host", 1], ["Secondary: apex of the upper lobes", 1], ["Secondary: caseation with cavities, can spread (miliary)", 1]]
    },
    {
      q: "Compare squamous cell carcinoma, adenocarcinoma and small cell carcinoma of the lung.", m: 9, s: "177 to 197",
      p: [["Squamous: central, smokers", 1], ["Squamous: keratin pearls or intercellular bridges", 1], ["Squamous: hypercalcemia through PTH-related peptide", 1], ["Adenocarcinoma: peripheral, most common, also in women and nonsmokers", 1], ["Adenocarcinoma: glands, mucin or TTF1", 1], ["Adenocarcinoma: EGFR, ALK or KRAS changes, some with targeted therapy", 1], ["Small cell: central, strongly linked to smoking, early spread", 1], ["Small cell: scant cytoplasm, molding, neuroendocrine markers", 1], ["Small cell: ACTH or ADH production, chemotherapy instead of surgery", 1]]
    },
    {
      q: "Name the stages of lobar pneumonia with their microscopic picture, and three complications.", m: 7, s: "141 to 144",
      p: [["Congestion: full capillaries, fluid, many bacteria", 1], ["Red hepatization: red cells, neutrophils and fibrin", 1], ["Gray hepatization: red cells broken down, fibrin and pus remain", 1], ["Resolution: exudate is digested", 1], ["Abscess", 1], ["Empyema", 1], ["Bacteremic spread (meningitis, arthritis, endocarditis) or organization to scar", 1]]
    },
    {
      q: "A patient coughs blood and has rapidly progressive kidney failure. Name two diseases you must separate and how.", m: 4, s: "131 to 134",
      p: [["Goodpasture syndrome: antibodies against collagen IV", 1], ["Linear IgG along the basement membrane", 1], ["Granulomatosis with polyangiitis: PR3-ANCA", 1], ["Necrotizing granulomas and vasculitis, sinus or nose disease", 1]]
    }
  ]
};
