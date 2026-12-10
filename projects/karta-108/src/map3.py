# Карта на 3 месяца: 5 сфер × 2 цели + Северная звезда. Запуск из build/ (см. build.sh)
from PIL import Image, ImageDraw, ImageFont
import numpy as np, textwrap
F=lambda n,s: ImageFont.truetype(n+'.ttf',s)
BG=(28,21,80);TXT=(255,248,240);MUTE=(198,188,235)
COL={'Я':(255,122,92),'Яркость':(255,201,60),'Реализация':(92,200,255),'Деньги':(255,79,163),'Мы':(180,156,255)}
TITLE='КАРТА';SUB='декабрь 2026 — март 2027'
# (col,row,span,key,sphere,label)
L=[(0,0,2,'star','',''),
 (2,0,1,'lapland','Яркость','Лапландия этой зимой'),(3,0,1,'vocal','Яркость','Пою свою песню'),
 (2,1,1,'med','Я','Безумная любовь к себе'),(3,1,1,'pilates','Я','Пилатес 3 раза в неделю'),
 (0,2,1,'app','Реализация','Игра «Пароль»: 100 участниц'),(1,2,1,'zen','Реализация','zen.julienne: 100 тысяч'),
 (2,2,1,'income','Деньги','50 000 zł в месяц из своего дара'),(3,2,1,'fund','Деньги','Фонд изобилия: 10% с каждого прихода'),
 (0,3,1,'couple','Мы','Мы с мужем снова пара'),(1,3,1,'family','Мы','Мама без крика'),
 (2,3,1,'TXT1','',''),(3,3,1,'TXT2','',''),
]
def src(k):
  if k=='income': return Image.open('Доход 108 000 zł.jpg').convert('RGB').crop((150,350,1450,1650))
  if k=='fund': return Image.open('Фонд изобилия 1 000 000 USD.png').convert('RGB').crop((195,325,1095,1225))
  if k=='zen': return Image.open('zen grid.png').convert('RGB')
  if k=='star': return Image.open('star collage.jpg').convert('RGB')
  if k=='med': return Image.open('e9979c35-image.png').convert('RGB').crop((0,700,3584,4284))
  return Image.open(f'cells/{k}.png').convert('RGB')
def fit(im,s):
  w,h=im.size;m=min(w,h);im=im.crop(((w-m)//2,(h-m)//2,(w-m)//2+m,(h-m)//2+m));return im.resize((s,s),Image.LANCZOS)
def grade(im):
  a=np.asarray(im).astype(float)/255;lum=(a*[.3,.59,.11]).sum(2,keepdims=True)
  a=a*0.82+lum*0.18;a=0.04+a*0.92;a=a+np.array([0.02,0.008,-0.012])*(1-abs(lum-0.5)*1.2);a=0.5+(a-0.5)*0.95
  return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
def wrap(d,t,f,w):
  out=[];line=''
  for word in t.split():
    tt=(line+' '+word).strip()
    if d.textlength(tt,font=f)<=w: line=tt
    else: out.append(line);line=word
  out.append(line);return out
def tile(k,s,sph,lab,fs,fl):
  t=grade(fit(src(k),s))
  if not lab: return t
  g=Image.new('L',(1,s))
  for y in range(s): g.putpixel((0,y),int(max(0,(y-s*.45)/(s*.55))**1.2*215))
  t=Image.composite(Image.new('RGB',(s,s),(14,8,40)),t,g.resize((s,s)));d=ImageDraw.Draw(t)
  p=int(s*.07);lines=wrap(d,lab,fl,s-2*p);lh=int(fl.size*1.18)
  y=s-p-lh*len(lines)
  for i,l in enumerate(lines): d.text((p,y+i*lh),l,font=fl,fill=TXT)
  d.text((p,y-fs.size-int(s*.03)),sph.upper(),font=fs,fill=COL[sph]);return t
def txt_tile(k,s,f1,f2):
  t=Image.new('RGB',(s,s),(42,32,104));d=ImageDraw.Draw(t);p=int(s*.09)
  if k=='TXT1':
    d.text((p,p),'КАЖДОЕ УТРО',font=f2,fill=COL['Я'])
    y=p+f2.size+int(s*.06)
    for l in wrap(d,'«Какая же я охуенная»',f1,s-2*p): d.text((p,y),l,font=f1,fill=TXT);y+=int(f1.size*1.2)
  else:
    d.text((p,p),'3 МЕСЯЦА',font=f2,fill=COL['Яркость'])
    y=p+f2.size+int(s*.06)
    for l in wrap(d,'5 сфер · 10 целей · из радости',f1,s-2*p): d.text((p,y),l,font=f1,fill=TXT);y+=int(f1.size*1.2)
  return t
def board(cell,gap,fs,fl,ft1,ft2,r):
  W=cell*4+gap*3;H=cell*4+gap*3;b=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(b)
  for c,ro,sp,k,sph,lab in L:
    s=cell*sp+gap*(sp-1);x=c*(cell+gap);y=ro*(cell+gap)
    m=Image.new('L',(s,s),0);ImageDraw.Draw(m).rounded_rectangle((0,0,s-1,s-1),radius=r,fill=255)
    im=txt_tile(k,s,ft1,ft2) if k.startswith('TXT') else tile(k,s,sph,lab,fs,fl)
    b.paste(im,(x,y),m)
    if sp==2: d.rounded_rectangle((x,y,x+s-1,y+s-1),radius=r,outline=(255,201,60),width=max(4,cell//60))
  return b
def make(cell,gap,pad,top,bottom,sizes,out,canvas=None):
  fs,fl,ft1,ft2,ftitle,fsub=sizes
  bd=board(cell,gap,F('Manrope',fs),F('Manrope',fl),F('Unbounded',ft1),F('Manrope',ft2),int(cell*.06))
  if canvas: Wc,Hc=canvas
  else: Wc,Hc=bd.width+2*pad,bd.height+top+bottom
  o=Image.new('RGB',(Wc,Hc),BG);x=(Wc-bd.width)//2;y=top if not canvas else (Hc-bd.height)//2+top//3
  o.paste(bd,(x,y));d=ImageDraw.Draw(o)
  T=F('Unbounded',ftitle);d.text((x,y-ftitle-int(ftitle*.9)),TITLE,font=T,fill=TXT)
  d.text((x,y-int(ftitle*.75)),SUB,font=F('Manrope',fsub),fill=MUTE)
  o.save(out,quality=92)
make(620,20,90,340,90,(30,40,52,34,120,44),'Карта 3 месяца.jpg')
make(282,10,0,330,0,(15,19,25,16,70,30),'Карта 3 месяца — заставка.jpg',canvas=(1290,2796))
