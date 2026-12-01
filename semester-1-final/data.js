const UNITS = [{"id": "u1", "title": "Unit 1 \u2013 Nature of Science"}, {"id": "u2", "title": "Unit 2 \u2013 Classification"}, {"id": "u3", "title": "Unit 3 \u2013 Evolution"}, {"id": "u4", "title": "Unit 4 \u2013 Ecology"}];
const UNIT_FIGS = {"fig1": {"src": "figs/fig1.png", "label": "Figure 1 – Lab instrument"}, "fig2": {"src": "figs/fig2.png", "label": "Figure 2 – Ruler (mm)"}, "fig3": {"src": "figs/fig3.png", "label": "Figure 3 – Himalayan rabbits"}, "fig4": {"src": "figs/fig4.png", "label": "Figure 4 – Cladogram"}, "fig5": {"src": "figs/fig5.png", "label": "Figure 5 – Plant life stages"}, "fig6": {"src": "figs/fig6.png", "label": "Figure 6 – Bird dichotomous key"}, "sg3": {"src": "figs/sg3.png", "label": "Figure 7 – Cladogram (A = fur and live birth, B = large heavy body and short tail, C = ringed tail)"}, "sg4": {"src": "figs/sg4.png", "label": "Figure 8 – Finch beak depth before and after drought"}, "fig7": {"src": "figs/fig7.png", "label": "Figure 9 – Whale skeleton"}, "fig8": {"src": "figs/fig8.png", "label": "Food chain"}, "fig10": {"src": "figs/fig10.png", "label": "Figure 10 – Antarctic food web"}, "fig12": {"src": "figs/fig12.png", "label": "Figure 11 – Change over time"}, "fig9": {"src": "figs/fig9.png", "label": "Figure 12 – Population growth"}, "fig11": {"src": "figs/fig11.png", "label": "Figure 13 – Population growth"}, "fig15": {"src": "figs/fig15.png", "label": "Figure 14 – Population growth curve"}, "fig16": {"src": "figs/fig16.png", "label": "Figure 15 – Bacteria growth"}, "sg6": {"src": "figs/sg6.png", "label": "Figure 16 – Deer population on an island"}, "fig14": {"src": "figs/fig14.png", "label": "Figure 17 – Age-structure diagrams"}, "fig13": {"src": "figs/fig13.png", "label": "Trees along a river"}, "sg5": {"src": "figs/sg5.png", "label": "Antarctic food web"}};
const TOPICS = [
{
"unit": "u1",
"id": "observations",
"title": "Observations & Data",
"blurb": "Qualitative vs. quantitative, inferences, data",
"slides": [
"u1b-06",
"u1b-12",
"u1b-13",
"u1b-14"
],
"qs": [
{
"q": "Which observation is quantitative?",
"o": [
"The plant grew 4.2 cm in one week.",
"The leaf is dark green.",
"The beetle's shell is shiny.",
"The solution smells sweet."
],
"a": 0,
"ex": "Quantitative = numbers.",
"s": "u1b-13"
},
{
"q": "Which observation is qualitative?",
"o": [
"The cat has 4 legs.",
"The boy is 5 feet tall.",
"The pencil is 15 cm long.",
"The flower is purple."
],
"a": 3,
"ex": "Qualitative = descriptions, no numbers.",
"s": "u1b-13"
},
{
"q": "A student sees wet pavement and says it must have rained overnight. This is",
"o": [
"a theory",
"a controlled experiment",
"an observation",
"an inference"
],
"a": 3,
"ex": "Inference = explanation using prior knowledge.",
"s": "u1b-12"
},
{
"q": "Measurements of a plant growing 5 cm over three weeks are called",
"o": [
"data",
"variables",
"inferences",
"hypotheses"
],
"a": 0,
"ex": "Recorded observations = data.",
"s": "u1b-06"
},
{
"q": "Scientists may never know for sure why the dinosaurs died out. So scientists should",
"o": [
"stop studying dinosaurs",
"raise live dinosaurs to study",
"keep learning as much as they can about it",
"accept the current theory as final"
],
"a": 2,
"ex": "Science keeps testing and revising.",
"s": "u1b-06"
}
]
},
{
"unit": "u1",
"id": "method",
"title": "Scientific Method & Hypotheses",
"blurb": "Steps of the scientific method, hypotheses, theories",
"slides": [
"u1b-04",
"u1b-05",
"u1b-06",
"u1b-07",
"u1b-08",
"u1b-09",
"u1b-15",
"u1b-16"
],
"qs": [
{
"q": "A scientific hypothesis must be",
"o": [
"accepted without testing",
"testable by experiments or observations",
"already proven true",
"based on personal opinion"
],
"a": 1,
"ex": "Testable.",
"s": "u1b-07"
},
{
"q": "The work of scientists usually begins with",
"o": [
"careful observations",
"publishing results",
"testing a hypothesis",
"drawing conclusions"
],
"a": 0,
"ex": "Observe first.",
"s": "u1b-04"
},
{
"q": "A hypothesis",
"o": [
"does not have to be tested",
"is a proven fact",
"can be based on opinions",
"can be tested by experiments or observations"
],
"a": 3,
"ex": "Testable explanation.",
"s": "u1b-07"
},
{
"q": "During a controlled experiment, a scientist tests",
"o": [
"a conclusion",
"a control group",
"a mass of information",
"a single variable"
],
"a": 3,
"ex": "Change one variable at a time.",
"s": "u1b-08"
},
{
"q": "Himalayan rabbits are white except for their colder nose, feet, tail and ears, which are black. An ice pack on a shaved patch makes the fur grow back black. Conclusion?",
"o": [
"Cold turns fur white.",
"Cold turns fur black.",
"Warmth turns fur black.",
"Temperature has no effect on fur color."
],
"a": 1,
"ex": "Iced patch → black fur.",
"s": "u1b-09",
"fig": "fig3"
}
]
},
{
"unit": "u1",
"id": "variables",
"title": "Variables & Controls",
"blurb": "Independent, dependent and controlled variables; control groups",
"slides": [
"u1b-10",
"u1b-11",
"u1c-01"
],
"qs": [
{
"q": "A student tests how the amount of fertilizer affects how many tomatoes a plant makes. The dependent variable is the",
"o": [
"size of the pots",
"amount of fertilizer",
"number of tomatoes",
"type of tomato plant"
],
"a": 2,
"ex": "Dependent = what is measured.",
"s": "u1b-10"
},
{
"q": "The main job of a control group is to",
"o": [
"change the independent variable",
"make the experiment faster",
"give a basis for comparison",
"prove the hypothesis"
],
"a": 2,
"ex": "Comparison.",
"s": "u1b-11"
},
{
"q": "Mike grows radishes under red, blue, green and white light and measures their height. The independent variable is",
"o": [
"plant height",
"type of seed",
"color of light",
"amount of water"
],
"a": 2,
"ex": "What the scientist changes.",
"s": "u1b-10"
},
{
"q": "In Mike's radish experiment, the dependent variable is",
"o": [
"type of seed",
"plant height",
"type of soil",
"color of light"
],
"a": 1,
"ex": "What is measured.",
"s": "u1b-10"
},
{
"q": "Which should Mike keep the same in every pot?",
"o": [
"the amount of water",
"plant height",
"the color of light",
"the results"
],
"a": 0,
"ex": "Controlled variable.",
"s": "u1b-11"
},
{
"q": "Mike's results: red 4.1 cm, blue 5.6 cm, green 2.3 cm, white 6.0 cm. Which light grew the tallest plants?",
"o": [
"red",
"blue",
"green",
"white"
],
"a": 3,
"ex": "White = 6.0 cm.",
"s": "u1c-01"
}
]
},
{
"unit": "u1",
"id": "metric",
"title": "Measurement & Conversions",
"blurb": "Metric prefixes, converting units, reading a ruler",
"slides": [
"u1a-01",
"u1a-02",
"u1a-03",
"u1a-04",
"u1a-05",
"u1a-06",
"u1a-07",
"u1a-08",
"u1a-09",
"u1a-10"
],
"qs": [
{
"q": "Convert 0.75 km to centimeters.",
"o": [
"75 cm",
"75,000 cm",
"7,500 cm",
"750 cm"
],
"a": 1,
"ex": "0.75 × 100,000 = 75,000 cm.",
"s": "u1a-07"
},
{
"q": "Convert 2,500 mg to grams.",
"o": [
"2.5 g",
"2,500,000 g",
"25 g",
"0.25 g"
],
"a": 0,
"ex": "÷ 1,000.",
"s": "u1a-07"
},
{
"q": "Convert 645 cm to km.",
"o": [
"645,000",
"0.000645",
"0.00645",
"6,450"
],
"a": 2,
"ex": "÷ 100,000.",
"s": "u1a-07"
},
{
"q": "Convert 1,600 mm to feet (1 m = 3.28 ft).",
"o": [
"1,600",
"525",
"768",
"5.25"
],
"a": 3,
"ex": "1.6 m × 3.28 = 5.25 ft.",
"s": "u1a-08"
},
{
"q": "What value is the arrow pointing to?",
"o": [
"38 mm",
"23.0 mm",
"23.5 mm",
"23.50 mm"
],
"a": 2,
"ex": "Estimate one place past the smallest mark.",
"s": "u1a-04",
"fig": "fig2"
},
{
"q": "Click each number and type the answer (numbers only).",
"img": "diagrams/conv.svg",
"kind": "number",
"unit": "",
"blanks": [
{
"x": 88,
"y": 35.2,
"ans": [
0.0612
],
"show": "0.0612 km"
},
{
"x": 88,
"y": 59.0,
"ans": [
7.544,
7.54,
7.5
],
"show": "7.54 ft"
},
{
"x": 88,
"y": 82.8,
"ans": [
2.5
],
"show": "2.5 g"
}
],
"ex": "6,120 ÷ 100,000 = 0.0612 · 2.3 m × 3.28 = 7.54 · 2,500 ÷ 1,000 = 2.5",
"s": "u1a-07",
"type": "label"
}
]
},
{
"unit": "u1",
"id": "tools",
"title": "Lab Tools",
"blurb": "Graduated cylinder, beaker, balance and other lab equipment",
"slides": [
"u1c-03",
"u1c-04",
"u1c-05",
"u1c-06",
"u1c-07",
"u1c-08",
"u1c-09"
],
"qs": [
{
"q": "Which tool measures the volume of a liquid most accurately?",
"o": [
"graduated cylinder",
"beaker",
"test tube",
"watch glass"
],
"a": 0,
"ex": "Graduated cylinder.",
"s": "u1c-04"
},
{
"q": "What instrument is shown in Figure 1?",
"o": [
"watch glass",
"pipette",
"graduated cylinder",
"test tube"
],
"a": 2,
"ex": "Marked mL scale, tall and narrow.",
"s": "u1c-04",
"fig": "fig1"
},
{
"q": "Which tool measures mass?",
"o": [
"beaker",
"balance",
"ruler",
"graduated cylinder"
],
"a": 1,
"ex": "Balance.",
"s": "u1c-03"
},
{
"q": "Liquid volume is read at the",
"o": [
"side of the glass",
"top of the meniscus",
"bottom of the meniscus",
"rim of the cylinder"
],
"a": 2,
"ex": "Bottom of the curve, at eye level.",
"s": "u1c-04"
}
]
},
{
"unit": "u2",
"id": "life",
"title": "Characteristics of Life",
"blurb": "What all living things share",
"slides": [
"u2-02",
"u2-03",
"u2-20"
],
"qs": [
{
"q": "Which is NOT a characteristic of all living things?",
"o": [
"made of cells",
"move from place to place",
"respond to the environment",
"reproduce"
],
"a": 1,
"ex": "Plants are alive but don't move around.",
"s": "u2-02"
},
{
"q": "Which is NOT shared by all living things?",
"o": [
"response to the environment",
"ability to move",
"growth and development",
"reproduction"
],
"a": 1,
"ex": "Movement is not required.",
"s": "u2-02"
},
{
"q": "Figure 5 shows which characteristic of living things?",
"o": [
"obtain energy",
"reproduce",
"made of cells",
"grow and develop"
],
"a": 3,
"ex": "Seed → adult plant.",
"s": "u2-03",
"fig": "fig5"
},
{
"q": "Members of the same species can",
"o": [
"have identical genes",
"only live on different islands",
"never interbreed",
"mate and produce fertile offspring"
],
"a": 3,
"ex": "Species definition.",
"s": "u2-20"
}
]
},
{
"unit": "u2",
"id": "taxonomy",
"title": "Levels of Classification",
"blurb": "Kingdom → species, broadest to most specific",
"slides": [
"u2-04",
"u2-08",
"u2-09",
"u2-32",
"u2-21",
"u2-22",
"u2-25",
"u2-26",
"u2-27",
"u2-28"
],
"qs": [
{
"q": "Which list goes from broadest to most specific?",
"o": [
"kingdom, phylum, order, class, family, genus, species",
"kingdom, phylum, class, order, family, genus, species",
"species, genus, family, order, class, phylum, kingdom",
"genus, species, kingdom, phylum, class, order, family"
],
"a": 1,
"ex": "King Phillip Came Over For Good Spaghetti.",
"s": "u2-08"
},
{
"q": "A genus is made up of several closely related",
"o": [
"orders",
"phyla",
"families",
"species"
],
"a": 3,
"ex": "Genus → species.",
"s": "u2-09"
},
{
"q": "The two highest taxa in the Linnaean system are",
"o": [
"kingdom and order",
"phylum and kingdom",
"genus and kingdom",
"class and phylum"
],
"a": 1,
"ex": "Kingdom, then phylum.",
"s": "u2-08"
},
{
"q": "Which lists taxa from most specific to most general?",
"o": [
"genus, family, order, class, phylum",
"family, genus, class, order, phylum",
"family, genus, order, phylum, class",
"genus, family, class, order, phylum"
],
"a": 0,
"ex": "Reverse of KPCOFGS.",
"s": "u2-08"
}
]
},
{
"unit": "u2",
"id": "names",
"title": "Scientific Names",
"blurb": "Binomial nomenclature and why common names fail",
"slides": [
"u2-05",
"u2-06",
"u2-23",
"u2-24",
"u2-29",
"u2-30",
"u2-31"
],
"qs": [
{
"q": "Which scientific name is written correctly?",
"o": [
"Ursus arctos",
"URSUS arctos",
"ursus arctos",
"Ursus Arctos"
],
"a": 0,
"ex": "Genus capitalized, species lowercase, italic.",
"s": "u2-05"
},
{
"q": "Scientists avoid common names mainly because",
"o": [
"they need a dichotomous key",
"one common name can mean different organisms",
"they are in Latin",
"they are too short"
],
"a": 1,
"ex": "Common names are confusing.",
"s": "u2-05"
},
{
"q": "Giving every organism one universal two-part name is called",
"o": [
"binomial nomenclature",
"the three domains",
"cladistics",
"traditional classification"
],
"a": 0,
"ex": "Linnaeus.",
"s": "u2-05"
},
{
"q": "In binomial nomenclature, which part is capitalized?",
"o": [
"genus only",
"both",
"species only",
"neither"
],
"a": 0,
"ex": "Genus only.",
"s": "u2-06"
}
]
},
{
"unit": "u2",
"id": "domains",
"title": "Domains & Kingdoms",
"blurb": "Bacteria, Archaea, Eukarya; protists, fungi, plants, animals",
"slides": [
"u2-10",
"u2-11",
"u2-12",
"u2-13",
"u2-14",
"u2-15",
"u2-16",
"u2-17",
"u2-18",
"u2-19"
],
"qs": [
{
"q": "Which is NOT one of the three domains?",
"o": [
"Bacteria",
"Archaea",
"Prokarya",
"Eukarya"
],
"a": 2,
"ex": "No domain Prokarya.",
"s": "u2-10"
},
{
"q": "Mostly microscopic, single-celled eukaryotes, many in colonies, some photosynthesize. Kingdom?",
"o": [
"Protista",
"Eubacteria",
"Fungi",
"Plantae"
],
"a": 0,
"ex": "Protists.",
"s": "u2-16"
},
{
"q": "Multicellular heterotrophs with chitin cell walls that absorb food belong to kingdom",
"o": [
"Fungi",
"Protista",
"Animalia",
"Plantae"
],
"a": 0,
"ex": "Fungi.",
"s": "u2-17"
},
{
"q": "All organisms whose cells have a nucleus belong to domain",
"o": [
"Protista",
"Eukarya",
"Bacteria",
"Archaea"
],
"a": 1,
"ex": "Eukarya = nucleus.",
"s": "u2-15"
}
]
},
{
"unit": "u2",
"id": "keys",
"title": "Cladograms & Dichotomous Keys",
"blurb": "Reading cladograms and keys",
"slides": [
"u2-07",
"u3e-02",
"u3e-03",
"u3e-04",
"u3e-05",
"u3e-06",
"u3e-07",
"u3e-08"
],
"qs": [
{
"q": "A dichotomous key identifies organisms by",
"o": [
"comparing DNA",
"color only",
"alphabetical order",
"two choices at each step"
],
"a": 3,
"ex": "Di = two.",
"s": "u2-07"
},
{
"q": "Use Figure 6. Which bird is the red-tailed hawk?",
"o": [
"A",
"B",
"C",
"D"
],
"a": 1,
"ex": "1a hooked → 2b head not white.",
"s": "u2-07",
"fig": "fig6"
},
{
"q": "In Figure 4, which two are most closely related?",
"o": [
"raccoon and giant panda",
"raccoon and red panda",
"spectacled bear and red panda",
"brown bear and dog"
],
"a": 1,
"ex": "They share the ringed-tail branch.",
"s": "u3e-04",
"fig": "fig4"
},
{
"q": "In Figure 4, which traits does the giant panda have?",
"o": [
"large body only",
"fur, ear structure and large body",
"fur only",
"ringed tail"
],
"a": 1,
"ex": "All marks below its branch.",
"s": "u3e-04",
"fig": "fig4"
},
{
"q": "Use Figure 7. Is the giant panda more closely related to the red panda or the brown bear?",
"o": [
"red panda",
"equally related",
"neither",
"brown bear"
],
"a": 3,
"ex": "Giant panda and brown bear share trait B (large body).",
"s": "u3e-04",
"fig": "sg3"
},
{
"q": "In Figure 7, which animal is the outgroup?",
"o": [
"brown bear",
"raccoon",
"giant panda",
"dog"
],
"a": 3,
"ex": "Branches off first.",
"s": "u3e-04",
"fig": "sg3"
}
]
},
{
"unit": "u3",
"id": "darwin",
"title": "Darwin & the Galápagos",
"blurb": "Darwin's voyage, finches and tortoises",
"slides": [
"u3a-12",
"u3a-14",
"u3a-16",
"u3a-19",
"u3b-01"
],
"qs": [
{
"q": "Which trait of Galápagos finches best showed Darwin the results of natural selection?",
"o": [
"beak size and shape",
"claw curve",
"wing length",
"feather color"
],
"a": 0,
"ex": "Beaks match food.",
"s": "u3a-16"
},
{
"q": "After seeing finches and tortoises on different islands, Darwin wondered whether",
"o": [
"finches and tortoises shared an ancestor",
"species on different islands came from one species",
"all birds were finches",
"all tortoises were identical"
],
"a": 1,
"ex": "Common ancestry.",
"s": "u3a-14"
},
{
"q": "Darwin noticed that many organisms were well suited to",
"o": [
"surviving in their environments",
"swimming to the islands",
"feeding humans",
"becoming fossils"
],
"a": 0,
"ex": "Adaptation.",
"s": "u3a-14"
},
{
"q": "Use Figure 8. Average beak depth went from 9.4 mm to 9.9 mm after the drought. Percent change?",
"o": [
"about 5.3%",
"about 9.9%",
"about 0.5%",
"about 53%"
],
"a": 0,
"ex": "(9.9 − 9.4) ÷ 9.4 × 100 = 5.3%.",
"s": "u3a-16",
"fig": "sg4"
},
{
"q": "Why did average beak depth increase after the drought?",
"o": [
"All birds survived equally",
"Small seeds made beaks grow",
"Birds stretched their beaks",
"Birds with deeper beaks cracked hard seeds, survived and passed the trait on"
],
"a": 3,
"ex": "Natural selection.",
"s": "u3a-21",
"fig": "sg4"
}
]
},
{
"unit": "u3",
"id": "natsel",
"title": "Natural Selection & Fitness",
"blurb": "Variation, overproduction, survival of the fittest",
"slides": [
"u3a-20",
"u3a-21",
"u3a-22",
"u3a-23",
"u3a-24",
"u3a-25",
"u3a-26",
"u3a-27",
"u3a-28"
],
"qs": [
{
"q": "Each is needed for natural selection EXCEPT",
"o": [
"fitness varies",
"a very large population",
"more offspring than can survive",
"heritable variation"
],
"a": 1,
"ex": "Size is not required.",
"s": "u3a-21"
},
{
"q": "Darwin's 'fitness' means an organism's",
"o": [
"body size",
"ability to survive and reproduce",
"strength",
"running speed"
],
"a": 1,
"ex": "Survive + reproduce.",
"s": "u3a-23"
},
{
"q": "Which is part of Darwin's theory?",
"o": [
"Offspring number has nothing to do with fitness",
"More offspring are produced than can survive",
"Acquired traits cause evolution",
"The fittest are always largest"
],
"a": 1,
"ex": "Overproduction.",
"s": "u3a-21"
},
{
"q": "Individuals most likely to survive have",
"o": [
"the most offspring",
"traits breeders like",
"traits parents acquired",
"variations best suited to the environment"
],
"a": 3,
"ex": "Survival of the fittest.",
"s": "u3a-24"
},
{
"q": "The result of natural selection is",
"o": [
"changes in inherited traits of a population over time",
"natural variation",
"unrelated species in different places",
"the struggle for existence"
],
"a": 0,
"ex": "Evolution.",
"s": "u3a-26"
},
{
"q": "A mutation gives some lizards a new skin color. Whether it spreads depends on",
"o": [
"how many other alleles exist",
"how many phenotypes exist",
"whether humans caused it",
"whether it makes them more fit"
],
"a": 3,
"ex": "Fitness.",
"s": "u3a-22"
},
{
"q": "Members of a population that live long enough to reproduce are",
"o": [
"the ones with fewest offspring",
"passing on acquired traits",
"the best adapted to their environment",
"passing on unfavorable traits"
],
"a": 2,
"ex": "Selection.",
"s": "u3a-24"
}
]
},
{
"unit": "u3",
"id": "lamarck",
"title": "Lamarck",
"blurb": "Use and disuse, inheritance of acquired traits",
"slides": [
"u3a-05",
"u3a-06",
"u3a-07",
"u3a-08",
"u3a-09",
"u3a-10",
"u3a-11"
],
"qs": [
{
"q": "Which idea is Lamarck's?",
"o": [
"Body parts change by use and disuse, and the changes are inherited",
"More offspring are born than survive",
"Small populations evolve by chance",
"Breeders choose traits"
],
"a": 0,
"ex": "Acquired traits.",
"s": "u3a-06"
},
{
"q": "Flies had wings clipped for 45 generations; the next generation had normal wings. This argues against",
"o": [
"survival of the fittest",
"natural selection",
"variation",
"inheritance of acquired characteristics"
],
"a": 3,
"ex": "Clipped wings are not inherited.",
"s": "u3a-09"
},
{
"q": "Lamarck's major idea was that",
"o": [
"artificial selection drives evolution",
"small populations evolve slower",
"body structures change with the organism's actions",
"survival of the fittest causes change"
],
"a": 2,
"ex": "Use and disuse.",
"s": "u3a-07"
}
]
},
{
"unit": "u3",
"id": "drift",
"title": "Allele Frequency & Genetic Drift",
"blurb": "Evolving populations, drift, small populations",
"slides": [
"u3d-02",
"u3d-03",
"u3d-04",
"u3d-05",
"u3d-06",
"u3d-07",
"u3d-08",
"u3d-09",
"u3d-10",
"u3d-11",
"u3d-12",
"u3f-02",
"u3f-03",
"u3f-04",
"u3f-05"
],
"qs": [
{
"q": "The allele for dark fur in mice rises from 15% to 35%. The population is",
"o": [
"not evolving",
"shrinking",
"growing",
"evolving"
],
"a": 3,
"ex": "Allele frequency change = evolution.",
"s": "u3d-02"
},
{
"q": "In genetic drift, allele frequencies change because of",
"o": [
"artificial selection",
"natural selection",
"equilibrium",
"random chance"
],
"a": 3,
"ex": "Chance.",
"s": "u3f-02"
},
{
"q": "Genetic drift happens fastest in populations that are",
"o": [
"small",
"not changing",
"new species",
"very large"
],
"a": 0,
"ex": "Small = chance matters more.",
"s": "u3f-03"
},
{
"q": "A fox population's red-fur allele goes from 20% to 30%. The population is",
"o": [
"shrinking",
"evolving",
"growing",
"not evolving"
],
"a": 1,
"ex": "Allele frequencies changed.",
"s": "u3d-02"
}
]
},
{
"unit": "u3",
"id": "speciation",
"title": "Speciation & Isolation",
"blurb": "Reproductive barriers, sympatric vs. allopatric",
"slides": [
"u3f-07",
"u3f-08",
"u3f-09",
"u3f-10",
"u3f-11",
"u3f-12",
"u3f-13",
"u3f-14",
"u3f-15",
"u3f-16",
"u3f-17",
"u3f-18",
"u3f-19",
"u3f-20",
"u3f-21",
"u3f-22"
],
"qs": [
{
"q": "Two frog species could interbreed, but one mates in March and the other in May. This is",
"o": [
"temporal isolation",
"mechanical isolation",
"behavioral isolation",
"habitat isolation"
],
"a": 0,
"ex": "Timing.",
"s": "u3f-15"
},
{
"q": "Related birds each have a courtship dance that must be done correctly. This barrier is",
"o": [
"temporal, prezygotic",
"mechanical, postzygotic",
"gametic, postzygotic",
"behavioral, prezygotic"
],
"a": 3,
"ex": "Behavior, before fertilization.",
"s": "u3f-15"
},
{
"q": "In sympatric speciation, new species form",
"o": [
"in one year",
"in different areas",
"only after mass extinction",
"in the same area"
],
"a": 3,
"ex": "Sym = same.",
"s": "u3f-12"
},
{
"q": "Geographic isolation increases differences between two populations because it",
"o": [
"prevents interbreeding between them",
"causes temporal isolation",
"prevents interbreeding within one",
"changes courtship"
],
"a": 0,
"ex": "No gene flow.",
"s": "u3f-08"
},
{
"q": "Members of a species",
"o": [
"have identical genes",
"are temporally isolated",
"mate and produce fertile offspring",
"are geographically isolated"
],
"a": 2,
"ex": "Species definition.",
"s": "u3f-07"
}
]
},
{
"unit": "u3",
"id": "evidence",
"title": "Evidence of Evolution",
"blurb": "Homologous and vestigial structures, fossils, DNA, embryos",
"slides": [
"u3c-03",
"u3c-04",
"u3c-05",
"u3c-06",
"u3c-07",
"u3c-08",
"u3c-09",
"u3c-10",
"u3c-11",
"u3c-12",
"u3b-03",
"u3b-05",
"u3b-06"
],
"qs": [
{
"q": "Use Figure 9. A whale's pelvis and femur are",
"o": [
"acquired traits",
"natural variation",
"vestigial structures",
"fossils"
],
"a": 2,
"ex": "Reduced, no walking use.",
"s": "u3c-07",
"fig": "fig7"
},
{
"q": "A human arm and a bat wing have the same bones in the same order. They are",
"o": [
"analogous",
"acquired",
"vestigial",
"homologous"
],
"a": 3,
"ex": "Same structure, common ancestor.",
"s": "u3c-05"
},
{
"q": "Similar DNA sequences in two species are evidence of",
"o": [
"acquired traits",
"binomial nomenclature",
"common ancestry",
"different anatomy"
],
"a": 2,
"ex": "Shared ancestry.",
"s": "u3b-05"
},
{
"q": "Fossils show relatedness by",
"o": [
"dating mass extinctions",
"showing gradual changes in traits",
"showing co-evolution",
"showing similar features far apart"
],
"a": 1,
"ex": "Transitional forms.",
"s": "u3c-03"
},
{
"q": "Similar embryo development in related organisms produces",
"o": [
"Hox genes",
"analogous structures",
"homologous structures",
"intermediate fossils"
],
"a": 2,
"ex": "Same origin.",
"s": "u3c-09"
}
]
},
{
"unit": "u4",
"id": "trophic",
"title": "Producers, Consumers & Food Webs",
"blurb": "Autotrophs, heterotrophs, trophic levels, energy arrows",
"slides": [
"en-29",
"en-30",
"en-31",
"en-32",
"en-33",
"en-34",
"en-35"
],
"qs": [
{
"q": "An organism that makes its own food is a(n)",
"o": [
"heterotroph",
"autotroph",
"consumer",
"detritivore"
],
"a": 1,
"ex": "Auto = self.",
"s": "en-29"
},
{
"q": "A cow's plant diet makes it a",
"o": [
"decomposer",
"primary consumer",
"secondary consumer",
"producer"
],
"a": 1,
"ex": "Eats producers.",
"s": "en-31"
},
{
"q": "In a food web, arrows show",
"o": [
"organism size",
"the flow of energy",
"the flow of water",
"the predator"
],
"a": 1,
"ex": "Eaten → eater.",
"s": "en-33",
"fig": "fig8"
},
{
"q": "Use Figure 10. Leopard seals are",
"o": [
"carnivores",
"herbivores",
"producers",
"omnivores"
],
"a": 0,
"ex": "Eat fish and penguins.",
"s": "en-34",
"fig": "fig10"
},
{
"q": "Use Figure 10. The highest trophic level is the",
"o": [
"algae",
"killer whales",
"krill",
"crabeater seals"
],
"a": 1,
"ex": "Nothing eats them.",
"s": "en-34",
"fig": "fig10"
},
{
"q": "Use Figure 10. Krill are",
"o": [
"producers",
"primary consumers",
"secondary consumers",
"decomposers"
],
"a": 1,
"ex": "Eat algae.",
"s": "en-34",
"fig": "fig10"
},
{
"q": "Use Figure 10. Fish eat krill. Fish are",
"o": [
"primary consumers",
"tertiary consumers",
"secondary consumers",
"producers"
],
"a": 2,
"ex": "Second level of consumer.",
"s": "en-34",
"fig": "fig10"
}
]
},
{
"unit": "u4",
"id": "pyramids",
"title": "Energy Pyramids & the 10% Rule",
"blurb": "Pyramids of energy, numbers and biomass",
"slides": [
"en-36",
"en-37",
"en-38",
"en-39",
"en-40",
"en-41"
],
"qs": [
{
"q": "About what percent of producer energy reaches a secondary consumer?",
"o": [
"1%",
"0.1%",
"10%",
"90%"
],
"a": 0,
"ex": "10% of 10%.",
"s": "en-38"
},
{
"q": "A pyramid showing how many individuals are at each level is a pyramid of",
"o": [
"biomass",
"numbers",
"energy",
"succession"
],
"a": 1,
"ex": "Numbers.",
"s": "en-36"
},
{
"q": "On land, total biomass is greatest at the",
"o": [
"secondary consumers",
"herbivores",
"tertiary consumers",
"producers"
],
"a": 3,
"ex": "Base of the pyramid.",
"s": "en-36"
},
{
"q": "Phytoplankton capture 250,000 kcal. How much reaches the fish (eating krill)?",
"o": [
"250 kcal",
"2,500 kcal",
"25,000 kcal",
"25 kcal"
],
"a": 1,
"ex": "250,000 → 25,000 → 2,500.",
"s": "en-38",
"fig": "sg5"
},
{
"q": "Chemical energy stored in food is",
"o": [
"kinetic energy",
"mechanical energy",
"potential energy",
"fusion energy"
],
"a": 2,
"ex": "Stored = potential.",
"s": "en-36"
}
]
},
{
"unit": "u4",
"id": "levels",
"title": "Ecology & Levels of Organization",
"blurb": "Population, community, ecosystem, biotic/abiotic",
"slides": [
"en-20",
"en-21",
"en-22",
"en-25",
"en-26",
"en-27",
"en-28"
],
"qs": [
{
"q": "Which is an ecosystem?",
"o": [
"all organisms in a rain forest interacting with soil, water and climate",
"the plants, animals and fungi of a meadow",
"one deer and its food",
"all brook trout in a river"
],
"a": 0,
"ex": "Living + nonliving.",
"s": "en-25"
},
{
"q": "The study of interactions of organisms with each other and their environment is",
"o": [
"ecology",
"biology",
"economy",
"health"
],
"a": 0,
"ex": "Ecology.",
"s": "en-20"
},
{
"q": "A population is",
"o": [
"many species in one area",
"living and nonliving things",
"organisms of the same species in the same area",
"always uniform in density"
],
"a": 2,
"ex": "Same species, same place.",
"s": "en-21"
},
{
"q": "Which are biotic factors that shape communities?",
"o": [
"temperature and water",
"predation and competition",
"rain and wind",
"nutrients and seasons"
],
"a": 1,
"ex": "Biotic = living.",
"s": "en-22"
}
]
},
{
"unit": "u4",
"id": "cycles",
"title": "Nutrient Cycles",
"blurb": "Water, carbon, nitrogen and phosphorus cycles",
"slides": [
"nc-01",
"nc-02",
"nc-03",
"nc-04",
"nc-05",
"nc-06",
"nc-07",
"nc-08",
"nc-09",
"nc-10",
"nc-11",
"nc-12",
"nc-13"
],
"qs": [
{
"q": "How do matter and energy move through ecosystems?",
"o": [
"Matter cycles; energy flows one way and leaves as heat",
"Matter is used; energy is not",
"Energy cycles; matter does not",
"Energy becomes matter"
],
"a": 0,
"ex": "Cycle vs. flow.",
"s": "nc-02"
},
{
"q": "Which cycle has no atmospheric step?",
"o": [
"water",
"phosphorus",
"carbon",
"nitrogen"
],
"a": 1,
"ex": "Phosphorus: rocks, soil, water.",
"s": "nc-12"
},
{
"q": "Plants take in nitrogen as",
"o": [
"amino acids",
"nitrous oxide",
"N₂ gas",
"ammonia and nitrates"
],
"a": 3,
"ex": "Fixed nitrogen.",
"s": "nc-09"
},
{
"q": "When an organism dies, its nitrogen is",
"o": [
"sent straight to the air",
"turned into phosphorus",
"released by decomposers",
"never reused"
],
"a": 2,
"ex": "Decomposition.",
"s": "nc-10"
},
{
"q": "Which water-cycle matches are correct? I. evaporation: liquid → gas  II. precipitation: solid → gas  III. transpiration: water vapor off leaves  IV. condensation: gas → liquid",
"o": [
"I and II",
"I and III",
"I, III and IV",
"all four"
],
"a": 2,
"ex": "Precipitation = water falling.",
"s": "nc-05"
}
]
},
{
"unit": "u4",
"id": "greenhouse",
"title": "Greenhouse Effect",
"blurb": "Greenhouse gases and human effects on the carbon cycle",
"slides": [
"nc-14",
"nc-15",
"nc-16",
"nc-17",
"nc-18",
"nc-19",
"nc-20",
"nc-21",
"nc-22"
],
"qs": [
{
"q": "Which is NOT a greenhouse gas?",
"o": [
"carbon dioxide",
"methane",
"N₂",
"water vapor"
],
"a": 2,
"ex": "N₂ doesn't trap heat.",
"s": "nc-14"
},
{
"q": "The greenhouse effect is when gases",
"o": [
"change with elevation",
"reflect all sunlight",
"let sunlight in and trap the heat it becomes",
"come from animals' body heat"
],
"a": 2,
"ex": "Like greenhouse glass.",
"s": "nc-14"
},
{
"q": "Humans add carbon to the air by",
"o": [
"burning fossil fuels",
"clearing forests",
"destroying plants that absorb CO₂",
"all of these"
],
"a": 3,
"ex": "All.",
"s": "nc-16"
},
{
"q": "The greenhouse effect is natural and is also strengthened by human activity.",
"o": [
"True",
"False"
],
"a": 0,
"ex": "Both.",
"s": "nc-18"
},
{
"q": "Which is NOT a greenhouse gas?",
"o": [
"nitrous oxide",
"phosphorus",
"water vapor",
"carbon dioxide"
],
"a": 1,
"ex": "Phosphorus isn't even a gas here.",
"s": "nc-14"
}
]
},
{
"unit": "u4",
"id": "interactions",
"title": "Niche & Symbiosis",
"blurb": "Niche, competition, predation, mutualism, commensalism, parasitism",
"slides": [
"p2a-02",
"p2a-03",
"p2a-04",
"p2a-05",
"p2a-06",
"p2a-07",
"p2a-08",
"p2b-21"
],
"qs": [
{
"q": "An owl and a hawk both eat mice. Their relationship is",
"o": [
"mutualism",
"competition",
"predation",
"parasitism"
],
"a": 1,
"ex": "Same resource.",
"s": "p2a-05"
},
{
"q": "Barnacles ride on a whale without helping or harming it. This is",
"o": [
"competition",
"parasitism",
"mutualism",
"commensalism"
],
"a": 3,
"ex": "+/0.",
"s": "p2a-06"
},
{
"q": "Bacteria that cause tooth decay have what relationship with humans?",
"o": [
"competitive",
"mutualistic",
"parasitic",
"predatory"
],
"a": 2,
"ex": "They benefit, we are harmed.",
"s": "p2a-06"
},
{
"q": "A tick feeding on a dog's blood is",
"o": [
"mutualism",
"competition",
"commensalism",
"parasitism"
],
"a": 3,
"ex": "+/−.",
"s": "p2a-06"
},
{
"q": "An organism's niche includes",
"o": [
"what it eats",
"where it eats",
"when it eats",
"all of these"
],
"a": 3,
"ex": "Its whole role.",
"s": "p2a-03"
}
]
},
{
"unit": "u4",
"id": "succession",
"title": "Succession",
"blurb": "Primary vs. secondary succession, pioneer species",
"slides": [
"p2a-09",
"p2a-10",
"p2a-11",
"p2a-12",
"p2a-13"
],
"qs": [
{
"q": "Which succession follows a forest fire?",
"o": [
"tertiary",
"secondary",
"primary",
"climax"
],
"a": 1,
"ex": "Soil remains.",
"s": "p2a-12"
},
{
"q": "Lichens and mosses on bare rock after a lava flow are",
"o": [
"predators",
"a climax community",
"pioneer species in primary succession",
"pioneer species in secondary succession"
],
"a": 2,
"ex": "Bare rock = primary.",
"s": "p2a-10"
},
{
"q": "The change over time in Figure 11 is",
"o": [
"symbiosis",
"biodiversity",
"succession",
"stability"
],
"a": 2,
"ex": "Pond → forest.",
"s": "p2a-10",
"fig": "fig12"
}
]
},
{
"unit": "u4",
"id": "climate",
"title": "Climate & Aquatic Ecosystems",
"blurb": "Climate factors, climate zones, photic zone, estuaries",
"slides": [
"p2c-02",
"p2c-03",
"p2c-04",
"p2c-05",
"p2c-06",
"p2c-07",
"p2c-08",
"p2c-09",
"p2c-10",
"p2c-11"
],
"qs": [
{
"q": "Which does NOT affect climate?",
"o": [
"winds and ocean currents",
"shape and elevation of land",
"latitude",
"longitude"
],
"a": 3,
"ex": "Longitude doesn't.",
"s": "p2c-03"
},
{
"q": "Which climate zone has a moderate angle of sunlight and goes from hot to cold in a year?",
"o": [
"tropical",
"polar",
"arctic",
"temperate"
],
"a": 3,
"ex": "Temperate.",
"s": "p2c-04"
},
{
"q": "The sunlit ocean layer where photosynthesis happens is the",
"o": [
"aphotic zone",
"intertidal zone",
"benthic zone",
"photic zone"
],
"a": 3,
"ex": "Photic, 0–200 m.",
"s": "p2c-07"
},
{
"q": "Where does river water mix with ocean salt water?",
"o": [
"the photic zone",
"the open ocean",
"an estuary",
"a freshwater wetland"
],
"a": 2,
"ex": "Estuary.",
"s": "p2c-10"
}
]
},
{
"unit": "u4",
"id": "popgrowth",
"title": "Population Growth & Carrying Capacity",
"blurb": "Exponential vs. logistic growth, K, dispersion",
"slides": [
"p2b-04",
"p2b-12",
"p2b-13",
"p2b-14",
"p2b-15",
"p2b-16",
"p2b-17",
"p2b-18"
],
"qs": [
{
"q": "Carrying capacity is",
"o": [
"set by dispersion data",
"stress from limited resources",
"the largest population an environment can support",
"never reached in the ocean"
],
"a": 2,
"ex": "K.",
"s": "p2b-14"
},
{
"q": "Trees growing only along a river's banks show which dispersion?",
"o": [
"a mix of all three",
"uniform",
"clumped",
"random"
],
"a": 2,
"ex": "Grouped near water.",
"s": "p2b-04",
"fig": "fig13"
},
{
"q": "A population that grows faster and faster with no limit shows",
"o": [
"logistic growth",
"zero growth",
"carrying capacity",
"exponential growth"
],
"a": 3,
"ex": "J-curve.",
"s": "p2b-12",
"fig": "fig16"
},
{
"q": "A deer population rises above K. What happens next?",
"o": [
"births increase",
"keeps growing exponentially",
"K rises to match",
"deaths exceed births until it falls near K"
],
"a": 3,
"ex": "Overshoot, then decline.",
"s": "p2b-16"
},
{
"q": "In Figure 12, what is the carrying capacity?",
"o": [
"not enough information",
"2,000",
"0",
"1,800"
],
"a": 1,
"ex": "Where the curve levels off.",
"s": "p2b-14",
"fig": "fig9"
},
{
"q": "In Figure 13, which period shows the fastest growth?",
"o": [
"Y–Z",
"W–X",
"X–Y",
"W–Y"
],
"a": 2,
"ex": "Steepest part.",
"s": "p2b-13",
"fig": "fig11"
},
{
"q": "In Figure 14, which point best shows the carrying capacity?",
"o": [
"A",
"C",
"D",
"E"
],
"a": 3,
"ex": "Level part of the curve.",
"s": "p2b-14",
"fig": "fig15"
},
{
"q": "Figure 15 shows bacteria growth. What type of curve?",
"o": [
"substantial",
"linear",
"exponential",
"logistic"
],
"a": 2,
"ex": "J-shaped.",
"s": "p2b-12",
"fig": "fig16"
},
{
"q": "Use Figure 16. The deer population's carrying capacity is about",
"o": [
"500",
"250",
"400",
"40"
],
"a": 0,
"ex": "Levels off near 500.",
"s": "p2b-14",
"fig": "sg6"
}
]
},
{
"unit": "u4",
"id": "limiting",
"title": "Limiting Factors",
"blurb": "Density-dependent vs. density-independent",
"slides": [
"p2b-19",
"p2b-20",
"p2b-21"
],
"qs": [
{
"q": "Which is a density-dependent limiting factor?",
"o": [
"a flood",
"competition for food",
"a drought",
"an earthquake"
],
"a": 1,
"ex": "Worse when crowded.",
"s": "p2b-20"
},
{
"q": "Which helps regulate populations in a density-dependent way?",
"o": [
"weather disasters",
"earthquakes",
"competition for nutrients",
"decomposers removing waste"
],
"a": 2,
"ex": "Competition.",
"s": "p2b-20"
},
{
"q": "A hurricane is a",
"o": [
"density-dependent factor",
"density-independent factor"
],
"a": 1,
"ex": "Affects any population size.",
"s": "p2b-20"
}
]
},
{
"unit": "u4",
"id": "popmath",
"title": "Population Calculations",
"blurb": "Density, population change, future and past population",
"slides": [
"p2b-02",
"p2b-03",
"p2b-04",
"p2b-05",
"p2b-06",
"p2b-07",
"p2b-08",
"p2b-09",
"p2b-10",
"p2b-11",
"p2b-28"
],
"qs": [
{
"q": "186 owls live in 62 square miles. Population density?",
"o": [
"124 owls per sq mi",
"0.33 owls per sq mi",
"3 owls per sq mi",
"248 owls per sq mi"
],
"a": 2,
"ex": "186 ÷ 62 = 3.",
"s": "p2b-05"
},
{
"q": "A population grows when",
"o": [
"immigration > emigration and births = deaths",
"emigration > immigration",
"predators are many",
"deaths > births"
],
"a": 0,
"ex": "More in than out.",
"s": "p2b-08"
},
{
"q": "There are more adult lizards than before. Best explanation?",
"o": [
"lower birth rate",
"higher death rate",
"more immigration",
"more emigration"
],
"a": 2,
"ex": "More moved in.",
"s": "p2b-08"
},
{
"q": "A population grows when",
"o": [
"death rate > birth rate",
"predators are abundant",
"immigration > emigration",
"all of these"
],
"a": 2,
"ex": "Gains > losses.",
"s": "p2b-10"
},
{
"q": "Click each number and type the answer (numbers only; use − for a loss).",
"img": "diagrams/popcalc.svg",
"kind": "number",
"unit": "",
"blanks": [
{
"x": 88,
"y": 23.9,
"ans": [
4.4
],
"show": "4.4 per km²"
},
{
"x": 88,
"y": 40.0,
"ans": [
17
],
"show": "+17"
},
{
"x": 88,
"y": 56.1,
"ans": [
902
],
"show": "902"
},
{
"x": 88,
"y": 72.2,
"ans": [
732
],
"show": "732"
},
{
"x": 88,
"y": 88.3,
"ans": [
300
],
"show": "300"
}
],
"ex": "330 ÷ 75 = 4.4 · (60+12) − (25+30) = 17 · 800 + 6×17 = 902 · 800 − 4×17 = 732 · (3+4) − (6+9) = −8 → 420 − 120 = 300",
"s": "p2b-09",
"type": "label"
},
{
"q": "500 blackbirds: each day 10 leave, 3 move in, 2 are born, 5 die. How many after 10 days?",
"o": [
"400",
"600",
"490",
"350"
],
"a": 0,
"ex": "(2+3) − (5+10) = −10/day → 500 − 100 = 400.",
"s": "p2b-11"
},
{
"q": "500 clownfish: each year 7 born, 2 die, 15 move in, 3 leave. Population 5 years ago?",
"o": [
"415",
"585",
"483",
"517"
],
"a": 0,
"ex": "+17/year → 500 − 85 = 415.",
"s": "p2b-11"
}
]
},
{
"unit": "u4",
"id": "human",
"title": "Human Population",
"blurb": "Agricultural revolution, demographic transition, age structure",
"slides": [
"p2b-22",
"p2b-24",
"p2b-25",
"p2b-26",
"p2b-27"
],
"qs": [
{
"q": "The agricultural revolution let the human population grow because it",
"o": [
"let people move more",
"created jobs",
"gave more free time",
"made food supplies larger and more stable"
],
"a": 3,
"ex": "More food.",
"s": "p2b-22"
},
{
"q": "In stage 2 of the demographic transition,",
"o": [
"death rates fall but birth rates stay high",
"both rates high",
"both rates low",
"birth rates fall below death rates"
],
"a": 0,
"ex": "Fast growth.",
"s": "p2b-25"
},
{
"q": "An age-structure diagram with a narrow base and wide middle shows a population that",
"o": [
"may shrink in the future",
"is growing rapidly",
"has a very high birth rate",
"is in stage 1"
],
"a": 0,
"ex": "Few young.",
"s": "p2b-27"
},
{
"q": "Which population in Figure 17 is decreasing?",
"o": [
"II and III",
"III",
"II",
"I"
],
"a": 1,
"ex": "Narrow base.",
"s": "p2b-27",
"fig": "fig14"
}
]
}
];
