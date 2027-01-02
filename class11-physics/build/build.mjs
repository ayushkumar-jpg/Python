// node build/build.mjs 2 3      -> out/ch02, out/ch03
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
import {render, mix} from './kit.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const links = fs.existsSync(root+'/decks.json') ? JSON.parse(fs.readFileSync(root+'/decks.json')) : {};
// pale ground behind the pictures, one per chapter
const TINT = ['#E6F2EE','#FAEDE5','#E9F4E4','#F7EFE2','#E5F0F7','#F8E9F2','#E8ECF8','#E8F0F4','#E1F1F8','#FBEDE0','#F2EEE6','#ECEAFA','#EFF4DC','#F7E8F3'];
const want = process.argv.slice(2).filter(a=>/^\d+$/.test(a)).map(Number);
const list = want.length ? want : fs.readdirSync(root+'/chapters').filter(f=>/^ch\d+\.mjs$/.test(f)).map(f=>+f.match(/\d+/)[0]);
for (const n of list) {
  const nn=String(n).padStart(2,'0'), ch=(await import(`${root}/chapters/ch${nn}.mjs?${Date.now()}`)).default;
  ch.tint ||= TINT[n-1]; ch.nextUrl=links[n+1]?.url; ch.links=links; ch.self=links[n]?.url; const lv=ch.lv||2;
  const {slides,warn,first}=render(ch), dir=`${root}/out/ch${nn}/project`;
  fs.mkdirSync(dir+'/slides',{recursive:true});
  for (const f of fs.readdirSync(dir+'/slides')) fs.unlinkSync(dir+'/slides/'+f);
  const fam=(f,q)=>({family:f,href:`https://fonts.googleapis.com/css2?family=${f.replace(/ /g,'+')}:${q}&display=swap`});
  const sections={s0:{description:`Cover and route map of ${ch.title}`,start:slides[0][0]}};
  for (const [k,t] of ch.toc) if (k.split('.').length===lv&&first[k]!=null) sections['s'+k.replace('.','_')]={description:`${k} ${t}`,start:slides[first[k]][0]};
  const deck={v:5,createdOnFiles:{v:1,at:links[n]?.at||new Date().toISOString().replace(/\.\d+Z/,'Z')},lists:'css',format:{v:1,shared:['project/deck.css']},title:ch.deckTitle||`Physics 11 Ch ${n}: ${ch.title}`,cover:slides[0][0],order:slides.map(s=>s[0]),sections,
    faces:{'fira-sans':fam('Fira Sans','ital,wght@0,400;0,600;0,700;1,400;1,600'),'fira-sans-condensed':fam('Fira Sans Condensed','wght@600;700;800'),mukta:fam('Mukta','wght@600;700')},designSystems:[]};
  fs.writeFileSync(dir+'/deck.json',JSON.stringify(deck,null,1));
  fs.writeFileSync(dir+'/deck.css',fs.readFileSync(root+'/build/deck.css','utf8').replace('__DEEP__',ch.deep).replace('__TINT__',ch.tint)+(ch.css?fs.readFileSync(`${root}/build/${ch.css}`,'utf8'):''));
  let big=0; for (const [id,h] of slides) { fs.writeFileSync(`${dir}/slides/${id}.html`,h); big=Math.max(big,h.length); }
  const ex=ch.slides.filter(s=>s.type==='ex');
  for (const s of ex) for (const [v,t,tol=.02] of s.num||[]) if (!(Math.abs(v-t)<=Math.abs(t)*tol+1e-12)) warn.push(`NUMBER CHECK failed in “${s.title}”: computed ${v}, slide says ${t}`);
  console.log(`ch${nn}: ${slides.length} slides, biggest ${(big/1024).toFixed(0)} KB, ${ex.length} examples${warn.length?'\n  - '+warn.join('\n  - '):', no warnings'}`);
}
