function ik(A,Tg,a,b,pole){let d=sub(Tg,A),L=hypot(...d),u=nrm(d);L=min(L,a+b-.002);const q=(a*a-b*b+L*L)/(2*L),h=sqrt(max(0,a*a-q*q)),t=pole[0]*u[0]+pole[1]*u[1]+pole[2]*u[2],p=nrm(pole.map((v,i)=>v-u[i]*t));const K=A.map((v,i)=>v+u[i]*q+p[i]*h);return[K,A.map((v,i)=>v+u[i]*L)]}
const BN=()=>new Float32Array(320);

// ---------- ציור ----------
const box3=(M,x,y,z,a,b,c,k,u)=>draw(BOX,mul(M,mul(T(x,y,z),S(a,b,c))),k,u);
const bunk0=()=>0;// ========== אנימציה ==========
let DT=.016;const mixM=(A,B2,t)=>{const m=new Float32Array(16);for(let i=0;i<16;i++)m[i]=mix(A[i],B2[i],t);for(const c of[0,4,8]){const l=hypot(m[c],m[c+1],m[c+2])||1;for(let q=0;q<3;q++)m[c+q]/=l}return m},unS=m=>{m=m.slice();for(const c of[0,4,8]){const l=hypot(m[c],m[c+1],m[c+2])||1;for(let q=0;q<3;q++)m[c+q]/=l}return m};
const GS=.90,F1=(y,h)=>{const x=nrm(cross(y,h)),z=cross(x,y);return[x,y,z]},HANDR=[0,1].map(s=>{const wl=[WL[0],WL[1],s?-WL[2]:WL[2]],A1=F1(nrm([-.82,-.13,s?-.46:.46]),[0,1,0]),B1=F1([0,1,0],[s?1:-1,0,0]),m=new Float32Array(16);for(let i=0;i<3;i++)for(let j=0;j<3;j++)m[j*4+i]=B1[0][i]*A1[0][j]+B1[1][i]*A1[1][j]+B1[2][i]*A1[2][j];m[15]=1;return mul(T(0,-.25,0),mul(m,T(-wl[0],-wl[1],-wl[2])))});
// מחוות: ידיים, ראש ואביזרים. הנקודות יחסית לחזה
const GRL=new Float32Array([0,0,-1,0,1,0,0,0,0,-1,0,0,0,0,0,1]),FID=['mag','wipe','helm'],
// מסגרת יד: כיוון האצבעות d, לאן פונה כף היד p, מיקום הפרקים
FRM=(C,d,p,o)=>{d=nrm(d);const t=d[0]*p[0]+d[1]*p[1]+d[2]*p[2];p=nrm(p.map((v,i)=>v-d[i]*t));const z=cross(d,p);return mul(C,new Float32Array([...d,0,...p,0,...z,0,...o,1]))},GRR=mul(S(-1,1,1),mul(GRL,S(1,1,-1))),
bmp=(x,a,b,c,d)=>sm(a,b,x)*sm(d,c,x),
ACT={
 // דיבור: כף פתוחה שמדגישה מילים, בקצב לא אחיד
 talk:(e,t,v,C)=>{const a=noise(t*1.1,e.sd),b=noise(t*1.7,e.sd+9),y=.10+.15*a*v,x=-.235-.05*b;return{mL:FRM(C,[.42-.5*b,.30+.35*a,-1],[.55,.75,.25],[x,y,-.33-.07*b]),oL:1,k:v,pl:[-.55,-1,.05]}},
 point:(e,t,v,C)=>({mL:FRM(C,[.05,.10+sin(t*1.9)*.02,-1],[.72,-.70,0],[-.155,.415+sin(t*1.9)*.008,-.565]),oL:1,pl:[-.4,-1,.1]}),
 clap:(e,t,v,C)=>{const u=e.at,h=.05*abs(sin(min(u,1.25)*2.5*PI))*sm(1.3,.2,u);return{mL:FRM(C,[.10,-.16,-1],[.12,-1,.12],[-.10,.475+h,-.455]),oL:1,pl:[-.6,-1,.1]}},
 radio:(e,t,v,C,H)=>{const m=mul(H,mul(T(-.108,-.052,-.030),mul(RY(-.18),mul(RX(.52),RZ(-.10)))));return{mL:mul(m,mul(RX(.48),GRL)),tilt:.10,hp:-.03,fx:1,pl:[-.62,-1,-.62],P:[['hset',m]]}},
 map:(e,t,v,C)=>{const m=mul(C,mul(T(0,.185+sin(t*.7)*.004,-.37),RX(.40+sin(t)*.02))),[a,b]=HOLD(m,.205,.02,.5,.0125),u=e.at%5.2,k=bmp(u,2.0,2.5,4.2,4.8);return{mL:a,mR:k>.02?FRM(C,[-.35,-.38,-1],[-.25,-1,.25],[mix(.205,.055+.05*sin(t*1.2),k),mix(.19,.262,k),mix(-.37,-.385,k)]):b,oL:1,oR:1,sl:1,hp:-.44,P:[['mapS',m]]}},
 note:(e,t,v,C)=>{const m=mul(C,mul(T(0,.235+sin(t*.8)*.003,-.315),RX(.80))),[a,b]=HOLD(m,.082,.030);return{mL:a,mR:b,oL:1,oR:1,sl:1,hp:-.46,P:[['noteb',m]]}},
 // שתייה: הכוס עולה עד השפתיים, נוטה עם הראש, ויורדת
 cup:(e,t,v,C,H)=>{const u=(e.at+e.sd)%5.6,q=sm(1.4,2.3,u)*sm(4.2,3.3,u),k=bmp(u,2.2,2.7,3.1,3.6),A=xf(C,[-.115,.205,-.315],1),B=xf(H,[0,-.054,-.138],1),mid=sin(q*PI)*.035,o=lerp(A,B,q),R=mul(H.map((x,i)=>i>11&&i<15?0:x),RX(.30*q+.62*k)),m=mul(T(o[0]-mid,o[1],o[2]-mid),R);return{mL:mul(m,GRL),hp:.10*k-.10*(1-q),pl:[-.45,-1,-.15],P:[['cupT',mul(m,S(.86,.86,.86))]]}},
 pour:(e,t,v,C)=>{const q=bmp(e.at,.5,1.3,3.0,3.7),m=mul(C,T(-.105,.125,-.455)),p=mul(C,mul(T(.075,.265+.02*q,-.375),mul(RZ(.10),RX(-.80*q))));return{mL:mul(m,GRL),mR:mul(p,new Float32Array([0,0,-1,0,0,-1,0,0,-1,0,0,0,0,0,0,1])),sl:1,hp:-.40,pl:[-.5,-1,0],pr2:[.8,-.8,.1],P:[['cupT',mul(m,S(.86,.86,.86))],['finjan',mul(p,T(-.17,-.065,0))]]}},
 // הצדעה: קצות האצבעות לשולי הקסדה, הזרוע מקבילה לקרקע
 salute:(e,t,v,C,H)=>{const o=xf(H,[.170,-.012,-.092],1);return{mR:FRM(T(0,0,0),[-.80,.50,-.12],[-.38,-.72,-.58],o),oR:1,L:[-.205,-.215,-.01],sl:1,hp:.05,pr2:[1,-.12,.05]}},
 // משיכת החבל יד אחר יד: תופס למעלה, מושך למטה, משחרר ועולה מבחוץ
 rope:(e,t,v,C)=>{const f=x=>{x%=2;return x<1.15?[mix(.60,.10,sm(0,1.15,x)),0]:[mix(.10,.60,sm(1.15,2,x)),sin((x-1.15)/.85*PI)*.075]},a=f(t*.85),b=f(t*.85+1),m=mul(C,T(-.006,a[0],-.31+a[1]*.5)),n=mul(C,T(.006,b[0],-.31+b[1]*.5));return{mL:mul(mul(m,T(-a[1],0,0)),GRL),mR:mul(mul(n,T(b[1],0,0)),GRR),sl:1,hp:.26+.05*sin(t*2.6),pl:[-.5,-1,.1],pr2:[.5,-1,.1],P:[['ropeP',mul(C,T(0,.3,-.31))]]}},
 // בדיקת מחסנית: היד עוטפת אותה, מושכת מעט, דופקת פנימה
 mag:(e,t,v,C,H,G,gv)=>{if(!G)return{};const u=e.at%3.4,d=bmp(u,.5,.9,1.3,1.45)+.55*bmp(u,1.9,2.1,2.25,2.35),m=mul(G,mul(T(gv.m[0],gv.m[1]-.045-d*.045,gv.m[2]+.004),mul(RX(-.10),S(1/GS,1/GS,1/GS))));return{mL:mul(m,GRL),hp:-.36,pl:[-.45,-1,.1]}},
 torah:(e,t,v,C)=>({mL:FRM(C,[1,.22,-.10],[.05,0,1],[-.075,.13,-.315]),mR:FRM(C,[-1,.30,-.10],[-.05,0,1],[.085,.00,-.320]),oL:1,oR:1,sl:1,hp:-.10,P:[['torah',mul(C,mul(T(.0,-.13,-.215),RX(.08)))]]}),
 // ניגוב מצח בגב היד, המרפק הצידה כדי לא להסתיר את הפנים
 wipe:(e,t,v,C,H)=>{const x=-.060+.045*sin(e.at*3.6),o=xf(H,[x,.040,-.152],1);return{mL:FRM(T(0,0,0),[.93,.16,-.10],[.05,-.35,-1],o),oL:1,hp:-.13,tilt:.05,pl:[-1,-.28,-.12]}},
 helm:(e,t,v,C,H)=>{const o=xf(H,[-.128,.030+.006*sin(e.at*8),-.075],1);return{mL:FRM(T(0,0,0),[.42,.88,.12],[.85,-.42,.18],o),oL:1,hp:.04,tilt:.05*sin(e.at*8),pl:[-1,-.5,-.1]}},
 rest:(e,t,v,C)=>({mL:FRM(C,[.30,-.42,-1],[.25,-1,.3],[-.125,-.035,-.33]),mR:FRM(C,[-.30,-.42,-1],[-.25,-1,.3],[.125,-.035,-.33]),oL:1,oR:1,sl:1})};
function pose(e){const b=e.B||(e.B=BN()),dt=min(.05,DT),K=r=>1-Math.exp(-r*dt),set=(i,m)=>b.set(m,i*16);
 // מיקום חלק: הדמות לא קופצת בין צעדי הלוגיקה
 if(e.vx==null||hypot(e.x-e.vx,e.z-e.vz)>1.7){e.vx=e.x;e.vy=e.y;e.vz=e.z;e.sx=e.sz=0;e.vw=e.yaw}
 const ox=e.vx,oz=e.vz,k0=K(15);e.vx+=(e.x-e.vx)*k0;e.vy+=(e.y-e.vy)*K(13);e.vz+=(e.z-e.vz)*k0;const kv=K(9),d1=1/max(dt,.004);e.sx+=((e.vx-ox)*d1-e.sx)*kv;e.sz+=((e.vz-oz)*d1-e.sz)*kv;const ow=e.vw;e.vw=wrap(e.vw+wrap(e.yaw-e.vw)*K(e.dead?2:11));const tr=wrap(e.vw-ow)*d1;
 let fw=-(e.sx*sin(e.vw)+e.sz*cos(e.vw)),rt=e.sx*cos(e.vw)-e.sz*sin(e.vw);if(e.anim!=null){fw=e.anim;rt=e.strafe||0}const sp=hypot(fw,rt),fx1=sp>.05?fw/sp:1,rx1=sp>.05?rt/sp:0;
 const pat=e.pat=mix(e.pat||0,sm(.18,.75,sp),K(9)),run=e.run=mix(e.run||0,sm(2.5,4.4,sp),K(7)),cr=e.cr=mix(e.cr??0,e.up||e.dead||e.mode=='run'?0:1,K(8)),turn=min(1,abs(tr)*.35)*(1-pat);
 const SL=mix(.46,1.22,sm(.5,5.4,sp))*(1-cr*.25);e.ph=(e.ph||0)+(sp/SL*PI+turn*7)*dt;const ph=e.ph,duty=mix(.61,.37,run),p0=duty*PI,W=max(pat,turn*.5);
 const idT=e.thr>0?1:run>.55?1:!e.mate&&!e.on?1:e.sit?1:e.mate&&!e.t?.85:pat>.5&&e.mode=='run'?.9:0;e.id=mix(e.id??idT,idT,K(e.on?10:6));const rec=e.rk=e.fl>0?1:mix(e.rk||0,0,K(13)),pf=e.pf=max(0,(e.pf||0)-dt*2.6),fs=e.fs??=R()<.5?-1:1;
 const t2=time+(e.sd??=R()*50);const ex=e.ex=mix(e.ex||0,run>.4?1:0,K(run>.4?.35:.12)),bph=e.bp=(e.bp??R()*6)+dt*mix(1.55,3.3,ex),br=sin(bph)*mix(1,2.1,ex);e.stl=sp<.12&&!e.dead&&!(e.t&&!CIN)?(e.stl||0)+dt:0;{let a=e.act;if(!a&&e.mate&&!e.dead){if(e.shout>time&&!e.t)a='talk';else if(e.stl>2.4&&!e.sit){const u=t2/6.2,w=floor(u),h=hs(w,floor(e.sd*9)+1);if(h>.52&&u-w<.44)a=FID[floor(h*97)%3]}}e.ac=a}let Pm,Cm,feet=[],pol=[[-.25,0,-1],[.25,0,-1]],arms=null,GM1=null;
 if(e.dead){ // ---- נפילות ----
  const v=e.dv??=e.blast?3:floor(R()*3),t=e.dead,D=v==3?1.05:.92,p=min(1,t/D),q=p<.82?(p/.82)**2.1:1-.035*sin((p-.82)/.18*PI),h0=e.h0??=mix(.93,.5,cr),buck=sm(0,.42,p),sg=v==1?-1:1,end=.135;
  const hip=v==3?mix(h0,end,q)+sin(min(1,p*1.1)*PI)*.75:mix(mix(h0,h0*.74,buck),end,q),zo=(v==3?.95:v==2?.10:.34)*sg*q,xo=v==2?fs*.34*q:0,pit=sg*(v==2?.45:1.46)*(v==3?sm(0,.75,p):q),rol=v==2?fs*-1.42*q:sin(p*PI)*.16*fs,yw=v==2?fs*.9*sm(0,.7,p):fs*.35*q;
  Pm=mul(T(xo,hip,zo),mul(RY(yw),mul(RX(pit*.92),RZ(rol))));Cm=mul(mul(Pm,T(0,.08,0)),mul(RY(fs*.25*q),mul(RX(sg*.10*sin(p*PI)-sg*.04),RZ(rol*.10))));
  for(const s of[0,1]){const c=s?1:-1,st=[c*.12,.085,s?.17:-.15],la=sm(.30,.95,p),en=v==2?[fs*(.10+.28*(s?1:0))+c*.03,.085+(s==(fs>0?0:1)?.10:0),-.42+s*.22]:v==1?[c*.17,.10,.58+s*.10]:[c*(.16+s*.09),.085,-.52-s*.13];if(v==3){st[1]+=sin(p*PI)*.6}feet.push([st.map((a,i)=>mix(a,en[i],la)),(v==1?-1.25:.55)*la,0]);pol[s]=[c*(.35+la*.6),la*.9,-1]}
  arms=[0,1].map(s=>{const c=s?1:-1,fl2=sin(min(1,p*1.25)*PI),a=xf(Cm,v==1?[c*(.42-.10*s),.52-.22*s,-.10]:v==2?[c*.30,.20+.2*s,-.34]:[c*(.50-.12*s),.30+.26*s,.06],1),f=xf(Cm,[c*.42,.62,-.42],1);const w=lerp(a,f,fl2*.75);w[1]=max(.045,w[1]);return w})}
 else{ // ---- עמידה, כריעה, הליכה וריצה ----
  const wsh=(1-W)*(1-cr)*(sm(-.35,.35,sin(t2*.52+e.sd*3))*2-1),bobA=(mix(.017,-.036,run))*W,hip=mix(.925,.50,cr*(1-pat*.45))+bobA*cos(2*(ph-p0))-.022*W-run*.035+br*.0040,swx=-.024*cos(ph-p0)*W*(1-run*.5)+wsh*.026,py=-cos(ph)*.17*W*(fx1>=0?1:-1)-(1-e.id)*.16,ln=.045+cr*.20+pat*.05*fx1+run*.24;
  Pm=mul(T(swx,hip,-run*.02),mul(RY(py),mul(RX(-ln*.35),RZ(sin(ph-p0)*.035*W-rx1*.05*pat+wsh*.035))));
  const cy=cos(ph)*mix(.20,.32,run)*W*(fx1>=0?1:-1)-mix(.60,.10,e.id)+pf*.55*fs;Cm=mul(mul(T(swx*.6,hip+.08,-run*.03-cr*.02),RY(cy)),mul(RX(-ln-br*.008*(1-W)+pf*.20+rec*.035+cos(2*ph)*.018*run),RZ(-rx1*.07*pat+cl(tr*.02,-.12,.12)*pat+pf*.16*fs-wsh*.028)));
  if(e.sit){const hy=.475+br*.003;Pm=mul(T(0,hy,.10),RX(.02));Cm=mul(mul(T(0,hy+.08,.10),RY(sin(t2*.3)*.05)),mul(RX(-.10-br*.008+(e.nod||0)),RZ(sin(t2*.9)*.03)));for(const s of[0,1]){const c=s?1:-1;feet.push([[c*(.15+.03*sin(e.sd+s)),.088,-.36+(s?.05:-.04)],0,c*.18]);pol[s]=[c*.25,.6,-1]}}
  const kneel=cr*(1-pat);if(!e.sit)for(const s of[0,1]){const c=s?1:-1,u=((ph/(2*PI)+s*.5)%1+1)%1,st=2*SL*duty;let al,lf=0,pt;if(u<duty){const k=u/duty;al=mix(.5,-.5,k)*st;pt=mix(.30,0,sm(0,.16,k))-sm(.62,1,k)*mix(.62,.85,run);lf=sm(.70,1,k)*.055}else{const k=(u-duty)/(1-duty),q=sm(0,1,k)*.55+k*.45;al=mix(-.5,.5,q)*st;lf=sin(k*PI)*mix(.085,.17,run)+bell(k,.34,.24)*.26*run+(1-k)*.055;pt=mix(-mix(.62,.95,run),.30,sm(.12,.88,k))}
   al=cl(al,-.62,.50);const mvf=[c*mix(.095,.055,run)+rx1*al,.088+lf,-fx1*al-run*.05+cr*.02],stf=[c*mix(.125,.15,kneel),.088+(kneel*(s?.035:0)),mix(s?.15:-.13,s?.36:-.24,kneel)];feet.push([stf.map((a,i)=>mix(a,mvf[i],W)),mix(s?-.95*kneel:0,pt,W),c*mix(s?.22:.10,.04,W)]);pol[s]=s&&kneel>.01?[.30,-kneel*.9,-1]:[c*mix(.22,.10,W),0,-1]}}

 let Ac=null;if(!e.dead){if(e.ac!==e.ac0){e.ac0=e.ac;e.tz=.34;e.at=0;e.ak=0}e.at=(e.at||0)+dt;e.spk=mix(e.spk||0,e.shout>time?1:0,K(5));e.ak=e.ac?min(1,(e.ak||0)+dt*2.6):0;if(e.ac){e.acF=1;Ac=ACT[e.ac](e,t2,e.spk,Cm,e.B.slice(32,48),null,null)}if(Ac)e.id=1}e.pr=null;
 set(0,Pm);set(1,e.dead?Cm:mul(Cm,S(1+br*.0065,1+br*.0025,1+br*.017)));const nk=xf(Cm,[0,.5,0],1),aim=(1-e.id)*(e.dead?0:1),el=cl(e.el||0,-.5,.5);
 // ראש: מתייצב על המטרה ולא מתנדנד עם הגוף
 if(e.dead)set(2,mul(Cm,mul(T(0,.59,-.01),mul(RX(e.dv==1?.30:-.25),RZ(fs*.45*min(1,e.dead))))));else{const lk=e.look?cl(wrap(Math.atan2(-(e.look[0]-e.vx),-(e.look[1]-e.vz))-e.vw),-1.05,1.05)+sin(t2*.9)*.03:e.id*(1-pat)*(sin(t2*.37)*.45+sin(t2*.93)*.15);e.hy=mix(e.hy||0,lk,K(4));e.hp=mix(e.hp||0,(Ac&&Ac.hp||0)+(e.spk||0)*(sin(t2*3.1)*.05+sin(t2*5.3)*.025)-(e.lkd||0),K(5));e.htl=mix(e.htl||0,(Ac&&Ac.tilt||0)+(e.spk||0)*sin(t2*1.7)*.05,K(5));set(2,mul(T(nk[0]+.022*aim,nk[1]+.09-.022*aim,nk[2]-.01-.030*aim),mul(mul(RY(e.hy+pf*.4*fs),RX(e.hp+el*.7+run*.10-pf*.35-.05*aim+rec*.03)),RZ(-.17*aim+e.htl))))}
 if(e.dead)set(19,b.slice(32,48));else{if((e.bl=(e.bl??1+R()*3)-dt)<-.14)e.bl=R()<.18?.16:1.8+R()*3.6;set(19,e.bl<0?b.slice(32,48):S(0,0,0))}
 // נשק
 let G=null;const rp=e.mesh&&e.mesh.gk==4?1:0,gk=e.mesh&&e.mesh.gk!=null?e.mesh.gk:2,gv=GV[gk];if(!e.dead){const bt=xf(Cm,[.128,.345,-.105],1),ey=nk[1]+.09-.022*aim-.040;
  const aG=mul(mul(T(rp?.105:.062,(rp?ey+.045:ey)+br*.002,bt[2]+rec*.030),RX(el+rec*.045)),T(0,0,rp?-.12:-.425*GS)),iG=mul(mul(T(bt[0]-.035,bt[1]-.075-run*.02+cos(2*ph)*.016*W,bt[2]-.075),mul(RY(mix(.78,1.02,run)+cos(ph)*.10*W),mul(RX(mix(-.62,.20,run)+cos(2*ph+.6)*.05*W),RZ(run*.25)))),T(0,0,-.30*GS));G=mul(mixM(aG,iG,sm(0,1,e.id)),S(GS,GS,GS))}
 if(Ac&&Ac.sl&&G)G=mul(mul(Cm,mul(T(.235,.10,.13),mul(RZ(.10),RX(PI/2)))),S(GS,GS,GS));
 if(Ac&&!e.dead){const A2=ACT[e.ac](e,t2,e.spk,Cm,b.slice(32,48),G,gv);Ac=A2}
 set(11,G||S(0,0,0));const OP=[0,0],HX=[];
 // טעינה בכיסוי והשלכת רימון
 let rl=0;if(!e.dead&&!e.mate&&e.on&&e.mode=='cover'&&!e.up&&(e.n||0)>0){if(e.rn!==e.n){e.rn=e.n;e.rq=0}e.rq=min(1,(e.rq||0)+dt/1.5);rl=sin(e.rq*PI)}else if(e.rq)e.rq=max(0,e.rq-dt*2);if(e.thr>0)e.thr-=dt;
 // גוף מוצק: ידיים ונשק לא חודרים לירכיים, לאגן ולבטן
 const KN=[0,1].map(s=>{const L=xf(Pm,[(s?1:-1)*.095,0,0],1);return[L,ik(L,[...feet[s][0]],.43,.41,pol[s])[0]]}),Ci=e.dead?null:inv(Cm),
 out=(w0,r)=>{let w=w0;for(const[A,B]of KN){const d=sub(B,A),t=cl(((w[0]-A[0])*d[0]+(w[1]-A[1])*d[1]+(w[2]-A[2])*d[2])/(d[0]**2+d[1]**2+d[2]**2),0,1),c=lerp(A,B,t),v=sub(w,c),L=hypot(...v),R1=r+mix(.098,.072,t);if(L<R1){const n=nrm([v[0]+(w[0]<c[0]?-.004:.004),max(v[1],0),min(v[2],-.35*L-.01)]);w=c.map((q,i)=>q+n[i]*R1)}}
  const p=xf(Ci,w,1);if(p[1]>-.24&&p[1]<.40){const a=.182+r*.6,b=.150+r;const q=(p[0]/a)**2;if(q<1&&p[2]>-b*sqrt(1-q)&&p[2]<.12){if(abs(p[0])>.14&&p[1]<.02&&p[2]>-.06)p[0]=Math.sign(p[0])*a;else p[2]=-b*sqrt(1-q);w=xf(Cm,p,1)}}return w};
 if(G&&!e.dead&&!(Ac&&Ac.sl)){let D=[0,0,0];for(const[q,r]of[[[0,-.02,gv.mz*.55],.035],[[0,-.02,gv.mz*.85],.03],[gv.l,.055],[gv.g,.055],[gv.m,.045]]){const a=xf(G,q,1).map((v,i)=>v+D[i]),b2=out(a,r);D=D.map((v,i)=>v+b2[i]-a[i])}e.gd=lerp(e.gd||D,D,K(14));G=mul(T(...e.gd),G);set(11,G)}
 for(const s of[0,1]){const c=s?1:-1,A=xf(Cm,[c*.192,.386,0],1);let HM=null,w;if(arms)w=arms[s];else if(e.rest)w=[A[0]+c*.15,A[1]-.49,A[2]-.05];else{HM=unS(s?mul(G,mul(T(...gv.g),mul(RX(-.42),RHM))):mul(G,mul(T(gv.l[0],gv.l[1]+.010,rp?gv.l[2]:max(gv.l[2],-.225)),rp?mul(RX(-.05),new Float32Array([0,0,-1,0,1,0,0,0,0,-1,0,0,0,0,0,1])):RY(.25))));w=xf(HM,[WL[0],WL[1],s?-WL[2]:WL[2]],1);
   if(!s&&rl>0){const q=e.rq,m=xf(G,[gv.m[0]-.05,gv.m[1]-.02,gv.m[2]+.05],1),po=xf(Cm,[-.17,.10,-.17],1);w=q<.3?lerp(w,m,sm(0,.3,q)):q<.55?lerp(m,po,sm(.3,.55,q)):q<.8?lerp(po,m,sm(.55,.8,q)):lerp(m,w,sm(.8,1,q));HM=null}
   if(s&&e.thr>0){const q=1-e.thr/.95,bk=xf(Cm,[.34,.62,.22],1),fr=xf(Cm,[.12,.62,-.50],1),dn=xf(Cm,[.24,.15,-.25],1);w=q<.35?lerp(w,bk,sm(0,.35,q)):q<.55?lerp(bk,fr,sm(.35,.55,q)):q<.75?lerp(fr,dn,sm(.55,.75,q)):lerp(dn,w,sm(.75,1,q));HM=null}}
  if(Ac&&(s?Ac.mR:Ac.mL)){const h=s?Ac.mR:Ac.mL,k=sm(0,1,e.ak)*(Ac.k??1);const h2=h;HM=k>.6?h2.slice():null;w=lerp(w,xf(h2,[WL[0],WL[1],s?-WL[2]:WL[2]],1),k);OP[s]=(s?Ac.oR:Ac.oL)&&k>.4?1:0}else if(Ac){const g=s?Ac.R:Ac.L;if(g&&(s||e.ac!='talk'||e.spk>.03)){const k=sm(0,1,e.ac=='talk'?e.spk:e.ak);w=lerp(w,xf(Cm,g,1),k);HM=null;OP[s]=!Ac.grip&&k>.25?1:0}}
  if(!arms){const Wq=e.wq||(e.wq=[]),o1=Wq[s];if(s==0)e.tz=max(0,(e.tz||0)-dt);if(o1&&e.tz>0){const k=1-sm(0,1,e.tz/.34);w=lerp(o1,w,max(k,1-Math.exp(-dt*9)));if(e.tz>.10)HM=null}Wq[s]=w.slice()}
  if(!arms&&!(HM&&!(Ac&&(s?Ac.mR:Ac.mL)))){const w2=out(w,.048);if(HM){HM=HM.slice();for(let i=0;i<3;i++)HM[12+i]+=w2[i]-w[i]}w=w2}
  let[Kn,H]=ik(A,w,.28,.25,arms?[c*.6,-.2,.8]:(Ac&&e.ak>.3&&(s?Ac.pr2:Ac.pl))||[s?mix(.95,.55,e.id):-.30,-1,s?.35:.10]);
  // מפרק כף היד: המרפק מסתובב סביב הציר כתף־יד עד שהאמה מיושרת עם כף היד, ומה שנשאר מוגבל לזווית אנושית
  if(HM&&!arms){const dl=[.914,.137,-.388],dh=nrm([0,1,2].map(i=>HM[i]*dl[0]+HM[4+i]*dl[1]+HM[8+i]*(s?-dl[2]:dl[2]))),u=nrm(sub(H,A)),mid=sub(Kn,A),t=mid[0]*u[0]+mid[1]*u[1]+mid[2]*u[2],h0=sub(mid,u.map(v=>v*t)),hl=hypot(...h0)||1e-4,p0=h0.map(v=>v/hl),p1=cross(u,p0),c0=A.map((v,i)=>v+u[i]*t),at=f=>c0.map((v,i)=>v+(p0[i]*cos(f)+p1[i]*sin(f))*hl);let bf=0,bc=1e9;
   if(!(Ac&&Ac.fx&&!s))for(let k=-12;k<=12;k++){const f=k*.2,K1=at(f),fd=nrm(sub(H,K1)),an=Math.acos(cl(fd[0]*dh[0]+fd[1]*dh[1]+fd[2]*dh[2],-1,1)),q=xf(Ci,K1,1);let co=max(0,an-.45)**2*2.0+f*f*.22+max(0,K1[1]-A[1]+.10)**2*22+max(0,.17-c*q[0])**2*30;const ix=1-(q[0]/.215)**2-(q[2]/.150)**2;if(q[1]<.44&&q[1]>-.2&&ix>0)co+=ix*2.2;if(K1[1]>A[1]+.10)co+=(K1[1]-A[1]-.10)*4;if(co<bc){bc=co;bf=f}}
   const ea=e.ela||(e.ela=[0,0]);ea[s]=mix(ea[s],bf,e.at<.06&&e.tz>.3?1:K(9));Kn=at(ea[s]);
   const fd=nrm(sub(H,Kn)),an=Math.acos(cl(fd[0]*dh[0]+fd[1]*dh[1]+fd[2]*dh[2],-1,1)),mx=.72;if(an>mx){const ax=nrm(cross(dh,fd)),a=an-mx,c=cos(a),q=sin(a),o=1-c,[x,y,z]=ax,RT3=new Float32Array([c+x*x*o,y*x*o+z*q,z*x*o-y*q,0,x*y*o-z*q,c+y*y*o,z*y*o+x*q,0,x*z*o+y*q,y*z*o-x*q,c+z*z*o,0,0,0,0,1]),pv=xf(HM,[WL[0],WL[1],s?-WL[2]:WL[2]],1);HM=mul(T(...pv),mul(RT3,mul(T(-pv[0],-pv[1],-pv[2]),HM)))}}
set(3+s*2,orient(A,Kn,[0,0,1]));const FM=orient(Kn,H,[0,.3,1]);set(4+s*2,FM);if(HM){for(let i=0;i<3;i++)HM[12+i]+=H[i]-w[i];set(13+s,HM)}else set(13+s,mul(FM,HANDR[s]));HX[s]=H;if(e.mate){const h=b.slice((13+s)*16,(14+s)*16);set(17+s,OP[s]?h:S(0,0,0));if(OP[s])set(13+s,S(0,0,0))}
  // רגל עם קרסול
  const L=xf(Pm,[c*.095,0,0],1),[ft,pt,yw]=feet[s],ank=[ft[0],ft[1],ft[2]],[k1,an]=ik(L,ank,.43,.41,pol[s]);set(7+s*2,orient(L,k1,[0,0,1]));const SM=orient(k1,an,[0,.25,1]);set(8+s*2,SM);const FB=e.dead?mul(SM,mul(T(0,-.41,0),mul(RX(e.dv==1?-.9*min(1,e.dead):.35*min(1,e.dead)),T(0,.41,0)))):mul(mul(T(an[0],an[1],an[2]),mul(RY(-yw),RX(pt))),T(0,.41,0));set(15+s,FB)}
 {const jt=e.dead?.16:e.jaw!=null?e.jaw:pf>.05?.34:e.fl>0?.26:e.shout>time?.03+.26*noise(time*7.5+(e.sd||0),3)**1.3*(.55+.45*abs(sin(time*11+(e.sd||0)))):run*.07,jo=e.jo=mix(e.jo||0,jt,K(16));set(12,mul(b.slice(32,48),mul(T(0,-.012,.014),mul(RX(-jo),T(0,.012,-.014)))))}
 const PRS=M=>{if(Ac&&Ac.P&&e.ak>.5)e.pr=Ac.P.map(([n,m])=>[n,mul(M,m)]);return M};
 if(e.MP)return e.M=PRS(mul(e.MP,mul(T(e.lx,e.ly,e.lz),RY(e.ly0))));let M=mul(T(e.vx,e.vy,e.vz),RY(e.vw));if(e.dead&&!STU){if(e.slp==null){const a=sin(e.vw)*.8,c=cos(e.vw)*.8;e.slp=Math.atan2(floorY(e.x+a,e.z+c,e.y+.4)-floorY(e.x-a,e.z-c,e.y+.4),1.6)}M=mul(M,RX(-cl(e.slp,-.5,.5)*min(1,e.dead*1.4)))}return e.M=PRS(M)}
let STU=null;let sN=0;const sD=new Float32Array(10*6*1500),sVA=gl.createVertexArray(),sVB=gl.createBuffer();gl.bindVertexArray(sVA);gl.bindBuffer(gl.ARRAY_BUFFER,sVB);gl.bufferData(gl.ARRAY_BUFFER,sD.byteLength,gl.DYNAMIC_DRAW);for(const[i,n,f]of[[0,3,0],[1,3,12],[2,4,24]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,f)}gl.bindVertexArray(null);
const sq=(p,kd,k,a)=>{if(sN>1490)return;[0,1,2,0,2,3].forEach((i,j)=>{const o=(sN*6+j)*10;sD.set(p[i],o);sD.set([i==1||i==2?1:-1,i>1?1:-1,kd],o+3);sD.set([k[0],k[1],k[2],a],o+6)});sN++};
const bill=(p,s,kd,k,a,up)=>{const r=[cos(P.yaw)*s,0,-sin(P.yaw)*s],u=up?[0,up,0]:[sin(P.yaw)*sin(P.pitch)*s,cos(P.pitch)*s,cos(P.yaw)*sin(P.pitch)*s],q=(x,y)=>p.map((v,i)=>v+r[i]*x+u[i]*y);sq([q(-1,-1),q(1,-1),q(1,1),q(-1,1)],kd,k,a)};
