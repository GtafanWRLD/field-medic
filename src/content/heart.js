// Pathology 2: The pathology of the heart. Everything here comes from the 134 lecture slides.
module.exports = {
  id: "heart",
  notes: [
    {
      h: "How a heart gets sick", s: "2 to 7", b: `
<p>Six basic problems: the pump fails, flow is blocked, blood leaks back, blood takes a shunt, the rhythm goes wrong, or the heart or a big vessel ruptures.</p>
<p><b>Heart failure</b> means the output is too low for what the body needs.</p>
<div class="two">
<div><h4>Systolic</h4><p>The heart can't <b>contract</b> well. Ischemic heart disease, hypertension.</p></div>
<div><h4>Diastolic</h4><p>The heart can't <b>relax and fill</b>. Hypertrophy, fibrosis, amyloid, constrictive pericarditis.</p></div>
</div>
<ul>
<li>Forward failure: too little output. Backward failure: blood backs up in the veins.</li>
<li><b>High-output failure</b>: the body needs too much, as in hyperthyroidism or anemia.</li>
</ul>
<h4>How the heart compensates</h4>
<ul>
<li><b>Frank-Starling</b>: stretched fibers contract harder.</li>
<li>Neurohumoral systems raise heart rate, contractility and vascular resistance.</li>
<li>Muscle grows. <b>Pressure</b> overload: thick wall, small lumen (concentric). <b>Volume</b> overload: large lumen, normal wall thickness.</li>
</ul>`
    },
    {
      h: "Left-sided and right-sided failure", s: "8 to 12", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Left-sided</th><th>Right-sided</th></tr></thead>
<tbody>
<tr><td>Causes</td><td>Ischemic heart disease, hypertension, mitral or aortic valve disease, myocardial disease</td><td><b>Most often left-sided failure</b>. Alone: pulmonary hypertension (cor pulmonale), right valve disease, left-to-right shunts</td></tr>
<tr><td>Blood backs up into</td><td>Lungs</td><td>Systemic and portal veins</td></tr>
<tr><td>Organs</td><td>Heavy wet lungs, <b>heart failure cells</b> (macrophages that ate red cells)</td><td><b>Nutmeg liver</b>, large spleen, ascites</td></tr>
<tr><td>Signs</td><td><b>Dyspnea</b> on exertion (earliest), orthopnea, attacks of breathlessness at night, S3, fine rales</td><td>Ankle edema, sacral edema in bed, effusions, whole-body edema (anasarca)</td></tr>
<tr><td>Late</td><td>Atrial fibrillation with thrombi, prerenal azotemia, hypoxic encephalopathy</td><td>Cardiac cirrhosis</td></tr>
</tbody></table></div>`
    },
    {
      h: "Congenital heart disease: overview", s: "14 to 16", b: `
<p>Cause unknown in almost 90%. Known factors: congenital <b>rubella</b>, teratogens, maternal diabetes, genes, trisomies 13, 15, 18 and 21, Turner syndrome.</p>
<p>Most common: <b>ventricular septal defect</b> (42%), then atrial septal defect (10%), pulmonary stenosis (8%), patent ductus arteriosus (7%), tetralogy of Fallot (5%) and coarctation (5%).</p>
<div class="tbl"><table>
<thead><tr><th>Group</th><th>Examples</th><th>Cyanosis</th></tr></thead>
<tbody>
<tr><td>Left-to-right shunt</td><td>ASD, VSD, PDA</td><td><b>Late</b></td></tr>
<tr><td>Right-to-left shunt</td><td>Tetralogy of Fallot, transposition</td><td><b>Early</b></td></tr>
<tr><td>Obstruction</td><td>Coarctation, aortic or pulmonic stenosis</td><td>Depends on the lesion</td></tr>
</tbody></table></div>`
    },
    {
      h: "Shunts", s: "17 to 21", b: `
<h4>Left-to-right</h4>
<p>More blood goes to the lungs, so pulmonary hypertension develops. When the right-sided pressure gets high enough, the flow turns around and cyanosis appears: <b>Eisenmenger syndrome</b>. By then the damage is irreversible, so defects are closed early.</p>
<h4>Right-to-left</h4>
<p>Blood low in oxygen enters the arteries: early cyanosis, <b>clubbing</b>, polycythemia and paradoxical emboli.</p>
<h4>Tetralogy of Fallot</h4>
<p>The most common cyanotic heart disease. Four features:</p>
<ol><li>VSD</li><li>Obstruction of the right ventricular outflow (subpulmonic stenosis)</li><li>Aorta overrides the VSD</li><li>Right ventricular hypertrophy</li></ol>
<p>The heart is <b>boot-shaped</b>.</p>
<h4>Transposition of the great arteries</h4>
<p>Aorta from the right ventricle, pulmonary artery from the left. Two separate circulations, so the baby only survives if blood can mix: VSD (about one third), patent foramen ovale or PDA.</p>`
    },
    {
      h: "Coarctation of the aorta", s: "22 to 25", b: `
<p>Males are affected twice as often. Females with <b>Turner syndrome</b> often have it.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Infantile (preductal)</th><th>Adult (postductal)</th></tr></thead>
<tbody>
<tr><td>Ductus arteriosus</td><td><b>Open</b></td><td><b>Closed</b></td></tr>
<tr><td>Hypertrophy</td><td>Right ventricle</td><td>Left ventricle</td></tr>
<tr><td>Signs</td><td>Early in life, cyanosis of the <b>lower half</b> of the body</td><td>Often none. High pressure in the <b>arms</b></td></tr>
<tr><td>Clue</td><td></td><td>Collaterals cause <b>rib notching</b> on X-ray</td></tr>
</tbody></table></div>`
    },
    {
      h: "Ischemic heart disease and angina", s: "27 to 32", b: `
<p>In 90% of cases the cause is atherosclerosis of the coronary arteries. Less often the heart needs more oxygen, or the blood carries less.</p>
<div class="tbl"><table>
<thead><tr><th>Narrowing</th><th>Result</th></tr></thead>
<tbody>
<tr><td>Less than 70%</td><td>No symptoms</td></tr>
<tr><td>More than 70%</td><td>Critical stenosis: pain on exertion</td></tr>
<tr><td>90% or more</td><td>Unstable angina, pain at rest</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>Angina</th><th>When</th><th>Why</th></tr></thead>
<tbody>
<tr><td><b>Stable</b></td><td>On exertion, better with rest or nitroglycerin</td><td>Fixed narrowing</td></tr>
<tr><td><b>Prinzmetal</b></td><td>At rest</td><td>Coronary spasm</td></tr>
<tr><td><b>Unstable</b></td><td>More and more often, with less effort or at rest</td><td>Plaque disruption with thrombus</td></tr>
</tbody></table></div>
<p class="key">Acute coronary syndrome = unstable angina, acute myocardial infarction and sudden cardiac death.</p>
<p>Plaques that rupture easily: big lipid core, thin cap, few smooth muscle cells, many inflammatory cells.</p>`
    },
    {
      h: "Myocardial infarction: which artery?", s: "33 to 41", b: `
<p>Usual sequence: plaque breaks open, platelets stick and release thromboxane A<sub>2</sub>, ADP and serotonin, clotting starts, and the thrombus closes the artery. About 10% come from spasm or embolism.</p>
<div class="tbl"><table>
<thead><tr><th>Artery</th><th>Share</th><th>Area</th></tr></thead>
<tbody>
<tr><td><b>Left anterior descending</b></td><td>40 to 50%</td><td>Anterior left ventricle, front two thirds of the septum, apex</td></tr>
<tr><td><b>Right coronary</b></td><td>30 to 40%</td><td>Much of the right ventricle, back third of the septum</td></tr>
<tr><td><b>Left circumflex</b></td><td>15 to 20%</td><td>Lateral left ventricle</td></tr>
</tbody></table></div>
<p>A blocked left main artery is the "widow maker".</p>
<ul>
<li>ATP falls within seconds. Contraction is lost in under 2 minutes.</li>
<li><b>Irreversible after 20 to 40 minutes.</b> Full size after 3 to 6 hours.</li>
<li>Death of muscle starts <b>under the endocardium</b>, the last area to get blood.</li>
<li><b>Stunned</b> myocardium: alive, but doesn't contract for a while.</li>
<li>Whole wall: transmural, from a lasting occlusion. Inner wall only: subendocardial, from a short or partial occlusion or low blood pressure.</li>
</ul>`
    },
    {
      h: "Myocardial infarction: what you see and when", s: "42 to 49", b: `
<div class="tbl"><table>
<thead><tr><th>Time</th><th>With the eye</th><th>Microscope</th></tr></thead>
<tbody>
<tr><td>0 to 4 hours</td><td>Nothing</td><td>Usually nothing, maybe wavy fibers at the border</td></tr>
<tr><td>4 to 12 hours</td><td>Sometimes dark mottling</td><td>Early <b>coagulative necrosis</b>, edema, hemorrhage</td></tr>
<tr><td>12 to 24 hours</td><td>Dark mottling</td><td>Necrosis goes on, first neutrophils</td></tr>
<tr><td>1 to 3 days</td><td>Yellow-tan center</td><td>Many <b>neutrophils</b>, nuclei gone</td></tr>
<tr><td>3 to 7 days</td><td>Soft, red border</td><td><b>Macrophages</b> start to clear</td></tr>
<tr><td>7 to 10 days</td><td>Softest, yellow-tan</td><td>Phagocytosis, granulation tissue at the edge</td></tr>
<tr><td>10 to 14 days</td><td>Red-gray sunken border</td><td><b>Granulation tissue</b>, new vessels</td></tr>
<tr><td>2 to 8 weeks</td><td>Gray-white scar from the edge inward</td><td>More collagen, fewer cells</td></tr>
<tr><td>Over 2 months</td><td>Finished scar</td><td>Dense collagen</td></tr>
</tbody></table></div>
<p>Healing goes from the border to the center. An 8-week-old scar and a 10-year-old scar look the same.</p>
<p>TTC stains living muscle. Dead muscle stays pale, because its lactate dehydrogenase is gone.</p>`
    },
    {
      h: "Reperfusion and diagnosis", s: "50 to 53", b: `
<p>"Time is myocardium": open the artery with thrombolysis, angioplasty or a bypass. The returning blood saves cells but also causes damage: <b>reperfusion injury</b> from mitochondrial dysfunction, calcium, free radicals, leukocytes, platelets and complement.</p>
<p>Typical picture: a hemorrhagic infarct with <b>contraction bands</b>. Calcium pours in, and without ATP the sarcomeres can't relax.</p>
<h4>Clinical picture</h4>
<p>Severe, crushing chest pain that spreads to the neck, jaw, epigastrium or left arm. Fast weak pulse, shortness of breath. Shock if more than 40% of the left ventricle is lost.</p>
<div class="tbl"><table>
<thead><tr><th>Marker</th><th>Rises</th><th>Notes</th></tr></thead>
<tbody>
<tr><td><b>Troponin I and T</b></td><td>2 to 4 hours</td><td>Normally not found in blood</td></tr>
<tr><td><b>CK-MB</b></td><td>2 to 4 hours</td><td>Peak at 24 to 48 hours, normal after about 72 hours</td></tr>
</tbody></table></div>`
    },
    {
      h: "Complications of infarction", s: "54 to 56", b: `
<div class="tbl"><table>
<thead><tr><th>When</th><th>Complication</th></tr></thead>
<tbody>
<tr><td>First hour</td><td><b>Ventricular fibrillation</b>: highest risk now</td></tr>
<tr><td>Early</td><td>Pump failure and cardiogenic shock (about 10%)</td></tr>
<tr><td>2 to 3 days</td><td>Fibrinous pericarditis with a friction rub</td></tr>
<tr><td><b>3 to 7 days</b></td><td><b>Rupture</b>, when the muscle is softest</td></tr>
<tr><td>Weeks</td><td><b>Dressler syndrome</b>: autoimmune pericarditis</td></tr>
<tr><td>Late</td><td>Ventricular aneurysm, mural thrombus, chronic heart failure</td></tr>
</tbody></table></div>
<p>What ruptures decides what happens:</p>
<ul>
<li>Free wall: hemopericardium and <b>tamponade</b></li>
<li>Septum: left-to-right shunt</li>
<li>Papillary muscle: severe <b>mitral regurgitation</b></li>
</ul>
<p>Risk factors for rupture: over 60, female, anterior or lateral infarct, first infarct, no left ventricular hypertrophy. A ventricular aneurysm is scar, so it does <b>not</b> rupture.</p>`
    },
    {
      h: "Arrhythmias and sudden cardiac death", s: "58 to 60", b: `
<p>The most common cause of rhythm problems is <b>ischemia</b>. Rarer are inherited ion channel diseases (channelopathies): long QT, short QT, Brugada and catecholaminergic polymorphic ventricular tachycardia (CPVT).</p>
<ul>
<li>Genes to know: KCNQ1, KCNH2 (potassium), SCN5A (sodium), RYR2 (calcium release, in CPVT).</li>
<li><b>Sudden cardiac death</b> comes from a ventricular arrhythmia. Coronary artery disease is behind <b>80 to 90%</b>. It can be the first sign of disease.</li>
<li>Other causes: channelopathies, coronary anomalies, mitral prolapse, myocarditis, cardiomyopathy, pulmonary hypertension.</li>
<li>A heavier heart is an independent risk factor.</li>
</ul>`
    },
    {
      h: "Hypertensive heart disease", s: "62 to 64", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Systemic (left)</th><th>Pulmonary (cor pulmonale)</th></tr></thead>
<tbody>
<tr><td>Cause</td><td>Systemic hypertension, no other heart disease that explains it</td><td>Lung or pulmonary vessel disease, poor chest movement</td></tr>
<tr><td>Heart</td><td>Left ventricular hypertrophy <b>without dilation</b>. Over 500 g, wall over 2.0 cm</td><td>Acute (big pulmonary embolism): only <b>dilation</b>. Chronic (COPD): <b>hypertrophy</b></td></tr>
<tr><td>Microscope</td><td>Large dark "boxcar" nuclei, fibrosis</td><td></td></tr>
<tr><td>Result</td><td>Stiff ventricle, large left atrium, atrial fibrillation, failure, sudden death</td><td>Right heart failure</td></tr>
</tbody></table></div>`
    },
    {
      h: "Valve disease: the basics", s: "66 to 71", b: `
<p><b>Stenosis</b>: the valve doesn't open fully. Almost always chronic. <b>Insufficiency</b>: it doesn't close fully. Can start suddenly, e.g. when a chord ruptures.</p>
<div class="tbl"><table>
<thead><tr><th>Lesion</th><th>Main cause</th></tr></thead>
<tbody>
<tr><td>Mitral stenosis</td><td><b>Rheumatic heart disease</b></td></tr>
<tr><td>Mitral regurgitation</td><td>Prolapse, endocarditis, papillary muscle problem, dilated ventricle</td></tr>
<tr><td>Aortic stenosis</td><td>Calcification with age, or of a <b>bicuspid</b> valve</td></tr>
<tr><td>Aortic regurgitation</td><td>Dilated aorta (Marfan, syphilis), rheumatic disease, endocarditis</td></tr>
</tbody></table></div>
<ul>
<li><b>Calcific aortic stenosis</b>: chalky lumps on the outflow side. Valve area falls from 4 to 1 cm<sup>2</sup>. Angina, heart failure.</li>
<li><b>Bicuspid aortic valve</b>: the most common congenital valve lesion (1 to 2% of births), calcifies early.</li>
<li><b>Myxomatous mitral valve</b> (prolapse): floppy, thick, rubbery leaflets that balloon into the left atrium. Thin fibrosa, wide spongiosa. <b>Midsystolic click</b>. Seen in Marfan syndrome.</li>
</ul>`
    },
    {
      h: "Rheumatic fever and rheumatic heart disease", s: "72 to 78", b: `
<p>An immune reaction <b>2 to 3 weeks</b> after a throat infection with <b>group A streptococci</b>. Antibodies against M protein cross-react with the heart. No bacteria are in the lesions.</p>
<div class="two">
<div><h4>Acute</h4><ul><li><b>Aschoff bodies</b>: pathognomonic</li><li>Anitschkow cells: "caterpillar" nuclei</li><li>Pancarditis</li><li>Small warts (verrucae) along the closing line</li><li>MacCallum plaques in the left atrium</li></ul></div>
<div><h4>Chronic</h4><ul><li>Scarred, fused leaflets</li><li>"Fishmouth" mitral stenosis</li><li>Mitral alone 70%, mitral and aortic 25%</li><li>Pulmonic valve always spared</li><li>Large left atrium, thrombi, atrial fibrillation</li></ul></div>
</div>
<h4>Jones criteria</h4>
<p><b>Major</b>: carditis, migratory polyarthritis of large joints, subcutaneous nodules, erythema marginatum, Sydenham chorea. <b>Minor</b>: fever, joint pain, ECG changes, raised acute phase reactants.</p>
<p>Children mostly get carditis, adults mostly arthritis. A new infection can start it again.</p>`
    },
    {
      h: "Infective endocarditis", s: "79 to 85", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Acute</th><th>Subacute</th></tr></thead>
<tbody>
<tr><td>Germ</td><td>Very aggressive, <b>Staphylococcus aureus</b></td><td>Weak, <b>viridans streptococci</b></td></tr>
<tr><td>Valve</td><td>Often normal before</td><td>Already damaged</td></tr>
<tr><td>Course</td><td>Stormy, destroys fast</td><td>Slow, weeks to months</td></tr>
</tbody></table></div>
<ul>
<li>Large, crumbly vegetations of fibrin, inflammatory cells and microbes. Aortic and mitral valves first. <b>Tricuspid</b> valve in people who inject drugs.</li>
<li>About 10% are culture-negative, often after antibiotics. Prosthetic valves make up 10 to 20% of cases.</li>
<li>Fever is the most constant sign. Murmur in 90% of left-sided cases.</li>
<li>From small emboli: splinter hemorrhages, <b>Roth spots</b> (retina), <b>Janeway lesions</b> (painless, palms and soles), <b>Osler nodes</b> (painful, fingertips).</li>
<li>Complications: ring abscess, septic emboli, mycotic aneurysms, glomerulonephritis, arrhythmia.</li>
<li>Treatment: 6 weeks or more of antibiotics, sometimes a new valve. Untreated it is usually fatal.</li>
</ul>`
    },
    {
      h: "Vegetations compared, carcinoid and artificial valves", s: "86 to 92", b: `
<div class="tbl"><table>
<thead><tr><th>Disease</th><th>Vegetations</th></tr></thead>
<tbody>
<tr><td>Rheumatic fever</td><td>Small, warty, in a row along the closing line</td></tr>
<tr><td>Infective endocarditis</td><td>Large, irregular, <b>destructive</b></td></tr>
<tr><td>Nonbacterial thrombotic (marantic)</td><td>Small, <b>sterile</b>, bland. Cancer (mucinous adenocarcinoma), DIC</td></tr>
<tr><td>Libman-Sacks</td><td>Sterile, inflammatory, on <b>either side</b> of the leaflet. <b>SLE</b>, antiphospholipid syndrome</td></tr>
</tbody></table></div>
<p><b>Carcinoid heart disease</b>: serotonin and other substances from tumors with large liver metastases. White plaques on the <b>right</b> side: tricuspid insufficiency and pulmonic stenosis. The lungs break the substances down, so the left side is protected.</p>
<p><b>Artificial valves</b>: mechanical valves need lifelong anticoagulants and can damage red cells. Biological valves don't need them. Both can get infected.</p>`
    },
    {
      h: "Cardiomyopathies compared", s: "94 to 98", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Dilated</th><th>Hypertrophic</th><th>Restrictive</th></tr></thead>
<tbody>
<tr><td>How common</td><td><b>90%</b></td><td></td><td>Least</td></tr>
<tr><td>Problem</td><td>Can't <b>contract</b></td><td>Can't <b>relax</b></td><td>Can't <b>fill</b>, stiff</td></tr>
<tr><td>Ejection fraction</td><td>Under 40%</td><td>50 to 80%</td><td>45 to 90%</td></tr>
<tr><td>Causes</td><td>Genes, alcohol, peripartum, myocarditis, iron, anthracyclines</td><td>Genes, Friedreich ataxia, storage diseases</td><td>Amyloid, radiation fibrosis, unknown</td></tr>
<tr><td>Looks like</td><td>Ischemic, valve or hypertensive disease</td><td>Hypertension, aortic stenosis</td><td>Constrictive pericarditis</td></tr>
</tbody></table></div>
<p>Primary: only the heart muscle. Secondary: part of a body-wide disease.</p>`
    },
    {
      h: "Dilated and arrhythmogenic cardiomyopathy", s: "99 to 104", b: `
<h4>Dilated</h4>
<ul>
<li>All chambers wide, heart flabby and 2 to 3 times heavier, mural thrombi.</li>
<li><b>20 to 50% genetic</b>, mostly autosomal dominant, cytoskeleton genes. <b>Titin</b> alone about 20%. X-linked: dystrophin.</li>
<li>Coxsackievirus B, alcohol, doxorubicin, pregnancy, hemochromatosis (iron, <b>Prussian blue</b>).</li>
<li><b>Takotsubo</b>: apical ballooning after extreme stress.</li>
<li>Age 20 to 50, slow heart failure. Half die within 2 years. Transplant is the only definitive treatment.</li>
</ul>
<h4>Arrhythmogenic right ventricular cardiomyopathy</h4>
<p>Autosomal dominant. The right ventricle is very thin, its muscle is replaced by <b>fat</b> and some fibrosis. <b>Desmosome</b> genes such as plakoglobin. Right heart failure, arrhythmia, sudden death.</p>`
    },
    {
      h: "Hypertrophic and restrictive cardiomyopathy", s: "105 to 112", b: `
<h4>Hypertrophic</h4>
<ul>
<li>Always genetic: <b>sarcomere</b> genes, autosomal dominant. Most often <b>β-myosin heavy chain</b>, then myosin-binding protein C and troponin T.</li>
<li>Thick heart without dilation. The <b>septum</b> is thicker than the free wall, and the cavity looks like a banana.</li>
<li>Microscope: large myocytes in <b>disarray</b>, fibrosis.</li>
<li>Harsh systolic murmur, dyspnea on exertion, angina. Obstruction of the left ventricular outflow in <b>about a quarter to a third</b>.</li>
<li>One third of <b>sudden deaths in athletes under 35</b>.</li>
</ul>
<p><b>Slide note:</b> Slide 105 says a third have outflow obstruction, slide 108 says 25%. Learn "a quarter to a third". Most patients don't have it.</p>
<h4>Restrictive</h4>
<p>Stiff ventricles of normal size, both <b>atria</b> large.</p>
<ul>
<li><b>Amyloidosis</b>: transthyretin, also in old age.</li>
<li><b>Endomyocardial fibrosis</b>: children and young adults in Africa and the tropics. The most common form worldwide.</li>
<li><b>Loeffler</b>: eosinophils, large mural thrombi.</li>
</ul>`
    },
    {
      h: "Myocarditis", s: "114 to 118", b: `
<div class="tbl"><table>
<thead><tr><th>Type</th><th>Clue</th></tr></thead>
<tbody>
<tr><td><b>Viral</b> (Coxsackie A and B)</td><td>Diffuse lymphocytes, edema, myocyte injury. Also CMV, HIV, influenza</td></tr>
<tr><td>Hypersensitivity</td><td>Drugs, many <b>eosinophils</b></td></tr>
<tr><td>Giant cell</td><td>Multinucleated cells, necrosis, <b>poor prognosis</b></td></tr>
<tr><td>Chagas disease</td><td><b>Trypanosoma cruzi</b> inside muscle fibers</td></tr>
<tr><td>Others</td><td>Toxoplasma (cats), trichinosis, Lyme disease, SLE</td></tr>
</tbody></table></div>
<p>From no symptoms at all to heart failure. Can look like a heart attack, and can turn into dilated cardiomyopathy.</p>`
    },
    {
      h: "Pericardial disease", s: "120 to 125", b: `
<div class="tbl"><table>
<thead><tr><th>Pericarditis</th><th>Cause</th></tr></thead>
<tbody>
<tr><td>Serous</td><td>Rheumatic fever, SLE, scleroderma, tumors, uremia</td></tr>
<tr><td><b>Fibrinous</b>, "bread and butter", most common</td><td>Infarction, Dressler, <b>uremia</b>, rheumatic fever, SLE, trauma</td></tr>
<tr><td>Purulent</td><td>Bacteria</td></tr>
<tr><td>With caseation</td><td>Tuberculosis</td></tr>
<tr><td>Bloody</td><td>Malignancy</td></tr>
</tbody></table></div>
<ul>
<li>Pain that doesn't depend on exertion, and a <b>friction rub</b>.</li>
<li><b>Constrictive</b>: a hard shell, the heart can't fill. Looks like restrictive cardiomyopathy.</li>
<li>Normal fluid: 30 to 50 mL. Slow effusions of 1000 mL can be tolerated. <b>250 mL quickly can cause fatal tamponade.</b></li>
<li>X-ray: round "water bottle" heart.</li>
<li>Serous: heart failure, low albumin. Bloody: trauma, cancer, rupture. Chylous: blocked lymphatics.</li>
</ul>`
    },
    {
      h: "Heart tumors and transplant", s: "127 to 134", b: `
<ul>
<li><b>Metastases</b> are the most common malignancy in the heart, above all from <b>lung cancer</b>, then lymphoma and breast cancer.</li>
<li><b>Myxoma</b>: most common primary tumor in adults. Atrial septum near the fossa ovalis, soft and gelatinous. On a stalk it can block the mitral or tricuspid valve in <b>diastole</b>. It can also send emboli and cause fever through <b>IL-6</b>. Echo, then surgery cures it.</li>
<li><b>Rhabdomyoma</b>: most common in infants and children. <b>Tuberous sclerosis</b> (TSC1, TSC2). "Spider cells".</li>
<li><b>Angiosarcoma</b>: most common primary malignant tumor.</li>
<li>Papillary fibroelastoma: hairlike tufts on valves, can embolize.</li>
</ul>
<p><b>Slide note:</b> Slide 129 says the myxoma blocks the valve in systole. Learn <b>diastole</b>. That is when the valve is open, and the case in Pathology 4, slide 80, says diastole too.</p>
<p><b>Transplant</b>: acute rejection (lymphocytes, found by endomyocardial biopsy) and, later, <b>allograft arteriopathy</b>, the most important long-term limit: 50% within 5 years. Immunosuppression brings infections and EBV lymphoma.</p>`
    }
  ],
  cards: [
    ["Systolic or diastolic failure?", "Systolic: can't contract well. Diastolic: can't relax and fill.", "5"],
    ["Two causes of high-output heart failure", "Hyperthyroidism and anemia.", "6"],
    ["Pressure overload causes which hypertrophy?", "Concentric: thick wall, small lumen.", "7"],
    ["Most common cause of right-sided heart failure", "Left-sided heart failure.", "11"],
    ["Heart failure cells", "Lung macrophages that have taken up red cells.", "9"],
    ["Nutmeg liver", "Congested liver in right-sided heart failure.", "12"],
    ["Earliest symptom of left-sided failure", "Dyspnea on exertion.", "10"],
    ["Most common congenital heart defect", "Ventricular septal defect (42%).", "14"],
    ["Three left-to-right shunts", "ASD, VSD, PDA.", "17"],
    ["Eisenmenger syndrome", "A left-to-right shunt reverses because of pulmonary hypertension. Cyanosis appears.", "17"],
    ["Four features of tetralogy of Fallot", "VSD, subpulmonic stenosis, overriding aorta, right ventricular hypertrophy.", "19"],
    ["Boot-shaped heart", "Tetralogy of Fallot.", "20"],
    ["Rib notching on X-ray", "Adult coarctation of the aorta with collaterals.", "25"],
    ["Syndrome linked to coarctation in females", "Turner syndrome.", "23"],
    ["Prinzmetal angina", "Pain at rest from coronary spasm.", "32"],
    ["Acute coronary syndrome includes", "Unstable angina, acute MI, sudden cardiac death.", "28"],
    ["Coronary narrowing called critical", "More than 70% of the lumen.", "29"],
    ["Artery behind 40 to 50% of infarctions", "Left anterior descending.", "40"],
    ["When does ischemia become irreversible?", "After 20 to 40 minutes.", "35, 36"],
    ["Where does infarction start in the wall?", "Subendocardial zone.", "37"],
    ["Main cells in an infarct at 1 to 3 days", "Neutrophils.", "44, 47"],
    ["Main cells that clear an infarct at 5 to 10 days", "Macrophages.", "44"],
    ["Contraction bands mean", "Reperfusion injury with calcium influx.", "52"],
    ["When does CK-MB return to normal?", "After about 72 hours.", "53"],
    ["When does the heart rupture after an MI?", "Mostly 3 to 7 days.", "54"],
    ["Papillary muscle rupture causes", "Severe mitral regurgitation.", "54"],
    ["Dressler syndrome", "Autoimmune pericarditis weeks after an infarction.", "55"],
    ["Main cause of sudden cardiac death", "Coronary artery disease (80 to 90%).", "60"],
    ["Boxcar nuclei", "Hypertrophied myocytes in hypertensive heart disease.", "63"],
    ["Acute cor pulmonale: right ventricle", "Dilated, not hypertrophied. Typical after pulmonary embolism.", "64"],
    ["Cause of acquired mitral stenosis", "Rheumatic heart disease.", "72"],
    ["Midsystolic click", "Mitral valve prolapse.", "71"],
    ["Most common congenital valve lesion", "Bicuspid aortic valve.", "67"],
    ["Lesion that proves rheumatic fever", "Aschoff body.", "74"],
    ["Five major Jones criteria", "Carditis, migratory polyarthritis, subcutaneous nodules, erythema marginatum, Sydenham chorea.", "78"],
    ["Valve that rheumatic disease always spares", "Pulmonic valve.", "77"],
    ["Endocarditis in people who inject drugs: germ and valve", "Staphylococcus aureus, tricuspid valve.", "81, 82"],
    ["Osler nodes or Janeway lesions: which hurt?", "Osler nodes, on the fingertips.", "84"],
    ["Libman-Sacks endocarditis goes with", "Systemic lupus erythematosus.", "88"],
    ["Marantic endocarditis: typical background", "Cancer or DIC. The vegetations are sterile.", "87"],
    ["Carcinoid heart disease: which side?", "Right side: tricuspid insufficiency, pulmonic stenosis.", "90, 91"],
    ["Most common cardiomyopathy", "Dilated (90%).", "96"],
    ["Gene behind about 20% of dilated cardiomyopathy", "Titin.", "101"],
    ["Hypertrophic cardiomyopathy: which proteins?", "Sarcomere proteins, most often β-myosin heavy chain.", "106"],
    ["Myocyte disarray", "Hypertrophic cardiomyopathy.", "107"],
    ["Right ventricle replaced by fat", "Arrhythmogenic right ventricular cardiomyopathy.", "104"],
    ["Protein in senile cardiac amyloidosis", "Transthyretin.", "112"],
    ["Myocarditis with many eosinophils", "Hypersensitivity myocarditis from drugs.", "116"],
    ["Systemic disorder most often linked to pericarditis", "Uremia.", "121"],
    ["Fast effusion that can cause tamponade", "As little as 250 mL.", "125"],
    ["Most common primary heart tumor: adult and child", "Adult: myxoma. Child: rhabdomyoma.", "128"],
    ["Myxoma on a stalk: when does it block the mitral valve?", "In diastole, when the valve is open. Slide 129 says systole by mistake.", "129"],
    ["Heart tumor with tuberous sclerosis", "Rhabdomyoma, with spider cells.", "128, 130"],
    ["Main long-term problem after heart transplant", "Allograft arteriopathy.", "134"]
  ],
  quiz: [
    { q: "A patient wakes at night with extreme shortness of breath and has fine rales at the lung bases. Which side is failing?", o: ["Left ventricle", "Right ventricle", "Right atrium", "Tricuspid valve"], why: "Blood backs up into the lungs. Right-sided failure gives edema, a large liver and ascites.", s: "10, 12" },
    { q: "What does a nutmeg liver point to?", o: ["Right-sided heart failure", "Pure left-sided failure", "Infective endocarditis", "Hypertrophic cardiomyopathy"], why: "It comes from congestion with centrilobular necrosis.", s: "12" },
    { q: "Which congenital defect causes cyanosis early?", o: ["Tetralogy of Fallot", "Atrial septal defect", "Ventricular septal defect", "Patent ductus arteriosus"], why: "It is a right-to-left shunt. The others are left-to-right shunts, where cyanosis comes late.", s: "17 to 19" },
    { q: "An untreated VSD leads to pulmonary hypertension and later to cyanosis. What is this called?", o: ["Eisenmenger syndrome", "Dressler syndrome", "Marfan syndrome", "Transposition"], why: "The shunt turns around once the right-sided pressure is high enough.", s: "17" },
    { q: "A man has high blood pressure in the arms only and rib notching on X-ray. What is the diagnosis?", o: ["Postductal coarctation of the aorta", "Preductal coarctation of the aorta", "Tetralogy of Fallot", "Aortic stenosis"], why: "Preductal coarctation shows up early in life with cyanosis of the lower body.", s: "24, 25" },
    { q: "Chest pain comes with stairs and stops with rest. How narrow is the coronary artery likely to be?", o: ["More than 70%", "About 20%", "About 40%", "Completely closed"], why: "Stable angina comes from a critical stenosis. Below 70% there are usually no symptoms.", s: "29, 30, 32" },
    { q: "The anterior wall, the front of the septum and the apex are infarcted. Which artery is blocked?", o: ["Left anterior descending", "Left circumflex", "Right coronary", "Posterior descending"], why: "It causes 40 to 50% of all infarctions.", s: "40" },
    { q: "How long does it take until ischemic myocytes die?", o: ["20 to 40 minutes", "2 minutes", "6 hours", "24 hours"], why: "Contraction stops within 2 minutes, but that is still reversible.", s: "35, 36" },
    { q: "An infarct is full of neutrophils and most nuclei are gone. How old is it?", o: ["1 to 3 days", "2 hours", "10 to 14 days", "2 months"], why: "Macrophages dominate later and granulation tissue is typical at 10 to 14 days.", s: "44, 47" },
    { q: "Five days after an infarction a patient suddenly has tamponade. What happened?", o: ["Rupture of the left ventricular free wall", "Rupture of the septum", "Ventricular aneurysm rupture", "Dressler syndrome"], why: "Rupture is most common at 3 to 7 days. Aneurysms are made of scar and don't rupture. Dressler comes weeks later.", s: "54, 55" },
    { q: "Which finding shows that blood flow was restored to a dead area?", o: ["Contraction band necrosis", "Aschoff bodies", "Myocyte disarray", "Heart failure cells"], why: "Calcium enters and the sarcomeres stay contracted because there is no ATP.", s: "52" },
    { q: "Three days after an MI, a patient has chest pain again. Which blood test is best to look for a second infarct?", o: ["CK-MB", "Lactic acid", "LDL cholesterol", "Uric acid"], why: "CK-MB is back to normal after about 72 hours, so a new rise means new damage.", s: "53" },
    { q: "Which change does a big sudden pulmonary embolism cause in the right ventricle?", o: ["Dilation", "Hypertrophy", "Fatty replacement", "Concentric scarring"], why: "Hypertrophy needs time, as in chronic lung disease.", s: "64" },
    { q: "Which organism typically infects a previously normal valve and destroys it quickly?", o: ["Staphylococcus aureus", "Viridans streptococci", "Eikenella", "Group A streptococci"], why: "Viridans streptococci mostly settle on damaged valves with a slower course.", s: "80, 81" },
    { q: "A 10-year-old has carditis, a migrating joint pain and rapid involuntary movements three weeks after a sore throat. What is it?", o: ["Rheumatic fever", "Infective endocarditis", "Kawasaki disease", "Viral myocarditis"], why: "Carditis, arthritis and Sydenham chorea are major Jones criteria.", s: "78" },
    { q: "Small sterile vegetations on both sides of a mitral leaflet in a woman with lupus. What are they?", o: ["Libman-Sacks endocarditis", "Marantic endocarditis", "Infective endocarditis", "Rheumatic verrucae"], why: "Rheumatic verrucae sit in a row on the closing line.", s: "88, 89" },
    { q: "A 17-year-old athlete collapses and dies. The septum is very thick and the myocytes are in disarray. Which gene group is affected?", o: ["Sarcomere proteins", "Desmosome proteins", "Ion channels", "TSC1 and TSC2"], why: "Desmosome genes belong to arrhythmogenic right ventricular cardiomyopathy.", s: "104, 106 to 108" },
    { q: "Which cardiomyopathy has ventricles of normal size, stiff walls and large atria?", o: ["Restrictive", "Dilated", "Hypertrophic", "Takotsubo"], why: "Amyloidosis is a typical cause.", s: "110 to 112" },
    { q: "A patient with hemochromatosis has a flabby dilated heart. Which stain shows the cause?", o: ["Prussian blue", "TTC", "Gram stain", "Ziehl-Neelsen"], why: "It stains iron.", s: "102" },
    { q: "After a new drug, a patient has myocarditis with many eosinophils. Which type is it?", o: ["Hypersensitivity myocarditis", "Giant cell myocarditis", "Chagas myocarditis", "Viral myocarditis"], why: "Viral myocarditis shows lymphocytes.", s: "115, 116" },
    { q: "Which patient is in the most danger from a pericardial effusion?", o: ["250 mL within minutes after rupture", "1000 mL over several months", "40 mL without symptoms", "500 mL over many weeks"], why: "Speed counts more than volume. The pericardium needs time to stretch.", s: "125" },
    { q: "An infant with tuberous sclerosis has a mass in the ventricle. What is it?", o: ["Rhabdomyoma", "Myxoma", "Angiosarcoma", "Papillary fibroelastoma"], why: "Myxomas are mostly in the atria of adults.", s: "128 to 130" },
    { q: "Mitral obstruction, fever and emboli in an adult with a mass at the atrial septum. Which cytokine explains the fever?", o: ["IL-6", "IL-1", "TNF-α", "IFN-γ"], why: "Myxoma cells produce IL-6.", s: "129, 131" },
    { q: "What limits survival years after a heart transplant the most?", o: ["Allograft arteriopathy", "Rheumatic fever", "Myxoma", "Wear of the valve"], why: "The vessels slowly narrow through intimal growth.", s: "134" }
  ],
  drills: [
    {
      type: "sort", title: "Left or right heart failure?", how: "Which side does the finding belong to?", s: "8 to 12",
      options: ["Left-sided", "Right-sided"],
      items: [["Orthopnea", "Left-sided"], ["Heart failure cells in the lungs", "Left-sided"], ["Fine rales", "Left-sided"], ["Attacks of breathlessness at night", "Left-sided"], ["Nutmeg liver", "Right-sided"], ["Ankle edema", "Right-sided"], ["Congested spleen", "Right-sided"], ["Ascites", "Right-sided"]]
    },
    {
      type: "order", title: "Life of an infarct", how: "Tap the changes from earliest to latest.", s: "42 to 49",
      items: ["Loss of contraction", "Irreversible cell injury", "Coagulative necrosis visible", "Neutrophils at their peak", "Macrophages clear dead muscle", "Granulation tissue", "Dense collagen scar"]
    },
    {
      type: "sort", title: "Which cardiomyopathy?", how: "Choose the type that fits.", s: "96 to 112",
      options: ["Dilated", "Hypertrophic", "Restrictive"],
      items: [["Alcohol", "Dilated"], ["Titin mutation", "Dilated"], ["Ejection fraction under 40%", "Dilated"], ["β-myosin heavy chain mutation", "Hypertrophic"], ["Banana-shaped cavity", "Hypertrophic"], ["Myocyte disarray", "Hypertrophic"], ["Amyloidosis", "Restrictive"], ["Loeffler endomyocarditis", "Restrictive"], ["Large atria, normal-sized ventricles", "Restrictive"]]
    },
    {
      type: "sort", title: "Which vegetations?", how: "Match the description to the disease.", s: "82, 87 to 89",
      options: ["Rheumatic", "Infective", "Marantic", "Libman-Sacks"],
      items: [["Small warts along the closing line, with Aschoff bodies", "Rheumatic"], ["Large and destructive", "Infective"], ["Ring abscess", "Infective"], ["Sterile and bland, in cancer", "Marantic"], ["In lupus, on either side of the leaflet", "Libman-Sacks"], ["Scars into fishmouth stenosis", "Rheumatic"]]
    },
    {
      type: "type", title: "Name it", how: "Type the name. Small spelling slips are fine.",
      items: [["Autoimmune pericarditis weeks after an MI", ["dressler syndrome", "dressler"], "55"], ["Pathognomonic lesion of rheumatic fever", ["aschoff body", "aschoff bodies", "aschoff"], "74"], ["Reversed left-to-right shunt", ["eisenmenger syndrome", "eisenmenger"], "17"], ["Angina at rest from spasm", ["prinzmetal angina", "prinzmetal", "variant angina"], "32"], ["Painful fingertip nodules in endocarditis", ["osler nodes", "osler node", "osler"], "84"], ["Apical ballooning after stress", ["takotsubo cardiomyopathy", "takotsubo"], "100"], ["Most common primary heart tumor in adults", ["myxoma", "atrial myxoma"], "128"], ["Parasite that causes Chagas myocarditis", ["trypanosoma cruzi", "t. cruzi", "t cruzi"], "115"]]
    }
  ],
  match: [
    ["Tetralogy of Fallot", "Boot-shaped heart"], ["Postductal coarctation", "Rib notching"], ["Transposition", "Aorta comes from the right ventricle"], ["Congenital rubella", "Known environmental cause of heart defects"], ["Turner syndrome", "Females who often have coarctation"], ["Eisenmenger syndrome", "Late cyanosis after shunt reversal"],
    ["Troponin I", "Marker normally absent from blood"], ["Contraction bands", "Reperfusion injury"], ["Free wall rupture", "Tamponade after an infarction"], ["Septal rupture", "New left-to-right shunt after an infarction"], ["Dressler syndrome", "Pericarditis weeks after an infarction"], ["Ventricular aneurysm", "Thin scar that doesn't rupture"],
    ["Mitral stenosis", "Rheumatic heart disease"], ["Mitral valve prolapse", "Midsystolic click"], ["Bicuspid aortic valve", "Early calcific stenosis"], ["Carcinoid syndrome", "White plaques in the right heart"], ["Janeway lesions", "Painless spots on palms and soles"], ["Roth spots", "Hemorrhages in the retina"]
  ],
  exam: [
    {
      q: "Compare left-sided and right-sided heart failure: main cause, organs affected and typical signs.", m: 6, s: "8 to 12",
      p: [["Left: ischemic heart disease, hypertension or left valve disease", 1], ["Left: congestion and edema of the lungs", 1], ["Left: dyspnea, orthopnea or paroxysmal nocturnal dyspnea", 1], ["Right: most often caused by left-sided failure (alone: cor pulmonale)", 1], ["Right: congestion of the liver, spleen and systemic veins", 1], ["Right: peripheral edema, ascites or effusions", 1]]
    },
    {
      q: "Name the four features of tetralogy of Fallot and explain why the child is cyanotic.", m: 5, s: "18 to 20",
      p: [["Ventricular septal defect", 1], ["Right ventricular outflow obstruction (subpulmonic stenosis)", 1], ["Overriding aorta", 1], ["Right ventricular hypertrophy", 1], ["Right-to-left shunt: poorly oxygenated blood enters the systemic circulation", 1]]
    },
    {
      q: "Describe the changes in a myocardial infarct over time.", m: 6, s: "42 to 49",
      p: [["Irreversible injury after 20 to 40 minutes", 1], ["Coagulative necrosis visible at 4 to 12 hours", 1], ["Neutrophils at 1 to 3 days", 1], ["Macrophages from about 3 to 10 days", 1], ["Granulation tissue at 1 to 2 weeks", 1], ["Collagen scar, complete after about 2 months", 1]]
    },
    {
      q: "List five complications of myocardial infarction and explain the three types of rupture.", m: 8, s: "54, 55",
      p: [["Arrhythmia, highest risk in the first hour", 1], ["Pump failure or cardiogenic shock", 1], ["Pericarditis, early or as Dressler syndrome", 1], ["Mural thrombus with embolism", 1], ["Ventricular aneurysm or chronic heart failure", 1], ["Free wall rupture: hemopericardium and tamponade", 1], ["Septal rupture: left-to-right shunt", 1], ["Papillary muscle rupture: severe mitral regurgitation", 1]]
    },
    {
      q: "Explain the pathogenesis of rheumatic heart disease and its acute and chronic changes.", m: 6, s: "72 to 77",
      p: [["Follows group A streptococcal pharyngitis after 2 to 3 weeks", 1], ["Antibodies and T cells against M protein cross-react with the heart", 1], ["Acute: Aschoff bodies", 1], ["Acute: pancarditis with small verrucae along the closing lines", 1], ["Chronic: thick leaflets with fused commissures and chordae", 1], ["Mitral stenosis (fishmouth) is the main result", 1]]
    },
    {
      q: "Compare acute and subacute infective endocarditis and name three signs caused by emboli.", m: 7, s: "80 to 84",
      p: [["Acute: highly virulent organism such as Staphylococcus aureus", 1], ["Acute: can attack a normal valve, destroys fast", 1], ["Subacute: low virulence such as viridans streptococci", 1], ["Subacute: previously damaged valve, slow course", 1], ["Splinter hemorrhages or petechiae", 1], ["Roth spots", 1], ["Janeway lesions or Osler nodes", 1]]
    },
    {
      q: "Compare dilated, hypertrophic and restrictive cardiomyopathy: function, appearance and one cause each.", m: 9, s: "96 to 112",
      p: [["Dilated: systolic dysfunction, low ejection fraction", 1], ["Dilated: all chambers enlarged, flabby", 1], ["Dilated cause: genetic, alcohol, myocarditis, peripartum or iron", 1], ["Hypertrophic: diastolic dysfunction, systolic function preserved", 1], ["Hypertrophic: asymmetric septal thickening with myocyte disarray", 1], ["Hypertrophic cause: sarcomere gene mutations", 1], ["Restrictive: stiff ventricle, impaired filling", 1], ["Restrictive: ventricles of normal size, dilated atria", 1], ["Restrictive cause: amyloidosis, radiation fibrosis or endomyocardial fibrosis", 1]]
    },
    {
      q: "What is cardiac tamponade, and why can 250 mL be more dangerous than 1000 mL?", m: 3, s: "124, 125",
      p: [["Fluid in the pericardium restricts diastolic filling, output falls and shock follows", 1], ["A slow effusion gives the parietal pericardium time to stretch", 1], ["A fast effusion, e.g. after rupture, raises the pressure at once", 1]]
    }
  ]
};
