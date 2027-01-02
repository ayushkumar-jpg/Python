// The closing part of the maths deck: quick questions, common mistakes, formula sheets, signs, Greek letters, maths for physics.
import {recall,traps,sheet,table,times} from '../../build/kit.mjs';
export default [
  recall('Stops 1–5',[
    ['What is −3 − (−7)?','4. Taking away a minus is adding.'],
    ['Why can 4572 be divided by 9?','Its digits add up to 18, and 9 goes into 18.'],
    ['Which is larger, 3/7 or 4/9?','4/9, because 4 × 7 = 28 beats 3 × 9 = 27.'],
    ['A price goes up 20%, then down 20%. And now?','It is at 96%, because 1.2 × 0.8 = 0.96.'],
    ['What is 8^{2/3}?','4. First the cube root, then the square.'],
    ['6 workers need 4 days. And 8 workers?','3 days. The 24 working days stay the same.']],'Numbers: say the answer, then click'),
  recall('Stops 6–10',[
    ['log 2 = 0.30. What is log 200?','2.30. The factor 100 adds 2.'],
    ['Multiply out (2*a* − 3)^2.','4*a*^2 − 12*a* + 9. Mind the term in the middle.'],
    ['*x* + *y* = 10 and *x* − *y* = 4. Find both.','*x* = 7, *y* = 3. Add the equations first.'],
    ['Has *x*^2 + 2*x* + 5 = 0 a real solution?','No. The discriminant is 4 − 20 = −16.'],
    ['Add up 1 + 2 + 3 + … + 100.','5050. That is 50 pairs of 101.'],
    ['What is 1.02^5, roughly?','1.10, because 5 × 2% = 10%.']],'Algebra: say the answer, then click'),
  recall('Stops 11–15',[
    ['Two angles of a triangle are 50° and 60°. The third?','70°. Together they make 180°.'],
    ['A ball gets twice as wide. Surface? Volume?','4 times the surface, 8 times the volume.'],
    ['sin *θ* = 3/5 in a right triangle. What is cos *θ*?','4/5, because 3, 4, 5 is a right triangle.'],
    ['Which line through (0, 2) is perpendicular to *y* = 2*x*?','*y* = −½*x* + 2. The slopes multiply to −1.'],
    ['What does *y* = (*x* − 3)^2 + 1 look like?','The parabola *x*^2, moved 3 right and 1 up.'],
    ['What is sin 5°, without a calculator?','About 5 × π/180 = 0.087.']],'Shapes and graphs: say the answer, then click'),
  recall('Stops 16–20',[
    ['What is the slope function of 5*x*^3 − 2*x* + 7?','15*x*^2 − 2. The 7 has no slope.'],
    ['A graph looks like a smooth hill. Where is the top?','Where the slope is 0, going from plus to minus.'],
    ['What is the integral of 3*x*^2 from 0 to 2?','8, because *x*^3 goes from 0 to 8.'],
    ['When is **a** · **b** = 0? When is **a** × **b** = 0?','Dot: perpendicular arrows. Cross: parallel ones.'],
    ['Mean, median and mode of 1, 2, 2, 3, 12?','4, 2 and 2. The 12 pulls only the mean.'],
    ['How likely is a double six with two dice?','1/36. Independent chances multiply.']],'Change and chance: say the answer, then click'),
  traps([
    ['(*a* + *b*)^2 = *a*^2 + *b*^2','The term 2*ab* is missing. Test it: (1 + 1)^2 is 4, not 2.'],
    ['√(9 + 16) = 3 + 4 = 7','First add, then take the root: √25 = 5.'],
    ['½ + ⅓ = 2/5','First a common denominator: 3/6 + 2/6 = 5/6.'],
    ['2 < 3, so −2 < −3','Times a minus turns the sign around: −2 > −3.'],
    ['log (*a* + *b*) = log *a* + log *b*','Only a product splits: log (*ab*) = log *a* + log *b*.'],
    ['*x*^2 = 9, so *x* = 3','−3 is a solution too. Squaring hides the sign.']],'Where marks leak in numbers and algebra'),
  traps([
    ['sin 2*θ* = 2 sin *θ*','It is 2 sin *θ* cos *θ*. Test it: sin 60° is 0.87, not 1.'],
    ['sin^{−1} *x* = 1/sin *x*','It means the angle whose sine is *x*.'],
    ['(*uv*)’ = *u*’ *v*’','It is *u*’*v* + *uv*’. Test it with *u* = *v* = *x*: 2*x*, not 1.'],
    ['The power rule gives ∫ 1/*x* d*x*, too.','It would divide by 0. The answer is ln &#124;*x*&#124; + *C*.'],
    ['Arrows of 3 and 4 add up to 7.','Only if they point the same way. At a right angle it is 5.'],
    ['After five heads, tails is due.','The coin has no memory. It is still one half.']],'Where marks leak in functions, calculus and chance'),

  sheet('Arithmetic and algebra on one page',[
    ['Powers','a^m a^n=a^{m+n}\\qquad \\frac{a^m}{a^n}=a^{m-n}'],['Power of a power','(a^m)^n=a^{mn}\\qquad (ab)^n=a^nb^n'],['Negative and broken powers','a^{-n}=\\frac1{a^n}\\qquad a^{m/n}=\\sqrt[n]{a^m}'],
    ['Logarithms','\\log(ab)=\\log a+\\log b'],['Log of a power','\\log a^n=n\\log a'],['Change of base','\\log_b x=\\frac{\\log x}{\\log b}\\qquad \\ln x=2.303\\log x'],
    ['Square of a sum','(a\\pm b)^2=a^2\\pm2ab+b^2'],['Difference of squares','a^2-b^2=(a+b)(a-b)'],['Cubes','a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)'],
    ['Quadratic equation','x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}'],['Its two solutions','x_1+x_2=-\\frac ba\\qquad x_1x_2=\\frac ca'],['Arithmetic progression','a_n=a+(n-1)d\\quad S_n=\\frac n2(a_1+a_n)'],
    ['Geometric progression','a_n=ar^{n-1}\\quad S_n=\\frac{a(1-r^n)}{1-r}\\quad S_\\infty=\\frac a{1-r}'],['First *n* numbers, first *n* squares','\\frac{n(n+1)}2\\qquad \\frac{n(n+1)(2n+1)}6'],['Binomial, and for small *x*','(a+b)^n=\\sum\\binom nr a^{n-r}b^r\\quad (1+x)^n\\approx1+nx']],{cols:3,es:36}),
  sheet('Geometry on one page',[
    ['Angles of a triangle','\\L\\alpha+\\F\\beta+\\V\\gamma=180\\deg'],['Angles of an *n*-gon','(n-2)\\times180\\deg'],['Right triangle','a^2+b^2=c^2'],
    ['Similar figures','\\frac{a\'}a=\\frac{b\'}b=\\frac{c\'}c=k'],['Scaling up by *k*','\\text{length }k\\quad\\text{area }k^2\\quad\\text{volume }k^3'],['Parallelogram','\\E A=b\\,h'],
    ['Triangle','\\E A=\\half bh=\\half ab\\sin C'],['Triangle from its sides','\\E A=\\sqrt{s(s-a)(s-b)(s-c)}\\quad s=\\frac{a+b+c}2'],['Trapezium','\\E A=\\half(a+b)\\,h'],
    ['Circle','2\\pi r\\qquad \\E A=\\pi r^2'],['Arc and sector, *θ* in radians','l=r\\A\\theta\\qquad \\E A=\\half r^2\\A\\theta'],['Prism and cylinder','\\E V=\\text{base}\\times h\\qquad \\E V=\\pi r^2h'],
    ['Pyramid and cone','\\E V=\\third\\,\\text{base}\\times h\\qquad \\E V=\\third\\pi r^2h'],['Sphere','4\\pi r^2\\qquad \\E V=\\frac43\\pi r^3'],['Curved sides: cylinder, cone','2\\pi rh\\qquad \\pi r\\,l']],{cols:3,es:38}),
  sheet('Trigonometry and coordinates on one page',[
    ['Right triangle','\\sin\\A\\theta=\\frac{\\F P}H\\quad \\cos\\A\\theta=\\frac{\\L B}H\\quad \\tan\\A\\theta=\\frac{\\F P}{\\L B}'],['Always true','\\sin^2\\A\\theta+\\cos^2\\A\\theta=1'],['Small angles in radians','\\sin\\A\\theta\\approx\\A\\theta\\qquad \\cos\\A\\theta\\approx1-\\frac{\\A\\theta^2}2'],
    ['Sine of a sum','\\sin(a\\pm b)=\\sin a\\cos b\\pm\\cos a\\sin b'],['Cosine of a sum','\\cos(a\\pm b)=\\cos a\\cos b\\mp\\sin a\\sin b'],['Double angle','\\sin2\\A\\theta=2\\sin\\A\\theta\\cos\\A\\theta\\quad \\cos2\\A\\theta=1-2\\sin^2\\A\\theta'],
    ['Law of sines','\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}'],['Law of cosines','a^2=b^2+c^2-2bc\\cos A'],['Radians','180\\deg=\\pi\\text{ rad}\\qquad 1\\text{ rad}=57.3\\deg'],
    ['Distance of two points','d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}'],['Slope','\\V m=\\frac{\\F{y_2-y_1}}{\\L{x_2-x_1}}=\\tan\\A\\theta'],['Straight line','\\F y=\\V m\\L x+\\E c'],
    ['Perpendicular lines','\\V{m_1}\\V{m_2}=-1'],['Circle','(x-a)^2+(y-b)^2=r^2'],['Parabola and ellipse','y^2=4ax\\qquad \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1']],{cols:3,es:37}),
  sheet('Calculus, vectors and chance on one page',[
    ['Derivatives','(x^n)\'=nx^{n-1}\\quad (e^x)\'=e^x\\quad (\\ln x)\'=\\frac1x'],['Sine and cosine','(\\sin x)\'=\\cos x\\qquad (\\cos x)\'=-\\sin x'],['Product and quotient','(uv)\'=u\'v+uv\'\\qquad \\left(\\frac uv\\right)\'=\\frac{u\'v-uv\'}{v^2}'],
    ['Chain rule','\\frac{\\dd y}{\\dd x}=\\frac{\\dd y}{\\dd u}\\cdot\\frac{\\dd u}{\\dd x}'],['Integrals','\\int x^n\\dd x=\\frac{x^{n+1}}{n+1}+C\\qquad \\int\\frac{\\dd x}x=\\ln|x|+C'],['With limits','\\int_a^b f(x)\\,\\dd x=F(b)-F(a)'],
    ['Sum of two vectors','s=\\sqrt{a^2+b^2+2ab\\cos\\A\\theta}'],['Dot product','\\b a\\cdot\\b b=ab\\cos\\A\\theta=a_xb_x+a_yb_y+a_zb_z'],['Cross product','|\\b a\\times\\b b|=ab\\sin\\A\\theta'],
    ['Mean','\\bar x=\\frac{\\sum x_i}n'],['Standard deviation','\\sigma=\\sqrt{\\frac{\\sum(x_i-\\bar x)^2}n}'],['Permutations, combinations','{}^nP_r=\\frac{n!}{(n-r)!}\\qquad {}^nC_r=\\frac{n!}{r!\\,(n-r)!}'],
    ['Not','P(\\text{not }A)=1-P(A)'],['Or','P(A)+P(B)-P(A\\text{ and }B)'],['And, if independent','P(A)\\times P(B)']],{cols:3,es:38}),

  sheet('How to read the signs',[
    ['is not equal to','a\\ne b'],['is about equal to','a\\approx b'],['is proportional to','y\\propto x'],['less than, more than','a<b\\quad c>d'],['at most, at least','a\\le b\\quad c\\ge d'],
    ['much smaller than','a\\ll b'],['plus or minus','a\\pm b'],['size, without the sign','|x|'],['third root','\\sqrt[3]x'],['infinity: no end','\\infty'],
    ['this gives','A\\Rightarrow B'],['each gives the other','A\\iff B'],['belongs to','x\\in A'],['in both, in at least one','A\\cap B\\quad A\\cup B'],['therefore, because','\\therefore\\quad\\because',60],
    ['is parallel to','g\\parallel h'],['is perpendicular to','g\\perp h'],['same shape and size','\\triangle\\;ABC\\cong\\triangle\\;DEF',34],['same shape','\\triangle\\;ABC\\sim\\triangle\\;DEF',34],['change of *x*','\\Delta x'],
    ['add them all up','\\sum x_i'],['what it heads towards','\\Lim{x\\to a}'],['derivative: the slope','\\frac{\\dd y}{\\dd x}\\;\\text{ or }\\;f\'(x)'],['integral: the total','\\int_a^b f\\,\\dd x'],['mean value','\\bar x'],
    ['vector and its size','\\b a\\quad |\\b a|'],['unit vector','\\hat a'],['factorial','n!'],['*n* choose *r*','{}^nC_r'],['imaginary unit','i^2=-1']],{cols:5,es:42,topic:'Signs and symbols'}),

  table('Greek','All the Greek letters, and what physics does with them',[
    ['','Name','Stands for','','Name','Stands for','','Name','Stands for'],
    ['α','alpha','angle, angular acceleration','ι','iota','hardly used','ρ','rho','density'],
    ['β','beta','angle','κ','kappa','hardly used','σ, Σ','sigma','stress, spread, sum'],
    ['γ','gamma','ratio of two heat capacities','λ','lambda','wavelength, decay rate','τ','tau','torque'],
    ['δ, Δ','delta','small change, change','μ','mu','friction, “micro”','υ','upsilon','hardly used'],
    ['ε','epsilon','strain','ν','nu','frequency','φ','phi','phase, angle'],
    ['ζ','zeta','hardly used','ξ','xi','hardly used','χ','chi','hardly used'],
    ['η','eta','viscosity, efficiency','ο','omicron','looks like an o','ψ','psi','quantum waves'],
    ['θ','theta','angle','π','pi','3.14159…','ω, Ω','omega','angular speed, ohm']],
    {fs:28,topic:'Alphabet',cw:[6,8,20,5,10,18,7,9,17]}),

  times('The timetable: where each physics chapter stops',['Numbers','Factors','Fractions','Ratio','Powers','Logarithms','Algebra','Equations','Quadratics','Sequences','Geometry','Volume','Trigonometry','Coordinates','Graphs','Differentiation','Integration','Vectors','Statistics','Probability'],{topic:'Every name and every number is a link'})
];
