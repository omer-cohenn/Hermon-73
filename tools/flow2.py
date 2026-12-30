import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
# מעבר מהתפריט: כרטיס, התחל, דילוג, כל מעברי הסרטונים, סיום. בלי רינדור כבד
from playwright.sync_api import sync_playwright
import sys
lev=sys.argv[1];mode=sys.argv[2] if len(sys.argv)>2 else ''
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);c=b.new_context(viewport={'width':300,'height':140},has_touch=True,is_mobile=True);p=c.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)+(e.stack or '')[:500]));p.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else 0)
    p.add_init_script("window.__lev=''");p.goto("file://"+ROOT+"index.html");p.wait_for_timeout(1500)
    print('home',p.evaluate("[...document.querySelectorAll('#home .crd:not([hidden]) b')].map(e=>e.textContent).join(',')"))
    sel=f'#home [data-l="{lev}"]'+(f'[data-m="{mode}"]' if mode else '')
    p.evaluate("s=>document.querySelector(s).click()",sel)
    for _ in range(300):
        p.wait_for_timeout(250)
        if er or p.evaluate("!!(window.proto&&proto.WR)"):break
    p.wait_for_timeout(500);p.evaluate("document.querySelector('#go').click()");p.wait_for_timeout(1200);print('intro cine',p.evaluate("!!proto.cine()"));
    if p.evaluate("!!proto.cine()"):p.evaluate("document.querySelector('#skip').click()");p.wait_for_timeout(700)
    print('run',p.evaluate("[proto.s.zone,proto.s.run,!!proto.cine()]"),er[:2])
    if not mode:
        N=p.evaluate("proto.STEPS.length")
        for z in range(N-1):
            r=p.evaluate("z=>proto.adv(z)",z)
            if r:
                p.wait_for_timeout(700);p.evaluate("document.querySelector('#skip').click()");p.wait_for_timeout(500)
            print(z,'cine' if r else '-',p.evaluate("[proto.s.zone,!!proto.cine(),proto.s.run,+proto.P.x.toFixed(1),+(-proto.P.z).toFixed(1),proto.mt().slice(0,2).map(m=>+(Math.hypot(m.x-proto.P.x,m.z-proto.P.z)).toFixed(1))]"),er[:2])
        p.evaluate("proto.fin()");p.wait_for_timeout(700);print('end cine',p.evaluate("!!proto.cine()"));p.evaluate("document.querySelector('#skip').click()");p.wait_for_timeout(700)
        print(p.inner_text('#menu')[:160].replace('\n',' | '),er[:2])
