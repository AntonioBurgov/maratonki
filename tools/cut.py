# Обувките без фон: snimki/*.webp + маска от Vision (mask.swift) → assets/img и размерите в js/data.js. Пуска се: python3 tools/cut.py
import cv2,numpy as np,subprocess,os,re,glob,json
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..'); M='render/m'; os.makedirs(M,exist_ok=True); os.makedirs('assets/img',exist_ok=True)
F=sorted(glob.glob('snimki/*.webp'))
for f in F: subprocess.run(['dwebp','-quiet',f,'-o',f'{M}/{os.path.basename(f)[:-5]}.png'],check=True)
if not os.path.exists(M+'/mask'): subprocess.run(['swiftc','-O','tools/mask.swift','-o',M+'/mask'],check=True)
subprocess.run([M+'/mask']+[f'{M}/{os.path.basename(f)[:-5]}.png' for f in F],check=True,stdout=subprocess.DEVNULL)
webp=lambda p,o,q=90:subprocess.run(['cwebp','-quiet','-q',str(q),'-m','6','-sharp_yuv','-alpha_q','95',p,'-o',f'assets/img/{o}.webp'],check=True)
CROP={'pavazh':(('side',600,410,540),('back',800,400,470)),'neon':(('side',640,415,540),('front',700,330,540)),'opora':(('side',640,450,520),('back',800,490,540))}
IM={}
for f in F:
    n=os.path.basename(f)[:-5]; k=n.replace('-side',''); im=cv2.imread(f'{M}/{n}.png').astype(np.float32); h,w=im.shape[:2]; m=cv2.resize(cv2.imread(f'{M}/{n}-m.png',0),(w,h))
    c,_=cv2.findContours((m>127).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); full=np.zeros((h,w),np.uint8); cv2.drawContours(full,[max(c,key=cv2.contourArea)],-1,255,-1)   # обувката е плътна: без дупки по маската
    m=np.where(full>0,np.maximum(m,cv2.erode(full,np.ones((7,7)))),0).astype(np.float32)/255
    m=np.clip((cv2.GaussianBlur(m,(0,0),2)-.5)/.34,0,1)
    core=cv2.erode((m>.98).astype(np.uint8),np.ones((3,3))); _,lb=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)      # цветът по ръба идва отвътре, за да няма сив кант
    ys,xs=np.nonzero(core); lut=np.zeros((lb.max()+1,3),np.float32); lut[lb[ys,xs]]=im[ys,xs]; im=np.where((core>0)[...,None],im,cv2.GaussianBlur(lut[lb],(0,0),1))
    ys,xs=np.nonzero(m>.02); r=np.dstack([im.clip(0,255),m*255])[ys.min():ys.max()+1,xs.min():xs.max()+1].astype(np.uint8); H,W=r.shape[:2]
    cv2.imwrite(f'{M}/{k}.cut.png',r); webp(f'{M}/{k}.cut.png',k); IM[k]=[W,H]
    a=r[...,3:]/255.; p=np.dstack([r[...,:3]*a,r[...,3:]]).astype(np.float32); s=cv2.resize(p,(420,round(420*H/W)),interpolation=cv2.INTER_AREA); s[...,:3]/=np.maximum(s[...,3:]/255,1e-3); cv2.imwrite(f'{M}/{k}.s.png',s.clip(0,255).astype(np.uint8)); webp(f'{M}/{k}.s.png',k+'-s',86); IM[k+'-s']=[420,s.shape[0]]
for k,v in CROP.items():        # едри планове на материала
    for j,(a,x,y,w) in enumerate(v): q=cv2.imread(f'{M}/{k}-{a}.png')[y:y+int(w*.7),x:x+w]; cv2.imwrite(f'{M}/{k}-{j}.png',cv2.resize(q,(800,560),interpolation=cv2.INTER_LANCZOS4)); webp(f'{M}/{k}-{j}.png',f'{k}-{j}',84)
s=open('js/data.js').read(); s=re.sub(r'export const IM=.*?;\n',lambda _:'export const IM='+json.dumps(IM)+';\n',s); open('js/data.js','w').write(s); print(IM)
