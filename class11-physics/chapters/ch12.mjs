import {cover,map,think,split,wide,steps,law,table,cards,ex,recall,traps,sheet,end} from '../build/kit.mjs';
import {rng} from '../build/fig.mjs';
const Q=Math.PI/180, C=d=>Math.cos(d*Q), S=d=>Math.sin(d*Q);
const AIR='#E6ECEF', RED='#D4503C', W='#BBD5E2', W2='#86B0C6', HE='#E8B04B', CO='#7C93A6';
const kT='k_BT', v2='\\V{\\overline{v^2}}', KE='\\E{\\half m\\overline{v^2}}', vr='\\V{v_{\\text{rms}}}', pV='\\F p\\,\\L V';
// toy balloon, centre at (x,y)
const balloon=(f,x,y,r,c)=>{ f.poly([[x-r*.11,y+r*1.28],[x+r*.11,y+r*1.28],[x,y+r*1.1]],{f:c}); f.ell(x,y,r,r*1.17,{f:c}); f.path(`M${x-r*.66} ${y-r*.25}Q${x-r*.58} ${y-r*.76} ${x-r*.2} ${y-r*.92}`,{s:'#FFFFFF',w:r*.09,o:.55}); };
// one cup holds one share of energy; left edge x, foot y
const cup=(f,x,y,w,h,k='full',line='g4')=>{ const q=.13, L=t=>x+w*q*(1-t), R=t=>x+w-w*q*(1-t), a=.76; if (k!=='empty') f.poly([[L(0),y],[R(0),y],[R(a),y-h*a],[L(a),y-h*a]],{f:'E',o:k==='pale'?.35:1}); f.path(`M${L(1)} ${y-h}L${L(0)} ${y}H${R(0)}L${R(1)} ${y-h}`,{s:line,w:Math.max(4,w*.06),d:k==='empty'}); };
const cups=(f,x,y,kinds,w,h,gap,line)=>kinds.forEach((k,i)=>cup(f,x+i*(w+gap),y,w,h,k,line));
const full=n=>Array(n).fill('full');
// balls with velocity arrows, standing still
const swarm=(f,x,y,w,h,n,r,len,seed,c='g4',{aw,max=len}={})=>{ const R=rng(seed), m=Math.ceil(Math.sqrt(n*w/h)), q=Math.ceil(n/m), P=[], G=[];
  for (let i=0;i<n;i++) P.push([x+w*((i%m)+.5+.4*(R()-.5))/m, y+h*(Math.floor(i/m)+.5+.4*(R()-.5))/q]);
  P.forEach(([u,v],i)=>{ let best=-1e9, A=0; for (let k=0;k<90&&best<16;k++) { const a=R()*360, T=[.25,.5,.75,1].map(t=>[u+t*max*C(a),v+t*max*S(a)]), e=T[3]; let d=Math.min(e[0]-x,x+w-e[0],e[1]-y,y+h-e[1])*2; for (const t of T) { P.forEach((p,j)=>{ if (j!==i) d=Math.min(d,Math.hypot(p[0]-t[0],p[1]-t[1])-r); }); for (const g of G) d=Math.min(d,Math.hypot(g[0]-t[0],g[1]-t[1])); } if (d>best) { best=d; A=a; } } for (const t of [.25,.5,.75,1]) G.push([u+t*max*C(A),v+t*max*S(A)]); P[i].push(A); });
  for (const [u,v,a] of P) f.v(u,v,len*C(a),len*S(a),'V',null,{w:aw||Math.max(5,len*.1)}); for (const [u,v] of P) f.circ(u,v,r,{f:c}); };
const box=(f,x,y,w,h)=>f.rect(x,y,w,h,{f:AIR,s:'g4',w:9,r:8});
// molecules
const dumb=(f,x,y,L,r,a=0,c='g4')=>f.at(x,y,()=>{ f.line(-L/2,0,L/2,0,{s:'g3',w:r*.4}); f.circ(-L/2,0,r,{f:c}); f.circ(L/2,0,r,{f:c}); },a);
const water=(f,x,y,k=1,a=0)=>f.at(x,y,()=>{ for (const s of [-1,1]) { f.line(0,0,s*62*S(52),62*C(52),{s:'g3',w:14}); f.circ(s*66*S(52),66*C(52),26,{f:'g3'}); } f.circ(0,0,40,{f:'g5'}); },a,k);
// turning about an axis that points up after rotation by deg
const curl=(f,x,y,r,deg=0,w=8,c='V')=>f.at(x,y,()=>f.arc(0,0,r,130,410,c,{ky:.36,w}),deg);
const zig=p=>'M'+p.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
const rel=p=>zig(p.map(([x,y])=>[x-p[0][0],y-p[0][1]]));
// share of nitrogen molecules at speed v (per km/s)
const mx=T=>v=>{ const s=Math.sqrt(2*8.314*T/.028014), x=v/s; return 2256.8/s*x*x*Math.exp(-x*x); };
// pV/T of one mole of carbon dioxide (van der Waals), pressure in bar
const co2=T=>{ const p=[]; for (let V=.06;V>6e-5;V*=.97) { const q=8.314*T/(V-4.267e-5)-.364/V/V; if (q>2e7) break; p.push([q/1e5,q*V/T]); } return p; };
// heat capacity of hydrogen in units of R, calculated from its energy levels
const h2c=T=>{ const th=87.6, c=j0=>{ let z=0,e=0,e2=0; for (let J=j0;J<40;J+=2) { const E=J*(J+1)*th, w=(2*J+1)*Math.exp(-(E-j0*(j0+1)*th)/T); z+=w; e+=w*E; e2+=w*E*E; } return (e2/z-(e/z)**2)/T/T; }, x=6332/T; return 1.5+.75*c(1)+.25*c(0)+x*x*Math.exp(-x)/(1-Math.exp(-x))**2; };

export default {
  n:12, title:'Kinetic Theory', hi:'अणुगति सिद्धांत', place:'The balloon seller', deep:'#352A6E',
  toc:[['12.1','Introduction'],['12.2','Molecular nature of matter'],['12.3','Behaviour of gases'],['12.4','Kinetic theory of an ideal gas','Ideal gas'],['12.4.1','Pressure of an ideal gas'],['12.4.2','Kinetic interpretation of temperature'],['12.5','Law of equipartition of energy','Equipartition of energy'],['12.6','Specific heat capacity'],['12.6.1','Monatomic gases'],['12.6.2','Diatomic gases'],['12.6.3','Polyatomic gases'],['12.6.4','Specific heat capacity of solids'],['12.7','Mean free path']],
  stops:{'12.1':'billions of tiny hits','12.2':'everything is atoms','12.3':'one law for all','12.4':'a hail of molecules','12.5':'fair shares','12.6':'counting cups','12.7':'from hit to hit'},
  slides:[
  cover(f=>{ f.rect(0,0,1920,1080,{f:'#352A6E'}); [[230,'#43327C'],[400,'#5F3F8A'],[540,'#8A4F8E'],[660,'#BD6784'],[770,'#E58E72']].forEach(([y,c])=>f.rect(0,y,1920,1080-y,{f:c})); const R=rng(4); for (let i=0;i<34;i++) f.circ(1920*R(),300*R(),2+2*R(),{f:'#FFF3C9',o:.85});
    f.line(560,330,420,920,{s:'#1D1644',w:20}); f.line(560,330,700,920,{s:'#1D1644',w:20}); f.spin(560,330,90,()=>{ f.circ(560,330,262,{f:'none',s:'#1D1644',w:12}); f.circ(560,330,214,{f:'none',s:'#1D1644',w:7}); for (let i=0;i<12;i++) { f.line(560,330,560+262*C(i*30),330+262*S(i*30),{s:'#1D1644',w:7}); f.circ(560+262*C(i*30),330+262*S(i*30),30,{f:['#E2574C','#F2B134','#3FA7A3'][i%3]}); f.circ(560+262*C(i*30),330+262*S(i*30),12,{f:'#FFE9A8'}); f.circ(560+262*C(i*30+15),330+262*S(i*30+15),7,{f:'#FFE9A8'}); } }); f.circ(560,330,28,{f:'#1D1644'});
    for (const [x0,x1,y,d] of [[-40,960,150,110],[960,1960,150,90]]) { const P=Array.from({length:25},(_,i)=>{ const t=i/24; return [x0+(x1-x0)*t,y-60+4*d*t*(1-t)]; }); f.curve(P,{s:'#1D1644',w:4}); P.forEach(([x,q],i)=>i%2&&f.circ(x,q+10,9,{f:'#FFE08A'})); }
    for (const [x,w,c] of [[1120,230,'#E2574C'],[1690,290,'#3FA7A3']]) { f.rect(x+14,740,w-28,170,{f:'#2A205A'}); f.rect(x+40,770,w-80,90,{f:'#F6C667'}); const n=6,q=w/n; for (let i=0;i<n;i++) { f.poly([[x+20+i*(w-40)/n,660],[x+20+(i+1)*(w-40)/n,660],[x+(i+1)*q,742],[x+i*q,742]],{f:i%2?'#F7EBD6':c}); f.path(`M${x+i*q} 742A${q/2} 17 0 0 0 ${x+(i+1)*q} 742Z`,{f:i%2?'#F7EBD6':c}); } }
    f.rect(0,890,1920,190,{f:'#1D1644'}); f.rect(0,890,1920,8,{f:'#4A3A86'});
    const B=[[1502,330,'#F2B134'],[1628,360,'#3FA7A3'],[1440,452,'#6BB5E0'],[1560,236,'#E2574C'],[1676,250,'#F4A6C0'],[1428,246,'#8CC152'],[1716,468,'#E2574C'],[1566,470,'#F7EBD6'],[1492,128,'#F4A6C0'],[1622,124,'#F2B134'],[1350,356,'#E2574C'],[1766,350,'#8CC152'],[1648,552,'#6BB5E0'],[1478,562,'#F4A6C0']], hx=1596-26*2.2, hy=1040-158*2.2;
    for (const [x,y] of B) f.path(`M${x} ${y+74}Q${(x+hx)/2+(x-hx)*.2} ${(y+hy)/2+60} ${hx} ${hy}`,{s:'#F7EBD6',w:3,o:.8}); f.osc(6,2,7,()=>{ for (const [x,y,c] of B) balloon(f,x,y,64,c); });
    f.person(1596,1040,330,{pose:'up',c:'#0E0A28'}); f.person(1330,1046,190,{pose:'up',c:'#0E0A28'}); const u=1330+26*190/150, w2=1046-158*190/150; f.path(`M${u} ${w2}Q${u+16} 770 1372 690`,{s:'#F7EBD6',w:3,o:.8}); balloon(f,1372,616,58,'#F2B134'); f.person(1236,1050,300,{c:'#0E0A28'});
    f.rect(230,930,18,150,{f:'#0E0A28'}); f.rect(1080,930,18,150,{f:'#0E0A28'});
  },[110,590,1000,360]),
  map('Seven stops at the evening fair'),
  split('12.1','Billions of tiny hits',
    'What keeps a balloon round? Air is made of tiny balls that race about. All the time they drum on the rubber from inside.|The **kinetic theory** explains gases with nothing but such moving molecules: their pressure, their temperature, their heat.',
    {un:'A balloon of 5 litres holds about 1.2 × 10^23 molecules.'},
    f=>{ const c=[706,400,290]; f.path('M214 482Q180 640 236 790',{s:'g3',w:5}); balloon(f,214,300,142,RED); f.circ(330,330,30,{f:'none',s:'K',w:5}); f.line(336,300,c[0]-170,c[1]-235,{s:'g3',w:4}); f.line(336,360,c[0]-170,c[1]+235,{s:'g3',w:4}); f.circ(...c,{f:'P',s:'K',w:8}); f.path('M800 150Q938 400 800 650',{s:RED,w:30});
      for (const p of [[[838,400],[590,290],[560,490]],[[820,292],[640,200],[690,370]],[[820,508],[640,600],[610,400]],[[510,420],[560,250],[720,310]],[[560,590],[700,480],[720,620]]]) f.move(rel([...p,p[0]]),p[0][0]%7/3+2.6,()=>f.circ(...p[0],15,{f:'g4'}));
      for (const [x,y,a] of [[862,300,-14],[880,400,0],[862,500,14]]) f.v(x,y,84*C(a),84*S(a),'F',null,{w:14}); f.t(706,752,'every hit pushes the rubber a little',{s:32,b:true}); f.t(706,808,'all the hits together: {F:pressure}',{s:32,b:true}); }),

  wide('12.2','From a bold idea to proof','The **atomic hypothesis** is over 2000 years old. Chemistry made it likely. A dancing grain of dust proved it.',{topic:'Molecular nature of matter'},
    f=>{ const X=i=>268+i*277, y=336; f.line(X(0),y,X(5),y,{s:'K',w:8});
      [['ancient times','Kanada, Democritus','matter has<br>smallest parts',x=>{ f.circ(x,136,66,{f:'g2',s:'g4',w:5}); f.line(x,60,x,212,{s:'g1',w:10}); f.line(x-76,136,x+76,136,{s:'g1',w:10}); }],
       ['1662','Boyle','the first gas law:<br>air pushes back',x=>{ f.cyl(x,206,120,140,.5,{rod:30}); f.gas(x-54,140,108,62,7,8,{seed:2,T:4}); }],
       ['1808','Dalton','elements combine<br>in fixed amounts',x=>{ f.circ(x-28,136,42,{f:'g4'}); f.circ(x+40,136,29,{f:'g3'}); }],
       ['1811','Avogadro','equal volumes hold<br>equal numbers',x=>{ for (const s of [-1,1]) { f.rect(x+s*48-40,96,80,80,{f:AIR,s:'g4',w:6}); for (const [a,b] of [[-16,-14],[17,-3],[-8,18]]) f.circ(x+s*48+a,136+b,s>0?11:7,{f:s>0?'g5':'g3'}); } }],
       ['1860','Maxwell','how fast do the<br>molecules fly?',x=>{ f.v(x-40,136,116,0,'V',null,{w:15}); f.circ(x-52,136,25,{f:'g4'}); }],
       ['1908','Perrin','watches grains dance:<br>atoms are real',x=>{ f.path(`M${x-66} 176l38 -52l-8 64l52 -30l-14 -60l44 26l-6 50l30 -74`,{s:'g3',w:6}); f.circ(x+70,100,17,{f:'g5'}); }]
      ].forEach(([a,b,c,d],i)=>{ const x=X(i); d(x); f.t(x,270,a,{s:32,b:true}); f.circ(x,y,16,{f:'Y',s:'K',w:6}); f.t(x,398,b,{s:30,b:true}); f.t(x,470,c,{s:28}); }); }),

  think('12.2','An apple as big as the Earth. How big is an atom now?',
    'Blow up an apple until it is the size of our planet. Every part of it grows by the same factor.|- like a grain of salt|- like a cherry|- like a house',
    'Like a cherry! In the real apple ten million atoms in a row are only about 2 mm long.',
    f=>{ const ap=(x,y,r,c,l)=>{ f.path(`M${x} ${y-r*.8}Q${x+r*.05} ${y-r*1.15} ${x+r*.22} ${y-r*1.34}`,{s:'#6B3A20',w:r*.09}); f.path(`M${x+r*.14} ${y-r*1.08}Q${x+r*.34} ${y-r*1.48} ${x+r*.78} ${y-r*1.36}Q${x+r*.6} ${y-r*1.02} ${x+r*.14} ${y-r*1.08}Z`,{f:l}); }; f.circ(150,760,52,{f:RED}); ap(150,762,52,RED,'#5E8A3A'); f.t(150,860,'8 cm',{s:32,b:true}); f.path('M216 706Q280 640 352 616',{s:'K',w:6,d:true}); f.head(364,612,-18,'K',14); ap(660,490,300,'#8FB8CE','#5E8A3A'); f.earth(660,490,300,{f:'#8FB8CE',land:'#7FA650'}); f.t(660,860,'12 700 km',{s:32,b:true}); f.tag(660,560,'one atom = ?',{s:40}); }),

  cards('12.2','Same balls, three ways to live',[
    {h:'Solid',x:'Every atom has its own place. It only trembles there.',fig:f=>{ const R=rng(8); for (let j=0;j<5;j++) for (let i=0;i<7;i++) { const a=R()*360; f.osc(4*C(a),4*S(a),.9+.5*R(),()=>f.circ(122+i*48,68+j*48,21,{f:'g4'}),R()*6); } }},
    {h:'Liquid',x:'Just as close together, but they slide past each other.',fig:f=>{ const R=rng(3); f.path('M84 60V302H448V60',{s:'g3',w:8}); for (let j=0;j<4;j++) for (let i=0;i<7;i++) { if ((i*3+j*5)%11===4) continue; const a=R()*360; f.osc(9*C(a),7*S(a),2.2+1.4*R(),()=>f.circ(122+i*48+(j%2?9:-9)+5*R(),270-j*47+6*R(),21,{f:'g4'}),R()*6); } }},
    {h:'Gas',x:'About ten times as far apart. They fly straight until they hit something.',fig:f=>{ f.rect(66,34,400,268,{s:'g3',w:8,f:'none'}); f.gas(74,42,384,252,5,21,{seed:5,T:5}); }}],
    {h:372,after:'In solids and liquids the atoms are about 2 × 10^-10 m apart. In a gas they have plenty of room.'}),

  split('12.2','They pull when close',
    'Two molecules that nearly touch **pull** at each other. Squeeze them together and they **push** back hard. A few diameters apart they feel almost nothing.|That is what makes gases so simple: their molecules are nearly always far apart.',
    {un:'The pull holds a drop of water together. The push is why you cannot squeeze a stone.'},
    f=>{ const row=(y,d,l,t)=>{ for (const s of [-1,1]) f.circ(528+s*d/2,y,74,{f:'g2',s:'g4',w:5}); if (l) for (const s of [-1,1]) f.v(528+s*d/2,y,s*l,0,'F',null,{w:16}); for (const s of [-1,1]) f.circ(528+s*d/2,y,9,{f:'K'}); f.t(528,y+116,t,{s:34,b:true}); }; row(120,112,190,'squeezed: they {F:push}'); row(420,176,-76,'a little apart: they {F:pull}'); row(720,640,0,'far apart: nothing'); }),

  split('12.2','Whole numbers gave it away',
    'Two litres of hydrogen and one litre of oxygen make exactly two litres of steam. Gases always react in whole numbers: **Gay-Lussac’s law**.|Avogadro saw the reason: **equal volumes hold equal numbers of molecules**, if temperature and pressure are the same.',
    {un:'Weights tell the same story. Elements combine in fixed amounts, because atoms only come whole: **Dalton’s atomic theory**.'},
    f=>{ const P=[[62,62,20],[150,104,-35],[74,160,60]], b=(x,y,k)=>{ box(f,x,y,214,214); for (const [u,v,a] of P) { if (k==='h') dumb(f,x+u,y+v,30,15,a,'g3'); else if (k==='o') dumb(f,x+u,y+v,44,23,a,'g5'); else water(f,x+u,y+v,.58,a); } }; b(110,70,'h'); b(346,70,'h'); f.t(632,177,'+',{s:72,b:true}); b(704,70,'o'); f.t(335,330,'2 L hydrogen',{s:34,b:true}); f.t(811,330,'1 L oxygen',{s:34,b:true}); f.v(528,388,0,100,'K',null,{w:15}); b(302,530,'w'); b(540,530,'w'); f.t(528,790,'2 L steam',{s:34,b:true}); f.t(528,866,'the same number of molecules in every litre',{s:30}); }),

  split('12.2','A grain that never rests',
    'In 1827 Robert Brown watched tiny grains in water. They danced for ever, although they were not alive.|Water molecules hit each grain from all sides. At any moment one side gets a few more hits, and the grain jerks away.',
    {extra:true,topic:'Brownian motion',un:'Einstein calculated the dance in 1905, Jean Perrin measured it in 1908. After that nobody doubted atoms.'},
    f=>{ f.rect(40,40,976,760,{f:'#DCE9EF',r:20}); f.gas(52,52,952,736,34,10,{seed:12,T:6,c:W2}); const R=rng(21), p=[[230,560]]; for (let i=1;i<34;i++) { const t=i/34*360, a=R()*360, l=40+75*R(), q=p[p.length-1], g=[528-300*C(t)+40*S(3*t),420+150*C(t)*.9-190*S(t)]; p.push([Math.min(900,Math.max(140,q[0]+l*C(a)+(g[0]-q[0])*.55)),Math.min(690,Math.max(130,q[1]+l*S(a)+(g[1]-q[1])*.55))]); } p.push(p[0]); f.path(zig(p),{s:'g3',w:5}); f.move(rel(p),20,()=>f.circ(...p[0],58,{f:'#B98A55',s:'#8A6238',w:6})); f.t(528,862,'one grain under the microscope, and its path',{s:32,b:true}); }),

  think('12.3','Two equal balloons. Which~has more molecules?',
    'One is full of helium, the other of carbon dioxide. Pressure and temperature are the same.|- the helium balloon|- the carbon dioxide balloon|- both the same',
    'Both the same. That is Avogadro’s law. But each carbon dioxide molecule is eleven times as heavy, so that balloon stays on the ground.',
    f=>{ f.ground(856); f.path(`M${268+26*1.8} ${854-158*1.8}Q360 500 300 430`,{s:'g3',w:5}); balloon(f,300,250,140,HE); f.person(268,854,270,{pose:'up'}); balloon(f,780,672,140,CO); f.t(300,250,'helium',{s:36,b:true}); f.t(780,672,'carbon<br>dioxide',{s:36,b:true}); }),

  split('12.3','One law for every gas',
    'Count a gas in molecules or in moles, the law is the same. One **mole** is 6.02 × 10^23 molecules of anything.|At 0 °C and normal pressure one mole of any gas fills 22.4 L, a cube with sides of 28 cm.',
    {eq:[pV+'=Nk_BT',pV+'=\\mu RT'],es:48,un:'Boltzmann’s constant *k*_B is 1.38 × 10^-23 J K^-1, and *R*~=~*N*_A*k*_B~=~8.31 J mol^-1 K^-1.'},
    f=>{ const x=130,y=270,q=380; f.poly([[x,y],[x+130,y-106],[x+q+130,y-106],[x+q,y]],{f:'#D6E0E5',s:'g4',w:6}); f.poly([[x+q,y],[x+q+130,y-106],[x+q+130,y+q-106],[x+q,y+q]],{f:'#C6D3DA',s:'g4',w:6}); f.rect(x,y,q,q,{f:AIR,s:'g4',w:8}); f.gas(x+6,y+6,q-12,q-12,16,10,{seed:7,T:5}); f.dim(x,y+q+34,x+q,y+q+34,'28.2 cm',{side:-1,s:32}); f.t(360,104,'one mole of any gas',{s:34,b:true});
      const bx=842,by=y+q-148; f.circ(bx,by,148,{f:'P',s:'K',w:7}); const pt=(r,a)=>[bx+r*C(a-90),by+r*S(a-90)]; f.poly([0,72,144,216,288].map(a=>pt(46,a)),{f:'K'}); for (const a of [0,72,144,216,288]) { f.line(...pt(46,a),...pt(96,a),{s:'K',w:6}); f.path(zig([pt(96,a),pt(104,a+36),pt(96,a+72)]),{s:'K',w:6}); f.line(...pt(104,a+36),...pt(146,a+36),{s:'K',w:6}); } f.t(bx,y+q+58,'football, 22 cm',{s:32,b:true}); f.t(528,812,'helium 4 g   ·   nitrogen 28 g   ·   oxygen 32 g',{s:32}); f.t(528,864,'always the same cube',{s:32,b:true}); }),

  cards('12.3','Two old laws inside it',[
    {h:'Boyle: the temperature stays',eq:pV+'=\\text{constant}',x:'Half the volume, twice the pressure.',
      fig:f=>{ const a=f.axes({x:90,y:56,w:330,h:210,xr:[0,10],yr:[0,10],xt:[[4,'1'],[8,'2']],yt:[[4,'1'],[8,'2']],xl:'volume *V*',xc:'L',yl:'pressure *p*',yc:'F',grid:false}); a.seg(4,0,4,8); a.seg(0,8,4,8); a.seg(8,0,8,4); a.seg(0,4,8,4); a.fn(v=>32/v,{from:3.5,to:9.8,w:9}); a.dot(4,8); a.dot(8,4); for (const [x,p,s] of [[560,.72,4],[712,.36,8]]) { f.cyl(x,290,116,210,p,{rod:20}); f.gas(x-52,292-210*p,104,210*p-8,8,9,{seed:s,T:3.5}); } }},
    {h:'Charles: the pressure stays',eq:'\\frac{\\L V}{T}=\\text{constant}',x:'Twice the temperature in kelvin, twice the volume.',
      fig:f=>{ const a=f.axes({x:90,y:56,w:330,h:210,xr:[0,700],yr:[0,7.6],xt:[300,600],yt:[[3,'1'],[6,'2']],xl:'*T* in K',yl:'volume *V*',yc:'L',grid:false}); a.seg(300,0,300,3); a.seg(0,3,300,3); a.seg(600,0,600,6); a.seg(0,6,600,6); a.fn(t=>t/100,{from:150,to:690,w:9}); a.seg(0,0,150,1.5,{c:'K',w:6}); a.dot(300,3); a.dot(600,6); for (const [x,p,s,t] of [[560,.36,8,5],[712,.72,4,2.6]]) { f.cyl(x,290,116,210,p,{rod:20}); f.gas(x-52,292-210*p,104,210*p-8,8,9,{seed:s,T:t}); } }}],
    {h:340,after:'Both follow from '+'{F:*p*}{L:*V*} = *Nk*_B*T*. Keep one quantity fixed and watch the other two.'}),

  split('12.3','Nearly ideal',
    'For an ideal gas {F:*p*}{L:*V*}/*μT* is *R*, always. A real gas strays from this when it is squeezed hard or very cold. Then its molecules come close and feel each other.|At low pressure and high temperature every gas behaves like the ideal one.',
    {un:'The air around you is so thin and so warm that the law fits to better than 0.1%.'},
    f=>{ const a=f.axes({x:130,y:110,w:770,h:620,xr:[0,212],yr:[0,10.4],xt:[50,100,150,200],yt:[2,4,6,8,10],xl:'pressure *p* in bar',xc:'F',yl:'{F:*p*}{L:*V*}/*μT* in J mol^-1 K^-1'}); a.seg(0,8.314,212,8.314,{c:'K',w:6}); for (const [T,c,w] of [[600,'g3',8],[450,'g4',8],[350,'K',9]]) { const p=co2(T); a.pts(p,{c,w}); const e=p[p.length-1]; a.t(e[0],e[1],T+' K',{s:30,b:true,a:'s',dx:16}); } f.t(a.X(106),a.Y(8.314)-34,'ideal gas: always 8.31',{s:32,b:true}); f.t(515,864,'carbon dioxide, calculated',{s:30,b:true}); }),

  split('12.3','Each gas pushes alone',
    'Mix two gases that do not react. Each one pushes on the walls as if it had the box to itself. Its share is called its **partial pressure**.',
    {topic:'Dalton’s law of partial pressures',eq:'\\F p=\\F{p_1}+\\F{p_2}+\\dots',es:56,un:'In the air nitrogen gives 78% of the pressure, oxygen 21% and argon 1%.'},
    f=>{ const g=(x,n,o,t,l)=>{ box(f,x,300,270,270); if (n) f.gas(x+6,306,258,258,n,12,{seed:3,T:5,c:'g5'}); if (o) f.gas(x+6,306,258,258,o,17,{seed:9,T:6,c:'g3',mix:true}); f.t(x+135,250,t,{s:32,b:true}); f.t(x+135,620,l,{s:36,b:true}); }; g(46,12,0,'nitrogen alone','{F:0.8 bar}'); f.t(355,435,'+',{s:64,b:true}); g(393,0,3,'oxygen alone','{F:0.2 bar}'); f.t(701,435,'=',{s:64,b:true}); g(740,12,3,'both together','{F:1.0 bar}'); f.t(528,760,'the same box and the same temperature each time',{s:32}); }),

  ex('12.3','How empty is the air?','A room has air at 1.0 × 10^5 Pa and 300 K. A molecule is about 3 × 10^-10 m across.|How many molecules are there in 1 cm^3? How far is it from one to the next?',
    [['n=\\frac{N}{\\L V}=\\frac{\\F p}{k_BT}=\\frac{1.0\\times 10^5}{(1.38\\times 10^{-23})(300)}=2.4\\times 10^{25}\\u{m^{-3}}','The gas law, for 1 m^3.'],['N=2.4\\times 10^{25}\\times 10^{-6}=2.4\\times 10^{19}','1 cm^3 is 10^-6 m^3.'],['\\L a=\\frac{1}{\\sqrt[3]{n}}=\\L{3.5\\times 10^{-9}\\u m}','Each molecule has a little cube with sides {L:*a*} for itself.']],
    '2.4 × 10^19 molecules, about 3.5 × 10^-9 m apart',{num:[[1e5/1.38e-23/300/1e25,2.4,.01],[(1e5/1.38e-23/300)**(-1/3)*1e9,3.5,.02]],chk:'That is more than ten times their own size. A gas is almost entirely empty.',es:36,fh:400},
    f=>{ const P=[[130,96],[310,120],[478,84],[660,110],[92,270],[300,262],[482,262],[700,250]]; for (const p of P) f.circ(...p,7.8,{f:'g5'}); f.dim(308,300,474,300,'3.5 × 10^-9 m',{side:-1,s:30}); f.t(400,370,'drawn to scale',{s:28}); f.t(660,164,'a molecule',{s:28}); }),

  think('12.4.1','Each hit is tiny. Why~is~the push so steady?',
    'Air molecules drum on your hand all the time. Yet you feel no single hit.|- they take turns|- there are so many of them|- the air sticks to your skin',
    'There are so many! Every square centimetre takes about 3 × 10^23 hits each second. Nobody can feel single drops in such a rain.',
    f=>{ const R=rng(31), u=(x,n,sd)=>{ const top=q=>360-150*Math.sqrt(Math.max(0,1-((q-x)/180)**2)); for (let i=0;i<n;i++) { const q=x-165+330*((i*7%n)+.5+.5*(R()-.5))/n, y=-10+(top(q)-40)*R(); f.move(`M0 0V${(top(q)-y-12).toFixed(0)}`,.5+.5*R(),()=>f.circ(q,y,9,{f:W2,s:'g4',w:2})); } f.line(x,330,x,500,{s:'g5',w:9}); f.path(`M${x-180} 362A180 152 0 0 1 ${x+180} 362Q${x+135} 336 ${x+90} 362Q${x+45} 336 ${x} 362Q${x-45} 336 ${x-90} 362Q${x-135} 336 ${x-180} 362Z`,{f:'g4'}); f.person(x-22,620,200,{pose:'pull',left:true}); }; u(262,3); u(794,44);
      const g=(x,t)=>f.axes({x,y:690,w:350,h:130,xr:[0,10],yr:[0,10],xl:'time',yl:'force',yc:'F',grid:false}); const a=g(96), b=g(628); for (const t of [2.2,5.1,7.9]) a.pts([[t-.12,0],[t,7],[t+.12,0]],{w:6,c:'F'}); const q=rng(5); b.pts(Array.from({length:60},(_,i)=>[.1+i*.16,6.6+.9*(q()-.5)]),{w:6,c:'F'}); }),

  cards('12.4','Four simple rules',[
    {h:'Very many',x:'A huge number of molecules flies about in all directions.',fig:f=>{ box(f,46,30,300,244); f.gas(54,38,284,228,42,7,{seed:2,T:6}); }},
    {h:'Very small',x:'They take up almost no room in the box.',fig:f=>{ box(f,46,30,300,244); for (const [x,y] of [[104,92],[276,70],[190,128],[92,232],[300,236]]) f.circ(x,y,5,{f:'g5'}); f.t(196,182,'empty space',{s:28}); }},
    {h:'Free',x:'Between two hits they feel no force at all.',fig:f=>{ f.line(70,236,300,84,{s:'g3',w:5,d:true}); f.move('M0 0L140 -92.4',2.2,()=>{ f.v(76,232,100*C(33.5),-100*S(33.5),'V',null,{w:10}); f.circ(76,232,17,{f:'g4'}); }); }},
    {h:'Springy',x:'Every hit is elastic. No energy gets lost.',fig:f=>{ f.rect(46,246,300,26,{f:'g3'}); f.path('M84 90L196 226L308 90',{s:'g3',w:5,d:true}); f.v(108,119,62,75.3,'V',null,{w:11}); f.v(222,194.4,62,-75.3,'V',null,{w:11}); f.circ(108,119,17,{f:'g4'}); f.circ(222,194.4,17,{f:'g4'}); }}],
    {h:304,after:'A gas that keeps these rules is an **ideal gas**. Real gases come very close to it.'}),

  split('12.4.1','One molecule, one wall',
    'A molecule hits the wall and bounces off. Only the part of its velocity towards the wall turns round. The part along the wall stays.|The molecule’s momentum changes by 2*m*{V:*v*_x}. So much momentum goes to the wall.',
    {eq:'\\text{momentum}=2m\\,\\V{v_x}',es:54,un:'Here *m* is the mass of a single molecule.'},
    f=>{ f.rect(892,70,40,790,{f:'g3'}); f.hatch(932,70,932,860,1); const q=y=>y, L=(x)=>465-(872-x)*.43; f.path('M60 115.8L872 465L60 814.2',{s:'g3',w:5,d:true}); f.move('M0 0L932 400.8L0 801.6',2.6,()=>f.circ(-60,64.2,27,{f:'g4'}));
      const A=[300,219], B=[690,543.3]; f.v(A[0],A[1],250,0,'V','{V:*v*_x}',{at:'m',side:1,s:38,w:7,d:true}); f.v(A[0]+250,A[1],0,107.5,'V','{V:*v*_y}',{s:38,w:7,d:true,at:'m',side:1}); f.v(A[0],A[1],250,107.5,'V',null,{w:13}); f.v(B[0],B[1],-250,0,'V','−{V:*v*_x}',{at:'m',side:-1,s:38,w:7,d:true}); f.v(B[0]-250,B[1],0,107.5,'V','{V:*v*_y}',{s:38,w:7,d:true,at:'m',side:-1}); f.v(B[0],B[1],-250,107.5,'V',null,{w:13}); f.circ(...A,27,{f:'g4'}); f.circ(...B,27,{f:'g4'}); f.t(210,290,'before',{s:34,b:true}); f.t(700,620,'after',{s:34,b:true}); }),

  steps('12.4.1','Adding up all the hits',[['2m\\,\\V{v_x}','The momentum from one hit.'],['\\half n\\,\\L A\\,\\V{v_x}\\,\\Delta t','The hits in the time Δ*t*. Half of the marked molecules fly the other way.'],['\\F F=2m\\V{v_x}\\times\\half n\\L A\\V{v_x}=nm\\L A\\,\\V{v_x^2}','Momentum in each second is force.'],['\\F p=\\frac{\\F F}{\\L A}=nm\\,\\V{\\overline{v_x^2}}','Take the mean, for they are not all equally fast.'],['\\V{\\overline{v_x^2}}=\\third\\,'+v2,'Three directions, and none of them is special.'],['\\F p=\\third nm\\,'+v2,'Pressure, made of hits. Here *n*~=~*N*/{L:*V*}.','res']],{ew:600,es:38},
    f=>{ f.rect(120,240,400,400,{f:'V',o:.1}); f.rect(520,160,40,560,{f:'g3'}); f.hatch(560,160,560,720,1); f.path('M520 240H120V640H520',{s:'V',w:5,d:true}); const R=rng(14); for (let i=0;i<12;i++) { const x=176+(i%3)*124+28*(R()-.5), y=296+Math.floor(i/3)*96+24*(R()-.5), r=(i+Math.floor(i/3))%2; f.v(x,y,r?66:-66,0,r?'V':'g3',null,{w:9}); f.circ(x,y,13,{f:'g4'}); } f.dim(120,690,520,690,'{V:*v*_x}Δ*t*',{side:-1,s:36,c:'V'}); f.t(320,196,'wall area {L:*A*}',{s:32,b:true}); f.t(320,810,'who reaches the wall<br>in the time Δ*t*?',{s:32,b:true}); }),

  cards('12.4.1','Three ways to raise the pressure',[
    {h:'More molecules',eq:'\\F p\\propto n',x:'Twice as many in the box: twice the pressure.',fig:f=>{ box(f,26,30,216,216); box(f,290,30,216,216); swarm(f,38,42,192,192,5,10,46,6); swarm(f,302,42,192,192,10,10,46,9); f.t(134,290,'{F:*p*}',{s:38,b:true}); f.t(398,290,'{F:2*p*}',{s:38,b:true}); }},
    {h:'Heavier molecules',eq:'\\F p\\propto m',x:'Twice the mass at the same speed: twice the pressure.',fig:f=>{ box(f,26,30,216,216); box(f,290,30,216,216); swarm(f,38,42,192,192,5,10,46,6); swarm(f,302,42,192,192,5,18,54,6); f.t(134,290,'{F:*p*}',{s:38,b:true}); f.t(398,290,'{F:2*p*}',{s:38,b:true}); }},
    {h:'Faster molecules',eq:'\\F p\\propto '+v2,x:'Twice the speed: **four** times the pressure. Hits are twice as hard and twice as frequent.',fig:f=>{ box(f,26,30,216,216); box(f,290,30,216,216); swarm(f,38,42,192,192,5,10,46,11,'g4',{max:92}); swarm(f,302,42,192,192,5,10,92,11,'g4',{aw:7,max:92}); f.t(134,290,'{F:*p*}',{s:38,b:true}); f.t(398,290,'{F:4*p*}',{s:38,b:true}); }}],
    {h:330}),

  ex('12.4.1','How fast is the air around you?','At 1.0 × 10^5 Pa one cubic metre of air has a mass of 1.2 kg.|How fast do its molecules fly?',
    [['\\F p=\\third nm\\,'+v2+'=\\third\\rho\\,'+v2,'*nm* is the mass in one cubic metre, the density *ρ*.'],[vr+'=\\sqrt{'+v2+'}=\\sqrt{\\frac{3\\F p}{\\rho}}','The **root mean square speed**: square, take the mean, take the root.'],[vr+'=\\sqrt{\\frac{3(1.0\\times 10^5)}{1.2}}=\\V{500\\u{m\\,s^{-1}}}','']],
    '500 m s^-1, about 1800 km h^-1',{num:[[Math.sqrt(3e5/1.2),500,.001],[500*3.6,1800]],chk:'Faster than sound. You feel no storm, because they fly in all directions at once.',es:40,fh:470},
    f=>{ [['fast train',45],['sound',340],['air molecules',500]].forEach(([n,v],i)=>{ const y=96+i*118; f.t(250,y,n,{s:32,b:true,a:'e'}); f.rect(270,y-30,v*.84,60,{f:'V'}); f.t(286+v*.84,y,String(v),{s:32,b:true,a:'s'}); }); f.line(270,46,270,382,{s:'K',w:4}); f.t(480,420,'speeds in m s^-1',{s:28}); }),

  think('12.4.2','Helium meets CO_2. Who is faster?',
    'Both gases share one box. They have been together for hours and are at the same temperature.|- helium, because it is light|- carbon dioxide, because it is heavy|- both are equally fast',
    'Helium, more than three times as fast. At the same temperature both have the same mean kinetic energy. So the light ones must fly faster.',
    f=>{ box(f,88,70,880,600); f.gas(96,78,864,584,8,38,{seed:6,T:13,c:'g5'}); f.gas(96,78,864,584,11,15,{seed:15,T:4,c:'g3',mix:true}); f.circ(150,762,15,{f:'g3'}); f.t(186,762,'helium, mass 4 u',{s:32,b:true,a:'s'}); f.circ(150,844,34,{f:'g5'}); f.t(206,844,'carbon dioxide, mass 44 u',{s:32,b:true,a:'s'}); }),

  steps('12.4.2','What temperature really is',[[pV+'=\\third Nm\\,'+v2,'The pressure formula, with *n*~=~*N*/{L:*V*}.'],[pV+'=\\tfrac23N\\left('+KE+'\\right)','In the brackets: the mean kinetic energy of one molecule.'],[pV+'=Nk_BT','The gas law, found by experiment.'],[KE+'=\\tfrac32k_BT','Compare the last two lines.','res']],{ew:560,es:50},
    f=>{ const a=f.axes({x:120,y:200,w:400,h:420,xr:[0,700],yr:[0,15],xt:[300,600],yt:[5,10],xl:'*T* in K',yl:'energy in 10^-21 J',yc:'E',grid:false}); a.seg(300,0,300,6.21); a.seg(0,6.21,300,6.21); a.fn(t=>.0207*t,{from:0,to:690,w:10}); a.dot(300,6.21,{r:13}); f.tag(a.X(300)+104,a.Y(6.21)+30,'room: 6.2',{s:28}); f.t(320,790,'the same line<br>for every gas',{s:34,b:true}); }),

  law('12.4.2','Kinetic interpretation of temperature','Temperature measures the mean~kinetic~energy of the molecules.',
    {eq:KE+'=\\tfrac32k_BT',size:60,es:80,note:'It does not depend on the kind of gas, its pressure or its volume. In a mixture all gases share the same mean energy.',
    fig:f=>{ for (const [y,l,t,s] of [[110,54,'100 K',4],[530,108,'400 K',4]]) { f.rect(90,y,520,290,{f:'g1',s:'K',w:6,r:14}); swarm(f,112,y+20,476,250,8,15,l,s,'S',{aw:9,max:108}); f.t(350,y+336,t+(l>60?': twice as fast':''),{s:36,b:true}); } }}),

  wide('12.4.2','Light molecules fly faster','At one temperature all molecules have the same mean energy. So the light ones must be quicker.',{topic:'Root mean square speed'},
    f=>{ [['hydrogen',.0020159],['helium',.0040026],['steam',.018015],['nitrogen',.028014],['oxygen',.031998],['carbon dioxide',.04401]].forEach(([n,M],i)=>{ const v=Math.sqrt(3*8.314*300/M), y=64+i*78; f.t(430,y,n,{s:32,a:'e'}); f.t(540,y,String(v>1000?Math.round(v/10)*10:Math.round(v)),{s:32,b:true,a:'e'}); f.rect(564,y-26,v*.6,52,{f:'V'}); }); f.line(564,24,564,496,{s:'K',w:4}); f.m(1390,330,vr+'=\\sqrt{\\frac{3k_BT}{m}}=\\sqrt{\\frac{3RT}{M_0}}',{s:52}); f.t(960,556,'speeds at 300 K in m s^-1.   *M*_0 is the mass of one mole.',{s:28,b:true}); }),

  split('12.4.2','Not all equally fast',
    'The molecules keep changing speed when they hit each other. A few are slow, most are in the middle, a few are very fast.|James Clerk Maxwell found this curve in 1860. In a warmer gas it gets wider and flatter.',
    {extra:true,topic:'Maxwell’s distribution of speeds',un:'The few very fast ones explain why puddles dry long before the water boils.'},
    f=>{ const a=f.axes({x:100,y:110,w:860,h:610,xr:[0,1900],yr:[0,2.25],xt:[500,1000,1500],yt:[],xl:'speed *v* in m s^-1',xc:'V',yl:'share of the molecules',grid:false}), g=mx(300), h=mx(900); a.area(g,{from:0,to:1400,c:'g3',o:.3}); a.fn(h,{from:0,to:1880,c:'g3',w:8}); a.fn(g,{from:0,to:1500,w:10}); [[422,'most frequent: {V:422}'],[476,'mean: {V:476}'],[517,'root mean square: {V:517}']].forEach(([v,t],i)=>{ const y=150+i*60; f.line(a.X(v),a.Y(g(v)),a.X(820)-14,y,{s:'g4',w:3}); a.dot(v,g(v),{r:9}); f.t(a.X(820),y,t,{s:30,b:true,a:'s'}); }); a.t(140,1.62,'300 K',{s:36,b:true}); a.t(1230,h(1230),'900 K',{s:36,b:true,dx:60,dy:-34}); f.t(528,866,'nitrogen, calculated',{s:30,b:true}); }),

  ex('12.4.2','Inside a helium balloon','Helium in a balloon is at 27 °C. One atom has the mass 6.6 × 10^-27 kg.|What is the mean kinetic energy of an atom? How fast is it? How hot must the gas be to make the atoms twice as fast?',
    [['\\E E=\\tfrac32k_BT=\\tfrac32(1.38\\times 10^{-23})(300)=\\E{6.2\\times 10^{-21}\\u J}','Kelvin, please.'],[vr+'=\\sqrt{\\frac{2\\E E}{m}}=\\sqrt{\\frac{2(6.2\\times 10^{-21})}{6.6\\times 10^{-27}}}=\\V{1370\\u{m\\,s^{-1}}}','From {E:*E*} = ½*m*{V:*v*}^2.'],['T=4\\times 300=1200\\u K','Twice the speed is four times the energy.']],
    '6.2 × 10^-21 J, 1370 m s^-1, and 1200 K',{num:[[1.5*1.38*300/100,6.21],[Math.sqrt(2*6.2e-21/6.6e-27),1370,.002]],chk:'1200 K is 927 °C. Long before that the balloon is gone.',es:36,fh:380},
    f=>{ balloon(f,400,150,128,HE); for (const [x,y,a] of [[352,108,60],[430,66,150],[466,118,75],[372,226,-20],[404,166,-95]]) { f.v(x,y,54*C(a),54*S(a),'V',null,{w:8}); f.circ(x,y,11,{f:'g5'}); } f.t(630,140,'27 °C',{s:34,b:true}); }),

  think('12.5','In how many ways can a dumbbell fly and turn?',
    'Throw it into the air. Count the movements that can hold energy.|- three|- five|- six',
    'Five that count: three directions to travel in, and two axes to turn about. Turning about its own long axis stores practically nothing.',
    f=>{ const c=[520,520]; f.v(c[0],c[1]-60,0,-320,'V',null,{w:13}); f.v(c[0]+190,c[1],250,0,'V',null,{w:13}); f.v(c[0]-46,c[1]+40,-230,200,'V',null,{w:13}); f.line(c[0]-130,c[1],c[0]+130,c[1],{s:'g3',w:24}); f.circ(c[0]-130,c[1],72,{f:'g4'}); f.circ(c[0]+130,c[1],72,{f:'g4'}); curl(f,c[0],c[1]-210,84,0,10); curl(f,c[0]+300,c[1],76,90,10); curl(f,c[0]-176,c[1]+153,80,-131,10); }),

  cards('12.5','Three ways to hold energy',[
    {h:'Travel: 3',x:'**Translational**: along *x*, *y* and *z*. Every molecule can do that.',fig:f=>{ f.v(266,170,120,0,'V','*x*',{w:11,s:36}); f.v(266,170,0,-112,'V','*y*',{w:11,s:36}); f.v(266,170,-92,80,'V','*z*',{w:11,s:36}); f.circ(266,170,30,{f:'g4'}); }},
    {h:'Turn: 2 or 3',x:'**Rotational**: two atoms in a line can turn about two axes, a bent molecule about three.',fig:f=>{ f.spin(266,165,6,()=>dumb(f,266,165,150,36)); f.arc(266,165,138,20,82,'V',{w:10}); f.arc(266,165,138,200,262,'V',{w:10}); }},
    {h:'Vibrate: 2 for each kind',x:'**Vibrational**: the motion holds energy, and so does the stretched spring. That makes two.',fig:f=>{ const N=Array.from({length:25},(_,i)=>`${(1+.2*C(i*15)).toFixed(3)} 1`); f.at(266,165,()=>{ f.anim('scale',N,1.3,()=>f.spring(-76,0,76,0,{n:6,a:20,lead:8}),'transform="scale(1.2 1)"'); f.osc(-15.2,0,1.3,()=>f.circ(-112,0,36,{f:'g4'})); f.osc(15.2,0,1.3,()=>f.circ(112,0,36,{f:'g4'})); }); }}],
    {h:330,topic:'Degrees of freedom',after:'Each way counts as one **degree of freedom**. We draw each one as a cup.'}),

  law('12.5','Law of equipartition of energy','In equilibrium every degree of freedom holds the same share of energy.',
    {eq:'\\E{\\text{one cup}}=\\half k_BT',size:60,es:72,note:'The **law of equipartition of energy**. All the cups of a gas are filled to the same level, and the level rises with the temperature.',
    fig:f=>{ [['single atoms',3,0],['two atoms',5,0],['two atoms, very hot',7,1]].forEach(([t,n,q],i)=>{ const y=230+i*260; f.t(70,y-132,t,{s:34,b:true,a:'s'}); cups(f,70,y,q?[...full(6),'pale']:full(n),66,92,14,'S'); }); }}),

  split('12.6.1','Single atoms: three cups',
    'Helium, neon and argon fly as single atoms. They can only travel: three cups.|For one mole each cup holds ½*RT*. So the whole gas holds {E:*U*}~=~³⁄₂~*RT*, and one more kelvin costs ³⁄₂~*R*.',
    {eq:['C_V=\\tfrac32R\\qquad C_p=\\tfrac52R','\\gamma=\\frac{C_p}{C_V}=\\tfrac53'],es:46,un:'*C_V* = 12.5 J mol^-1 K^-1 and γ = 1.67. Measurements agree.'},
    f=>{ f.v(528,250,210,0,'V','*x*',{w:13,s:40}); f.v(528,250,0,-180,'V','*y*',{w:13,s:40}); f.v(528,250,-150,130,'V','*z*',{w:13,s:40}); f.circ(528,250,54,{f:'g4'}); ['along *x*','along *y*','along *z*'].forEach((t,i)=>{ const x=213+i*220; cup(f,x,730,170,220); f.t(x+85,650,'½*RT*',{s:38,b:true,c:'P'}); f.t(x+85,780,t,{s:32}); }); f.t(528,866,'one mole, three equal shares',{s:32,b:true}); }),

  split('12.6.2','Two atoms: five cups',
    'Nitrogen, oxygen and hydrogen fly in pairs. They travel in three ways and turn in two: five cups.|When such a gas gets very hot, its molecules also vibrate. Then two more cups fill up.',
    {eq:['C_V=\\tfrac52R\\qquad C_p=\\tfrac72R','\\gamma=\\tfrac75=1.4'],es:46,un:'With vibration: *C_V* = ⁷⁄₂ *R* and γ = ⁹⁄₇. Air is nearly all pairs, so its γ is 1.4.'},
    f=>{ f.spin(528,240,7,()=>dumb(f,528,240,190,52)); f.arc(528,240,182,20,84,'V',{w:12}); f.arc(528,240,182,200,264,'V',{w:12}); cups(f,80,680,[...full(5),'empty','empty'],104,150,28); f.brace(84,444,700,'travel: 3',{s:32,b:true}); f.brace(480,708,700,'turn: 2',{s:32,b:true}); f.brace(744,972,700,'vibrate: 2',{s:32,b:true}); f.t(858,830,'only when<br>very hot',{s:28}); }),

  split('12.6.3','More atoms: six cups and up',
    'A molecule that is not straight can turn about all three axes. So water and methane have six cups at least.|Every kind of vibration that is at work adds two more. If there are *f* of them, the gas has 6~+~2*f* cups.',
    {eq:['C_V=(3+f)R','C_p=(4+f)R'],es:48,un:'γ = (4 + *f*)/(3 + *f*). The more cups, the closer γ comes to 1.'},
    f=>{ f.swing(528,220,16,4,()=>water(f,528,200,2),0); curl(f,528,70,70,0,10); curl(f,800,220,70,90,10); f.at(0,0,()=>f.arc(528,230,210,200,246,'V',{w:11})); cups(f,64,680,[...full(6),'full','pale'],92,136,26); f.brace(66,392,700,'travel: 3',{s:32,b:true}); f.brace(420,746,700,'turn: 3',{s:32,b:true}); f.brace(776,992,700,'+ 2',{s:32,b:true}); f.t(884,836,'for each kind<br>of vibration',{s:28}); }),

  wide('12.6','Counting cups works','The bars are measured values. The dashed marks are what counting the cups predicts.',{topic:'Prediction and experiment'},
    f=>{ const B=[['helium',12.5],['argon',12.5],['hydrogen',20.4],['nitrogen',20.8],['oxygen',21.0],['steam',27.0],['methane',27.1]], k=32, Y=i=>58+i*65+(i>1?16:0)+(i>4?16:0); B.forEach(([n,v],i)=>{ f.t(430,Y(i),n,{s:32,a:'e'}); f.t(526,Y(i),v.toFixed(1),{s:32,b:true,a:'e'}); f.rect(552,Y(i)-23,v*k,46,{f:'E'}); }); [[0,1,3],[2,4,5],[5,6,6]].forEach(([a,b,n])=>{ const x=552+n/2*8.314*k; f.line(x,Y(a)-34,x,Y(b)+34,{s:'K',w:6,d:true}); f.t(1480,(Y(a)+Y(b))/2,`${n} cups: ${(n/2*8.314).toFixed(1)}`,{s:34,b:true,a:'s'}); }); f.t(960,568,'*C_V* in J mol^-1 K^-1.   Steam and methane already vibrate a little.',{s:28}); }),

  split('12.6','Some cups stay empty',
    'Cool hydrogen down and its *C_V* drops in steps. First nothing vibrates, then nothing turns. Only travel is left, as in helium.|Counting cups cannot explain this. Quantum physics can: nobody may turn just a little. There is a smallest portion.',
    {topic:'Hydrogen from cold to hot',un:'That is why air at room temperature has five full cups and not seven.'},
    f=>{ const a=f.axes({x:120,y:110,w:830,h:620,xr:[1.42,3.56],yr:[0,4.1],xt:[[1.4771,'30'],[2,'100'],[2.4771,'300'],[3,'1000'],[3.4771,'3000']],yt:[[1.5,'1.5'],[2.5,'2.5'],[3.5,'3.5']],xl:'*T* in K',yl:'*C_V* in units of *R*',grid:false}); for (const y of [1.5,2.5,3.5]) a.seg(1.42,y,3.56,y); a.fn(t=>h2c(10**t),{from:1.4771,to:3.5,w:11}); cups(f,a.X(1.5),a.Y(1.72),full(3),34,46,8); cups(f,a.X(2.16),a.Y(2.72),full(5),34,46,8); cups(f,a.X(2.62),a.Y(3.72),full(7),34,46,8); a.t(1.62,1.16,'travel',{s:32,b:true}); a.t(2.66,2.16,'travel and turn',{s:32,b:true}); f.t(a.X(2.56),a.Y(3.5)-52,'all seven',{s:32,b:true,a:'e'}); f.t(528,866,'calculated for hydrogen',{s:30,b:true}); }),

  split('12.6.4','Solids: six cups each',
    'An atom in a solid cannot travel. It swings about its place in three directions.|Each swing holds two shares: one in the motion, one in the springs between the atoms. That makes six cups for every atom.',
    {eq:'C=3R=24.9\\u{J\\,mol^{-1}\\,K^{-1}}',es:44,un:'This is why almost all metals agree. You saw the bars in Chapter 11.'},
    f=>{ const c=[528,262], N=s=>Array.from({length:25},(_,i)=>`${(1+s*.1*C(i*15)).toFixed(3)} 1`); f.spring(c[0],c[1]-36,c[0],60,{n:6,a:16}); f.spring(c[0],c[1]+36,c[0],464,{n:6,a:16}); f.spring(c[0]-30,c[1]+24,c[0]-150,c[1]+124,{n:5,a:14}); f.spring(c[0]+30,c[1]-24,c[0]+150,c[1]-124,{n:5,a:14}); f.at(310,c[1],()=>f.anim('scale',N(1),1.6,()=>f.spring(0,0,182,0,{n:6,a:16}),'transform="scale(1.1 1)"')); f.at(746,c[1],()=>f.anim('scale',N(-1),1.6,()=>f.spring(0,0,-182,0,{n:6,a:16}),'transform="scale(0.9 1)"')); for (const [x,y] of [[c[0],46],[c[0],478],[c[0]-166,c[1]+138],[c[0]+166,c[1]-138],[294,c[1]],[762,c[1]]]) f.circ(x,y,30,{f:'g3'}); f.osc(18,0,1.6,()=>f.circ(...c,42,{f:'g5'})); cups(f,126,720,['full','pale','full','pale','full','pale'],106,130,34); ['left–right','up–down','front–back'].forEach((t,i)=>f.brace(130+i*280,368+i*280,740,t,{s:32,b:true})); f.t(528,872,'full = motion   ·   pale = springs',{s:30}); }),

  ex('12.6.2','Neon against nitrogen','Two steel bottles hold 2.0 moles each, one of neon and one of nitrogen. Both shall get 50 °C warmer.|How much heat does each one need?',
    [['\\E Q=\\mu C_V\\,\\Delta T','The bottles are rigid, so the volume stays.'],['\\E{Q_{\\text{Ne}}}=(2.0)(\\tfrac32)(8.31)(50)=\\E{1250\\u J}','Single atoms, three cups.'],['\\E{Q_{\\text{N}_2}}=(2.0)(\\tfrac52)(8.31)(50)=\\E{2080\\u J}','Pairs, five cups.']],
    '1250 J and 2080 J',{num:[[2*1.5*8.31*50,1250,.005],[2*2.5*8.31*50,2080,.002]],chk:'Three cups against five. The same warming, but more places to put the energy.',es:42,fh:470},
    f=>{ const b=(x,t,n)=>{ f.rect(x-20,26,40,32,{f:'g4'}); f.rect(x-38,16,76,18,{f:'g5',r:7}); f.rect(x-74,52,148,196,{f:AIR,s:'g4',w:9,r:44}); if (n===3) f.gas(x-62,66,124,168,7,9,{seed:4,T:4}); else for (const [u,v,a] of [[-32,104,20],[30,92,-40],[-8,150,80],[36,182,10],[-34,206,-25]]) dumb(f,x+u,v,20,9,a); f.t(x,292,t,{s:32,b:true}); cups(f,x-(n*40-8)/2,386,full(n),32,46,8); }; b(210,'neon',3); b(580,'nitrogen',5); f.t(400,430,'the same temperature, more cups',{s:28}); }),

  think('12.7','Molecules are fast. Why~is~perfume so slow?',
    'They fly at 500 m s^-1. But at the other end of the room you smell the perfume only after minutes.|- the nose is slow|- perfume is heavy|- they keep bumping into the air',
    'They keep bumping! A molecule is thrown off its course billions of times a second. It wanders like a child lost at the fair.',
    f=>{ f.ground(850); f.rect(60,660,190,18,{f:'#B98A55'}); f.rect(78,678,14,172,{f:'#8A6238'}); f.rect(218,678,14,172,{f:'#8A6238'}); f.rect(118,590,76,70,{f:'#E7A6C4',s:'g4',w:5,r:12}); f.rect(142,564,28,28,{f:'#C9A227'}); f.person(890,850,420,{left:true}); const R=rng(40), p=[[156,548]]; for (let i=0;i<78;i++) { const q=p[p.length-1], t=i/78, gx=156+t*640, gy=330+110*Math.sin(t*7); p.push([Math.min(810,Math.max(80,q[0]+(R()-.5)*150+(gx-q[0])*.28)),Math.min(520,Math.max(60,q[1]+(R()-.5)*170+(gy-q[1])*.2))]); } p.push([846,478]); f.path(zig(p),{s:'g4',w:5}); f.move(rel(p),26,()=>f.circ(...p[0],11,{f:'K'})); }),

  split('12.7','The free path',
    'Between two hits a molecule flies straight on. The mean length of these flights is the **mean free path** {L:*l*}.|Few molecules in the way, or thin ones, make it long. In a crowd it is short.',
    {eq:'\\L l=\\frac{1}{\\sqrt2\\,n\\pi\\,\\L{d^2}}',es:60,un:'*n*: molecules in one cubic metre. {L:*d*}: their diameter.'},
    f=>{ const p=[[96,150],[400,262],[270,610],[640,742],[724,372],[962,236]], r=26, u=(a,b)=>{ const l=Math.hypot(a[0]-b[0],a[1]-b[1]); return [(a[0]-b[0])/l,(a[1]-b[1])/l]; }, H=[]; for (let i=1;i<5;i++) { const a=u(p[i-1],p[i]), b=u(p[i+1],p[i]), s=[a[0]+b[0],a[1]+b[1]], l=Math.hypot(...s); H.push([p[i][0]-s[0]/l*2*r,p[i][1]-s[1]/l*2*r]); } for (const q of [...H,[110,430],[560,110],[880,600],[520,500],[120,790],[860,820],[780,110],[960,420],[420,830]]) f.circ(...q,r,{f:'g3'}); f.path(zig(p),{s:'L',w:8}); ['*l*_1','*l*_2','*l*_3','*l*_4','*l*_5'].forEach((t,i)=>{ const a=p[i],b=p[i+1],q=u(b,a),s=[1,1,1,-1,1][i]; f.t((a[0]+b[0])/2+q[1]*56*s,(a[1]+b[1])/2-q[0]*56*s,t,{s:38,b:true,c:'L'}); }); const back=[...p,...[...p].reverse().slice(1)]; f.move(rel(back),9,()=>f.circ(...p[0],r,{f:'g5'})); }),

  steps('12.7','Counting the collisions',[['\\pi\\,\\L{d^2}','The target. Two molecules touch when their centres are {L:*d*} apart.'],['\\pi\\,\\L{d^2}\\,\\V{\\bar v}\\,\\Delta t','The tube that one molecule sweeps in the time Δ*t*.'],['n\\,\\pi\\,\\L{d^2}\\,\\V{\\bar v}\\,\\Delta t','The molecules in this tube. It hits them all.'],['\\L l=\\frac{\\V{\\bar v}\\,\\Delta t}{n\\,\\pi\\,\\L{d^2}\\,\\V{\\bar v}\\,\\Delta t}=\\frac{1}{n\\,\\pi\\,\\L{d^2}}','The way, divided by the number of hits.'],['\\L l=\\frac{1}{\\sqrt2\\,n\\,\\pi\\,\\L{d^2}}','The others move, too. So hits are √2 times as frequent.','res']],{ew:600,es:42},
    f=>{ f.circ(320,190,116,{f:'L',o:.14}); f.circ(320,190,116,{f:'none',s:'L',w:5,d:true}); f.circ(320,190,58,{f:'g5'}); f.circ(436,190,58,{f:'g3'}); f.v(320,190,116,0,'L',null,{w:8}); f.t(371,119,'*d*',{s:40,b:true,c:'L'}); f.t(320,352,'the target, seen from the front',{s:28}); f.rect(96,460,452,232,{f:'L',o:.14}); f.path('M548 460H96V692H548',{s:'L',w:5,d:true}); for (const [x,y] of [[286,516],[420,646],[520,540]]) f.circ(x,y,46,{f:'g3'}); f.v(110,576,150,0,'V',null,{w:12}); f.circ(110,576,46,{f:'g5'}); f.dim(96,742,548,742,'',{c:'L'}); f.m(322,790,'\\V{\\bar v}\\,\\Delta t',{s:42}); f.t(322,870,'the swept tube',{s:28}); }),

  ex('12.7','A flight through ordinary air','Air has *n* = 2.4 × 10^25 m^-3. Take {L:*d*} = 3.6 × 10^-10 m and a mean speed of 470 m s^-1.|How long is one free flight? How many hits are there in a second?',
    [['\\L l=\\frac{1}{\\sqrt2\\,(2.4\\times 10^{25})\\,\\pi\\,(3.6\\times 10^{-10})^2}=\\L{7.2\\times 10^{-8}\\u m}','About 200 times its own diameter.'],['\\frac{\\V{\\bar v}}{\\L l}=\\frac{470}{7.2\\times 10^{-8}}=6.5\\times 10^9\\u{s^{-1}}','The way in one second, divided by one flight.']],
    '7.2 × 10^-8 m, and 6.5 billion hits a second',{num:[[1e8/(Math.SQRT2*2.4e25*Math.PI*3.6e-10**2),7.2,.01],[470/7.2e-8/1e9,6.5,.01]],chk:'Long for a molecule, tiny for us. A hair is about a thousand flights thick.',es:38,fh:420},
    f=>{ f.line(80,150,720,150,{s:'L',w:5}); f.circ(80,150,3,{f:'K'}); f.circ(720,150,3,{f:'K'}); f.dim(80,200,720,200,'200 diameters',{side:-1,s:32}); f.note(190,70,'one molecule',80,146,{lx:110,ly:84,s:28,b:true}); f.t(400,330,'drawn to scale',{s:28}); }),

  wide('12.7','From the crowd to emptiness','Take molecules away, and the free path grows. In a good vacuum a molecule meets the wall before it meets another one.',{topic:'Mean free paths'},
    f=>{ const X=e=>250+(e+9)*105, y=440; f.line(X(-9),y,X(5.2),y,{s:'K',w:6}); f.head(X(5.35),y,0,'K',16); for (const [e,t] of [[-9,'1 nm'],[-6,'1 μm'],[-3,'1 mm'],[0,'1 m'],[3,'1 km']]) { f.line(X(e),y-14,X(e),y+14,{s:'K',w:5}); f.t(X(e),y+46,t,{s:28}); }
      const M=[['air in a room','70 nm',Math.log10(7.2e-8),x=>{ f.rect(x-74,70,148,120,{s:'g4',w:7,f:AIR}); f.person(x-22,186,92); f.gas(x+4,76,62,104,7,5,{seed:4,T:3}); }],['neon sign','about 10 μm',-5,x=>{ f.rect(x-108,92,216,86,{f:'#22252C',r:12}); f.path(`M${x-88} 158V112L${x-54} 158V112M${x-14} 112H${x-36}V158H${x-14}M${x-36} 135H${x-18}M${x+54} 158V112L${x+88} 158V112`,{s:'#FF7A59',w:7}); f.circ(x+20,135,21,{f:'none',s:'#FF7A59',w:7}); }],['wall of a thermos flask','some centimetres',-1.15,x=>{ f.rect(x-40,78,80,112,{f:'g4',r:12}); f.rect(x-24,92,48,88,{f:'#E8D9C0',r:7}); f.rect(x-30,54,60,28,{f:'g5',r:6}); }],['at the space station','about 20 km',Math.log10(2e4),x=>{ f.sat(x,124,1.5,{deg:-10}); }]];
      for (const [n,t,e,d] of M) { const x=X(e); d(x); f.t(x,230,n,{s:28}); f.t(x,272,t,{s:32,b:true,c:'L'}); f.line(x,302,x,y-20,{s:'g3',w:4}); f.circ(x,y,15,{f:'L',s:'P',w:5}); } f.t(960,552,'every mark on the scale is a thousand times the one before',{s:28}); }),

  recall('12.4',[['What makes the pressure of a gas?','Countless hits of its molecules on the walls.'],['The molecules get twice as fast. What happens to the pressure?','It becomes four times as large.'],['What does temperature measure?','The mean kinetic energy of the molecules.'],['Hydrogen and oxygen at 300 K: whose molecules have more energy?','Both have the same mean kinetic energy.'],['When is a real gas almost ideal?','At low pressure and high temperature.']]),
  recall('12.7',[['How much energy does one degree of freedom hold?','½*k*_B*T* for each molecule.'],['Why is *C_V* of nitrogen larger than that of helium?','Its molecules also turn: five cups, not three.'],['What is γ for a gas of single atoms?','5/3 = 1.67.'],['Why does one kind of vibration count twice?','It holds kinetic and potential energy.'],['You pump half of the air out of a box. What does the mean free path do?','It doubles.']],'Five more, mixed up'),
  traps([['The molecules of a hot gas are bigger.','They have the same size. They only move faster.'],['At the same temperature all molecules are equally fast.','They have the same mean energy. Light ones are faster.'],['From 27 °C to 54 °C the energy doubles.','Use kelvin: 300 K to 327 K is only 9% more.'],['Vibration adds ½*k*_B*T*.','It adds *k*_B*T*: half in the motion, half in the spring.'],['Collisions slow the molecules down.','They are elastic. What one loses the other gets.']]),
  sheet('Kinetic theory on one page',[['Gas law',pV+'=Nk_BT=\\mu RT'],['Number of moles','\\mu=\\frac{N}{N_A}=\\frac{M}{M_0}'],['Partial pressures','\\F p=\\F{p_1}+\\F{p_2}+\\dots'],['Pressure','\\F p=\\third nm\\,'+v2],['Energy of one molecule',KE+'=\\tfrac32k_BT'],['Root mean square speed',vr+'=\\sqrt{\\frac{3k_BT}{m}}=\\sqrt{\\frac{3RT}{M_0}}'],['One degree of freedom','\\E E=\\half k_BT'],['Single atoms','C_V=\\tfrac32R,\\;\\;\\gamma=\\tfrac53'],['Two atoms','C_V=\\tfrac52R,\\;\\;\\gamma=\\tfrac75'],['More atoms','C_V=(3+f)R,\\;\\;\\gamma=\\frac{4+f}{3+f}'],['Solids','C=3R'],['Mean free path','\\L l=\\frac{1}{\\sqrt2\\,n\\pi\\,\\L{d^2}}']],{es:36}),
  end('Oscillations'),
  ]};
