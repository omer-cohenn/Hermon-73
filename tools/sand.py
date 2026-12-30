import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
# ארגז חול לאנימציות: sand.py "cup,salute" out.png [yaw]  שורה לכל תנועה, 6 שלבים בזמן
from playwright.sync_api import sync_playwright
from PIL import Image
import sys
A=sys.argv[1].split(',');out=sys.argv[2];yaw=sys.argv[3] if len(sys.argv)>3 else '2.64'
TT={'cup':[.3,1.6,2.1,2.8,3.5,4.6],'pour':[.3,.9,1.5,2.4,3.3,4.2],'mag':[.3,.7,1.1,1.5,2.0,2.4],'map':[.4,1.4,2.3,3.1,3.9,4.9],'rope':[.4,.8,1.2,1.6,2.0,2.4],'clap':[.4,.6,.8,1.0,1.2,1.6]}
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);p=b.new_page(viewport={'width':1500,'height':400});er=[];p.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:300]))
    p.add_init_script("try{localStorage.setItem('hlite','1')}catch(e){}");p.goto("file://"+ROOT+"index.html")
    for _ in range(300):
        p.wait_for_timeout(250)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    print(er)
    p.evaluate("proto.setQ(1);document.getElementById('menu').hidden=true;document.querySelectorAll('.hud,.t,#stick,#top').forEach(e=>e.style.display='none')")
    f=[]
    for k,a in enumerate(A):
        n,_,w=a.partition(':');T=TT.get(n,[.4,.8,1.3,1.9,2.6,3.4]);L=','.join(f"['{n}',{t},{w or 0}]" for t in T)
        p.evaluate(f"proto.sand([{L}],{yaw});proto.P.z=3.35;proto.P.eye=1.36;proto.P.yaw=0;proto.P.pitch=-.03;proto.P.ads=.4");p.wait_for_timeout(900);p.screenshot(path=f'/tmp/sd{k}.png',timeout=120000);f.append(f'/tmp/sd{k}.png')
    print(er)
o=Image.new('RGB',(1500,400*len(f)))
for i,x in enumerate(f):o.paste(Image.open(x).convert('RGB'),(0,400*i))
o.save(out)
