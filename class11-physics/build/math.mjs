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
  const m = {b:['\\mathbf{#1}',1], g:['\\boldsymbol{#1}',1], u:['\\,\\mathrm{#1}',1], hat:['\\widehat{#1}',1], bar:['\\overline{#1}',1], half:'\\tfrac{1}{2}', third:'\\tfrac{1}{3}', sixth:'\\tfrac{1}{6}', dd:'\\mathrm{d}', deg:'\\mathord{\\text{°}}'};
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
export function say(t) {
  const G = {alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',omega:'ω',Omega:'Ω',eta:'η',epsilon:'ε',varepsilon:'ε',kappa:'κ',Sigma:'Σ',sum:'∑',int:'∫',times:'×',cdot:'·',approx:'≈',propto:'∝',le:'≤',ge:'≥',leq:'≤',geq:'≥',ne:'≠',pm:'±',mp:'∓',to:'→',rightarrow:'→',Rightarrow:'⇒',Leftrightarrow:'⇔',infty:'∞',deg:'°',half:'½',third:'⅓',sixth:'⅙',parallel:'∥',dd:'d',ll:'≪',gg:'≫',quad:' ',qquad:' ',ldots:'…',cdots:'…',partial:'∂',degree:'°',circ:'°',lim:'lim ',sin:'sin ',cos:'cos ',tan:'tan ',ln:'ln ',log:'log ',dots:'…',oint:'∮',therefore:'so'};
  let s = t.replace(/\\begin\{[a-z]*\}|\\end\{[a-z]*\}/g,' ').replace(/\\\\/g,' ; ').replace(/&/g,' ');
  const M = '(?:b|g|L|V|A|F|E|K|u|hat|bar|mathbf|mathrm|text|textbf|vec|overline|cancel|boxed)(?![A-Za-z])';
  const B = '\\{((?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*)\\}';
  for (let i=0;i<8;i++) s = s.replace(new RegExp('\\\\'+M+'\\s*'+B,'g'),' $1 ').replace(new RegExp('\\\\[dt]?frac\\s*'+B+'\\s*'+B,'g'),' ($1)/($2) ').replace(new RegExp('\\\\sqrt\\s*'+B,'g'),' √($1) ');
  s = s.replace(new RegExp('\\\\'+M+'\\s*','g'),' ').replace(/\\(?:left|right|bigl|bigr|big|Big|bigg|limits|displaystyle|tfrac|dfrac)(?![A-Za-z])/g,' ').replace(/\\[,;!: ]/g,' ').replace(/\\([A-Za-z]+)/g,(_,k)=>G[k]??' ').replace(/[{}]/g,'').replace(/\s+/g,' ').replace(/ ([,;)^_])/g,'$1').replace(/\( /g,'(').trim();
  return s.replace(/"/g,'”');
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
