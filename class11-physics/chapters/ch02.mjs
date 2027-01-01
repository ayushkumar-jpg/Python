import {cover,map,split,wide,steps,law,table,cards,ex,recall,traps,sheet,end} from '../build/kit.mjs';

export default {
  n:2, title:'Motion in a Straight Line', hi:'सरल रेखा में गति', place:'The railway line', deep:'#5E1626',
  toc:[['2.1','Introduction'],['2.2','Instantaneous velocity and speed'],['2.3','Acceleration'],['2.4','Kinematic equations for uniformly accelerated motion']],
  slides:[
  cover(f=>{
    f.raw('<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7C59A"/><stop offset="1" stop-color="#FCE9D2"/></linearGradient></defs>');
    f.rect(0,0,1920,1080,{f:'url(#sk)'}); f.circ(1380,330,120,{f:'#FFF3D6'});
    f.path('M0 560Q240 430 520 520T1050 480T1560 520T1920 440V800H0Z',{f:'#D99A86'}); f.path('M0 640Q300 560 640 620T1280 590T1920 600V820H0Z',{f:'#B5605A'});
    f.rect(0,760,1920,320,{f:'#5E1626'}); f.path('M0 800L1920 740V1080H0Z',{f:'#7A2433'});
    f.g('transform="translate(1900,772)"',()=>{ f.train(0,0,1500,3,{h:230}); }); 
    f.rect(0,772,1920,14,{f:'#2A0B12'}); for(let i=0;i<32;i++) f.rect(i*62+8,790,34,16,{f:'#3F0F1A'}); f.rect(0,806,1920,10,{f:'#2A0B12'});
    for (const x of [300,960,1620]) { f.rect(x-5,250,10,520,{f:'#3F0F1A'}); f.line(x-5,290,x+120,290,{s:'#3F0F1A',w:8}); } f.line(0,300,1920,300,{s:'#3F0F1A',w:3});
    f.rect(230,880,18,200,{f:'#16181D'}); f.rect(1020,880,18,200,{f:'#16181D'});
  },[110,540,1060,380]),
  map('Four stops, one straight track','A train on one track is the simplest motion there is: forward or backward, nothing else.'),

  split('2.1','A point object keeps the sums simple',
    'When a body moves much farther than its own length, we treat it as a **point object**. A 400 m train on a 1400 km run is a dot on the map.|The branch that describes motion without asking what causes it is **kinematics**. Motion along one line is **rectilinear**.|- Same object, new question: a train crossing a 200 m bridge is not a point.|- “At rest” always means “at rest compared with something”.',
    f=>{ f.ground(700); f.t(528,90,'Same train, two questions',{s:30,b:true});
      f.path('M110 300Q330 190 530 300T950 270',{s:'g3',w:6}); f.circ(110,300,14,{f:'g5'}); f.circ(950,270,14,{f:'g5'}); f.t(140,352,'Delhi',{s:28}); f.t(900,322,'Mumbai',{s:28}); f.circ(560,311,13,{f:'Y',s:'K',w:4}); f.t(560,232,'the train is a dot',{s:28}); f.t(528,412,'1400 km route: point object',{s:28,b:true});
      f.rect(330,700,420,18,{f:'g5'}); for(const x of [370,530,690]) f.rect(x,718,26,150,{f:'g3'}); f.train(640,700,520,2,{h:110}); f.dim(330,792,750,792,null,{}); f.t(540,832,'200 m bridge',{c:'L',s:28,b:true}); f.dim(126,552,640,552,null,{}); f.t(383,520,'400 m train',{c:'L',s:28,b:true}); f.t(528,908,'Bridge crossing: length matters',{s:28,b:true}); }),

  split('2.1','Position needs an origin and a direction',
    'Choose a point as the **origin**, a line as the axis, and one direction as positive. Then every position is a single signed number, {L:*x*}.|**Path length** adds up every metre travelled. It never decreases.|**Displacement** only compares where you ended with where you began. It can be positive, negative or zero.',
    {topic:'Position, path length and displacement',eq:'\\L{\\Delta x}=\\L{x_2}-\\L{x_1}',un:'SI unit m. Displacement is never larger in size than path length.'},
    f=>{ const X=v=>120+v*8.2; f.line(70,520,986,520,{s:'K',w:5,cap:'butt'}); f.head(1002,520,0,'K',11); for(const v of [0,20,40,60,80,100]) { f.line(X(v),508,X(v),532,{s:'K',w:4}); f.t(X(v),562,String(v),{s:24}); } f.t(980,604,'x (m)',{s:26,b:true}); f.t(X(0),604,'origin O',{s:26});
      f.auto(X(0),506,120); f.auto(X(60),506,120,{left:true}); f.path(`M${X(0)} 350Q${X(50)} 250 ${X(100)} 330`,{s:'g3',w:6,d:true}); f.path(`M${X(100)} 352Q${X(82)} 396 ${X(64)} 384`,{s:'g3',w:6,d:true}); f.head(X(61),380,188,'g3',13); f.t(X(50),240,'goes 100 m out, 40 m back',{s:28});
      f.t(528,110,'Path length = 100 + 40 = 140 m',{s:30,b:true}); f.v(X(0),690,X(60)-X(0),0,'L',null,{w:12}); f.t(X(30),740,'displacement {L:Δ*x*} = +60 m',{s:30,b:true}); }),

  cards('2.1','Average speed and average velocity answer different questions',[
    {h:'Average speed',eq:'\\V{v_{\\text{avg}}}=\\frac{\\L{\\text{path length}}}{\\Delta t}',x:'How much ground was covered each second? Always positive.',un:'Trip shown: 140 m in 20 s gives 7 m s^-1',
      fig:f=>{ const a=f.axes({x:110,y:90,w:620,h:220,xr:[0,20],yr:[0,150],xt:[0,10,20],yt:[50,100,150],xl:'t (s)',yl:'path length (m)'}); a.fn(t=>7*t,{c:'L'}); a.dot(20,140,{c:'L'}); }},
    {h:'Average velocity',eq:'\\V{\\bar v}=\\frac{\\L{x_2}-\\L{x_1}}{t_2-t_1}=\\frac{\\L{\\Delta x}}{\\Delta t}',x:'How fast did the position change? Carries a sign, the sign of {L:Δ*x*}.',un:'Same trip: +60 m in 20 s gives +3 m s^-1',
      fig:f=>{ const a=f.axes({x:110,y:90,w:620,h:220,xr:[0,20],yr:[0,150],xt:[0,10,20],yt:[50,100,150],xl:'t (s)',yl:'x (m)'}); a.pts([[0,0],[14,100],[20,60]],{c:'L'}); a.seg(0,0,20,60,{c:'V',w:5}); a.dot(20,60,{c:'L'}); a.t(15,22,'slope = average velocity',{c:'V',s:24,b:true}); }}],
    {topic:'Average speed and average velocity',h:380}),

  split('2.2','Zoom in until the curve looks straight',
    'Average velocity blurs the details. To get the velocity **at one instant**, shrink the time interval around it.|As Δ*t* gets smaller, the line joining the two points (the secant) turns into the **tangent**.|The value it settles on is the **instantaneous velocity**.',
    {eq:'\\V v=\\lim_{\\Delta t\\to 0}\\frac{\\L{\\Delta x}}{\\Delta t}=\\frac{\\dd\\L x}{\\dd t}',un:'SI unit m s^-1, dimensions [L T^-1]. The slope of the {L:blue} graph is the {V:green} quantity.'},
    f=>{ const a=f.axes({x:130,y:110,w:800,h:640,xr:[0,7],yr:[0,30],xt:[1,2,3,4,5,6],yt:[5,10,15,20,25],xl:'t (s)',yl:'x (m)',yc:'L'}); const g=t=>.6*t*t+1;
      a.fn(g,{c:'L',to:6.6}); for (const [q,o] of [[6,.35],[5,.55],[4,.8]]) { const m=(g(q)-g(3))/(q-3); f.g(`opacity="${o}"`,()=>a.pts([[2.2,g(3)-.8*m],[q+.5,g(q)+.5*m]],{c:'K',w:4,d:true})); a.dot(q,g(q),{c:'K',r:9}); } const m=3.6; a.pts([[1.2,g(3)-1.8*m],[6.6,g(3)+3.6*m]],{c:'V',w:8}); a.dot(3,g(3),{c:'V',r:13}); a.t(3,g(3),'*t* = 3 s',{dy:50,dx:70,s:28,b:true}); a.t(5.5,12.2,'tangent: slope {V:*v*} = 3.6 m s^-1',{s:28,b:true,dx:0}); a.t(3.6,26.6,'secants close in',{s:28}); }),

  table('2.2','Watch the limit happen',[['Δ*t* (s)','*x* at 3 s (m)','*x* at 3 + Δ*t* (m)','Δ*x* (m)','Δ*x* / Δ*t* (m s^-1)'],['3','6.4','22.6','16.2','5.4'],['1','6.4','10.6','4.2','4.2'],['0.1','6.4','6.766','0.366','3.66'],['0.01','6.4','6.43606','0.03606','3.606'],['-> 0','6.4','','','{V:**3.6**}']],
    {text:'For {L:*x*} = 1 + 0.6*t*^2 (in metres), squeeze the interval after *t* = 3 s. The ratio homes in on one number.',after:'Differentiation gives the same answer in one line: d*x*/d*t* = 1.2*t*, which is 3.6 m s^-1 at *t* = 3 s.',fs:32,b0:true}),
  ]};
