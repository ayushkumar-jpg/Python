import {stop,split,wide,steps,cards,ex} from '../../build/kit.mjs';
import {tiles,nline,hop,venn,bubble,pale} from '../../build/mfig.mjs';
const AB=f=>{ f.t(112,88,'*A*',{s:34,b:true,c:'L'}); f.t(280,88,'*B*',{s:34,b:true,c:'F'}); };
// numbers in two nested circles: ends in 0 -> divisible by 5; k = part that is coloured
const nest=(f,k)=>{ f.rect(16,16,501,368,{f:k===2?pale('V',.6):'P',s:'g4',w:4,r:12}); f.circ(266,200,160,{f:k===1?pale('F',.6):'P',s:'F',w:5}); f.circ(266,252,88,{f:k===0?pale('L',.5):'P',s:'L',w:5}); f.t(266,88,'multiples of 5',{s:28,b:true,c:'F'}); f.t(266,202,'ends in 0',{s:26,b:true,c:'L'}); if (k===1) f.circ(142,236,30,{f:'Y',s:'K',w:4}); [['10',234,252],['40',298,252],['200',266,300],['15',142,236],['85',390,236],['5',190,142],['25',342,142],['7',56,62],['12',476,62],['23',56,338],['31',476,338]].forEach(([t,x,y])=>f.t(x,y,t,{s:30,b:true})); };
export default {
  hindi:{'1':'संख्याएँ'}, stops:{'1':'from 0 to √2'},
  toc:[['1','Numbers'],['1.1','Place value'],['1.2','The four operations'],['1.3','Negative numbers'],['1.4','Minus times minus'],['1.5','Order of operations'],['1.6','The laws of arithmetic'],['1.7','The families of numbers'],['1.8','Sets'],['1.9','Statements and proof']],
  slides:[
  stop('1','What is 6 ÷ 2 × (1 + 2)?','This small sum has started thousands of arguments online. Settle it before you click.|- 1|- 9',
    '9. The bracket first: 6 ÷ 2 × 3. Then × and ÷ have the same rank, so work from left to right: 3 × 3.',{used:[1,2]},
    f=>{ f.t(528,140,'6 ÷ 2 × (1 + 2)',{s:96,b:true}); bubble(f,96,300,400,216,250,600); f.t(296,366,'first 2 × 3 = 6',{s:32}); f.t(296,436,'so it is **1**',{s:44}); bubble(f,560,300,400,216,806,600); f.t(760,366,'first 6 ÷ 2 = 3',{s:32}); f.t(760,436,'so it is **9**',{s:44}); f.ground(900); f.person(240,900,260,{pose:'in'}); f.person(816,900,260,{pose:'in',left:true}); }),

  split('1.1','Ten symbols can write every number',
    'The digits 0 to 9 are enough, because their **place** counts too. Each step to the left is worth ten times more.|A zero keeps a place open: 507 is not 57.|India groups the digits as lakh and crore, most other countries as thousand and million. The number is the same. Only the commas move.',
    {eq:'507=5\\times100+0\\times10+7\\times1',es:40,un:'1 lakh = 10^5, 10 lakh = 1 million = 10^6, 1 crore = 10^7'},
    f=>{ const x0=48,w=120,y=384; '34567890'.split('').forEach((d,i)=>{ const p=7-i; f.rect(x0+i*w,y,w,144,{f:i%2?'P':pale('L',.86),s:'g4',w:3}); f.t(x0+i*w+w/2,y+72,d,{s:88,b:true}); f.t(x0+i*w+w/2,y+174,p>1?`10^${p}`:p?'10':'1',{s:30,c:'L',b:true}); });
      const br=(a,b,yy,up,t)=>{ f.brace(x0+a*w+8,x0+b*w-8,yy,null,{up}); f.t(x0+(a+b)*w/2,yy+(up?-62:62),t,{s:28,b:true}); };
      br(0,1,y-16,true,'crore'); br(1,3,y-16,true,'lakh'); br(3,5,y-16,true,'thousand'); br(5,8,y-16,true,'hundreds, tens, ones'); f.t(528,218,'3,45,67,890',{s:52,b:true}); f.t(528,150,'in India',{s:28});
      br(0,2,y+216,false,'million'); br(2,5,y+216,false,'thousand'); br(5,8,y+216,false,'hundreds, tens, ones'); f.t(528,744,'34,567,890',{s:52,b:true}); f.t(528,812,'elsewhere',{s:28}); }),

  cards('1.2','Two pairs of opposites',[
    {h:'Add, and subtract to go back',x:'3 + 4 = 7, so 7 − 4 = 3. Subtraction asks: how far apart are they?',fig:f=>{ const X=nline(f,62,206,408,0,8,{s:26}); hop(f,X(3),X(7),190,82,'L','+ 4'); hop(f,X(7),X(3),272,-62,'F','− 4',{off:-26}); }},
    {h:'Multiply, and divide to go back',x:'4 rows of 6 make 24, so 24 ÷ 4 = 6. Division shares into equal rows.',fig:f=>{ tiles(f,120,96,6,4,48,'E'); f.dim(120,72,408,72,'6',{s:30}); f.dim(96,288,96,96,'4',{c:'F',s:30}); f.t(264,340,'24 tiles',{s:30,b:true,c:'E'}); }},
    {h:'Sometimes a few are left over',x:'17 = 5 × 3 + 2. The 2 is the **remainder**. It is always smaller than the divisor.',fig:f=>{ for (let r=0;r<3;r++) { f.rect(88,66+r*78,260,60,{f:'P',s:'g3',w:3,r:30}); for (let c=0;c<5;c++) f.circ(122+c*48,96+r*78,17,{f:'L'}); f.t(420,96+r*78,'5',{s:30,b:true,c:'L'}); } for (let c=0;c<2;c++) f.circ(122+c*48,330,17,{f:'F'}); f.t(420,330,'2',{s:30,b:true,c:'F'}); }}],
    {after:'Undoing a step is the most useful move in all of mathematics. Every equation is solved that way.'}),

  split('1.2','Long multiplication is one rectangle, cut up',
    'To find 23 × 14, draw a rectangle 23 long and 14 wide. Cut it at the tens.|Four easy pieces remain: 200, 30, 80 and 12. Add them and you have the area.|The method on paper does the same. Its two lines are the two rows of the picture: 23~×~10~=~230 and 23~×~4~=~92.',
    {topic:'Why the method works',eq:'23\\times14=\\E{200+30+80+12}=\\E{322}',es:38,un:'Check by rounding: 20 × 15 = 300, so 322 is believable.'},
    f=>{ const x=144,y=192,u=33,a=20*u,b=3*u,c=10*u,d=4*u; const P=[[x,y,a,c,'200','20 × 10'],[x+a,y,b,c,'30','3 × 10'],[x,y+c,a,d,'80','20 × 4'],[x+a,y+c,b,d,'12','3 × 4']]; P.forEach(([X,Y,w,h,t,s],i)=>{ f.rect(X,Y,w,h,{f:pale('E',[.66,.8,.8,.9][i]),s:'E',w:4}); f.t(X+w/2,Y+h/2-(i===0?26:0),t,{s:i?36:64,b:true,c:'E'}); if (!i) f.t(X+w/2,Y+h/2+34,s,{s:30}); });
      f.dim(x,y-36,x+a,y-36,'20',{s:34}); f.dim(x+a,y-36,x+a+b,y-36,'3',{s:34}); f.dim(x-28,y+c,x-28,y,'10',{c:'F',s:34}); f.dim(x-28,y+c+d,x-28,y+c,'4',{c:'F',s:34}); f.t(x+(a+b)/2,y+c+d+74,'area = 23 × 14',{s:34,b:true}); }),

  split('1.3','Below zero: numbers with a direction',
    'A frozen morning, a basement floor, money you owe: all need numbers on the other side of zero.|**To add**, step to the right. **To subtract**, step to the left.|Subtracting a negative takes a debt away, and losing a debt is a gain. So you step to the right after all.',
    {eq:['a+(-b)=a-b','a-(-b)=a+b'],es:44,un:'Two signs in a row: different signs make −, equal signs make +.'},
    f=>{ const row=(y,from,to,t,c,l)=>{ const X=nline(f,96,y,864,-5,5); hop(f,X(from),X(to),y-16,84,c,l,{s:32}); f.circ(X(from),y,12,{f:'P',s:'K',w:5}); f.circ(X(to),y,12,{f:c}); f.t(528,y+88,t,{s:36,b:true}); }; row(190,2,-3,'2 − 5 = −3','F','5 to the left'); row(480,-3,1,'−3 + 4 = 1','L','4 to the right'); row(770,3,5,'3 − (−2) = 5','L','2 to the right'); }),

  steps('1.4','Why does minus times minus give plus?',[['3\\times(-2)=-6','Three debts of 2 rupees.'],['2\\times(-2)=-4','One debt fewer, and the answer rises by 2.'],['1\\times(-2)=-2','It rises by 2 again.'],['0\\times(-2)=0','No debts, nothing owed.'],['(-1)\\times(-2)=\\L{+2}','The pattern cannot stop here. Taking away a debt of 2 leaves you 2 better off.','res']],{ew:430,es:46},
    f=>{ f.t(320,120,'The sign of a product',{s:32,b:true}); const S=(x,y,t,c)=>{ f.rect(x,y,144,144,{f:c?pale(c,.72):'g1',s:'g4',w:4}); f.t(x+72,y+72,t,{s:84,b:true,c:c||'K'}); }; f.t(168,264,'×',{s:60,b:true}); S(240,192,'+'); S(384,192,'−'); S(96,336,'+'); S(96,480,'−'); S(240,336,'+','L'); S(384,336,'−','F'); S(240,480,'−','F'); S(384,480,'+','L'); f.t(320,700,'equal signs: **plus**',{s:32}); f.t(320,750,'different signs: **minus**',{s:32}); f.t(320,830,'The same table works<br>for division.',{s:28}); }),

  steps('1.5','Which operation goes first?',[['20-3\\times\\L{(2+4)}^2\\div9+1','**Brackets** first.'],['20-3\\times\\L{6^2}\\div9+1','Then powers and roots.'],['20-\\L{3\\times36}\\div9+1','× and ÷ share a rank. Work from left to right.'],['20-\\L{108\\div9}+1','The × stood first, so now it is the turn of ÷.'],['\\L{20-12}+1','+ and − share the last rank. Left to right again.'],['=9','Adding 12 + 1 first would give 7, which is wrong.','res']],{ew:540,es:42},
    f=>{ const st=[['Brackets','( )',96],['Orders','a^2, √',232],['Divide, Multiply','÷ and ×',368],['Add, Subtract','+ and −',504]]; st.forEach(([t,u,y],i)=>{ const w=300+i*72; f.rect(320-w/2,y,w,120,{f:i?pale('L',.88-.0*i):'Y',s:'g4',w:4,r:10}); f.t(320,y+44,t,{s:34,b:true}); f.t(320,y+86,u.replace('a^2','*a*^2'),{s:28}); }); f.v(320,640,0,-0,'K'); f.t(320,690,'**BODMAS**, top to bottom',{s:34}); f.t(320,786,'÷ and × stand on one step.<br>So do + and −.<br>On one step: left to right.',{s:30}); }),

  cards('1.6','Three laws you have used all your life',[
    {h:'Order does not matter',eq:'a\\times b=b\\times a',x:'Turn the rectangle: same tiles. This is the **commutative** law.',fig:f=>{ tiles(f,48,120,5,3,44,'L'); tiles(f,336,76,3,5,44,'L'); f.t(158,300,'3 × 5',{s:30,b:true}); f.t(402,340,'5 × 3',{s:30,b:true}); }},
    {h:'Grouping does not matter',eq:'(a\\times b)\\times c=a\\times(b\\times c)',x:'Same small boxes, packed in another order: the **associative** law.',fig:f=>{ const g=(x,y,n,c,r)=>{ f.rect(x-10,y-10,c*34+20,r*34+20,{f:'P',s:'g3',w:3,r:8}); tiles(f,x,y,c,r,34,'E',{w:2,ew:3}); }; for (let i=0;i<4;i++) g(44+i*120,78,0,2,3,0); f.t(266,232,'4 bags of (2 × 3)',{s:28,b:true}); for (let i=0;i<2;i++) g(104+i*190,272,0,4,1); f.t(266,352,'2 × 3 of these strips of 4',{s:28,b:true}); }},
    {h:'Share out the multiplication',eq:'a(b+c)=ab+ac',x:'Cut the rectangle in two: the **distributive** law. Algebra lives on it.',fig:f=>{ tiles(f,90,110,5,4,48,'L'); tiles(f,90+240,110,2,4,48,'F'); f.dim(90,88,330,88,'5',{s:30}); f.dim(330,88,426,88,'2',{s:30,c:'F'}); f.t(210,340,'4 × 5',{s:30,b:true,c:'L'}); f.t(378,340,'4 × 2',{s:30,b:true,c:'F'}); }}],
    {es:38,after:'Subtraction and division break the first two laws: 5 − 3 is not 3 − 5, and 8 ÷ 2 is not 2 ÷ 8.'}),

  split('1.7','Each new family of numbers answers a new question',
    '- 2 − 5? The **whole numbers** fail, so we add the negatives: **integers**, Z.|- 3 ÷ 4? Integers fail, so we add fractions: **rational numbers**, Q. Their decimals stop or repeat.|- The side of a square of area 2? No fraction fits. √2 and π are **irrational**: their decimals never stop and never repeat.|Together they fill the number line: the **real numbers**, R.',
    {un:'N starts at 1, W at 0. Every integer is a fraction too: 7 = 7/1.'},
    f=>{ const B=[[48,48,960,848,'L',.9,'R','real numbers'],[96,272,720,576,'L',.8,'Q','rational'],[144,416,576,384,'L',.68,'Z','integers'],[192,560,432,192,'L',.5,'W','whole numbers'],[336,576,272,112,'L',.3,'N','natural']]; B.slice(0,4).forEach(([x,y,w,h,c,t])=>f.rect(x,y,w,h,{f:pale(c,t),s:'L',w:4,r:26}));
      f.t(80,98,'**R** real numbers',{s:34,a:'s'}); f.t(128,320,'**Q** rational numbers',{s:32,a:'s'}); f.t(176,462,'**Z** integers',{s:32,a:'s'}); f.t(224,604,'**W** whole numbers',{s:30,a:'s'});
      [['√2',180,180],['π',330,230],['√5',480,170],['*e*',640,225],['−√3',800,175],['½',500,366],['−2.75',650,330],['0.333…',700,380],['−1',440,510],['−12',560,470],['−400',640,535],['0',270,690]].forEach(([t,x,y])=>f.t(x,y,t,{s:34,b:true}));
      f.rect(330,636,270,94,{f:pale('L',.22),s:'L',w:4,r:20}); f.t(465,662,'**N** natural numbers',{s:24,c:'P'}); f.t(465,702,'1, 2, 3, …',{s:30,b:true,c:'P'}); f.t(912,560,'irrational:<br>everything<br>out here',{s:28}); }),

  cards('1.8','Sets: who is in, who is out',[
    {h:'Union  *A* ∪ *B*',x:'In *A* or in *B* or in both.',fig:f=>{ venn(f,148,244,216,100,{a:'L',b:'L',ab:'L'},{ti:.62}); AB(f); }},
    {h:'Intersection  *A* ∩ *B*',x:'In both at once.',fig:f=>{ venn(f,148,244,216,100,{ab:'L'}); AB(f); }},
    {h:'Difference  *A* − *B*',x:'In *A* but not in *B*.',fig:f=>{ venn(f,148,244,216,100,{a:'L'}); AB(f); }},
    {h:'Complement  *A*′',x:'Everything that is not in *A*.',fig:f=>{ f.rect(36,60,320,280,{f:pale('L',.62),s:'g4',w:4,r:10}); f.circ(196,200,92,{f:'P',s:'L',w:6}); f.t(196,200,'*A*',{s:36,b:true,c:'L'}); }}],
    {h:400,text:'A **set** is a collection with a clear rule for membership. For *A* = {2, 4, 6} we write 4 ∈ *A* (is in) and 5 ∉ *A* (is not in). {2, 4} is a **subset** of *A*. The empty set is ∅.',after:'To count a union, take the overlap away once: *n*(*A* ∪ *B*) = *n*(*A*) + *n*(*B*) − *n*(*A* ∩ *B*).'}),

  ex('1.8','Tea, coffee, both or neither?','In a class of 40, 26 drink tea, 18 drink coffee and 9 drink both.|How many drink neither?',
    [['n(T\\cup C)=n(T)+n(C)-n(T\\cap C)','Count everybody who drinks something. The 9 were counted twice, so take them off once.'],['n(T\\cup C)=26+18-9=35','Put in the numbers.'],['40-35=5','The rest drink neither.']],
    '5 students drink neither',{es:42,chk:'Fill the picture from the middle: 9 both, 17 only tea, 9 only coffee. And 17~+~9~+~9~+~5~=~40.',num:[[40-(26+18-9),5]]},
    f=>{ venn(f,310,490,236,150,{a:'L',b:'F',ab:'E'},{box:[48,34,704,404],t:.7,ti:.6}); f.t(230,236,'17',{s:52,b:true,c:'L'}); f.t(400,236,'9',{s:52,b:true,c:'E'}); f.t(570,236,'9',{s:52,b:true,c:'F'}); f.t(690,390,'5',{s:52,b:true}); f.t(150,88,'tea',{s:30,b:true,c:'L'}); f.t(650,88,'coffee',{s:30,b:true,c:'F'}); }),

  cards('1.9','If … then: never read it backwards',[
    {h:'The statement is true',x:'“If a number ends in 0, then 5 divides it.” The small circle lies inside the big one.',fig:f=>nest(f,0)},
    {h:'Read backwards, it is false',x:'“If 5 divides it, then it ends in 0.” No: 15. One **counterexample** is enough to sink this **converse**.',fig:f=>nest(f,1)},
    {h:'Both parts denied: true again',x:'“If 5 does not divide it, it does not end in 0.” The **contrapositive** holds whenever the statement does.',fig:f=>nest(f,2)}],
    {after:'Only when both directions are true do we say **if and only if**: a number is even if and only if its last digit is even.'}),

  steps('1.9','Why √2 can never be a fraction',[['\\sqrt2=\\frac ab','Suppose it were a fraction, cancelled as far as possible.'],['a^2=2b^2','Square both sides. So *a*^2 is even. Odd numbers have odd squares, so *a* itself is even.'],['(2k)^2=2b^2','Write *a* as twice another number *k*.'],['b^2=2k^2','Divide by 2. Now *b* is even as well.'],['\\text{both even?}','Then 2 would still cancel, and line 1 said it does not. So no such fraction exists.','res']],{es:46,ew:380,topic:'Proof by contradiction'},
    f=>{ const x=212,y=310,z=210; f.rect(x,y-z,z,z,{f:pale('L',.8),s:'L',w:5}); f.line(x,y,x+z,y-z,{s:'E',w:9}); f.t(x+z/2,y+34,'1',{s:36,b:true,c:'L'}); f.t(x+z+28,y-z/2,'1',{s:36,b:true,c:'L'}); f.m(x+z/2-40,y-z/2-36,'\\sqrt2',{s:46,c:'E'}); f.t(320,430,'Close, but never there',{s:32,b:true}); [['\\frac75=1.4'],['\\frac{17}{12}=1.41666\\ldots'],['\\frac{41}{29}=1.41379\\ldots'],['\\frac{99}{70}=1.41428\\ldots']].forEach(([a],i)=>f.m(160,508+i*92,a,{s:34,a:'s'})); f.m(160,876,'\\sqrt2=1.41421\\ldots',{s:42,a:'s',c:'E'}); })
  ]};
