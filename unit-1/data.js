const UNIT_FIGS = {};
const TOPICS = [
{
  id:"observations", title:"Observations & Types of Data",
  blurb:"Qualitative vs. quantitative; observation vs. inference",
  slides:["u1b-06","u1b-12","u1b-13","u1b-14"],
  qs:[
    {q:"Which observation is quantitative?", o:["The flower is purple","The liquid smells sweet","The plant is 18 cm tall","The dog appears tired"], a:2, ex:"Quantitative = numbers. 18 cm is a measurement.", s:"u1b-14"},
    {q:"Which statement is an inference?", o:["The thermometer reads 22 °C","The leaves are brown, so the plant probably needs water","The solution is blue","The beetle has six legs"], a:1, ex:"Inference = an explanation based on observations (\"probably\").", s:"u1b-06"},
    {q:"What is the difference between an observation and an inference?", o:["An observation is a guess; an inference is a measurement","An observation is what you directly see or measure; an inference is an interpretation based on observations","They mean the same thing","An inference is always a number"], a:1, ex:"Observation = senses or instruments. Inference = what you conclude from it.", s:"u1b-06"},
    {q:"Which pair correctly gives a qualitative and then a quantitative observation?", o:["\"25 mL\" then \"the solution is blue\"","\"The solution is blue\" then \"25 mL\"","\"25 mL\" then \"40 g\"","\"Smells sweet\" then \"looks red\""], a:1, ex:"Qualitative = descriptive words. Quantitative = numbers.", s:"u1b-12"},
    {q:"\"The water boils at 100 °C\" is:", o:["qualitative","quantitative","an inference","a hypothesis"], a:1, ex:"It includes a number → quantitative.", s:"u1b-14"},
    {q:"\"The liquid is cloudy\" is:", o:["qualitative","quantitative","a conclusion","a variable"], a:0, ex:"Descriptive words, no numbers → qualitative.", s:"u1b-13"}
  ]
},
{
  id:"sci-method", title:"The Scientific Method & Hypotheses",
  blurb:"Steps in order; testable hypotheses; what to do when results don't support the hypothesis",
  slides:["u1b-04","u1b-05","u1b-06","u1b-07","u1b-08","u1b-09","u1b-15","u1b-16"],
  qs:[
    {q:"A scientific hypothesis is:", o:["a fact that has already been proven","a testable proposed explanation","a list of measurements","the final step of every experiment"], a:1, ex:"Hypothesis = a testable explanation or prediction.", s:"u1b-08"},
    {q:"Which is usually the FIRST step of the scientific process?", o:["Draw conclusions","Analyze results","Make observations","Communicate findings"], a:2, ex:"Observation comes first.", s:"u1b-05"},
    {q:"If the results of an experiment do not support the hypothesis, the scientist should:", o:["change the data","give up","reconsider or revise the hypothesis and continue investigating","automatically conclude the experiment failed"], a:2, ex:"Revise the hypothesis and keep testing. Never change data.", s:"u1b-16"},
    {q:"Which is the best testable hypothesis about sunlight and tomato plants?", o:["Tomato plants are nice","If tomato plants receive more sunlight, then they will grow taller","Sunlight is yellow","Tomatoes taste better in summer"], a:1, ex:"If (independent variable) … then (dependent variable).", s:"u1b-08"},
    {q:"Which list is in the correct order?", o:["hypothesis → observations → conclusions → test","observations → hypothesis → test → analyze → conclusions → communicate","test → hypothesis → observations → communicate","conclusions → analyze → test → hypothesis"], a:1, ex:"Observe → hypothesize → test → analyze → conclude → communicate.", s:"u1b-05"},
    {q:"Science is a process for:", o:["memorizing facts","building explanations about the natural world using evidence","proving opinions","making laws"], a:1, ex:"Science = building explanations using evidence.", s:"u1b-04"},
    {type:"label", q:"Click each step and type it in order.", img:"diagrams/sci-method.svg", kind:"word",
     bank:["analysis","conclusion","experiment","hypothesis","observation","question"],
     blanks:[{x:18.8,y:30,ans:["observation","observe","observations"],show:"Observation"},{x:52.1,y:30,ans:["question","ask a question","ask"],show:"Question"},{x:85.4,y:30,ans:["hypothesis"],show:"Hypothesis"},{x:18.8,y:76.7,ans:["experiment","test","experimenting"],show:"Experiment"},{x:52.1,y:76.7,ans:["analysis","analyze","analyze data"],show:"Analysis"},{x:85.4,y:76.7,ans:["conclusion","conclude","conclusions"],show:"Conclusion"}],
     ex:"Observation → Question → Hypothesis → Experiment → Analysis → Conclusion.", s:"u1b-05"}
  ]
},
{
  id:"variables", title:"Variables & Control Groups",
  blurb:"Independent, dependent and controlled variables; control groups; one variable at a time",
  slides:["u1b-10","u1b-11","u1c-01"],
  qs:[
    {q:"A student tests how different amounts of fertilizer affect bean plant height. The independent variable is:", o:["plant height","amount of fertilizer","type of bean plant","length of the experiment"], a:1, ex:"Independent = what the scientist changes.", s:"u1b-10"},
    {q:"In the same experiment, the dependent variable is:", o:["amount of fertilizer","plant height","type of soil","amount of water"], a:1, ex:"Dependent = what is measured.", s:"u1b-10"},
    {q:"Which is a controlled variable in a fertilizer and plant growth experiment?", o:["amount of fertilizer","plant growth","amount of light","the experimental result"], a:2, ex:"Controlled = kept the same for every group.", s:"u1b-10"},
    {q:"The group that receives no fertilizer is the:", o:["dependent variable","independent variable","control group","conclusion"], a:2, ex:"Control group = no treatment, used for comparison.", s:"u1b-11"},
    {q:"In the sunlight and tomato experiment, the dependent variable is:", o:["amount of sunlight","plant height / growth","pot size","type of soil"], a:1, ex:"Sunlight is changed (independent); growth is measured (dependent).", s:"u1b-10"},
    {q:"In the sunlight and tomato experiment, which should be kept the same?", o:["amount of sunlight","plant height","plant type, soil, water and temperature","the results"], a:2, ex:"Everything except sunlight is controlled.", s:"u1b-10"},
    {q:"Why should a scientist change only one independent variable at a time?", o:["To save money","So any change in results can be traced to that one cause","Because there is only ever one variable","To make graphs easier"], a:1, ex:"One change → isolate cause and effect.", s:"u1b-09"},
    {q:"Phone brightness is set to 25%, 50%, 75% and 100%, and battery time is recorded. The dependent variable is:", o:["brightness","battery time remaining","the phone model","the video"], a:1, ex:"Battery time is measured → dependent.", s:"u1c-01"}
  ]
},
{
  id:"metric", title:"Metric System & Conversions",
  blurb:"Prefixes kilo → milli; mass, volume, distance; dimensional analysis",
  slides:["u1a-09","u1a-10","u1a-04","u1a-06","u1a-07","u1a-08","u1a-01","u1a-02","u1a-03"],
  qs:[
    {q:"Convert 4.5 km to meters.", o:["0.0045 m","45 m","450 m","4,500 m"], a:3, ex:"1 km = 1,000 m. 4.5 × 1,000 = 4,500 m.", s:"u1a-09"},
    {q:"Convert 725 cm to meters.", o:["7.25 m","72.5 m","0.725 m","7,250 m"], a:0, ex:"100 cm = 1 m. 725 ÷ 100 = 7.25 m.", s:"u1a-02"},
    {q:"Convert 38 mm to meters.", o:["0.038 m","0.38 m","3.8 m","38,000 m"], a:0, ex:"1,000 mm = 1 m. 38 ÷ 1,000 = 0.038 m.", s:"u1a-09"},
    {q:"Convert 0.62 m to centimeters.", o:["0.0062 cm","6.2 cm","62 cm","6,200 cm"], a:2, ex:"0.62 × 100 = 62 cm.", s:"u1a-02"},
    {q:"Convert 6.2 km to centimeters.", o:["6,200 cm","62,000 cm","620,000 cm","6,200,000 cm"], a:2, ex:"6.2 km = 6,200 m = 620,000 cm.", s:"u1a-09"},
    {q:"Convert 8,450 mm to meters.", o:["84.5 m","8.45 m","0.845 m","845 m"], a:1, ex:"8,450 ÷ 1,000 = 8.45 m.", s:"u1a-09"},
    {q:"Convert 3.6 m to millimeters.", o:["36 mm","360 mm","3,600 mm","0.0036 mm"], a:2, ex:"3.6 × 1,000 = 3,600 mm.", s:"u1a-09"},
    {q:"Mass is measured in:", o:["liters","grams","meters","degrees"], a:1, ex:"Mass → grams. Volume → liters. Distance → meters.", s:"u1a-06"},
    {q:"Volume is measured in:", o:["liters","grams","meters","newtons"], a:0, ex:"Volume = 3-D space, measured in liters.", s:"u1a-08"},
    {type:"label", q:"Click each step and type the metric prefix (smallest unit on the left).", img:"diagrams/metric.svg", kind:"word",
     bank:["base","centi","deci","deka","hecto","kilo","milli"],
     blanks:[{x:9.2,y:82.4,ans:["milli"],show:"milli"},{x:22.9,y:72.1,ans:["centi"],show:"centi"},{x:36.6,y:61.8,ans:["deci"],show:"deci"},{x:50.3,y:51.5,ans:["base","base unit","meter","gram","liter"],show:"base"},{x:63.9,y:41.2,ans:["deka","deca"],show:"deka"},{x:77.6,y:30.9,ans:["hecto"],show:"hecto"},{x:91.3,y:20.6,ans:["kilo"],show:"kilo"}],
     ex:"milli → centi → deci → base → deka → hecto → kilo.", s:"u1a-09"}
  ]
},
{
  id:"sci-notation", title:"Scientific Notation",
  blurb:"Writing large and small numbers in scientific notation and back",
  slides:["u1a-17","u1a-18","u1b-03"],
  qs:[
    {q:"Which number is written in correct scientific notation?", o:["45 × 10³","4.5 × 10⁴","0.45 × 10⁵","45,000 × 10⁰"], a:1, ex:"The first number must be between 1 and 10.", s:"u1a-17"},
    {q:"Write 0.0000725 in scientific notation.", o:["7.25 × 10⁵","7.25 × 10⁻⁵","72.5 × 10⁻⁶","0.725 × 10⁻⁴"], a:1, ex:"Decimal moves 5 places right → 10⁻⁵.", s:"u1a-17"},
    {q:"Write 6.4 × 10⁵ in standard form.", o:["64,000","640,000","6,400,000","0.000064"], a:1, ex:"Move the decimal 5 places right → 640,000.", s:"u1a-17"},
    {q:"Convert 450,000 to scientific notation.", o:["4.5 × 10⁵","45 × 10⁴","4.5 × 10⁻⁵","450 × 10³"], a:0, ex:"Decimal moves 5 places left → 10⁵.", s:"u1a-18"},
    {q:"Convert 0.02 to scientific notation.", o:["2.0 × 10²","2.0 × 10⁻²","0.2 × 10⁻¹","20 × 10⁻³"], a:1, ex:"Decimal moves 2 places right → 10⁻².", s:"u1a-18"},
    {q:"7.6 × 10⁻⁴ written in standard form is:", o:["76,000","0.0076","0.00076","7,600"], a:2, ex:"Negative exponent → small number. 0.00076.", s:"u1a-17"}
  ]
},
{
  id:"data-analysis", title:"Mean, Median, Mode & Range",
  blurb:"Calculating and reading data from tables",
  slides:["u1a-11","u1a-12","u1a-13","u1a-15","u1a-14","u1a-16","u1b-02"],
  qs:[
    {q:"What is the mode of 4, 6, 6, 6, 7, 9?", o:["4","6","7","9"], a:1, ex:"Mode = most common number.", s:"u1a-13"},
    {q:"What is the range of 3, 5, 8, 12, 12?", o:["7","8","9","12"], a:2, ex:"Range = highest − lowest. 12 − 3 = 9.", s:"u1a-15"},
    {q:"What is the mean of 4, 6, 7, 7, 8, 10?", o:["6","7","7.5","8"], a:1, ex:"42 ÷ 6 = 7.", s:"u1a-11"},
    {q:"What is the median of 4, 6, 7, 7, 8, 10?", o:["6","6.5","7","7.5"], a:2, ex:"Middle two numbers are 7 and 7 → 7.", s:"u1a-12"},
    {q:"What is the range of 4, 6, 7, 7, 8, 10?", o:["4","6","7","10"], a:1, ex:"10 − 4 = 6.", s:"u1a-15"},
    {q:"What is the median of 9, 3, 1, 8, 3, 6?", o:["3","4.5","5","6"], a:1, ex:"Order: 1, 3, 3, 6, 8, 9. Middle two: (3 + 6) ÷ 2 = 4.5.", s:"u1a-12"},
    {q:"Measurements: 3.6, 3.5, 3.4, 3.6, 3.6, 3.9, 3.7 mL. What is the mean?", o:["3.5 mL","3.6 mL","3.7 mL","3.9 mL"], a:1, ex:"25.3 ÷ 7 ≈ 3.6 mL.", s:"u1a-16"}
  ]
},
{
  id:"lab-tools", title:"Lab Tools",
  blurb:"Beaker, graduated cylinder, pipette, thermometer, balance and more",
  slides:["u1c-03","u1c-04","u1c-05","u1c-08"],
  qs:[
    {q:"Which tool should be used to accurately measure 35 mL of water?", o:["beaker","graduated cylinder","forceps","scalpel"], a:1, ex:"Graduated cylinder = accurate liquid volume.", s:"u1c-05"},
    {q:"Which tool transfers a small amount of liquid?", o:["pipette","thermometer","forceps","watch glass"], a:0, ex:"Pipette = small amounts of liquid.", s:"u1c-03"},
    {q:"Which tool measures temperature?", o:["balance","thermometer","beaker","ruler"], a:1, ex:"Thermometer → temperature.", s:"u1c-03"},
    {q:"Which tool is used to grasp a small specimen?", o:["pipette","forceps","test tube","graduated cylinder"], a:1, ex:"Forceps = grasp small objects.", s:"u1c-03"},
    {q:"Which tool is used to cut tissue?", o:["scalpel","forceps","pipette","watch glass"], a:0, ex:"Scalpel = cutting.", s:"u1c-03"},
    {q:"Why is a graduated cylinder better than a beaker for measuring volume?", o:["It holds more","It has finer markings, so less uncertainty","It is made of plastic","It can be heated"], a:1, ex:"Finer markings → more precise readings.", s:"u1c-08"},
    {q:"Mass is measured with a:", o:["balance","thermometer","meter stick","beaker"], a:0, ex:"Balance → mass in grams.", s:"u1c-03"}
  ]
},
{
  id:"accuracy", title:"Accuracy vs. Precision",
  blurb:"How close to the true value vs. how close to each other",
  slides:["u1c-06","u1c-07","u1c-09"],
  qs:[
    {q:"Precision describes:", o:["how close a measurement is to the accepted value","how close repeated measurements are to one another","whether a measurement uses metric units","whether data support a hypothesis"], a:1, ex:"Precision = close to each other. Accuracy = close to the true value.", s:"u1c-06"},
    {q:"A student measures 15.1, 15.2, 15.1, 15.2 g. The accepted value is 19.0 g. The data are:", o:["accurate and precise","accurate, not precise","precise, not accurate","neither"], a:2, ex:"Close to each other (precise) but far from 19.0 (not accurate).", s:"u1c-07"},
    {q:"Accuracy describes:", o:["how close a measurement is to the true value","how many decimal places it has","how close measurements are to each other","the tool used"], a:0, ex:"Accuracy = close to the true / accepted value.", s:"u1c-06"},
    {q:"Darts land in a tight group far from the bullseye. This is:", o:["accurate and precise","precise, not accurate","accurate, not precise","neither"], a:1, ex:"Tight group = precise. Off-center = not accurate.", s:"u1c-09"}
  ]
},
{
  id:"graphing", title:"Graphing Data",
  blurb:"Line vs. bar graphs; which variable goes on which axis",
  slides:["u1c-10","u1c-11","u1c-12","u1c-14","u1c-16","u1b-17","u1b-18","u1b-19"],
  qs:[
    {q:"A student records plant height every day for two weeks. Which graph is best?", o:["pie chart","line graph","bar graph","pictograph"], a:1, ex:"Change over time → line graph.", s:"u1c-12"},
    {q:"Growth is measured every 2 days for 20 days. Which graph and why?", o:["Bar graph, because the data are categories","Line graph, because time is continuous","Pie chart, because it shows parts of a whole","No graph is needed"], a:1, ex:"Continuous data over time → line graph.", s:"u1c-12"},
    {q:"The independent variable goes on the:", o:["x-axis","y-axis","title","key"], a:0, ex:"x-axis = independent. y-axis = dependent.", s:"u1c-11"},
    {q:"Comparing the number of students who chose each flavor of ice cream is best shown with a:", o:["line graph","bar graph","scatter plot","no graph"], a:1, ex:"Separate categories → bar graph.", s:"u1c-12"},
    {q:"On a graph of caffeine concentration vs. pulsation rate, the dependent variable is:", o:["caffeine concentration","pulsation rate","time of day","the title"], a:1, ex:"Pulsation rate is measured → dependent (y-axis).", s:"u1b-19"}
  ]
}
];
