import {stop,split,wide,table,ex} from '../../build/kit.mjs';
import {tiles,lamp,venn,coin,pale} from '../../build/mfig.mjs';
export default {
  hindi:{'2':'गुणनखंड और गुणज'}, stops:{'2':'primes, HCF, LCM'},
  toc:[['2','Factors and multiples'],['2.1','Factors, multiples and primes'],['2.2','Finding the primes'],['2.3','Divisibility tests'],['2.4','Prime factorisation'],['2.5','HCF and LCM']],
  slides:[
  stop('2','When do both lamps flash together again?','One lamp flashes every 6 seconds, the other every 8 seconds. Right now they flash together.|- after 14 s|- after 24 s|- after 48 s',
    'After 24 s. It is the first number that is in both tables: 6, 12, 18, **24** and 8, 16, **24**. Its name is the lowest common multiple.',{used:[1,14]},
    f=>{ f.line(0,120,1056,120,{s:'g4',w:8}); lamp(f,312,270,6); lamp(f,744,270,8); f.t(312,430,'every 6 s',{s:34,b:true}); f.t(744,430,'every 8 s',{s:34,b:true}); const X=t=>120+t*48; f.t(528,560,'seconds from now',{s:28}); [[630,6,'lamp 1',2],[760,8,'lamp 2',2]].forEach(([y,p,t,k])=>{ f.line(X(0),y,X(16)+30,y,{s:'g3',w:5}); for (let i=0;i<=k;i++) { f.circ(X(i*p),y,17,{f:'Y',s:'K',w:4}); f.t(X(i*p),y+44,String(i*p),{s:28,b:true}); } f.t(X(16)+92,y,'?',{s:44,b:true}); }); }),

  split('2.1','Factors are the sides of a rectangle',
    'Lay 12 tiles in full rows. Every side that works is a **factor** of 12: 1, 2, 3, 4, 6 and 12.|Seven tiles give only one thin strip. A number with exactly two factors, 1 and itself, is a **prime**. Numbers with more are **composite**.|1 is neither. It has a single factor.',
    {un:'**Multiples** go the other way: 12, 24, 36, 48 … are the multiples of 12. Factors are few, multiples never end.'},
    f=>{ const z=48; tiles(f,96,96,12,1,z,'L'); f.t(740,120,'12 = 1 × 12',{s:34,b:true,a:'s'}); tiles(f,96,192,6,2,z,'L'); f.t(740,240,'12 = 2 × 6',{s:34,b:true,a:'s'}); tiles(f,96,336,4,3,z,'L'); f.t(740,408,'12 = 3 × 4',{s:34,b:true,a:'s'}); f.line(96,552,960,552,{s:'g3',w:3,d:true}); tiles(f,96,624,7,1,z,'F'); f.t(740,648,'7 = 1 × 7, prime',{s:34,b:true,c:'F',a:'s'}); tiles(f,96,720,4,2,z,(c,r)=>r===1&&c===3?null:'F',{edge:false}); f.t(740,768,'two rows: one short',{s:30,a:'s'});}),

  wide('2.2','Cross out the multiples, and the primes remain','Keep 2, cross out its other multiples. Do the same for 3, 5 and 7. What is left up to 60 is **prime**. After 3, every prime stands in row 1 or row 5.',{topic:'The sieve of Eratosthenes'},
    f=>{ const P={2:'L',3:'F',5:'V',7:'A'}, x0=110,y0=34,w=150,h=90; for (let k=1;k<=60;k++) { const c=Math.floor((k-1)/6), r=(k-1)%6, x=x0+c*w+w/2, y=y0+r*h+h/2; let q=null; for (const d of [2,3,5,7]) if (k%d===0&&k>d) { q=d; break; } const prime=k>1&&!q; if (prime) f.circ(x,y,35,{f:'Y',s:'K',w:4}); if (q) f.line(x-32,y+22,x+32,y-22,{s:P[q],w:5}); f.t(x,y,String(k),{s:34,b:prime?700:undefined,c:prime?'K':'S',free:true}); } for (let r=1;r<6;r++) f.line(x0,y0+r*h,x0+10*w,y0+r*h,{s:'#C9D6E4',w:2}); [[2,'by 2'],[3,'by 3'],[5,'by 5'],[7,'by 7']].forEach(([d,t],i)=>{ const y=170+i*76; f.line(1690,y+18,1740,y-18,{s:P[d],w:6}); f.t(1762,y,t,{s:28,b:true,a:'s'}); }); f.t(1760,104,'crossed out',{s:28}); f.circ(1716,490,24,{f:'Y',s:'K',w:4}); f.t(1762,490,'prime',{s:28,b:true,a:'s'}); }),

  table('2.3','Does it divide? Look at the digits.',[['Divisible by','Look at','Example'],['2','the last digit is even','738'],['3','the sum of the digits is a multiple of 3','471, because 4 + 7 + 1 = 12'],['4','the last two digits are a multiple of 4','1316, because 16 = 4 × 4'],['5','the last digit is 0 or 5','2035'],['6','it passes the tests for 2 and for 3','1314'],['8','the last three digits are a multiple of 8','7120, because 120 = 8 × 15'],['9','the sum of the digits is a multiple of 9','5238, because 5 + 2 + 3 + 8 = 18'],['11','add and subtract the digits in turn: 0 or a multiple of 11','2728, because 2 − 7 + 2 − 8 = −11']],
    {fs:28,cw:[15,47,38],after:'Why 3 and 9 work: 10 = 9 + 1 and 100 = 99 + 1, so 471 = 4 × 99 + 7 × 9 + (4 + 7 + 1). Only the sum of the digits is still in question.'}),

  split('2.4','Every whole number is built from primes',
    'Split 360 into any two factors, then split those again. Stop at primes.|Start with 36 × 10 or with 4 × 90: the same primes come out at the end. Each number has only one set of prime factors, like a fingerprint.',
    {eq:'360=2^3\\times3^2\\times5',es:50,un:'How many factors has 360? Add 1 to each power and multiply: 4 × 3 × 2 = 24.'},
    f=>{ const N={a:[528,110,360],b:[312,290,36],c:[768,290,10],d:[192,470,6],e:[432,470,6],g:[696,470,2],h:[864,470,5],i:[120,650,2],j:[264,650,3],k:[360,650,2],l:[504,650,3]}; for (const [p,q] of ['ab','ac','bd','be','cg','ch','di','dj','ek','el']) f.line(N[p][0],N[p][1]+30,N[q][0],N[q][1]-30,{s:'g3',w:5}); for (const k in N) { const [x,y,v]=N[k], pr=[2,3,5].includes(v); if (pr) f.circ(x,y,42,{f:'Y',s:'K',w:4}); else f.tag(x,y,String(v),{s:44,sw:4}); if (pr) f.t(x,y,String(v),{s:44,b:true}); } f.t(528,800,'360 = 2 × 2 × 2 × 3 × 3 × 5',{s:40,b:true}); }),

  split('2.5','What two numbers share, and what holds them both',
    'Sort the prime factors of 24 and 36 into two circles.|**Shared:** 2 × 2 × 3 = 12 is the **highest common factor**, the biggest number that divides both.|**Everything once:** 2 × 2 × 2 × 3 × 3 = 72 is the **lowest common multiple**, the smallest number that both divide.',
    {eq:'\\text{HCF}\\times\\text{LCM}=a\\times b',es:44,un:'12 × 72 = 864 = 24 × 36. This holds for any two numbers.'},
    f=>{ venn(f,390,666,420,270,{a:'L',b:'F',ab:'E'},{t:.8,ti:.68}); f.t(250,110,'24',{s:56,b:true,c:'L'}); f.t(806,110,'36',{s:56,b:true,c:'F'}); const C=(x,y,v)=>{ f.circ(x,y,46,{f:'Y',s:'K',w:4}); f.t(x,y,String(v),{s:46,b:true}); }; C(246,420,2); C(528,296,2); C(528,420,2); C(528,544,3); C(810,420,3); f.t(528,760,'in both: **HCF** = 2 × 2 × 3 = 12',{s:34,c:'E'}); f.t(528,826,'in the whole picture: **LCM** = 2 × 2 × 2 × 3 × 3 = 72',{s:34}); }),

  split('2.5','Euclid’s trick: cut off¦squares until nothing is left',
    'What is the HCF of 252 and 105? Take a rectangle of that size and cut off the largest squares you can.|Two squares of 105 fit, and a strip 42 wide remains. Cut squares of 42 from it, then squares of 21. Nothing is left over.|So a tile of side **21** covers the whole rectangle. That is the HCF, and you never needed the prime factors.',
    {eq:'\\text{HCF}(252,\\,105)=\\V{21}',un:'Divide, keep the remainder, divide again. The last divisor is the HCF.',topic:'HCF without prime factors'},
    f=>{ const k=3.5,x=116,y=120,q=(a,b,z,c,s)=>{ f.rect(x+a*k,y+b*k,z*k,z*k,{f:pale(c,.55),s:'P',w:5}); f.t(x+(a+z/2)*k,y+(b+z/2)*k,String(z),{s,b:true,c}); }; q(0,0,105,'L',60); q(105,0,105,'L',60); q(210,0,42,'F',44); q(210,42,42,'F',44); q(210,84,21,'V',32); q(231,84,21,'V',32); f.rect(x,y,252*k,105*k,{f:'none',s:'g5',w:6}); f.dim(x,y,x+252*k,y,'252',{c:'K',off:36,s:34}); f.dim(x,y+105*k,x,y,'105',{c:'K',off:34,s:34});
      ['252=\\L{2\\times105}+\\F{42}','105=\\F{2\\times42}+\\V{21}','42=\\V{2\\times21}+0'].forEach((t,i)=>f.m([300,300,323][i],610+i*92,t,{s:50,a:'s'})); }),

  ex('2.5','The largest tile that fits','A floor is 4.2 m long and 3 m wide. What is the largest square tile that covers it without cutting?|How many tiles are needed?',
    [['420=2^2\\times3\\times5\\times7,\\quad 300=2^2\\times3\\times5^2','Work in cm. The side of the tile must divide both 420 and 300.'],['\\text{HCF}=2^2\\times3\\times5=60','Largest side means highest common factor: take the shared primes.'],['\\frac{420}{60}\\times\\frac{300}{60}=7\\times5=35','Count the tiles along each side.']],
    'Tiles of 60 cm × 60 cm, 35 of them',{es:38,chk:'Area check: 35 × 0.36 m^2 = 12.6 m^2 = 4.2 m × 3 m.',num:[[35*.36,12.6],[4.2*3,12.6]]},
    f=>{ const z=60,x=170,y=78; tiles(f,x,y,7,5,z,(c,r)=>(c+r)%2?'L':'#F7FAFF'); f.dim(x,y+5*z+28,x+7*z,y+5*z+28,'4.2 m',{side:-1}); f.dim(x+7*z+28,y,x+7*z+28,y+5*z,'3 m',{c:'F'}); })
  ]};
