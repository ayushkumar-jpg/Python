import {cover,map,think,split,wide,steps,law,table,cards,ex,recall,traps,sheet,end} from '../build/kit.mjs';
const Q=Math.PI/180, C=d=>Math.cos(d*Q), S=d=>Math.sin(d*Q), T=d=>Math.tan(d*Q);
const va=(f,x,y,l,a,c,lab,o)=>f.v(x,y,l*C(a),-l*S(a),c,lab,o);
const rail=(f,y,x0=0,x1=f.w,c='g4',s='g3')=>{ for(let x=x0+16;x<x1-20;x+=54) f.rect(x,y+3,28,12,{f:s}); f.line(x0,y,x1,y,{s:c,w:6,cap:'butt'}); };
// goods wagon: left edge x, rail top y
const wagon=(f,x,y,w,h,lab,c='g2',o={})=>{ f.rect(x,y-h-28,w,h,{f:c,r:4}); f.rect(x+4,y-30,w-8,9,{f:'g5'}); for (const k of [.2,.8]) f.wheel(x+w*k,y-17,17); if (lab) f.t(x+w/2,y-28-h/2,lab,{s:o.s||28,b:true,c:o.c}); };
// car from behind, standing at x,y
const back=(f,x,y,s=1,deg=0)=>f.at(x,y,()=>{ for (const k of [-82,56]) f.rect(k,-32,26,32,{f:'g5',r:6}); f.path('M-84 -22L-84 -66Q-84 -78 -70 -80L-50 -118Q-46 -126 -36 -126L36 -126Q46 -126 50 -118L70 -80Q84 -78 84 -66L84 -22Z',{f:'g3'}); f.path('M-56 -82L-42 -114L42 -114L56 -82Z',{f:'P'}); for (const k of [-76,58]) f.rect(k,-62,18,12,{f:'#B3261E'}); },deg,s);
const box=(f,x,y,w,h,c)=>{ f.rect(x,y,w,h,{f:c,r:4}); for(let i=1;i<w/22;i++) f.line(x+i*22,y+8,x+i*22,y+h-8,{s:'#16181D',w:3,o:.18}); };

export default {
  n:4, title:'Laws of Motion', hi:'गति के नियम', place:'The goods yard', deep:'#4A2C1A',
  toc:[['4.1','Introduction'],['4.2','Aristotle’s fallacy'],['4.3','The law of inertia'],['4.4','Newton’s first law of motion','Newton’s first law'],['4.5','Newton’s second law of motion','Newton’s second law'],['4.6','Newton’s third law of motion','Newton’s third law'],['4.7','Conservation of momentum'],['4.8','Equilibrium of a particle'],['4.9','Common forces in mechanics'],['4.9.1','Friction'],['4.10','Circular motion'],['4.11','Solving problems in mechanics']],
  stops:{'4.1':'what changes motion','4.2':'does motion need a push?','4.3':'bodies resist change','4.4':'zero net force','4.5':'force changes momentum','4.6':'forces come in pairs','4.7':'what collisions keep','4.8':'forces in balance','4.9':'friction and friends','4.10':'who pulls inwards?','4.11':'a recipe for every problem'},
  slides:[
  cover(f=>{
    f.rect(0,0,1920,1080,{f:'#F3D7A9'}); f.circ(930,300,120,{f:'#FBF0D9'});
    f.path('M0 560L0 470L120 400L120 470L240 400L240 470L360 400L360 470L480 400L480 470L600 400L600 560H760V500H1080V560H1920V720H0Z',{f:'#D3A068'});
    f.rect(0,700,1920,380,{f:'#7A4E2C'}); f.rect(0,876,1920,92,{f:'#5E3A20'}); for(let x=10;x<1920;x+=64) f.rect(x,908,36,22,{f:'#3A2314'}); f.rect(0,896,1920,12,{f:'#E9DCC6'}); f.rect(0,932,1920,12,{f:'#E9DCC6'});
    const P=['#8C2F39','#2F5D62','#C46A2B','#3F5E8C','#5B7B55','#A8452F']; for(let r=0;r<4;r++) for(let c=0;c<3+(r<2);c++) box(f,70+c*205,618-r*84,200,80,P[(r*2+c)%6]);
    for (const x of [1180,1790]) { f.rect(x,170,30,546,{f:'#9E2B25'}); f.line(x+15,420,x+(x<1500?130:-100),200,{s:'#9E2B25',w:16}); } f.rect(1090,136,800,48,{f:'#9E2B25'}); f.rect(1090,136,800,12,{f:'#C4443B'}); f.rect(1462,184,110,30,{f:'#2B1A10'});
    f.line(1486,214,1420,430,{s:'#2B1A10',w:7}); f.line(1548,214,1614,430,{s:'#2B1A10',w:7}); f.rect(1404,426,226,14,{f:'#2B1A10'}); box(f,1404,440,226,104,'#2F5D62');
    f.rect(1180,826,720,26,{f:'#2B1A10'}); for (const x of [1250,1330,1740,1820]) f.wheel(x,872,26); box(f,1196,722,226,104,'#C46A2B'); box(f,1660,722,226,104,'#3F5E8C');
    f.person(1100,876,150,{c:'#2B1A10',pose:'up'});
    f.rect(230,950,18,130,{f:'#16181D'}); f.rect(880,950,18,130,{f:'#16181D'});
  },[110,600,920,360]),
  map('Eleven stops through the goods yard'),
  think('4.6','You push a crate. It pushes you back just as hard. So~how can it ever move?',
    'The two forces are exactly equal and exactly opposite. Always.|- you push a little harder|- the two pushes act on different bodies|- the crate pushes back a moment later',
    'They act on different bodies, so they never cancel. The crate moves when your push beats the friction on it.',
    f=>{ f.ground(740); f.block(560,470,270,270,'crate',{s:34}); f.person(434,740,420,{pose:'push'}); f.v(600,410,250,0,'F','on the crate',{at:'m',s:32,w:11}); f.v(520,280,-250,0,'F','on you',{at:'m',s:32,w:11,side:-1}); f.t(528,170,'equal and opposite, always',{s:30}); }),

  split('4.1','What changes a motion? A force from outside.',
    'Chapters 2 and 3 described motion. Now we ask what **causes** it to change.|To start a still wagon, someone must push it. To stop a rolling one, someone must hold it back. Something outside the body has to act on it: an external **force**.|Some forces need contact. Others reach across empty space.',
    {un:'A force can start a body, stop it, speed it up, slow it down or turn it.'},
    f=>{ f.line(528,60,528,884,{s:'g3',w:3}); f.t(264,70,'with contact',{s:30,b:true}); f.t(792,70,'without contact',{s:30,b:true});
      rail(f,390,40,490); wagon(f,240,390,210,120); f.person(186,390,190,{pose:'push'}); f.v(262,190,160,0,'F',null,{w:11}); f.t(264,450,'a push',{s:28});
      f.line(40,830,490,830,{s:'g4',w:5}); f.block(60,690,150,140); f.rope(210,750,392,742); f.person(410,830,200); f.v(226,700,130,0,'F',null,{w:11}); f.t(264,882,'a pull on a rope',{s:28});
      f.line(792,120,792,190,{s:'g4',w:8}); f.rect(702,190,180,54,{f:'g4',r:6}); for (const [x,a] of [[742,-14],[800,8],[846,-20]]) f.at(x,348,()=>f.rect(-30,-12,60,24,{f:'g3'}),a); f.v(792,330,0,-72,'F',null,{w:11}); f.t(792,450,'a crane magnet lifts scrap',{s:28});
      f.line(566,830,1016,830,{s:'g4',w:5}); f.circ(792,566,44,{f:'g3'}); f.poly([[772,528],[812,528],[822,500],[762,500]],{f:'g3'}); f.v(792,620,0,150,'F',null,{w:11}); f.t(792,882,'gravity pulls a falling sack',{s:28}); }),

  split('4.2','“Motion needs a push.” It~sounds right. It~is wrong.',
    'Stop pushing a wagon and it stops. So Aristotle said that a moving body needs a force to **keep** it moving.|He overlooked a second force: **friction**, which acts against the motion. Friction is what stops the wagon.|You push only to cancel friction. Then the **net** force is zero, and zero net force is exactly what steady motion needs.',
    {un:'Take friction away, and a moving body needs no push at all.'},
    f=>{ rail(f,330); [[40,.45],[310,.6],[540,.75],[730,.87],[880,1]].forEach(([x,o],i)=>f.g(`opacity="${o}"`,()=>wagon(f,x,330,124,84))); [[40,190],[310,140],[540,92],[730,50]].forEach(([x,l])=>f.v(x+10,170,l,0,'V',null,{w:8})); f.v(1000,386,-130,0,'F','friction',{at:'m',s:30}); f.t(528,80,'pushing stops: each gap is shorter than the last',{s:30,b:true});
      f.line(60,500,996,500,{s:'g2',w:3}); rail(f,770); wagon(f,440,770,200,110); f.person(386,770,210,{pose:'push'}); f.v(652,690,170,0,'F','push',{at:'m',s:30}); f.v(430,690-122,0,0,'F',null); f.v(440,828,-170,0,'F','friction',{at:'m',s:30,side:-1,dx:-180,dy:34}); f.v(470,596,180,0,'V','steady speed',{at:'m',s:30}); f.t(528,896,'push = friction',{s:30,b:true}); }),

  cards('4.3','Galileo rolls a ball and thinks',[
    {h:'Down a slope, it speeds up',x:'The slope helps the motion.',
      fig:f=>{ f.poly([[40,110],[500,320],[40,320]],{f:'g2'}); [[90,60],[210,96],[370,140]].forEach(([x,l])=>{ const y=110+(x-40)*210/460-24; f.ball(x,y,22); f.v(x+20,y-22,l*.9,l*.41,'V',null,{w:8}); }); }},
    {h:'Up a slope, it slows down',x:'The slope hinders the motion.',
      fig:f=>{ f.poly([[40,320],[500,110],[500,320]],{f:'g2'}); [[90,140],[260,96],[400,56]].forEach(([x,l])=>{ const y=320-(x-40)*210/460-24; f.ball(x,y,22); f.v(x+20,y-22,l*.9,-l*.41,'V',null,{w:8}); }); }},
    {h:'On the level, neither happens',x:'So with no friction, its speed should never change.',
      fig:f=>{ f.ground(290,{h:30}); [70,220,370].forEach(x=>{ f.ball(x,268,22); f.v(x+30,268,100,0,'V',null,{w:8}); }); }}],
    {h:360,after:'The level floor lies exactly between “speeds up” and “slows down”. Galileo needed no experiment to see what must happen there.'}),

  wide('4.3','The ball always tries to reach its old height','With no friction, a ball climbs as high as it started. Make the second slope gentler, and it must roll farther. Make it level, and it rolls on for ever.',{topic:'Two slopes, one thought'},
    f=>{ const y0=130,y1=440; f.line(160,y0-2,1800,y0-2,{s:'g3',w:3,d:true}); f.t(1690,y0-36,'starting height',{s:28}); const sl=(x0,x1,c,w)=>{ const L=Math.hypot(x1-x0,y1-y0), u=(x1-x0)/L, q=(y1-y0)/L, d=80; f.path(`M${x0-d} ${y1}Q${x0} ${y1} ${x0+d*u} ${y1-d*q}L${x1} ${y0}`,{s:c,w}); const s=x1>x0?1:-1, b=34; f.ball(x1-u*b-q*s*30,y0+q*b-Math.abs(u)*30,26); }; for (const x of [930,1180,1560]) sl(700,x,'g3',7); { const d=80,L=Math.hypot(370,y1-y0); f.path(`M190 ${y0}L${560-d*370/L} ${y1-d*(y1-y0)/L}Q560 ${y1} 640 ${y1}`,{s:'g4',w:9}); const u=370/L,q=(y1-y0)/L; f.ball(190+u*34+q*31,y0+q*34-u*31,26); } f.line(620,y1,1860,y1,{s:'g4',w:9}); f.ball(1660,y1-30,26); f.v(1696,y1-30,130,0,'V',null,{w:9}); f.t(1660,y1+52,'level: it never stops',{s:30,b:true}); f.t(400,y1+52,'down',{s:30,b:true}); f.t(1000,y1+52,'up again, on three different slopes',{s:30,b:true}); }),

  cards('4.3','Inertia: every body resists a change',[
    {h:'The bus starts: you fall back',x:'The floor takes your feet along. Your body stays where it was.',
      fig:f=>{ f.line(0,330,533,330,{s:'g4',w:5}); f.rect(50,76,430,220,{f:'P',s:'g4',w:6,r:20}); f.wheel(140,300,30); f.wheel(390,300,30); f.at(262,290,()=>f.person(0,0,176),-17); f.v(190,40,150,0,'A','**a**',{s:30}); }},
    {h:'The bus brakes: you lurch forward',x:'The floor slows your feet. Your body keeps going.',
      fig:f=>{ f.line(0,330,533,330,{s:'g4',w:5}); f.rect(50,76,430,220,{f:'P',s:'g4',w:6,r:20}); f.wheel(140,300,30); f.wheel(390,300,30); f.at(262,290,()=>f.person(0,0,176),17); f.v(340,40,-150,0,'A','**a**',{s:30}); }},
    {h:'The bus turns: you slide outwards',x:'Your body tries to go straight on. The bus turns under you.',
      fig:f=>{ const c=[60,360]; f.path(`M${c[0]} ${c[1]-240}A240 240 0 0 1 ${c[0]+240} ${c[1]}`,{s:'g1',w:110,cap:'butt'}); const p=[c[0]+240*C(52),c[1]-240*S(52)]; f.at(...p,()=>{ f.rect(-62,-36,124,72,{f:'P',s:'g4',w:6,r:10}); f.circ(20,-22,11,{f:'g5'}); },38); const q=[p[0]+20*C(38)+22*S(38),p[1]+20*S(38)-22*C(38)]; f.v(q[0],q[1],200*C(38),200*S(38),'V',null,{w:7,d:true}); f.t(400,120,'straight on',{s:28}); }}],
    {h:372,topic:'Inertia',after:'More mass means more inertia. Mass is the measure of how strongly a body resists a change.'}),

  law('4.4','Newton’s first law','With no net external force, a body~at rest stays at rest and a moving body keeps its velocity.',
    {eq:'\\F{\\b F_{\\text{net}}}=0\\;\\Leftrightarrow\\;\\A{\\b a}=0',size:58,es:68,note:'Also called the law of inertia.',
    fig:f=>{ [[90,120],[300,70],[560,150],[640,330],[120,420],[420,300],[250,600],[620,620],[80,760],[480,840],[330,880],[600,470]].forEach(([x,y],i)=>f.circ(x,y,i%3?4:6,{f:'#F3D7A9'})); const d=()=>{ f.rect(-34,-30,68,60,{f:'g2',r:6}); f.rect(-112,-18,66,36,{f:'g3'}); f.rect(46,-18,66,36,{f:'g3'}); f.path('M-22 -30Q0 -76 22 -30Z',{f:'P'}); f.v(124,0,150,0,'V',null,{w:9}); }; f.anim('translate',['60 500','420 500'],9,d,'transform="translate(260,500)"'); f.t(350,700,'engine off, no star near:<br>it drifts on at the same velocity',{s:28}); }}),

  cards('4.4','Zero net force does not mean no force',[
    {h:'At rest: two forces cancel',x:'The floor pushes up exactly as hard as gravity pulls down.',
      fig:f=>{ f.line(0,350,533,350,{s:'g4',w:5}); f.rect(110,232,313,18,{f:'g4'}); for (const x of [126,391]) f.rect(x,250,16,100,{f:'g3'}); f.block(186,140,160,92); f.v(266,186,0,-140,'F','*N*',{s:34,at:'m',side:-1}); f.v(266,186,0,140,'F','*W*',{s:34,at:'m',dy:24}); }},
    {h:'Steady speed: still in balance',x:'Pull forward equals friction backward, so the velocity stays.',
      fig:f=>{ rail(f,320); wagon(f,166,320,200,110); f.v(366,256,130,0,'F','pull',{at:'m',s:28}); f.v(166,256,-130,0,'F','friction',{at:'m',s:28,side:-1}); f.v(190,130,150,0,'V','**v**',{s:32}); }},
    {h:'Deep space: no force at all',x:'Nothing pushes or pulls. It simply carries on.',
      fig:f=>{ f.at(210,200,()=>{ f.rect(-30,-26,60,52,{f:'g4',r:6}); f.rect(-98,-16,58,32,{f:'g3'}); f.rect(40,-16,58,32,{f:'g3'}); }); f.v(330,200,130,0,'V','**v**',{s:32}); [[60,70],[460,90],[120,320],[400,320],[280,60]].forEach(([x,y])=>f.circ(x,y,5,{f:'g3'})); }}],
    {h:372,after:'A book lying still is not free of forces. Its forces add up to zero.'}),

  split('4.5','Momentum: how hard a moving body is to stop',
    'Two wagons roll at the same speed. The loaded one is harder to stop. Two equal wagons roll at different speeds. The faster one is harder to stop.|Mass and velocity both count, so we multiply them. The product is the **momentum**, a vector along the velocity.',
    {topic:'Momentum',eq:'\\V{\\b p}=m\\V{\\b v}',un:'Unit: kg m s^-1. Small mass, huge speed? A bullet has plenty of momentum too.'},
    f=>{ [['*m*','**v**',1,0],['3*m*','**v**',3,1],['*m*','3**v**',3,0]].forEach(([m,v,p,L],i)=>{ const y=270+i*290; rail(f,y,30,420); if (L) f.path(`M116 ${y-106}Q140 ${y-160} 180 ${y-150}Q220 ${y-176} 262 ${y-146}Q300 ${y-140} 304 ${y-106}Z`,{f:'g4'}); wagon(f,100,y,220,78,m,'g2',{s:34}); f.v(i===2?60:160,y-(L?190:136),i===2?300:100,0,'V',v,{s:32,w:8}); f.v(500,y-66,150*p,0,'V',p===1?'**p**':null,{w:16,s:38}); if (p===3) f.t(725,y-112,'3**p**',{s:38,c:'V',b:true}); if (i<2) f.line(30,y+62,1020,y+62,{s:'g2',w:3}); }); }),

  cards('4.5','Same change of momentum, gentle or violent',[
    {h:'Stiff hands: a short, hard hit',x:'The ball stops in a flash, so the force is large. It hurts.',
      fig:f=>{ const a=f.axes({x:110,y:60,w:640,h:270,xr:[0,10],yr:[0,10],xl:'time',yl:'force',grid:false}); a.area(t=>Math.max(0,9*(1-Math.abs(t-1.5)/1)),{from:.5,to:2.5,c:'V'}); a.pts([[.5,0],[1.5,9],[2.5,0]],{c:'F',w:8}); a.t(2.6,6,'area = momentum lost',{a:'s',s:28,c:'V',b:true}); }},
    {h:'Soft hands: a long, gentle stop',x:'Pull the hands back with the ball. More time, so less force.',
      fig:f=>{ const a=f.axes({x:110,y:60,w:640,h:270,xr:[0,10],yr:[0,10],xl:'time',yl:'force',grid:false}); a.area(t=>Math.max(0,2.25*(1-Math.abs(t-4.5)/4)),{from:.5,to:8.5,c:'V'}); a.pts([[.5,0],[4.5,2.25],[8.5,0]],{c:'F',w:8}); a.t(4.5,4.4,'the same area',{s:28,c:'V',b:true}); }}],
    {h:410,topic:'Force and time',after:'Crash helmets, sand pits, crumple zones and packing foam all do the same job: they buy time.'}),

  law('4.5','Newton’s second law','The rate of change of momentum equals the net force, and points the same way.',
    {eq:['\\F{\\b F}=\\frac{\\dd\\V{\\b p}}{\\dd t}','\\F{\\b F}=m\\A{\\b a}'],size:56,es:74,note:'The second form holds when the mass stays the same.',
    fig:f=>{ [['*m*',120,1,1],['*m*',120,2,2],['2*m*',200,2,1]].forEach(([m,w,F,a],i)=>{ const y=260+i*280; f.line(40,y,670,y,{s:'g3',w:5}); f.rect(70,y-100,w,100,{f:'g2',r:6}); f.t(70+w/2,y-50,m,{s:36,b:true}); f.v(70+w+8,y-50,120*F,0,'F',(F===2?'2':'')+'*F*',{at:'m',s:34,w:10}); f.v(400,y-142,110*a,0,'A',(a===2?'2':'')+'*a*',{s:34,w:10}); }); }}),

  steps('4.5','From words to F = ma',[['\\F F\\propto\\frac{\\Delta\\V p}{\\Delta t}','The second law in symbols.'],['\\F F=k\\,\\frac{\\dd\\V p}{\\dd t}','*k* is a plain number. Let Δ*t* shrink.'],['\\F F=k\\,\\frac{\\dd(m\\V v)}{\\dd t}=k\\,m\\,\\frac{\\dd\\V v}{\\dd t}=k\\,m\\A a','The mass is constant, so it comes out.'],['k=1','We choose the unit of force to make it so.'],['\\F F=m\\A a','**1 newton** gives 1 kg an acceleration of 1 m s^-2.','res']],{ew:620,es:42},
    f=>{ f.ground(400,{h:30}); f.block(120,250,170,150,'1 kg'); f.v(296,330,200,0,'F','1 N',{at:'m',s:34,w:11}); f.v(130,180,200,0,'A','1 m s^-2',{at:'m',s:32}); f.t(320,480,'on a smooth floor',{s:28}); f.circ(320,660,46,{f:'#B3261E'}); f.path('M320 616Q322 592 338 580',{s:'g5',w:7}); f.v(320,712,0,96,'F','1 N',{at:'m',s:34,w:11,dx:6}); f.t(320,866,'a small apple, 102 g,<br>weighs 1 N',{s:28}); }),

  cards('4.5','Four things packed inside F = ma',[
    {h:'No force, no acceleration',x:'Put **F** = 0 and **a** = 0 follows. The first law lives inside the second.',
      fig:f=>{ f.ground(260,{h:36}); f.block(136,150,120,110); f.v(262,206,96,0,'F',null,{w:9}); f.v(130,206,-96,0,'F',null,{w:9}); f.t(196,96,'**a** = 0',{s:32,c:'A',b:true}); }},
    {h:'Each axis by itself',x:'{F:*F*_x} = *m*{A:*a*_x} and {F:*F*_y} = *m*{A:*a*_y}. A pull along *y* cannot change {V:*v*_x}.',
      fig:f=>{ f.curve(Array.from({length:24},(_,i)=>{const u=i/23; return [40+310*u,70+190*u*u];}),{s:'L',w:5,d:true}); f.ball(195,118,16); f.v(215,118,110,0,'V','{V:*v*_x}',{s:30}); f.v(195,140,0,110,'F','{F:*F*_y}',{s:30,at:'m',side:-1}); }},
    {h:'Only outside forces count',x:'Pushes between the parts cancel in pairs. **a** is the motion of the centre of mass.',
      fig:f=>{ f.ground(260,{h:36}); f.block(66,160,90,100); f.block(156,160,90,100); f.v(150,136,-60,0,'g3',null,{w:7}); f.v(162,136,60,0,'g3',null,{w:7}); f.v(252,212,110,0,'F',null,{w:11}); f.t(156,80,'inside pair cancels',{s:26}); }},
    {h:'Here and now',x:'Drop a stone from a moving train. Once it has left your hand, the train no longer pushes it.',
      fig:f=>{ f.train(300,210,270,1,{h:110}); f.curve(Array.from({length:14},(_,i)=>{const u=i/13; return [180+120*u,214+72*u*u];}),{s:'g4',w:4,d:true}); f.ball(262,248,13); f.v(262,262,0,0,'F',null); f.v(324,232,0,66,'F',null,{w:9}); f.line(0,300,392,300,{s:'g4',w:5}); }}],{h:330,topic:'Reading the second law'}),

  ex('4.5','Into the buffers','A 2000 kg wagon rolls into a spring buffer at 3.0 m s^-1 and stops in 0.60 m.|How large is the average force of the buffer?',
    [['0=\\V{v_0}^2+2\\A a\\,\\L{\\Delta x}','It ends at rest. Chapter 2 gives the acceleration.'],['\\A a=-\\frac{(3.0)^2}{2(0.60)}=\\A{-7.5\\u{m\\,s^{-2}}}','Minus: against the motion.'],['\\F F=m\\A a=2000\\times(-7.5)','Second law.'],['\\F F=\\F{-15\\,000\\u N}','']],
    '15 000 N, or 15 kN, against the motion',{num:[[-9/1.2,-7.5],[2000*-7.5,-15000]],chk:'That is about three-quarters of the wagon’s own weight.'},
    f=>{ rail(f,360,0,800); wagon(f,90,360,300,140,'2000 kg'); f.v(130,140,170,0,'V','3.0 m s^-1',{s:30}); f.spring(480,290,664,290,{n:7,a:22}); f.rect(468,262,14,56,{f:'g5'}); f.rect(664,200,40,160,{f:'g4'}); f.v(486,236,-90,0,'F','force',{at:'m',s:30,side:-1,w:10}); f.dim(482,410,612,410,'0.60 m',{side:-1,s:28}); }),

  split('4.5','Impulse: a huge~force for a tiny time',
    'When bat meets ball, the force is huge, lasts a few milliseconds and changes all the time. Such an **impulsive force** is hard to measure.|Its total effect is easy to measure: the change in momentum. Force × time is called the **impulse**.|On a force–time graph, the impulse is the **area** under the curve.',
    {topic:'Impulse',eq:'\\F F\\,\\Delta t=\\V{\\Delta p}',un:'Unit: N s, which is the same as kg m s^-1. {F:*F*} is the average force.'},
    f=>{ const a=f.axes({x:150,y:110,w:800,h:600,xr:[0,3],yr:[0,9],xt:[1,2,3],yt:[2,4,6,8],xl:'t (ms)',yl:'F (kN)',yc:'F'}); const g=t=>t<.5||t>2.5?0:8*Math.sin(Math.PI*(t-.5)/2)**2; a.area(g,{from:.5,to:2.5,c:'V',o:.28}); a.fn(g,{c:'F',from:.5,to:2.5,w:10}); a.seg(.5,4,2.5,4,{c:'F',d:true}); a.t(1.5,2.2,'area = Δ*p*',{s:36,b:true,c:'V'}); a.t(2.52,4.4,'average',{s:28,c:'F',b:true}); a.t(2.3,7.6,'the bat’s push',{s:28,c:'F',b:true}); }),

  ex('4.5','Straight back past the bowler','A 0.16 kg ball arrives at 20 m s^-1. The bat sends it straight back at 30 m s^-1. They touch for 2.0 ms.|Find the impulse and the average force.',
    [['\\V{\\Delta p}=m\\V v-m\\V{v_0}','Call the way back positive. The ball came in with −20.'],['\\V{\\Delta p}=0.16(30)-0.16(-20)=\\V{8.0\\u{kg\\,m\\,s^{-1}}}','Two minus signs make a plus. This is the impulse.'],['\\F F=\\frac{\\V{\\Delta p}}{\\Delta t}=\\frac{8.0}{2.0\\times 10^{-3}}=\\F{4000\\u N}','']],
    'Impulse 8.0 N s, average force 4000 N',{num:[[.16*50,8],[8/.002,4000]],chk:'That is like a 400 kg load resting on the ball, but only for 2 ms.',fh:450},
    f=>{ const y=230; f.ball(400,y,30,{f:'#B3261E'}); f.v(60,y-60,210,0,'V','20 m s^-1 in',{at:'m',s:30}); f.v(330,y+60,-270,0,'V','30 m s^-1 out',{at:'m',s:30}); f.at(470,y+20,()=>{ f.rect(-26,-170,58,250,{f:'#DDBB82',r:12}); f.rect(-6,-280,18,116,{f:'g5',r:6}); },12); f.v(540,y,0,0,'F',null); f.t(620,y+6,'bat',{s:30,b:true}); }),

  law('4.6','Newton’s third law','Forces come in pairs. If~A~pushes~B, then~B~pushes~A just~as~hard, the opposite way.',
    {eq:'\\F{\\b F_{AB}}=-\\F{\\b F_{BA}}',size:58,es:84,note:'**F**_{AB} is the force on A by B. Call either one the action: neither comes first.',
    fig:f=>{ f.line(40,640,660,640,{s:'g3',w:6}); f.person(222,612,330,{pose:'push',c:'g2'}); f.person(478,612,330,{pose:'push',left:true,c:'g2'}); for (const x of [170,250,450,530]) f.circ(x,626,13,{f:'g3'}); f.v(200,230,-150,0,'F','on A',{at:'m',s:34,w:12,side:-1}); f.v(500,230,150,0,'F','on B',{at:'m',s:34,w:12}); f.t(200,710,'A',{s:40,b:true}); f.t(500,710,'B',{s:40,b:true}); f.t(350,800,'two skaters push off:<br>both move, in opposite directions',{s:28}); }}),

  split('4.6','A pair never cancels: it acts on two bodies',
    'Look at one body at a time.|**The crate:** your push acts forward, friction backward. If the push is larger, the crate speeds up.|**You:** the crate pushes you back, and the ground pushes your shoes forward.|Both forces of a pair appear at the same instant. Neither is the cause of the other.',
    {un:'This settles the “Think first” question: the two equal forces were never on the same body.'},
    f=>{ f.t(528,70,'the crate alone',{s:30,b:true}); f.line(200,410,860,410,{s:'g4',w:5}); f.block(420,210,220,200,'crate'); f.v(160,300,250,0,'F','your push',{at:'m',s:30,w:12}); f.v(420,450,-110,0,'F','friction',{at:'m',s:30,w:9}); f.v(660,160,130,0,'A','**a**',{s:36}); f.line(60,530,996,530,{s:'g2',w:3}); f.t(528,580,'you alone',{s:30,b:true}); f.line(200,870,860,870,{s:'g4',w:5}); f.person(528,870,250,{pose:'push'}); f.v(880,716,-250,0,'F','crate pushes back',{at:'m',s:30,w:12,side:-1}); f.v(200,838,210,0,'F','ground pushes',{at:'m',s:30,w:12}); }),

  ex('4.6','A bounce off the wall','A 0.20 kg ball hits a wall at 10 m s^-1, at 30° to the normal. It leaves at the same speed and angle.|What impulse does the **wall** receive?',
    [['\\V{\\Delta p_y}=0','Along the wall nothing changes: *mv* sin 30° before and after.'],['\\V{\\Delta p_x}=-m\\V v\\cos 30\\deg-m\\V v\\cos 30\\deg','At right angles the motion is turned round.'],['\\V{\\Delta p_x}=-2(0.20)(10)(0.866)=\\V{-3.5\\u{kg\\,m\\,s^{-1}}}','This is the impulse on the **ball**.'],['\\text{on the wall: }+3.5\\u{N\\,s}','Third law: equal and opposite.']],
    '3.5 N s, straight into the wall',{num:[[-2*.2*10*C(30),-3.5,.02]],es:40,chk:'Smooth wall: it can only push at right angles to itself.'},
    f=>{ const x=640,y=230; f.hatch(x,20,x,440,-1); f.line(250,y,x,y,{s:'g3',w:4,d:true}); f.t(300,y-26,'normal',{s:26}); va(f,x-26-300*C(30),y+300*S(30),290,30,'V','in',{at:'m',s:30,w:9,side:-1}); va(f,x-26,y-8,290,150,'V','out',{at:'m',s:30,w:9,side:-1}); f.ball(x-26,y,24); f.ang(x-26,y,120,150,180,'30°',{off:42,s:28}); f.ang(x-26,y,120,180,210,'30°',{off:42,s:28}); f.v(150,400,110,0,'K','*x*',{s:30,w:6}); f.v(150,400,0,-100,'K','*y*',{s:30,w:6}); }),

  steps('4.7','What survives every collision',[['\\F{\\b F_{AB}}\\,\\Delta t=\\V{\\b p\'_A}-\\V{\\b p_A}','Second law for A while they touch.'],['\\F{\\b F_{BA}}\\,\\Delta t=\\V{\\b p\'_B}-\\V{\\b p_B}','Second law for B. They touch for the same time.'],['\\F{\\b F_{AB}}=-\\F{\\b F_{BA}}','Third law: what A loses, B gains.'],['\\V{\\b p\'_A}+\\V{\\b p\'_B}=\\V{\\b p_A}+\\V{\\b p_B}','Add the first two lines: the total has not changed.','res']],{ew:590,es:46},
    f=>{ [['before',200],['while they touch',500],['after',800]].forEach(([t,y],i)=>{ f.t(320,y-120,t,{s:28,b:true}); const a=i===1?262:i?180:120,b=i===1?378:i?400:420; f.ball(a,y,58); f.ball(b,y,i===1?58:58,{f:'g2'}); f.t(a,y,'A',{s:34,b:true,free:true}); f.t(b,y,'B',{s:34,b:true,free:true}); if (i===0) { f.v(a+62,y,150,0,'V',null,{w:10}); f.v(b+62,y,70,0,'V',null,{w:10}); } if (i===1) { f.v(200,y,-130,0,'F',null,{w:12}); f.v(440,y,130,0,'F',null,{w:12}); } if (i===2) { f.v(a+62,y,80,0,'V',null,{w:10}); f.v(b+62,y,140,0,'V',null,{w:10}); } }); }),

  law('4.7','Conservation of momentum','The total momentum of an isolated~system never changes.',
    {eq:'\\V{\\b p_1}+\\V{\\b p_2}+\\dots=\\text{constant}',size:60,es:66,note:'Isolated: no outside force, or outside forces that add up to zero.',
    fig:f=>{ rail(f,420,0,700,'g3','g4'); const X=t=>t<1.5?90*t:135+60*(t-1.5), ts=Array.from({length:19},(_,i)=>i/3); const A=ts.map(t=>`${Math.round(X(t))} 0`),B=ts.map(t=>`${t<1.5?0:Math.round(60*(t-1.5))} 0`); f.anim('translate',A,6,()=>wagon(f,20,420,200,110)); f.anim('translate',B,6,()=>wagon(f,362,420,110,110,null,'g3')); f.t(350,500,'they hit and lock together',{s:28}); f.t(150,606,'before',{s:28,b:true}); f.v(240,606,270,0,'V',null,{w:16}); f.t(150,686,'after',{s:28,b:true}); f.v(240,686,270,0,'V',null,{w:16}); f.t(350,772,'same total momentum',{s:28}); }}),

  ex('4.7','Wagons that lock together','A 20 000 kg wagon rolls at 3.0 m s^-1 into a 10 000 kg wagon at rest. They lock together.|How fast do they roll on?',
    [['\\V{p}=(20\\,000)(3.0)+0=\\V{60\\,000\\u{kg\\,m\\,s^{-1}}}','Total momentum before. Only the first wagon moves.'],['(20\\,000+10\\,000)\\,\\V v=60\\,000','The same total after. Both share one speed.'],['\\V v=\\V{2.0\\u{m\\,s^{-1}}}','']],
    '2.0 m s^-1, in the same direction',{num:[[20000*3/30000,2]],chk:'One and a half times the mass, so two-thirds of the speed.'},
    f=>{ rail(f,190,0,800); wagon(f,40,190,240,100,'20 000 kg'); wagon(f,540,190,150,70,'10 000 kg','g2',{s:24}); f.v(296,120,150,0,'V','3.0 m s^-1',{at:'m',s:28}); rail(f,420,0,800); wagon(f,160,420,240,100,'20 000 kg'); wagon(f,404,420,150,70,'10 000 kg','g2',{s:24}); f.v(566,352,100,0,'V','*v*',{s:32}); }),

  cards('4.7','Pushing apart keeps the total too',[
    {h:'A cannon kicks back',x:'The ball is light and fast, the cannon heavy and slow. Their momenta are equal and opposite.',
      fig:f=>{ f.ground(300,{h:60}); f.at(196,224,()=>{ f.rect(-90,-30,196,60,{f:'g4',r:14}); },-8); f.wheel(180,262,38); f.ball(372,196,20); f.v(396,192,110,-14,'V',null,{w:9}); f.v(96,240,-64,0,'V',null,{w:16}); }},
    {h:'A rocket throws gas backwards',x:'Gas goes one way, so the rocket must go the other. It needs no air to push against.',
      fig:f=>{ f.path('M210 130L350 130Q430 136 458 178Q430 220 350 226L210 226Z',{f:'g3'}); f.poly([[210,130],[166,92],[250,130]],{f:'g4'}); f.poly([[210,226],[166,264],[250,226]],{f:'g4'}); f.at(206,178,()=>f.flame(0,0,1.2),-90); f.v(290,300,150,0,'V','rocket',{at:'m',s:28}); f.v(220,300,-130,0,'V','gas',{at:'m',s:28,side:-1}); }},
    {h:'Step off a boat, and it slides away',x:'You move forward, the boat moves back.',
      fig:f=>{ f.rect(0,262,533,98,{f:'#CFE0EA'}); f.path('M110 226L400 226L362 290L148 290Z',{f:'g4'}); f.person(352,226,150,{pose:'run'}); f.v(410,120,92,0,'V',null,{w:9}); f.v(150,180,-84,0,'V',null,{w:13}); }}],
    {h:360,topic:'Recoil',after:'Start from rest and the total is zero. So afterwards {V:**p**}_1 = −{V:**p**}_2, and the heavier part moves more slowly.'}),

  split('4.8','Equilibrium: the forces add up to zero',
    'A particle is in **equilibrium** when the net force on it is zero. It is then at rest, or moves at a steady velocity.|**Two forces** must be equal and opposite.|**Three concurrent forces**, all through one point, must close a triangle when you draw them head to tail. Any two add up to the opposite of the third.',
    {eq:'\\F{\\b F_1}+\\F{\\b F_2}+\\F{\\b F_3}=0',es:48,un:'It holds along each axis separately: the *x* parts add up to 0, and so do the *y* parts.'},
    f=>{ const k=[300,360],W=250,a=150,b=50; const F1=W*C(b)/S(a-b)*1, F2=W*Math.abs(C(a))/S(a-b); const A=[F1,a],B=[F2,b]; f.hatch(40,60,1016,60,-1); const up=(p,d)=>{ const t=(p[1]-60)/S(d); return [p[0]+t*C(d),60]; }; f.rope(...k,...up(k,a>90?118:a)); f.rope(...k,...up(k,52)); f.rope(...k,300,520); f.block(235,520,130,110,'load',{s:28});
      const a1=118,a2=52,d=S(a1-a2),T1=W*C(a2)/d,T2=W*Math.abs(C(a1))/d; va(f,...k,T1,a1,'F','**F**_1',{s:32,w:11,at:'m'}); va(f,...k,T2,a2,'F','**F**_2',{s:32,w:11,at:'m',side:-1}); f.v(...k,0,150,'F',null,{w:11}); f.t(338,450,'{F:**F**_3}',{s:32,b:true,a:'s'}); f.circ(...k,12,{f:'K'});
      const o=[760,300]; f.v(...o,0,W,'F','**F**_3',{at:'m',side:-1,s:34,w:11}); const p=[o[0],o[1]+W]; va(f,...p,T2,a2,'F','**F**_2',{at:'m',side:-1,s:34,w:11}); const q=[p[0]+T2*C(a2),p[1]-T2*S(a2)]; f.v(...q,o[0]-q[0],o[1]-q[1],'F','**F**_1',{at:'m',side:-1,s:34,w:11}); f.t(800,690,'head to tail:<br>they end where they began',{s:28}); f.t(300,720,'three forces on one knot',{s:28}); }),

  ex('4.8','Pulling the sack aside','A 10 kg sack hangs from a crane rope. A worker pulls the knot sideways with 50 N and holds it still.|Find the tension in the upper rope and its angle.',
    [['\\F W=10\\times 9.8=\\F{98\\u N}','The rope below the knot pulls down with the sack’s weight.'],['\\F T\\cos\\theta=98,\\quad\\F T\\sin\\theta=50','Balance up and down, then left and right.'],['\\tan\\theta=\\frac{50}{98}=0.51\\;\\Rightarrow\\;\\theta=27\\deg','Divide. θ is measured from the vertical.'],['\\F T=\\sqrt{98^2+50^2}=\\F{110\\u N}','Square and add.']],
    '110 N, at 27° to the vertical',{num:[[Math.atan(50/98)/Q,27,.01],[Math.hypot(98,50),110,.002]],es:40},
    f=>{ const k=[410,262],a=27; f.hatch(160,24,660,24,-1); const t=(k[1]-24)/C(a); f.rope(...k,k[0]-t*S(a),24); f.line(k[0],24,k[0],k[1],{s:'g3',w:3,d:true}); f.rope(...k,410,360); f.circ(410,404,40,{f:'g3'}); f.poly([[394,366],[426,366],[434,344],[386,344]],{f:'g3'}); va(f,...k,176,90+a,'F','*T*',{at:'m',s:34,w:11}); f.v(...k,80,0,'F','50 N',{s:30,w:11}); f.v(478,350,0,106,'F','98 N',{at:'m',s:30,w:11,dx:4}); f.ang(...k,130,90,90+a,'θ',{off:24,s:30}); f.circ(...k,10,{f:'K'}); }),

  cards('4.9','Four contact forces you meet every day',[
    {h:'Normal force *N*',x:'A surface pushes out, at right angles to itself. It is only as large as it must be.',
      fig:f=>{ f.at(190,236,()=>{ f.rect(-170,0,340,70,{f:'g1'}); f.line(-170,0,170,0,{s:'g4',w:6}); f.rect(-50,-84,100,84,{f:'g2',r:6}); f.v(0,-42,0,-120,'F','*N*',{s:34,w:10,at:'m',side:-1}); },-14); }},
    {h:'Friction *f*',x:'A surface pushes along itself, against slipping.',
      fig:f=>{ f.ground(246,{h:74}); f.block(150,146,120,100); f.v(150,274,-84,0,'F','*f*',{s:36,w:10}); f.v(160,100,110,0,'V','slides',{at:'m',s:26}); }},
    {h:'Tension *T*',x:'A string can pull, never push. In a light string the pull is the same all along.',
      fig:f=>{ f.pulley(196,96,46); f.rope(150,96,150,200); f.rope(242,96,242,160); f.block(110,200,80,76,'2 kg',{s:24}); f.block(212,160,60,56,'',{}); f.v(150,196,0,-84,'F',null,{w:9}); f.v(242,156,0,-60,'F',null,{w:9}); f.t(92,140,'*T*',{s:34,c:'F',b:true}); f.t(300,128,'*T*',{s:34,c:'F',b:true}); }},
    {h:'Spring force',x:'{F:*F*} = −*k*{L:*x*}. Stretch it, and it pulls back. Squeeze it, and it pushes back.',
      fig:f=>{ f.hatch(40,60,40,260,1); f.spring(44,180,250,180,{n:8,a:24}); f.block(250,136,80,88); f.v(250,112,-110,0,'F','*F*',{at:'m',s:34,side:-1,w:10}); f.line(0,226,392,226,{s:'g4',w:5}); f.dim(200,262,290,262,'{L:*x*}',{side:-1,s:30}); }}],
    {h:320,text:'Weight acts from a distance. These four need touch. Deep down they all come from electrical forces between atoms.'}),

  split('4.9.1','Friction matches~you, then gives up',
    'Push a heavy crate gently. It stays, because **static friction** matches your push exactly.|Push harder, and friction matches you again, but only up to a limit, the **limiting friction**. Then the crate slips.|Once it slides, **kinetic friction** takes over. It is a little smaller and hardly depends on the speed.',
    {topic:'Static and kinetic friction',eq:['\\F{f_s}\\le\\mu_s\\F N','\\F{f_k}=\\mu_k\\F N'],es:46,un:'μ_s and μ_k are plain numbers that depend on the two surfaces. Usually μ_k < μ_s.'},
    f=>{ const a=f.axes({x:150,y:170,w:800,h:520,xr:[0,10],yr:[0,7],xl:'your push',yl:'friction',xc:'F',yc:'F',grid:false}); a.seg(0,5.4,5.4,5.4); a.seg(5.4,0,5.4,5.4); a.pts([[0,0],[5.4,5.4]],{c:'F',w:10}); a.pts([[5.4,5.4],[5.55,4.1]],{c:'F',w:6,d:true}); a.pts([[5.55,4.1],[9.6,4.1]],{c:'F',w:10}); a.dot(5.4,5.4,{c:'F',r:13}); a.t(5.4,5.4,'the limit, {F:μ_s*N*}',{dy:-40,s:32,b:true}); a.t(7.7,4.1,'sliding, {F:μ_k*N*}',{dy:-36,s:32,b:true}); a.t(2.9,1.4,'at rest:<br>friction = push',{s:28,dx:60}); a.t(7.7,1.4,'it slides',{s:28}); f.block(640,50,90,76); f.line(520,126,850,126,{s:'g4',w:5}); f.v(734,86,96,0,'F','push',{w:9,s:28}); f.v(636,110,-96,0,'F','friction',{w:9,s:28}); }),

  cards('4.9.1','Three facts people get wrong',[
    {h:'Double the load, double the friction',x:'The limit is μ_s{F:*N*}, so it grows with the normal force.',
      fig:f=>{ f.ground(310,{h:50}); f.block(60,220,130,90); f.v(60,334,-44,0,'F',null,{w:9}); f.block(320,220,130,90); f.block(320,126,130,90); f.v(320,334,-88,0,'F',null,{w:9}); f.v(125,212,0,-64,'F','*N*',{s:30,w:9,at:'m',side:-1}); f.v(470,300,0,-128,'F','2*N*',{s:30,w:9,at:'m',side:-1}); }},
    {h:'The area does not matter',x:'Flat or on its side, the same crate has the same limit.',
      fig:f=>{ f.ground(310,{h:50}); f.block(66,234,170,76); f.v(66,334,-56,0,'F',null,{w:9}); f.block(376,140,76,170); f.v(376,334,-56,0,'F',null,{w:9}); }},
    {h:'Friction can push you forward',x:'It fights slipping, not motion. On a starting truck it drags the crate along.',
      fig:f=>{ f.line(0,320,533,320,{s:'g4',w:5}); f.rect(60,234,330,22,{f:'g4'}); f.path('M396 262L396 166L452 166L486 212L486 262Z',{f:'g3'}); for (const x of [120,190,440]) f.wheel(x,290,30); f.block(170,136,120,98); f.v(292,218,0,0,'F',null); f.v(180,210,110,0,'F',null,{w:10}); f.v(180,86,130,0,'A','**a**',{s:32}); f.t(236,176,'*f*',{s:34,c:'F',b:true}); }}],
    {h:360,topic:'What friction depends on',after:'These are rules of thumb from experiments, good for dry, hard surfaces. They are not laws like Newton’s.'}),

  steps('4.9.1','Tilt the board until the block slips',[['\\F N=m\\A g\\cos\\theta','Across the slope nothing moves, so these balance.'],['\\F{f_s}=m\\A g\\sin\\theta','Along the slope friction holds the block.'],['\\tan\\theta=\\frac{\\F{f_s}}{\\F N}\\le\\mu_s','Divide the second line by the first.'],['\\theta_{\\max}=\\tan^{-1}\\mu_s','**Angle of repose**: the steepest angle that still holds. The mass has cancelled.','res']],{ew:520,es:46,topic:'Measuring the coefficient'},
    f=>{ const th=28,o=[50,740],L=560; f.poly([o,[o[0]+L,o[1]],[o[0]+L,o[1]-L*T(th)]],{f:'g1'}); f.line(...o,o[0]+L,o[1]-L*T(th),{s:'g4',w:6}); f.line(...o,o[0]+L,o[1],{s:'g4',w:4}); const m=[o[0]+300,o[1]-300*T(th)]; f.at(...m,()=>f.block(-70,-104,140,104),-th); const c=[m[0]-52*S(th),m[1]-52*C(th)],W=250; f.v(...c,0,W,'F','*mg*',{s:34,w:10}); va(f,...c,W*C(th),90+th,'F','*N*',{s:36,w:10}); va(f,...m,W*S(th)+10,th,'F','*f*_s',{s:34,w:10,dx:-54,dy:-34}); va(f,...c,W*C(th),270+th-360,'F',null,{w:5,d:true}); va(f,...c,W*S(th),180+th,'F',null,{w:5,d:true}); f.ang(...o,90,0,th,'θ',{off:30,s:34}); f.ang(...c,70,270,270+th,'θ',{off:26,s:30}); }),

  ex('4.9.1','Will the crate slide off?','A crate stands on a flat wagon. The coefficient of static friction is 0.25.|What is the greatest acceleration the train may have before the crate slips?',
    [['\\F{f_s}=m\\A a','Only friction pushes the crate forward.'],['\\F{f_s}\\le\\mu_s m\\A g','But it has a limit.'],['\\A{a_{\\max}}=\\mu_s\\A g=0.25(9.8)=\\A{2.45\\u{m\\,s^{-2}}}','The mass cancels.']],
    'About 2.5 m s^-2, whatever the crate’s mass',{num:[[.25*9.8,2.45]],chk:'A heavier crate needs more force, but it also presses harder and gets more friction.'},
    f=>{ rail(f,390,0,800); f.rect(120,320,520,30,{f:'g4'}); for (const x of [190,260,500,570]) f.wheel(x,368,22); f.block(290,190,170,130,'crate'); f.v(300,342-46,0,0,'F',null); f.v(294,300,150,0,'F',null,{w:11}); f.t(494,300,'{F:*f*_s}',{s:34,b:true}); f.v(300,130,170,0,'A','**a**',{s:36}); }),

  split('4.9.1','Why wheels beat dragging',
    'A rolling wheel does not rub. Ideally, its lowest point is at rest for an instant, so nothing slides.|Real wheels flatten a tiny bit where they touch. That costs a small force, the **rolling friction**. For steel on steel it is hundreds of times smaller than sliding friction.|Ball bearings, oil and air cushions cut friction further.',
    {topic:'Rolling friction',un:'Friction is a friend too. Without it you could not walk, brake or hold a pen.'},
    f=>{ f.line(40,330,1016,330,{s:'g4',w:5}); f.block(110,180,190,150,'crate'); f.v(304,260,190,0,'F',null,{w:12}); f.t(206,386,'dragged',{s:30,b:true}); f.block(620,136,190,150,'crate'); for (const x of [650,716,782]) { f.circ(x,308,22,{f:'g3',s:'g5',w:4}); } f.v(814,216,50,0,'F',null,{w:12}); f.t(716,386,'on rollers',{s:30,b:true}); f.line(60,450,996,450,{s:'g2',w:3});
      f.line(60,830,500,830,{s:'g4',w:6}); f.path('M210 824A150 150 0 1 1 350 824Q280 836 210 824Z',{f:'g2',s:'g5',w:10}); f.circ(280,692,20,{f:'g5'}); f.t(280,890,'a little flat at the bottom',{s:28}); f.circ(776,680,150,{f:'g2',s:'g5',w:10}); f.circ(776,680,78,{f:'P',s:'g5',w:10}); f.spin(776,680,8,()=>{ for(let i=0;i<8;i++) f.circ(776+111*C(i*45),680+111*S(i*45),25,{f:'g4'}); }); f.t(776,890,'ball bearing',{s:28}); }),

  split('4.10','Centripetal force is a job, not a new force',
    'A body on a circle accelerates towards the centre. So the net force must point there too, and the second law gives its size.|Never add a “centripetal force” to your drawing as an extra arrow. Ask instead: **which real force does this job here?**',
    {eq:'\\F{f_c}=\\frac{m\\V v^2}{\\L R}',un:'Cut the string, and the stone does not fly outwards. It goes straight on, along the tangent.'},
    f=>{ [['a stone on a string','tension',180],['a satellite','gravity',472],['a car on a flat bend','friction',764]].forEach(([a,b,y],i)=>{ const c=[250,y],r=112; f.circ(...c,r,{f:'P',s:'g3',w:4,d:true}); const p=[c[0]+r*C(32),c[1]-r*S(32)]; if (i===0) f.rope(...c,...p,{w:4}); if (i===1) f.earth(...c,46); if (i===0) f.circ(...c,7,{f:'g5'}); va(f,...p,74,212,'F',null,{w:11}); va(f,...p,110,122,'V',null,{w:8}); if (i===2) f.at(...p,()=>{ f.rect(-17,-30,34,60,{f:'g4',r:10}); f.rect(-12,-14,24,14,{f:'P'}); },-32); else if (i===1) f.sat(...p,.6); else f.ball(...p,17); f.t(500,y-24,a,{s:30,a:'s'}); f.t(500,y+28,b,{s:40,a:'s',c:'F',b:true}); if (i<2) f.line(60,y+146,996,y+146,{s:'g2',w:3}); }); }),

  steps('4.10','A car on a flat bend',[['\\F N=m\\A g','The car does not move up or down.'],['\\F f=\\frac{m\\V v^2}{\\L R}','Only static friction can pull it inwards.'],['\\frac{m\\V v^2}{\\L R}\\le\\mu_s m\\A g','But friction has a limit.'],['\\V{v_{\\max}}=\\sqrt{\\mu_s\\L R\\A g}','The mass cancels: truck and scooter share the same limit.','res']],{ew:520,es:46,topic:'Flat road'},
    f=>{ f.ground(470,{h:36}); back(f,360,470,1.5); f.v(360,370,0,-200,'F','*N*',{s:36,w:11}); f.v(360,384,0,0,'F',null); f.v(360,372,0,196,'F','*mg*',{s:36,w:11}); f.v(286,452,-170,0,'F','*f*',{at:'m',s:38,w:12}); f.t(150,546,'towards the centre',{s:26}); const c=[120,980],r=270; f.path(`M${c[0]+r*C(8)} ${c[1]-r*S(8)}A${r} ${r} 0 0 0 ${c[0]+r*C(86)} ${c[1]-r*S(86)}`,{s:'g2',w:78,cap:'butt'}); const p=[c[0]+r*C(44),c[1]-r*S(44)]; f.at(...p,()=>{ f.rect(-18,-34,36,68,{f:'g4',r:10}); f.rect(-13,-16,26,16,{f:'P'}); },-44); va(f,...p,120,224,'F','*f*',{s:34,w:11}); va(f,...p,130,134,'V','**v**',{s:34,w:9,dx:50,dy:-12}); f.t(520,860,'from above',{s:28}); }),

  split('4.10','Tilt the road, and the road helps you turn',
    'On a banked road the normal force leans inwards. Its level part, {F:*N*} sin θ, does some of the turning, so the tyres need less friction.|At one speed, {V:*v*_0}, no friction is needed at all. Slower than that, friction acts up the slope. Faster, it acts down the slope.',
    {topic:'Banked road',eq:['\\V{v_0}=\\sqrt{\\L R\\A g\\tan\\theta}','\\V{v_{\\max}}=\\sqrt{\\L R\\A g\\,\\frac{\\mu_s+\\tan\\theta}{1-\\mu_s\\tan\\theta}}'],es:42},
    f=>{ const th=22,o=[90,800],L=880; f.poly([o,[o[0]+L,o[1]],[o[0]+L,o[1]-L*T(th)]],{f:'g1'}); f.line(...o,o[0]+L,o[1]-L*T(th),{s:'g4',w:6}); const m=[o[0]+470,o[1]-470*T(th)]; back(f,...m,1.7,-th); const c=[m[0]-104*S(th),m[1]-104*C(th)],W=230,N=W/C(th); f.v(...c,0,W,'F','*mg*',{s:36,w:11,dx:40,dy:-30}); va(f,...c,N,90+th,'F','*N*',{s:38,w:12}); f.v(...c,0,-W,'F','*N* cos θ',{w:5,d:true,s:30,dx:30}); f.v(...c,-N*S(th),0,'F','*N* sin θ',{w:5,d:true,s:30,dx:-26}); f.line(c[0]-N*S(th),c[1]-W,c[0],c[1]-W,{s:'g3',w:3,d:true}); f.line(c[0]-N*S(th),c[1]-W,c[0]-N*S(th),c[1],{s:'g3',w:3,d:true}); f.ang(...o,150,0,th,'θ',{off:32,s:36}); f.ang(...c,120,90,90+th,'θ',{off:26,s:30}); f.v(330,300,-210,0,'g4','centre of the bend',{at:'m',s:28,side:-1,w:7}); }),

  steps('4.10','Top speed on a banked bend',[['\\F N\\cos\\theta=m\\A g+\\F f\\sin\\theta','Up and down: balanced. Friction points down the slope.'],['\\F N\\sin\\theta+\\F f\\cos\\theta=\\frac{m\\V v^2}{\\L R}','Towards the centre: this turns the car.'],['\\F N=\\frac{m\\A g}{\\cos\\theta-\\mu_s\\sin\\theta}','At top speed {F:*f*} = μ_s{F:*N*}. Use it in the first line.'],['\\V{v_{\\max}}^2=\\L R\\A g\\,\\frac{\\mu_s+\\tan\\theta}{1-\\mu_s\\tan\\theta}','Use both in the second line, then divide top and bottom by cos θ.','res'],['\\V{v_0}^2=\\L R\\A g\\tan\\theta','Put μ_s = 0: the speed that needs no friction.']],{ew:640,es:44,topic:'Banked road'}),

  ex('4.10','Too fast for the bend?','A car takes a flat bend of radius 50 m at 54 km h^-1. For its tyres, μ_s = 0.40.|Does it skid? How steeply must the road be banked to make this speed safe even on ice?',
    [['\\V{v_{\\max}}=\\sqrt{0.40\\times 50\\times 9.8}=\\V{14\\u{m\\,s^{-1}}}','The limit on the flat road.'],['54\\u{km\\,h^{-1}}=15\\u{m\\,s^{-1}}>14\\u{m\\,s^{-1}}','Divide by 3.6. Too fast: it skids.'],['\\tan\\theta=\\frac{\\V v^2}{\\L R\\A g}=\\frac{15^2}{50\\times 9.8}=0.46','Ice means no friction, so use {V:*v*_0}.'],['\\theta=\\tan^{-1}(0.46)\\approx 25\\deg','']],
    'Yes, it skids. A bank of about 25° would save it.',{num:[[Math.sqrt(.4*50*9.8),14],[54/3.6,15],[225/490,.46,.005],[Math.atan(225/490)/Q,25,.02]],es:40,fh:420},
    f=>{ const c=[150,470],r=300; f.path(`M${c[0]+r*C(2)} ${c[1]-r*S(2)}A${r} ${r} 0 0 0 ${c[0]+r*C(88)} ${c[1]-r*S(88)}`,{s:'g2',w:92,cap:'butt'}); const p=[c[0]+r*C(50),c[1]-r*S(50)]; f.line(...c,...p,{s:'L',w:4,d:true}); f.t(214,300,'{L:50 m}',{s:30,b:true,a:'e'}); f.at(...p,()=>{ f.rect(-20,-38,40,76,{f:'g4',r:10}); f.rect(-14,-18,28,18,{f:'P'}); },-50); va(f,...p,170,140,'V','15 m s^-1',{s:30,dx:20}); f.curve([p,[p[0]-90,p[1]-62],[p[0]-180,p[1]-100]].map(q=>q),{s:'none'}); }),

  split('4.11','One recipe for every force problem',
    '1. Sketch the whole set-up.|2. Choose **one** body. Everything else is its surroundings.|3. Draw it alone, with every force that others exert **on it**: a **free-body diagram**.|4. Write {F:**F**} = *m*{A:**a**} along each axis.|5. Move to the next body. The third law links the two.',
    {un:'Leave out forces that your body exerts on others. That is the most common mistake.'},
    f=>{ f.rect(70,330,420,26,{f:'g4'}); f.rect(100,356,24,250,{f:'g3'}); f.block(190,220,150,110,'A',{s:36}); f.pulley(520,316,36); f.rope(340,280,520,280); f.rope(556,316,556,470); f.block(500,470,112,110,'B',{s:36}); f.t(300,660,'the set-up',{s:28,b:true}); f.line(690,60,690,884,{s:'g3',w:3}); f.t(860,64,'A alone',{s:28,b:true}); f.rect(810,222,100,80,{f:'g2',r:6}); f.v(910,262,96,0,'F','*T*',{s:30,w:9,at:'m'}); f.v(810,288,-70,0,'F','*f*',{s:30,w:9,at:'m'}); f.v(860,222,0,-80,'F','*N*',{s:30,w:9}); f.v(860,302,0,80,'F','*m*_A*g*',{s:30,w:9}); f.line(720,470,1016,470,{s:'g2',w:3}); f.t(860,520,'B alone',{s:28,b:true}); f.rect(810,650,100,80,{f:'g2',r:6}); f.v(860,650,0,-64,'F','*T*',{s:30,w:9}); f.v(860,730,0,96,'F','*m*_B*g*',{s:30,w:9}); }),

  ex('4.11','Two blocks and one string','Block A (4.0 kg) lies on a table with μ_k = 0.10. A light string over a smooth pulley joins it to block B (2.0 kg), which hangs free.|Find the acceleration and the tension.',
    [['\\F T-\\mu_k m_A\\A g=m_A\\A a','A alone: the string pulls, friction holds back.'],['m_B\\A g-\\F T=m_B\\A a','B alone: weight down, string up.'],['\\A a=\\frac{19.6-3.92}{6.0}=\\A{2.6\\u{m\\,s^{-2}}}','Add the two lines. {F:*T*} drops out.'],['\\F T=2.0(9.8-2.6)=\\F{14.4\\u N}','Put it back in the second line.']],
    '2.6 m s^-2, and the string pulls with 14.4 N',{num:[[(19.6-3.92)/6,2.6,.006],[2*(9.8-2.6133),14.4,.003]],fh:390,es:40,chk:'The tension is less than B’s weight, 19.6 N. That is why B speeds up.'},
    f=>{ f.rect(60,190,450,22,{f:'g4'}); f.rect(90,212,22,178,{f:'g3'}); f.block(180,90,150,100,'4.0 kg'); f.pulley(540,170,34); f.rope(330,136,540,136); f.rope(574,170,574,240); f.block(510,240,130,96,'2.0 kg'); f.v(346,136,90,0,'F','*T*',{at:'m',s:32,w:10}); f.v(180,176,-84,0,'F','*f*',{at:'m',s:32,w:10,side:-1}); f.v(690,230,0,110,'A','**a**',{at:'m',s:34}); }),

  cards('4.11','Why you feel heavy in a lift',[['At rest, or steady',0,'\\F N=m\\A g',1,'The scale shows your true weight.'],['Speeding up upwards',1,'\\F N=m(\\A g+\\A a)',1.4,'The floor must also lift you faster.'],['Speeding up downwards',-1,'\\F N=m(\\A g-\\A a)',.6,'The floor drops away a little.'],['Cable cut',-2,'\\F N=0',0,'Free fall: you float. The scale reads zero.']].map(([h,d,eq,N,x])=>({h,x,eq,fig:f=>{ f.line(196,0,196,40,{s:d===-2?'g2':'g5',w:6,d:d===-2}); f.rect(70,40,252,258,{f:'P',s:'g4',w:7,r:8}); f.rect(140,278,112,16,{f:'g5',r:4}); f.person(196,278,170); if (N) f.v(262,278,0,-120*N,'F','*N*',{at:'m',s:30,w:9,side:-1}); f.v(130,140,0,120,'F','*mg*',{at:'m',s:28,w:9,side:-1,dx:10}); if (d) f.v(356,d>0?220:110,0,d>0?-100:100,'A','**a**',{s:30}); }})),
    {h:312,es:36,topic:'Weight in a lift',text:'A scale shows the normal force of the floor on you. In a lift that can differ from your weight.'}),

  recall('4.5',[['A raindrop falls at constant speed. What is the net force on it?','Zero. Air drag balances its weight.'],['Why does a fielder pull the hands back while catching?','The same momentum is lost in a longer time, so the force is smaller.'],['You drop a stone from a train at steady speed. Which horizontal force acts on it?','None, if we ignore the air. Only its weight acts.'],['Is the weight of a book the partner of the table’s push on it?','No. Both act on the book. The partner of the weight is the book’s pull on the earth.'],['Can momentum change if the speed does not?','Yes. It is a vector, and its direction can change.']]),
  recall('4.10',[['You push a crate with 30 N and it stays still. How large is the friction?','Exactly 30 N. Not necessarily μ_s*N*.'],['Two loads share one light string. Where is the tension largest?','Nowhere. It is the same all along a light string.'],['Which force turns a car on a flat road?','Static friction between the tyres and the road.'],['Does a loaded truck have to take a flat bend more slowly than an empty one?','No. {V:*v*_{max}} = √(μ_s{L:*R*}{A:*g*}) has no mass in it.'],['Three forces keep a knot at rest. What do they form head to tail?','A closed triangle.']],'Five more, mixed up'),
  traps([['A moving body must have a force along its motion.','No. Force goes with a **change** of velocity, not with velocity.'],['Action and reaction cancel each other.','They act on two different bodies, so they never can.'],['Static friction is always μ_s*N*.','That is only its limit. Usually it is just what is needed.'],['The normal force is always *mg*.','On a slope it is *mg* cos θ. In a lift it changes with {A:*a*}.'],['A centrifugal force throws you out on a bend.','Seen from the road, you go straight on and the car turns in.']]),
  sheet('Laws of motion on one page',[['Momentum','\\V{\\b p}=m\\V{\\b v}'],['Second law','\\F{\\b F}=\\frac{\\dd\\V{\\b p}}{\\dd t}=m\\A{\\b a}'],['Impulse','\\F F\\,\\Delta t=\\V{\\Delta p}'],['Third law','\\F{\\b F_{AB}}=-\\F{\\b F_{BA}}'],['Isolated system','\\V{\\b p_1}+\\V{\\b p_2}=\\V{\\b p\'_1}+\\V{\\b p\'_2}'],['Equilibrium','\\F{\\b F_1}+\\F{\\b F_2}+\\F{\\b F_3}=0'],['Static friction','\\F{f_s}\\le\\mu_s\\F N'],['Kinetic friction','\\F{f_k}=\\mu_k\\F N'],['Angle of repose','\\tan\\theta_{\\max}=\\mu_s'],['Centripetal force','\\F{f_c}=\\frac{m\\V v^2}{\\L R}'],['Flat bend','\\V{v_{\\max}}=\\sqrt{\\mu_s\\L R\\A g}'],['Banked bend','\\V{v_0}=\\sqrt{\\L R\\A g\\tan\\theta}']],{es:38}),
  end('Work, Energy and Power'),
  ]};
