// A mock exam written from the lecture slides. It is not a real past paper, and the site says so.
module.exports = {
  id: "pharm-hf-mock", subject: "pharm", kind: "mock", title: "Heart failure mock", minutes: 25,
  from: "Written from the Pharmacology 4 slides",
  sections: [
    {
      title: "Section A: choose one answer", type: "mcq", each: 1,
      items: [
        { q: "Which pair of values describes digoxin?", o: ["Oral bioavailability 60 to 75%, half-life 36 to 40 h", "Oral bioavailability 10 to 20%, half-life 2 to 4 h", "Oral bioavailability 60 to 75%, half-life 2 to 4 h", "Oral bioavailability 100%, half-life 7 days"], why: "Digoxin: 60 to 75% oral bioavailability and a half-life of 36 to 40 h.", s: "11" },
        { q: "Which drug raises BNP by stopping its breakdown?", o: ["Sacubitril", "Nesiritide", "Losartan", "Milrinone"], why: "Sacubitril inhibits neprilysin. Nesiritide is BNP itself.", s: "23" },
        { q: "Digoxin slows the ventricular rate in atrial fibrillation mainly by acting on the", o: ["AV node, through a vagal effect", "SA node, by blocking beta receptors", "Purkinje system, by slowing conduction", "Ventricular muscle, by lowering calcium"], why: "The effect on the AV node is largely parasympathetic: slower conduction and a longer refractory period.", s: "15 to 17" },
        { q: "Which drug should not be used in chronic heart failure because it increases mortality?", o: ["Milrinone", "Eplerenone", "Captopril", "Metoprolol"], why: "PDE inhibitors have been shown to increase morbidity and mortality in chronic failure.", s: "22" },
        { q: "Delayed afterdepolarizations in digitalis toxicity are caused by", o: ["Intracellular calcium overload", "Low intracellular sodium", "Potassium leaving the cell too fast", "Blocked sodium channels"], why: "Calcium overload causes delayed afterdepolarizations, which can trigger extrasystoles, tachycardia or fibrillation.", s: "15" },
        { q: "Which drug is sometimes enough on its own in mild chronic failure, although loop agents are usually preferred?", o: ["Hydrochlorothiazide", "Digitoxin", "Nitroprusside", "Dopamine"], why: "Thiazides such as hydrochlorothiazide are sometimes sufficient for mild chronic failure.", s: "20" },
        { q: "Vasodilators can work dramatically in heart failure when a major cause is", o: ["High afterload", "Low preload", "Low potassium", "Slow AV conduction"], why: "The slide's example is continuing hypertension just after a myocardial infarction.", s: "23" },
        { q: "How does NCX move ions?", o: ["One calcium out for three sodium in", "Three calcium out for one sodium in", "One calcium in for three sodium out", "Two potassium in for three sodium out"], why: "NCX pumps one calcium out in exchange for three sodium moving in.", s: "12" }
      ]
    },
    {
      title: "Section B: written answers", type: "written",
      items: [
        { q: "Describe the electrical effects of digoxin on the heart: the early ECG changes and the toxic effects.", m: 6, s: "15", p: [["Longer PR interval because AV conduction slows", 1], ["Flattened T wave", 1], ["Later: shorter QT, T-wave inversion or ST depression (any one)", 1], ["Toxic: increased automaticity from calcium overload", 1], ["Delayed afterdepolarizations", 1], ["These cause extrasystoles, tachycardia or fibrillation (or bigeminy)", 1]] },
        { q: "Explain why beta agonists help in acute heart failure while beta blockers help in chronic heart failure.", m: 4, s: "9, 21, 22", p: [["Beta agonists raise contractility when systolic function is markedly depressed", 1], ["Beta agonists don't suit long-term use: tolerance, no oral efficacy or arrhythmias (any one)", 1], ["Beta blockers reduce excessive sympathetic stimulation and slow progression of chronic failure", 1], ["Beta blockers are of no value in acute failure and may be harmful", 1]] },
        { q: "Name three interactions or ion changes that increase the risk of digitalis toxicity, and explain one of them.", m: 4, s: "18", p: [["First correct factor: low potassium, low magnesium, high calcium, quinidine, or loop diuretics/thiazides", 1], ["Second correct factor from the same list", 1], ["Third correct factor from the same list", 1], ["A correct explanation of one, e.g. low potassium increases digoxin binding to Na⁺/K⁺ ATPase, or quinidine reduces digoxin clearance", 1]] }
      ]
    }
  ]
};
