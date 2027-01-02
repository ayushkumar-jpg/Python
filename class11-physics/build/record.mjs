// node build/record.mjs <chapter> <slug> <url> <version>   notes a saved deck in decks.json and PROGRESS.md
import {readFileSync as R, writeFileSync as W} from 'node:fs';
const [n,slug,url,version]=process.argv.slice(2), root=new URL('..',import.meta.url);
const f=new URL('decks.json',root), d=JSON.parse(R(f,'utf8')); d[n]={slug:slug||d[n].slug,url:url||d[n].url,version:version||d[n].version,at:new Date().toISOString().slice(0,19)+'Z'}; W(f,JSON.stringify(d,null,1)+'\n');
const p=new URL('PROGRESS.md',root); let s=R(p,'utf8'); s=s.replace(new RegExp(`^(\\| ${n} \\| [^|]+ \\|).*$`,'m'),`$1 done | ${d[n].url} |`); W(p,s);
console.log(`chapter ${n} recorded`);
