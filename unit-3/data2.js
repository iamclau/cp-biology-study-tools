Object.assign(UNIT_FIGS, {
  limbs:{src:'slides/u3c-09.jpg',label:'Forelimb bones of four mammals'},
  vclado:{src:'slides/u3b-05.jpg',label:'Cladogram: hagfish, perch, salamander, lizard, pigeon, mouse, chimp'},
  letters:{src:'diagrams/tree-letters.svg',label:'Branching diagram of species H–O'},
  mammals:{src:'diagrams/tree-mammals.svg',label:'Phylogenetic tree of elephants and sea cows'},
  gdis:{src:'diagrams/g-dis.svg',label:'Solid = original population · dashed = after selection'},
  gdir:{src:'diagrams/g-dir.svg',label:'Solid = original population · dashed = after selection'},
  gstab:{src:'diagrams/g-stab.svg',label:'Solid = original population · dashed = after selection'}
});
const MORE = {
"terms": [
  {q:"Which term describes a species that no longer has any living members?", o:["petrified","extinct","molded","fossilized"], a:1, ex:"Extinct = no living members.", s:"u3c-01"},
  {q:"True or false: macroevolution refers to long time-scale events that create and destroy species.", o:["True","False"], a:0, ex:"Macro = new species form and go extinct.", s:"u3c-01"},
  {q:"Structural changes in desert plants over time that help them survive dry conditions are:", o:["energy flow relationships","succession","adaptations","nutritional relationships"], a:2, ex:"Inherited traits that help survival = adaptations.", s:"u3a-27"},
  {q:"Changes in genotype or phenotype frequencies from one generation to the next, over a short time, are called:", o:["natural selection","migration","macroevolution","microevolution"], a:3, ex:"Small, short-term change in a population = microevolution.", s:"u3c-02"},
  {q:"True or false: evolution can be defined as the slow, gradual change in a population of organisms over time.", o:["True","False"], a:0, ex:"Evolution = gradual change in a population over time.", s:"u3a-20"},
  {q:"The ability to survive and reproduce is an organism's:", o:["fitness","viability","adaptation","variation"], a:0, ex:"Fitness.", s:"u3a-27"},
  {q:"A feature that helps an organism survive better in its environment is a(n):", o:["homologous structure","vestigial structure","variation","adaptation"], a:3, ex:"Adaptation.", s:"u3a-27"}
],
"lamarck": [
  {q:"True or false: Darwin said changes from use and disuse during an organism's life are passed to its offspring.", o:["True","False"], a:1, ex:"That was Lamarck's idea, not Darwin's.", s:"u3a-07"},
  {q:"According to the principle of use and disuse, body parts that are used a lot:", o:["are inherited","grow stronger","become damaged","waste away"], a:1, ex:"Lamarck: used parts grow stronger; unused parts waste away.", s:"u3a-06"},
  {q:"The part of Lamarck's hypothesis that turned out to be correct was that:", o:["acquired traits develop slowly","evolution is linked to an organism's environment","evolution depends on use and disuse","acquired traits are passed on"], a:1, ex:"Right about the environment; wrong about acquired traits.", s:"u3a-05"},
  {q:"Which scientist proposed the law of use and disuse?", o:["Lamarck","Linnaeus","Watson","Darwin"], a:0, ex:"Lamarck.", s:"u3a-06"},
  {q:"True or false: Lamarck believed acquired changes would be passed on to offspring.", o:["True","False"], a:0, ex:"He believed it (later shown to be wrong).", s:"u3a-07"},
  {q:"In 1889, August Weismann cut the tails off mice for many generations, but every offspring still had a long tail. This helped disprove:", o:["inheritance of acquired traits","struggle for existence","overproduction","survival of the fittest"], a:0, ex:"Cut tails are acquired, not inherited.", s:"u3a-11"},
  {q:"A cat's tail is bent in an accident and stays crooked. Which is true?", o:["Its kittens will not inherit the crooked tail","Its kittens will inherit the crooked tail","The cat evolved by punctuated equilibrium","The cat is now a new species"], a:0, ex:"An injury is acquired — it isn't in the DNA.", s:"u3a-11"}
],
"darwin": [
  {q:"Darwin did much of his research on the:", o:["Hawaiian Islands","Canary Islands","Galápagos Islands","Samoan Islands"], a:2, ex:"Galápagos finches and tortoises.", s:"u3a-14"},
  {q:"True or false: Darwin's theory of descent with modification suggests all living organisms are related.", o:["True","False"], a:0, ex:"All organisms descended from common ancestors.", s:"u3b-04"},
  {q:"According to Darwin, evolution happens:", o:["within an individual's lifetime","by natural selection","through use and disuse","only by punctuated equilibrium"], a:1, ex:"Darwin's mechanism = natural selection.", s:"u3a-21"},
  {q:"Natural selection could NOT happen without:", o:["unlimited resources","extinct species","global warming","genetic variation"], a:3, ex:"Selection needs variation to act on.", s:"u3a-24"},
  {q:"Which is NOT an assumption needed to explain natural selection?", o:["More offspring are produced than can survive","Individuals with beneficial traits reproduce more and pass on their genes","There is variation in a trait","Species maintain homeostasis"], a:3, ex:"Homeostasis isn't part of natural selection.", s:"u3a-23"},
  {q:"Which statement about evolution is true?", o:["individuals evolve by changing the gene pool","individuals evolve; populations don't","populations evolve faster than individuals","populations evolve; individuals don't"], a:3, ex:"Populations evolve.", s:"u3a-20"},
  {q:"Which best describes natural selection?", o:["survival of the biggest and strongest","survival and reproduction of the organisms best adapted to their environment","survival of the organism that covers the most area","the biggest eliminating the smallest"], a:1, ex:"Best adapted → survive and reproduce more.", s:"u3a-26"},
  {q:"Differences in a population will most likely be passed on if they are:", o:["genetic and unfavorable","genetic and favorable","not genetic and unfavorable","not genetic and favorable"], a:1, ex:"Only genetic traits are inherited, and favorable ones spread.", s:"u3a-26"},
  {q:"Traits of the individuals best suited to an environment tend to:", o:["increase in the population over time","stay the same","decrease over time","change with the weather"], a:0, ex:"Favorable traits are passed on more.", s:"u3a-28"},
  {q:"Galápagos finches have different beak shapes. The most likely reason is adaptation to:", o:["mating behavior","life span","flight speed","types of food"], a:3, ex:"Beak shape matches the food.", s:"u3a-19"},
  {q:"Florida panthers number fewer than 100 and have little genetic variation. Which is a valid inference?", o:["They will evolve rapidly","They adapt easily","They will become more disease resistant","They will become less likely to survive a changing environment"], a:3, ex:"Low variation → fewer individuals can survive change.", s:"u3a-22"}
],
"selection": [
  {fig:"gdis", q:"What type of selection is shown?", o:["directional","disruptive","stabilizing","sexual"], a:1, ex:"Two peaks, middle selected against → disruptive.", s:"u3d-08"},
  {fig:"gdir", q:"What type of selection is shown?", o:["disruptive","artificial","stabilizing","directional"], a:3, ex:"Whole curve shifts → directional.", s:"u3d-02"},
  {fig:"gstab", q:"What type of selection is shown?", o:["disruptive","directional","sexual","stabilizing"], a:3, ex:"Taller and narrower around the average → stabilizing.", s:"u3d-05"},
  {q:"Bright, mate-attracting features like a male peacock's tail result from:", o:["sexual selection","stabilizing selection","artificial selection","disruptive selection"], a:0, ex:"Sexual selection."},
  {q:"Which process happens by random chance?", o:["natural selection","genetic drift","temporal isolation","sexual selection"], a:1, ex:"Genetic drift = random change, strongest in small populations.", s:"u3f-02"},
  {q:"Birds eat seeds. During a drought only large, thick seeds remain, so only large-beaked birds survive. This is:", o:["disruptive","directional","stabilizing","genetic drift"], a:1, ex:"One extreme favored → directional.", s:"u3d-02"},
  {q:"Seed-cracking birds have either large or small beaks; medium beaks can't crack seeds well. This is:", o:["disruptive","directional","stabilizing","artificial"], a:0, ex:"Both extremes favored → disruptive.", s:"u3d-08"},
  {q:"Small lizards can't defend territory and large lizards are eaten by owls, so medium lizards survive. This is:", o:["disruptive","directional","stabilizing","sexual"], a:2, ex:"Average favored → stabilizing.", s:"u3d-05"},
  {q:"Robins lay about four eggs. More eggs can't all be fed; fewer may all be lost. Four becomes the most common clutch. This is:", o:["disruptive","directional","stabilizing","genetic drift"], a:2, ex:"Average clutch favored → stabilizing.", s:"u3d-07"},
  {q:"A disaster suddenly shrinks a population, and the survivors are chosen by luck. This is the:", o:["founder effect","bottleneck effect","directional effect","sexual selection"], a:1, ex:"Bottleneck = disaster shrinks the population.", s:"u3f-03"},
  {q:"A small group leaves to start a new population on an island, carrying only some of the alleles. This is the:", o:["bottleneck effect","founder effect","stabilizing effect","punctuated equilibrium"], a:1, ex:"Founder effect.", s:"u3f-04"}
],
"evidence": [
  {fig:"limbs", q:"The similar bones in these limbs suggest that the organisms:", o:["share a common ancestor","grow at different rates","live for a long time","evolved slowly"], a:0, ex:"Same bones, different uses → homologous → common ancestor.", s:"u3c-09"},
  {q:"Which is NOT evidence for evolution?", o:["geographic distribution of living species","phenotypic polymorphisms (different forms within one species)","the fossil record","similarities in early development"], a:1, ex:"Different forms within one species are just variation.", s:"u3c-03"},
  {q:"Embryos of reptiles, birds and mammals look very similar early on. This suggests they:", o:["have lost all vestigial structures","are no longer evolving","share a common ancestor","live in the same environments"], a:2, ex:"Similar embryos → common ancestor.", s:"u3c-03"},
  {q:"Fossils show that vestigial structures in living organisms:", o:["don't fill gaps in the fossil record","have always been vestigial","were useful to their ancestors","are not found in ancient organisms"], a:2, ex:"Vestigial structures worked in ancestors.", s:"u3c-10"},
  {q:"How do fossils show relatedness between ancestors and modern species?", o:["by showing that distant organisms look alike","by showing when mass extinctions happened","by showing co-evolution","by showing gradual changes in specific traits"], a:3, ex:"Fossil sequences show gradual change.", s:"u3c-04"},
  {q:"A human arm, a whale flipper and a bat wing are built alike but used differently. They are:", o:["vestigial structures","divergent traits","analogous structures","homologous structures"], a:3, ex:"Same structure, different function → homologous.", s:"u3c-06"}
],
"relationships": [
  {fig:"vclado", q:"Which two animals are most closely related?", o:["the lizard and the perch","the mouse and the chimp","the mouse and the salamander","the hagfish and the chimp"], a:1, ex:"Mouse and chimp share the newest branch point (fur, mammary glands).", s:"u3b-05"},
  {fig:"vclado", q:"Which two animals are least closely related?", o:["the mouse and the chimp","the hagfish and the chimp","the mouse and the salamander","the lizard and the perch"], a:1, ex:"Hagfish branches first; chimp is at the far end.", s:"u3b-05"},
  {q:"Human: A-G-C-T-G-G-C-A-T-T-T. Dog: A-G-C-A-A-G-T-G-G-T-T. Cat: A-G-C-A-A-G-G-T-T-T-T. Bird: A-G-G-G-T-A-A-G-G-T-A. Which is most closely related to humans?", o:["cat","all equally related","dog","bird"], a:0, ex:"Cat matches the most bases.", s:"u3e-08"},
  {fig:"mammals", q:"Which statement is best supported by the tree?", o:["The mammoth is the ancestor of both elephants","The Asian elephant shares a more recent common ancestor with the mammoth than with the mastodon","The dugong is more closely related to the mastodon than to the West African manatee","Steller's sea cow, the mammoth and the mastodon form a group because all are extinct"], a:1, ex:"Elephants join the mammoth before the mastodon joins.", s:"u3e-07"},
  {fig:"letters", q:"Which two species are most closely related?", o:["G and L","F and H","F and G","J and L"], a:2, ex:"F and G share the most recent common ancestor (C).", s:"u3e-07"},
  {fig:"letters", q:"Which two species would most likely have the most similar DNA?", o:["H and L","I and N","J and K","K and O"], a:2, ex:"J and K share the most recent ancestor (E).", s:"u3e-08"},
  {q:"On a tree, horse and donkey split from the most recent shared branch point. Their DNA, compared with a horse and a tuna, would be:", o:["more similar","less similar","the same","impossible to compare"], a:0, ex:"Most recent common ancestor → most similar DNA.", s:"u3e-08"}
],
"speciation": [
  {q:"Geographic isolation is associated with:", o:["clones","allopatric speciation","polyploidy","sympatric speciation"], a:1, ex:"Allo = other, patric = homeland: a barrier splits the population.", s:"u3f-18"},
  {q:"A species is a group of similar organisms that:", o:["live together on an island","migrate from the mainland","can mate and produce fertile offspring","have exactly the same traits"], a:2, ex:"Species = interbreed and produce fertile offspring.", s:"u3f-07"},
  {q:"Islands are home to many of the world's rare species. Which factor contributes most?", o:["small land area","limited food","geographic isolation","fewer predators"], a:2, ex:"Isolation keeps island populations separate.", s:"u3f-12"},
  {q:"Two organisms belong to different species if they:", o:["cannot mate and produce fertile offspring","look different","don't mate when placed together","have different common names"], a:0, ex:"Different species can't produce fertile offspring.", s:"u3f-07"},
  {q:"Two species sometimes mate and form zygotes, but the hybrid dies before birth. This is:", o:["behavioral isolation","gametic isolation","reduced hybrid viability","reduced hybrid fertility"], a:2, ex:"Hybrid dies early → reduced hybrid viability.", s:"u3f-09"},
  {q:"True or false: gradualism says species change slowly and steadily through many small changes over long periods.", o:["True","False"], a:0, ex:"Gradualism = slow, steady change.", s:"u3f-21"},
  {q:"One population of crickets chirps at a low pitch and another at a high pitch, so they don't mate. This is:", o:["behavioral isolation","mechanical isolation","geographic isolation","temporal isolation"], a:0, ex:"Different mating signals → behavioral.", s:"u3f-13"},
  {q:"Two wildflower species grow in the same field, but one blooms in early spring and the other in late summer. This is:", o:["temporal isolation","geographic isolation","mechanical isolation","behavioral isolation"], a:0, ex:"Different times → temporal.", s:"u3f-15"},
  {q:"A landslide blocks a valley and splits a salamander population in two. Over time they become two species. This is an example of:", o:["behavioral isolation","geographic isolation","stabilizing selection","genetic drift"], a:1, ex:"Physical barrier → geographic isolation.", s:"u3f-12"},
  {q:"Two snake species share a region, but one lives mainly in water and the other on land. This is:", o:["ecological (habitat) isolation","geographic isolation","temporal isolation","gametic isolation"], a:0, ex:"Same area, different habitats → ecological.", s:"u3f-16"}
],
"data": [
  {q:"A graph shows variety A rising from 50% to about 95% of a population over 60 generations while variety B falls. The most likely reason is:", o:["Variety A has an adaptive advantage that B doesn't","A and B can't mate","A is less fit than B","There's no genetic difference between A and B"], a:0, ex:"A keeps increasing → it has a survival/reproductive advantage.", s:"u3d-02"},
  {q:"Before industry, light peppered moths were about 85% of the population. In polluted, soot-covered areas, dark moths became about 75%. Which conclusion is best?", o:["A trait can be favorable in one environment but not another","Dark color helps most in clean forests","Color has no effect on survival","Light color helps most in polluted forests"], a:0, ex:"Dark helps on soot, light helps on lichens.", s:"u3d-04"}
]
};
for (const t of TOPICS) if (MORE[t.id]) t.qs.push(...MORE[t.id]);
const sp = TOPICS.find(t=>t.id==='speciation'); sp.slides = ["u3f-07","u3f-08","u3f-09","u3f-12","u3f-13","u3f-15","u3f-16","u3f-17","u3f-18","u3f-19","u3f-21","u3f-22"];
const se = TOPICS.find(t=>t.id==='selection'); se.slides.push("u3f-02","u3f-03","u3f-04","u3f-05");
for (const q of sp.qs) if (!q.s) q.s = q.q.match(/punctuated/i) ? "u3f-21" : q.q.match(/temporal|seasons/i) ? "u3f-15" : q.q.match(/courtship|behavioral/i) ? "u3f-13" : q.q.match(/allopatric|river/i) ? "u3f-18" : "u3f-09";
for (const q of se.qs) if (!q.s && /drift|random|flood/i.test(q.q)) q.s = "u3f-02";
