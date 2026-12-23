// Microbiology 1: Introduction to medical parasitology. Everything here comes from the 38 lecture slides.
module.exports = {
  id: "parasitology",
  notes: [
    {
      h: "What a parasite is", s: "2", b: `
<p>A <b>parasite</b> lives in or on a host and depends on that host. It benefits, and it may harm the host.</p>
<p><b>Medical parasitology</b> studies the parasites that infect humans and the diseases they cause. The effects go from <b>no symptoms at all</b> to severe disease.</p>
<p class="key">For every parasite, ask: which group, which host, how does it get in, and in which sample can I find it?</p>`
    },
    {
      h: "The three groups", s: "3 to 6", b: `
<div class="tbl"><table>
<thead><tr><th>Group</th><th>What it is</th><th>Remember</th></tr></thead>
<tbody>
<tr><td><b>Protozoa</b></td><td>Single-celled eukaryotes</td><td>Many can <b>multiply inside a human</b>. <i>Giardia</i>, <i>Entamoeba</i>, <i>Plasmodium</i></td></tr>
<tr><td><b>Helminths</b></td><td>Multicellular worms with eggs and larval stages</td><td><b>Nematodes</b> are roundworms. <b>Cestodes</b> and <b>trematodes</b> are flatworms</td></tr>
<tr><td><b>Arthropods</b></td><td>Ectoparasites or vectors</td><td><b>Lice and mites</b> live on the skin. Others carry pathogens from host to host</td></tr>
</tbody></table></div>
<p>Contact with a vector tells you which infections to think of.</p>`
    },
    {
      h: "Three kinds of host", s: "7", b: `
<div class="tbl"><table>
<thead><tr><th>Host</th><th>What happens in it</th></tr></thead>
<tbody>
<tr><td><b>Definitive host</b></td><td><b>Sexual reproduction</b> or the <b>adult</b> stage</td></tr>
<tr><td><b>Intermediate host</b></td><td><b>Larval</b> development or <b>asexual</b> stages</td></tr>
<tr><td><b>Reservoir host</b></td><td>Keeps the organism going in nature</td></tr>
</tbody></table></div>
<p>The picture on slide 7 shows a cycle with two intermediate hosts:</p>
<ol>
<li>The adult lives in a human (definitive host) and makes <b>eggs</b>.</li>
<li><b>First intermediate host</b>: a snail (<i>Bithynia</i>). Stages: miracidium, sporocyst, redia, cercaria.</li>
<li><b>Second intermediate host</b>: a cyprinid fish. Stage: <b>metacercaria</b>.</li>
<li>From there the parasite goes back to a human, or to a dog or cat, the <b>reservoir hosts</b>.</li>
</ol>`
    },
    {
      h: "Life cycles: infective and diagnostic stage", s: "8", b: `
<div class="two">
<div><h4>Infective stage</h4><p>The stage that <b>enters</b> a susceptible host.</p></div>
<div><h4>Diagnostic stage</h4><p>The stage you can <b>find in a clinical sample</b>.</p></div>
</div>
<p class="key">The infective and the diagnostic stage may be two different stages.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Direct life cycle</th><th>Indirect life cycle</th></tr></thead>
<tbody>
<tr><td>Hosts</td><td>Only a definitive host</td><td>Definitive <b>and intermediate</b> host, e.g. a snail</td></tr>
<tr><td>After the eggs leave in feces</td><td>They develop in the environment</td><td>They develop in the intermediate host</td></tr>
</tbody></table></div>`
    },
    {
      h: "Protozoa: trophozoite and cyst", s: "9, 22", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Trophozoite</th><th>Cyst</th></tr></thead>
<tbody>
<tr><td>What it does</td><td><b>Active</b>: feeds and multiplies</td><td><b>Resistant</b>: survives in the environment</td></tr>
<tr><td>Step in the cycle</td><td>Replicates in the host</td><td>Passed in feces and swallowed by the next host</td></tr>
<tr><td>Found mostly in</td><td><b>Watery</b> stool</td><td><b>Formed</b> stool</td></tr>
</tbody></table></div>
<p>Not all protozoa form cysts.</p>`
    },
    {
      h: "Helminth stages and the schistosome example", s: "10", b: `
<p>Common stages are <b>egg, larva and adult</b>. Which one matters depends on the species and the place of infection. Some larvae <b>migrate through tissue</b>.</p>
<p>The picture on slide 10 shows <i>Schistosoma</i>:</p>
<ol>
<li>Eggs reach water in feces or urine and hatch: <b>miracidia</b>.</li>
<li>Miracidia enter a <b>snail</b> and become sporocysts.</li>
<li>The snail releases <b>cercariae</b>. This is the <b>infective stage</b>. They swim freely and <b>penetrate the skin</b>.</li>
<li>They lose their tails and become <b>schistosomulae</b>, which travel in the circulation.</li>
<li>They mature into adults in the portal blood of the liver.</li>
<li>Paired adults move to the veins of the bowel and rectum or of the <b>bladder</b> and lay eggs, the <b>diagnostic stage</b>.</li>
</ol>
<p><i>S. mansoni</i> and <i>S. japonicum</i>: eggs in <b>feces</b>. <i>S. haematobium</i>: eggs in <b>urine</b>.</p>`
    },
    {
      h: "How people get infected", s: "11, 12", b: `
<div class="two">
<div><h4>Routes</h4><ul><li><b>Ingestion</b>: contaminated food or water</li><li><b>Skin penetration</b></li><li><b>Arthropod bites</b></li><li>Sexual</li><li>Congenital</li></ul></div>
<div><h4>What to ask</h4><ul><li>Travel and residence, <b>also travel long ago</b></li><li>Food, water, soil and freshwater</li><li>Contact with animals</li><li>Occupation</li><li>Immune status</li></ul></div>
</div>`
    },
    {
      h: "How parasites cause disease", s: "13, 14", b: `
<ul>
<li>Direct invasion and <b>tissue damage</b>.</li>
<li><b>Inflammation</b> and immune-mediated injury.</li>
<li>Loss of <b>nutrients</b>, loss of <b>blood</b>, or mechanical <b>obstruction</b>.</li>
</ul>
<h4>What decides how bad it gets</h4>
<div class="two">
<div><p><b>The parasite</b>: species, stage, burden (how many), site, duration. Also virulence factors, dose and immune evasion.</p></div>
<div><p><b>The host</b>: immune status, age, nutrition. Also genetics and other diseases.</p></div>
</div>
<p>The result can be no infection, infection without symptoms, mild illness, severe illness or death.</p>`
    },
    {
      h: "Nine infections and their clue", s: "13", b: `
<div class="tbl"><table>
<thead><tr><th>Infection</th><th>Typical picture</th></tr></thead>
<tbody>
<tr><td>Malaria</td><td>Fever, chills, sweating, weakness</td></tr>
<tr><td>Giardiasis</td><td><b>Greasy</b> diarrhea, bloating, cramps</td></tr>
<tr><td>Amoebiasis</td><td>Abdominal pain with <b>bloody</b> diarrhea</td></tr>
<tr><td>Ascariasis</td><td>Abdominal pain or <b>intestinal blockage</b></td></tr>
<tr><td>Pinworm</td><td>Strong <b>anal itching at night</b></td></tr>
<tr><td>Hookworm</td><td><b>Anemia</b>, weakness, abdominal symptoms</td></tr>
<tr><td>Tapeworm</td><td>Abdominal discomfort or passing <b>worm segments</b></td></tr>
<tr><td>Toxoplasmosis</td><td>Usually mild, but important in <b>pregnancy</b></td></tr>
<tr><td>Schistosomiasis</td><td><b>Blood in urine</b> or bowel symptoms</td></tr>
</tbody></table></div>`
    },
    {
      h: "When to suspect a parasite, and eosinophilia", s: "15, 16", b: `
<ul>
<li>Gut symptoms that <b>last</b> after a relevant exposure.</li>
<li><b>Fever after travel</b> to an endemic area.</li>
<li><b>Eosinophilia</b>, or organ findings nobody can explain.</li>
</ul>
<h4>Eosinophilia is a clue with limits</h4>
<ul>
<li>Common with <b>helminths that invade tissue</b>.</li>
<li>Often <b>absent in protozoal</b> infections.</li>
<li>A <b>normal count doesn't exclude</b> a parasite.</li>
</ul>`
    },
    {
      h: "Choosing the specimen", s: "17, 18, 20, 28, 29", b: `
<p>Link the symptoms and the exposure to a likely site, choose the specimen for the parasite you suspect, and <b>tell the lab your clinical question</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Specimen</th><th>For</th></tr></thead>
<tbody>
<tr><td>Stool</td><td>Many intestinal protozoa and helminths</td></tr>
<tr><td>Blood</td><td><b>Malaria</b> and other blood parasites</td></tr>
<tr><td>Perianal sample</td><td>Pinworm</td></tr>
<tr><td>Urine</td><td>Selected parasites</td></tr>
<tr><td>Tissue or aspirate</td><td>Parasites that live in tissue</td></tr>
</tbody></table></div>
<p>The life cycle tells you the right <b>site and time</b>.</p>
<p><b>Collecting stool</b>: clean, leakproof container, <b>no urine or water</b> in it. Follow the lab's instructions. Examine it quickly or preserve it, so the shape of the parasite is kept.</p>`
    },
    {
      h: "Stool examination", s: "19, 21 to 25", b: `
<p>You can find protozoal cysts, trophozoites or oocysts, helminth eggs and larvae, and sometimes adult worms or <b>proglottids</b> (segments).</p>
<p class="key">Shedding can be intermittent, so one negative sample may miss the infection. Three specimens over several days may improve detection.</p>
<div class="tbl"><table>
<thead><tr><th>Method</th><th>What it is good for</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>Looking with the eye</td><td>Consistency, blood, mucus, worms or segments</td><td>Rarely gives the cause</td></tr>
<tr><td>Wet mount, <b>saline</b></td><td><b>Motile</b> organisms</td><td>May miss a low burden</td></tr>
<tr><td>Wet mount, <b>iodine</b></td><td><b>Internal structures</b></td><td>May miss a low burden</td></tr>
<tr><td><b>Concentration</b></td><td>Few organisms</td><td>Works differently for each stage</td></tr>
<tr><td>Permanent stain</td><td>Shape of protozoa</td><td></td></tr>
<tr><td><b>Modified acid-fast</b></td><td>Selected <b>coccidia</b></td><td>Must be requested</td></tr>
</tbody></table></div>
<h4>Two ways to concentrate</h4>
<ul>
<li><b>Sedimentation</b> (formalin and ethyl acetate): parasites are in the <b>sediment at the bottom</b>. Widely used in routine work.</li>
<li><b>Flotation</b> (zinc sulfate): parasites <b>float to the top</b>, under the coverglass.</li>
</ul>`
    },
    {
      h: "Antigen tests and PCR in stool", s: "26, 27", b: `
<ul>
<li><b>Antigen detection</b> finds parasite antigens. Available for selected organisms such as <i>Giardia</i> and <i>Cryptosporidium</i>. What a negative result means depends on the assay and the timing.</li>
<li><b>PCR</b> finds parasite <b>nucleic acid</b>. Panels don't all include the same organisms. A positive result still has to fit the patient.</li>
</ul>`
    },
    {
      h: "Perianal tape test", s: "28, 35, 37", b: `
<p>Used mainly for <b><i>Enterobius vermicularis</i></b> (pinworm). Typical patient: a child with <b>itching around the anus at night</b>, and someone else at home has it too.</p>
<ul>
<li>Collect it <b>in the morning, before washing or using the toilet</b>.</li>
<li>Touch the sticky side of the tape to the perianal skin several times, then smooth it onto a glass slide.</li>
<li>Repeat it: the chance of finding the parasite goes up.</li>
</ul>`
    },
    {
      h: "Blood films and serology", s: "30 to 32", b: `
<p class="key">Fever after travel to a malaria area is urgent: arrange malaria blood films at once.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Thick film</th><th>Thin film</th></tr></thead>
<tbody>
<tr><td>Question</td><td><b>Is a parasite there?</b></td><td><b>Which species, and how many?</b></td></tr>
<tr><td>Strength</td><td>More <b>sensitive</b></td><td>Morphology, species, <b>parasitemia</b></td></tr>
</tbody></table></div>
<p>Both need a trained person. A <b>rapid antigen test</b> can be added to microscopy.</p>
<p><b>Serology</b> detects the <b>host's antibodies</b>. It helps in selected tissue infections. Antibodies may stay after the infection is over, so a positive test doesn't prove a current infection.</p>`
    },
    {
      h: "A negative result", s: "33", b: `
<p>A negative result makes the infection <b>less likely, but may not exclude it</b>. A false negative can happen when:</p>
<ul>
<li>the parasite <b>burden is low</b>,</li>
<li><b>shedding is intermittent</b>,</li>
<li>the <b>sample was not suitable</b>.</li>
</ul>
<p>Think about the specimen, the timing and what the test covers. Then repeat it or use another method.</p>`
    },
    {
      h: "The three cases", s: "34 to 37", b: `
<div class="tbl"><table>
<thead><tr><th>Story</th><th>Test</th></tr></thead>
<tbody>
<tr><td>Traveler, bloating and long-lasting loose stools after <b>untreated stream water</b></td><td>Stool testing for <b><i>Giardia</i></b></td></tr>
<tr><td>Child with <b>anal itching at night</b>, a household contact has it too</td><td><b>Perianal tape test</b></td></tr>
<tr><td><b>Fever after travel</b> to a malaria area</td><td><b>Urgent malaria blood films</b></td></tr>
</tbody></table></div>`
    }
  ],
  cards: [
    ["What is a parasite?", "An organism that lives in or on a host, depends on it, benefits from it and may harm it.", "2"],
    ["Three groups of parasites of medical importance", "Protozoa, helminths, arthropods.", "3"],
    ["Protozoa", "Single-celled eukaryotes. Many can multiply within a human host.", "4"],
    ["Three protozoa named as examples", "Giardia, Entamoeba, Plasmodium.", "4"],
    ["Nematodes", "Roundworms.", "5"],
    ["Which two worm groups are flatworms?", "Cestodes and trematodes.", "5"],
    ["Two arthropods that live on the skin", "Lice and mites.", "6"],
    ["Definitive host", "The host with sexual reproduction or the adult stage.", "7"],
    ["Intermediate host", "The host with larval development or asexual stages.", "7"],
    ["Reservoir host", "A host that maintains the organism in nature.", "7"],
    ["Infective stage", "The stage that enters a susceptible host.", "8"],
    ["Diagnostic stage", "The stage that can be detected in a clinical sample.", "8"],
    ["Direct or indirect life cycle: what is the difference?", "Only the indirect cycle needs an intermediate host.", "8"],
    ["Trophozoite", "The active form that feeds or multiplies.", "9"],
    ["Cyst", "The environmentally resistant stage in many protozoa.", "9"],
    ["Do all protozoa form cysts?", "No.", "9"],
    ["Schistosoma: infective stage and route", "Cercaria from a snail. It penetrates the skin in water.", "10"],
    ["Which Schistosoma species has eggs in urine?", "S. haematobium.", "10"],
    ["Three common stages of a helminth", "Egg, larva, adult.", "10"],
    ["Five routes of parasite transmission", "Ingestion, skin penetration, arthropod bites, sexual, congenital.", "11"],
    ["Greasy diarrhea and bloating", "Giardiasis.", "13"],
    ["Worm infection with anemia and weakness", "Hookworm infection.", "13"],
    ["Which parasites typically cause eosinophilia?", "Helminths that invade tissue.", "16"],
    ["Eosinophilia in protozoal infections", "Often absent.", "16"],
    ["Which specimen for malaria?", "Blood.", "18"],
    ["What must not get into a stool container?", "Urine or water.", "20"],
    ["Why collect three stool specimens over several days?", "Shedding can be intermittent, so one sample may miss the infection.", "21"],
    ["Saline wet mount shows", "Motile organisms.", "23"],
    ["Iodine wet mount shows", "Internal structures.", "23"],
    ["Why use concentration techniques?", "They increase recovery when few organisms are present.", "24"],
    ["Where are the parasites after flotation?", "At the top, under the coverglass.", "24"],
    ["Which stain helps to find selected coccidia?", "Modified acid-fast stain.", "25"],
    ["Two organisms with stool antigen tests", "Giardia and Cryptosporidium.", "26"],
    ["What does PCR detect?", "Parasite nucleic acid.", "27"],
    ["Perianal tape test: which parasite?", "Enterobius vermicularis (pinworm).", "28"],
    ["When do you collect the tape test?", "In the morning, before washing or toileting.", "28"],
    ["Thick blood film", "More sensitive for detecting parasites.", "31"],
    ["Thin blood film", "Shows morphology, species and parasitemia.", "31"],
    ["What does serology detect?", "The host's antibody response.", "32"],
    ["Why can serology mislead after an infection?", "Antibodies may persist after the infection resolves.", "32"],
    ["Three causes of a false-negative parasite test", "Low parasite burden, intermittent shedding, unsuitable sample.", "33"]
  ],
  quiz: [
    { q: "A traveler has had bloating and loose stools for weeks after drinking untreated stream water. What do you request?", o: ["Stool testing for Giardia", "Thick and thin blood films", "A perianal tape test", "Urine microscopy for eggs"], why: "Water exposure with long-lasting diarrhea points to Giardia. Blood films are for fever after travel to a malaria area.", s: "34, 37" },
    { q: "A 6-year-old has perianal itching that is worse at night. The brother has it too. Which test is most useful?", o: ["Perianal tape test", "Stool antigen test", "Malaria blood film", "Modified acid-fast stain"], why: "This is typical of Enterobius vermicularis. Stool antigen tests are for organisms such as Giardia and Cryptosporidium.", s: "28, 35, 37" },
    { q: "A patient has fever after a trip to a malaria-endemic area. What must be arranged urgently?", o: ["Malaria blood films", "Three stool samples over a week", "Antibody serology", "An eosinophil count"], why: "The first question is whether malaria is present. A normal eosinophil count doesn't exclude a parasite, so it doesn't answer the question.", s: "16, 30, 36, 37" },
    { q: "In which host does sexual reproduction or the adult stage occur?", o: ["Definitive host", "Intermediate host", "Reservoir host", "Any vector"], why: "The intermediate host has larval development or asexual stages.", s: "7" },
    { q: "Dogs and cats keep a parasite in circulation even when no human is infected. What are they called?", o: ["Reservoir hosts", "Second intermediate hosts", "First intermediate hosts", "Arthropod vectors"], why: "A reservoir host maintains an organism in nature. Intermediate hosts are defined by larval or asexual stages.", s: "7" },
    { q: "Which form of a protozoan survives best in the environment?", o: ["Cyst", "Trophozoite", "Miracidium", "Proglottid"], why: "The trophozoite is the active form that feeds or multiplies. The other two are stages or parts of worms.", s: "9, 10, 19" },
    { q: "A fresh stool sample is watery. Which protozoal form do you mostly expect in it?", o: ["Trophozoites", "Cysts", "Proglottids", "Larvae"], why: "The drawing on the slide shows trophozoites mostly in watery stool and cysts mostly in formed stool.", s: "22" },
    { q: "Which infection is most likely to raise the eosinophil count?", o: ["Helminths invading the tissue", "Giardia in the intestine", "Plasmodium in the blood", "Entamoeba in the intestine"], why: "Eosinophilia is often absent in protozoal infections, and the other three are caused by protozoa.", s: "4, 16" },
    { q: "One stool sample is negative, but you still suspect an intestinal parasite. What is the best next step?", o: ["Send more specimens over several days", "Exclude a parasite and stop testing", "Look at the same stool with the eye", "Count the eosinophils to decide"], why: "Shedding can be intermittent, so one sample may miss the infection. A normal eosinophil count wouldn't exclude it either.", s: "16, 21, 33" },
    { q: "Which preparation do you choose to see parasites moving?", o: ["Saline wet mount", "Iodine wet mount", "Permanent stain", "Acid-fast stain"], why: "Saline can show motile organisms. Iodine is better for internal structures.", s: "23" },
    { q: "Very few organisms are expected in a stool sample. Which step helps most?", o: ["A concentration technique", "A direct saline wet mount", "A direct iodine wet mount", "Macroscopic examination"], why: "Concentration increases recovery when few organisms are present. A direct mount may miss a low burden.", s: "23, 24" },
    { q: "Which stain do you request when you suspect coccidia?", o: ["Modified acid-fast", "Iodine wet mount", "Thick blood film", "Zinc sulfate"], why: "Zinc sulfate is the solution used for flotation, not a stain.", s: "24, 25" },
    { q: "Malaria parasites were found. Which test shows the species and the parasitemia?", o: ["Thin blood film", "Thick blood film", "Serology", "Stool PCR"], why: "The thick film is more sensitive for finding parasites, but the thin film shows morphology, species and parasitemia.", s: "31" },
    { q: "A patient was cured of a tissue parasite last year. The antibody test is still positive. What is the best explanation?", o: ["Antibodies can persist after the infection", "The antibody test detects living parasites", "The patient must have a new infection", "The thick film was read incorrectly"], why: "Serology detects the host's antibody response, not the parasite itself.", s: "32" },
    { q: "When should the perianal tape sample be taken?", o: ["In the morning, before washing", "In the evening, after washing", "At noon, after a meal", "Right after using the toilet"], why: "Washing or toileting first lowers the chance of a good sample. Repeated collection helps too.", s: "28" },
    { q: "How does Schistosoma enter the human body?", o: ["Cercariae penetrate the skin in water", "Eggs are swallowed with raw fish", "A mosquito injects the miracidia", "Cysts are swallowed with water"], why: "Miracidia infect the snail, not the human. Cysts belong to protozoa.", s: "10" },
    { q: "Which worms are flatworms?", o: ["Cestodes and trematodes", "Nematodes and cestodes", "Nematodes and trematodes", "Only nematodes"], why: "Nematodes are roundworms.", s: "5" },
    { q: "A laboratory reports a positive PCR panel for an intestinal parasite. What is correct?", o: ["The result needs clinical interpretation", "It proves the parasite is the cause", "Every panel covers the same organisms", "It shows that antibodies are present"], why: "PCR detects nucleic acid, and panels differ in the organisms they include. Antibodies are detected by serology.", s: "27, 32" }
  ],
  drills: [
    {
      type: "sort", title: "Protozoa, helminths or arthropods?", how: "Put each one in the right group.", s: "3 to 6",
      options: ["Protozoa", "Helminths", "Arthropods"],
      items: [["Giardia", "Protozoa"], ["Entamoeba", "Protozoa"], ["Plasmodium", "Protozoa"], ["Nematodes", "Helminths"], ["Cestodes", "Helminths"], ["Trematodes", "Helminths"], ["Lice", "Arthropods"], ["Mites", "Arthropods"]]
    },
    {
      type: "sort", title: "Which specimen?", how: "Choose the sample that fits the question.", s: "18, 28, 30, 37",
      options: ["Stool", "Blood", "Perianal sample"],
      items: [["Suspected malaria", "Blood"], ["Diarrhea after untreated water", "Stool"], ["Giardia antigen test", "Stool"], ["Child with anal itching at night", "Perianal sample"], ["Thick and thin film", "Blood"], ["Enterobius vermicularis", "Perianal sample"], ["Search for protozoal cysts", "Stool"]]
    },
    {
      type: "order", title: "Life cycle of Schistosoma", how: "Start with the eggs. Tap the steps in the right order.", s: "10",
      items: ["Eggs hatch in water and release miracidia", "Miracidia penetrate a snail", "Sporocysts develop in the snail", "Cercariae leave the snail and swim freely", "Cercariae penetrate human skin", "Schistosomulae travel in the circulation", "Adults mature in the portal blood of the liver", "Paired adults lay eggs in the veins of the bowel or bladder"]
    },
    {
      type: "sort", title: "Thick or thin film?", how: "Which blood film does it describe?", s: "31",
      options: ["Thick film", "Thin film"],
      items: [["More sensitive", "Thick film"], ["Shows if a parasite is present", "Thick film"], ["Confirms the Plasmodium species", "Thin film"], ["Shows parasite morphology", "Thin film"], ["Shows the parasitemia", "Thin film"]]
    },
    {
      type: "type", title: "Name it", how: "Type the word that fits. Small spelling slips are fine.",
      items: [["Active form of a protozoan that feeds and multiplies", ["trophozoite", "trophozoites", "troph"], "9"], ["Resistant form of many protozoa", ["cyst", "cysts"], "9"], ["Another name for roundworms", ["nematodes", "nematode"], "5"], ["Parasite found with the tape test", ["enterobius vermicularis", "enterobius", "e. vermicularis", "pinworm"], "28"], ["Host with the adult or sexual stage", ["definitive host", "definitive", "final host"], "7"], ["Host with larval or asexual stages", ["intermediate host", "intermediate"], "7"], ["Test that detects the host's antibodies", ["serology", "serological test", "antibody test"], "32"], ["White blood cells that rise with tissue-invasive helminths", ["eosinophils", "eosinophil"], "16"]]
    }
  ],
  match: [
    ["Definitive host", "Has the adult or sexual stage"], ["Intermediate host", "Has larval or asexual stages"], ["Reservoir host", "Maintains the organism in nature"], ["Infective stage", "Enters a susceptible host"], ["Diagnostic stage", "Can be detected in a clinical sample"], ["Trophozoite", "Active form that feeds and multiplies"],
    ["Thick blood film", "Most sensitive for finding parasites in blood"], ["Thin blood film", "Species and parasitemia"], ["Tape test", "Enterobius vermicularis"], ["Modified acid-fast stain", "Selected coccidia"], ["Serology", "Host antibody response"], ["PCR", "Parasite nucleic acid"],
    ["Giardiasis", "Greasy diarrhea and bloating"], ["Amoebiasis", "Bloody diarrhea with abdominal pain"], ["Ascariasis", "Intestinal blockage"], ["Hookworm infection", "Anemia and weakness"], ["Tapeworm infection", "Passing worm segments"], ["Schistosomiasis", "Blood in the urine"]
  ],
  exam: [
    {
      q: "Name the three major groups of medically important parasites, describe each one and give an example of each.", m: 6, s: "3 to 6",
      p: [["Protozoa: single-celled eukaryotes", 1], ["Example: Giardia, Entamoeba or Plasmodium", 1], ["Helminths: multicellular parasitic worms", 1], ["Example: nematodes (roundworms), cestodes or trematodes (flatworms)", 1], ["Arthropods: ectoparasites or vectors of infection", 1], ["Example: lice or mites", 1]]
    },
    {
      q: "Define definitive, intermediate and reservoir host, and explain the difference between the infective and the diagnostic stage.", m: 5, s: "7, 8",
      p: [["Definitive host: sexual reproduction or adult stage", 1], ["Intermediate host: larval development or asexual stages", 1], ["Reservoir host: maintains the organism in nature", 1], ["Infective stage: enters a susceptible host", 1], ["Diagnostic stage: can be detected in a clinical sample, and may differ from the infective stage", 1]]
    },
    {
      q: "A patient has long-lasting diarrhea and you suspect an intestinal parasite. Describe how you collect the stool and which laboratory methods can be used.", m: 7, s: "20 to 27", pick: 7,
      p: [["Clean, leakproof container without urine or water", 1], ["Prompt examination or appropriate preservation", 1], ["Three specimens over several days, because shedding can be intermittent", 1], ["Macroscopic examination: consistency, blood, mucus, worms or segments", 1], ["Direct wet mount: saline for motility, iodine for internal structures", 1], ["Concentration by sedimentation or flotation when few organisms are present", 1], ["Permanent stain for protozoal morphology, modified acid-fast for selected coccidia", 1], ["Antigen detection, e.g. Giardia or Cryptosporidium", 1], ["PCR for parasite nucleic acid", 1]]
    },
    {
      q: "Compare the thick and the thin blood film, and say when you need them urgently.", m: 5, s: "30, 31, 36, 37",
      p: [["Thick film: more sensitive for detecting parasites", 1], ["Thin film: shows parasite morphology and species", 1], ["Thin film: shows the parasitemia", 1], ["Both require trained interpretation", 1], ["Urgent in a patient with fever after travel to a malaria-endemic area", 1]]
    },
    {
      q: "Explain why a negative test does not always exclude a parasitic infection, and what you do next.", m: 5, s: "33",
      p: [["A negative result lowers the probability but may not exclude infection", 1], ["The parasite burden may be low", 1], ["Shedding may be intermittent", 1], ["The sample may be unsuitable", 1], ["Repeat the test or use a complementary method", 1]]
    },
    {
      q: "Describe three mechanisms by which parasites cause disease and three factors that influence how severe the disease is.", m: 6, s: "13, 14",
      p: [["Direct invasion and tissue damage", 1], ["Inflammation and immune-mediated injury", 1], ["Nutrient loss, blood loss or mechanical obstruction", 1], ["Parasite species, stage or burden", 1], ["Site or duration of infection", 1], ["Immune status, age or nutritional status of the host", 1]]
    }
  ]
};
