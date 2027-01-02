import {stop,split,steps,table,cards,ex} from '../../build/kit.mjs';
import {pale,coin,wedge,lens,mini} from '../../build/mfig.mjs';
import {rng} from '../../build/fig.mjs';
const E=Math.exp;
// forty simulated pairs with a wanted correlation; gives the points and the correlation they really have
const cloud=(r,seed)=>{ const R=rng(seed),N=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(2*Math.PI*R()),p=[]; while (p.length<40) { const a=N(),b=r*a+Math.sqrt(1-r*r)*N(); if (Math.abs(a)<2.3&&Math.abs(b)<2.3) p.push([a,b]); } const m=i=>p.reduce((s,q)=>s+q[i],0)/40,A=m(0),B=m(1),s=f=>p.reduce((t,q)=>t+f(q),0); return {p,r:s(q=>(q[0]-A)*(q[1]-B))/Math.sqrt(s(q=>(q[0]-A)**2)*s(q=>(q[1]-B)**2))}; };
const scatter=(r,seed,c)=>f=>{ const d=cloud(r,seed),m=mini(f,70,60,393,270,null,{xr:[-2.5,2.5],yr:[-2.5,2.5],bare:true}); f.line(60,340,480,340,{s:'K',w:4}); f.head(490,340,0,'K',8); f.line(60,340,60,50,{s:'K',w:4}); f.head(60,40,-90,'K',8); for (const [a,b] of d.p) f.circ(m.X(a),m.Y(b),8,{f:c,o:.75}); f.t(266,374,`*r* = ${d.r<0?'−':''}${Math.abs(d.r).toFixed(2)}`,{s:36,b:true}); };
export default {
  hindi:{'19':'सांख्यिकी'}, stops:{'19':'mean and spread'},
  toc:[['19','Statistics'],['19.1','Charts'],['19.2','Mean, median, mode'],['19.3','Grouped data'],['19.4','Spread'],['19.5','Two quantities'],['19.6','Charts that mislead'],['19.7','Repeated measurements']],
  slides:[
  stop('19','The average is ₹1.18~lakh.¦Who earns that?','Ten people sit at a tea stall. Nine earn ₹20,000 a month, one earns ₹10 lakh.|- A: most of them|- B: about half|- C: nobody',
    'C. One person pulls the average up. The value in the middle, ₹20,000, describes this group better.',{used:[1,11,12]},
    f=>{ const y0=640,k=54; f.ground(842); for (let i=0;i<10;i++) { const x=84+i*98,rich=i===9,h=(rich?10:.2)*k; f.rect(x-30,y0-h,60,h,{f:'Y',s:'K',w:4}); f.person(x,842,160,{c:rich?'E':'g4'}); } f.line(40,y0,1020,y0,{s:'g5',w:5}); f.line(40,y0-1.18*k,930,y0-1.18*k,{s:'E',w:7,d:true}); f.t(48,y0-1.18*k-40,'average: ₹1.18 lakh',{s:44,b:true,c:'E',a:'s'}); f.t(912,130,'₹10 lakh',{s:44,b:true,a:'e'}); f.t(476,894,'nine times ₹20,000',{s:36,b:true}); }),

  cards('19.1','Four charts for four kinds of question',[
    {h:'Bar chart',x:'Compares things: the favourite sport of 36 pupils.',fig:f=>{ [['cricket',18,'L'],['football',9,'F'],['kabaddi',6,'V'],['chess',3,'A']].forEach(([n,v,c],i)=>{ const y=62+i*88; f.rect(40,y,v*17,40,{f:pale(c,.35),s:c,w:3}); f.t(40,y-20,n,{s:28,b:true,a:'s'}); f.t(40+v*17+14,y+20,String(v),{s:28,b:true,a:'s'}); }); }},
    {h:'Pie chart',x:'Shows the parts of one whole. The same 36 pupils.',fig:f=>{ let a=90; for (const [v,c,t,d] of [[18,'L','50%',.55],[9,'F','25%',.6],[6,'V','17%',.66],[3,'A','8%',.76]]) { const b=a-v*10; wedge(f,196,200,166,a,b,{f:pale(c,.35),s:'P',w:5}); const m=(a+b)/2*Math.PI/180; f.t(196+166*d*Math.cos(m),200-166*d*Math.sin(m),t,{s:30,b:true}); a=b; } }},
    {h:'Line graph',x:'Shows a change: the temperature during one day.',fig:f=>{ const X=h=>62+(h-6)*18.5,Y=t=>330-(t-18)*13.5,D=[[6,22],[9,28],[12,34],[15,36],[18,31],[21,26]]; for (const t of [20,25,30,35]) { f.line(62,Y(t),346,Y(t),{s:'#C9D6E4',w:3}); f.t(52,Y(t),String(t),{s:24,a:'e'}); } f.line(62,330,360,330,{s:'K',w:4}); f.curve(D.map(([h,t])=>[X(h),Y(t)]),{s:'F',w:8}); for (const [h,t] of D) f.circ(X(h),Y(t),9,{f:'F',s:'P',w:3}); for (const h of [6,12,18]) f.t(X(h),358,String(h),{s:24}); f.t(86,42,'°C',{s:26,b:true}); f.t(334,358,'hour',{s:24,b:true}); }},
    {h:'Histogram',x:'Shows a spread: how tall the 36 pupils are.',fig:f=>{ const X=v=>46+(v-140)*10; [2,6,11,9,6,2].forEach((n,i)=>{ f.rect(X(140+i*5),330-n*24,50,n*24,{f:pale('E',.45),s:'E',w:3}); f.t(X(142.5+i*5),330-n*24-18,String(n),{s:24,b:true}); }); f.line(36,330,360,330,{s:'K',w:4}); for (const v of [140,150,160]) f.t(X(v),358,String(v),{s:24}); f.t(338,358,'cm',{s:24,b:true}); }}],
    {after:'The bars of a histogram touch, because its axis is a number line. In a bar chart you may put the bars in any order.'}),

  split('19.2','The mean is where the data balance',
    'Add up all the values and divide by how many there are. That is the **mean**, or average.|Think of each value as a coin lying on a ruler. The mean is the point where the ruler balances: the distances on both sides add up to the same.|So one coin far out pulls hard. That is what happened at the tea stall.',
    {eq:'\\E{\\bar x}=\\frac{x_1+x_2+\\dots+x_n}{n}=\\frac{\\sum x_i}{n}',es:46,un:'Here (2 + 3 + 3 + 6 + 11)/5 = 25/5 = 5.'},
    f=>{ const X=v=>96+72*v,y=380,n={}; f.line(X(5),y+150,X(5),770,{s:'g3',w:4,d:true}); f.poly([[X(5),y+54],[X(5)-54,y+150],[X(5)+54,y+150]],{f:'E'}); f.rect(56,y,944,56,{f:'#F6E3A1',s:'g5',w:5,r:6}); for (let v=0;v<=12;v++) { f.line(X(v),y,X(v),y+13,{s:'g5',w:3}); f.t(X(v),y+34,String(v),{s:28,b:v===5}); } for (const v of [2,3,3,6,11]) { n[v]=(n[v]||0)+1; coin(f,X(v),y-37-(n[v]-1)*71,33,v); } f.t(X(5)+76,y+112,'mean 5',{s:44,b:true,c:'E',a:'s'}); [[2,3,600],[3,2,660],[3,2,720]].forEach(([v,d,q])=>{ f.v(X(5),q,X(v)-X(5),0,'F',null,{w:10}); f.t(X(v)-26,q,String(d),{s:36,b:true,c:'F'}); }); [[6,1,600],[11,6,660]].forEach(([v,d,q])=>{ f.v(X(5),q,X(v)-X(5),0,'L',null,{w:10}); f.t(X(v)+26,q,String(d),{s:36,b:true,c:'L'}); }); f.t(276,830,'3 + 2 + 2 = 7',{s:44,b:true,c:'F'}); f.t(690,830,'1 + 6 = 7',{s:44,b:true,c:'L'}); }),

  split('19.2','Median: the middle.¦Mode: the most common',
    '**Median:** sort the values and take the one in the middle. With an even number of values take the mean of the middle two.|**Mode:** the value that turns up most often. A shoe shop orders by the mode, not by the mean.|One giant in the row changes the mean a lot. The median hardly notices.',
    {un:'Four values, say 3, 5, 8, 9: the median is (5 + 8)/2 = 6.5.'},
    f=>{ const D=[148,152,155,160,163,168,174]; f.ground(380,{h:56}); D.forEach((h,i)=>{ const x=120+i*136,m=i===3; if (m) f.rect(x-58,60,116,376,{f:'Y',o:.55,r:12}); f.person(x,380,h*1.62,{c:m?'E':'g4'}); f.t(x,410,String(h),{s:30,b:m,c:m?'E':'K'}); }); f.t(528,478,'median 160 cm: three are shorter, three are taller',{s:34,b:true,c:'E'}); const N=[1,2,4,6,3,1]; f.line(200,842,800,842,{s:'g5',w:5}); N.forEach((n,i)=>{ const x=260+i*92; for (let j=0;j<n;j++) coin(f,x,816-j*46,21,null,{f:i===3?'F':'g2',sc:i===3?'F':'g3'}); f.t(x,878,String(5+i),{s:32,b:i===3,c:i===3?'F':'K'}); }); f.t(606,606,'mode: size 8',{s:38,b:true,c:'F',a:'s'}); f.t(924,878,'shoe size',{s:30}); }),

  table('19.3','Grouped data: the middle speaks for the class',[
    ['Marks','Middle *x*','Pupils *f*','*f* × *x*','Pupils so far'],
    ['0 to 10','5','2','10','2'],
    ['10 to 20','15','5','75','7'],
    ['20 to 30','25','8','200','15'],
    ['30 to 40','35','5','175','20'],
    ['**Sum**','','**20**','**460**','']],
    {fs:36,cw:[22,20,18,20,20],text:'In a long list often only the groups are known. Then the middle of each class stands for all its pupils.',after:'**Mean** = 460 ÷ 20 = 23 marks. It is an estimate, because the single marks are hidden.'}),

  steps('19.3','Median and mode of grouped data',[
    ['\\frac n2=10','Half of 20 pupils. Number 10 sits in the class 20 to 30, after the first 7.'],
    ['\\V{\\text{median}}=l+\\frac{\\frac n2-F}{f}\\cdot h','*l*: start of this class, *F*: pupils before it, *f*: pupils in it, *h*: its width.'],
    ['=20+\\frac{10-7}{8}\\cdot10=\\V{23.75}','Go 3 of the 8 steps into the class.'],
    ['\\F{\\text{mode}}=l+\\frac{f_1-f_0}{2f_1-f_0-f_2}\\cdot h','Tallest bar *f*_1, its neighbours *f*_0 and *f*_2.'],
    ['=20+\\frac{8-5}{16-5-5}\\cdot10=\\F{25}','Both neighbours are equal, so the mode lies right in the middle.','res']],
    {es:40,ew:520},
    f=>{ const A=f.axes({x:96,y:96,w:468,h:528,xr:[0,43],yr:[0,9.6],xt:[0,10,20,30,40],yt:[2,5,8],yl:'pupils',grid:false}),B=(a,n)=>f.rect(A.X(a),A.Y(n),A.X(a+10)-A.X(a),A.Y(0)-A.Y(n),{f:pale('L',.62),s:'L',w:4}); B(0,2); B(10,5); B(20,8); B(30,5); A.seg(20,5,30,8,{c:'F',w:5,d:false}); A.seg(20,8,30,5,{c:'F',w:5,d:false}); A.seg(25,6.5,25,0,{c:'F',w:5}); A.seg(23.75,0,23.75,8.9,{c:'V',w:7,d:false}); A.dot(25,6.5,{c:'F',r:11}); A.t(23,8.95,'median',{s:34,b:true,c:'V',a:'e',dx:-4}); A.t(31,7.5,'mode',{s:34,b:true,c:'F',a:'s'}); f.line(A.X(25.6),A.Y(6.6),A.X(30.6),A.Y(7.4),{s:'F',w:3}); const x=A.X(23),y=A.Y(0)+6; f.poly([[x,y],[x-20,y+36],[x+20,y+36]],{f:'E'}); f.t(x,y+68,'mean 23',{s:34,b:true,c:'E'}); f.t(320,764,'Rule of thumb for one hump',{s:32,b:true}); f.t(320,838,'mode ≈ 3 × median − 2 × mean<br>71.25 − 46 = 25.25',{s:32}); }),

  split('19.4','Same average, very different buses',
    'You wait 10 minutes on average, for either bus. Which one do you trust? The mean alone cannot tell you.|**Range:** largest value minus smallest. 2 minutes against 16.|**Mean deviation:** the average distance from the mean. 0.4 minutes against 5.2.',
    {eq:'\\text{mean deviation}=\\frac{\\sum|x_i-\\bar x|}{n}',es:44,un:'Bus B: (8 + 5 + 0 + 5 + 8)/5 = 5.2 minutes.'},
    f=>{ const X=v=>128+40*v; [['Bus A',[9,10,10,10,11],330,'V','range 2',210],['Bus B',[2,5,10,15,18],730,'F','range 16',120]].forEach(([n,D,y,c,rg,up])=>{ f.line(90,y,980,y,{s:'g5',w:5}); for (let v=0;v<=20;v+=5) { f.line(X(v),y-10,X(v),y+10,{s:'g5',w:4}); f.t(X(v),y+40,String(v),{s:28}); } const k={}; for (const v of D) { k[v]=(k[v]||0)+1; f.circ(X(v),y-34-(k[v]-1)*56,23,{f:pale(c,.35),s:c,w:5}); } f.dim(X(D[0]),y-up,X(D[4]),y-up,rg,{c,s:34}); f.t(96,y-236,n,{s:44,b:true,c,a:'s'}); f.poly([[X(10),y+62],[X(10)-24,y+104],[X(10)+24,y+104]],{f:'E'}); f.t(X(10)+44,y+88,'mean 10',{s:34,b:true,c:'E',a:'s'}); }); f.t(528,886,'waiting time in minutes, five mornings each',{s:30}); }),

  steps('19.4','The standard deviation in four steps',[
    ['\\E{\\bar x}=\\frac{4+8+6+5+7}{5}=6','Start with the mean.'],
    ['-2\\quad\\;2\\quad\\;0\\quad{-1}\\quad\\;1','How far is each value from it? The sum is always 0, so that alone says nothing.'],
    ['4\\quad\\;4\\quad\\;0\\quad\\;1\\quad\\;1','Square the distances. No minus is left.'],
    ['\\sigma^2=\\frac{4+4+0+1+1}{5}=2','The mean of the squares is the **variance**.'],
    ['\\L\\sigma=\\sqrt2\\approx1.41','Its root is the **standard deviation**, in the unit of the data.','res']],
    {es:42,ew:500,text:'Short cut: mean of the squares minus square of the mean. Here 38 − 36 = 2.'},
    f=>{ const X=v=>320+96*(v-6),y=400; for (const [a,w,t] of [[4,2,.72],[6,2,.72],[5,1,.45],[6,1,.45]]) f.rect(X(a),y-96*w,96*w,96*w,{f:pale('L',t),s:'L',w:4}); f.line(70,y,570,y,{s:'g5',w:5}); for (let v=4;v<=8;v++) { f.circ(X(v),y,11,{f:v===6?'E':'K'}); f.t(X(v),y+40,String(v),{s:32,b:true,c:v===6?'E':'K'}); } f.t(X(4.5),y-146,'4',{s:44,b:true,c:'L'}); f.t(X(7.5),y-146,'4',{s:44,b:true,c:'L'}); f.t(X(5.5),y-48,'1',{s:40,b:true,c:'L'}); f.t(X(6.5),y-48,'1',{s:40,b:true,c:'L'}); f.t(320,130,'each distance, squared',{s:34,b:true}); f.t(320,540,'total area 10, for 5 values',{s:34,b:true}); f.v(320,566,0,56,'g4',null,{w:8}); f.rect(252,646,136,136,{f:pale('L',.55),s:'L',w:5}); f.t(320,714,'2',{s:52,b:true,c:'L'}); f.dim(252,812,388,812,'σ = 1.41',{c:'L',side:-1,s:38}); f.t(430,700,'average<br>square',{s:32,a:'s'}); }),

  split('19.4','Quartiles cut the sorted list into four parts',
    'The **median** halves the sorted list. The **quartiles** *Q*_1 and *Q*_3 halve each half once more.|The box holds the middle half of all values. Its width is called the **interquartile range**.|One extreme value stretches the thin whisker. The box does not move.',
    {eq:'Q_3-Q_1=12-5=7',es:48,un:'Way to school of 11 pupils, in minutes. This picture is a **box plot**.'},
    f=>{ const X=v=>96+42*v,y=260; f.line(X(2),y,X(5),y,{s:'K',w:5}); f.line(X(12),y,X(20),y,{s:'K',w:5}); for (const v of [2,20]) f.line(X(v),y-32,X(v),y+32,{s:'K',w:5}); f.rect(X(5),y-66,X(12)-X(5),132,{f:pale('L',.55),s:'L',w:6}); f.line(X(8),y-66,X(8),y+66,{s:'E',w:10,cap:'butt'}); f.t(X(5)-44,y-104,'*Q*_1 = 5',{s:38,b:true,c:'L'}); f.t(X(8)+8,y-104,'median 8',{s:38,b:true,c:'E'}); f.t(X(12)+46,y-104,'*Q*_3 = 12',{s:38,b:true,c:'L'}); f.t(X(2),y+70,'smallest',{s:30}); f.t(X(20),y+70,'largest',{s:30}); f.line(76,520,1000,520,{s:'g5',w:5}); for (let v=0;v<=20;v+=5) { f.line(X(v),510,X(v),530,{s:'g5',w:4}); f.t(X(v),560,String(v),{s:28}); } for (const v of [2,4,5,6,7,8,9,11,12,15,20]) { f.line(X(v),y+(v>4&&v<13?66:90),X(v),440,{s:'#C9D6E4',w:3}); f.circ(X(v),484,19,{f:v===8?'E':v===5||v===12?'L':'g3'}); } [2,4,5,6,7,8,9,11,12,15,20].forEach((v,i)=>{ const k=[2,5,8].includes(i); f.rect(66+i*84,692,84,84,{f:k?(i===5?pale('E',.55):pale('L',.55)):'P',s:'g4',w:4}); f.t(108+i*84,734,String(v),{s:40,b:true}); }); f.t(528,642,'the sorted list',{s:34,b:true}); f.t(528,836,'The three coloured values cut it into four groups of two.',{s:32}); }),

  split('19.4','The bell curve: where most values gather',
    'When many small, independent chances add up, the values pile up in a bell: the **normal distribution**.|A machine fills sugar bags, 1000 g on average, with *σ* = 5 g. Then about 95 of 100 bags hold between 990 g and 1010 g.|Mean, median and mode sit together at the top.',
    {extra:true,topic:'The normal distribution',eq:'f(x)=\\frac1{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(x-\\bar x)^2}{2\\sigma^2}}',es:48,un:'Gas molecules follow this curve in each direction (Ch 12).'},
    f=>{ const X=z=>528+132*z,Y=p=>528-p*1040,g=z=>E(-z*z/2)/Math.sqrt(2*Math.PI),A=(a,b,t)=>{ const p=[]; for (let i=0;i<=30;i++) { const z=a+(b-a)*i/30; p.push([X(z),Y(g(z))]); } f.poly([[X(a),Y(0)],...p,[X(b),Y(0)]],{f:pale('E',t)}); }; A(-3,-2,.82); A(2,3,.82); A(-2,-1,.62); A(1,2,.62); A(-1,1,.36); for (const z of [-3,3]) f.line(X(z),Y(0)+52,X(z),800,{s:'g3',w:3,d:true}); for (const z of [-2,2]) f.line(X(z),Y(0)+52,X(z),710,{s:'g3',w:3,d:true}); for (const z of [-1,1]) f.line(X(z),Y(0)+52,X(z),620,{s:'g3',w:3,d:true}); f.curve(Array.from({length:81},(_,i)=>{ const z=-3.7+i*7.4/80; return [X(z),Y(g(z))]; }),{s:'E',w:9}); f.line(40,Y(0),1016,Y(0),{s:'K',w:5}); for (let z=-3;z<=3;z++) { f.line(X(z),Y(0),X(z),Y(0)+12,{s:'K',w:4}); f.t(X(z),Y(0)+36,String(1000+5*z),{s:28,b:z===0}); } f.dim(X(-1),640,X(1),640,'about 68%',{c:'E',s:36}); f.dim(X(-2),730,X(2),730,'about 95%',{c:'E',s:36}); f.dim(X(-3),820,X(3),820,'about 99.7%',{c:'E',s:36}); f.t(528,884,'grams in a bag',{s:30}); }),

  split('19.5','The best line keeps the squares small',
    'At stop 15 you drew this line by eye. Now calculate it.|Every point misses the line by a small gap. Put a square on each gap. The best line makes the **total area of these squares** as small as possible: *least squares*.|It always runs through the point of the two means.',
    {eq:[['\\V m=\\frac{\\sum(\\L x-\\bar{\\L x})(\\F y-\\bar{\\F y})}{\\sum(\\L x-\\bar{\\L x})^2}=\\frac{34.25}{17.5}=1.96',42]],un:'Through (3.5, 7.05) with this slope: *y* = 1.96*x* + 0.20.'},
    f=>{ const D=[[1,2.3],[2,3.7],[3,6.4],[4,7.8],[5,10.4],[6,11.7]],m=34.25/17.5,b=7.05-3.5*m,g=v=>m*v+b,A=f.axes({x:144,y:96,w:768,h:672,xr:[0,8],yr:[0,14],xt:[1,2,3,4,5,6,7],yt:[2,4,6,8,10,12],xl:'{L:load in N}',yl:'{F:stretch in cm}',grid:false}),z=(c,x,y,q,w)=>{ f.line(x-q,y-q,x+q,y+q,{s:c,w}); f.line(x-q,y+q,x+q,y-q,{s:c,w}); }; A.fn(g,{from:0,to:6.9,c:'V',w:8}); D.forEach(([x,y])=>{ A.seg(x,y,x,g(x),{c:'E',w:6,d:false}); z('F',A.X(x),A.Y(y),13,6); }); A.dot(3.5,7.05,{c:'K',r:12}); A.t(3.5,7.05,'point of<br>the means',{s:30,a:'e',dx:-34,dy:-36}); const cx=744,cy=590,r=160,k=7; f.line(A.X(5)+14,A.Y(10)+12,cx+10,cy-r,{s:'g3',w:4,d:true}); f.circ(A.X(5),A.Y(10.2),30,{f:'none',s:'g4',w:4}); lens(f,cx,cy,r,()=>{ const s=m*48/96,G=.414*48*k,y0=cy+70; f.rect(cx-20-G,y0-G,G,G,{f:pale('E',.6),s:'E',w:4}); f.line(cx-20-300,y0+300*s,cx-20+300,y0-300*s,{s:'V',w:14}); f.line(cx-20,y0,cx-20,y0-G,{s:'E',w:10}); z('F',cx-20,y0-G,24,11); }); f.t(cx+30,cy+118,'line',{s:32,b:true,c:'V'}); f.t(cx+56,cy-100,'point',{s:32,b:true,c:'F'}); f.t(528,884,'point of the means: 3.5 N and 7.05 cm',{s:30}); }),

  cards('19.5','The correlation tells how well a line fits',[
    {h:'Up together',x:'Close to +1: the points hug a rising line.',fig:scatter(.92,3542,'V')},
    {h:'No connection',x:'Close to 0: no line helps you to guess.',fig:scatter(0,1663,'S')},
    {h:'One up, one down',x:'Close to −1: the points hug a falling line.',fig:scatter(-.88,3573,'F')}],
    {text:'The number *r* always lies between −1 and +1. Each picture shows 40 simulated pairs.',after:'**Correlation is not cause.** More ice cream is sold on days with more swimming accidents. The heat is behind both.'}),

  cards('19.6','How a chart lies without one wrong number',[
    {h:'Cut axis',x:'98 looks three times as tall as 96.',fig:f=>{ const B=(x,h1,h2,t)=>{ f.line(x-14,318,x+150,318,{s:'K',w:4}); f.rect(x,318-h1,58,h1,{f:pale('F',.35),s:'F',w:3}); f.rect(x+76,318-h2,58,h2,{f:pale('F',.35),s:'F',w:3}); f.t(x+67,352,t,{s:28,b:true}); f.t(x+29,318-h1-22,'96',{s:28,b:true}); f.t(x+105,318-h2-22,'98',{s:28,b:true}); }; B(36,80,240,'from 95'); B(222,240*96/98,240,'from 0'); }},
    {h:'Swollen picture',x:'Twice the money, but four times the area.',fig:f=>{ coin(f,92,262,56,'₹1',{s:46}); coin(f,266,206,112,'₹2',{s:92}); f.line(20,320,372,320,{s:'K',w:4}); }},
    {h:'Handy window',x:'Only the green part is shown to you. It rises!',fig:f=>{ const g=u=>90+u*210+46*Math.sin(u*17)+8*Math.sin(u*41),p=Array.from({length:81},(_,i)=>[40+i*4,g(i/80)]); f.rect(40+.465*320,50,.18*320,268,{f:pale('V',.72),s:'V',w:4}); f.curve(p,{s:'g3',w:7}); f.curve(p.slice(38,51),{s:'V',w:10}); f.line(30,330,366,330,{s:'K',w:4}); f.line(30,330,30,40,{s:'K',w:4}); }},
    {h:'Percent of what?',x:'One case became two. So ask: how many?',fig:f=>{ f.t(196,110,'+100%',{s:84,b:true,c:'F'}); f.circ(80,256,30,{f:'F'}); f.v(136,256,90,0,'g4',null,{w:9}); f.circ(276,256,30,{f:'F'}); f.circ(350,256,30,{f:'F'}); }}],
    {after:'Three questions for every chart: Where does the axis start? Which part is missing? Percent of how many?'}),

  ex('19.7','How long does one swing take?','Five times you stop the swing of a pendulum: 2.04, 1.98, 2.00, 2.02 and 1.96 seconds.|What do you write in the lab book?',
    [['\\E{\\bar T}=\\frac{2.04+1.98+2.00+2.02+1.96}{5}=2.00\\u s','The mean is the best guess for the true value.'],['0.04\\quad0.02\\quad0.00\\quad0.02\\quad0.04','The distance of each reading from the mean, without sign.'],['\\overline{\\Delta T}=\\frac{0.12}{5}=0.024\\u s','The mean of these distances.'],['\\frac{0.024}{2.00}\\times100\\%=1.2\\%','Compared with the value itself: the relative error.']],
    '*T* = (2.00 ± 0.02) s, so within about 1%',{topic:'Mean and mean error',es:40,chk:'One digit is enough for the error. Ch 1 does the same with a vernier calliper.',num:[[(2.04+1.98+2+2.02+1.96)/5,2],[.12/5,.024],[1.2,.024/2*100]]},
    f=>{ const X=v=>80+(v-1.94)*5333,y=330; f.rect(X(1.976),90,X(2.024)-X(1.976),y-90,{f:pale('E',.72),r:8}); f.line(X(2),90,X(2),y,{s:'E',w:7}); f.line(50,y,750,y,{s:'g5',w:5}); for (const v of [1.94,1.96,1.98,2,2.02,2.04,2.06]) { f.line(X(v),y-10,X(v),y+10,{s:'g5',w:4}); f.t(X(v),y+40,v.toFixed(2),{s:28,b:v===2}); } for (const v of [2.04,1.98,2,2.02,1.96]) f.circ(X(v),y-44,20,{f:'L',s:'P',w:4}); f.t(X(2),58,'mean ± mean error',{s:34,b:true,c:'E'}); f.t(400,424,'time in s',{s:28}); })
  ]};
