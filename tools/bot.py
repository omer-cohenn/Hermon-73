import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from playwright.sync_api import sync_playwright
import sys,time
n=int(sys.argv[1]);J=open(ROOT+'tools/'+(sys.argv[3] if len(sys.argv)>3 else 'bot.js')).read()
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);p=b.new_page(viewport={'width':160,'height':90});er=[]
    p.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:400]));p.add_init_script("window.__raf=requestAnimationFrame.bind(window);let __n=0;window.requestAnimationFrame=f=>{if(window.STOPR)return 0;return __raf(f)}")
    p.add_init_script("window.__lev=%r"%(sys.argv[2] if len(sys.argv)>2 else "hermon"));p.goto("file://"+ROOT+"index.html")
    for _ in range(300):
        p.wait_for_timeout(200)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    p.evaluate("window.STOPR=1");p.wait_for_timeout(800);print(er[:2],flush=True)
    for i in range(n):
        t=time.time();print(p.evaluate(J,i),round(time.time()-t,1),flush=True)
    print(er[:3])
