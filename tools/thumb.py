import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from playwright.sync_api import sync_playwright
from PIL import Image
import sys
V={'souk':"proto.go(0,0,-20,0);for(let i=0;i<8;i++)proto.step(.02);proto.P.dead=0;proto.P.carry=1",'port':"proto.go(0,26,-3,.6);proto.P.carry=1",'hermon':"proto.cv('EPI',0,3)",'mezach':"proto.cv('EPI',0,3)",'suez':"proto.cv('PRO',0,14)"}
for a in sys.argv[1:]:
    l,_,js=a.partition('=');js=js or V[l]
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);p=b.new_page(viewport={'width':900,'height':506});p.add_init_script("window.__lev=%r"%({'souk':'souk:tdm','port':'port:tdm'}.get(l,l)));p.goto("file://"+ROOT+"index.html")
        for _ in range(300):
            p.wait_for_timeout(250)
            if p.evaluate("!!(window.proto&&proto.WR)"):break
        p.evaluate("proto.setQ(1);document.getElementById('menu').hidden=true;var s=document.createElement('style');s.textContent='#bars,.hud,.t,#top,#stick,#sub,#cap,#skip,#bTake{display:none!important}';document.head.append(s)");p.evaluate(js);p.wait_for_timeout(2500);p.screenshot(path='/tmp/t.png',timeout=60000)
    im=Image.open('/tmp/t.png').convert('RGB');im=im.crop((0,60,900,450)).resize((600,260),Image.LANCZOS);im.save(f'thumbs/{l}.jpg',quality=74,optimize=True);print(l)
