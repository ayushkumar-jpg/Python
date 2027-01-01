import {cover,map,think,split,wide,steps,law,table,cards,ex,recall,traps,sheet,end} from '../build/kit.mjs';

export default {
  n:2, title:'Motion in a Straight Line', h1:'Motion in a|Straight Line', hi:'सरल रेखा में गति', place:'The railway line', deep:'#5E1626',
  toc:[['2.1','Introduction'],['2.2','Instantaneous velocity and speed'],['2.3','Acceleration'],['2.4','Kinematic equations for uniformly accelerated motion','Equations of uniformly accelerated motion']],
  stops:{'2.1':'position, displacement, average velocity','2.2':'velocity at one instant','2.3':'how fast velocity changes','2.4':'the three equations, free fall, braking'},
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
  map('Four stops, one straight track'),

  think('2.4','A ball goes straight up. What is its acceleration at the very top?',
    '- zero, because it has stopped|- 9.8 m s^-2, pointing up|- 9.8 m s^-2, pointing down|Commit to one answer before you click. Section 2.4 shows why.',
    '9.8 m s^-2 downward. Only the velocity is zero there, and only for an instant.',
    f=>{ f.ground(860); f.person(250,860,190,{pose:'up'}); f.path('M470 800C474 330 520 190 560 190S646 330 650 800',{s:'g3',w:5,d:true}); for (const [y,l,x] of [[740,150,472],[540,104,480],[370,62,496]]) { f.ball(x,y,22); f.v(x-44,y+10,0,-l,'V',null,{w:8}); f.ball(1120-x,y,22); f.v(1120-x+44,y-10,0,l>140?112:l,'V',null,{w:8}); }
      f.ball(560,190,26); f.t(500,120,'{V:*v* = 0}',{s:36,b:true,a:'e'}); f.t(620,120,'{A:*a* = ?}',{s:36,b:true,a:'s'}); f.t(390,500,'rising',{s:28,a:'e'}); f.t(730,500,'falling',{s:28,a:'s'}); }),

  split('2.1','A point object keeps the sums simple',
    'When a body moves much farther than its own length, we treat it as a **point object**. A 400 m train on a 1400 km run is a dot on the map.|The branch that describes motion without asking what causes it is **kinematics**. Motion along one line is **rectilinear**.|- Same object, new question: a train crossing a 200 m bridge is not a point.|- “At rest” always means “at rest compared with something”.',
    f=>{ f.ground(700); f.t(528,90,'Same train, two questions',{s:30,b:true});
      f.path('M110 300Q330 190 530 300T950 270',{s:'g3',w:6}); f.circ(110,300,14,{f:'g5'}); f.circ(950,270,14,{f:'g5'}); f.t(150,350,'Delhi',{s:28}); f.t(930,222,'Mumbai',{s:28}); f.circ(560,311,13,{f:'Y',s:'K',w:4}); f.t(560,222,'the train is a dot',{s:28}); f.t(528,412,'1400 km route: point object',{s:28,b:true});
      f.rect(390,700,257,18,{f:'g5'}); for(const x of [408,603]) f.rect(x,718,26,110,{f:'g3'}); f.train(640,700,520,2,{h:110}); f.dim(390,884,647,884,null,{}); f.t(518.5,848,'200 m bridge',{c:'L',s:28,b:true}); f.dim(126,552,640,552,null,{}); f.t(383,520,'400 m train',{c:'L',s:28,b:true}); f.t(816,792,'its length matters here',{s:28,b:true,a:'s',w:220}); }),

  split('2.1','Position needs an origin and a direction',
    'Choose a point as the **origin**, a line as the axis, and one direction as positive. Add a clock, and you have a **frame of reference**. Every position is now a single signed number, {L:*x*}.|**Path length** adds up every metre travelled. It never decreases.|**Displacement** only compares where you ended with where you began. It can be positive, negative or zero.',
    {topic:'Position, path length and displacement',eq:'\\L{\\Delta x}=\\L{x_2}-\\L{x_1}',un:'SI unit m. Displacement is never larger in size than path length.'},
    f=>{ const X=v=>120+v*8.2, y=570; f.line(70,y,986,y,{s:'K',w:5,cap:'butt'}); f.head(1002,y,0,'K',11); for(const v of [0,20,40,60,80,100]) { f.line(X(v),y-12,X(v),y+12,{s:'K',w:4}); f.t(X(v),y+42,String(v),{s:24}); } f.t(980,y+84,'*x* (m)',{s:26,b:true}); f.t(X(0),y+84,'origin O',{s:26});
      f.auto(X(0),y-14,130); f.auto(X(60),y-14,130,{left:true}); f.path(`M${X(0)} ${y-180}Q${X(50)} ${y-290} ${X(100)} ${y-200}`,{s:'g3',w:6,d:true}); f.path(`M${X(100)} ${y-176}Q${X(82)} ${y-126} ${X(66)} ${y-140}`,{s:'g3',w:6,d:true}); f.head(X(62.5),y-145,194,'g3',13); f.t(X(50),y-300,'goes 100 m out, 40 m back',{s:28});
      f.t(528,130,'Path length = 100 + 40 = {L:140 m}',{s:32,b:true}); f.v(X(0),y+170,X(60)-X(0),0,'L',null,{w:12}); f.t(X(30),y+222,'displacement {L:Δ*x*} = {L:+60 m}',{s:32,b:true}); }),

  cards('2.1','Average speed and average velocity answer different questions',[
    {h:'Average speed',eq:'\\V{v_{\\text{avg}}}=\\frac{\\L{\\text{path length}}}{\\Delta t}',x:'How much ground was covered each second? Always positive.',un:'Trip shown: 140 m in 20 s gives 7 m s^-1',
      fig:f=>{ const a=f.axes({x:110,y:72,w:620,h:262,xr:[0,20],yr:[0,150],xt:[0,10,20],yt:[50,100,150],xl:'t (s)',yl:'path length (m)'}); a.fn(t=>7*t,{c:'L'}); a.dot(20,140,{c:'L'}); }},
    {h:'Average velocity',eq:'\\V{\\bar v}=\\frac{\\L{x_2}-\\L{x_1}}{t_2-t_1}=\\frac{\\L{\\Delta x}}{\\Delta t}',x:'How fast did the position change? Carries a sign, the sign of {L:Δ*x*}.',un:'Same trip: +60 m in 20 s gives +3 m s^-1',
      fig:f=>{ const a=f.axes({x:110,y:72,w:620,h:262,xr:[0,20],yr:[0,150],xt:[0,10,20],yt:[50,100,150],xl:'t (s)',yl:'x (m)'}); a.pts([[0,0],[14,100],[20,60]],{c:'L'}); a.seg(0,0,20,60,{c:'V',w:5}); a.dot(20,60,{c:'L'}); a.t(15,22,'slope = average velocity',{c:'V',s:24,b:true}); }}],
    {topic:'Average speed and average velocity',h:425}),

  wide('2.1','Read a position graph like a sentence','The {V:slope} of the {L:*x*}–*t* graph is the velocity. Straight means **uniform motion**, steeper means faster, downhill means coming back.',{topic:'Position–time graphs'},
    f=>{ const a=f.axes({x:220,y:150,w:1440,h:340,xr:[0,60],yr:[0,350],xt:[10,20,30,40,50,60],yt:[100,200,300],xl:'t (s)',yl:'x (m)',yc:'L'}); const g=t=>t<10?50:t<20?50+.5*(t-10)**2:t<35?100+10*(t-20):t<45?300-.5*(45-t)**2:t<50?300-.8*(t-45)**2:280-8*(t-50); a.fn(g,{c:'L',k:240,w:9}); for (const t of [10,20,35,45]) f.line(a.X(t),40,a.X(t),490,{s:'g3',w:3,d:true});
      [[5,'parked','slope zero'],[15,'speeding up','slope growing'],[27.5,'steady','slope constant'],[40,'slowing down','slope shrinking'],[52.5,'coming back','slope negative']].forEach(([t,p,q])=>{ f.t(a.X(t),48,p,{s:30,b:true}); f.t(a.X(t),88,`{V:${q}}`,{s:26}); }); }),

  split('2.2','Zoom in until the curve looks straight',
    'Average velocity blurs the details. To get the velocity **at one instant**, shrink the time interval around it.|As Δ*t* gets smaller, the line joining the two points (the secant) turns into the **tangent**.|The value it settles on is the **instantaneous~velocity**.',
    {eq:'\\V v=\\lim_{\\Delta t\\to 0}\\frac{\\L{\\Delta x}}{\\Delta t}=\\frac{\\dd\\L x}{\\dd t}',un:'SI unit m s^-1, dimensions [L T^-1]. The slope of the {L:blue} graph is the {V:green} quantity.'},
    f=>{ const a=f.axes({x:130,y:110,w:800,h:640,xr:[0,7],yr:[0,28],xt:[1,2,3,4,5,6],yt:[5,10,15,20,25],xl:'t (s)',yl:'x (m)',yc:'L'}); const g=t=>.6*t*t+1;
      a.fn(g,{c:'L',to:6.6}); for (const [q,o] of [[6,.35],[5,.55],[4,.8]]) { const m=(g(q)-g(3))/(q-3); f.g(`opacity="${o}"`,()=>a.pts([[2.2,g(3)-.8*m],[q+.5,g(q)+.5*m]],{c:'K',w:4,d:true})); a.dot(q,g(q),{c:'K',r:9}); } const m=3.6; a.pts([[1.2,g(3)-1.8*m],[6.6,g(3)+3.6*m]],{c:'V',w:8}); a.dot(3,g(3),{c:'V',r:13}); a.t(3,g(3),'*t* = 3 s',{dy:50,dx:70,s:28,b:true}); a.t(5.25,9.6,'tangent at 3 s:<br>slope {V:*v*} = 3.6 m s^-1',{s:28,b:true}); a.t(3.3,21.5,'secants close in<br>on the tangent',{s:28}); }),

  table('2.2','Watch the limit happen',[['Δ*t* (s)','*x* at 3 s (m)','*x* at 3 + Δ*t* (m)','Δ*x* (m)','Δ*x* / Δ*t* (m s^-1)'],['3','6.4','22.6','16.2','5.4'],['1','6.4','10.6','4.2','4.2'],['0.1','6.4','6.766','0.366','3.66'],['0.01','6.4','6.43606','0.03606','3.606'],['shrinks to 0','6.4','closes in on 6.4','shrinks to 0','{V:**settles on 3.6**}']],
    {text:'For {L:*x*} = 1 + 0.6*t*^2 (in metres), squeeze the interval after *t* = 3 s. The ratio homes in on one number.',after:'Differentiation gives the same answer in one line: d*x*/d*t* = 1.2*t*, which is 3.6 m s^-1 at *t* = 3 s.',fs:32,b0:true}),

  split('2.2','A speedometer shows the size of the velocity',
    '**Instantaneous speed** is the magnitude of the instantaneous velocity. These two autos move in opposite directions, so their velocities differ. Their speedometers agree.|Over a longer trip the two can part ways: average speed is always at least as large as the size of average velocity, because path length is never less than displacement.',
    {topic:'Speed and velocity at an instant',eq:'\\text{speed}=|\\V v|',un:'To change km h^-1 into m s^-1, multiply by 5/18. So 43.2 km h^-1 = 12 m s^-1.'},
    f=>{ const cx=528,cy=400,r=250,A=v=>210-v*3; f.circ(cx,cy,r+34,{f:'g1'}); f.circ(cx,cy,r,{f:'P'}); f.arc(cx,cy,r-16,210,-30,'g3',{nohead:true,w:8}); for(let v=0;v<=80;v+=10){ const a=A(v)*Math.PI/180; f.line(cx+(r-20)*Math.cos(a),cy-(r-20)*Math.sin(a),cx+(r-48)*Math.cos(a),cy-(r-48)*Math.sin(a),{s:'K',w:5}); f.t(cx+(r-80)*Math.cos(a),cy-(r-80)*Math.sin(a),String(v),{s:28}); }
      const q=A(43.2)*Math.PI/180; f.line(cx,cy,cx+150*Math.cos(q),cy-150*Math.sin(q),{s:'V',w:12}); f.circ(cx,cy,20,{f:'g5'}); f.t(cx,cy+112,'km h^-1',{s:28}); f.t(cx,cy+168,'43.2',{s:44,b:true});
      f.ground(860); f.auto(250,856,170); f.v(345,800,130,0,'V','+12 m s^-1'); f.auto(806,856,170,{left:true}); f.v(711,740,-130,0,'V','−12 m s^-1'); }),

  ex('2.2','Velocity from a formula for position','An auto leaves its stand so that {L:*x*} = 3 + 1.5*t*^2, with *x* in metres and *t* in seconds.|Find its velocity at 2 s, and its average velocity from 2 s to 4 s.',
    [['\\V v=\\frac{\\dd\\L x}{\\dd t}=3t','Differentiate the position once.'],['\\V v(2)=3\\times 2=\\V{6\\u{m\\,s^{-1}}}','Put in *t* = 2 s.'],['\\L x(2)=9\\u m,\\quad \\L x(4)=27\\u m','For the average, only the two end positions matter.'],['\\V{\\bar v}=\\frac{27-9}{4-2}=\\V{9\\u{m\\,s^{-1}}}','Displacement over time.']],
    'At 2 s: 6 m s^-1. Average: 9 m s^-1.',{chk:'9 m s^-1 is also the velocity at 3 s, the middle of the interval. That always happens when acceleration is constant.',num:[[3*2,6],[(27-9)/2,9]]},
    f=>{ const a=f.axes({x:110,y:60,w:600,h:320,xr:[0,4.6],yr:[0,34],xt:[1,2,3,4],yt:[10,20,30],xl:'t (s)',yl:'x (m)',yc:'L'}); const g=t=>3+1.5*t*t; a.fn(g,{c:'L',to:4.5}); a.pts([[.9,9-6.6],[3.2,9+7.2]],{c:'V',w:6}); a.pts([[2,9],[4,27]],{c:'K',w:4,d:true}); a.dot(2,9,{c:'V'}); a.dot(4,27); a.t(2.3,4.4,'{V:slope 6}',{a:'s',s:28,b:true}); a.t(2.75,20.5,'slope 9',{a:'e',s:28,b:true}); }),

  split('2.3','Acceleration is the rate of change of velocity',
    'Galileo compared change of velocity per metre with change per second. For falling bodies only the second is constant, so that became **acceleration**.|**Average acceleration** is the slope of a secant on the {V:*v*}–*t* graph. **Instantaneous acceleration** is the slope of the tangent.',
    {eq:['\\A{\\bar a}=\\frac{\\V{v_2}-\\V{v_1}}{t_2-t_1}','\\A a=\\lim_{\\Delta t\\to 0}\\frac{\\V{\\Delta v}}{\\Delta t}=\\frac{\\dd\\V v}{\\dd t}'],es:42,un:'SI unit m s^-2, dimensions [L T^-2].'},
    f=>{ const a=f.axes({x:130,y:110,w:800,h:640,xr:[0,7.6],yr:[0,18],xt:[1,2,3,4,5,6,7],yt:[5,10,15],xl:'t (s)',yl:'v (m s^-1)',yc:'V'}); const g=t=>2+.3*t*t; a.fn(g,{c:'V',to:7.2}); a.pts([[2,g(2)],[6,g(6)]],{c:'K',w:4,d:true}); a.pts([[2,g(2)],[6,g(2)]],{c:'K',w:4}); a.pts([[6,g(2)],[6,g(6)]],{c:'V',w:5}); a.pts([[4.3,g(6)-1.7*3.6],[7.25,g(6)+1.25*3.6]],{c:'A',w:8}); a.dot(2,g(2)); a.dot(6,g(6),{c:'A',r:13});
      a.t(4,2.4,'Δ*t* = 4 s',{s:28,b:true}); a.t(6.1,7.4,'{V:Δ*v* =<br>9.6 m s^-1}',{s:28,b:true,a:'s'}); a.t(3.35,9.3,'secant: average<br>2.4 m s^-2',{s:28,a:'m'}); a.t(4.75,15.6,'{A:tangent at 6 s:<br>*a* = 3.6 m s^-2}',{s:28,b:true}); }),

  cards('2.3','Speeding up or slowing down? Compare the two signs',[
    {h:'{V:*v*} > 0, {A:*a*} > 0',x:'Moving forward and **speeding up**.',fig:f=>{ f.ground(250); f.auto(196,248,150); f.v(150,60,150,0,'V','*v*'); f.v(150,112,100,0,'A','*a*'); }},
    {h:'{V:*v*} > 0, {A:*a*} < 0',x:'Moving forward and **slowing down**.',fig:f=>{ f.ground(250); f.auto(196,248,150); f.v(150,60,150,0,'V','*v*'); f.v(242,112,-100,0,'A','*a*'); }},
    {h:'{V:*v*} < 0, {A:*a*} < 0',x:'Moving backward and **speeding up**.',fig:f=>{ f.ground(250); f.auto(196,248,150,{left:true}); f.v(242,60,-150,0,'V','*v*'); f.v(242,112,-100,0,'A','*a*'); }},
    {h:'{V:*v*} < 0, {A:*a*} > 0',x:'Moving backward and **slowing down**.',fig:f=>{ f.ground(250); f.auto(196,248,150,{left:true}); f.v(242,60,-150,0,'V','*v*'); f.v(150,112,100,0,'A','*a*'); }}],
    {topic:'What the sign of acceleration means',h:310,text:'Here the forward direction is positive. The sign of acceleration depends on that choice. It does not by itself say “faster” or “slower”.',after:'**Same signs: the speed grows. Opposite signs: the speed falls.**'}),

  cards('2.3','The bend of an *x*–*t* graph shows the acceleration',[
    {h:'Bends upward: {A:*a*} > 0',x:'The slope keeps growing, so the velocity is increasing.',fig:f=>{ const a=f.axes({x:70,y:70,w:390,h:270,xr:[0,4],yr:[0,10],xt:[],yt:[],xl:'t',yl:'x',yc:'L',xld:36}); a.fn(t=>1+.53*t*t,{c:'L'}); a.tan(t=>1+.53*t*t,1,.75,{w:6}); a.tan(t=>1+.53*t*t,3.2,.62,{w:6}); }},
    {h:'Bends downward: {A:*a*} < 0',x:'The slope keeps shrinking, so the velocity is decreasing.',fig:f=>{ const a=f.axes({x:70,y:70,w:390,h:270,xr:[0,4],yr:[0,10],xt:[],yt:[],xl:'t',yl:'x',yc:'L',xld:36}); const g=t=>1+4*t-.5*t*t; a.fn(g,{c:'L'}); a.tan(g,.8,.6,{w:6}); a.tan(g,3,.8,{w:6}); }},
    {h:'Straight: {A:*a*} = 0',x:'One slope everywhere, so the velocity is constant.',fig:f=>{ const a=f.axes({x:70,y:70,w:390,h:270,xr:[0,4],yr:[0,10],xt:[],yt:[],xl:'t',yl:'x',yc:'L',xld:36}); a.fn(t=>1+2*t,{c:'L'}); }}],
    {topic:'Curvature and acceleration',h:420,after:'The short {V:green} lines are tangents. Their steepness is the velocity.'}),

  split('2.3','The area under a *v*–⁠*t*~graph is the displacement',
    'Cut the time into thin strips. In one strip the velocity hardly changes, so the strip covers a displacement {V:*v*} × Δ*t*. That is the area of a thin rectangle.|Add all the strips and you get the whole area under the curve. Area **below** the time axis counts as negative displacement.',
    {topic:'From velocity back to position',eq:'\\L{\\Delta x}=\\int_{t_1}^{t_2}\\V v\\,\\dd t',un:'In the same way, the area under an {A:*a*}–*t* graph is the change in velocity.'},
    f=>{ const a=f.axes({x:130,y:110,w:800,h:640,xr:[0,10.6],yr:[0,11],xt:[2,4,6,8,10],yt:[2,4,6,8,10],xl:'t (s)',yl:'v (m s^-1)',yc:'V',grid:false}); const g=t=>4+1.5*t-.11*t*t; for(let i=0;i<10;i++){ const q=i+.5; f.rect(a.X(i)+2,a.Y(g(q)),a.X(1)-a.X(0)-4,a.Y(0)-a.Y(g(q)),{f:'L',o:i===5?.55:.2}); } a.fn(g,{c:'V',to:10.3}); f.v(640,190,a.X(5.5)-640,a.Y(g(5.5))-190+40,'g4',null,{w:4}); f.t(650,160,'one strip: {V:*v*} × Δ*t* = a small {L:displacement}',{s:28,b:true}); }),

  split('2.3','One metro ride, three graphs',
    'Read them together, from top to bottom or back again.|- Slope of {L:*x*}–*t* gives {V:*v*}. Slope of {V:*v*}–*t* gives {A:*a*}.|- Area under {A:*a*}–*t* gives the change in {V:*v*}. Area under {V:*v*}–*t* gives {L:Δ*x*}.|- Here the areas are 200 + 800 + 200 = {L:1200 m}.|A real train cannot change its velocity or acceleration in zero time, so real graphs have rounded corners.',
    {topic:'How the three graphs fit together'},
    f=>{ for (const t of [20,60]) f.line(150+t*9,70,150+t*9,856,{s:'g3',w:3,d:true}); const o={x:150,w:740,h:190,xr:[0,82.2],grid:false}; for (const t of [0,20,40,60,80]) f.t(150+t*9,880,String(t),{s:24});
      const a=f.axes({...o,y:80,yr:[0,1300],yt:[[200,'200'],[1000,'1000']],yl:'x (m)',yc:'L'}); a.fn(t=>t<20?.5*t*t:t<60?200+20*(t-20):1200-.5*(80-t)**2,{c:'L',to:80});
      const b=f.axes({...o,y:366,yr:[0,24],yt:[10,20],yl:'v (m s^-1)',yc:'V'}); b.area(t=>t<20?t:t<60?20:80-t,{c:'L',to:80}); b.pts([[0,0],[20,20],[60,20],[80,0]],{c:'V'});
      const c=f.axes({...o,y:660,yr:[-1.5,1.5],yt:[1,-1],yl:'a (m s^-2)',yc:'A',xl:'t (s)',xld:-32}); c.pts([[0,1],[20,1]],{c:'A'}); c.pts([[20,0],[60,0]],{c:'A'}); c.pts([[60,-1],[80,-1]],{c:'A'}); }),

  ex('2.3','Reading a lift’s velocity graph','A lift starts from rest, reaches 6 m s^-1 in 4 s, holds that speed for 6 s, then stops in 3 s.|How high does it climb, and what is its average velocity?',
    [['\\A{a_1}=\\tfrac{6}{4}=1.5,\\quad \\A{a_3}=\\tfrac{-6}{3}=-2\\u{m\\,s^{-2}}','Slopes give the accelerations. In the middle it is zero.'],['\\L{\\half(4)(6)}+\\L{(6)(6)}+\\L{\\half(3)(6)}','Height climbed = area: triangle + rectangle + triangle.'],['=12+36+9=\\L{57\\u m}','Add the three parts.'],['\\V{\\bar v}=\\frac{57}{13}=\\V{4.4\\u{m\\,s^{-1}}}','Divide by the whole time, 13 s.']],
    '57 m, at 4.4 m s^-1 on average.',{chk:'The average must lie below the top speed of 6 m s^-1, and it does. At 3 m a floor, that is 19 floors.',num:[[12+36+9,57],[57/13,4.4]]},
    f=>{ const a=f.axes({x:110,y:70,w:600,h:300,xr:[0,14],yr:[0,7.5],xt:[4,10,13],yt:[2,4,6],xl:'t (s)',yl:'v (m s^-1)',yc:'V'}); f.poly([[a.X(0),a.Y(0)],[a.X(4),a.Y(6)],[a.X(10),a.Y(6)],[a.X(13),a.Y(0)]],{f:'L',o:.2}); for (const t of [4,10]) a.seg(t,0,t,6); a.pts([[0,0],[4,6],[10,6],[13,0]],{c:'V'}); a.t(2.75,1.7,'12 m',{c:'L',s:28,b:true}); a.t(7,3,'36 m',{c:'L',s:28,b:true}); a.t(10.95,1.7,'9 m',{c:'L',s:28,b:true}); }),

  law('2.4','Equations for uniform acceleration','When the acceleration is constant, three~short equations hold the whole motion.',
    {eq:['\\V v=\\V{v_0}+\\A a t','\\L x=\\L{x_0}+\\V{v_0}t+\\half \\A a t^2','\\V v^2=\\V{v_0}^2+2\\A a(\\L x-\\L{x_0})'],es:80,note:'{V:*v*_0} and {L:*x*_0} are the velocity and position at *t* = 0. If the acceleration changes, these fail: go back to slopes and areas.'}),

  steps('2.4','The first two come straight off the graph',[
    ['\\A a=\\frac{\\V v-\\V{v_0}}{t}','Constant acceleration means a straight line. Its slope is {A:*a*}.'],
    ['\\V v=\\V{v_0}+\\A a t','Rearrange. First equation.','res'],
    ['\\L{\\Delta x}=\\V{v_0}t+\\half(\\V v-\\V{v_0})t','Area under the line: rectangle plus triangle.'],
    ['\\L{\\Delta x}=\\V{v_0}t+\\half(\\A a t)t','Replace {V:*v* − *v*_0} by {A:*a*}*t*.'],
    ['\\L x=\\L{x_0}+\\V{v_0}t+\\half\\A a t^2','Add the starting position. Second equation.','res']],{ew:500},
    f=>{ const a=f.axes({x:110,y:120,w:430,h:560,xr:[0,6],yr:[0,11],xt:[[5,'*t*']],yt:[[3,'*v*_0'],[9,'*v*']],xl:'time',yl:'velocity',yc:'V',grid:false}); f.poly([[a.X(0),a.Y(0)],[a.X(0),a.Y(3)],[a.X(5),a.Y(3)],[a.X(5),a.Y(0)]],{f:'L',o:.22}); f.poly([[a.X(0),a.Y(3)],[a.X(5),a.Y(9)],[a.X(5),a.Y(3)]],{f:'L',o:.42}); a.pts([[0,3],[5,9]],{c:'V',w:9}); a.seg(0,9,5,9); a.seg(5,3,5,9,{d:false}); f.m(a.X(2.5),a.Y(1.5),'\\L{v_0\\,t}',{s:42}); f.m(a.X(3.45),a.Y(4.55),'\\L{\\half(v-v_0)t}',{s:38}); f.t(320,830,'Total area = {L:displacement}',{s:30,b:true}); }),

  steps('2.4','The third removes time from the story',[
    ['\\V{\\bar v}=\\frac{\\V v+\\V{v_0}}{2}','On a straight line the average is halfway between the two ends.'],
    ['\\L x-\\L{x_0}=\\frac{\\V v+\\V{v_0}}{2}\\,t','Displacement = average velocity × time.'],
    ['t=\\frac{\\V v-\\V{v_0}}{\\A a}','Time, from the first equation.'],
    ['\\L x-\\L{x_0}=\\frac{\\V v^2-\\V{v_0}^2}{2\\A a}','Multiply. The top is a difference of squares.'],
    ['\\V v^2=\\V{v_0}^2+2\\A a(\\L x-\\L{x_0})','Third equation: use it when nobody tells you the time.','res']],{ew:540},
    f=>{ const a=f.axes({x:110,y:120,w:430,h:560,xr:[0,6],yr:[0,11],xt:[[5,'*t*']],yt:[[3,'*v*_0'],[9,'*v*']],xl:'time',yl:'velocity',yc:'V',grid:false}); f.poly([[a.X(0),a.Y(0)],[a.X(0),a.Y(6)],[a.X(5),a.Y(6)],[a.X(5),a.Y(0)]],{f:'L',o:.25}); a.pts([[0,3],[5,9]],{c:'V',w:9}); a.pts([[0,6],[5,6]],{c:'V',w:5,d:true}); a.seg(5,0,5,9,{d:false}); a.dot(2.5,6,{c:'V',r:12}); f.t(a.X(1.55),a.Y(7.1),'{V:average}',{s:28,b:true}); f.t(a.X(2.5),a.Y(2.8),'same area as<br>the slanted shape',{s:28,c:'L',b:true}); f.t(320,830,'Area = {V:average *v*} × *t*',{s:30,b:true}); }),

  steps('2.4','Calculus gives all three, and still works when *a* varies',[
    ['\\int_{\\V{v_0}}^{\\V v}\\dd\\V v=\\int_0^t\\A a\\,\\dd t\\;\\Rightarrow\\;\\V v=\\V{v_0}+\\A a t','Start from {A:*a*} = d{V:*v*}/d*t* and integrate. A constant {A:*a*} comes out of the integral.'],
    ['\\int_{\\L{x_0}}^{\\L x}\\dd\\L x=\\int_0^t(\\V{v_0}+\\A a t)\\,\\dd t\\;\\Rightarrow\\;\\L x=\\L{x_0}+\\V{v_0}t+\\half\\A a t^2','Then use {V:*v*} = d{L:*x*}/d*t* and integrate once more.'],
    ['\\A a=\\frac{\\dd\\V v}{\\dd t}=\\frac{\\dd\\V v}{\\dd\\L x}\\cdot\\frac{\\dd\\L x}{\\dd t}=\\V v\\,\\frac{\\dd\\V v}{\\dd\\L x}','The chain rule swaps time for position.'],
    ['\\int_{\\V{v_0}}^{\\V v}\\V v\\,\\dd\\V v=\\int_{\\L{x_0}}^{\\L x}\\A a\\,\\dd\\L x\\;\\Rightarrow\\;\\V v^2=\\V{v_0}^2+2\\A a(\\L x-\\L{x_0})','Integrate both sides. If {A:*a*} changes with time or position, keep it inside the integral.']],{ew:940,es:44}),

  table('2.4','Pick the equation by what is missing',[['Nobody mentions','So use','Typical question'],
    ['position {L:*x*}','{V:*v*} = {V:*v*_0} + {A:*a*}*t*','How long until it stops?'],['final velocity {V:*v*}','{L:*x*} = {L:*x*_0} + {V:*v*_0}*t* + ½{A:*a*}*t*^2','How far in the first 5 s?'],['time *t*','{V:*v*}^2 = {V:*v*_0}^2 + 2{A:*a*}({L:*x* − *x*_0})','How fast after 20 m?'],['acceleration {A:*a*}','{L:*x* − *x*_0} = ½({V:*v*_0} + {V:*v*})*t*','How far while it slows from 20 to 10 m s^-1 in 4 s?']],
    {topic:'A method for every problem',fs:30,cw:[24,38,38],text:'- Sketch it, mark the origin, and choose the positive direction.|- List {V:*v*_0}, {V:*v*}, {A:*a*}, *t* and {L:*x*} **with signs**. Three known values give the other two.|- See which quantity nobody mentions, and pick from the table.'}),

  cards('2.4','Free fall: constant acceleration that nature supplies',[
    {h:'Acceleration',eq:'\\A a=-\\A g=-9.8\\u{m\\,s^{-2}}',x:'The same at every instant, for a stone or a cricket ball.',fig:f=>{ const a=f.axes({x:90,y:110,w:350,h:220,xr:[0,3.5],yr:[-13,0],xt:[1,2,3],yt:[[-9.8,'−9.8']],xl:'t (s)',yl:'a',yc:'A',xs:-22,xld:-58}); a.fn(()=>-9.8,{c:'A'}); }},
    {h:'Velocity',eq:'\\V v=-\\A g t',x:'Grows by 9.8 m s^-1 downward in every second.',fig:f=>{ const a=f.axes({x:90,y:110,w:350,h:220,xr:[0,3.5],yr:[-34,0],xt:[1,2,3],yt:[[-9.8,'−9.8'],[-19.6,'−19.6'],[-29.4,'−29.4']],xl:'t (s)',yl:'v',yc:'V',xs:-22,xld:-58}); a.fn(t=>-9.8*t,{c:'V',to:3.3}); }},
    {h:'Position',eq:'\\L y=-\\half\\A g t^2',x:'The drop grows as the square of the time.',fig:f=>{ const a=f.axes({x:90,y:110,w:350,h:220,xr:[0,3.5],yr:[-50,0],xt:[1,2,3],yt:[[-4.9,'−4.9'],[-19.6,'−19.6'],[-44.1,'−44.1']],xl:'t (s)',yl:'y',yc:'L',xs:-22,xld:-58}); a.fn(t=>-4.9*t*t,{c:'L',to:3.15}); }}],
    {topic:'Free fall',h:380,es:38,text:'Drop a body from rest, ignore the air, and take **upward as positive**. Gravity points down, so the acceleration is −{A:*g*}.'}),

  split('2.4','Galileo’s odd numbers',
    'A body falls from rest. Measure the distance it covers in each equal slice of time.|The distances come out as 1 : 3 : 5 : 7 : … whatever slice of time you use. Galileo found this rule about 400 years ago.|The reason: the total drop goes as 1, 4, 9, 16, … and neighbouring squares differ by odd numbers.',
    {topic:'Free fall in equal times',eq:'\\L{d_n}=\\half\\A g\\tau^2\\,(2n-1)',un:'{L:*d*_*n*} is the distance fallen in the *n*th interval, and τ is the length of one interval.'},
    f=>{ const u=46,y0=90,x=330; f.ground(y0+16*u+30); f.t(330,42,'ball',{s:26}); f.t(620,42,'distance in each interval',{s:26}); const T=['0','τ','2τ','3τ','4τ'],c=['½{A:*g*}τ^2','3 × ½{A:*g*}τ^2','5 × ½{A:*g*}τ^2','7 × ½{A:*g*}τ^2']; for(let i=0;i<=4;i++){ const y=y0+i*i*u; f.line(x+40,y,560,y,{s:'g3',w:3,d:true}); f.ball(x,y,20); f.t(x-60,y,'*t* = '+T[i],{s:28,a:'e'}); if(i) { const p=y0+(i-1)**2*u; f.dim(520,p,520,y,null,{}); f.t(580,(p+y)/2,`{L:${2*i-1} unit${i>1?'s':''}}`,{s:30,b:true,a:'s'}); } }
      f.move(`M0 0${Array.from({length:12},(_,i)=>`L0 ${((i+1)/12)**2*16*u}`).join('')}`,3.2,()=>f.ball(860,y0,20)); f.line(860,y0+30,860,y0+16*u,{s:'g2',w:3,d:true}); }),

  ex('2.4','Thrown up from a water tank','A ball is thrown straight up at 10 m s^-1 from the top of a tank 15 m high. Take {A:*g*} = 10 m s^-2.|How high above the ground does it rise, and when does it land?',
    [['\\V{v_0}=+10,\\quad \\A a=-10,\\quad \\L{y_0}=0','Origin at the tank top, upward positive. The ground is at {L:*y*} = −15 m.'],['0=10^2+2(-10)\\L y\\;\\Rightarrow\\;\\L y=5\\u m','At the highest point {V:*v*} = 0. Time is not asked, so use the third equation.'],['-15=10t-5t^2','Landing: one equation covers the whole flight, up and down.'],['t^2-2t-3=0\\;\\Rightarrow\\;t=3\\u s','The other root is −1 s, before the throw. Reject it.']],
    '20 m above the ground; lands after 3 s.',{chk:'Landing velocity: 10 − 10 × 3 = −20 m s^-1. Downward, as it should be.',num:[[100/20,5],[(2+Math.sqrt(16))/2,3]],fh:540},
    f=>{ const k=17,g=480,T=g-15*k; f.ground(g); f.rect(170,T,210,70,{f:'g3',r:8}); for(const x of [190,345]) f.rect(x,T+70,16,15*k-70,{f:'g4'}); f.line(198,T+160,353,T+160,{s:'g4',w:8}); f.ball(430,T-8,13); f.path(`M430 ${T-22}C432 ${T-95} 455 ${T-97} 462 ${T-70}L478 ${g-16}`,{s:'g3',w:5,d:true}); f.v(410,T-10,0,-66,'V',null,{w:7}); f.t(330,T-52,'{V:10 m s^-1}',{s:28,b:true}); f.dim(600,T-5*k,600,T,'5 m',{side:1}); f.dim(600,T,600,g,'15 m',{side:1}); f.ball(480,g-14,13,{f:'g2'}); }),

  split('2.4','Twice the speed needs four times the road',
    'The brakes give a steady retardation. Put final {V:*v*} = 0 in the third equation and solve for the distance.|The distance grows with the **square** of the speed. That is why speed limits near schools are so low: at 20 km h^-1 a car that would need 41 m at 80 km h^-1 stops in under 3 m.',
    {topic:'Stopping distance',eq:'\\L{d_s}=\\frac{\\V{v_0}^2}{2\\,|\\A a|}',un:'Picture drawn for |{A:*a*}| = 6 m s^-2, a typical hard stop on a dry road.'},
    f=>{ const k=16; f.t(528,90,'Distance after the brakes bite',{s:30,b:true}); [[20,2.6],[40,10.3],[60,23.1],[80,41.2]].forEach(([v,d],i)=>{ const y=270+i*188; f.line(190,y+4,1000,y+4,{s:'g3',w:4}); f.rect(200,y-30,d*k,24,{f:'L',o:.35}); f.line(200,y-18,200+d*k,y-18,{s:'L',w:6,cap:'butt'}); f.t(170,y-50,`{V:${v}}`,{s:44,b:true,a:'e'}); f.t(170,y-8,'km h^-1',{s:24,a:'e'}); f.car(200+d*k+62,y+4,110); f.t(200+d*k+62,y-78,`{L:${d} m}`,{s:28,b:true}); }); }),

  ex('2.4','Measure your reaction~time with a ruler','A friend drops a 30 cm ruler between your fingers without warning. You catch it after it has fallen 18 cm.|What is your reaction time?',
    [['\\V{v_0}=0,\\quad \\A a=\\A g=9.8\\u{m\\,s^{-2}},\\quad \\L d=0.18\\u m','The ruler falls freely from rest. Take downward as positive.'],['\\L d=\\half\\A g\\,t^2','Final velocity is not mentioned, so use the second equation.'],['t=\\sqrt{\\frac{2\\L d}{\\A g}}=\\sqrt{\\frac{2\\times 0.18}{9.8}}','Solve for the time.'],['t=0.19\\u s','About one fifth of a second.']],
    'Your reaction time is 0.19 s.',{chk:'In 0.19 s a car at 72 km h^-1 travels almost 4 m before the driver has even moved.',num:[[Math.sqrt(.36/9.8),.19],[.19*20,3.8]],fh:460},
    f=>{ const k=8, ru=(x,y)=>{ f.rect(x,y,60,30*k,{f:'#F2D48A',s:'g4',w:3,r:4}); for(let i=0;i<=30;i++) f.line(x,y+30*k-i*k,x+(i%5?14:28),y+30*k-i*k,{s:'g5',w:2,cap:'butt'}); }; const hand=(x,y)=>{ f.rect(x-64,y-16,58,32,{f:'g3',r:16}); f.rect(x+66,y-16,58,32,{f:'g3',r:16}); }; f.line(120,262,700,262,{s:'g3',w:3,d:true}); ru(190,22); hand(190,262); ru(470,166); hand(470,262); f.dim(672,262,672,406,'18 cm',{side:1}); f.t(220,312,'let go',{s:28}); f.t(500,436,'caught',{s:28}); }),

  ex('2.4','Will the car stop before the speed breaker?','A driver at 72 km h^-1 sees an unmarked speed breaker 45 m ahead. The reaction time is 0.5 s and the brakes give 5 m s^-2.|Does the car stop in time?',
    [['\\V{v_0}=72\\times\\tfrac{5}{18}=\\V{20\\u{m\\,s^{-1}}}','Change to SI units first.'],['\\L{d_1}=20\\times 0.5=\\L{10\\u m}','During the reaction time the car keeps its full speed.'],['\\L{d_2}=\\frac{20^2}{2\\times 5}=\\L{40\\u m}','Then the braking distance.'],['\\L{d_1}+\\L{d_2}=\\L{50\\u m}>45\\u m','Compare with the distance available.']],
    'No. It needs 50 m and has only 45 m.',{chk:'At 54 km h^-1 the same driver needs 7.5 + 22.5 = 30 m, and stops with room to spare.',num:[[10+40,50],[15*.5+225/10,30]]},
    f=>{ const k=13,X=d=>70+d*k,y=300; f.ground(y); f.car(X(0)+10,y,130); f.rect(X(0),y+36,10*k,30,{f:'L',o:.25}); f.rect(X(10),y+36,40*k,30,{f:'L',o:.55}); f.t(X(5),y+98,'{L:10 m}',{s:28,b:true}); f.t(X(30),y+98,'{L:40 m}',{s:28,b:true}); f.t(X(5),y+136,'reacting',{s:26}); f.t(X(30),y+136,'braking',{s:26}); f.path(`M${X(45)-26} ${y}Q${X(45)} ${y-34} ${X(45)+26} ${y}Z`,{f:'Y',s:'K',w:4}); f.dim(X(0),y-130,X(45),y-130,'45 m available',{c:'K'}); f.line(X(45),y-130,X(45),y-36,{s:'g3',w:3,d:true}); }),

  split('2.4','How fast is that train, seen from this one?',
    'Velocity always means velocity relative to something. To find how B moves as seen from A, subtract A’s velocity from B’s.|- Same direction: the speeds subtract, so overtaking is slow.|- Opposite directions: the speeds add, so a passing train is a blur.|- Equal velocities: each looks at rest to the other, and their *x*–*t* lines are parallel.',
    {extra:true,topic:'Relative velocity in one dimension',eq:'\\V{v_{BA}}=\\V{v_B}-\\V{v_A}',un:'With signs. Also {V:*v*_{AB}} = −{V:*v*_{BA}}.'},
    f=>{ f.line(60,190,996,190,{s:'g4',w:5}); f.line(60,340,996,340,{s:'g4',w:5}); f.train(560,188,420,2,{h:72}); f.v(590,150,120,0,'V','*v*_A = 12 m s^-1'); f.train(400,338,300,1,{h:72}); f.v(430,300,200,0,'V','*v*_B = 20 m s^-1');
      const a=f.axes({x:130,y:470,w:780,h:340,xr:[0,15],yr:[0,300],xt:[5,10,15],yt:[100,200,300],xl:'t (s)',yl:'x (m)',yc:'L'}); a.fn(t=>80+12*t,{c:'L',w:6}); a.fn(t=>20*t,{c:'L',w:6}); a.dot(10,200); a.t(1.1,80,'A',{s:30,b:true,dy:-38}); a.t(1.6,18,'B',{s:30,b:true,dx:34}); a.t(10,200,'B catches A at 10 s',{s:28,b:true,dx:-16,dy:-36,a:'e'}); }),

  ex('2.4','Two trains pass on parallel tracks','A 180 m train moves east at 72 km h^-1. A 220 m train moves west at 108 km h^-1.|For how long are they alongside each other?',
    [['\\V{v_A}=+20,\\quad \\V{v_B}=-30\\u{m\\,s^{-1}}','Take east as positive and convert to m s^-1.'],['\\V{v_{BA}}=-30-20=-50\\u{m\\,s^{-1}}','Ride on train A: B rushes past at 50 m s^-1.'],['\\L d=180+220=400\\u m','From noses level to tails level, B must cover both lengths.'],['t=\\frac{400}{50}=8\\u s','Distance over relative speed.']],
    'They pass in 8 s.',{extra:true,chk:'Going the same way, the relative speed would be 10 m s^-1 and passing would take 40 s.',num:[[400/(20+30),8],[400/(30-20),40]]},
    f=>{ for (const y of [170,330]) f.line(30,y,770,y,{s:'g4',w:5}); f.train(395,168,320,2,{h:62}); f.v(420,130,120,0,'V','20',{s:30}); f.at(405,0,()=>f.train(0,328,345,2,{h:62,left:true})); f.v(380,290,-180,0,'V','30',{s:30}); f.dim(75,212,395,212,'180 m',{side:-1}); f.dim(405,372,752,372,'220 m',{side:-1}); }),

  recall('2.2',[['When is average speed equal to the size of average velocity?','When the body never turns back, so path length equals displacement.'],['What does the slope of an *x*–*t* graph give? And the slope of a *v*–*t* graph?','Velocity. Acceleration.'],['A body returns to its start after 10 s. What is its average velocity?','Zero, because its displacement is zero.'],['Can a body have zero velocity and non-zero acceleration?','Yes. A ball at the top of its flight does.'],['What is the area under an *a*–*t* graph?','The change in velocity.']]),
  recall('2.4',[['When may you use the three equations of motion?','Only while the acceleration is constant.'],['A car stops from 30 km h^-1 in 5 m. How far from 60 km h^-1, same brakes?','20 m: twice the speed, four times the distance.'],['Distances fallen in successive seconds from rest are in what ratio?','1 : 3 : 5 : 7 …'],['You throw a ball up and catch it at the same height. Compare the two speeds.','Equal in size, opposite in direction.'],['Two cars have parallel *x*–*t* lines. What is their relative velocity?','Zero.']],'Five more, mixed up'),

  traps([['Negative acceleration means the body is slowing down.','Only if its velocity is positive. With both negative, the body speeds up.'],['At the top of its path a ball has zero acceleration.','Its velocity is zero for an instant. Its acceleration is still {A:*g*}, downward.'],['Average velocity is always (*v*_0 + *v*)/2.','Only when the acceleration is constant. Otherwise use~Δ*x*/Δ*t*.'],['Distance and displacement are the area under a speed graph and a velocity graph, so they are equal.','Equal only if the body never reverses. Area below the axis is negative displacement but positive distance.'],['72 km h^-1 can go straight into the equations.','Convert first: 72 × 5/18 = 20 m s^-1.']]),

  sheet('Motion in a straight line on one page',[['Average velocity','\\V{\\bar v}=\\frac{\\L{\\Delta x}}{\\Delta t}'],['Instantaneous velocity','\\V v=\\frac{\\dd\\L x}{\\dd t}'],['Instantaneous acceleration','\\A a=\\frac{\\dd\\V v}{\\dd t}=\\V v\\frac{\\dd\\V v}{\\dd\\L x}'],['Velocity after time *t*','\\V v=\\V{v_0}+\\A a t'],['Position after time *t*','\\L x=\\L{x_0}+\\V{v_0}t+\\half\\A a t^2'],['When *t* is not given','\\V v^2=\\V{v_0}^2+2\\A a(\\L x-\\L{x_0})'],['When *a* is not given','\\L x-\\L{x_0}=\\half(\\V{v_0}+\\V v)t'],['Free fall from rest, height *h*','t=\\sqrt{\\frac{2\\L h}{\\A g}},\\;\\;\\V v=\\sqrt{2\\A g\\L h}'],['In the *n*th second','\\L{s_n}=\\V{v_0}+\\frac{\\A a}{2}(2n-1)'],['Stopping distance','\\L{d_s}=\\frac{\\V{v_0}^2}{2|\\A a|}'],['Displacement, change in velocity','\\L{\\Delta x}=\\int\\V v\\,\\dd t,\\;\\;\\V{\\Delta v}=\\int\\A a\\,\\dd t'],['Relative velocity','\\V{v_{BA}}=\\V{v_B}-\\V{v_A}']]),
  end('Motion in a Plane'),
  ]};
