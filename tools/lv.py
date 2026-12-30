import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
# צילומים במצב טלפון: lv.py '[js,...]' out.png [level]
from playwright.sync_api import sync_playwright
from PIL import Image
import sys,os
S=eval(sys.argv[1]);out=sys.argv[2];
try:os.remove(sys.argv[2])
except OSError:pass
lev=sys.argv[3] if len(sys.argv)>3 else 'hermon'
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True);p=c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:300]));p.on('console',lambda m:er.append(m.text[:400]) if m.type=='error' else 0)
    p.add_init_script("window.__lev=%r"%lev);p.goto("file://"+ROOT+"index.html")
    for _ in range(300):
        p.wait_for_timeout(250)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    if er:print(er);sys.exit()
    p.evaluate("document.getElementById('menu').hidden=true;proto.lockQ&&proto.lockQ(4)")
    n=0
    for k,js in enumerate(S):
        try:p.evaluate(js);p.wait_for_timeout(1100);p.screenshot(path=f'/tmp/v{k}.png',timeout=60000);n+=1
        except Exception as e:print(k,str(e)[:300]);break
    print(er[:4])
w,h=1000,462;o=Image.new('RGB',(w*2,h*((n+1)//2)))
for i in range(n):o.paste(Image.open(f'/tmp/v{i}.png').convert('RGB').resize((w,h)),(w*(i%2),h*(i//2)))
o.save(out)
