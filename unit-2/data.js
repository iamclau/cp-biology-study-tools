const UNIT_FIGS = {};
const KEY1 = "Key: 1a Animal → go to 2 · 1b Not an animal → Pinus ponderosa · 2a Has wings → go to 3 · 2b No wings → go to 4 · 3a Feathers → Serinus canaria · 3b No feathers → Ochlerotatus taeniorhynchus · 4a Lives in water → go to 5 · 4b Lives on land → Canis familiaris · 5a Razor-sharp teeth → Carcharodon carcharias · 5b Pegged, pointy teeth → Tursiops truncatus.";
const KEY2 = "Key: 1a Has a shell → go to 2 · 1b No shell → go to 3 · 2a Coiled shell → Curvata · 2b Two-part shell → Geminata · 3a Jointed legs → Articulata · 3b No legs → Mollina.";
const TOPICS = [
{
  id:"life", title:"Characteristics of Life & Species",
  blurb:"What all living things share; what counts as a species",
  slides:["u2-02","u2-03","u2-20"],
  qs:[
    {q:"Which is a characteristic of ALL living things?", o:["Photosynthesis","Being made of more than one cell","Containing genetic material","Moving from place to place"], a:2, ex:"All living things have genetic material (DNA). Many are single-celled, don't photosynthesize, or don't move.", s:"u2-02"},
    {q:"A horse and a donkey produce a mule, which cannot reproduce. This shows that horses and donkeys:", o:["are the same species because they produced offspring","are different species because the offspring is not fertile","are the same species because the mule is healthy","are in different kingdoms"], a:1, ex:"Species = can produce FERTILE offspring.", s:"u2-02"},
    {q:"A structure grows, uses stored energy and responds to light. Which characteristic of life is NOT shown?", o:["growth","using energy","response to the environment","reproduction"], a:3, ex:"Growth, energy use and response are shown. Reproduction is not.", s:"u2-03"},
    {q:"Which is NOT a characteristic shared by all living things?", o:["made of cells","has genetic material","photosynthesis","reproduction"], a:2, ex:"Only some organisms photosynthesize.", s:"u2-02"},
    {q:"Animals A and B produce fertile offspring. Animals B and C produce sterile offspring. Which are the same species?", o:["A and B","B and C","A and C","all three"], a:0, ex:"Fertile offspring → same species.", s:"u2-02"},
    {q:"Maintaining a stable internal environment is called:", o:["metabolism","homeostasis","adaptation","reproduction"], a:1, ex:"Homeostasis = keeping internal conditions stable.", s:"u2-03"}
  ]
},
{
  id:"cells", title:"Cell Types & Getting Food",
  blurb:"Prokaryotic vs. eukaryotic; autotroph vs. heterotroph",
  slides:["u2-11","u2-13","u2-17"],
  qs:[
    {q:"A mushroom absorbs nutrients from a decaying log. The mushroom is:", o:["an autotroph","a producer","a heterotroph","a prokaryote"], a:2, ex:"Heterotroph = gets food from other organisms.", s:"u2-17"},
    {q:"Prokaryotic cells:", o:["have a nucleus and membrane-bound organelles","have no nucleus and no membrane-bound organelles","are only found in animals","are always multicellular"], a:1, ex:"Prokaryote = no nucleus (Bacteria, Archaea).", s:"u2-13"},
    {q:"Which domain is made of eukaryotes?", o:["Bacteria","Archaea","Eukarya","none of them"], a:2, ex:"Eukarya = cells with a nucleus.", s:"u2-11"},
    {q:"An organism that makes its own food is:", o:["an autotroph","a heterotroph","a decomposer","a parasite"], a:0, ex:"Autotroph = makes its own food.", s:"u2-18"},
    {q:"An organism made of more than one cell is:", o:["unicellular","multicellular","prokaryotic","a virus"], a:1, ex:"Multicellular = many cells.", s:"u2-11"}
  ]
},
{
  id:"history", title:"History of Classification",
  blurb:"Aristotle, John Ray and Linnaeus; why we classify",
  slides:["u2-04","u2-21","u2-22","u2-25","u2-26","u2-27","u2-28"],
  qs:[
    {q:"Who first divided organisms into plants and animals and then grouped them by habitat?", o:["Linnaeus","Ray","Aristotle","Darwin"], a:2, ex:"Aristotle: plants/animals, then land, sea, air.", s:"u2-25"},
    {q:"Which statement about the history of classification is correct?", o:["John Ray is the father of taxonomy","John Ray was the first to classify plants using Latin as the official language","Aristotle created binomial nomenclature","Linnaeus grouped organisms by habitat"], a:1, ex:"Ray first used Latin for naming plants.", s:"u2-26"},
    {q:"True or false: John Ray is the father of taxonomy.", o:["True","False"], a:1, ex:"False. Linnaeus is the father of taxonomy.", s:"u2-27"},
    {q:"Linnaeus is known for:", o:["grouping organisms by habitat","binomial nomenclature (two-word names)","discovering cells","the theory of evolution"], a:1, ex:"Linnaeus = binomial nomenclature, father of taxonomy.", s:"u2-27"},
    {q:"Why are scientific names written in Latin?", o:["It is the newest language","Latin is universal and unchanging","Only scientists in Italy name organisms","It is shorter"], a:1, ex:"Latin doesn't change, and scientists everywhere use it.", s:"u2-24"},
    {q:"Classification is also known as:", o:["taxonomy","ecology","genetics","anatomy"], a:0, ex:"Taxonomy = classifying and naming organisms.", s:"u2-21"},
    {q:"Which is a benefit of classifying organisms?", o:["It prevents misnomers like \"starfish\" and \"jellyfish\"","It makes organisms evolve","It gives each organism many names","It replaces Latin"], a:0, ex:"Classifying names organisms accurately and uniformly.", s:"u2-22"}
  ]
},
{
  id:"ranks", title:"Levels of Classification",
  blurb:"Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species",
  slides:["u2-08","u2-09","u2-32","u2-07"],
  qs:[
    {q:"Which list is in order from broadest to most specific?", o:["Kingdom → Phylum → Class → Order","Family → Order → Class → Phylum","Species → Genus → Family → Order","Genus → Family → Species → Domain"], a:0, ex:"Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species.", s:"u2-32"},
    {q:"Two organisms in the same order must also be in the same:", o:["genus","family","class","species"], a:2, ex:"Same order → also same class, phylum, kingdom, domain (all broader levels).", s:"u2-08"},
    {q:"Which level contains the greatest diversity of organisms?", o:["species","genus","family","kingdom"], a:3, ex:"Broader level → more different organisms.", s:"u2-08"},
    {q:"Which level contains the most closely related species?", o:["genus","family","order","phylum"], a:0, ex:"Genus is the most specific level that holds several species.", s:"u2-08"},
    {q:"Two organisms share the same genus. Two others share only a phylum. Which pair is more closely related?", o:["the pair in the same genus","the pair in the same phylum","they are equally related","cannot tell"], a:0, ex:"The more levels they share, the more closely related.", s:"u2-08"},
    {q:"A taxon is:", o:["a category into which related organisms are placed","a type of cell","a scientist who names organisms","a domain"], a:0, ex:"Taxon (plural taxa) = a classification group.", s:"u2-32"},
    {type:"label", q:"Click each level and type its name (broadest at the top).", img:"diagrams/ranks.svg", kind:"word",
     bank:["class","domain","family","genus","kingdom","order","phylum","species"],
     blanks:[{x:50,y:8.6,ans:["domain"],show:"Domain"},{x:50,y:20.5,ans:["kingdom"],show:"Kingdom"},{x:50,y:32.4,ans:["phylum"],show:"Phylum"},{x:50,y:44.3,ans:["class"],show:"Class"},{x:50,y:56.2,ans:["order"],show:"Order"},{x:50,y:68.1,ans:["family"],show:"Family"},{x:50,y:80,ans:["genus"],show:"Genus"},{x:50,y:91.9,ans:["species"],show:"Species"}],
     ex:"Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species.", s:"u2-32"}
  ]
},
{
  id:"naming", title:"Scientific Names",
  blurb:"Binomial nomenclature, capitalization and italics, why common names are misleading",
  slides:["u2-05","u2-06","u2-23","u2-24","u2-29","u2-30","u2-31"],
  qs:[
    {q:"In Canis lupus (gray wolf), the species epithet is:", o:["Canis","lupus","gray","wolf"], a:1, ex:"First word = genus. Second word = species epithet.", s:"u2-05"},
    {q:"Which scientific name is typed correctly?", o:["quercus alba","Quercus alba (in italics)","Quercus Alba","QUERCUS ALBA"], a:1, ex:"Genus capitalized, species lowercase, italicized (underlined when handwritten).", s:"u2-29"},
    {q:"Ursus americanus (black bear) is most closely related to:", o:["Ursus arctos","Canis lupus","Rana pipiens","Homo sapiens"], a:0, ex:"Same genus (Ursus) → most closely related.", s:"u2-30"},
    {q:"True or false: all new scientific names must be approved by an International Naming Congress.", o:["True","False"], a:1, ex:"False.", s:"u2-31"},
    {q:"Common names are not useful to scientists because they:", o:["are written in Latin","can apply to more than one organism","are always too long","require a dichotomous key"], a:1, ex:"One common name can mean different organisms in different places.", s:"u2-06"},
    {q:"Which correctly writes the scientific name of a house cat?", o:["felis catus","Felis Catus","Felis catus (italic, or underlined by hand)","FELIS CATUS"], a:2, ex:"Genus capitalized, species lowercase, italic or underlined.", s:"u2-29"},
    {q:"Why do scientists use scientific names instead of common names?", o:["Scientific names are universal; common names vary by region","Common names are in Latin","Scientific names are easier to spell","Common names are illegal"], a:0, ex:"One universal name per species.", s:"u2-23"},
    {q:"Which two bears are most closely related?", o:["Ailuropoda melanoleuca and Ursus maritimus","Ursus maritimus and Ursus arctos","Ailuropoda melanoleuca and Ursus arctos","all three equally"], a:1, ex:"Polar bear and grizzly share the genus Ursus.", s:"u2-30"}
  ]
},
{
  id:"domains", title:"The Three Domains",
  blurb:"Bacteria, Archaea and Eukarya",
  slides:["u2-10","u2-11","u2-12","u2-14","u2-15"],
  qs:[
    {q:"Which is NOT a domain?", o:["Prokarya","Bacteria","Archaea","Eukarya"], a:0, ex:"The three domains are Bacteria, Archaea and Eukarya.", s:"u2-10"},
    {q:"A single-celled organism with no nucleus lives in an acidic hot spring and has no peptidoglycan. Its domain is:", o:["Bacteria","Archaea","Eukarya","Protista"], a:1, ex:"No nucleus + no peptidoglycan + extreme environment → Archaea.", s:"u2-14"},
    {q:"Which domain has cell walls made of peptidoglycan?", o:["Bacteria","Archaea","Eukarya","all three"], a:0, ex:"Bacteria have peptidoglycan; Archaea do not.", s:"u2-12"},
    {q:"Domain Eukarya includes:", o:["only animals","protists, fungi, plants and animals","bacteria and archaea","only single-celled organisms"], a:1, ex:"Eukarya = Protista, Fungi, Plantae, Animalia.", s:"u2-15"},
    {q:"Archaea are called extremophiles because they:", o:["are very large","can live in extreme environments","eat other organisms","have a nucleus"], a:1, ex:"Hot springs, salty lakes, acidic water.", s:"u2-14"}
  ]
},
{
  id:"kingdoms", title:"Kingdoms of Eukarya",
  blurb:"Protista, Fungi, Plantae and Animalia",
  slides:["u2-15","u2-16","u2-17","u2-18","u2-19"],
  qs:[
    {q:"Which kingdom is mostly microscopic single-celled eukaryotes that can be plant-like, animal-like or fungus-like?", o:["Bacteria","Protista","Fungi","Plantae"], a:1, ex:"Protists: plant-like, animal-like and fungus-like groups.", s:"u2-16"},
    {q:"An organism has no roots, flowers or leaves, absorbs organic material and cannot move. Its kingdom is:", o:["Plantae","Animalia","Fungi","Bacteria"], a:2, ex:"Fungi absorb nutrients and lack motility.", s:"u2-17"},
    {q:"Fungi play which role in ecosystems?", o:["producers","decomposers","predators","pollinators"], a:1, ex:"Fungi absorb nutrients from dead matter → decomposers.", s:"u2-17"},
    {q:"Plant cell walls are made of:", o:["peptidoglycan","chitin","cellulose","protein"], a:2, ex:"Plants: multicellular with cellulose cell walls.", s:"u2-18"},
    {q:"All animals are:", o:["autotrophs","multicellular heterotrophs","prokaryotes","decomposers"], a:1, ex:"Animals = multicellular eukaryotes that eat other organisms.", s:"u2-19"}
  ]
},
{
  id:"keys", title:"Dichotomous Keys",
  blurb:"Using a key with paired choices to identify an organism",
  slides:["u2-07"],
  qs:[
    {q:KEY1+" An animal with no wings that lives in water and has razor-sharp teeth is:", o:["Canis familiaris","Tursiops truncatus","Carcharodon carcharias","Ochlerotatus taeniorhynchus"], a:2, ex:"1a → 2b → 4a → 5a: Carcharodon carcharias.", s:"u2-07"},
    {q:KEY1+" An animal with wings and feathers is:", o:["Serinus canaria","Ochlerotatus taeniorhynchus","Pinus ponderosa","Canis familiaris"], a:0, ex:"1a → 2a → 3a: Serinus canaria.", s:"u2-07"},
    {q:KEY1+" An organism that is not an animal is:", o:["Tursiops truncatus","Pinus ponderosa","Canis familiaris","Serinus canaria"], a:1, ex:"1b: Pinus ponderosa.", s:"u2-07"},
    {q:KEY2+" Organism W has a coiled shell. It is:", o:["Curvata","Geminata","Articulata","Mollina"], a:0, ex:"1a → 2a: Curvata.", s:"u2-07"},
    {q:KEY2+" Organism X has no shell and jointed legs. It is:", o:["Curvata","Geminata","Articulata","Mollina"], a:2, ex:"1b → 3a: Articulata.", s:"u2-07"},
    {q:KEY2+" Organism Y has a two-part shell. It is:", o:["Curvata","Geminata","Articulata","Mollina"], a:1, ex:"1a → 2b: Geminata.", s:"u2-07"}
  ]
}
];
