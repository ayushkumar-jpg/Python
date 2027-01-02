// TeX -> SVG outlines in Fira Math, so equations match the Fira Sans text on the slides.
// Colour macros (one colour per physical quantity): \L length  \V velocity  \A acceleration  \F force  \E energy
import {mathjax} from '@mathjax/src/mjs/mathjax.js';
import {TeX} from '@mathjax/src/mjs/input/tex.js';
import {SVG} from '@mathjax/src/mjs/output/svg.js';
import {liteAdaptor} from '@mathjax/src/mjs/adaptors/liteAdaptor.js';
import {RegisterHTMLHandler} from '@mathjax/src/mjs/handlers/html.js';
import '@mathjax/src/mjs/input/tex/base/BaseConfiguration.js';
import '@mathjax/src/mjs/input/tex/ams/AmsConfiguration.js';
import '@mathjax/src/mjs/input/tex/color/ColorConfiguration.js';
import '@mathjax/src/mjs/input/tex/cancel/CancelConfiguration.js';
import '@mathjax/src/mjs/input/tex/boldsymbol/BoldsymbolConfiguration.js';
import '@mathjax/src/mjs/input/tex/configmacros/ConfigMacrosConfiguration.js';
import {MathJaxFiraFont} from '@mathjax/mathjax-fira-font/mjs/svg.js';
import '@mathjax/src/mjs/util/asyncLoad/esm.js';
import {LIGHT, DARK} from './colors.mjs';

const ad = liteAdaptor(); RegisterHTMLHandler(ad);
const macros = C => {
  const m = {b:['\\mathbf{#1}',1], g:['\\boldsymbol{#1}',1], u:['\\,\\mathrm{#1}',1], hat:['\\widehat{#1}',1], bar:['\\overline{#1}',1], rec:['\\overline{#1}',1], Lim:['\\lim_{#1}\\,',1], half:'\\tfrac{1}{2}', third:'\\tfrac{1}{3}', sixth:'\\tfrac{1}{6}', dd:'\\mathrm{d}', deg:'\\mathord{\\text{°}}'};
  for (const k of 'LVAFEK') m[k] = [`\\textcolor[RGB]{${[1,3,5].map(i=>parseInt(C[k].slice(i,i+2),16)).join(',')}}{#1}`, 1];
  return m;
};
const make = async C => {
  const out = new SVG({fontData: MathJaxFiraFont, fontCache: 'none'});
  const doc = mathjax.document('', {InputJax: new TeX({packages:['base','ams','color','cancel','boldsymbol','configmacros'], macros: macros(C)}), OutputJax: out});
  await out.font.loadDynamicFiles();
  return doc;
};
const docs = {light: await make(LIGHT), dark: await make(DARK)};
const r1 = n => Math.round(n*10)/10;

// readable text for screen readers
const UP = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','−':'⁻','+':'⁺',n:'ⁿ'}, LOW = {'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
const small = (T,a) => [...a].every(c=>T[c]) ? [...a].map(c=>T[c]).join('') : null;
// ^{-1} -> ⁻¹ and _{0} -> ₀ wherever Unicode has the small sign; else x^(…) and x_ext
export function scripts(s) {
  const once = s => s.replace(/\s*([\^_])\s*(?:\{\s*([^{}]*?)\s*\}|(\S))/g,(_,k,a,b)=>{ const t=(a??b).replace(/\s+/g,' '); return small(k==='^'?UP:LOW,t) ?? (t==='°'?t:(k==='^'?'\x01':'\x02')+(k==='^'&&t.length>1?`(${t})`:t.replace(/ /g,''))+(a==null?' ':'')); });
  return once(once(s)).replace(/\x01/g,'^').replace(/\x02/g,'_'); // twice, for a script inside a script
}
export function say(t) {
  const G = {alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',omega:'ω',Omega:'Ω',eta:'η',epsilon:'ε',varepsilon:'ε',kappa:'κ',Sigma:'Σ',sum:'∑',int:'∫',times:'×',cdot:'·',approx:'≈',propto:'∝',le:'≤',ge:'≥',leq:'≤',geq:'≥',ne:'≠',pm:'±',mp:'∓',to:'→',rightarrow:'→',Rightarrow:'⇒',Leftrightarrow:'⇔',infty:'∞',deg:'°',half:'½',third:'⅓',sixth:'⅙',parallel:'∥',dd:' d',ll:'≪',gg:'≫',quad:', ',qquad:', ',ldots:'…',cdots:'…',partial:'∂',degree:'°',circ:'°',varphi:'φ',perp:'⊥',uparrow:'↑',downarrow:'↓',lim:'lim ',min:'min',max:'max',sin:' sin ',cos:' cos ',tan:' tan ',ln:' ln ',log:' log ',dots:'…',oint:'∮',therefore:'so',because:'because ',iff:'⇔',in:'∈',cup:'∪',cap:'∩',div:'÷',triangle:' triangle ',cong:' is congruent to ',sim:' is similar to ',sec:' sec ',cot:' cot ',cosec:' cosec ',mid:' given '};
  let s = t.replace(/\\begin\{([pbv])matrix\}([\s\S]*?)\\end\{\1matrix\}/g,(_,k,b)=>` ${k==='v'?'determinant ':''}[${b.replace(/&/g,', ').replace(/\\\\/g,'; ')}] `).replace(/\\begin\{[a-z]*\}|\\end\{[a-z]*\}/g,' ').replace(/\\\\/g,' ; ').replace(/&/g,' ');
  s = s.replace(/\\rec\{([^{}]*)\}/g,'$1 recurring').replace(/\\Lim\{([^{}]*)\}/g,' limit as $1 of ').replace(/\\sqrt\[([^\]]*)\]/g,(_,k)=>`\x04${k}\x05\\sqrt`).replace(/\\sqrt\s*(?:([^\s{\\])|(\\[A-Za-z]+)(?!\s*\{|[A-Za-z]))/g,(_,a,b)=>` √${a??b} `).replace(/\\binom\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,' ($1 choose $2) ').replace(/\\binom\s*([^\s{\\])\s*([^\s{\\])/g,' ($1 choose $2) ');
  const M = '(?:b|g|L|V|A|F|E|K|u|hat|bar|mathbf|mathrm|text|textbf|vec|overline|cancel|boxed)(?![A-Za-z])';
  const B = '\\{((?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*)\\}';
  s = s.replace(/\\([dt]?frac)\s*(?:([^\s{\\])|(\\(?![LVAFEKbgu](?![A-Za-z]))[A-Za-z]+))\s*/g,(_,k,a,b)=>`\\${k}{${a??b}}`).replace(new RegExp('(\\\\[dt]?frac\\s*\\{(?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*\\})\\s*([^\\s{\\\\]|\\\\[A-Za-z]+)','g'),'$1{$2}').replace(/\\(?:bar|overline)(?![A-Za-z])/g,' mean\\text');
  for (let i=0;i<8;i++) s = s.replace(new RegExp('\\\\'+M+'\\s*'+B,'g'),' $1 ').replace(new RegExp('\\\\[dt]?frac\\s*'+B+'\\s*'+B,'g'),' ($1)/($2) ').replace(new RegExp('\\\\sqrt\\s*'+B,'g'),' √($1) ');
  s = s.replace(new RegExp('\\\\'+M+'\\s*','g'),' ').replace(/\\(?:left|right|bigl|bigr|big|Big|bigg|limits|displaystyle|tfrac|dfrac)(?![A-Za-z])/g,' ').replace(/\\[,;!: ]/g,' ').replace(/\\%/g,'%').replace(/\\([A-Za-z]+)/g,(_,k)=>G[k]??' ');
  const lim = '\\s*(?:\\{\\s*([^{}]*?)\\s*\\}|(\\S))';
  s = s.replace(new RegExp('([∫∑])\\s*_'+lim+'\\s*\\^'+lim,'g'),(_,o,a,b,c,d)=>`${o} from ${a??b} to ${c??d} of `);
  s = scripts(s).replace(/[{}]/g,'').replace(/\s+/g,' ').replace(/ ([,;)\]])/g,'$1').replace(/([([]) /g,'$1').replace(/Δ /g,'Δ').replace(/(^|[\s(])d (?=[A-Za-zα-ω][₀-₉]?(?:[\s)=]|$))/g,'$1d');
  s = s.replace(/(?<![\wα-ω√)])\(([^\s()+\-−=×·]+)\)\//g,'$1/').replace(/\/\(([^\s()+\-−=×·]+)\)/g,'/$1');
  s = s.replace(/-/g,'−').replace(/(?<=[^\s=(\[<>≈≤≥∝⇒⇔→,;×·±+−*/])\s*([−+])\s*/g,' $1 ').replace(/(^|[=(\[<>≈≤≥∝⇒⇔→,;×·±])\s*([−+])\s*/g,'$1 $2').replace(/([(\[]) (?=[−+])/g,'$1');
  s = s.replace(/ ?([=≈≤≥≪≫<>∝⇒⇔→×≠·÷∪∩∈]) ?/g,' $1 ').replace(/,?\s*([⇒⇔→])\s*,?/g,' $1 ').replace(/([,;])(?:\s*,)+/g,'$1').replace(/° (?=[CF](?![A-Za-z]))/g,'°').replace(/(_\S+) (?=[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ])/g,'$1').replace(/:\s*,/g,':').replace(/((?:sin|cos|tan)[⁻¹²]+)(?=[^\s⁻¹²])/g,'$1 ').replace(/\s+/g,' ').replace(/ ([,;)\]])/g,'$1');
  s = s.replace(/\x04\s*([^\x05]*?)\s*\x05\s*/g,(_,k)=>small(UP,k)??`${k}th root of `);
  return s.replace(/^[\s,]+|[\s,]+$/g,'').replace(/"/g,'”');
}
const cache = new Map();
// returns {svg,w,h,d}: markup, size in px, and depth below the baseline
export function tex(t, size=52, {dark=false, max=0, display=true, color}={}) {
  const key = [t,size,dark,max,display,color].join('¦');
  if (cache.has(key)) return cache.get(key);
  const C = dark ? DARK : LIGHT;
  const html = ad.innerHTML(docs[dark?'dark':'light'].convert(t, {display, em:16, ex:8, containerWidth:1e6}));
  if (/data-mjx-error|merror/.test(html)) throw new Error('TeX error in: '+t+'\n'+(html.match(/data-mjx-error="([^"]*)"/)||[])[1]);
  const m = html.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);
  if (!m) throw new Error('no svg for '+t+': '+html.slice(0,200));
  let [x,y,w,h] = m[1].split(' ').map(Number);
  let px = size; if (max && w*px/1000 > max) px = max*1000/w;
  const k = px/1000, pad = 2;
  let body = m[2].replace(/ (?:data-[a-z-]+|focusable|role|aria-[a-z]+|class)="[^"]*"/g,'').replace(/currentColor/g, color||C.K)
    .replace(/<g>((?:(?!<g[ >]).)*?)<\/g>/g,'$1').replace(/<\/path>/g,'').replace(/<path([^>]*?)\/?>/g,'<path$1/>').replace(/<\/rect>/g,'').replace(/<rect([^>]*?)\/?>/g,'<rect$1/>');
  const W = Math.ceil(w*k)+2*pad, H = Math.ceil(h*k)+2*pad;
  const inner = `<g transform="translate(${r1(pad-x*k)},${r1(pad-y*k)}) scale(${+k.toFixed(5)})">${body}</g>`;
  const o = {inner, w:W, h:H, d:r1((h+y)*k)+pad, px, label:say(t)};
  o.svg = (style='') => `<svg aria-label="${o.label}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"${style?` style="${style}"`:''}>${inner}</svg>`;
  cache.set(key,o); return o;
}
