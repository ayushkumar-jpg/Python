import {stop,split,wide,steps,table,cards,ex} from '../../build/kit.mjs';
import {tiles,cubes,hop,pale} from '../../build/mfig.mjs';
export default {
  hindi:{'5':'घात और मूल'}, stops:{'5':'quick multiplying'},
  toc:[['5','Powers and roots'],['5.1','What a power is'],['5.2','Laws of exponents'],['5.3','Zero and negative powers'],['5.4','Roots as powers'],['5.5','Working with surds'],['5.6','Scientific notation'],['5.7','Numbers to know by heart']],
  slides:[
  stop('5','Fold a sheet of paper 42 times. How thick is the stack?','The sheet is 0.1 mm thick and every fold doubles it. Nobody can really fold that often, but the arithmetic does not mind.|- as thick as a book|- as high as Mount Everest|- past the Moon',
    'Past the Moon. 0.1 mm × 2^42 is about 440~000 km. The Moon is 384~000 km away.',{used:[1,7,10,12]},
    f=>{ f.rect(0,0,1056,944,{f:'#22304A'}); const R=[[80,90],[300,60],[470,190],[930,300],[640,70],[150,300],[980,520],[90,560]]; R.forEach(([x,y])=>f.circ(x,y,4,{f:'P',o:.8})); f.earth(190,800,110,{f:'#6FA8DC',land:'#4E8F5B'}); f.moon(860,150,56); f.line(262,716,818,188,{s:'#FFCB05',w:5,d:true}); f.t(660,470,'384 000 km',{s:36,b:true,c:'Y'}); [[1,'2 layers'],[2,'4'],[3,'8'],[10,'1024'],[42,'?']].forEach(([n,t],i)=>{ const y=560+i*62; f.t(700,y,`${n} fold${n>1?'s':''}`,{s:30,c:'P',a:'e'}); f.t(740,y,t,{s:32,b:true,c:n===42?'Y':'P',a:'s'}); }); }),

  cards('5.1','A power counts how often you multiply',[
    {h:'5^1 = 5, a line',x:'The **base** is the number you multiply. Here it is 5.',fig:f=>{ tiles(f,146,176,5,1,48,'L'); }},
    {h:'5^2 = 5 × 5 = 25, a square',x:'That is why we say “5 **squared**”.',fig:f=>{ tiles(f,146,80,5,5,48,'L'); }},
    {h:'5^3 = 5 × 5 × 5 = 125, a cube',x:'And “5 **cubed**”. Above the third power we run out of pictures, but not of numbers.',fig:f=>{ cubes(f,120,316,5,5,5,42,{c:'L',k:.4}); }}],
    {after:'In *a*^{*n*} the small number *n* is the **exponent**. It counts the factors: 2^10 means ten 2s multiplied together, which is 1024, not 20.'}),

  table('5.2','Five laws, and you only have to count factors',[['Law','Why','Example'],['*a*^{*m*} × *a*^{*n*} = *a*^{*m* + *n*}','*m* factors, then *n* more','2^3 × 2^4 = 2^7 = 128'],['*a*^{*m*} ÷ *a*^{*n*} = *a*^{*m* − *n*}','*n* factors cancel','10^5 ÷ 10^2 = 10^3'],['(*a*^{*m*})^{*n*} = *a*^{*mn*}','*n* rows with *m* factors each','(2^3)^2 = 2^6 = 64'],['(*ab*)^{*n*} = *a*^{*n*} *b*^{*n*}','collect every *a*, then every *b*','(2 × 5)^3 = 8 × 125 = 1000'],['(*a*/*b*)^{*n*} = *a*^{*n*}/*b*^{*n*}','*n* times on top, *n* times below','(2/3)^2 = 4/9']],
    {fs:34,cw:[34,34,32],after:'No law exists for sums: (3 + 4)^2 = 49, but 3^2 + 4^2 = 25. And different bases never merge: 2^3 × 5^2 stays as it is.'}),

  wide('5.3','Keep halving, and zero and negative powers explain themselves','Each step to the right divides by 2 and lowers the exponent by 1. Nothing stops you at 2^1. So 2^0 **must** be 1, and a negative exponent means “one over”.',{topic:'The pattern of powers of 2'},
    f=>{ const V=[['2^3','8',8],['2^2','4',4],['2^1','2',2],['2^0','1',1],['2^{−1}','½',.5],['2^{−2}','¼',.25],['2^{−3}','⅛',.125]], y=500; f.line(96,y,1380,y,{s:'g4',w:4,cap:'butt'}); V.forEach(([p,v,h],i)=>{ const x=120+i*184, H=h*38; f.rect(x,y-H,104,H,{f:pale(i<3?'L':i===3?'A':'F',.45),s:i<3?'L':i===3?'A':'F',w:4}); f.t(x+52,y-H-36,p,{s:42,b:true,c:i<3?'L':i===3?'A':'F'}); f.t(x+52,y+40,v,{s:38,b:true}); if (i<6) { f.v(x+118,y+40,52,0,'g4',null,{w:5}); f.t(x+144,y+78,'÷ 2',{s:24}); } }); f.m(1630,190,'a^0=1',{s:64}); f.t(1630,256,'for every *a* except 0',{s:26}); f.m(1630,390,'a^{-n}=\\frac{1}{a^n}',{s:64}); f.t(1630,500,'10^{−3} = 1/1000',{s:30}); }),

  split('5.4','Half a power is a root',
    'What could 2^{½} mean? By the first law 2^{½} × 2^{½} = 2^1 = 2. So it is the number that gives 2 when squared: √2.|In the picture each grey square has area 1. The tilted one is made of 4 half squares, so its area is 2 and its side is √2.|In the same way 8^{⅓} is the edge of a cube with volume 8, so it is 2.',
    {eq:'a^{1/n}=\\sqrt[n]{a}\\qquad a^{m/n}=\\left(\\sqrt[n]{a}\\right)^{m}',es:40,un:'For 8^{2/3} take the third root, 2, then square it: 4. By √ we always mean the positive root: √9 = 3.'},
    f=>{ const x=96,y=96,u=192; for (const [i,j] of [[0,0],[1,0],[0,1],[1,1]]) f.rect(x+i*u,y+j*u,u,u,{f:'g1',s:'g3',w:3}); f.poly([[x+u,y],[x+2*u,y+u],[x+u,y+2*u],[x,y+u]],{f:pale('L',.55),s:'L',w:7}); f.line(x+u,y,x+u,y+2*u,{s:'g3',w:2,d:true}); f.line(x,y+u,x+2*u,y+u,{s:'g3',w:2,d:true}); f.t(x+u+54,y+u-38,'area **2**',{s:32}); f.t(x+1.5*u+34,y+.5*u-34,'√2',{s:42,b:true,c:'L'}); f.t(x+u,y+2*u+44,'√2 = 1.414…',{s:34,b:true});
      cubes(f,620,440,2,2,2,128,{c:'F',k:.42}); f.m(790,520,'\\text{volume }8,\\;\\;\\text{edge }\\sqrt[3]{8}=2',{s:34}); f.t(528,660,'area 9, side √9 = 3',{s:32}); f.t(528,720,'area 10, side √10 = 3.162…, just a little more',{s:32}); f.t(528,800,'Most roots are irrational. Keep √2 in your work<br>and round only at the very end.',{s:30}); }),

  steps('5.5','Tidy up your roots',[['\\sqrt{72}=\\sqrt{\\L{36}\\times2}=\\L6\\sqrt2','Pull out the largest square hiding inside. Roots and products may be swapped: √(*ab*) = √*a* √*b*.'],['2\\sqrt3+5\\sqrt3=7\\sqrt3','Equal roots add like apples. But √2 + √3 stays as it is.'],['\\frac{6}{\\sqrt3}=\\frac{6\\times\\L{\\sqrt3}}{\\sqrt3\\times\\L{\\sqrt3}}=2\\sqrt3','No root at the bottom, please: multiply top and bottom by it. This is **rationalising**.'],['\\frac{1}{\\sqrt5-\\sqrt2}=\\frac{\\L{\\sqrt5+\\sqrt2}}{5-2}=\\frac{\\sqrt5+\\sqrt2}{3}','A difference at the bottom? Multiply by the sum. (*a* − *b*)(*a* + *b*) = *a*^2 − *b*^2 removes both roots.'],['\\sqrt{9+16}=\\sqrt{25}=5','A root of a **sum** does not split. 3 + 4 = 7 would be wrong.','res']],{es:42,ew:620}),

  split('5.6','One digit, then a power of ten',
    'Very large and very small numbers are hard to read. So write one digit before the point and count how far the point moved.|Point moved **left**: positive power. Moved **right**: negative power.|**To multiply,** multiply the fronts and add the powers. **To divide,** subtract them. **To add,** make the powers equal first.',
    {eq:'(3\\times10^{8})(2\\times10^{-5})=6\\times10^{3}',es:40,un:'This is **scientific notation**. The power of ten alone gives the **order of magnitude**.'},
    f=>{ const D=(x,y,s,z,p,t,c)=>{ s.split('').forEach((d,i)=>{ if (d==='.') return; f.rect(x+i*z,y,z,96,{f:'P',s:'g3',w:3}); f.t(x+i*z+z/2,y+48,d,{s:54,b:true,c:d==='0'?'S':c}); }); }; D(132,190,'384000000',88,0,'','L'); hop(f,132+9*88,132+88,182,70,'L','8 places to the left',{s:30}); f.circ(132+9*88,282,9,{f:'K'}); f.circ(132+88,282,11,{f:'L'}); f.t(528,350,'384 000 000 m = {L:3.84 × 10^8 m}',{s:40,b:true}); f.t(528,404,'from the Earth to the Moon',{s:28});
      D(220,620,'0',88,0,'','F'); D(220+88,620,'00007',88,0,'','F'); hop(f,220+88,220+6*88,612,66,'F','5 places to the right',{s:30}); f.circ(220+88,712,9,{f:'K'}); f.circ(220+6*88,712,11,{f:'F'}); f.t(528,782,'0.000 07 m = {F:7 × 10^{−5} m}',{s:40,b:true}); f.t(528,836,'the width of a hair',{s:28}); }),

  table('5.7','Worth knowing by heart',[['*n*','1','2','3','4','5','6','7','8','9','10'],['*n*^2','1','4','9','16','25','36','49','64','81','100'],['*n*^3','1','8','27','64','125','216','343','512','729','1000'],['2^{*n*}','2','4','8','16','32','64','128','256','512','1024'],['√*n*','1','1.414','1.732','2','2.236','2.449','2.646','2.828','3','3.162'],['(10 + *n*)^2','121','144','169','196','225','256','289','324','361','400'],['(20 + *n*)^2','441','484','529','576','625','676','729','784','841','900']],
    {topic:'Squares, cubes, powers and roots',fs:30,cw:[15,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5,8.5],after:'Cover a row and say it aloud. These save more exam minutes than any trick. Also useful: π ≈ 3.142, π^2 ≈ 9.87, *e* ≈ 2.718.'}),

  ex('5.6','How old is the sunlight on your face?','The Sun is 1.5 × 10^11 m away. Light travels 3.0 × 10^8 m in a second.|How long is it on its way?',
    [['t=\\frac{\\L{1.5\\times10^{11}}}{\\V{3.0\\times10^{8}}}','Time is distance divided by speed.'],['t=\\frac{1.5}{3.0}\\times10^{11-8}=0.5\\times10^{3}','Divide the fronts. Subtract the powers.'],['t=5\\times10^{2}\\u s=500\\u s','Move the point to get one digit in front.']],
    'About 500 s, a little over 8 minutes',{topic:'Powers of ten',es:42,chk:'8 minutes are 480 s. You see the Sun as it was 8 minutes ago.',num:[[1.5e11/3e8,500]]},
    f=>{ f.rect(0,0,800,470,{f:'#22304A'}); f.sun(120,235,72); f.earth(690,235,34,{f:'#6FA8DC',land:'#4E8F5B'}); f.line(236,235,640,235,{s:'#FFCB05',w:4,d:true}); f.move('M0 0L390 0',4,()=>f.circ(246,235,10,{f:'#FFE27A'})); f.t(440,180,'1.5 × 10^11 m',{s:34,b:true,c:'#9CC4FF'}); f.t(120,372,'Sun',{s:30,c:'P'}); f.t(690,310,'you',{s:30,c:'P'}); })
  ]};
