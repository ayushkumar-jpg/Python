// Drawing helpers for the maths deck. The pictures stand on squared paper with a 48 px grid, so sizes are multiples of 48 where it helps.
import {LIGHT, mix} from './colors.mjs';
const rad = d => d*Math.PI/180;
export const R = rad, G = 48;
// pale version of a colour, for areas
export const pale = (c,t=.78) => mix(LIGHT[c]||c,'#FFFFFF',t);
// cols x rows squares of size z; fill = colour or (col,row)=>colour
export function tiles(f,x,y,cols,rows,z=G,fill='L',o={}) { for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) { const k=typeof fill==='function'?fill(c,r):fill; if (k!=null) f.rect(x+c*z,y+r*z,z,z,{f:k.startsWith('#')?k:pale(k,o.t),s:o.s||'P',w:o.w??3}); } if (o.edge!==false) f.rect(x,y,cols*z,rows*z,{f:'none',s:o.edge||'g4',w:o.ew||4}); return f; }
// bar cut into equal (or given) parts; k parts are coloured
export function bar(f,x,y,w,h,parts,k,c='L',o={}) { const P=Array.isArray(parts)?parts:Array(parts).fill(1), T=P.reduce((a,b)=>a+b,0); let u=x; P.forEach((p,i)=>{ const q=w*p/T, on=typeof k==='function'?k(i):i<k?c:null; f.rect(u,y,q,h,{f:on?(o.solid?on:pale(on,o.t??.62)):'P',s:'g4',w:3}); if (o.lab) f.t(u+q/2,y+h/2,o.lab(i),{s:o.ls||28,b:true,c:o.lc}); u+=q; }); return f.rect(x,y,w,h,{f:'none',s:'g5',w:4}); }
// circle cut into n slices, k of them coloured
export function pie(f,cx,cy,r,n,k,c='L',o={}) { const a0=o.a0??90; for (let i=0;i<n;i++) { const on=typeof k==='function'?k(i):i<k?c:null, a=a0-i*360/n, b=a-360/n; if (n===1) f.circ(cx,cy,r,{f:on?pale(on,o.t??.62):'P',s:'g4',w:3}); else f.path(`M${cx} ${cy}L${cx+r*Math.cos(rad(a))} ${cy-r*Math.sin(rad(a))}A${r} ${r} 0 ${360/n>180?1:0} 1 ${cx+r*Math.cos(rad(b))} ${cy-r*Math.sin(rad(b))}Z`,{f:on?pale(on,o.t??.62):'P',s:'g4',w:3}); } return f.circ(cx,cy,r,{f:'none',s:'g5',w:4}); }
// slice of a circle from angle a to angle b (degrees, anticlockwise)
export function wedge(f,cx,cy,r,a,b,o={}) { return f.path(`M${cx} ${cy}L${cx+r*Math.cos(rad(a))} ${cy-r*Math.sin(rad(a))}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${cx+r*Math.cos(rad(b))} ${cy-r*Math.sin(rad(b))}Z`,o); }
// number line from a to b; returns the position of a number
export function nline(f,x,y,w,a,b,o={}) { const X=v=>x+(v-a)/(b-a)*w, st=o.step||1, c=o.c||'K'; f.line(x-(o.ext??30),y,x+w+(o.ext??30),y,{s:c,w:o.lw||5,cap:'butt'}); if (o.heads!==false) { f.head(x+w+(o.ext??30)+10,y,0,c,10); f.head(x-(o.ext??30)-10,y,180,c,10); } for (let v=a;v<=b+1e-9;v+=st) { const q=+v.toFixed(6), big=!o.major||Math.abs(q/o.major-Math.round(q/o.major))<1e-9; f.line(X(q),y-(big?14:8),X(q),y+(big?14:8),{s:c,w:big?4:3,cap:'butt'}); if (big&&o.lab!==false) { const t=o.lab?o.lab(q):String(q).replace('-','−'); if (t!=='') f.t(X(q),y+(o.ly||40),t,{s:o.s||28,b:o.b,c:o.lc}); } } return X; }
// a hop along a number line, from x1 to x2
export function hop(f,x1,x2,y,h,c='L',lab,o={}) { const d=Math.sign(x2-x1), m=(x1+x2)/2, k=h*1.33, t=.93, q=1-t, P=s=>{ const u=1-s; return [u*u*u*x1+3*u*u*s*(x1+(x2-x1)*.12)+3*u*s*s*(x2-(x2-x1)*.12)+s*s*s*x2, y-k*3*u*s]; }; const p=[]; for (let i=0;i<=40;i++) p.push(P(i/40*t)); f.curve(p,{s:c,w:o.w||6,d:o.d,cap:'butt'}); const [a,b]=P(t-.03); f.head(x2,y-2,Math.atan2(y-2-b,x2-a)*180/Math.PI,c,13); if (lab) f.t(m,y-h-(o.off||24),lab,{c:o.lc||c,s:o.s||30,b:true}); return f; }
// right triangle with the right angle at (x,y); legs go a to the left (or right) and b up
export function rtri(f,x,y,a,b,o={}) { const d=o.right?1:-1; f.poly([[x,y],[x+d*a,y],[x,y-b]],{f:o.f||'P',s:'g4',w:5}); f.right(x,y,d<0?90:0,o.sq||26); return f; }
// scales: pivot at (x,y); left and right = functions drawing on the pans; tilt in degrees (left side down is positive)
export function scales(f,x,y,w,tilt,left,right,o={}) { const a=rad(tilt), dx=w/2*Math.cos(a), dy=w/2*Math.sin(a), drop=o.drop||150, pw=o.pw||130; f.path(`M${x-70} ${y+drop+170}L${x+70} ${y+drop+170}L${x+14} ${y+drop+120}L${x+14} ${y}L${x-14} ${y}L${x-14} ${y+drop+120}Z`,{f:'g4'}); f.line(x-dx,y+dy,x+dx,y-dy,{s:'g5',w:14}); f.circ(x,y,20,{f:'g2',s:'g5',w:6}); for (const [s,fn] of [[-1,left],[1,right]]) { const px=x+s*dx, py=y-s*dy, q=py+drop; f.line(px,py,px-pw,q,{s:'g4',w:4}); f.line(px,py,px+pw,q,{s:'g4',w:4}); f.path(`M${px-pw-14} ${q}H${px+pw+14}Q${px+pw-20} ${q+34} ${px} ${q+34}Q${px-pw+20} ${q+34} ${px-pw-14} ${q}Z`,{f:'g3'}); fn(px,q); } return f; }
// two overlapping circles; fill: {a,b,ab,out} colours
let VID=0;
export function venn(f,x1,x2,y,r,fill={},o={}) { const id='v'+f.id+(VID++); if (o.box) { const [a,b,w,h]=o.box; f.rect(a,b,w,h,{f:fill.out?pale(fill.out,o.t??.7):'P',s:'g4',w:4,r:10}); } f.circ(x1,y,r,{f:'P'}); f.circ(x2,y,r,{f:'P'}); if (fill.a) f.circ(x1,y,r,{f:pale(fill.a,o.t??.62)}); if (fill.b) f.circ(x2,y,r,{f:pale(fill.b,o.t??.62)}); f.raw(`<clipPath id="${id}"><circle cx="${x1}" cy="${y}" r="${r}"/></clipPath><circle cx="${x2}" cy="${y}" r="${r}" fill="${fill.ab?pale(fill.ab,o.ti??.4):LIGHT.P}" clip-path="url(#${id})"/>`); f.circ(x1,y,r,{f:'none',s:o.c1||'L',w:6}); return f.circ(x2,y,r,{f:'none',s:o.c2||'F',w:6}); }
// one face of a die
export function die(f,x,y,z,n,o={}) { const q=z*.27, P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n]; f.rect(x-z/2,y-z/2,z,z,{f:o.f||'P',s:o.s||'g4',w:o.w||4,r:z*.16}); for (const [a,b] of P) f.circ(x+a*q,y+b*q,z*.095,{f:o.c||'g5'}); return f; }
// block of a x b x c unit cubes seen from the front right and above; z = edge, (x,y) = front bottom left corner
export function cubes(f,x,y,a,b,c,z=G,o={}) { const d=z*(o.k||.42), col=o.c||'L', F=pale(col,.66), T=pale(col,.84), S=pale(col,.42), ln={s:'P',w:3}; f.poly([[x,y],[x+a*z,y],[x+a*z,y-c*z],[x,y-c*z]],{f:F}); f.poly([[x,y-c*z],[x+a*z,y-c*z],[x+a*z+b*d,y-c*z-b*d],[x+b*d,y-c*z-b*d]],{f:T}); f.poly([[x+a*z,y],[x+a*z+b*d,y-b*d],[x+a*z+b*d,y-c*z-b*d],[x+a*z,y-c*z]],{f:S}); for (let i=1;i<a;i++) { f.line(x+i*z,y,x+i*z,y-c*z,ln); f.line(x+i*z,y-c*z,x+i*z+b*d,y-c*z-b*d,ln); } for (let i=1;i<c;i++) { f.line(x,y-i*z,x+a*z,y-i*z,ln); f.line(x+a*z,y-i*z,x+a*z+b*d,y-i*z-b*d,ln); } for (let i=1;i<b;i++) { f.line(x+i*d,y-c*z-i*d,x+a*z+i*d,y-c*z-i*d,ln); f.line(x+a*z+i*d,y-i*d,x+a*z+i*d,y-c*z-i*d,ln); } const e={f:'none',s:'g4',w:4}; f.poly([[x,y],[x+a*z,y],[x+a*z,y-c*z],[x,y-c*z]],e); f.poly([[x,y-c*z],[x+a*z,y-c*z],[x+a*z+b*d,y-c*z-b*d],[x+b*d,y-c*z-b*d]],e); return f.poly([[x+a*z,y],[x+a*z+b*d,y-b*d],[x+a*z+b*d,y-c*z-b*d],[x+a*z,y-c*z]],e); }
// a box with a letter in it: an unknown number. n>0 draws the same box with n dots inside
export function crate(f,x,y,z,lab,o={}) { f.rect(x-z/2,y-z/2,z,z,{f:pale(o.c||'L',.7),s:o.c||'L',w:5,r:10}); return lab?f.t(x,y,lab,{s:o.s||z*.5,b:true,c:o.c||'L'}):f; }
// a coin / counter
export function coin(f,x,y,r,lab,o={}) { f.circ(x,y,r,{f:o.f||'Y',s:o.sc||'K',w:o.w||3}); return lab!=null?f.t(x,y,String(lab),{s:o.s||r*.95,b:true,c:o.c||'K'}):f; }
// plot a sequence of bars standing on y; h = function of the index
export function bars(f,x,y,w,gap,hs,c='L',o={}) { hs.forEach((h,i)=>{ const X=x+i*(w+gap), k=typeof c==='function'?c(i):c; f.rect(X,y-h,w,h,{f:pale(k,o.t??.5),s:k,w:3}); if (o.lab) f.t(X+w/2,y-h-(o.up||22),o.lab(i),{s:o.s||26,b:true}); if (o.base) f.t(X+w/2,y+(o.dn||28),o.base(i),{s:o.bs||26}); }); return f; }
// speech bubble with its tail pointing down to (tx,ty)
export function bubble(f,x,y,w,h,tx,ty,o={}) { const r=22, m=Math.max(x+r+20,Math.min(x+w-r-60,tx-20)); f.path(`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${m+44}L${tx} ${ty}L${m} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`,{f:o.f||'P',s:o.s||'g4',w:4}); return f; }
// lamp on a wire that is lit for a moment every `dur` seconds (one short flash per round)
export function lamp(f,x,y,dur,c='#FFCB05') { f.line(x,y-150,x,y-70,{s:'g4',w:5}); f.rect(x-26,y-78,52,34,{f:'g4',r:6}); const fl=(el)=>f.raw(el.replace('/>',`><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;${(.5/dur).toFixed(3)};${(.9/dur).toFixed(3)};${(1-.35/dur).toFixed(3)};1" dur="${dur}s" repeatCount="indefinite"/></circle>`)); f.circ(x,y,62,{f:'P',s:'g4',w:5}); fl(`<circle cx="${x}" cy="${y}" r="104" fill="${c}" fill-opacity=".3"/>`); fl(`<circle cx="${x}" cy="${y}" r="59" fill="${c}"/>`); return f; }

// ---- plane geometry: points are [x,y] on the screen --------------------------------------
export const mid = (a,b,t=.5) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
export const dist = (a,b) => Math.hypot(b[0]-a[0],b[1]-a[1]);
// foot of the perpendicular from p on the line ab
export const foot = (p,a,b) => { const d=[b[0]-a[0],b[1]-a[1]], t=((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2); return [a[0]+t*d[0],a[1]+t*d[1]]; };
// point where the lines ab and cd cross
export const cross = (a,b,c,d) => { const r=[b[0]-a[0],b[1]-a[1]], s=[d[0]-c[0],d[1]-c[1]], k=r[0]*s[1]-r[1]*s[0], t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/k; return [a[0]+t*r[0],a[1]+t*r[1]]; };
// direction from p to a in degrees, anticlockwise, 0 = right
export const dir = (p,a) => Math.atan2(p[1]-a[1],a[0]-p[0])/rad(1);
export const seg = (f,a,b,o={}) => f.line(a[0],a[1],b[0],b[1],{s:o.c||'g5',w:o.w||6,d:o.d});
export const tri = (f,a,b,c,o={}) => f.poly([a,b,c],{f:o.f||'P',s:o.s||'g4',w:o.w||6});
// angle at p between the rays to a and b, filled slice with a label
export function angle(f,p,a,b,r,lab,o={}) { let A=dir(p,a), B=dir(p,b); let d=((B-A)%360+360)%360; if (d>180&&!o.reflex) { [A,B]=[B,A]; d=360-d; } B=A+d; const c=o.c||'A'; if (Math.abs(d-90)<.5&&!o.round) f.poly([p,[p[0]+r*.7*Math.cos(rad(A)),p[1]-r*.7*Math.sin(rad(A))],[p[0]+r*.7*(Math.cos(rad(A))+Math.cos(rad(B))),p[1]-r*.7*(Math.sin(rad(A))+Math.sin(rad(B)))],[p[0]+r*.7*Math.cos(rad(B)),p[1]-r*.7*Math.sin(rad(B))]],{f:pale(c,o.t??.55),s:c,w:4}); else f.path(`M${p[0]} ${p[1]}L${p[0]+r*Math.cos(rad(A))} ${p[1]-r*Math.sin(rad(A))}A${r} ${r} 0 ${d>180?1:0} 0 ${p[0]+r*Math.cos(rad(B))} ${p[1]-r*Math.sin(rad(B))}Z`,{f:pale(c,o.t??.55),s:c,w:4}); if (lab) { const m=rad((A+B)/2), q=r+(o.off??30); f.t(p[0]+q*Math.cos(m),p[1]-q*Math.sin(m),lab,{s:o.s||32,b:o.b??true,c}); } return f; }
// n short ticks in the middle of a side: sides with the same number of ticks are equal
export function ticks(f,a,b,n=1,o={}) { const L=dist(a,b), u=[(b[0]-a[0])/L,(b[1]-a[1])/L], m=mid(a,b,o.at??.5), h=o.h||14; for (let i=0;i<n;i++) { const s=(i-(n-1)/2)*10; f.line(m[0]+u[0]*s-u[1]*h,m[1]+u[1]*s+u[0]*h,m[0]+u[0]*s+u[1]*h,m[1]+u[1]*s-u[0]*h,{s:o.c||'K',w:4,cap:'butt'}); } return f; }
// label beside the middle of a side, on the side away from the point q
export function side(f,a,b,q,lab,o={}) { const m=mid(a,b,o.at??.5), L=dist(a,b); let n=[-(b[1]-a[1])/L,(b[0]-a[0])/L]; if ((q[0]-m[0])*n[0]+(q[1]-m[1])*n[1]>0) n=[-n[0],-n[1]]; const k=o.off??34; return f.t(m[0]+n[0]*k,m[1]+n[1]*k,lab,{s:o.s||34,b:o.b??true,c:o.c}); }

// ---- graphs and motion ---------------------------------------------------------------------
const d1 = s => s.replace(/-?\d+\.\d+/g,m=>String(+(+m).toFixed(1)));
// small bare axes with one curve; o: xr,yr ranges, from/to, c, parts
export function mini(f,x,y,w,h,fn,o={}) { const xr=o.xr||[-2,2], yr=o.yr||[-2,2], X=v=>x+(v-xr[0])/(xr[1]-xr[0])*w, Y=v=>y+h-(v-yr[0])/(yr[1]-yr[0])*h; if (!o.bare) { f.line(x-6,Y(0),x+w+4,Y(0),{s:'K',w:3}); f.head(x+w+12,Y(0),0,'K',7); f.line(X(0),y+h+6,X(0),y-4,{s:'K',w:3}); f.head(X(0),y-12,-90,'K',7); } if (fn) for (const [a,b] of o.parts||[[o.from??xr[0],o.to??xr[1]]]) { const p=[]; for (let i=0;i<=60;i++) { const v=a+(b-a)*i/60; p.push([X(v),Y(fn(v))]); } f.curve(p,{s:o.c||'F',w:o.w||7,d:o.d}); } return {X,Y}; }
// an outline that changes all the time: fn(u) is its path at the phase u = 0..1 of one round, still = the phase of the resting picture
export const live = (f,still,fn,dur,o={}) => f.raw(`<path d="${d1(fn(still))}" ${f.st(o,'none','g4')}><animate attributeName="d" values="${Array.from({length:(o.n||48)+1},(_,i)=>d1(fn(i/(o.n||48)))).join(';')}" dur="${dur}s" repeatCount="indefinite"/></path>`);
// a thing drawn at (0,0) that travels along pos(u) = [x,y]
export const ride = (f,still,pos,dur,draw,n=48) => f.anim('translate',Array.from({length:n+1},(_,i)=>d1(pos(i/n).join(' '))),dur,draw,`transform="translate(${d1(pos(still).join(','))})"`);
// outline of a toothed wheel with N teeth of module m around (x,y); a0 = direction of one tooth in degrees
export const gear = (x,y,N,m,a0=0) => { const r=m*N/2, a=360/N, p=[]; for (let i=0;i<N;i++) for (const [q,k] of [[-.28,r-m*1.1],[-.13,r+m*.85],[.13,r+m*.85],[.28,r-m*1.1]]) { const w=rad(a0+(i+q)*a); p.push([x+k*Math.cos(w),y-k*Math.sin(w)]); } return p; };
// a round window that shows only what is drawn inside it
export function lens(f,cx,cy,r,draw,o={}) { const id='w'+f.id+(VID++); f.circ(cx,cy,r,{f:'P'}); f.raw(`<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>`); f.g(`clip-path="url(#${id})"`,draw); return f.circ(cx,cy,r,{f:'none',s:o.s||'g4',w:o.w||7}); }
// outline of an arrow from (x,y) by (dx,dy), for arrows that turn and change their length
export const arrow = (x,y,dx,dy,w=10,h=19) => { const L=Math.hypot(dx,dy)||1e-6, ux=dx/L, uy=dy/L, z=Math.min(h,L*.45), q=w/2*Math.min(1,z/h*1.4), e=[x+dx-ux*z*1.9,y+dy-uy*z*1.9], P=(p,s)=>`${p[0]-uy*s} ${p[1]+ux*s}`; return `M${P([x,y],q)}L${P(e,q)}L${P(e,z)}L${x+dx} ${y+dy}L${P(e,-z)}L${P(e,-q)}L${P([x,y],-q)}Z`; };
