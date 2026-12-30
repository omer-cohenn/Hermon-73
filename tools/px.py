import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
# צילום תקריב: רשימת קריאות js, מצב טלפון או מלא
from playwright.sync_api import sync_playwright
from PIL import Image
import sys
S=eval(sys.argv[1]);out=sys.argv[2];lite=sys.argv[3] if len(sys.argv)>3 else '0';W,H=(700,520)
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=1);p=c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)));p.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else 0)
    p.add_init_script("try{localStorage.setItem('hlite','%s')}catch(e){}"%lite);p.add_init_script("window.__lev=%r"%(sys.argv[4] if len(sys.argv)>4 else "hermon"));p.goto("file://"+ROOT+"index.html")
    for _ in range(300):
        p.wait_for_timeout(250)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    if er:print(er);sys.exit()
    p.evaluate("proto.setQ(1);document.getElementById('menu').hidden=true;document.getElementById('skip').style.display='none'")
    for k,js in enumerate(S):
        p.evaluate(js);p.wait_for_timeout(900);p.screenshot(path=f'/tmp/x{k}.png',timeout=120000,clip={'x':0,'y':60,'width':W,'height':H-120})
    print(er[:4])
h=H-120;n=len(S);o=Image.new('RGB',(W*3,h*((n+2)//3)))
for i in range(n):o.paste(Image.open(f'/tmp/x{i}.png').convert('RGB'),(W*(i%3),h*(i//3)))
o.save(out)
