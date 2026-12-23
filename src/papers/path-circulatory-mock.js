// A mock exam written from the lecture slides. It is not a real past paper, and the site says so.
module.exports = {
  id: "path-circulatory-mock", subject: "path", kind: "mock", title: "Vessels and heart mock", minutes: 45,
  from: "Written from the slides of Pathology 1 and 2",
  sections: [
    {
      title: "Section A: choose one answer", type: "mcq", each: 1,
      items: [
        { q: "A 45-year-old man has a sudden severe headache and blood in the subarachnoid space. Which vessel problem is most likely?", o: ["Ruptured berry aneurysm", "Fibromuscular dysplasia", "Arteriovenous fistula", "Giant cell arteritis"], why: "Berry aneurysm rupture causes subarachnoid hemorrhage.", s: "16 in lecture 1" },
        { q: "The renal artery of a young woman looks like a string of beads. What is the result?", o: ["Hypertension", "Low blood pressure", "High-output heart failure", "Hematuria from vasculitis"], why: "Fibromuscular dysplasia narrows the renal artery.", s: "16 in lecture 1" },
        { q: "Which plaque is most likely to rupture?", o: ["Thin cap, large lipid core, much inflammation", "Thick cap, small core, little inflammation", "Fatty streak without a core", "Calcium in the media only"], why: "Vulnerable plaques are often not the ones that narrow the lumen most.", s: "88, 89 in lecture 1" },
        { q: "Where is an aneurysm from atherosclerosis found most often?", o: ["Abdominal aorta below the renal arteries", "Ascending aorta", "Aortic arch", "Pulmonary trunk"], why: "The typical patient is a male smoker over 50.", s: "102 in lecture 1" },
        { q: "A tall man with long fingers has a dissection of the ascending aorta. Which protein is defective?", o: ["Fibrillin", "Type III collagen", "Titin", "Transthyretin"], why: "This is Marfan syndrome. Type III collagen is the defect in vascular Ehlers-Danlos.", s: "98 in lecture 1" },
        { q: "Which vasculitis spares the lungs, has no ANCA and is linked to hepatitis B in some patients?", o: ["Polyarteritis nodosa", "Granulomatosis with polyangiitis", "Microscopic polyangiitis", "Eosinophilic granulomatosis with polyangiitis"], why: "The other three are ANCA-associated.", s: "134, 144 in lecture 1" },
        { q: "A child has had fever for days, red eyes, red lips and a rash. What is the main danger?", o: ["Coronary artery aneurysm", "Blindness", "Gangrene of the fingers", "Lung cavities"], why: "This is Kawasaki disease. It is treated with IV immunoglobulin and aspirin.", s: "138 to 140 in lecture 1" },
        { q: "A man has nosebleeds, lung cavities and rapidly worsening kidney function. Which antibody do you expect?", o: ["PR3-ANCA", "MPO-ANCA", "Anti-collagen IV", "Anti-GM-CSF"], why: "This is granulomatosis with polyangiitis.", s: "144 to 151 in lecture 1" },
        { q: "Years after a mastectomy the swollen arm shows a dark, fast-growing tumor. What is it?", o: ["Angiosarcoma", "Glomus tumor", "Cystic hygroma", "Capillary hemangioma"], why: "This is Stewart-Treves syndrome.", s: "194 in lecture 1" },
        { q: "What is the most common cause of right-sided heart failure?", o: ["Left-sided heart failure", "Pulmonary embolism", "Tricuspid stenosis", "Myocarditis"], why: "Back-pressure from the left side loads the right ventricle.", s: "11 in lecture 2" },
        { q: "A child with a ventricular septal defect becomes blue years later. What happened?", o: ["The shunt reversed because of pulmonary hypertension", "The defect closed", "The aorta became narrow", "The ductus reopened"], why: "This is Eisenmenger syndrome.", s: "17 in lecture 2" },
        { q: "An artery is blocked. After what time is the damage to the heart muscle irreversible?", o: ["20 to 40 minutes", "1 to 2 minutes", "6 to 12 hours", "3 to 7 days"], why: "The muscle stops contracting within about a minute, but early changes are reversible.", s: "35, 36 in lecture 2" },
        { q: "Five days after an infarct a man suddenly has low pressure and blood in the pericardium. What happened?", o: ["Free wall rupture", "Dressler syndrome", "Ventricular aneurysm", "Papillary muscle fibrosis"], why: "Rupture happens mostly at 3 to 7 days, when the wall is softest.", s: "54 in lecture 2" },
        { q: "Which vegetation is large, crumbly and destroys the valve?", o: ["Infective endocarditis", "Acute rheumatic endocarditis", "Marantic endocarditis", "Libman-Sacks endocarditis"], why: "The other three have sterile vegetations.", s: "80, 87, 88 in lecture 2" },
        { q: "A man who injects drugs has fever and septic lung emboli. Which germ and valve are typical?", o: ["Staphylococcus aureus, tricuspid", "Viridans streptococci, mitral", "Staphylococcus epidermidis, aortic", "HACEK group, pulmonic"], why: "The right side is hit first by germs from the veins.", s: "81, 82 in lecture 2" },
        { q: "A young athlete dies during a match. The septum is very thick and the fibers are in disarray. Which proteins are mutated?", o: ["Sarcomere proteins", "Fibrillin", "Desmosome proteins", "Transthyretin"], why: "This is hypertrophic cardiomyopathy, most often from β-myosin heavy chain.", s: "106, 107 in lecture 2" },
        { q: "A child with tuberous sclerosis has a heart tumor. What do you expect?", o: ["Rhabdomyoma with spider cells", "Myxoma", "Angiosarcoma", "Fibroelastoma"], why: "Rhabdomyoma is the most common primary heart tumor in children.", s: "128, 130 in lecture 2" },
        { q: "Which valve lesion is the most common congenital one?", o: ["Bicuspid aortic valve", "Mitral stenosis", "Pulmonic atresia", "Tricuspid atresia"], why: "It calcifies earlier than a normal valve.", s: "67 in lecture 2" }
      ]
    },
    {
      title: "Section B: written answers", type: "written",
      items: [
        { q: "Name the four features of tetralogy of Fallot. Which way does the blood flow through the defect, and what are two results of long-lasting cyanosis?", m: 7, s: "18 to 20 in lecture 2", p: [["Ventricular septal defect", 1], ["Subpulmonic stenosis", 1], ["Overriding aorta", 1], ["Right ventricular hypertrophy", 1], ["From right to left, so blood with little oxygen reaches the body", 1], ["First result: clubbing, polycythemia or paradoxical embolism", 1], ["Second result from the same list", 1]] },
        { q: "Describe what you see in the heart muscle one day, three days, one week and two months after an infarction.", m: 4, s: "43 to 47 in lecture 2", p: [["One day: coagulative necrosis or wavy fibers, first neutrophils", 1], ["Three days: many neutrophils, nuclei lost", 1], ["One week: macrophages remove dead fibers", 1], ["Two months: dense collagen scar", 1]] },
        { q: "Compare hyaline and hyperplastic arteriolosclerosis: setting, picture, and one effect on the kidney.", m: 5, s: "39, 40 in lecture 1", p: [["Hyaline: benign hypertension, old age or diabetes", 1], ["Hyaline: even pink thick wall with a narrow lumen", 1], ["Hyperplastic: severe or malignant hypertension", 1], ["Hyperplastic: concentric onion-skin layers", 1], ["Kidney: slow scarring (hyaline), or fibrinoid necrosis and flea-bitten kidney (hyperplastic)", 1]] },
        { q: "Name the five major Jones criteria and explain how a sore throat can damage the heart.", m: 7, s: "73 to 78 in lecture 2", p: [["Carditis", 1], ["Migratory polyarthritis", 1], ["Subcutaneous nodules", 1], ["Erythema marginatum", 1], ["Sydenham chorea", 1], ["Antibodies or T cells against streptococcal M protein", 1], ["They cross-react with proteins of the heart", 1]] }
      ]
    }
  ]
};
