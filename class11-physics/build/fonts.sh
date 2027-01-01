#!/bin/bash
# Fetches the Google Fonts files that the build measures text with. Run once in a fresh copy: bash build/fonts.sh
set -e
cd "$(dirname "$0")/.."; mkdir -p .fonts; cd .fonts
curl -sf -A 'Mozilla/4.0' 'https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Fira+Sans+Condensed:wght@600;700;800&family=Mukta:wght@600;700&display=swap' -o css.txt
node -e '
const fs=require("fs"),c=fs.readFileSync("css.txt","utf8");
for (const b of c.split("@font-face").slice(1)) { const g=(r)=>(b.match(r)||[])[1]; const fam=g(/font-family:\s*.([^\x27";]+)/).replace(/ /g,""),w=g(/font-weight:\s*(\d+)/),i=/italic/.test(b)?"i":"",u=g(/url\(([^)]+)\)/); console.log(fam+"-"+w+i+".ttf "+u); }' > list.txt
while read -r f u; do [ -s "$f" ] || curl -sf "$u" -o "$f"; done < list.txt
rm -f list.txt; ls
