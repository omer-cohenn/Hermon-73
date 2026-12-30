// ---------- סאונד ----------
let ac,nb;const audio=()=>{try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}ac.resume()}catch(e){}};
const bang=(f,len,v)=>{snd(f,len,v);snd(6500,.035,v*.5);if(!ac)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(42,t+.11);a.gain.setValueAtTime(v*.8,t);a.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+.14);if(!P.ind||P.ind<.5)setTimeout(()=>snd(700,.55,v*.13),170)};
const snd=(f,len,v)=>{if(!ac||v<.01)return;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),a=ac.createGain(),t=ac.currentTime;s.buffer=nb;q.type='lowpass';q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(80,t+len);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(q).connect(a).connect(ac.destination);s.start(t,R()*.5);s.stop(t+len)};

// ---------- מצב משחק ----------
const GUNS=[{n:'FAL רומח',mag:20,rate:.15,dmg:62,kick:.012,sp:.018,rel:2,res:140,s:[2300,.3,.45]},{n:'עוזי',mag:32,rate:.085,dmg:34,kick:.006,sp:.03,rel:1.6,res:192,s:[3200,.16,.32]},{n:'AK-47',mag:30,rate:.1,dmg:48,kick:.011,sp:.024,rel:1.8,res:90,s:[2000,.24,.42]},{n:'מקלע RPD',mag:100,rate:.075,dmg:46,kick:.009,sp:.034,rel:3.2,res:100,s:[1700,.24,.46]},{n:'RPG-7',mag:1,rate:.8,dmg:0,kick:.05,sp:.004,rel:2.4,res:4,rpg:1,s:[900,.9,.7]},{n:'רובה צלפים SVD',mag:10,rate:.38,dmg:150,kick:.03,sp:.05,rel:2.1,res:30,s:[2700,.5,.55]},{n:'מא״ג',mag:150,rate:.082,dmg:70,kick:.0045,sp:.020,rel:2.8,res:9999,s:[1500,.3,.5]}];
let CHG=null,plA=0,P,E,MT,fx,nades,shells,zone,run=false,over=false,time,shots,hits,kills,dawn,cap,cpt=0,plant,fuse,bunk,hold,wave,slow=0,mort,subT=0,AT=null;
const keys={},inp={mx:0,my:0,fire:false,aim:false,crouch:false};
const wrap=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
const arm=s=>({...s,hx:s.x,hz:s.z,cx:s.x,cz:s.z,hp:s.ty=='s'?60:95,up:0,mode:'cover',tm:.3+R()*.9,on:false,dead:0,n:0,bu:0,grace:R()<.4,yaw:PI,fl:0,vt:R()*.2,vis:0,nd:R()<.5?1:0,fk:0,ph:0,stk:0});
// kind: kill = חסל את הקבוצה, go = הגע, act = הגע והחזק, hold = החזק זמן, plant, breach, flag
function spawn(z){if(P.mg){P.mg=null;P.gun=P.gun0}const[x,t,yw]=STEPS[z].cp;Object.assign(P,{x,y:0,z:-t,vy:0,hp:100,hurt:9,yaw:yw,pitch:.02,dead:0,rl:0,safe:2.2,exp:0});P.y=floorY(P.x,P.z,ht(P.x,P.z)+.3);P.tr=[];for(let i=10;i>=0;i--)P.tr.push([P.x+(z?0:.12*i),P.z+(inside(P)?i*.12:i*.55)]);if(!LH.dm)MT.forEach((m,i)=>{const q=P.tr[max(0,7-i*4)];m.x=q[0]+(i?.8:-.8);m.z=q[1];push(m,.4);m.y=floorY(m.x,m.z,P.y+.4);m.vx=null;m.path=null});LH.place&&LH.place(z)}
// הנקודה הבאה: נתיב מחושב סביב מכשולים
const wayGoal=()=>{const s=STEPS[zone];if(s.k=='kill'||s.kill){const L=E.filter(e=>!e.dead&&e.zn==zone);if(L.length){if(s.via&&!P.via){if(hypot(P.x-s.via[0],P.z+s.via[1])<4.5||-P.z>s.via[1]+3)P.via=1;else return s.via}L.sort((a,b)=>hypot(a.x-P.x,a.z-P.z)-hypot(b.x-P.x,b.z-P.z));return[L[0].x,-L[0].z,1]}}return s.at||[P.x,-P.z]};
let WP=[],wpT=0;const wayPt=()=>{const g1=wayGoal();let p=WP[0];while(WP.length>1&&hypot(p[0]-P.x,p[1]-P.z)<1.1){WP.shift();p=WP[0]}return p?[p[0],-p[1],WP.length>1?1:0]:[g1[0],g1[1],0]};
const wayUpd=()=>{const g1=wayGoal();WP=navPath(P.x,P.z,g1[0],-g1[1])||[[g1[0],-g1[1]]];if(WP.length>1)WP.shift()};
const inside=e=>IN.some(q=>abs(e.x-q[0])<q[2]&&abs(-e.z-q[1])<q[3]);
let ENVN='';const envGo=(n,f)=>{if(n==ENVN&&!f)return;ENVN=n;envSet(n);if(typeof smC!='undefined')shReset=1};let shReset=0,FLA=0;
const mkFoe=q=>arm({ty:q[0],x:q[1],z:-q[2],y:HTA(q[1],q[2])+(q[6]||0),zn:q[3],rpg:q[4]=='rpg',svd:q[4]=='svd',grp:q[5]});
function reset(z=0){P={gun:0,mg:null,am:GUNS.map(q=>q.mag),res:GUNS.map(q=>q.res),slots:[0,1],nade:4,cd:0,eye:1.65,kick:0,ads:0,bob:0,still:0,ax:0,az:0,lv:0,shake:0,bot:P&&P.bot,fails:0};
 MT=NM.slice(0,LH.mates??2).map(n=>({n,mate:1,x:0,y:0,z:0,yaw:0,up:1,fl:0,tm:1+R(),ph:0,dead:0,b:0}));
 E=SP.filter(q=>q[3]>=z).map(mkFoe);fx=[];SCO.length=0;nades=[];shells=[];RK=[];JETS=[];DROP=WPN.map(([x,t,g,a,y])=>({x,z:-t,y:floorY(x,-t,HTA(x,t)+1.3),g,a,am:GUNS[g].mag,res:GUNS[g].res,t:1e9}));dq=[];evt={};CHG=null;plA=0;zone=z;time=shots=hits=kills=cap=plant=fuse=wave=slow=0;act=0;hold=STEPS[z].t||0;dawn=0;mort=6;over=false;DOORS.forEach(d=>{d.o=d.st<z?1:0;d.q.off=d.st<z});boxes.forEach(q=>{});DR.forEach(d=>{d.off=d.q.off=false});LH.reset&&LH.reset(z);PK.forEach(p=>p.t=0);inp.crouch=inp.aim=false;AT=null;envGo(STEPS[z].env,1);spawn(z);begin(z)}
let act=0;const flare=(x,y,t)=>{FLA=11;fx.push({p:[x,(HTA(cl(x,-20,20),t)||0)+y,-t],flr:1,l:11,t:0,s:1,k:[1,1,1]});snd(1200,.7,.25)};
function begin(z){const s=STEPS[z];say(s.s,HOW[z]);P.via=0;P.hintT=0;act=0;if(s.t&&s.k=='hold')hold=s.t;wayUpd();if(LINES[z])talk(LINES[z])}
let DROP=[],RK=[],JETS=[],EX=[],CIN=null,dq=[],evt={},NEAR=null;
const jp=j=>{const u=j.t*150;return[j.x-sin(j.a)*u,j.y+max(0,j.t-1.4)**2*9,j.z-cos(j.a)*u]};
const dropGun=e=>{const g=e.ty=='m'?3:e.rpg?4:e.svd?5:2;DROP.push({x:e.x+.5*cos(e.yaw),z:e.z-.5*sin(e.yaw),y:floorY(e.x,e.z,e.y+.3),g,a:R()*6,am:g==4?1:ceil(GUNS[g].mag*(.4+R()*.6)),res:floor(GUNS[g].res*.5),t:50});if(DROP.length>26)DROP.splice(WPN.length,1)};
// לקיחת נשק: מחליף את הנשק שביד. אם כבר יש כזה, לוקחים רק תחמושת
const mount=m=>{P.mg=m;P.gun0=P.gun;P.gun=6;P.am[6]=GUNS[6].mag;P.res[6]=9999;P.rl=0;P.cd=.4;P.sw0=1;P.yaw=m.yaw;P.pitch=0;inp.crouch=false;snd(900,.15,.35);say('אתה על המא״ג','גרור כדי לכוון, החזק אש')},unmount=()=>{if(!P.mg)return;const m=P.mg;P.mg=null;P.gun=P.gun0;P.rl=0;P.sw0=1;P.cd=.35;P.mgT=1.2;P.x=m.x+sin(m.yaw)*.9;P.z=-m.t+cos(m.yaw)*.9;push(P,.4);P.y=floorY(P.x,P.z,P.y+.3)};
function take(){if(P.mg){if(!P.mg.ride)unmount();return}if(!NEAR||P.dead)return;if(NEAR.mg)return mount(NEAR.mg);const d=NEAR,i=DROP.indexOf(d);if(i<0)return;DROP.splice(i,1);NEAR=null;snd(1700,.12,.3);const s=P.slots.indexOf(P.gun);DROP.push({x:P.x,z:P.z,y:floorY(P.x,P.z,P.y+.2),g:P.gun,a:R()*6,am:P.am[P.gun],res:P.res[P.gun],t:90});P.slots[s]=d.g;P.sw0=1;P.gun=d.g;P.am[d.g]=d.am;P.res[d.g]=d.res;P.rl=0;P.cd=.45;say('לקחת: '+GUNS[d.g].n)}
function rocket(p,v,foe){RK.push({p:[...p],v,foe,t:4});snd(700,.9,foe?.35:.6)}
function rockets(dt){RK=RK.filter(k=>{k.t-=dt;const l=hypot(...k.v),d=k.v.map(v=>v/l),s=l*dt;let h=ray(k.p,d,s+.3);if(!k.foe){const[e,b]=hitE(k.p,d,h);if(e)h=b}else if(hypot(k.p[0]-P.x,k.p[1]-P.y-1,k.p[2]-P.z)<1.1)h=0;for(let i=0;i<3;i++)k.p[i]+=d[i]*min(h,s);fx.push({p:[...k.p],v:[(R()-.5)*.5,.4,(R()-.5)*.5],s:.28,k:[.6,.6,.6],l:.9,t:0});if(h<s+.2||k.t<0){boom(k.p,1);return false}return true})}
function events(dt){
 for(const j of JETS){const o=j.t;j.t+=dt;if(o<0&&j.t>=0){snd(420,3.2,.6);setTimeout(()=>snd(240,2.6,.5),300)}if(!j.b&&j.t>j.bt){j.b=1;for(const[x,t,q]of j.bombs)shells.push({x,z:-t,t:q})}}JETS=JETS.filter(j=>j.t<6);
 const once=(k,c,f)=>{if(c&&!evt[k]){evt[k]=1;f()}};
 LH.ev&&LH.ev(once,dt);
 let b=1.9;NEAR=null;for(const d of DROP){d.t-=dt;const l=hypot(d.x-P.x,d.z-P.z);if(l<1.5&&P.slots.includes(d.g)&&abs(d.y-P.y)<1.6){const m=GUNS[d.g].res*1.2;if(P.res[d.g]<m&&d.t<1e8){P.res[d.g]=min(m,P.res[d.g]+d.am+floor(d.res*.4));d.t=-1;snd(1800,.08,.2)}}else if(l<b&&abs(d.y-P.y)<1.8){b=l;NEAR=d}}DROP=DROP.filter(d=>d.t>0);if(LH.mgs&&!P.mg)for(const m of LH.mgs)if(hypot(m.x-P.x,m.t+P.z)<1.5)NEAR={mg:m,g:6}}
let sayT,st2;const say=(s,h)=>{$('msg').textContent=s;if(h){const e=document.createElement('small');e.textContent=h;$('msg').append(e)}$('msg').style.opacity=1;clearTimeout(sayT);sayT=setTimeout(()=>$('msg').style.opacity=0,h?6500:2600)};
const tell=(n,s,force)=>{if(!force&&time<subT)return;subT=(time||0)+(force?3.4:3);{const b=document.createElement('b');b.textContent=n;b.className=['c1','c2','c3'][NM.indexOf(n)]||'c4';$('sub').replaceChildren(b,document.createTextNode(' '+s))}for(const m of(MT||[]).concat(typeof CIN!='undefined'&&CIN?EX:[]))if(m.n==n)m.shout=time+min(3.6,.7+s.length*.062);$('sub').style.opacity=1;clearTimeout(st2);st2=setTimeout(()=>$('sub').style.opacity=0,force==2?4200:3000)};
const pick=a=>a[floor(R()*a.length)],mate=()=>pick(MT).n;
const fwd=()=>[-sin(P.yaw)*cos(P.pitch),sin(P.pitch),-cos(P.yaw)*cos(P.pitch)],eye=()=>[P.x,P.y+P.eye,P.z];
const wake=(e,r=18)=>{for(const q of E)if(!q.dead&&q.zn==zone&&(q.ty!='h'||hypot(q.x-e.x,q.z-e.z)<5)&&hypot(q.x-e.x,q.z-e.z)<r)q.on=true};
const kill=(e,m)=>{if(e.dead)return;e.dead=.001;e.h0=null;if(e.boat){splash(e.x,e.z,1)}else dropGun(e);if(!m){kills++;if(LH.kill)LH.kill(e);else if(!E.some(q=>!q.dead&&q.zn==zone)&&STEPS[zone].k!='hold')slow=max(slow,.55)}if(!e.quiet)wake(e);if(!m){$('kf').textContent='אויב חוסל';$('kf').style.opacity=1}};
const HB=e=>e.up?1:.62;
const talk=l=>{dq.push(...l)};
function hitE(o,d,mx){let b=mx,r=null,hd=false;for(const e of E){if(e.dead)continue;const h=HB(e),t=rayBox(o,d,e.x,e.y+.7*h,e.z,.42,.72*h,.42),q=rayBox(o,d,e.x,e.y+1.62*h,e.z,.21,.22,.21);if(q<b&&q<=t+.45){b=q;r=e;hd=true}else if(t<b){b=t;r=e;hd=false}}return[r,b,hd]}
const splash=(x,z,s=1)=>{for(let i=0;i<5*s;i++)fx.push({p:[x+(R()-.5)*.4*s,(LH.wy||0)+.1,z+(R()-.5)*.4*s],v:[(R()-.5)*1.6*s,2.2+R()*3*s,(R()-.5)*1.6*s],g:1,wt:1,s:.16+R()*.22*s,k:[.8,.86,.88],l:.5+R()*.35*s,t:0})};
const tracer=(a,b,k)=>fx.push({a,b,k,l:.07,t:0});
const debris=(p,n,s,v,k)=>{for(let i=0;i<n;i++)fx.push({p:[...p],v:[(R()-.5)*v,R()*v*.8,(R()-.5)*v],s:s*(.5+R()*.9),k:k.map(q=>q*(.7+R()*.6)),l:.6+R()*.6,t:0,g:1,c:1+floor(R()*3),r:R()*6,w:4+R()*14})};
// תנועת כל האפקטים: כבידה, גרר, קפיצה על הקרקע
const SCO=[];function fxStep(dt){for(const f of fx)if(f.v){if(f.dr){const e=Math.exp(-f.dr*dt);f.v[0]*=e;f.v[1]*=e;f.v[2]*=e}if(f.up)f.v[1]+=f.up*dt;if(f.g){f.v[1]-=14*dt;if(f.c&&f.v[1]<0){const h=ht(f.p[0],f.p[2])+f.s*.35;if(f.p[1]<h&&f.p[1]>h-1.2){f.p[1]=h;f.v[1]*=-.28;f.v[0]*=.55;f.v[2]*=.55;f.w*=.4}}}for(let i=0;i<3;i++)f.p[i]+=f.v[i]*dt}fx=fx.filter(f=>(f.t+=dt)<f.l)}
function blast(p,big){const q=big?1.25:.92,E0=(a,b)=>a+R()*(b-a),gy=ht(p[0],p[2]);
 fx.push({p,s:big?9:7,k:[1,.80,.50],l:.13,t:0});
 for(let i=0;i<(big?11:8);i++){const a=R()*6.28,e=E0(.1,1.25),v=E0(3,8.5)*q;fx.push({x:1,sd:R(),p:[p[0]+cos(a)*.25,p[1]+.1,p[2]+sin(a)*.25],v:[cos(a)*cos(e)*v,sin(e)*v,sin(a)*cos(e)*v],dr:3.4,up:1.3,s:E0(1.0,1.75)*q,gr:1.5,l:E0(.9,1.6),t:-R()*.05,k:[.115,.105,.098]})}
 for(let i=0;i<(big?5:3);i++)fx.push({x:1,sd:R(),p:[p[0]+(R()-.5)*1.2,p[1]+.6+i*.5,p[2]+(R()-.5)*1.2],v:[(R()-.5)*.8,2.2+R()*1.6,(R()-.5)*.8],dr:.5,s:E0(1.4,2.2)*q,gr:1.7,l:E0(5,7.5),t:2.1,k:[.15,.14,.13]});
 for(let i=0;i<11;i++){const a=i/11*6.28+R()*.4,v=E0(6,11)*q;fx.push({p:[p[0]+cos(a)*.4,gy+.35,p[2]+sin(a)*.4],v:[cos(a)*v,E0(.2,1.4),sin(a)*v],dr:2.6,s:E0(.9,1.6)*q,l:E0(1.1,2.1),t:0,du:1})}
 for(let i=0;i<16;i++){const a=R()*6.28,e=E0(.25,1.4),v=E0(8,19)*q;fx.push({sp:1,p:[...p],v:[cos(a)*cos(e)*v,sin(e)*v,sin(a)*cos(e)*v],g:1,dr:.9,s:.02,k:[1,.62,.22],l:E0(.4,1.1),t:0})}
 for(let i=0;i<(big?20:13);i++){const a=R()*6.28,e=E0(.5,1.45),v=E0(4,13)*q;fx.push({p:[p[0],max(p[1],gy+.2),p[2]],v:[cos(a)*cos(e)*v,sin(e)*v,sin(a)*cos(e)*v],g:1,c:1+floor(R()*3),r:R()*6,w:3+R()*13,s:E0(.03,.15)*(R()<.2?1.6:1),k:R()<.5?[.36,.30,.24]:[.24,.21,.19],l:E0(1.4,3),t:0})}
 {const e=.8,nx=ht(p[0]-e,p[2])-ht(p[0]+e,p[2]),nz=ht(p[0],p[2]-e)-ht(p[0],p[2]+e);if(p[1]-gy<1.6&&hypot(nx,nz)<1.3&&!(LH.wy!=null&&gy<LH.wy+.1)){const N=nrm([nx,2*e,nz]),X=nrm(cross(N,[0,0,1])),Z=cross(X,N);SCO.push(['scor',mul(new Float32Array([...X,0,...N,0,...Z,0,p[0],gy+.03,p[2],1]),RY(R()*6))]);if(SCO.length>9)SCO.shift()}}}
// זיהוי מטרה: האויב הגלוי הקרוב ביותר למרכז הכוונת
function assist(dt){
 const o=eye(),f=fwd();let best=null,ba=touch?.262:.075;
 for(const e of E){if(e.dead)continue;const d=hypot(e.x-P.x,e.z-P.z);if(d>(LH.rng||95)||e.zn>zone){e.vis=0;continue}
  const h=HB(e);e.vt-=dt;if(e.vt<0){e.vt=.12+R()*.08;const c=[e.x,e.y+1.15*h,e.z],q=[e.x,e.y+1.6*h,e.z];e.vis=sees(o,c)?1.15:sees(o,q)?1.6:0}
  if(!e.vis)continue;const v=[e.x-o[0],e.y+e.vis*h-o[1],e.z-o[2]],l=hypot(...v),a=Math.acos(cl((v[0]*f[0]+v[1]*f[1]+v[2]*f[2])/l,-1,1))-(e===AT?.02:0);if(a<ba){ba=a;best=e;e.dir=v.map(q=>q/l);e.ang=a}}
 AT=best;P.lv*=1-min(1,dt*9);
 if(touch&&AT&&!P.dead){const s=(inp.aim||inp.fire?9:2.2)*(P.lv>.9?.12:1),y=wrap(Math.atan2(-AT.dir[0],-AT.dir[2])-P.yaw),p=Math.asin(AT.dir[1])-P.pitch,k=min(1,dt*s);P.yaw+=y*k;P.pitch+=p*k}}
function shoot(){const q=GUNS[P.gun];if(P.cd>0||P.rl||P.dead)return;if(!P.am[P.gun])return reload();
 P.am[P.gun]--;P.cd=q.rate;shots++;if(q.rpg){const f=fwd(),o=eye(),d=AT&&AT.ang<.1?AT.dir:f;rocket(o.map((v,i)=>v+f[i]*.9-(i==1?.08:0)),d.map(v=>v*48));P.kick=2;P.fl=.06;P.pitch+=.03;P.shake=.35;snd(...q.s);return}const mag=AT&&AT.ang<(touch?.14:.035),s=q.sp*mix(1,P.mg?.5:.08,P.ads)*(inp.crouch?.7:1)*(P.mv?1.3:1)*(mag?(AT&&P.mg&&hypot(AT.x-P.x,AT.z-P.z)>75?1.25:.3):1),d=(mag?AT.dir:fwd()).map(v=>v+(R()-.5)*2*s),l=hypot(...d);d.forEach((v,i)=>d[i]=v/l);
 const o=eye();const RG=LH.rng?240:160;let t=ray(o,d,RG),dr=null;for(const b of DR)if(!b.off){const h=rayBox(o,d,b.x,b.y+.5,b.z,.42,.65,.42);if(h<=t+.4&&h<RG){t=h;dr=b}}
 let[e,b,hd]=hitE(o,d,t);let wt=0;if(LH.wy!=null&&d[1]<0){const w=(LH.wy-o[1])/d[1];if(w<b&&ht(o[0]+d[0]*w,o[2]+d[2]*w)<LH.wy-.05){b=w;e=null;dr=null;wt=1}}const to=o.map((v,i)=>v+d[i]*b);
 if(e){harm(e,q.dmg*(hd?3:1));hits++;$('hit').style.opacity=1;$('hit').style.filter=e.dead?'sepia(1) saturate(20) hue-rotate(-40deg)':'';snd(5000,.05,.12);debris(to,3,.06,3,[.5,.16,.12])}else if(wt)splash(to[0],to[2],1);else if(dr)blow(dr);else if(t<RG-1){fx.push({p:to,s:.16,k:[.9,.8,.6],l:.15,t:0});debris(to,2,.05,3,[.6,.56,.5])}
 const r=[cos(P.yaw),-sin(P.yaw)];tracer([o[0]+r[0]*.12+d[0],o[1]-.1+d[1],o[2]+r[1]*.12+d[2]],to,[1,.85,.5]);
 for(const n of E)if(!n.dead){if(hypot(n.x-P.x,n.z-P.z)<42&&n.zn==zone&&n.ty!='h')n.on=true;if(n!==e&&n.mode=='cover'&&hypot(n.x-to[0],n.z-to[2])<2)n.tm=max(n.tm,.9)}
 P.pitch+=q.kick*mix(1,.6,P.ads);P.yaw+=(R()-.5)*q.kick;P.kick=1;P.fl=.04;bang(...q.s);{const d=fwd(),r=[cos(P.yaw),-sin(P.yaw)],b=eye();fx.push({p:[b[0]+d[0]*.38+r[0]*.13,b[1]-.09,b[2]+d[2]*.38+r[1]*.13],v:[r[0]*(1.8+R())+d[0]*.4,1.6+R()*.8,r[1]*(1.8+R())+d[2]*.4],s:P.mg?.007:.009,k:[.60,.43,.17],l:.75,t:0,g:1})}}
function harm(e,n,m){if(e.dead||LH.dm&&time<e.prot)return;e.hp-=n;e.on=true;e.pain=1;if(LH.dm&&!m)e.hitBy=P;e.pf=1;if(e.hp<=0)kill(e,m)}
function blow(b){if(b.off)return;b.off=b.q.off=true;boom([b.x,b.y+.6,b.z],1)}
function reload(){const q=GUNS[P.gun];if(P.rl||P.am[P.gun]==q.mag||!P.res[P.gun]||P.dead)return;P.rlE=!P.am[P.gun]||q.rpg;P.rlT=P.rl=q.rel*(P.rlE?1.35:1);P.rs=0;snd(1500,.05,.12)}
function swap(n){if(P.mg)return;const g=P.slots[n??(P.slots[0]==P.gun?1:0)];if(g!=P.gun&&!P.dead){P.gun=g;P.rl=0;P.cd=.35;P.sw0=1;snd(1300,.07,.18)}}
function nade(){if(P.mg||!P.nade||P.dead||P.th||P.rl)return;P.nade--;P.th={t:0};snd(2600,.05,.2)}
function throwNow(){const d=fwd(),o=eye();nades.push({p:o,v:[d[0]*17,d[1]*17+4,d[2]*17],t:2});snd(900,.12,.18)}
function hurt(n,e){if(P.dead||over||P.safe>0)return;P.hp-=n*(LH.dmg||1);P.hurt=0;P.shake=max(P.shake,.25);P.from=[e[0],e[2]];$('dir').style.opacity=1;if(P.hp<=0){P.dead=.01;P.hp=0;P.fails=(P.fails||0)+1;say(LH.dm?'נפגעת. חוזרים לקרב...':'נפגעת. חוזרים לנקודת הביקורת')}}
function boom(p,big){snd(140,1.6,cl(.9-hypot(p[0]-P.x,p[2]-P.z)/60,.05,.8));const dp=hypot(p[0]-P.x,p[2]-P.z);fx.push({p,s:big?6:4.5,k:[1,.7,.3],l:.28,t:0});blast(p,big);
 snd(900,1.2,cl(1.1-dp/75,.08,.9));P.shake=max(P.shake,cl(1.2-dp/22,0,1));
 for(const e of E)if(!e.dead){const l=hypot(e.x-p[0],e.z-p[2],(e.y-p[1])*.7);if(l<(big?8:7)){e.blast=l<4.5;if(LH.dm&&p.by)strike(p.by,e,190*(1-l/9),p);else harm(e,190*(1-l/9));if(!e.dead)e.blast=false}}
 if(dp<5.5)hurt(62*(1-dp/5.5),p);for(const b of DR)if(!b.off&&hypot(b.x-p[0],b.z-p[2])<4.5)setTimeout(()=>blow(b),160)}

