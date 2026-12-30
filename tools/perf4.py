import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from playwright.sync_api import sync_playwright
import sys
lev=sys.argv[1];js=sys.argv[2]
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':420,'height':195},device_scale_factor=1,has_touch=True,is_mobile=True);p=c.new_page();p.add_init_script("""window.__lev=%r;window.__M={};(()=>{const P=WebGL2RenderingContext.prototype;let pr=0,va=0;const ids=new Map(),id=o=>{if(!ids.has(o))ids.set(o,ids.size);return ids.get(o)};const u=P.useProgram;P.useProgram=function(x){pr=id(x);return u.call(this,x)};const v=P.bindVertexArray;P.bindVertexArray=function(x){va=id(x);return v.call(this,x)};for(const n of['drawElements','drawElementsInstanced','drawArrays']){const o=P[n];P[n]=function(...a){const k=pr+':'+va+':'+Math.round((n=='drawArrays'?a[2]:a[1])/3000)+'k'+(n=='drawElementsInstanced'?'x'+a[4]:'');const t=(n=='drawArrays'?a[2]:a[1])/3*(n=='drawElementsInstanced'?a[4]:1);const q=__M[k]=__M[k]||[0,0];q[0]++;q[1]+=t;return o.apply(this,a)}}})()"""%lev);p.goto("file://"+ROOT+"index.html")
    for _ in range(400):
        p.wait_for_timeout(200)
        if p.evaluate("!!(window.proto&&proto.WR)"):break
    p.evaluate("document.getElementById('menu').hidden=true;proto.lockQ(4)");p.evaluate(js);p.wait_for_timeout(1500)
    print(p.evaluate("new Promise(r=>{let n=0;const f=()=>{if(n==0)for(const k in __M)delete __M[k];if(++n==9)r(Object.entries(__M).map(([k,q])=>[k,q[0]/8,Math.round(q[1]/8000)]).filter(q=>q[2]>5).sort((a,b)=>b[2]-a[2]).slice(0,26).map(q=>q.join(' ')).join('\\n'));else requestAnimationFrame(f)};requestAnimationFrame(f)})"))
    print(p.evaluate("JSON.stringify(proto.tris())"))
