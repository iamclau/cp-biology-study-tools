const UNIT_FIGS = {
  fig1:{src:'diagrams/fig1.svg',label:'Figure 1 – Body size (dashed = original population, solid = after selection)'},
  fig2:{src:'diagrams/fig2.svg',label:'Figure 2 – Vertebrate cladogram'},
  fig3:{src:'diagrams/fig3.svg',label:'Figure 3 – Beetle color after volcanic ash darkens the soil'}
};
const TOPICS = [
{
  id:"terms", title:"Evolution Vocabulary",
  blurb:"Evolution, adaptation, fitness, extinct; macroevolution vs. microevolution",
  slides:["u3a-20","u3a-27","u3c-01","u3c-02"],
  qs:[
    {q:"Which is an example of macroevolution?", o:["Average beak depth in a finch population increases after a drought","Mosquitoes become resistant to a pesticide","Over millions of years, land mammals give rise to many new whale species","Fur-color allele frequency changes over ten generations"], a:2, ex:"Macro = long time scale, new species. Micro = small changes in a population.", s:"u3c-01"},
    {q:"The last Tasmanian tiger died in 1936, and none remain. The species is:", o:["endangered","extinct","vestigial","fossilized"], a:1, ex:"Extinct = no living members.", s:"u3c-01"},
    {q:"A cactus has thick, waxy skin that reduces water loss. This is:", o:["a vestigial structure","a homologous structure","an adaptation","a variation"], a:2, ex:"Adaptation = inherited trait that increases survival.", s:"u3a-27"},
    {q:"Ants become resistant to a poison over 15 generations. This is:", o:["macroevolution","microevolution"], a:1, ex:"Small change within one population → micro.", s:"u3c-02"},
    {q:"Dinosaurs go extinct. This is:", o:["macroevolution","microevolution"], a:0, ex:"Species created or destroyed → macro.", s:"u3c-01"},
    {q:"The frequency of a white-flower allele changes in one meadow. This is:", o:["macroevolution","microevolution"], a:1, ex:"Allele frequency in one population → micro.", s:"u3c-02"},
    {q:"Early horses give rise to many new horse species. This is:", o:["macroevolution","microevolution"], a:0, ex:"New species over long time → macro.", s:"u3c-01"},
    {q:"Fitness is an organism's ability to:", o:["run fast","survive and reproduce","grow large","change on purpose"], a:1, ex:"Fitness = survive and reproduce.", s:"u3a-27"}
  ]
},
{
  id:"lamarck", title:"Lamarck",
  blurb:"Use and disuse, inheritance of acquired traits, what Lamarck got right and wrong",
  slides:["u3a-05","u3a-06","u3a-07","u3a-08","u3a-09","u3a-10","u3a-11"],
  qs:[
    {q:"A weightlifter builds large arm muscles. According to Lamarck, the weightlifter's children would:", o:["be born with larger arm muscles","have normal muscles, because acquired traits are not inherited","become a new species","have smaller muscles because of disuse"], a:0, ex:"Lamarck: traits acquired in life are passed on.", s:"u3a-08"},
    {q:"Rabbits' ears are clipped for 20 generations, but full-length ears are still born. This goes against:", o:["natural selection","genetic variation","overproduction","inheritance of acquired traits"], a:3, ex:"Acquired traits (clipped ears) are not inherited.", s:"u3a-11"},
    {q:"What did Lamarck get right?", o:["Body parts grow stronger with use and are inherited","Organisms change on purpose","Evolution is linked to an organism's environment","Acquired traits are passed on"], a:2, ex:"He was right that change is linked to the environment.", s:"u3a-05"},
    {q:"Lamarck's \"law of use and disuse\" says:", o:["used body parts get stronger; unused parts deteriorate","only the fittest survive","DNA changes randomly","species never change"], a:0, ex:"Use → stronger. Disuse → deteriorates.", s:"u3a-06"},
    {q:"Why was Lamarck wrong about inheritance?", o:["Genes are not changed by activities during life","Giraffes have short necks","Traits are not inherited at all","He studied plants only"], a:0, ex:"Traits pass through genes, which life activities don't change.", s:"u3a-11"}
  ]
},
{
  id:"darwin", title:"Darwin & Natural Selection",
  blurb:"Voyage of the Beagle, Galápagos finches, the four parts of natural selection",
  slides:["u3a-12","u3a-14","u3a-16","u3a-19","u3a-21","u3a-23","u3a-22","u3a-24","u3a-25","u3a-26","u3a-28","u3b-01"],
  qs:[
    {q:"Which is NOT an idea needed for natural selection?", o:["More offspring are produced than can survive","Variation exists in a population","Some variations are passed from parents to offspring","Individuals change their own traits on purpose to survive"], a:3, ex:"Variation, inheritance, overproduction, differential reproduction. No purposeful change.", s:"u3a-23"},
    {q:"Which statement is correct?", o:["Individuals evolve during their lifetimes","Populations evolve; individuals do not","Only large animals evolve","Evolution only happens in individuals"], a:1, ex:"Evolution = change in a population over time.", s:"u3a-20"},
    {q:"Cheetahs have very little genetic variation. This means cheetahs are:", o:["able to quickly evolve new traits","resistant to all diseases","less likely to survive if the environment changes","helped by low variation"], a:2, ex:"Natural selection needs variation.", s:"u3a-22"},
    {q:"Bacteria become more resistant to an antibiotic over time because:", o:["bacteria choose to become resistant","resistant bacteria survive and reproduce, passing on resistance","the antibiotic creates resistance","all bacteria die"], a:1, ex:"Resistant survivors reproduce → resistance becomes common.", s:"u3a-26"},
    {q:"Why should a patient finish the whole antibiotic prescription?", o:["To kill all the bacteria so resistant ones aren't left to reproduce","Because pills expire","To make bacteria stronger","It doesn't matter"], a:0, ex:"Stopping early leaves the most resistant bacteria alive.", s:"u3a-26"},
    {q:"Darwin saw that Galápagos finches had different beaks because:", o:["they stretched their beaks","beaks were adapted to different foods","all finches ate the same food","beaks were not inherited"], a:1, ex:"Beak shape matched the food on each island.", s:"u3a-16"},
    {q:"\"More offspring are produced than resources can support\" is:", o:["variation","inheritance","overproduction","adaptation"], a:2, ex:"Overproduction → competition.", s:"u3a-25"},
    {q:"Descent with modification means:", o:["species today descended, with changes, from earlier species","species never change","only animals evolve","organisms change on purpose"], a:0, ex:"Living species descended with changes from common ancestors.", s:"u3b-01"}
  ]
},
{
  id:"selection", title:"Types of Selection & Genetic Drift",
  blurb:"Directional, stabilizing, disruptive; artificial and sexual selection; genetic drift",
  slides:["u3d-02","u3d-03","u3d-04","u3d-05","u3d-07","u3d-08","u3d-09","u3d-10","u3d-11","u3d-12"],
  qs:[
    {fig:"fig1", q:"Which correctly names the selection shown in Graphs 1, 2 and 3?", o:["1 directional, 2 stabilizing, 3 disruptive","1 stabilizing, 2 directional, 3 disruptive","1 disruptive, 2 directional, 3 stabilizing","1 stabilizing, 2 disruptive, 3 directional"], a:1, ex:"Narrower middle = stabilizing. Shifted = directional. Two peaks = disruptive.", s:"u3d-10"},
    {q:"Which changes allele frequencies by random chance and has the biggest effect in small populations?", o:["natural selection","sexual selection","artificial selection","genetic drift"], a:3, ex:"Genetic drift = random chance, strongest in small populations."},
    {q:"Farmers breed only the cows that produce the most milk. This is:", o:["natural selection","artificial selection","sexual selection","genetic drift"], a:1, ex:"Humans choose the traits → artificial selection."},
    {q:"A male frigatebird inflates a red throat pouch to attract females. This is:", o:["sexual selection","stabilizing selection","artificial selection","genetic drift"], a:0, ex:"Traits that attract mates → sexual selection."},
    {q:"After a drought, finches with deeper beaks survive because they can crack large, hard seeds. This is:", o:["stabilizing selection","directional selection","disruptive selection","genetic drift"], a:1, ex:"One extreme favored → directional. The next generation's average beak is deeper.", s:"u3d-02"},
    {q:"Very small and very large babies have lower survival, so medium birth weights are most common. This is:", o:["directional","stabilizing","disruptive","sexual"], a:1, ex:"Average favored → stabilizing.", s:"u3d-05"},
    {q:"On light sand with dark rocks, light and dark mice survive but medium mice are eaten. This is:", o:["directional","stabilizing","disruptive","artificial"], a:2, ex:"Both extremes favored → disruptive.", s:"u3d-08"},
    {q:"Dog breeders choose the calmest dogs to breed. This is:", o:["natural selection","artificial selection","sexual selection","genetic drift"], a:1, ex:"Humans choose → artificial."},
    {q:"Females choose males with the longest tails. This is:", o:["sexual selection","stabilizing selection","artificial selection","genetic drift"], a:0, ex:"Mate choice → sexual selection."},
    {q:"A flood randomly kills most of a population; the survivors happen to be spotted. This is:", o:["directional selection","genetic drift","sexual selection","artificial selection"], a:1, ex:"Random event, not fitness → genetic drift."},
    {type:"label", q:"Click each graph and type the type of selection (dashed = original population).", img:"diagrams/selection.svg", kind:"word",
     blanks:[{x:17.3,y:12.9,ans:["directional"],show:"Directional"},{x:50,y:12.9,ans:["disruptive","diversifying"],show:"Disruptive"},{x:82.7,y:12.9,ans:["stabilizing","stabilising"],show:"Stabilizing"}],
     extra:["artificial","sexual","natural"],
     ex:"Shifted = directional. Two peaks = disruptive. Narrower middle = stabilizing.", s:"u3d-10"}
  ]
},
{
  id:"evidence", title:"Evidence of Evolution",
  blurb:"Fossils, geographic distribution, homologous, analogous and vestigial structures, embryos, DNA",
  slides:["u3c-03","u3c-04","u3c-05","u3c-06","u3c-07","u3c-09","u3c-10","u3c-11","u3c-12","u3b-03"],
  qs:[
    {q:"Which is NOT evidence of evolution?", o:["DNA similarities","the fossil record","a behavior an individual learns during its life","homologous structures"], a:2, ex:"Learned behaviors aren't inherited.", s:"u3c-03"},
    {q:"Fossils such as Pakicetus and Ambulocetus show that whales evolved from:", o:["fish","sea reptiles","four-legged land mammals","amphibians"], a:2, ex:"Transitional fossils show legs shrinking over time.", s:"u3c-04"},
    {q:"Whale fossils show legs shrinking over time. Which evidence is this?", o:["fossil record","geographic distribution","homologous structures","DNA"], a:0, ex:"Fossils in rock layers → fossil record.", s:"u3c-04"},
    {q:"Galápagos species resemble species on the nearby mainland. Which evidence is this?", o:["vestigial structures","geographic distribution","embryology","fossil record"], a:1, ex:"Where species live → geographic distribution.", s:"u3c-05"},
    {q:"A human arm and a bat wing have the same bones. Which evidence is this?", o:["homologous structures","analogous structures","vestigial structures","DNA"], a:0, ex:"Same structure, different function → homologous.", s:"u3c-07"},
    {q:"Many vertebrate embryos have tails. Which evidence is this?", o:["fossil record","early development (embryology)","geographic distribution","analogous structures"], a:1, ex:"Similar embryos → early development.", s:"u3c-03"},
    {q:"Humans have a tailbone. Which evidence is this?", o:["vestigial structure","homologous structure","analogous structure","geographic distribution"], a:0, ex:"Leftover structure with little use → vestigial.", s:"u3c-10"},
    {q:"A shark fin and a penguin flipper are:", o:["homologous","analogous","vestigial","identical"], a:1, ex:"Same function, different structure → analogous.", s:"u3c-11"},
    {q:"Hip bones in a python are:", o:["homologous","analogous","vestigial","transitional"], a:2, ex:"Leftover structure → vestigial.", s:"u3c-10"},
    {q:"A bee wing and a bat wing are:", o:["homologous","analogous","vestigial","the same species"], a:1, ex:"Both fly, but different structures → analogous.", s:"u3c-11"},
    {q:"Which kind of structure shows a common ancestor?", o:["homologous","analogous","none"], a:0, ex:"Homologous = shared ancestry. Analogous = similar environment.", s:"u3c-06"}
  ]
},
{
  id:"relationships", title:"DNA & Cladograms",
  blurb:"Comparing DNA sequences; reading cladograms and phylogenetic trees",
  slides:["u3b-05","u3b-06","u3e-02","u3e-03","u3e-04","u3e-05","u3e-06","u3e-07","u3e-08"],
  qs:[
    {q:"Human: ATGCCTAGGA · W: ATGCCTTGCA · X: ATGCCTAGCA · Y: TAGCATTGCC · Z: ATCCGTTGCA. Which is most closely related to humans?", o:["W","X","Y","Z"], a:1, ex:"X differs by 1 base. Fewest differences = closest relative.", s:"u3e-08"},
    {fig:"fig2", q:"Which two organisms are most closely related?", o:["frog and shark","lamprey and rabbit","lizard and rabbit","lancelet and lizard"], a:2, ex:"Lizard and rabbit share the most recent branch point.", s:"u3e-07"},
    {fig:"fig2", q:"Which two organisms are least closely related?", o:["lizard and rabbit","lancelet and rabbit","frog and lizard","shark and frog"], a:1, ex:"Lancelet branches off first; rabbit last.", s:"u3e-07"},
    {fig:"fig2", q:"Which statement is supported by the cladogram?", o:["Organisms are grouped by land or water","The lancelet has hair","The frog is more closely related to the lizard than to the shark","The lamprey and rabbit both have jaws"], a:2, ex:"Frog and lizard share four limbs; the shark branched off earlier.", s:"u3e-06"},
    {q:"Human: ATGCTACGGA. Gorilla ATGCTACGTA, mouse ATGATAGGTA, chicken ACGATTGGTA, frog TCGAATGCTA. Order from most to least related to humans:", o:["gorilla, mouse, chicken, frog","frog, chicken, mouse, gorilla","mouse, gorilla, chicken, frog","gorilla, chicken, mouse, frog"], a:0, ex:"Differences: gorilla 1, mouse 3, chicken 5, frog 7.", s:"u3e-08"},
    {q:"In a cladogram of trout, salamander, turtle, kangaroo and human, which is the outgroup (least related)?", o:["trout","salamander","kangaroo","human"], a:0, ex:"Trout has only vertebrae; it branches off first.", s:"u3b-05"},
    {q:"In the same cladogram, which is most closely related to humans?", o:["trout","salamander","turtle","kangaroo"], a:3, ex:"Kangaroo shares hair with humans; only the placenta separates them.", s:"u3b-05"},
    {q:"On a phylogenetic tree, a node represents:", o:["a living species","a common ancestor","the present day","an extinct trait"], a:1, ex:"Node = where one lineage splits into two (common ancestor).", s:"u3e-05"},
    {q:"Two species with few DNA differences:", o:["split long ago","share a recent common ancestor","are unrelated","are in different domains"], a:1, ex:"Few differences → little time since the split.", s:"u3e-08"}
  ]
},
{
  id:"speciation", title:"Speciation & Isolation",
  blurb:"Reproductive isolation, prezygotic vs. postzygotic, islands, gradualism vs. punctuated equilibrium",
  slides:[],
  qs:[
    {q:"Two species can't mate because their reproductive parts don't fit together. This is:", o:["behavioral isolation","mechanical isolation","temporal isolation","gametic isolation"], a:1, ex:"Parts don't fit → mechanical isolation."},
    {q:"Hybrid tadpoles from two frog species die before they mature. This is:", o:["reduced hybrid fertility","gametic isolation","behavioral isolation","reduced hybrid viability"], a:3, ex:"Hybrid doesn't survive → reduced hybrid viability."},
    {q:"Islands often have many rare, unique species mainly because of:", o:["more food","geographic isolation","fewer predators","warm climate"], a:1, ex:"Isolated populations evolve separately → new species."},
    {q:"Punctuated equilibrium says species:", o:["change slowly and steadily","stay mostly unchanged for long periods, then change rapidly after certain events","change only by artificial selection","build up acquired traits"], a:1, ex:"Long stable periods, then rapid change. Gradualism = slow, steady change."},
    {q:"Two species mate in different seasons. This is:", o:["temporal isolation","mechanical isolation","geographic isolation","gametic isolation"], a:0, ex:"Different times → temporal."},
    {q:"Two bird species have different courtship songs and don't mate. This is:", o:["behavioral isolation","temporal isolation","mechanical isolation","reduced hybrid fertility"], a:0, ex:"Different courtship → behavioral."},
    {q:"A river divides a population, and the two groups become separate species. This is:", o:["sympatric speciation","allopatric speciation","genetic drift","artificial selection"], a:1, ex:"Physical barrier → allopatric. Same area → sympatric."},
    {q:"A mule is healthy but cannot reproduce. This is:", o:["reduced hybrid viability","reduced hybrid fertility","gametic isolation","behavioral isolation"], a:1, ex:"Hybrid survives but is sterile → reduced hybrid fertility (postzygotic)."},
    {q:"Which is a prezygotic barrier?", o:["reduced hybrid viability","reduced hybrid fertility","gametic isolation","hybrid breakdown"], a:2, ex:"Prezygotic = before fertilization (geographic, behavioral, temporal, ecological, mechanical, gametic)."}
  ]
},
{
  id:"data", title:"Reading Population Data",
  blurb:"Graphs of populations changing over time",
  slides:["u3c-02","u3d-04"],
  qs:[
    {fig:"fig3", q:"What is the most likely reason the dark beetles increased?", o:["Dark beetles have an adaptive advantage on dark soil that light beetles don't","Dark and light beetles cannot mate","There is no genetic difference between them","Light beetles are better suited to dark soil"], a:0, ex:"Dark beetles are camouflaged on dark soil → survive and reproduce.", s:"u3d-04"},
    {fig:"fig3", q:"Which conclusion is best supported by the graph?", o:["Color has no effect on survival","A trait can be favorable in one environment but not another","Light color is an advantage on dark soil","Beetles changed color on purpose"], a:1, ex:"Light was favored before the ash; dark after.", s:"u3d-04"},
    {fig:"fig3", q:"This change in beetle color is an example of:", o:["directional selection","stabilizing selection","disruptive selection","artificial selection"], a:0, ex:"One extreme (dark) favored → directional.", s:"u3d-04"},
    {q:"Peppered moths became darker during the Industrial Revolution because:", o:["soot made dark moths better camouflaged","moths painted themselves","light moths stopped reproducing on purpose","the moths ate soot"], a:0, ex:"Dark moths hid better on soot-covered trees → directional selection.", s:"u3d-04"}
  ]
}
];
