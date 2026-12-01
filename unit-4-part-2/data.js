const UNIT_FIGS = {"fig1": {"src": "rabbits.png", "label": "Figure 1 – Rabbits on an island"}, "fig2": {"src": "agepyr.png", "label": "Figure 2 – Age structure diagrams"}, "fig3": {"src": "slides/b-15.jpg", "label": "Figure 3 – Paramecium and Daphnia populations"}};
const TOPICS = [
{
"id": "climate",
"title": "Weather, Climate & Climate Zones",
"blurb": "Weather vs. climate, greenhouse effect, polar/temperate/tropical zones, global winds",
"slides": [
"c-02",
"c-03",
"c-04",
"c-05"
],
"qs": [
{
"q": "Which statement describes climate rather than weather?",
"o": [
"A thunderstorm hit the city last night.",
"Tomorrow will be windy and cold.",
"It is snowing in Chicago this morning.",
"Chicago averages about 37 inches of rain a year."
],
"a": 3,
"ex": "Climate = average, year-to-year. Weather = day-to-day.",
"s": "c-02"
},
{
"q": "Why are areas near the equator warmer than areas near the poles?",
"o": [
"Sunlight strikes the equator most directly.",
"The equator has more greenhouse gases.",
"Ocean currents only flow at the equator.",
"The equator is closer to the sun."
],
"a": 0,
"ex": "Direct sunlight at the equator; low-angle sunlight at the poles.",
"s": "c-04"
},
{
"q": "Without the natural greenhouse effect, Earth would be",
"o": [
"too cold for most life.",
"covered in rain forests.",
"exactly the same temperature.",
"much warmer than it is now."
],
"a": 0,
"ex": "Greenhouse gases trap heat and keep Earth warm enough for life.",
"s": "c-03"
},
{
"q": "The average year-to-year conditions of temperature and rain in a region are its",
"o": [
"latitude.",
"climate.",
"ecosystem.",
"weather."
],
"a": 1,
"ex": "Climate = long-term average.",
"s": "c-02"
},
{
"q": "How is weather different from climate?",
"o": [
"Weather depends on location; climate does not.",
"Weather hardly changes; climate changes many times a day.",
"Weather is day-to-day conditions; climate is the average conditions.",
"Weather includes temperature and rain; climate includes only temperature."
],
"a": 2,
"ex": "Weather = day-to-day. Climate = average.",
"s": "c-02"
},
{
"q": "Each of these affects Earth's climate EXCEPT",
"o": [
"longitude",
"shape and elevation of the land",
"heat carried by winds",
"latitude"
],
"a": 0,
"ex": "Longitude does not affect climate.",
"s": "c-03"
},
{
"q": "The greenhouse effect is",
"o": [
"a natural process that keeps Earth's temperature in a livable range.",
"an unnatural process that sends heat back into space.",
"caused by the angle of the sun's rays.",
"something that began only in the last 50 years."
],
"a": 0,
"ex": "Natural; gases trap heat.",
"s": "c-03"
},
{
"q": "Earth has three main climate zones because of latitude and differences in",
"o": [
"prevailing winds.",
"yearly rainfall.",
"how sunlight is spread over Earth's surface.",
"ocean currents."
],
"a": 2,
"ex": "Earth's tilt → sunlight hits at different angles.",
"s": "c-04"
},
{
"q": "Warm air rising and cool air sinking produces",
"o": [
"the seasons.",
"global wind patterns.",
"ocean upwelling.",
"local rainfall."
],
"a": 1,
"ex": "Rising and sinking air + Earth's rotation → winds.",
"s": "c-05"
},
{
"q": "Climate is a global factor that produces",
"o": [
"solar energy in the atmosphere.",
"Earth's oceans and atmosphere.",
"a wide range of conditions that shape communities.",
"the shape and elevation of landmasses."
],
"a": 2,
"ex": "Different climates → different communities and biomes.",
"s": "c-03"
},
{
"q": "The sun's rays strike at a very low angle, and it is cold all year. This climate zone is",
"o": [
"polar",
"temperate",
"equatorial",
"tropical"
],
"a": 0,
"ex": "Polar = lowest angle of sunlight.",
"s": "c-04"
},
{
"q": "A zone that goes from hot summers to cold winters is",
"o": [
"arctic",
"tropical",
"temperate",
"polar"
],
"a": 2,
"ex": "Temperate = between polar and tropical; changes with the seasons.",
"s": "c-04"
},
{
"q": "Bananas will not grow in Wisconsin because of its",
"o": [
"soil color",
"climate",
"weather on one day",
"longitude"
],
"a": 1,
"ex": "Climate (heat and water) limits where plants grow.",
"s": "c-02"
},
{
"q": "Warm and cold ocean currents",
"o": [
"have no effect on climate.",
"are caused by the moon only.",
"only flow near the poles.",
"move heat around Earth."
],
"a": 3,
"ex": "Ocean currents transport heat.",
"s": "c-05"
}
]
},
{
"id": "niche",
"title": "Niche, Habitat & Competition",
"blurb": "Niche vs. habitat, resource partitioning, competition, keystone species",
"slides": [
"a-02",
"a-03",
"a-04",
"a-05"
],
"qs": [
{
"q": "A green heron's niche includes",
"o": [
"what it eats, where it feeds, and when it is active.",
"only the other birds that live nearby.",
"only the temperature range it can survive.",
"only the marsh where it lives."
],
"a": 0,
"ex": "Niche = its role and conditions, not just where it lives.",
"s": "a-03"
},
{
"q": "Two species of finches on the same island eat seeds of different sizes. This is",
"o": [
"primary succession.",
"predation.",
"mutualism.",
"resource partitioning."
],
"a": 3,
"ex": "Dividing resources → less competition.",
"s": "a-03"
},
{
"q": "An organism's niche is",
"o": [
"only the range of temperatures it needs.",
"only a description of where it lives.",
"the conditions it lives in and how it gets what it needs to survive and reproduce.",
"every physical and biological factor around it."
],
"a": 2,
"ex": "Niche = conditions + role.",
"s": "a-03"
},
{
"q": "Several warbler species can live in the same spruce tree only because they",
"o": [
"do not eat food from the tree.",
"occupy different niches in the tree.",
"find different temperatures in the tree.",
"live in different habitats in the tree."
],
"a": 1,
"ex": "Same tree, different niches (feeding areas) → resource partitioning.",
"s": "a-03"
},
{
"q": "The place where an organism lives is its",
"o": [
"biome",
"community",
"habitat",
"niche"
],
"a": 2,
"ex": "Habitat = address. Niche = job.",
"s": "a-03"
},
{
"q": "Two species try to use the same food in the same place. This is",
"o": [
"competition",
"mutualism",
"commensalism",
"succession"
],
"a": 0,
"ex": "Competition = same resources.",
"s": "a-05"
},
{
"q": "No two species can have exactly the same niche because",
"o": [
"one would outcompete the other.",
"their habitats would disappear.",
"they would stop reproducing.",
"they would always become mutualists."
],
"a": 0,
"ex": "Same niche → competition until one loses.",
"s": "a-03"
},
{
"q": "Sea otters were removed, sea urchins exploded, and kelp forests disappeared. Sea otters are a",
"o": [
"pioneer species",
"producer",
"parasite",
"keystone species"
],
"a": 3,
"ex": "Keystone species: removing it changes the ecosystem drastically.",
"s": "a-04"
},
{
"q": "Which is an abiotic factor?",
"o": [
"temperature",
"owls",
"bacteria",
"mice"
],
"a": 0,
"ex": "Abiotic = nonliving.",
"s": "a-02"
},
{
"q": "Resource depletion and a growing population lead to",
"o": [
"exponential growth",
"competition",
"community stability",
"more predators"
],
"a": 1,
"ex": "Fewer resources, more individuals → competition.",
"s": "a-05"
}
]
},
{
"id": "symbiosis",
"title": "Predation & Symbiosis",
"blurb": "Predation, mutualism (+/+), commensalism (+/0), parasitism (+/−), predator–prey cycles",
"slides": [
"a-05",
"a-06",
"a-07",
"a-08",
"b-21"
],
"qs": [
{
"q": "Clownfish live among a sea anemone's stinging tentacles. The clownfish is protected, and it cleans the anemone and chases away its predators. This is",
"o": [
"commensalism.",
"predation.",
"mutualism.",
"parasitism."
],
"a": 2,
"ex": "Both benefit (+/+).",
"s": "a-06"
},
{
"q": "Barnacles ride on a whale to reach food; the whale is not affected. This is",
"o": [
"competition.",
"commensalism.",
"mutualism.",
"parasitism."
],
"a": 1,
"ex": "+/0.",
"s": "a-06"
},
{
"q": "A tapeworm lives in a dog's intestine and absorbs its food. The symbol is",
"o": [
"+ / 0",
"+ / +",
"0 / 0",
"+ / −"
],
"a": 3,
"ex": "Parasitism: tapeworm +, dog −.",
"s": "a-06"
},
{
"q": "In a predator–prey cycle, what usually happens after prey numbers increase?",
"o": [
"Predator numbers decrease.",
"The prey stop reproducing.",
"Predator numbers increase.",
"The predators go extinct."
],
"a": 2,
"ex": "More food → more predators.",
"s": "b-21"
},
{
"q": "A wolf pack hunts, kills and eats a moose. The wolves are",
"o": [
"hosts",
"mutualists",
"prey",
"predators"
],
"a": 3,
"ex": "Predator captures and eats prey.",
"s": "a-05"
},
{
"q": "A predator is an animal that",
"o": [
"lives inside another animal.",
"lives on another animal without harming it.",
"eats only plants.",
"kills and eats other animals."
],
"a": 3,
"ex": "Predation.",
"s": "a-05"
},
{
"q": "A symbiosis in which both species benefit is",
"o": [
"mutualism",
"parasitism",
"predation",
"commensalism"
],
"a": 0,
"ex": "+/+.",
"s": "a-06"
},
{
"q": "A symbiosis in which one organism benefits and the other is harmed is",
"o": [
"mutualism",
"parasitism",
"predation",
"commensalism"
],
"a": 1,
"ex": "+/−. Parasite lives in or on the host.",
"s": "a-06"
},
{
"q": "How is parasitism different from commensalism?",
"o": [
"Both benefit in parasitism; one benefits in commensalism.",
"One benefits in parasitism; neither benefits in commensalism.",
"One is harmed in parasitism; both are harmed in commensalism.",
"One is harmed in parasitism; neither is harmed in commensalism."
],
"a": 3,
"ex": "Parasitism +/−. Commensalism +/0.",
"s": "a-06"
},
{
"q": "Which statement about predators and prey is NOT correct?",
"o": [
"Camouflage protects prey.",
"More predators is followed by fewer prey.",
"Prey that produce many offspring quickly help some prey survive.",
"Predators usually wipe out the prey population."
],
"a": 3,
"ex": "Predators rarely eliminate prey; the numbers cycle.",
"s": "b-21"
},
{
"q": "A rise in the prey population is usually followed by",
"o": [
"a drop in predators",
"extinction of the prey",
"a rise in predators",
"no change in predators"
],
"a": 2,
"ex": "Prey up → predators up (lag).",
"s": "b-21"
},
{
"q": "A tick feeds on a deer's blood. This relationship is",
"o": [
"parasitism +/−",
"commensalism +/0",
"predation +/+",
"mutualism +/+"
],
"a": 0,
"ex": "Tick +, deer −.",
"s": "a-06"
},
{
"q": "A bee drinks nectar from a flower and carries its pollen to another flower. This is",
"o": [
"parasitism +/−",
"mutualism +/+",
"commensalism +/0",
"competition −/−"
],
"a": 1,
"ex": "Bee gets food; flower gets pollinated.",
"s": "a-06"
},
{
"q": "An orchid grows on a tree branch to reach sunlight; the tree is not affected. This is",
"o": [
"mutualism",
"commensalism",
"parasitism",
"predation"
],
"a": 1,
"ex": "+/0.",
"s": "a-06"
},
{
"q": "Bacteria in your intestine get food and make vitamin K for you. This is",
"o": [
"parasitism",
"mutualism",
"predation",
"commensalism"
],
"a": 1,
"ex": "+/+.",
"s": "a-06"
},
{
"q": "A poison dart frog's bright colors are an example of",
"o": [
"commensalism",
"warning coloration",
"mutualism",
"camouflage"
],
"a": 1,
"ex": "Bright colors warn predators the prey is harmful.",
"s": "a-08"
},
{
"q": "A leaf-mimic butterfly hiding on a branch uses",
"o": [
"parasitism",
"chemical warfare",
"camouflage",
"warning colors"
],
"a": 2,
"ex": "Camouflage = blending in.",
"s": "a-07"
}
]
},
{
"id": "succession",
"title": "Succession",
"blurb": "Primary vs. secondary succession, pioneer species, climax community",
"slides": [
"a-09",
"a-10",
"a-11",
"a-12",
"a-13"
],
"qs": [
{
"q": "Which organisms are usually the pioneer species on bare rock?",
"o": [
"shrubs",
"lichens and mosses",
"oak and maple trees",
"grasses and weeds"
],
"a": 1,
"ex": "Lichens and mosses break down rock → first soil.",
"s": "a-10"
},
{
"q": "Grass and weeds grow back first on an abandoned farm field. This is",
"o": [
"secondary succession.",
"primary succession.",
"a climax community.",
"exponential growth."
],
"a": 0,
"ex": "Soil is still there → secondary.",
"s": "a-12"
},
{
"q": "A climax community is",
"o": [
"a population above its carrying capacity.",
"a stable, mature community at the end of succession.",
"a community destroyed by a volcano.",
"the first organisms on bare rock."
],
"a": 1,
"ex": "End stage; stays until a disturbance.",
"s": "a-10"
},
{
"q": "Primary succession would most likely happen after",
"o": [
"a lava flow",
"a farm field is abandoned",
"a severe storm",
"a forest fire"
],
"a": 0,
"ex": "New rock, no soil → primary.",
"s": "a-09"
},
{
"q": "One difference between primary and secondary succession is",
"o": [
"secondary starts with lichens and primary starts with trees.",
"primary is fast and secondary is slow.",
"secondary starts on soil and primary starts on newly exposed surfaces.",
"primary changes the environment and secondary does not."
],
"a": 2,
"ex": "Soil present → secondary. Bare rock → primary.",
"s": "a-13"
},
{
"q": "A lava field goes from lichens and moss to weeds and grasses, then shrubs, then trees. Which organisms make up its climax community?",
"o": [
"lichens and moss",
"volcanic rock and soil",
"weeds and grasses",
"trees and shrubs"
],
"a": 3,
"ex": "Final, stable stage = trees.",
"s": "a-10"
},
{
"q": "Secondary succession is faster than primary succession because",
"o": [
"there are no seeds.",
"lichens grow faster on soil.",
"soil is already there.",
"it only happens in deserts."
],
"a": 2,
"ex": "Seeds and soil remain after the disturbance.",
"s": "a-12"
},
{
"q": "Which event starts secondary succession?",
"o": [
"a lava flow",
"a retreating glacier",
"a new volcanic island",
"a forest fire"
],
"a": 3,
"ex": "Fire leaves the soil.",
"s": "a-13"
},
{
"q": "How do pioneer species help other plants move in?",
"o": [
"They shade out all other plants.",
"They eat the other plants.",
"They raise the temperature.",
"They break down rock and add organic matter to form soil."
],
"a": 3,
"ex": "Soil builds up as pioneers die and decay.",
"s": "a-10"
},
{
"q": "Primary succession usually takes",
"o": [
"one growing season",
"a few years",
"thousands of years",
"a few weeks"
],
"a": 2,
"ex": "Very slow – soil must form.",
"s": "a-13"
},
{
"type": "label",
"q": "Click each box and type the stage of primary succession.",
"img": "diagrams/succession.svg",
"kind": "word",
"bank": [
"lichens and mosses",
"grasses",
"shrubs",
"trees"
],
"extra": [
"bare rock",
"soil"
],
"blanks": [
{
"x": 29.8,
"y": 44,
"tag": "below",
"ans": [
"lichens and mosses",
"lichens",
"mosses",
"lichen",
"moss",
"pioneer species"
],
"show": "Lichens & mosses"
},
{
"x": 49.6,
"y": 44,
"tag": "below",
"ans": [
"grasses",
"grass",
"grasses and small plants"
],
"show": "Grasses"
},
{
"x": 69.3,
"y": 44,
"tag": "below",
"ans": [
"shrubs",
"shrub",
"bushes"
],
"show": "Shrubs"
},
{
"x": 89.1,
"y": 44,
"tag": "below",
"ans": [
"trees",
"tree",
"forest",
"climax community"
],
"show": "Trees (climax)"
}
],
"ex": "Bare rock → lichens & mosses → grasses → shrubs → trees.",
"s": "a-10"
}
]
},
{
"id": "aquatic",
"title": "Aquatic Ecosystems",
"blurb": "Wetlands, estuaries, photic zone (~200 m), open vs. coastal ocean, chemosynthesis at vents",
"slides": [
"c-06",
"c-07",
"c-08",
"c-09",
"c-10",
"c-11"
],
"qs": [
{
"q": "Where does fresh water from a river mix with salt water from the ocean?",
"o": [
"a freshwater wetland",
"the photic zone",
"an estuary",
"the open ocean"
],
"a": 2,
"ex": "Estuary = brackish water.",
"s": "c-10"
},
{
"q": "Below about 200 m in the ocean there is no photosynthesis because",
"o": [
"the water is too salty.",
"sunlight does not reach that deep.",
"there are no nutrients.",
"the water is too warm."
],
"a": 1,
"ex": "Photic zone ends at ~200 m.",
"s": "c-07"
},
{
"q": "Near deep-sea hydrothermal vents the producers are",
"o": [
"green plants that do photosynthesis.",
"algae in the photic zone.",
"bacteria that do chemosynthesis.",
"decomposers that eat dead fish."
],
"a": 2,
"ex": "No light → chemosynthesis.",
"s": "c-07"
},
{
"q": "One way a freshwater wetland differs from a lake or pond is that",
"o": [
"water does not always cover a wetland as it does a lake.",
"water flows in a lake but never in a wetland.",
"wetlands are salty but lakes are fresh.",
"wetlands are bird nesting areas but lakes are not."
],
"a": 0,
"ex": "Wetland: water covers the soil all or part of the year.",
"s": "c-09"
},
{
"q": "A wetland with a mix of fresh water and salt water is",
"o": [
"a river",
"a stream",
"an estuary",
"a pond"
],
"a": 2,
"ex": "Estuary.",
"s": "c-10"
},
{
"q": "The photic zone",
"o": [
"reaches the bottom of the open ocean.",
"is deep, cold and dark.",
"is where chemosynthetic bacteria are the producers.",
"goes down to about 200 meters."
],
"a": 3,
"ex": "Sunlit layer, 0–200 m.",
"s": "c-07"
},
{
"q": "Which statement about the open ocean is NOT true?",
"o": [
"Much of Earth's photosynthesis happens in the open ocean's photic zone.",
"The open ocean starts at the low-tide mark and ends at the edge of the continental shelf.",
"The deep ocean is cold and completely dark.",
"The open ocean has low nutrient levels."
],
"a": 1,
"ex": "That describes the coastal ocean, not the open ocean.",
"s": "c-11"
},
{
"q": "Estuaries are some of the most productive ecosystems because",
"o": [
"they have no plants.",
"they are frozen most of the year.",
"shallow water lets light reach the bottom and rivers bring nutrients.",
"they are deep and dark."
],
"a": 2,
"ex": "Light + nutrients → lots of photosynthesis.",
"s": "c-10"
},
{
"q": "Young fish, shrimp and crabs often grow up in",
"o": [
"hydrothermal vents",
"estuaries",
"deserts",
"the aphotic zone"
],
"a": 1,
"ex": "Estuaries are nurseries.",
"s": "c-10"
},
{
"q": "The permanently dark layer of the ocean below the photic zone is the",
"o": [
"aphotic zone",
"estuary",
"coral reef",
"intertidal zone"
],
"a": 0,
"ex": "Aphotic = no light.",
"s": "c-07"
},
{
"q": "A nutrient-rich lake is called",
"o": [
"aphotic",
"brackish",
"oligotrophic",
"eutrophic"
],
"a": 3,
"ex": "Eu = rich. Oligo = poor.",
"s": "c-08"
}
]
},
{
"id": "biomes",
"title": "Biomes",
"blurb": "Tundra, taiga, temperate forest, grassland, desert, savanna, tropical dry and rain forests",
"slides": [
"c-12",
"c-13",
"c-14",
"c-15",
"c-16",
"c-17",
"c-18",
"c-19",
"c-20",
"c-21"
],
"qs": [
{
"q": "A biome with permafrost, very short summers and few trees is the",
"o": [
"temperate forest",
"savanna",
"temperate grassland",
"tundra"
],
"a": 3,
"ex": "Tundra = permafrost.",
"s": "c-21"
},
{
"q": "Spruce and fir trees, long cold winters, and moose and wolves describe the",
"o": [
"tropical dry forest",
"boreal (coniferous) forest",
"savanna",
"desert"
],
"a": 1,
"ex": "Boreal forest = taiga.",
"s": "c-20"
},
{
"q": "Which biome has the most rainfall and the most species?",
"o": [
"desert",
"tundra",
"tropical rain forest",
"temperate grassland"
],
"a": 2,
"ex": "Hot and wet all year.",
"s": "c-14"
},
{
"q": "A tropical grassland with scattered trees, a long dry season, and zebras and lions is a",
"o": [
"savanna",
"boreal forest",
"tundra",
"temperate grassland"
],
"a": 0,
"ex": "Savanna.",
"s": "c-15"
},
{
"q": "Found in Canada and Siberia; cold, windy, little rain; snow most of the year; snowy owls. Biome:",
"o": [
"taiga",
"desert",
"tundra",
"temperate forest"
],
"a": 2,
"ex": "Tundra.",
"s": "c-21"
},
{
"q": "Found in Africa; giraffes and chimpanzees; about 28 °C on average. Biome:",
"o": [
"taiga",
"tundra",
"temperate grassland",
"savanna"
],
"a": 3,
"ex": "Warm African grassland with scattered trees.",
"s": "c-15"
},
{
"q": "Hot and humid; about 108 inches of rain a year; anacondas, sloths, jaguars. Biome:",
"o": [
"tropical rain forest",
"temperate forest",
"savanna",
"desert"
],
"a": 0,
"ex": "Tropical rain forest.",
"s": "c-14"
},
{
"q": "Hawks, bison and prairie dogs; 100 °F summers and −40 °F winters; few trees. Biome:",
"o": [
"tropical dry forest",
"temperate grassland",
"tundra",
"taiga"
],
"a": 1,
"ex": "Temperate grassland (prairie).",
"s": "c-18"
},
{
"q": "Mexico, Bolivia, the Caribbean; usually above 65 °F; acacia trees; trees drop leaves in the dry season. Biome:",
"o": [
"taiga",
"tundra",
"temperate grassland",
"tropical dry forest"
],
"a": 3,
"ex": "Tropical dry forest.",
"s": "c-13"
},
{
"q": "Eastern U.S., China, Japan; four seasons; deer, foxes, many birds; trees lose leaves in fall. Biome:",
"o": [
"desert",
"savanna",
"temperate forest",
"tundra"
],
"a": 2,
"ex": "Temperate (deciduous) forest.",
"s": "c-19"
},
{
"q": "Very little rain, hot days and cool nights; cacti; camels and bats. Biome:",
"o": [
"savanna",
"taiga",
"desert",
"tundra"
],
"a": 2,
"ex": "Desert: less than 25 cm of rain a year.",
"s": "c-16"
},
{
"q": "North America, Europe and Asia; pines, spruce and firs; caribou, lynx, wolverines. Biome:",
"o": [
"tropical rain forest",
"taiga (boreal forest)",
"savanna",
"temperate grassland"
],
"a": 1,
"ex": "Taiga.",
"s": "c-20"
},
{
"q": "The two factors that most determine a land biome are",
"o": [
"the number of predators and prey",
"temperature and rainfall",
"longitude and wind",
"soil color and elevation"
],
"a": 1,
"ex": "See the temperature vs. rainfall graph.",
"s": "c-13"
},
{
"q": "Rainy winters, hot dry summers, and shrubs adapted to fire describe",
"o": [
"taiga",
"tropical rain forest",
"tundra",
"chaparral"
],
"a": 3,
"ex": "Chaparral (California coast).",
"s": "c-17"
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
"y": 11.0,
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
"s": "c-13"
}
]
},
{
"id": "popchar",
"title": "Population Characteristics & Calculations",
"blurb": "Range, density, distribution, growth rate; density, population change and growth rate (%)",
"slides": [
"b-02",
"b-03",
"b-04",
"b-05",
"b-07",
"b-08",
"b-10",
"b-11",
"b-28"
],
"qs": [
{
"q": "Prairie dogs that live in separate burrows spread evenly across a field show which distribution?",
"o": [
"exponential",
"random",
"uniform",
"clumped"
],
"a": 2,
"ex": "Evenly spaced = uniform.",
"s": "b-04"
},
{
"q": "Which change makes a population grow?",
"o": [
"Emigration is greater than immigration and births equal deaths.",
"Births and immigration are greater than deaths and emigration.",
"Deaths are greater than births.",
"Births equal deaths and no one moves in or out."
],
"a": 1,
"ex": "(births + immigration) − (deaths + emigration) > 0.",
"s": "b-10"
},
{
"q": "The spacing pattern of individuals across a population's range is its",
"o": [
"density",
"distribution",
"growth rate",
"habitat"
],
"a": 1,
"ex": "Distribution: clumped, uniform, random.",
"s": "b-04"
},
{
"q": "There are 150 saguaro cacti per square kilometer in a 10 km² part of the Arizona desert. This describes",
"o": [
"age structure",
"population density",
"geographic range",
"growth rate"
],
"a": 1,
"ex": "Individuals per area = density.",
"s": "b-05"
},
{
"q": "Which two changes make a population smaller?",
"o": [
"fewer births and emigration",
"immigration and emigration",
"emigration and more births",
"more deaths and immigration"
],
"a": 0,
"ex": "Fewer births + individuals leaving.",
"s": "b-08"
},
{
"q": "A population will grow when",
"o": [
"the birth rate is higher than the death rate and no one moves in or out.",
"births equal deaths and immigration equals emigration.",
"the birth rate equals the death rate.",
"the carrying capacity is exceeded."
],
"a": 0,
"ex": "More births than deaths → growth.",
"s": "b-28"
},
{
"q": "Members of a population moving out of an area is",
"o": [
"demography",
"emigration",
"mortality",
"immigration"
],
"a": 1,
"ex": "Emigration = exit.",
"s": "b-08"
},
{
"q": "Individuals moving into an area is",
"o": [
"density",
"dispersion",
"immigration",
"emigration"
],
"a": 2,
"ex": "Immigration = in.",
"s": "b-08"
},
{
"q": "Penguins nesting at evenly spaced spots on a beach show which dispersion?",
"o": [
"compact",
"random",
"clumped",
"uniform"
],
"a": 3,
"ex": "Evenly spaced.",
"s": "b-04"
},
{
"q": "A herd of elephants that stays together in groups shows",
"o": [
"uniform distribution",
"exponential growth",
"clumped distribution",
"random distribution"
],
"a": 2,
"ex": "Groups = clumped.",
"s": "b-04"
},
{
"q": "A 4 m × 5 m plot has 60 dandelions. The density is",
"o": [
"12 per m²",
"3 per m²",
"15 per m²",
"300 per m²"
],
"a": 1,
"ex": "60 ÷ 20 m² = 3/m².",
"s": "b-07"
},
{
"q": "A herd of 120 elk has 30 births, 12 deaths, 8 elk move in and 6 leave. How many elk at the end of the year?",
"o": [
"140",
"138",
"132",
"176"
],
"a": 0,
"ex": "(30+8) − (12+6) = +20 → 140.",
"s": "b-11"
},
{
"q": "A town of 5,000 has 150 births and 50 deaths in a year. The growth rate is",
"o": [
"3%",
"20%",
"1%",
"2%"
],
"a": 3,
"ex": "(150−50) ÷ 5,000 × 100 = 2%.",
"s": "b-28"
},
{
"q": "A pond starts with 20 frogs: 8 hatch, 3 move in, 5 die, 2 leave. How many frogs now?",
"o": [
"24",
"26",
"18",
"22"
],
"a": 0,
"ex": "(8+3) − (5+2) = +4 → 24.",
"s": "b-11"
},
{
"q": "A town of 1,000 has 30 births and 10 deaths. Growth rate?",
"o": [
"0.2% per year",
"20% per year",
"2% per year",
"3% per year"
],
"a": 2,
"ex": "(30−10) ÷ 1,000 × 100 = 2%.",
"s": "b-28"
},
{
"type": "label",
"q": "Click each number and type the answer (numbers only).",
"img": "diagrams/calc.svg",
"kind": "number",
"unit": "",
"blanks": [
{
"x": 88.0,
"y": 28.5,
"ans": [
3
],
"show": "3 per m²"
},
{
"x": 88.0,
"y": 47.9,
"ans": [
20
],
"show": "+20"
},
{
"x": 88.0,
"y": 67.3,
"ans": [
140
],
"show": "140"
},
{
"x": 88.0,
"y": 86.7,
"ans": [
2
],
"show": "2%"
}
],
"ex": "60 ÷ 20 = 3 · (30+8) − (12+6) = 20 · 120 + 20 = 140 · 100 ÷ 5,000 × 100 = 2",
"s": "b-10"
}
]
},
{
"id": "growth",
"title": "Exponential & Logistic Growth",
"blurb": "J-curve vs. S-curve, carrying capacity (K), overshoot, reading population graphs",
"slides": [
"b-12",
"b-13",
"b-14",
"b-15",
"b-16",
"b-18"
],
"qs": [
{
"q": "A J-shaped growth curve shows",
"o": [
"a population at carrying capacity",
"logistic growth",
"exponential growth",
"a declining population"
],
"a": 2,
"ex": "J = exponential.",
"s": "b-12"
},
{
"q": "A population levels off at the carrying capacity because",
"o": [
"immigration always equals births.",
"limiting factors such as food and space run out.",
"the organisms stop reproducing forever.",
"it has no predators."
],
"a": 1,
"ex": "Resources limit growth.",
"s": "b-14"
},
{
"q": "A population that grows above its carrying capacity will most likely",
"o": [
"decline until it is back near the carrying capacity.",
"keep growing exponentially.",
"raise the carrying capacity.",
"stay above it forever."
],
"a": 0,
"ex": "Overshoot → drop back toward K.",
"s": "b-16"
},
{
"q": "Bacteria with unlimited food double every 20 minutes. Their growth curve is",
"o": [
"exponential",
"limiting",
"logistic",
"demographic"
],
"a": 0,
"ex": "Unlimited resources → J-curve.",
"s": "b-12"
},
{
"q": "A toad species with no natural predators is brought to a new area to eat insects. The toad population will most likely",
"o": [
"stay the same",
"drop and die out",
"increase exponentially",
"increase logistically"
],
"a": 2,
"ex": "No predators, plenty of food → exponential at first.",
"s": "b-12"
},
{
"q": "Which would NOT add to exponential growth?",
"o": [
"less competition",
"higher birth rates",
"fewer resources",
"lower death rates"
],
"a": 2,
"ex": "Fewer resources slow growth.",
"s": "b-12"
},
{
"q": "As resources become less available, a population",
"o": [
"reaches carrying capacity immediately.",
"starts growing exponentially.",
"grows more slowly.",
"declines rapidly."
],
"a": 2,
"ex": "Growth slows (logistic).",
"s": "b-13"
},
{
"q": "In a logistic curve, the exponential phase is when the population",
"o": [
"stops growing",
"starts to slow down",
"grows quickly",
"reaches carrying capacity"
],
"a": 2,
"ex": "Steep middle part.",
"s": "b-13"
},
{
"q": "When the exponential phase of a logistic curve ends,",
"o": [
"growth slows down.",
"the population drops.",
"the population stays exactly the same.",
"growth speeds up."
],
"a": 0,
"ex": "S-curve bends and flattens.",
"s": "b-13"
},
{
"q": "If a population grows larger than the carrying capacity, which is most likely?",
"o": [
"The death rate may rise.",
"The birth rate may rise.",
"The birth rate must fall.",
"The death rate must fall."
],
"a": 0,
"ex": "Not enough resources → more deaths.",
"s": "b-16"
},
{
"q": "A moose population rises far above what its island can support, then drops sharply. The most likely cause is",
"o": [
"poisonous plants",
"many moose reaching old age at once",
"fewer predators",
"overcrowding causing competition for food"
],
"a": 3,
"ex": "Overshoot → competition → crash.",
"s": "b-16"
},
{
"q": "Deforestation removes shelter and food. The carrying capacity will",
"o": [
"not change",
"increase",
"decrease"
],
"a": 2,
"ex": "Fewer resources → lower K.",
"s": "b-14"
},
{
"q": "What keeps a population from staying above carrying capacity?",
"o": [
"a rise in the death rate",
"competition",
"lack of food",
"all of these"
],
"a": 3,
"ex": "All limit growth.",
"s": "b-14"
},
{
"q": "A population can overshoot its carrying capacity.",
"o": [
"True",
"False"
],
"a": 0,
"ex": "It can rise above K, then fall back.",
"s": "b-16"
},
{
"q": "On a population graph, the x-axis usually shows",
"o": [
"number of deaths",
"temperature",
"the number of individuals",
"time or number of generations"
],
"a": 3,
"ex": "Population (y) vs. time (x).",
"s": "b-14"
},
{
"q": "On an S-shaped curve, the flat line at the top marks the",
"o": [
"dominance hierarchy",
"birth rate",
"carrying capacity",
"survivorship"
],
"a": 2,
"ex": "K = where the curve levels off.",
"s": "b-14"
},
{
"q": "An S-shaped curve is also called",
"o": [
"logistic",
"exponential",
"random",
"demographic"
],
"a": 0,
"ex": "S = logistic (sigmoidal).",
"s": "b-13"
},
{
"q": "Use Figure 3 (left graph). About what is the carrying capacity for the Paramecium?",
"o": [
"900",
"1,000",
"600",
"800"
],
"a": 0,
"ex": "Curve levels off near 900.",
"s": "b-15",
"fig": "fig3"
},
{
"q": "Use Figure 3 (left graph). During which days does the Paramecium population grow exponentially?",
"o": [
"days 10–15",
"days 2–7",
"days 12–17",
"it never grows exponentially"
],
"a": 1,
"ex": "Steepest part of the curve.",
"s": "b-15",
"fig": "fig3"
},
{
"q": "Use Figure 1. What type of growth does the rabbit population show?",
"o": [
"demographic transition",
"logistic",
"exponential only",
"no growth"
],
"a": 1,
"ex": "Grows, overshoots, then levels off.",
"s": "b-13",
"fig": "fig1"
},
{
"q": "Use Figure 1. What is the carrying capacity for the rabbits?",
"o": [
"about 400",
"about 345",
"about 270",
"about 150"
],
"a": 2,
"ex": "Level where the curve flattens (years 30–40).",
"s": "b-14",
"fig": "fig1"
},
{
"q": "Use Figure 1. What happened around year 24?",
"o": [
"Carrying capacity doubled.",
"The population overshot K, then dropped as food ran short.",
"The population went extinct.",
"Rabbits stopped reproducing."
],
"a": 1,
"ex": "Peak ~345 > K ~270 → decline.",
"s": "b-16",
"fig": "fig1"
},
{
"q": "Use Figure 1. When did the population grow fastest?",
"o": [
"years 35–40",
"years 14–22",
"years 30–35",
"years 0–5"
],
"a": 1,
"ex": "Steepest part of the curve.",
"s": "b-13",
"fig": "fig1"
}
]
},
{
"id": "limiting",
"title": "Limiting Factors",
"blurb": "Density-dependent vs. density-independent limiting factors",
"slides": [
"b-19",
"b-20",
"b-21"
],
"qs": [
{
"q": "Which is a density-dependent limiting factor?",
"o": [
"a cold winter",
"a disease spreading through a crowded herd",
"a hurricane",
"a drought"
],
"a": 1,
"ex": "Spreads faster when crowded.",
"s": "b-20"
},
{
"q": "A forest fire kills most of the deer in an area, whether there were many deer or few. The fire is a",
"o": [
"density-dependent limiting factor",
"carrying capacity",
"density-independent limiting factor",
"biotic factor"
],
"a": 2,
"ex": "Affects any size population.",
"s": "b-20"
},
{
"q": "Something that controls the growth or size of a population is",
"o": [
"the growth rate",
"a growth factor",
"the carrying capacity",
"a limiting factor"
],
"a": 3,
"ex": "Limiting factor.",
"s": "b-19"
},
{
"q": "Which reduces competition within a population?",
"o": [
"a higher birth rate",
"fewer individuals",
"fewer resources",
"higher density"
],
"a": 1,
"ex": "Fewer individuals sharing resources.",
"s": "b-20"
},
{
"q": "Water lilies do not grow in desert sand because water in the desert is",
"o": [
"the carrying capacity",
"a competition factor",
"a logistic curve",
"a limiting factor"
],
"a": 3,
"ex": "Lack of water limits them.",
"s": "b-19"
},
{
"q": "Each is a density-dependent limiting factor EXCEPT",
"o": [
"temperature",
"disease",
"competition",
"crowding"
],
"a": 0,
"ex": "Temperature affects all populations alike.",
"s": "b-20"
},
{
"q": "Which population is least affected by density-dependent factors?",
"o": [
"a large, dense one",
"a small, scattered one",
"one with high immigration",
"one with a high birth rate"
],
"a": 1,
"ex": "Low density → little crowding effect.",
"s": "b-20"
},
{
"q": "A disease kills one third of a dense bat colony in a cave. This is a",
"o": [
"density-independent limiting factor",
"nutrient-limiting factor",
"result of exponential growth",
"density-dependent limiting factor"
],
"a": 3,
"ex": "Disease spreads with crowding.",
"s": "b-20"
},
{
"q": "Which is a density-independent limiting factor?",
"o": [
"an earthquake",
"disease",
"parasitism",
"emigration"
],
"a": 0,
"ex": "Natural disaster.",
"s": "b-20"
},
{
"q": "Which is a density-independent limiting factor?",
"o": [
"predator–prey relationships",
"competition for food, water, space",
"a volcanic eruption",
"parasites and disease"
],
"a": 2,
"ex": "Volcano affects any size population.",
"s": "b-20"
},
{
"q": "A mosquito population crashes every winter no matter how large it was. The cause is",
"o": [
"more predation",
"a density-dependent limiting factor",
"a density-independent limiting factor",
"a reduction in resources"
],
"a": 2,
"ex": "Weather/seasons = density-independent.",
"s": "b-20"
},
{
"q": "Competition for nesting sites is",
"o": [
"density-dependent",
"density-independent"
],
"a": 0,
"ex": "Worse when crowded.",
"s": "b-20"
},
{
"q": "An oil spill is",
"o": [
"density-dependent",
"density-independent"
],
"a": 1,
"ex": "Human disturbance, not tied to population size.",
"s": "b-20"
},
{
"q": "Predation is",
"o": [
"density-dependent",
"density-independent"
],
"a": 0,
"ex": "Predators catch more prey when prey are crowded.",
"s": "b-20"
},
{
"q": "A flood is",
"o": [
"density-dependent",
"density-independent"
],
"a": 1,
"ex": "Natural disaster.",
"s": "b-20"
},
{
"q": "A parasite that spreads between crowded animals is",
"o": [
"density-dependent",
"density-independent"
],
"a": 0,
"ex": "Spreads with crowding.",
"s": "b-20"
},
{
"q": "An unusually cold winter is",
"o": [
"density-dependent",
"density-independent"
],
"a": 1,
"ex": "Weather.",
"s": "b-20"
}
]
},
{
"id": "human",
"title": "Human Population & Demography",
"blurb": "Demography, demographic transition stages 1–4, age structure diagrams",
"slides": [
"b-22",
"b-24",
"b-25",
"b-26",
"b-27",
"b-29"
],
"qs": [
{
"q": "In stage 2 of the demographic transition,",
"o": [
"birth rates drop below death rates.",
"death rates drop while birth rates stay high, so the population grows fast.",
"birth and death rates are both low.",
"birth and death rates are both high."
],
"a": 1,
"ex": "Stage 2 = fast growth.",
"s": "b-25"
},
{
"q": "The main reason death rates fell during the demographic transition was",
"o": [
"fewer babies being born",
"people moving to other countries",
"colder climates",
"better food, sanitation and medicine"
],
"a": 3,
"ex": "Medicine, sanitation, nutrition.",
"s": "b-25"
},
{
"q": "An age structure diagram with a very wide base and a narrow top shows a population that is",
"o": [
"mostly elderly",
"shrinking",
"growing rapidly",
"stable"
],
"a": 2,
"ex": "Many young → rapid growth.",
"s": "b-27"
},
{
"q": "The scientific study of human populations is",
"o": [
"ecology",
"symbiosis",
"succession",
"demography"
],
"a": 3,
"ex": "Demography.",
"s": "b-24"
},
{
"q": "The demographic transition is a change from high birth and death rates to",
"o": [
"low birth rates and low death rates",
"low birth rates and high death rates",
"endless growth",
"exponential growth"
],
"a": 0,
"ex": "Ends with both low.",
"s": "b-25"
},
{
"q": "Countries in stage 1 of the demographic transition have",
"o": [
"a high death rate and low birth rate",
"a high death rate and high birth rate",
"a fast-growing population",
"more old people than young"
],
"a": 1,
"ex": "Both high → slow growth.",
"s": "b-25"
},
{
"q": "Rapid growth happens in which stage of the demographic transition?",
"o": [
"1",
"2",
"3",
"4"
],
"a": 1,
"ex": "Deaths drop, births still high.",
"s": "b-25"
},
{
"q": "The demographic transition happened because of",
"o": [
"advances in medicine",
"better nutrition",
"better sanitation",
"all of these"
],
"a": 3,
"ex": "All lowered death rates.",
"s": "b-25"
},
{
"q": "The human population grew very fast over the last few thousand years mainly because",
"o": [
"technology helped humans overcome dangerous conditions",
"climate change let humans spread",
"limiting factors do not apply to humans",
"humans have few young that all survive"
],
"a": 0,
"ex": "Agriculture, medicine, sanitation.",
"s": "b-22"
},
{
"q": "Use Figure 2. Country X is most likely",
"o": [
"stable",
"going to shrink in a few decades",
"growing rapidly",
"growing very slowly"
],
"a": 2,
"ex": "Wide base.",
"s": "b-27",
"fig": "fig2"
},
{
"q": "Use Figure 2. Country X is most likely in which stage of the demographic transition?",
"o": [
"4",
"1",
"2",
"3"
],
"a": 2,
"ex": "Death rate low, birth rate high → stage 2.",
"s": "b-25",
"fig": "fig2"
},
{
"q": "Use Figure 2. Which country could shrink in the future?",
"o": [
"Country X",
"both",
"Country Y",
"neither"
],
"a": 2,
"ex": "Narrow base: fewer young than adults.",
"s": "b-27",
"fig": "fig2"
},
{
"q": "Use Figure 2. About how many females in Country Y are about 50 years old?",
"o": [
"18 million",
"30 million",
"600,000",
"6 million"
],
"a": 3,
"ex": "Bar at age 50 reaches ~6 million.",
"s": "b-26",
"fig": "fig2"
},
{
"q": "Use Figure 2. Country Y is most likely in which stage?",
"o": [
"1",
"2",
"3",
"4"
],
"a": 3,
"ex": "Low birth and death rates; narrow base.",
"s": "b-25",
"fig": "fig2"
},
{
"q": "The U.S. age structure, with nearly equal numbers in each age group, shows a population that is",
"o": [
"stable",
"expanding rapidly",
"going extinct",
"in stage 1"
],
"a": 0,
"ex": "Straight sides = stable.",
"s": "b-26"
},
{
"q": "Thomas Malthus predicted that human growth would be limited by",
"o": [
"the demographic transition",
"too much food",
"immigration",
"famine and disease"
],
"a": 3,
"ex": "Population grows faster than food supply.",
"s": "b-24"
},
{
"q": "Predicting future world population depends on",
"o": [
"each country's age structure",
"advances in medicine",
"how common diseases are",
"all of these"
],
"a": 3,
"ex": "See Future Populations slide.",
"s": "b-29"
}
]
}
];
