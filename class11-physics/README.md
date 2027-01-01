# Class 11 physics decks

Source of 14 slide decks. A chapter is a short spec in `chapters/`; the build turns it into slide files.

    npm install && bash build/fonts.sh     # once
    node build/build.mjs 2                 # -> out/ch02/project/
    node build/shots.mjs 2 all --per 4     # -> shots/ch02-*.png, plus layout checks

## The look
- One colour per physical quantity in every deck: L blue (position, length, area, volume), V green (velocity,
  momentum, angular velocity), A orange (acceleration, g, angular acceleration), F maroon (force, torque, pressure, stress),
  E purple (energy, work, heat, power). Time, mass, temperature and constants stay black. The slope of a graph and the
  area under it take the colour of the quantity they give.
- Things are grey, physics is coloured.
- The book is a railway line: a yellow station board on each cover, yellow number plates, a track in the footer.
- Picture right, words left, symbols and units in the box at the bottom left.

## Slide functions (`build/kit.mjs`)
`cover(fig,[x,y,w,h])`, `map(title)`, `think(sec,title,text,answer,fig)`, `split(sec,title,text,{eq,es,un,topic,extra,also},fig)` with a
1056x944 picture, `wide(sec,title,text,o,fig)` 1920x608, `steps(sec,title,[[tex,why,'res'?]],{es,ew,text},fig)` 640x944,
`law(sec,title,statement,{eq,note},fig)` 700x944 dark, `table(sec,title,rows,{text,after,fs,cw})`,
`cards(sec,title,[{h,x,eq,un,fig}],{h,text,after})` (picture widths 816, 533, 392 for 2, 3, 4 cards),
`ex(sec,title,question,[[tex,why]],answer,{chk,num:[[computed,stated,tol]]},fig)` 800x470, `recall(sec,[[q,a]])`,
`traps([[wrong,right]])`, `sheet(title,[[name,tex]])`, `end(next)`.

Text markup: `*italic*`, `**bold**`, `x_1`, `x^2`, `{V:green}`, `->`, `|` between paragraphs, `- ` starts a bullet.
TeX colours: `\L \V \A \F \E`. Drawing tools are methods of `Fig` in `build/fig.mjs`.
