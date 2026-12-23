// A mock exam written from the lecture slides. It is not a real past paper, and the site says so.
module.exports = {
  id: "pharm-autonomic-mock", subject: "pharm", kind: "mock", title: "Autonomic drugs mock", minutes: 35,
  from: "Written from the slides of Pharmacology 1, 2, 9 and 10",
  sections: [
    {
      title: "Section A: choose one answer", type: "mcq", each: 1,
      items: [
        { q: "Dopamine is infused at a low dose. Which receptor responds first?", o: ["D1", "α1", "β1", "α2"], why: "From low to high dose: D1, then β, then α.", s: "10 in lecture 1" },
        { q: "A patient gets atropine and then norepinephrine. What happens to the heart rate?", o: ["It rises", "It falls", "It doesn't change", "It becomes irregular at once"], why: "The vagal reflex is blocked, so the direct β1 effect shows.", s: "12 in lecture 1" },
        { q: "Which drug raises norepinephrine by blocking its reuptake?", o: ["Cocaine", "Phenylephrine", "Clonidine", "Midodrine"], why: "Cocaine blocks NET and DAT. The other three act directly on receptors.", s: "2, 26 in lecture 1" },
        { q: "A woman collapses after a bee sting with low pressure and wheezing. What comes first?", o: ["Epinephrine", "An H1 antihistamine", "Phenylephrine", "Isoproterenol"], why: "Antihistamines are slower and less effective.", s: "14 in lecture 1" },
        { q: "Which eye drops lower pressure in glaucoma, probably by making less aqueous humor?", o: ["Brimonidine", "Phenylephrine", "Tropicamide", "Cyclopentolate"], why: "Brimonidine is an α2 agonist. The other three widen the pupil.", s: "7, 16 in lecture 1" },
        { q: "Why is the action of phenoxybenzamine so long?", o: ["It binds covalently", "Its half-life is 48 h", "It is stored in fat", "It has active metabolites"], why: "Its half-life is short, but the receptor stays blocked until it is replaced.", s: "5 in lecture 2" },
        { q: "After alpha blockade, a large dose of epinephrine makes the pressure fall. Which receptor is responsible?", o: ["β2", "β1", "α2", "M3"], why: "With α blocked, β2 vasodilation is left. This is epinephrine reversal.", s: "8 in lecture 2" },
        { q: "A man takes his first prazosin tablet and faints on standing up. How could this have been avoided?", o: ["Small first dose at bedtime", "Taking it with a nitrate", "A double dose in the morning", "Adding phenoxybenzamine"], why: "The first-dose effect is orthostatic hypotension.", s: "18 in lecture 2" },
        { q: "Which beta blocker is right when you need an effect that ends within minutes?", o: ["Esmolol", "Nadolol", "Propranolol", "Atenolol"], why: "Its half-life is about 10 minutes, and it is given IV.", s: "24 in lecture 2" },
        { q: "Which beta blocker also releases nitric oxide from the endothelium?", o: ["Nebivolol", "Pindolol", "Labetalol", "Timolol"], why: "Labetalol also blocks α receptors, pindolol has partial agonist activity.", s: "21, 24 in lecture 2" },
        { q: "How does acetylcholine slow the heart?", o: ["M2 opens potassium channels", "M3 closes sodium channels", "Nn opens calcium channels", "M1 blocks the Na⁺/K⁺-ATPase"], why: "M2 is coupled to Gi/o.", s: "8 in lecture 9" },
        { q: "A patient can't empty the bladder after surgery. There is no obstruction. Which drug fits?", o: ["Bethanechol", "Oxybutynin", "Methacholine", "Trospium"], why: "Oxybutynin and trospium relax the bladder and would make it worse.", s: "17 in lecture 9" },
        { q: "Why is glycopyrrolate given with neostigmine at the end of anesthesia?", o: ["To limit bradycardia and secretions", "To speed up muscle recovery", "To stop awareness", "To block nicotinic receptors"], why: "Neostigmine raises acetylcholine everywhere, also at muscarinic receptors.", s: "25, 44 in lecture 9" },
        { q: "A farmer has small pupils, sweating, wheezing and muscle weakness after spraying. Which sign does atropine NOT correct?", o: ["Muscle weakness", "Wheezing", "Bronchial secretions", "Bradycardia"], why: "Weakness is a nicotinic effect. Pralidoxime is used to reactivate the enzyme.", s: "40, 42 in lecture 9" },
        { q: "A child has dry hot skin, wide pupils, a fast pulse and is confused after eating berries. Which group explains this?", o: ["Antimuscarinic", "Cholinesterase inhibitor", "Beta blocker", "α1 agonist"], why: "Dry skin separates it from sympathomimetic poisoning, where people sweat.", s: "18, 34 in lecture 10" },
        { q: "Which bladder drug is least likely to cause confusion in an old patient?", o: ["Trospium", "Oxybutynin", "Scopolamine", "Benztropine"], why: "Trospium hardly enters the brain.", s: "27 in lecture 10" },
        { q: "After succinylcholine a patient stays paralyzed for hours. What is the likely reason?", o: ["Lack of butyrylcholinesterase", "Too much sugammadex", "Hofmann elimination", "Low magnesium"], why: "This enzyme normally ends its effect.", s: "42, 43 in lecture 10" },
        { q: "Which drug encloses rocuronium and so ends the block?", o: ["Sugammadex", "Neostigmine", "Edrophonium", "Pralidoxime"], why: "Neostigmine only raises acetylcholine.", s: "46 in lecture 10" }
      ]
    },
    {
      title: "Section B: written answers", type: "written",
      items: [
        { q: "A patient has a pheochromocytoma and will have surgery. Which alpha blocker is used before surgery, why this one, and why can a reversible blocker fail?", m: 4, s: "3 to 6, 12 in lecture 2", p: [["Phenoxybenzamine", 1], ["It blocks α receptors irreversibly (covalent bond)", 1], ["The effect is long, about 48 h", 1], ["The tumor can release so much catecholamine that it overcomes a competitive block", 1]] },
        { q: "Describe organophosphate poisoning: mechanism, two muscarinic signs, one nicotinic sign, and the two drugs with what each one does.", m: 6, s: "37 to 42 in lecture 9", p: [["They phosphorylate and block acetylcholinesterase", 1], ["Two muscarinic signs, e.g. miosis, secretions, bronchospasm, bradycardia", 1], ["Nicotinic sign: fasciculations, weakness or paralysis", 1], ["Atropine blocks the muscarinic effects", 1], ["Atropine is titrated to ventilation and bronchial secretions", 1], ["Pralidoxime reactivates the enzyme before it ages", 1]] },
        { q: "Compare succinylcholine and rocuronium: type of block, how the effect ends, and one danger or special point for each.", m: 6, s: "38 to 46 in lecture 10", p: [["Succinylcholine: depolarizing block", 1], ["Ended by plasma butyrylcholinesterase", 1], ["Danger: hyperkalemia, malignant hyperthermia or prolonged apnea", 1], ["Rocuronium: nondepolarizing block", 1], ["Can be reversed with sugammadex (or neostigmine)", 1], ["Train-of-four ratio of at least 0.9 before extubation, or no pain relief and no sedation", 1]] },
        { q: "Explain why phenylephrine slows the heart although it is a sympathomimetic.", m: 3, s: "9, 12 in lecture 1", p: [["It constricts vessels through α1 receptors", 1], ["Blood pressure rises", 1], ["The baroreceptor reflex slows the heart through the vagus", 1]] }
      ]
    }
  ]
};
