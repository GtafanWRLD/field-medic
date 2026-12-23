// A mock exam written from the lecture slides. It is not a real past paper, and the site says so.
module.exports = {
  id: "path-respiratory-mock", subject: "path", kind: "mock", title: "Respiratory system mock", minutes: 40,
  from: "Written from the slides of Pathology 3",
  sections: [
    {
      title: "Section A: choose one answer", type: "mcq", each: 1,
      items: [
        { q: "A 15-year-old boy has a blocked nose and heavy nosebleeds. What is the most likely tumor?", o: ["Nasopharyngeal angiofibroma", "Inverted papilloma", "Olfactory neuroblastoma", "Nasopharyngeal carcinoma"], why: "It occurs in adolescent males and has many vessels.", s: "11" },
        { q: "A man has sinusitis, bronchiectasis and a heart on the right side. What is defective?", o: ["The cilia", "The surfactant", "The elastic fibers", "The mucous glands"], why: "This is Kartagener syndrome.", s: "6" },
        { q: "What causes papillomas of the larynx?", o: ["HPV 6 and 11", "Epstein-Barr virus", "HHV8", "Cytomegalovirus"], why: "Epstein-Barr virus belongs to nasopharyngeal carcinoma.", s: "15, 22" },
        { q: "A mucus plug blocks a bronchus after surgery. What follows?", o: ["Resorption atelectasis", "Compression atelectasis", "Contraction atelectasis", "Pulmonary infarct"], why: "The air behind the plug is absorbed. Only contraction atelectasis can't be reversed.", s: "33" },
        { q: "Which emphysema do you find in the lower zones of a 40-year-old nonsmoker?", o: ["Panacinar", "Centriacinar", "Distal acinar", "Irregular"], why: "Think of α1-antitrypsin deficiency.", s: "52" },
        { q: "What defines chronic bronchitis?", o: ["Productive cough for 3 months in 2 consecutive years", "Dry cough for 8 weeks", "FEV1 below 50%", "A Reid index of 0.4"], why: "It is a clinical definition. A Reid index of 0.4 is normal.", s: "59, 61" },
        { q: "Which cytokine calls eosinophils into the airways in asthma?", o: ["IL-5", "IL-4", "IL-13", "IL-8"], why: "IL-8 attracts neutrophils, as in ARDS.", s: "38, 64" },
        { q: "A stone cutter has nodules in the upper lobes and lymph nodes with a thin shell of calcium. Which infection is more likely now?", o: ["Tuberculosis", "Aspergillosis", "Pneumocystis pneumonia", "Klebsiella pneumonia"], why: "Eggshell calcification points to silicosis.", s: "95" },
        { q: "Which X-ray is typical for sarcoidosis?", o: ["Enlarged hilar nodes on both sides", "A cavity in the apex", "An air-fluid level", "A wedge at the pleura"], why: "Calcium in the blood can be high because macrophages make active vitamin D.", s: "102, 107" },
        { q: "Where do most pulmonary emboli come from?", o: ["Deep leg veins", "The right atrium", "Pelvic arteries", "Superficial arm veins"], why: "More than 95% come from the deep leg veins.", s: "122" },
        { q: "A young man coughs blood and has kidney failure. Antibodies bind to collagen IV. What is it?", o: ["Goodpasture syndrome", "Granulomatosis with polyangiitis", "Idiopathic hemosiderosis", "Microscopic polyangiitis"], why: "The target is the α3 chain.", s: "131" },
        { q: "Which stage of lobar pneumonia comes right after red hepatization?", o: ["Gray hepatization", "Congestion", "Resolution", "Organization"], why: "Order: congestion, red, gray, resolution.", s: "141" },
        { q: "An alcoholic coughs up thick, jelly-like sputum. Which germ do you suspect?", o: ["Klebsiella pneumoniae", "Mycoplasma pneumoniae", "Streptococcus pneumoniae", "Legionella pneumophila"], why: "The slides call thick, gelatinous sputum characteristic, above all in chronic alcoholics.", s: "146" },
        { q: "A patient with AIDS has foamy pink material in the alveoli. What is it?", o: ["Pneumocystis pneumonia", "Alveolar proteinosis", "Cytomegalovirus pneumonia", "Pulmonary edema"], why: "Cytomegalovirus shows owl's eye inclusions.", s: "171, 172" },
        { q: "Hyphae without septa that branch at right angles belong to", o: ["Mucor", "Aspergillus", "Candida", "Cryptococcus"], why: "Aspergillus has septa and acute angles.", s: "173" },
        { q: "A smoker has high calcium and a central tumor with keratin. Which substance raises the calcium?", o: ["PTH-related peptide", "ACTH", "ADH", "Calcitonin"], why: "Squamous cell carcinoma makes it. ACTH and ADH come from small cell carcinoma.", s: "183, 197" },
        { q: "Which lung cancer is most common in people who never smoked?", o: ["Adenocarcinoma", "Small cell carcinoma", "Squamous cell carcinoma", "Large cell carcinoma"], why: "The slides call it the most common type in women and nonsmokers.", s: "177, 188" },
        { q: "A man has pain on the ulnar side of the arm and a small pupil with a drooping lid. Where is the tumor?", o: ["Lung apex", "Main bronchus", "Pleura at the base", "Posterior mediastinum"], why: "This is a Pancoast tumor with Horner syndrome.", s: "195" }
      ]
    },
    {
      title: "Section B: written answers", type: "written",
      items: [
        { q: "Compare centriacinar and panacinar emphysema: cause, part of the acinus and place in the lung.", m: 6, s: "51, 52", p: [["Centriacinar: smoking", 1], ["Centriacinar: central part (respiratory bronchioles)", 1], ["Centriacinar: upper lobes", 1], ["Panacinar: α1-antitrypsin deficiency", 1], ["Panacinar: the whole acinus", 1], ["Panacinar: lower zones", 1]] },
        { q: "Compare primary and secondary tuberculosis: who gets it, where it sits, and what you see.", m: 6, s: "158 to 164", p: [["Primary: a person without earlier contact", 1], ["Primary: near the pleura, lower part of the upper lobe or upper part of the lower lobe", 1], ["Primary: Ghon complex, focus plus lymph node", 1], ["Secondary: a person who was infected before (reactivation)", 1], ["Secondary: apex of the upper lobes", 1], ["Secondary: cavities", 1]] },
        { q: "Name four findings in asthma, in the bronchial wall or in the mucus.", m: 4, s: "69, 70", p: [["Curschmann spirals", 1], ["Charcot-Leyden crystals", 1], ["Thick basement membrane or eosinophils in the wall", 1], ["More smooth muscle, larger glands or more goblet cells", 1]] },
        { q: "A shipbuilder has pleural plaques. Name the dust, the typical structure in the biopsy, the lung zone and two tumors he can get.", m: 5, s: "96 to 99, 210", p: [["Asbestos", 1], ["Asbestos bodies: golden brown beaded rods", 1], ["Lower lobes, under the pleura", 1], ["Lung carcinoma", 1], ["Malignant mesothelioma, 25 to 40 years later", 1]] }
      ]
    }
  ]
};
