import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from playwright.sync_api import sync_playwright
import sys
lev=sys.argv[1];js=sys.argv[2]
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':420,'height':195},device_scale_factor=1,has_touch=True,is_mobile=True);p=c.new_page();p.add_init_script("window.__lev=%r"%lev);p.goto("file://"+ROOT+"index.html")
    for _ in range(400):
        p.wait_for_timeout(200)
        if p.evaluate("!!(window.proto&&proto.WR)"):break
    p.evaluate(js)
    print(p.evaluate("""(()=>{const P=proto.P,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),R=[];for(const p of proto.PL){let s=0,n=[0,0,0],sh=0;for(const v of p.I){const dx=v[3]-P.x,dz=v[11]-P.z,r=v[16],d=Math.hypot(dx,dz),a=dx*fx+dz*fz,c=Math.abs(dx*fz-dz*fx);if(Math.abs(dx)<28&&Math.abs(dz)<28)sh+=p.tri[2];if(d-r>p.far*.5||a<-r||c>Math.max(0,a)*1.25+r*1.35)continue;const l=d-r<p.d1*.34?0:d-r<p.d2*.34?1:2;n[l]++;s+=p.tri[l]}if(s+sh>8000)R.push([p.name,Math.round(s/1000),n.join('/'),p.tri.join('/'),'sh',Math.round(sh/1000),p.d1*.34|0,p.d2*.34|0])}R.sort((a,b)=>b[1]-a[1]);let w=0;for(const q of proto.WR){const d=Math.hypot(q.x-P.x,q.z-P.z);if(q.far||d<130)w+=(q.far||d-q.r<12?q.n:q.n2||q.n)/3}return R.slice(0,16).map(r=>r.join(' ')).join('\\n')+'\\nworld '+Math.round(w/1000)+' far '+Math.round(proto.WR.filter(q=>q.far).reduce((a,q)=>a+q.n,0)/3000)})()"""))
