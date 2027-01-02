import {stop,split,steps,table,cards,ex,wide} from '../../build/kit.mjs';
import {pale,coin,die,venn} from '../../build/mfig.mjs';
import {rng} from '../../build/fig.mjs';
const Q=Math.PI/180;
const shirt=(f,x,y,c,k=1)=>f.at(x,y,()=>f.path('M-58 -40L-26 -56Q0 -38 26 -56L58 -40L44 -6L31 -14L31 54L-31 54L-31 -14L-44 -6Z',{f:c,s:'g5',w:4}),0,k);
const pants=(f,x,y,c,k=1)=>f.at(x,y,()=>f.path('M-31 -56L31 -56L37 58L9 58L0 -14L-9 58L-37 58Z',{f:c,s:'g5',w:4}),0,k);
// probability that n people all have different birthdays
const diff=n=>{ let p=1; for (let i=0;i<n;i++) p*=(365-i)/365; return p; };
export default {
  hindi:{'20':'गिनती और प्रायिकता'}, stops:{'20':'dice and chances'},
  toc:[['20','Counting and probability'],['20.1','Choices multiply'],['20.2','Permutations, combinations'],['20.3','What probability means'],['20.4','Not, or, and'],['20.5','One after another'],['20.6','Expected value'],['20.7','Many coins, many molecules']],
  slides:[
  stop('20','23 people in a room. Do two share a birthday?','How likely is it that at least two of them have their birthday on the same day?|- A: about 6%|- B: about 25%|- C: more than 50%',
    'C: 51%. Do not count the 23 people, count the pairs. There are 253 of them.',{used:[11,12]},
    f=>{ const c=[528,420],r=352,P=Array.from({length:23},(_,i)=>{ const a=(90-i*360/23)*Q; return [c[0]+r*Math.cos(a),c[1]-r*Math.sin(a)]; }); let d=''; for (let i=0;i<23;i++) for (let j=0;j<i;j++) d+=`M${Math.round(P[i][0])} ${Math.round(P[i][1])}L${Math.round(P[j][0])} ${Math.round(P[j][1])}`; f.path(d,{s:'L',w:2,o:.42}); for (const [x,y] of P) { f.circ(x,y+2,25,{f:'L',s:'P',w:4}); f.circ(x,y-6,8,{f:'P'}); f.path(`M${x-13} ${y+17}Q${x-13} ${y+4} ${x} ${y+4}Q${x+13} ${y+4} ${x+13} ${y+17}Z`,{f:'P'}); } f.t(528,870,'Every line is a pair that could match.',{s:38,b:true}); }),

  split('20.1','Choices one after another multiply',
    '3 shirts and 2 trousers make 3 × 2 = 6 outfits, because every shirt goes with every pair of trousers.|This is the **multiplication principle**. It works for any number of steps. A 4-digit PIN: 10 × 10 × 10 × 10 = 10,000 codes.|Is it *either* this *or* that? Then **add**: 3 buses or 2 trains are 5 ways to travel.',
    {eq:'N=n_1\\times n_2\\times\\dots\\times n_k',es:50},
    f=>{ const X=[390,620,850],T=['#3A4250','#C9A063'],C=['L','F','V']; f.rect(270,250,700,620,{f:'#FFFFFF',o:.8,r:14}); for (const x of [505,735]) f.line(x,250,x,870,{s:'#C9D6E4',w:4}); f.line(270,560,970,560,{s:'#C9D6E4',w:4}); X.forEach((x,i)=>shirt(f,x,160,C[i])); T.forEach((c,j)=>{ const y=410+j*310; pants(f,160,y,c); X.forEach((x,i)=>{ pants(f,x+14,y+52,c,.95); shirt(f,x+14,y-54,C[i],.95); f.t(x-82,y-118,String(j*3+i+1),{s:34,b:true}); }); }); f.t(160,160,'×',{s:72,b:true}); }),

  split('20.2','Order counts: fill the places one by one',
    '8 runners, 3 medals: 8 names are possible for gold, then 7 for silver, then 6 for bronze. These are **permutations**.|Put all 8 in a row: 8 × 7 × 6 × … × 1 = 8!, read “8 **factorial**”. That is 40,320.|And 0! = 1: an empty row has just one order.',
    {eq:[['{}^nP_r=\\frac{n!}{(n-r)!}',48],['{}^8P_3=\\frac{8!}{5!}=8\\cdot7\\cdot6=\\E{336}',46]]},
    f=>{ for (let i=0;i<8;i++) f.person(108+i*122,214,150,{pose:'run'}); f.t(528,262,'8 runners',{s:34,b:true}); const B=[[528,250,'#FFCB05','1','8','gold'],[288,180,'#D5D8DE','2','7','silver'],[768,124,'#D9A066','3','6','bronze']],y=760; for (const [x,h,c,n,k,t] of B) { f.rect(x-112,y-h,224,h,{f:c,s:'g5',w:5}); f.t(x,y-h+58,n,{s:64,b:true}); f.t(x,y-h-96,k,{s:84,b:true,c:'L'}); f.t(x,y-h-34,'choices',{s:30,b:true,c:'L'}); } f.line(120,y,936,y,{s:'g5',w:6}); f.t(408,y-124-150,'×',{s:60,b:true}); f.t(648,y-124-150,'×',{s:60,b:true}); f.t(528,850,'8 × 7 × 6 = 336 ways to give the medals',{s:40,b:true}); }),

  split('20.2','Order does not count: divide by the doubles',
    'Pick 2 of your 5 friends for a film. First 5 choices, then 4: that makes 20.|But “A and B” is the same pair as “B and A”. Every pair was counted twice, so divide by 2. These are **combinations**.|In general divide by *r*!, the number of orders.',
    {eq:[['{}^nC_r=\\binom nr=\\frac{n!}{r!\\,(n-r)!}',48],['{}^5C_2=\\frac{5\\cdot4}{2\\cdot1}=\\E{10}',46]]},
    f=>{ const N='ABCDE',x0=252,y0=168,z=120; for (let i=0;i<5;i++) { f.t(x0+z*(i+.5),y0-34,N[i],{s:44,b:true}); f.t(x0-36,y0+z*(i+.5),N[i],{s:44,b:true}); for (let j=0;j<5;j++) { const up=j>i,eq=i===j; f.rect(x0+j*z,y0+i*z,z,z,{f:eq?'g1':up?pale('L',.55):'#FFFFFF',s:'g3',w:3}); if (!eq) f.t(x0+z*(j+.5),y0+z*(i+.5),`${N[i]} ${N[j]}`,{s:36,b:up,c:up?'K':'S'}); } } f.rect(x0,y0,z*5,z*5,{f:'none',s:'g4',w:6}); f.rect(x0-4,820,34,34,{f:pale('L',.55),s:'g3',w:3}); f.t(x0+46,837,'10 pairs',{s:34,b:true,a:'s'}); f.rect(x0+270,820,34,34,{f:'#FFFFFF',s:'g3',w:3}); f.t(x0+320,837,'the same pairs again',{s:34,a:'s'}); f.t(552,896,'Nobody is chosen twice, so the diagonal stays empty.',{s:28}); }),

  table('20.2','Which formula? Two questions decide',[
    ['Does order count? May things repeat?','Number of ways','Example'],
    ['Order counts, no repeats','*n*!/(*n* − *r*)!','3 medals for 8 runners: 336'],
    ['Order counts, repeats allowed','*n*^{*r*}','4-digit PIN: 10^4 = 10,000'],
    ['Order does not count, no repeats','*n*!/(*r*! (*n* − *r*)!)','2 friends out of 5: 10'],
    ['Order does not count, repeats allowed','(*n* + *r* − 1)!/(*r*! (*n* − 1)!)','3 scoops from 5 flavours: 35'],
    ['All in a row, some of them alike','*n*!/(*p*! *q*! …)','letters of INDIA: 5!/2! = 60'],
    ['All around a round table','(*n* − 1)!','6 people: 5! = 120']],
    {fs:33,cw:[38,29,33],after:'*n*: how many there are. *r*: how many you take. *p*, *q*: how many are alike.'}),

  split('20.3','Probability is a number from 0 to 1',
    'Count the cases that suit you and divide by all cases. That is the **probability** *P*. It works when all cases are **equally likely**.|One die has 6 faces, and one of them is a six: *P* = 1/6, about 17%.|All possible results together form the **sample space**. An **event** is a part of it.',
    {eq:'P(A)=\\frac{\\text{cases that suit}}{\\text{all cases}}',es:48},
    f=>{ const X=p=>108+840*p,y=500; for (let i=0;i<42;i++) f.rect(108+i*20,y,20.5,56,{f:pale('E',.92-i*.016)}); f.rect(108,y,840,56,{f:'none',s:'g5',w:5}); for (const [p,t,q] of [[0,'0','0%'],[1/6,'1/6','17%'],[.5,'1/2','50%'],[5/6,'5/6','83%'],[1,'1','100%']]) { f.line(X(p),y-14,X(p),y+70,{s:'K',w:5}); f.t(X(p),y+108,t,{s:44,b:true}); f.t(X(p),y+156,q,{s:32}); } die(f,X(1/6),380,110,6); f.t(X(1/6),280,'a six',{s:38,b:true}); coin(f,X(.5),380,58,'H',{s:56}); f.t(X(.5),280,'heads',{s:38,b:true}); [1,2,3,4,5].forEach((n,i)=>die(f,X(5/6)+(i<3?(i-1)*72:(i-3.5)*72),i<3?340:412,58,n)); f.t(X(5/6),262,'no six',{s:38,b:true}); f.t(X(0)-36,760,'impossible',{s:38,b:true,a:'s'}); f.t(X(0)-36,812,'a seven on one die',{s:30,a:'s'}); f.t(X(1)+36,760,'certain',{s:38,b:true,a:'e'}); f.t(X(1)+36,812,'six or less on one die',{s:30,a:'e'}); }),

  wide('20.3','One toss is chance, ten thousand are almost a law',
    'The share of heads jumps about at first, then settles near ½: the **law of large numbers**.|The coin has no memory. After five heads the next toss is still ½. The early luck just drowns in the crowd.',
    f=>{ const X=n=>190+410*Math.log10(n),Y=p=>500-430*p; for (const p of [0,.5,1]) { f.line(190,Y(p),1850,Y(p),{s:p===.5?'E':'#C9D6E4',w:p===.5?6:3,d:p===.5}); f.t(170,Y(p),p===.5?'½':String(p),{s:32,a:'e',b:p===.5,c:p===.5?'E':'K'}); } f.line(190,Y(0),1850,Y(0),{s:'K',w:5}); for (const n of [1,10,100,1000,10000]) { f.line(X(n),Y(0),X(n),Y(0)+12,{s:'K',w:4}); f.t(X(n),Y(0)+42,n===10000?'10,000':String(n),{s:30}); } f.t(1020,584,'number of tosses',{s:32,b:true}); f.t(206,34,'share of heads',{s:32,b:true,a:'s'}); [[7,'L'],[21,'F'],[4,'V']].forEach(([s,c])=>{ const R=rng(s),p=[]; let h=0,next=1; for (let n=1;n<=10000;n++) { if (R()<.5) h++; if (n>=next) { p.push([X(n),Y(h/n)]); next=Math.max(n+1,n*1.06); } } f.curve(p,{s:c,w:6}); }); f.t(1840,110,'three simulated runs',{s:32,a:'e'}); }),

  ex('20.3','Two girls and two boys?','6 girls and 5 boys want to be in the quiz team. The 4 names are drawn from a hat.|How likely is a team with exactly two girls?',
    [['{}^{11}C_4=\\frac{11\\cdot10\\cdot9\\cdot8}{4\\cdot3\\cdot2\\cdot1}=330','All possible teams of 4. The order does not count.'],['{}^6C_2\\times{}^5C_2=15\\times10=150','Pick 2 of the 6 girls **and** 2 of the 5 boys: multiply.'],['\\E P=\\frac{150}{330}=\\frac5{11}\\approx0.45','Cases that suit divided by all cases.']],
    '*P* ≈ 0.45, a little less than half',{topic:'Counting for probability',es:42,chk:'The other teams: 5 + 60 + 100 + 15 = 180 with 0, 1, 3 or 4 girls. And 150 + 180 = 330.',num:[[11*10*9*8/24,330],[15*10,150],[150/330,.45,.02],[5+60+100+15+150,330]]},
    f=>{ for (let i=0;i<6;i++) f.person(90+i*84,200,140,{c:i===1||i===4?'E':'g3'}); for (let i=0;i<5;i++) f.person(90+i*84,400,140,{c:i===0||i===3?'L':'g3'}); f.t(664,118,'2 of 6',{s:42,b:true,c:'E'}); f.t(664,166,'girls: 15 ways',{s:32,c:'E',b:true}); f.t(664,318,'2 of 5',{s:42,b:true,c:'L'}); f.t(664,366,'boys: 10 ways',{s:32,c:'L',b:true}); }),

  cards('20.4','Not, or, and: three rules for combining',[
    {h:'Not',eq:'P(\\text{not }A)=1-P(A)',x:'At least one six in 4 throws: 1 − (5/6)^4 = 0.52.',fig:f=>{ f.rect(60,40,413,320,{f:pale('E',.55),s:'g4',w:5,r:14}); f.circ(266,200,108,{f:'P',s:'g4',w:5}); f.t(266,200,'*A*',{s:56,b:true}); f.t(412,316,'not *A*',{s:36,b:true,c:'E'}); }},
    {h:'Or',eq:'P(A)+P(B)-P(A\\text{ and }B)',x:'Even or more than 3: 3/6 + 3/6 − 2/6 = 4/6. Do not count the overlap twice.',fig:f=>{ venn(f,208,326,206,112,{a:'L',b:'F',ab:'E'},{box:[40,32,453,336]}); f.t(118,70,'even',{s:34,b:true,c:'L'}); f.t(372,70,'more than 3',{s:30,b:true,c:'F'}); f.t(148,206,'2',{s:52,b:true}); f.t(267,172,'4',{s:52,b:true}); f.t(267,240,'6',{s:52,b:true}); f.t(386,206,'5',{s:52,b:true}); f.t(80,330,'1',{s:52,b:true,c:'S'}); f.t(456,330,'3',{s:52,b:true,c:'S'}); }},
    {h:'And',eq:'P(A)\\times P(B)',x:'Two throws, two sixes: 1/6 × 1/6 = 1/36. Only if one does not affect the other.',fig:f=>{ const x=130,y=40,z=52; f.rect(x,y,z*6,z*6,{f:'#FFFFFF'}); f.rect(x+z*5,y,z,z*6,{f:pale('L',.6)}); f.rect(x,y,z*6,z,{f:pale('F',.6)}); f.rect(x+z*5,y,z,z,{f:'E'}); for (let i=1;i<6;i++) { f.line(x+i*z,y,x+i*z,y+z*6,{s:'g3',w:2}); f.line(x,y+i*z,x+z*6,y+i*z,{s:'g3',w:2}); } f.rect(x,y,z*6,z*6,{f:'none',s:'g4',w:5}); f.t(x-38,y+z/2,'6',{s:38,b:true,c:'F'}); f.t(x+z*5.5,y+z*6+26,'6',{s:38,b:true,c:'L'}); }}],
    {es:40,after:'“At least one” calls for the first rule: take 1 minus “none at all”.'}),

  split('20.4','Two dice: seven is the favourite',
    'Throw a blue die and a red one. 6 × 6 = 36 cases are equally likely. The sums are not.|Sum 7 has six cases, sum 2 just one. So 7 comes six times as often.|At least one six? 11 cases, not 12. The double six belongs to both rows but counts once.',
    {eq:'P(\\text{sum }7)=\\frac6{36}=\\frac16',es:50},
    f=>{ const z=104,x0=264,y0=176,sh=s=>.93-.115*(6-Math.abs(7-s)); for (let i=0;i<6;i++) { die(f,x0+z*(i+.5),y0-62,76,i+1,{c:'L',s:'L'}); die(f,x0-62,y0+z*(i+.5),76,i+1,{c:'F',s:'F'}); for (let j=0;j<6;j++) { const s=i+j+2; f.rect(x0+j*z,y0+i*z,z,z,{f:pale('E',sh(s)),s:'P',w:4}); f.t(x0+z*(j+.5),y0+z*(i+.5),String(s),{s:s===7?52:38,b:s===7}); } } f.t(576,868,'The darker the square, the more often this sum comes.',{s:32}); }),

  ex('20.4','The birthday puzzle, solved','23 people are in a room. How likely is it that at least two share a birthday?|Take 365 days, all equally likely.',
    [['P(\\text{at least one pair})=1-P(\\text{all different})','Turn the question around. That is far easier to count.'],['\\frac{365}{365}\\times\\frac{364}{365}\\times\\frac{363}{365}\\times\\dots\\times\\frac{343}{365}','The second person must avoid 1 day, the third 2 days, the last one 22.'],['=0.493','The chance that all 23 are different.'],['\\E P=1-0.493=0.507','So a shared birthday is the more likely case.']],
    '*P* ≈ 51%',{topic:'“At least one”',es:42,chk:'Feels wrong? 23 people make 23 × 22/2 = 253 pairs, and every pair has its chance.',num:[[diff(23),.493,.002],[1-diff(23),.507,.002],[23*22/2,253],[1-diff(57),.99,.002]]},
    f=>{ const A=f.axes({x:110,y:70,w:610,h:300,xr:[0,62],yr:[0,1.06],xt:[10,[23,''],30,40,50,60],yt:[[.5,'50%'],[1,'100%']],xl:'people',grid:false}); A.seg(0,.5,23,.5,{c:'g3',w:4}); A.seg(23,0,23,.507,{c:'g3',w:4}); A.fn(n=>{ const a=Math.floor(n),t=n-a; return 1-(diff(a)*(1-t)+diff(a+1)*t); },{from:0,to:60,c:'E',w:9,k:60}); A.dot(23,.507,{c:'F',r:13}); A.t(23,0,'23',{dy:28,s:32,b:true,c:'F'}); A.t(26,.47,'51%',{s:38,b:true,c:'F',a:'s'}); A.t(40,.8,'57 people: 99%',{s:30,b:true,c:'E',a:'s',dy:10}); }),

  split('20.5','Without putting back,¦the first draw matters',
    '3 red and 2 blue balls are in a bag. You take two, one after the other.|Along the branches **multiply**. Then **add** all the ends that suit you. One of each: 3/10 + 3/10 = 6/10.|After a red ball only 2 of the 4 left are red. That is a **conditional probability**: red, *given* red before.',
    {eq:'P(B\\mid A)=\\frac{P(A\\text{ and }B)}{P(A)}',es:46,un:'Put the ball back, and the draws are **independent**: 3/5 each time.'},
    f=>{ const R='F',B='L',b=(x,y,c,r=34)=>f.circ(x,y,r,{f:c,s:'P',w:5}),L1=[[390,270],[390,680]],L2=[[690,160],[690,370],[690,580],[690,790]]; f.line(150,475,...L1[0],{s:'g4',w:6}); f.line(150,475,...L1[1],{s:'g4',w:6}); for (const [i,j] of [[0,0],[0,1],[1,2],[1,3]]) f.line(...L1[i],...L2[j],{s:'g4',w:6}); f.path('M78 420Q62 480 66 530Q72 592 150 592Q228 592 234 530Q238 480 222 420Z',{f:'#E8D3B4',s:'g4',w:5}); f.path('M70 420H230',{s:'g4',w:9}); for (const [x,y,c] of [[108,540,R],[152,556,B],[196,538,R],[128,490,B],[174,486,R]]) b(x,y,c,25); b(...L1[0],R); b(...L1[1],B); b(...L2[0],R); b(...L2[1],B); b(...L2[2],R); b(...L2[3],B); for (const [x,y,t] of [[276,322,'\\tfrac35'],[276,632,'\\tfrac25'],[532,168,'\\tfrac24'],[532,374,'\\tfrac24'],[532,582,'\\tfrac34'],[532,790,'\\tfrac14']]) f.m(x,y,t,{s:46}); [['\\tfrac35\\cdot\\tfrac24=\\F{\\tfrac3{10}}',160],['\\tfrac35\\cdot\\tfrac24=\\tfrac3{10}',370],['\\tfrac25\\cdot\\tfrac34=\\tfrac3{10}',580],['\\tfrac25\\cdot\\tfrac14=\\L{\\tfrac1{10}}',790]].forEach(([t,y])=>f.m(870,y,t,{s:46})); f.t(870,888,'all four add up to 1',{s:32,b:true}); f.t(150,640,'3 red, 2 blue',{s:30,b:true}); }),

  split('20.5','A positive test can still be a false alarm',
    '1 person in 1000 has a rare disease. The test finds 99% of the sick, but it also gives a false alarm for 5% of the healthy.|Your test is positive. So you are ill with 99%? No! Count people instead of percentages.|Among 5094 alarms only 99 are true: about 2%. A second test makes things clear.',
    {extra:true,topic:'Bayes’ rule',eq:'P(\\text{ill}\\mid\\text{alarm})=\\frac{99}{99+4995}=0.019',es:42,un:'**Bayes:** true alarms divided by all alarms.'},
    f=>{ const bx=(x,y,w,a,b,c,t)=>{ f.rect(x-w/2,y-56,w,112,{f:c?pale(c,.72):'#FFFFFF',s:c||'g4',w:5,r:12}); f.t(x,y-18,a,{s:42,b:true}); f.t(x,y+28,b,{s:28}); }; for (const [a,b,c,d] of [[528,176,270,264],[528,176,744,264],[270,376,160,466],[270,376,400,466],[744,376,640,466],[744,376,896,466]]) f.line(a,b,c,d,{s:'g4',w:5}); bx(528,120,330,'100,000','people'); bx(270,320,250,'100','are ill','F'); bx(744,320,270,'99,900','are healthy'); bx(160,522,196,'99','alarm','F'); bx(400,522,196,'1','no alarm'); bx(640,522,196,'4995','false alarm','A'); bx(896,522,236,'94,905','no alarm'); const w=920,q=w*99/5094; f.t(528,664,'all 5094 alarms, drawn to scale',{s:34,b:true}); f.rect(68,704,w,90,{f:pale('A',.5),s:'g4',w:4}); f.rect(68,704,q,90,{f:'F'}); f.line(68+q/2,800,68+q/2,838,{s:'F',w:5}); f.t(60,868,'99 really ill',{s:36,b:true,c:'F',a:'s'}); f.t(560,749,'4995 healthy people',{s:36,b:true}); }),

  split('20.6','Expected value: what a ticket is really worth',
    'A lottery ticket costs ₹50. 1 in 10,000 wins ₹1 lakh, 1 in 100 wins ₹1000.|Multiply each prize by its probability and add. This is the **expected value**: what you get back *on average*.|₹10 + ₹10 = ₹20 for a ticket of ₹50. So you lose ₹30 each time, on average.',
    {eq:[['E=\\sum p_i\\,x_i',46],['=\\frac{100\\,000}{10\\,000}+\\frac{1000}{100}=\\E{20}',46]]},
    f=>{ for (let j=0;j<5;j++) for (let i=0;i<10;i++) coin(f,120+i*90.6,170+j*104,39,j<2?'₹1':null,j<2?{s:32}:{f:'g1',sc:'g3'}); f.t(528,84,'one ticket = 50 coins of ₹1',{s:38,b:true}); f.rect(68,720,40,40,{f:'Y',s:'K',w:3,r:20}); f.t(126,740,'₹20 come back to the players',{s:36,b:true,a:'s'}); f.rect(68,790,40,40,{f:'g1',s:'g3',w:3,r:20}); f.t(126,810,'₹30 stay with the lottery',{s:36,b:true,a:'s'}); }),

  split('20.7','Four coins: why half and half comes most often',
    'Four tosses have 2 × 2 × 2 × 2 = 16 results, all equally likely. Just one of them is “all heads”. But six of them have two heads.|So the middle wins by sheer number. These counts are the row 1, 4, 6, 4, 1 of Pascal’s triangle.|This is the **binomial distribution**.',
    {eq:'P(k)={}^nC_k\\;p^k\\,(1-p)^{n-k}',es:46,un:'*k* hits in *n* tries, each with probability *p*. Here *p* = ½.'},
    f=>{ const S=[[],[],[],[],[]]; for (let m=0;m<16;m++) { const b=[8,4,2,1].map(q=>m&q?1:0); S[b.reduce((x,y)=>x+y)].push(b); } S.forEach((L,k)=>{ const x=132+k*198; L.forEach((b,i)=>{ const y=620-i*74; f.rect(x-86,y-31,172,62,{f:'#FFFFFF',s:'#C9D6E4',w:3,r:10}); b.forEach((h,j)=>f.circ(x-60+j*40,y,16,{f:h?'Y':'g1',s:h?'K':'g3',w:3})); }); f.t(x,620-L.length*74-12,String(L.length),{s:52,b:true,c:'E'}); f.t(x,696,String(k),{s:46,b:true}); f.t(x,810,`${L.length}/16`,{s:40,b:true,c:'E'}); }); f.line(40,660,1016,660,{s:'K',w:5}); f.t(528,748,'number of heads',{s:32}); f.circ(300,884,16,{f:'Y',s:'K',w:3}); f.t(330,884,'heads',{s:30,a:'s'}); f.circ(620,884,16,{f:'g1',s:'g3',w:3}); f.t(650,884,'tails',{s:30,a:'s'}); }),

  wide('20.7','Why the air never gathers in one half of the room',
    'Each molecule is left or right, like heads or tails. “All on the left” is one case out of 2^{*N*}.|A room holds about 10^27 molecules. So nobody will ever see it, though no law of motion forbids it: the one-way street of Ch 11.',
    f=>{ [[4,'1 in 16'],[10,'1 in 1024'],[100,'1 in 10^30']].forEach(([n,t],i)=>{ const x=70+i*610,y=70,w=560,h=300,R=rng(40+i),p=[]; f.rect(x,y,w,h,{f:'#FFFFFF',s:'g5',w:7}); f.line(x+w/2,y,x+w/2,y+h,{s:'g3',w:4,d:true}); const d=n===100?19:40; let g=0; while (p.length<n&&g++<90000) { const a=x+22+R()*(w/2-44),b=y+22+R()*(h-44); if (p.every(q=>Math.hypot(q[0]-a,q[1]-b)>d)) p.push([a,b]); } for (const [a,b] of p) f.circ(a,b,n===100?7:13,{f:'L'}); f.t(x+w/2,436,`${n} molecules`,{s:40,b:true}); f.t(x+w/2,514,t,{s:60,b:true,c:'E'}); }); f.t(960,580,'chance of finding them all on the left at a given moment',{s:32}); })
  ]};
