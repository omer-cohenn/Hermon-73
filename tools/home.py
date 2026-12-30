import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for n,(w,h) in enumerate([(844,390),(390,844)]):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.3,has_touch=True,is_mobile=True);p=c.new_page();p.add_init_script("window.__lev=''");p.goto("file://"+ROOT+"index.html");p.wait_for_timeout(2500);p.screenshot(path=f'/tmp/h{n}.png')
