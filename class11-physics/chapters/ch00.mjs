// The maths deck: stop 0 on the railway line. Every station lives in its own file in chapters/maths.
import {cover,map,check,recall,traps,sheet,table,end} from '../build/kit.mjs';
import fs from 'node:fs';
const dir=new URL('./maths/',import.meta.url), parts=[];
for (const f of fs.readdirSync(dir).filter(f=>/^m\d+\.mjs$/.test(f)).sort()) parts.push((await import(new URL(f,dir).href)).default);
const back=fs.existsSync(new URL('back.mjs',dir))?(await import(new URL('back.mjs',dir).href)).default:[];
const chalk=(f,x,y,t,s,c='#F3F1E7')=>f.m(x,y,t,{s,c,free:true});

export default {
  n:0, lv:1, title:'Basic Mathematics', deckTitle:'Basic Mathematics: from counting to calculus', hi:'बुनियादी गणित', cl:'From counting to calculus', plate:'Maths', place:'The classroom', endTopic:'End of the line, for now',
  deep:'#22332F', tint:'#EFF4FA', grid:48, gridc:'#DCE6F1', css:'maths.css',
  legend:[['L','input, x, across'],['F','output, y, up'],['V','slope, rate'],['E','area, total'],['A','angle']],
  toc:parts.flatMap(p=>p.toc), stops:Object.assign({},...parts.map(p=>p.stops)), hindi:Object.assign({},...parts.map(p=>p.hindi)),
  slides:[
  cover(f=>{
    f.rect(0,0,1920,1080,{f:'#F2E4C4'}); f.rect(0,0,1920,40,{f:'#DCC795'});
    f.rect(196,70,1560,640,{f:'#8A5A2B',r:14}); f.rect(220,94,1512,592,{f:'#22332F',r:4}); f.path('M240 640Q700 560 1100 640T1712 610V670H240Z',{f:'#FFFFFF',o:.035});
    // chalk drawings
    const C='#F3F1E7',B='#9CC4FF',G='#7CEFC3',O='#FFB25E',P='#F2A0A8',w={s:C,w:4};
    f.line(300,380,800,380,w); f.line(330,150,330,420,w); f.head(806,380,0,C,8); f.head(330,144,-90,C,8);
    const sn=[]; for (let i=0;i<=90;i++) sn.push([330+i*5,290-88*Math.sin(i/90*4*Math.PI)]); f.curve(sn,{s:B,w:7}); f.line(330,290,790,290,{s:C,w:2,d:'6 10'}); chalk(f,640,168,'\\sin x',52,B);
    f.circ(1000,290,120,{f:'none',s:C,w:5}); f.line(1000,290,1104,230,{s:O,w:6}); f.line(1000,290,1120,290,{s:C,w:4}); f.path('M1046 290A46 46 0 0 0 1040 267',{s:O,w:5}); f.circ(1000,290,6,{f:C}); chalk(f,1000,452,'\\pi r^2',50);
    { const X=1292,Y=352,a=128,b=96; f.rect(X,Y,a,a,{f:'none',s:B,w:5}); f.rect(X+a,Y-b,b,b,{f:'none',s:P,w:5}); f.poly([[X,Y],[X+a,Y-b],[X+a-b,Y-b-a],[X-b,Y-a]],{s:G,w:5}); chalk(f,X+20,506,'a^2+b^2=c^2',36); }
    const pb=[]; for (let i=0;i<=40;i++) { const u=-1.2+i*.06; pb.push([1620+u*72,404-190*u*u*.62]); } f.curve(pb,{s:O,w:6}); f.line(1596,452,1712,210,{s:G,w:5}); f.line(1516,418,1718,418,w); f.line(1620,196,1620,440,w);
    chalk(f,470,494,'\\int_a^b f(x)\\,\\dd x',46); chalk(f,800,510,'x^n',46,O); chalk(f,1176,610,'\\frac{\\dd y}{\\dd x}',46,G);
    f.rect(196,700,1560,26,{f:'#6E4520',r:6}); f.rect(1180,690,54,14,{f:'#FFFFFF',r:6}); f.rect(1250,690,40,14,{f:B,r:6}); f.rect(1330,676,120,26,{f:'#3A404B',r:5});
    // desk with an abacus
    f.rect(0,900,1920,180,{f:'#9C6A35'}); f.rect(0,900,1920,16,{f:'#7C5226'}); f.rect(1260,560,24,350,{f:'#5E3A17'}); f.rect(1776,560,24,350,{f:'#5E3A17'}); f.rect(1236,548,588,30,{f:'#5E3A17',r:8}); f.rect(1236,884,588,30,{f:'#5E3A17',r:8});
    [['#C0392B',3,4],['#2466EE',5,2],['#FFCB05',1,6],['#00806C',6,1],['#E5772A',2,5]].forEach(([c,a,b],r)=>{ const y=622+r*56; f.line(1284,y,1776,y,{s:'#2F343D',w:5}); for (let i=0;i<a;i++) f.ell(1310+i*38,y,18,23,{f:c}); for (let i=0;i<b;i++) f.ell(1750-i*38,y,18,23,{f:c}); });
    f.rect(230,930,18,150,{f:'#16181D'}); f.rect(960,930,18,150,{f:'#16181D'});
  },[110,570,1000,370]),
  map('Twenty stops. Tap a name to ride straight to it.'),
  check('Where should you get on? If one line feels shaky, start there.',[
    ['3 − (−5)','8','1'],['the highest common factor of 12 and 18','6','2'],['½ ÷ ¼','2','3'],['₹500 after 20% off','₹400','4'],['2^{-3}','⅛','5'],['log 1000','3','6'],['(*a* + 3)^2, multiplied out','*a*^2 + 6*a* + 9','7'],['the two solutions of *x*^2 = 9','3 and −3','9'],['sin 30°','½','13'],['the slope of *y* = *x*^2 at *x* = 3','6','16']]),
  ...parts.flatMap(p=>p.slides),
  ...back,
  end('Units and Measurement',{title:'Mathematics sticks when you use it a little every day',plan:[['Tonight','Write the formula page of one stop from memory. Then check it.'],['In 3 days','Redo its worked examples without looking at the steps.'],['Every week','Ride the quick questions on slide 3 again. Get off wherever you hesitate.']]})
  ]};
