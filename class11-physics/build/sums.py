# recalculates every plain numeric equality found in the slide texts, labels and equation descriptions
# python3 build/sums.py out/ch00/project/slides   (wrong sums that a slide shows on purpose are listed too: read the list)
import re,sys,math,glob,html,os
D=sys.argv[1]
SUP=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻','0123456789-'); FR={'½':'(1/2)','⅓':'(1/3)','¼':'(1/4)','⅔':'(2/3)','¾':'(3/4)','⅛':'(1/8)','⅕':'(1/5)','⅙':'(1/6)'}
def clean(h):
    h=re.sub(r'<div class="foot">.*?<div class="pg"></div></div>','',h,flags=re.S); out=[]
    out+=re.findall(r'aria-label="([^"]*)"',h)
    h=re.sub(r'<svg.*?</svg>',' ',h,flags=re.S)
    h=re.sub(r'<sup>(.*?)</sup>',lambda m:'^('+re.sub(r'<[^>]+>','',m[1])+')',h)
    h=re.sub(r'<sub>.*?</sub>','_',h)
    for b in re.split(r'</(?:p|h1|h2|h3|li|td|th|div)>|<br ?/?>',h): out.append(re.sub(r'<[^>]+>','',b))
    return [html.unescape(x).replace('\u00a0',' ').replace('\u2060','') for x in out]
def ev(e):
    e=e.strip().rstrip('.,;:')
    e=re.sub(r'(?<=\d) (?=\d{3}(?!\d))','',e); e=re.sub(r'(?<=\d),(?=\d{2,3}(?!\d))','',e)
    e=re.sub(r'([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)',lambda m:'**('+m[1].translate(SUP)+')',e)
    for a,b in FR.items(): e=re.sub(r'(\d)'+a,r'(\1+'+b+')',e); e=e.replace(a,b)
    e=e.replace('×','*').replace('·','*').replace('÷','/').replace('−','-').replace('^','**').replace('[','(').replace(']',')')
    e=re.sub(r'∛\(?(\d+)\)?',r'((\1)**(1/3))',e); e=re.sub(r'√(\d+(?:\.\d+)?)',r'math.sqrt(\1)',e); e=e.replace('√(','math.sqrt(')
    e=re.sub(r'(\d)\s*(?=math|\()',r'\1*',e); e=re.sub(r'\)\s*(?=[\d(m])',')*',e); e=e.replace('**(','**(').replace('***(','**(')
    e=re.sub(r'\*\*\*','**',e)
    if not re.fullmatch(r'[\d\s.+\-*/()]*(?:math\.sqrt[\d\s.+\-*/()]*)*',e) or not re.search(r'\d',e): return None
    try: return float(eval(e,{'math':math,'__builtins__':{}}))
    except Exception: return None
N=0; bad=[]
NUM=r'[\d\s.,+\-−×·÷/()\[\]^√∛⁰¹²³⁴⁵⁶⁷⁸⁹⁻½⅓¼⅔¾⅛⅕⅙]+'
for f in sorted(glob.glob(D+'/*.html'),key=lambda p:int(re.findall(r'\d+',os.path.basename(p))[0])):
    k=os.path.basename(f)[:-5]
    for t in clean(open(f,encoding='utf8').read()):
        for m in re.finditer(r'(?:'+NUM+r'[=≈])+'+NUM,t):
            parts=re.split(r'([=≈])',m[0]); vals=[(parts[i],ev(parts[i])) for i in range(0,len(parts),2)]; ops=parts[1::2]
            for i,op in enumerate(ops):
                (a,x),(b,y)=vals[i],vals[i+1]
                if x is None or y is None: continue
                N+=1; tol=max(1e-9,abs(y)*(.006 if op=='=' else .06)); dec=re.search(r'\.(\d+)\D*$',b.strip()); 
                if dec: tol=max(tol if op=='≈' else 0,.5001*10**-len(dec[1]))
                elif op=='=' : tol=max(1e-9,abs(y)*1e-9)
                if abs(x-y)>tol: bad.append((k,a.strip(),op,b.strip(),round(x,6),round(y,6),t.strip()[:110]))
print(N,'equalities recalculated,',len(bad),'to look at'); 
for b in bad: print(*b,sep=' | ')
