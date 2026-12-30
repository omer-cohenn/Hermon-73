import os
ROOT=os.path.dirname(os.path.abspath(__file__))+'/'
import glob,subprocess,sys
S=ROOT+'src/'
rd=lambda f:open(f).read()
eng=''.join(rd(f)+'\n' for f in sorted(glob.glob(S+'[0-9]*.js')))
core={f.split('/')[-1][0]:rd(f)+'\n' for f in sorted(glob.glob(S+'core/*.js'))}
LEV=[l for l in['hermon','mezach','suez','souk','port'] if glob.glob(S+'lv/%s/*.js'%l)]
out=''
for l in LEV:
    F={f.split('/')[-1][0]:rd(f)+'\n' for f in sorted(glob.glob(S+'lv/%s/*.js'%l))}
    kit=''.join(rd(f)+'\n' for f in sorted(glob.glob(S+'kit/*.js'))) if l!='hermon' else ''
    if l in('souk','port'):F['c']=rd(S+'dm/c_dm.js');F['d']='const PRO=[],CUTS={},EPI=[],MTX=T;'
    g=lambda k:F.get(k,'')
    out+="\nLEVELS.%s=()=>{\n"%l+(kit if l!='hermon' else '')+g('a')+(rd(S+'kit/c_split.txt')+'const panoDraw=()=>{};\n' if l!='hermon' else '')+g('b')+core['c']+core['d']+g('c')+core['e']+core['f']+g('d')+core['g']+core['h']+g('e')+core['i']+core['j']+"\n};\n"
menu=rd(S+'menu.js')
s=eng+"\nconst LEVELS={};\n"+out+menu
import base64,os
CL={'hermon':'c-h','mezach':'c-m','suez':'c-s','souk':'c-k','port':'c-p'}
th='<style>'+''.join('.%s{background-image:linear-gradient(180deg,#0000 20%%,#000c),url(data:image/jpeg;base64,%s)!important;background-size:cover!important;background-position:center!important}'%(CL[l],base64.b64encode(open(ROOT+'thumbs/%s.jpg'%l,'rb').read()).decode()) for l in LEV if os.path.exists(ROOT+'thumbs/%s.jpg'%l))+'</style>'
open(ROOT+'index.html','w').write(rd(S+'head.html').replace('</style>','</style>'+th,1)+s+rd(S+'tail.html'))
t=s;open('/tmp/hermon_check.js','w').write(t)
r=subprocess.run(['node','--check','/tmp/hermon_check.js'],capture_output=True,text=True).stderr;print(r[:300],r[-300:] if r else 'ok',len(s),LEV)
