// Drawing tools. Rule of the house: things are grey, physics is coloured.
// An <svg> holds only shapes; every word is a real <p> pinned over it.
import fs from 'fs';
import opentype from 'opentype.js';
import {LIGHT, DARK, mix} from './colors.mjs';
import {tex, scripts} from './math.mjs';
const F = Object.fromEntries(['400','400i','600','600i','700'].map(k=>[k,opentype.parse(new Uint8Array(fs.readFileSync(new URL(`../.fonts/FiraSans-${k}.ttf`,import.meta.url))).buffer)]));
const n = v => { const r=Math.round(v*10)/10; return Object.is(r,-0)?0:r; };
const rad = d => d*Math.PI/180;

// a short sum stays on one line, a long one breaks only in front of = (maths deck; the kit switches it on)
const OP='(?:[×÷+−=≈<>≤≥±:∪∩∈∉≠∝]|->|→)', CHAIN=new RegExp(`[^\\s|]+(?: ${OP} [^\\s|]+)+`,'g');
const FN=/(?<![A-Za-z])(log(?:_(?:\w+|\{[^}]*\}|\*\w\*))?|ln|sin|cos|tan|cot|sec|cosec|HCF|LCM)(\^(?:\w+|\{[^}]*\}))? (?=[\w*({√−])/g;
const glue = s => s.replace(/(\S) …/g,'$1\u00a0…').replace(FN,'$1$2\u00a0').replace(CHAIN, m => { const len=q=>q.replace(/\*|[{}_^]|<[^>]*>|[LVAFEKS]:/g,'').length, nb=q=>q.replace(/ /g,'\u00a0'); if (len(m)<=24) return nb(m);
  return m.split(/ (?=(?:=|≈|->|→) )/).map(p=>{ const q=p.replace(/^(=|≈|->|→) /,'$1\u00a0'); return len(q)<=24?nb(q):q.replace(/ ([×÷]) /g,'\u00a0$1\u00a0'); }).join(' '); });
// light markup -> HTML:  *x* italic  **F** bold  _{i} ^{-1} scripts  {V:v} quantity colour  -> arrow
export function mk(s) {
  if (s!==null && typeof s==='object') throw new Error('text expected, got an object: '+JSON.stringify(s).slice(0,120));
  if (s==null) return '';
  s = (mk.glue?glue(String(s)):String(s)).replace(/&(?!#?\w+;)/g,'&amp;').replace(/<(?!\/?(?:b|i|u|sup|sub|br|span|a)\b)/g,'&lt;');
  // keep a number with its unit, and the parts of a unit together
  s = s.replace(/([\d}]) (?=(?:km|kg|cm|mm|nm|μm|ms|min|mol|rad|rev|kJ|kW|MW|MJ|kPa|MPa|GPa|kcal|cal|atm|Pa|Hz|eV|°C|[msNJWKhgLuF%°])(?![A-Za-zα-ω(]))/g,'$1\u00a0').replace(/(?<![A-Za-z*])(m|s|km|kg|cm|N|J|W|K|Pa|rad|mol) (?=(?:s|m|h|kg|K|mol|rad|J|N)\^)/g,'$1\u00a0');
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0');
  s = s.replace(/(\d) ± (?=\d)/g,'$1\u00a0±\u00a0').replace(/(\d) × (?=10\^)/g,'$1\u00a0×\u00a0');
  s = s.replace(/(\*\w{1,2}\*(?:_\w)?\}?) = (?=[\d½−√])/g,'$1\u00a0=\u00a0');
  s = s.replace(/<->/g,'↔').replace(/->/g,'→').replace(/(^|[\s(“])"([^"]*)"/g,'$1“$2”').replace(/'/g,'’').replace(/~/g,'\u00a0');
  for (let i=0;i<3;i++) s = s.replace(/\{([LVAFEKS]):((?:[^{}]|\{[^{}]*\})*)\}/g,'<span class="c$1">$2</span>');
  s = s.replace(/\^\{([^}]*)\}/g,(_,a)=>`<sup>${a.replace(/-/g,'−')}</sup>`).replace(/\^([−-]?\w+|°)/g,(_,a)=>`<sup>${a.replace(/-/g,'−')}</sup>`);
  s = s.replace(/_\*(\w+)\*/g,'<sub><i>$1</i></sub>').replace(/\^\*(\w+)\*/g,'<sup><i>$1</i></sup>');
  s = s.replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/_(\w)/g,'<sub>$1</sub>');
  s = s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
  return s;
}
// the same phrase without its marks, for picture descriptions
export function plain(s) {
  s = String(s).replace(/<br\s*\/?>/g,' ').replace(/<\/?[a-z][^>]*>/g,'');
  for (let i=0;i<3;i++) s = s.replace(/\{[LVAFEKS]:((?:[^{}]|\{[^{}]*\})*)\}/g,'$1');
  s = scripts(s.replace(/\*/g,'').replace(/\^([−-]?\w+)/g,'^{$1}'));
  return s.replace(/<->/g,'↔').replace(/->/g,'→').replace(/[~¦\u00a0]/g,' ').replace(/\u2060/g,'').replace(/'/g,'’').replace(/"/g,'”').replace(/\s+/g,' ').trim();
}
export function textWidth(html, size, weight=400) {
  let w=0, b=weight>=600, it=false, k=1; const big=weight>=700;
  for (const p of html.split(/(<[^>]+>)/)) {
    if (/^<b>/.test(p)) b=true; else if (/^<\/b>/.test(p)) b=weight>=600; else if (/^<i>/.test(p)) it=true; else if (/^<\/i>/.test(p)) it=false;
    else if (/^<su[bp]>/.test(p)) k=.72; else if (/^<\/su[bp]>/.test(p)) k=1; else if (!p.startsWith('<')) {
      const t=p.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&#160;|\u00a0/g,' ').replace(/&#124;/g,'|');
      w += F[(b?(big&&!it?'700':'600'):'400')+(it?'i':'')].getAdvanceWidth(t,size*k);
    }
  }
  return w;
}
// break a phrase into the fewest lines that fit, as even as possible
export function wrap(text,size,weight,width) {
  const W=String(text).split(' ').map(q=>textWidth(mk(q),size,weight)), sp=size*.27, words=String(text).split(' ');
  const fit=w=>{ const L=[[]]; let c=0; W.forEach((x,i)=>{ if (c&&c+sp+x>w) { L.push([]); c=0; } L.at(-1).push(words[i]); c+=(c?sp:0)+x; }); return L; };
  const n0=fit(width).length; let w=width; while (w>Math.max(...W)&&fit(w-4).length===n0) w-=4;
  return fit(w).map(l=>l.join(' '));
}
// a title in as few lines as fit, as even as possible; the viewer ignores text-wrap:balance, so the breaks are written out
const C7 = opentype.parse(new Uint8Array(fs.readFileSync(new URL('../.fonts/FiraSansCondensed-700.ttf',import.meta.url))).buffer);
export const condWidth = (t,size) => C7.getAdvanceWidth(t,size);
export function titleLines(html,size,width,ls=0) {
  const W=q=>{ let w=0, k=1; for (const p of q.split(/(<[^>]+>)/)) if (/^<su[bp]>/.test(p)) k=.72; else if (/^<\/su[bp]>/.test(p)) k=1; else if (!p.startsWith('<')) { const t=p.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/\u00a0/g,' ').replace(/\u2060/g,''); w+=C7.getAdvanceWidth(t,size*k)+ls*t.length; } return w; };
  const words=html.split(/ (?![^<>]*>)/), w=words.map(W), sp=W(' ');
  const fit=m=>{ const L=[[]]; let c=0; w.forEach((x,i)=>{ if (c&&c+sp+x>m+.01) { L.push([]); c=0; } L.at(-1).push(words[i]); c+=(c?sp:0)+x; }); return L; };
  const n0=fit(width).length; if (n0<2) return html;
  const all=[]; w.forEach((_,i)=>{ let c=0; for (let j=i;j<w.length;j++) { c+=(c?sp:0)+w[j]; if (c<=width) all.push(c); } });
  return fit(all.sort((a,b)=>a-b).find(m=>m>=Math.max(...w)-.01&&fit(m).length===n0)).map(l=>l.join(' ')).join(' <br>');
}
// seeded random, so a rebuild never changes a picture
export const rng = (a=1) => () => { a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };

// where a planet is, seen from the Sun, when a share M/2π of its year has passed since the nearest point
export const orbit = (a,e,M) => { let E=M+e*Math.sin(M); for (let i=0;i<14;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E)); return [a*(Math.cos(E)-e),a*Math.sqrt(1-e*e)*Math.sin(E)]; };

let FID=10;
// a point carried by the flow vel(x,y), in px per second: its positions at equal time steps until it passes x1 (4th-order Runge-Kutta)
export const trace = (vel,x,y,x1,dt=.05,max=1200) => { const p=[[x,y]]; for (let i=0;i<max&&x<x1;i++) { const a=vel(x,y),b=vel(x+a[0]*dt/2,y+a[1]*dt/2),c=vel(x+b[0]*dt/2,y+b[1]*dt/2),d=vel(x+c[0]*dt,y+c[1]*dt); x+=dt*(a[0]+2*b[0]+2*c[0]+d[0])/6; y+=dt*(a[1]+2*b[1]+2*c[1]+d[1])/6; p.push([x,y]); } return p; };
// 0 before a, 1 after b, smooth in between
export const ramp = (a,b) => x => { const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
// top and bottom wall of a tube with centre line yc(x) and width hh(x)
export const tube = (yc,hh,x0,x1,k=70) => { const a=[],b=[]; for (let i=0;i<=k;i++) { const x=x0+(x1-x0)*i/k, s=(yc(x+1)-yc(x-1))/2, L=Math.hypot(1,s), h=hh(x)/2; a.push([x+s/L*h,yc(x)-h/L]); b.push([x-s/L*h,yc(x)+h/L]); } return [a,b]; };
// water running through that tube with volume flow q: one line of positions for each fraction of the half width
export const carry = (yc,hh,q,x0,x1,fr,dt=.05) => fr.map(s=>trace(x=>[q/hh(x),0],x0,0,x1,dt).map(([x])=>[x,yc(x)+s*hh(x)/2]));
export class Fig {
  constructor(w,h,{dark=false}={}) { this.w=w; this.h=h; this.dark=dark; this.C=dark?DARK:LIGHT; this.s=[]; this.l=[]; this.box=[]; this.id='g'+(FID++).toString(36); this.warn=[]; }
  c(k) { return k==null||k==='none' ? 'none' : (this.C[k]||k); }
  st(o={},f='none',s='none',w=4) { const a=[`fill="${this.c(o.f??f)}"`]; const sk=o.s??s; if (sk!=='none'&&sk!=null) { a.push(`stroke="${this.c(sk)}" stroke-width="${o.w??w}"`); if (o.d) a.push(`stroke-dasharray="${o.d===true?'12 10':o.d}"`); a.push(`stroke-linecap="${o.cap||(o.d?'butt':'round')}" stroke-linejoin="round"`); } if (o.o!=null) a.push(`opacity="${o.o}"`); if (o.fo!=null) a.push(`fill-opacity="${o.fo}"`); if (o.tr) a.push(`transform="${o.tr}"`); return a.join(' '); }
  raw(x) { this.s.push(x); return this; }
  // ---- plain shapes
  rect(x,y,w,h,o={}) { return this.raw(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${o.r?` rx="${o.r}"`:''} ${this.st(o,'g1')}/>`); }
  circ(x,y,r,o={}) { return this.raw(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${this.st(o,'g2')}/>`); }
  ell(x,y,a,b,o={}) { return this.raw(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" ${this.st(o,'g2')}/>`); }
  line(x1,y1,x2,y2,o={}) { return this.raw(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" ${this.st(o,'none','g4')}/>`); }
  path(d,o={}) { return this.raw(`<path d="${d.replace(/-?\d+\.\d+/g,m=>n(+m))}" ${this.st(o,'none',o.f?'none':'g4')}/>`); }
  poly(p,o={}) { return this.path('M'+p.map(q=>n(q[0])+' '+n(q[1])).join('L')+(o.open?'':'Z'),o); }
  curve(p,o={}) { return this.poly(p,{...o,open:true}); }
  // ---- groups and motion (loops are plain SMIL; a still shows the resting picture)
  g(attr,fn) { const k=this.s; this.s=[]; fn(this); const i=this.s.join(''); this.s=k; return this.raw(`<g ${attr}>${i}</g>`); }
  at(x,y,fn,deg=0,sc=1) { const P=this.T, a=rad(deg), c=Math.cos(a)*sc, q=Math.sin(a)*sc; const map=([u,v])=>[x+u*c-v*q,y+u*q+v*c]; this.T=P?p=>P(map(p)):map; const back=()=>{ this.T=P; }; const inner=fn; fn=f=>{ inner(f); back(); }; return this.g(`transform="translate(${n(x)},${n(y)})${deg?` rotate(${n(deg)})`:''}${sc!==1?` scale(${sc})`:''}"`,fn); }
  move(d,dur,fn,o={}) { const k=this.s; this.s=[]; this.moving=(this.moving||0)+1; fn(this); this.moving--; const i=this.s.join(''); this.s=k; return this.raw(`<g>${i}<animateMotion path="${d.replace(/-?\d+\.\d+/g,m=>n(+m))}" dur="${dur}s" ${o.rot?'rotate="auto" ':''}${o.begin?`begin="${o.begin}s" `:''}repeatCount="indefinite"/></g>`); }
  anim(type,vals,dur,fn,attr='',begin,keys) { const k=this.s; this.s=[]; this.moving=(this.moving||0)+1; fn(this); this.moving--; const i=this.s.join(''); this.s=k; return this.raw(`<g ${attr}>${i}<animateTransform attributeName="transform" type="${type}" values="${vals.join(';')}" dur="${dur}s" ${keys?`keyTimes="${keys.join(';')}" `:''}${begin?`begin="${begin}s" `:''}repeatCount="indefinite"/></g>`); }
  // swing about (cx,cy) as a pendulum of amplitude `a` degrees
  swing(cx,cy,a,dur,fn,rest=a) { const v=[]; for(let i=0;i<=24;i++) v.push(`${n(a*Math.cos(i/24*2*Math.PI))} ${n(cx)} ${n(cy)}`); return this.anim('rotate',v,dur,fn,`transform="rotate(${n(rest)} ${n(cx)} ${n(cy)})"`); }
  spin(cx,cy,dur,fn,dir=1) { return this.anim('rotate',[`0 ${n(cx)} ${n(cy)}`,`${360*dir} ${n(cx)} ${n(cy)}`],dur,fn); }
  osc(ax,ay,dur,fn,ph=0) { const v=[]; for(let i=0;i<=24;i++){const c=Math.cos(i/24*2*Math.PI+ph); v.push(`${n(ax*c)} ${n(ay*c)}`);} return this.anim('translate',v,dur,fn,`transform="translate(${v[0].replace(' ',',')})"`); }
  // a planet on an ellipse with the Sun at (fx,fy), moving with Kepler's true timing; flip puts the near end on the left
  kepler(fx,fy,a,e,dur,fn,o={}) { const N=o.n||60, v=Array.from({length:N+1},(_,i)=>{ const [x,y]=orbit(a,e,((o.m0??.1)+i/N)*2*Math.PI); return `${n(fx+(o.flip?-x:x))} ${n(fy-y)}`; }); return this.anim('translate',v,dur,fn,`transform="translate(${v[0].replace(' ',',')})"`); }
  // things carried by a flow. lines = arrays of positions at equal time steps dt; every line sends out a new dot each `every` seconds, all lines in step
  drift(lines,dt,every,o={}) { const T=Math.max(...lines.map(p=>(p.length-1)*dt)), m=Math.ceil(T/every-1e-9), P=+(m*every).toFixed(3), N=o.n||Math.min(72,Math.round(P/dt)); for (const p of lines) { const at=u=>{ const i=Math.min(p.length-1,u*P/dt), j=Math.floor(i), q=p[Math.min(j+1,p.length-1)], r=i-j; return [p[j][0]+(q[0]-p[j][0])*r,p[j][1]+(q[1]-p[j][1])*r]; }; const v=Array.from({length:N+1},(_,i)=>at(i/N).map(x=>n(x)).join(' ')); for (let k=0;k<m;k++) { const u=(k+(o.ph??.5))/m, s=at(u); this.anim('translate',v,P,()=>o.fn?o.fn(this):this.circ(0,0,o.r||8,{f:o.c||'g4'}),`transform="translate(${n(s[0])},${n(s[1])})"`,-(u*P).toFixed(2)); } } return this; }
  // a shape that changes between frames: frames = array of path strings with the same commands
  morph(frames,dur,o={}) { return this.raw(`<path d="${frames[0]}" ${this.st(o,'none','g4')}><animate attributeName="d" values="${[...frames,frames[0]].join(';')}" dur="${dur}s" repeatCount="indefinite"/></path>`); }
  clip(x,y,w,h,fn) { const id=this.id+'c'+this.s.length; this.raw(`<clipPath id="${id}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/></clipPath>`); return this.g(`clip-path="url(#${id})"`,fn); }
  // ---- words
  t(x,y,s,o={}) {
    if (this.T) [x,y]=this.T([x,y]);
    if (this.moving) this.warn.push(`label in a moving group stays behind: “${String(s).slice(0,30)}”`);
    const size=o.s||28, html=mk(s), wt=o.b?(o.b===true?600:o.b):400, lh=o.lh||1.2;
    let w, lines=1, nowrap=true;
    if (o.w) { w=o.w; nowrap=false; const words=html.replace(/<br>/g,' \n ').split(' '); let cur=0; for (const q of words) { if (q==='\n') { lines++; cur=0; continue; } const ww=textWidth(q,size,wt), sp=size*.27; if (cur&&cur+sp+ww>w*.985) { lines++; cur=ww; } else cur+=(cur?sp:0)+ww; } }
    else { const ls=html.split('<br>'); lines=ls.length; w=Math.ceil(Math.max(...ls.map(q=>textWidth(q,size,wt)))*1.03)+8; }
    const a=o.a||'m', h=lines*size*lh, left=a==='m'?x-w/2:a==='e'?x-w:x, top=y-h/2;
    const st=[`left:${Math.round(left)}px`,`top:${Math.round(top)}px`,`width:${Math.round(w)}px`];
    if (size!==28) st.push(`font-size:${size}px`); if (o.b) st.push(`font-weight:${wt}`); if (o.c) st.push(`color:${this.c(o.c)}`); if (a!=='m') st.push(`text-align:${a==='e'?'right':'left'}`); if (lh!==1.2) st.push(`line-height:${lh}`);
    if (o.bg) { st.push(`background:${this.c(o.bg)}`); if (o.rd) st.push(`border-radius:${o.rd}px`); }
    this.l.push(`<p class="lb${nowrap?'':' wr'}" style="${st.join(';')}">${html}</p>`);
    const tw=nowrap?Math.max(...html.split('<br>').map(q=>textWidth(q,size,wt))):w, tl=a==='m'?x-tw/2:a==='e'?x-tw:x;
    this.box.push({x:tl,y:top+size*.12,w:tw,h:h-size*.24,s:html.replace(/<[^>]+>/g,''),free:o.free});
    return this;
  }
  m(x,y,t,o={}) { const e=tex(t,o.s||40,{dark:this.dark,color:o.c?this.c(o.c):undefined}); const a=o.a||'m', X=a==='m'?x-e.w/2:a==='e'?x-e.w:x, Y=y-e.h/2; this.raw(`<g transform="translate(${n(X)},${n(Y)})">${e.inner}</g>`); this.box.push({x:X,y:Y,w:e.w,h:e.h,s:'eq '+e.label,free:o.free}); return this; }
  // ---- arrows
  head(x,y,ang,c,sz=13) { const a=rad(ang), ux=Math.cos(a), uy=Math.sin(a); return this.poly([[x,y],[x-ux*sz*2-uy*sz,y-uy*sz*2+ux*sz],[x-ux*sz*2+uy*sz,y-uy*sz*2-ux*sz]],{f:c}); }
  // vector from (x,y) by (dx,dy); label sits past the tip, or o.at = 'm' beside the middle
  v(x,y,dx,dy,c='F',lab,o={}) {
    const L=Math.hypot(dx,dy); if (L<1) return this; const ux=dx/L, uy=dy/L, w=o.w||8, sz=Math.min(o.h||w*1.9,L*.45);
    this.line(x,y,x+dx-ux*sz*1.5,y+dy-uy*sz*1.5,{s:c,w,d:o.d,cap:'butt',o:o.o}); if (!o.nohead) this.head(x+dx,y+dy,Math.atan2(dy,dx)*180/Math.PI,c,sz);
    if (lab) { const sgn=o.side||1, s=o.s||32, hw=textWidth(mk(lab),s,600)/2; let lx,ly; if (o.at==='m') { const beside=L/2-sz*2<Math.abs(ux)*hw+Math.abs(uy)*s*.5+2 /* a short arrow: the label stands next to the head, which is wider than the shaft */, off=Math.max(14,w*1.9-1)+(beside&&!o.nohead?8:0)+Math.abs(uy)*hw+Math.abs(ux)*s*.55; lx=x+dx/2+uy*off*sgn; ly=y+dy/2-ux*off*sgn; } else { const off=10+Math.abs(ux)*hw+Math.abs(uy)*s*.55; lx=x+dx+ux*off; ly=y+dy+uy*off; } if (o.dx) lx+=o.dx; if (o.dy) ly+=o.dy; this.t(lx,ly,lab,{c:o.lc||c,s,b:true}); }
    return this;
  }
  // curved arrow on a circle, angles in degrees, anticlockwise positive
  arc(cx,cy,r,a0,a1,c='K',o={}) {
    const P=a=>[cx+r*Math.cos(rad(a)),cy-r*(o.ky||1)*Math.sin(rad(a))], w=o.w||7, sz=o.nohead?0:w*1.9, dir=Math.sign(a1-a0), e=a1-dir*(sz*1.5/r*180/Math.PI), A=P(a0), B=P(e);
    this.path(`M${n(A[0])} ${n(A[1])}A${n(r)} ${n(r*(o.ky||1))} 0 ${Math.abs(e-a0)>180?1:0} ${dir>0?0:1} ${n(B[0])} ${n(B[1])}`,{s:c,w,d:o.d,cap:'butt'});
    if (!o.nohead) { const T=P(a1), N=P(a1-dir*(sz*1.1/r*180/Math.PI)); this.head(T[0],T[1],Math.atan2(T[1]-N[1],T[0]-N[0])*180/Math.PI,c,sz); }
    return this;
  }
  // angle mark with its name
  ang(cx,cy,r,a0,a1,lab,o={}) { const P=a=>[cx+r*Math.cos(rad(a)),cy-r*Math.sin(rad(a))],A=P(a0),B=P(a1); this.path(`M${n(A[0])} ${n(A[1])}A${n(r)} ${n(r)} 0 ${Math.abs(a1-a0)>180?1:0} ${a1>a0?0:1} ${n(B[0])} ${n(B[1])}`,{s:o.c||'K',w:o.w||4}); if (lab) { const m=rad((a0+a1)/2),q=r+(o.off||26); this.t(cx+q*Math.cos(m),cy-q*Math.sin(m),lab,{c:o.c||'K',s:o.s||30}); } return this; }
  right(cx,cy,a0,sz=24,o={}) { const a=rad(a0),b=rad(a0+90),p=[[cx+sz*Math.cos(a),cy-sz*Math.sin(a)],[cx+sz*(Math.cos(a)+Math.cos(b)),cy-sz*(Math.sin(a)+Math.sin(b))],[cx+sz*Math.cos(b),cy-sz*Math.sin(b)]]; return this.curve(p,{s:o.c||'g4',w:3}); }
  // length marker with arrowheads at both ends
  dim(x1,y1,x2,y2,lab,o={}) { const c=o.c||'L', L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, sz=8, a=Math.atan2(uy,ux)*180/Math.PI; this.line(x1+ux*12,y1+uy*12,x2-ux*12,y2-uy*12,{s:c,w:4,cap:'butt'}); this.head(x2,y2,a,c,sz); this.head(x1,y1,a+180,c,sz); if (o.tick!==false) for (const [x,y] of [[x1,y1],[x2,y2]]) this.line(x-uy*14,y+ux*14,x+uy*14,y-ux*14,{s:c,w:3}); if (lab) { const s=o.s||30, hw=textWidth(mk(lab),s,600)/2, off=(o.off||14)+Math.abs(uy)*hw+Math.abs(ux)*s*.55, sg=o.side||1; this.t((x1+x2)/2+uy*off*sg,(y1+y2)/2-ux*off*sg,lab,{c,s,b:true}); } return this; }
  tag(x,y,s,o={}) { const z=o.s||26, W=o.w||Math.max(...mk(s).split('<br>').map(q=>textWidth(q,z,600)))+(o.p??36), H=o.h||(mk(s).split('<br>').length*z*1.2+22); this.rect(x-W/2,y-H/2,W,H,{f:o.f||'P',s:o.sc||'g4',w:o.sw??3,r:o.r??12}); return this.t(x,y,s,{s:z,b:true,c:o.c}); }
  // a label joined to the thing by a thin line
  note(x,y,s,tx,ty,o={}) { this.line(o.lx??x,o.ly??y,tx,ty,{s:'g3',w:3}); this.circ(tx,ty,5,{f:'g4'}); return this.t(x+(o.px||0),y+(o.py||0),s,{s:26,...o}); }
  brace(x1,x2,y,lab,o={}) { const d=o.up?-1:1,m=(x1+x2)/2,q=18*d; this.path(`M${n(x1)} ${n(y)}q0 ${q} ${18} ${q}L${n(m-18)} ${n(y+q)}q18 0 18 ${q}q0 ${-q} 18 ${-q}L${n(x2-18)} ${n(y+q)}q18 0 18 ${-q}`,{s:o.c||'K',w:3.5}); if (lab) this.t(m,y+q*2+d*24,lab,{c:o.c,s:o.s||28,b:o.b}); return this; }
  // ---- graph paper
  axes(o) { return new Axes(this,o); }
  // ---- things (grey)
  ground(y,o={}) { const x0=o.x0??0,x1=o.x1??this.w; this.rect(x0,y,x1-x0,(o.h??this.h-y),{f:o.f||'g1'}); return this.line(x0,y,x1,y,{s:'g4',w:5,cap:'butt'}); }
  hatch(x1,y1,x2,y2,side=1,o={}) { const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,nx=-uy*side,ny=ux*side; this.line(x1,y1,x2,y2,{s:'g4',w:6,cap:'butt'}); for(let d=14;d<L;d+=26) this.line(x1+ux*d,y1+uy*d,x1+ux*(d-14)+nx*18,y1+uy*(d-14)+ny*18,{s:'g3',w:3}); return this; }
  block(x,y,w,h,lab,o={}) { const f=this.c(o.f||'g2'); this.rect(x,y,w,h,{f,r:o.r??6}); this.rect(x,y+h*.8,w,h*.2,{f:mix(f,this.C.K,.16),r:o.r??6}); this.rect(x,y+h*.72,w,h*.14,{f}); if (lab) this.t(x+w/2,y+h*.44,lab,{s:o.s||30,b:true}); return this; }
  ball(x,y,r,o={}) { const f=this.c(o.f||'g3'); this.circ(x,y,r,{f}); this.path(`M${n(x-r*.94)} ${n(y+r*.34)}A${n(r)} ${n(r)} 0 0 0 ${n(x+r*.94)} ${n(y-r*.34+r*.0)}A${n(r*1.25)} ${n(r*1.25)} 0 0 1 ${n(x-r*.94)} ${n(y+r*.34)}Z`,{f:mix(f,'#16181D',.22)}); return this.circ(x-r*.35,y-r*.38,r*.2,{f:mix(f,'#FFFFFF',.55)}); }
  spring(x1,y1,x2,y2,o={}) { return this.path(springPath(x1,y1,x2,y2,o),{s:o.c||'g4',w:o.w||5}); }
  // the quartered disc that marks a centre of mass in every chapter
  com(x,y,r=18) { this.circ(x,y,r,{f:'P'}); this.path(`M${n(x)} ${n(y)}L${n(x+r)} ${n(y)}A${r} ${r} 0 0 0 ${n(x)} ${n(y-r)}ZM${n(x)} ${n(y)}L${n(x-r)} ${n(y)}A${r} ${r} 0 0 0 ${n(x)} ${n(y+r)}Z`,{f:'K'}); return this.circ(x,y,r,{f:'none',s:'K',w:4}); }
  // upright cylinder or thick disc seen from a little above; (x,y) = centre of the top face
  drum(x,y,rx,h,o={}) { const ry=rx*(o.ky||.28), f=this.c(o.f||'g3'), d=`M${n(x-rx)} ${n(y)}L${n(x-rx)} ${n(y+h)}A${n(rx)} ${n(ry)} 0 0 0 ${n(x+rx)} ${n(y+h)}L${n(x+rx)} ${n(y)}Z`; this.path(d,{f}); this.path(`M${n(x+rx*.35)} ${n(y)}L${n(x+rx*.35)} ${n(y+h+ry*.94)}A${n(rx)} ${n(ry)} 0 0 0 ${n(x+rx)} ${n(y+h)}L${n(x+rx)} ${n(y)}Z`,{f:'#16181D',o:.1}); this.ell(x,y,rx,ry,{f:o.top||mix(f,'#FFFFFF',.35)}); if (o.hole) this.ell(x,y,rx*o.hole,ry*o.hole,{f:mix(f,'#16181D',.35)}); return this; }
  rope(x1,y1,x2,y2,o={}) { return this.line(x1,y1,x2,y2,{s:o.c||'g5',w:o.w||5}); }
  pulley(x,y,r,o={}) { this.circ(x,y,r,{f:'g2',s:'g4',w:6}); this.circ(x,y,r*.62,{f:'g1'}); return this.circ(x,y,7,{f:'g5'}); }
  wheel(x,y,r,o={}) { this.circ(x,y,r,{f:'g5'}); this.circ(x,y,r*.58,{f:'g2'}); return this.circ(x,y,r*.18,{f:'g5'}); }
  // auto-rickshaw facing right, wheels on y, x = centre
  auto(x,y,w=180,o={}) { const k=w/180; return this.g(`transform="translate(${n(x)},${n(y)}) scale(${o.left?-k:k},${k})"`,()=>{ this.path('M-84 -22L-84 -92Q-82 -110 -64 -112L28 -112Q46 -112 54 -94L66 -62L82 -52Q90 -46 90 -36L90 -22Z',{f:'g3'}); this.path('M-84 -58L70 -58L82 -52Q90 -46 90 -36L90 -22L-84 -22Z',{f:'g4'}); this.path('M30 -102Q40 -102 46 -90L56 -64L26 -64L26 -102Z',{f:'g1'}); this.rect(-60,-102,70,38,{f:'g1',r:5}); this.wheel(-50,-18,18); this.wheel(62,-18,18); }); }
  car(x,y,w=180,o={}) { const k=w/180; return this.g(`transform="translate(${n(x)},${n(y)}) scale(${o.left?-k:k},${k})"`,()=>{ this.path('M-88 -24L-88 -48Q-86 -58 -72 -60L-46 -64L-22 -88Q-16 -94 -6 -94L30 -94Q40 -94 46 -86L62 -64L78 -58Q90 -54 90 -42L90 -24Z',{f:o.f||'g3'}); this.path('M-34 -66L-14 -84L6 -84L6 -66ZM14 -84L30 -84Q36 -84 40 -78L48 -66L14 -66Z',{f:'g1'}); this.wheel(-50,-20,20); this.wheel(54,-20,20); }); }
  // train: engine + n coaches, nose at x facing right
  train(x,y,len=420,coaches=2,o={}) { const e=len/(coaches+1.0), h=o.h||e*.5; return this.g(`transform="translate(${n(x)},${n(y)})${o.left?' scale(-1,1)':''}"`,()=>{ this.path(`M0 ${n(-h*.2)}Q${n(-e*.06)} ${n(-h*.82)} ${n(-e*.34)} ${n(-h)}L${n(-e*.97)} ${n(-h)}L${n(-e*.97)} ${n(-h*.2)}Z`,{f:'g4'}); this.path(`M${n(-e*.1)} ${n(-h*.56)}Q${n(-e*.2)} ${n(-h*.84)} ${n(-e*.34)} ${n(-h*.86)}L${n(-e*.42)} ${n(-h*.86)}L${n(-e*.42)} ${n(-h*.56)}Z`,{f:'g1'}); for(let i=0;i<coaches;i++){ const a=-e*(i+1)-e*.97-0; this.rect(a,-h*.95,e*.94,h*.75,{f:'g3',r:5}); for(let j=0;j<4;j++) this.rect(a+e*(.08+j*.21),-h*.8,e*.13,h*.26,{f:'g1',r:3}); } for(let i=0;i<=coaches;i++) for (const q of [.18,.34,.66,.82]) this.circ(-e*(i+q)-(i?0:0),-h*.12,h*.12,{f:'g5'}); }); }
  person(x,y,h=150,o={}) { const k=h/150,c=o.c||'g4',p=o.pose||'stand'; return this.g(`transform="translate(${n(x)},${n(y)}) scale(${o.left?-k:k},${k})"`,()=>{ const L=(a,w=13)=>this.curve(a,{s:c,w}); 
    if (p==='push') { this.circ(8,-132,17,{f:c}); L([[0,-106],[-22,-58]],26); L([[2,-100],[44,-92]],12); L([[-22,-58],[4,-32],[-6,0],[6,0]]); L([[-22,-58],[-40,-26],[-64,-2],[-54,0]]); }
    else if (p==='run') { this.circ(10,-133,17,{f:c}); L([[4,-106],[-6,-62]],25); L([[4,-102],[28,-84],[46,-98]],11); L([[2,-102],[-26,-92],[-38,-70]],11); L([[-6,-62],[24,-44],[14,-10],[26,-8]]); L([[-6,-62],[-20,-34],[-52,-30]]); }
    else if (p==='pull') { this.circ(14,-132,17,{f:c}); L([[6,-106],[-4,-60]],26); L([[2,-102],[-22,-86],[-46,-74]],11); L([[8,-102],[22,-82],[12,-62]],11); L([[-4,-60],[18,-34],[20,0],[30,0]]); L([[-4,-60],[-16,-30],[-38,-4],[-28,0]]); }
    else if (p==='out'||p==='in') { this.circ(0,-133,17,{f:c}); L([[0,-106],[0,-62]],26); if (p==='out') { L([[-8,-101],[-58,-104]],11); L([[8,-101],[58,-104]],11); } else { L([[-9,-103],[-23,-82],[2,-76]],11); L([[9,-103],[23,-82],[-2,-76]],11); } L([[-6,-62],[-6,0],[-13,0]]); L([[6,-62],[6,0],[13,0]]); }
    else if (p==='sit') { this.circ(0,-112,17,{f:c}); L([[0,-86],[-2,-42]],26); L([[-2,-40],[36,-40],[38,0],[48,0]]); L([[0,-82],[26,-62],[40,-66]],11); }
    else if (p==='ski') { this.line(54,-70,-46,-22,{s:c,w:4}); this.circ(40,-112,17,{f:c}); L([[20,-90],[-20,-58]],25); L([[20,-86],[32,-60],[54,-70]],11); L([[-20,-56],[20,-38],[0,0],[12,0]]); L([[-20,-56],[10,-34],[-12,0],[0,0]]); }
    else if (p==='up') { this.circ(0,-133,17,{f:c}); L([[0,-106],[0,-62]],26); L([[-4,-104],[-30,-130],[-26,-158]],11); L([[4,-104],[30,-130],[26,-158]],11); L([[-5,-62],[-10,0],[-18,0]]); L([[5,-62],[10,0],[18,0]]); }
    else { this.circ(0,-133,17,{f:c}); L([[0,-106],[0,-62]],26); L([[-10,-104],[-22,-62]],11); L([[10,-104],[22,-62]],11); L([[-6,-62],[-9,0],[-16,0]]); L([[6,-62],[9,0],[16,0]]); } }); }
  tree(x,y,h=160,o={}) { this.rect(x-h*.05,y-h*.45,h*.1,h*.45,{f:'g4'}); this.circ(x,y-h*.66,h*.3,{f:o.f||'g3'}); this.circ(x-h*.2,y-h*.52,h*.2,{f:o.f||'g3'}); return this.circ(x+h*.2,y-h*.54,h*.2,{f:o.f||'g3'}); }
  earth(x,y,r,o={}) { const f=o.f||'g2'; this.circ(x,y,r,{f}); const q=this.c(o.land||'g3'); this.path(`M${n(x-r*.55)} ${n(y-r*.55)}q${n(r*.3)} ${n(-r*.22)} ${n(r*.52)} ${n(r*.02)}q${n(r*.12)} ${n(r*.2)} ${n(-r*.1)} ${n(r*.34)}q${n(-r*.04)} ${n(r*.2)} ${n(-r*.2)} ${n(r*.28)}q${n(-r*.16)} ${n(-r*.06)} ${n(-r*.16)} ${n(-r*.24)}q${n(-r*.26)} ${n(-r*.14)} ${n(-r*.06)} ${n(-r*.4)}Z`,{f:q}); this.path(`M${n(x+r*.2)} ${n(y+r*.06)}q${n(r*.28)} ${n(-r*.14)} ${n(r*.44)} ${n(r*.06)}q${n(r*.06)} ${n(r*.24)} ${n(-r*.12)} ${n(r*.42)}q${n(-r*.2)} ${n(r*.14)} ${n(-r*.24)} ${n(-r*.14)}q${n(-r*.18)} ${n(-r*.16)} ${n(-r*.08)} ${n(-r*.34)}Z`,{f:q}); return this.path(`M${n(x+r*.5)} ${n(y-r*.866)}A${n(r)} ${n(r)} 0 0 1 ${n(x-r*.5)} ${n(y+r*.866)}A${n(r*1.3)} ${n(r*1.3)} 0 0 0 ${n(x+r*.5)} ${n(y-r*.866)}Z`,{f:'#16181D',o:.12}); }
  sun(x,y,r,o={}) { for(let i=0;i<12;i++){const a=i*30;this.line(x+r*1.2*Math.cos(rad(a)),y+r*1.2*Math.sin(rad(a)),x+r*1.5*Math.cos(rad(a)),y+r*1.5*Math.sin(rad(a)),{s:'#E5A800',w:r*.1});} return this.circ(x,y,r,{f:'Y'}); }
  moon(x,y,r) { this.circ(x,y,r,{f:'g2'}); this.circ(x-r*.3,y-r*.2,r*.2,{f:'g3',o:.6}); this.circ(x+r*.3,y+r*.25,r*.26,{f:'g3',o:.6}); return this.circ(x+r*.2,y-r*.45,r*.12,{f:'g3',o:.6}); }
  sat(x,y,s=1,o={}) { return this.at(x,y,()=>{ this.rect(-58,-11,40,22,{f:'g3'}); this.rect(18,-11,40,22,{f:'g3'}); this.line(-18,0,18,0,{s:'g4',w:5}); this.rect(-15,-18,30,36,{f:'g5',r:4}); this.path('M-9 18L9 18L0 30Z',{f:'g3'}); },o.deg||0,s); }
  // rocket standing on (x,y), h tall; fire = length of its flame
  rocket(x,y,h=200,o={}) { const c=this.c(o.c||'g4'); return this.at(x,y,()=>{ if (o.fire) this.anim('scale',['1 1','1 .84','1 1'],1.4,()=>{ this.path(`M-17 0Q-34 ${o.fire*.4} 0 ${o.fire}Q34 ${o.fire*.4} 17 0Z`,{f:'#E5772A'}); this.path(`M-9 0Q-17 ${o.fire*.26} 0 ${o.fire*.6}Q17 ${o.fire*.26} 9 0Z`,{f:'#FFCB05'}); }); this.path('M-27 -62L-56 -12V10L-27 -14Z',{f:c}); this.path('M27 -62L56 -12V10L27 -14Z',{f:c}); this.path('M-15 -16H15L20 2H-20Z',{f:'#2B2F38'}); this.path('M-27 -14V-132Q-24 -176 0 -200Q24 -176 27 -132V-14Z',{f:o.f||'g2'}); this.path('M-22.5 -150Q-16 -182 0 -200Q16 -182 22.5 -150Z',{f:c}); this.circ(0,-112,13,{f:'#2B2F38',s:o.win||'P',w:5}); this.rect(-4,-66,8,50,{f:c,r:3}); },o.deg||0,h/200); }
  flame(x,y,s=1) { return this.at(x,y,()=>{ this.path('M0 0C-34 0 -40 -30 -22 -54C-18 -40 -10 -40 -8 -46C-12 -72 0 -92 12 -104C10 -78 38 -60 32 -28C30 -10 18 0 0 0Z',{f:'#E5772A'}); this.path('M1 0C-16 0 -20 -16 -10 -30C-6 -22 0 -24 2 -36C14 -26 22 -20 18 -10C16 -3 10 0 1 0Z',{f:'#FFCB05'}); },0,s); }
  thermo(x,y,h,lev,o={}) { const w=o.w||26; this.rect(x-w/2,y-h,w,h,{f:'P',s:'g4',w:4,r:w/2}); this.circ(x,y,w*.95,{f:'P',s:'g4',w:4}); this.circ(x,y,w*.66,{f:o.c||'#C0392B'}); return this.rect(x-w*.2,y-h*lev,w*.4,h*lev,{f:o.c||'#C0392B',r:4}); }
  beaker(x,y,w,h,lev,o={}) { if (lev) this.rect(x-w/2+4,y-h*lev,w-8,h*lev-4,{f:o.f||'#CFE0EA'}); this.path(`M${n(x-w/2-10)} ${n(y-h)}Q${n(x-w/2)} ${n(y-h)} ${n(x-w/2)} ${n(y-h+12)}L${n(x-w/2)} ${n(y-8)}Q${n(x-w/2)} ${n(y)} ${n(x-w/2+10)} ${n(y)}L${n(x+w/2-10)} ${n(y)}Q${n(x+w/2)} ${n(y)} ${n(x+w/2)} ${n(y-8)}L${n(x+w/2)} ${n(y-h)}`,{s:'g4',w:6}); if (lev) this.line(x-w/2+4,y-h*lev,x+w/2-4,y-h*lev,{s:'#8FB2C6',w:4,cap:'butt'}); return this; }
  // gas: k molecules of radius r in a box (x,y,w,h). They never overlap. Speed: o.v (px/s) or o.T (one round trip).
  //   first choice: straight paths that bounce off the walls on one shared clock, searched so that no two ever touch;
  //   in a crowd (or with a second gas, o.and=[k,r,colour,mass]) real elastic collisions, computed exactly and played to and fro.
  //   o.mix: a further gas that keeps clear of the one drawn before (same box, same clock). o.still, o.arrows: a frozen picture.
  gas(x,y,w,h,k,r=9,o={}) { const W=w-2*r, H=h-2*r, c=o.c||'g4', gap=Math.max(2,.15*r), tri=u=>{u=((u%1)+1)%1;return u<.5?2*u:2-2*u;}, A=o.mix?this.gasAt||[]:[], T=A.length?A[0].T:o.v?3*Math.hypot(W,H)/o.v:o.T||8, v0=o.v||3*Math.hypot(W,H)/T;
    const find=(S,tries)=>{ const R=rng(o.seed||7), L=[...A], track=m=>{ if (!m.P||m.P.length!==2*S) { m.P=new Float32Array(2*S); for (let i=0;i<S;i++) { m.P[2*i]=m.X(i/S); m.P[2*i+1]=m.Y(i/S); } } return m.P; };
      for (let i=0;i<k;i++) { let pick=null; for (let n=0;n<tries&&!pick;n++) { const nx=1+Math.floor(R()*2), ny=1+Math.floor(R()*2), px=R(), py=R(), m={nx,ny,px,py,r,T,X:t=>x+r+W*tri(px+nx*t),Y:t=>y+r+H*tri(py+ny*t)}, P=track(m); let ok=true;
          for (const step of S>1?[16,2]:[2]) for (const g of L) { if (!ok) break; const Q=track(g), q=(r+g.r+gap)**2; for (let j=0;j<2*S;j+=step) if ((P[j]-Q[j])**2+(P[j+1]-Q[j+1])**2<q) { ok=false; break; } } if (ok) pick=m; }
        if (!pick) return null; L.push(pick); } L.R=R; return L; };
    let L=null; if (!o.still&&!o.and) { L=find(Math.min(4000,Math.ceil(32*Math.max(W,H)/r)),1500); if (!L&&o.mix) this.warn.push('gas: no room for the second gas'); }
    if (L) { this.gasAt=L; for (const {nx,ny,px,py,X,Y} of L.slice(A.length)) { const x0=X(0), y0=Y(0), br=[0,1]; for(const [p,q] of [[px,nx],[py,ny]]) for(let j=1;j<=2*q+2;j++){const t=(j/2-p)/q; if(t>0&&t<1) br.push(t);} br.sort((a,b)=>a-b); this.move('M0 0L'+br.slice(1).map(t=>n(X(t)-x0)+' '+n(Y(t)-y0)).join('L'),+T.toFixed(3),()=>this.circ(x0,y0,r,{f:c})); } return this; }
    const M=o.m||1, B=[], R2=rng((o.seed||7)+1000), gs=()=>Math.sqrt(-2*Math.log(1-R2()))*Math.cos(6.2832*R2()); const put=(k,r,c,m,s)=>{ for (let i=0;i<k;i++) for (let n=0;n<9000;n++) { const q={x:x+r+(w-2*r)*R2(),y:y+r+(h-2*r)*R2(),r,c,m,s}; if (B.every(b=>Math.hypot(b.x-q.x,b.y-q.y)>b.r+r+Math.max(3,(n<4000?.5:.1)*r))) { const e=v0*Math.sqrt(M/m/2); q.u=e*gs(); q.v=e*gs(); B.push(q); break; } } };
    put(k,r,c,M); if (o.and) put(...o.and); if (B.length<k+(o.and?o.and[0]:0)) this.warn.push('gas: the box is too full');
    if (o.still) { for (const b of B) { this.circ(b.x,b.y,b.r,{f:b.c}); if (o.arrows) { const e=Math.hypot(b.u,b.v)||1, l=(o.al||34)*(.5+.9*R2()); this.v(b.x,b.y,b.u/e*l,b.v/e*l,'V',null,{w:4}); } } return this; }
    let F=o.F||18, t=0, keys=0; for (const b of B) b.k=[[0,b.x,b.y]];
    for (let g=0;g<2e5;g++) { let e=F-t, hit=null; for (let i=0;i<B.length;i++) { const b=B[i], tx=b.u>0?(x+w-b.r-b.x)/b.u:b.u<0?(x+b.r-b.x)/b.u:1e9, ty=b.v>0?(y+h-b.r-b.y)/b.v:b.v<0?(y+b.r-b.y)/b.v:1e9; if (tx<e) { e=Math.max(0,tx); hit=[i,'u']; } if (ty<e) { e=Math.max(0,ty); hit=[i,'v']; }
        for (let j=0;j<i;j++) { const a=B[j], dx=b.x-a.x, dy=b.y-a.y, du=b.u-a.u, dv=b.v-a.v, q=dx*du+dy*dv; if (q<0) { const A=du*du+dv*dv, D=q*q-A*(dx*dx+dy*dy-(a.r+b.r)**2); if (D>0) { const z=(-q-Math.sqrt(D))/A; if (z<e) { e=Math.max(0,z); hit=[i,j]; } } } } }
      for (const b of B) { b.x+=b.u*e; b.y+=b.v*e; } t+=e; if (!hit) break; if (++keys>(o.keys||300)&&t>5) { F=+t.toFixed(3); break; } const b=B[hit[0]]; if (typeof hit[1]==='string') { b[hit[1]]*=-1; b.k.push([t,b.x,b.y]); } else { const a=B[hit[1]], dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy), p=2*((b.u-a.u)*dx+(b.v-a.v)*dy)/d/(1/a.m+1/b.m); b.u-=p/b.m*dx/d; b.v-=p/b.m*dy/d; a.u+=p/a.m*dx/d; a.v+=p/a.m*dy/d; for (const q of [a,b]) q.k.push([t,q.x,q.y]); } }
    this.trail=B[B.length-1].k.map(q=>[q[1],q[2]]).concat([[B[B.length-1].x,B[B.length-1].y]]); if (o.trace) this.path('M'+this.trail.map(q=>n(q[0])+' '+n(q[1])).join('L'),{s:o.trace,w:5});
    for (const b of B) { const K=[...b.k,[F,b.x,b.y]].filter((q,i,z)=>!i||q[0]-z[i-1][0]>1e-3), all=[...K,...K.slice(0,-1).reverse().map(q=>[2*F-q[0],q[1],q[2]])], v=all.map(q=>n(q[1])+' '+n(q[2])); this.anim('translate',v,2*F,()=>this.circ(0,0,b.r,b.s?{f:b.c,s:b.s,w:6}:{f:b.c}),`transform="translate(${v[0].replace(' ',',')})"`,null,all.map((q,i)=>i===all.length-1?1:+(q[0]/2/F).toFixed(5))); } return this; }
  // liquid: k atoms at the bottom of a box (x,y,w,h). They jostle and squeeze past each other but never overlap. A small simulation, played to and fro:
  //   two slow rolls (o.flow, px/s) that start and end at rest, random kicks (o.heat), gravity (o.sink). Every pair keeps its own small extra distance (o.loose), or they would settle into a crystal
  liquid(x,y,w,h,k,r,o={}) { const R=rng(o.seed||3), flow=o.flow??50, heat=o.heat??14, sink=o.sink??60, loose=(o.loose??.25)*r, T=o.T||10, key=o.key||.25, N=Math.round(T/key), dt=1/60, per=Math.floor((w-r)/(2*r+2.5)), P=[], K=[], X=Array.from({length:k},()=>Array.from({length:k},()=>2*r+1.5+loose*R())), gs=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.2832*R());
    for (let i=0;i<k;i++) { const j=Math.floor(i/per); P.push([x+r+1+(i%per)*(w-3*r-2)/(per-1)+(j%2)*r,y+h-r-1-j*1.85*r]); } const H=Math.ceil(k/per)*1.95*r, top=y+h-H, pi=Math.PI;
    const step=f=>{ for (const p of P) { const a=(p[0]-x)/w, b=Math.min(1,Math.max(0,(p[1]-top)/H)); p[0]+=f*Math.sin(2*pi*a)*Math.cos(pi*b)*dt+heat*Math.sqrt(dt)*gs(); p[1]+=(-f*(2*H/w)*Math.cos(2*pi*a)*Math.sin(pi*b)+sink)*dt+heat*Math.sqrt(dt)*gs(); }
      for (let it=0;it<30;it++) { for (let i=0;i<k;i++) for (let j=0;j<i;j++) { const dx=P[i][0]-P[j][0], dy=P[i][1]-P[j][1], d=Math.hypot(dx,dy)||1; if (d<X[i][j]) { const m=(X[i][j]-d)/d/2; P[i][0]+=dx*m; P[i][1]+=dy*m; P[j][0]-=dx*m; P[j][1]-=dy*m; } } for (const p of P) { p[0]=Math.min(x+w-r,Math.max(x+r,p[0])); p[1]=Math.min(y+h-r,p[1]); } } };
    for (let i=0;i<200;i++) step(0); for (let f=0;f<=N;f++) { K.push(P.map(p=>[...p])); for (let i=0;i<Math.round(key/dt);i++) step(flow*Math.sin(pi*(f+.5)/N)); }
    let over=0; for (const F of K) for (let i=0;i<k;i++) for (let j=0;j<i;j++) over=Math.max(over,2*r-Math.hypot(F[i][0]-F[j][0],F[i][1]-F[j][1])); if (over>1) this.warn.push(`liquid: two atoms overlap by ${over.toFixed(1)}`);
    for (let i=0;i<k;i++) { const v=K.map(F=>n(F[i][0])+' '+n(F[i][1])); this.anim('translate',[...v,...v.slice(0,-1).reverse()],+(2*N*key).toFixed(3),()=>this.circ(0,0,r,{f:o.c||'g4'}),`transform="translate(${v[0].replace(' ',',')})"`); } return this; }
  // stroll: k molecules (radius r) that wander inside a circle of radius w at about o.v px/s and push each other aside. Played to and fro, slowing down at both ends
  stroll(cx,cy,w,k,r,o={}) { const R=rng(o.seed||3), sp=o.v||24, T=o.T||12, key=o.key||.25, dt=1/40, N=Math.round(T/key), m=w-r-6, pi=Math.PI, P=[], A=[], K=[], gs=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(2*pi*R());
    for (let i=0;i<20000&&P.length<k;i++) { const a=R()*2*pi, q=Math.sqrt(R())*m, p=[q*Math.cos(a),q*Math.sin(a)]; if (P.every(z=>Math.hypot(z[0]-p[0],z[1]-p[1])>2*r+(o.start??9))) { P.push(p); A.push(R()*2*pi); } } if (P.length<k) this.warn.push(`stroll: only ${P.length} of ${k} molecules fit`);
    const off=(i,nx,ny)=>{ const u=Math.cos(A[i])*nx+Math.sin(A[i])*ny; if (u<0) A[i]=Math.atan2(Math.sin(A[i])-2*u*ny,Math.cos(A[i])-2*u*nx); };
    for (let f=0;f<=N;f++) { K.push(P.map(p=>[...p])); for (let q=0;q<Math.round(key/dt);q++) { const e=Math.min(1,4*Math.sin(pi*Math.min(1,(f+q*dt/key)/N))+.02); P.forEach((p,i)=>{ A[i]+=Math.sqrt(dt)*(o.turn??.7)*gs(); p[0]+=e*sp*Math.cos(A[i])*dt; p[1]+=e*sp*Math.sin(A[i])*dt; });
      for (let it=0;it<25;it++) { for (let i=0;i<P.length;i++) for (let j=0;j<i;j++) { const dx=P[i][0]-P[j][0], dy=P[i][1]-P[j][1], d=Math.hypot(dx,dy)||1, g=2*r+(o.gap??3); if (d<g) { const z=(g-d)/2/d; P[i][0]+=dx*z; P[i][1]+=dy*z; P[j][0]-=dx*z; P[j][1]-=dy*z; off(i,dx/d,dy/d); off(j,-dx/d,-dy/d); } } P.forEach((p,i)=>{ const d=Math.hypot(...p); if (d>m) { p[0]*=m/d; p[1]*=m/d; off(i,-p[0]/m,-p[1]/m); } }); } } }
    let over=0; for (const F of K) for (let i=0;i<F.length;i++) for (let j=0;j<i;j++) over=Math.max(over,2*r-Math.hypot(F[i][0]-F[j][0],F[i][1]-F[j][1])); if (over>.5) this.warn.push(`stroll: two molecules overlap by ${over.toFixed(1)}`);
    P.forEach((_,i)=>{ const v=K.map(F=>n(cx+F[i][0])+' '+n(cy+F[i][1])); this.anim('translate',[...v,...v.slice(0,-1).reverse()],+(2*N*key).toFixed(3),()=>this.circ(0,0,r,{f:o.c||'g4'}),`transform="translate(${v[0].replace(' ',',')})"`); }); return this; }
  // cylinder with piston at fraction p of its height (0 bottom .. 1 top)
  cyl(x,y,w,h,p,o={}) { const py=y-h*p; this.rect(x-w/2,py,w,h*p,{f:o.f||'#E6ECEF'}); this.path(`M${n(x-w/2)} ${n(y-h)}L${n(x-w/2)} ${n(y)}L${n(x+w/2)} ${n(y)}L${n(x+w/2)} ${n(y-h)}`,{s:'g4',w:9}); this.rect(x-w/2+6,py-24,w-12,24,{f:'g3'}); return this.rect(x-8,py-24-(o.rod||70),16,o.rod||70,{f:'g3'}); }
  // ---- out
  html(cls='fig',style='',label='Diagram') {
    const b=this.box; for(let i=0;i<b.length;i++) { const q=b[i]; if (q.x<8||q.y<8||q.x+q.w>this.w-8||q.y+q.h>this.h-8) this.warn.push(`off the edge: “${q.s}”`); if (q.free) continue; for(let j=i+1;j<b.length;j++){ const p=b[j]; if (p.free) continue; const ox=Math.min(q.x+q.w,p.x+p.w)-Math.max(q.x,p.x), oy=Math.min(q.y+q.h,p.y+p.h)-Math.max(q.y,p.y); if (ox>2&&oy>2) this.warn.push(`labels collide: “${q.s}” and “${p.s}”`); } }
    return `<div class="${cls}"${style?` style="${style}"`:''}><svg aria-label="${plain(label)}" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}" style="position:absolute;left:0;top:0">${this.s.join('')}</svg>${this.l.join('')}</div>`;
  }
}
export function springPath(x1,y1,x2,y2,o={}) { const N=o.n||10,a=o.a||22,L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,lead=Math.min(o.lead??18,L*.12),b=L-2*lead,pts=[[x1,y1],[x1+ux*lead,y1+uy*lead]]; for(let i=0;i<N;i++) for(const [q,s] of [[.25,1],[.75,-1]]) pts.push([x1+ux*(lead+b*(i+q)/N)-uy*a*s,y1+uy*(lead+b*(i+q)/N)+ux*a*s]); pts.push([x2-ux*lead,y2-uy*lead],[x2,y2]); return 'M'+pts.map(p=>n(p[0])+' '+n(p[1])).join('L'); }

const vit = q => q && String(q).replace(/^([A-Za-zθωαφλρσ])(?=$|[ _^(,])/,'*$1*');
class Axes {
  constructor(f,o) { o.xl=vit(o.xl); o.yl=vit(o.yl); Object.assign(this,{f,xr:[0,10],yr:[0,10],...o}); const {x,y,w,h,xr,yr}=this; this.X=v=>x+(v-xr[0])/(xr[1]-xr[0])*w; this.Y=v=>y+h-(v-yr[0])/(yr[1]-yr[0])*h;
    const ox=Math.min(Math.max(0,xr[0]),xr[1]), oy=Math.min(Math.max(0,yr[0]),yr[1]); this.oy=oy;
    if (o.grid!==false) { for (const v of o.xt||[]) { const q=Array.isArray(v)?v[0]:v; if (q!==ox) f.line(this.X(q),y,this.X(q),y+h,{s:f.dark?'g1':'#DADBD5',w:2}); } for (const v of o.yt||[]) { const q=Array.isArray(v)?v[0]:v; if (q!==oy) f.line(x,this.Y(q),x+w,this.Y(q),{s:f.dark?'g1':'#DADBD5',w:2}); } }
    f.line(x,this.Y(oy),x+w+26,this.Y(oy),{s:'K',w:4,cap:'butt'}); f.head(x+w+36,this.Y(oy),0,'K',9); f.line(this.X(ox),y+h,this.X(ox),y-24,{s:'K',w:4,cap:'butt'}); f.head(this.X(ox),y-34,-90,'K',9);
    for (const v of o.xt||[]) { const [q,t]=Array.isArray(v)?v:[v,String(v).replace('-','−')]; if (t!=='') f.t(this.X(q),this.Y(oy)+(o.xs||26),t,{s:24}); }
    for (const v of o.yt||[]) { const [q,t]=Array.isArray(v)?v:[v,String(v).replace('-','−')]; if (t!=='') f.t(this.X(ox)-14,this.Y(q),t,{s:24,a:'e'}); }
    if (o.xl) f.t(x+w+36,this.Y(oy)+(o.xld??58),o.xl,{s:26,b:true,a:'e',c:o.xc}); if (o.yl) f.t(this.X(ox)+(o.yld??20),y-28,o.yl,{s:26,b:true,a:'s',c:o.yc}); }
  P(fn,from,to,k=80) { const p=[]; for(let i=0;i<=k;i++){const q=from+(to-from)*i/k; p.push([this.X(q),this.Y(fn(q))]);} return p; }
  fn(fn,o={}) { const a=o.from??this.xr[0], b=o.to??this.xr[1]; this.f.curve(this.P(fn,a,b,o.k||80),{s:o.c||'K',w:o.w||7,d:o.d}); return this; }
  pts(p,o={}) { this.f.curve(p.map(([a,b])=>[this.X(a),this.Y(b)]),{s:o.c||'K',w:o.w||7,d:o.d}); return this; }
  tan(fn,t,half,o={}) { const h=1e-4*(this.xr[1]-this.xr[0]), m=(fn(t+h)-fn(t-h))/(2*h); return this.pts([[t-half,fn(t)-m*half],[t+half,fn(t)+m*half]],{c:'V',...o}); }
  area(fn,o={}) { const a=o.from??this.xr[0], b=o.to??this.xr[1], y0=this.Y(o.base??this.oy); this.f.poly([[this.X(a),y0],...this.P(fn,a,b,60),[this.X(b),y0]],{f:o.c||'L',o:o.o??.2}); return this; }
  dot(a,b,o={}) { this.f.circ(this.X(a),this.Y(b),o.r||10,{f:o.c||'K',s:'P',w:3}); return this; }
  seg(a,b,c,d,o={}) { this.f.line(this.X(a),this.Y(b),this.X(c),this.Y(d),{s:o.c||'g4',w:o.w||3,d:o.d===undefined?true:o.d}); return this; }
  t(a,b,s,o={}) { this.f.t(this.X(a)+(o.dx||0),this.Y(b)+(o.dy||0),s,o); return this; }
}
