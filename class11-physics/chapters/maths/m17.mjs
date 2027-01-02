import {stop,split,steps,table,cards,ex} from '../../build/kit.mjs';
import {pale,mini} from '../../build/mfig.mjs';
const C=Math.cos,S=Math.sin,pi=Math.PI;
// area between a curve and the axis on small axes made by mini()
const fill=(f,m,fn,a,b,c,t=.5)=>{ const p=[]; for (let i=0;i<=60;i++) { const v=a+(b-a)*i/60; p.push([m.X(v),m.Y(fn(v))]); } f.poly([[m.X(a),m.Y(0)],...p,[m.X(b),m.Y(0)]],{f:pale(c,t)}); };
export default {
  hindi:{'17':'समाकलन'}, stops:{'17':'areas and totals'},
  toc:[['17','Integration'],['17.1','Adding up strips'],['17.2','The fundamental theorem'],['17.3','Antiderivatives'],['17.4','Integrals to know'],['17.5','Definite integrals'],['17.6','Substitution'],['17.7','Average value'],['17.8','Areas in physics']],
  slides:[
  stop('17','How much of the square lies under the curve?','The curve *y* = *x*^2 cuts a square of side 1 into two parts. Guess before you click.|- A: a half|- B: a third|- C: a quarter',
    'B, and it is exactly one third. No rule for rectangles or circles can tell you that. Integration does it in one line.',{used:[2,4,5,8,11]},
    f=>{ const z=672,x=216,y=96,p=Array.from({length:81},(_,i)=>[x+z*i/80,y+z-z*(i/80)**2]); f.rect(x,y,z,z,{f:'#FFFFFF',o:.75}); f.poly([...p,[x+z,y+z]],{f:pale('E',.5)}); for (let i=1;i<14;i++) { f.line(x+i*48,y,x+i*48,y+z,{s:'#C9D6E4',w:2}); f.line(x,y+i*48,x+z,y+i*48,{s:'#C9D6E4',w:2}); } f.rect(x,y,z,z,{f:'none',s:'g4',w:5}); f.curve(p,{s:'F',w:10}); f.t(744,648,'?',{s:120,b:true,c:'E',bg:pale('E',.5)}); f.t(456,312,'*y* = *x*^2',{s:48,b:true,c:'F',bg:'#FAFCFE'}); f.t(x,y+z+34,'0',{s:34,b:true}); f.t(x+z,y+z+34,'1',{s:34,b:true,c:'L'}); f.t(x-30,y,'1',{s:34,b:true,c:'F'}); f.t(552,870,'Unsure? There are 196 small squares to count.',{s:32}); }),

  split('17.1','Slice it into strips, then make them thinner',
    'Cut the area into narrow strips. Each one is nearly a rectangle with the height *f*(*x*) and the width d*x*.|Add them all up. With 4 strips the sum is rough, with 40 it is good, and with endlessly many it is exact.|That sum is the **integral**. Its sign ∫ is a long S, for “sum”.',
    {eq:[['\\E A=\\Lim{n\\to\\infty}\\sum f(\\L x)\\,\\Delta\\L x=\\E{\\int_a^b f(\\L x)\\,\\dd\\L x}',42]],un:'Read: “the integral of *f* of *x*, d*x*, from *a* to *b*”.'},
    f=>{ const z=288,y=96; [[4,'4 strips'],[10,'10 strips'],[40,'40 strips']].forEach(([n,t],i)=>{ const x=60+i*324,w=z/n,lo=(n-1)*(2*n-1)/6/n/n,hi=(n+1)*(2*n+1)/6/n/n; f.rect(x,y,z,z,{f:'#FFFFFF',o:.75}); for (let k=0;k<n;k++) { const a=z*(k/n)**2,b=z*((k+1)/n)**2; f.rect(x+k*w,y+z-b,w,b,{f:pale('A',.62),s:n<20?'g4':'none',w:3}); f.rect(x+k*w,y+z-a,w,a,{f:pale('E',.45),s:n<20?'g4':'none',w:3}); } f.curve(Array.from({length:61},(_,k)=>[x+z*k/60,y+z-z*(k/60)**2]),{s:'F',w:8}); f.rect(x,y,z,z,{f:'none',s:'g4',w:4}); f.t(x+z/2,426,t,{s:36,b:true}); f.t(x+z/2,566,lo.toFixed(3),{s:52,b:true,c:'E'}); f.t(x+z/2,706,hi.toFixed(3),{s:52,b:true,c:'A'}); }); f.t(528,512,'strips that stay below the curve',{s:30}); f.t(528,652,'strips that stick out above it',{s:30}); f.line(60,770,996,770,{s:'#C9D6E4',w:3}); f.t(528,836,'Both close in on 0.333…',{s:48,b:true}); }),

  steps('17.1','One third, proved with strips',[
    ['\\left(\\frac kn\\right)^{2}\\times\\frac1n','Strip number *k*: its height is (*k*/*n*)^2, its width 1/*n*.'],
    ['S_n=\\frac{1^2+2^2+\\dots+n^2}{n^3}','Add up all *n* strips.'],
    ['S_n=\\frac{n(n+1)(2n+1)}{6n^3}','The sum of the first *n* squares, from stop 10.'],
    ['S_n=\\frac16\\left(1+\\frac1n\\right)\\left(2+\\frac1n\\right)','Divide each of the three factors on top by *n*.'],
    ['\\E A=\\frac16\\times1\\times2=\\frac13','Let *n* grow without end. Then 1/*n* goes to zero.','res']],
    {es:42,ew:700,topic:'The limit worked out'}),

  steps('17.2','The area grows as fast as the curve is high',[
    ['A(\\L x)','Let *A* be the area from *a* up to some place *x*.'],
    ['\\Delta A\\approx f(\\L x)\\cdot h','A small step *h* further adds one thin strip.'],
    ['\\frac{\\dd A}{\\dd\\L x}=f(\\L x)','Divide by *h* and let it shrink. So the slope of the area function is *f* itself.'],
    ['\\E{\\int_a^b f(\\L x)\\,\\dd\\L x}=F(b)-F(a)','Take any *F* whose slope is *f*. Its change from *a* to *b* is the area.','res']],
    {es:44,ew:500,text:'Finding slopes and adding up strips look unrelated. In fact each undoes the other. That is the **fundamental theorem** of calculus.'},
    f=>{ const g=v=>1.3+.25*v+.55*S(v),a=.6,q=3.6,h=.5,A=v=>1.3*(v-a)+.125*(v*v-a*a)+.55*(C(a)-C(v)),P=f.axes({x:96,y:96,w:456,h:288,xr:[0,6.4],yr:[0,3.2],xt:[],yt:[],yl:'{F:*f*}',grid:false}),Q=f.axes({x:96,y:528,w:456,h:312,xr:[0,6.4],yr:[0,11],xt:[],yt:[],yl:'{E:area so far}',grid:false}); f.line(P.X(q),P.Y(0),Q.X(q),Q.Y(0),{s:'g3',w:4,d:true}); P.area(g,{from:a,to:q,c:'E',o:.28}); P.area(g,{from:q,to:q+h,c:'V',o:.6}); P.seg(q,0,q,g(q),{c:'K',w:5,d:false}); P.fn(g,{from:0,to:6.1,c:'F',w:9}); P.t(2,.95,'*A*',{s:56,b:true,c:'E'}); P.t(a,0,'*a*',{dy:28,s:32,b:true}); P.t(q,0,'*x*',{dy:28,dx:-18,s:32,b:true,c:'L'}); P.t(q+h/2,0,'*h*',{dy:28,dx:8,s:32,b:true,c:'V'}); Q.fn(A,{from:a,to:6.1,c:'E',w:9}); Q.tan(A,q,1.5,{w:7}); Q.dot(q,A(q),{c:'E',r:12}); Q.t(3.95,3.1,'its slope is<br>the height<br>above',{s:30,b:true,c:'V',a:'s'}); Q.t(a,0,'*a*',{dy:28,s:32,b:true}); Q.t(q,0,'*x*',{dy:28,s:32,b:true,c:'L'}); }),

  split('17.3','To integrate is to differentiate backwards',
    'Which function has the slope 2*x*? *x*^2 has it. So do *x*^2 + 2 and *x*^2 − 4, since a fixed number has no slope.|So the answer is a family of curves. The **constant of integration** *C* moves them up and down.|One known value picks the right one. In physics that is the **start**.',
    {eq:'\\int2\\L x\\,\\dd\\L x=\\L x^2+\\E C',es:56,un:'Without limits the integral is **indefinite**: a function. With limits it is **definite**: a number.'},
    f=>{ const A=f.axes({x:144,y:96,w:768,h:768,xr:[-3,3],yr:[-5,7],xt:[],yt:[],xl:'{L:*x*}',yl:'{F:*y*}',grid:false,xld:34}); for (const c of [-4,-2,0,2,4]) { const s=Math.min(2.95,Math.sqrt(6.9-c)); A.fn(v=>v*v+c,{from:-s,to:s,c:c===2?'E':'g3',w:c===2?10:6}); } for (const c of [-4,-2,0,2,4]) { A.seg(1-.3,1+c-.6,1+.3,1+c+.6,{c:'V',w:8,d:false}); } A.dot(1,3,{r:15,c:'E'}); A.t(1,3,'start',{dx:-26,dy:-8,s:32,b:true,c:'E',a:'e'}); [[4,'*C* = 4'],[2,'*C* = 2'],[-2,'*C* = −2'],[-4,'*C* = −4']].forEach(([c,t])=>A.t(0,c,t,{dx:-14,dy:26,s:30,a:'e',b:c===2,c:c===2?'E':'S'})); f.t(300,906,'at *x* = 1 they are all equally steep',{s:32,b:true,c:'V',a:'s'}); }),

  table('17.4','Integrals to know by heart',[
    ['Function','Integral','Function','Integral'],
    ['a number *k*','*kx*','**1/*x***','ln &#124;*x*&#124;'],
    ['*x*^{*n*} (not *n* = −1)','*x*^{*n*+1}/(*n* + 1)','***e***^{***x***}','*e*^{*x*}'],
    ['√*x*','⅔ *x*√*x*','***e***^{***kx***}','*e*^{*kx*}/*k*'],
    ['1/*x*^2','−1/*x*','***a***^{***x***}','*a*^{*x*}/ln *a*'],
    ['sin *x*','−cos *x*','**1/cos^2 *x***','tan *x*'],
    ['cos *x*','sin *x*','**1/(1 + *x*^2)**','arctan *x*']],
    {topic:'The list read backwards',fs:32,cw:[26,24,26,24],text:'**Power rule backwards:** first one up, then divide by the new power. Sums and factors behave as before.',after:'Add + *C* every time. And check yourself: differentiate your result, and the function must come back.'}),

  split('17.5','With limits the answer is a number',
    'Put in the upper limit, then the lower one, and subtract. The constant *C* drops out.|Area **below** the axis counts as negative. So the sine over a full turn adds up to 0.|Want the real area? Then go piece by piece and add the sizes: 2 + 2 = 4.',
    {eq:[['\\int_0^1\\L x^2\\,\\dd\\L x=\\left[\\frac{\\L x^3}3\\right]_0^1=\\E{\\frac13}',46]],un:'There it is, the third of the square, in one line.'},
    f=>{ const A=f.axes({x:96,y:96,w:816,h:384,xr:[0,7],yr:[-1.2,1.2],xt:[],yt:[],xl:'{L:*x*}',grid:false,xld:34}); A.area(S,{from:0,to:pi,c:'E',o:.3}); A.area(S,{from:pi,to:2*pi,c:'F',o:.22}); A.fn(S,{from:0,to:2*pi+.3,c:'F',w:9}); A.t(pi/2,.42,'+2',{s:72,b:true,c:'E'}); A.t(1.5*pi,-.42,'−2',{s:72,b:true,c:'F'}); A.t(pi,0,'π',{dx:22,dy:-26,s:34}); A.t(2*pi,0,'2π',{dx:12,dy:34,s:34}); A.t(pi/2,1,'sin *x*',{dx:110,dy:-22,s:36,b:true,c:'F'}); f.m(528,640,'\\int_0^{\\pi}\\sin\\L x\\,\\dd\\L x=\\bigl[-\\cos\\L x\\bigr]_0^{\\pi}=1-(-1)=\\E2',{s:44}); f.m(528,800,'\\int_0^{2\\pi}\\sin\\L x\\,\\dd\\L x=\\bigl[-\\cos\\L x\\bigr]_0^{2\\pi}=-1-(-1)=0',{s:44}); }),

  cards('17.5','Four shortcuts with limits',[
    {h:'Join the pieces',eq:'\\int_a^b+\\int_b^c=\\int_a^c',x:'Cut wherever it suits you.',fig:f=>{ const g=v=>2+S(v*1.2)*.9,o={xr:[0,6],yr:[0,4]},m=mini(f,40,60,290,260,null,o); fill(f,m,g,.7,3,'E',.45); fill(f,m,g,3,5.3,'L',.6); mini(f,40,60,290,260,g,{...o,from:.3,to:5.7}); for (const [v,t] of [[.7,'*a*'],[3,'*b*'],[5.3,'*c*']]) { f.line(m.X(v),m.Y(0),m.X(v),m.Y(g(v)),{s:'g5',w:4}); f.t(m.X(v),m.Y(0)+32,t,{s:34,b:true}); } }},
    {h:'Walk backwards',eq:'\\int_b^a f=-\\int_a^b f',x:'Swapped limits change the sign.',fig:f=>{ const g=v=>3-.35*(v-3)**2*.6,o={xr:[0,6],yr:[0,4]},m=mini(f,40,60,290,260,null,o); fill(f,m,g,1,5,'E',.45); mini(f,40,60,290,260,g,{...o,from:.4,to:5.6}); f.v(m.X(1),m.Y(1.5),m.X(4.8)-m.X(1),0,'V',null,{w:9}); f.v(m.X(5),m.Y(.7),m.X(1.2)-m.X(5),0,'F',null,{w:9}); f.t(m.X(3),m.Y(1.5)-30,'plus',{s:32,b:true,c:'V'}); f.t(m.X(3),m.Y(.7)-22,'minus',{s:32,b:true,c:'F'}); for (const [v,t] of [[1,'*a*'],[5,'*b*']]) f.t(m.X(v),m.Y(0)+32,t,{s:34,b:true}); }},
    {h:'Even function',eq:'\\int_{-a}^{a}f=2\\int_0^a f',x:'Both halves are equal: *x*^2, cos *x*.',fig:f=>{ const g=v=>.3+v*v*.55,o={xr:[-2.6,2.6],yr:[0,4]},m=mini(f,40,60,290,260,null,o); fill(f,m,g,-2,0,'E',.45); fill(f,m,g,0,2,'E',.45); mini(f,40,60,290,260,g,{...o,from:-2.35,to:2.35}); f.t(m.X(-2),m.Y(0)+32,'−*a*',{s:34,b:true}); f.t(m.X(2),m.Y(0)+32,'*a*',{s:34,b:true}); }},
    {h:'Odd function',eq:'\\int_{-a}^{a}f=0',x:'Plus and minus cancel: *x*^3, sin *x*.',fig:f=>{ const g=v=>1.75*S(1.25*v),o={xr:[-2.9,2.9],yr:[-2.4,2.4]},m=mini(f,40,50,290,280,null,o); fill(f,m,g,-2.2,0,'F',.55); fill(f,m,g,0,2.2,'E',.45); mini(f,40,50,290,280,g,{...o,from:-2.5,to:2.5}); f.t(m.X(1.25),m.Y(.72),'+',{s:54,b:true,c:'E'}); f.t(m.X(-1.25),m.Y(-.72),'−',{s:54,b:true,c:'F'}); f.t(m.X(-2.2),m.Y(0)-28,'−*a*',{s:34,b:true}); f.t(m.X(2.2),m.Y(0)+30,'*a*',{s:34,b:true}); }}],
    {es:42,topic:'Rules for the limits'}),

  ex('17.5','How large is the area under the arch?','An arch has the shape *y* = 4*x* − *x*^2. Find the area between the arch and the ground.',
    [['4\\L x-\\L x^2=0\\quad\\to\\quad\\L x=0\\;\\text{ or }\\;\\L x=4','Where does it touch the ground? Those are the limits.'],['\\E A=\\int_0^4(4\\L x-\\L x^2)\\,\\dd\\L x','Write down the integral.'],['=\\left[2\\L x^2-\\frac{\\L x^3}3\\right]_0^4','Integrate each term: one up, then divide.'],['=32-\\frac{64}3=\\frac{32}3\\approx10.7','Put in 4. At 0 both terms vanish.']],
    '*A* = 32/3, about 10.7 square units',{topic:'Area under a curve',es:42,chk:'The box around it has 4 × 4 = 16. A parabola always fills two thirds of its box.',num:[[2*16-64/3,32/3],[16*2/3,10.7]]},
    f=>{ const m=mini(f,150,60,500,340,null,{xr:[0,4.6],yr:[0,4.4]}),g=v=>4*v-v*v; f.rect(m.X(0),m.Y(4),m.X(4)-m.X(0),m.Y(0)-m.Y(4),{f:'none',s:'g3',w:4,d:true}); fill(f,m,g,0,4,'E',.55); mini(f,150,60,500,340,g,{xr:[0,4.6],yr:[0,4.4],to:4,bare:true,w:9}); f.t(m.X(2),m.Y(1.7),'*A*',{s:64,b:true,c:'E'}); f.t(m.X(4),432,'4',{s:32,b:true,c:'L'}); f.t(m.X(2),432,'2',{s:32,b:true,c:'L'}); f.t(122,m.Y(4),'4',{s:32,b:true,c:'F'}); }),

  ex('17.5','The area between a line and a parabola','The line *y* = *x* + 2 and the curve *y* = *x*^2 enclose an area. How large is it?',
    [['\\L x^2=\\L x+2\\quad\\to\\quad\\L x=-1\\;\\text{ or }\\;\\L x=2','They meet here, as you saw at stop 15.'],['\\E A=\\int_{-1}^{2}\\bigl(\\L x+2-\\L x^2\\bigr)\\,\\dd\\L x','Always **upper curve minus lower curve**.'],['=\\left[\\frac{\\L x^2}2+2\\L x-\\frac{\\L x^3}3\\right]_{-1}^{2}','Integrate term by term.'],['=\\frac{10}3-\\left(-\\frac76\\right)=\\frac92','Upper limit minus lower limit. Mind the signs.']],
    '*A* = 4.5 square units',{topic:'Area between two curves',es:42,chk:'The gap is widest at *x* = ½: 2.25. Two thirds of 3 × 2.25 is 4.5 again.',num:[[(2+4-8/3)-(.5-2+1/3),4.5],[3*2.25*2/3,4.5]]},
    f=>{ const m=mini(f,180,44,440,370,null,{xr:[-2,3],yr:[0,4.9]}),p=[]; for (let i=0;i<=60;i++) { const v=-1+i/20; p.push([m.X(v),m.Y(v*v)]); } f.poly([[m.X(-1),m.Y(1)],[m.X(2),m.Y(4)],...p.reverse()],{f:pale('E',.5)}); mini(f,180,44,440,370,v=>v*v,{xr:[-2,3],yr:[0,4.9],from:-2,to:2.2,bare:true,w:8}); mini(f,180,44,440,370,v=>v+2,{xr:[-2,3],yr:[0,4.9],from:-1.8,to:2.7,bare:true,w:8,c:'L'}); for (const v of [-1,2]) { f.line(m.X(v),m.Y(0),m.X(v),m.Y(v*v),{s:'g3',w:3,d:true}); f.circ(m.X(v),m.Y(v*v),10,{f:'K'}); } f.t(m.X(-1),444,'−1',{s:30,b:true}); f.t(m.X(2),444,'2',{s:30,b:true}); f.t(m.X(.72),m.Y(1.75),'*A*',{s:52,b:true,c:'E'}); f.t(660,76,'*x* + 2',{s:34,b:true,c:'L'}); f.t(656,180,'*x*^2',{s:34,b:true,c:'F'}); }),

  steps('17.6','Substitution undoes the chain rule',[
    ['\\int2\\L x\\,(\\L x^2+1)^3\\,\\dd\\L x','Look for an inner function whose derivative stands beside it.'],
    ['u=\\L x^2+1\\qquad\\dd u=2\\L x\\,\\dd\\L x','Call the inner function *u*. Its derivative 2*x* is there. Lucky!'],
    ['\\int u^3\\,\\dd u=\\frac{u^4}4+C','In *u* the integral is easy.'],
    ['=\\frac{(\\L x^2+1)^4}4+C','Put *x* back in.','res']],
    {es:42,ew:540,text:'If the inside is just 3*x* or 5*x* − 2, simply divide by its factor: the integral of cos 3*x* is ⅓ sin 3*x*.'},
    f=>{ const X=v=>110+v*420,U=v=>110+(v-1)*420,y1=230,y2=590; for (let k=0;k<5;k++) { const a=k/5,b=a+.2; f.poly([[X(a),y1],[X(b),y1],[U(b*b+1),y2],[U(a*a+1),y2]],{f:pale(k%2?'E':'L',k%2?.6:.72),s:'g4',w:3}); } f.line(80,y1,560,y1,{s:'K',w:6}); f.line(80,y2,560,y2,{s:'K',w:6}); for (let k=0;k<=5;k++) { const a=k/5; f.line(X(a),y1-12,X(a),y1+12,{s:'K',w:4}); f.line(U(a*a+1),y2-12,U(a*a+1),y2+12,{s:'K',w:4}); f.t(X(a),y1-40,String(+a.toFixed(1)),{s:30}); if (k!==1) f.t(U(a*a+1),y2+40,String(+(a*a+1).toFixed(2)),{s:30}); } f.t(320,122,'*x* in equal steps',{s:34,b:true,c:'L'}); f.t(320,700,'*u* = *x*^2 + 1 in unequal steps',{s:34,b:true}); f.t(320,786,'Each little step d*x*<br>becomes d*u* = 2*x* d*x*.',{s:32}); f.t(320,884,'0 to 1 in *x* is 1 to 2 in *u*.',{s:32}); }),

  split('17.6','By parts: undo the product rule',
    'In the picture the rectangle *u* × *v* is cut by a curve into two areas. So if you know one of them, you know the other.|That swaps a hard integral for an easier one. Call *u* the factor that gets **simpler** when you differentiate it.|**Example:** ∫ *x* *e*^{*x*} d*x* with *u* = *x* and d*v* = *e*^{*x*} d*x* gives *x* *e*^{*x*} − *e*^{*x*} + *C*.',
    {extra:true,topic:'Integration by parts',eq:'\\L{\\int u\\,\\dd v}=uv-\\E{\\int v\\,\\dd u}',es:52},
    f=>{ const x=192,y=96,w=672,h=624,g=t=>Math.pow(t,1.5),p=Array.from({length:61},(_,i)=>[x+w*i/60,y+h-h*g(i/60)]); f.poly([[x,y+h],...p,[x,y]],{f:pale('L',.62)}); f.poly([...p,[x+w,y+h]],{f:pale('E',.55)}); f.rect(x,y,w,h,{f:'none',s:'g4',w:5}); f.curve(p,{s:'F',w:10}); f.m(390,330,'\\L{\\int u\\,\\dd v}',{s:60}); f.m(690,600,'\\E{\\int v\\,\\dd u}',{s:60}); f.t(528,766,'*u*',{s:48,b:true}); f.t(146,408,'*v*',{s:48,b:true}); f.t(528,870,'whole rectangle = blue part + purple part',{s:34,b:true}); }),

  split('17.7','Average value: level the hills into the valleys',
    'Push the area together into a rectangle of the same width. Its height is the **average** of the curve.|A sine averages to 0 over a full turn. But its **square** swings between 0 and 1 and averages **½**.|This ½ comes back in the energy of every swing and every wave.',
    {eq:[['\\bar f=\\frac1{b-a}\\int_a^b f(\\L x)\\,\\dd\\L x',46],['\\overline{\\sin^2\\L x}=\\E{\\half}',46]]},
    f=>{ const g=v=>2+1.05*S(v)+.5*S(2*v+.6),A=f.axes({x:96,y:96,w:816,h:336,xr:[0,6.9],yr:[0,3.9],xt:[],yt:[],grid:false}); A.f.rect(A.X(0),A.Y(2),A.X(2*pi)-A.X(0),A.Y(0)-A.Y(2),{f:pale('E',.6)}); A.fn(g,{from:0,to:2*pi,c:'F',w:9}); A.seg(0,2,2*pi,2,{c:'E',w:7,d:false}); A.seg(2*pi,0,2*pi,2,{c:'E',w:7,d:false}); A.t(2,.8,'same area as under the curve',{s:32,b:true,c:'E'}); A.t(4.85,2.32,'average',{s:34,b:true,c:'E'}); A.t(1,2.45,'hill',{s:32}); A.t(4.86,1.5,'valley',{s:32});
      const q=v=>S(v)**2,B=f.axes({x:96,y:576,w:816,h:264,xr:[0,6.9],yr:[0,1.15],xt:[],yt:[[1,'1'],[.5,'½']],grid:false}); B.f.rect(B.X(0),B.Y(.5),B.X(2*pi)-B.X(0),B.Y(0)-B.Y(.5),{f:pale('E',.6)}); B.fn(q,{from:0,to:2*pi,c:'F',w:9,k:120}); B.seg(0,.5,2*pi,.5,{c:'E',w:7,d:false}); B.t(pi/2,1,'sin^2 *x*',{dx:140,dy:-4,s:36,b:true,c:'F'}); }),

  cards('17.8','In physics an area is a running total',[
    {h:'Distance',eq:'x=\\int v\\,\\dd t',x:'Speed × time, in strips.',fig:f=>{ ph(f,v=>2.6*Math.sqrt(v/5.5),'speed in m/s','time in s','V'); }},
    {h:'Work',eq:'W=\\int F\\,\\dd x',x:'For a spring: ½ *kx*^2.',fig:f=>{ ph(f,v=>.5*v,'force in N','stretch in m','F'); }},
    {h:'Impulse',eq:'J=\\int F\\,\\dd t',x:'A bat hits a ball.',fig:f=>{ ph(f,v=>2.9*Math.exp(-((v-2.75)**2)/1.1),'force in N','time in s','F'); }},
    {h:'Work of a gas',eq:'W=\\int P\\,\\dd V',x:'It pushes a piston out.',fig:f=>{ ph(f,v=>3.1/(1+v*.55),'pressure in Pa','volume in m^3','A'); }}],
    {es:44,after:'**Multiply the units of the two axes**, and you know what the area means: N × m = J, N × s = kg m/s, Pa × m^3 = J.'}),

  ex('17.8','How far does the scooter still roll?','A scooter brakes. Its speed falls as *v* = 12 − 3*t*^2, in m/s and s.|When does it stop, and how far has it rolled by then?',
    [['12-3t^2=0\\quad\\to\\quad t=2\\u s','It stops when *v* = 0.'],['x=\\int_0^2(12-3t^2)\\,\\dd t','Distance is the area under the speed curve.'],['=\\Bigl[12t-t^3\\Bigr]_0^2=24-8=16','Integrate and put in the limits.']],
    'It stops after 2 s and 16 m',{topic:'Distance from speed',es:44,chk:'At a steady 12 m/s it would be 24 m. Here it is two thirds of that: a parabola once more.',num:[[12*2-8,16],[24*2/3,16]]},
    f=>{ const g=v=>12-3*v*v,m=mini(f,120,50,420,330,null,{xr:[0,2.3],yr:[0,13]}); fill(f,m,g,0,2,'E',.55); mini(f,120,50,420,330,g,{xr:[0,2.3],yr:[0,13],to:2,bare:true,c:'V',w:9}); f.t(m.X(.85),m.Y(4.6),'16 m',{s:54,b:true,c:'E'}); f.t(88,m.Y(12),'12',{s:32,b:true,c:'V'}); f.t(m.X(2),414,'2',{s:32,b:true}); f.t(300,418,'time in s',{s:28}); f.t(290,30,'speed in m/s',{s:28}); f.t(660,220,'*v* = 12 − 3*t*^2',{s:32,b:true,c:'V'}); }),

  steps('17.8','A rate that depends on the amount: here *e* is born',[
    ['\\frac{\\dd N}{\\dd t}=-\\lambda N','The more there is, the faster it decays.'],
    ['\\frac{\\dd N}{N}=-\\lambda\\,\\dd t','Bring all the *N* to one side and the *t* to the other.'],
    ['\\ln N=-\\lambda t+C','Integrate both sides.'],
    ['C=\\ln N_0','At the start, *t* = 0, the amount is *N*_0.'],
    ['N=N_0\\,e^{-\\lambda t}','Undo the logarithm with *e*.','res']],
    {extra:true,topic:'A first differential equation',es:42,ew:460},
    f=>{ const l=.55,A=f.axes({x:96,y:144,w:456,h:576,xr:[0,5.2],yr:[0,1.15],xt:[],yt:[[1,'*N*_0']],xl:'{L:time}',grid:false,xld:36}); for (let i=0;i<8;i++) for (let j=1;j<=8;j++) { const t=.35+i*.62,N=j*.13,sx=456/5.2,sy=576/1.15,a=Math.atan2(l*N*sy,sx),x=A.X(t),y=A.Y(N),q=19; f.line(x-q*C(a),y-q*S(a),x+q*C(a),y+q*S(a),{s:'V',w:4,o:.55}); } for (const k of [.66,.33]) A.fn(t=>k*Math.exp(-l*t),{from:0,to:5,c:'g3',w:5}); A.fn(t=>Math.exp(-l*t),{from:0,to:5,c:'F',w:10}); A.dot(0,1,{c:'F',r:13}); f.t(320,850,'Each green dash is the slope<br>the equation asks for. The curve<br>simply follows them.',{s:30}); })
  ]};
// one small graph with its area, for the physics cards
function ph(f,g,yl,xl,c) { const o={xr:[0,6],yr:[0,3.4]},m=mini(f,46,64,290,262,null,o); fill(f,m,g,.0,5.5,'E',.55); mini(f,46,64,290,262,g,{...o,from:0,to:5.5,c,bare:true}); f.t(196,30,yl,{s:26,b:true}); f.t(196,362,xl,{s:26,b:true}); }
