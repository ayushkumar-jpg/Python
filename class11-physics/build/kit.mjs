// Slide templates. Every deck is made only from these, so every chapter looks and reads the same.
import {Fig, mk, textWidth, condWidth, titleLines, wrap, rng, springPath} from './fig.mjs';
import {tex} from './math.mjs';
import {LIGHT, DARK, mix} from './colors.mjs';
// titles: a small word stays with the word after it, so no line ends on “the” or “a”. ~ keeps any other pair together, ¦ is a space where the line may break anyway
const tt = (s,width=1664,size=58,ls=-.5) => titleLines(mk(String(s).replace(/(?<=^|[\s“(~])(a|an|the|to|of|in|on|at|by|and|or|its|your|their) (?=\S)/gi,'$1~').replace(/¦/g,' ')),size,width,ls);
export {Fig, mk, tex, rng, mix, springPath, LIGHT, DARK};
const arr = x => x==null ? [] : Array.isArray(x) ? x : [x];
const S = (type,sec,o) => ({type,sec,...o});

// ---- what chapter files call --------------------------------------------------------
export const cover = (fig,board) => S('cover',null,{fig,board});
export const map = (title,note) => S('map',null,{title,note});
// maths deck: physics chapters as trains, stops as stations; where a train halts comes from the `used` lists of the stops
export const times = (title,short,o={}) => S('times',null,{title,short,...o});
// picture right, words left, formula box bottom left
export const split = (sec,title,text,o,fig) => S('split',sec,{title,text,...(typeof o==='function'?{fig:o}:{...o,fig})});
// prediction question; the answer shows on a click
export const think = (sec,title,text,ans,fig) => S('think',sec,{title,text,ans,fig});
// wide picture under the title
export const wide = (sec,title,text,o,fig) => S('wide',sec,{title,text,...(typeof o==='function'?{fig:o}:{...o,fig})});
// derivation: [tex, why, 'res'?]
export const steps = (sec,title,rows,o,fig) => S('steps',sec,{title,rows,...(typeof o==='function'?{fig:o}:{...o,fig})});
// statement of a law on the chapter's dark ground
export const law = (sec,title,statement,o={}) => S('law',sec,{title,statement,...o});
export const table = (sec,title,rows,o={}) => S('table',sec,{title,rows,...o});
// 2 to 4 panels: {h:'heading', x:'text', eq, fig}
export const cards = (sec,title,items,o={}) => S('cards',sec,{title,items,...o});
// solved example: q, figure, solution rows [tex, why], answer, check
export const ex = (sec,title,q,rows,ans,o={},fig) => S('ex',sec,{title,q,rows,ans,...(typeof o==='function'?{fig:o}:{...o,fig})});
export const recall = (sec,rows,title='Say the answer, then click') => S('recall',sec,{rows,title});
export const traps = (rows,title='Where marks usually leak') => S('traps','!',{rows,title});
export const sheet = (title,cells,o={}) => S('sheet','Σ',{title,cells,...o});
export const end = (next,o={}) => S('end',null,{next,...o});
// maths deck: arrival at a station. Hook question with its answer on a click; used = physics chapters that need it
export const stop = (sec,title,text,ans,o,fig) => S('stop',sec,{title,text,ans,...(typeof o==='function'?{fig:o}:{...o,fig})});
// maths deck: quick questions, each with the stop that teaches it
export const check = (title,rows,o={}) => S('check',null,{title,rows,...o});

// ---- rendering ------------------------------------------------------------------------
const eqs = (e,size,max,dark) => arr(e).map(x => { const [t,s]=Array.isArray(x)?x:[x,size]; return tex(t,s,{max,dark}).svg('display:block;flex:none'); }).join('');
const txt = (t,cls='tx') => arr(t).map(p => Array.isArray(p) ? `<${p.ol?'ol':'ul'}>${p.map(q=>`<li>${mk(q)}</li>`).join('')}</${p.ol?'ol':'ul'}>` : `<p class="${cls}">${mk(p)}</p>`).join('');
// 'para|para|- point|- point' -> ['para','para',['point','point']]
const parse = t => { if (typeof t!=='string') return arr(t); const o=[]; for (const p of t.split('|').map(s=>s.trim()).filter(Boolean)) { const q=p.match(/^(-|\d+\.) /); if (q) { const ol=q[1]!=='-'; if (!Array.isArray(o.at(-1))||!!o.at(-1).ol!==ol) { o.push([]); o.at(-1).ol=ol; } o.at(-1).push(p.slice(q[0].length)); } else o.push(p); } return o; };

export function render(ch) {
  const names = new Map(ch.toc.map(([k,v,sh])=>[k,sh||v])), out=[], warn=[]; let exN=0;
  const tint = ch.tint, total = ch.slides.length, lv = ch.lv||2 /* parts in the number of a main section */; mk.glue = lv===1;
  const first = {}; ch.slides.forEach((s,i)=>{ const k=s.sec&&s.type!=='think'&&/^\d/.test(s.sec)?s.sec.split('.').slice(0,lv).join('.'):null; if (k&&first[k]==null) first[k]=i; });
  const main = ch.toc.filter(([k])=>k.split('.').length===lv), jump = k => ch.self&&first[k]!=null?`${ch.self}#slide-${first[k]+1}`:null;
  for (const [k] of ch.toc) { const hit=ch.slides.some(s=>s.type!=='think'&&(s.sec===k||(s.also||[]).includes(k)||(k.split('.').length===lv&&s.sec&&s.sec.startsWith(k+'.')))); if (!hit) warn.push(`NO SLIDE for section ${k} ${names.get(k)}`); }
  const track = (i,dark) => { const X=j=>26+j/(total-1)*848, c=dark?'#FCFCFA':'#16181D', g=dark?mix(ch.deep,'#FCFCFA',.35):'#CFD0CA', x=X(i);
    let s=`<line x1="6" y1="16" x2="894" y2="16" stroke="${g}" stroke-width="4"/><line x1="6" y1="16" x2="${x.toFixed(1)}" y2="16" stroke="${c}" stroke-width="4"/>`;
    for (const [k] of main) if (first[k]!=null) { const q=X(first[k]); s+=`<circle cx="${q.toFixed(1)}" cy="16" r="6" fill="${q<=x?c:(dark?ch.deep:'#FCFCFA')}" stroke="${q<=x?c:g}" stroke-width="3"/>`; }
    s+=`<rect x="${(x-20).toFixed(1)}" y="5" width="40" height="22" rx="7" fill="#FFCB05" stroke="${dark?'#FFCB05':'#16181D'}" stroke-width="3"/><circle cx="${(x-9).toFixed(1)}" cy="16" r="3.5" fill="#16181D"/><circle cx="${(x+9).toFixed(1)}" cy="16" r="3.5" fill="#16181D"/>`;
    return `<svg data-alt="decorative" width="900" height="32" viewBox="0 0 900 32" style="position:absolute;left:660px;top:0">${s}</svg>`; };
  const where = i => { if (lv>1) return `Ch ${ch.n}&nbsp; ${ch.short||ch.title}`; const q=ch.slides[i].sec, k=q&&/^\d/.test(q)?q.split('.')[0]:null; return `${ch.self&&i!==1?`<a href="${ch.self}#slide-2">Map</a>`:'Map'}&nbsp;&nbsp; ${k?`${k}&nbsp; ${names.get(k)}`:ch.title}`; };
  const foot = (i,dark) => `<div class="foot"><p class="nm">${where(i)}</p>${track(i,dark)}<div class="pg"></div></div>`;
  const head = (s,extra) => { const sec=s.sec; const x=s.extra; const label=extra||s.topic||names.get(sec)||''; if (sec&&!label&&/^\d/.test(sec)) warn.push('unknown section '+sec); const pl=sec==='!'?'Watch out':sec==='Σ'?'Formulas':sec; return sec?`<div class="head"><p class="plate${x?' x':''}">${x?'Extra':pl}</p>${label||x?`<p class="topic">${mk(x&&!extra?(s.topic||'Beyond the current NCERT book'):label)}</p>`:''}</div>`:''; };
  const picture = (s,w,h,cls,style,dark) => { if (!s.fig) return ''; const f=new Fig(w,h,{dark}); s.fig(f); const html=paper(f.html(cls,style,s.alt||s.title||'Diagram'),w,h,dark); for (const q of f.warn) warn.push(`slide ${s.i+1} (${s.title}): ${q}`); return html; };
  const paper = (html,w,h,dark) => { if (!ch.grid||dark) return html; const g=ch.grid, d=[]; for (let x=g;x<w;x+=g) d.push(`M${x} 0V${h}`); for (let y=g;y<h;y+=g) d.push(`M0 ${y}H${w}`); return html.replace('>',`><svg data-alt="decorative" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0"><path d="${d.join('')}" fill="none" stroke="${ch.gridc}" stroke-width="2"/></svg>`); };
  const box = (s,max=616) => { if (!s.eq&&!s.un) return ''; return `<div class="fx">${eqs(s.eq,s.es||50,max)}${s.un?`<p class="un">${mk(s.un)}</p>`:''}</div>`; };
  ch.slides.forEach((s,i) => {
    s.i=i; const id='s'+String(i+1).padStart(2,'0'); let b='', cls='', dark=false;
    if (s.type==='cover') {
      const f=new Fig(1920,1080); s.fig(f); warn.push(...f.warn.map(q=>'cover: '+q)); const [x,y,w,h]=s.board||[120,470,1060,360];
      b=`${f.html('scene','position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden',`Illustration: ${ch.place}`)}<div class="board" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="numbox"><p class="num">${ch.n}</p></div><div class="names"><p class="hi" lang="hi">${ch.hi}</p><h1${ch.h1fs?` style="font-size:${ch.h1fs}px"`:''}>${(ch.h1||ch.title).replace(/\|/g,'<br>')}</h1><p class="cl">${ch.cl||'Class 11 Physics'}</p></div></div>`;
      cls='scn';
    } else if (s.type==='map') {
      const mh=ch.lv===1?620:600, f=new Fig(1920,mh); routeMap(f,main,ch,jump); warn.push(...f.warn.map(q=>'map: '+q));
      b=`<div class="full"><div class="head"><p class="plate">${ch.plate||`Ch ${ch.n}`}</p><p class="topic">${ch.place}</p></div><h2>${mk(s.title||`${main.length} stops in this chapter`)}</h2></div>${f.html('field',`left:0;top:250px;width:1920px;height:${mh}px`,`Route map of the ${main.length} sections`)}<div style="position:absolute;left:128px;top:880px;width:1664px;height:60px;display:flex;align-items:center;gap:36px"><p style="font-size:26px;line-height:1.3;font-weight:600">Colour code</p>${(ch.legend||[['L','position, length'],['V','velocity, momentum'],['A','acceleration'],['F','force, pressure'],['E','energy, work, heat']]).map(([k,t])=>`<div style="display:flex;align-items:center;gap:14px"><div style="width:30px;height:30px;border-radius:50%;background:${LIGHT[k]}"></div><p style="font-size:26px;line-height:1.3;font-weight:600" class="c${k}">${t}</p></div>`).join('')}</div>${foot(i)}`;
    } else if (s.type==='split') {
      b=`<div class="col">${head(s)}<h2>${tt(s.title,672)}</h2>${txt(parse(s.text))}${box(s)}</div>${picture(s,1056,944,'field')}${foot(i)}`;
    } else if (s.type==='think') {
      b=`<div class="col"><div class="head"><p class="plate">Think first</p><p class="topic">${s.topic?mk(s.topic):`Section ${s.sec}`}</p></div><h2>${tt(s.title,672)}</h2>${txt(parse(s.text))}<div class="ans fragment"><p style="font-size:30px;line-height:1.36;font-weight:600">${mk(s.ans)}</p></div></div>${picture(s,1056,944,'field')}${foot(i)}`;
    } else if (s.type==='wide') {
      b=`<div class="full" style="height:236px;flex-direction:row;gap:64px"><div style="width:980px;display:flex;flex-direction:column;gap:22px">${head(s)}<h2>${tt(s.title,980)}</h2></div><div style="flex:1;display:flex;flex-direction:column;gap:12px;justify-content:center">${txt(parse(s.text),'tx')}</div></div>${picture(s,1920,608,'field w')}${foot(i)}`;
    } else if (s.type==='steps') {
      const W=s.fig?1092:1664, ew=s.ew||(s.fig?560:760);
      b=`<div class="full" style="width:${W}px">${head(s)}<h2>${tt(s.title,W)}</h2>${s.text?txt(parse(s.text)):''}<div class="rows">${s.rows.map(([t,w,r],j)=>{ const e=tex(t,s.es||44,{max:ew}); return `<div class="row${r?' res':''}"><p class="no">${j+1}</p><div class="eq" style="width:${ew}px">${e.svg('display:block')}</div><p class="why">${mk(w)}</p></div>`; }).join('')}</div></div>${picture(s,640,944,'field n')}${foot(i)}`;
    } else if (s.type==='law') {
      cls='dark'; dark=true;
      b=`<div class="full" style="width:${s.fig?1050:1560}px">${head(s)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:48px"><p class="law"${s.size?` style="font-size:${s.size}px"`:''}>${tt(s.statement,s.fig?1050:1560,s.size||72,0)}</p>${eqs(s.eq,s.es||84,s.fig?1000:1500,true)}</div>${s.note?`<p class="tx" style="color:#D5D8DE">${mk(s.note)}</p>`:''}</div>${picture(s,700,944,'field',"left:1220px;top:0;width:700px;height:944px;background:none",true)}${foot(i,true)}`;
    } else if (s.type==='times') {
      const H=690, f=new Fig(1920,H), x0=436, dx=72, y0=152, dy=39, X=j=>x0+j*dx, Y=j=>y0+j*dy, lk=(u,t)=>u?`<a href="${u}">${t}</a>`:t;
      const halts=ch.slides.filter(q=>q.type==='stop').map(q=>[+q.sec,q.used||[]]);
      main.forEach(([k],j)=>{ const y=32+(j%3)*32; f.line(X(j),y+18,X(j),Y(13),{s:'#C3CAD3',w:2,cap:'butt'}); f.t(X(j),y,lk(jump(k),s.short[j]),{s:24,b:true}); });
      BOOK.forEach((t,j)=>{ const y=Y(j); f.line(X(0)-34,y,X(main.length-1)+34,y,{s:'#9AA3AF',w:5}); f.t(128,y,lk(ch.links?.[j+1]?.url,`${j+1}&nbsp; ${t}`),{s:26,b:true,a:'s'}); });
      for (const [k,u] of halts) for (const c of u) { f.circ(X(k-1),Y(c-1),17,{f:'Y',s:'K',w:4}); f.t(X(k-1),Y(c-1),lk(jump(String(k)),k),{s:24,b:700,free:true}); }
      warn.push(...f.warn.map(q=>'timetable: '+q));
      b=`<div class="full"><div class="head"><p class="plate">${s.plate||'Physics'}</p><p class="topic">${s.topic||''}</p></div><h2>${tt(s.title)}</h2></div>${f.html('field',`left:0;top:250px;width:1920px;height:${H}px`,'Timetable: which of the 20 stops each physics chapter needs')}${foot(i)}`;
    } else if (s.type==='table') {
      const [h0,...rs]=s.rows, cw=s.cw||[];
      b=`<div class="full">${head(s)}<h2>${tt(s.title)}</h2>${s.text?txt(parse(s.text)):''}<table${s.fs?` style="font-size:${s.fs}px"`:''}><tr>${h0.map((c,j)=>`<th${cw[j]?` style="width:${cw[j]}%"`:''}>${mk(c)}</th>`).join('')}</tr>${rs.map(r=>`<tr>${r.map((c,j)=>`<td>${j===0&&s.b0!==false?`<b>${mk(c)}</b>`:mk(c)}</td>`).join('')}</tr>`).join('')}</table>${s.after?txt(parse(s.after),'sm'):''}</div>${foot(i)}`;
    } else if (s.type==='cards') {
      const k=s.items.length, w=Math.floor((1664-32*(k-1))/k), h=s.h||400;
      b=`<div class="full">${head(s)}<h2>${tt(s.title)}</h2>${s.text?txt(parse(s.text)):''}<div class="cards">${s.items.map(c=>{ let p=''; if (c.fig) { const f=new Fig(w,h); c.fig(f); for (const q of f.warn) warn.push(`slide ${i+1} (${s.title} / ${c.h}): ${q}`); p=paper(f.html('pic',`width:${w}px;height:${h}px`,c.h||s.title),w,h); } return `<div class="card">${p}${c.h?`<h3>${mk(c.h)}</h3>`:''}${c.eq?eqs(c.eq,c.es||s.es||40,w):''}${c.x?`<p>${mk(c.x)}</p>`:''}${c.un?`<p class="un">${mk(c.un)}</p>`:''}</div>`; }).join('')}</div>${s.after?`<p class="tx" style="margin-top:auto">${mk(s.after)}</p>`:''}</div>${foot(i)}`;
    } else if (s.type==='ex') {
      exN++; s.no=exN; const fh=s.fh||470, sub=s.topic||names.get(s.sec)||'', lab=`Example ${exN}${textWidth(mk(sub),24,600)<400?' · '+sub:''}`;
      b=`<div class="field q"></div><div class="col" style="width:624px">${head(s,lab)}<h2 style="font-size:46px">${tt(s.title,624,46)}</h2>${txt(parse(s.q))}</div>${s.fig?(()=>{ const f=new Fig(800,fh); s.fig(f); for (const q of f.warn) warn.push(`slide ${i+1} (${s.title}): ${q}`); return paper(f.html('exf',`position:absolute;left:0;top:${944-fh}px;width:800px;height:${fh}px`,s.title),800,fh); })():''}<div class="col" style="left:864px;width:928px"><div class="rows">${s.rows.map(([t,w],j)=>`<div class="row fragment"${j===0?' style="border-top:none"':''}><p class="no">${j+1}</p><div style="flex:1;display:flex;flex-direction:column;gap:10px"><p class="why">${mk(w)}</p>${t?arr(t).map(q=>tex(q,s.es||42,{max:850}).svg('display:block;flex:none')).join(''):''}</div></div>`).join('')}</div><div class="ans fragment"><p>${mk(s.ans)}</p>${s.chk?`<p class="sm">${mk(s.chk)}</p>`:''}</div></div>${foot(i)}`;
    } else if (s.type==='recall') {
      cls='dark'; dark=true;
      b=`<div class="full">${head(s,'Check yourself')}<h2>${tt(s.title)}</h2><div class="rows">${s.rows.map(([q,a])=>`<div class="qa"><p class="q">${mk(q)}</p><p class="a fragment">${mk(a)}</p></div>`).join('')}</div></div>${foot(i,true)}`;
    } else if (s.type==='traps') {
      b=`<div class="full">${head(s,'Common mistakes')}<h2>${tt(s.title)}</h2><div class="rows"><div class="two" style="padding-bottom:16px"><p class="bad"><b>It is tempting to say</b></p><p><b>What is true</b></p></div>${s.rows.map(([q,a])=>`<div class="two trap"><p class="bad">${mk(q)}</p><p>${mk(a)}</p></div>`).join('')}</div></div>${foot(i)}`;
    } else if (s.type==='sheet') {
      const c=s.cols||3, w=Math.floor((1664-48*(c-1))/c);
      b=`<div class="full">${head(s,s.topic||'One page to revise from')}<h2>${tt(s.title)}</h2><div class="grid" style="grid-template-columns:repeat(${c}, 1fr)">${s.cells.map(([nm,t,z])=>`<div class="cell"><p>${mk(nm)}</p>${tex(t,z||s.es||38,{max:w-10}).svg('display:block;flex:none')}</div>`).join('')}</div></div>${foot(i)}`;
    } else if (s.type==='end') {
      cls='dark'; dark=true;
      const plan=s.plan||[['Tonight','Close the deck and write the formula page from memory. Then check it.'],['In 3 days','Redo every worked example without looking at the steps.'],['In 7 days','Answer the “Check yourself” slides aloud, out of order.']];
      b=`<div class="full"><div class="head"><p class="plate">${ch.plate||`Ch ${ch.n}`}</p><p class="topic">${ch.endTopic||'End of the chapter'}</p></div><h2>${tt(s.title||'Make it stick: three short visits beat one long one')}</h2><div class="rows">${plan.map(([a,t])=>`<div class="qa"><p class="q" style="width:300px">${a}</p><p class="a" style="color:#FCFCFA">${mk(t)}</p></div>`).join('')}</div>${bookLine(ch)}<div style="display:flex;align-items:center;gap:32px;background:#FFCB05;border-radius:12px;padding:28px 36px"><p style="font-size:30px;font-weight:600;color:#16181D">${s.next?'Next stop':'Last stop'}</p><p style="font-family:'Fira Sans Condensed',Arial,sans-serif;font-size:58px;line-height:1.1;font-weight:700;color:#16181D">${s.next?(ch.nextUrl?`<a href="${ch.nextUrl}" style="color:#16181D;text-decoration-thickness:4px;text-underline-offset:10px">${mk(s.next)}</a>`:mk(s.next)):'You have crossed all 14 chapters'}</p></div></div>${foot(i,true)}`;
    }
    else if (s.type==='stop') {
      const used=(s.used||[]).map(k=>{ const t=`Ch ${k} ${BOOK[k-1]}`; return ch.links?.[k]?`<a href="${ch.links[k].url}">${t}</a>`:t; }).join(', ');
      b=`<div class="col"><div class="sboard"><div class="sn"><p>${s.sec}</p></div><div class="sname"><p class="hi" lang="hi">${s.hi||ch.hindi[s.sec]}</p><h2${(z=>z<54?` style="font-size:${z}px"`:'')(Math.floor(54*Math.min(1,424/condWidth(names.get(s.sec),54))))}>${names.get(s.sec)}</h2></div></div>${used?`<p class="used">Needed in physics: ${used}</p>`:''}<h3 class="hook">${tt(s.title,672,48,-.3)}</h3>${txt(parse(s.text))}<div class="ans fragment"><p style="font-size:30px;line-height:1.36;font-weight:600">${mk(s.ans)}</p></div></div>${picture(s,1056,944,'field')}${foot(i)}`;
    } else if (s.type==='check') {
      cls='dark'; dark=true;
      b=`<div class="full"><div class="head"><p class="plate">Start here</p><p class="topic">${s.topic||'Two minutes, no pen'}</p></div><h2>${tt(s.title)}</h2><div class="rows">${s.rows.map(([q,a,k])=>`<div class="qa ck"><p class="q">${mk(q)}</p><p class="a fragment">${mk(a)}</p><p class="go">${jump(k)?`<a href="${jump(k)}">Stop ${k}</a>`:`Stop ${k}`}</p></div>`).join('')}</div></div>${foot(i,true)}`;
    }
    out.push([id,`<section id="${id}"${cls?` class="${cls}"`:''} data-transition="fade">\n${b}\n</section>\n`]);
  });
  return {slides:out,warn,first,main};
}

// the whole book as one line, with this chapter marked; finished decks are linked
const BOOK = ['Units','Straight line','Plane','Laws of motion','Work, energy','Rotation','Gravitation','Solids','Fluids','Heat','Thermodynamics','Kinetic theory','Oscillations','Waves'];
function bookLine(ch) {
  if (!ch.n) { const f=new Fig(1664,210,{dark:true}), X=i=>62+i*110, y=105; f.line(X(0),y,X(14),y,{s:'#FCFCFA',w:5,o:.45,cap:'butt'}); f.circ(X(0),y,24,{f:'Y',s:'Y',w:4}); f.t(X(0),y,'0',{s:26,b:700,c:'#16181D',free:true}); f.t(X(0),y-58,'Maths',{s:24,b:true,c:'Y',free:true});
    BOOK.forEach((t,i)=>{ const u=ch.links?.[i+1]?.url, k=i+1; f.circ(X(k),y,13,{f:ch.deep,s:'#FCFCFA',w:4}); f.t(X(k),k%2?y+58:y-58,u?`<a href="${u}">${k} ${t}</a>`:`${k} ${t}`,{s:24,c:'K',free:true}); });
    return f.html('line','position:relative;width:1664px;height:210px;margin-top:auto','Stop 0, basic mathematics, and the 14 physics chapters as stations on one line'); }
  const f=new Fig(1664,210,{dark:true}), X=i=>70+i*117.2, y=105;
  f.line(X(0),y,X(13),y,{s:'#FCFCFA',w:5,o:.45,cap:'butt'}); f.line(X(0),y,X(ch.n-1),y,{s:'#FFCB05',w:7,cap:'butt'});
  BOOK.forEach((t,i)=>{ const here=i===ch.n-1, past=i<ch.n-1, u=ch.links?.[i+1]?.url; f.circ(X(i),y,here?24:13,{f:past||here?'Y':ch.deep,s:past||here?'Y':'#FCFCFA',w:4}); f.t(X(i),i%2?y+58:y-58,(u&&!here?`<a href="${u}">${i+1} ${t}</a>`:`${i+1} ${t}`),{s:24,b:here,c:here?'Y':'K',free:true}); });
  f.t(X(ch.n-1),y,String(ch.n),{s:26,b:700,c:'#16181D',free:true});
  return f.html('line','position:relative;width:1664px;height:210px;margin-top:auto','The 14 chapters as stations on one line');
}
// the chapter as a railway route: stops in rows, running left to right, then back
function routeMap(f,main,ch,jump) {
  const N=main.length, per=N<=4?N:N<=6?3:N<=8?4:N<=10?5:N<=12?6:N<=15?5:7, big=ch.lv===1, rows=Math.ceil(N/per), rh=rows===1?0:rows===2?270:big?196:190, y0=rows===1?215:rows===2?118:big?58:84, x0=230, x1=1690, gap=per>1?(x1-x0)/(per-1):0, pos=[];
  for (let i=0;i<N;i++) { const r=Math.floor(i/per), c=i%per; pos.push([r%2?x1-c*gap:x0+c*gap,y0+r*rh]); }
  let d=`M${x0-120} ${y0}`; for (let r=0;r<rows;r++) { const y=y0+r*rh, last=r===rows-1, l=(N-1)%per, R=r%2===0; const xe=last?(R?x0+l*gap+90:x1-l*gap-90):(R?x1+60:x0-60); d+=`L${xe} ${y}`; if (!last) { const q=rh/2; d+=`A${q} ${q} 0 0 ${R?1:0} ${xe} ${y+rh}`; } }
  f.path(d,{s:'K',w:18}); f.path(d,{s:'P',w:10}); f.path(d,{s:'K',w:10,d:'4 22',cap:'butt'});
  main.forEach(([k,t],i)=>{ const [x,y]=pos[i], nt=ch.stops&&ch.stops[k], turn=i%per===per-1&&i<per*(rows-1), q0=rh/2, w=Math.min(gap?gap-30:520,rows>2?350:rows===1?380:400,turn?2*(39+Math.sqrt(q0*q0-(q0-34)**2))/.94:999); if (big) { f.circ(x,y,29,{f:'Y',s:'K',w:6}); f.t(x,y,k,{s:30,b:700,c:'K'}); } else { f.circ(x,y,20,{f:'Y',s:'K',w:6}); f.t(x,y-46,k,{s:30,b:700}); }
    const s=big?26:per>=5?24:rows===1?32:27, u=jump(k), up=big?12:0, z=rows===1?28:24, A=wrap(t,s,600,w*.94), B=nt?wrap(nt,z,400,w*.94):[]; f.t(x,y+34+up+A.length*s*.6,big&&u?A.map(q=>`<a href="${u}">${q}</a>`).join('<br>'):A.join('<br>'),{s,b:true}); if (nt) f.t(x,y+44+up+A.length*s*1.2+B.length*z*.6,B.join('<br>'),{s:z,c:'S'}); });
}
