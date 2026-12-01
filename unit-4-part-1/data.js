const TOPICS = [
{
  id: "energy-basics",
  title: "What Energy Is",
  blurb: "Definition of energy, conservation of energy, potential vs. kinetic",
  slides: ["en-02","en-03","en-05"],
  qs: [
    {src:"Study Guide #1", q:"According to the law of conservation of energy, energy:", o:["is destroyed each time it is used","is created by producers during photosynthesis","can be recycled through a food chain","cannot be created or destroyed, only changed from one form to another"], a:3, ex:"Energy cannot be created or destroyed; it only changes form.", s:"en-02"},
    {src:"Study Guide #2", q:"Which is an example of potential energy?", o:["a stretched rubber band","a rolling soccer ball","wind turning a turbine","a running cheetah"], a:0, ex:"Potential energy = stored energy. The others are motion (kinetic).", s:"en-03"},
    {src:"Extra", q:"Which is an example of kinetic energy?", o:["a boulder at the top of a cliff","a sandwich in your lunch","wind blowing through trees","a stretched bow"], a:2, ex:"Kinetic energy = energy of motion. Wind is moving air.", s:"en-03"},
    {src:"Extra", q:"Every time energy changes from one form to another, some of it is given off as:", o:["light","heat","nuclear energy","electrical energy"], a:1, ex:"Every energy change gives off heat.", s:"en-02"}
  ]
},
{
  id: "energy-forms",
  title: "Forms of Energy & Energy Changes",
  blurb: "The six forms of energy; energy changes in order (flashlight, Sun → plant → animal)",
  slides: ["en-04","en-05","en-06","en-07","en-08","en-09"],
  qs: [
    {src:"Study Guide #3", q:"Which shows the energy changes in a flashlight, in order?", o:["chemical → electrical → light and heat","electrical → chemical → light and heat","nuclear → light → chemical","light → electrical → chemical"], a:0, ex:"Battery (chemical) → wire (electrical) → bulb (light + heat).", s:"en-06"},
    {src:"Study Guide #4", q:"Fusion in the nuclei of atoms in the Sun releases energy that reaches Earth as sunlight. This energy change is:", o:["chemical → light","nuclear → light","light → chemical","thermal → nuclear"], a:1, ex:"Fusion in the nucleus (nuclear) → sunlight (light).", s:"en-06"},
    {src:"Extra", q:"A plant uses sunlight to make glucose during photosynthesis. This energy change is:", o:["light → chemical","chemical → light","chemical → mechanical","heat → chemical"], a:0, ex:"Light energy is stored in the bonds of glucose (chemical).", s:"en-07"},
    {src:"Extra", q:"A rabbit runs away from a fox using energy from the food it ate. This energy change is:", o:["light → chemical","nuclear → mechanical","chemical → mechanical + heat","mechanical → chemical"], a:2, ex:"Food (chemical) → running (mechanical) + heat.", s:"en-06"},
    {src:"Extra", q:"Energy stored in the bonds of food and fuel is which form of energy?", o:["nuclear","electrical","mechanical","chemical"], a:3, ex:"Chemical energy is stored in chemical bonds.", s:"en-04"}
  ]
},
{
  id: "levels",
  title: "Levels of Organization",
  blurb: "Quark → subatomic particle → atom → … → biosphere → ecosphere",
  slides: ["en-10","en-11","en-12","en-13","en-14","en-15","en-16","en-17","en-18","en-19","en-20","en-21","en-22","en-23","en-24"],
  qs: [
    {src:"Study Guide #5", q:"Which list is in order from smallest to largest?", o:["quark, atom, subatomic particle, molecule, cell","atom, subatomic particle, quark, cell, molecule","quark, subatomic particle, atom, molecule, cell","subatomic particle, quark, atom, cell, molecule"], a:2, ex:"Quark → subatomic particle → atom → molecule → cell.", s:"en-10"},
    {src:"Extra", q:"Which level comes right after \"organism\"?", o:["system","community","population","tissue"], a:2, ex:"Organism → population → community → ecosystem.", s:"en-20"},
    {src:"Extra", q:"A group of different kinds of tissues working together to do one job is:", o:["a cell","an organ","a system","a population"], a:1, ex:"Different tissues working together = organ.", s:"en-17"},
    {src:"Extra", q:"Which is the largest level of organization?", o:["ecosphere","biosphere","ecosystem","community"], a:0, ex:"Ecosphere (14) = all ecosystems of the world.", s:"en-24"}
  ]
},
{
  id: "ecology",
  title: "Ecology: Populations, Communities & Ecosystems",
  blurb: "Population vs. community vs. ecosystem; biotic vs. abiotic factors",
  slides: ["en-20","en-21","en-22","en-25","en-26","en-27","en-28"],
  qs: [
    {src:"Study Guide #6", q:"A pond's fish, frogs, insects, plants and bacteria, together with its water, sunlight and mud, make up:", o:["a population","a community","the biosphere","an ecosystem"], a:3, ex:"Community + nonliving parts = ecosystem.", s:"en-22"},
    {src:"Study Guide #7", q:"Which is an abiotic factor in a forest ecosystem?", o:["a mushroom","soil pH","a fallen log","bacteria in the soil"], a:1, ex:"Abiotic = never alive. A fallen log was once alive (biotic).", s:"en-28"},
    {src:"Extra", q:"All the bullfrogs living in one pond at the same time make up:", o:["a population","a community","an ecosystem","a biosphere"], a:0, ex:"Population = one species, same place, same time.", s:"en-20"},
    {src:"Extra", q:"Which is a biotic factor?", o:["temperature","sunlight","a dead leaf","water currents"], a:2, ex:"Biotic = living or once-living.", s:"en-28"}
  ]
},
{
  id: "producers-consumers",
  title: "Producers & Consumers",
  blurb: "Autotrophs vs. heterotrophs; photosynthesis vs. chemosynthesis; herbivore, carnivore, omnivore, detritivore",
  slides: ["en-29","en-30","en-31","en-32"],
  qs: [
    {src:"Study Guide #8", q:"Bacteria near deep-sea vents make food using energy stored in inorganic chemicals. No sunlight is used. This process is:", o:["photosynthesis","cellular respiration","decomposition","chemosynthesis"], a:3, ex:"Chemosynthesis = food from chemical energy, no sunlight.", s:"en-29"},
    {src:"Study Guide #9", q:"An earthworm feeds on dead leaves and animal remains. An earthworm is:", o:["an herbivore","a detritivore","a carnivore","a producer"], a:1, ex:"Detritivore = eats dead matter.", s:"en-32"},
    {src:"Extra", q:"Producers are also called:", o:["heterotrophs","detritivores","autotrophs","carnivores"], a:2, ex:"Autotroph = makes its own food.", s:"en-29"},
    {src:"Extra", q:"A bear eats berries, fish and insects. A bear is:", o:["an herbivore","a carnivore","an omnivore","a producer"], a:2, ex:"Omnivore = eats plants and animals.", s:"en-32"}
  ]
},
{
  id: "food-webs",
  title: "Food Chains & Food Webs",
  blurb: "What the arrows mean, trophic levels, primary–quaternary consumers, predicting changes",
  slides: ["en-33","en-34","en-35"],
  qs: [
    {src:"Study Guide #10", fig:"fig1", q:"In the food chain desert grass → grasshopper → lizard → snake → hawk, the snake is a:", o:["primary consumer","secondary consumer","tertiary consumer","quaternary consumer"], a:2, ex:"Grass (producer) → grasshopper (primary) → lizard (secondary) → snake (tertiary) → hawk (quaternary).", s:"en-33"},
    {src:"Study Guide #11", fig:"fig1", q:"When the hawk eats a kangaroo rat, the hawk is feeding at which trophic level?", o:["2nd","3rd","4th","5th"], a:1, ex:"Cactus (1st) → kangaroo rat (2nd) → hawk (3rd).", s:"en-35"},
    {src:"Study Guide #12", fig:"fig1", q:"A disease kills most of the lizards. Which change would most likely happen first?", o:["The grasshopper and ant populations decrease","The desert grass and cactus increase","The hawk population increases","The grasshopper and ant populations increase"], a:3, ex:"Fewer lizards → fewer grasshoppers and ants eaten → they increase.", s:"en-35"},
    {src:"Extra", q:"In a food chain or food web, the arrows point:", o:["from the organism that eats to the organism that is eaten","from the organism that is eaten to the organism that eats it","from the largest organism to the smallest","from the consumer back to the Sun"], a:1, ex:"Arrows point in the direction energy flows: eaten → eater.", s:"en-33"},
    {src:"Extra", fig:"fig1", q:"In Figure 1, which organisms are the producers?", o:["grasshopper and ant","desert grass and cactus","kangaroo rat and ant","hawk and snake"], a:1, ex:"Producers make their own food; no arrows point into them.", s:"en-33"},
    {src:"Extra", fig:"fig1", q:"In Figure 1, the kangaroo rat is a:", o:["producer","primary consumer","secondary consumer","tertiary consumer"], a:1, ex:"Kangaroo rat eats cactus (producer) → primary consumer.", s:"en-33"}
  ]
},
{
  id: "pyramids",
  title: "Ecological Pyramids & the 10% Rule",
  blurb: "Energy, biomass and numbers pyramids; 10% rule going up and down; percent of the producers' energy",
  slides: ["en-36","en-37","en-38","en-39","en-40","en-41"],
  qs: [
    {src:"Study Guide #13", q:"The producers in a field capture 40,000 kcal of energy. How much energy is available to the secondary consumers?", o:["4 kcal","40 kcal","400 kcal","4,000 kcal"], a:2, ex:"40,000 → 4,000 (primary) → 400 (secondary). Multiply by 0.10 going up.", s:"en-39"},
    {src:"Study Guide #14", q:"A tertiary consumer receives 25 kcal of energy. How much energy did the producers in its food chain contain?", o:["250 kcal","2,500 kcal","25,000 kcal","250,000 kcal"], a:2, ex:"25 → 250 → 2,500 → 25,000. Multiply by 10 going down.", s:"en-39"},
    {src:"Study Guide #15", q:"In a food chain with five trophic levels, what percent of the producers' energy reaches the fifth level?", o:["0.01%","0.1%","1%","10%"], a:0, ex:"100% → 10% → 1% → 0.1% → 0.01%.", s:"en-39"},
    {src:"Study Guide #16", q:"One oak tree can feed thousands of caterpillars. Which pyramid for this food chain would be narrowest at the bottom?", o:["the energy pyramid","the biomass pyramid","none of them","the pyramid of numbers"], a:3, ex:"1 tree, thousands of caterpillars → numbers pyramid is upside down. Energy pyramid never is.", s:"en-38"},
    {src:"Extra", q:"A rabbit population gets 300 kcal of energy from grass. How much energy is passed on to the foxes that eat the rabbits?", o:["3 kcal","30 kcal","300 kcal","3,000 kcal"], a:1, ex:"300 × 0.10 = 30 kcal.", s:"en-41"},
    {src:"Extra", q:"What happens to the other ~90% of the energy at each trophic level?", o:["It is stored in the soil","It is passed back down to the producers","It is used for life processes or lost as heat","It is destroyed"], a:2, ex:"~90% is used for life processes or lost as heat.", s:"en-39"}
  ]
},
{
  id: "water-cycle",
  title: "Energy Flow vs. Matter Cycling & the Water Cycle",
  blurb: "Energy flows one way, matter cycles; evaporation, transpiration, condensation, precipitation, runoff",
  slides: ["nc-01","nc-02","nc-03","nc-04","nc-05","nc-06"],
  qs: [
    {src:"Study Guide #17", fig:"fig2", q:"Which number shows transpiration?", o:["5","4","3","1"], a:0, ex:"Transpiration = water evaporating from plant leaves (arrow 5).", s:"nc-06"},
    {src:"Study Guide #18", fig:"fig2", q:"Which process happens at 2, where clouds form?", o:["evaporation","precipitation","condensation","runoff"], a:2, ex:"Condensation = water vapor cools into droplets (clouds).", s:"nc-05"},
    {src:"Study Guide #22", q:"A sealed aquarium holds water plants, snails and bacteria. It sits in a sunny window, and everything stays alive for years with nothing added. Which is the best explanation?", o:["Energy is recycled inside the aquarium, but matter must keep entering","Both energy and matter are recycled inside the aquarium","Matter is recycled inside the aquarium, but energy must keep entering as light","Neither energy nor matter is needed once the aquarium is sealed"], a:2, ex:"Matter cycles. Energy flows one way and leaves as heat, so light must keep entering.", s:"nc-02"},
    {src:"Extra", fig:"fig2", q:"In Figure 2, arrow 1 goes from the ocean up to the clouds. Which process is it?", o:["evaporation","runoff","precipitation","transpiration"], a:0, ex:"Evaporation = liquid water → water vapor.", s:"nc-05"},
    {src:"Extra", q:"Water flowing over the ground into streams, rivers and oceans is called:", o:["condensation","runoff","transpiration","evaporation"], a:1, ex:"Runoff = water flowing over land.", s:"nc-05"},
    {src:"Extra", q:"Which statement is correct?", o:["Energy cycles; matter flows one way","Both energy and matter flow one way","Energy flows one way; matter cycles","Both energy and matter cycle"], a:2, ex:"Energy: sunlight in, heat out. Matter: reused.", s:"nc-03"}
  ]
},
{
  id: "carbon-cycle",
  title: "The Carbon Cycle",
  blurb: "Photosynthesis, respiration, decomposition, fossil fuels, deforestation, volcanic activity",
  slides: ["nc-07","nc-08"],
  qs: [
    {src:"Extra", q:"Why do living things need carbon?", o:["It is the backbone of all organic molecules","It makes up 78% of the air","It is needed only to make bones and teeth","It is the main part of water"], a:0, ex:"Carbon is the backbone of carbohydrates, lipids, proteins and DNA.", s:"nc-07"},
    {src:"Extra", q:"Which process takes CO₂ OUT of the air?", o:["cellular respiration","decomposition","photosynthesis","burning fossil fuels"], a:2, ex:"Photosynthesis removes CO₂. The others add CO₂.", s:"nc-07"},
    {src:"Extra", q:"Which process returns CO₂ to the air?", o:["photosynthesis","cellular respiration","nitrogen fixation","condensation"], a:1, ex:"Cellular respiration releases CO₂.", s:"nc-08"},
    {src:"Extra", q:"Fossil fuels such as coal and oil formed from:", o:["volcanic rock","dead organisms buried over millions of years","nitrogen gas","ocean water"], a:1, ex:"Fossil fuels = remains of ancient organisms.", s:"nc-08"},
    {src:"Study Guide #25", q:"Deforestation raises the amount of CO₂ in the atmosphere because:", o:["trees release methane when they are cut","fewer trees are left to absorb CO₂, and burning the trees releases stored carbon","bare soil absorbs more sunlight than leaves","trees produce nitrogen gas"], a:1, ex:"Fewer trees absorb less CO₂; burning releases stored carbon.", s:"nc-07"}
  ]
},
{
  id: "nitrogen-phosphorus",
  title: "The Nitrogen & Phosphorus Cycles",
  blurb: "Nitrogen fixation, nitrification, denitrification, legumes; how phosphorus is different",
  slides: ["nc-09","nc-10","nc-11","nc-12","nc-13"],
  qs: [
    {src:"Study Guide #19", q:"Denitrification returns nitrogen to the atmosphere by changing:", o:["ammonia into nitrates","nitrates into nitrogen gas (N₂)","nitrogen gas into ammonia","proteins into ammonia"], a:1, ex:"Denitrifying bacteria: nitrates → N₂ gas.", s:"nc-09"},
    {src:"Study Guide #20", q:"A farmer plants soybeans, a legume, to improve the soil in a field. This works because:", o:["soybean leaves absorb nitrogen gas directly from the air","soybeans release phosphate from rocks","soybeans remove extra nitrates from the soil","bacteria living in the roots of legumes fix nitrogen, adding usable nitrogen to the soil"], a:3, ex:"Nitrogen-fixing bacteria in legume roots: N₂ → ammonia.", s:"nc-09"},
    {src:"Study Guide #21", q:"The phosphorus cycle is different from the water, carbon and nitrogen cycles because phosphorus:", o:["does not move through the atmosphere","is not needed by living things","cycles faster than any other nutrient","is never broken down by decomposers"], a:0, ex:"Phosphorus never enters the atmosphere. Slowest cycle.", s:"nc-11"},
    {src:"Extra", q:"Living things need nitrogen to make:", o:["glucose and starch","proteins (amino acids) and DNA","bones only","water"], a:1, ex:"Nitrogen is in amino acids (proteins) and DNA.", s:"nc-09"},
    {src:"Extra", q:"Nitrification is the step where bacteria change:", o:["N₂ gas into ammonia","ammonia into nitrites and then nitrates","nitrates into N₂ gas","nitrates into proteins"], a:1, ex:"Nitrifying bacteria: ammonia → nitrites → nitrates.", s:"nc-10"},
    {src:"Extra", q:"Phosphorus first enters soil and water when:", o:["lightning strikes","plants breathe it out","rain and wind break down (weather) rocks","bacteria pull it from the air"], a:2, ex:"Weathering and erosion of rocks release phosphate.", s:"nc-11"}
  ]
},
{
  id: "greenhouse",
  title: "The Greenhouse Effect & Global Warming",
  blurb: "Greenhouse gases, the enhanced greenhouse effect, evidence for global warming, reading a CO₂ graph",
  slides: ["nc-14","nc-15","nc-16","nc-17","nc-18","nc-19","nc-20","nc-21","nc-22"],
  qs: [
    {src:"Study Guide #23", q:"The greenhouse effect is:", o:["a natural process in which gases in the atmosphere trap heat and keep Earth warm","a hole in the ozone layer that lets in extra sunlight","the heating of Earth by volcanoes","the reflection of all sunlight back into space"], a:0, ex:"Greenhouse effect is natural; it keeps Earth warm enough for life.", s:"nc-16"},
    {src:"Study Guide #24", q:"Which gas is not a greenhouse gas?", o:["carbon dioxide (CO₂)","methane (CH₄)","water vapor (H₂O)","oxygen (O₂)"], a:3, ex:"CO₂, CH₄ and water vapor trap heat. O₂ does not.", s:"nc-17"},
    {src:"Study Guide #25", q:"Deforestation raises the amount of CO₂ in the atmosphere because:", o:["trees release methane when they are cut","fewer trees are left to absorb CO₂, and burning the trees releases stored carbon","bare soil absorbs more sunlight than leaves","trees produce nitrogen gas"], a:1, ex:"Fewer trees absorb less CO₂; burning releases stored carbon.", s:"nc-18"},
    {src:"Extra", q:"The ENHANCED greenhouse effect happens when:", o:["the Sun gives off more light","humans add extra greenhouse gases, so the atmosphere traps more heat","volcanoes stop erupting","plants make too much oxygen"], a:1, ex:"Humans add extra greenhouse gases → more heat trapped.", s:"nc-18"},
    {src:"Extra", q:"Since measurements began in 1958, the amount of CO₂ in the air has:", o:["stayed about the same","gone down every year","risen every year","risen and fallen at random"], a:2, ex:"CO₂: ~280 ppm (1750) → over 420 ppm today.", s:"nc-19"},
    {src:"Extra", q:"Which is evidence that supports global warming?", o:["glaciers are shrinking worldwide","the ozone layer is getting thicker","sea level is falling","Arctic sea ice covers more area than in 1980"], a:0, ex:"Evidence: shrinking glaciers, rising sea level, less Arctic sea ice.", s:"nc-20"}
  ]
}
];
