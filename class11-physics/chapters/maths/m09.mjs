import {stop,split,steps,cards,ex} from '../../build/kit.mjs';
import {pale} from '../../build/mfig.mjs';
export default {
  hindi:{'9':'द्विघात समीकरण'}, stops:{'9':'parabolas'},
  toc:[['9','Quadratic equations'],['9.1','The parabola'],['9.2','Solving by factorising'],['9.3','Completing the square'],['9.4','The quadratic formula'],['9.5','The discriminant'],['9.6','Sum and product of the roots'],['9.7','Largest and smallest value'],['9.8','Complex numbers']],
  slides:[
  stop('9','20 m of rope. Can it fence 24 m^2? And 26 m^2?','The rope goes once round a rectangle. You choose the shape.|- both are possible|- only 24 m^2|- neither',
    'Only 24 m^2, as 4 m by 6 m. The best rectangle is the square, 5 m by 5 m, and even that holds only 25 m^2.',{used:[2,3]},
    f=>{ const u=48,y=576; let x=96; [[1,9],[2,8],[3,7]].forEach(([a,b])=>{ f.rect(x,y-b*u,a*u,b*u,{f:pale('E',.7),s:'A',w:8}); f.t(x+a*u/2,y+40,`${a} m`,{s:30,c:'L',b:true}); f.t(x+a*u/2,y-b*u-34,`${a*b} m^2`,{s:34,b:true,c:'E'}); f.t(x+a*u+14,y-b*u/2,`${b} m`,{s:28,c:'F',b:true,a:'s'}); x+=a*u+112; }); f.rect(x+20,y-6*u,4*u,6*u,{f:'none',s:'A',w:8,d:true}); f.t(x+20+2*u,y-3*u,'?',{s:110,b:true}); f.t(528,740,'The rope is 20 m long each time.<br>The area is not the same.',{s:34}); }),

  split('9.1','Every quadratic draws a parabola',
    'In *y* = *ax*^2 + *bx* + *c* the *x* is squared, and nothing higher. The graph is a **parabola**.|It has one lowest or highest point, the **vertex**, and is the same on both sides of it.|The **zeros** are where it meets the *x*-axis. Solving *ax*^2 + *bx* + *c* = 0 means finding them.',
    {eq:'y=x^2-4x+3=(x-1)(x-3)',es:42,un:'*c* is the value at *x* = 0. Here the graph starts at 3 on the *y*-axis.'},
    f=>{ const A=f.axes({x:96,y:96,w:576,h:768,xr:[-1,5],yr:[-2,6],xt:[4],yt:[-1,1,2,5],xl:'{L:x}',yl:'{F:y}',grid:false}); const p=x=>x*x-4*x+3; A.seg(2,-1.8,2,6,{c:'V',w:4}); A.fn(p,{from:-.64,to:4.64,c:'F'}); A.dot(1,0,{c:'L',r:13}); A.dot(3,0,{c:'L',r:13}); A.dot(2,-1,{c:'V',r:13}); A.dot(0,3); A.t(1,0,'1',{dx:26,dy:-30,s:34,b:true,c:'L'}); A.t(3,0,'3',{dx:-26,dy:-30,s:34,b:true,c:'L'}); A.t(0,3,'3',{dx:32,dy:-8,s:34,b:true}); A.t(2,-1,'vertex (2, −1)',{dx:24,dy:38,s:30,b:true,c:'V',a:'s'});
      const I=(y,a,t)=>{ const q=[]; for (let i=0;i<=40;i++) { const u=-1+i/20; if (Math.abs(a*u*u)<=1.02) q.push([850+u*90,y+(a>0?60:-60)-a*u*u*120]); } f.curve(q,{s:'F',w:6}); f.t(850,y+104,t,{s:30,b:true}); }; I(170,1,'*a* = 1'); I(450,4,'*a* = 4: steeper'); I(730,-1,'*a* = −1: upside down'); }),

  steps('9.2','A product is zero only if a factor is zero',[['x^2=6x-8','Bring everything to one side, so that the other side is 0.'],['x^2-6x+8=0','Now look for two numbers with sum 6 and product 8.'],['(x-2)(x-4)=0','They are 2 and 4. One of the two brackets must be zero.'],['x=2\\quad\\text{or}\\quad x=4','Two solutions, the two zeros of the parabola.','res'],['x^2=5x\\ \\Rightarrow\\ x(x-5)=0\\ \\Rightarrow\\ x=0\\text{ or }5','Never divide by *x*. You would lose the solution 0.']],{es:44,ew:600},
    f=>{ const A=f.axes({x:48,y:96,w:528,h:768,xr:[0,5.5],yr:[-2,6],xt:[1,3,5],yt:[2,4],xl:'{L:x}',yl:'{F:y}',grid:false}); A.fn(x=>x*x-6*x+8,{from:.55,to:5.45,c:'F'}); A.dot(2,0,{c:'L',r:14}); A.dot(4,0,{c:'L',r:14}); A.t(2,0,'2',{dx:30,dy:-32,s:40,b:true,c:'L'}); A.t(4,0,'4',{dx:-30,dy:-32,s:40,b:true,c:'L'}); A.t(3.1,4.6,'*x*^2 − 6*x* + 8',{s:34,b:true,c:'F'}); }),

  split('9.3','Complete the square: add the missing corner',
    '*x*^2 + 6*x* is a square and a strip. Cut the strip in half and lay the halves at two sides. Now only a corner is missing: 3 × 3 = **9**.|Solve *x*^2 + 6*x* = 16. Add 9 on both sides: (*x* + 3)^2 = 25.|So *x* + 3 = 5 or *x* + 3 = −5, and *x* = 2 or *x* = −8. Do not forget the negative root.',
    {eq:'x^2+px+\\left(\\frac p2\\right)^{2}=\\left(x+\\frac p2\\right)^{2}',es:44,un:'Take half of the number in front of *x* and square it.'},
    f=>{ const a=432,b=144,x=216,y=144; f.rect(x,y,a,a,{f:pale('L',.6),s:'g4',w:4}); f.rect(x+a,y,b,a,{f:pale('E',.65),s:'g4',w:4}); f.rect(x,y+a,a,b,{f:pale('E',.65),s:'g4',w:4}); f.rect(x+a,y+a,b,b,{f:'Y',s:'K',w:5,d:true}); f.m(x+a/2,y+a/2,'x^2',{s:90}); f.m(x+a+b/2,y+a/2,'3x',{s:56}); f.m(x+a/2,y+a+b/2,'3x',{s:56}); f.t(x+a+b/2,y+a+b/2,'+ 9',{s:50,b:true}); f.dim(x,y-28,x+a,y-28,'*x*',{c:'K',s:38}); f.dim(x+a,y-28,x+a+b,y-28,'3',{c:'K',s:36}); f.dim(x-28,y+a,x-28,y,'*x*',{c:'K',s:38}); f.dim(x-28,y+a+b,x-28,y+a,'3',{c:'K',s:36}); f.m(528,820,'x^2+6x+9=(x+3)^2',{s:60}); }),

  steps('9.4','Completing the square once for all: the formula',[['ax^2+bx+c=0','This is every quadratic at once. *a* is not 0.'],['x^2+\\frac bax=-\\frac ca','Divide by *a* and move the constant over.'],['x^2+\\frac bax+\\L{\\frac{b^2}{4a^2}}=\\L{\\frac{b^2}{4a^2}}-\\frac ca','Add the missing corner: half of *b*/*a*, squared.'],['\\left(x+\\frac{b}{2a}\\right)^{2}=\\frac{b^2-4ac}{4a^2}','The left side is a perfect square. Put the right side over 4*a*^2.'],['x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}','Take the root, with both signs. Learn this line like your phone number.','res']],{es:42,ew:760}),

  cards('9.5','One number tells you how many solutions there are',[
    {h:'*D* > 0: two zeros',x:'*x*^2 − 6*x* + 8 = 0 has *D* = 36 − 32 = 4.',fig:f=>para(f,-1)},
    {h:'*D* = 0: one zero, counted twice',x:'*x*^2 − 6*x* + 9 = 0 has *D* = 36 − 36 = 0. The graph only touches the axis.',fig:f=>para(f,0)},
    {h:'*D* < 0: no real zero',x:'*x*^2 − 6*x* + 10 = 0 has *D* = 36 − 40 = −4. No real number has a negative square.',fig:f=>para(f,1)}],
    {text:'The part under the root, *D* = *b*^2 − 4*ac*, is the **discriminant**.',after:'If *D* is a perfect square, as in the first case, the roots are neat and factorising would have worked.'}),

  split('9.6','The roots hide in the coefficients',
    'Multiply out (*x* − *p*)(*x* − *q*) and you get *x*^2 − (*p* + *q*)*x* + *pq*. So the middle number is the **sum** of the roots with a minus, and the last one is their **product**.|Use it to check: 2*x*^2 − 7*x* + 3 = 0 has the roots 3 and ½. Their sum is 3.5 = 7/2, their product 1.5 = 3/2.|Use it backwards: the roots should be 2 and 5? Write *x*^2 − 7*x* + 10 = 0.',
    {eq:'x_1+x_2=-\\frac ba\\qquad x_1x_2=\\frac ca',es:44},
    f=>{ const A=f.axes({x:96,y:96,w:864,h:768,xr:[-1,8],yr:[-3,5],xt:[1,3,4,6,7],yt:[-2,-1,1,2,3,4],xl:'{L:x}',yl:'{F:y}',grid:false}); A.seg(3.5,-2.25,3.5,5,{c:'V',w:4}); A.fn(x=>x*x-7*x+10,{from:.81,to:6.19,c:'F'}); A.dot(2,0,{c:'L',r:14}); A.dot(5,0,{c:'L',r:14}); A.t(2,0,'2',{dx:30,dy:-32,s:40,b:true,c:'L'}); A.t(5,0,'5',{dx:-30,dy:-32,s:40,b:true,c:'L'}); f.tag(A.X(3.5),A.Y(3.2),'middle: 7/2 = 3.5',{s:30,c:'V',sc:'V'}); A.t(6.05,2.6,'2 + 5 = **7**<br>2 × 5 = **10**',{s:38,dx:110}); f.m(528,876,'x^2-7x+10=0',{s:48}); }),

  split('9.7','The vertex is the largest or the smallest value',
    'Back to the rope. Sides *x* and 10 − *x* give the area *A* = 10*x* − *x*^2. Complete the square: *A* = 25 − (*x* − 5)^2.|A square is never negative. So *A* can never pass **25**, and reaches it at *x* = 5. The line 24 is met twice, the line 26 never.|**Sign:** a parabola that opens upwards is negative only **between** its zeros. So *x*^2 − 4*x* + 3 < 0 means 1 < *x* < 3.',
    {eq:'x_{\\text{vertex}}=-\\frac{b}{2a}',es:46,un:'It lies half-way between the zeros.'},
    f=>{ const A=f.axes({x:144,y:96,w:720,h:720,xr:[0,10],yr:[0,30],xt:[2,4,5,6,8,10],yt:[5,10,15,20],xl:'{L:side x in m}',yl:'{E:area in m}^2',grid:false}); A.area(x=>x*(10-x),{c:'E',o:.14}); A.fn(x=>x*(10-x),{c:'E'}); A.seg(0,24,10,24,{c:'V',w:5,d:false}); A.seg(0,26,10,26,{c:'F',w:5,d:false}); A.seg(4,0,4,24); A.seg(6,0,6,24); A.dot(4,24); A.dot(6,24); A.dot(5,25,{r:12,c:'E'}); A.t(0,24,'24',{dx:-16,dy:12,s:28,b:true,c:'V',a:'e'}); A.t(0,26,'26',{dx:-16,dy:-10,s:28,b:true,c:'F',a:'e'}); A.t(5,28.4,'largest: 25 m^2',{s:34,b:true,c:'E'}); A.t(8.9,20.6,'*A* = *x*(10 − *x*)',{s:34,b:true,c:'E'}); }),

  split('9.8','When *D* is negative, a new number helps out',
    'No real number has the square −1. So we invent one and call it *i*: *i*^2 = −1.|Now **every** quadratic has solutions. *x*^2 − 4*x* + 13 = 0 gives *x* = 2 ± 3*i*.|A **complex number** *a* + *bi* is a point in a plane. Two of them add like arrows. Multiply by *i*, and the arrow turns by 90°. That is why engineers use them for waves and alternating current.',
    {eq:'|a+bi|=\\sqrt{a^2+b^2}',es:42,un:'(3 + 2*i*) × *i* = 3*i* + 2*i*^2 = −2 + 3*i*.',extra:true,topic:'Complex numbers'},
    f=>{ const A=f.axes({x:144,y:96,w:768,h:768,xr:[-3.5,4.5],yr:[-3,5],xt:[-3,-2,-1,1,2,3,4],yt:[[-2,'−2*i*'],[-1,'−*i*'],[1,'*i*'],[2,'2*i*'],[3,'3*i*'],[4,'4*i*']],xl:'real part',yl:'imaginary part',grid:false}); const O=[A.X(0),A.Y(0)]; f.v(...O,3*96,-2*96,'L',null,{w:8}); f.v(...O,-2*96,-3*96,'F',null,{w:8}); A.seg(3,0,3,2); A.t(3,2,'3 + 2*i*',{dx:24,dy:-30,s:38,b:true,c:'L'}); A.t(-2,3,'−2 + 3*i*',{dx:-20,dy:-36,s:38,b:true,c:'F'}); f.ang(...O,144,34,124,'× *i*',{c:'A',off:40,s:38,w:6}); f.right(...O,33.7,34,{c:'A'}); }),

  ex('9.2','Twice at the same height','You throw a ball straight up at 20 m/s. After *t* seconds its height is *h* = 20*t* − 5*t*^2, in metres.|When is it 15 m high?',
    [['20\\L t-5\\L t^2=15','Put in the height.'],['\\L t^2-4\\L t+3=0','Bring everything to one side and divide by 5.'],['(\\L t-1)(\\L t-3)=0\\ \\Rightarrow\\ \\L t=1\\text{ or }\\L t=3','Two numbers with sum 4 and product 3.']],
    'After 1 s on the way up, after 3 s on the way down',{topic:'Two answers, both real',es:44,chk:'20 − 5 = 15 and 60 − 45 = 15. Half-way between, at 2 s, the ball is at its top: 20 m.',num:[[20*1-5,15],[20*3-45,15],[20*2-20,20]]},
    f=>{ const A=f.axes({x:110,y:60,w:600,h:320,xr:[0,4.2],yr:[0,22],xt:[1,2,3,4],yt:[5,10,15,20],xl:'{L:t in s}',yl:'{F:height in m}',grid:false}); A.fn(t=>20*t-5*t*t,{from:0,to:4,c:'F'}); A.seg(0,15,3,15); A.seg(1,0,1,15); A.seg(3,0,3,15); A.dot(1,15,{c:'L',r:12}); A.dot(3,15,{c:'L',r:12}); A.dot(2,20); })
  ]};
function para(f,k) { const Y=270, X=x=>266+(x-3)*96; f.line(40,Y,478,Y,{s:'K',w:4,cap:'butt'}); f.head(490,Y,0,'K',9); const q=[]; for (let i=0;i<=60;i++) { const x=1+i/15; q.push([X(x),Y-((x-3)**2+k)*58]); } f.curve(q.filter(p=>p[1]>30),{s:'F',w:8}); if (k<0) { f.circ(X(2),Y,13,{f:'L',s:'P',w:3}); f.circ(X(4),Y,13,{f:'L',s:'P',w:3}); } if (k===0) f.circ(X(3),Y,13,{f:'L',s:'P',w:3}); }
