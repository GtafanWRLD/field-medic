// The list of subjects and lectures. A lecture without a content file yet shows as "not written yet".
// slides = number of slides in the lecture file, so every "slide 12" on the site can be found again.
module.exports = [
  {
    id: "pharm", title: "Pharmacology",
    blurb: "Autonomic, heart, lung and kidney drugs: how they work, what they treat and what goes wrong.",
    chapters: [
      { id: "sympathomimetics", title: "Sympathomimetics", slides: 26 },
      { id: "sympatholytics", title: "Sympatholytics", slides: 25 },
      { id: "vasopeptides", title: "Vasoactive peptides", slides: 103 },
      { id: "heartfailure", title: "Drugs used in heart failure", slides: 23 },
      { id: "nitricoxide", title: "Nitric oxide", slides: 40 },
      { id: "respdrugs", title: "Respiratory system pharmacology", slides: 41 },
      { id: "cough", title: "Antitussives and expectorants", slides: 15 },
      { id: "serotonin", title: "Serotonin and histamine drugs", slides: 42 },
      { id: "cholinomimetics", title: "Cholinoceptor activators and cholinesterase inhibitors", slides: 46 },
      { id: "anticholinergics", title: "Cholinoceptor blockers", slides: 46 },
      { id: "antihypertensives", title: "Antihypertensive drugs", slides: 49 },
      { id: "antiarrhythmics", title: "Antiarrhythmic and antianginal drugs", slides: 48 },
      { id: "lipids", title: "Lipid-lowering drugs", slides: 48 },
      { id: "diuretics", title: "Diuretics, fluids and electrolytes", slides: 48 }
    ]
  },
  {
    id: "path", title: "Pathology",
    blurb: "Vessels, heart and lungs: how disease starts, what it looks like and how it shows up in a patient.",
    chapters: [
      { id: "vessels", title: "Blood vessels", slides: 200 },
      { id: "heart", title: "The heart", slides: 134 },
      { id: "lungs", title: "Respiratory system", slides: 215 },
      { id: "labrevision", title: "Lab revision cases", slides: 144 }
    ]
  },
  {
    id: "micro", title: "Microbiology",
    blurb: "Parasites, blood and tissue protozoa, hemorrhagic fever viruses and the arthropods that carry them.",
    chapters: [
      { id: "parasitology", title: "Introduction to medical parasitology", slides: 38 },
      { id: "protozoa", title: "Blood and tissue protozoa", slides: 92 },
      { id: "vhf", title: "Viral hemorrhagic fevers", slides: 64 },
      { id: "arthropods", title: "Arthropods", slides: 50 }
    ]
  }
];
