// A mock exam written from the lecture slides. It is not a real past paper, and the site says so.
module.exports = {
  id: "pharm-full-mock", subject: "pharm", kind: "mock", title: "Full pharmacology mock", minutes: 50,
  from: "Written from the slides of all 14 Pharmacology lectures",
  sections: [
    {
      title: "Section A: choose one answer", type: "mcq", each: 1,
      items: [
        { q: "Which enzyme turns ANG II into ANG 1-7?", o: ["ACE2", "ACE", "Renin", "Neprilysin"], why: "ACE inhibitors don't block ACE2.", s: "12 in lecture 3" },
        { q: "A man with hereditary angioedema has a swollen face. Which drug blocks the B2 receptor?", o: ["Icatibant", "Ecallantide", "Aprepitant", "Erenumab"], why: "Ecallantide inhibits plasma kallikrein instead.", s: "29, 30 in lecture 3" },
        { q: "Why must a neprilysin inhibitor not be combined with ACE inhibition?", o: ["Angioedema", "Hypokalemia", "Lupus", "Bronchospasm"], why: "Both enzymes break down bradykinin. Omapatrilat failed for this reason.", s: "42, 43 in lecture 3" },
        { q: "What limits a continuous infusion of nitroglycerin over days?", o: ["Tolerance", "Cyanide", "Lupus", "Addiction"], why: "Cyanide belongs to nitroprusside.", s: "17 to 19 in lecture 5" },
        { q: "Which drug raises cGMP by acting directly on soluble guanylyl cyclase?", o: ["Riociguat", "Sildenafil", "Milrinone", "Nesiritide"], why: "Sildenafil stops the breakdown of cGMP by PDE5.", s: "24, 25 in lecture 5" },
        { q: "A patient with asthma uses salmeterol without anything else. What is missing?", o: ["An inhaled corticosteroid", "A second LABA", "Theophylline", "A mucolytic"], why: "A LABA doesn't treat the inflammation.", s: "10, 12 in lecture 6" },
        { q: "A patient on theophylline stops smoking. What can happen to the level?", o: ["It rises", "It falls", "It stays the same", "It can't be measured"], why: "Smoking increases the clearance, so stopping lowers it.", s: "20 in lecture 6" },
        { q: "Which antibody blocks IL-4 and IL-13 through the IL-4 receptor α?", o: ["Dupilumab", "Omalizumab", "Mepolizumab", "Tezepelumab"], why: "Omalizumab binds IgE, mepolizumab IL-5, tezepelumab TSLP.", s: "29 to 32 in lecture 6" },
        { q: "How does acetylcysteine make mucus thinner?", o: ["It breaks disulfide bonds", "It blocks NMDA receptors", "It numbs stretch receptors", "It blocks M3 receptors"], why: "The free sulfhydryl group does it.", s: "13 in lecture 7" },
        { q: "A patient on phenelzine eats aged cheese and gets a severe headache. What is it?", o: ["Hypertensive crisis", "Serotonin syndrome", "Migraine from triptans", "Angioedema"], why: "Tyramine isn't broken down when MAO is blocked.", s: "16 in lecture 8" },
        { q: "Which migraine drug should be avoided in a patient with coronary disease?", o: ["Sumatriptan", "Lasmiditan", "Erenumab", "Galcanezumab"], why: "Triptans constrict vessels through 5-HT1B. Lasmiditan acts on 5-HT1F.", s: "18, 19 in lecture 8" },
        { q: "A pregnant woman has high blood pressure. Which drug is wrong?", o: ["Enalapril", "Labetalol", "Methyldopa", "Nifedipine, extended release"], why: "ACE inhibitors are avoided in pregnancy.", s: "19, 41 in lecture 11" },
        { q: "Which drug causes dry cough because bradykinin builds up?", o: ["Lisinopril", "Losartan", "Aliskiren", "Amlodipine"], why: "ARBs block the AT1 receptor and don't affect bradykinin breakdown.", s: "17, 20 in lecture 11" },
        { q: "A patient has gout and starts a thiazide. Which value do you watch for this disease?", o: ["Uric acid", "Calcium", "Chloride", "Phosphate"], why: "Thiazides can raise uric acid.", s: "13 in lecture 11" },
        { q: "A regular narrow-complex tachycardia depends on the AV node. Which drug ends it within seconds?", o: ["Adenosine", "Lidocaine", "Amiodarone", "Flecainide"], why: "It acts on A1 receptors.", s: "23 in lecture 12" },
        { q: "A patient on amiodarone is short of breath and tired. Which two organs do you check first?", o: ["Lungs and thyroid", "Kidneys and pancreas", "Skin and bones", "Spleen and stomach"], why: "Lungs, thyroid, liver and eyes are the organs to watch.", s: "18 in lecture 12" },
        { q: "Polymorphic ventricular tachycardia with a long QT. Which drug do you give?", o: ["Magnesium IV", "Sotalol", "Quinidine", "Ibutilide"], why: "The other three can prolong the QT interval.", s: "20, 21, 25 in lecture 12" },
        { q: "Which drug lowers LDL by stopping the breakdown of LDL receptors?", o: ["Evolocumab", "Ezetimibe", "Fenofibrate", "Cholestyramine"], why: "It binds PCSK9.", s: "24, 25 in lecture 13" },
        { q: "A patient has muscle pain on two statins. Which oral drug acts earlier in the same pathway, mainly in the liver?", o: ["Bempedoic acid", "Niacin", "Lomitapide", "Colesevelam"], why: "It inhibits ATP citrate lyase and is hardly active in muscle.", s: "28 in lecture 13" },
        { q: "Which diuretic makes the urine alkaline and the blood acidic?", o: ["Acetazolamide", "Furosemide", "Hydrochlorothiazide", "Amiloride"], why: "Loop diuretics cause metabolic alkalosis instead.", s: "7, 15 in lecture 14" },
        { q: "Potassium is 7.0 mmol/L with ECG changes. What does IV calcium do?", o: ["Stabilizes the heart", "Moves potassium into cells", "Removes potassium", "Binds potassium in the gut"], why: "Insulin with glucose shifts potassium. Binders, diuresis and dialysis remove it.", s: "38 in lecture 14" },
        { q: "Which diuretic helps to prevent calcium stones?", o: ["Hydrochlorothiazide", "Furosemide", "Bumetanide", "Mannitol"], why: "Thiazides reduce calcium in the urine, loop diuretics increase it.", s: "17, 19, 27 in lecture 14" }
      ]
    },
    {
      title: "Section B: written answers", type: "written",
      items: [
        { q: "Name the first-line drug groups for hypertension, and give the target and one typical adverse effect of each.", m: 6, s: "9 to 24 in lecture 11", p: [["ACE inhibitor or ARB: blocks ANG II formation or the AT1 receptor", 1], ["Adverse effect: cough or angioedema (ACE inhibitor), hyperkalemia or rising creatinine", 1], ["Dihydropyridine: blocks L-type calcium channels in vessels", 1], ["Adverse effect: ankle edema, flushing or headache", 1], ["Thiazide-type diuretic: blocks the Na-Cl cotransporter", 1], ["Adverse effect: hypokalemia, hyponatremia or hyperuricemia", 1]] },
        { q: "Compare loop diuretics and thiazides: site, transporter, urinary calcium and one typical adverse effect each.", m: 8, s: "5, 12 to 20, 27 in lecture 14", p: [["Loop: thick ascending limb", 1], ["Loop: NKCC2", 1], ["Loop: more calcium in the urine", 1], ["Loop: ototoxicity, hypokalemia or metabolic alkalosis", 1], ["Thiazide: distal convoluted tubule", 1], ["Thiazide: Na-Cl cotransporter (NCC)", 1], ["Thiazide: less calcium in the urine", 1], ["Thiazide: hyponatremia, hypercalcemia, hyperuricemia or hypokalemia", 1]] },
        { q: "What is serotonin syndrome? Name the cause, four signs and the treatment.", m: 5, s: "23 in lecture 8", p: [["Too much serotonin activity, usually from serotonergic drugs together", 1], ["Two correct signs: clonus, hyperreflexia, agitation, sweating, hyperthermia", 1], ["Two more correct signs", 1], ["Stop the drugs and support the patient, benzodiazepines if needed", 1], ["Cyproheptadine in selected cases", 1]] },
        { q: "Explain how statins lower LDL and name three things you would check or watch.", m: 5, s: "13 to 19 in lecture 13", p: [["They inhibit HMG-CoA reductase in the liver", 1], ["Less cholesterol in the liver leads to more LDL receptors and faster clearance", 1], ["Muscle symptoms, and CK if they are significant", 1], ["Drug interactions, e.g. CYP3A4 with atorvastatin or simvastatin", 1], ["LDL response, adherence or liver enzymes", 1]] }
      ]
    }
  ]
};
