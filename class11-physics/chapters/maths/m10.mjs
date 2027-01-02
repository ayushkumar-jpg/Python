import {stop,split,steps,cards,ex} from '../../build/kit.mjs';
import {bars,tiles,pale,live} from '../../build/mfig.mjs';
export default {
  hindi:{'10':'अनुक्रम और श्रेणी'}, stops:{'10':'AP, GP, binomial'},
  toc:[['10','Sequences and series'],['10.1','Arithmetic progression'],['10.2','The sum of an AP'],['10.3','Geometric progression'],['10.4','The sum of a GP'],['10.5','Infinite geometric series'],['10.6','Special sums and means'],['10.7','The binomial theorem'],['10.8','The approximation for small x']],
  slides:[
  stop('10','1 + 2 + 3 + … + 100. Can you do it in ten seconds?','No calculator. Do not add from left to right. Look at both ends at once.',
    '5050. The ends pair up: 1 + 100, 2 + 99, 3 + 98 … Each pair makes 101, and there are 50 pairs.',{used:[2,8]},
    f=>{ const y=560, L=[[1,110],[2,220],[3,330]], R=[[98,726],[99,836],[100,946]]; for (const [v,x] of [...L,...R]) { f.rect(x-50,y-50,100,100,{f:'P',s:'g4',w:4,r:10}); f.t(x,y,String(v),{s:44,b:true}); } f.t(528,y,'… …',{s:52,b:true}); [[110,946,360,'L'],[220,836,250,'F'],[330,726,140,'V']].forEach(([a,b,h,c])=>f.path(`M${a} ${y-62}C${a} ${y-62-h*1.33} ${b} ${y-62-h*1.33} ${b} ${y-62}`,{s:c,w:6})); f.t(528,720,'The story goes that Gauss did this at primary school,<br>before his teacher had sat down again.',{s:32}); }),

  split('10.1','An arithmetic progression adds the same step',
    '3, 7, 11, 15, 19 … Each term is 4 more than the one before. The start is *a* = 3, the **common difference** is *d* = 4.|To reach the *n*th term you take *n* − 1 steps. The 20th term is 3 + 19 × 4 = 79.|Plotted, the terms lie on a straight line. Its slope is *d*.',
    {eq:'a_n=a+(n-1)\\,d',es:52,un:'Three numbers in AP? The middle one is the average of its neighbours.'},
    f=>{ const y=816,u=36; f.line(72,y,1000,y,{s:'g4',w:5,cap:'butt'}); [3,7,11,15,19].forEach((v,i)=>{ const x=120+i*168; f.rect(x,y-v*u,144,v*u,{f:pale('L',.62),s:'L',w:4}); if (i) { f.rect(x,y-v*u,144,4*u,{f:pale('V',.45),s:'V',w:4}); f.t(x+72,y-v*u+2*u,'+ 4',{s:34,b:true,c:'V'}); } f.t(x+72,y-v*u-32,String(v),{s:44,b:true}); f.t(x+72,y+36,['1st','2nd','3rd','4th','5th'][i],{s:28}); }); f.dim(92,y,92,y-3*u,'*a*',{c:'L',s:34}); }),

  split('10.2','Turn the staircase over and add it to itself',
    'How much is 3 + 7 + 11 + 15 + 19? Build the staircase, and a second one upside down on top.|Every column now has the same height, 3 + 19 = 22. Five columns make 5 × 22 = 110. That is **twice** the sum, so the sum is 55.|First plus last, times the number of terms, divided by 2.',
    {eq:'S_n=\\frac n2\\,(a_1+a_n)=\\frac n2\\left[2a+(n-1)d\\right]',es:36,un:'For 1 to 100: 100/2 × 101 = 5050.'},
    f=>{ const y=816,u=32; f.line(72,y,1000,y,{s:'g4',w:5,cap:'butt'}); [3,7,11,15,19].forEach((v,i)=>{ const x=144+i*144, w=22-v; f.rect(x,y-v*u,144,v*u,{f:pale('L',.55),s:'L',w:4}); f.t(x+72,y-v*u/2,String(v),{s:42,b:true,c:'L'}); f.rect(x,y-22*u,144,w*u,{f:pale('F',.65),s:'F',w:4}); f.t(x+72,y-22*u+w*u/2,String(w),{s:42,b:true,c:'F'}); }); f.dim(112,y,112,y-22*u,'22',{c:'K',s:38}); f.dim(144,y+30,864,y+30,'5 terms',{c:'K',s:34,side:-1}); }),

  split('10.3','A geometric progression keeps multiplying',
    'A bacterium divides every 20 minutes: 1, 2, 4, 8, 16 … The **common ratio** is *r* = 2.|After one hour there are 8. After 5 hours, 15 divisions, there are already 2^15 = 32~768.|If *r* is less than 1, the terms shrink: 80, 40, 20, 10 … In both cases the change is proportional to what is there.',
    {eq:'a_n=a\\,r^{\\,n-1}',es:56,un:'Three numbers in GP? The middle one squared is the product of its neighbours.'},
    f=>{ const Y=[90,262,434,606,778]; for (let k=0;k<5;k++) { const n=2**k, w=880/n; for (let i=0;i<n;i++) { const x=40+w*(i+.5); if (k<4) for (const s of [-1,1]) f.line(x,Y[k]+22,x+s*w/4,Y[k+1]-22,{s:'g3',w:4}); } } for (let k=0;k<5;k++) { const n=2**k, w=880/n; for (let i=0;i<n;i++) f.ell(40+w*(i+.5),Y[k],k===4?21:30,k===4?16:21,{f:pale('V',.45),s:'V',w:4}); f.t(996,Y[k],String(n),{s:44,b:true}); } f.t(480,870,'one row is 20 minutes',{s:30}); }),

  steps('10.4','Multiply by *r*, subtract, and almost everything cancels',[['S=a+\\L{ar+ar^2+\\cdots+ar^{n-1}}','Write out the sum of the first *n* terms.'],['rS=\\L{ar+ar^2+\\cdots+ar^{n-1}}+ar^{n}','Multiply every term by *r*. The blue part comes again.'],['rS-S=ar^{n}-a','Subtract. Only the last and the first term survive.'],['S=\\frac{a\\,(r^{n}-1)}{r-1}','Divide by *r* − 1. This needs *r* ≠ 1.','res'],['3+6+\\cdots+48=\\frac{3\\,(2^5-1)}{2-1}=93','Test it with *a* = 3, *r* = 2 and five terms.']],{es:42,ew:640},
    f=>{ const y=760,u=6.2; f.line(40,y,600,y,{s:'g4',w:4,cap:'butt'}); [1,2,4,8,16,32,64].forEach((v,i)=>{ f.rect(60+i*76,y-v*u,60,v*u,{f:pale('V',.5),s:'V',w:3}); f.t(90+i*76,y-v*u-26,String(v),{s:30,b:true}); }); f.t(320,110,'1 + 2 + 4 + … + 64 = **127**',{s:34}); f.t(320,170,'always 1 less than the next term, 128',{s:28}); f.t(320,840,'The grains on a chessboard:<br>2^64 − 1 ≈ 1.8 × 10^19',{s:30}); }),

  split('10.5','Endlessly many terms can have a finite sum',
    'Paint half of a square, then half of what is left, then half of the rest, and so on. You never leave the square, and the unpainted rest shrinks to nothing. So ½ + ¼ + ⅛ + … = **1**.|It works whenever each term is smaller than the one before by a fixed factor: −1 < *r* < 1. Then *r*^{*n*} dies out and the sum formula becomes short.',
    {eq:'S_\\infty=\\frac{a}{1-r}\\qquad |r|<1',es:50,un:'0.999… = 0.9 + 0.09 + … = 0.9/(1 − 0.1) = 1.'},
    f=>{ let x=144,y=88,w=768,h=768; const C=['L','F','V','A','E'], T=['½','¼','⅛','1/16','1/32','1/64']; for (let i=0;i<12;i++) { const v=i%2===0; f.rect(x,y,v?w/2:w,v?h:h/2,{f:pale(C[i%5],.5),s:'P',w:i<7?4:2}); if (i<6) f.t(x+(v?w/4:w/2),y+(v?h/2:h/4),T[i],{s:[90,80,64,44,34,26][i],b:true}); if (v) { x+=w/2; w/=2; } else { y+=h/2; h/=2; } } f.rect(144,88,768,768,{f:'none',s:'g5',w:6}); f.t(528,898,'the whole square is 1',{s:30}); }),

  cards('10.6','Three famous sums, each with its picture',[
    {h:'Odd numbers build squares',eq:'1+3+5+7=4^2=16',x:'The first *n* odd numbers add up to *n*^2.',fig:f=>{ const z=72,x=122,y=60,C=['L','V','A','F']; tiles(f,x,y,4,4,z,(c,r)=>C[Math.max(c,r)],{t:.5}); ['1','3','5','7'].forEach((t,i)=>f.t(x+i*z+z/2,y+i*z+z/2,t,{s:36,b:true})); }},
    {h:'A staircase is half a rectangle',eq:'1+2+3+4=\\frac{4\\times5}{2}',x:'In general *n*(*n* + 1)/2.',fig:f=>{ const z=60,x=120,y=62; tiles(f,x,y,5,4,z,(c,r)=>c<=r?'L':'F',{t:.55}); f.dim(x,y+4*z+26,x+5*z,y+4*z+26,'5',{c:'K',side:-1}); f.dim(x-22,y+4*z,x-22,y,'4',{c:'K'}); }},
    {h:'Cubes build a square too',eq:'1^3+2^3+3^3=(1+2+3)^2',x:'In general [*n*(*n* + 1)/2]^2.',fig:f=>{ const z=52,x=110,y=44,B=i=>i<1?0:i<3?1:2,C=['L','V','A']; tiles(f,x,y,6,6,z,(c,r)=>C[Math.max(B(c),B(r))],{t:.5}); f.t(x+z/2,y+z/2,'1',{s:32,b:true}); f.t(x+2*z,y+2*z,'8',{s:36,b:true,bg:pale('V',.5)}); f.t(x+4.5*z,y+4.5*z,'27',{s:36,b:true}); }}],
    {es:38,after:'Squares need their own formula: 1^2 + 2^2 + … + *n*^2 = *n*(*n* + 1)(2*n* + 1)/6. For *n* = 4 it gives 4 × 5 × 9/6 = 30.'}),

  split('10.6','Proof by dominoes:¦true for every number',
    'Do the first *n* odd numbers always add up to *n*^2? You cannot test endlessly many cases. Two steps are enough.|1. **The first domino falls.** 1 = 1^2.|2. **Each one knocks over the next.** If the first *n* of them make *n*^2, then the next odd number, 2*n* + 1, makes (*n* + 1)^2.|So they all fall. This is **mathematical induction**.',
    {eq:'n^2+(2n+1)=(n+1)^2',topic:'Mathematical induction'},
    f=>{ const h=168,w=26,s=88,N=14,x0=118,y=372,H=Math.asin((s-w)/h); // each domino turns about its lower right corner and leans on the next one
      const row=p=>{ const a=Array(N).fill(0), k=Math.floor(p); if (k<N) a[k]=H*(p-k)**1.6; for (let i=Math.min(k,N)-1;i>=0;i--) { const t=i+1<N?a[i+1]:Math.acos(w/s); a[i]=t+Math.asin(Math.max(-1,(s*Math.cos(t)-w)/h)); } return a.map((t,i)=>{ const X=x0+i*s,S=Math.sin(t),C=Math.cos(t); return `M${X} ${y}L${X+h*S} ${y-h*C}L${X+h*S-w*C} ${y-h*C-w*S}L${X-w*C} ${y-w*S}Z`; }).join(''); };
      live(f,0,u=>row(Math.max(0,Math.min(N,((u+.34)%1-.08)/.62*N))),8,{f:pale('L',.45),s:'g5',w:4,n:50}); f.line(0,y+3,1056,y+3,{s:'g4',w:6}); for (let i=0;i<10;i++) f.t(x0+i*s-w/2,y+38,i<9?String(i+1):'…',{s:30,b:true}); f.line(96,480,960,480,{s:'g3',w:3,d:true});
      const z=52; tiles(f,150,560,5,5,z,(c,r)=>c<4&&r>0?'L':'F'); f.t(470,600,'the next odd number: 9 = 2 × 4 + 1',{s:30,b:true,c:'F',a:'s'}); f.t(470,700,'so far: 1 + 3 + 5 + 7 = 4^2',{s:30,b:true,c:'L',a:'s'}); f.t(470,790,'together: 5^2 = 25',{s:34,b:true,a:'s'}); }),

  split('10.6','Three ways to be in the middle',
    'Between 16 and 4 lie three different **means**.|- **Arithmetic** mean: half the sum, 10.|- **Geometric** mean: root of the product, √64 = 8.|- **Harmonic** mean: twice the product over the sum, 128/20 = 6.4. You met it with the average speed.|In the semicircle the radius is the longest of the three. So AM ≥ GM ≥ HM, always.',
    {eq:['\\L{\\frac{a+b}{2}}\\ \\ge\\ \\V{\\sqrt{ab}}\\ \\ge\\ \\F{\\frac{2ab}{a+b}}'],es:46,un:'All three are equal only when *a* = *b*.',topic:'AM, GM and HM'},
    f=>{ const y=624,x0=128,u=40,C=[528,y],P=[768,y-320],F=[768,y],H=[P[0]-.64*240,P[1]+.64*320]; f.path(`M${x0} ${y}A400 400 0 0 1 ${x0+800} ${y}Z`,{f:'P',s:'g4',w:5}); f.line(...C,...H,{s:'L',w:9}); f.line(...P,...H,{s:'F',w:9}); f.line(...P,...F,{s:'V',w:9}); f.line(...H,...F,{s:'g4',w:3,d:true}); f.right(...H,-36.9,24); f.right(...F,90,26); f.circ(...C,9,{f:'K'}); f.dim(x0,y+34,768,y+34,'*a* = 16',{c:'K',side:-1,s:34}); f.dim(768,y+34,928,y+34,'*b* = 4',{c:'K',side:-1,s:34}); f.t(780,500,'GM = 8',{s:30,b:true,c:'V',a:'s'}); f.t(600,340,'HM = 6.4',{s:36,b:true,c:'F',a:'e'}); f.t(516,520,'AM = 10,<br>the whole radius',{s:34,b:true,c:'L',a:'e'}); f.t(528,800,'Radius 10. Height 8. And 6.4 is the part of the radius<br>above the foot of the perpendicular.',{s:30}); }),

  split('10.7','Pascal’s triangle multiplies out any power',
    'In (*a* + *b*)^4 you choose *a* or *b* from each of four brackets. **Six** of the choices give *a*^2*b*^2: the middle number in row 4.|Each number is the sum of the two above it: 4 + 6 = 10.|The powers of *a* fall, the powers of *b* rise. Together they always make *n*.',
    {eq:['(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4',['(a+b)^n=\\sum_{r=0}^{n}\\binom nr a^{n-r}b^{r}',40]],es:32,un:'The symbol is read “*n* choose *r*”. Stop 20 counts it.'},
    f=>{ const R=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]], dx=148, P=(n,k)=>[556+(k-n/2)*dx,100+n*142]; const [a,b]=P(4,1),[c,d]=P(4,2),[e,g]=P(5,2); f.line(a,b,e,g,{s:'A',w:7}); f.line(c,d,e,g,{s:'A',w:7}); R.forEach((r,n)=>{ r.forEach((v,k)=>{ const [x,y]=P(n,k), h=(n===4&&(k===1||k===2))||(n===5&&k===2), m=n===4; f.circ(x,y,46,{f:h?'Y':m?pale('L',.7):'P',s:h?'K':m?'L':'g3',w:4}); f.t(x,y,String(v),{s:44,b:true}); }); f.t(64,100+n*142,`*n* = ${n}`,{s:28}); }); }),

  split('10.8','For small *x*, powers become simple',
    'A square plate of side 1 m grows by 2% on each side. New area: 1.02^2 = 1.0404. The two strips give 0.04. The corner, 0.0004, hardly matters.|So for small *x* you may drop *x*^2 and everything after it. This one line saves whole pages in physics, and it works for negative and fractional powers as well.',
    {eq:'(1+x)^n\\approx1+nx\\qquad |x|\\ll1',es:44,un:'The binomial approximation. It is good when *nx* is small too.'},
    f=>{ const a=432,b=36,x=96,y=72; f.rect(x,y,a,a,{f:pale('L',.65),s:'g4',w:4}); f.rect(x+a,y,b,a,{f:pale('E',.45),s:'g4',w:4}); f.rect(x,y+a,a,b,{f:pale('E',.45),s:'g4',w:4}); f.rect(x+a,y+a,b,b,{f:'F',s:'g4',w:4}); f.t(x+a/2,y+a/2,'1',{s:70,b:true}); f.t(x+a+b+20,y+a/2,'*x*',{s:42,b:true,c:'E',a:'s'}); f.t(x+a/2,y+a+b+32,'*x*',{s:42,b:true,c:'E'}); f.t(x+a+b+16,y+a+b/2,'*x*^2, forget it',{s:34,b:true,c:'F',a:'s'}); f.t(820,170,'1 + 2*x* + *x*^2<br>≈ **1 + 2*x***',{s:42}); [['','quick','exact'],['1.02^3','1.06','1.0612'],['√1.04','1.02','1.0198'],['1/1.03','0.97','0.9709']].forEach((r,i)=>{ const Y=662+i*62; if (i) f.line(200,Y-31,860,Y-31,{s:'#C9D6E4',w:3}); f.t(300,Y,r[0],{s:38,b:true}); f.t(560,Y,r[1],{s:i?38:28,c:i?'V':'K',b:!!i}); f.t(770,Y,r[2],{s:i?38:28}); }); }),

  ex('10.5','The ball that never stops bouncing','A ball falls from 10 m. Each time it bounces back to half the height before.|How far does it travel in all?',
    [['d=\\L{10}+2\\,(\\F{5}+\\F{2.5}+\\F{1.25}+\\cdots)','Down once from 10 m. After that, every height counts twice: up and down.'],['\\F{5+2.5+1.25+\\cdots}=\\frac{5}{1-\\frac12}=\\F{10}','An infinite GP with *a* = 5 and *r* = ½.'],['d=\\L{10}+2\\times\\F{10}=30\\u m','Put it together.']],
    '30 m, although there are endlessly many bounces',{topic:'An endless sum in real life',es:42,chk:'After five bounces it is 10 + 2 × 9.6875 = 29.4 m already.',num:[[10+2*5/(1-.5),30],[10+2*(5+2.5+1.25+.625+.3125),29.375]]},
    f=>{ const y=400,k=32; f.ground(y); f.line(70,y-10*k,70,y,{s:'g3',w:3,d:true}); let x=70,h=10; f.line(x,y-10*k,x,y-14,{s:'L',w:5,d:true}); f.circ(x,y-10*k,14,{f:'L'}); const p=[]; for (const [H,w] of [[5,230],[2.5,164],[1.25,116],[.625,82],[.31,58]]) { const q=[]; for (let i=0;i<=40;i++) { const u=i/40; q.push([x+w*u,y-4*H*k*u*(1-u)-4]); } f.curve(q,{s:'F',w:6}); if (H>1) f.t(x+w/2,y-H*k-32,`${H} m`,{s:30,b:true,c:'F'}); x+=w; } f.t(96,y-10*k,'10 m',{s:32,b:true,c:'L',a:'s'}); })
  ]};
