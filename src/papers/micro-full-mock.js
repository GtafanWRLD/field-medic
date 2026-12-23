// A mock exam written from the lecture slides. It is not a real past paper, and the site says so.
module.exports = {
  id: "micro-full-mock", subject: "micro", kind: "mock", title: "Full microbiology mock", minutes: 50,
  from: "Written from the slides of all 4 Microbiology lectures",
  sections: [
    {
      title: "Section A: choose one answer", type: "mcq", each: 1,
      items: [
        { q: "In which host does a parasite go through sexual reproduction or its adult stage?", o: ["Definitive host", "Intermediate host", "Reservoir host", "Mechanical vector"], why: "Larval or asexual stages happen in the intermediate host.", s: "7 in lecture 1" },
        { q: "A stool sample is negative, but giardiasis is still likely. What is the reason to ask for two more samples?", o: ["Shedding can be intermittent", "The first sample is always negative", "Antibodies need time", "Cysts only appear at night"], why: "Three specimens over several days may improve detection.", s: "21 in lecture 1" },
        { q: "Which blood film shows the species of malaria and how many red cells are infected?", o: ["Thin film", "Thick film", "Buffy coat smear", "Wet mount"], why: "The thick film is more sensitive, but it only answers whether a parasite is there.", s: "31 in lecture 1" },
        { q: "A normal eosinophil count in a traveler with diarrhea means that", o: ["a parasite is still possible", "a parasite is excluded", "only helminths are possible", "the test was done too early"], why: "Eosinophilia is often absent in protozoal infections.", s: "16 in lecture 1" },
        { q: "A man had malaria a year ago and has fever again without new travel. Which species can do this from sleeping liver forms?", o: ["P. vivax", "P. falciparum", "P. malariae", "P. knowlesi"], why: "Only P. vivax and P. ovale form hypnozoites.", s: "4 in lecture 2" },
        { q: "Crescent-shaped gametocytes are found in the blood. Which parasite is it?", o: ["P. falciparum", "P. vivax", "P. malariae", "Babesia"], why: "Babesia shows the Maltese cross.", s: "24, 41 in lecture 2" },
        { q: "Which test do you need before you give primaquine?", o: ["G6PD test", "HIV test", "IgG avidity", "Kidney ultrasound"], why: "The slides ask for a quantitative G6PD test before primaquine or tafenoquine.", s: "27 in lecture 2" },
        { q: "What is the first drug for severe malaria?", o: ["Intravenous artesunate", "Oral mefloquine", "Oral primaquine", "Doxycycline alone"], why: "A complete oral regimen follows.", s: "27 in lecture 2" },
        { q: "A pregnant woman asks how to avoid toxoplasmosis. What is right?", o: ["Cook meat well and avoid cat litter", "Avoid mosquito bites", "Keep the nose above water", "Take pyrimethamine for nine months"], why: "Tissue cysts come from undercooked meat, oocysts from cat feces.", s: "34, 39 in lecture 2" },
        { q: "A man from a rural area in South America has a large heart and a wide esophagus. Which insect carries the parasite?", o: ["Reduviid bug", "Tsetse fly", "Sandfly", "Black fly"], why: "This is chronic Chagas disease, Trypanosoma cruzi.", s: "48, 53 in lecture 2" },
        { q: "How do African trypanosomes escape the antibodies?", o: ["They change their surface glycoproteins", "They hide in red cells", "They live in macrophages", "They form cysts in the brain"], why: "Leishmania is the one that lives in macrophages.", s: "59, 68 in lecture 2" },
        { q: "A healthy boy has meningoencephalitis a few days after swimming in a warm lake. How did the ameba get in?", o: ["Through the nose", "Through the skin", "With food", "Through the eye"], why: "Naegleria fowleri follows the olfactory nerves to the brain.", s: "84, 86 in lecture 2" },
        { q: "Which virus family has a positive-sense RNA genome?", o: ["Flaviviridae", "Filoviridae", "Arenaviridae", "Nairoviridae"], why: "Dengue and yellow fever viruses belong to it.", s: "5 in lecture 3" },
        { q: "A man has fever, low platelets and kidney injury after cleaning a shed full of rodent droppings. Which virus group is likely?", o: ["Hantaviruses", "Filoviruses", "Flaviviruses", "Nairoviruses"], why: "He breathed in contaminated particles.", s: "26, 27, 60 in lecture 3" },
        { q: "In dengue the fever goes down. Why must you watch the patient more closely now?", o: ["The critical phase with plasma leakage can start", "The virus now spreads through the air", "The kidneys always fail", "The antibody test turns negative"], why: "Follow platelets, hematocrit and the patient together.", s: "49, 50 in lecture 3" },
        { q: "Which infection can leave a patient with hearing loss?", o: ["Lassa fever", "Yellow fever", "Zika", "Rift Valley fever"], why: "It is sensorineural hearing loss.", s: "33 in lecture 3" },
        { q: "A tick is stuck in the skin. Why should you not burn it or cover it with chemicals?", o: ["It regurgitates and injects pathogens", "It dies too slowly", "It lays eggs in the skin", "It becomes resistant"], why: "The irritated tick empties its stomach contents into the bite.", s: "40 in lecture 4" },
        { q: "Which louse carries epidemic typhus?", o: ["Body louse", "Head louse", "Pubic louse", "All three"], why: "The body louse also carries trench fever and louse-borne relapsing fever.", s: "10 in lecture 4" },
        { q: "What is the main vector of Crimean-Congo hemorrhagic fever in Türkiye?", o: ["Hyalomma marginatum", "Ixodes ricinus", "Rhipicephalus sanguineus", "Ornithodoros"], why: "Ixodes carries Lyme disease, Rhipicephalus Mediterranean spotted fever.", s: "34, 37 in lecture 4" },
        { q: "A family itches at night and has fine burrows between the fingers. What is the first-line treatment?", o: ["Permethrin 5% cream", "Lindane", "Dimethicone", "Doxycycline"], why: "It is repeated after 7 to 14 days. Lindane is neurotoxic.", s: "41 to 43 in lecture 4" }
      ]
    },
    {
      title: "Section B: written answers", type: "written",
      items: [
        { q: "Follow Plasmodium from the mosquito bite back to the next mosquito. Name each stage and where it is.", m: 6, s: "5 to 7 in lecture 2", p: [["Sporozoites enter with the saliva of a female Anopheles", 1], ["They multiply in liver cells", 1], ["Merozoites infect red cells, which burst", 1], ["Some become gametocytes, which the mosquito takes up", 1], ["Sexual stage in the mosquito's gut (ookinete, oocyst)", 1], ["New sporozoites reach the salivary glands", 1]] },
        { q: "A farmer from central Anatolia has sudden fever, severe muscle pain and low platelets four days after a tick bite. Give the diagnosis, two other ways to catch it, the early test, the treatment and one way to protect staff.", m: 6, s: "15 to 21 in lecture 3", p: [["Crimean-Congo hemorrhagic fever", 1], ["Blood or tissue of infected livestock", 1], ["Blood or body fluids of patients", 1], ["Molecular test (RT-PCR) for viral RNA", 1], ["Supportive care with close monitoring, ribavirin benefit uncertain", 1], ["Separate the patient, or protect staff from blood, body fluids and sharps", 1]] },
        { q: "Explain mechanical and biological vectors with one example each. Then name three diseases and their arthropod.", m: 7, s: "4, 5, 45, 46 in lecture 4", p: [["Mechanical: carries the pathogen without any change in it", 1], ["Example: house fly", 1], ["Biological: the pathogen develops or multiplies in the arthropod", 1], ["Example: Anopheles and Plasmodium", 1], ["First correct disease with its arthropod, e.g. dengue and Aedes", 1], ["Second correct pair, e.g. leishmaniasis and sandfly", 1], ["Third correct pair, e.g. Lyme disease and Ixodes", 1]] },
        { q: "Compare Ebola virus and Lassa virus: family, animal source, and how people catch it.", m: 6, s: "31 to 33, 38, 39 in lecture 3", p: [["Ebola: Filoviridae", 1], ["Ebola: infected wildlife", 1], ["Ebola: direct contact with body fluids or contaminated materials", 1], ["Lassa: Arenaviridae", 1], ["Lassa: Mastomys rodents", 1], ["Lassa: contaminated food or home, or direct contact with body fluids", 1]] }
      ]
    }
  ]
};
