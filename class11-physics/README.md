# Class 11 physics decks

Source of 14 slide decks, one per chapter of the current NCERT book. The links are in `PROGRESS.md`.
A chapter is a short spec in `chapters/`; the build turns it into slide files.

    npm install && bash build/fonts.sh          # once
    node build/build.mjs 2                      # -> out/ch02/project/   (no number: all chapters)
    node build/shots.mjs 2 all --per 4          # -> shots/ch02-*.png, plus layout checks (--check: checks only)
    node build/frame.mjs a.png 12:6:0 12:6:4    # chosen slides frozen at chosen seconds
    node build/collide.mjs 12                   # moving balls that run through each other

## The look
- One colour per physical quantity in every deck: L blue (position, length, area, volume), V green (velocity,
  momentum, angular velocity), A orange (acceleration, g, angular acceleration), F maroon (force, torque, pressure, stress),
  E purple (energy, work, heat, power). Time, mass, temperature and constants stay black. The slope of a graph and the
  area under it take the colour of the quantity they give.
- Things are grey, physics is coloured. Yellow marks what to remember.
- The book is a railway line: a yellow station board on each cover, yellow number plates, a track in the footer,
  a map of all 14 stations on the last slide. Topics outside the current book carry a black "Extra" plate.
- Picture right, words left, symbols and units in the box at the bottom left.
- Plain words first, the exam term in bold right behind them.

## A chapter file
`n, title, hi` (Hindi title), `place` (name of the route map), `deep` (dark ground), `h1`/`h1fs` (cover title, `|` = line break),
`toc:[[number, name in the book, short name?]]`, `stops:{number: 'two or three words for the map'}`, `slides:[...]`.
The build names every toc entry that has no slide.

## Slide functions (`build/kit.mjs`)
`cover(fig,[x,y,w,h])`, `map(title)`, `think(sec,title,text,answer,fig)`, `split(sec,title,text,{eq,es,un,topic,extra,also},fig)` with a
1056x944 picture, `wide(sec,title,text,o,fig)` 1920x608, `steps(sec,title,[[tex,why,'res'?]],{es,ew,text},fig)` 640x944
(every row gets a number, 'res' is the yellow result), `law(sec,title,statement,{eq,note},fig)` 700x944 dark,
`table(sec,title,rows,{text,after,fs,cw})`, `cards(sec,title,[{h,x,eq,un,fig}],{h,text,after})` (picture widths 816, 533, 392
for 2, 3, 4 cards), `ex(sec,title,question,[[tex,why]],answer,{chk,num:[[computed,stated,tol]]},fig)` 800x470 (the build
compares computed with stated), `recall(sec,[[q,a]])`, `traps([[wrong,right]])`, `sheet(title,[[name,tex]])`, `end(next)`.

Text markup: `*italic*`, `**bold**`, `x_1`, `x^2`, `{V:green}`, `->`, `|` between paragraphs, `- ` starts a bullet,
`~` a space that never breaks, `¦` a space where a title may break. TeX colours: `\L \V \A \F \E`; also `\g` bold Greek,
`\half \third \sixth`, `\u{unit}`, `\deg`. Titles are broken into even lines at build time, because the viewer does not do it.

## Drawing (`build/fig.mjs`)
Every picture is a `Fig`; the comments in the file explain each tool. Worth knowing:
- Motion is a loop, and the picture must be right when it stands still. `osc`, `swing`, `spin`, `move`, `morph`, `kepler`
  (true timing on an ellipse), `drift` with `trace`, `tube` and `carry` (things carried by a flow).
- `gas`: molecules never overlap. Straight paths if there is room, otherwise real elastic collisions. Use `v` (px/s), so that
  gases at the same temperature have the same speed, and twice the temperature means sqrt(2) times the speed. `and` adds a second gas
  with its own mass, `trace` draws the path of the last ball (Brownian motion).
- `liquid`: atoms that squeeze past each other under a level surface. `stroll`: molecules that leave their places.
- `com` marks a centre of mass, `tan` a tangent, `tag` a label on a plate. A label beside a short arrow needs `at:'m'`.

## Updating a deck
Build, run the checks, look at the sheets. Then send only the changed slides (`project/slides/sNN.html`) to the deck,
`node build/record.mjs N slug url version`, and `bash build/save.sh "message"`.
