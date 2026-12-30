import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
# גיליון פריימים: film.py level "[('PRO',0),(3,1)]" out.png  שלושה זמנים לכל שוט
from playwright.sync_api import sync_playwright
from PIL import Image
import sys
lev=sys.argv[1];S=eval(sys.argv[2]);out=sys.argv[3];F=eval(sys.argv[4]) if len(sys.argv)>4 else [.12,.5,.88]
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':640,'height':296},device_scale_factor=1,has_touch=True,is_mobile=True);p=c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)))
    p.add_init_script("window.__lev=%r"%lev);p.goto("file://"+ROOT+"index.html")
    for _ in range(300):
        p.wait_for_timeout(250)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    p.evaluate("document.getElementById('menu').hidden=true;proto.lockQ(5);var s=document.createElement('style');s.textContent='#skip{display:none}';document.head.append(s)")
    I=[]
    for z,i in S:
        for f in F:
            p.evaluate("([z,i,f])=>{proto.cv(z,i,.1);const d=proto.cine().l[i].d;proto.cv(z,i,d*f)}",[z,i,f]);p.wait_for_timeout(700);p.screenshot(path='/tmp/f.png',timeout=60000);I.append(Image.open('/tmp/f.png').convert('RGB'))
    print(er[:3])
n=len(F);o=Image.new('RGB',(640*n,296*((len(I)+n-1)//n)))
for k,im in enumerate(I):o.paste(im,(640*(k%n),296*(k//n)))
o.save(out)
