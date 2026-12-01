const MORE = {
"observations": [
  {q:"Is this statement an observation or an inference? \"The school bell rang at 3:15, so classes are probably over for the day.\"", o:["inference","observation"], a:0, ex:"\"Probably\" = a conclusion → inference.", s:"u1b-06"},
  {q:"Is this statement an observation or an inference? \"The light from the desk lamp is yellow.\"", o:["inference","observation"], a:1, ex:"Seen directly with the senses → observation.", s:"u1b-06"},
  {q:"Is this statement an observation or an inference? \"It took 18 minutes to walk to the library.\"", o:["inference","observation"], a:1, ex:"A measured time → observation (quantitative).", s:"u1b-06"},
  {q:"Which is a qualitative observation?", o:["Maria ran quickly","Jon has red hair","The tree is tall","all of the above"], a:3, ex:"None of them uses a number → all qualitative.", s:"u1b-13"},
  {q:"Which is NOT quantitative data?", o:["Lena has 10 fingers","Sam looks tired","Ava is 62 inches tall","The cat weighs 9 pounds"], a:1, ex:"\"Looks tired\" has no number → qualitative.", s:"u1b-14"},
  {q:"Which is a quantitative observation?", o:["the woman is sweating","the boy's eyes are brown","Alex is 5 feet 10 inches tall","the truck is blue"], a:2, ex:"A number with a unit → quantitative.", s:"u1b-14"}
],
"sci-method": [
  {q:"What is the first step in the scientific process?", o:["Make inferences","Draw conclusions","Make a hypothesis","Make observations / ask a question"], a:3, ex:"The process starts with observing and asking a question.", s:"u1b-05"},
  {q:"True or false: a hypothesis must be an educated explanation that can be tested.", o:["True","False"], a:0, ex:"Hypothesis = testable, educated explanation.", s:"u1b-08"},
  {q:"Which is the correct order of the scientific process?", o:["observe, question, hypothesis, test, draw conclusions, analyze results, share","observe, question, analyze results, hypothesis, test, draw conclusions, share","observe, question, hypothesis, test, analyze results, draw conclusions, share","hypothesis, question, test, analyze results, question, draw conclusions, share"], a:2, ex:"Analyze results before drawing conclusions.", s:"u1b-05"},
  {q:"True or false: if your results don't support your hypothesis, you should give up and stop the investigation.", o:["True","False"], a:1, ex:"Revise the hypothesis and test again.", s:"u1b-16"}
],
"variables": [
  {q:"One group of students solves math problems with calculators and another group solves the same problems without them. Their speed is compared. What is the independent variable?", o:["speed of solving the problems","group without calculators","the calculator","the math problems"], a:2, ex:"Independent = what is changed on purpose: calculator vs. no calculator.", s:"u1b-10"},
  {q:"In the calculator experiment, what is a controlled variable?", o:["the calculator","speed of solving the problems","none of these","the math problems"], a:3, ex:"Both groups get the same problems → controlled.", s:"u1b-10"},
  {q:"In the calculator experiment, what is the control group?", o:["the math problems","the group with calculators","the group without calculators","the speed of solving"], a:2, ex:"Control group = no calculator (no treatment).", s:"u1b-11"},
  {q:"In the calculator experiment, what is the dependent variable?", o:["the group without calculators","the calculator","the math problems","speed of solving the problems"], a:3, ex:"Dependent = what is measured: speed.", s:"u1b-10"},
  {q:"Peace lilies grow well without fertilizer. A student gives three identical potted plants 0 mL, 10 mL and 20 mL of fertilizer, with the same light and water, for 30 days. Growth: 12 cm, 22 cm, 41 cm. What is the independent variable?", o:["type of plant","amount of fertilizer","growth","amount of water"], a:1, ex:"The student changed the amount of fertilizer.", s:"u1b-10"},
  {q:"In the peace lily experiment (0, 10, 20 mL fertilizer), what is the dependent variable?", o:["type of plant","amount of fertilizer","amount of water","plant growth"], a:3, ex:"Growth (cm) is measured.", s:"u1b-10"},
  {q:"In the peace lily experiment, which is a controlled variable?", o:["amount of fertilizer","all of these","amount of light","amount of growth"], a:2, ex:"All plants got the same light.", s:"u1b-10"},
  {q:"In the peace lily experiment (Plant 1: 0 mL, Plant 2: 10 mL, Plant 3: 20 mL), which is the control group?", o:["Plant 2","there is no control group","Plant 3","Plant 1"], a:3, ex:"Plant 1 got no fertilizer → control.", s:"u1b-11"},
  {q:"Mice are split into two groups. One eats a normal diet; the other eats the same diet with one vitamin removed. The second group grows weaker. What is the independent variable?", o:["the vitamin","mice on the normal diet","the normal diet","mice on the diet without the vitamin"], a:0, ex:"The scientist changed whether the vitamin was in the diet.", s:"u1b-10"},
  {q:"In the vitamin experiment, what is the dependent variable?", o:["the vitamin","health of the mice","mice on the normal diet","the cage size"], a:1, ex:"Measured result: whether the mice stay healthy.", s:"u1b-10"},
  {q:"In an experiment, how many independent variables should a scientist test at a time?", o:["1","3","2","4"], a:0, ex:"One at a time, so you know what caused the result.", s:"u1b-09"}
],
"metric": [
  {q:"Convert 25,000 m to cm.", o:["250 cm","0.0025 cm","2,500,000 cm","0.025 cm"], a:2, ex:"25,000 × 100 = 2,500,000 cm.", s:"u1a-09"},
  {q:"Convert 140 m to hm.", o:["0.14 hm","1,400 hm","1.4 hm","14 hm"], a:2, ex:"100 m = 1 hm. 140 ÷ 100 = 1.4 hm.", s:"u1a-09"},
  {q:"Convert 15 km to dm.", o:["150,000 dm","0.00015 dm","1,500 dm","15,000 dm"], a:0, ex:"15 km = 15,000 m = 150,000 dm.", s:"u1a-09"},
  {q:"Convert 752 cm to hm.", o:["0.752 hm","0.0752 hm","0.00752 hm","75.2 hm"], a:1, ex:"752 cm = 7.52 m = 0.0752 hm.", s:"u1a-09"},
  {q:"Convert 16,840 mm to dekameters.", o:["1.684 dam","16.84 dam","0.1684 dam","168.4 dam"], a:0, ex:"16,840 mm = 16.84 m = 1.684 dam.", s:"u1a-09"},
  {q:"Convert 87 m to km.", o:["870 km","0.87 km","0.087 km","87,000 km"], a:2, ex:"87 ÷ 1,000 = 0.087 km.", s:"u1a-09"},
  {q:"A sports drink has 640 mg of sodium per liter. What is this in g/mL?", o:["6.4 × 10⁻⁴ g/mL","6.4 × 10⁻² g/mL","640 g/mL","0.64 g/mL"], a:0, ex:"640 mg/L ÷ 1,000 (mg→g) ÷ 1,000 (L→mL) = 0.00064 g/mL.", s:"u1a-02"}
],
"data-analysis": [
  {q:"Which statement is true?", o:["The median is always one of the numbers in the set","The mean is always greater than the median","The mode is the most frequently occurring number","The mode is always greater than the mean"], a:2, ex:"Mode = most frequent value. The others aren't always true.", s:"u1a-13"},
  {q:"Test scores: 75, 85, 90, 95, 95. What is the mode?", o:["75","95","90","85"], a:1, ex:"95 appears twice.", s:"u1a-13"},
  {q:"True or false: the median is the average of a set of numbers.", o:["True","False"], a:1, ex:"Mean = average. Median = middle value.", s:"u1a-12"},
  {q:"The mean of 4 numbers is 15. What is their total sum?", o:["19","45","60","75"], a:2, ex:"Sum = mean × count = 15 × 4 = 60.", s:"u1a-11"},
  {q:"The number that occurs most often in a data set is the:", o:["mode","mean","median","range"], a:0, ex:"Mode = most frequent.", s:"u1a-13"}
],
"lab-tools": [
  {q:"A wide glass container with a pouring spout and rough volume markings is a:", o:["graduated cylinder","beaker","thermometer","watch glass"], a:1, ex:"Wide with a spout → beaker.", s:"u1c-04"},
  {q:"A thin glass tube with a liquid bulb and a scale is a:", o:["thermometer","watch glass","thermostat","pipette"], a:0, ex:"Liquid bulb + scale → thermometer.", s:"u1c-04"},
  {q:"A tall, narrow container marked in mL with a base is a:", o:["graduated cylinder","test tube","beaker","pipette"], a:0, ex:"Tall, narrow, mL markings → graduated cylinder.", s:"u1c-05"}
],
"accuracy": [
  {q:"All the hits on a target are tightly grouped in the bull's-eye. The data are:", o:["accurate and precise","accurate only","neither","precise only"], a:0, ex:"Close together (precise) and on target (accurate).", s:"u1c-07"},
  {q:"All the hits are tightly grouped near the edge of the target. The data are:", o:["neither","accurate","precise","accurate and precise"], a:2, ex:"Close together but off target → precise only.", s:"u1c-07"},
  {q:"Hits are spread out but evenly around the bull's-eye, so their average is on target. The data are:", o:["accurate","precise","accurate and precise","neither"], a:0, ex:"Spread out (not precise) but centered (accurate).", s:"u1c-07"},
  {q:"Hits are scattered far apart and away from the center. The data are:", o:["neither accurate nor precise","accurate","accurate and precise","precise"], a:0, ex:"Not close together and not on target → neither.", s:"u1c-09"}
],
"graphing": [
  {q:"Three plants got 0, 10 and 20 mL of fertilizer and grew 12, 22 and 41 cm. Which graph is best?", o:["bar graph","line graph","pie chart","scatter plot"], a:0, ex:"Separate plants/treatments compared → bar graph.", s:"u1c-12"},
  {q:"A bar graph shows sodium in nine sports drinks. Why is a bar graph used?", o:["It shows a trend over time","It compares separate categories","It shows parts of a whole","It shows a continuous change"], a:1, ex:"Separate drinks = categories → bar graph.", s:"u1c-12"}
]
};
for (const t of TOPICS) if (MORE[t.id]) t.qs.push(...MORE[t.id]);
