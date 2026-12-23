// Pharmacology 13: Antihyperlipidemic drugs. Everything here comes from the 48 slides in the file.
// Slide refs are page numbers in the file. Slides printed 43 and 50 are missing, so from page 43 on
// the printed number is one higher than the page number.
module.exports = {
  id: "lipids",
  notes: [
    {
      h: "The big picture", s: "12", b: `
<p>Most drugs here lower <b>LDL</b> by the same final step: the liver puts more <b>LDL receptors</b> on its surface and pulls LDL out of the blood. The rest mainly lower <b>triglycerides</b>.</p>
<div class="two">
<div><h4>Mostly LDL</h4><ul><li>Statins</li><li>Ezetimibe</li><li>PCSK9 antibodies, inclisiran</li><li>Bempedoic acid</li><li>Bile acid sequestrants</li></ul></div>
<div><h4>Mostly triglycerides</h4><ul><li>Fibrates</li><li>Prescription omega-3, icosapent ethyl</li><li>Niacin (limited use)</li></ul></div>
</div>
<p><b>Slide note:</b> Slides printed 43 and 50 are missing from the file, and nothing in the other lectures replaces them. Slide 43 stood between combination therapy and kidney disease, so its topic is unclear. Slide 50 came after the key takeaways, so little is probably lost. The numbers on this site are PDF pages: from page 43 on, the printed number is one higher.</p>`
    },
    {
      h: "How lipids travel", s: "3 to 6", b: `
<p>A lipoprotein has a fatty core (triglycerides, cholesteryl esters) and a surface of phospholipids and apolipoproteins.</p>
<h4>From food</h4>
<p>Gut → <b>chylomicrons</b> → lipoprotein lipase releases fatty acids → the liver takes up the remnants.</p>
<h4>From the liver</h4>
<p>Liver → <b>VLDL</b> (apoB100) → IDL → <b>LDL</b> → LDL receptors clear it.</p>
<h4>HDL</h4>
<p>ApoA-I helps cholesterol leave cells, and LCAT esterifies it. Raising HDL with drugs doesn't necessarily reduce events.</p>`
    },
    {
      h: "Atherosclerosis and blood tests", s: "7 to 10", b: `
<p>Particles with <b>apoB</b> enter the artery wall and stay there. Inflammation and foam cells build a plaque. If it breaks, a clot can form.</p>
<div class="tbl"><table>
<thead><tr><th>Test</th><th>Tells you</th></tr></thead>
<tbody>
<tr><td>LDL-C</td><td>Cholesterol inside LDL</td></tr>
<tr><td>Non-HDL-C</td><td>Cholesterol in all atherogenic particles</td></tr>
<tr><td>ApoB</td><td>Number of atherogenic particles</td></tr>
</tbody></table></div>
<p>Before you treat, look for secondary causes: <b>hypothyroidism, diabetes, kidney disease, alcohol, medicines</b>.</p>`
    },
    {
      h: "Statins", s: "11, 13 to 16", b: `
<ol>
<li>They competitively inhibit <b>HMG-CoA reductase</b>.</li>
<li>The liver has less cholesterol and makes more LDL receptors.</li>
<li>More LDL is cleared from the blood.</li>
</ol>
<div class="tbl"><table>
<thead><tr><th>Intensity</th><th>LDL falls by</th><th>Example per day</th></tr></thead>
<tbody>
<tr><td>High</td><td>At least 50%</td><td>Atorvastatin 40 to 80 mg, rosuvastatin 20 to 40 mg</td></tr>
<tr><td>Moderate</td><td>30 to 49%</td><td></td></tr>
</tbody></table></div>
<p><b>Atorvastatin and simvastatin</b> use CYP3A4. <b>Rosuvastatin</b> hardly uses CYP.</p>
<p>Use them after a cardiovascular event, in primary prevention when the risk is high enough, and in severe primary hypercholesterolemia. Exact targets depend on the guideline.</p>`
    },
    {
      h: "Statin safety", s: "17 to 20", b: `
<ul>
<li><b>Muscle symptoms</b> with or without high CK. <b>Rhabdomyolysis</b> is rare but serious.</li>
<li>A small rise in diabetes risk, sometimes higher transaminases.</li>
<li>Strong CYP3A4 inhibitors raise levels of some statins. <b>Gemfibrozil</b> raises the myopathy risk. Take care with cyclosporine.</li>
</ul>
<h4>Monitoring</h4>
<p>Baseline lipids and liver enzymes. Repeat lipids after starting or changing the dose. Check <b>CK only if there are real muscle symptoms</b>.</p>
<h4>Can't tolerate a statin?</h4>
<p>Check timing, other causes and interactions. Try another statin or a lower dose. If that isn't enough, add a non-statin.</p>`
    },
    {
      h: "Ezetimibe", s: "21 to 23", b: `
<p>Blocks the <b>NPC1L1</b> transporter in the gut, so less cholesterol reaches the liver. The liver makes more LDL receptors.</p>
<ul>
<li>10 mg a day lowers LDL by about <b>15 to 25%</b>. Combines well with statins.</li>
<li>Well tolerated. Transaminases can rise with a statin.</li>
<li>Take it <b>apart from bile acid sequestrants</b>.</li>
</ul>`
    },
    {
      h: "PCSK9 drugs", s: "24 to 27", b: `
<p><b>PCSK9</b> sends LDL receptors to be destroyed. Block it, and the receptors go back to the surface.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Alirocumab, evolocumab</th><th>Inclisiran</th></tr></thead>
<tbody>
<tr><td>What</td><td>Antibodies that bind PCSK9 in blood</td><td>Small interfering RNA that lowers PCSK9 synthesis in the liver</td></tr>
<tr><td>Dosing</td><td>Under the skin, interval depends on the drug</td><td>Start, 3 months, then every 6 months</td></tr>
<tr><td>LDL</td><td>About 50 to 60% lower on top of other treatment</td><td>Lowered, but check outcome evidence separately</td></tr>
</tbody></table></div>
<p>FOURIER (evolocumab, established disease) and ODYSSEY OUTCOMES (alirocumab, after acute coronary syndrome) both showed <b>fewer cardiovascular events</b>.</p>`
    },
    {
      h: "Bempedoic acid and bile acid sequestrants", s: "28 to 31", b: `
<h4>Bempedoic acid</h4>
<ul>
<li>Blocks <b>ATP citrate lyase</b>, one step before HMG-CoA reductase.</li>
<li>Activated mainly in the <b>liver</b>, not in muscle, so it suits statin intolerance. Oral.</li>
<li>CLEAR Outcomes: fewer events in high-risk patients who can't take statins.</li>
<li>Can raise <b>uric acid</b> (gout) and cause <b>tendon injury</b>.</li>
</ul>
<h4>Cholestyramine, colestipol, colesevelam</h4>
<ul>
<li>Bind bile acids in the gut. The liver uses up cholesterol to make new ones and adds LDL receptors.</li>
<li>Constipation and bloating. They block the absorption of other drugs and fat-soluble vitamins.</li>
<li>They can <b>raise triglycerides</b>, so not in severe hypertriglyceridemia.</li>
</ul>`
    },
    {
      h: "Fibrates, omega-3 and niacin", s: "32 to 37", b: `
<div class="tbl"><table>
<thead><tr><th>Drug</th><th>How it works</th><th>Watch for</th></tr></thead>
<tbody>
<tr><td>Fenofibrate, gemfibrozil</td><td>Activate <b>PPAR-α</b>: more fatty acid oxidation and lipoprotein lipase</td><td>Myopathy with some statins, gallstones, liver enzymes. Fenofibrate can raise creatinine reversibly</td></tr>
<tr><td>Prescription omega-3 (EPA, EPA/DHA)</td><td>Less triglyceride synthesis and VLDL from the liver</td><td>Shop supplements aren't the same</td></tr>
<tr><td>Icosapent ethyl</td><td>Purified EPA, 2 g twice a day in REDUCE-IT</td><td><b>Atrial fibrillation, bleeding</b></td></tr>
<tr><td>Niacin</td><td>Less VLDL from the liver</td><td>Flushing, high blood sugar, liver toxicity</td></tr>
</tbody></table></div>
<p class="key">Combining a fibrate with a statin? Fenofibrate is generally preferred, not gemfibrozil. Check kidney function.</p>
<p>Adding niacin to a statin routinely hasn't shown extra benefit.</p>`
    },
    {
      h: "Inherited and severe lipid disorders", s: "38 to 41", b: `
<h4>Familial hypercholesterolemia</h4>
<p>Often variants in <b>LDLR, APOB or PCSK9</b>. Very high LDL and early cardiovascular disease. Screen the family and treat early. For homozygous FH, a specialist may use:</p>
<ul>
<li><b>Evinacumab</b>: blocks ANGPTL3 and works without LDL receptors.</li>
<li><b>Lomitapide</b>: blocks microsomal triglyceride transfer protein.</li>
</ul>
<h4>Severe hypertriglyceridemia</h4>
<p>From <b>500 mg/dL</b> think of <b>pancreatitis</b>. The risk rises most above 1000 mg/dL. Treat secondary causes, cut dietary fat and use a suitable drug.</p>
<h4>Familial chylomicronemia</h4>
<p>A rare problem of the lipoprotein lipase pathway with repeated pancreatitis. Specialist diet, and drugs against apoC-III where approved.</p>`
    },
    {
      h: "Choosing treatment", s: "11, 42 to 44", b: `
<ul>
<li>First the highest <b>tolerated statin</b>, then add ezetimibe or another LDL drug depending on risk and response.</li>
<li><b>Chronic kidney disease</b>: statins help before dialysis. Don't routinely start them only because of dialysis. Watch the fibrate dose.</li>
<li><b>Diabetes and metabolic syndrome</b>: look at total cardiovascular risk, not at HDL alone. Statins stay the base. Better sugar control and lifestyle lower triglycerides.</li>
</ul>`
    },
    {
      h: "The three cases from the slides", s: "45 to 47", b: `
<ol>
<li><b>Earlier infarction, LDL 110 mg/dL on a moderate statin.</b> Check adherence, raise the statin, then consider an add-on.</li>
<li><b>Aching muscles on both sides after starting a statin.</b> Judge the severity, check CK if needed, look for interacting drugs. Then try again or choose another drug.</li>
<li><b>Triglycerides 950 mg/dL with uncontrolled diabetes.</b> Ask about abdominal pain and secondary causes. Sugar control, diet and a triglyceride-lowering drug come first.</li>
</ol>`
    }
  ],
  cards: [
    ["Which enzyme releases fatty acids from chylomicrons?", "Lipoprotein lipase.", "4"],
    ["VLDL turns into", "IDL and then LDL.", "5"],
    ["Which test estimates the number of atherogenic particles?", "ApoB.", "8"],
    ["Secondary causes of dyslipidemia to check", "Hypothyroidism, diabetes, kidney disease, alcohol, medicines.", "10"],
    ["Statins: target", "HMG-CoA reductase, competitive inhibition.", "13"],
    ["How do statins lower LDL in blood?", "Less cholesterol in the liver leads to more LDL receptors and faster clearance.", "13"],
    ["High-intensity statin: LDL reduction", "At least 50%.", "15"],
    ["Two high-intensity statin doses", "Atorvastatin 40 to 80 mg, rosuvastatin 20 to 40 mg.", "15"],
    ["Which statins use CYP3A4?", "Atorvastatin and simvastatin.", "14"],
    ["Rare but serious muscle problem with statins", "Rhabdomyolysis.", "17"],
    ["When do you check CK on a statin?", "Only with significant muscle symptoms.", "19"],
    ["Ezetimibe: target", "The NPC1L1 cholesterol transporter in the gut.", "21"],
    ["Ezetimibe: LDL reduction", "About 15 to 25%.", "22"],
    ["What does PCSK9 do?", "It promotes the breakdown of LDL receptors in lysosomes.", "24"],
    ["Two PCSK9 antibodies", "Alirocumab and evolocumab.", "25"],
    ["Inclisiran: type and timing", "Small interfering RNA. At the start, at 3 months, then every 6 months.", "27"],
    ["Bempedoic acid: target", "ATP citrate lyase.", "28"],
    ["Why does bempedoic acid suit statin intolerance?", "It is activated mainly in the liver, not in skeletal muscle.", "28"],
    ["Two safety points of bempedoic acid", "Higher uric acid with gout, and tendon injury.", "29"],
    ["Three bile acid sequestrants", "Cholestyramine, colestipol, colesevelam.", "30"],
    ["Who shouldn't take bile acid sequestrants?", "Patients with severe hypertriglyceridemia. They can raise triglycerides.", "31"],
    ["Fibrates: target", "PPAR-α.", "32"],
    ["Which fibrate is preferred with a statin?", "Fenofibrate.", "33"],
    ["Fibrates: two adverse effects besides myopathy", "Gallstones and higher liver enzymes.", "34"],
    ["Icosapent ethyl: two risks", "Atrial fibrillation and bleeding.", "36"],
    ["Three problems with niacin", "Flushing, hyperglycemia, hepatotoxicity.", "37"],
    ["Three genes in familial hypercholesterolemia", "LDLR, APOB, PCSK9.", "38"],
    ["Evinacumab: target", "ANGPTL3. It works independently of LDL receptors.", "39"],
    ["Lomitapide: target", "Microsomal triglyceride transfer protein.", "39"],
    ["Triglyceride level that raises concern about pancreatitis", "500 mg/dL or more. The risk rises most above 1000.", "40"],
    ["Statins in dialysis", "Don't routinely start them only for dialysis-dependent kidney disease.", "43"],
    ["First step after LDL stays high on a moderate statin", "Check adherence and intensify the statin.", "45"]
  ],
  quiz: [
    { q: "How do statins mostly lower LDL in the blood?", o: ["The liver makes more LDL receptors", "The gut absorbs less cholesterol", "They break LDL down in plasma", "They block lipoprotein lipase"], why: "Blocking HMG-CoA reductase lowers liver cholesterol, and the liver responds with more receptors.", s: "13" },
    { q: "Which drug blocks NPC1L1 in the gut?", o: ["Ezetimibe", "Colesevelam", "Fenofibrate", "Lomitapide"], why: "Colesevelam binds bile acids, fenofibrate activates PPAR-α and lomitapide blocks MTP.", s: "21, 30, 32, 39" },
    { q: "A patient takes simvastatin and gets a strong CYP3A4 inhibitor. What is the risk?", o: ["More statin in the blood and muscle toxicity", "Less statin effect", "Gallstones", "Atrial fibrillation"], why: "Rosuvastatin depends little on CYP.", s: "14, 17, 18" },
    { q: "Which drug must be avoided with a statin if possible because of myopathy?", o: ["Gemfibrozil", "Ezetimibe", "Evolocumab", "Fenofibrate"], why: "If a fibrate is needed with a statin, fenofibrate is generally preferred.", s: "18, 33" },
    { q: "How does inclisiran work?", o: ["It silences PCSK9 synthesis in the liver", "It binds PCSK9 in blood", "It binds bile acids", "It activates PPAR-α"], why: "It is a small interfering RNA. The antibodies bind circulating PCSK9.", s: "25, 27" },
    { q: "A patient has muscle pain on two statins. Which oral drug is activated mainly in the liver?", o: ["Bempedoic acid", "Alirocumab", "Niacin", "Evinacumab"], why: "It inhibits ATP citrate lyase. Watch for gout and tendon problems.", s: "28, 29" },
    { q: "Which drug group can raise triglycerides?", o: ["Bile acid sequestrants", "Fibrates", "Prescription omega-3", "Statins"], why: "So they are unsuitable in severe hypertriglyceridemia.", s: "31" },
    { q: "A patient has triglycerides of 1200 mg/dL. Which complication do you fear most?", o: ["Acute pancreatitis", "Rhabdomyolysis", "Gout", "Tendon rupture"], why: "The risk rises above 500 mg/dL and mostly above 1000 mg/dL.", s: "40" },
    { q: "Which adverse effect fits fenofibrate?", o: ["Reversible rise in creatinine", "Flushing", "Bleeding", "Constipation"], why: "Flushing fits niacin, bleeding fits icosapent ethyl, constipation fits sequestrants.", s: "31, 34, 36, 37" },
    { q: "Which study showed fewer cardiovascular events with evolocumab?", o: ["FOURIER", "REDUCE-IT", "CLEAR Outcomes", "ODYSSEY OUTCOMES"], why: "REDUCE-IT is icosapent ethyl, CLEAR Outcomes is bempedoic acid, ODYSSEY OUTCOMES is alirocumab.", s: "26, 29, 36" },
    { q: "Very high LDL and an infarction at 35 run in a family. What is likely?", o: ["Familial hypercholesterolemia", "Familial chylomicronemia", "Hypothyroidism only", "Isolated low HDL"], why: "Look for LDLR, APOB or PCSK9 variants and screen relatives.", s: "38" },
    { q: "Which drug works even without LDL receptors?", o: ["Evinacumab", "Atorvastatin", "Ezetimibe", "Colestipol"], why: "It blocks ANGPTL3. It is used for homozygous FH by specialists.", s: "39" },
    { q: "What should you check before starting a statin?", o: ["Lipid panel and liver enzymes", "CK in every patient", "Thyroid antibodies", "Coronary angiogram"], why: "CK is checked only with significant muscle symptoms.", s: "19" },
    { q: "Which blood value best shows the number of atherogenic particles?", o: ["ApoB", "HDL-C", "LDL-C", "Total triglycerides"], why: "LDL-C shows the cholesterol inside LDL, not the number of particles.", s: "8" },
    { q: "Why must ezetimibe and cholestyramine be taken apart?", o: ["The sequestrant can block its absorption", "Together they cause seizures", "Ezetimibe destroys bile acids", "Both use CYP3A4"], why: "Sequestrants impair the absorption of many medicines and of fat-soluble vitamins.", s: "23, 31" },
    { q: "After an infarction, LDL is 110 mg/dL on a moderate statin. What comes first?", o: ["Check adherence and intensify the statin", "Stop the statin", "Add niacin", "Start gemfibrozil"], why: "Then consider an add-on, depending on the remaining LDL and the guideline.", s: "42, 45" }
  ],
  drills: [
    {
      type: "sort", title: "What does it lower most?", how: "Choose the main effect.", s: "12 to 36",
      options: ["Mainly LDL", "Mainly triglycerides"],
      items: [["Rosuvastatin", "Mainly LDL"], ["Ezetimibe", "Mainly LDL"], ["Evolocumab", "Mainly LDL"], ["Bempedoic acid", "Mainly LDL"], ["Colesevelam", "Mainly LDL"], ["Fenofibrate", "Mainly triglycerides"], ["Icosapent ethyl", "Mainly triglycerides"], ["Prescription EPA/DHA", "Mainly triglycerides"]]
    },
    {
      type: "sort", title: "Drug and target", how: "Choose the target of each drug.", s: "13 to 39",
      options: ["HMG-CoA reductase", "PCSK9", "Bile acids", "PPAR-α"],
      items: [["Atorvastatin", "HMG-CoA reductase"], ["Simvastatin", "HMG-CoA reductase"], ["Alirocumab", "PCSK9"], ["Inclisiran", "PCSK9"], ["Cholestyramine", "Bile acids"], ["Colestipol", "Bile acids"], ["Gemfibrozil", "PPAR-α"], ["Fenofibrate", "PPAR-α"]]
    },
    {
      type: "order", title: "How a statin works", how: "Tap the steps in the right order.", s: "13",
      items: ["HMG-CoA reductase is inhibited", "The liver makes less cholesterol", "The liver makes more LDL receptors", "More LDL is taken out of the blood", "LDL-C falls"]
    },
    {
      type: "type", title: "Name it", how: "Type the answer. Small spelling slips are fine.",
      items: [["Blocks ATP citrate lyase", ["bempedoic acid"], "28"], ["Blocks ANGPTL3", ["evinacumab"], "39"], ["Blocks microsomal triglyceride transfer protein", ["lomitapide"], "39"], ["Blocks NPC1L1", ["ezetimibe"], "21"], ["Causes flushing and high blood sugar", ["niacin", "nicotinic acid"], "37"], ["Enzyme that esterifies free cholesterol in HDL", ["lcat"], "6"], ["Purified EPA used in REDUCE-IT", ["icosapent ethyl", "icosapent"], "36"], ["Fibrate preferred with a statin", ["fenofibrate"], "33"]]
    }
  ],
  match: [
    ["Statin", "Muscle symptoms"], ["Niacin", "Flushing"], ["Bempedoic acid", "Gout and tendon injury"], ["Cholestyramine", "Constipation and bloating"], ["Icosapent ethyl", "Atrial fibrillation and bleeding"], ["Gemfibrozil", "Gallstones, and myopathy with a statin"],
    ["Chylomicrons", "Carry dietary triglycerides"], ["VLDL", "Made by the liver with apoB100"], ["LDL", "Cleared by LDL receptors"], ["ApoA-I", "Helps cholesterol leave cells"], ["PCSK9", "Leads LDL receptors to breakdown"], ["Lipoprotein lipase", "Releases fatty acids"]
  ],
  exam: [
    {
      q: "Explain how statins, ezetimibe and PCSK9 inhibitors lower LDL. What do they have in common?", m: 5, s: "13, 21, 24, 25",
      p: [["Statins inhibit HMG-CoA reductase, so the liver makes less cholesterol", 1], ["Ezetimibe blocks NPC1L1, so less cholesterol is absorbed", 1], ["PCSK9 normally leads LDL receptors to breakdown", 1], ["Blocking PCSK9 lets the receptors be recycled", 1], ["In common: more LDL receptors on the liver and more LDL clearance", 1]]
    },
    {
      q: "A patient has muscle pain after starting a statin. How do you handle it?", m: 5, s: "18 to 20, 46",
      p: [["Judge severity and timing", 1], ["Check CK when symptoms are significant", 1], ["Look for other causes or interacting drugs such as CYP3A4 inhibitors or gemfibrozil", 1], ["Try a different statin or a lower dose", 1], ["Use a non-statin if the tolerated statin isn't enough", 1]]
    },
    {
      q: "Compare bempedoic acid and bile acid sequestrants: mechanism and adverse effects.", m: 4, s: "28 to 31",
      p: [["Bempedoic acid inhibits ATP citrate lyase in the liver", 1], ["It can raise uric acid, cause gout or tendon injury", 1], ["Sequestrants bind bile acids in the gut, so the liver uses up cholesterol", 1], ["They cause constipation or bloating, impair absorption or raise triglycerides", 1]]
    },
    {
      q: "A patient with uncontrolled diabetes has triglycerides of 950 mg/dL. What is the danger and what do you do?", m: 5, s: "40, 47",
      p: [["Danger: acute pancreatitis", 1], ["Ask about abdominal symptoms", 1], ["Look for and treat secondary causes, above all the diabetes", 1], ["Reduce dietary fat", 1], ["Give a triglyceride-lowering drug, e.g. fenofibrate or prescription omega-3", 1]]
    },
    {
      q: "What is familial hypercholesterolemia, and which special drugs exist for the homozygous form?", m: 5, s: "38, 39",
      p: [["Variants in LDLR, APOB or PCSK9", 1], ["Marked LDL elevation with premature cardiovascular disease", 1], ["Family (cascade) screening and early intensive treatment", 1], ["Evinacumab inhibits ANGPTL3", 1], ["Lomitapide inhibits microsomal triglyceride transfer protein", 1]]
    }
  ]
};
