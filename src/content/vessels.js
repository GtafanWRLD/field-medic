// Pathology 1: Disorders of blood vessels. Everything here comes from the 200 lecture slides.
module.exports = {
  id: "vessels",
  notes: [
    {
      h: "The big picture", s: "2, 3", b: `
<p>Vessels make people sick in two ways.</p>
<div class="two">
<div><h4>1. The lumen gets narrow or blocked</h4><ul><li>Slowly: atherosclerosis</li><li>Suddenly: thrombosis or embolism</li></ul></div>
<div><h4>2. The wall gets weak</h4><ul><li>It dilates: aneurysm</li><li>It splits: dissection</li><li>It ruptures: bleeding</li></ul></div>
</div>
<p class="key">For every disease in this lecture, ask: which vessel size, what does the wall look like, and does it block or burst?</p>`
    },
    {
      h: "Normal vessels", s: "4 to 14", b: `
<p>Three layers: <b>intima</b> (endothelium), <b>media</b> (smooth muscle and elastic fibers) and <b>adventitia</b> (connective tissue, nerves and the <b>vasa vasorum</b> that feed the outer wall).</p>
<div class="tbl"><table>
<thead><tr><th>Vessel</th><th>Special feature</th><th>Job</th></tr></thead>
<tbody>
<tr><td>Elastic artery (aorta and big branches)</td><td>Media rich in elastic fibers</td><td>Recoil</td></tr>
<tr><td>Muscular artery (coronary, renal)</td><td>Media rich in smooth muscle</td><td>Distributes flow</td></tr>
<tr><td>Arteriole (20 to 100 µm)</td><td>Small change in width, big change in resistance</td><td><b>Resistance and pressure</b></td></tr>
<tr><td>Capillary</td><td>No media, slow flow</td><td>Exchange</td></tr>
<tr><td>Postcapillary venule</td><td></td><td>Main place where fluid leaks and <b>leukocytes leave</b> in inflammation</td></tr>
<tr><td>Vein</td><td>Thin wall, large lumen, valves</td><td>Holds about two thirds of the blood</td></tr>
<tr><td>Lymphatic</td><td>Thin endothelium</td><td>Returns fluid. Can spread microbes and tumor cells</td></tr>
</tbody></table></div>
<p>Typical targets: atherosclerosis hits elastic and muscular arteries, hypertension hits small arteries and arterioles, vasculitis depends on the vessel size.</p>`
    },
    {
      h: "Congenital anomalies", s: "15, 16", b: `
<div class="tbl"><table>
<thead><tr><th>Anomaly</th><th>What it is</th><th>What it causes</th></tr></thead>
<tbody>
<tr><td>Berry aneurysm</td><td>At branch points of cerebral arteries</td><td>Rupture: <b>subarachnoid hemorrhage</b></td></tr>
<tr><td>Arteriovenous fistula</td><td>Direct shunt from artery to vein</td><td>Large shunt: <b>high-output heart failure</b></td></tr>
<tr><td>Fibromuscular dysplasia</td><td>"String of beads", e.g. renal artery</td><td>Renal stenosis: <b>hypertension</b></td></tr>
<tr><td>Anomalous coronary origin</td><td>Coronary runs between aorta and pulmonary trunk</td><td>Compression: ischemia or sudden death</td></tr>
</tbody></table></div>`
    },
    {
      h: "How the wall reacts to injury", s: "17 to 23", b: `
<p>Normal endothelium stops clotting and sticking. <b>Activated</b> endothelium does the opposite: more adhesion molecules, more procoagulants, more cytokines, less NO.</p>
<ul>
<li>Triggers: disturbed flow, cytokines, AGEs, microbes, hypoxia, acidosis, cigarette smoke.</li>
<li>Against clots: prostacyclin, thrombomodulin, heparin-like molecules, plasminogen activator.</li>
<li>For clots: von Willebrand factor, tissue factor, plasminogen activator inhibitor.</li>
</ul>
<p class="key">Intimal thickening is the stereotyped answer to any injury: endothelial damage, then smooth muscle cells move into the intima, multiply and make matrix (neointima).</p>
<p>Smooth muscle cells change from the <b>contractile</b> to the <b>synthetic</b> type. The same process causes in-stent restenosis, graft stenosis and transplant vasculopathy.</p>`
    },
    {
      h: "Hypertension: causes", s: "25 to 36", b: `
<p>90 to 95% is <b>essential</b>: many genes plus salt, obesity, stress, smoking and inactivity. The kidney excretes too little sodium, volume and output rise, then resistance. Pressure natriuresis resets at a higher pressure.</p>
<p>5 to 10% is <b>secondary</b>:</p>
<div class="tbl"><table>
<thead><tr><th>Cause</th><th>Mechanism</th><th>Renin</th></tr></thead>
<tbody>
<tr><td>Renal artery stenosis</td><td>Less renal flow, more renin, ANG II and aldosterone</td><td><b>High</b></td></tr>
<tr><td>Primary aldosteronism</td><td>Bilateral adrenal hyperplasia or adenoma makes aldosterone by itself</td><td>Low</td></tr>
<tr><td>Liddle syndrome</td><td>Overactive ENaC takes up sodium without aldosterone</td><td>Low, and aldosterone low</td></tr>
</tbody></table></div>
<p>Others: kidney disease, Cushing syndrome, pheochromocytoma, thyrotoxicosis, preeclampsia, coarctation of the aorta, sleep apnea, raised intracranial pressure.</p>`
    },
    {
      h: "Hypertension: what it does to vessels", s: "27, 37 to 41", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Hyaline arteriolosclerosis</th><th>Hyperplastic arteriolosclerosis</th></tr></thead>
<tbody>
<tr><td>Setting</td><td>Benign hypertension, also older people and <b>diabetes</b></td><td><b>Severe</b> hypertension</td></tr>
<tr><td>Look</td><td>Homogeneous pink wall</td><td>Concentric <b>onion-skin</b> layers</td></tr>
<tr><td>Why</td><td>Plasma leaks in, smooth muscle makes matrix</td><td>Smooth muscle cells and reduplicated basement membrane</td></tr>
<tr><td>Kidney</td><td>Nephrosclerosis</td><td>Malignant form: fibrinoid necrosis, <b>flea-bitten</b> kidney</td></tr>
</tbody></table></div>
<p>Large arteries: faster atherosclerosis, aortic dissection, bleeding in the brain.</p>
<p><b>Malignant hypertension</b>: very high pressure with acute damage. Renal failure, retinal hemorrhages and exudates, sometimes papilledema.</p>`
    },
    {
      h: "Four kinds of arteriosclerosis", s: "43, 44", b: `
<p>Arteriosclerosis means a thick wall that has lost its elasticity.</p>
<ol>
<li><b>Arteriolosclerosis</b>: small arteries and arterioles, hyaline or hyperplastic.</li>
<li><b>Mönckeberg medial sclerosis</b>: calcium in the media, usually <b>no narrowing</b>.</li>
<li><b>Fibromuscular intimal hyperplasia</b>: healing after injury, e.g. in stents and transplants.</li>
<li><b>Atherosclerosis</b>: fibrofatty plaques in the intima. The most common and most important.</li>
</ol>`
    },
    {
      h: "Atherosclerosis: risk factors", s: "45 to 52", b: `
<div class="two">
<div><h4>Can't be changed</h4><ul><li>Genes and family history</li><li>Age</li><li>Male sex. The risk in women rises after menopause</li></ul></div>
<div><h4>Can be changed</h4><ul><li>High blood lipids (LDL)</li><li>Hypertension</li><li>Smoking</li><li>Diabetes</li><li>Inflammation</li></ul></div>
</div>
<p>Risk factors together do more harm than their sum. Others: <b>CRP</b> as a marker, high homocysteine, metabolic syndrome, <b>lipoprotein(a)</b>, clotting problems, inactivity.</p>
<p>Raising HDL alone doesn't lower events. Estrogen after menopause doesn't prevent heart disease.</p>`
    },
    {
      h: "Atherosclerosis: how a plaque forms", s: "53 to 64", b: `
<p class="key">Response-to-injury: atherosclerosis is chronic inflammation and repair after endothelial damage.</p>
<ol>
<li><b>Endothelial dysfunction</b>: leaky, sticky. Main drivers: disturbed flow, high cholesterol, inflammation.</li>
<li><b>LDL</b> enters the intima and gets oxidized.</li>
<li><b>Monocytes</b> follow, become macrophages and eat modified LDL through <b>scavenger receptors</b>: foam cells.</li>
<li>Cholesterol crystals switch on the <b>inflammasome</b>: IL-1. T cells add IFN-γ.</li>
<li><b>Smooth muscle cells</b> come in from the media (above all through <b>PDGF</b>), multiply and make collagen: the fibrous cap.</li>
<li>Cells die: necrotic core. Later calcium.</li>
</ol>
<p>Plaques like branch points, ostia and the back of the abdominal aorta, where flow is disturbed. Laminar flow protects through <b>KLF2</b>.</p>`
    },
    {
      h: "Atherosclerosis: what you see", s: "65 to 82", b: `
<h4>Fatty streak</h4>
<p>Flat yellow streaks of foam cells. They start in childhood, almost every adolescent has them, and they don't block flow. They don't always become plaques.</p>
<h4>Plaque</h4>
<ul>
<li>Raised, yellow-tan, 0.3 to 1.5 cm, patchy and <b>eccentric</b>.</li>
<li><b>Fibrous cap</b>: smooth muscle cells and dense collagen.</li>
<li><b>Shoulder</b>: macrophages, T cells and smooth muscle cells.</li>
<li><b>Necrotic core</b>: lipid, debris, foam cells. <b>Cholesterol clefts</b> are the empty spaces left after processing.</li>
<li>Small new vessels at the edge, thin media below.</li>
</ul>
<p>Most common sites in order: <b>abdominal aorta and iliac arteries, coronary, popliteal, internal carotid, circle of Willis</b>.</p>`
    },
    {
      h: "Plaque trouble", s: "76, 83 to 92", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Stable plaque</th><th>Vulnerable plaque</th></tr></thead>
<tbody>
<tr><td>Cap</td><td>Thick, much collagen</td><td><b>Thin</b></td></tr>
<tr><td>Core</td><td>Small</td><td>Large, lipid rich</td></tr>
<tr><td>Inflammation</td><td>Little</td><td>Strong</td></tr>
<tr><td>Result</td><td>Slow narrowing, chronic ischemia</td><td>Rupture, thrombosis, embolism</td></tr>
</tbody></table></div>
<ul>
<li>The cap weakens when smooth muscle cells die and <b>MMPs</b> break down collagen.</li>
<li>Many plaques that rupture were only mildly to moderately narrow before and caused no symptoms.</li>
<li>Triggers: adrenaline, pressure peaks, vasoconstriction. Infarctions peak between 6 a.m. and noon.</li>
<li><b>Acute plaque change</b>: rupture, erosion or bleeding into the plaque.</li>
<li>Results: infarction of heart or brain, aortic aneurysm, gangrene of the leg.</li>
</ul>
<p>Statins calm inflammation and make plaques more stable.</p>`
    },
    {
      h: "Aneurysms", s: "94 to 105", b: `
<div class="tbl"><table>
<thead><tr><th>Type</th><th>Wall</th></tr></thead>
<tbody>
<tr><td>True aneurysm</td><td>All layers intact but thin</td></tr>
<tr><td>Pseudoaneurysm</td><td>Hole in the wall with a contained hematoma outside</td></tr>
<tr><td>Dissection</td><td>Blood between the layers of the media</td></tr>
</tbody></table></div>
<p><b>Saccular</b>: a round pouch on one side. <b>Fusiform</b>: dilated all the way round.</p>
<h4>Why the wall gets weak</h4>
<ul>
<li>Atherosclerosis: mostly <b>abdominal aorta</b>. Hypertension: <b>ascending aorta</b>.</li>
<li>Inflammation: more MMPs, fewer TIMPs.</li>
<li>Vascular Ehlers-Danlos: collagen type III. <b>Marfan</b>: fibrillin and TGF-β. <b>Loeys-Dietz</b>: TGF-β signaling, ruptures even when small.</li>
<li>Tertiary syphilis: closes the vasa vasorum. Infected ("mycotic") aneurysms.</li>
</ul>
<h4>Abdominal aortic aneurysm</h4>
<p>Male smoker over 50. Below the renal arteries, 3 cm or more, often with thrombus. Usually silent or a <b>pulsating mass</b>. Bigger means more likely to rupture.</p>
<h4>Thoracic aneurysm</h4>
<p>Presses on neighbors: hoarseness, trouble swallowing, breathing problems, chest pain.</p>`
    },
    {
      h: "Aortic dissection", s: "106 to 112", b: `
<p>A tear in the intima lets blood into the media, and blood pressure pushes it along. Typical: a man of <b>40 to 60 with long-standing hypertension</b>, or a younger person with Marfan syndrome.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Stanford A</th><th>Stanford B</th></tr></thead>
<tbody>
<tr><td>Where</td><td>Ascending aorta involved (DeBakey I, II)</td><td>Ascending aorta spared, starts after the left subclavian (DeBakey III)</td></tr>
<tr><td>Danger</td><td>More common and more dangerous</td><td>Lower</td></tr>
<tr><td>Treatment</td><td><b>Emergency surgery</b></td><td>Usually pressure control and monitoring if uncomplicated</td></tr>
</tbody></table></div>
<p class="key">Sudden, severe chest pain that goes through to the back between the shoulder blades and may move down.</p>
<p>Leading cause of death: <b>rupture</b> with bleeding or tamponade. It can also cause aortic regurgitation and block branches (heart, brain, kidney, gut, spinal cord).</p>`
    },
    {
      h: "Vasculitis: how to sort it", s: "114 to 119, 143, 144, 155 to 160", b: `
<p>Vasculitis is inflammation of the vessel wall, either from direct <b>infection</b> (Pseudomonas, Aspergillus, Mucor) or, more often, from the <b>immune system</b>.</p>
<p>Immune mechanisms: immune complexes, ANCA, antibodies against endothelium, autoreactive T cells.</p>
<div class="tbl"><table>
<thead><tr><th>Size</th><th>Diseases</th></tr></thead>
<tbody>
<tr><td>Large</td><td>Giant cell arteritis, Takayasu arteritis</td></tr>
<tr><td>Medium</td><td>Polyarteritis nodosa, Kawasaki disease, Buerger disease</td></tr>
<tr><td>Small, ANCA, few deposits (pauci-immune)</td><td>Microscopic polyangiitis, GPA, EGPA</td></tr>
<tr><td>Small, immune deposits</td><td>Anti-GBM, cryoglobulinemic, IgA vasculitis, SLE, rheumatoid arthritis</td></tr>
</tbody></table></div>
<p class="key">PR3-ANCA (c-ANCA) goes with GPA. MPO-ANCA (p-ANCA) goes with microscopic polyangiitis and EGPA.</p>
<p>Anti-GBM antibodies bind the basement membrane directly, so the deposits are <b>linear</b>.</p>`
    },
    {
      h: "Large-vessel vasculitis", s: "120 to 130", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Giant cell (temporal) arteritis</th><th>Takayasu arteritis</th></tr></thead>
<tbody>
<tr><td>Age</td><td><b>Over 50</b></td><td><b>Under 50</b></td></tr>
<tr><td>Where</td><td>Cranial arteries, also the aorta</td><td>Aortic arch and its branches</td></tr>
<tr><td>Signs</td><td>New headache, tender temple, <b>sudden blindness</b></td><td><b>Weak pulses</b> in the arms, low arm pressure, visual problems</td></tr>
<tr><td>Histology</td><td>Granulomas at the internal elastic lamina, giant cells in about 75%</td><td>Looks the same, later scars in all layers</td></tr>
<tr><td>Others</td><td>Skip lesions: biopsy longer than 1 cm. A negative biopsy doesn't rule it out</td><td>Pulmonary arteries in about 50%. Renal stenosis: hypertension</td></tr>
</tbody></table></div>
<p class="key">Suspected giant cell arteritis: give corticosteroids promptly to save the eyes.</p>`
    },
    {
      h: "Medium-vessel vasculitis", s: "131 to 141", b: `
<h4>Polyarteritis nodosa (PAN)</h4>
<ul>
<li>Renal and visceral arteries. <b>Spares the lungs</b> and glomeruli. <b>No ANCA</b>. Some cases with <b>hepatitis B</b>.</li>
<li>Transmural necrosis with fibrinoid. <b>Old and new lesions side by side</b>.</li>
<li>Hypertension, belly pain and bloody stools, muscle pain, motor neuropathy. Often fatal without treatment.</li>
</ul>
<h4>Kawasaki disease</h4>
<ul>
<li>Fever in a child <b>under 5</b>: red eyes, red mouth, swollen neck nodes, swollen hands and feet that later peel.</li>
<li>Danger: <b>coronary aneurysms</b>, thrombosis, infarction. About 20% without treatment.</li>
<li><b>IV immunoglobulin plus aspirin</b>.</li>
</ul>
<h4>Buerger disease (thromboangiitis obliterans)</h4>
<ul>
<li>Young men who <b>smoke heavily</b>. Tibial and radial arteries, with veins and nerves.</li>
<li>Thrombus with <b>microabscesses</b>. Raynaud, instep pain, pain at rest, ulcers, gangrene.</li>
<li>Stopping smoking early prevents new attacks.</li>
</ul>`
    },
    {
      h: "Small-vessel vasculitis and Behçet", s: "142 to 154", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Microscopic polyangiitis</th><th>GPA (Wegener)</th><th>EGPA (Churg-Strauss)</th></tr></thead>
<tbody>
<tr><td>ANCA</td><td>MPO</td><td>PR3</td><td>MPO in some</td></tr>
<tr><td>Granulomas</td><td><b>None</b></td><td>Yes, necrotizing</td><td>Yes, with eosinophils</td></tr>
<tr><td>Clue</td><td>Kidneys (about 90%) and lung capillaries</td><td><b>Sinuses, lungs, kidneys</b>. Lung nodules that cavitate</td><td><b>Asthma</b>, allergic rhinitis, eosinophilia, heart damage</td></tr>
</tbody></table></div>
<p>Microscopic polyangiitis: lesions are all the <b>same age</b>, unlike PAN.</p>
<h4>Behçet disease</h4>
<p>Arteries <b>and veins</b>. Repeated <b>mouth ulcers, genital ulcers and eye inflammation</b>. Starts around 30, worse in men, Th17 driven. Venous thrombosis, aneurysms, brainstem. The diagnosis is clinical, because no single sign proves it.</p>`
    },
    {
      h: "Raynaud and coronary spasm", s: "162 to 165", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Primary Raynaud</th><th>Secondary Raynaud</th></tr></thead>
<tbody>
<tr><td>Who</td><td>Young women</td><td>Systemic sclerosis, SLE, Buerger, atherosclerosis</td></tr>
<tr><td>Pattern</td><td>Both sides alike, doesn't progress</td><td>Often one-sided, gets worse</td></tr>
<tr><td>Vessels</td><td>Normal at first</td><td>Diseased</td></tr>
</tbody></table></div>
<p>Cold or stress makes fingers turn <b>white, then blue, then red</b>.</p>
<p><b>Coronary spasm</b>: catecholamines, pheochromocytoma, cocaine, phenylephrine or strong emotion. If it lasts, infarction or sudden death ("cardiac Raynaud").</p>`
    },
    {
      h: "Veins and lymphatics", s: "167 to 174", b: `
<ul>
<li><b>Varicose veins</b>: high pressure, dilation, weak valves, stasis. Dermatitis and ulcers. They rarely cause pulmonary embolism.</li>
<li><b>Esophageal varices</b>: portal hypertension. Rupture causes massive bleeding. Also caput medusae and rectal varices.</li>
<li><b>Deep vein thrombosis</b>: stasis and hypercoagulability. Can be silent. Main danger: <b>pulmonary embolism</b>.</li>
<li><b>Trousseau syndrome</b>: thrombophlebitis that moves around, a sign of cancer, mostly adenocarcinoma.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th></th><th>Superior vena cava blocked</th><th>Inferior vena cava blocked</th></tr></thead>
<tbody>
<tr><td>Tumors</td><td>Lung cancer, lymphoma</td><td>Renal cell and hepatocellular carcinoma</td></tr>
<tr><td>Signs</td><td>Swollen head, neck and arms, cyanosis, breathing trouble</td><td>Leg edema, dilated belly veins, protein in urine if the renal veins are involved</td></tr>
</tbody></table></div>
<ul>
<li><b>Lymphangitis</b>: red painful streaks, mostly group A streptococci. Can lead to sepsis.</li>
<li><b>Lymphedema</b>: primary (Milroy disease) or after tumors, surgery, radiation, filariasis. Orange-peel skin.</li>
</ul>`
    },
    {
      h: "Benign vascular tumors and look-alikes", s: "176 to 186", b: `
<div class="tbl"><table>
<thead><tr><th>Lesion</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Port-wine stain</td><td>GNAQ mutation. With seizures: <b>Sturge-Weber</b></td></tr>
<tr><td>Spider telangiectasia</td><td>Pregnancy, <b>cirrhosis</b>. Turns pale with pressure</td></tr>
<tr><td>Hereditary hemorrhagic telangiectasia</td><td>Autosomal dominant, TGF-β. <b>Nosebleeds</b>, gut bleeding</td></tr>
<tr><td>Infantile hemangioma</td><td>Grows fast, then shrinks</td></tr>
<tr><td>Cavernous hemangioma</td><td>Large deep spaces, doesn't shrink</td></tr>
<tr><td>Pyogenic granuloma</td><td>Red, on a stalk, bleeds easily. On the gums in pregnancy</td></tr>
<tr><td>Cystic hygroma</td><td>Neck of a child, <b>Turner syndrome</b></td></tr>
<tr><td>Glomus tumor</td><td>Under a fingernail, <b>very painful</b>. From smooth muscle cells. Removal cures it</td></tr>
<tr><td>Bacillary angiomatosis</td><td>AIDS. <b>Bartonella henselae</b> (cats), <b>quintana</b> (body lice). Antibiotics cure it</td></tr>
</tbody></table></div>`
    },
    {
      h: "Kaposi sarcoma, hemangioendothelioma, angiosarcoma", s: "187 to 197", b: `
<h4>Kaposi sarcoma (borderline)</h4>
<p>Caused by <b>HHV8</b> when T-cell immunity is weak. Stages: patch, plaque, nodule. Spindle cells with slit-like spaces and red cells.</p>
<ul>
<li><b>Classic</b>: older men from the Mediterranean, Middle East or Eastern Europe, on the legs, slow.</li>
<li><b>Endemic</b>: Africa, HIV negative, often in lymph nodes.</li>
<li><b>Transplant</b>: can shrink when immunosuppression is reduced.</li>
<li><b>AIDS</b>: AIDS-defining, spreads early. Antiretroviral therapy is central.</li>
</ul>
<h4>Epithelioid hemangioendothelioma (borderline)</h4>
<p>Adults, around medium and large veins. About 25% die within 5 years.</p>
<h4>Angiosarcoma (malignant)</h4>
<ul>
<li>Skin, soft tissue, breast, liver in older adults. CD31 and von Willebrand factor positive.</li>
<li>Risks: radiation, chronic <b>lymphedema</b> (Stewart-Treves after mastectomy). Liver: <b>arsenic, Thorotrast, vinyl chloride</b>.</li>
<li>5-year survival about 10 to 30%.</li>
</ul>`
    },
    {
      h: "Stents and grafts", s: "198, 199", b: `
<ul>
<li>Early failure: <b>thrombosis</b>. Antiplatelet drugs are essential.</li>
<li>Late failure: <b>in-stent restenosis</b> from smooth muscle cells and matrix.</li>
<li>Drug-eluting stents slow the smooth muscle cells, but the endothelium also heals later, so clots remain a risk.</li>
<li>Large synthetic grafts work well in the aorta. Small ones clot early.</li>
<li>Bypass: saphenous vein or <b>internal mammary artery</b>, which stays open longer.</li>
</ul>`
    }
  ],
  cards: [
    ["Two main ways vessels cause disease", "Narrowing or blocking the lumen, and weakening of the wall.", "3"],
    ["Main resistance vessels", "Arterioles.", "6"],
    ["Where do leukocytes mostly leave in inflammation?", "Postcapillary venules.", "11"],
    ["Berry aneurysm rupture causes", "Subarachnoid hemorrhage.", "16"],
    ["String of beads in the renal artery", "Fibromuscular dysplasia. It can cause hypertension.", "16"],
    ["Large arteriovenous fistula: complication", "High-output heart failure.", "16"],
    ["Stereotyped response of a vessel to injury", "Intimal thickening by smooth muscle cells and matrix.", "22"],
    ["Share of hypertension that is essential", "90 to 95%.", "25"],
    ["Liddle syndrome: renin and aldosterone", "Both low. ENaC is overactive.", "33, 34"],
    ["Hyaline arteriolosclerosis: typical settings", "Benign hypertension, old age, diabetes.", "39"],
    ["Onion-skin arterioles", "Hyperplastic arteriolosclerosis in severe hypertension.", "40"],
    ["Flea-bitten kidney", "Malignant hypertension with fibrinoid necrosis of arterioles.", "40"],
    ["Mönckeberg medial sclerosis", "Calcium in the media, usually without narrowing.", "43"],
    ["Four major modifiable risk factors of atherosclerosis", "Hyperlipidemia, hypertension, smoking, diabetes.", "48"],
    ["How do macrophages take up oxidized LDL?", "Through scavenger receptors. They become foam cells.", "61"],
    ["What do cholesterol crystals activate?", "The inflammasome, which produces IL-1.", "62"],
    ["Growth factor that recruits smooth muscle cells", "Above all PDGF.", "62"],
    ["Transcription factor turned on by laminar flow", "KLF2.", "61"],
    ["Three parts of an atherosclerotic plaque", "Fibrous cap, shoulder, necrotic core.", "79"],
    ["What are cholesterol clefts?", "Empty spaces where cholesterol was washed out during processing.", "79"],
    ["Most common sites of atherosclerosis, in order", "Abdominal aorta and iliacs, coronary, popliteal, internal carotid, circle of Willis.", "66"],
    ["Vulnerable plaque", "Thin cap, large lipid core, much inflammation.", "88, 89"],
    ["Which enzymes weaken the fibrous cap?", "Matrix metalloproteinases (MMPs).", "88"],
    ["True aneurysm or pseudoaneurysm?", "True: all wall layers. Pseudo: a hole with a contained hematoma outside.", "95"],
    ["Defect in Marfan syndrome", "Fibrillin, with abnormal TGF-β activity.", "98"],
    ["Defect in vascular Ehlers-Danlos", "Type III collagen.", "98"],
    ["Typical patient with an abdominal aortic aneurysm", "Male smoker over 50.", "102"],
    ["Usual site of an abdominal aortic aneurysm", "Below the renal arteries, above the bifurcation.", "102"],
    ["Stanford A and B", "A involves the ascending aorta. B doesn't.", "110"],
    ["Leading cause of death in aortic dissection", "Rupture, with bleeding or tamponade.", "110"],
    ["Most common vasculitis in older adults", "Giant cell arteritis.", "121"],
    ["Danger of giant cell arteritis", "Sudden permanent blindness.", "121"],
    ["Pulseless disease", "Takayasu arteritis.", "127"],
    ["PAN: virus and ANCA", "Some cases go with hepatitis B. ANCA negative.", "134"],
    ["PAN: which organ is spared?", "The lungs (pulmonary circulation).", "134"],
    ["Kawasaki disease: main danger", "Coronary artery aneurysms.", "138"],
    ["Kawasaki disease: treatment", "IV immunoglobulin and aspirin.", "140"],
    ["Buerger disease: typical patient", "Young man who smokes heavily.", "132"],
    ["PR3-ANCA", "Granulomatosis with polyangiitis.", "144"],
    ["MPO-ANCA", "Microscopic polyangiitis and eosinophilic GPA.", "144"],
    ["GPA: three sites", "Upper airways, lungs, kidneys.", "147, 151"],
    ["Vasculitis with asthma and eosinophilia", "Eosinophilic granulomatosis with polyangiitis (Churg-Strauss).", "152"],
    ["Behçet disease: three hallmarks", "Oral ulcers, genital ulcers, eye inflammation.", "154"],
    ["Trousseau syndrome", "Migratory thrombophlebitis in cancer, mostly adenocarcinoma.", "170"],
    ["Tumors behind superior vena cava syndrome", "Lung cancer and lymphoma.", "171"],
    ["Red painful streaks up the arm", "Lymphangitis, mostly from group A streptococci.", "173"],
    ["Cystic hygroma goes with", "Turner syndrome.", "184"],
    ["Painful tumor under the nail", "Glomus tumor, from modified smooth muscle cells.", "185"],
    ["Two causes of bacillary angiomatosis", "Bartonella henselae (cats) and Bartonella quintana (body lice).", "186"],
    ["Virus behind Kaposi sarcoma", "HHV8 (KSHV).", "188"],
    ["Three exposures linked to liver angiosarcoma", "Arsenic, Thorotrast, vinyl chloride.", "194"],
    ["Stewart-Treves syndrome", "Angiosarcoma in an arm with chronic lymphedema after mastectomy.", "194"],
    ["Stents: early and late failure", "Early thrombosis, late restenosis.", "198"]
  ],
  quiz: [
    { q: "A 25-year-old woman has high blood pressure and a renal artery that looks like a string of beads. What is it?", o: ["Fibromuscular dysplasia", "Atherosclerosis", "Takayasu arteritis", "Polyarteritis nodosa"], why: "The stenosis reduces renal flow and raises renin.", s: "16, 33" },
    { q: "Which change fits long-standing diabetes and benign hypertension?", o: ["Hyaline arteriolosclerosis", "Hyperplastic arteriolosclerosis", "Mönckeberg sclerosis", "Fibrinoid necrosis"], why: "Onion-skin walls and fibrinoid necrosis belong to severe or malignant hypertension.", s: "39, 40" },
    { q: "Low renin, low aldosterone and high blood pressure in a young patient suggest:", o: ["Liddle syndrome", "Renal artery stenosis", "Primary aldosteronism", "Pheochromocytoma"], why: "ENaC is overactive, so sodium is reabsorbed without aldosterone.", s: "33, 34" },
    { q: "Which cells become foam cells early in atherosclerosis?", o: ["Macrophages", "Neutrophils", "Platelets", "Mast cells"], why: "They take up modified LDL through scavenger receptors. Smooth muscle cells can also become foam cells.", s: "61" },
    { q: "Which plaque is most likely to rupture?", o: ["Thin cap with a large lipid core", "Thick cap with a small core", "A fibrotic plaque", "A fatty streak"], why: "Inflammation and MMPs weaken the thin cap.", s: "85, 88, 89" },
    { q: "Where is atherosclerosis most common?", o: ["Abdominal aorta and iliac arteries", "Circle of Willis", "Internal carotid arteries", "Pulmonary arteries"], why: "Then come the coronary, popliteal and internal carotid arteries and the circle of Willis.", s: "66" },
    { q: "A 68-year-old male smoker has a pulsating mass in the abdomen. What is the main risk?", o: ["Rupture, higher with larger size", "Blindness", "Coronary aneurysm", "Pulmonary hypertension"], why: "This is an abdominal aortic aneurysm, usually below the renal arteries.", s: "102, 103" },
    { q: "A tall young man with Marfan syndrome has sudden chest pain going to the back. The ascending aorta is involved. What is needed?", o: ["Emergency surgery", "Only blood pressure tablets", "Antibiotics", "Temporal artery biopsy"], why: "This is Stanford type A dissection.", s: "106, 110" },
    { q: "What separates a pseudoaneurysm from a true aneurysm?", o: ["The wall has a defect with a hematoma outside", "It includes all wall layers", "It is always fusiform", "It never ruptures"], why: "All types of aneurysm can rupture.", s: "95" },
    { q: "A 72-year-old has a new headache, a tender temple and brief double vision. What do you do?", o: ["Start corticosteroids promptly and arrange a biopsy", "Wait for the biopsy result for a month", "Give IV immunoglobulin and aspirin", "Advise to stop smoking only"], why: "Giant cell arteritis can cause permanent blindness. A negative biopsy doesn't rule it out.", s: "121, 123, 125" },
    { q: "A 30-year-old woman has weak pulses in both arms and low arm blood pressure. Which disease fits?", o: ["Takayasu arteritis", "Giant cell arteritis", "Buerger disease", "Kawasaki disease"], why: "It affects the aortic arch and its branches in people under 50.", s: "127, 129" },
    { q: "Which vasculitis shows lesions of different ages in the same vessel and spares the lungs?", o: ["Polyarteritis nodosa", "Microscopic polyangiitis", "Granulomatosis with polyangiitis", "Kawasaki disease"], why: "In microscopic polyangiitis the lesions are all of a similar age.", s: "134, 135, 145" },
    { q: "A patient has sinusitis, coughs blood and has blood in the urine. Which antibody do you expect?", o: ["PR3-ANCA", "MPO-ANCA only", "Anti-GBM", "Hepatitis B surface antibody"], why: "The triad of upper airways, lungs and kidneys points to GPA. PR3-ANCA is present in about 95%.", s: "147, 148, 156" },
    { q: "Which small-vessel vasculitis has no granulomas?", o: ["Microscopic polyangiitis", "GPA", "EGPA", "Giant cell arteritis"], why: "Giant cell arteritis is a large-vessel disease and has granulomas.", s: "121, 145" },
    { q: "A 3-year-old has fever, red eyes, a red mouth, swollen neck nodes and peeling hands. Which organ needs checking first?", o: ["Heart (coronary arteries)", "Kidneys", "Liver", "Brain"], why: "This is Kawasaki disease. IV immunoglobulin and aspirin reduce coronary complications.", s: "138, 140" },
    { q: "A 32-year-old heavy smoker has pain in the foot at rest and ulcers on the toes. Biopsy shows a thrombus with microabscesses. What is it?", o: ["Buerger disease", "Polyarteritis nodosa", "Raynaud disease", "Behçet disease"], why: "It also involves nearby veins and nerves. Stopping smoking is key.", s: "132" },
    { q: "Which triad fits Behçet disease?", o: ["Oral ulcers, genital ulcers, uveitis", "Asthma, eosinophilia, neuropathy", "Sinusitis, hemoptysis, nephritis", "Headache, jaw pain, blindness"], why: "It affects arteries and veins.", s: "154" },
    { q: "Fingers turn white, blue and red in the cold, on both sides, in a healthy young woman. What is most likely?", o: ["Primary Raynaud phenomenon", "Systemic sclerosis for sure", "Buerger disease", "Arterial embolism"], why: "Secondary Raynaud is often asymmetric, progressive and more severe. New symptoms still need a check.", s: "163" },
    { q: "Swelling of the face, neck and arms with dilated veins. Which tumor is a typical cause?", o: ["Lung cancer", "Renal cell carcinoma", "Hepatocellular carcinoma", "Glomus tumor"], why: "This is superior vena cava syndrome. Kidney and liver cancers block the inferior vena cava.", s: "171" },
    { q: "Which tumor grows under the fingernail, hurts badly and is cured by removal?", o: ["Glomus tumor", "Pyogenic granuloma", "Kaposi sarcoma", "Angiosarcoma"], why: "It comes from modified smooth muscle cells of glomus bodies.", s: "185" },
    { q: "Which drug group clears bacillary angiomatosis?", o: ["Antibiotics", "Antiretrovirals only", "Chemotherapy", "Corticosteroids"], why: "It is an infection with Bartonella, not a tumor.", s: "186" },
    { q: "Vinyl chloride exposure is linked to which tumor?", o: ["Angiosarcoma of the liver", "Kaposi sarcoma", "Cavernous hemangioma", "Cystic hygroma"], why: "Arsenic and Thorotrast are the other two exposures named.", s: "194" },
    { q: "Why do drug-eluting stents still need antiplatelet drugs?", o: ["The endothelium heals late, so thrombosis is still possible", "They release clotting factors", "They dissolve within a week", "They cause atherosclerosis at once"], why: "The drug reduces restenosis, but also slows endothelial healing.", s: "198" }
  ],
  drills: [
    {
      type: "sort", title: "Vessel size", how: "Which vessels does the disease mainly affect?", s: "155 to 158",
      options: ["Large", "Medium", "Small"],
      items: [["Giant cell arteritis", "Large"], ["Takayasu arteritis", "Large"], ["Polyarteritis nodosa", "Medium"], ["Kawasaki disease", "Medium"], ["Buerger disease", "Medium"], ["Microscopic polyangiitis", "Small"], ["Granulomatosis with polyangiitis", "Small"], ["Eosinophilic GPA", "Small"], ["IgA vasculitis", "Small"]]
    },
    {
      type: "order", title: "How a plaque forms", how: "Tap the steps in the right order.", s: "53 to 62",
      items: ["Endothelial dysfunction", "LDL enters the intima and is oxidized", "Monocytes enter and become foam cells", "Smooth muscle cells migrate into the intima", "Collagen forms the fibrous cap", "Necrotic core and calcification"]
    },
    {
      type: "sort", title: "Benign, borderline or malignant?", how: "How does the slide on vascular tumors classify it?", s: "176, 177",
      options: ["Benign", "Borderline", "Malignant"],
      items: [["Cavernous hemangioma", "Benign"], ["Glomus tumor", "Benign"], ["Bacillary angiomatosis", "Benign"], ["Cystic hygroma", "Benign"], ["Kaposi sarcoma", "Borderline"], ["Hemangioendothelioma", "Borderline"], ["Angiosarcoma", "Malignant"]]
    },
    {
      type: "sort", title: "Stanford A or B?", how: "Which type of dissection is it?", s: "110, 111",
      options: ["Type A", "Type B"],
      items: [["Involves the ascending aorta", "Type A"], ["DeBakey I", "Type A"], ["DeBakey II", "Type A"], ["Usually needs emergency surgery", "Type A"], ["DeBakey III", "Type B"], ["Starts after the left subclavian artery", "Type B"], ["Often treated with blood pressure control", "Type B"]]
    },
    {
      type: "type", title: "Name the disease", how: "Type the disease that fits. Small spelling slips are fine.",
      items: [["Child, fever, coronary aneurysms", ["kawasaki disease", "kawasaki"], "138"], ["Pulseless disease", ["takayasu arteritis", "takayasu"], "127"], ["Asthma, eosinophilia and vasculitis", ["eosinophilic granulomatosis with polyangiitis", "egpa", "churg-strauss", "churg strauss syndrome"], "152"], ["Oral and genital ulcers with uveitis", ["behcet disease", "behcet", "behçet disease", "behçet"], "154"], ["Fibrillin defect with aortic aneurysm", ["marfan syndrome", "marfan"], "98"], ["HHV8 tumor", ["kaposi sarcoma", "kaposi"], "188"], ["Nosebleeds, autosomal dominant telangiectasias", ["hereditary hemorrhagic telangiectasia", "hht", "rendu-osler-weber"], "179"], ["Young smoker with gangrene of the toes", ["buerger disease", "thromboangiitis obliterans", "buerger"], "132"]]
    }
  ],
  match: [
    ["Giant cell arteritis", "Sudden blindness in an older patient"], ["Polyarteritis nodosa", "Hepatitis B in some cases, lungs spared"], ["GPA", "PR3-ANCA, sinuses, lungs, kidneys"], ["Microscopic polyangiitis", "MPO-ANCA, no granulomas"], ["Buerger disease", "Heavy smoking"], ["Takayasu arteritis", "Weak arm pulses under age 50"],
    ["Fatty streak", "Foam cells, present from childhood"], ["Fibrous cap", "Smooth muscle cells and collagen"], ["Vulnerable plaque", "Thin cap and large lipid core"], ["Onion-skin arteriole", "Severe hypertension"], ["Berry aneurysm", "Subarachnoid hemorrhage"], ["Mönckeberg sclerosis", "Calcium in the media"],
    ["Bartonella henselae", "Bacillary angiomatosis from cats"], ["Vinyl chloride", "Angiosarcoma of the liver"], ["Turner syndrome", "Cystic hygroma"], ["Cirrhosis", "Spider telangiectasia"], ["Adenocarcinoma", "Trousseau syndrome"], ["Renal cell carcinoma", "Inferior vena cava syndrome"]
  ],
  exam: [
    {
      q: "Describe the pathogenesis of atherosclerosis step by step.", m: 7, s: "53 to 62",
      p: [["Endothelial injury or dysfunction from high cholesterol, disturbed flow or inflammation", 1], ["LDL accumulates in the intima and is oxidized", 1], ["Monocytes enter the intima and become macrophages", 1], ["Macrophages take up LDL and become foam cells (fatty streak)", 1], ["Smooth muscle cells migrate and proliferate, driven by PDGF", 1], ["They make collagen and form the fibrous cap", 1], ["Necrotic core and calcification develop", 1]]
    },
    {
      q: "Compare stable and vulnerable plaques, and name three clinical results of plaque rupture.", m: 6, s: "83 to 89",
      p: [["Stable: thick, collagen-rich cap", 1], ["Stable: small core and little inflammation", 1], ["Vulnerable: thin cap", 1], ["Vulnerable: large lipid core with marked inflammation", 1], ["Rupture leads to thrombosis", 1], ["Results: myocardial infarction, stroke, sudden death or distal embolism (any two)", 1]]
    },
    {
      q: "Compare hyaline and hyperplastic arteriolosclerosis.", m: 5, s: "38 to 40",
      p: [["Hyaline: benign hypertension, old age or diabetes", 1], ["Hyaline: homogeneous pink wall from leaked plasma and extra matrix", 1], ["Hyperplastic: severe hypertension", 1], ["Hyperplastic: concentric onion-skin layers", 1], ["Malignant hypertension: fibrinoid necrosis, flea-bitten kidney", 1]]
    },
    {
      q: "A 55-year-old man with hypertension has sudden tearing chest pain radiating to his back. Name the disease, its mechanism, the Stanford types and the complications.", m: 7, s: "106 to 110",
      p: [["Aortic dissection", 1], ["Intimal tear lets blood into the media", 1], ["Blood pressure drives the false lumen along the wall", 1], ["Type A: ascending aorta, emergency surgery", 1], ["Type B: ascending aorta spared, usually medical treatment", 1], ["Rupture with hemorrhage or tamponade", 1], ["Aortic regurgitation or branch-vessel ischemia", 1]]
    },
    {
      q: "Compare giant cell arteritis and Takayasu arteritis.", m: 6, s: "121 to 129",
      p: [["Giant cell: over 50 years", 1], ["Takayasu: under 50 years", 1], ["Giant cell: cranial arteries, temporal artery", 1], ["Takayasu: aortic arch and its branches", 1], ["Giant cell: headache and risk of blindness", 1], ["Takayasu: weak pulses or low pressure in the arms", 1]]
    },
    {
      q: "Compare the three ANCA-associated vasculitides: antibody, granulomas and typical clinical picture.", m: 6, s: "144 to 153",
      p: [["Microscopic polyangiitis: MPO-ANCA, no granulomas", 1], ["Kidney and lung capillary involvement", 1], ["GPA: PR3-ANCA, necrotizing granulomas", 1], ["Upper airways, lungs and kidneys", 1], ["EGPA: MPO-ANCA in a subset, eosinophil-rich granulomas", 1], ["Asthma and eosinophilia, heart involvement", 1]]
    },
    {
      q: "Name the four clinical forms of Kaposi sarcoma with one feature each, and the cause.", m: 5, s: "188, 189, 192",
      p: [["Cause: HHV8 with impaired T-cell immunity", 1], ["Classic: older men of Mediterranean, Middle Eastern or Eastern European origin, legs", 1], ["Endemic: Africa, HIV negative, lymph nodes", 1], ["Transplant-associated: can regress when immunosuppression is reduced", 1], ["AIDS-associated: early spread, antiretroviral therapy", 1]]
    },
    {
      q: "What are the main complications of vascular stents and how are they prevented?", m: 4, s: "198",
      p: [["Early: stent thrombosis", 1], ["Prevented with antiplatelet therapy", 1], ["Late: in-stent restenosis from smooth muscle cells and matrix", 1], ["Reduced by drug-eluting stents", 1]]
    }
  ]
};
