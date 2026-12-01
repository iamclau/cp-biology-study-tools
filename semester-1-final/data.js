const UNITS = [{"id": "u1", "title": "Unit 1 \u2013 Nature of Science", "c": "#c62828", "d": "#8e1c1c", "l": "#fdecec"}, {"id": "u2", "title": "Unit 2 \u2013 Classification", "c": "#6a3fb5", "d": "#4b2c82", "l": "#f0eafa"}, {"id": "u3", "title": "Unit 3 \u2013 Evolution", "c": "#1f6fb8", "d": "#174f86", "l": "#e5f0fa"}, {"id": "u4", "title": "Unit 4 \u2013 Ecology", "c": "#d9731a", "d": "#9c520f", "l": "#fdf0e3"}];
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
"id": "graphing",
"title": "Graphing Data",
"blurb": "Line vs. bar graphs; which variable goes on which axis",
"slides": [
"u1c-10",
"u1c-11",
"u1c-12",
"u1c-14",
"u1c-16",
"u1b-17",
"u1b-18",
"u1b-19"
],
"qs": [
{
"q": "A student records plant height every day for two weeks. Which graph is best?",
"o": [
"pie chart",
"pictograph",
"line graph",
"bar graph"
],
"a": 2,
"ex": "Change over time → line graph.",
"s": "u1c-12"
},
{
"q": "The independent variable goes on the:",
"o": [
"key",
"x-axis",
"y-axis",
"title"
],
"a": 1,
"ex": "x-axis = independent. y-axis = dependent.",
"s": "u1c-11"
},
{
"q": "Comparing the number of students who chose each flavor of ice cream is best shown with a:",
"o": [
"no graph",
"line graph",
"scatter plot",
"bar graph"
],
"a": 3,
"ex": "Separate categories → bar graph.",
"s": "u1c-12"
},
{
"q": "On a graph of caffeine concentration vs. pulsation rate, the dependent variable is:",
"o": [
"the title",
"pulsation rate",
"time of day",
"caffeine concentration"
],
"a": 1,
"ex": "Pulsation rate is measured → dependent (y-axis).",
"s": "u1b-19"
},
{
"q": "A bar graph shows sodium in nine sports drinks. Why is a bar graph used?",
"o": [
"It shows a trend over time",
"It shows parts of a whole",
"It compares separate categories",
"It shows a continuous change"
],
"a": 2,
"ex": "Separate drinks = categories → bar graph.",
"s": "u1c-12"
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
"7,500 cm",
"75 cm",
"75,000 cm",
"750 cm"
],
"a": 2,
"ex": "0.75 × 100,000 = 75,000 cm.",
"s": "u1a-07"
},
{
"q": "Convert 2,500 mg to grams.",
"o": [
"2.5 g",
"25 g",
"0.25 g",
"2,500,000 g"
],
"a": 0,
"ex": "÷ 1,000.",
"s": "u1a-07"
},
{
"q": "Convert 645 cm to km.",
"o": [
"0.00645",
"0.000645",
"645,000",
"6,450"
],
"a": 0,
"ex": "÷ 100,000.",
"s": "u1a-07"
},
{
"q": "Convert 1,600 mm to feet (1 m = 3.28 ft).",
"o": [
"768",
"5.25",
"525",
"1,600"
],
"a": 1,
"ex": "1.6 m × 3.28 = 5.25 ft.",
"s": "u1a-08"
},
{
"q": "What value is the arrow pointing to?",
"o": [
"23.50 mm",
"23.5 mm",
"23.0 mm",
"38 mm"
],
"a": 1,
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
"id": "sci-notation",
"title": "Scientific Notation",
"blurb": "Writing large and small numbers in scientific notation and back",
"slides": [
"u1a-17",
"u1a-18",
"u1b-03"
],
"qs": [
{
"q": "Which number is written in correct scientific notation?",
"o": [
"45 × 10³",
"4.5 × 10⁴",
"45,000 × 10⁰",
"0.45 × 10⁵"
],
"a": 1,
"ex": "The first number must be between 1 and 10.",
"s": "u1a-17"
},
{
"q": "Write 0.0000725 in scientific notation.",
"o": [
"7.25 × 10⁵",
"7.25 × 10⁻⁵",
"72.5 × 10⁻⁶",
"0.725 × 10⁻⁴"
],
"a": 1,
"ex": "Decimal moves 5 places right → 10⁻⁵.",
"s": "u1a-17"
},
{
"q": "Write 6.4 × 10⁵ in standard form.",
"o": [
"6,400,000",
"640,000",
"0.000064",
"64,000"
],
"a": 1,
"ex": "Move the decimal 5 places right → 640,000.",
"s": "u1a-17"
},
{
"q": "Convert 450,000 to scientific notation.",
"o": [
"45 × 10⁴",
"4.5 × 10⁵",
"4.5 × 10⁻⁵",
"450 × 10³"
],
"a": 1,
"ex": "Decimal moves 5 places left → 10⁵.",
"s": "u1a-18"
},
{
"q": "7.6 × 10⁻⁴ written in standard form is:",
"o": [
"7,600",
"0.0076",
"0.00076",
"76,000"
],
"a": 2,
"ex": "Negative exponent → small number. 0.00076.",
"s": "u1a-17"
}
]
},
{
"unit": "u1",
"id": "data-analysis",
"title": "Mean, Median, Mode & Range",
"blurb": "Calculating and reading data from tables",
"slides": [
"u1a-11",
"u1a-12",
"u1a-13",
"u1a-15",
"u1a-14",
"u1a-16",
"u1b-02"
],
"qs": [
{
"q": "What is the mode of 4, 6, 6, 6, 7, 9?",
"o": [
"4",
"6",
"7",
"9"
],
"a": 1,
"ex": "Mode = most common number.",
"s": "u1a-13"
},
{
"q": "What is the range of 3, 5, 8, 12, 12?",
"o": [
"7",
"8",
"9",
"12"
],
"a": 2,
"ex": "Range = highest − lowest. 12 − 3 = 9.",
"s": "u1a-15"
},
{
"q": "What is the mean of 4, 6, 7, 7, 8, 10?",
"o": [
"6",
"7",
"7.5",
"8"
],
"a": 1,
"ex": "42 ÷ 6 = 7.",
"s": "u1a-11"
},
{
"q": "What is the median of 4, 6, 7, 7, 8, 10?",
"o": [
"6",
"6.5",
"7",
"7.5"
],
"a": 2,
"ex": "Middle two numbers are 7 and 7 → 7.",
"s": "u1a-12"
},
{
"q": "What is the median of 9, 3, 1, 8, 3, 6?",
"o": [
"3",
"4.5",
"5",
"6"
],
"a": 1,
"ex": "Order: 1, 3, 3, 6, 8, 9. Middle two: (3 + 6) ÷ 2 = 4.5.",
"s": "u1a-12"
},
{
"q": "True or false: the median is the average of a set of numbers.",
"o": [
"True",
"False"
],
"a": 1,
"ex": "Mean = average. Median = middle value.",
"s": "u1a-12"
}
]
},
{
"unit": "u1",
"id": "accuracy",
"title": "Accuracy vs. Precision",
"blurb": "How close to the true value vs. how close to each other",
"slides": [
"u1c-06",
"u1c-07",
"u1c-09"
],
"qs": [
{
"q": "Precision describes:",
"o": [
"how close a measurement is to the accepted value",
"whether a measurement uses metric units",
"how close repeated measurements are to one another",
"whether data support a hypothesis"
],
"a": 2,
"ex": "Precision = close to each other. Accuracy = close to the true value.",
"s": "u1c-06"
},
{
"q": "Accuracy describes:",
"o": [
"the tool used",
"how many decimal places it has",
"how close a measurement is to the true value",
"how close measurements are to each other"
],
"a": 2,
"ex": "Accuracy = close to the true / accepted value.",
"s": "u1c-06"
},
{
"q": "A student measures 15.1, 15.2, 15.1, 15.2 g. The accepted value is 19.0 g. The data are:",
"o": [
"accurate, not precise",
"neither",
"accurate and precise",
"precise, not accurate"
],
"a": 3,
"ex": "Close to each other (precise) but far from 19.0 (not accurate).",
"s": "u1c-07"
},
{
"q": "Darts land in a tight group far from the bullseye. This is:",
"o": [
"precise, not accurate",
"accurate, not precise",
"accurate and precise",
"neither"
],
"a": 0,
"ex": "Tight group = precise. Off-center = not accurate.",
"s": "u1c-09"
},
{
"q": "Hits are scattered far apart and away from the center. The data are:",
"o": [
"accurate",
"precise",
"neither accurate nor precise",
"accurate and precise"
],
"a": 2,
"ex": "Not close together and not on target → neither.",
"s": "u1c-09"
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
"beaker",
"watch glass",
"graduated cylinder",
"test tube"
],
"a": 2,
"ex": "Graduated cylinder.",
"s": "u1c-04"
},
{
"q": "What instrument is shown in Figure 1?",
"o": [
"graduated cylinder",
"pipette",
"watch glass",
"test tube"
],
"a": 0,
"ex": "Marked mL scale, tall and narrow.",
"s": "u1c-04",
"fig": "fig1"
},
{
"q": "Which tool measures mass?",
"o": [
"balance",
"graduated cylinder",
"beaker",
"ruler"
],
"a": 0,
"ex": "Balance.",
"s": "u1c-03"
},
{
"q": "Liquid volume is read at the",
"o": [
"top of the meniscus",
"side of the glass",
"rim of the cylinder",
"bottom of the meniscus"
],
"a": 3,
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
"reproduce",
"respond to the environment",
"move from place to place",
"made of cells"
],
"a": 2,
"ex": "Plants are alive but don't move around.",
"s": "u2-02"
},
{
"q": "Which is NOT shared by all living things?",
"o": [
"growth and development",
"reproduction",
"response to the environment",
"ability to move"
],
"a": 3,
"ex": "Movement is not required.",
"s": "u2-02"
},
{
"q": "Figure 5 shows which characteristic of living things?",
"o": [
"grow and develop",
"made of cells",
"obtain energy",
"reproduce"
],
"a": 0,
"ex": "Seed → adult plant.",
"s": "u2-03",
"fig": "fig5"
},
{
"q": "Members of the same species can",
"o": [
"have identical genes",
"never interbreed",
"mate and produce fertile offspring",
"only live on different islands"
],
"a": 2,
"ex": "Species definition.",
"s": "u2-20"
}
]
},
{
"unit": "u2",
"id": "cells",
"title": "Cell Types & Getting Food",
"blurb": "Prokaryotic vs. eukaryotic; autotroph vs. heterotroph",
"slides": [
"u2-11",
"u2-13",
"u2-17"
],
"qs": [
{
"q": "Prokaryotic cells:",
"o": [
"have a nucleus and membrane-bound organelles",
"are only found in animals",
"are always multicellular",
"have no nucleus and no membrane-bound organelles"
],
"a": 3,
"ex": "Prokaryote = no nucleus (Bacteria, Archaea).",
"s": "u2-13"
},
{
"q": "A mushroom absorbs nutrients from a decaying log. The mushroom is:",
"o": [
"a heterotroph",
"a producer",
"a prokaryote",
"an autotroph"
],
"a": 0,
"ex": "Heterotroph = gets food from other organisms.",
"s": "u2-17"
},
{
"q": "An organism that makes its own food is:",
"o": [
"an autotroph",
"a heterotroph",
"a parasite",
"a decomposer"
],
"a": 0,
"ex": "Autotroph = makes its own food.",
"s": "u2-18"
},
{
"q": "A heterotroph is an organism that:",
"o": [
"cannot make peptidoglycan",
"can make its own food",
"can make peptidoglycan",
"cannot make its own food"
],
"a": 3,
"ex": "Heterotroph = must eat other organisms.",
"s": "u2-17"
},
{
"q": "True or false: protists are eukaryotes.",
"o": [
"True",
"False"
],
"a": 0,
"ex": "Protists have a nucleus → eukaryotes.",
"s": "u2-16"
}
]
},
{
"unit": "u2",
"id": "history",
"title": "History of Classification",
"blurb": "Aristotle, John Ray and Linnaeus; why we classify",
"slides": [
"u2-04",
"u2-21",
"u2-22",
"u2-25",
"u2-26",
"u2-27",
"u2-28"
],
"qs": [
{
"q": "Who first divided organisms into plants and animals and then grouped them by habitat?",
"o": [
"Linnaeus",
"Ray",
"Aristotle",
"Darwin"
],
"a": 2,
"ex": "Aristotle: plants/animals, then land, sea, air.",
"s": "u2-25"
},
{
"q": "Linnaeus is known for:",
"o": [
"grouping organisms by habitat",
"discovering cells",
"binomial nomenclature (two-word names)",
"the theory of evolution"
],
"a": 2,
"ex": "Linnaeus = binomial nomenclature, father of taxonomy.",
"s": "u2-27"
},
{
"q": "Why are scientific names written in Latin?",
"o": [
"It is shorter",
"Only scientists in Italy name organisms",
"Latin is universal and unchanging",
"It is the newest language"
],
"a": 2,
"ex": "Latin doesn't change, and scientists everywhere use it.",
"s": "u2-24"
},
{
"q": "Classification is also known as:",
"o": [
"ecology",
"genetics",
"anatomy",
"taxonomy"
],
"a": 3,
"ex": "Taxonomy = classifying and naming organisms.",
"s": "u2-21"
},
{
"q": "Taxonomy is:",
"o": [
"the scientific study of how living things are classified",
"how geologists classify rocks",
"watching an organism's behavior",
"the name of Aristotle's system"
],
"a": 0,
"ex": "Taxonomy = classifying living things.",
"s": "u2-21"
},
{
"q": "Early classification systems were based mainly on:",
"o": [
"visible similarities and differences",
"RNA similarities",
"extinct organisms",
"DNA similarities"
],
"a": 0,
"ex": "Before DNA, scientists used what they could see.",
"s": "u2-25"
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
"species, genus, family, order, class, phylum, kingdom",
"genus, species, kingdom, phylum, class, order, family",
"kingdom, phylum, class, order, family, genus, species"
],
"a": 3,
"ex": "King Phillip Came Over For Good Spaghetti.",
"s": "u2-08"
},
{
"q": "A genus is made up of several closely related",
"o": [
"families",
"orders",
"phyla",
"species"
],
"a": 3,
"ex": "Genus → species.",
"s": "u2-09"
},
{
"q": "The two highest taxa in the Linnaean system are",
"o": [
"phylum and kingdom",
"genus and kingdom",
"class and phylum",
"kingdom and order"
],
"a": 0,
"ex": "Kingdom, then phylum.",
"s": "u2-08"
},
{
"q": "Which lists taxa from most specific to most general?",
"o": [
"family, genus, order, phylum, class",
"genus, family, order, class, phylum",
"genus, family, class, order, phylum",
"family, genus, class, order, phylum"
],
"a": 1,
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
"ursus arctos",
"Ursus arctos",
"URSUS arctos",
"Ursus Arctos"
],
"a": 1,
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
"cladistics",
"traditional classification",
"binomial nomenclature",
"the three domains"
],
"a": 2,
"ex": "Linnaeus.",
"s": "u2-05"
},
{
"q": "In binomial nomenclature, which part is capitalized?",
"o": [
"both",
"genus only",
"species only",
"neither"
],
"a": 1,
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
"Prokarya",
"Eukarya",
"Archaea"
],
"a": 1,
"ex": "No domain Prokarya.",
"s": "u2-10"
},
{
"q": "Mostly microscopic, single-celled eukaryotes, many in colonies, some photosynthesize. Kingdom?",
"o": [
"Plantae",
"Protista",
"Eubacteria",
"Fungi"
],
"a": 1,
"ex": "Protists.",
"s": "u2-16"
},
{
"q": "Multicellular heterotrophs with chitin cell walls that absorb food belong to kingdom",
"o": [
"Protista",
"Plantae",
"Animalia",
"Fungi"
],
"a": 3,
"ex": "Fungi.",
"s": "u2-17"
},
{
"q": "All organisms whose cells have a nucleus belong to domain",
"o": [
"Archaea",
"Protista",
"Eukarya",
"Bacteria"
],
"a": 2,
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
"two choices at each step",
"alphabetical order",
"comparing DNA",
"color only"
],
"a": 0,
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
"spectacled bear and red panda",
"brown bear and dog",
"raccoon and giant panda",
"raccoon and red panda"
],
"a": 3,
"ex": "They share the ringed-tail branch.",
"s": "u3e-04",
"fig": "fig4"
},
{
"q": "In Figure 4, which traits does the giant panda have?",
"o": [
"large body only",
"fur only",
"fur, ear structure and large body",
"ringed tail"
],
"a": 2,
"ex": "All marks below its branch.",
"s": "u3e-04",
"fig": "fig4"
},
{
"q": "Use Figure 7. Is the giant panda more closely related to the red panda or the brown bear?",
"o": [
"brown bear",
"red panda",
"neither",
"equally related"
],
"a": 0,
"ex": "Giant panda and brown bear share trait B (large body).",
"s": "u3e-04",
"fig": "sg3"
},
{
"q": "In Figure 7, which animal is the outgroup?",
"o": [
"brown bear",
"giant panda",
"dog",
"raccoon"
],
"a": 2,
"ex": "Branches off first.",
"s": "u3e-04",
"fig": "sg3"
}
]
},
{
"unit": "u3",
"id": "terms",
"title": "Evolution Vocabulary",
"blurb": "Evolution, adaptation, fitness, extinct; macroevolution vs. microevolution",
"slides": [
"u3a-20",
"u3a-27",
"u3c-01",
"u3c-02"
],
"qs": [
{
"q": "Which is an example of macroevolution?",
"o": [
"Over millions of years, land mammals give rise to many new whale species",
"Fur-color allele frequency changes over ten generations",
"Average beak depth in a finch population increases after a drought",
"Mosquitoes become resistant to a pesticide"
],
"a": 0,
"ex": "Macro = long time scale, new species. Micro = small changes in a population.",
"s": "u3c-01"
},
{
"q": "The last Tasmanian tiger died in 1936, and none remain. The species is:",
"o": [
"extinct",
"endangered",
"fossilized",
"vestigial"
],
"a": 0,
"ex": "Extinct = no living members.",
"s": "u3c-01"
},
{
"q": "A cactus has thick, waxy skin that reduces water loss. This is:",
"o": [
"a variation",
"an adaptation",
"a homologous structure",
"a vestigial structure"
],
"a": 1,
"ex": "Adaptation = inherited trait that increases survival.",
"s": "u3a-27"
},
{
"q": "Ants become resistant to a poison over 15 generations. This is:",
"o": [
"macroevolution",
"microevolution"
],
"a": 1,
"ex": "Small change within one population → micro.",
"s": "u3c-02"
},
{
"q": "A feature that helps an organism survive better in its environment is a(n):",
"o": [
"adaptation",
"vestigial structure",
"homologous structure",
"variation"
],
"a": 0,
"ex": "Adaptation.",
"s": "u3a-27"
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
"Breeders choose traits",
"Small populations evolve by chance"
],
"a": 0,
"ex": "Acquired traits.",
"s": "u3a-06"
},
{
"q": "Flies had wings clipped for 45 generations; the next generation had normal wings. This argues against",
"o": [
"survival of the fittest",
"inheritance of acquired characteristics",
"variation",
"natural selection"
],
"a": 1,
"ex": "Clipped wings are not inherited.",
"s": "u3a-09"
},
{
"q": "Lamarck's major idea was that",
"o": [
"small populations evolve slower",
"body structures change with the organism's actions",
"survival of the fittest causes change",
"artificial selection drives evolution"
],
"a": 1,
"ex": "Use and disuse.",
"s": "u3a-07"
},
{
"q": "Lamarck's \"law of use and disuse\" says:",
"o": [
"DNA changes randomly",
"used body parts get stronger; unused parts deteriorate",
"species never change",
"only the fittest survive"
],
"a": 1,
"ex": "Use → stronger. Disuse → deteriorates.",
"s": "u3a-06"
},
{
"q": "A cat's tail is bent in an accident and stays crooked. Which is true?",
"o": [
"Its kittens will inherit the crooked tail",
"Its kittens will not inherit the crooked tail",
"The cat evolved by punctuated equilibrium",
"The cat is now a new species"
],
"a": 1,
"ex": "An injury is acquired — it isn't in the DNA.",
"s": "u3a-11"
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
"feather color",
"wing length"
],
"a": 0,
"ex": "Beaks match food.",
"s": "u3a-16"
},
{
"q": "After seeing finches and tortoises on different islands, Darwin wondered whether",
"o": [
"all tortoises were identical",
"finches and tortoises shared an ancestor",
"all birds were finches",
"species on different islands came from one species"
],
"a": 3,
"ex": "Common ancestry.",
"s": "u3a-14"
},
{
"q": "Darwin noticed that many organisms were well suited to",
"o": [
"swimming to the islands",
"surviving in their environments",
"feeding humans",
"becoming fossils"
],
"a": 1,
"ex": "Adaptation.",
"s": "u3a-14"
},
{
"q": "Use Figure 8. Average beak depth went from 9.4 mm to 9.9 mm after the drought. Percent change?",
"o": [
"about 9.9%",
"about 0.5%",
"about 5.3%",
"about 53%"
],
"a": 2,
"ex": "(9.9 − 9.4) ÷ 9.4 × 100 = 5.3%.",
"s": "u3a-16",
"fig": "sg4"
},
{
"q": "Why did average beak depth increase after the drought?",
"o": [
"All birds survived equally",
"Birds stretched their beaks",
"Birds with deeper beaks cracked hard seeds, survived and passed the trait on",
"Small seeds made beaks grow"
],
"a": 2,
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
"a very large population",
"heritable variation",
"fitness varies",
"more offspring than can survive"
],
"a": 0,
"ex": "Size is not required.",
"s": "u3a-21"
},
{
"q": "Darwin's 'fitness' means an organism's",
"o": [
"strength",
"body size",
"ability to survive and reproduce",
"running speed"
],
"a": 2,
"ex": "Survive + reproduce.",
"s": "u3a-23"
},
{
"q": "Which is part of Darwin's theory?",
"o": [
"Offspring number has nothing to do with fitness",
"Acquired traits cause evolution",
"More offspring are produced than can survive",
"The fittest are always largest"
],
"a": 2,
"ex": "Overproduction.",
"s": "u3a-21"
},
{
"q": "Individuals most likely to survive have",
"o": [
"variations best suited to the environment",
"traits parents acquired",
"traits breeders like",
"the most offspring"
],
"a": 0,
"ex": "Survival of the fittest.",
"s": "u3a-24"
},
{
"q": "The result of natural selection is",
"o": [
"unrelated species in different places",
"natural variation",
"the struggle for existence",
"changes in inherited traits of a population over time"
],
"a": 3,
"ex": "Evolution.",
"s": "u3a-26"
},
{
"q": "A mutation gives some lizards a new skin color. Whether it spreads depends on",
"o": [
"how many phenotypes exist",
"how many other alleles exist",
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
"the best adapted to their environment",
"the ones with fewest offspring",
"passing on acquired traits",
"passing on unfavorable traits"
],
"a": 0,
"ex": "Selection.",
"s": "u3a-24"
}
]
},
{
"unit": "u3",
"id": "selection",
"title": "Types of Selection",
"blurb": "Directional, stabilizing, disruptive; artificial and sexual selection; genetic drift",
"slides": [
"u3d-02",
"u3d-03",
"u3d-04",
"u3d-05",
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
"q": "After a drought, finches with deeper beaks survive because they can crack large, hard seeds. This is:",
"o": [
"disruptive selection",
"genetic drift",
"stabilizing selection",
"directional selection"
],
"a": 3,
"ex": "One extreme favored → directional. The next generation's average beak is deeper.",
"s": "u3d-02"
},
{
"q": "Very small and very large babies have lower survival, so medium birth weights are most common. This is:",
"o": [
"disruptive",
"directional",
"sexual",
"stabilizing"
],
"a": 3,
"ex": "Average favored → stabilizing.",
"s": "u3d-05"
},
{
"q": "On light sand with dark rocks, light and dark mice survive but medium mice are eaten. This is:",
"o": [
"directional",
"artificial",
"stabilizing",
"disruptive"
],
"a": 3,
"ex": "Both extremes favored → disruptive.",
"s": "u3d-08"
},
{
"q": "Farmers breed only the cows that produce the most milk. This is:",
"o": [
"sexual selection",
"genetic drift",
"natural selection",
"artificial selection"
],
"a": 3,
"ex": "Humans choose the traits → artificial selection."
},
{
"q": "A male frigatebird inflates a red throat pouch to attract females. This is:",
"o": [
"sexual selection",
"stabilizing selection",
"artificial selection",
"genetic drift"
],
"a": 0,
"ex": "Traits that attract mates → sexual selection."
},
{
"q": "A disaster suddenly shrinks a population, and the survivors are chosen by luck. This is the:",
"o": [
"sexual selection",
"founder effect",
"directional effect",
"bottleneck effect"
],
"a": 3,
"ex": "Bottleneck = disaster shrinks the population.",
"s": "u3f-03"
},
{
"q": "A small group leaves to start a new population on an island, carrying only some of the alleles. This is the:",
"o": [
"stabilizing effect",
"punctuated equilibrium",
"founder effect",
"bottleneck effect"
],
"a": 2,
"ex": "Founder effect.",
"s": "u3f-04"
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
"growing",
"not evolving",
"evolving",
"shrinking"
],
"a": 2,
"ex": "Allele frequency change = evolution.",
"s": "u3d-02"
},
{
"q": "In genetic drift, allele frequencies change because of",
"o": [
"artificial selection",
"equilibrium",
"natural selection",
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
"very large",
"new species",
"not changing"
],
"a": 0,
"ex": "Small = chance matters more.",
"s": "u3f-03"
},
{
"q": "A fox population's red-fur allele goes from 20% to 30%. The population is",
"o": [
"evolving",
"growing",
"shrinking",
"not evolving"
],
"a": 0,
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
"behavioral isolation",
"temporal isolation",
"mechanical isolation",
"habitat isolation"
],
"a": 1,
"ex": "Timing.",
"s": "u3f-15"
},
{
"q": "Related birds each have a courtship dance that must be done correctly. This barrier is",
"o": [
"behavioral, prezygotic",
"temporal, prezygotic",
"gametic, postzygotic",
"mechanical, postzygotic"
],
"a": 0,
"ex": "Behavior, before fertilization.",
"s": "u3f-15"
},
{
"q": "In sympatric speciation, new species form",
"o": [
"in the same area",
"in different areas",
"only after mass extinction",
"in one year"
],
"a": 0,
"ex": "Sym = same.",
"s": "u3f-12"
},
{
"q": "Geographic isolation increases differences between two populations because it",
"o": [
"changes courtship",
"causes temporal isolation",
"prevents interbreeding within one",
"prevents interbreeding between them"
],
"a": 3,
"ex": "No gene flow.",
"s": "u3f-08"
},
{
"q": "Members of a species",
"o": [
"are temporally isolated",
"mate and produce fertile offspring",
"have identical genes",
"are geographically isolated"
],
"a": 1,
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
"vestigial structures",
"natural variation",
"acquired traits",
"fossils"
],
"a": 0,
"ex": "Reduced, no walking use.",
"s": "u3c-07",
"fig": "fig7"
},
{
"q": "A human arm and a bat wing have the same bones in the same order. They are",
"o": [
"analogous",
"vestigial",
"acquired",
"homologous"
],
"a": 3,
"ex": "Same structure, common ancestor.",
"s": "u3c-05"
},
{
"q": "Similar DNA sequences in two species are evidence of",
"o": [
"different anatomy",
"acquired traits",
"binomial nomenclature",
"common ancestry"
],
"a": 3,
"ex": "Shared ancestry.",
"s": "u3b-05"
},
{
"q": "Fossils show relatedness by",
"o": [
"showing gradual changes in traits",
"showing similar features far apart",
"showing co-evolution",
"dating mass extinctions"
],
"a": 0,
"ex": "Transitional forms.",
"s": "u3c-03"
},
{
"q": "Similar embryo development in related organisms produces",
"o": [
"intermediate fossils",
"homologous structures",
"Hox genes",
"analogous structures"
],
"a": 1,
"ex": "Same origin.",
"s": "u3c-09"
}
]
},
{
"unit": "u4",
"id": "energy-basics",
"title": "What Energy Is",
"blurb": "Definition of energy, conservation of energy, potential vs. kinetic",
"slides": [
"en-02",
"en-03",
"en-05"
],
"qs": [
{
"q": "According to the law of conservation of energy, energy:",
"o": [
"is destroyed each time it is used",
"cannot be created or destroyed, only changed from one form to another",
"can be recycled through a food chain",
"is created by producers during photosynthesis"
],
"a": 1,
"ex": "Energy cannot be created or destroyed; it only changes form.",
"s": "en-02"
},
{
"q": "Which is an example of potential energy?",
"o": [
"wind turning a turbine",
"a rolling soccer ball",
"a running cheetah",
"a stretched rubber band"
],
"a": 3,
"ex": "Potential energy = stored energy. The others are motion (kinetic).",
"s": "en-03"
},
{
"q": "Which is an example of kinetic energy?",
"o": [
"wind blowing through trees",
"a boulder at the top of a cliff",
"a stretched bow",
"a sandwich in your lunch"
],
"a": 0,
"ex": "Kinetic energy = energy of motion. Wind is moving air.",
"s": "en-03"
},
{
"q": "Every time energy changes from one form to another, some of it is given off as:",
"o": [
"heat",
"nuclear energy",
"light",
"electrical energy"
],
"a": 0,
"ex": "Every energy change gives off heat.",
"s": "en-02"
},
{
"q": "Energy is the ability to:",
"o": [
"create matter",
"do work or cause change",
"make food",
"produce light only"
],
"a": 1,
"ex": "Energy = the ability to do work or cause change.",
"s": "en-02"
},
{
"q": "Food energy is measured in:",
"o": [
"meters",
"degrees",
"grams",
"Calories (kcal)"
],
"a": 3,
"ex": "Energy is measured in joules (J); food energy in Calories (kcal).",
"s": "en-02"
}
]
},
{
"unit": "u4",
"id": "energy-forms",
"title": "Forms of Energy & Energy Changes",
"blurb": "The six forms of energy; energy changes in order (flashlight, Sun → plant → animal)",
"slides": [
"en-04",
"en-05",
"en-06",
"en-07",
"en-08",
"en-09"
],
"qs": [
{
"q": "Which shows the energy changes in a flashlight, in order?",
"o": [
"chemical → electrical → light and heat",
"nuclear → light → chemical",
"electrical → chemical → light and heat",
"light → electrical → chemical"
],
"a": 0,
"ex": "Battery (chemical) → wire (electrical) → bulb (light + heat).",
"s": "en-06"
},
{
"q": "A plant uses sunlight to make glucose during photosynthesis. This energy change is:",
"o": [
"light → chemical",
"chemical → mechanical",
"heat → chemical",
"chemical → light"
],
"a": 0,
"ex": "Light energy is stored in the bonds of glucose (chemical).",
"s": "en-07"
},
{
"q": "A rabbit runs away from a fox using energy from the food it ate. This energy change is:",
"o": [
"mechanical → chemical",
"nuclear → mechanical",
"chemical → mechanical + heat",
"light → chemical"
],
"a": 2,
"ex": "Food (chemical) → running (mechanical) + heat.",
"s": "en-06"
},
{
"q": "Energy stored in the bonds of food and fuel is which form of energy?",
"o": [
"chemical",
"mechanical",
"electrical",
"nuclear"
],
"a": 0,
"ex": "Chemical energy is stored in chemical bonds.",
"s": "en-04"
},
{
"q": "Almost all energy in living things starts as:",
"o": [
"light from the Sun",
"heat from Earth's core",
"chemical energy in soil",
"electrical energy"
],
"a": 0,
"ex": "Almost all energy in living things starts as sunlight.",
"s": "en-07"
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
"all brook trout in a river",
"all organisms in a rain forest interacting with soil, water and climate",
"the plants, animals and fungi of a meadow",
"one deer and its food"
],
"a": 1,
"ex": "Living + nonliving.",
"s": "en-25"
},
{
"q": "The study of interactions of organisms with each other and their environment is",
"o": [
"health",
"economy",
"biology",
"ecology"
],
"a": 3,
"ex": "Ecology.",
"s": "en-20"
},
{
"q": "A population is",
"o": [
"always uniform in density",
"many species in one area",
"living and nonliving things",
"organisms of the same species in the same area"
],
"a": 3,
"ex": "Same species, same place.",
"s": "en-21"
},
{
"q": "Which are biotic factors that shape communities?",
"o": [
"temperature and water",
"rain and wind",
"nutrients and seasons",
"predation and competition"
],
"a": 3,
"ex": "Biotic = living.",
"s": "en-22"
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
"detritivore",
"autotroph",
"heterotroph",
"consumer"
],
"a": 1,
"ex": "Auto = self.",
"s": "en-29"
},
{
"q": "A cow's plant diet makes it a",
"o": [
"primary consumer",
"secondary consumer",
"decomposer",
"producer"
],
"a": 0,
"ex": "Eats producers.",
"s": "en-31"
},
{
"q": "In a food web, arrows show",
"o": [
"the predator",
"the flow of energy",
"organism size",
"the flow of water"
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
"producers",
"omnivores",
"herbivores"
],
"a": 0,
"ex": "Eat fish and penguins.",
"s": "en-34",
"fig": "fig10"
},
{
"q": "Use Figure 10. The highest trophic level is the",
"o": [
"krill",
"killer whales",
"crabeater seals",
"algae"
],
"a": 1,
"ex": "Nothing eats them.",
"s": "en-34",
"fig": "fig10"
},
{
"q": "Use Figure 10. Krill are",
"o": [
"primary consumers",
"decomposers",
"producers",
"secondary consumers"
],
"a": 0,
"ex": "Eat algae.",
"s": "en-34",
"fig": "fig10"
},
{
"q": "Use Figure 10. Fish eat krill. Fish are",
"o": [
"primary consumers",
"tertiary consumers",
"producers",
"secondary consumers"
],
"a": 3,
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
"10%",
"90%",
"1%",
"0.1%"
],
"a": 2,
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
"producers",
"tertiary consumers",
"herbivores",
"secondary consumers"
],
"a": 0,
"ex": "Base of the pyramid.",
"s": "en-36"
},
{
"q": "Phytoplankton capture 250,000 kcal. How much reaches the fish (eating krill)?",
"o": [
"25,000 kcal",
"25 kcal",
"250 kcal",
"2,500 kcal"
],
"a": 3,
"ex": "250,000 → 25,000 → 2,500.",
"s": "en-38",
"fig": "sg5"
},
{
"q": "Chemical energy stored in food is",
"o": [
"mechanical energy",
"fusion energy",
"kinetic energy",
"potential energy"
],
"a": 3,
"ex": "Stored = potential.",
"s": "en-36"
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
"Energy becomes matter",
"Matter cycles; energy flows one way and leaves as heat",
"Energy cycles; matter does not",
"Matter is used; energy is not"
],
"a": 1,
"ex": "Cycle vs. flow.",
"s": "nc-02"
},
{
"q": "Which cycle has no atmospheric step?",
"o": [
"carbon",
"nitrogen",
"phosphorus",
"water"
],
"a": 2,
"ex": "Phosphorus: rocks, soil, water.",
"s": "nc-12"
},
{
"q": "Plants take in nitrogen as",
"o": [
"nitrous oxide",
"amino acids",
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
"never reused",
"turned into phosphorus",
"released by decomposers"
],
"a": 3,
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
"water vapor",
"N₂"
],
"a": 3,
"ex": "N₂ doesn't trap heat.",
"s": "nc-14"
},
{
"q": "The greenhouse effect is when gases",
"o": [
"reflect all sunlight",
"let sunlight in and trap the heat it becomes",
"come from animals' body heat",
"change with elevation"
],
"a": 1,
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
"water vapor",
"carbon dioxide",
"phosphorus",
"nitrous oxide"
],
"a": 2,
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
"competition",
"predation",
"mutualism",
"parasitism"
],
"a": 0,
"ex": "Same resource.",
"s": "p2a-05"
},
{
"q": "Barnacles ride on a whale without helping or harming it. This is",
"o": [
"commensalism",
"competition",
"parasitism",
"mutualism"
],
"a": 0,
"ex": "+/0.",
"s": "p2a-06"
},
{
"q": "Bacteria that cause tooth decay have what relationship with humans?",
"o": [
"predatory",
"mutualistic",
"parasitic",
"competitive"
],
"a": 2,
"ex": "They benefit, we are harmed.",
"s": "p2a-06"
},
{
"q": "A tick feeding on a dog's blood is",
"o": [
"competition",
"parasitism",
"mutualism",
"commensalism"
],
"a": 1,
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
"climax",
"primary",
"secondary",
"tertiary"
],
"a": 2,
"ex": "Soil remains.",
"s": "p2a-12"
},
{
"q": "Lichens and mosses on bare rock after a lava flow are",
"o": [
"pioneer species in secondary succession",
"predators",
"a climax community",
"pioneer species in primary succession"
],
"a": 3,
"ex": "Bare rock = primary.",
"s": "p2a-10"
},
{
"q": "The change over time in Figure 11 is",
"o": [
"succession",
"biodiversity",
"symbiosis",
"stability"
],
"a": 0,
"ex": "Pond → forest.",
"s": "p2a-10",
"fig": "fig12"
},
{
"q": "Grass and weeds grow back first on an abandoned farm field. This is",
"o": [
"primary succession.",
"a climax community.",
"secondary succession.",
"exponential growth."
],
"a": 2,
"ex": "Soil is still there → secondary.",
"s": "p2a-12"
},
{
"q": "Primary succession usually takes",
"o": [
"a few weeks",
"a few years",
"thousands of years",
"one growing season"
],
"a": 2,
"ex": "Very slow – soil must form.",
"s": "p2a-13"
}
]
},
{
"unit": "u4",
"id": "climate",
"title": "Weather & Climate",
"blurb": "Weather vs. climate, climate factors, climate zones",
"slides": [
"p2c-02",
"p2c-03",
"p2c-04",
"p2c-05"
],
"qs": [
{
"q": "Which does NOT affect climate?",
"o": [
"shape and elevation of land",
"longitude",
"latitude",
"winds and ocean currents"
],
"a": 1,
"ex": "Longitude doesn't.",
"s": "p2c-03"
},
{
"q": "Which climate zone has a moderate angle of sunlight and goes from hot to cold in a year?",
"o": [
"arctic",
"tropical",
"polar",
"temperate"
],
"a": 3,
"ex": "Temperate.",
"s": "p2c-04"
},
{
"q": "Which statement describes climate rather than weather?",
"o": [
"It is snowing in Chicago this morning.",
"Chicago averages about 37 inches of rain a year.",
"A thunderstorm hit the city last night.",
"Tomorrow will be windy and cold."
],
"a": 1,
"ex": "Climate = average, year-to-year. Weather = day-to-day.",
"s": "p2c-02"
},
{
"q": "How is weather different from climate?",
"o": [
"Weather is day-to-day conditions; climate is the average conditions.",
"Weather hardly changes; climate changes many times a day.",
"Weather depends on location; climate does not.",
"Weather includes temperature and rain; climate includes only temperature."
],
"a": 0,
"ex": "Weather = day-to-day. Climate = average.",
"s": "p2c-02"
},
{
"q": "Why are areas near the equator warmer than areas near the poles?",
"o": [
"Sunlight strikes the equator most directly.",
"The equator is closer to the sun.",
"The equator has more greenhouse gases.",
"Ocean currents only flow at the equator."
],
"a": 0,
"ex": "Direct sunlight at the equator; low-angle sunlight at the poles.",
"s": "p2c-04"
},
{
"q": "Warm air rising and cool air sinking produces",
"o": [
"ocean upwelling.",
"local rainfall.",
"the seasons.",
"global wind patterns."
],
"a": 3,
"ex": "Rising and sinking air + Earth's rotation → winds.",
"s": "p2c-05"
}
]
},
{
"unit": "u4",
"id": "aquatic",
"title": "Aquatic Ecosystems",
"blurb": "Wetlands, estuaries, photic zone (~200 m), open vs. coastal ocean, chemosynthesis at vents",
"slides": [
"p2c-06",
"p2c-07",
"p2c-08",
"p2c-09",
"p2c-10",
"p2c-11"
],
"qs": [
{
"q": "The sunlit ocean layer where photosynthesis happens is the",
"o": [
"photic zone",
"aphotic zone",
"intertidal zone",
"benthic zone"
],
"a": 0,
"ex": "Photic, 0–200 m.",
"s": "p2c-07"
},
{
"q": "Where does river water mix with ocean salt water?",
"o": [
"the open ocean",
"an estuary",
"a freshwater wetland",
"the photic zone"
],
"a": 1,
"ex": "Estuary.",
"s": "p2c-10"
},
{
"q": "Below about 200 m in the ocean there is no photosynthesis because",
"o": [
"the water is too warm.",
"there are no nutrients.",
"sunlight does not reach that deep.",
"the water is too salty."
],
"a": 2,
"ex": "Photic zone ends at ~200 m.",
"s": "p2c-07"
},
{
"q": "Near deep-sea hydrothermal vents the producers are",
"o": [
"decomposers that eat dead fish.",
"bacteria that do chemosynthesis.",
"green plants that do photosynthesis.",
"algae in the photic zone."
],
"a": 1,
"ex": "No light → chemosynthesis.",
"s": "p2c-07"
},
{
"q": "One way a freshwater wetland differs from a lake or pond is that",
"o": [
"wetlands are salty but lakes are fresh.",
"wetlands are bird nesting areas but lakes are not.",
"water flows in a lake but never in a wetland.",
"water does not always cover a wetland as it does a lake."
],
"a": 3,
"ex": "Wetland: water covers the soil all or part of the year.",
"s": "p2c-09"
},
{
"q": "The permanently dark layer of the ocean below the photic zone is the",
"o": [
"coral reef",
"aphotic zone",
"intertidal zone",
"estuary"
],
"a": 1,
"ex": "Aphotic = no light.",
"s": "p2c-07"
}
]
},
{
"unit": "u4",
"id": "biomes",
"title": "Biomes",
"blurb": "Tundra, taiga, temperate forest, grassland, desert, savanna, tropical dry and rain forests",
"slides": [
"p2c-12",
"p2c-13",
"p2c-14",
"p2c-15",
"p2c-16",
"p2c-17",
"p2c-18",
"p2c-19",
"p2c-20",
"p2c-21"
],
"qs": [
{
"q": "The two factors that most determine a land biome are",
"o": [
"longitude and wind",
"temperature and rainfall",
"the number of predators and prey",
"soil color and elevation"
],
"a": 1,
"ex": "See the temperature vs. rainfall graph.",
"s": "p2c-13"
},
{
"q": "A biome with permafrost, very short summers and few trees is the",
"o": [
"savanna",
"temperate forest",
"tundra",
"temperate grassland"
],
"a": 2,
"ex": "Tundra = permafrost.",
"s": "p2c-21"
},
{
"q": "Spruce and fir trees, long cold winters, and moose and wolves describe the",
"o": [
"boreal (coniferous) forest",
"desert",
"savanna",
"tropical dry forest"
],
"a": 0,
"ex": "Boreal forest = taiga.",
"s": "p2c-20"
},
{
"q": "Which biome has the most rainfall and the most species?",
"o": [
"desert",
"tropical rain forest",
"tundra",
"temperate grassland"
],
"a": 1,
"ex": "Hot and wet all year.",
"s": "p2c-14"
},
{
"q": "A tropical grassland with scattered trees, a long dry season, and zebras and lions is a",
"o": [
"tundra",
"savanna",
"temperate grassland",
"boreal forest"
],
"a": 1,
"ex": "Savanna.",
"s": "p2c-15"
},
{
"q": "Very little rain, hot days and cool nights; cacti; camels and bats. Biome:",
"o": [
"tundra",
"taiga",
"desert",
"savanna"
],
"a": 2,
"ex": "Desert: less than 25 cm of rain a year.",
"s": "p2c-16"
},
{
"type": "label",
"q": "Click each number and type the biome.",
"img": "diagrams/biomes.svg",
"kind": "word",
"extra": [
"chaparral",
"tropical dry forest"
],
"blanks": [
{
"x": 88.4,
"y": 11,
"ans": [
"tundra"
],
"show": "Tundra",
"tag": "below"
},
{
"x": 88.4,
"y": 24.1,
"ans": [
"tropical rain forest",
"rain forest",
"rainforest",
"tropical rainforest"
],
"show": "Tropical Rain Forest",
"tag": "below"
},
{
"x": 88.4,
"y": 37.1,
"ans": [
"savanna",
"savannah"
],
"show": "Savanna",
"tag": "below"
},
{
"x": 88.4,
"y": 50.2,
"ans": [
"desert"
],
"show": "Desert",
"tag": "below"
},
{
"x": 88.4,
"y": 63.2,
"ans": [
"temperate grassland",
"grassland",
"prairie"
],
"show": "Temperate Grassland",
"tag": "below"
},
{
"x": 88.4,
"y": 76.3,
"ans": [
"temperate forest",
"temperate deciduous forest",
"deciduous forest"
],
"show": "Temperate Forest",
"tag": "below"
},
{
"x": 88.4,
"y": 89.3,
"ans": [
"taiga",
"boreal forest",
"boreal",
"coniferous forest"
],
"show": "Taiga",
"tag": "below"
}
],
"ex": "Tundra, rain forest, savanna, desert, grassland, temperate forest, taiga.",
"s": "p2c-13"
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
"the largest population an environment can support",
"stress from limited resources",
"set by dispersion data",
"never reached in the ocean"
],
"a": 0,
"ex": "K.",
"s": "p2b-14"
},
{
"q": "Trees growing only along a river's banks show which dispersion?",
"o": [
"random",
"a mix of all three",
"clumped",
"uniform"
],
"a": 2,
"ex": "Grouped near water.",
"s": "p2b-04",
"fig": "fig13"
},
{
"q": "A deer population rises above K. What happens next?",
"o": [
"births increase",
"deaths exceed births until it falls near K",
"K rises to match",
"keeps growing exponentially"
],
"a": 1,
"ex": "Overshoot, then decline.",
"s": "p2b-16"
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
"linear",
"exponential",
"logistic",
"substantial"
],
"a": 1,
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
"competition for food",
"a drought",
"a flood",
"an earthquake"
],
"a": 0,
"ex": "Worse when crowded.",
"s": "p2b-20"
},
{
"q": "Which helps regulate populations in a density-dependent way?",
"o": [
"earthquakes",
"weather disasters",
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
},
{
"q": "Which is a density-dependent limiting factor?",
"o": [
"a hurricane",
"a drought",
"a disease spreading through a crowded herd",
"a cold winter"
],
"a": 2,
"ex": "Spreads faster when crowded.",
"s": "p2b-20"
},
{
"q": "A forest fire kills most of the deer in an area, whether there were many deer or few. The fire is a",
"o": [
"carrying capacity",
"biotic factor",
"density-independent limiting factor",
"density-dependent limiting factor"
],
"a": 2,
"ex": "Affects any size population.",
"s": "p2b-20"
},
{
"q": "Which population is least affected by density-dependent factors?",
"o": [
"one with high immigration",
"a large, dense one",
"a small, scattered one",
"one with a high birth rate"
],
"a": 2,
"ex": "Low density → little crowding effect.",
"s": "p2b-20"
},
{
"q": "A mosquito population crashes every winter no matter how large it was. The cause is",
"o": [
"a density-dependent limiting factor",
"a reduction in resources",
"more predation",
"a density-independent limiting factor"
],
"a": 3,
"ex": "Weather/seasons = density-independent.",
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
"3 owls per sq mi",
"248 owls per sq mi",
"0.33 owls per sq mi",
"124 owls per sq mi"
],
"a": 0,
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
"more immigration",
"more emigration",
"lower birth rate",
"higher death rate"
],
"a": 0,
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
"gave more free time",
"made food supplies larger and more stable",
"created jobs",
"let people move more"
],
"a": 1,
"ex": "More food.",
"s": "p2b-22"
},
{
"q": "In stage 2 of the demographic transition,",
"o": [
"birth rates fall below death rates",
"both rates low",
"both rates high",
"death rates fall but birth rates stay high"
],
"a": 3,
"ex": "Fast growth.",
"s": "p2b-25"
},
{
"q": "An age-structure diagram with a narrow base and wide middle shows a population that",
"o": [
"is in stage 1",
"may shrink in the future",
"is growing rapidly",
"has a very high birth rate"
],
"a": 1,
"ex": "Few young.",
"s": "p2b-27"
},
{
"q": "Which population in Figure 17 is decreasing?",
"o": [
"III",
"II and III",
"I",
"II"
],
"a": 0,
"ex": "Narrow base.",
"s": "p2b-27",
"fig": "fig14"
}
]
}
];
