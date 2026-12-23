// Microbiology 3: Viral hemorrhagic fevers. Everything here comes from the 64 lecture slides.
module.exports = {
  id: "vhf",
  notes: [
    {
      h: "What a viral hemorrhagic fever is", s: "2, 3, 8", b: `
<p>A <b>syndrome</b> with fever in which several organ systems can be involved. Severe disease means <b>vascular injury, shock and bleeding</b>.</p>
<p class="key">The trap: bleeding is absent or mild in many patients. No bleeding doesn't exclude VHF.</p>
<ul>
<li><b>Early</b>: fever, headache, muscle pain. Looks like many common infections.</li>
<li><b>Later</b>: low blood pressure, organ dysfunction or bleeding.</li>
<li>It can also stay mild or give no symptoms. It depends on the <b>virus and the host</b>.</li>
</ul>
<h4>Why it gets severe</h4>
<ol>
<li>The virus and the host response disturb the <b>vessels</b>.</li>
<li>Platelet problems and <b>coagulopathy</b> add bleeding.</li>
<li>Organs fail: liver, kidney or others.</li>
</ol>`
    },
    {
      h: "Virus families", s: "4, 5, 15, 23, 26", b: `
<div class="tbl"><table>
<thead><tr><th>Family</th><th>Order</th><th>Example</th><th>RNA</th><th>Segments</th></tr></thead>
<tbody>
<tr><td><b>Arenaviridae</b></td><td>Hareavirales</td><td>Lassa virus</td><td>Negative / ambisense</td><td><b>2</b></td></tr>
<tr><td><b>Nairoviridae</b></td><td>Hareavirales</td><td>CCHF virus</td><td>Negative / ambisense</td><td><b>3</b></td></tr>
<tr><td><b>Phenuiviridae</b></td><td>Hareavirales</td><td>Rift Valley fever virus</td><td>Negative / ambisense</td><td><b>3</b></td></tr>
<tr><td><b>Hantaviridae</b></td><td><b>Elliovirales</b></td><td>Hantaan virus</td><td>Negative / ambisense</td><td><b>3</b></td></tr>
<tr><td><b>Filoviridae</b></td><td>Separate group</td><td>Ebola, Marburg</td><td>Negative</td><td><b>1</b></td></tr>
<tr><td><b>Flaviviridae</b></td><td>Separate group</td><td>Dengue, yellow fever</td><td><b>Positive</b></td><td><b>1</b></td></tr>
</tbody></table></div>
<p class="key">All are enveloped RNA viruses. Only the flaviviruses are positive-sense.</p>
<p><b>Slide note:</b> The title slide says "Bunyaviridae" and Microbiology 4, slide 35, says "Bunyavirales". Both are old names. Learn slide 4: class <b>Bunyaviricetes</b>, with the orders Hareavirales and Elliovirales.</p>
<p><b>Slide note:</b> Slide 5 lists CCHF virus with hantaviruses and Rift Valley fever virus as "negative / ambisense". Slide 15 calls CCHF virus <b>negative-sense</b>. Learn negative-sense with <b>three segments</b> for CCHF virus. "Negative / ambisense" is the label for the whole group.</p>`
    },
    {
      h: "Vector, reservoir, amplifying host", s: "6, 7", b: `
<div class="tbl"><table>
<thead><tr><th>Word</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><b>Arbovirus</b></td><td>Transmitted by an arthropod. It is <b>not</b> a virus family</td></tr>
<tr><td><b>Reservoir</b></td><td>Keeps the agent going in nature</td></tr>
<tr><td><b>Vector</b></td><td>Carries the agent from host to host</td></tr>
<tr><td><b>Amplifying host</b></td><td>Has enough virus in the blood to infect a vector</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>Source</th><th>Viruses</th></tr></thead>
<tbody>
<tr><td>Mosquitoes</td><td>Dengue, yellow fever, <b>Rift Valley fever</b></td></tr>
<tr><td>Ticks</td><td>CCHF</td></tr>
<tr><td>Rodents</td><td>Many arenaviruses and hantaviruses</td></tr>
</tbody></table></div>`
    },
    {
      h: "First assessment and differential", s: "9, 10", b: `
<ol>
<li><b>Ask</b>: travel, where the patient lives, when it started, tick or mosquito bites, animals, job.</li>
<li><b>Check stability</b>: vital signs, hydration, bleeding, organ function.</li>
<li>Think of <b>common local diseases</b> next to VHF.</li>
<li><b>Notify</b> the right team.</li>
</ol>
<p><b>Looks like VHF</b>: <b>malaria</b>, bacterial <b>sepsis</b>, <b>leptospirosis</b>, rickettsial disease, viral hepatitis, meningococcemia, and noninfectious causes of bleeding or shock.</p>`
    },
    {
      h: "Which test when", s: "11, 12", b: `
<div class="two">
<div><h4>Early illness</h4><p><b>Molecular test</b>: finds viral RNA.</p></div>
<div><h4>Later illness</h4><p><b>Serology</b>: finds antibodies, once the body has made them.</p></div>
</div>
<p>The result depends on the <b>timing</b> and the quality of the sample. A negative result needs the clinical context.</p>
<p><b>Samples</b>: recognize the risk <b>before</b> you handle them, notify infection control and public health, use the designated route for collection, transport and referral, and don't handle them more than needed.</p>`
    },
    {
      h: "Protecting staff and other patients", s: "13, 20, 62", b: `
<ol>
<li><b>Recognize early</b> and separate the patient.</li>
<li>Use the precautions for the suspected disease and the procedure.</li>
<li>Protect staff from <b>blood and body fluids</b>, including sharps injuries.</li>
<li><b>Report any exposure immediately.</b></li>
</ol>
<p><b>Prevention by route</b>: vector control and bite prevention, rodent control, healthcare precautions, vaccination where there is one (yellow fever).</p>`
    },
    {
      h: "CCHF: virus and routes", s: "15 to 17, 20", b: `
<ul>
<li>Family <b>Nairoviridae</b>, order <b>Hareavirales</b>. Enveloped, segmented, negative-sense RNA.</li>
<li>Main vector: <b><i>Hyalomma</i> ticks</b>. They also help to keep the virus in nature.</li>
<li>Endemic in parts of <b>northern and central Anatolia</b>. Seasonal, because ticks are.</li>
</ul>
<h4>How people get it</h4>
<ul>
<li>Tick bite.</li>
<li>Blood or tissue of <b>viremic livestock</b>: farm and slaughter work.</li>
<li><b>Blood and body fluids of patients</b>: unprotected contact, sharps injuries.</li>
</ul>
<h4>How the virus stays in ticks (picture on slide 16)</h4>
<ul>
<li><b>Transovarial</b>: from an infected female to her eggs and larvae.</li>
<li><b>Transstadial</b>: from an infected larva to the nymph and then the adult.</li>
</ul>`
    },
    {
      h: "CCHF: clinic, lab and care", s: "18, 19, 21", b: `
<ul>
<li>Starts <b>suddenly</b>: fever, headache, <b>severe muscle pain</b>.</li>
<li>Common early lab findings: <b>low platelets and low white cells</b>. AST and ALT can rise.</li>
<li>Severe: coagulation problems, bleeding, shock, organ dysfunction.</li>
<li>Follow the patient over time. <b>Several checks tell more than one value.</b></li>
</ul>
<p><b>Diagnosis</b>: molecular test early. Read serology according to the stage of illness.</p>
<p><b>Care</b>: supportive care and close monitoring. The benefit of <b>ribavirin is uncertain</b>.</p>
<p><b>Slide note:</b> Slide 18 says up to 40% of patients die. Microbiology 4, slide 35, says 4.8%. Learn both with their label: <b>up to 40%</b> is the general upper limit, <b>4.8%</b> is Türkiye from 2017 to 2024.</p>`
    },
    {
      h: "Rift Valley fever", s: "23, 24", b: `
<ul>
<li>Family <b>Phenuiviridae</b>, order Hareavirales.</li>
<li>Routes: <b>mosquitoes</b> and <b>tissues or fluids of infected animals</b>. Outbreaks hit livestock and humans.</li>
<li>Most infections are mild or silent.</li>
<li>A minority get severe <b>eye</b>, <b>neurologic</b> or <b>hemorrhagic</b> disease.</li>
<li>Watching both human and animal cases helps to recognize outbreaks early.</li>
</ul>`
    },
    {
      h: "Hantaviruses", s: "26 to 29", b: `
<p>Family <b>Hantaviridae</b>, order <b>Elliovirales</b>. Rodents carry them. People <b>inhale contaminated particles</b> from urine, droppings or saliva.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Hemorrhagic fever with renal syndrome</th><th>Cardiopulmonary syndrome</th></tr></thead>
<tbody>
<tr><td>Viruses</td><td><b>Hantaan, Seoul, Dobrava, Puumala</b></td><td><b>Sin Nombre</b> (North America)</td></tr>
<tr><td>Main organ</td><td><b>Kidney</b>: acute kidney injury</td><td><b>Lung</b>: pulmonary edema, then respiratory and circulatory failure</td></tr>
<tr><td>Course</td><td>Fever, low platelets, vascular leakage, kidney injury. Severity varies</td><td>Fever first, then <b>rapid</b> breathing problems and low blood pressure from capillary leakage</td></tr>
<tr><td>Care</td><td></td><td>Urgent supportive and intensive care</td></tr>
</tbody></table></div>
<p class="key">Most hantaviruses don't spread from person to person. Andes virus is the one to keep apart.</p>
<p><b>Prevention</b>: keep rodents out, store food safely, wear gloves and a mask, <b>don't stir up dust</b>. Moisten the area with disinfectant before cleaning.</p>`
    },
    {
      h: "Arenaviruses and Lassa fever", s: "31 to 34", b: `
<p>Enveloped RNA viruses with <b>two segments</b>. Many come from rodents.</p>
<ul>
<li><b>Reservoir</b>: <b><i>Mastomys</i></b> rodents, <b>West Africa</b>.</li>
<li><b>Routes</b>: contaminated food or home, direct contact with body fluids. Spread in hospitals is preventable.</li>
<li><b>Clinic</b>: often mild or not recognized. Fever, weakness, headache, gut symptoms. Severe: shock, bleeding, organ dysfunction.</li>
<li><b>Late damage</b>: <b>sensorineural hearing loss</b>.</li>
<li><b>Diagnosis</b>: molecular test in the acute phase, through the designated referral route.</li>
<li><b>Treatment</b>: early supportive care. Ribavirin has been used, but its benefit is uncertain.</li>
</ul>`
    },
    {
      h: "New World arenaviruses and LCMV", s: "35, 36", b: `
<div class="tbl"><table>
<thead><tr><th>Virus</th><th>Disease or place</th></tr></thead>
<tbody>
<tr><td><b>Junín</b></td><td><b>Argentine</b> hemorrhagic fever</td></tr>
<tr><td><b>Machupo</b></td><td><b>Bolivian</b> hemorrhagic fever</td></tr>
<tr><td>Guanarito, Sabiá</td><td>Other South American examples</td></tr>
</tbody></table></div>
<p><b>Lymphocytic choriomeningitis virus (LCMV)</b> is also a rodent arenavirus, but <b>not a classic hemorrhagic fever</b>. Usually silent or just fever. Some patients get <b>aseptic meningitis</b>.</p>`
    },
    {
      h: "Filoviruses: Ebola", s: "38 to 42", b: `
<p>Enveloped, <b>one</b> piece of <b>negative-sense</b> RNA. The virions can look like <b>threads</b>.</p>
<ul>
<li><b>First infection</b>: contact with infected wildlife.</li>
<li><b>Then person to person</b>: <b>direct contact with body fluids</b>, or contaminated materials. Typical places: <b>hospitals and funerals</b>.</li>
<li><b>Clinic</b>: fever, weakness, muscle pain, gut symptoms. The big problems are <b>fluid loss and shock</b>. Bleeding is not always there. Can end in multiorgan dysfunction.</li>
<li><b>Care</b>: good supportive care improves survival. For Ebola virus disease, <b>specific monoclonal antibodies</b> may be used.</li>
<li><b>Vaccines</b>: licensed for <b>Ebola virus disease</b>. Finding cases, following contacts and safe care are still essential.</li>
</ul>
<p class="key">Drugs and vaccines for Ebola virus don't automatically work for other filoviruses.</p>`
    },
    {
      h: "Marburg, and how it compares with Ebola", s: "42 to 45", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Ebola</th><th>Marburg</th></tr></thead>
<tbody>
<tr><td>Family</td><td>Filoviridae</td><td>Filoviridae</td></tr>
<tr><td>Spread between people</td><td>Direct contact with infected body fluids</td><td>The same</td></tr>
<tr><td>Animal source</td><td>Infected wildlife</td><td><b>Egyptian fruit bat</b></td></tr>
<tr><td>Specific treatment and vaccine</td><td>Yes, for Ebola virus disease</td><td>Vaccines may still be investigational</td></tr>
</tbody></table></div>
<p><b>Marburg</b>: fever, severe headache and muscle pain, then gut symptoms, then bleeding and organ failure in severe cases. Test through the referral system. Supportive care and infection prevention are central.</p>`
    },
    {
      h: "Dengue: transmission and phases", s: "47 to 50", b: `
<p>Flavivirus with <b>four serotypes</b>, DENV-1 to DENV-4. Vector: <b><i>Aedes</i></b>, often in cities. A mosquito can pick up the virus from a viremic human. Most infections are silent or mild.</p>
<ol>
<li><b>Febrile phase</b>: fever, headache, muscle pain, sometimes rash.</li>
<li><b>Critical phase</b>: can start <b>when the fever goes down</b>. <b>Plasma leaks</b>: hemoconcentration and shock.</li>
<li><b>Recovery</b>: keep checking the patient.</li>
</ol>
<h4>Warning signs</h4>
<ul>
<li>Severe <b>abdominal pain</b> or <b>persistent vomiting</b></li>
<li><b>Mucosal bleeding</b> or fluid accumulation</li>
<li><b>Lethargy, restlessness</b>, poor perfusion</li>
</ul>
<p>Follow <b>platelets, hematocrit and the patient</b> together.</p>`
    },
    {
      h: "Severe dengue and diagnosis", s: "51 to 53", b: `
<p><b>Severe dengue</b>: shock, severe bleeding or major organ impairment. The known risk is a <b>later infection with a different serotype</b>. One proposed mechanism is <b>antibody-dependent enhancement</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Test</th><th>When</th></tr></thead>
<tbody>
<tr><td><b>RT-PCR</b> (viral RNA)</td><td>Early</td></tr>
<tr><td><b>NS1 antigen</b></td><td>Early</td></tr>
<tr><td><b>Serology</b></td><td>Later. Flavivirus antibodies <b>cross-react</b>, so earlier infections can confuse it</td></tr>
</tbody></table></div>
<p><b>Treatment</b>: supportive care with <b>careful fluid management</b>.</p>`
    },
    {
      h: "Yellow fever", s: "54 to 56", b: `
<ul>
<li>Flavivirus, carried by infected <b>mosquitoes</b>. Most infections are mild or silent.</li>
<li>Severe: <b>jaundice</b> from liver injury, high aminotransferases, bleeding, kidney impairment.</li>
<li>Travel and <b>vaccination history</b> guide the suspicion.</li>
<li><b>Prevention</b>: a <b>live attenuated vaccine</b>, highly effective. Check contraindications first, because it is live. Avoid mosquitoes. Travel rules differ by country.</li>
</ul>`
    },
    {
      h: "Arboviruses that are not classic VHF", s: "57", b: `
<div class="tbl"><table>
<thead><tr><th>Virus</th><th>Exposure</th><th>Clue</th></tr></thead>
<tbody>
<tr><td><b>Chikungunya</b></td><td><i>Aedes</i></td><td>Strong <b>joint pain</b></td></tr>
<tr><td><b>Zika</b></td><td><i>Aedes</i> and other routes</td><td>Rash, conjunctivitis, <b>risk in pregnancy</b></td></tr>
<tr><td><b>West Nile</b></td><td><b><i>Culex</i></b></td><td>Can invade the <b>nervous system</b></td></tr>
</tbody></table></div>`
    },
    {
      h: "Everything on one page", s: "58, 63", b: `
<div class="tbl"><table>
<thead><tr><th>Disease</th><th>Exposure</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>CCHF</td><td><i>Hyalomma</i> tick, animal blood, patients</td><td>Low platelets</td></tr>
<tr><td>Lassa</td><td><i>Mastomys</i> rodents</td><td>West Africa</td></tr>
<tr><td>Hantavirus</td><td>Rodents</td><td>Kidney or lung</td></tr>
<tr><td>Ebola, Marburg</td><td>Blood and body fluids</td><td>Severe systemic illness</td></tr>
<tr><td>Dengue</td><td>Mosquito</td><td>Plasma leakage</td></tr>
<tr><td>Yellow fever</td><td>Mosquito</td><td>Jaundice</td></tr>
</tbody></table></div>
<p class="key">Match the virus to the reservoir, the vector and the place. Spread from person to person is different for each virus.</p>`
    },
    {
      h: "The three cases", s: "59 to 61", b: `
<p>Each slide ends with two questions. The answers are here.</p>
<div class="tbl"><table>
<thead><tr><th>Story</th><th>Think of</th><th>Do</th></tr></thead>
<tbody>
<tr><td>Rural worker, fever, severe muscle pain, low platelets, <b>tick</b> one week ago</td><td><b>CCHF</b></td><td>Separate, protect from blood and body fluids, notify, early molecular test (slides 12, 13, 21)</td></tr>
<tr><td>Fever, low platelets and <b>acute kidney injury</b> after cleaning a <b>rodent-infested shed</b></td><td><b>Hantavirus</b>, renal syndrome</td><td>Also consider leptospirosis, malaria and others by place (slide 10)</td></tr>
<tr><td>Fever, vomiting, low blood pressure after an <b>outbreak area</b>, contact with a very sick person</td><td><b>Filovirus</b> such as Ebola</td><td>Ask about body fluids, funerals, hospitals, dates. Separate, notify, give supportive care while the test is arranged (slides 9, 13, 39, 41)</td></tr>
</tbody></table></div>
<p><b>Slide note:</b> Slides 59, 60 and 61 give no answers. These come from the slides named in the table.</p>`
    }
  ],
  cards: [
    ["Do all patients with VHF bleed?", "No. Bleeding is absent or mild in many patients.", "2"],
    ["Early symptoms of VHF", "Fever, headache, muscle pain. They overlap with common infections.", "3"],
    ["What do all VHF viruses have in common?", "They are enveloped RNA viruses.", "5"],
    ["Order and family of CCHF virus", "Order Hareavirales, family Nairoviridae.", "15"],
    ["Order of the hantaviruses", "Elliovirales.", "26"],
    ["Family of Rift Valley fever virus", "Phenuiviridae.", "23"],
    ["New name of the class with the former Bunyavirales", "Bunyaviricetes.", "4"],
    ["How many RNA segments do arenaviruses have?", "Two.", "5"],
    ["Which VHF viruses have three RNA segments?", "CCHF virus, hantaviruses, Rift Valley fever virus.", "5"],
    ["Which VHF family has positive-sense RNA?", "Flaviviridae.", "5"],
    ["Arbovirus", "A virus transmitted by an arthropod. It is not a taxonomic family.", "6"],
    ["Amplifying host", "A host with enough viremia to infect a vector.", "7"],
    ["Three infections that can look like VHF", "Malaria, bacterial sepsis, leptospirosis.", "10"],
    ["Which test is best early in VHF?", "A molecular test for viral RNA.", "11"],
    ["When does serology help in VHF?", "Later, once antibodies have developed.", "11"],
    ["Main vector of CCHF", "Hyalomma ticks.", "15"],
    ["Three ways to catch CCHF", "Tick bite, blood or tissue of viremic livestock, blood and body fluids of patients.", "16"],
    ["Transovarial transmission", "The virus passes from an infected female tick to her eggs.", "16"],
    ["Transstadial transmission", "The virus stays in the tick from larva to nymph to adult.", "16"],
    ["CCHF: common early blood count", "Thrombocytopenia and leukopenia.", "19"],
    ["Ribavirin in CCHF and Lassa fever", "The benefit is uncertain. Supportive care is central.", "21, 34"],
    ["Rift Valley fever: two routes", "Mosquitoes, and tissues or fluids of infected animals.", "23, 24"],
    ["Rift Valley fever: severe forms", "Ocular, neurologic or hemorrhagic disease.", "23"],
    ["How do people catch hantavirus?", "Usually by inhaling particles contaminated by rodents.", "26"],
    ["Four viruses of hemorrhagic fever with renal syndrome", "Hantaan, Seoul, Dobrava, Puumala.", "27"],
    ["Sin Nombre virus", "Important North American cause of hantavirus cardiopulmonary syndrome.", "28"],
    ["Reservoir of Lassa virus", "Mastomys rodents in West Africa.", "32"],
    ["Late complication of Lassa fever", "Sensorineural hearing loss.", "33"],
    ["Junín virus", "Argentine hemorrhagic fever.", "35"],
    ["Machupo virus", "Bolivian hemorrhagic fever.", "35"],
    ["LCMV: what can it cause?", "Usually nothing or fever. Some patients get aseptic meningitis. Not a classic hemorrhagic fever.", "36"],
    ["Shape and genome of filoviruses", "Can be filamentous. Nonsegmented negative-sense RNA.", "38"],
    ["How does Ebola spread between people?", "Direct contact with infected body fluids, or contaminated materials.", "39"],
    ["Two typical places of Ebola exposure in an outbreak", "Healthcare and funerals.", "39"],
    ["Major clinical problems in Ebola disease", "Fluid loss and shock.", "40"],
    ["Specific drug treatment for Ebola virus disease", "Specific monoclonal antibodies, with optimized supportive care.", "41"],
    ["Natural host of Marburg virus", "Egyptian fruit bats.", "44"],
    ["How many dengue serotypes are there?", "Four: DENV-1 to DENV-4.", "48"],
    ["When can the critical phase of dengue start?", "As the fever subsides.", "49"],
    ["What does plasma leakage cause in dengue?", "Hemoconcentration and shock.", "49"],
    ["Dengue warning signs: name three", "Severe abdominal pain, persistent vomiting, mucosal bleeding. Also lethargy and restlessness.", "50"],
    ["Known risk situation for severe dengue", "A later infection with a different serotype.", "51"],
    ["Two early tests for dengue", "RT-PCR and NS1 antigen.", "52"],
    ["Why can dengue serology mislead?", "Flavivirus antibodies may cross-react.", "53"],
    ["Yellow fever vaccine: type", "Live attenuated.", "54"],
    ["Why does yellow fever cause jaundice?", "Because of liver injury.", "55"],
    ["Arbovirus with prominent joint pain", "Chikungunya.", "57"],
    ["Vector of West Nile virus", "Culex mosquito.", "57"]
  ],
  quiz: [
    { q: "A rural worker in central Anatolia has fever, severe muscle pain and low platelets. A tick was removed one week ago. What do you suspect first?", o: ["Crimean-Congo hemorrhagic fever", "Hemorrhagic fever with renal syndrome", "Severe dengue", "Lassa fever"], why: "Tick exposure in an endemic area plus low platelets points to CCHF. The renal syndrome comes from rodents, and dengue from mosquitoes.", s: "15 to 18, 59" },
    { q: "A patient has fever, low platelets and acute kidney injury after cleaning a shed full of mice. No tick bite. Which virus group fits best?", o: ["Hantaviruses", "Filoviruses", "Flaviviruses", "Nairoviruses"], why: "Inhaled particles from rodents cause hemorrhagic fever with renal syndrome. CCHF virus (Nairoviridae) comes from ticks or blood.", s: "26, 27, 60" },
    { q: "A traveler from an outbreak area has fever, vomiting and low blood pressure after caring for a very sick relative. What comes first?", o: ["Separate the patient and protect staff from body fluids", "Wait for the antibody test before doing anything", "Send the samples by the normal route", "Exclude Ebola because there is no bleeding"], why: "Early recognition and separation reduce exposure. Bleeding is not present in every case, and samples need the designated route.", s: "12, 13, 40, 61" },
    { q: "Which test is most useful in the first days of a viral hemorrhagic fever?", o: ["Molecular test for viral RNA", "Serology for antibodies", "Stool culture for bacteria", "Skin scraping for mites"], why: "Antibodies need time to develop, so serology helps later.", s: "11" },
    { q: "Which family do dengue and yellow fever viruses belong to?", o: ["Flaviviridae", "Filoviridae", "Arenaviridae", "Phenuiviridae"], why: "Filoviridae sounds similar but contains Ebola and Marburg viruses.", s: "4, 47" },
    { q: "Which virus has a positive-sense RNA genome?", o: ["Yellow fever virus", "Ebola virus", "Lassa virus", "Hantaan virus"], why: "Flaviviruses are positive-sense. Filoviruses are negative-sense, and the others are negative or ambisense.", s: "5" },
    { q: "Which virus has a genome in two segments?", o: ["Lassa virus", "CCHF virus", "Rift Valley fever virus", "Marburg virus"], why: "Arenaviruses have two segments. CCHF and Rift Valley fever viruses have three, and Marburg virus has one.", s: "5, 31" },
    { q: "A nurse gets a needle-stick injury while caring for a patient with CCHF. What is correct?", o: ["Report it at once, blood can transmit it", "Do nothing, only ticks can transmit it", "Wait, and report it if fever starts", "Take a yellow fever vaccine today"], why: "Blood and body fluids of patients can transmit CCHF, so exposure must be reported at once.", s: "13, 16, 20" },
    { q: "What is the basis of treatment in CCHF?", o: ["Supportive care and close monitoring", "Ribavirin with proven benefit", "Monoclonal antibodies", "A live attenuated vaccine"], why: "The benefit of ribavirin is uncertain. Specific monoclonal antibodies are named for Ebola virus disease.", s: "21, 41" },
    { q: "Farmers and their sheep fall ill during a mosquito-rich season. Some farmers have eye disease or bleeding. Which disease fits?", o: ["Rift Valley fever", "Lassa fever", "Marburg virus disease", "Yellow fever"], why: "Rift Valley fever hits livestock and humans. Yellow fever also comes from mosquitoes, but its clue is jaundice.", s: "23, 24, 55" },
    { q: "A man in North America has a few days of fever, then sudden pulmonary edema and low blood pressure. Which virus is typical?", o: ["Sin Nombre virus", "Puumala virus", "Seoul virus", "Machupo virus"], why: "This is hantavirus cardiopulmonary syndrome. Puumala and Seoul viruses cause the renal syndrome.", s: "27, 28" },
    { q: "How should a shed with mouse droppings be cleaned?", o: ["Moisten it first, wear gloves and a mask", "Sweep it dry as quickly as possible", "Blow the dust out through the door", "Leave the door closed while sweeping"], why: "Stirring up dust makes infected particles airborne, and hantavirus is inhaled.", s: "26, 29" },
    { q: "A patient from West Africa had fever and shock and survived. Now the patient hears badly. Which infection explains it?", o: ["Lassa fever", "Dengue", "Rift Valley fever", "Yellow fever"], why: "Sensorineural hearing loss can follow Lassa fever. Rift Valley fever is known for eye and neurologic disease.", s: "23, 33" },
    { q: "Which animal is the reservoir of Lassa virus?", o: ["Mastomys rodents", "Egyptian fruit bats", "Hyalomma ticks", "Aedes mosquitoes"], why: "Egyptian fruit bats are the natural hosts of Marburg virus.", s: "32, 44" },
    { q: "Which virus causes Bolivian hemorrhagic fever?", o: ["Machupo virus", "Junín virus", "Dobrava virus", "LCMV"], why: "Junín virus causes the Argentine form. LCMV is an arenavirus but not a classic hemorrhagic fever.", s: "35, 36" },
    { q: "How does Ebola virus spread from person to person?", o: ["Direct contact with infected body fluids", "Bites of infected mosquitoes", "Inhaled dust from rodents", "Ticks that move between patients"], why: "Contaminated materials can also transmit it. Rodent dust is the route of hantaviruses.", s: "26, 39" },
    { q: "A country has an outbreak of Marburg virus disease. Can it use the licensed Ebola vaccine for protection?", o: ["No, vaccines are virus specific", "Yes, both are filoviruses", "Yes, but only in children", "No, only antibiotics protect"], why: "Licensed vaccines target Ebola virus disease. Evidence doesn't automatically extend to other filoviruses.", s: "41 to 43" },
    { q: "A dengue patient's fever goes down on day five. Now there is strong belly pain, vomiting and restlessness. What does this mean?", o: ["The critical phase with warning signs", "The start of normal recovery", "A side effect of the vaccine", "A new infection with chikungunya"], why: "The critical phase can begin as the fever subsides. Plasma leakage can lead to shock.", s: "49, 50" },
    { q: "Which patient has the known risk for severe dengue?", o: ["Second infection with another serotype", "First infection after a tick bite", "Second infection with the same serotype", "First infection after the vaccine"], why: "Antibody-dependent enhancement is one proposed mechanism.", s: "51" },
    { q: "Day two of suspected dengue. Which pair of tests is best?", o: ["RT-PCR and NS1 antigen", "Serology and blood film", "Serology and stool antigen", "Liver enzymes and serology"], why: "Both detect the virus early. Serology becomes useful later and can cross-react with other flaviviruses.", s: "52, 53" },
    { q: "A traveler returns with fever, jaundice and bleeding, and was never vaccinated. Which mosquito-borne infection fits best?", o: ["Yellow fever", "Dengue", "Chikungunya", "Zika"], why: "Liver injury causes the jaundice. The clue of dengue is plasma leakage.", s: "54, 55, 58" },
    { q: "Why must you check contraindications before the yellow fever vaccine?", o: ["It is a live attenuated vaccine", "It only protects for one month", "It only works after infection", "It can replace mosquito nets"], why: "It is highly effective, but live vaccines need precautions.", s: "54, 56" },
    { q: "Which statement about arboviruses is true?", o: ["An arthropod transmits them", "They form one taxonomic family", "They are always carried by rodents", "They all cause hemorrhagic fever"], why: "The word only describes the way of transmission, not a family. Zika and West Nile virus are not classic causes of VHF.", s: "6, 57" },
    { q: "A pregnant traveler has a rash and conjunctivitis after Aedes bites. Which infection worries you most?", o: ["Zika", "Chikungunya", "West Nile fever", "Lassa fever"], why: "Zika has important consequences in pregnancy. Chikungunya also comes from Aedes, but its clue is joint pain.", s: "57" }
  ],
  drills: [
    {
      type: "sort", title: "Which family?", how: "Put each virus in its family.", s: "4, 23, 26 to 28, 35, 36",
      options: ["Arenaviridae", "Hantaviridae", "Filoviridae", "Flaviviridae"],
      items: [["Lassa virus", "Arenaviridae"], ["Junín virus", "Arenaviridae"], ["LCMV", "Arenaviridae"], ["Puumala virus", "Hantaviridae"], ["Sin Nombre virus", "Hantaviridae"], ["Seoul virus", "Hantaviridae"], ["Ebola virus", "Filoviridae"], ["Marburg virus", "Filoviridae"], ["Dengue virus", "Flaviviridae"], ["Yellow fever virus", "Flaviviridae"]]
    },
    {
      type: "sort", title: "Tick, mosquito, rodent or bat?", how: "Choose the animal the slides link to the virus.", s: "6, 26, 32, 44, 57",
      options: ["Tick", "Mosquito", "Rodent", "Bat"],
      items: [["CCHF virus", "Tick"], ["Dengue virus", "Mosquito"], ["Yellow fever virus", "Mosquito"], ["Rift Valley fever virus", "Mosquito"], ["West Nile virus", "Mosquito"], ["Lassa virus", "Rodent"], ["Hantaan virus", "Rodent"], ["LCMV", "Rodent"], ["Marburg virus", "Bat"]]
    },
    {
      type: "sort", title: "How many RNA segments?", how: "Choose the number for each virus group.", s: "5",
      options: ["One", "Two", "Three"],
      items: [["Arenaviruses", "Two"], ["CCHF virus", "Three"], ["Hantaviruses", "Three"], ["Rift Valley fever virus", "Three"], ["Filoviruses", "One"], ["Flaviviruses", "One"]]
    },
    {
      type: "order", title: "Hantavirus cardiopulmonary syndrome", how: "Tap the steps in the right order.", s: "28",
      items: ["Rodent exposure", "Febrile prodrome", "Capillary leakage and pulmonary edema", "Respiratory and circulatory failure"]
    },
    {
      type: "type", title: "Name the virus or disease", how: "Type the answer. Small spelling slips are fine.",
      items: [["Disease with hearing loss after recovery", ["lassa fever", "lassa"], "33"], ["Virus of Argentine hemorrhagic fever", ["junin virus", "junin", "junín virus", "junín"], "35"], ["Filovirus carried by Egyptian fruit bats", ["marburg virus", "marburg"], "44"], ["Genus of ticks that carries CCHF", ["hyalomma"], "15"], ["Hemorrhagic flavivirus infection with jaundice", ["yellow fever", "yellow fever virus"], "55"], ["Early dengue antigen test", ["ns1", "ns1 antigen", "ns1 antigen test"], "52"], ["Arbovirus with strong joint pain", ["chikungunya", "chikungunya virus"], "57"], ["Order of CCHF virus", ["hareavirales"], "15"], ["Rodent that carries Lassa virus", ["mastomys", "mastomys rodent", "mastomys rodents"], "32"]]
    }
  ],
  match: [
    ["CCHF", "Hyalomma ticks and animal blood"], ["Lassa fever", "Mastomys rodents in West Africa"], ["Marburg disease", "Egyptian fruit bats"], ["Rift Valley fever", "Mosquitoes and infected livestock"], ["Hantavirus disease", "Inhaled particles from rodents"], ["Ebola disease", "Wildlife first, then body fluids and funerals"],
    ["Nairoviridae", "CCHF virus"], ["Phenuiviridae", "Rift Valley fever virus"], ["Hantaviridae", "Order Elliovirales"], ["Arenaviridae", "Two RNA segments"], ["Filoviridae", "Nonsegmented negative-sense RNA"], ["Flaviviridae", "Positive-sense RNA"],
    ["Dengue", "Critical phase as the fever goes down"], ["Yellow fever", "Jaundice, live attenuated vaccine"], ["Chikungunya", "Prominent joint pain"], ["Zika", "Rash and risk in pregnancy"], ["West Nile fever", "Culex, neuroinvasive disease"], ["LCMV infection", "Aseptic meningitis from a rodent arenavirus"]
  ],
  exam: [
    {
      q: "What is a viral hemorrhagic fever? Describe the early and late clinical picture and the mechanisms of severe disease.", m: 6, s: "2, 3, 8",
      p: [["A syndrome with fever that can involve multiple organ systems", 1], ["Early: fever, headache and myalgia, similar to common infections", 1], ["Later: hypotension or shock, organ dysfunction or bleeding", 1], ["Bleeding is absent or mild in many patients", 1], ["Virus and host response disrupt vascular regulation", 1], ["Platelet abnormalities and coagulopathy contribute to bleeding", 1]]
    },
    {
      q: "Name five virus families that cause hemorrhagic fever, with one example virus each.", m: 5, s: "4", pick: 5,
      p: [["Arenaviridae: Lassa virus", 1], ["Nairoviridae: CCHF virus", 1], ["Phenuiviridae: Rift Valley fever virus", 1], ["Hantaviridae: Hantaan virus", 1], ["Filoviridae: Ebola or Marburg virus", 1], ["Flaviviridae: dengue or yellow fever virus", 1]]
    },
    {
      q: "Describe Crimean-Congo hemorrhagic fever: virus classification, vector, routes of infection, laboratory findings, diagnosis and treatment.", m: 8, s: "15 to 21",
      p: [["Family Nairoviridae, order Hareavirales", 1], ["Enveloped, segmented, negative-sense RNA virus", 1], ["Vector: Hyalomma ticks", 1], ["Contact with blood or tissue of viremic livestock", 1], ["Contact with blood or body fluids of infected patients", 1], ["Thrombocytopenia and leukopenia, AST and ALT can rise", 1], ["Early molecular testing, serology according to the stage", 1], ["Supportive care and monitoring, ribavirin benefit uncertain", 1]]
    },
    {
      q: "Case on slide 59: a rural worker has fever, severe myalgia and thrombocytopenia. A tick was removed one week ago in an endemic region. Which diagnosis comes first, and what are the immediate infection-control and testing steps?", m: 6, s: "12, 13, 18 to 21, 59",
      p: [["Crimean-Congo hemorrhagic fever", 1], ["Separate the patient early", 1], ["Protect staff from blood, body fluids and sharps injuries", 1], ["Notify infection control and public health", 1], ["Early molecular test for viral RNA", 1], ["Use the designated route for collecting and sending the sample", 1]]
    },
    {
      q: "Case on slide 60: a patient has fever, acute kidney injury and low platelets after cleaning a rodent-infested shed. Which virus group is likely, how did the infection happen, and which other diagnoses depend on travel and geography?", m: 5, s: "10, 26, 27, 60",
      p: [["Hantaviruses", 1], ["Hemorrhagic fever with renal syndrome", 1], ["Inhaling particles contaminated by rodents", 1], ["Leptospirosis or malaria", 1], ["Another one, e.g. rickettsial disease, viral hepatitis, bacterial sepsis or meningococcemia", 1]]
    },
    {
      q: "Compare hemorrhagic fever with renal syndrome and hantavirus cardiopulmonary syndrome. How do people get infected?", m: 6, s: "26 to 28",
      p: [["Infection by inhaling particles contaminated by rodents", 1], ["Renal syndrome: Hantaan, Seoul, Dobrava or Puumala virus", 1], ["Renal syndrome: fever and acute kidney injury", 1], ["Cardiopulmonary syndrome: Sin Nombre virus", 1], ["Cardiopulmonary syndrome: febrile prodrome, then rapid respiratory deterioration", 1], ["Capillary leakage leads to pulmonary edema and hypotension", 1]]
    },
    {
      q: "Describe the transmission, clinical course and management of Ebola disease, and one difference from Marburg virus disease.", m: 7, s: "39 to 44",
      p: [["First infection after exposure to infected wildlife", 1], ["Person to person by direct contact with infected body fluids or contaminated materials", 1], ["Early fever, weakness, myalgia and gastrointestinal symptoms", 1], ["Fluid loss and shock, bleeding not in every case", 1], ["Optimized supportive care improves survival", 1], ["Specific monoclonal antibodies may be used in Ebola virus disease", 1], ["Marburg: linked to Egyptian fruit bats, or needs its own virus-specific treatment and vaccine", 1]]
    },
    {
      q: "Describe the phases of dengue, four warning signs and the tests used early and late.", m: 9, s: "49 to 53", pick: 9,
      p: [["Febrile phase: fever, headache, myalgia, sometimes rash", 1], ["Critical phase, often as the fever subsides", 1], ["Plasma leakage with hemoconcentration and shock", 1], ["Recovery phase with continued assessment", 1], ["Warning sign: severe abdominal pain", 1], ["Warning sign: persistent vomiting", 1], ["Warning sign: mucosal bleeding or fluid accumulation", 1], ["Warning sign: lethargy, restlessness or poor perfusion", 1], ["Early: RT-PCR or NS1 antigen", 1], ["Later: serology, which can cross-react", 1]]
    },
    {
      q: "A patient with suspected viral hemorrhagic fever arrives in your emergency room. What do you ask, and which steps protect staff and lead to a diagnosis?", m: 7, s: "9 to 13", pick: 7,
      p: [["Travel, residence and time of onset", 1], ["Tick or mosquito bites, animal contact and occupation", 1], ["Assess vital signs, hydration, bleeding and organ function", 1], ["Consider malaria, sepsis, leptospirosis and other local diagnoses", 1], ["Separate the patient early", 1], ["Use appropriate precautions against blood and body fluids", 1], ["Notify infection control and public health", 1], ["Send samples through the designated referral pathway", 1], ["Molecular test early, serology later", 1]]
    }
  ]
};
