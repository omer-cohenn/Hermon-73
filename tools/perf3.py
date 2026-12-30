import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from playwright.sync_api import sync_playwright
import sys
lev=sys.argv[1];V=eval(sys.argv[2])
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':420,'height':195},device_scale_factor=1,has_touch=True,is_mobile=True);p=c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)));p.add_init_script("""window.__lev=%r;window.__T=0;window.__C=0;(()=>{const P=WebGL2RenderingContext.prototype;for(const n of['drawElements','drawElementsInstanced','drawArrays']){const o=P[n];P[n]=function(...a){__C++;__T+=(n=='drawArrays'?a[2]:a[1])/3*(n=='drawElementsInstanced'?a[4]:1);return o.apply(this,a)}}})()"""%lev);import time;t0=time.time();p.goto("file://"+ROOT+"index.html")
    for _ in range(400):
        p.wait_for_timeout(200)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    print(lev,'load',round(time.time()-t0,1),er[:1])
    p.evaluate("document.getElementById('menu').hidden=true;proto.lockQ(4)")
    for js in V:
        p.evaluate(js);p.wait_for_timeout(700)
        print(p.evaluate("new Promise(r=>{let n=0,t=performance.now();__T=0;__C=0;const f=()=>{if(++n==12)r({ms:Math.round((performance.now()-t)/12),ktri:Math.round(__T/12/1000),calls:Math.round(__C/12)});else requestAnimationFrame(f)};requestAnimationFrame(f)})"),js[:60])
