import {cover,map,think,split,wide,steps,law,table,cards,ex,recall,traps,sheet,end} from '../build/kit.mjs';
const Q=Math.PI/180, C=d=>Math.cos(d*Q), S=d=>Math.sin(d*Q);
const HOT='#F0C3AE', HOT2='#D9694A', W='#BBD5E2', W2='#86B0C6', W3='#4F86A3', RED='#C0392B', COP='#B5673A', WOOL='#CDB488', AIR='#E6ECEF';
const dQ='\\E{\\Delta Q}', dU='\\E{\\Delta U}', dW='\\E{\\Delta W}', dT='\\Delta T', V1='\\L{V_1}', V2='\\L{V_2}', p1='\\F{p_1}', p2='\\F{p_2}';
// pressure and volume graph
const pv=(f,x,y,w,h,xr,yr,o={})=>f.axes({x,y,w,h,xr,yr,xl:'volume *V*',xc:'L',yl:'pressure *p*',yc:'F',grid:false,...o});
// arrow head at graph point q, coming from p
const dirv=(f,a,p,q,s=15)=>{ const x1=a.X(p[0]),y1=a.Y(p[1]),x2=a.X(q[0]),y2=a.Y(q[1]); f.head(x2,y2,Math.atan2(y2-y1,x2-x1)/Q,'K',s); };
// hot or cold body with a name
const bath=(f,x,y,w,h,hot,t,o={})=>{ f.rect(x,y,w,h,{f:hot?HOT:W,s:hot?HOT2:W2,w:4,r:10}); if (t) f.t(x+w/2,y+h/2,t,{s:32,b:true,...o}); };
// wool around a cylinder: same numbers as cyl
const coat=(f,x,y,w,h)=>f.path(`M${x-w/2-22} ${y-h}V${y+22}H${x+w/2+22}V${y-h}`,{s:WOOL,w:36,cap:'butt'});
// broad arrow of energy, width w, drawn to scale
const flow=(f,x1,y1,x2,y2,w,c='E')=>{ const L=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/L,v=(y2-y1)/L,hh=Math.max(34,w*.34),o=Math.max(16,w*.16),P=(a,b)=>[x1+u*a-v*b,y1+v*a+u*b]; f.poly([P(0,-w/2),P(L-hh,-w/2),P(L-hh,-w/2-o),P(L,0),P(L-hh,w/2+o),P(L-hh,w/2),P(0,w/2)],{f:c}); };
const cross=(f,x,y,r,w=20)=>{ f.line(x-r,y-r,x+r,y+r,{s:RED,w}); f.line(x-r,y+r,x+r,y-r,{s:RED,w}); };
const steam=(f,x,y,k=1,c='g3')=>f.at(x,y,()=>{ for (const d of [-26,0,26]) f.osc(4,0,3,()=>f.path(`M${d} 0q-14 -18 0 -36t0 -36`,{s:c,w:6}),d); },0,k);
// bottle of gas, foot at (x,y)
const bottle=(f,x,y,w,h,seed)=>{ f.rect(x-26,y-h-40,52,44,{f:'g4'}); f.rect(x-48,y-h-56,96,24,{f:'g5',r:9}); f.rect(x-w/2,y-h,w,h,{f:AIR,s:'g4',w:10,r:52}); f.gas(x-w/2+18,y-h+26,w-36,h-52,13,10,{seed,T:5}); };
// steam engine that runs: wheel centre, crank, connecting rod, piston rod
const engine=(f,cx,cy,r,l,rod)=>{ const N=24,D=8,n=v=>v.toFixed(1), F=fn=>Array.from({length:N},(_,i)=>{ const a=i/N*360,x=cx+r*C(a),y=cy+r*S(a),h=x-Math.sqrt(l*l-(y-cy)**2); return fn(x,y,h,h-rod); }), a=cx-r-l-rod-44, b=cx+r-l-rod+44;
  f.morph(F((x,y,h,q)=>`M${a} ${cy-66}H${n(q)}V${cy+66}H${a}Z`),D,{f:HOT,s:'none'}); f.path(`M${b} ${cy-66}H${a}V${cy+66}H${b}V${cy+16}M${b} ${cy-16}V${cy-66}`,{s:'g4',w:12}); f.morph(F((x,y,h,q)=>`M${n(q)} ${cy}H${n(h)}`),D,{s:'g3',w:16}); f.morph(F((x,y,h,q)=>`M${n(q-12)} ${cy-58}h24v116h-24Z`),D,{f:'g5',s:'none'});
  f.circ(cx,cy,r+66,{s:'g5',w:26,f:'none'}); f.spin(cx,cy,D,()=>{ for (let i=0;i<8;i++) f.line(cx,cy,cx+(r+60)*C(i*45+22.5),cy+(r+60)*S(i*45+22.5),{s:'g4',w:12}); f.line(cx,cy,cx+r,cy,{s:'g5',w:30}); f.circ(cx,cy,24,{f:'g5'}); });
  f.morph(F((x,y,h)=>`M${n(h)} ${cy}L${n(x)} ${n(y)}`),D,{s:'g3',w:18}); f.spin(cx,cy,D,()=>f.circ(cx+r,cy,14,{f:'K'})); f.morph(F((x,y,h)=>`M${n(h-18)} ${cy-18}h36v36h-36Z`),D,{f:'K',s:'none'}); return [a,b]; };
// steam locomotive, pointing right; (x,y) is the rail under the front buffer
const loco=(f,x,y,k=1,win='#F2C879')=>f.at(x,y,()=>{ const B='#26272E',B2='#3A3C45',B3='#15161A',G='#D3A52B',R='#B23A2E',M='#C9CDD3';
  f.rect(-940,-168,900,34,{f:B3}); f.path('M-930 -168V-430H-720V-168Z',{f:B}); f.path('M-962 -428Q-826 -478 -690 -428L-694 -412H-958Z',{f:B3}); f.rect(-892,-392,116,96,{f:win,r:6}); f.line(-930,-254,-720,-254,{s:G,w:7});
  f.path('M-730 -168V-372H-190V-168Z',{f:B}); f.rect(-730,-372,540,30,{f:B2}); for (const q of [-640,-500,-360,-230]) f.line(q,-372,q,-186,{s:G,w:7,cap:'butt'}); f.path('M-190 -378H-84Q-46 -330 -42 -272Q-46 -214 -84 -168H-190Z',{f:B3}); f.circ(-118,-272,14,{f:G});
  f.path('M-152 -376L-146 -470H-86L-80 -376Z',{f:B3}); f.rect(-166,-488,100,24,{f:B3,r:6}); f.path('M-560 -370V-420Q-556 -452 -520 -452Q-484 -452 -480 -420V-370Z',{f:G}); f.path('M-410 -370V-402Q-406 -428 -376 -428Q-346 -428 -342 -402V-370Z',{f:B2}); f.circ(-44,-398,21,{f:'#FFE9A8',s:B3,w:7});
  const wh=(c,r,m)=>{ f.circ(c,-r,r,{f:B3}); f.circ(c,-r,r*.84,{f:R}); f.circ(c,-r,r*.72,{f:B}); for (let i=0;i<m;i++) f.line(c,-r,c+r*.74*C(i*360/m+15),-r+r*.74*S(i*360/m+15),{s:R,w:r*.1}); f.circ(c,-r,r*.22,{f:R}); }; wh(-850,52,6); for (const q of [-690,-500,-310]) wh(q,88,10); wh(-120,50,6);
  f.rect(-196,-158,120,78,{f:B2,r:8}); f.line(-240,-119,-196,-119,{s:M,w:10}); f.line(-464,-63,-240,-119,{s:'#AEB4BC',w:13}); f.line(-654,-63,-274,-63,{s:M,w:15}); for (const q of [-654,-464,-274]) f.circ(q,-63,12,{f:G}); f.rect(-46,-190,26,82,{f:R}); f.rect(-22,-166,26,14,{f:B3}); f.rect(0,-178,11,38,{f:B3}); f.poly([[-62,-108],[-20,-108],[18,-16],[-52,-16]],{f:B3}); },0,k);
const puff=(f,l,c,o)=>{ for (const [x,y,r] of l) f.circ(x,y,r,{f:c,o}); };
// fridge cut open, foot at (x,y), back on the right
const fridge=(f,x,y,k=1,open=false)=>f.at(x,y,()=>{ if (open) f.poly([[-170,-620],[-318,-664],[-318,16],[-170,-20]],{f:'g2',s:'g4',w:6}); f.rect(-170,-620,340,600,{f:'g2',s:'g4',w:6,r:20}); f.rect(-146,-596,292,552,{f:'#DCEAF1',r:10}); for (const s of [-450,-310,-170]) f.line(-144,s,144,s,{s:W2,w:7,cap:'butt'});
  f.rect(-112,-546,44,92,{f:'P',s:'g3',w:4,r:8}); f.rect(-103,-566,26,24,{f:'#5B8FD6'}); for (const q of [30,86]) { f.circ(q,-480,27,{f:'#D4503C'}); f.line(q,-506,q+6,-514,{s:'#5E8A3A',w:7}); } f.rect(-98,-380,128,64,{f:'g3',r:10}); f.rect(-110,-394,152,18,{f:'g4',r:6}); f.path('M66 -316Q70 -372 104 -372Q138 -372 138 -316Z',{f:'#7FA650'}); for (const q of [-90,-40,10]) f.rect(q,-212,40,38,{f:'#F2D13B',r:8}); f.circ(98,-196,24,{f:'#E5772A'}); for (const q of [-146,106]) f.rect(q,-20,40,20,{f:'g5'});
  f.path('M176 -560H218V-520H188V-480H218V-440H188V-400H218V-360H188V-320H218V-280H188V-240H218V-200H188V-160H204V-90',{s:'g5',w:10}); f.rect(112,-98,112,76,{f:'g5',r:18}); },0,k);
// diesel cylinder, closed at the top; y is the head, fr the part filled with air
const diesel=(f,x,y,w,h,fr,c)=>{ const q=y+h*fr; f.rect(x-w/2,y,w,h*fr,{f:c}); f.line(x,q+40,x,y+h+w*.5,{s:'g4',w:w*.11}); f.path(`M${x-w/2} ${y+h}V${y}H${x+w/2}V${y+h}`,{s:'g4',w:12}); f.rect(x-w/2+8,q,w-16,w*.36,{f:'g3',r:6}); for (const d of [.08,.17]) f.line(x-w/2+8,q+w*d,x+w/2-8,q+w*d,{s:'g5',w:5,cap:'butt'}); f.circ(x,q+w*.27,w*.045,{f:'g5'}); f.rect(x-13,y-54,26,60,{f:'g5',r:4}); };
// ink in a glass of water, step 0 to 3
const INK='#2B3A8C';
const ink=(f,x,y,s)=>{ f.rect(x-62,y-96,124,96,{f:W}); if (s===0) f.path(`M${x} ${y-142}q13 20 13 27a13 13 0 0 1 -26 0q0 -7 13 -27Z`,{f:INK}); if (s===1) { f.path(`M${x-9} ${y-96}Q${x-4} ${y-70} ${x-16} ${y-56}A18 18 0 1 0 ${x+16} ${y-56}Q${x+4} ${y-70} ${x+9} ${y-96}Z`,{f:INK}); } if (s===2) for (const [a,b,r,o] of [[0,-70,26,.55],[-26,-44,24,.45],[24,-42,26,.45],[0,-28,26,.4],[-40,-70,18,.3],[38,-74,18,.3]]) f.circ(x+a,y+b,r,{f:INK,o}); if (s===3) f.rect(x-62,y-96,124,96,{f:INK,o:.34}); f.path(`M${x-66} ${y-124}V${y}H${x+66}V${y-124}`,{s:'g4',w:7}); };
// Carnot loop, calculated: one mole, gamma 5/3; pressure in bar, volume in litres
const T1=600, T2=300, K0=.0831, vA=10, vB=22, kk=(T1/T2)**1.5, vC=vB*kk, vD=vA*kk, iso=T=>V=>K0*T/V, adi=(V0,T)=>V=>K0*T/V0*(V0/V)**(5/3);
const range=(g,a,b,m=24)=>Array.from({length:m+1},(_,i)=>{ const v=a+(b-a)*i/m; return [v,g(v)]; });
const loop=[...range(iso(T1),vA,vB),...range(adi(vB,T1),vB,vC),...range(iso(T2),vC,vD),...range(adi(vA,T1),vD,vA)];
const carnot=(f,a,o={})=>{ f.poly(loop.map(([u,v])=>[a.X(u),a.Y(v)]),{f:'E',o:.24}); a.pts(loop,{w:o.w||8}); for (const [g,u,v] of [[iso(T1),14,15.5],[adi(vB,T1),35,38],[iso(T2),43,40],[adi(vA,T1),17.5,16.4]]) dirv(f,a,[u,g(u)],[v,g(v)],o.hd||17); [vA,vB,vC,vD].forEach((v,i)=>a.dot(v,K0*(i<2?T1:T2)/v,{r:11})); };

export default {
  n:11, title:'Thermodynamics', hi:'ऊष्मागतिकी', place:'The engine shed', deep:'#2A2320',
  toc:[['11.1','Introduction'],['11.2','Thermal equilibrium'],['11.3','Zeroth law of thermodynamics','Zeroth law'],['11.4','Heat, internal energy and work'],['11.5','First law of thermodynamics','First law'],['11.6','Specific heat capacity'],['11.7','Thermodynamic state variables and equation of state','State variables'],['11.8','Thermodynamic processes'],['11.8.1','Quasi-static process'],['11.8.2','Isothermal process'],['11.8.3','Adiabatic process'],['11.8.4','Isochoric process'],['11.8.5','Isobaric process'],['11.8.6','Cyclic process'],['11.9','Second law of thermodynamics','Second law'],['11.10','Reversible and irreversible processes'],['11.11','Carnot engine']],
  stops:{'11.1':'heat turns wheels','11.2':'nothing changes','11.3':'friend of a friend','11.4':'the hidden store','11.5':'energy bookkeeping','11.6':'two kinds for a gas','11.7':'the state in numbers','11.8':'roads on a graph','11.9':'one-way street','11.10':'film run backwards','11.11':'the best engine'},
  slides:[
  cover(f=>{ f.rect(0,0,1920,1080,{f:'#5E4838'}); for (let r=0;r<9;r++) for (let i=0;i<17;i++) f.rect(i*120-(r%2?60:0)+4,150+r*78,108,66,{f:'#665040',r:3});
    f.rect(0,0,1920,128,{f:'#1F1814'}); for (let i=0;i<9;i++) { f.line(i*240-60,128,i*240+60,10,{s:'#3A2D24',w:16}); f.line(i*240+60,10,i*240+180,128,{s:'#3A2D24',w:16}); } f.rect(0,118,1920,20,{f:'#3A2D24'});
    for (const x of [90,430,770,1110,1450,1790]) { f.path(`M${x} 560V330Q${x} 210 ${x+105} 210Q${x+210} 210 ${x+210} 330V560Z`,{f:'#F2C879'}); f.path(`M${x+22} 560V340Q${x+22} 232 ${x+105} 232Q${x+188} 232 ${x+188} 340V560Z`,{f:'#F9E3AE'}); for (const d of [58,105,152]) f.line(x+d,236,x+d,560,{s:'#8A6A45',w:7}); for (const d of [330,440]) f.line(x+18,d,x+192,d,{s:'#8A6A45',w:7}); f.poly([[x,560],[x+210,560],[x+20,1080],[x-320,1080]],{f:'#F9E3AE',o:.1}); }
    f.rect(0,850,1920,230,{f:'#2E2621'}); for (let i=0;i<24;i++) f.rect(i*84-10,872,44,22,{f:'#57402F'}); f.rect(0,862,1920,12,{f:'#9CA0A8'});
    for (const [x,y,r] of [[1738,330,44],[1700,282,58],[1752,232,66],[1690,176,72],[1610,206,60]]) f.osc(7,3,6,()=>f.circ(x,y,r,{f:'#EFE4D2',o:.93}),r);
    loco(f,1852,862,1); puff(f,[[1560,838,26],[1526,846,20],[1590,848,20]],'#EFE4D2',.9);
    for (const x of [360,1060]) { f.line(x,128,x,236,{s:'#15110E',w:6}); f.path(`M${x-46} 268Q${x-40} 232 ${x} 230Q${x+40} 232 ${x+46} 268Z`,{f:'#15110E'}); f.circ(x,272,17,{f:'#FFE9A8'}); }
    f.path('M1560 1064Q1600 990 1660 978Q1720 940 1780 984Q1850 1000 1880 1064Z',{f:'#0F0E10'}); for (const [x,y,r] of [[1640,1002,15],[1712,972,18],[1776,1000,16],[1820,1030,16],[1690,1034,15],[1600,1044,14]]) f.poly([[x-r,y],[x-4,y-r],[x+r,y-5],[x+r*.5,y+r*.8]],{f:'#34343C'});
    f.person(1380,1062,214,{pose:'push',c:'#120E0C'}); f.line(1428,968,1562,1030,{s:'#8A6A45',w:11}); f.path('M1548 1004L1622 1036L1604 1062L1536 1040Z',{f:'#9CA0A8'});
    f.rect(230,930,18,150,{f:'#120E0C'}); f.rect(1080,930,18,150,{f:'#120E0C'});
  },[110,590,1000,360]),
  map('Eleven stops in the engine shed'),
  split('11.1','From work to heat and back',
    'Rub your hands in winter: your work turns into heat. A steam engine does the reverse. It takes heat and turns a wheel.|**Thermodynamics** studies this trade. It looks at the temperature, pressure and volume of the whole body, never at single molecules.',
    {un:'Heat was once thought to be a fluid, **caloric**. In 1798 Count Rumford saw that boring a cannon gives heat without end. So heat is energy, not a substance.'},
    f=>{ const hnd='M-330 -44H-190Q-120 -52 -70 -40L120 -24Q146 -20 142 -4Q138 8 118 8L-110 26Q-150 34 -330 34Z'; f.osc(34,0,2.4,()=>f.at(500,262,()=>{ f.path(hnd,{f:'g3'}); f.rect(-380,-58,86,106,{f:'g5',r:8}); f.line(-120,-34,-34,-72,{s:'g3',w:30}); })); f.osc(-34,0,2.4,()=>f.at(556,216,()=>f.at(0,0,()=>{ f.path(hnd,{f:'g4'}); f.rect(-380,-58,86,106,{f:'g5',r:8}); },180))); for (const x of [430,528,626]) f.v(x,160,0,-72,'E',null,{w:12}); f.t(528,54,'heat',{s:34,b:true,c:'E'}); f.t(528,374,'you put in work',{s:34,b:true});
      f.line(60,436,996,436,{s:'g2',w:4}); const [a,b]=engine(f,790,660,76,240,190); f.line(700,838,880,838,{s:'g5',w:16}); f.poly([[760,838],[820,838],[800,690],[780,690]],{f:'g4',o:.55}); f.flame((a+b)/2-60,838,1); f.flame((a+b)/2+50,838,1); f.t((a+b)/2,556,'hot steam',{s:32,b:true}); f.t(528,898,'the engine gives out work',{s:34,b:true}); }),

  split('11.2','When nothing changes any more',
    'Put a hot gas next to a cold one. An **insulating wall** lets no heat through: both stay as they are. Through a **conducting wall** heat flows until both are equally hot.|From then on nothing changes. This is **thermal equilibrium**.',
    {un:'In exam language: an **adiabatic** wall keeps heat back, a **diathermic** wall lets it pass.'},
    f=>{ const row=(y,wall,c1,c2,t1,t2,l1,l2,txt)=>{ f.rect(150,y,330,180,{f:c1}); f.rect(576,y,330,180,{f:c2}); f.gas(158,y+6,314,168,11,10,{seed:3+y%7,v:t1}); f.gas(584,y+6,314,168,11,10,{seed:15+y%5,v:t2}); f.rect(480,y-10,96,200,{f:wall}); f.path(`M480 ${y-5}H145V${y+185}H480M576 ${y-5}H911V${y+185}H576`,{s:'g4',w:10,cap:'butt'}); f.thermo(84,y+162,180,l1,{w:22}); f.thermo(972,y+162,180,l2,{w:22}); f.t(528,y+226,txt,{s:30,b:true}); }; row(44,WOOL,HOT,W,300,130,.85,.25,'insulating wall: nothing happens'); row(354,COP,HOT,W,300,130,.85,.25,'conducting wall: heat flows'); f.v(440,444,176,0,'E',null,{w:20}); row(664,COP,'#DDCBC6','#DDCBC6',231,231,.55,.55,'later: equally hot, nothing flows'); }),

  think('11.3','Is a friend of your friend always your friend?',
    'Asha is a friend of Ravi. Ravi is a friend of Meena.|- then Asha and Meena are friends, too|- not necessarily',
    'Not necessarily! But with temperature it always works. If Asha’s tea is as hot as Ravi’s, and Ravi’s as hot as Meena’s, then Asha’s is as hot as Meena’s.',
    f=>{ f.line(300,560,470,350,{s:'K',w:9}); f.line(756,560,586,350,{s:'K',w:9}); f.line(330,700,726,700,{s:'g3',w:9,d:true}); f.person(528,430,270,{c:'g5'}); f.person(220,800,270); f.person(836,800,270); f.t(528,118,'Ravi',{s:36,b:true}); f.t(220,850,'Asha',{s:36,b:true}); f.t(836,850,'Meena',{s:36,b:true}); f.tag(528,700,'?',{s:60}); f.t(306,420,'friends',{s:28}); f.t(752,420,'friends',{s:28}); }),

  law('11.3','Zeroth law of thermodynamics','Two bodies that are each in thermal equilibrium with a third one are in equilibrium with each other.',
    {eq:'T_A=T_C,\\;\\;T_B=T_C\\;\\Rightarrow\\;T_A=T_B',size:54,es:54,note:'That is why a thermometer works. It is the third body *C*: it compares *A* and *B* although they never touch.',
    fig:f=>{ f.line(210,380,330,640,{s:'S',w:14}); f.line(490,380,370,640,{s:'S',w:14}); f.line(300,270,400,270,{s:'Y',w:10,d:true}); for (const [x,y,t] of [[190,270,'A'],[510,270,'B'],[350,730,'C']]) { f.rect(x-110,y-110,220,220,{f:'g1',s:'K',w:6,r:16}); f.t(t==='C'?x-36:x,y,t,{s:84,b:true}); } f.thermo(410,800,150,.55,{w:26}); f.t(160,520,'same *T*',{s:32,b:true}); f.t(540,520,'same *T*',{s:32,b:true}); f.t(350,112,'same *T*, too',{s:32,b:true,c:'Y'}); }}),

  split('11.4','A hidden store of energy',
    'The molecules of a gas move and pull at each other. All of this energy together is the **internal energy** {E:*U*}.|The motion of the whole bottle does not count. On a moving truck the gas has the same {E:*U*} as in the shed.',
    {un:'{E:*U*} depends only on the state of the gas now, not on how it got there.'},
    f=>{ f.ground(420,{h:26}); bottle(f,300,416,190,280,4); f.t(640,250,'internal energy {E:*U*}',{s:38,b:true}); f.ground(878,{h:66}); f.rect(140,760,560,30,{f:'g4'}); f.path('M700 790V610H820L880 690V790Z',{f:'g4'}); f.path('M724 632H808L846 690H724Z',{f:'g1'}); for (const x of [250,390,790]) f.wheel(x,824,52); bottle(f,300,758,190,250,9); f.v(896,640,120,0,'V','**v**',{at:'m',s:40,w:13}); f.t(540,560,'the same {E:*U*}',{s:38,b:true}); }),

  split('11.4','Two ways in: heat and work',
    'Warm water with a flame, or stir it hard with a paddle wheel. Both raise its temperature. Afterwards nobody can tell which one it was.|So a body does not *contain* heat or work. They are energy on its way in or out. What it has is internal energy.',
    {un:'James Joule measured it: 4.186 J of stirring warms 1 g of water by 1 °C. This amount is called 1 **calorie**.'},
    f=>{ f.beaker(230,600,250,300,.78,{f:W}); f.line(70,606,390,606,{s:'g5',w:10}); f.flame(230,746,1.25); f.thermo(290,560,400,.52,{w:26}); f.t(118,744,'heat',{s:36,b:true,c:'E'}); f.v(118,712,0,-86,'E',null,{w:14}); f.path('M560 290V622H850V290',{s:WOOL,w:38,cap:'butt'}); f.beaker(705,600,250,300,.78,{f:W}); f.line(705,190,705,560,{s:'g4',w:13}); f.at(705,500,()=>f.anim('scale',Array.from({length:25},(_,i)=>`${Math.cos(i/24*2*Math.PI).toFixed(3)} 1`),2.4,()=>{ for (const y of [-70,30]) { f.rect(-82,y,70,46,{f:'g3'}); f.rect(12,y,70,46,{f:'g3'}); } })); f.thermo(806,560,400,.52,{w:26}); f.rect(675,176,60,54,{f:'g5',r:6}); f.pulley(976,200,34); f.line(735,200,976,166,{s:'g4',w:5}); f.line(1010,200,1010,420,{s:'g4',w:5}); f.block(972,420,76,76,'*m*',{s:34}); f.v(1010,510,0,96,'F','*m***g**',{s:32}); f.t(940,330,'work',{s:36,b:true,c:'E'}); f.t(230,828,'flame',{s:34,b:true}); f.t(705,828,'falling weight',{s:34,b:true}); f.t(528,896,'the same rise in temperature',{s:32,b:true}); }),

  think('11.5','You pump up a tyre. Why~does the pump get hot?',
    'There is no flame anywhere. You only push.|- the air rubs against the rubber|- your work squeezes the air and heats it|- the tyre sends its heat back',
    'Your work goes into the air as internal energy. Friction helps a little. But the pump is hottest at the bottom, where the air gets squeezed.',
    f=>{ f.ground(800); f.wheel(790,620,178); f.path('M396 764Q560 800 612 700T668 660',{s:'g5',w:14}); f.rect(290,560,106,216,{f:HOT}); f.gas(296,566,94,204,16,9,{seed:6,T:2.6}); f.rect(296,532,94,30,{f:'g5'}); f.line(343,250,343,532,{s:'g3',w:16}); f.path('M285 330V782H401V330',{s:'g4',w:12}); f.rect(228,782,230,20,{f:'g5',r:5}); f.rect(216,228,254,32,{f:'g5',r:16}); f.v(343,92,0,120,'F','**F**',{at:'m',side:-1,s:44,w:16}); f.t(170,690,'hot!',{s:42,b:true,c:RED}); f.t(178,400,'only warm',{s:30}); }),

  law('11.5','First law of thermodynamics','The heat given to a system raises its internal~energy and lets it do work.',
    {eq:dQ+'='+dU+'+'+dW,size:58,es:88,note:'This is the conservation of energy with heat on board. {E:Δ*W*} is the work done **by** the system on its surroundings.',
    fig:f=>{ f.rect(170,330,330,300,{f:'g1',s:'K',w:7,r:18}); f.t(335,452,'{E:Δ*U*}',{s:84,b:true}); f.t(335,548,'stays inside',{s:32,b:true}); f.v(335,880,0,-226,'E',null,{w:40}); f.t(450,800,'{E:Δ*Q*}',{s:60,b:true}); f.t(200,800,'heat in',{s:32,b:true}); f.v(516,480,150,0,'E',null,{w:40}); f.t(590,396,'{E:Δ*W*}',{s:60,b:true}); f.t(590,566,'work out',{s:32,b:true}); }}),

  table('11.5','Mind the signs',[['','plus','minus'],['{E:Δ*Q*}','Heat goes in.','Heat comes out.'],['{E:Δ*W*}','The gas expands and pushes something~away.','Something pushes the gas together.'],['{E:Δ*U*}','An ideal gas gets hotter.','An ideal gas gets colder.']],
    {cw:[14,45,41],fs:36,after:'In chemistry *w* is the work done **on** the gas, so there you read Δ*U* = *q* + *w*. It is the same physics with the other sign. Use the signs of the subject you are writing.'}),

  split('11.5','Work is an area',
    'The gas pushes the piston with the force {F:*p*}{L:*A*}. The piston moves by {L:Δ*x*}, so the gas does the work {F:*p*}{L:*A*Δ*x*}.|{L:*A*Δ*x*} is the extra volume {L:Δ*V*}. On a graph of pressure and volume this work is the area under the line.',
    {eq:dW+'=\\F p\\,\\L{\\Delta V}',es:62,un:'If the pressure changes on the way, add up many thin strips. {E:*W*} is still the whole area.'},
    f=>{ f.rect(120,90,330,230,{f:AIR}); f.gas(126,96,318,218,16,10,{seed:5,T:5}); f.rect(478,90,130,230,{f:'L',o:.18}); f.path('M860 85H115V325H860',{s:'g4',w:12,cap:'butt'}); f.rect(450,92,28,226,{f:'g4'}); f.rect(478,196,330,18,{f:'g3'}); f.rect(608,92,28,226,{s:'g3',w:5,d:true,f:'none'}); f.v(486,146,190,0,'F','{F:*p*}{L:*A*}',{s:38,w:14}); f.t(543,272,'{L:Δ*V*}',{s:36,b:true}); f.dim(478,360,608,360,'Δ*x*',{s:36,side:-1});
      const a=pv(f,200,500,640,300,[0,10],[0,10],{xt:[[4,'{L:*V*_1}'],[7.5,'{L:*V*_2}']],yt:[[6.5,'{F:*p*}']]}); a.area(()=>6.5,{from:4,to:7.5,c:'E',o:.3}); a.seg(0,6.5,4,6.5); a.seg(4,0,4,6.5); a.seg(7.5,0,7.5,6.5); a.pts([[4,6.5],[7.5,6.5]],{w:9}); dirv(f,a,[4,6.5],[6.1,6.5],17); a.dot(4,6.5); a.dot(7.5,6.5); a.t(5.75,3.2,'{E:Δ*W*}',{s:44,b:true}); }),

  split('11.5','The road matters',
    'Go from state 1 to state 2 on two roads. The upper road has more area below it. So the gas does more work and needs more heat.|Only {E:Δ*U*} is the same on every road, because {E:*U*} depends on the state alone.',
    {eq:dQ+'-'+dW+'='+dU,es:56,un:'Heat and work belong to the road. Internal energy belongs to the place, like the height on a hill.'},
    f=>{ const g=(y,up)=>{ const a=pv(f,130,y,520,250,[0,4],[0,3.9],{xt:[[1,'1'],[3,'3']],yt:[[2,'2'],[3,'3']],xl:'*V* in L',yl:'*p* in 10^5 Pa'}), h=up?3:2; a.area(()=>h,{from:1,to:3,c:'E',o:.28}); a.pts(up?[[1,3],[3,3],[3,2]]:[[1,3],[1,2],[3,2]],{w:9}); dirv(f,a,[1,h],[2.15,h],17); a.dot(1,3,{r:12}); a.dot(3,2,{r:12}); a.t(1,3,'1',{s:30,b:true,dx:-26,dy:-22}); a.t(3,2,'2',{s:30,b:true,dx:30}); f.t(880,y+62,up?'work {E:600 J}':'work {E:400 J}',{s:36,b:true}); f.t(880,y+122,up?'heat {E:1050 J}':'heat {E:850 J}',{s:36,b:true}); }; g(70,true); g(480,false); f.t(528,880,'on both roads: {E:Δ*U* = 450 J}',{s:38,b:true}); }),

  ex('11.5','What does the boiler heat do?','In an open boiler 1.0 kg of water turns into steam at 1.0 × 10^5 Pa. Its volume grows from 0.001 m^3 to 1.67 m^3. *L*_v = 22.6 × 10^5 J kg^-1.|How much of the heat does work? Where is the rest?',
    [[dQ+'=mL_v=\\E{22.6\\times 10^5\\u J}','The heat that goes in.'],[dW+'=\\F p\\,\\L{\\Delta V}=(1.0\\times 10^5)(1.67)=\\E{1.7\\times 10^5\\u J}','The steam pushes the air of the room away.'],[dU+'='+dQ+'-'+dW+'=\\E{20.9\\times 10^5\\u J}','First law.']],
    'Only 1.7 × 10^5 J does work, about 7%.',{num:[[1e5*1.67,1.7e5,.02],[22.6-1.67,20.9,.002],[1.67/22.6,.07,.06]],chk:'The other 93% pulls the molecules apart. It stays in the steam as internal energy.',es:40,fh:400},
    f=>{ f.rect(0,350,800,50,{f:'g4'}); for (const x of [250,400,550]) f.flame(x,350,.9); f.rect(150,90,500,160,{f:'g1',s:'g4',w:12,r:70}); f.path('M158 176H642V180Q642 242 580 242H220Q158 242 158 180Z',{f:W}); f.rect(520,30,46,64,{f:'g4'}); steam(f,543,22,.5); for (const [x,y] of [[260,214],[330,200],[402,222],[470,204],[546,216]]) f.circ(x,y,8,{f:'P',o:.9}); f.t(340,140,'steam',{s:28,b:true}); f.t(674,212,'1.0 kg',{s:28,b:true,a:'s'}); }),

  wide('11.6','Almost every metal agrees','One mole of atoms, one more kelvin: that costs about 3*R* = 24.9 J, because every atom can swing in three directions.',{topic:'Molar specific heat capacity of solids'},
    f=>{ const X=v=>560+v*34; [['lead',26.5],['silver',25.5],['tungsten',24.9],['copper',24.5],['aluminium',24.4],['diamond',6.1]].forEach(([n,v],i)=>{ const y=66+i*78; f.t(440,y,n,{s:32,a:'e'}); f.t(536,y,v.toFixed(1),{s:32,b:true,a:'e'}); f.rect(560,y-26,v*34,52,{f:'E'}); }); f.line(X(24.9),16,X(24.9),498,{s:'K',w:4,d:true}); f.t(X(24.9)+8,528,'3*R*',{s:34,b:true}); f.t(X(6.1)+24,456,'only quantum physics explains this one',{s:28,a:'s'}); f.t(930,576,'heat in joules for one mole and one kelvin',{s:28,b:true}); }),

  think('11.6','Both get 10 °C warmer. Which needs more heat?',
    'Both cylinders hold one mole of air. One piston is locked, the other can slide.|- the locked one|- the free one|- both the same',
    'The free one. Its heat has two jobs: it warms the gas and lifts the piston. So a gas has two heat capacities, *C_V* and *C_p*.',
    f=>{ for (const [x,p,s] of [[270,.5,4],[786,.68,7]]) { f.cyl(x,560,250,400,p,{rod:1}); f.gas(x-119,566-400*p,238,400*p-14,14,11,{seed:s,v:190}); f.flame(x,706,1.15); f.tag(x,800,'+10 °C',{s:38}); } for (const s of [-1,1]) { f.poly([[270+s*119,334],[270+s*119,286],[270+s*66,334]],{f:RED}); } f.block(706,214,160,48,''); f.line(668,336,904,336,{s:'g3',w:5,d:true}); f.v(966,336,0,-80,'K',null,{w:12}); f.t(270,96,'piston locked',{s:34,b:true}); f.t(786,96,'piston free',{s:34,b:true}); }),

  steps('11.6','The difference is always *R*',[[dQ+'=C_V\\,'+dT+'='+dU,'One mole, volume fixed. No work, so all the heat goes into *U*.'],[dQ+'=C_p\\,'+dT+'='+dU+'+\\F p\\,\\L{\\Delta V}','Pressure fixed. The same warming, plus the work.'],['\\F p\\,\\L{\\Delta V}=R\\,'+dT,'From {F:*p*}{L:*V*} = *RT* for one mole.'],['C_p-C_V=R','Divide by Δ*T*. True for every ideal gas.','res']],{ew:640,es:46},
    f=>{ const k=19,y0=780; f.t(310,90,'nitrogen,<br>in J mol^-1 K^-1',{s:30,b:true}); f.rect(120,y0-20.8*k,150,20.8*k,{f:'E'}); f.rect(370,y0-20.8*k,150,20.8*k,{f:'E'}); f.rect(370,y0-29.1*k,150,8.3*k-5,{f:'E',o:.45}); f.line(120,y0-20.8*k,520,y0-20.8*k,{s:'K',w:3,d:true}); f.t(195,y0-190,'warms<br>the gas',{s:30,b:true,c:'P'}); f.t(445,y0-190,'warms<br>the gas',{s:30,b:true,c:'P'}); f.t(445,y0-20.8*k-80,'work',{s:30,b:true}); f.t(195,y0-20.8*k-30,'20.8',{s:36,b:true}); f.t(445,y0-29.1*k-30,'29.1',{s:36,b:true}); f.line(90,y0,550,y0,{s:'K',w:5}); f.t(195,830,'*C_V*',{s:42}); f.t(445,830,'*C_p*',{s:42}); f.t(576,y0-20.8*k-80,'*R*',{s:42}); }),

  split('11.7','A few numbers tell it all',
    'A gas in equilibrium is fully described by its **state variables**: pressure, volume, temperature, mass, internal energy. An **equation of state** ties them together.|Cut the gas in two. What is halved is **extensive**, what stays the same is **intensive**.',
    {eq:'\\F p\\,\\L V=\\mu RT',es:62,un:'In the middle of an explosion the gas has no single pressure and no single temperature. It is in no state at all.'},
    f=>{ const bx=(x,y,w,k,s)=>{ f.rect(x,y,w,230,{f:AIR,s:'g4',w:10,r:8}); f.gas(x+10,y+10,w-20,210,k,10,{seed:s,v:170}); }; bx(168,50,720,24,4); f.line(528,24,528,306,{s:RED,w:6,d:true}); f.v(528,326,0,70,'K',null,{w:12}); bx(108,420,360,12,8); bx(588,420,360,12,11); f.t(288,690,'½{L:*V*}   ½{E:*U*}   ½*m*',{s:36,b:true}); f.t(768,690,'½{L:*V*}   ½{E:*U*}   ½*m*',{s:36,b:true}); f.t(528,776,'in both halves as before: {F:*p*}, *T* and the density',{s:34,b:true}); f.t(528,862,'halved means extensive, as before means intensive',{s:30}); }),

  split('11.8.1','Slowly, grain by grain',
    'Take the weight off the piston at once: the gas shoots up and swirls. It has no clear pressure on the way.|Take away sand, one grain at a time: the gas stays in balance all along. Such an endlessly slow change is **quasi-static**.',
    {un:'Only a quasi-static process has a pressure and a temperature at every moment. So only it gives a line on the graph.'},
    f=>{ const col=(x,slow)=>{ f.cyl(x,430,210,330,.5,{rod:1}); f.gas(x-99,272,198,152,12,10,{seed:slow?3:8,T:slow?6:3}); if (slow) { f.path(`M${x-92} 241Q${x-30} 176 ${x} 172Q${x+36} 178 ${x+92} 241Z`,{f:'#D9BE8A'}); f.move(`M${x+20} 168Q${x+90} 60 ${x+190} 130`,2.5,()=>f.circ(0,0,8,{f:'#B98A55'})); f.path(`M${x+20} 168Q${x+90} 60 ${x+190} 130`,{s:'g3',w:4,d:true}); } else { f.block(x+130,120,110,76,''); f.path(`M${x} 196Q${x+30} 90 ${x+118} 130`,{s:'K',w:6,d:true}); f.head(x+124,135,35,'K',12); f.v(x-150,300,0,-130,'K',null,{w:13}); } f.t(x,54,slow?'grain by grain':'at once',{s:36,b:true});
        const a=pv(f,x-150,560,330,240,[0,10],[0,10],{xl:'*V*',yl:'*p*'}), g=v=>18/v; if (slow) a.fn(g,{from:2.2,to:8.4,w:9}); else f.t(a.X(5.1),a.Y(4.8),'?',{s:70,b:true}); a.dot(2.2,g(2.2),{r:12}); a.dot(8.4,g(8.4),{r:12}); }; col(240,false); col(770,true); }),

  cards('11.8','Four special roads',[
    {h:'Isothermal',eq:dU+'=0',x:'The temperature stays. All the heat becomes work.',fig:f=>{ const a=pv(f,60,62,270,200,[0,10],[0,10],{xl:'*V*',yl:'*p*'}),g=v=>16/v; a.area(g,{from:2,to:8.5,c:'E',o:.25}); a.fn(g,{from:2,to:8.5,w:8}); dirv(f,a,[3.4,g(3.4)],[3.9,g(3.9)],15); a.dot(2,8); a.dot(8.5,g(8.5)); }},
    {h:'Adiabatic',eq:dQ+'=0',x:'No heat passes. The gas works and cools down.',fig:f=>{ const a=pv(f,60,62,270,200,[0,10],[0,10],{xl:'*V*',yl:'*p*'}),g=v=>8*(2/v)**1.67; a.area(g,{from:2,to:8,c:'E',o:.25}); a.fn(g,{from:2,to:8,w:8}); dirv(f,a,[3,g(3)],[3.4,g(3.4)],15); a.dot(2,8); a.dot(8,g(8)); }},
    {h:'Isochoric',eq:dW+'=0',x:'The volume stays. No area below, no work.',fig:f=>{ const a=pv(f,60,62,270,200,[0,10],[0,10],{xl:'*V*',yl:'*p*'}); a.pts([[4.5,2.5],[4.5,8]],{w:8}); dirv(f,a,[4.5,2.5],[4.5,5.8],15); a.dot(4.5,2.5); a.dot(4.5,8); }},
    {h:'Isobaric',eq:dW+'=\\F p\\,\\L{\\Delta V}',x:'The pressure stays. Heat warms the gas and does work.',fig:f=>{ const a=pv(f,60,62,270,200,[0,10],[0,10],{xl:'*V*',yl:'*p*'}); a.area(()=>6,{from:2,to:8,c:'E',o:.25}); a.pts([[2,6],[8,6]],{w:8}); dirv(f,a,[2,6],[5.6,6],15); a.dot(2,6); a.dot(8,6); }}],
    {h:344,es:38}),

  split('11.8.2','The temperature stays',
    'The gas expands slowly in a metal cylinder that touches a large warm body. Heat flows in as fast as the gas does work.|The temperature of an ideal gas stays the same, and so does {E:*U*}. All the heat becomes work.',
    {eq:'\\F p\\,\\L V=\\text{constant}',es:60,un:'This is Boyle’s law. Each temperature has its own curve, an **isotherm**. Hotter ones lie farther out.'},
    f=>{ const a=pv(f,130,110,790,640,[0,60],[0,3.3],{xt:[20,40,60],yt:[1,2,3],xl:'*V* in L',yl:'*p* in 10^5 Pa'}); for (const T of [300,450,600]) a.fn(v=>K0*T/v,{from:K0*T/3.1,to:57,c:T===450?'K':'g3',w:T===450?9:6}); const g=v=>K0*450/v; a.area(g,{from:14,to:36,c:'E',o:.28}); a.fn(g,{from:14,to:36,w:11}); dirv(f,a,[21,g(21)],[22.4,g(22.4)],19); a.dot(14,g(14),{r:13}); a.dot(36,g(36),{r:13}); a.t(24,.52,'work = heat',{s:34,b:true,c:'E'}); for (const T of [600,450,300]) a.t(57,K0*T/57,T+' K',{s:30,b:true,a:'s',dx:14}); f.t(528,872,'1 mole of an ideal gas',{s:30,b:true}); }),

  steps('11.8.2','Work along an isotherm',[['\\E W=\\int_{'+V1+'}^{'+V2+'}\\F p\\,\\L{\\dd V}','The area under the curve, made of thin strips.'],['\\F p=\\frac{\\mu RT}{\\L V}','The top of each strip.'],['\\E W=\\mu RT\\int_{'+V1+'}^{'+V2+'}\\frac{\\L{\\dd V}}{\\L V}','*T* is constant, so it can go in front.'],['\\E W=\\mu RT\\,\\ln\\frac{'+V2+'}{'+V1+'}','And {E:*Q*} = {E:*W*}. Expansion gives plus, squeezing gives minus.','res']],{ew:560,es:46},
    f=>{ const a=pv(f,100,170,430,430,[0,10],[0,10],{xt:[[2.2,'{L:*V*_1}'],[8,'{L:*V*_2}']],xld:84}),g=v=>19/v; a.area(g,{from:2.2,to:8,c:'E',o:.28}); a.area(g,{from:4.2,to:4.8,c:'E',o:.75}); a.fn(g,{from:2,to:9.6,w:9}); a.dot(2.2,g(2.2)); a.dot(8,g(8)); f.note(470,300,'one strip: {F:*p*}{L:d*V*}',a.X(4.5),a.Y(2.6),{s:30,b:true,lx:420,ly:322}); f.t(320,780,'the area is the work',{s:32,b:true,c:'E'}); }),

  ex('11.8.2','Heat in, work out','2.0 moles of air at 300 K expand slowly from 10 L to 30 L. The temperature stays the same.|How much work does the air do? How much heat does it take in?',
    [['\\E W=\\mu RT\\ln\\frac{'+V2+'}{'+V1+'}=(2.0)(8.31)(300)\\,\\ln 3','Only the ratio of the volumes counts. Litres are fine.'],['\\E W=4986\\times 1.099=\\E{5480\\u J}',''],[dU+'=0\\;\\Rightarrow\\;\\E Q=\\E W=\\E{5480\\u J}','Same temperature, same internal energy.']],
    '5.5 kJ of work, and 5.5 kJ of heat',{num:[[2*8.31*300,4986],[2*8.31*300*Math.log(3),5480,.001]],chk:'The gas ends up as warm as before. It only passed the energy on.',es:40,fh:440},
    f=>{ bath(f,40,352,720,70,true,'warm body, 300 K',{s:28}); for (const [x,p,s,t] of [[210,.27,5,'10 L'],[590,.81,9,'30 L']]) { f.cyl(x,346,190,290,p,{rod:20}); f.gas(x-89,350-290*p,178,290*p-12,11,9,{seed:s,v:130}); f.t(x-150,300,t,{s:30,b:true}); } f.v(330,180,110,0,'K',null,{w:10}); f.v(590,384,0,-76,'E',null,{w:14}); }),

  think('11.8.3','A diesel has no spark~plug. What lights the fuel?',
    'The piston squeezes the air to 1/18 of its volume in a fraction of a second. Then the fuel is sprayed in.|- a small flame in the cylinder|- the hot walls|- the air itself',
    'The air itself. It is squeezed so fast that no heat can get out. It becomes more than 500 °C hot, and the fuel burns at once.',
    f=>{ diesel(f,270,190,240,460,.72,AIR); f.gas(156,198,228,318,14,11,{seed:3,T:6}); diesel(f,786,190,240,460,.04,'#F08A2C'); for (const d of [-34,-12,12,34]) f.line(786,192,786+d*2.4,206,{s:'#FFC907',w:5}); f.v(440,470,0,-170,'K',null,{w:13}); f.t(270,108,'air, 27 °C',{s:34,b:true}); f.t(786,108,'air, ? °C',{s:34,b:true}); f.t(270,854,'before',{s:32}); f.t(786,854,'squeezed 18 times',{s:32}); }),

  split('11.8.3','No heat gets through',
    'Wrap the cylinder well, or be very quick. Then no heat comes in and none goes out.|The gas pays for its work with its own internal energy. It cools as it expands, and its curve falls more steeply than an isotherm.',
    {eq:'\\F p\\,\\L V^{\\,\\gamma}=\\text{constant}',es:60,un:'γ = *C_p*/*C_V*, for air 1.4. In the same way *T*{L:*V*}^{γ−1} stays constant.'},
    f=>{ const a=pv(f,130,110,800,620,[0,46],[0,4.1]), P=2, V0=17, i=v=>P*V0/v, d=v=>P*(V0/v)**1.4; a.fn(i,{from:8.8,to:43,c:'g3',w:7}); a.fn(d,{from:10.3,to:43,w:10}); dirv(f,a,[25,d(25)],[26.4,d(26.4)],19); dirv(f,a,[13,d(13)],[12.4,d(12.4)],19); a.dot(V0,P,{r:14}); a.t(V0,P,'start',{s:32,b:true,a:'s',dx:28,dy:-18}); a.t(26.5,i(26.5),'isotherm: *T* stays',{s:30,a:'s',dy:-36}); a.t(25.5,d(25.5),'adiabat: the gas cools',{s:32,b:true,a:'e',dx:-24,dy:66}); f.t(a.X(14.6),150,'squeezed: it gets hot',{s:32,b:true,a:'s'}); f.t(528,856,'both roads begin in the same state',{s:30,b:true}); }),

  steps('11.8.3','Work without heat',[['\\E W=\\int_{'+V1+'}^{'+V2+'}\\F p\\,\\L{\\dd V}=k\\int_{'+V1+'}^{'+V2+'}\\frac{\\L{\\dd V}}{\\L V^{\\,\\gamma}}','{F:*p*} = *k*/{L:*V*}^{γ}. The number *k* is {F:*p*_1}{L:*V*_1}^{γ}, and also {F:*p*_2}{L:*V*_2}^{γ}.'],['\\E W=\\frac{'+p1+V1+'-'+p2+V2+'}{\\gamma-1}','Put in both ends.','res'],['\\E W=\\frac{\\mu R\\,(T_1-T_2)}{\\gamma-1}','With {F:*p*}{L:*V*} = *μRT*.','res'],['\\E W>0\\;\\Rightarrow\\;T_2<T_1','The gas works, so it gets colder.']],{ew:640,es:44},
    f=>{ const a=pv(f,100,170,430,430,[0,10],[0,10],{xt:[[2.2,'{L:*V*_1}'],[8,'{L:*V*_2}']],xld:84}),g=v=>8.6*(2.2/v)**1.4; a.area(g,{from:2.2,to:8,c:'E',o:.28}); a.fn(g,{from:2.05,to:9.6,w:9}); a.dot(2.2,g(2.2)); a.dot(8,g(8)); a.t(2.2,g(2.2),'*T*_1, hot',{s:32,b:true,a:'s',dx:24}); a.t(8,g(8),'*T*_2, cold',{s:32,b:true,dy:-44}); a.t(4.1,1.5,'{E:*W*}',{s:46,b:true}); }),

  ex('11.8.3','How hot does the diesel air get?','Air at 300 K is squeezed to 1/18 of its volume, so fast that no heat gets out. For air γ = 1.4.|How hot does it get? How much does the pressure grow?',
    [['T_2=T_1\\Big(\\frac{'+V1+'}{'+V2+'}\\Big)^{\\gamma-1}=300\\times 18^{0.4}','*T*{L:*V*}^{γ−1} stays constant.'],['T_2=300\\times 3.18=954\\u K=681\\deg\\text{C}',''],['\\frac{'+p2+'}{'+p1+'}=18^{1.4}=57','{F:*p*}{L:*V*}^{γ} stays constant.']],
    'About 680 °C, at 57 times the pressure',{num:[[18**.4,3.18,.002],[300*3.18,954],[954-273,681],[18**1.4,57,.006]],chk:'More than hot enough: diesel starts to burn by itself at roughly 250 °C.',es:40,fh:450},
    f=>{ diesel(f,170,110,150,270,.72,AIR); f.gas(101,116,138,184,11,8,{seed:4,T:6}); diesel(f,510,110,150,270,.04,'#F08A2C'); f.v(292,290,0,-130,'K',null,{w:11}); f.t(304,70,'300 K',{s:30,b:true}); f.t(672,120,'*T*_2 = ?',{s:32,b:true}); f.t(694,190,'{L:*V*_2} = {L:*V*_1}/18',{s:28,b:true}); }),

  cards('11.8.4','One thing held fixed',[
    {h:'Volume fixed: isochoric',eq:dQ+'='+dU+'=\\mu\\,C_V\\,'+dT,x:'The piston is locked. No work is done, so all the heat goes into the gas.',
      fig:f=>{ f.cyl(190,270,190,220,.62,{rod:1}); f.gas(102,140,176,124,12,9,{seed:5,T:3.4}); for (const s of [-1,1]) f.poly([[190+s*89,108],[190+s*89,70],[190+s*48,108]],{f:RED}); f.flame(190,352,.68); const a=pv(f,460,80,270,210,[0,10],[0,10],{xl:'*V*',yl:'*p*',xld:36}); a.pts([[5,2.5],[5,8]],{w:9}); dirv(f,a,[5,2.5],[5,5.9],17); a.dot(5,2.5); a.dot(5,8); }},
    {h:'Pressure fixed: isobaric',eq:'\\E W=\\F p\\,('+V2+'-'+V1+')=\\mu R\\,(T_2-T_1)',x:'The piston carries a steady load. Part of the heat warms the gas, part of it lifts the load.',
      fig:f=>{ f.cyl(190,270,190,220,.62,{rod:1}); f.gas(102,140,176,124,12,9,{seed:8,T:3.4}); f.block(130,66,120,44,''); f.v(326,190,0,-90,'K',null,{w:11}); f.flame(190,352,.68); const a=pv(f,460,80,270,210,[0,10],[0,10],{xl:'*V*',yl:'*p*',xld:36}); a.area(()=>6,{from:2,to:8,c:'E',o:.28}); a.pts([[2,6],[8,6]],{w:9}); dirv(f,a,[2,6],[5.7,6],17); a.dot(2,6); a.dot(8,6); a.t(5,3,'{E:*W*}',{s:40,b:true}); }}],
    {h:364,topic:'Isochoric and isobaric processes',also:['11.8.5'],es:44}),

  ex('11.8.5','Nitrogen under a free piston','3.0 moles of nitrogen are heated from 300 K to 340 K at constant pressure. *C_p*~=~29.1 J mol^-1 K^-1.|How much heat goes in? How much of it becomes work?',
    [['\\E Q=\\mu C_p\\,'+dT+'=(3.0)(29.1)(40)=\\E{3490\\u J}','Pressure fixed, so *C_p*.'],['\\E W=\\mu R\\,'+dT+'=(3.0)(8.31)(40)=\\E{997\\u J}','From {F:*p*}{L:Δ*V*} = *μR*Δ*T*.'],[dU+'=3490-997\\approx\\E{2490\\u J}','']],
    '3.5 kJ goes in, 1.0 kJ of it becomes work.',{num:[[3*29.1*40,3490,.001],[3*8.31*40,997,.001],[3490-997,2490,.002],[8.31/29.1,2/7,.002]],chk:'Two parts of seven do work, five stay in the gas. It is always so for nitrogen and oxygen.',es:40,fh:440},
    f=>{ f.cyl(250,330,230,290,.66,{rod:1}); f.gas(142,146,216,178,14,10,{seed:6,T:3.6}); f.block(170,66,160,48,''); f.flame(250,432,.85); f.v(420,200,0,-110,'K',null,{w:12}); const k=.085; f.rect(520,70,110,2490*k,{f:'E'}); f.rect(520,70+2490*k+4,110,1000*k,{f:'E',o:.45}); f.t(646,70+1245*k,'warms',{s:28,b:true,a:'s'}); f.t(646,76+2990*k,'work',{s:28,b:true,a:'s'}); f.t(575,412,'3490 J',{s:28,b:true}); }),

  split('11.8.6','Round trip',
    'After a **cyclic process** the gas is back in its first state. Its internal energy has not changed. So the net heat that went in came out as work.|The net work is the area inside the loop. Clockwise the gas does work. Anticlockwise you work on the gas.',
    {eq:dU+'=0\\;\\Rightarrow\\;\\E Q=\\E W',es:54,un:'Engines must work in cycles. One push is no use if the piston never comes back.'},
    f=>{ const a=pv(f,130,110,800,640,[0,10],[0,10]), P=Array.from({length:61},(_,i)=>{ const t=i*6; return [5+3.1*C(t)-.5*S(t),5.2+2.5*S(t)-1.1*C(t)]; }), X=P.map(([u,v])=>[a.X(u),a.Y(v)]); f.poly(X,{f:'E',o:.26}); f.curve(X,{s:'K',w:10}); const q=(t)=>{ const g=s=>[5+3.1*C(s)-.5*S(s),5.2+2.5*S(s)-1.1*C(s)]; dirv(f,a,g(t+4),g(t),21); }; q(70); q(250); f.move('M'+[...X].reverse().map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'),8,()=>f.circ(0,0,17,{f:'Y',s:'K',w:5})); a.t(5,5.2,'net work {E:*W*}',{s:44,b:true}); a.t(3.3,8.9,'expanding: a lot of work out',{s:30}); a.t(6.2,1.2,'coming back: less work in',{s:30}); }),

  ex('11.8.6','One lap, one portion of work','An engine’s gas runs round a rectangle on the graph: between 1.0 and 3.0 × 10^5 Pa and between 2.0 and 5.0 L.|How much work does it do in each lap? At 10 laps a second, what is its power?',
    [['\\E W=(3.0-1.0)\\times 10^5\\times(5.0-2.0)\\times 10^{-3}','The area inside the loop. 1 L is 10^-3 m^3.'],['\\E W=\\E{600\\u J}',''],['\\E P=600\\times 10=\\E{6.0\\u{kW}}','Ten portions every second.']],
    '600 J in each lap, 6.0 kW',{num:[[2e5*3e-3,600],[600*10,6000]],chk:'Anticlockwise the sign would flip: then you would have to drive the machine.',fh:420},
    f=>{ const a=pv(f,150,60,500,260,[0,6.4],[0,3.9],{xt:[2,5],yt:[1,3],xl:'*V* in L',yl:'*p* in 10^5 Pa'}); f.poly([[2,1],[2,3],[5,3],[5,1]].map(([u,v])=>[a.X(u),a.Y(v)]),{f:'E',o:.28}); a.pts([[2,1],[2,3],[5,3],[5,1],[2,1]],{w:8}); dirv(f,a,[2,3],[3.7,3],15); dirv(f,a,[5,3],[5,1.9],15); dirv(f,a,[5,1],[3.3,1],15); dirv(f,a,[2,1],[2,2.15],15); a.t(3.5,2,'{E:*W*}',{s:42,b:true}); }),

  split('11.9','It needs hot and cold',
    'The gas in an engine, its **working substance**, takes heat {E:*Q*_1} from a **hot reservoir**. Part of it becomes work {E:*W*}. The rest, {E:*Q*_2}, goes to a **cold reservoir**. Then the cycle starts again.|The **efficiency** η is the share that becomes work.',
    {extra:true,topic:'Heat engines',eq:'\\eta=\\frac{\\E W}{\\E{Q_1}}=1-\\frac{\\E{Q_2}}{\\E{Q_1}}',es:54,un:'Here 35 of 100 joules become work, so η = 35%. The widths are drawn to scale.'},
    f=>{ bath(f,228,40,600,120,true,'hot: fire or steam, *T*_1'); flow(f,528,160,528,404,200); flow(f,528,520,528,786,130); f.circ(528,470,116,{f:'P',s:'g4',w:10}); f.t(528,470,'engine',{s:38,b:true}); flow(f,646,470,930,470,70); bath(f,228,790,600,120,false,'cold: air or river, *T*_2'); f.t(404,270,'{E:*Q*_1} = 100 J',{s:36,b:true,a:'e'}); f.t(430,660,'{E:*Q*_2} = 65 J',{s:36,b:true,a:'e'}); f.t(800,400,'{E:*W*} = 35 J',{s:36,b:true}); }),

  split('11.9','A fridge moves heat uphill',
    'A fridge is an engine run backwards. It takes heat {E:*Q*_2} out of the cold food and brings it into the warm kitchen. That costs work {E:*W*} from the socket.|A **heat pump** is the same machine, used to warm a house.',
    {extra:true,topic:'Refrigerators and heat pumps',eq:'\\alpha=\\frac{\\E{Q_2}}{\\E W}',es:56,un:'α is the **coefficient of performance**. It may be larger than 1: the work only moves the heat.'},
    f=>{ fridge(f,360,880,1.28); flow(f,282,704,592,704,50); f.t(232,704,'{E:*Q*_2}',{s:44,b:true}); flow(f,668,420,980,420,74); f.t(800,340,'{E:*Q*_1}',{s:44,b:true}); flow(f,980,806,668,806,24); f.t(850,752,'{E:*W*}',{s:44,b:true}); f.t(850,590,'{E:*Q*_1} = {E:*Q*_2} + {E:*W*}',{s:36,b:true}); f.t(820,210,'warm back:<br>heat for the kitchen',{s:30,b:true}); f.t(360,48,'cold inside',{s:30,b:true}); }),

  think('11.9','Does an open fridge cool a hot kitchen?',
    'The door is wide open, the fridge runs, and the windows are shut.|- yes, cold air streams out|- no, the kitchen gets warmer|- nothing changes',
    'It gets warmer! The back of the fridge gives off all the heat it takes from the room, and the electric work on top.',
    f=>{ f.ground(850); fridge(f,700,848,1.08,true); f.person(190,848,330); f.thermo(110,330,210,.78,{w:30}); f.t(210,160,'35 °C',{s:36,b:true}); for (const y of [420,500,580]) f.v(346,y,-60,0,W3,null,{w:12}); for (const y of [360,470,580]) f.v(950,y,70,0,'E',null,{w:14}); f.t(984,300,'?',{s:60,b:true,c:'E'}); }),

  law('11.9','Second law of thermodynamics','Heat never flows from cold to hot by itself. And no~engine turns heat completely into work.',
    {eq:'\\eta<1',size:58,es:84,note:'The first law counts the energy. The second law tells in which direction things go.',
    fig:f=>{ f.rect(120,110,460,180,{f:'g1',s:'K',w:6,r:16}); f.t(350,200,'hot',{s:54,b:true}); f.rect(120,660,460,180,{f:'g1',s:'K',w:6,r:16}); f.t(350,750,'cold',{s:54,b:true}); flow(f,240,312,240,640,74); flow(f,460,640,460,312,74,'g2'); f.line(390,406,530,546,{s:'Y',w:20}); f.line(530,406,390,546,{s:'Y',w:20}); f.t(108,476,'by itself',{s:32,b:true}); f.t(610,476,'never',{s:32,b:true,c:'Y'}); }}),

  cards('11.9','The two classic statements',[
    {h:'Kelvin and Planck',x:'No engine working in cycles can take heat from one body and turn all of it into work.',
      fig:f=>{ bath(f,36,112,190,170,true,'hot, *T*_1',{s:30}); flow(f,230,197,352,197,76); f.circ(436,197,82,{f:'P',s:'g4',w:9}); flow(f,520,197,690,197,76); f.t(290,112,'{E:*Q*}',{s:42,b:true}); f.t(600,112,'{E:*W*} = {E:*Q*}',{s:38,b:true}); f.t(436,340,'nothing for the cold side',{s:28}); cross(f,436,197,58); }},
    {h:'Clausius',x:'No process has as its only result that heat goes from a colder body to a hotter one.',
      fig:f=>{ bath(f,36,112,190,170,false,'cold, *T*_2',{s:30}); flow(f,230,197,322,197,76); f.circ(408,197,82,{f:'P',s:'g4',w:9}); flow(f,494,197,586,197,76); bath(f,590,112,190,170,true,'hot, *T*_1',{s:30}); f.t(408,340,'no work from outside',{s:28}); cross(f,408,197,58); }}],
    {h:372,after:'If one of the two ever failed, the other would fail as well. They say the same thing.'}),

  split('11.10','Run the film backwards',
    'Film a drop of ink as it spreads in water. Then run the film backwards. Everybody laughs, because that never happens: the process is **irreversible**.|A **reversible** process can go back without leaving a trace anywhere. It must be quasi-static and free of friction.',
    {un:'Every real process is a little irreversible. Friction and flowing heat see to that. The reversible one is an ideal.'},
    f=>{ const strip=(y,o)=>{ f.rect(28,y,1000,300,{f:'#22252C',r:10}); for (let i=0;i<20;i++) for (const q of [14,262]) f.rect(44+i*49.4,y+q,26,24,{f:'P',r:5}); o.forEach((s,i)=>{ f.rect(44+i*244,y+50,236,200,{f:'P'}); ink(f,162+i*244,y+226,s); }); }; strip(40,[0,1,2,3]); f.v(330,384,396,0,'K','forwards: you see it every day',{at:'m',side:-1,s:32,w:11}); strip(492,[3,2,1,0]); f.v(330,836,396,0,'K','backwards: nobody has ever seen it',{at:'m',side:-1,s:32,w:11}); }),

  think('11.11','A perfect engine: how much of the heat can it use?',
    'No friction, no leaks, the best insulation in the world.|- all of it|- exactly half of it|- that depends on the two temperatures',
    'It depends on the two temperatures, and on nothing else. Sadi Carnot found the limit in 1824. He was 28 years old.',
    f=>{ f.rect(0,700,1056,16,{f:'g4'}); for (let i=0;i<14;i++) f.rect(i*80+6,716,44,20,{f:'g3'}); for (const [x,y,r] of [[944,210,34],[900,168,44],[944,112,50],[860,92,46]]) f.osc(6,3,6,()=>f.circ(x,y,r,{f:'g2'}),r); loco(f,1030,700,.98,'#F9E3AE'); f.tag(528,842,'best possible efficiency: ? %',{s:38}); }),

  wide('11.11','Four moves of a perfect engine','Carnot’s gas goes round in four slow moves. All of them are reversible: two in touch with a **reservoir** of steady temperature, two inside a coat of wool.',{topic:'The Carnot cycle'},
    f=>{ [[.2,.42,'hot','expands','takes in {E:*Q*_1}'],[.42,.86,'','expands','cools to *T*_2'],[.86,.46,'cold','is squeezed','gives off {E:*Q*_2}'],[.46,.2,'','is squeezed','heats up to *T*_1']].forEach(([a,b,k,t1,t2],i)=>{ const x=336+i*416,w=150,h=270,yb=404; if (!k) coat(f,x,yb,w,h*.94); f.cyl(x,yb,w,h,b,{rod:34}); f.gas(x-w/2+6,yb-h*b+4,w-12,h*b-10,9,8,{seed:4+i*3,v:k==='hot'?180:k==='cold'?105:145}); f.line(x-w/2+10,yb-h*a-12,x+w/2-10,yb-h*a-12,{s:'g3',w:5,d:true}); f.v(x+w/2+56,yb-h*a-12,0,-(b-a)*h,'K',null,{w:11}); if (k) { bath(f,x-110,yb+8,220,56,k==='hot',''); f.t(x-52,yb+36,k==='hot'?'*T*_1':'*T*_2',{s:30,b:true}); if (k==='hot') f.v(x+34,yb+52,0,-88,'E',null,{w:18}); else f.v(x+34,yb-34,0,88,'E',null,{w:18}); } f.t(x-150,40,String(i+1),{s:44,b:true}); f.t(x,520,(k?'isothermal: it ':'adiabatic: it ')+t1,{s:30,b:true}); f.t(x,564,t2,{s:30}); }); }),

  split('11.11','Carnot’s loop',
    'Two isotherms and two adiabats close the loop. Every step is reversible, so no other engine between the same two temperatures can beat it.|The limit does not depend on the gas, the builder or the fuel. Only the two temperatures count.',
    {eq:'\\eta=1-\\frac{T_2}{T_1}',es:60,un:'**Carnot’s theorem**. Always in kelvin. *T*_1 is the hot side, *T*_2 the cold side.'},
    f=>{ const a=pv(f,110,100,850,650,[0,70],[0,5.5]); carnot(f,a); a.t(vA,iso(T1)(vA),'1',{s:34,b:true,dx:-30,dy:-10}); a.t(vB,iso(T1)(vB),'2',{s:34,b:true,dx:30,dy:-16}); a.t(vC,iso(T2)(vC),'3',{s:34,b:true,dx:20,dy:-32}); a.t(vD,iso(T2)(vD),'4',{s:34,b:true,dx:-26,dy:26}); a.t(17,iso(T1)(17),'hot isotherm *T*_1, {E:*Q*_1} goes in',{s:30,b:true,a:'s',dx:28,dy:-36}); a.t(46,iso(T2)(46),'cold isotherm *T*_2',{s:30,b:true,dy:36,dx:10}); a.t(37,adi(vB,T1)(37),'adiabat',{s:30,a:'s',dx:22,dy:-22}); a.t(15.2,adi(vA,T1)(15.2),'adiabat',{s:30,a:'e',dx:-26,dy:10}); a.t(23.5,1.55,'{E:*W*}',{s:50,b:true}); f.t(528,872,'calculated for one mole, 600 K and 300 K',{s:28}); }),

  steps('11.11','Where the limit comes from',[['\\E{Q_1}=\\mu RT_1\\ln\\frac{'+V2+'}{'+V1+'},\\quad\\E{Q_2}=\\mu RT_2\\ln\\frac{\\L{V_3}}{\\L{V_4}}','The two isotherms. On the adiabats no heat flows.'],['T_1'+V2+'^{\\gamma-1}=T_2\\L{V_3}^{\\gamma-1},\\quad T_1'+V1+'^{\\gamma-1}=T_2\\L{V_4}^{\\gamma-1}','The two adiabats.'],['\\frac{'+V2+'}{'+V1+'}=\\frac{\\L{V_3}}{\\L{V_4}}','Divide one by the other. So both logarithms are equal.'],['\\frac{\\E{Q_2}}{\\E{Q_1}}=\\frac{T_2}{T_1}','Everything else cancels.','res'],['\\eta=1-\\frac{\\E{Q_2}}{\\E{Q_1}}=1-\\frac{T_2}{T_1}','Carnot’s limit.','res']],{ew:700,es:36},
    f=>{ const a=pv(f,70,190,470,430,[0,70],[0,5.5],{xt:[[vA,'{L:*V*_1}'],[vB-1.5,'{L:*V*_2}'],[vD+2.5,'{L:*V*_4}'],[vC,'{L:*V*_3}']],xld:84}); [[vA,T1],[vB,T1],[vC,T2],[vD,T2]].forEach(([v,T])=>a.seg(v,0,v,K0*T/v)); carnot(f,a,{w:6,hd:12}); a.t(15,iso(T1)(15),'{E:*Q*_1}',{s:38,b:true,a:'s',dx:18,dy:-26}); a.t(46,iso(T2)(46),'{E:*Q*_2}',{s:38,b:true,dy:-40,dx:16}); f.t(310,800,'the same loop,<br>with its four volumes',{s:30,b:true}); }),

  wide('11.11','How close do real engines get?','The pale bar is Carnot’s limit, the full bar a typical real engine. Hotter steam is the way to a better engine.',{topic:'The limit and the real thing'},
    f=>{ [['steam locomotive','steam at 200 °C',.366,.08],['coal power plant','steam at 540 °C',.631,.38],['gas and steam plant','flame at 1500 °C',.831,.60],['ocean heat plant','warm sea water, 25 °C',.067,.03]].forEach(([n,s,l,r],i)=>{ const y=72+i*116; f.t(560,y-16,n,{s:34,b:true,a:'e'}); f.t(560,y+24,s,{s:28,a:'e'}); f.rect(600,y-34,l*1000,68,{f:'E',o:.3}); f.rect(600,y-34,r*1000,68,{f:'E'}); f.t(600+l*1000+20,y,`${Math.round(r*100)}%, limit ${Math.round(l*100)}%`,{s:34,b:true,a:'s'}); }); f.line(600,20,600,478,{s:'K',w:4}); f.t(960,548,'cold side 27 °C, for the ocean plant 5 °C. Rounded, typical values.',{s:28}); }),

  ex('11.11','The best a steam engine can do','Steam at 200 °C drives an engine. The air outside is at 27 °C. In each cycle the engine takes in 5.0 kJ of heat.|What is its highest possible efficiency? How much work is that, and how much waste heat?',
    [['T_1=473\\u K\\qquad T_2=300\\u K','Kelvin first!'],['\\eta=1-\\frac{300}{473}=0.366','Carnot’s limit.'],['\\E W=0.366\\times 5.0=\\E{1.8\\u{kJ}}\\qquad\\E{Q_2}=\\E{3.2\\u{kJ}}','The rest has to go to the cold side.']],
    '36.6%. At best 1.8 kJ of work, 3.2 kJ of waste heat',{num:[[1-300/473,.366,.002],[.366*5,1.8,.02],[5-1.83,3.2,.01]],chk:'Real steam locomotives reached about 8%. Most of the coal warmed the sky.',es:40,fh:400},
    f=>{ bath(f,30,90,170,180,true,'473 K',{s:32}); flow(f,204,180,330,180,120); f.circ(400,180,82,{f:'P',s:'g4',w:9}); f.t(400,180,'engine',{s:28,b:true}); flow(f,478,180,596,180,76); bath(f,600,90,170,180,false,'300 K',{s:32}); flow(f,400,262,400,366,44); f.t(262,76,'{E:5.0 kJ}',{s:30,b:true}); f.t(540,92,'{E:*Q*_2}',{s:34,b:true}); f.t(470,330,'{E:*W*}',{s:34,b:true}); }),

  ex('11.11','The price of a cold fridge','In the fridge it is 4 °C, in the kitchen 35 °C. 1000 J of heat leak in through the door.|What is the least work that brings them out again?',
    [['\\alpha=\\frac{\\E{Q_2}}{\\E W}=\\frac{T_2}{T_1-T_2}','The best fridge is a Carnot engine run backwards.'],['\\alpha=\\frac{277}{308-277}=8.9',''],['\\E W=\\frac{1000}{8.9}=\\E{112\\u J}','']],
    'At least 112 J',{extra:true,topic:'Refrigerators',num:[[277/31,8.9,.005],[1000/8.9,112,.005]],chk:'Real fridges need three to four times as much. A cooler corner for the fridge saves money.',es:42,fh:470},
    f=>{ f.ground(440); fridge(f,330,438,.62); f.t(130,210,'35 °C',{s:34,b:true}); f.tag(318,378,'4 °C',{s:30}); flow(f,484,240,690,240,50); f.t(590,186,'{E:*Q*_1}',{s:36,b:true}); flow(f,690,404,488,404,26); f.t(600,362,'{E:*W*} = ?',{s:32,b:true}); }),

  recall('11.8',[['A gas takes in 300 J of heat and does 100 J of work. What is Δ*U*?','+200 J.'],['What is the area under a line on the *p*–*V* graph?','The work done by the gas.'],['In which process does an ideal gas keep its internal energy?','In an isothermal one.'],['Which curve is steeper, the isotherm or the adiabat?','The adiabat, because the gas cools as it expands.'],['Warm air rises. So why is it cold on a mountain?','Rising air expands and does work. It pays with its internal energy.']]),
  recall('11.11',[['Why can a thermometer compare two bodies that never touch?','Zeroth law: in equilibrium all three have the same temperature.'],['What is *C_p* − *C_V* for an ideal gas?','*R* = 8.31 J mol^-1 K^-1.'],['How much net work does a gas do in one cycle?','As much as the area inside the loop.'],['What two things make a process reversible?','It is quasi-static and free of friction.'],['An engine runs between 600 K and 300 K. What is its limit?','50%.']],'Five more, mixed up'),
  traps([['No heat goes in, so the temperature stays.','In an adiabatic expansion the gas does work and cools.'],['The area under the curve is the heat.','It is the work. The heat is {E:Δ*U* + Δ*W*}.'],['{E:Δ*W*} is positive when you squeeze a gas.','In physics it is the work done by the gas, so it is negative.'],['One day an engine will reach 100%.','Not even in theory. The limit is 1 − *T*_2/*T*_1.'],['Between 227 °C and 27 °C: η = 1 − 27/227 = 88%.','Use kelvin: 1 − 300/500 = 40%.']]),
  sheet('Thermodynamics on one page',[['First law',dQ+'='+dU+'+'+dW],['Work of a gas',dW+'=\\F p\\,\\L{\\Delta V}'],['Equation of state','\\F p\\,\\L V=\\mu RT'],['Molar heat capacity, solid','C=3R'],['Molar heat capacities, gas','C_p-C_V=R'],['Isothermal','\\E W=\\mu RT\\ln\\frac{'+V2+'}{'+V1+'}'],['Adiabatic','\\F p\\,\\L V^{\\,\\gamma}=\\text{const},\\;\\;T\\,\\L V^{\\,\\gamma-1}=\\text{const}',30],['Adiabatic work','\\E W=\\frac{\\mu R\\,(T_1-T_2)}{\\gamma-1}'],['One full cycle',dU+'=0,\\;\\;\\E Q=\\E W'],['Any heat engine','\\eta=\\frac{\\E W}{\\E{Q_1}}=1-\\frac{\\E{Q_2}}{\\E{Q_1}}'],['Carnot engine','\\eta=1-\\frac{T_2}{T_1}'],['Best fridge','\\alpha=\\frac{\\E{Q_2}}{\\E W}=\\frac{T_2}{T_1-T_2}']],{es:36}),
  end('Kinetic Theory'),
  ]};
