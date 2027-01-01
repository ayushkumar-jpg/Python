# python3 -I build/montage.py <out.png>   newest viewer look as one contact sheet
import sys,glob,os
from PIL import Image
d=max(glob.glob('/opt/frame-emulator/run/look-*'),key=os.path.getmtime)
fs=sorted(glob.glob(d+'/*.png'),key=lambda f:(len(f),f)); im=[Image.open(f).convert('RGB') for f in fs]
im=[i.crop((int(i.width*.245),int(i.height*.17),int(i.width*.92),int(i.height*.9))) if k or len(im)==1 else i.crop((int(i.width*.245),int(i.height*.17),int(i.width*.92),int(i.height*.9))) for k,i in enumerate(im)]
w,h=im[0].size; c=2 if len(im)>1 else 1; r=-(-len(im)//c); s=Image.new('RGB',(c*w,r*h),'white')
for k,i in enumerate(im): s.paste(i,((k%c)*w,(k//c)*h))
s.save(sys.argv[1]); print(d,len(im),s.size)
