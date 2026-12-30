// ---------- אויב ----------
// h בחדר, p בשוחה, m מקלע, c מתמרן בין מחסות, s זקיף. [סוג,x,t,צעד,נשק,קבוצה]
const eyeOf=q=>[q.x,q.y+(q===P?P.eye-.1:1.45),q.z];
function findCover(e,tg,flank){const c=[],near=e.fk?11:17;for(const q of covers){if(q.off)continue;const a=q.x-tg.x,b=q.z-tg.z,l=hypot(a,b);if(l<7||l>44)continue;const de=hypot(q.x-e.x,q.z-e.z);if(de>19)continue;const m=q.r?q.r+.6:min(q.a/max(.01,abs(a/l)),q.c/max(.01,abs(b/l)))+.65,x=q.x+a/l*m,z=q.z+b/l*m,k=ni(x,-z);if(k<0||!NAV[k]||inside({x,z})||LH.cov&&LH.cov(x,-z,e)||hypot(x-e.cx,z-e.cz)<2.5||E.some(n=>n!==e&&!n.dead&&hypot(n.cx-x,n.cz-z)<1.8))continue;
  const side=abs(wrap(Math.atan2(-a,-b)-(tg.yaw||0)));c.push([de*.6+abs(l-near)*.7-(flank?min(side,1.8)*12:0)+R()*5,x,z])}
 c.sort((a,b)=>a[0]-b[0]);for(const[,x,z]of c.slice(0,4))if(!sees(eyeOf(tg),[x,floorY(x,z,e.y+1)+.8,z]))return[x,z];return null}
const runTo=(e,p,why)=>{e.path=navPath(e.x,e.z,p[0],p[1],1600);if(!e.path){e.cx=e.x;e.cz=e.z;return}e.path.shift();e.cx=p[0];e.cz=p[1];e.mode='run';e.n=0;e.stk=0;e.lx=e.x;e.lz=e.z;if(why=='flank'&&R()<.6)tell(mate(),pick(['הם מנסים לאגף!','אחד רץ לצד!']))};
function walk(e,x,z,s,dt){const a=x-e.x,b=z-e.z,l=hypot(a,b);if(l<.14)return true;const k=min(1,s*dt/l),y=e.y;let dx=a*k,dz=b*k;if(e.det>0){e.det-=dt;[dx,dz]=[-dz*e.ds,dx*e.ds]}e.x+=dx;e.z+=dz;push(e,.33);const f=floorY(e.x,e.z,y);e.y=f<y?max(f,y-9*dt):f;e.wk=.1;return false}
function follow(e,s,dt){while(e.path&&e.path.length){const[p,q]=e.path[0];if(hypot(p-e.x,q-e.z)<.55){e.path.shift();continue}e.yaw+=wrap(Math.atan2(-(p-e.x),-(q-e.z))-e.yaw)*min(1,dt*9);walk(e,p,q,s,dt);return false}return true}
let TOK=0;
function shotAt(e,tg,dt){if(e.rpg){const a=[e.x,e.y+1.45,e.z],b=eyeOf(tg),v=nrm([b[0]+(R()-.5)*2.6-a[0],b[1]-.7-a[1],b[2]+(R()-.5)*2.2-a[2]]);rocket(a.map((q,i)=>q+v[i]*.9),v.map(q=>q*23),1);tell(mate(),'RPG! זוז!',1);e.fl=.12;e.bu=0;e.tm=1.2;return}const d=hypot(tg.x-e.x,tg.z-e.z),a=[e.x,e.y+1.45,e.z],b=eyeOf(tg),see=sees(a,b),me=tg===P;let ok=false;
 // דיוק שנבנה עם זמן החשיפה, צרור ראשון תמיד מחטיא, ומספר מוגבל של יורים מדויקים
 if(me&&see&&!P.dead){const f=fwd(),v=[(e.x-P.x)/d,(e.z-P.z)/d],vis=v[0]*f[0]+v[1]*f[2]>.45,rp=sm(.4,3.6,P.exp||0),ea=min(.45,(P.fails||0)*.10);ok=!e.grace&&(TOK<2.2||e.svd)&&R()<mix(.12,.58,rp)*cl(1.15-d*.012,.35,1)*(vis?1:.5)*(P.mv?.78:1)*(inp.crouch?.72:1)*(e.svd?1.5:e.ty=='m'?.62:1)*(1-ea)*(e.acc||1);if(ok)TOK+=1}
 const to=b.map((v,i)=>v+(ok?(i==1?-.25:0):(R()-.5)*2.2+(i==1?.35:0))),v=to.map((q,i)=>q-a[i]),l=hypot(...v),n=v.map(q=>q/l),t=min(ray(a,n,l+25),me?l*.93:l+9);
 tracer(a,a.map((q,i)=>q+n[i]*(ok?l:t)),[1,.34,.20]);if(t<l+20&&hypot(a[0]+n[0]*t-P.x,a[2]+n[2]*t-P.z)<7)debris(a.map((q,i)=>q+n[i]*t),2,.05,3,[.6,.56,.5]);e.fl=.06;snd(e.ty=='m'?1200:1700,.25,cl(.42-hypot(P.x-e.x,P.z-e.z)/190,.05,.35));if(ok)hurt(e.svd?30:11,a)}
function foe(e,dt){
 if(LH.dm)return LH.foe(e,dt);if(e.dead){e.dead+=dt;return}e.wk-=dt;e.fl-=dt;if(LH.foe&&LH.foe(e,dt))return;
 if(e.flee){e.up=1;e.mode='run';if(!e.path)e.path=navPath(e.x,e.z,e.x<0?-14:14,-293)||[];if(follow(e,6,dt)||time>e.fleeT)e.dead=99;return}
 const dp=hypot(P.x-e.x,P.z-e.z);
 if(e.ty=='s'&&!e.on){e.up=1;e.quiet=1;const w=e.w0??=[e.x,e.z];e.yaw+=wrap((e.sy??=R()*6)+sin(time*.35+e.x)*1.3-e.yaw)*min(1,dt*1.5);const nz=inp.crouch?4.2:P.sp?12:P.mv?8:5;if(zone==e.zn&&dp<nz&&!P.dead){e.quiet=0;e.on=true;e.ty='c';wake(e,30);for(const q of E)if(q.zn==e.zn)q.ty='c';tell(mate(),'גילו אותנו!',1)}return}
 if(e.ty=='s'){e.ty='c';e.quiet=0}
 if(!e.on&&e.zn==zone&&(e.grp==2&&!STEPS[zone].multi||e.grp==5)){if(E.filter(q=>!q.dead&&q.zn==zone&&q.on).length>1||E.some(q=>!q.dead&&q.zn==zone&&!q.on&&!(q.grp==2&&!STEPS[zone].multi||q.grp==5)))return;e.on=true;e.tm=.3+R();if(!evt['w'+zone]){evt['w'+zone]=1;tell(mate(),'עוד גל! הם מביאים תגבורת!',1)}}
 if(!e.on){if(e.zn==zone&&dp<(e.ty=='h'?22:52)&&(e.ty=='m'||sees(eye(),[e.x,e.y+1.5,e.z]))){e.on=true;e.tm=.5+R()*.6;if(e.ty!='h')wake(e,14);else wake(e,6)}else if(e.ty=='h'&&e.zn==zone){e.up=1}return}
 e.tt=(e.tt||0)-dt;if(!e.tg||e.tt<0){e.tt=1.5+R()*2;let b=dp*(P.dead?9:.7);e.tg=P;for(const m of MT){const l=hypot(m.x-e.x,m.z-e.z)*(.8+R()*.5);if(l<b){b=l;e.tg=m}}}
 const tg=e.tg,room=e.ty=='h',fix=e.ty!='c'&&!room,d=hypot(tg.x-e.x,tg.z-e.z);e.tm-=dt;if(e.sup>0)e.sup-=dt;
 if(e.mode=='run'){e.up=1;if(follow(e,5,dt)){e.mode='cover';e.tm=.35+R()*.5;e.cx=e.x;e.cz=e.z}
  else if((e.stk+=dt)>.8){if(hypot(e.x-e.lx,e.z-e.lz)<.7){e.det=.5;e.ds=R()<.5?1:-1;if((e.jam=(e.jam||0)+1)>3){e.jam=0;e.path=null;e.cx=e.x;e.cz=e.z;e.mode='cover'}}e.stk=0;e.lx=e.x;e.lz=e.z}return}
 e.yaw+=wrap(Math.atan2(-(tg.x-e.x),-(tg.z-e.z))-e.yaw)*min(1,dt*9);
 if(e.mode=='cover'){e.up=e.ty=='m'?1:0;
  if(!fix)walk(e,e.cx,e.cz,3.4,dt);
  if(e.tm>0||e.sup>0)return;
  if(e.nd&&tg===P&&P.still>4.5&&!room&&dp>9&&dp<27&&!P.dead&&time-(foe.nt||-99)>11){foe.nt=time;e.nd=0;e.tm=1.2;const v=dp/1.6;e.thr=.95;nades.push({p:[e.x,e.y+1.6,e.z],v:[(P.x-e.x)/dp*v,8.7+(P.y-e.y)/1.6,(P.z-e.z)/dp*v],t:3.1,foe:1,e,w:.47});tell(mate(),'רימון! תזוז!',1);return}
  const open=!fix&&!room&&(e.pain||e.n>=2+floor(R()*2)||d>34||sees(eyeOf(tg),[e.x,e.y+.7,e.z]));e.pain=0;
  if(open){e.fk=R()<.45;const p=findCover(e,tg,e.fk);if(p)return runTo(e,p,e.fk?'flank':'');if(d>30){const l=max(1,d);return runTo(e,[e.x+(tg.x-e.x)/l*9,e.z+(tg.z-e.z)/l*9])}}
  // אויב שנתקע מאחור יוצא לחפש את השחקן
  if((e.lost=(sees([e.x,e.y+1.4,e.z],eyeOf(tg))?0:(e.lost||0)+1))>6&&!fix){e.lost=0;const q=navPath(e.x,e.z,P.x,P.z,2400);if(q&&q.length>1){e.path=q.slice(1,-1);e.path=e.path.slice(0,room?1:3);if(e.path.length){const w=e.path[e.path.length-1];e.cx=w[0];e.cz=w[1];e.mode='run';e.stk=0;e.lx=e.x;e.lz=e.z;return}}}
  if(E.filter(n=>!n.dead&&n.mode=='peek').length>2&&e.ty!='m'){e.tm=.3+R()*.4;return}
  const a=tg.x-e.x,b=tg.z-e.z,L=hypot(a,b)||1,opt=[[0,0]];if(!fix)for(const s of R()<.5?[1,-1]:[-1,1])for(const m of room?[1]:[1.5,2.3])opt.push([-b/L*s*m,a/L*s*m]);
  const q=opt.find(([x,z])=>sees([e.x+x,floorY(e.x+x,e.z+z,e.y)+1.45,e.z+z],eyeOf(tg)));
  if(!q){e.tm=.5+R()*.6;e.n++;return}
  e.px=e.x+q[0];e.pz=e.z+q[1];e.mode='peek';e.tm=e.svd?1.1:e.ty=='m'?.7:.6;e.bu=e.svd?1:e.ty=='m'?10:3+floor(R()*2);return}
 e.up=1;if(!fix)walk(e,e.px,e.pz,3.4,dt);
 if((e.pain&&e.ty!='m'&&e.bu>0&&R()<dt*5)||e.sup>0&&e.ty=='m'){e.mode='cover';e.tm=e.ty=='m'?1.6:.8;return}
 if(e.tm<0){if(e.bu-->0){shotAt(e,tg);e.tm=e.ty=='m'?.1:.14;if(e.bu<=0){e.grace=0;e.tm=.9}}else{e.mode='cover';e.n++;e.tm=e.ty=='m'?1.5+R():e.svd?2.2+R():.9+R()*1.1}}}

// ---------- הכוח שלנו ----------
function ally(m,i,dt){if(m.fix)return LH.fix(m,dt);if(m.MP){m.fl-=dt;return}m.fl-=dt;m.wk-=dt;m.tm-=dt;m.sc=(m.sc||0)-dt;
 if(m.sc<0){m.sc=.45+R()*.2;m.t=null;let b=48;for(const e of E)if(!e.dead&&e.on&&!e.flee&&e.zn==zone){const l=hypot(e.x-m.x,e.z-m.z);if(l<b&&sees([m.x,m.y+1.45,m.z],[e.x,e.y+1.3*HB(e),e.z])){b=l;m.t=e}}}
 const S=STEPS[zone],dP=hypot(P.x-m.x,P.z-m.z),f0=fwd(),hid=dP>4&&((m.x-P.x)*f0[0]+(m.z-P.z)*f0[2])/dP<.15,face=(a,k)=>m.yaw+=wrap(a-m.yaw)*min(1,dt*k);
 // מבט: אל מי שמדבר, אל השחקן, או סריקה של השטח
 {const sp=MT.find(q=>q!==m&&q.shout>time);if(m.t)m.look=null;else if(sp)m.look=[sp.x,sp.z];else{if((m.lkT=(m.lkT||0)-dt)<0){m.lkT=2.2+R()*3.5;m.lkK=R()}m.look=m.lkK<.30&&dP<7?[P.x,P.z]:m.lkK<.42?[MT[1-i].x,MT[1-i].z]:null}}
 const home=()=>{const q=P.tr[max(0,P.tr.length-1-(6+i*5))],c=navNear(q[0],-q[1],3);m.x=c<0?q[0]:NVX+c%NW;m.z=c<0?q[1]:-(NVT+floor(c/NW));m.y=floorY(m.x,m.z,P.y+1);m.path=null;m.jam=0;m.vx=null},
 mv=(gx,gz,sp)=>{m.v=mix(m.v||0,sp,min(1,dt*5));m.rp=(m.rp||0)-dt;if(m.rp<0||!m.path){m.rp=.7;const q=navLine(m.x,m.z,gx,gz)?null:navPath(m.x,m.z,gx,gz,2600);m.path=q&&q.length>1?q.slice(1,6):[[gx,gz]]}
  const done=follow(m,m.v,dt);if((m.st=(m.st||0)+dt)>.7){if(hypot(m.x-(m.lx??1e9),m.z-(m.lz??1e9))<.28){m.det=.5;m.ds=R()<.5?1:-1;m.rp=0;if((m.jam=(m.jam||0)+1)>5&&hid)home()}else m.jam=0;m.st=0;m.lx=m.x;m.lz=m.z}return done};
 if(S.lead&&i==0&&!m.t){const gx=S.at[0]+1.2,gz=-S.at[1]-1;m.up=1;if(dP<8.5&&hypot(gx-m.x,gz-m.z)>1.2)mv(gx,gz,dP<4?4.7:3.4);else{m.v=0;face(Math.atan2(-(P.x-m.x),-(P.z-m.z)),4)}return}
 if((dP>19&&hid||dP>34)&&!P.dead)home();
 // מקום במבנה: אלכסון מאחורי השחקן, כל אחד בצד שלו
 const bk=inside(P)?1.7+i*1.2:2.3+i*.9,sd=(i?1:-1)*(inside(P)?.55:1.7),hy=m.hy0=m.hy0==null?P.yaw:m.hy0+wrap(P.yaw-m.hy0)*min(1,dt*(P.mv?1.6:.15)),wx=P.x+sin(hy)*bk+cos(hy)*sd,wz=P.z+cos(hy)*bk-sin(hy)*sd,k0=ni(wx,-wz),wan=(()=>{if(P.still<4){m.wo=null;return[0,0]}if((m.wt=(m.wt||0)-dt)<0){m.wt=4.5+R()*5;m.wo=[(R()-.5)*3.2,(R()-.5)*2.6];m.go=1}return m.wo||[0,0]})(),tr=P.tr[max(0,P.tr.length-1-(4+i*4))],ok=k0>=0&&NAV[k0]&&navLine(P.x,P.z,wx,wz),wk=ok&&(k=>k>=0&&NAV[k])(ni(wx+wan[0],-(wz+wan[1]))),gx=ok?wx+(wk?wan[0]:0):tr[0],gz=ok?wz+(wk?wan[1]:0):tr[1],l=hypot(gx-m.x,gz-m.z);
 if(m.t&&!m.t.dead&&l<7){const e=m.t;m.go=0;m.v=0;m.path=null;m.up=m.b>0||m.tm<.5?1:0;face(Math.atan2(-(e.x-m.x),-(e.z-m.z)),9);
  if(m.tm<0){if(!m.b)m.b=3;m.b--;m.tm=m.b?.16:1.2+R()*1.3;m.fl=.06;const h=R()<.13,a=[m.x,m.y+1.4,m.z],c=[e.x+(h?0:R()-.5),e.y+1.2*HB(e)+(h?0:R()*.6),e.z+(h?0:R()-.5)];tracer(a,c,[.45,.6,.8]);snd(2100,.22,.12);if(R()<.25)e.sup=max(e.sup||0,.7);if(h){harm(e,34,1);if(e.dead&&R()<.4)tell(m.n,pick(['הורדתי אחד!','פגעתי!','אחד פחות!']))}}return}
 m.up=STEPS[zone].quiet?0:1;if(!m.go){if(l>(P.mv?1.7:2.6)||dP<.95)m.go=1}else if(l<.6)m.go=0;
 if(m.go){if(mv(gx,gz,l>7?6.6:l>3?5.2:P.mv?4.3:1.25))m.go=l>.8?1:0}else{m.v=0;m.path=null;face(P.yaw+(i?-.55:.55)+sin(time*.21+i*2)*.35,1.8)}}
// קו ישר פנוי על רשת הניווט
const navLine=(x0,z0,x1,z1)=>{const n=ceil(hypot(x1-x0,z1-z0)*2);for(let i=1;i<=n;i++){const k=ni(mix(x0,x1,i/n),-mix(z0,z1,i/n));if(k<0||!NAV[k])return false}return true};
// אף אחד לא עובר דרך אף אחד
function sepa(){const A=MT.filter(m=>!m.fix||LH.dm).concat(E.filter(e=>!e.dead&&e.on&&!e.boat)),fix=e=>e.ty=='p'||e.ty=='m',mv=(e,x,z)=>{const y=e.y;e.x+=x;e.z+=z;push(e,.33);e.y=floorY(e.x,e.z,y)};
 for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const b=A[j];let x=b.x-a.x,z=b.z-a.z,l=hypot(x,z);const m=.82;if(l>=m||abs(a.y-b.y)>1.3)continue;if(l<.01){x=R()-.5;z=R()-.5;l=hypot(x,z)||1}const f=(m-l)*.5/l,fa=fix(a)?0:fix(b)?2:1,fb=fix(b)?0:fix(a)?2:1;if(fa)mv(a,-x*f*fa,-z*f*fa);if(fb)mv(b,x*f*fb,z*f*fb)}
  if(!P.dead){const x=a.x-P.x,z=a.z-P.z,l=hypot(x,z)||.01,m=.92;if(l<m&&abs(a.y-P.y)<1.3&&!fix(a))mv(a,x/l*(m-l),z/l*(m-l))}}}
// שיחות בדרך, כששקט
let chT=9;function chat(dt){if((chT-=dt)>0||dq.length||time<subT||P.dead||STEPS[zone].k=='hold')return;if(E.some(e=>!e.dead&&e.on&&e.zn==zone)){chT=3;return}const i=(CHAT[zone]||[]).findIndex((_,i)=>!evt['c'+zone+i]);if(i<0)return;evt['c'+zone+i]=1;talk(CHAT[zone][i]);chT=9+R()*6}
