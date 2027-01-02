# Class 11 physics decks: progress

Goal 1: 14 slide decks, one per chapter of the current 14-chapter NCERT Class 11 book. Every section and
sub-section has at least one slide. All decks share one look and one way of teaching.

Goal 2: one deck on basic mathematics, every topic from the very beginning to calculus. It is chapter 0 of the same line.

| Ch | Title | Status | Deck |
|---|---|---|---|
| 0 | Basic Mathematics (20 stops, from counting to calculus) | done | https://claude.ai/artifact/B1KFmsxQVSkLVfsKJLGYef |
| 1 | Units and Measurement | done | https://claude.ai/artifact/KC6rgtCDdiRVDRmtuFD7WE |
| 2 | Motion in a Straight Line | done | https://claude.ai/artifact/AwRxeY8dSxSAX4S6ZnscM7 |
| 3 | Motion in a Plane | done | https://claude.ai/artifact/Xnp2SLeRrH6o4awmJrJVo9 |
| 4 | Laws of Motion | done | https://claude.ai/artifact/VufxvmaaRiZAZgx93dEHUr |
| 5 | Work, Energy and Power | done | https://claude.ai/artifact/G136C7VySYTCXtEmDkGA5o |
| 6 | Systems of Particles and Rotational Motion | done | https://claude.ai/artifact/FstvjuxkkjwJtS75jjMfwC |
| 7 | Gravitation | done | https://claude.ai/artifact/1fyvWcJ3svdhUsKRpxyGPh |
| 8 | Mechanical Properties of Solids | done | https://claude.ai/artifact/25B9qk2TiKmbzUYHx8a3c9 |
| 9 | Mechanical Properties of Fluids | done | https://claude.ai/artifact/4oQE77LzyPBYKXFscRKLx9 |
| 10 | Thermal Properties of Matter | done | https://claude.ai/artifact/MaFWRy42NM18DRQFZecXw2 |
| 11 | Thermodynamics | done | https://claude.ai/artifact/CojW4ByDAXuXDTdUfG2CwR |
| 12 | Kinetic Theory | done | https://claude.ai/artifact/S5JbAz3KMmxz2THWXkk3s7 |
| 13 | Oscillations | done | https://claude.ai/artifact/VYZ2hHH5NB3p2MWhdRLkA2 |
| 14 | Waves | done | https://claude.ai/artifact/NcaiADgqjTuEVfVC1N62ZY |

## Steps for each chapter
1. Write `chapters/chNN.mjs` (README.md explains the slide functions; ch02 is the model).
2. `node build/build.mjs N`: no "NO SLIDE" lines, no number-check failures, no label warnings.
3. `node build/shots.mjs N --per 4`, open every sheet in `shots/`, fix what looks wrong.
4. Create the deck from the Slides type `3e9dc3d6-8a10-4143-ac0b-5af4f2b03a61`, titled `Physics 11 Ch N: <Title>`, once per chapter.
   Record slug, url, version and time in `decks.json`.
5. Publish `out/chNN/project/deck.json`, `deck.css` and every slide (patch mode, served under `project/`).
6. Check how it looks in the real viewer, then tick it off above, commit and push.

## State
- All 14 decks are finished, proofread slide by slide and opened in the real viewer. 637 slides, 111 worked examples.
- They are in the folder "Class 11 Physics": https://claude.ai/artifacts?folder=eceffe0e-e776-4023-89ce-f5635e696df5
- The last slide of each deck links to the other 13.
- The maths deck is finished: 20 stops, 258 slides, 25 worked examples, in the same folder. All slides were looked at, every sum was
  recalculated, the deck was opened in the real viewer (cover after about 1 s, all slides after about 18 s on a slow machine).
- Left out of the maths deck: constructions with compasses, lines and planes in space, linear programming, partial fractions, and
  matrices beyond a first look.

## Section numbers
- Compared with NCERT's own contents pages (reprint 2026-27: https://ncert.nic.in/textbook/pdf/keph1ps.pdf and
  https://ncert.nic.in/textbook/pdf/keph2ps.pdf), read through web search because the site itself could not be opened from here:
  the main sections of all 14 chapters match.
- Sub-sections compared with the chapter files and with the copy of the book at https://sathee.iitk.ac.in/ncert-books/ :
  all match. For 6.7.2 the results showed the text of the section but not its number.
- Regelation and the triple point have no number of their own: they belong to 10.8. 10.8.1 is latent heat.
  "Definition of vector product" has no number either: it belongs to 6.5.
- NCERT itself writes both "System" and "Systems" of Particles; the decks follow the chapter's own title page.

## Good to know
- The saved design system "Verdant" was not used, and the decks have no speaker notes.
- Build one chapter per run before you compare it with the live deck: several in one run shift the inner picture ids.
