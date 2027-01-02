// One colour per physical quantity, the same in all 14 decks.
export const LIGHT = {L:'#2466EE', V:'#00806C', A:'#C64B00', F:'#961230', E:'#6A3F9E', K:'#16181D', S:'#565B66', P:'#FCFCFA', Y:'#FFCB05',
  g1:'#DDDFE2', g2:'#BFC3C9', g3:'#8D939D', g4:'#565C67', g5:'#2F343D'};
export const DARK = {L:'#9CC4FF', V:'#7CEFC3', A:'#FF9E2C', F:'#F2808C', E:'#C09BFF', K:'#FCFCFA', S:'#C9CCD3', P:'#16181D', Y:'#FFCB05',
  g1:'#3A404B', g2:'#555C69', g3:'#858C99', g4:'#B4B9C2', g5:'#DDE0E5'};
const h2 = h => [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const mix = (a,b,t) => '#'+h2(a).map((v,i)=>Math.round(v+(h2(b)[i]-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
