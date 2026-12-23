// Microbiology 4: Arthropods. Everything here comes from the 50 lecture slides.
// The order of the CCHF virus (Hareavirales) follows lecture 3, slides 4 and 15.
module.exports = {
  id: "arthropods",
  notes: [
    {
      h: "What arthropods do to people", s: "2, 3", b: `
<p><b>Medical arthropodology</b> studies the life cycles, vector capacity, pathogenicity and control of arthropods that threaten human health.</p>
<div class="tbl"><table>
<thead><tr><th>Effect</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Blood feeding</td><td>Mosquitoes, lice, fleas, ticks</td></tr>
<tr><td>Toxic or allergic</td><td><b>Tick paralysis</b>, redness and swelling of a mosquito bite</td></tr>
<tr><td>Traumatic</td><td>Skin pierced by bed bugs and mosquitoes</td></tr>
<tr><td>Mechanical</td><td><b>Burrows</b> of the scabies mite</td></tr>
<tr><td>Transmission of pathogens</td><td>Crimean-Congo hemorrhagic fever by ticks, malaria by mosquitoes</td></tr>
</tbody></table></div>`
    },
    {
      h: "Vectors and ectoparasites", s: "4 to 6", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Mechanical vector</th><th>Biological vector</th></tr></thead>
<tbody>
<tr><td>In the arthropod</td><td>The pathogen <b>doesn't change</b></td><td>The pathogen <b>develops and multiplies</b>, and only then becomes infective</td></tr>
<tr><td>Example</td><td><b>House fly</b>: worm eggs or cysts on its legs, then on food</td><td><b>Mosquito</b>: takes up <i>Plasmodium</i> from a patient and passes it on later</td></tr>
</tbody></table></div>
<div class="two">
<div><h4>Obligate ectoparasite</h4><p>Lives on the host all the time: <b>lice</b>.</p></div>
<div><h4>Temporary ectoparasite</h4><p>Comes only to feed, then leaves: <b>mosquitoes</b>.</p></div>
</div>`
    },
    {
      h: "Insect or arachnid?", s: "7", b: `
<div class="tbl"><table>
<thead><tr><th></th><th>Insects</th><th>Arachnids</th></tr></thead>
<tbody>
<tr><td>Body</td><td>Head, thorax, abdomen</td><td>Cephalothorax and abdomen. One fused body in ticks and mites</td></tr>
<tr><td>Legs (adult)</td><td><b>3 pairs</b></td><td><b>4 pairs</b></td></tr>
<tr><td>Antennae</td><td>1 pair</td><td>None</td></tr>
<tr><td>Wings</td><td>Many have them. <b>Lice and fleas don't</b></td><td>None</td></tr>
<tr><td>Development</td><td><b>Complete</b>: fleas, flies, mosquitoes. <b>Incomplete</b>: lice, bed bugs</td><td>Egg, larva, nymph, adult</td></tr>
<tr><td>Examples</td><td>Lice, fleas, mosquitoes, sandflies, bed bugs, flies</td><td>Ticks, mites, scorpions, spiders</td></tr>
</tbody></table></div>
<p class="key">Count the legs: three pairs is an insect, four pairs is an arachnid. The trap: larvae of ticks and mites have only three pairs.</p>
<p>Complete metamorphosis has a <b>pupa</b> (egg, larva, pupa, adult). Lice go from egg to <b>nymph</b> to adult.</p>`
    },
    {
      h: "Lice (pediculosis)", s: "8 to 12", b: `
<p>Wingless, 2 to 3 mm, whitish to brown, darker after a blood meal. They feed several times a day. The life cycle takes only about <b>two weeks</b>, so they spread fast where people are crowded.</p>
<div class="tbl"><table>
<thead><tr><th>Louse</th><th>Where it lives</th><th>Where the eggs (nits) are</th></tr></thead>
<tbody>
<tr><td>Head louse, <i>Pediculus humanus capitis</i></td><td>Behind the ears, nape</td><td>Only on <b>scalp hair</b></td></tr>
<tr><td>Body louse, <i>Pediculus humanus corporis</i></td><td>Where underwear touches the skin</td><td><b>Seams of clothing</b></td></tr>
<tr><td>Pubic (crab) louse, <i>Pthirus pubis</i></td><td>Pubic region</td><td>Pubic hair, <b>eyebrows, eyelashes</b></td></tr>
</tbody></table></div>
<p class="key">Only the body louse is named as a vector: epidemic typhus, trench fever and louse-borne relapsing fever.</p>
<p>Saliva causes strong itching. Long infestation darkens the skin: <b>melanoderma</b>.</p>
<h4>Treatment</h4>
<ul>
<li>Fine-toothed <b>nit comb</b>. Pubic lice: clip or shave, and remove nits from eyebrows and eyelashes.</li>
<li>Resistance to <b>permethrin</b> is widespread. <b>Dimethicone</b> (silicone) coats the lice and blocks their breathing openings, so resistance is unlikely.</li>
<li>Body lice: wash clothing and bedding <b>above 60 °C</b> and dry them hot.</li>
</ul>`
    },
    {
      h: "Fleas (Siphonaptera)", s: "13 to 15", b: `
<ul>
<li>Wingless, three pairs of legs, <b>flat from side to side</b>. The long second and third pairs make them jump.</li>
<li>Complete metamorphosis: egg, larva, pupa, adult. Adults are brown, 2 to 3 mm.</li>
<li><i>Pulex irritans</i> is the human flea. It also feeds on dogs, pigs and rodents.</li>
<li>Bites cause <b>pulicosis</b>, a dermatitis.</li>
</ul>
<p class="key">Rat flea Xenopsylla cheopis: plague (Yersinia pestis) and murine typhus (Rickettsia typhi).</p>
<p><b>Control</b>: clean homes and animal shelters, expose them to sunlight, use pyrethroids or organophosphates (malathion), and treat the pets too. <b>Spraying alone is not enough</b>: larvae and pupae left in floors and carpets grow up and come back as adult fleas.</p>`
    },
    {
      h: "Mosquitoes", s: "16 to 18, 45", b: `
<p>Temporary ectoparasites with <b>one pair of wings</b>. <b>Only females feed on blood.</b> Egg, larva, pupa, adult.</p>
<div class="tbl"><table>
<thead><tr><th>Genus</th><th>Transmits</th></tr></thead>
<tbody>
<tr><td><i>Anopheles</i></td><td><b>Malaria</b>, lymphatic filariasis (<i>Wuchereria bancrofti</i>)</td></tr>
<tr><td><i>Aedes</i></td><td><b>Dengue, Zika, chikungunya, yellow fever</b></td></tr>
<tr><td><i>Culex</i></td><td><b>West Nile virus</b>, lymphatic filariasis</td></tr>
</tbody></table></div>
<p>Mosquitoes also carry <i>Dirofilaria immitis</i>. Malaria cases in Türkiye are now mostly imported.</p>
<p><b>Protection</b>: insecticides, bed nets, repellents, control of larvae and breeding sites, draining standing water.</p>
<h4>Climate change and invasive species</h4>
<ul>
<li>Warmer weather makes the season longer, and the virus develops <b>faster</b> in the mosquito.</li>
<li>Trade in <b>used tires</b> and plants moves <i>Aedes</i> eggs. Travelers bring the virus.</li>
<li><i>Aedes albopictus</i>: first found in Türkiye in <b>2011</b> (Thrace), still spreading. <i>Aedes aegypti</i>: found again in <b>2015</b>, mostly on the eastern Black Sea coast.</li>
<li>Europe had <b>304</b> locally acquired dengue cases in 2024.</li>
<li><b>One Health</b>: watch vectors, animals and humans together to get an early warning.</li>
</ul>`
    },
    {
      h: "Sandflies and sandfly fever", s: "19 to 21", b: `
<p>Sandflies look like small mosquitoes, about <b>2.5 mm</b>. They feed at <b>night</b> and rest by day in dark places: wall cracks, caves, houses, tree holes.</p>
<p>They transmit <b>sandfly fever</b> and <b><i>Leishmania</i></b>.</p>
<h4>Sandfly fever</h4>
<ul>
<li>Acute, mild, <b>self-limiting</b> RNA virus infection. Other names: phlebotomus fever, <b>pappataci fever, three-day fever</b>.</li>
<li>Viruses: <b>Naples, Sicilian, Toscana</b>. Main vector: <i>Phlebotomus papatasi</i>.</li>
<li>Around the Mediterranean, the Middle East, North Africa, South and Central Asia.</li>
<li><b>Toscana virus can cause aseptic meningitis.</b></li>
</ul>`
    },
    {
      h: "Leishmaniasis", s: "22, 49", b: `
<p>Vector: the <b>female <i>Phlebotomus</i></b> sandfly.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Cutaneous</th><th>Visceral (kala-azar)</th></tr></thead>
<tbody>
<tr><td>Agent in Türkiye</td><td><b><i>L. tropica</i></b> (main), <i>L. major</i>, <i>L. infantum</i></td><td><b><i>L. infantum</i></b>. Main reservoir: <b>dogs</b></td></tr>
<tr><td>Where and who</td><td>Southeastern Anatolia, eastern Mediterranean</td><td>Aegean and Mediterranean. Mostly <b>young children</b></td></tr>
<tr><td>Picture</td><td><b>Painless</b> papule, nodule, ulcer at the bite. Heals with an atrophic scar ("oriental sore")</td><td>Long fever, <b>large liver and spleen, pancytopenia</b>, weight loss, high gamma globulins</td></tr>
<tr><td>Diagnosis</td><td><b>Giemsa smear from the edge</b> of the lesion (amastigotes), culture, PCR</td><td><b>Bone marrow aspirate</b> (amastigotes), rK39 serology, PCR</td></tr>
<tr><td>Treatment</td><td>Antimonials into the lesion, cryotherapy. Systemic treatment if complicated</td><td><b>Liposomal amphotericin B</b>. Fatal without treatment</td></tr>
</tbody></table></div>
<p>Cutaneous leishmaniasis is notifiable in Türkiye.</p>
<p><b>Slide note:</b> Microbiology 2, slide 70, names <i>L. donovani</i> as the cause of kala-azar. Learn <i>L. infantum</i> for Türkiye and <i>L. donovani</i> as the general answer.</p>`
    },
    {
      h: "Bed bugs and triatomine bugs", s: "23 to 25", b: `
<p>Both are true bugs (order <b>Hemiptera</b>), from two families:</p>
<div class="two">
<div><h4>Cimicidae: bed bugs</h4><p><i>Cimex lectularius</i>. <b>Not proven to transmit any disease.</b></p></div>
<div><h4>Reduviidae: triatomine bugs</h4><p>Vectors of <i>Trypanosoma cruzi</i>: <b>Chagas disease</b>.</p></div>
</div>
<ul>
<li>Bed bugs feed at <b>night</b>. Nymphs and adults both need blood.</li>
<li>Widespread urticarial rash, edema and bad sleep. Some people don't react at all.</li>
<li>Insecticides kill nymphs, but <b>eggs are resistant</b>, and resistance to pyrethroids is widespread.</li>
<li>Useful: strong vacuum cleaner, <b>heat</b>, cleaning, removing wallpaper.</li>
</ul>`
    },
    {
      h: "Flies as vectors", s: "26", b: `
<p class="key">The house fly is a mechanical vector. Biting flies are biological vectors.</p>
<h4>House fly (<i>Musca domestica</i>)</h4>
<ul>
<li>Breeds in feces and garbage, then lands on food. Carries pathogens on its hairy legs and body, and also vomits and defecates on food.</li>
<li><i>Shigella</i>, <i>Salmonella</i>, <i>E. coli</i>, <i>Vibrio cholerae</i>, <b><i>Chlamydia trachomatis</i> (trachoma)</b>, cysts, worm eggs.</li>
<li>Control: sanitation, waste management, window screens, covered food.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Biting fly</th><th>Pathogen</th><th>Disease</th></tr></thead>
<tbody>
<tr><td><i>Glossina</i> (<b>tsetse</b>)</td><td><i>Trypanosoma brucei</i></td><td>African sleeping sickness</td></tr>
<tr><td><i>Simulium</i> (<b>black fly</b>)</td><td><i>Onchocerca volvulus</i></td><td>River blindness</td></tr>
<tr><td><i>Chrysops</i> (<b>deer fly</b>)</td><td><i>Loa loa</i></td><td>Loiasis</td></tr>
</tbody></table></div>
<p>These three occur in Africa, <i>Onchocerca</i> also in Latin America. Think of them in travelers and migrants.</p>`
    },
    {
      h: "Myiasis", s: "27 to 30", b: `
<p><b>Myiasis</b> is living tissue infested by <b>fly larvae</b>. At risk: children, dependent older people, patients with open wounds.</p>
<div class="tbl"><table>
<thead><tr><th>Type</th><th>Larvae</th><th>Flies</th></tr></thead>
<tbody>
<tr><td><b>Obligate</b></td><td>Need living tissue</td><td><i>Wohlfahrtia magnifica</i>, <i>Hypoderma</i>, <i>Oestrus ovis</i>, <i>Dermatobia</i></td></tr>
<tr><td><b>Facultative</b></td><td>Normally in decaying matter, but invade wounds</td><td><i>Lucilia</i>, <i>Sarcophaga</i>, <i>Musca</i></td></tr>
<tr><td><b>Accidental</b></td><td>Swallowed with food and pass through the gut (pseudomyiasis)</td><td><i>Musca</i>, <i>Fannia</i>, <i>Eristalis</i></td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>Site</th><th>Clue</th></tr></thead>
<tbody>
<tr><td>Skin</td><td>Nodule like a furuncle with a <b>central pore</b>, or a creeping lesion</td></tr>
<tr><td>Wound</td><td>Neglected wounds, bedridden patients ("maggots")</td></tr>
<tr><td>Eye, nose, ear</td><td><i>Oestrus ovis</i> in the eye of <b>shepherds</b></td></tr>
<tr><td>Mouth</td><td>Poor oral hygiene, mouth breathing, neurological disability</td></tr>
<tr><td>Gut, urinary tract</td><td>Symptoms usually pass</td></tr>
</tbody></table></div>
<p><b>Treatment</b>: take the larvae out <b>whole</b>, by hand or surgery, and prevent a second infection. In the nose and throat, inhaled irritants can make them come out.</p>
<p><b>Slide note:</b> Slide 30 writes "accidental (facultative)" for the house fly, as if they were one type. Learn slide 29: they are <b>two types</b>, and <i>Musca</i> can cause both.</p>`
    },
    {
      h: "Ticks and how to remove them", s: "31 to 34, 38 to 40", b: `
<p>Arachnids, oval, brown, 3 to 4 mm, body looks unsegmented. A <b>female full of blood</b> reaches 1 to 2 cm.</p>
<ul>
<li><b>Hard ticks</b>: Ixodidae. <b>Soft ticks</b>: Argasidae. They bite humans when their usual animals are missing.</li>
<li><b>Tick paralysis</b>: a <b>neurotoxin</b> in the saliva, above all when the tick sits near the head or spine. Usually better once the tick is out.</li>
<li>Control: acaricides (pyrethroids, diazinon) on animals and shelters. Repellents and protective clothing for people. Spraying pastures is impractical and harms nature.</li>
<li>When forests are destroyed, ticks lose their hosts and bite humans more.</li>
</ul>
<h4>Removing a tick</h4>
<ol>
<li>Stay calm and <b>don't crush</b> it.</li>
<li>Take <b>fine-tipped tweezers</b> and grasp it as close to the skin as possible.</li>
<li>Pull <b>straight up</b> with steady pressure, <b>without twisting</b>.</li>
<li>Disinfect the bite.</li>
</ol>
<p class="key">Never use chemicals or heat. The irritated tick vomits its pathogens into the skin.</p>`
    },
    {
      h: "Crimean-Congo hemorrhagic fever", s: "34 to 36, 47", b: `
<ul>
<li><b>Agent</b>: CCHF virus, genus <i>Orthonairovirus</i>, order Hareavirales.</li>
<li><b>Vector</b>: <b><i>Hyalomma marginatum</i></b>. Peak April to September, Central and Northern Anatolia.</li>
<li><b>Other routes</b>: crushing ticks by hand, blood or tissue of infected livestock, blood and body fluids of patients.</li>
<li><b>At risk</b>: farmers, slaughterhouse workers, veterinarians, healthcare workers.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Phase</th><th>What happens</th></tr></thead>
<tbody>
<tr><td>Incubation</td><td><b>1 to 3 days</b> after a tick bite (up to 9), <b>5 to 6 days</b> after blood contact (up to 13)</td></tr>
<tr><td>Pre-hemorrhagic</td><td>Sudden fever, muscle pain, headache, nausea, diarrhea. About 3 days</td></tr>
<tr><td>Hemorrhagic</td><td>Petechiae, ecchymoses, nosebleeds, gut bleeding. 2 to 3 days</td></tr>
<tr><td>Convalescence</td><td>Starts 10 to 20 days after onset. Weakness for weeks</td></tr>
</tbody></table></div>
<ul>
<li><b>Lab</b>: <b>low platelets, low white cells</b>, high AST, ALT, LDH and CK, long PT and aPTT.</li>
<li><b>Diagnosis</b>: <b>RT-PCR early</b>, IgM ELISA later.</li>
<li><b>Treatment</b>: <b>supportive</b> (fluids, platelets, fresh frozen plasma). The benefit of ribavirin is unproven.</li>
<li><b>Precautions</b>: standard, contact and droplet. Avoid needle-stick injuries.</li>
</ul>
<p>Türkiye: first recognized in <b>2002</b>. 7,776 cases from 2017 to 2024, with a case fatality of <b>4.8%</b> in those years.</p>
<p><b>Slide note:</b> Slide 35 gives the old order name Bunyavirales. Learn <b>Hareavirales</b>, as in Microbiology 3, slides 4 and 15.</p>
<p><b>Slide note:</b> Microbiology 3, slide 18, says up to 40% of patients die. Learn that as the general upper limit and 4.8% as the number for Türkiye.</p>`
    },
    {
      h: "Other tick-borne diseases", s: "33, 37, 46", b: `
<div class="tbl"><table>
<thead><tr><th>Disease and agent</th><th>Tick</th><th>Clue</th></tr></thead>
<tbody>
<tr><td><b>Lyme disease</b>, <i>Borrelia burgdorferi</i></td><td><i>Ixodes ricinus</i></td><td><b>Erythema migrans</b>. Later arthritis, facial palsy, carditis</td></tr>
<tr><td><b>Mediterranean spotted fever</b>, <i>Rickettsia conorii</i></td><td><i>Rhipicephalus sanguineus</i> (dog tick)</td><td><b>Tache noire</b> at the bite, fever, rash also on palms and soles</td></tr>
<tr><td><b>Tularemia</b>, <i>Francisella tularensis</i></td><td><i>Dermacentor</i> and others</td><td>Ulceroglandular form after a bite. In Türkiye mostly from <b>water</b>: oropharyngeal form</td></tr>
<tr><td><b>Tick-borne encephalitis</b>, TBE virus (flavivirus)</td><td><i>Ixodes ricinus</i></td><td><b>Two phases</b>, meningoencephalitis. <b>Vaccine</b> available</td></tr>
<tr><td><b>Tick-borne relapsing fever</b>, <i>Borrelia</i> spp.</td><td><i>Ornithodoros</i> (<b>soft tick</b>)</td><td>Fever that comes back</td></tr>
<tr><td><b>Babesiosis</b>, <i>Babesia</i> spp.</td><td><i>Ixodes</i></td><td><b>Hemolysis</b>, severe after <b>splenectomy</b></td></tr>
<tr><td><b>Anaplasmosis</b>, <i>Anaplasma phagocytophilum</i></td><td><i>Ixodes</i></td><td>Low white cells and platelets</td></tr>
</tbody></table></div>
<p class="key">Doxycycline is the drug of choice for most bacterial infections from ticks.</p>
<p><b>Slide note:</b> Slide 37 puts babesiosis and anaplasmosis in one row. Learn them apart: <b>hemolysis</b> belongs to <i>Babesia</i> (Microbiology 2, slide 44, says so too), <b>low white cells and platelets</b> to <i>Anaplasma</i>. The slide lists the features in that order.</p>`
    },
    {
      h: "Scabies", s: "41 to 43, 48", b: `
<p><i>Sarcoptes scabiei</i> var. <i>hominis</i>, a mite of 0.3 to 0.4 mm. The <b>female digs burrows in the stratum corneum</b>.</p>
<ul>
<li>Main symptom: <b>itching that is worse at night</b>.</li>
<li>Papules, burrows and scratch marks come mainly from <b>hypersensitivity</b> to mites, eggs and feces.</li>
<li>In the case on slide 48: finger webs, wrists and waist, several people in one family.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th></th><th>Classic</th><th>Crusted (Norwegian)</th></tr></thead>
<tbody>
<tr><td>Mites</td><td>Only <b>10 to 15</b></td><td>Up to <b>millions</b></td></tr>
<tr><td>Who</td><td></td><td><b>Immunocompromised</b> patients</td></tr>
<tr><td>Skin</td><td>Papules and burrows</td><td>Thick and crusted</td></tr>
</tbody></table></div>
<ul>
<li><b>Diagnosis</b>: microscopy of <b>skin scrapings</b> from burrows or crusts.</li>
<li><b>First line</b>: <b>permethrin 5% cream</b> from the neck down, again after <b>7 to 14 days</b>. Alternatives: oral <b>ivermectin</b>, benzyl benzoate.</li>
<li><b>Lindane</b> is no longer recommended: <b>neurotoxic</b>.</li>
<li>Treat <b>everyone in the household and close contacts at the same time</b>.</li>
<li>Wash clothing and bedding at <b>60 °C or more</b>, or seal it in a bag for at least <b>72 hours</b>.</li>
</ul>
<p><b>Slide note:</b> Slide 48 also asks how long the itching may last after treatment. No lecture gives the answer, so ask your lecturer.</p>`
    },
    {
      h: "Other mites", s: "44", b: `
<div class="tbl"><table>
<thead><tr><th>Mite</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><b>House dust mites</b>, <i>Dermatophagoides pteronyssinus</i>, <i>D. farinae</i></td><td>Eat skin scales in bedding and carpets. Allergens in their <b>feces</b>: asthma, allergic rhinitis, atopic dermatitis</td></tr>
<tr><td><b><i>Demodex</i></b>, <i>D. folliculorum</i>, <i>D. brevis</i></td><td>In facial hair follicles and sebaceous glands. Usually harmless. Overgrowth: <b>rosacea-like</b> demodicosis, <b>blepharitis</b></td></tr>
<tr><td><b>Chiggers</b> (trombiculid larvae)</td><td>Very itchy dermatitis after being outdoors. <i>Leptotrombidium</i>: <b>scrub typhus</b> (<i>Orientia tsutsugamushi</i>), Asia-Pacific</td></tr>
<tr><td><b>Animal and storage mites</b>, <i>Dermanyssus gallinae</i>, <i>Cheyletiella</i>, grain mites</td><td>Short itchy dermatitis from poultry, pets or stored food ("grocer's itch")</td></tr>
</tbody></table></div>`
    },
    {
      h: "Who carries what", s: "45, 46", b: `
<div class="tbl"><table>
<thead><tr><th>Vector</th><th>Pathogen</th><th>Disease</th></tr></thead>
<tbody>
<tr><td><i>Phlebotomus</i></td><td><i>Leishmania</i>, phleboviruses</td><td>Leishmaniasis, sandfly fever</td></tr>
<tr><td>Body louse</td><td><i>Rickettsia prowazekii</i></td><td>Epidemic typhus</td></tr>
<tr><td>Body louse</td><td><i>Bartonella quintana</i></td><td>Trench fever</td></tr>
<tr><td>Body louse</td><td><i>Borrelia recurrentis</i></td><td>Relapsing fever</td></tr>
<tr><td>Rat flea</td><td><i>Yersinia pestis</i></td><td>Plague</td></tr>
<tr><td>Rat flea</td><td><i>Rickettsia typhi</i></td><td>Murine typhus</td></tr>
<tr><td>Triatomine bugs</td><td><i>Trypanosoma cruzi</i></td><td>Chagas disease</td></tr>
<tr><td>Tsetse fly</td><td><i>Trypanosoma brucei</i></td><td>Sleeping sickness</td></tr>
<tr><td>Chigger</td><td><i>Orientia tsutsugamushi</i></td><td>Scrub typhus</td></tr>
</tbody></table></div>
<p>Three kinds of typhus, three vectors: <b>epidemic</b> from the louse, <b>murine</b> from the flea, <b>scrub</b> from the chigger.</p>
<p>Harm <b>without a pathogen</b>: tick paralysis, scabies, allergy to house dust mites.</p>`
    },
    {
      h: "The three cases", s: "47 to 49", b: `
<div class="tbl"><table>
<thead><tr><th>Story</th><th>Answer</th></tr></thead>
<tbody>
<tr><td>Farmer in June, fever and muscle pain four days after pulling off a tick <b>with his fingers</b>. Low platelets and white cells, high AST and ALT</td><td><b>CCHF</b> from <i>Hyalomma marginatum</i>. Mistake: bare fingers instead of tweezers. Standard, contact and droplet precautions</td></tr>
<tr><td>Two children and their mother itch at night. Thin gray lines in the finger webs, wrists, waist</td><td><b>Scabies</b>. Confirm with microscopy of a skin scraping. Treat the whole household and close contacts at the same time with permethrin 5%, again after 7 to 14 days</td></tr>
<tr><td>3-year-old, fever for six weeks, big liver and spleen, pancytopenia, <b>dogs</b> at home</td><td><b>Visceral leishmaniasis</b>, <i>L. infantum</i>. Sandfly, dog. Bone marrow aspirate. Liposomal amphotericin B</td></tr>
</tbody></table></div>`
    }
  ],
  cards: [
    ["Mechanical vector", "Carries the pathogen without any change in it. Example: house fly.", "4"],
    ["Biological vector", "The pathogen develops and multiplies in the arthropod before it is infective. Example: mosquito and Plasmodium.", "5"],
    ["Example of an obligate ectoparasite", "Lice. They live on the host permanently.", "6"],
    ["Legs: insect or arachnid?", "Adult insects have 3 pairs, adult arachnids have 4 pairs.", "7"],
    ["How many pairs of legs do tick larvae have?", "Three.", "7"],
    ["Two insects without wings", "Lice and fleas.", "7"],
    ["Where does the body louse lay its eggs?", "In the seams of clothing.", "11"],
    ["Which louse is found on the eyelashes?", "The pubic louse, Pthirus pubis.", "11"],
    ["Three diseases carried by the body louse", "Epidemic typhus, trench fever, louse-borne relapsing fever.", "10"],
    ["Melanoderma", "Dark skin after chronic louse infestation.", "11"],
    ["How does dimethicone kill lice?", "It coats them and blocks their breathing openings.", "12"],
    ["Pulicosis", "Dermatitis caused by flea bites.", "14"],
    ["Two diseases carried by the rat flea", "Plague and murine typhus.", "14"],
    ["Rat flea: Latin name", "Xenopsylla cheopis.", "14"],
    ["Which mosquitoes feed on blood?", "Only females.", "16"],
    ["Vector of malaria", "Anopheles mosquito.", "17"],
    ["Viruses carried by Aedes", "Dengue, Zika, chikungunya and yellow fever viruses.", "45"],
    ["Mosquito that carries West Nile virus", "Culex.", "45"],
    ["Three viruses of sandfly fever", "Naples, Sicilian, Toscana.", "21"],
    ["Which sandfly virus can cause aseptic meningitis?", "Toscana virus.", "21"],
    ["Main agent of cutaneous leishmaniasis in Türkiye", "Leishmania tropica.", "22"],
    ["Visceral leishmaniasis in Türkiye: agent and reservoir", "Leishmania infantum. Dogs.", "22"],
    ["Visceral leishmaniasis: treatment", "Liposomal amphotericin B.", "22"],
    ["Where do you take the smear in cutaneous leishmaniasis?", "From the edge of the lesion. Giemsa shows amastigotes.", "22"],
    ["Vector of Chagas disease", "Triatomine bugs (Reduviidae).", "23"],
    ["Does Cimex lectularius transmit disease?", "It has not been proven.", "24"],
    ["Vector of African sleeping sickness", "Tsetse fly (Glossina).", "26"],
    ["Vector and worm of river blindness", "Black fly (Simulium) and Onchocerca volvulus.", "26"],
    ["Vector of Loa loa", "Deer fly (Chrysops).", "26"],
    ["What is myiasis?", "Infestation of living tissue by fly larvae.", "28"],
    ["Obligate or facultative myiasis?", "Obligate larvae need living tissue. Facultative larvae live in decaying matter but invade wounds.", "29"],
    ["Eye myiasis in a shepherd: typical fly", "Oestrus ovis.", "29"],
    ["Cause of tick paralysis", "Neurotoxins in tick saliva.", "32"],
    ["Main vector of CCHF in Türkiye", "Hyalomma marginatum.", "34"],
    ["CCHF: incubation after a tick bite", "1 to 3 days, up to 9.", "36"],
    ["CCHF: incubation after blood contact", "5 to 6 days, up to 13.", "36"],
    ["CCHF: typical blood count", "Low platelets and low white cells.", "36"],
    ["CCHF: best test in the early phase", "RT-PCR. IgM ELISA comes later.", "36"],
    ["Vector of Lyme disease", "Ixodes ricinus.", "37"],
    ["Tache noire", "Black mark at the bite in Mediterranean spotted fever (Rickettsia conorii).", "37"],
    ["Tick-borne disease with a vaccine", "Tick-borne encephalitis.", "37"],
    ["Tick that carries relapsing fever", "Ornithodoros, a soft tick.", "37"],
    ["Drug of choice for most bacterial infections from ticks", "Doxycycline.", "37"],
    ["Why no heat or chemicals on a tick?", "The irritated tick regurgitates and injects pathogens into the skin.", "40"],
    ["Where does the scabies mite live?", "The female lives in burrows in the stratum corneum.", "41"],
    ["Number of mites: classic and crusted scabies", "Classic 10 to 15, crusted up to millions.", "42"],
    ["Scabies: first-line treatment", "Permethrin 5% cream from the neck down, repeated after 7 to 14 days.", "43"],
    ["Why is lindane no longer recommended?", "Neurotoxicity.", "43"],
    ["What do house dust mites trigger?", "Asthma, allergic rhinitis and atopic dermatitis, through allergens in their feces.", "44"],
    ["Vector and agent of scrub typhus", "Leptotrombidium (chigger) and Orientia tsutsugamushi.", "44"]
  ],
  quiz: [
    { q: "A farmer has sudden fever, muscle pain and headache in June. He pulled off a tick four days ago. Platelets are 38,000/µL and white cells 2,100/µL. What is most likely?", o: ["Crimean-Congo hemorrhagic fever", "Mediterranean spotted fever", "Tick-borne relapsing fever", "Lyme disease"], why: "Tick contact, low platelets, low white cells and high liver enzymes point to CCHF. Lyme disease starts with erythema migrans.", s: "36, 37, 47" },
    { q: "CCHF is suspected on the second day of illness. Which test confirms it best now?", o: ["RT-PCR", "IgM ELISA", "Bone marrow aspirate", "Giemsa smear"], why: "RT-PCR is used in the early phase. IgM ELISA becomes useful later.", s: "36" },
    { q: "What is the mainstay of treatment in CCHF?", o: ["Fluids and blood products", "Ribavirin", "Doxycycline", "Liposomal amphotericin B"], why: "Supportive care is the mainstay. The benefit of ribavirin is unproven, and doxycycline is for bacteria.", s: "36, 37" },
    { q: "Someone finds a tick on the leg. What is correct?", o: ["Grasp it near the skin and pull straight up", "Twist it out quickly with your bare fingers", "Hold heat against it until it lets go", "Cover it with a chemical and then wait"], why: "Heat and chemicals irritate the tick, so it regurgitates pathogens into the skin. Crushing it with the fingers is also dangerous.", s: "35, 39, 40" },
    { q: "Two children and their mother itch at night. There are thin gray lines in the finger webs. How do you confirm the diagnosis?", o: ["Microscopy of skin scrapings", "Giemsa smear from a lesion", "RT-PCR from blood", "Tape test in the morning"], why: "This is scabies. The scraping is taken from a burrow. A Giemsa smear is for cutaneous leishmaniasis.", s: "22, 43, 48" },
    { q: "One child in a family has scabies. Who should be treated?", o: ["Everyone in the household, at the same time", "Only the child, twice in one week", "Only the people who already itch", "The child first, the parents a month later"], why: "All household members and close contacts should be treated at the same time, not only those who itch.", s: "43" },
    { q: "Which scabies patient can carry millions of mites?", o: ["Immunocompromised, with crusted skin", "Healthy child with a few fresh burrows", "Mother with papules on both wrists", "Student who itches mostly at night"], why: "This is crusted (Norwegian) scabies. Classic scabies involves only 10 to 15 mites.", s: "42" },
    { q: "A 3-year-old with dogs at home has had fever for six weeks, a large spleen and pancytopenia. Which test confirms the diagnosis?", o: ["Bone marrow aspirate", "Skin scraping", "Thick blood film", "Stool microscopy"], why: "Visceral leishmaniasis: amastigotes are found in the bone marrow. rK39 serology and PCR also help.", s: "22, 49" },
    { q: "What is the treatment of choice for visceral leishmaniasis?", o: ["Liposomal amphotericin B", "Antimonials into the lesion", "Permethrin 5% cream", "Doxycycline tablets"], why: "Antimonials injected into the lesion and cryotherapy are for the cutaneous form.", s: "22" },
    { q: "A painless nodule on the face became an ulcer after a summer in southeastern Anatolia. What is the main agent there?", o: ["Leishmania tropica", "Leishmania infantum", "Trypanosoma cruzi", "Rickettsia conorii"], why: "L. infantum can also cause skin disease, but it is mainly the agent of the visceral form in Türkiye.", s: "22" },
    { q: "You find a small wingless animal with four pairs of legs. Which group is it?", o: ["Arachnid", "Louse", "Flea", "Bed bug"], why: "Adult insects have three pairs of legs. Lice and fleas also have no wings, so the legs decide.", s: "7" },
    { q: "Which insect is a mechanical vector?", o: ["House fly", "Tsetse fly", "Black fly", "Anopheles mosquito"], why: "The house fly carries pathogens on its legs and body without any change in them. The other three are biological vectors.", s: "4, 5, 26" },
    { q: "In a crowded shelter several people have epidemic typhus. Which vector do you look for?", o: ["Body lice in the clothes", "Rat fleas in the carpets", "Head lice behind the ears", "Chiggers in the garden"], why: "Fleas carry murine typhus and chiggers carry scrub typhus. Head lice are not named as vectors.", s: "10, 11, 45, 46" },
    { q: "A mother has treated head lice three times with permethrin and they are still alive. What is a good next choice?", o: ["Dimethicone and a nit comb", "The same permethrin again", "Lindane on the scalp", "Oral doxycycline"], why: "Resistance to permethrin is widespread. Dimethicone works physically, so resistance is unlikely. Lindane is neurotoxic.", s: "12, 43" },
    { q: "A family sprays insecticide once, but the fleas come back. What is the best explanation?", o: ["Larvae and pupae survived in the carpets", "The fleas laid eggs under the skin", "Adult fleas flew in from the garden", "The spray only works on human fleas"], why: "Spraying alone is not enough. Floors and carpets must be cleaned and pets treated. Fleas have no wings.", s: "13, 15" },
    { q: "A traveler returns with dengue. Which mosquito transmitted it?", o: ["Aedes", "Anopheles", "Culex", "Phlebotomus"], why: "Anopheles carries malaria and Culex carries West Nile virus. Phlebotomus is a sandfly.", s: "45" },
    { q: "A tourist returns from the Mediterranean with fever and aseptic meningitis after small night-time bites. Which virus fits?", o: ["Toscana virus", "CCHF virus", "Yellow fever virus", "Zika virus"], why: "Toscana is one of the sandfly fever viruses. CCHF virus comes from ticks, the other two from Aedes mosquitoes.", s: "19, 21, 45" },
    { q: "Someone with bed bugs asks which disease they transmit. What do you answer?", o: ["None proven so far", "Chagas disease", "Epidemic typhus", "Murine typhus"], why: "Chagas disease is carried by triatomine bugs, which are also true bugs but belong to another family.", s: "23, 24" },
    { q: "A patient has a black mark at a tick bite, fever and a rash that includes the palms and soles. What is the agent?", o: ["Rickettsia conorii", "Borrelia burgdorferi", "Francisella tularensis", "Rickettsia typhi"], why: "Tache noire is typical of Mediterranean spotted fever, carried by the dog tick. R. typhi causes murine typhus and comes from fleas.", s: "14, 37" },
    { q: "A child becomes weak and then paralyzed. A tick is found at the back of the head. What helps most?", o: ["Removing the tick", "Giving a TBE vaccine", "Giving ribavirin", "Giving amphotericin B"], why: "Tick paralysis comes from a neurotoxin in the saliva. Recovery usually follows once the tick is out.", s: "32" },
    { q: "A man without a spleen gets severe hemolysis after a tick bite. Which infection fits best?", o: ["Babesiosis", "Anaplasmosis", "Lyme disease", "Tularemia"], why: "Babesia causes hemolysis, and it is severe after splenectomy. Anaplasmosis gives low white cells and platelets.", s: "37" },
    { q: "Fly larvae are found in the neglected leg ulcer of a bedridden man. The larvae normally live in decaying matter. Which type of myiasis is it?", o: ["Facultative", "Obligate", "Accidental", "Intestinal"], why: "Obligate larvae need living tissue. In accidental myiasis (pseudomyiasis) the larvae are swallowed with food.", s: "29" },
    { q: "Which part of the house dust mite mainly triggers asthma?", o: ["Allergens in its feces", "Toxins in its saliva", "Its burrows in the skin", "Bacteria on its legs"], why: "Dust mites eat shed skin scales. Burrows belong to the scabies mite.", s: "41, 44" },
    { q: "Which change helps Aedes mosquitoes spread to new countries?", o: ["Trade in used tires and plants", "Shorter and cooler summers", "Drainage of standing water", "Sleeping under bed nets"], why: "Eggs travel with goods, and longer warm seasons help. Draining water and bed nets work against mosquitoes.", s: "17, 18" }
  ],
  drills: [
    {
      type: "sort", title: "Insect or arachnid?", how: "Put each animal in the right group.", s: "7",
      options: ["Insect", "Arachnid"],
      items: [["Louse", "Insect"], ["Flea", "Insect"], ["Sandfly", "Insect"], ["Bed bug", "Insect"], ["Mosquito", "Insect"], ["Tick", "Arachnid"], ["Scabies mite", "Arachnid"], ["Spider", "Arachnid"], ["Scorpion", "Arachnid"]]
    },
    {
      type: "sort", title: "Which vector?", how: "Who transmits the disease?", s: "45, 46",
      options: ["Mosquito", "Sandfly", "Body louse", "Rat flea", "Tick"],
      items: [["Malaria", "Mosquito"], ["Dengue", "Mosquito"], ["West Nile fever", "Mosquito"], ["Visceral leishmaniasis", "Sandfly"], ["Pappataci fever", "Sandfly"], ["Epidemic typhus", "Body louse"], ["Trench fever", "Body louse"], ["Plague", "Rat flea"], ["Murine typhus", "Rat flea"], ["Lyme disease", "Tick"], ["Tularemia after a bite", "Tick"], ["CCHF", "Tick"]]
    },
    {
      type: "sort", title: "Mechanical or biological?", how: "How is the pathogen transmitted?", s: "4, 5, 26",
      options: ["Mechanical", "Biological"],
      items: [["House fly and Shigella", "Mechanical"], ["House fly and helminth eggs", "Mechanical"], ["The pathogen doesn't change in the arthropod", "Mechanical"], ["Anopheles and Plasmodium", "Biological"], ["Tsetse fly and Trypanosoma brucei", "Biological"], ["Black fly and Onchocerca volvulus", "Biological"], ["The pathogen multiplies in the arthropod", "Biological"]]
    },
    {
      type: "order", title: "Course of CCHF", how: "Tap the steps in the right order.", s: "36",
      items: ["Tick bite", "Incubation, usually 1 to 3 days", "Sudden fever, muscle pain and headache", "Petechiae, nosebleeds and gut bleeding", "Convalescence with weeks of weakness"]
    },
    {
      type: "type", title: "Name it", how: "Type the vector, agent or drug. Small spelling slips are fine.",
      items: [["Tick that carries CCHF in Türkiye", ["hyalomma marginatum", "hyalomma", "h. marginatum"], "34"], ["Tick that carries Lyme disease", ["ixodes ricinus", "ixodes", "i. ricinus"], "37"], ["Fly that carries sleeping sickness", ["tsetse fly", "tsetse", "glossina"], "26"], ["Bacterium that causes plague", ["yersinia pestis", "y. pestis", "yersinia"], "14"], ["Mite that causes scabies", ["sarcoptes scabiei", "sarcoptes", "s. scabiei", "sarcoptes scabiei var. hominis"], "41"], ["First-line cream for scabies", ["permethrin", "permethrin 5%", "permethrin 5% cream"], "43"], ["Fly larvae in living tissue: name of the condition", ["myiasis"], "28"], ["Agent of visceral leishmaniasis in Türkiye", ["leishmania infantum", "l. infantum", "infantum"], "22"], ["Insect that carries Leishmania", ["sandfly", "sand fly", "phlebotomus", "sandflies", "phlebotomus sandfly"], "20"], ["Louse found on eyelashes", ["pthirus pubis", "pubic louse", "crab louse", "phthirus pubis"], "11"]]
    }
  ],
  match: [
    ["Anopheles", "Malaria"], ["Aedes", "Dengue and Zika"], ["Culex", "West Nile fever"], ["Phlebotomus", "Leishmaniasis"], ["Body louse", "Epidemic typhus and trench fever"], ["Xenopsylla cheopis", "Plague and murine typhus"],
    ["Glossina", "Sleeping sickness"], ["Simulium", "River blindness"], ["Chrysops", "Loiasis"], ["Triatomine bug", "Chagas disease"], ["Hyalomma", "Crimean-Congo hemorrhagic fever"], ["Leptotrombidium", "Scrub typhus"],
    ["Lyme disease", "Erythema migrans"], ["Mediterranean spotted fever", "Tache noire, rash on palms and soles"], ["Tick-borne encephalitis", "Two phases, vaccine available"], ["Crusted scabies", "Up to millions of mites"], ["Cutaneous leishmaniasis", "Painless ulcer, atrophic scar"], ["Babesiosis", "Hemolysis, severe after splenectomy"]
  ],
  exam: [
    {
      q: "Explain the difference between a mechanical and a biological vector, with one example of each.", m: 4, s: "4, 5, 26",
      p: [["Mechanical: the pathogen is carried without any change", 1], ["Example: house fly with helminth eggs, protozoan cysts or enteric bacteria", 1], ["Biological: the pathogen develops and multiplies in the arthropod before it becomes infective", 1], ["Example: Anopheles and Plasmodium (or tsetse fly, black fly, deer fly with their pathogens)", 1]]
    },
    {
      q: "Compare insects and arachnids. Give four differences and two medically important examples of each.", m: 6, s: "7",
      p: [["Body: insects have head, thorax and abdomen, arachnids have cephalothorax and abdomen or one fused body", 1], ["Legs of the adult: insects 3 pairs, arachnids 4 pairs", 1], ["Antennae: insects 1 pair, arachnids none", 1], ["Wings: present in many insects, absent in arachnids", 1], ["Two insects, e.g. lice, fleas, mosquitoes, sandflies, bed bugs or flies", 1], ["Two arachnids, e.g. ticks, mites, scorpions or spiders", 1]]
    },
    {
      q: "A farmer has fever, muscle pain, thrombocytopenia and leukopenia four days after a tick bite. Name the disease and its main vector in Türkiye, and describe other routes of infection, diagnosis, treatment and precautions.", m: 8, s: "34 to 36, 47",
      p: [["Crimean-Congo hemorrhagic fever", 1], ["Vector: Hyalomma marginatum", 1], ["Crushing ticks by hand or contact with blood or tissue of viremic livestock", 1], ["Person-to-person spread through blood and body fluids", 1], ["RT-PCR in the early phase", 1], ["IgM ELISA later", 1], ["Supportive care: fluids, platelets, fresh frozen plasma", 1], ["Standard, contact and droplet precautions, avoiding needle-stick injuries", 1]]
    },
    {
      q: "Describe scabies: agent, main symptom, diagnosis and complete management of a family.", m: 7, s: "41 to 43",
      p: [["Agent: the mite Sarcoptes scabiei var. hominis", 1], ["The female lives in burrows in the stratum corneum", 1], ["Itching that is worse at night", 1], ["Diagnosis: microscopy of skin scrapings", 1], ["Permethrin 5% cream from the neck down, repeated after 7 to 14 days (oral ivermectin as an alternative)", 1], ["Treat all household members and close contacts at the same time", 1], ["Wash clothing and bedding at 60 °C or above, or seal them for at least 72 hours", 1]]
    },
    {
      q: "Compare cutaneous and visceral leishmaniasis in Türkiye: agent, clinical picture, diagnosis and treatment. Name the vector.", m: 9, s: "22",
      p: [["Vector of both: female Phlebotomus sandfly", 1], ["Cutaneous: mainly L. tropica", 1], ["Cutaneous: painless papule, nodule, then ulcer that heals with an atrophic scar", 1], ["Cutaneous: Giemsa smear from the lesion edge, culture or PCR", 1], ["Cutaneous: intralesional antimonials or cryotherapy", 1], ["Visceral: L. infantum, with dogs as main reservoir", 1], ["Visceral: prolonged fever, hepatosplenomegaly, pancytopenia, weight loss", 1], ["Visceral: amastigotes in bone marrow aspirate, rK39 serology or PCR", 1], ["Visceral: liposomal amphotericin B", 1]]
    },
    {
      q: "Name the three lice that infest humans with the place where each lays its eggs, and the diseases carried by the body louse.", m: 6, s: "10, 11",
      p: [["Head louse (Pediculus humanus capitis): scalp hair", 1], ["Body louse (Pediculus humanus corporis): seams of clothing", 1], ["Pubic louse (Pthirus pubis): pubic hair, eyebrows and eyelashes", 1], ["Epidemic typhus", 1], ["Trench fever", 1], ["Louse-borne relapsing fever", 1]]
    },
    {
      q: "How do you remove a tick correctly, and what must you avoid? Explain why.", m: 5, s: "39, 40",
      p: [["Use fine-tipped tweezers, as close to the skin as possible", 1], ["Pull upward with steady, even pressure, without twisting", 1], ["Don't crush the tick", 1], ["Disinfect the bite site", 1], ["No irritant chemicals or heat, because the tick regurgitates and injects pathogens into the skin", 1]]
    },
    {
      q: "Name five tick-borne diseases other than CCHF. For each, give the agent and the tick.", m: 5, s: "37, 46", pick: 5,
      p: [["Lyme disease: Borrelia burgdorferi, Ixodes ricinus", 1], ["Mediterranean spotted fever: Rickettsia conorii, Rhipicephalus sanguineus", 1], ["Tularemia: Francisella tularensis, Dermacentor", 1], ["Tick-borne encephalitis: TBE virus, Ixodes ricinus", 1], ["Tick-borne relapsing fever: Borrelia spp., Ornithodoros", 1], ["Babesiosis: Babesia spp., Ixodes", 1], ["Anaplasmosis: Anaplasma phagocytophilum, Ixodes", 1]]
    }
  ]
};
