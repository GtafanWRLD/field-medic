// Microbiology 2: Blood and tissue protozoa. Everything here comes from the 92 lecture slides.
module.exports = {
  id: "protozoa",
  notes: [
    {
      h: "Who is who", s: "2, 9, 32, 40, 47, 48, 57, 58, 66, 84", b: `
<div class="tbl"><table>
<thead><tr><th>Parasite</th><th>How it reaches people</th><th>Disease</th></tr></thead>
<tbody>
<tr><td><i>Plasmodium</i></td><td>Female <b><i>Anopheles</i></b> mosquito</td><td>Malaria</td></tr>
<tr><td><i>Toxoplasma gondii</i></td><td><b>Cat</b> feces, undercooked meat, placenta</td><td>Toxoplasmosis</td></tr>
<tr><td><i>Babesia</i></td><td><b><i>Ixodes</i></b> tick, transfusion</td><td>Babesiosis</td></tr>
<tr><td><i>Trypanosoma cruzi</i></td><td><b>Reduviid bug</b> (triatomine, "kissing bug")</td><td>Chagas disease</td></tr>
<tr><td><i>Trypanosoma brucei</i></td><td><b>Tsetse fly</b> (<i>Glossina</i>)</td><td>Sleeping sickness</td></tr>
<tr><td><i>Leishmania</i></td><td>Female <b>sandfly</b></td><td>Visceral, cutaneous, mucosal leishmaniasis</td></tr>
<tr><td>Free-living amebae</td><td>Water, soil, dust</td><td>Brain and eye infections</td></tr>
</tbody></table></div>
<p><b>Apicomplexa</b> (sporozoans): <i>Plasmodium, Toxoplasma, Babesia</i>. <b>Flagellates</b>: <i>Trypanosoma, Leishmania</i>.</p>`
    },
    {
      h: "Malaria: the five species", s: "3, 4, 8", b: `
<div class="tbl"><table>
<thead><tr><th>Species</th><th>Name</th><th>Fever every</th><th>Red cells</th><th>Where</th></tr></thead>
<tbody>
<tr><td><i>P. vivax</i></td><td>Benign tertian</td><td>48 h</td><td><b>Reticulocytes</b></td><td>Mostly outside sub-Saharan Africa</td></tr>
<tr><td><i>P. ovale</i></td><td>Benign tertian (ovale)</td><td>48 h</td><td>Young</td><td>Mostly sub-Saharan Africa</td></tr>
<tr><td><i>P. malariae</i></td><td><b>Quartan</b></td><td><b>72 h</b></td><td>Only <b>mature</b></td><td>South America, Asia, Africa</td></tr>
<tr><td><i>P. falciparum</i></td><td><b>Malignant</b> tertian</td><td>48 h</td><td><b>All ages</b></td><td>Africa, Southeast Asia, South America</td></tr>
<tr><td><i>P. knowlesi</i></td><td>Simian, quotidian</td><td><b>24 h</b></td><td><b>All ages</b></td><td>Southeast Asia</td></tr>
</tbody></table></div>
<ul>
<li><b><i>P. falciparum</i></b>: high parasitemia, quickly severe.</li>
<li><b><i>P. vivax</i> and <i>P. ovale</i></b>: sleeping liver forms (<b>hypnozoites</b>), so they can <b>relapse</b>.</li>
<li><b><i>P. knowlesi</i></b>: a zoonosis. It can also become severe, and so can <i>P. vivax</i>.</li>
</ul>
<p><b>Slide note:</b> Slide 8 gives two numbers for <i>P. vivax</i>: "72 hrs" next to the name and 48 h in the fever column. Learn <b>48 h</b>. The fever curve on slide 21 shows 48 h too. Only <i>P. malariae</i> has 72 h.</p>`
    },
    {
      h: "Malaria: life cycle", s: "5 to 7", fig: "malaria", b: `
<p><b>Definitive host</b>: female <i>Anopheles</i>. <b>Intermediate host</b>: human.</p>
<h4>In the human</h4>
<ol>
<li>The mosquito injects <b>sporozoites</b> with its saliva.</li>
<li>They reach the <b>liver</b> in about 30 minutes and multiply in liver cells (schizont).</li>
<li>In <i>P. vivax</i> and <i>P. ovale</i> some stay asleep as <b>hypnozoites</b>.</li>
<li>The liver cell bursts and releases <b>merozoites</b>.</li>
<li>Merozoites enter <b>red cells</b>: ring, trophozoite, schizont. The red cell bursts and new merozoites enter other red cells.</li>
<li>Some parasites become male and female <b>gametocytes</b>.</li>
</ol>
<h4>In the mosquito</h4>
<ol>
<li>It takes up gametocytes with the blood. They <b>mate in its gut</b>.</li>
<li>Ookinete, then oocyst, then sporozoites.</li>
<li>After <b>10 to 18 days</b> the sporozoites are in the <b>salivary glands</b>.</li>
</ol>
<p class="key">Sporozoite goes in, merozoite breaks red cells, gametocyte goes back to the mosquito, hypnozoite sleeps in the liver.</p>`
    },
    {
      h: "Malaria: spread and numbers", s: "9, 14 to 17", b: `
<ul>
<li>Mostly by <b>mosquito bite</b>. Also across the <b>placenta</b>, by <b>transfusion</b> and by intravenous drug use.</li>
<li>2024: about <b>282 million cases</b> and <b>610,000 deaths</b>.</li>
<li>WHO African Region: about <b>94% of cases and 95% of deaths</b>. About <b>75%</b> of the deaths there are children <b>under 5</b>.</li>
<li><b>Resistance</b> to drugs depends on species and place, so treatment follows current guidance for that region.</li>
<li>Ask about travel and residence, also <b>long ago</b>.</li>
</ul>`
    },
    {
      h: "Malaria: what goes wrong in the body", s: "8, 10, 19, 22", b: `
<p class="key">Most damage comes from destroyed red cells: they burst when merozoites leave, and the spleen holds and lyses them.</p>
<ul>
<li><b>Anemia</b>: hemolysis and inflammation.</li>
<li><b>Large spleen</b>: sinusoids full of red cells, plus more lymphocytes and macrophages.</li>
<li><b>Blackwater fever</b>: extensive hemolysis and kidney damage. <b>Hemoglobinuria</b> makes the urine dark and can lead to <b>acute renal failure</b>.</li>
<li><b>Cerebral malaria</b>: clumps of infected red cells <b>block capillaries</b>: hemorrhage and necrosis in the brain. Usually <i>P. falciparum</i>.</li>
</ul>`
    },
    {
      h: "Malaria: resistance and immunity", s: "12, 13", b: `
<div class="tbl"><table>
<thead><tr><th>Trait</th><th>Effect</th></tr></thead>
<tbody>
<tr><td><b>Sickle cell trait</b></td><td>Partly protects against <b>severe falciparum</b> malaria</td></tr>
<tr><td><b>Duffy negative</b></td><td>Fewer <b><i>P. vivax</i></b> infections, but not zero</td></tr>
<tr><td><b>G6PD deficiency</b></td><td>X-linked. The effect depends on the variant</td></tr>
</tbody></table></div>
<p>None of these rules out malaria in a patient with symptoms.</p>
<p><b>Premunition</b>: partial immunity. Antibodies block merozoites, so there are few parasites and mild symptoms.</p>
<p>A <b>non-immune</b> person, such as a first-time traveler, can get severe, life-threatening falciparum malaria.</p>`
    },
    {
      h: "Malaria: clinical picture", s: "18 to 22", b: `
<ul>
<li>Fever, chills, headache, muscle pain, tiredness. Sometimes gut symptoms. Early on it <b>looks like a viral infection</b>.</li>
<li>Clues: <b>anemia, low platelets, large spleen</b>.</li>
<li>Classic attack (paroxysm): <b>chills, fever, sweating</b>.</li>
</ul>
<p class="key">The fever can be irregular or continuous. You don't need a regular pattern to think of malaria, so test early.</p>
<div class="tbl"><table>
<thead><tr><th>Species</th><th>Complication</th></tr></thead>
<tbody>
<tr><td><i>P. falciparum</i></td><td>Severe anemia, <b>cerebral malaria</b>, organ injury</td></tr>
<tr><td><i>P. vivax</i>, <i>P. ovale</i></td><td><b>Relapse</b>. Severe disease is possible</td></tr>
<tr><td><i>P. knowlesi</i></td><td>Fast progression, organ dysfunction</td></tr>
</tbody></table></div>
<p><b>Impaired consciousness, seizures or coma</b>: treat immediately and support the patient. Check severity in every patient, whatever the species.</p>`
    },
    {
      h: "Malaria: diagnosis", s: "11, 23 to 26", b: `
<ul>
<li><b>Thick smear</b> (Giemsa): are there parasites?</li>
<li><b>Thin smear</b>: which <b>species</b>, morphology, parasitemia. Species matters because treatment differs.</li>
<li>Others: PCR, ELISA for a <i>P. falciparum</i> protein, <b>rapid test</b> (lateral flow strip).</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Species</th><th>What you see</th></tr></thead>
<tbody>
<tr><td><b><i>P. falciparum</i></b></td><td>Delicate <b>rings</b>, several in one red cell. <b>Crescent-shaped gametocytes</b>. Red cells not enlarged. Mature trophozoites hide in deep vessels</td></tr>
<tr><td><b><i>P. vivax</i></b></td><td>Red cells <b>enlarged</b>. Trophozoites like an ameba</td></tr>
<tr><td><b><i>P. ovale</i></b></td><td>Red cells slightly enlarged, <b>oval, tufted ends</b></td></tr>
<tr><td><b><i>P. malariae</i></b></td><td>Red cells not enlarged. Trophozoites often as a <b>band</b></td></tr>
<tr><td><b><i>P. knowlesi</i></b></td><td>Red cells not enlarged. Bands like <i>P. malariae</i>, many parasites like <i>P. falciparum</i></td></tr>
</tbody></table></div>
<p>Early in the infection the parasitemia can be low.</p>
<p><b>Making the films</b> (slide 26): spread a small drop into a circle for the thick film. For the thin film, push a second slide forward at 45 degrees. The thick film must be completely dry before staining.</p>`
    },
    {
      h: "Malaria: treatment and drug prevention", s: "27, 28", b: `
<ul>
<li>Choose by <b>severity, species, region and patient</b>.</li>
<li><b>Severe malaria: intravenous artesunate</b> at once, then a full oral course.</li>
<li><b><i>P. vivax</i> and <i>P. ovale</i></b>: think about treating the hypnozoites to stop relapses.</li>
</ul>
<p class="key">Before primaquine or tafenoquine, do a quantitative G6PD test.</p>
<p><b>Chemoprophylaxis</b>: atovaquone-proguanil, doxycycline or mefloquine, chosen by destination, resistance and patient. When to start and stop differs by drug.</p>
<p><b>Fever after travel is tested even if the traveler took prophylaxis.</b></p>`
    },
    {
      h: "Malaria: prevention", s: "29, 30", b: `
<ul>
<li>The mosquito bites from <b>dusk to dawn</b>: protection matters most at night.</li>
<li>Long clothing, repellents, <b>long-lasting insecticide nets</b>, window screens, insecticide on walls.</li>
<li>Drain standing water.</li>
<li><b>Vaccines</b>: WHO recommends <b>RTS,S/AS01</b> and <b>R21/Matrix-M</b> for eligible <b>children in endemic areas</b>. They are used together with nets, diagnosis and treatment, not instead of them.</li>
</ul>`
    },
    {
      h: "Toxoplasma: hosts and routes", s: "31 to 34", b: `
<p><b>Definitive host: the cat.</b> It sheds <b>oocysts</b> in its feces. <b>Intermediate hosts</b>: birds, mice, pigs, sheep. They carry <b>tissue cysts</b>. The cat gets infected again by eating them.</p>
<h4>How people get it</h4>
<ul>
<li><b>Undercooked meat</b> with tissue cysts.</li>
<li><b>Oocysts</b> in food, water or soil, or from cat litter.</li>
<li><b>Mother to child</b> before birth.</li>
<li>Rarely: organ transplant or transfusion.</li>
</ul>
<h4>In the body</h4>
<ol>
<li>Oocysts are swallowed.</li>
<li>The parasite enters the intestinal epithelium.</li>
<li>It spreads to brain, lungs, liver and eyes.</li>
<li>It multiplies slowly in <b>cysts</b>, held back mainly by <b>cell-mediated immunity</b>.</li>
</ol>
<p class="key">The cysts stay in the tissue without inflammation, until immunosuppression wakes them up.</p>`
    },
    {
      h: "Toxoplasmosis: clinical picture", s: "33, 35, 36", b: `
<div class="tbl"><table>
<thead><tr><th>Patient</th><th>Picture</th></tr></thead>
<tbody>
<tr><td>Healthy adult</td><td>Mostly <b>no symptoms</b>. Some have swollen <b>lymph nodes</b></td></tr>
<tr><td>Immunocompromised</td><td>Reactivation: <b>encephalitis</b></td></tr>
<tr><td>Newborn</td><td>Eye or neurological disease, at birth <b>or later</b>. Many have no signs at birth and need follow-up</td></tr>
<tr><td>Eye</td><td>After congenital or acquired infection</td></tr>
</tbody></table></div>
<p><b>Congenital toxoplasmosis</b> usually follows a <b>first infection of the mother during or shortly before pregnancy</b>. Risk and severity depend on the time in pregnancy. The picture on slide 35 shows chorioretinitis, cerebral calcification, large liver and spleen, and jaundice.</p>`
    },
    {
      h: "Toxoplasmosis: diagnosis, treatment, prevention", s: "37 to 39", b: `
<ul>
<li><b>Serology</b>: read IgG and IgM together with the history. <b>A positive IgM alone doesn't prove a recent infection.</b> IgG <b>avidity</b> helps with the timing.</li>
<li><b>PCR</b>: for congenital or brain infection.</li>
<li><b>Treatment</b>: healthy patients often need none. Severe disease: <b>pyrimethamine, sulfadiazine and leucovorin</b>. Pregnancy, congenital and eye disease need a specialist.</li>
</ul>
<h4>Prevention</h4>
<ul>
<li>Cook meat well, wash fruit and vegetables.</li>
<li>In pregnancy avoid <b>cat litter</b>, or use gloves and wash hands. No raw meat for the cat.</li>
<li>Advanced <b>HIV</b>: <b>trimethoprim-sulfamethoxazole</b> for eligible patients.</li>
</ul>`
    },
    {
      h: "Babesia", s: "40 to 46", b: `
<p>A zoonosis that looks like malaria under the microscope. <b>Definitive host</b>: <i>Ixodes</i> tick. <b>Intermediate host</b>: mouse and other small rodents. <b>Human</b>: accidental, dead-end host. Also spreads by <b>transfusion</b>.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Malaria</th><th>Babesiosis</th></tr></thead>
<tbody>
<tr><td>Vector</td><td><i>Anopheles</i></td><td><b><i>Ixodes</i> tick</b></td></tr>
<tr><td>Fever</td><td>Can be periodic</td><td><b>No periodicity</b></td></tr>
<tr><td>Blood film</td><td>Rings, species-specific forms</td><td>Rings and <b>tetrads: Maltese cross</b></td></tr>
<tr><td>Severe in</td><td>Non-immune people</td><td>No <b>spleen</b>, older age, weak immunity, HIV</td></tr>
</tbody></table></div>
<ul>
<li>Incubation <b>1 to 4 weeks</b>. Many infections are silent or mild.</li>
<li>Malaise, fever, chills, sweating, then <b>hemolytic anemia</b> and <b>renal failure</b>. Later a large liver and spleen.</li>
<li><b>Diagnosis</b>: blood film. PCR confirms, above all when there are few parasites.</li>
<li><b>Treatment</b>: usually none without symptoms. <b>Atovaquone plus azithromycin</b> is preferred. Alternative: clindamycin plus quinine. Exchange transfusion in some severe cases.</li>
<li><b>Prevention</b>: avoid ticks and remove them early.</li>
</ul>`
    },
    {
      h: "Trypanosoma cruzi: cycle and spread", s: "47 to 51", b: `
<p>Cause of <b>Chagas disease</b> (American trypanosomiasis). Vector: <b>reduviid bug</b>. Reservoirs: animals and humans.</p>
<ol>
<li>The bug bites at night, often around the <b>mouth or eyes</b>, and passes <b>trypomastigotes in its feces</b>.</li>
<li>They enter through the bite wound or a mucosa such as the <b>conjunctiva</b>.</li>
<li>Inside cells they become <b>amastigotes</b> and multiply.</li>
<li>They turn back into trypomastigotes, burst out and enter the blood.</li>
<li>They infect new cells, or the next bug takes them up. In the bug: epimastigotes in the midgut, infective forms in the hindgut.</li>
</ol>
<p class="key">The infective form is in the feces of the bug, not in its saliva.</p>
<h4>Other routes</h4>
<p><b>Mother to child</b> (WHO: now the leading route of new infections), contaminated food or drink, transfusion, transplant.</p>
<p>Numbers: 8 million infected, more than 100 million at risk, more than 10,000 deaths a year.</p>
<p><b>Slide note:</b> Slide 50 says rural, slide 51 says urban. Both are right. The bug lives in the walls of <b>rural</b> huts, so people catch it there. Most people who <b>have</b> the infection now live in <b>cities</b>.</p>`
    },
    {
      h: "Chagas disease: from infection to treatment", s: "49, 52 to 56", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Acute</th><th>Chronic</th></tr></thead>
<tbody>
<tr><td>Parasite</td><td>Trypomastigotes in blood, amastigotes in tissue</td><td><b>Amastigotes</b>, few in the blood</td></tr>
<tr><td>Picture</td><td>Often mild or silent. Fever, lymph nodes, <b>chagoma</b>, <b>Romaña sign</b> (swollen eyelid on one side)</td><td>Silent for years. Then <b>arrhythmia, cardiomyopathy, megaesophagus, megacolon</b></td></tr>
<tr><td>Diagnosis</td><td><b>Blood film</b> or molecular test</td><td><b>Serology with at least two different tests</b></td></tr>
</tbody></table></div>
<ul>
<li><b>Heart muscle</b> is hit most often and most severely. Damaged <b>neurons</b> explain arrhythmias and the wide colon and esophagus.</li>
<li>In chronic disease a negative smear <b>doesn't exclude</b> it.</li>
<li><b>Benznidazole and nifurtimox</b>: for acute, congenital and reactivated infection, and many chronic patients. Existing damage to heart or gut may be permanent.</li>
<li><b>Prevention</b>: avoid bites, better housing, insect control, testing of donated blood. No vaccine and no preventive drug.</li>
</ul>`
    },
    {
      h: "Trypanosoma brucei: cycle and immune evasion", s: "57 to 61", b: `
<p>Cause of <b>sleeping sickness</b> (African trypanosomiasis). Vector: <b>tsetse fly</b>. Both sexes bite and transmit, and the fly stays infectious for its whole life of 2 to 3 months.</p>
<ol>
<li>The fly <b>injects</b> metacyclic trypomastigotes from its <b>salivary gland</b>.</li>
<li>They become bloodstream trypomastigotes and multiply in <b>blood, lymph and spinal fluid</b>.</li>
<li>The next fly takes them up. They change in the midgut, then move to the salivary gland as epimastigotes.</li>
</ol>
<p class="key">Antigenic variation: trypanosomes keep changing their variant surface glycoprotein (VSG). Old antibodies no longer fit, so parasitemia and fever come in waves.</p>
<p><b>Slide note:</b> The picture on slide 59 shows <i>T. cruzi</i>, but the text is about <i>T. brucei</i>. Learn the text: changing surface glycoproteins belong to <i>T. brucei</i>.</p>`
    },
    {
      h: "Sleeping sickness: clinic to prevention", s: "60 to 65", b: `
<div class="tbl"><table>
<thead><tr><th></th><th><i>T. b. gambiense</i></th><th><i>T. b. rhodesiense</i></th></tr></thead>
<tbody>
<tr><td>Where</td><td><b>West</b> Africa, near water</td><td><b>East</b> Africa, dry areas</td></tr>
<tr><td>Course</td><td><b>Slow</b></td><td>Often more <b>acute</b></td></tr>
<tr><td>Serological screening</td><td>Especially useful</td><td></td></tr>
</tbody></table></div>
<p>Both occur in central Africa.</p>
<p><b>Slide note:</b> Slide 61 calls them "species" and writes <i>T. gambiense</i> and <i>T. rhodesiense</i>. Learn them as two <b>subspecies</b> of <i>T. brucei</i>, as on slides 57 and 64.</p>
<ul>
<li><b>Early</b>: fever, headache, swollen lymph nodes, sometimes a <b>chancre</b>.</li>
<li><b>Late (brain)</b>: <b>sleep disturbance</b>, changed behavior, neurological deficits. Can be fatal without treatment.</li>
<li><b>Diagnosis</b>: parasites in <b>blood or lymph node aspirate</b>. Concentrate the sample if there are few. <b>CSF</b> shows if the brain is involved and gives the stage.</li>
<li><b>Treatment</b>: depends on subspecies, stage and age. <b>Fexinidazole</b> is an option for eligible patients with either form.</li>
<li><b>Prevention</b>: protective clothing, vector control, early diagnosis. No widely available vaccine.</li>
</ul>`
    },
    {
      h: "The two trypanosomes side by side", s: "47 to 63", b: `
<div class="tbl"><table>
<thead><tr><th></th><th><i>T. cruzi</i></th><th><i>T. brucei</i></th></tr></thead>
<tbody>
<tr><td>Disease</td><td>Chagas, Latin America</td><td>Sleeping sickness, sub-Saharan Africa</td></tr>
<tr><td>Vector</td><td>Reduviid bug, by <b>feces</b></td><td>Tsetse fly, by <b>injection</b></td></tr>
<tr><td>Multiplies</td><td><b>Inside cells</b> as amastigote</td><td>In <b>blood, lymph and CSF</b> as trypomastigote</td></tr>
<tr><td>Main organs</td><td>Heart, esophagus, colon</td><td>Lymph nodes, brain</td></tr>
<tr><td>Drugs</td><td>Benznidazole, nifurtimox</td><td>Fexinidazole</td></tr>
</tbody></table></div>`
    },
    {
      h: "Leishmania: two forms and the cycle", s: "66 to 69", fig: "leishmania", b: `
<div class="two">
<div><h4>Promastigote</h4><p>Long, with a free <b>flagellum</b>. In the <b>sandfly</b>. The <b>infective</b> form.</p></div>
<div><h4>Amastigote</h4><p>Round, inside <b>human macrophages</b>. The <b>diagnostic</b> form.</p></div>
</div>
<ol>
<li>The female sandfly injects <b>promastigotes</b> into the skin.</li>
<li><b>Macrophages</b> take them up.</li>
<li>Inside, they become <b>amastigotes</b>, multiply and infect other cells.</li>
<li>The next sandfly takes up infected macrophages.</li>
<li>In its gut they become promastigotes again, divide and move to the proboscis.</li>
</ol>
<p>Species: <i>L. donovani</i> complex, <i>L. tropica</i>, <i>L. mexicana</i>, <i>L. braziliensis</i> complex. Species and place decide the disease.</p>`
    },
    {
      h: "Visceral leishmaniasis (kala-azar)", s: "70 to 75", b: `
<ul>
<li>Cause: <b><i>L. donovani</i></b>, in Türkiye <b><i>L. infantum</i></b>. Reservoir: <b>dogs</b> around the Mediterranean. In some regions <b>humans</b> are central.</li>
<li><b>Long fever, weakness, weight loss, large spleen</b>. Low red cells, white cells and platelets. "Kala-azar" means black fever, from the darker skin.</li>
<li>Secondary infections and bleeding make it severe.</li>
<li><b>Diagnosis</b>: amastigotes or DNA in tissue, commonly <b>bone marrow</b>. Serology supports it. The <b>leishmanin skin test</b> is not reliable alone.</li>
<li><b>Treatment</b>: <b>liposomal amphotericin B</b> is an important option in many places. Relapse is possible, above all with weak immunity.</li>
<li><b>Prevention</b>: nets, protective clothing, repellents, insecticide.</li>
</ul>
<p><b>Slide note:</b> Slide 70 names only <i>L. donovani</i>. Microbiology 4, slide 22, names <i>L. infantum</i> for Türkiye. Learn <i>L. donovani</i> as the general answer and <i>L. infantum</i> when the question is about Türkiye.</p>
<p><b>Slide note:</b> The picture on slide 74 puts antimonials first. Learn <b>liposomal amphotericin B</b>. The slide text and Microbiology 4, slide 22, both name it.</p>`
    },
    {
      h: "Cutaneous and mucocutaneous leishmaniasis", s: "76 to 83", b: `
<div class="tbl"><table>
<thead><tr><th>Species</th><th>Where</th><th>Disease</th></tr></thead>
<tbody>
<tr><td><i>L. tropica</i></td><td><b>Old World</b></td><td>Skin</td></tr>
<tr><td><i>L. mexicana</i></td><td>Americas</td><td>Skin</td></tr>
<tr><td><b><i>L. braziliensis</i></b> complex</td><td>Americas</td><td>Skin <b>and mucosa</b></td></tr>
</tbody></table></div>
<ul>
<li><b>Skin</b>: papule or nodule, then a <b>necrotic ulcer at the bite</b> with a granulomatous reaction. Some heal alone, often with a scar. Bacteria often infect the ulcer too.</li>
<li><b>Mucosa</b>: nose and mouth, sometimes <b>years after</b> the skin lesion. Obstruction, bleeding, destruction of tissue and cartilage.</li>
<li><b>Diagnosis</b>: amastigotes or DNA from the lesion, by microscopy and PCR. The <b>species</b> matters for treatment and for the mucosal risk. The leishmanin skin test alone doesn't confirm active infection.</li>
<li><b>Treatment</b>: some skin lesions locally, others systemically. Antimonials are an option in some places, not always the first choice.</li>
</ul>`
    },
    {
      h: "Free-living amebae", s: "84 to 91", b: `
<div class="tbl"><table>
<thead><tr><th></th><th><i>Naegleria fowleri</i></th><th><i>Acanthamoeba</i></th><th><i>Balamuthia</i></th></tr></thead>
<tbody>
<tr><td>Disease</td><td><b>Primary amebic meningoencephalitis (PAM)</b></td><td><b>Keratitis</b>, granulomatous amebic encephalitis</td><td>Granulomatous amebic encephalitis</td></tr>
<tr><td>Who</td><td><b>Healthy</b> people after swimming in <b>warm freshwater</b></td><td>Keratitis: healthy <b>contact lens</b> users. Brain: weak immunity</td><td>Weak or normal immunity</td></tr>
<tr><td>Way in</td><td><b>Nose</b>, then along the <b>olfactory nerves</b></td><td>Eye, nose and airways, broken skin</td><td>Nose and airways, broken skin</td></tr>
<tr><td>Speed</td><td><b>Rapid</b></td><td>More gradual</td><td>More gradual</td></tr>
<tr><td>In tissue</td><td><b>Only trophozoites</b></td><td>Trophozoites and <b>cysts</b></td><td>Trophozoites and <b>cysts</b></td></tr>
</tbody></table></div>
<ul>
<li>PAM starts with headache, fever and meningeal signs, so it <b>looks like bacterial meningitis</b>. It is an emergency.</li>
<li><b>Diagnosis</b>: cornea, CSF or tissue. Microscopy, confocal imaging, PCR.</li>
<li><b>Treatment</b>: specialist at once, <b>combination therapy</b> for PAM. Keratitis: eye doctor quickly.</li>
<li><b>Prevention</b>: keep contact lenses away from water. Keep water out of the nose: nose clip, head above water. Distilled or boiled water for nasal rinsing.</li>
</ul>`
    }
  ],
  cards: [
    ["Three blood and tissue protozoa that are Apicomplexa", "Plasmodium, Toxoplasma, Babesia.", "2"],
    ["Two flagellates of blood and tissue", "Trypanosoma and Leishmania.", "2"],
    ["Five Plasmodium species that infect humans", "vivax, ovale, malariae, falciparum, knowlesi.", "3"],
    ["Which Plasmodium species form hypnozoites?", "P. vivax and P. ovale. They can relapse.", "4"],
    ["Zoonotic Plasmodium species", "P. knowlesi.", "3"],
    ["Fever cycle of P. malariae", "72 hours (quartan).", "8"],
    ["Fever cycle of P. knowlesi", "24 hours (quotidian).", "8"],
    ["Malignant tertian malaria", "P. falciparum.", "8"],
    ["Which red cells does P. vivax infect?", "Reticulocytes.", "8"],
    ["Which red cells does P. falciparum infect?", "Red cells of all ages.", "8"],
    ["Definitive host of Plasmodium", "The female Anopheles mosquito. Humans are the intermediate host.", "6"],
    ["Stage injected by the malaria mosquito", "Sporozoite.", "7"],
    ["Stage released when infected red cells burst", "Merozoite.", "5"],
    ["Stage the mosquito takes up", "Gametocytes, male and female.", "7"],
    ["Time until sporozoites reach the mosquito's salivary glands", "10 to 18 days.", "7"],
    ["Blackwater fever", "Dark urine from hemoglobinuria after extensive hemolysis. It can lead to acute renal failure.", "8"],
    ["Mechanism of cerebral malaria", "Aggregates of parasitized red cells block brain capillaries: hemorrhage and necrosis.", "8"],
    ["Why is the spleen large in malaria?", "Sinusoids congested with red cells, and hyperplasia of lymphocytes and macrophages.", "10"],
    ["Sickle cell trait and malaria", "Partial protection against severe falciparum malaria.", "12"],
    ["Which species is less common in Duffy-negative people?", "P. vivax. Protection is not absolute.", "12"],
    ["Premunition", "Partial immunity: antibodies block merozoites, with low parasitemia and mild symptoms.", "13"],
    ["Share of malaria deaths in the WHO African Region (2024)", "About 95%.", "16"],
    ["Three phases of a classic malaria attack", "Chills, fever, sweating.", "21"],
    ["Crescent-shaped gametocytes", "P. falciparum.", "24"],
    ["Enlarged red cells with ameba-like trophozoites", "P. vivax.", "25"],
    ["Band-shaped trophozoites: typical species", "P. malariae. They may also be seen in P. knowlesi.", "25"],
    ["Drug for severe malaria", "Intravenous artesunate, followed by a complete oral regimen.", "27"],
    ["Test before primaquine or tafenoquine", "Quantitative G6PD test.", "27"],
    ["Three drugs for malaria chemoprophylaxis", "Atovaquone-proguanil, doxycycline, mefloquine.", "28"],
    ["Two malaria vaccines recommended by WHO", "RTS,S/AS01 and R21/Matrix-M.", "30"],
    ["Definitive host of Toxoplasma gondii", "The cat.", "32"],
    ["Two forms of Toxoplasma that infect people by mouth", "Tissue cysts in undercooked meat, and oocysts in food, water or soil.", "34"],
    ["Which immunity mainly controls Toxoplasma?", "Cell-mediated immunity.", "33"],
    ["Toxoplasma reactivation in immunocompromised patients", "Encephalitis.", "36"],
    ["When does congenital toxoplasmosis usually happen?", "After a primary infection of the mother during or shortly before pregnancy.", "35"],
    ["Toxoplasma IgM positive alone", "Doesn't establish a recent infection. IgG avidity can help.", "37"],
    ["Treatment of severe toxoplasmosis", "Pyrimethamine, sulfadiazine and leucovorin.", "38"],
    ["Toxoplasma prophylaxis in advanced HIV", "Trimethoprim-sulfamethoxazole.", "39"],
    ["Vector of Babesia", "Ixodes tick.", "40"],
    ["Maltese cross", "Tetrad of Babesia merozoites in a red cell.", "41"],
    ["Who gets severe babesiosis?", "People without a working spleen, older people and immunosuppressed patients.", "43"],
    ["Preferred treatment of babesiosis", "Atovaquone plus azithromycin.", "46"],
    ["How does T. cruzi enter the body?", "From the feces of the reduviid bug, through the bite wound or a mucosa.", "48"],
    ["Romaña sign", "Swelling of the eyelid on one side in acute Chagas disease.", "52"],
    ["Organs damaged in chronic Chagas disease", "Heart, esophagus (megaesophagus), colon (megacolon).", "53"],
    ["Diagnosis of chronic Chagas disease", "Serology with at least two different tests.", "54"],
    ["Two drugs against T. cruzi", "Benznidazole and nifurtimox.", "55"],
    ["Leading route of new T. cruzi infections according to WHO", "Congenital transmission.", "51"],
    ["Vector of sleeping sickness", "Tsetse fly (Glossina).", "58"],
    ["How do African trypanosomes escape antibodies?", "They change their variant surface glycoproteins.", "59"],
    ["Gambiense or rhodesiense: which is slower?", "Gambiense. Rhodesiense disease is often more acute.", "62"],
    ["Why examine CSF in sleeping sickness?", "To see CNS involvement and the stage of the disease.", "63"],
    ["Oral option for eligible patients with sleeping sickness", "Fexinidazole.", "64"],
    ["Promastigote", "Leishmania form with a flagellum in the sandfly. Infective for humans.", "67, 68"],
    ["Amastigote", "Leishmania form inside human macrophages. Diagnostic form.", "68"],
    ["Cause of kala-azar", "Leishmania donovani. In Türkiye: Leishmania infantum (Microbiology 4, slide 22).", "70"],
    ["Common specimen in visceral leishmaniasis", "Bone marrow.", "73"],
    ["Leishmania complex with mucosal disease", "L. braziliensis complex, in the Americas.", "76"],
    ["Disease caused by Naegleria fowleri", "Primary amebic meningoencephalitis (PAM).", "84"],
    ["How does Naegleria reach the brain?", "Through the nose and along the olfactory nerves.", "86"],
    ["Ameba that infects the cornea of contact lens users", "Acanthamoeba.", "88"],
    ["Which free-living ameba forms no cysts in human tissue?", "Naegleria. Only trophozoites are found.", "89"]
  ],
  quiz: [
    { q: "A traveler has irregular fever and headache two weeks after visiting West Africa. What is the best first step?", o: ["Thick and thin blood smears now", "Wait for a regular fever pattern", "Serology after one month", "Treat as flu and review in a week"], why: "Early malaria looks like a viral infection, and a periodic fever is not required for the diagnosis.", s: "18, 19, 21, 23" },
    { q: "A blood film shows delicate rings, two in one red cell, and crescent-shaped gametocytes. Which species is it?", o: ["Plasmodium falciparum", "Plasmodium vivax", "Plasmodium malariae", "Plasmodium ovale"], why: "P. vivax and P. ovale enlarge the red cells. P. malariae often shows band forms.", s: "24, 25" },
    { q: "A man was treated for malaria in Asia. Eight months later, without new travel, the fever returns. What is the best explanation?", o: ["Hypnozoites of P. vivax in the liver", "Gametocytes of P. falciparum in the spleen", "New merozoites of P. malariae in the skin", "Sporozoites of P. knowlesi in the brain"], why: "P. vivax and P. ovale have dormant liver forms and can relapse.", s: "4, 22" },
    { q: "Which test must be done before you give primaquine?", o: ["Quantitative G6PD test", "Duffy blood group test", "Sickle cell trait test", "Toxoplasma IgG avidity"], why: "It is required before primaquine or tafenoquine. Duffy status and sickle cell trait change the risk of malaria, not this decision.", s: "12, 27" },
    { q: "A patient with falciparum malaria has seizures and becomes unconscious. Which treatment is needed?", o: ["Intravenous artesunate", "Oral mefloquine", "Oral primaquine", "Intravenous clindamycin"], why: "Severe malaria needs urgent IV artesunate, then a full oral course. Mefloquine is named for prophylaxis, primaquine for hypnozoites.", s: "20, 27, 28" },
    { q: "Fever comes every 72 hours (quartan malaria). Which species fits?", o: ["Plasmodium malariae", "Plasmodium knowlesi", "Plasmodium falciparum", "Plasmodium ovale"], why: "P. knowlesi has a 24-hour cycle. The other two have a 48-hour cycle.", s: "8" },
    { q: "A forest worker in Southeast Asia has daily fever and high parasitemia. The parasite also infects monkeys. Which species is most likely?", o: ["Plasmodium knowlesi", "Plasmodium ovale", "Plasmodium vivax", "Plasmodium malariae"], why: "It is the zoonotic (simian) species with a 24-hour cycle. It can progress rapidly.", s: "3, 8, 22, 25" },
    { q: "In which host does Plasmodium mate?", o: ["Female Anopheles mosquito", "Male Anopheles mosquito", "Human liver", "Human red cells"], why: "Gametocytes mate in the gut of the female mosquito, so she is the definitive host. In the human the parasite grows and multiplies, but it doesn't mate.", s: "5 to 7" },
    { q: "Which stage is injected when a malaria mosquito bites?", o: ["Sporozoite", "Merozoite", "Gametocyte", "Hypnozoite"], why: "Gametocytes go the other way, from the human to the mosquito.", s: "7" },
    { q: "A patient with untreated malaria passes very dark urine and the kidneys fail. What is the cause?", o: ["Hemoglobin from extensive hemolysis", "Bleeding from the bladder wall", "Parasites growing in the urine", "Bile from a blocked bile duct"], why: "This is blackwater fever. Hemoglobinuria can lead to acute renal failure.", s: "8" },
    { q: "A man with sickle cell trait has fever after a trip to an endemic area. What is right?", o: ["Test him for malaria like anyone else", "Malaria is excluded by the trait", "Only P. vivax is possible", "Give a vaccine and send him home"], why: "The trait partly protects against severe falciparum malaria. It doesn't exclude malaria.", s: "12" },
    { q: "A traveler took doxycycline correctly and still has fever after the trip. What do you do?", o: ["Test for malaria anyway", "Exclude malaria and look elsewhere", "Continue doxycycline for a month", "Give primaquine without a test"], why: "Fever after travel needs testing even after prophylaxis. Primaquine needs a G6PD test first.", s: "27, 28" },
    { q: "How does cerebral malaria damage the brain?", o: ["Infected red cells block capillaries", "Sporozoites destroy the neurons", "Hypnozoites form cysts in the brain", "Antibodies attack the brain tissue"], why: "Blocked capillaries lead to hemorrhage and necrosis. Hypnozoites stay in the liver.", s: "6, 8" },
    { q: "A pregnant woman has a cat and asks about toxoplasmosis. What is the best advice?", o: ["Avoid cat litter and eat only well-cooked meat", "Avoid mosquito bites and sleep under a bed net", "Take pyrimethamine every day until the birth", "Feed the cat only raw meat from the butcher"], why: "Oocysts are in cat feces and tissue cysts in undercooked meat. Raw meat can infect the cat.", s: "32, 34, 39" },
    { q: "A patient with advanced HIV develops encephalitis. Old Toxoplasma cysts became active again. Which treatment fits?", o: ["Pyrimethamine plus sulfadiazine", "Atovaquone plus azithromycin", "Benznidazole or nifurtimox", "Clindamycin plus quinine"], why: "Leucovorin is given with them. Atovaquone plus azithromycin is for babesiosis, and benznidazole for Chagas disease.", s: "33, 36, 38, 46" },
    { q: "A pregnant woman has a positive Toxoplasma IgM and no symptoms. What does it mean?", o: ["It doesn't prove a recent infection", "It proves infection in this week", "It proves that the baby is infected", "It excludes an older infection"], why: "IgG and IgM are read together with the history. IgG avidity can help with the timing.", s: "37" },
    { q: "A woman without a spleen has fever and hemolytic anemia after a tick bite in the USA. The film shows rings and tetrads. What is it?", o: ["Babesiosis", "Falciparum malaria", "Chagas disease", "Visceral leishmaniasis"], why: "The tetrad (Maltese cross) and the Ixodes tick point to Babesia. Rings alone can look like Plasmodium.", s: "40 to 45" },
    { q: "Which treatment is preferred for symptomatic babesiosis?", o: ["Atovaquone plus azithromycin", "Artesunate plus primaquine", "Benznidazole plus nifurtimox", "Pyrimethamine plus sulfadiazine"], why: "Clindamycin plus quinine is the alternative.", s: "46" },
    { q: "How does babesiosis differ from malaria?", o: ["The fever has no periodicity", "It never infects red cells", "Humans are the definitive host", "Mosquitoes transmit it"], why: "Babesia does infect red cells. The tick is the definitive host, and the human is a dead-end host.", s: "40, 41, 44" },
    { q: "A child in rural Latin America has fever and one swollen eyelid. Which vector caused it?", o: ["Reduviid bug", "Tsetse fly", "Sandfly", "Ixodes tick"], why: "Romaña sign: bug feces with T. cruzi reached the conjunctiva.", s: "48, 50, 52" },
    { q: "A 50-year-old from Bolivia has an arrhythmia and megacolon. The blood smear is negative. What do you order?", o: ["Two different serological tests", "One repeat of the blood smear", "Bone marrow aspirate", "Lumbar puncture"], why: "In chronic Chagas disease the parasitemia is low, so a negative smear doesn't exclude it.", s: "53, 54" },
    { q: "Where is the infective form of Trypanosoma cruzi in the bug?", o: ["In its feces", "In its saliva", "On its legs", "In its eggs"], why: "The feces enter the bite wound or a mucosa. In the tsetse fly, T. brucei is in the salivary gland.", s: "48, 58" },
    { q: "A man from East Africa has fever, a chancre and quickly changing behavior after fly bites. Which parasite is most likely?", o: ["Trypanosoma brucei rhodesiense", "Trypanosoma brucei gambiense", "Trypanosoma cruzi", "Leishmania donovani"], why: "Rhodesiense disease occurs in East Africa and is often more acute. Gambiense disease is slower and typical of West Africa.", s: "57, 61, 62" },
    { q: "Why does fever come back in waves in African sleeping sickness?", o: ["The parasite changes its surface glycoproteins", "Hypnozoites wake up in the liver", "The patient is bitten again every week", "Cysts burst in the heart muscle"], why: "New variants escape antibodies against the old ones. Hypnozoites belong to P. vivax and P. ovale.", s: "4, 59, 60" },
    { q: "Why do you examine the CSF of a patient with sleeping sickness?", o: ["To find the stage of the disease", "To identify the type of fly", "To exclude heart involvement", "To measure the drug level"], why: "CSF shows whether the CNS is involved, and treatment depends on the stage.", s: "63, 64" },
    { q: "Which form of Leishmania do you see in a bone marrow sample?", o: ["Amastigotes in macrophages", "Promastigotes with a flagellum", "Trypomastigotes in plasma", "Oocysts in fat cells"], why: "Promastigotes are the form in the sandfly.", s: "67, 68, 73" },
    { q: "A man had a skin ulcer after a stay in Brazil. Years later his nose is blocked and bleeds, and the tissue is destroyed. What is the likely cause?", o: ["Leishmania braziliensis", "Leishmania donovani complex", "Leishmania tropica", "Leishmania mexicana"], why: "Mucosal disease can appear years after the skin lesion. L. tropica is an Old World species of the skin.", s: "76, 80" },
    { q: "Fever for two months, weight loss, a large spleen and low blood cells. A leishmanin skin test is suggested. What is right?", o: ["It is not reliable alone, take bone marrow", "It is the best single test, start with it", "It replaces microscopy and PCR of tissue", "It shows which drug will work best"], why: "In visceral leishmaniasis amastigotes or DNA are looked for in tissue, commonly bone marrow.", s: "72, 73" },
    { q: "A healthy boy swam in a warm lake. Days later he has severe headache, fever and a stiff neck and gets worse fast. Which parasite must you think of?", o: ["Naegleria fowleri", "Acanthamoeba", "Balamuthia mandrillaris", "Toxoplasma gondii"], why: "PAM is rapid and looks like bacterial meningitis. Acanthamoeba and Balamuthia are usually more gradual.", s: "86 to 88" },
    { q: "A healthy student rinses contact lenses with tap water and gets keratitis. Which organism fits?", o: ["Acanthamoeba", "Naegleria fowleri", "Leishmania tropica", "Balamuthia mandrillaris"], why: "Lenses should be kept away from water. Naegleria enters through the nose and reaches the brain.", s: "88, 91" },
    { q: "A brain biopsy shows amebic trophozoites and cysts. Which organism is excluded?", o: ["Naegleria fowleri", "Acanthamoeba", "Balamuthia mandrillaris", "None of them"], why: "Naegleria occurs only as trophozoites in human tissue. The other two may have both forms.", s: "89" }
  ],
  drills: [
    {
      type: "sort", title: "Which vector?", how: "Who transmits it?", s: "9, 40, 48, 58, 66",
      options: ["Anopheles mosquito", "Ixodes tick", "Reduviid bug", "Tsetse fly", "Sandfly"],
      items: [["Malaria", "Anopheles mosquito"], ["Plasmodium knowlesi", "Anopheles mosquito"], ["Babesiosis", "Ixodes tick"], ["Chagas disease", "Reduviid bug"], ["Trypanosoma cruzi", "Reduviid bug"], ["Sleeping sickness", "Tsetse fly"], ["Trypanosoma brucei", "Tsetse fly"], ["Kala-azar", "Sandfly"], ["Leishmania braziliensis", "Sandfly"]]
    },
    {
      type: "sort", title: "Which Plasmodium?", how: "Choose the species that fits best.", s: "3, 8, 12, 24, 25",
      options: ["P. vivax", "P. malariae", "P. falciparum", "P. knowlesi"],
      items: [["Fever every 72 hours (quartan)", "P. malariae"], ["Fever every 24 hours", "P. knowlesi"], ["Only mature red cells", "P. malariae"], ["Reticulocytes", "P. vivax"], ["Crescent-shaped gametocytes", "P. falciparum"], ["Malignant tertian malaria", "P. falciparum"], ["Hypnozoites in the liver", "P. vivax"], ["Rarer in Duffy-negative people", "P. vivax"], ["Zoonotic (simian) malaria", "P. knowlesi"], ["Usual cause of cerebral malaria", "P. falciparum"]]
    },
    {
      type: "order", title: "Life cycle of malaria", how: "Start with the bite. Tap the steps in the right order.", s: "5 to 7",
      items: ["The mosquito injects sporozoites", "Parasites multiply in liver cells", "Merozoites leave the liver", "Merozoites multiply in red cells", "Some parasites become gametocytes", "A mosquito takes up the gametocytes", "They mate in the mosquito's gut", "Sporozoites reach the salivary glands"]
    },
    {
      type: "sort", title: "T. cruzi or T. brucei?", how: "Which trypanosome does it describe?", s: "47 to 64",
      options: ["T. cruzi", "T. brucei"],
      items: [["Chagas disease", "T. cruzi"], ["Sleeping sickness", "T. brucei"], ["Infective form in bug feces", "T. cruzi"], ["Injected from the salivary gland", "T. brucei"], ["Amastigotes in heart muscle", "T. cruzi"], ["Changes its surface glycoproteins", "T. brucei"], ["Megacolon", "T. cruzi"], ["Benznidazole", "T. cruzi"], ["Fexinidazole", "T. brucei"], ["CSF shows the stage", "T. brucei"]]
    },
    {
      type: "type", title: "Name it", how: "Type the stage, parasite or drug. Small spelling slips are fine.",
      items: [["Sleeping liver stage of P. vivax", ["hypnozoite", "hypnozoites"], "4"], ["Stage injected by the malaria mosquito", ["sporozoite", "sporozoites"], "7"], ["IV drug for severe malaria", ["artesunate", "iv artesunate", "intravenous artesunate"], "27"], ["Definitive host of Toxoplasma", ["cat", "cats", "the cat"], "32"], ["Shape of the Babesia tetrad", ["maltese cross", "cross"], "41"], ["One-sided eyelid swelling in Chagas disease", ["romana sign", "romaña sign", "romana", "romaña", "romana's sign"], "52"], ["Leishmania form inside macrophages", ["amastigote", "amastigotes"], "68"], ["Ameba that causes PAM", ["naegleria fowleri", "naegleria", "n. fowleri"], "84"], ["Ameba that causes keratitis", ["acanthamoeba", "acanthameba"], "88"], ["Enzyme to test before primaquine", ["g6pd", "glucose-6-phosphate dehydrogenase"], "27"]]
    }
  ],
  match: [
    ["Plasmodium falciparum", "Crescent-shaped gametocytes"], ["Plasmodium vivax", "Reticulocytes and relapses"], ["Plasmodium malariae", "Quartan fever, every 72 hours"], ["Plasmodium knowlesi", "Fever every 24 hours, zoonotic"], ["Babesia", "Maltese cross"], ["Toxoplasma gondii", "Oocysts in cat feces"],
    ["Severe malaria", "Intravenous artesunate"], ["Babesiosis", "Atovaquone plus azithromycin"], ["Chagas disease", "Benznidazole or nifurtimox"], ["Sleeping sickness", "Fexinidazole"], ["Visceral leishmaniasis", "Liposomal amphotericin B"], ["Severe toxoplasmosis", "Pyrimethamine, sulfadiazine, leucovorin"],
    ["Sporozoite", "Injected by the malaria mosquito"], ["Merozoite", "Leaves a burst red cell and enters the next"], ["Hypnozoite", "Sleeps in the liver"], ["Gametocyte", "Taken up by the mosquito to mate"], ["Promastigote", "Has a flagellum, lives in the sandfly"], ["Amastigote", "Lives inside human macrophages"],
    ["Romaña sign", "Eyelid swelling in acute Chagas disease"], ["Megacolon", "Neuronal damage in chronic Chagas disease"], ["Blackwater fever", "Hemoglobinuria in malaria"], ["Kala-azar", "Long fever, large spleen, low blood cells"], ["Naegleria fowleri", "Rapid meningoencephalitis after swimming"], ["Acanthamoeba", "Keratitis in contact lens users"]
  ],
  exam: [
    {
      q: "Describe the life cycle of Plasmodium in the human and in the mosquito. Name the definitive and the intermediate host.", m: 8, s: "5 to 7",
      p: [["Definitive host: female Anopheles. Intermediate host: human", 1], ["The mosquito injects sporozoites with its saliva", 1], ["They multiply in liver cells and release merozoites", 1], ["P. vivax and P. ovale can stay in the liver as hypnozoites", 1], ["Merozoites invade red cells, multiply and destroy them", 1], ["Some parasites become male and female gametocytes", 1], ["The mosquito ingests gametocytes, which mate in its gut", 1], ["After 10 to 18 days sporozoites are in the salivary glands", 1]]
    },
    {
      q: "Compare P. falciparum, P. vivax, P. malariae and P. knowlesi: fever cycle, infected red cells and one special feature.", m: 8, s: "3, 4, 8, 24, 25",
      p: [["P. falciparum: 48 hours, red cells of all ages", 1], ["P. falciparum: high parasitemia, cerebral malaria or crescent-shaped gametocytes", 1], ["P. vivax: 48 hours, reticulocytes", 1], ["P. vivax: hypnozoites and relapse, or enlarged red cells", 1], ["P. malariae: 72 hours, only mature red cells", 1], ["P. malariae: band-shaped trophozoites, or quartan malaria", 1], ["P. knowlesi: 24 hours, red cells of all ages", 1], ["P. knowlesi: zoonotic, Southeast Asia or rapid progression", 1]]
    },
    {
      q: "A traveler returns from Africa with fever and confusion. How do you diagnose malaria, which complications do you look for, and how do you treat?", m: 7, s: "8, 20, 22, 23, 27",
      p: [["Thick smear to detect parasites", 1], ["Thin smear for species, morphology and parasitemia", 1], ["Rapid diagnostic test or PCR as additional tests", 1], ["Cerebral malaria: impaired consciousness, seizures or coma", 1], ["Severe anemia, or hemoglobinuria with renal failure", 1], ["Urgent intravenous artesunate", 1], ["Then a complete oral regimen, with supportive care", 1]]
    },
    {
      q: "Name five measures to prevent malaria.", m: 5, s: "28 to 30", pick: 5,
      p: [["Long-lasting insecticide nets or window screens", 1], ["Protective clothing, above all from dusk to dawn", 1], ["Insect repellents", 1], ["Spraying walls with insecticide", 1], ["Draining stagnant water", 1], ["Chemoprophylaxis, e.g. atovaquone-proguanil, doxycycline or mefloquine", 1], ["Vaccines RTS,S/AS01 or R21/Matrix-M for eligible children in endemic areas", 1]]
    },
    {
      q: "Describe toxoplasmosis: hosts, routes of infection, clinical picture in three patient groups, and prevention in pregnancy.", m: 8, s: "32 to 39",
      p: [["Definitive host: cat, which sheds oocysts in its feces", 1], ["Undercooked meat with tissue cysts", 1], ["Oocysts in contaminated food, water or soil", 1], ["Congenital transmission after primary maternal infection", 1], ["Immunocompetent: asymptomatic or lymphadenopathy", 1], ["Immunocompromised: reactivation with encephalitis", 1], ["Congenital: eye or neurological disease, at birth or later", 1], ["In pregnancy: cook meat, wash produce, avoid cat litter or use gloves", 1]]
    },
    {
      q: "Describe babesiosis: vector, hosts, patients at risk, clinical picture, diagnosis and treatment.", m: 7, s: "40 to 46",
      p: [["Vector and definitive host: Ixodes tick", 1], ["Rodents are the reservoir, humans are accidental or dead-end hosts", 1], ["Also transmitted by blood transfusion", 1], ["Severe with asplenia, older age or immunosuppression", 1], ["Fever without periodicity, hemolytic anemia, possible renal failure", 1], ["Blood film with rings and tetrads (Maltese cross), PCR to confirm", 1], ["Atovaquone plus azithromycin", 1]]
    },
    {
      q: "Compare Chagas disease and African sleeping sickness: parasite, vector and way of infection, main organs, diagnosis and drugs.", m: 10, s: "47 to 64",
      p: [["Chagas: Trypanosoma cruzi", 1], ["Chagas: reduviid bug, infection through its feces", 1], ["Chagas: heart, esophagus and colon", 1], ["Chagas: blood film in the acute phase, two serological tests in the chronic phase", 1], ["Chagas: benznidazole or nifurtimox", 1], ["Sleeping sickness: Trypanosoma brucei gambiense or rhodesiense", 1], ["Sleeping sickness: tsetse fly, injected with the bite", 1], ["Sleeping sickness: lymph nodes, then the CNS with sleep and behavior changes", 1], ["Sleeping sickness: parasites in blood or lymph node aspirate, CSF for the stage", 1], ["Sleeping sickness: fexinidazole for eligible patients", 1]]
    },
    {
      q: "Describe the life cycle of Leishmania and the three clinical forms with a typical species for each.", m: 7, s: "66 to 80",
      p: [["The female sandfly injects promastigotes", 1], ["Macrophages take them up and they become amastigotes", 1], ["Amastigotes multiply and infect other cells", 1], ["The sandfly takes up infected macrophages, and promastigotes develop in its gut", 1], ["Visceral: L. donovani (L. infantum in Türkiye), fever, splenomegaly, low blood cells", 1], ["Cutaneous: L. tropica or L. mexicana, papule or nodule that becomes an ulcer", 1], ["Mucocutaneous: L. braziliensis complex, destruction of nose and mouth, sometimes years later", 1]]
    },
    {
      q: "Compare Naegleria fowleri and Acanthamoeba: exposure, disease, course and forms in tissue. Give two preventive measures.", m: 8, s: "84 to 91",
      p: [["Naegleria: warm freshwater enters the nose", 1], ["Naegleria: primary amebic meningoencephalitis, rapid", 1], ["Naegleria: only trophozoites in tissue", 1], ["Acanthamoeba: keratitis in contact lens users", 1], ["Acanthamoeba: granulomatous amebic encephalitis, more gradual", 1], ["Acanthamoeba: trophozoites and cysts in tissue", 1], ["Keep contact lenses away from water and use proper lens solution", 1], ["Keep water out of the nose, e.g. with a nose clip", 1]]
    }
  ]
};
