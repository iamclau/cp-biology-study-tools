// CP Biology Semester 1 review game — question bank
// C(unit, tier 1–5, topics, clue, answer, work lines, extras)
//   topics: study-tool topic ids → help slides (every class slide that helps, in class order)
//   extras: {p: [parts], img: clue figure, ai: [answer figures]}; when p is given, the answer is a list that lines up with the parts
// Work lines: \frac{a}{b} stacked fraction · ^{…} superscript · _{…} subscript · "text" upright text · a line starting with ~ is a plain sentence
const BANK = [];
function C(u, t, k, q, a, w, x){ x = x || {}; BANK.push({u, t, k, q, a, w: w || [], p: x.p, img: x.img || "", ai: x.ai ? x.ai.map(f => "afigs/" + f + ".svg") : "", s: "", src: "", hs: x.h}); }
const F = n => "figs/" + n;

// ================= UNIT 1 · NATURE OF SCIENCE =================
C(1,1,"observations","Classify each observation as qualitative or quantitative:","",[ "~Quantitative = numbers. Qualitative = descriptions."],{p:["The leaf is dark green.","The plant grew 14 cm."]});
BANK[BANK.length-1].a = ["Qualitative","Quantitative"];
C(1,1,"observations","Observation or inference? \"The dog is wagging its tail, so it must be happy.\"","Inference",["~Seeing the tail wag is the observation; \"happy\" is a conclusion drawn from it."]);
C(1,1,"method","A scientific hypothesis must be ____.","Testable (it can be supported or proven wrong by an experiment)",["~If … then … statements are easy to test."]);
C(1,1,"variables","Name the variable the scientist changes on purpose.","Independent variable",["~Independent → x-axis. Dependent (measured) → y-axis."]);
C(1,1,"tools","Which tool measures the volume of a liquid more accurately: a beaker or a graduated cylinder?","Graduated cylinder",["~Beakers hold and mix; graduated cylinders measure."]);
C(1,1,"metric","What does the prefix kilo- mean?","1,000 (10^{3})",["\"1 km\" = 1,000 \" m\"   \"1 kg\" = 1,000 \" g\""]);
C(1,1,"graphing","On which axis does the independent variable go?","x-axis (horizontal)",["~Dependent variable → y-axis."]);
C(1,1,"tools","Name the lab tool used to measure temperature, and its metric unit.","Thermometer; degrees Celsius (°C)",[]);
C(1,1,"metric","What does the prefix milli- mean?","1/1,000 (10^{−3})",["\"1 m\" = 1,000 \" mm\""]);

C(1,2,"metric","Convert 2.5 km to meters.","2,500 m",["2.5 \" km\" × \\frac{1,000 \" m\"}{1 \" km\"} = 2,500 \" m\""]);
C(1,2,"metric","Convert 450 mg to grams.","0.450 g",["450 \" mg\" × \\frac{1 \" g\"}{1,000 \" mg\"} = 0.450 \" g\""]);
C(1,2,"sci-notation","Write 0.00052 in scientific notation.","5.2 × 10^{−4}",["0.00052 → \"move the decimal 4 places right\" → 5.2 × 10^{−4}"]);
C(1,2,"sci-notation","Write 3.4 × 10⁵ in standard form.","340,000",["3.4 × 10^{5} → \"move the decimal 5 places right\" → 340,000"]);
C(1,2,"data-analysis","Data: 4, 7, 7, 10, 12. Find the:","",["\"mean\" = \\frac{4 + 7 + 7 + 10 + 12}{5} = \\frac{40}{5} = 8","\"range\" = 12 − 4 = 8"],{p:["mean","median","mode","range"]});
BANK[BANK.length-1].a = ["8","7","7","8"];
C(1,2,"variables","Does fertilizer make plants grow taller? Name the:","",["~Only the fertilizer changes; everything else stays the same."],{p:["independent variable","dependent variable","one controlled variable"]});
BANK[BANK.length-1].a = ["Amount of fertilizer","Plant height","Same water, light, soil or plant type"];
C(1,2,"graphing","List three things every graph needs.","A title, labeled axes with units, and an even scale",["~Independent on x, dependent on y."]);
C(1,2,"variables","What is the control group in an experiment?","The group that does NOT get the treatment; everything else is compared to it",[]);
C(1,2,"accuracy","Define each term:","",["~A dart board: accurate = near the bullseye; precise = darts close together."],{p:["accuracy","precision"]});
BANK[BANK.length-1].a = ["How close a measurement is to the true (accepted) value","How close repeated measurements are to each other"];

C(1,3,"metric","Read the ruler at the arrow to one estimated digit.","23.5 mm",["~Smallest mark = 1 mm → estimate to 0.1 mm."],{img:F("fig2.png")});
C(1,3,"tools","For the instrument shown:","",["~Get eye level with the liquid; read the lowest point of the curve."],{img:F("fig1.png"),p:["Name it.","Where do you read the liquid level?"]});
BANK[BANK.length-1].a = ["Graduated cylinder","At the bottom of the meniscus, at eye level"];
C(1,3,"metric","Convert 6,120 cm to kilometers.","0.0612 km",["6,120 \" cm\" × \\frac{1 \" m\"}{100 \" cm\"} × \\frac{1 \" km\"}{1,000 \" m\"} = 0.0612 \" km\""]);
C(1,3,"metric","Convert 2.3 m to feet (1 m = 3.28 ft).","7.54 ft",["2.3 \" m\" × \\frac{3.28 \" ft\"}{1 \" m\"} = 7.54 \" ft\""]);
C(1,3,"accuracy","Darts land in a tight cluster in the top corner, far from the bullseye. Describe the throws.","Precise but not accurate",["~Close together (precise), far from the target (not accurate)."]);
C(1,3,"method","An ice pack is held on a shaved patch of a white Himalayan rabbit; the fur grows back black.","",["~Only temperature was changed on the patch."],{img:F("fig3.png"),p:["Independent variable?","Dependent variable?","Conclusion?"]});
BANK[BANK.length-1].a = ["Temperature of the skin (ice pack)","Color of the fur that grows back","Cold temperature makes the fur grow in black"];
C(1,3,"method","Put in order: hypothesis, analyze data, observation/question, experiment, conclusion.","Observation/question → hypothesis → experiment → analyze data → conclusion",[]);
C(1,3,"sci-notation","Which is larger: 4.5 × 10⁻³ or 4.5 × 10⁻²? Write both in standard form.","4.5 × 10^{−2} (0.045 > 0.0045)",["4.5 × 10^{−3} = 0.0045   4.5 × 10^{−2} = 0.045"]);

C(1,4,"metric","Convert 3.5 miles to feet (1 mile = 5,280 ft).","18,480 ft",["3.5 \" mi\" × \\frac{5,280 \" ft\"}{1 \" mi\"} = 18,480 \" ft\""]);
C(1,4,"metric","Convert 75 minutes to hours.","1.25 h",["75 \" min\" × \\frac{1 \" h\"}{60 \" min\"} = 1.25 \" h\""]);
C(1,4,"data-analysis","Data: 12, 14, 13, 15, 46.","",["\"mean\" = \\frac{12 + 14 + 13 + 15 + 46}{5} = \\frac{100}{5} = 20","~46 is an outlier; it pulls the mean up."],{p:["Find the mean.","Find the median.","Which better describes the data?"]});
BANK[BANK.length-1].a = ["20","14","The median (the outlier 46 pulls the mean up)"];
C(1,4,"method","A student gives Plant A fertilizer and 50 mL of water and Plant B no fertilizer and 100 mL of water. Name two problems with this experiment.","",[],{p:["Problem 1","Problem 2"]});
BANK[BANK.length-1].a = ["Two variables changed (fertilizer AND water)","Only one plant per group; no repeated trials"];
C(1,4,"graphing","Which type of graph fits each data set?","",[],{p:["Plant height measured every day for 3 weeks","Average height of 4 plant species"]});
BANK[BANK.length-1].a = ["Line graph (change over time)","Bar graph (comparing groups)"];
C(1,4,"metric","Convert 45 km per hour to meters per minute.","750 m/min",["45 \\frac{\" km\"}{\" h\"} × \\frac{1,000 \" m\"}{1 \" km\"} × \\frac{1 \" h\"}{60 \" min\"} = 750 \\frac{\" m\"}{\" min\"}"]);
C(1,4,"method","Hypothesis, theory or law? Name each:","",[],{p:["A testable prediction for one experiment","A well-tested explanation backed by many experiments","A description of what always happens, often as an equation"]});
BANK[BANK.length-1].a = ["Hypothesis","Theory","Law"];

C(1,5,"metric","A student runs 5.0 km. How many miles is that? (1 m = 3.28 ft; 1 mile = 5,280 ft)","3.1 miles",["5.0 \" km\" × \\frac{1,000 \" m\"}{1 \" km\"} × \\frac{3.28 \" ft\"}{1 \" m\"} × \\frac{1 \" mi\"}{5,280 \" ft\"} = 3.1 \" mi\""]);
C(1,5,"method","Question: Does salt affect how fast ice melts?","",["~If I add more salt to ice, then it will melt faster."],{p:["Write an if…then hypothesis.","Independent variable?","Dependent variable?","Name two controlled variables."]});
BANK[BANK.length-1].a = ["If more salt is added, then the ice will melt faster","Amount of salt","Time for the ice to melt","Same ice size, same temperature (also: same water, same container)"];
C(1,5,"metric","Convert 2.4 × 10⁴ mm to kilometers. Write the answer in scientific notation.","2.4 × 10^{−2} km",["2.4 × 10^{4} \" mm\" × \\frac{1 \" m\"}{1,000 \" mm\"} × \\frac{1 \" km\"}{1,000 \" m\"} = 0.024 \" km\" = 2.4 × 10^{−2} \" km\""]);
C(1,5,"data-analysis","Bean plant heights (cm), Trial 1–4: 12.0, 13.5, 12.5, 14.0. Find the mean and the range.","",["\"mean\" = \\frac{12.0 + 13.5 + 12.5 + 14.0}{4} = \\frac{52.0}{4} = 13.0 \" cm\"","\"range\" = 14.0 − 12.0 = 2.0 \" cm\""],{p:["mean","range"]});
BANK[BANK.length-1].a = ["13.0 cm","2.0 cm"];
C(1,5,"metric","A field is 0.25 km long. How many centimeters is that? Show the conversion.","25,000 cm",["0.25 \" km\" × \\frac{1,000 \" m\"}{1 \" km\"} × \\frac{100 \" cm\"}{1 \" m\"} = 25,000 \" cm\""]);

// ================= UNIT 2 · CLASSIFICATION =================
C(2,1,"taxonomy","What is the broadest (largest) level of classification?","Domain",["~Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species"]);
C(2,1,"cells","What is a heterotroph?","An organism that cannot make its own food; it eats other organisms",["~Autotroph = makes its own food (photosynthesis)."]);
C(2,1,"cells","Which type of cell has a nucleus: prokaryotic or eukaryotic?","Eukaryotic",["~Prokaryotes (bacteria, archaea) have no nucleus."]);
C(2,1,"domains","Name the three domains of life.","Bacteria, Archaea, Eukarya",[]);
C(2,1,"history","Who created binomial nomenclature (two-part scientific names)?","Carl Linnaeus",[]);
C(2,1,"names","Write the scientific name of humans correctly.","Homo sapiens",["~Genus capitalized, species lowercase, italicized (or underlined when handwritten)."]);
C(2,1,"life","Is moving from place to place a characteristic of ALL living things?","No (plants and fungi do not move from place to place)",[]);
C(2,1,"domains","Which domain contains the extremophiles?","Archaea",["~They live in hot springs, salt lakes and other extreme places."]);

C(2,2,"taxonomy","List the eight levels of classification from broadest to most specific.","Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species",["~\"Did King Phillip Come Over For Good Soup?\""]);
C(2,2,"domains","Name the six kingdoms.","Eubacteria, Archaebacteria, Protista, Fungi, Plantae, Animalia",[]);
C(2,2,"names","Give two reasons scientists use scientific names instead of common names.","",[],{p:["Reason 1","Reason 2"]});
BANK[BANK.length-1].a = ["Every organism has one name used worldwide, in every language","Common names vary by place and can be misleading (a starfish is not a fish)"];
C(2,2,"life","Name four characteristics shared by ALL living things.","Made of cells; reproduce; grow and develop; respond to the environment (also: use energy, maintain homeostasis, have DNA)",[]);
C(2,2,"life","Which characteristic of life does the picture show?","Growth and development",["~Seed → seedling → young plant → adult plant."],{img:F("fig5.png")});
C(2,2,"domains","Fungi:","",[],{p:["Autotroph or heterotroph?","What are their cell walls made of?"]});
BANK[BANK.length-1].a = ["Heterotroph (absorb food)","Chitin"];
C(2,2,"domains","Which kingdom: multicellular, eukaryotic, autotroph, cell walls of cellulose?","Plantae",[]);
C(2,2,"taxonomy","Two organisms are in the same genus. Are they also in the same family? Explain.","Yes. Each level contains all the levels below it, so the same genus means the same family, order, class…",[]);

C(2,3,"keys","Use the dichotomous key. Which bird is:","",["~C: 1a hooked → 2a white head = bald eagle","~D: 1b not hooked → 3a cone-shaped = northern cardinal"],{img:F("fig6.png"),p:["Bird C?","Bird D?"]});
BANK[BANK.length-1].a = ["Bald eagle","Northern cardinal"];
C(2,3,"keys","Use the cladogram:","",["~Closest relatives share the most recent branch point."],{img:F("fig4.png"),p:["Which two animals are most closely related?","Which traits does the giant panda have?"]});
BANK[BANK.length-1].a = ["Raccoon and red panda","Fur, ear structure and large body"];
C(2,3,"keys","Use the cladogram:","",["~The outgroup branches off first and lacks the later traits."],{img:F("sg3.png"),p:["Is the giant panda more closely related to the red panda or the brown bear?","Which animal is the outgroup?"]});
BANK[BANK.length-1].a = ["Brown bear (they share trait B)","Dog"];
C(2,3,"names","Fix the scientific name: \"felis Catus\".","Felis catus",["~Genus capital, species lowercase, italics."]);
C(2,3,"domains","Bacteria and Archaea:","",[],{p:["One way they are alike","One way they are different"]});
BANK[BANK.length-1].a = ["Both are unicellular prokaryotes (no nucleus)","Bacteria cell walls have peptidoglycan; archaea do not (and many archaea live in extreme places)"];
C(2,3,"domains","Describe the kingdom Protista.","Eukaryotic, mostly unicellular; can be autotrophs (algae) or heterotrophs (amoeba)",[]);
C(2,3,"history","How did Aristotle classify:","",[],{p:["animals?","plants?"]});
BANK[BANK.length-1].a = ["By where they live: land, water or air","By size and stem: herbs, shrubs and trees"];

C(2,4,"domains","An organism is unicellular, has no nucleus, has peptidoglycan in its cell wall and makes its own food by photosynthesis.","",[],{p:["Prokaryote or eukaryote?","Domain?","Autotroph or heterotroph?"]});
BANK[BANK.length-1].a = ["Prokaryote","Bacteria","Autotroph"];
C(2,4,"names","Gray wolf: Canis lupus. Dog: Canis familiaris. Red fox: Vulpes vulpes. Which two are most closely related, and how do you know?","The wolf and the dog: they share the same genus, Canis",[]);
C(2,4,"domains","Within domain Eukarya, which kingdoms have cell walls, and what are the walls made of?","",[],{p:["Plants","Fungi"]});
BANK[BANK.length-1].a = ["Cellulose","Chitin"];
C(2,4,"domains","A mushroom grows on a dead log. Why is it NOT a plant? Give two reasons.","It is a heterotroph (absorbs food, no chlorophyll), and its cell walls are made of chitin, not cellulose",[]);
C(2,4,"taxonomy","Lion Panthera leo, tiger Panthera tigris, house cat Felis catus.","",[],{p:["Which two share the most levels?","What is the lowest level all three share?"]});
BANK[BANK.length-1].a = ["Lion and tiger (same genus)","Family (Felidae)"];
C(2,4,"life","Is a virus living? Give two reasons.","No: it is not made of cells and it cannot reproduce or use energy on its own",[]);

C(2,5,"keys","Traits: lamprey (backbone); trout (backbone, jaws); frog (backbone, jaws, four legs); lizard (backbone, jaws, four legs, amniotic egg).","",["~Fewest shared traits = branches off first."],{p:["Which animal is the outgroup?","Which two are most closely related?","Which trait appears on the cladogram right after jaws?"]});
BANK[BANK.length-1].a = ["Lamprey","Frog and lizard","Four legs"];
C(2,5,"domains","Multicellular, eukaryotic, cell walls of chitin, absorbs nutrients from dead logs.","",[],{p:["Domain?","Kingdom?","Role in the ecosystem?"]});
BANK[BANK.length-1].a = ["Eukarya","Fungi","Decomposer"];
C(2,5,"keys","Write a two-step dichotomous key that separates: a snake, a frog and a bird.","1a. Has feathers … bird · 1b. No feathers … go to 2 · 2a. Has legs … frog · 2b. No legs … snake",["~Each step is a pair of opposite choices."]);
C(2,5,"cells","Classify each as autotroph or heterotroph, and prokaryote or eukaryote:","",[],{p:["Oak tree","E. coli (gut bacterium)","Mushroom"]});
BANK[BANK.length-1].a = ["Autotroph; eukaryote","Heterotroph; prokaryote","Heterotroph; eukaryote"];

// ================= UNIT 3 · EVOLUTION =================
C(3,1,"lamarck","Who proposed the inheritance of acquired characteristics (use and disuse)?","Jean-Baptiste Lamarck",[]);
C(3,1,"darwin","Name Darwin's ship and the islands he is famous for studying.","HMS Beagle; the Galápagos Islands",[]);
C(3,1,"natsel","In evolution, what does \"fitness\" mean?","How well an organism survives and reproduces (passes on its genes)",[]);
C(3,1,"terms","Define adaptation.","An inherited trait that helps an organism survive and reproduce in its environment",[]);
C(3,1,"evidence","What are homologous structures?","Same basic structure, different function; inherited from a common ancestor (human arm, bat wing, whale flipper)",[]);
C(3,1,"evidence","Give one example of a vestigial structure.","Whale pelvis/femur (also: human tailbone, appendix)",["~Reduced structures with little or no use now."]);
C(3,1,"speciation","Define species.","A group that can interbreed and produce fertile offspring",[]);
C(3,1,"terms","Define evolution.","Change in a population (its inherited traits) over time",[]);

C(3,2,"lamarck","Explain the giraffe's long neck the way each scientist would:","",[],{p:["Lamarck","Darwin"]});
BANK[BANK.length-1].a = ["Giraffes stretched their necks, and the longer neck was passed to their young","Giraffes with longer necks reached more food, survived and passed the trait on"];
C(3,2,"natsel","List the four parts of natural selection.","Variation; overproduction (competition); inheritance; survival and reproduction of the fittest",[]);
C(3,2,"evidence","A bird wing and a butterfly wing do the same job but are built differently. What are they called?","Analogous structures (no common ancestor)",[]);
C(3,2,"drift","Define each:","",[],{p:["allele frequency","genetic drift"]});
BANK[BANK.length-1].a = ["How common an allele is in a population's gene pool","A random change in allele frequency"];
C(3,2,"drift","Does genetic drift have a bigger effect on small or large populations?","Small populations",["~Chance events change a small gene pool more."]);
C(3,2,"darwin","Why do finches on different Galápagos islands have different beaks?","Each island had different food; beaks suited to the local food were selected",[]);
C(3,2,"evidence","How do fossils support evolution?","They show organisms changing over time; deeper (older) layers hold simpler or different forms",[]);
C(3,2,"speciation","Name the three types of reproductive isolation from class.","Behavioral, temporal and geographic",[]);

C(3,3,"darwin","Average beak depth went from 9.4 mm (1976) to 9.9 mm (1978, after a drought).","",["\"% change\" = \\frac{9.9 − 9.4}{9.4} × 100 = 5.3%"],{img:F("sg4.png"),p:["Calculate the percent change.","Why did it increase?"]});
BANK[BANK.length-1].a = ["+5.3%","Only large, hard seeds were left; finches with deeper beaks cracked them, survived and passed the trait on"];
C(3,3,"evidence","The whale skeleton has a small pelvis and femur.","",[],{img:F("fig7.png"),p:["What type of structure is this?","What does it suggest about the whale's ancestors?"]});
BANK[BANK.length-1].a = ["Vestigial structure","They had legs and walked on land"];
C(3,3,"selection","Name the type of selection:","",[],{p:["Medium birth weights survive best; very small and very large babies do worse.","After soot darkened tree trunks, dark peppered moths became most common."]});
BANK[BANK.length-1].a = ["Stabilizing","Directional"];
C(3,3,"speciation","The Grand Canyon split one squirrel population into two species.","",[],{p:["Allopatric or sympatric speciation?","What kind of isolation started it?"]});
BANK[BANK.length-1].a = ["Allopatric","Geographic isolation"];
C(3,3,"speciation","A horse and a donkey produce a mule, which is sterile. Prezygotic or postzygotic barrier? Explain.","Postzygotic: the hybrid forms, but it cannot reproduce",[]);
C(3,3,"speciation","Two frog species live in the same pond, but one breeds in March and the other in May. What isolates them?","Temporal isolation",[]);
C(3,3,"natsel","Use natural selection to explain how bacteria become resistant to an antibiotic.","A few bacteria already had resistance (variation); the antibiotic killed the rest; the survivors reproduced and passed the trait on",[]);
C(3,3,"evidence","How do early embryos (fish, chicken, human) support evolution?","They look alike early on (tails, gill slits), which suggests a common ancestor",[]);

C(3,4,"drift","A rabbit population has 50 rabbits (100 alleles for fur color). 30 of the alleles are B.","",["\"frequency of B\" = \\frac{30}{100} = 0.30 = 30%"],{p:["Frequency of B?","Frequency of b?"]});
BANK[BANK.length-1].a = ["0.30 (30%)","0.70 (70%)"];
C(3,4,"selection","Dark moths: 120 in 1850, 450 in 1900. Calculate the percent change.","+275%",["\"% change\" = \\frac{450 − 120}{120} × 100 = 275%"]);
C(3,4,"drift","A storm randomly kills 90% of a small beetle population. Which mechanism changes the allele frequencies, and why is it not natural selection?","Genetic drift: who survived was random, not because of their traits",[]);
C(3,4,"speciation","A river splits a mouse population. Describe how two new species could form.","Geographic isolation → each side gets different mutations and selection → over time they can no longer interbreed",[]);
C(3,4,"evidence","Humans share about 98% of their DNA with chimpanzees and about 85% with mice. What does this show?","Humans and chimps share a more recent common ancestor than humans and mice",[]);
C(3,4,"lamarck","A bodybuilder's children are born with normal muscles. Whose idea does this disprove, and why?","Lamarck's: acquired traits are not passed to offspring (they are not in the DNA)",[]);
C(3,4,"selection","Name the type of selection:","",[],{p:["Birds with very small and very large beaks survive; medium beaks do poorly.","Fish living near the bottom get darker over generations."]});
BANK[BANK.length-1].a = ["Disruptive","Directional"];

C(3,5,"selection","Average tortoise neck length went from 32 cm to 40 cm after a long drought killed the low plants.","",["\"% change\" = \\frac{40 − 32}{32} × 100 = 25%"],{p:["Calculate the percent change.","Which type of selection?","Explain using natural selection."]});
BANK[BANK.length-1].a = ["+25%","Directional","Long-necked tortoises reached high plants, survived and passed the trait on"];
C(3,5,"speciation","Name the barrier:","",[],{p:["Two bird populations use different mating songs.","Two flowers bloom in different months.","Two populations are separated by a mountain range."]});
BANK[BANK.length-1].a = ["Behavioral isolation","Temporal isolation","Geographic isolation"];
C(3,5,"selection","Before 1850, 2% of peppered moths were dark. By 1950, 95% were dark.","",["\"% change\" = \\frac{95 − 2}{2} × 100 = 4,650%"],{p:["Calculate the percent change.","Explain the change."]});
BANK[BANK.length-1].a = ["+4,650%","Soot darkened the trees; dark moths were hidden from birds, survived and reproduced (directional selection)"];
C(3,5,"natsel","Rabbits in a snowy forest: most are brown, a few are white. Predict and explain the population after 50 years of snowy winters.","Mostly white: white rabbits are hidden from predators, survive, reproduce and pass on the trait",[]);

// ================= UNIT 4 PART 1 · ENERGY & ECOSYSTEMS =================
C(4,1,"energy-basics","Define energy.","The ability to do work or cause change",[]);
C(4,1,"energy-forms","A ball sits at the top of a hill. Potential or kinetic energy?","Potential energy (stored, due to position)",["~Rolling down → kinetic."]);
C(4,1,"trophic","What is a producer? Give an example.","An organism that makes its own food from sunlight (plant, algae)",[]);
C(4,1,"trophic","In a food web, what do the arrows show?","The flow of energy (from the eaten to the eater)",[]);
C(4,1,"levels","Biotic or abiotic?","",[],{p:["sunlight","mushroom","temperature"]});
BANK[BANK.length-1].a = ["Abiotic","Biotic","Abiotic"];
C(4,1,"levels","Order from smallest to largest: community, organism, biosphere, population, ecosystem, biome.","Organism → population → community → ecosystem → biome → biosphere",[]);
C(4,1,"trophic","What do decomposers do?","Break down dead organisms and wastes, returning nutrients to the soil",[]);
C(4,1,"greenhouse","Name two greenhouse gases.","Carbon dioxide (CO₂) and methane (CH₄) (also water vapor)",[]);

C(4,2,"pyramids","About what percent of energy passes to the next trophic level, and where does the rest go?","About 10%; most is lost as heat (used for life processes)",[]);
C(4,2,"energy-forms","What energy change happens in photosynthesis?","Light energy → chemical energy (stored in sugar)",[]);
C(4,2,"trophic","Define each:","",[],{p:["herbivore","carnivore","omnivore"]});
BANK[BANK.length-1].a = ["Eats only plants","Eats only animals","Eats plants and animals"];
C(4,2,"trophic","Use the food web:","",[],{img:F("fig10.png"),p:["What are krill?","What is the top predator?"]});
BANK[BANK.length-1].a = ["Primary consumers","Killer whales"];
C(4,2,"cycles","Name the water-cycle process:","",[],{p:["Liquid water turns into vapor","Vapor forms clouds","Water leaves plant leaves"]});
BANK[BANK.length-1].a = ["Evaporation","Condensation","Transpiration"];
C(4,2,"cycles","Name one process that removes CO₂ from the air and one that adds it.","Removes: photosynthesis. Adds: cellular respiration (also burning, decomposition)",[]);
C(4,2,"cycles","What organisms change nitrogen gas (N₂) into a form plants can use?","Nitrogen-fixing bacteria (in soil and plant roots)",[]);
C(4,2,"energy-forms","Name the form of energy stored in food.","Chemical energy",[]);

C(4,3,"pyramids","Fill in the energy pyramid using the 10% rule.","2,000 kcal; 200 kcal; 20 kcal",["20,000 × 0.10 = 2,000 → 200 → 20 \" kcal\""],{img:"figs/pyr_q1.svg",ai:["pyr_a1"]});
C(4,3,"trophic","Label each organism's trophic level in the food chain.","See drawing",["~Producer → primary → secondary → tertiary → quaternary consumer"],{img:F("fig8.png"),ai:["chain_a1"]});
C(4,3,"pyramids","Phytoplankton capture 250,000 kcal. How much reaches fish that eat krill?","2,500 kcal",["250,000 → 25,000 \" (krill)\" → 2,500 \" (fish)\""],{img:F("sg5.png")});
C(4,3,"cycles","Fill in the blanks: matter ____ through ecosystems, but energy ____.","Matter cycles (is reused); energy flows in one direction and is lost as heat",[]);
C(4,3,"greenhouse","Explain the greenhouse effect in two steps.","Sunlight warms Earth; greenhouse gases trap the heat (infrared) Earth gives off, keeping it warm",[]);
C(4,3,"energy-forms","A person eats breakfast and then runs. Describe the energy changes.","Chemical energy (food) → kinetic energy (movement) + thermal energy (heat)",[]);
C(4,3,"pyramids","Why are there fewer top predators than herbivores?","Only about 10% of energy reaches each level up, so less energy supports fewer organisms",[]);
C(4,3,"cycles","How is the phosphorus cycle different from the carbon and nitrogen cycles?","It has no gas in the atmosphere; phosphorus moves from rocks (weathering) to soil, water and living things",[]);

C(4,4,"pyramids","Fill in the energy pyramid. The tuna gets 45 kcal.","45,000; 4,500; 450 kcal",["45 × 10 = 450 → 4,500 → 45,000 \" kcal\""],{img:"figs/pyr_q2.svg",ai:["pyr_a2"]});
C(4,4,"pyramids","Fill in the energy pyramid. The caterpillar gets 8,000 kcal.","80,000; 800; 80 kcal",["\"down: \" 8,000 × 10 = 80,000","\"up: \" 8,000 × 0.10 = 800 → 80"],{img:"figs/pyr_q3.svg",ai:["pyr_a3"]});
C(4,4,"trophic","Use the food web. Predict what happens if the krill population crashes:","",[],{img:F("fig10.png"),p:["to the penguins","to the algae"]});
BANK[BANK.length-1].a = ["They decrease (less food)","They increase (fewer krill eating them)"];
C(4,4,"greenhouse","Name two human activities that add CO₂ to the air, and the effect.","Burning fossil fuels and cutting down forests; more CO₂ traps more heat (global warming)",[]);
C(4,4,"cycles","Nitrogen cycle: which bacteria return nitrogen gas to the air?","Denitrifying bacteria",["~Fixation → nitrification → plants absorb → animals eat → decomposition → denitrification"]);
C(4,4,"pyramids","Grass → grasshopper → frog → snake. The grass has 6,000 kcal. How much energy reaches the snake?","6 kcal",["6,000 → 600 → 60 → 6 \" kcal\""]);

C(4,5,"pyramids","Grass → grasshopper → frog → snake → hawk. The grass holds 500,000 kcal.","",["500,000 → 50,000 → 5,000 → 500 → 50 \" kcal\""],{p:["How much energy reaches the hawk?","Why do food chains rarely have more than 5 links?"]});
BANK[BANK.length-1].a = ["50 kcal","Too little energy is left to support another level"];
C(4,5,"trophic","Use the food web. Leopard seals eat fish and penguins; penguins eat krill and fish. Which trophic level(s) can a leopard seal be?","Tertiary or quaternary consumer",["\"algae → krill → fish → seal\" = \"tertiary\"","\"algae → krill → fish → penguin → seal\" = \"quaternary\""],{img:F("fig10.png")});
C(4,5,"cycles","Trace a carbon atom from CO₂ in the air into a rabbit's muscle and back to the air.","Photosynthesis puts it in grass → the rabbit eats the grass → cellular respiration (or decomposition) releases it as CO₂",[]);
C(4,5,"energy-forms","A dam makes electricity. List the energy changes from water held behind the dam to a light bulb.","Potential (stored water) → kinetic (falling water, spinning turbine) → electrical → light and heat",[]);

// ================= UNIT 4 PART 2 · POPULATIONS & BIOMES =================
C(5,1,"interactions","Define niche.","An organism's role in its ecosystem: what it eats, where it lives, how it interacts",[]);
C(5,1,"interactions","A bee drinks nectar and carries pollen to the next flower. Which relationship is this?","Mutualism (+/+)",[]);
C(5,1,"interactions","A tick feeds on a deer. Which relationship is this?","Parasitism (+/−)",[]);
C(5,1,"popgrowth","Define carrying capacity (K).","The largest population an environment can support long term",[]);
C(5,1,"biomes","Which biome has permafrost?","Tundra",[]);
C(5,1,"succession","Primary succession starts on ____; the first organisms are called ____.","Bare rock (no soil); pioneer species (lichens, mosses)",[]);
C(5,1,"popgrowth","What shape is an exponential growth curve?","J-shaped",["~Logistic growth = S-shaped."]);
C(5,1,"aquatic","What is the photic zone?","The upper layer of water where sunlight reaches (photosynthesis can happen)",[]);

C(5,2,"interactions","Give the +/−/0 notation for each:","",[],{p:["mutualism","commensalism","parasitism"]});
BANK[BANK.length-1].a = ["+/+","+/0","+/−"];
C(5,2,"limiting","Density-dependent or density-independent?","",["~Density-dependent factors get stronger as the population gets crowded."],{p:["disease","a flood","competition for food"]});
BANK[BANK.length-1].a = ["Density-dependent","Density-independent","Density-dependent"];
C(5,2,"climate","What is the difference between weather and climate?","Weather = day-to-day conditions; climate = average conditions over many years",[]);
C(5,2,"climate","Which does NOT affect climate: latitude, elevation, longitude, nearness to water?","Longitude",[]);
C(5,2,"popgrowth","Trees grow only along a river's banks. Which dispersion pattern is this?","Clumped",["~Clumped, uniform or random."],{img:F("fig13.png")});
C(5,2,"biomes","Hot, very wet all year, with the most biodiversity on Earth. Which biome?","Tropical rain forest",[]);
C(5,2,"succession","A forest burns but the soil remains. Which succession follows?","Secondary succession",[]);
C(5,2,"popmath","Write the formula for population density.","Density = number of individuals ÷ area",["\"density\" = \\frac{\"number of individuals\"}{\"area\"}"]);

C(5,3,"popmath","330 deer live in 75 km². Find the population density.","4.4 deer/km²",["\"density\" = \\frac{330 \" deer\"}{75 \" km\"^{2}} = 4.4 \" deer/km\"^{2}"]);
C(5,3,"popmath","In one year: 60 births, 12 immigrants, 25 deaths, 30 emigrants. Find the population change.","+17 per year",["\"change\" = (60 + 12) − (25 + 30) = 72 − 55 = +17"]);
C(5,3,"popgrowth","Use the graph:","",[],{img:F("fig11.png"),p:["Where is growth fastest?","About what is the carrying capacity?"]});
BANK[BANK.length-1].a = ["Between X and Y","About 1,000 individuals"];
C(5,3,"popgrowth","Name each curve and describe it:","",[],{img:F("fig16.png"),p:["Type of growth?","Why can't it continue forever?"]});
BANK[BANK.length-1].a = ["Exponential (J-shaped)","Limiting factors (food, space) slow it down"];
C(5,3,"popgrowth","Use the graph. About what is the carrying capacity of the deer on the island?","About 500 deer",["~Where the curve levels off."],{img:F("sg6.png")});
C(5,3,"biomes","Long cold winters, short summers, cone-bearing evergreen trees. Which biome?","Taiga (boreal forest)",[]);
C(5,3,"interactions","Name each interaction:","",[],{p:["Two bird species eat the same seeds.","An owl eats a mouse.","A barnacle rides on a whale (the whale is unaffected)."]});
BANK[BANK.length-1].a = ["Competition","Predation","Commensalism"];
C(5,3,"popgrowth","How is logistic growth different from exponential growth?","Logistic slows and levels off at the carrying capacity (S-curve); exponential keeps speeding up (J-curve)",[]);

C(5,4,"popmath","A population is 800 and grows by 17 per year. What will it be in 6 years?","902",["\"future\" = 800 + 6(17) = 800 + 102 = 902"]);
C(5,4,"popmath","A population is 800 now and has grown by 17 per year. What was it 4 years ago?","732",["\"past\" = 800 − 4(17) = 800 − 68 = 732"]);
C(5,4,"popmath","15 owls live in a 5 square-mile forest. Find the density.","3 owls/mile²",["\"density\" = \\frac{15 \" owls\"}{5 \" mi\"^{2}} = 3 \" owls/mi\"^{2}"]);
C(5,4,"popmath","520 blackbirds. Each day: 30 born, 25 die, 5 arrive, 20 leave.","",["\"change\" = (30 + 5) − (25 + 20) = −10 \" per day\"","\"after 12 days\" = 520 + 12(−10) = 400"],{p:["Change per day?","Population after 12 days?"]});
BANK[BANK.length-1].a = ["−10 per day","400"];
C(5,4,"human","Use the age-structure diagrams. Which population is:","",["~Wide base = many young (growing). Narrow base = few young (shrinking)."],{img:F("fig14.png"),p:["growing fast?","stable?","decreasing?"]});
BANK[BANK.length-1].a = ["I","II","III"];
C(5,4,"aquatic","What is an estuary, and why is it so productive?","Where a river meets the ocean (brackish water); nutrients from the river and shallow, sunny water support lots of life",[]);
C(5,4,"human","How did the agricultural revolution change the human population, and why?","It grew quickly: farming gave a steady food supply, so more people survived",[]);

C(5,5,"popmath","A town of 5,000 has 180 births and 80 deaths in a year. Find the growth rate.","2% per year",["\"growth rate\" = \\frac{\"births\" − \"deaths\"}{\"population\"} × 100 = \\frac{180 − 80}{5,000} × 100 = 2%"]);
C(5,5,"popmath","600 rabbits live in 25 km². Each year: 150 births, 90 deaths, 20 immigrants, 30 emigrants.","",["\"density\" = \\frac{600}{25} = 24 \" rabbits/km\"^{2}","\"change\" = (150 + 20) − (90 + 30) = +50","3 \" years: \" 600 + 3(50) = 750 → \\frac{750}{25} = 30 \" rabbits/km\"^{2}"],{p:["Density now?","Change per year?","Density in 3 years?"]});
BANK[BANK.length-1].a = ["24 rabbits/km²","+50 per year","30 rabbits/km²"];
C(5,5,"succession","Use the picture:","",[],{img:F("fig12.png"),p:["Name the process.","Which stage has the most species?","What is the final, stable stage called?"]});
BANK[BANK.length-1].a = ["Succession (a pond filling in to become a forest)","Stage 4","The climax community"];
C(5,5,"limiting","Deer on an island grow past the carrying capacity, then crash. Explain using limiting factors.","Too many deer ate the food faster than it regrew; food shortage (and disease) are density-dependent factors that raised deaths until the population fell",[]);
C(5,5,"biomes","Identify the biome:","",[],{p:["25–28 °C all year, over 2,000 mm of rain","Hot days, cold nights, under 250 mm of rain","Warm summers, cold winters, deciduous trees that drop leaves"]});
BANK[BANK.length-1].a = ["Tropical rain forest","Desert","Temperate (deciduous) forest"];

// ================= UNIT 5 · CHEMISTRY OF LIFE =================
C(6,1,"u5atom","Name the three subatomic particles and their charges.","Proton (+), neutron (no charge), electron (−)",[]);
C(6,1,"u5atom","Where in the atom are protons and neutrons found?","In the nucleus",["~Electrons move around the nucleus in energy levels."]);
C(6,1,"u5atom","What does the atomic number tell you?","The number of protons",["~In a neutral atom it also equals the number of electrons."]);
C(6,1,"u5ion","What is an ion?","An atom with a charge (it gained or lost electrons)",[]);
C(6,1,"u5iso","What are isotopes?","Atoms of the same element with different numbers of neutrons (different mass)",[]);
C(6,1,"u5atom","Which subatomic particle has almost no mass?","The electron",[]);
C(6,1,"u5bohr","How many electrons fit in:","",[],{p:["the first energy level?","the second energy level?"]});
BANK[BANK.length-1].a = ["2","8"];
C(6,1,"u5atom","Which element has atomic number 6?","Carbon",[]);

C(6,2,"u5atom","An oxygen atom has a mass of 16. Give its:","",["\"neutrons\" = 16 − 8 = 8"],{p:["protons","neutrons","electrons"]});
BANK[BANK.length-1].a = ["8","8","8"];
C(6,2,"u5atom","A sodium atom has a mass of 23. Give its:","",["\"neutrons\" = 23 − 11 = 12"],{p:["protons","neutrons","electrons"]});
BANK[BANK.length-1].a = ["11","12","11"];
C(6,2,"u5ion","For the ion Mg²⁺ (mass 24), give its:","",["\"neutrons\" = 24 − 12 = 12   \"electrons\" = 12 − 2 = 10"],{p:["protons","neutrons","electrons"]});
BANK[BANK.length-1].a = ["12","12","10"];
C(6,2,"u5ion","For the ion Cl⁻ (mass 35), give its:","",["\"neutrons\" = 35 − 17 = 18   \"electrons\" = 17 + 1 = 18"],{p:["protons","neutrons","electrons"]});
BANK[BANK.length-1].a = ["17","18","18"];
C(6,2,"u5iso","Carbon-12 and carbon-14: what is different, and by how much?","The number of neutrons: 6 vs. 8 (2 more in C-14)",["\"C-12: \" 12 − 6 = 6   \"C-14: \" 14 − 6 = 8"]);
C(6,2,"u5ion","An atom loses 2 electrons. What is its charge?","2+",["~Lose electrons → positive. Gain electrons → negative."]);
C(6,2,"u5atom","How do you find the atomic mass of an atom?","Protons + neutrons",["\"neutrons\" = \"atomic mass\" − \"atomic number\""]);
C(6,2,"u5bohr","Draw the Bohr model of carbon (6 p⁺, 6 n⁰).","See drawing (2, 4)",["~2 electrons in level 1, 4 in level 2."],{ai:["bohr_c"]});

C(6,3,"u5bohr","Draw the Bohr model of sodium (atomic number 11, mass 23).","See drawing (2, 8, 1)",["\"neutrons\" = 23 − 11 = 12","11 \" e\"^{−} = 2 + 8 + 1"],{ai:["bohr_na"]});
C(6,3,"u5bohr","Draw the Bohr model of nitrogen (atomic number 7, mass 14).","See drawing (2, 5)",["\"neutrons\" = 14 − 7 = 7","7 \" e\"^{−} = 2 + 5"],{ai:["bohr_n"]});
C(6,3,"u5bohr","The Bohr model shows a neutral atom with 12 neutrons.","",["12 \" e\"^{−} = 2 + 8 + 2 → 12 \" p\"^{+} → \"Mg\"","\"mass\" = 12 + 12 = 24"],{img:"figs/bq_mg.svg",p:["Which element is it?","What is its mass?"]});
BANK[BANK.length-1].a = ["Magnesium","24"];
C(6,3,"u5ion","For the ion K⁺ (mass 39), give its:","",["\"neutrons\" = 39 − 19 = 20   \"electrons\" = 19 − 1 = 18"],{p:["protons","neutrons","electrons"]});
BANK[BANK.length-1].a = ["19","20","18"];
C(6,3,"u5ion","For the ion O²⁻ (mass 16), give its:","",["\"neutrons\" = 16 − 8 = 8   \"electrons\" = 8 + 2 = 10"],{p:["protons","neutrons","electrons"]});
BANK[BANK.length-1].a = ["8","8","10"];
C(6,3,"u5iso","Chlorine-37:","",["\"neutrons\" = 37 − 17 = 20"],{p:["How many protons, neutrons and electrons?","Draw its Bohr model."],ai:["bohr_cl37"]});
BANK[BANK.length-1].a = ["17 p⁺, 20 n⁰, 17 e⁻","See drawing (2, 8, 7)"];
C(6,3,"u5bohr","Draw the Bohr model of oxygen (atomic number 8, mass 16).","See drawing (2, 6)",["\"neutrons\" = 16 − 8 = 8","8 \" e\"^{−} = 2 + 6"],{ai:["bohr_o"]});
C(6,3,"u5bohr","Draw the Bohr model of magnesium (atomic number 12, mass 24).","See drawing (2, 8, 2)",["\"neutrons\" = 24 − 12 = 12","12 \" e\"^{−} = 2 + 8 + 2"],{ai:["bohr_mg"]});

C(6,4,"u5bohr","Draw the Bohr model of calcium (atomic number 20, mass 40).","See drawing (2, 8, 8, 2)",["\"neutrons\" = 40 − 20 = 20","20 \" e\"^{−} = 2 + 8 + 8 + 2"],{ai:["bohr_ca"]});
C(6,4,"u5ion","Draw the Bohr model of the chloride ion, Cl⁻ (mass 35).","See drawing (2, 8, 8)",["\"neutrons\" = 35 − 17 = 18","\"electrons\" = 17 + 1 = 18 = 2 + 8 + 8"],{ai:["bohr_clm1"]});
C(6,4,"u5ion","Draw the Bohr model of the magnesium ion, Mg²⁺ (mass 24).","See drawing (2, 8)",["\"electrons\" = 12 − 2 = 10 = 2 + 8"],{ai:["bohr_mgp2"]});
C(6,4,"u5ion","A particle has 20 protons, 20 neutrons and 18 electrons.","",["\"charge\" = 20 − 18 = +2   \"mass\" = 20 + 20 = 40"],{p:["Which element?","Its charge?","Its mass?"]});
BANK[BANK.length-1].a = ["Calcium","2+ (Ca²⁺)","40"];
C(6,4,"u5ion","A particle has 16 protons, 18 neutrons and 18 electrons.","",["\"charge\" = 16 − 18 = −2   \"mass\" = 16 + 18 = 34"],{p:["Which element?","Its charge?","Its mass?"]});
BANK[BANK.length-1].a = ["Sulfur","2− (S²⁻)","34"];
C(6,4,"u5bohr","Sodium becomes Na⁺. Why does it lose exactly one electron?","Its outer level has 1 electron; losing it leaves a full outer level (2, 8)",[],{ai:["bohr_na","bohr_nap1"]});

C(6,5,"u5bohr","The Bohr model shows a neutral atom with 16 neutrons.","",["16 \" e\"^{−} = 2 + 8 + 6 → \"sulfur\"","\"S\"^{2−}: 16 + 2 = 18 \" e\"^{−} = 2 + 8 + 8"],{img:"figs/bq_s.svg",p:["Which element, and what is its mass?","Draw the ion it forms when it gains 2 electrons."],ai:["bohr_sm2"]});
BANK[BANK.length-1].a = ["Sulfur, mass 32","S²⁻ (see drawing)"];
C(6,5,"u5ion","The aluminum ion Al³⁺ (mass 27):","",["\"neutrons\" = 27 − 13 = 14   \"electrons\" = 13 − 3 = 10"],{p:["protons, neutrons, electrons?","Draw its Bohr model."],ai:["bohr_alp3"]});
BANK[BANK.length-1].a = ["13 p⁺, 14 n⁰, 10 e⁻","See drawing (2, 8)"];
C(6,5,"u5iso","Carbon-12 and carbon-13:","",["\"C-12: \" 12 − 6 = 6 \" n\"^{0}   \"C-13: \" 13 − 6 = 7 \" n\"^{0}"],{p:["Draw the Bohr model of each.","Why do they react the same way?"],ai:["bohr_c","bohr_c13"]});
BANK[BANK.length-1].a = ["See drawings","Same number of protons and electrons (same electron arrangement); only neutrons differ"];
C(6,5,"u5iso","A neutral atom has a mass of 37 and 20 neutrons.","",["\"protons\" = 37 − 20 = 17 → \"chlorine\""],{p:["Which element?","How many electrons?","Draw its Bohr model."],ai:["bohr_cl37"]});
BANK[BANK.length-1].a = ["Chlorine (chlorine-37)","17","See drawing (2, 8, 7)"];

// ================= FINAL ROUND (harder) =================
const FINALS = [
 {cat:"Populations", q:"A 40 km² park holds 1,200 squirrels. Each year: 300 births, 180 deaths, 40 immigrants, 100 emigrants.",
  p:["Density now?","Change per year?","Population in 5 years?","Density in 5 years?"], a:["30 squirrels/km²","+60 per year","1,500","37.5 squirrels/km²"],
  w:["\"density\" = \\frac{1,200}{40} = 30","\"change\" = (300 + 40) − (180 + 100) = +60","1,200 + 5(60) = 1,500   \\frac{1,500}{40} = 37.5"], k:"popmath"},
 {cat:"Energy Flow", q:"Algae → zooplankton → small fish → large fish → seal. The seal receives 30 kcal.",
  p:["How much energy did the algae capture?","How much reached the small fish?","Where did the rest go?"], a:["300,000 kcal","3,000 kcal","Lost as heat (used for life processes) at each level"],
  w:["30 × 10 = 300 → 3,000 → 30,000 → 300,000 \" kcal\""], k:"pyramids trophic"},
 {cat:"Evolution", q:"Average lizard leg length went from 25 mm to 30 mm after a hurricane wiped out the small branches.",
  p:["Percent change?","Type of selection?","Explain the change using natural selection."], a:["+20%","Directional","Long-legged lizards held on to the wide branches that were left, survived and passed the trait on"],
  w:["\"% change\" = \\frac{30 − 25}{25} × 100 = 20%"], k:"selection natsel"},
 {cat:"Atoms", q:"Calcium (atomic number 20, mass 40) forms the ion Ca²⁺.",
  p:["Protons, neutrons and electrons in the ion?","Draw the Bohr model of the atom and of the ion."], a:["20 p⁺, 20 n⁰, 18 e⁻","See drawings"],
  w:["\"neutrons\" = 40 − 20 = 20   \"electrons\" = 20 − 2 = 18","\"Ca: \" 2, 8, 8, 2 → \"Ca\"^{2+}\": \" 2, 8, 8"], ai:["afigs/bohr_ca.svg","afigs/bohr_cap2.svg"], k:"u5ion u5bohr"},
 {cat:"Classification", q:"Unicellular, has a nucleus, makes its own food with chloroplasts, lives in ponds.",
  p:["Prokaryote or eukaryote?","Domain and kingdom?","Autotroph or heterotroph?"], a:["Eukaryote","Eukarya; Protista","Autotroph"],
  w:["~Nucleus → eukaryote; unicellular eukaryote → protist (an alga)."], k:"domains cells"},
 {cat:"Measurement", q:"A trail is 8,500 m long.",
  p:["Convert it to kilometers.","Convert it to miles (1 m = 3.28 ft; 1 mile = 5,280 ft)."], a:["8.5 km","5.3 miles"],
  w:["8,500 \" m\" × \\frac{1 \" km\"}{1,000 \" m\"} = 8.5 \" km\"","8,500 \" m\" × \\frac{3.28 \" ft\"}{1 \" m\"} × \\frac{1 \" mi\"}{5,280 \" ft\"} = 5.3 \" mi\""], k:"metric"}
];

// ================= HELP SLIDES =================
const TOPIC = {};
TOPICS_RAW.forEach(t => TOPIC[t.id] = t.slides.join(" "));
Object.assign(TOPIC, { u5atom: "u5-02 u5-03 u5-04 u5-05", u5iso: "u5-04 u5-06", u5ion: "u5-04 u5-07 u5-08 u5-09 u5-10",
  u5bohr: "u5-04 u5-11 u5-12 u5-13 u5-14" });
const DECKS = ["u1a","u1b","u1c","u2","u3a","u3b","u3c","u3d","u3e","u3f","en","nc","p2a","p2b","p2c","u5"];
const slideOrder = s => { const i = s.lastIndexOf("-"); return DECKS.indexOf(s.slice(0, i)) * 1000 + +s.slice(i + 1); };
function helpSlides(keys){ const set = new Set(); keys.forEach(k => (TOPIC[k] || "").split(" ").filter(Boolean).forEach(s => set.add(s))); return [...set].sort((a, b) => slideOrder(a) - slideOrder(b)); }
BANK.forEach(b => { b.sl = helpSlides(b.k.split(" ")); });
FINALS.forEach(f => { f.sl = helpSlides(f.k.split(" ")); });

// ================= DAILY DOUBLES =================
// a "skill" clue needs math, reading a figure, or a drawing
BANK.forEach(b => b.h = !!b.ai || !!b.img || (b.w || []).some(l => /\\frac|×|→ \d|[−+] \d/.test(l)) || /^(Draw|Calculate|Find|Convert|Fill)/.test(b.q) || b.hs === true);
