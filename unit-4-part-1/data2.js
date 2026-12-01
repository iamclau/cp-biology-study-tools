// Additional questions, appended to each topic in TOPICS (data.js)
const MORE = {
"energy-basics": [
  {src:"Extra", q:"Energy is the ability to:", o:["do work or cause change","make food","create matter","produce light only"], a:0, ex:"Energy = the ability to do work or cause change.", s:"en-02"},
  {src:"Extra", q:"Food energy is measured in:", o:["grams","Calories (kcal)","meters","degrees"], a:1, ex:"Energy is measured in joules (J); food energy in Calories (kcal).", s:"en-02"},
  {src:"Extra", q:"A boulder sitting at the top of a cliff has mostly:", o:["kinetic energy","potential energy","electrical energy","light energy"], a:1, ex:"Energy of position = potential energy.", s:"en-03"},
  {src:"Extra", q:"Two balls roll at the same speed. The heavier ball has:", o:["less kinetic energy","the same kinetic energy","more kinetic energy","no kinetic energy"], a:2, ex:"The faster and heavier an object, the more kinetic energy.", s:"en-03"},
  {src:"Extra", q:"A roller coaster car has the MOST kinetic energy:", o:["at the top of the hill","at the bottom of the hill","when it is stopped","before it starts"], a:1, ex:"Top of hill = max potential. Bottom = max kinetic.", s:"en-03"},
  {src:"Extra", q:"Which form of energy is KINETIC?", o:["chemical","nuclear","light","a stretched rubber band"], a:2, ex:"Kinetic forms: thermal, light, electrical, moving mechanical.", s:"en-05"}
],
"energy-forms": [
  {src:"Extra", q:"Energy of moving electric charges (electrons) is:", o:["nuclear","electrical","chemical","thermal"], a:1, ex:"Electrical = moving electrons (lightning, current in a wire).", s:"en-04"},
  {src:"Extra", q:"Lightning is an example of which form of energy?", o:["chemical","nuclear","electrical","mechanical"], a:2, ex:"Lightning = moving electric charges.", s:"en-04"},
  {src:"Extra", q:"A toaster changes energy from:", o:["electrical → thermal","thermal → electrical","chemical → light","nuclear → thermal"], a:0, ex:"Toaster: electrical → thermal.", s:"en-06"},
  {src:"Extra", q:"In a car engine, the energy in gasoline starts as:", o:["mechanical energy","light energy","chemical energy","electrical energy"], a:2, ex:"Car engine: chemical (gasoline) → thermal → mechanical.", s:"en-06"},
  {src:"Extra", q:"Almost all energy in living things starts as:", o:["heat from Earth's core","light from the Sun","chemical energy in soil","electrical energy"], a:1, ex:"Almost all energy in living things starts as sunlight.", s:"en-07"},
  {src:"Extra", q:"During cellular respiration, organisms:", o:["capture light energy","break down glucose to release usable energy (ATP)","make glucose from CO₂ and water","change nuclear energy into light"], a:1, ex:"Glucose + O₂ → CO₂ + H₂O + energy (ATP).", s:"en-07"}
],
"levels": [
  {src:"Extra", q:"Protons, neutrons and electrons are:", o:["quarks","atoms","subatomic particles","molecules"], a:2, ex:"Subatomic particles = protons, neutrons, electrons.", s:"en-12"},
  {src:"Extra", q:"Atoms chemically bonded together form:", o:["a cell","a molecule","a tissue","a quark"], a:1, ex:"Molecule = atoms chemically bonded (glucose, CO₂).", s:"en-14"},
  {src:"Extra", q:"A tissue is a group of:", o:["cells of the same kind","different organs","organisms of the same kind","molecules"], a:0, ex:"Tissue = cells of the same kind (muscle, nerve, fat).", s:"en-16"},
  {src:"Extra", q:"Which list is in order from smallest to largest?", o:["organ, tissue, system, organism","tissue, organ, system, organism","system, organ, tissue, organism","tissue, system, organ, organism"], a:1, ex:"Tissue → organ → system → organism.", s:"en-18"},
  {src:"Extra", q:"All the communities on planet Earth make up the:", o:["ecosystem","population","biosphere","organ system"], a:2, ex:"Biosphere = all communities on Earth.", s:"en-23"},
  {src:"Extra", q:"What is the smallest level of organization?", o:["atom","cell","quark","electron"], a:2, ex:"Quarks = smallest known bits of matter.", s:"en-11"}
],
"ecology": [
  {src:"Extra", q:"Ecology is the study of:", o:["only plants","interactions among organisms and their surroundings","rocks and minerals","the weather"], a:1, ex:"Ecology = interactions among organisms and with their abiotic surroundings.", s:"en-26"},
  {src:"Extra", q:"A species is a group of organisms that can:", o:["live in the same place","eat the same food","breed and produce fertile offspring","look the same"], a:2, ex:"Species = can breed and produce FERTILE offspring.", s:"en-20"},
  {src:"Extra", q:"All the deer, oak trees, squirrels and mushrooms in a forest make up:", o:["a population","a community","an ecosystem","an organism"], a:1, ex:"Community = all the populations (living things only).", s:"en-21"},
  {src:"Extra", q:"Which is an abiotic factor?", o:["temperature","a fallen log","fungi","dead leaves"], a:0, ex:"Temperature was never alive. The others are living or once-living.", s:"en-28"},
  {src:"Extra", q:"Ecologists use models when:", o:["an experiment would be too large or take too long","they want to observe animals","they need to count plants","no data exists"], a:0, ex:"Modeling = for experiments too large or too long to run.", s:"en-27"},
  {src:"Extra", q:"Which is often the first step for an ecologist?", o:["modeling","experimenting","observing","publishing"], a:2, ex:"Observing is often the first step.", s:"en-27"}
],
"producers-consumers": [
  {src:"Extra", q:"Organisms that cannot make their own food are called:", o:["autotrophs","producers","heterotrophs","plants"], a:2, ex:"Heterotroph = consumer; must eat other organisms.", s:"en-31"},
  {src:"Extra", q:"A snake that eats mice is a:", o:["herbivore","carnivore","producer","detritivore"], a:1, ex:"Carnivore = eats animals.", s:"en-32"},
  {src:"Extra", q:"A deer that eats only plants is a:", o:["herbivore","carnivore","omnivore","detritivore"], a:0, ex:"Herbivore = eats plants.", s:"en-32"},
  {src:"Extra", q:"Which organism is a producer?", o:["mushroom","cow","grass","earthworm"], a:2, ex:"Grass makes its own food by photosynthesis.", s:"en-29"},
  {src:"Extra", q:"Fungi, such as mushrooms, are:", o:["producers","consumers (heterotrophs)","autotrophs","abiotic factors"], a:1, ex:"Fungi cannot make their own food → consumers.", s:"en-31"},
  {src:"Extra", q:"Photosynthesis uses energy from:", o:["chemicals in deep-sea vents","the Sun","the soil","other animals"], a:1, ex:"Photosynthesis = sunlight. Chemosynthesis = chemicals.", s:"en-30"}
],
"food-webs": [
  {src:"Extra", q:"A food web is:", o:["one straight line of who eats whom","many connected food chains","a list of producers","a pyramid of energy"], a:1, ex:"Food web = all the food chains in an ecosystem, linked.", s:"en-35"},
  {src:"Extra", q:"Primary consumers are usually:", o:["herbivores","carnivores","producers","decomposers"], a:0, ex:"Primary consumers eat producers (herbivores).", s:"en-33"},
  {src:"Extra", q:"Decomposers and detritivores break down dead matter at:", o:["only the producer level","only the top level","every trophic level","no trophic level"], a:2, ex:"Decomposers work at every level.", s:"en-33"},
  {src:"Extra", q:"Energy in an ecosystem flows:", o:["heterotrophs → autotrophs → sun","sun → autotrophs → heterotrophs","sun → heterotrophs → autotrophs","in a circle"], a:1, ex:"Sun → autotrophs → heterotrophs, one direction.", s:"en-34"},
  {src:"Extra", fig:"fig1", q:"In Figure 1, which organisms does the snake eat?", o:["lizard and kangaroo rat","hawk and lizard","ant and grasshopper","cactus and kangaroo rat"], a:0, ex:"Arrows into the snake come from the lizard and the kangaroo rat.", s:"en-35"},
  {src:"Extra", fig:"fig1", q:"In Figure 1, a drought kills most of the cactus. Which animals are affected FIRST?", o:["hawk and snake","ant and kangaroo rat","grasshopper and lizard","lizard and snake"], a:1, ex:"The ant and kangaroo rat eat the cactus directly.", s:"en-35"},
  {src:"Extra", fig:"fig1", q:"In Figure 1, in the chain desert grass → grasshopper → lizard → hawk, the hawk is at which trophic level?", o:["2nd","3rd","4th","5th"], a:2, ex:"Grass (1st) → grasshopper (2nd) → lizard (3rd) → hawk (4th).", s:"en-35"}
],
"pyramids": [
  {src:"Extra", q:"The producers in a pond capture 50,000 kcal. How much energy reaches the primary consumers?", o:["500 kcal","5,000 kcal","50 kcal","45,000 kcal"], a:1, ex:"50,000 × 0.10 = 5,000 kcal.", s:"en-40"},
  {src:"Extra", q:"A hawk (tertiary consumer) gets 6 kcal. How much energy was in the producer level?", o:["60 kcal","600 kcal","6,000 kcal","60,000 kcal"], a:2, ex:"6 → 60 → 600 → 6,000 kcal.", s:"en-41"},
  {src:"Extra", q:"Grass 10,000 kcal → mouse → snake → hawk. How much energy reaches the hawk?", o:["1,000 kcal","100 kcal","10 kcal","1 kcal"], a:2, ex:"10,000 → 1,000 → 100 → 10 kcal.", s:"en-39"},
  {src:"Extra", q:"In a food chain with four trophic levels, what percent of the producers' energy reaches the 4th level?", o:["10%","1%","0.1%","0.01%"], a:2, ex:"100% → 10% → 1% → 0.1%.", s:"en-39"},
  {src:"Extra", q:"Biomass is:", o:["the total amount of living tissue in a trophic level","the number of organisms","the amount of sunlight","the energy lost as heat"], a:0, ex:"Biomass = total living tissue at a level (g / area).", s:"en-37"},
  {src:"Extra", q:"In most ecosystems, the greatest biomass is found:", o:["at the top of the pyramid","in the middle","at the base (producers)","in the decomposers only"], a:2, ex:"Most biomass is in the producers at the base.", s:"en-37"},
  {src:"Extra", q:"Why are there fewer hawks than mice in an ecosystem?", o:["Hawks eat less","Less energy is available at higher trophic levels","Hawks are producers","Mice make their own food"], a:1, ex:"Only ~10% passes up each level, so fewer top consumers can be fed.", s:"en-41"},
  {type:"label", src:"Extra", q:"Click each box and type the energy at that level (10% rule, going up).", img:"diagrams/pyramid-up.svg", kind:"number", unit:"kcal",
    blanks:[{x:65,y:68.9,ans:[6000],show:"6,000 kcal"},{x:65,y:50.6,ans:[600],show:"600 kcal"},{x:65,y:32.2,ans:[60],show:"60 kcal"},{x:65,y:13.9,ans:[6],show:"6 kcal"}],
    ex:"Multiply by 0.10 at each step up: 60,000 → 6,000 → 600 → 60 → 6.", s:"en-39"},
  {type:"label", src:"Extra", q:"Click each box and type the energy at that level (10% rule, going down).", img:"diagrams/pyramid-down.svg", kind:"number", unit:"kcal",
    blanks:[{x:65,y:32.2,ans:[50],show:"50 kcal"},{x:65,y:50.6,ans:[500],show:"500 kcal"},{x:65,y:68.9,ans:[5000],show:"5,000 kcal"},{x:65,y:87.2,ans:[50000],show:"50,000 kcal"}],
    ex:"Multiply by 10 at each step down: 5 → 50 → 500 → 5,000 → 50,000.", s:"en-39"}
],
"water-cycle": [
  {src:"Extra", q:"Precipitation is:", o:["water vapor forming clouds","water falling to Earth as rain, snow, sleet or hail","water flowing over land","water leaving plant leaves"], a:1, ex:"Precipitation = rain, snow, sleet, hail.", s:"nc-05"},
  {src:"Extra", fig:"fig2", q:"In Figure 2, which number shows precipitation?", o:["1","3","4","5"], a:1, ex:"Arrow 3 goes from the cloud down to the land.", s:"nc-06"},
  {src:"Extra", fig:"fig2", q:"In Figure 2, which number shows runoff?", o:["1","2","4","5"], a:2, ex:"Arrow 4 flows down the land into the ocean.", s:"nc-06"},
  {src:"Extra", q:"The water cycle is driven by:", o:["the Sun and gravity","the Moon","volcanoes","bacteria"], a:0, ex:"Driven by energy from the Sun and by gravity.", s:"nc-05"},
  {src:"Extra", q:"Which is a BIOLOGICAL process that moves matter?", o:["volcanic eruptions","erosion of rock","transpiration","weathering"], a:2, ex:"Biological = done by living things (transpiration, photosynthesis, respiration).", s:"nc-04"},
  {src:"Extra", q:"Energy leaves an ecosystem as:", o:["sunlight","heat","glucose","water"], a:1, ex:"Energy enters as sunlight and leaves as heat.", s:"nc-03"},
  {type:"label", src:"Extra", q:"Click each number and type the process.", img:"fig2.png", kind:"word",
    blanks:[{x:27.8,y:50,ans:["evaporation"],show:"Evaporation"},{x:58.7,y:17.5,ans:["condensation"],show:"Condensation"},{x:69,y:34.4,tag:"below",ans:["precipitation","rain"],show:"Precipitation"},{x:49.4,y:55,ans:["runoff","run off"],show:"Runoff"},{x:84,y:35.6,ans:["transpiration"],show:"Transpiration"}],
    extra:["photosynthesis","respiration","infiltration","groundwater","sublimation"],
    ex:"1 evaporation, 2 condensation, 3 precipitation, 4 runoff, 5 transpiration.", s:"nc-06"}
],
"carbon-cycle": [
  {src:"Extra", q:"Decomposers return carbon to the air when they:", o:["absorb sunlight","break down dead organisms","fix nitrogen","form clouds"], a:1, ex:"Decomposition releases CO₂.", s:"nc-07"},
  {src:"Extra", q:"Volcanic activity adds CO₂ to the air by:", o:["releasing carbon stored in rock","photosynthesis","absorbing heat","making fossil fuels"], a:0, ex:"Volcanoes and mining release carbon stored in rock.", s:"nc-07"},
  {src:"Extra", q:"Burning coal, oil and natural gas:", o:["removes CO₂ from the air","releases CO₂ into the air","turns CO₂ into oxygen","has no effect on carbon"], a:1, ex:"Burning fossil fuels releases stored carbon as CO₂.", s:"nc-07"},
  {src:"Extra", q:"Animals get carbon by:", o:["breathing in CO₂","eating plants or other animals","absorbing it from soil","photosynthesis"], a:1, ex:"Carbon passes to animals through eating.", s:"nc-08"},
  {type:"label", src:"Extra", q:"Click each number and type the process.", img:"diagrams/carbon.svg", kind:"word",
    blanks:[{x:24.2,y:30,ans:["photosynthesis"],show:"Photosynthesis"},{x:50,y:30.25,ans:["respiration","cellular respiration"],show:"Respiration"},{x:34.5,y:63.75,ans:["decomposition","decomposers","decomposer","decompose"],show:"Decomposition"},{x:69.5,y:62.5,ans:["burning fossil fuels","burning","combustion","burning fuels"],show:"Burning fossil fuels"},{x:76.9,y:29.5,ans:["volcanic activity","volcanoes","volcano","volcanic eruption","eruption","volcanic"],show:"Volcanic activity"}],
    extra:["evaporation","transpiration","deforestation","condensation","nitrogen fixation"],
    ex:"1 photosynthesis, 2 respiration, 3 decomposition, 4 burning fossil fuels, 5 volcanic activity.", s:"nc-08"}
],
"nitrogen-phosphorus": [
  {src:"Extra", q:"About what percent of the air is nitrogen gas (N₂)?", o:["21%","50%","78%","1%"], a:2, ex:"78% of the air is N₂.", s:"nc-09"},
  {src:"Extra", q:"Plants and animals cannot use nitrogen gas (N₂) directly. They depend on:", o:["bacteria that change N₂ into usable forms","volcanoes","the water cycle","photosynthesis"], a:0, ex:"Nitrogen-fixing bacteria change N₂ into ammonia.", s:"nc-09"},
  {src:"Extra", q:"Besides bacteria, what else can fix nitrogen?", o:["rain","lightning","wind","fire"], a:1, ex:"Lightning can also fix nitrogen.", s:"nc-09"},
  {src:"Extra", q:"Animals get nitrogen by:", o:["breathing it in","eating plants","absorbing it through skin","fixing it themselves"], a:1, ex:"Plants absorb nitrates; animals eat plants.", s:"nc-09"},
  {src:"Extra", q:"Decomposers return nitrogen from wastes and dead bodies to the soil as:", o:["N₂ gas","nitrates","ammonia","phosphate"], a:2, ex:"Decomposers → ammonia.", s:"nc-09"},
  {src:"Extra", q:"Phosphorus is needed to make:", o:["DNA, RNA, ATP, bones and teeth","only glucose","only proteins","oxygen gas"], a:0, ex:"Phosphorus: DNA, RNA, ATP, cell membranes, bones, teeth.", s:"nc-11"},
  {src:"Extra", q:"Extra fertilizer washes into a lake. This causes:", o:["fewer algae","algal blooms","more nitrogen gas in the air","colder water"], a:1, ex:"Fertilizer runoff → algal blooms.", s:"nc-11"},
  {src:"Extra", q:"Which is the slowest nutrient cycle?", o:["water","carbon","nitrogen","phosphorus"], a:3, ex:"Phosphorus = slowest (rock cycle, millions of years).", s:"nc-11"},
  {type:"label", src:"Extra", q:"Click each number and type the step of the nitrogen cycle.", img:"diagrams/nitrogen.svg", kind:"word",
    bank:["absorption by roots","decomposers","denitrification","nitrification","nitrogen fixation"],
    blanks:[{x:31.2,y:30,ans:["nitrogen fixation","fixation","nitrogen fixing"],show:"Nitrogen fixation"},{x:29.9,y:50,tag:"below",ans:["nitrification"],show:"Nitrification"},{x:70.3,y:50,tag:"below",ans:["absorption by roots","absorption","absorbed by roots","absorbed","roots","uptake"],show:"Absorption by roots"},{x:14.5,y:67.3,ans:["decomposers","decomposer","decomposition","ammonification"],show:"Decomposers"},{x:52.6,y:29.75,ans:["denitrification"],show:"Denitrification"}],
    ex:"1 nitrogen fixation, 2 nitrification, 3 absorption by roots, 4 decomposers, 5 denitrification.", s:"nc-10"}
],
"greenhouse": [
  {src:"Extra", q:"Sunlight warms Earth's surface. The warm surface gives off heat as:", o:["ultraviolet light","infrared energy","visible light","sound"], a:1, ex:"The surface gives off heat (infrared); greenhouse gases absorb it.", s:"nc-16"},
  {src:"Extra", q:"Without the greenhouse effect, Earth would be:", o:["much colder (about −18 °C)","much hotter","the same temperature","covered in clouds"], a:0, ex:"Without it: about −18 °C instead of about 15 °C.", s:"nc-16"},
  {src:"Extra", q:"Which is a major source of methane (CH₄)?", o:["solar panels","livestock (cows) and landfills","volcanoes only","the ocean's waves"], a:1, ex:"Methane: wetlands, livestock, rice farming, landfills.", s:"nc-17"},
  {src:"Extra", q:"Global warming is:", o:["daily changes in weather","the long-term rise in Earth's average surface temperature","a hole in the ozone layer","the greenhouse effect"], a:1, ex:"Global warming = long-term rise in average surface temperature.", s:"nc-18"},
  {src:"Extra", q:"Air bubbles trapped in ancient ice cores show that:", o:["CO₂ and temperature rise and fall together","CO₂ has never changed","temperature has never changed","ice cores have no air"], a:0, ex:"Ice cores: CO₂ and temperature rise and fall together.", s:"nc-20"},
  {src:"Extra", q:"Warm ocean water causes corals to expel their algae. This is called:", o:["eutrophication","coral bleaching","denitrification","succession"], a:1, ex:"Coral bleaching = mutualism between coral and algae breaks down.", s:"nc-21"},
  {src:"Extra", q:"Which action reduces greenhouse gas emissions?", o:["cutting down forests","switching to solar and wind energy","burning more coal","sending more food to landfills"], a:1, ex:"Renewable energy, efficiency, reforestation, less waste.", s:"nc-22"}
]
};
for (const t of TOPICS) if (MORE[t.id]) t.qs.push(...MORE[t.id]);

const SG_FR = {
"pyramids": [
  {src:"Study Guide FR #1b", q:"Algae → mayflies → sunfish → pike → bald eagle. What percent of the algae's energy reaches the bald eagle?", o:["10%","1%","0.1%","0.01%"], a:3, ex:"Four steps up: 100% → 10% → 1% → 0.1% → 0.01%.", s:"en-39"},
  {src:"Study Guide FR #1c", q:"The mayflies have a biomass of 4,500 kg. Biomass follows the 10% rule. What biomass of pike can the river support?", o:["450 kg","45 kg","4.5 kg","45,000 kg"], a:1, ex:"Mayflies 4,500 → sunfish 450 → pike 45 kg.", s:"en-37"},
  {src:"Study Guide FR #1d", q:"How many kcal of algae are needed to give the pike 150 kcal?", o:["1,500 kcal","15,000 kcal","150,000 kcal","1,500,000 kcal"], a:2, ex:"Pike 150 → sunfish 1,500 → mayflies 15,000 → algae 150,000 kcal.", s:"en-39"},
  {src:"Study Guide FR #1e", q:"Why does a river hold far fewer bald eagles than mayflies?", o:["Eagles eat less","Only about 10% of energy passes up each level, so little energy reaches the top","Mayflies are producers","Eagles live longer"], a:1, ex:"Less energy at higher levels → fewer top consumers.", s:"en-39"}
],
"nitrogen-phosphorus": [
  {src:"Study Guide FR #3b", q:"Which bacteria change N₂ gas into ammonia (step 1)?", o:["nitrogen-fixing bacteria","nitrifying bacteria","denitrifying bacteria","decomposers"], a:0, ex:"Nitrogen fixation → nitrogen-fixing bacteria.", s:"nc-09"},
  {src:"Study Guide FR #3b", q:"Which bacteria change ammonia into nitrites and nitrates (step 2)?", o:["nitrogen-fixing bacteria","nitrifying bacteria","denitrifying bacteria","photosynthetic bacteria"], a:1, ex:"Nitrification → nitrifying bacteria.", s:"nc-10"},
  {src:"Study Guide FR #3b", q:"Which bacteria return nitrogen to the air as N₂ (step 5)?", o:["nitrogen-fixing bacteria","nitrifying bacteria","denitrifying bacteria","legumes"], a:2, ex:"Denitrification → denitrifying bacteria.", s:"nc-10"},
  {src:"Study Guide FR #3d", q:"Extra nitrate fertilizer washes into a lake. What happens?", o:["Algae die, oxygen rises, fish increase","Algae bloom, then decompose; dissolved oxygen drops and fish die","Nothing changes","The lake freezes"], a:1, ex:"Algal bloom → decomposers use up oxygen → fish die.", s:"nc-09"}
],
"carbon-cycle": [
  {src:"Study Guide FR #5b", q:"A carbon atom in CO₂ inside the sealed jar moves into the plant, then a snail, then back to the air. Which processes, in order?", o:["respiration → eating → photosynthesis","photosynthesis → eating → respiration","decomposition → photosynthesis → eating","eating → photosynthesis → respiration"], a:1, ex:"Plant takes in CO₂ (photosynthesis) → snail eats plant → snail releases CO₂ (respiration).", s:"nc-08"},
  {src:"Study Guide FR #5c", q:"The sealed jar is moved into a dark closet. Over the next few weeks:", o:["the plant grows faster","the plant can't photosynthesize and dies, then the snails die","nothing changes because matter recycles","the snails start photosynthesizing"], a:1, ex:"No light → no energy entering → food chain collapses.", s:"nc-02"}
],
"water-cycle": [
  {src:"Study Guide FR #5a", q:"How does matter move through an ecosystem?", o:["It flows one way and leaves as heat","It cycles and is reused","It is created by producers","It is destroyed by consumers"], a:1, ex:"Matter cycles. Energy flows one way.", s:"nc-02"},
  {src:"Study Guide FR #5a", q:"When energy leaves the food chain, it is in the form of:", o:["light","heat","glucose","CO₂"], a:1, ex:"Energy leaves as heat.", s:"nc-03"}
],
"greenhouse": [
  {src:"Study Guide FR #4b", q:"CO₂ was 317 ppm in 1960 and 414 ppm in 2020. What is the percent change?", o:["about 23%","about 31%","about 97%","about 131%"], a:1, ex:"(414 − 317) ÷ 317 × 100 ≈ 31%.", s:"nc-19"},
  {src:"Study Guide FR #4c", q:"Which two human activities explain the rise in CO₂?", o:["recycling and composting","burning fossil fuels and deforestation","planting trees and using solar power","volcanoes and lightning"], a:1, ex:"Burning fossil fuels + cutting/burning forests.", s:"nc-18"},
  {src:"Study Guide FR #4d", q:"How does more CO₂ in the air raise Earth's average temperature?", o:["CO₂ blocks sunlight from reaching Earth","CO₂ absorbs heat given off by Earth's surface and sends it back","CO₂ makes the Sun hotter","CO₂ melts ice directly"], a:1, ex:"More greenhouse gas → more heat trapped.", s:"nc-16"},
  {src:"Study Guide FR #4e", q:"Which is evidence that supports global warming?", o:["rising sea level","more Arctic sea ice","thicker glaciers","falling CO₂"], a:0, ex:"Rising sea level, melting ice, warmer temperatures.", s:"nc-20"}
]
};
for (const t of TOPICS) if (SG_FR[t.id]) {
  const extras = t.qs.filter(q=>!q.src.startsWith('Study'));
  const sg = t.qs.filter(q=>q.src.startsWith('Study'));
  t.qs.length = 0; t.qs.push(...sg, ...SG_FR[t.id], ...extras);
}
// study-guide questions first in every topic
for (const t of TOPICS) { const sg=t.qs.filter(q=>q.src.startsWith('Study')); const ex=t.qs.filter(q=>!q.src.startsWith('Study')); t.qs.length=0; t.qs.push(...sg,...ex); }
