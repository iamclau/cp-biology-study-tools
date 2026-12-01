const KEY3 = "Key: 1a animal → 2 · 1b not an animal → 11 · 2a has wings → 3 · 2b no wings → 6 · 3a feathers → 4 · 3b no feathers → Ochlerotatus taeniorhynchus · 4a flies high → 5 · 4b doesn't fly high → Meleagris gallopavo · 5a often yellow → Serinus canaria · 5b not yellow → Haliaeetus leucocephalus · 6a lives in water → 9 · 6b lives on land → 7 · 7a fluffy fur → 8 · 7b no fluffy fur → Bos taurus · 8a common pet → Canis familiaris · 8b not a common pet → Mephitis mephitis · 9a has fins → 10 · 9b no fins → Haematopus ostralegus · 10a razor-sharp teeth → Carcharodon carcharias · 10b pegged, pointy teeth → Tursiops truncatus · 11a green → 12 · 11b not green → 13 · 12a grows tall → Pinus ponderosa · 12b doesn't grow tall → Rhus toxicodendron · 13a can be poisonous → Boletus edulis · 13b not poisonous → Rosa sylvestris.";
const MORE = {
"life": [
  {q:"Which is NOT a characteristic of all living things?", o:["growth","response to the environment","photosynthesis","reproduction"], a:2, ex:"Only some organisms photosynthesize.", s:"u2-02"},
  {q:"Which is a characteristic of all living things?", o:["made of more than one cell","contain genetic material","reproduce sexually","lay eggs"], a:1, ex:"All living things have genetic material.", s:"u2-02"},
  {q:"True or false: if two organisms reproduce and their offspring are fertile, they are the same species.", o:["True","False"], a:0, ex:"Fertile offspring → same species.", s:"u2-02"},
  {q:"A lion and a tiger can produce a liger, which is usually sterile. Are lions and tigers the same species?", o:["Yes","No"], a:1, ex:"Sterile offspring → different species.", s:"u2-02"},
  {q:"True or false: some species of animals are unicellular.", o:["True","False"], a:1, ex:"All animals are multicellular.", s:"u2-19"}
],
"cells": [
  {q:"A prokaryote is an organism whose cells:", o:["contain a nucleus","contain a cell wall","do not contain a cell wall","do not contain a nucleus"], a:3, ex:"Prokaryote = no nucleus.", s:"u2-13"},
  {q:"A heterotroph is an organism that:", o:["can make its own food","cannot make its own food","can make peptidoglycan","cannot make peptidoglycan"], a:1, ex:"Heterotroph = must eat other organisms.", s:"u2-17"},
  {q:"True or false: protists are eukaryotes.", o:["True","False"], a:0, ex:"Protists have a nucleus → eukaryotes.", s:"u2-16"}
],
"history": [
  {q:"Taxonomy is:", o:["how geologists classify rocks","the name of Aristotle's system","the scientific study of how living things are classified","watching an organism's behavior"], a:2, ex:"Taxonomy = classifying living things.", s:"u2-21"},
  {q:"Early classification systems were based mainly on:", o:["DNA similarities","extinct organisms","visible similarities and differences","RNA similarities"], a:2, ex:"Before DNA, scientists used what they could see.", s:"u2-25"},
  {q:"Binomial nomenclature was developed by:", o:["Aristotle","Linnaeus","Wallace","Darwin"], a:1, ex:"Linnaeus → two-word names.", s:"u2-27"},
  {q:"Who was the first to classify plants using Latin as the official language?", o:["Ray","Linnaeus","Darwin","Aristotle"], a:0, ex:"John Ray.", s:"u2-26"},
  {q:"Who first divided organisms into plants and animals and then by habitat?", o:["Linnaeus","Aristotle","Ray","Darwin"], a:1, ex:"Aristotle: land, sea, air.", s:"u2-25"},
  {q:"True or false: Linnaeus is considered the father of taxonomy.", o:["True","False"], a:0, ex:"Linnaeus, not Ray.", s:"u2-27"}
],
"ranks": [
  {q:"In the classification system, families are grouped into:", o:["divisions","orders","classes","phyla"], a:1, ex:"Order → Family (orders contain families).", s:"u2-32"},
  {q:"A taxon made of the most closely related species is a:", o:["order","phylum","family","genus"], a:3, ex:"Genus.", s:"u2-08"},
  {q:"Which group has the greatest diversity?", o:["Kingdom","Genus","Species","Phylum"], a:0, ex:"Broadest listed level → most diversity.", s:"u2-08"},
  {q:"Which is the broadest level listed?", o:["order","kingdom","phylum","species"], a:1, ex:"Kingdom is broader than phylum, order and species.", s:"u2-32"},
  {q:"If two organisms are in the same class, they must also be in the same:", o:["species","family","order","phylum"], a:3, ex:"Same class → same phylum, kingdom, domain.", s:"u2-08"},
  {q:"Which order is correct, broadest first?", o:["Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species","Kingdom, Domain, Phylum, Order, Class, Family, Species, Genus","Domain, Phylum, Kingdom, Class, Family, Order, Genus, Species","Species, Genus, Family, Order, Class, Phylum, Kingdom, Domain"], a:0, ex:"Domain → Species.", s:"u2-32"}
],
"naming": [
  {q:"The second part of a scientific name is often:", o:["different in different places","shared by all members of the genus","capitalized if it comes from a proper name","a description of a trait or habitat"], a:3, ex:"The species epithet often describes a trait or habitat.", s:"u2-05"},
  {q:"Common names are not useful to biologists because they:", o:["are in Latin","can apply to more than one animal","require a dichotomous key","are too long"], a:1, ex:"One common name, many organisms.", s:"u2-06"},
  {q:"Felis catus is most closely related to:", o:["Xenopus laevis","Homo sapiens","Rana pipiens","Felis silvestris"], a:3, ex:"Same genus (Felis).", s:"u2-30"},
  {q:"Based on their names, Ursus arctos and Ursus maritimus do NOT belong to the same:", o:["class","genus","family","species"], a:3, ex:"Same genus, different species.", s:"u2-30"},
  {q:"The giraffe is Giraffa camelopardalis. Its species epithet is:", o:["giraffe","Giraffa","camelopardalis","Africa"], a:2, ex:"Second word = species epithet.", s:"u2-05"},
  {q:"True or false: common names are the best, scientifically accepted way to name organisms.", o:["True","False"], a:1, ex:"Scientists use scientific names.", s:"u2-23"},
  {q:"An organism's scientific name is made of its:", o:["class and family","genus and species","phylum and species","kingdom and phylum"], a:1, ex:"Genus + species epithet.", s:"u2-29"},
  {q:"Binomial nomenclature is:", o:["Aristotle's naming system","grouping animals by how they move","a naming system that gives each organism a two-part name","sorting organisms into seven levels"], a:2, ex:"Bi = two, nomen = name.", s:"u2-27"},
  {q:"Around the world, official species names are usually in:", o:["French","English","Latin","the local language"], a:2, ex:"Latin.", s:"u2-24"},
  {q:"Which is the correct way to write a scientific name?", o:["homo sapiens","Homo sapiens (in italics)","Homo Sapiens","Homo sapiens (not italic)"], a:1, ex:"Genus capitalized, species lowercase, italic.", s:"u2-29"},
  {q:"Which correctly writes the scientific name of the honeybee?", o:["Apis Mellifera","Apis mellifera (in italics)","apis mellifera","APIS MELLIFERA"], a:1, ex:"Genus capitalized, species lowercase, italic.", s:"u2-29"}
],
"domains": [
  {q:"Which is TRUE about domain Bacteria?", o:["cell walls contain cellulose","can survive in many different environments","are eukaryotes","have no cell wall"], a:1, ex:"Bacteria are diverse and live almost everywhere; walls contain peptidoglycan.", s:"u2-12"},
  {q:"Which domain includes extremophiles?", o:["Archaea","Prokarya","Eukarya","Bacteria"], a:0, ex:"Archaea live in extreme environments.", s:"u2-14"},
  {q:"Which is NOT a domain of life?", o:["Prokarya","Eukarya","Archaea","Bacteria"], a:0, ex:"Bacteria, Archaea, Eukarya.", s:"u2-10"}
],
"kingdoms": [
  {q:"An organism cannot make its own food and absorbs organic matter from dead organisms. It is a:", o:["herbivore","protist","fungus","bacterium"], a:2, ex:"Fungi absorb nutrients and decompose.", s:"u2-17"},
  {q:"Which kingdom? No roots, flowers or leaves; absorbs organic material; can't move.", o:["Bacteria","Fungi","Animalia","Plantae"], a:1, ex:"Fungi.", s:"u2-17"},
  {q:"Which kingdom? Mostly microscopic, single-celled, can be animal-, plant- or fungus-like, many live in colonies.", o:["Animalia","Fungi","Plantae","Protista"], a:3, ex:"Protista.", s:"u2-16"},
  {q:"Which kingdom? Multicellular, can move freely, can't make their own food, complex organ systems.", o:["Protista","Fungi","Plantae","Animalia"], a:3, ex:"Animalia.", s:"u2-19"},
  {q:"Which kingdom? Multicellular, photosynthesize, can't move around.", o:["Plantae","Bacteria","Protista","Animalia"], a:0, ex:"Plantae.", s:"u2-18"},
  {q:"Which kingdom? Microscopic, single-celled prokaryotes; some helpful, some cause disease.", o:["Plantae","Protista","Animalia","Bacteria"], a:3, ex:"Bacteria.", s:"u2-12"}
],
"keys": [
  {q:"A dichotomous key is used to:", o:["divide a kingdom","interbreed species","identify an organism","locate an organism"], a:2, ex:"Paired choices → identify an organism.", s:"u2-07"},
  {q:KEY3+" What is the scientific name of a dog?", o:["Mephitis mephitis","Canis familiaris","Bos taurus","Tursiops truncatus"], a:1, ex:"1a → 2b → 6b → 7a → 8a.", s:"u2-07"},
  {q:KEY3+" What is the scientific name of a shark?", o:["Tursiops truncatus","Haematopus ostralegus","Carcharodon carcharias","Bos taurus"], a:2, ex:"1a → 2b → 6a → 9a → 10a.", s:"u2-07"},
  {q:KEY3+" What is the scientific name of poison ivy (green, does not grow tall)?", o:["Pinus ponderosa","Rhus toxicodendron","Boletus edulis","Rosa sylvestris"], a:1, ex:"1b → 11a → 12b.", s:"u2-07"},
  {q:KEY3+" What is the scientific name of a canary (yellow bird that flies high)?", o:["Serinus canaria","Haliaeetus leucocephalus","Meleagris gallopavo","Ochlerotatus taeniorhynchus"], a:0, ex:"1a → 2a → 3a → 4a → 5a.", s:"u2-07"},
  {q:KEY3+" What is the scientific name of a mosquito (wings, no feathers)?", o:["Serinus canaria","Ochlerotatus taeniorhynchus","Meleagris gallopavo","Bos taurus"], a:1, ex:"1a → 2a → 3b.", s:"u2-07"},
  {q:KEY3+" What is the scientific name of a pine tree?", o:["Rhus toxicodendron","Rosa sylvestris","Pinus ponderosa","Boletus edulis"], a:2, ex:"1b → 11a → 12a.", s:"u2-07"}
]
};
for (const t of TOPICS) if (MORE[t.id]) t.qs.push(...MORE[t.id]);
