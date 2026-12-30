const NM=['רוני','יוסי','שאול','דוד','אלי','איתן','חובש',''],LT={win:'המזח החזיק'},LMP=l=>BK.some(b=>abs(l[0]-b[0])<4&&abs(-l[2]-b[1])<4);
const HOW=['מטוסים מעל המעוז! רוץ בתעלה אל הגג עם שקי החול, לפי החצים.','אל תצא מתחת לגג עד שההרעשה נגמרת.','עמוד ליד המא״ג ולחץ "עלה על המא״ג". ירה בסירות לפני שהן מגיעות לחוף.','אלי נפצע בעמדה הדרומית. רוץ אליו ועמוד לידו כדי לחבוש אותו.','אתה נושא את אלי. לך לפי החצים אל החדר של החובש.','שתי סירות נחתו מצפון! רוץ צפונה בתעלה ונקה אותה.','לך אל העמדה הצפונית, מול השיחים.','קומנדו יוצא מהשיחים! עלה על המא״ג או ירה מהעמדה.','הגל האחרון! חזור אל המא״ג המערבי והחזק עד רדת החשכה.'];
const W2=MGP('W2'),STEPS=[
{s:'רוץ אל המקורה',k:'go',cp:[-46.5,20,0],env:'day',at:[-46.4,1.5],r:1.7,h:'הגג עם שקי החול, בהמשך התעלה'},
{s:'חכה לסוף ההרעשה',k:'cover',cp:[-46.4,1.5,PI/2],env:'day',at:[-46.4,1.5],t:15},
{s:'עצור את הסירות',k:'boats',cp:[-46.4,5,PI/2],env:'day',at:[W2.x,W2.t],mg:1,n:10,h:'המא״ג המערבי, במעלה המדרגה'},
{s:'חבוש את אלי',k:'act',cp:[-46.4,-6,PI],env:'day',at:[-47.6,-30.4],t:3,t1:'עמוד ליד אלי'},
{s:'קח את אלי לחובש',k:'go',cp:[-46.6,-30,PI],env:'day',at:[-41.2,-41],r:1.7,carry:1},
{s:'נקה את התעלה מצפון',k:'boats',cp:[-46.5,20,0],env:'day',at:[-46.8,58],h:'הם מטפסים מהחוף, משמאל'},
{s:'תפוס את העמדה הצפונית',k:'go',cp:[-30,83.4,-1.4],env:'day',at:[-8,89.8],r:2},
{s:'עצור את הקומנדו',k:'north',cp:[-9,88.6,0],env:'day',at:[-8,89.8],h:'הם רצים בשתי החפירות שמול העמדה'},
{s:'החזק עד החשכה',k:'last',cp:[-46.4,3,PI/2],env:'day',mixTo:'dusk',at:[W2.x,W2.t],t:105,mg:1,h:'המא״ג המערבי, במעלה המדרגה'}];
const LZ=STEPS.length-1;TOD.day={...TOD.day,d:DV(-.62,.62,.34),s:[5.4,4.6,3.4],t:[.10,.28,.60],h:[.70,.78,.84],f0:[.62,.68,.70],f1:[1.05,.96,.82],fd:.0021};TOD.dusk={...TOD.dusk,d:DV(-.93,.16,-.10),fd:.0024};TOD.night={...TOD.night,fd:.0040};TOD.dawn={...TOD.dawn,fd:.0030};
const LINES={0:[['רוני','כוננות ספיגה! מטוסים מצריים מעל התעלה!'],['רוני','איתן, לקטע המקורה! מהר!']],1:[['רוני','הרעשה על כל הקו! ראש למטה!']],2:[['יוסי','סירות במים ממערב! עשרות!'],['רוני','איתן, המא״ג המערבי שלך!']],3:[['יוסי','אלי נפגע! בעמדה הדרומית!']],4:[['אלי','איי... חבשת כמו אמא שלי. עכשיו תסחב אותי.']],5:[['יוסי','סירות עלו עליי מצפון!'],['רוני','הם בתעלה! לנקות!']],6:[['רוני','לעמדה הצפונית, מול השיחים!']],7:[['יוסי','קומנדו מהשיחים! רצים אלינו!']],8:[['רוני','תפוס את המא״ג המערבי! סירות על כל הקו!'],['רוני','מחזיקים עד החשכה!']]};
const WPN=[[-46.9,17,2,.4],[-42.6,49,3,.8],[-41.4,-65,1,.4],[-22,85,2,.9],[-14,87.6,5,.3]].map(q=>[...q]),SP=[],HSP={};
const CHAT={2:[[['יוסי','כמה עוד יש להם שם?'],['רוני','יותר ממה שיש לנו כדורים. אז תכוון.']]],3:[[['רוני','תשמרו על הראש. הצלפים שלהם על הגגות.']]],6:[[['יוסי','מישהו שמע מהקו?'],['רוני','כולם צועקים בקשר. אף אחד לא בא.']]]};
// ---------- סירות: x מהרציף אל החוף, אנשים יושבים כאויבים אמיתיים ----------
let BT=[],BQ=[],DN=0;const MB2=Array.from({length:14},()=>0),BSP=()=>2.55*(STEPS[zone].k=='last'?1.12:1);
const landed=()=>E.reduce((a,e)=>a+(!e.dead&&e.zn==zone&&e.ty=='c'?1:0),0),afloat=()=>BT.some(b=>b.st!='out'&&b.men.some(m=>!m.dead));
function launch(t1,u=0,o={}){const n=o.men??4,R0=o.row??4,b={t0:cl(t1+(R()-.5)*(o.spread??70),-200,220),t1,x0:-217,x1:shW(t1)-1.6,u,st:'go',ph:R()*6,men:[],n:BT.length,mine:o.mine,ld:R()*.4,fc:2+R()*3,sp:o.sp||1};
 const seats=[...Array.from({length:n},(_,i)=>i),...Array.from({length:R0},(_,i)=>8+i)];for(const i of seats){const e=mkFoe(['b',b.x0,b.t0,zone,i==0&&o.rpg?'rpg':0]);e.boat=b;e.st=i;e.on=true;e.hp=50;e.up=0;E.push(e);b.men.push(e)}BT.push(b);bpos(b);return b}
function bpos(b){const q=b.u,x=mix(b.x0,b.x1,q),t=mix(b.t0,b.t1,sm(0,1,q)*.5+q*.5),gy=max(WY-.12,HTA(x,t)-.18);b.x=x;b.t=t;const dt2=mix(b.t0,b.t1,sm(0,1,q+.01)*.5+(q+.01)*.5)-t,dx=(b.x1-b.x0)*.01*(b.back?-1:1);b.yaw=Math.atan2(-dx,(b.back?-1:1)*dt2);const w=b.st=='go'?1:.25;
 b.M=mul(mul(T(x,gy+sin(time*1.1+b.ph)*.05*w,-t),RY(b.yaw)),mul(RX(sin(time*1.4+b.ph)*.022*w),RZ(sin(time*.9+b.ph*2)*.045*w)));for(const e of b.men)if(e.boat&&!e.dead){const s=SEAT[e.st],p=xf(b.M,[s[0],.45,s[1]],1);e.x=p[0];e.y=p[1];e.z=p[2];e.yaw=b.yaw}}
function boatDraw(L,b,row=1){L.push(['wboat',b.M]);const nr=[];for(const e of b.men)if(e.boat&&!e.dead){const s=SEAT[e.st],a=s[2]?sin(time*2.5+b.ph)*.16*row:0;L.push([s[2]?'sitr':'sitg',mul(b.M,mul(T(s[0],.55,s[1]),mul(RY(s[2]?PI:(s[0]>0?-.25:.25)),RX(a))))]);if(s[2])nr.push(s)}
 for(const s of SEAT.slice(8)){const on=nr.includes(s),q=time*2.5+b.ph,sd=s[3];L.push(['oar',mul(b.M,mul(T(sd*.98,.80,s[1]-.45),mul(RY(-sd*(PI/2)+(on?cos(q)*.42*row:.5)),RX(on?-.30+max(0,sin(q))*.24*row-.05:-.36))))])}}
function boats(dt){for(const b of BT){if(b.st=='out')continue;const al=b.men.filter(m=>m.boat&&!m.dead),rw=al.filter(m=>m.st>7).length;
  if(b.st=='go'){if(!al.length){b.sink=(b.sink||0)+dt;b.u+=dt*.0008;bpos(b);b.M=mul(b.M,mul(T(0,-b.sink*.05,0),RZ(min(.5,b.sink*.04))));if(b.sink>16)b.st='out';continue}
   const len=hypot(b.x1-b.x0,b.t1-b.t0);b.u+=dt*BSP()*b.sp*(b.back?-1.1:1)*(rw?.7+.3*rw/4:.55)/len;if(b.back&&b.u<.1)b.st='out';bpos(b);
   if(b.mine&&b.u>.80){b.mine=0;boom([b.x,WY+.4,-b.t],1);splash(b.x,-b.t,7);tell('יוסי','סירה עלתה על מוקש!',1);for(const m of al)if(R()<.9){m.dead=.01;kills++}}
   if((b.wk=(b.wk||0)-dt)<0&&rw){b.wk=.62;const s=sin(b.yaw),c=cos(b.yaw);if(hypot(b.x-P.x,b.t+P.z)<90)for(const q of[-1,1])fx.push({p:[b.x+c*q*2.2,WY+.06,-b.t-s*q*2.2],v:[0,.5,0],wt:1,g:1,s:.32,k:[.8,.86,.88],l:.5,t:0})}
   if(!b.back&&(b.fc-=dt)<0){const L=al.filter(m=>m.st<8);if(L.length){b.bu=(b.bu||0)>0?b.bu-1:2+floor(R()*3);b.sh=b.bu&&b.sh&&!b.sh.dead?b.sh:pick(L);b.sh.acc=.30;const d=hypot(P.x-b.x,P.z+b.t);if(d<175&&!P.dead){if(b.sh.rpg&&b.u>.72&&!b.rs){b.rs=1;shotAt(b.sh,P)}else{const r=b.sh.rpg;b.sh.rpg=false;shotAt(b.sh,P);b.sh.rpg=r}}b.fc=b.bu>0?.13:2+R()*2.2}else b.fc=3}
   if(b.u>=1){b.u=1;b.st='land';bpos(b);snd(500,.5,cl(1-hypot(P.x-b.x,P.z+b.t)/90,.05,.4))}}
  else if(b.st=='land'){if(!al.length){b.st='done';continue}if((b.ld-=dt)<0&&landed()<(LITE?6:8)){b.ld=.55;const e=al.sort((a,c)=>a.z-c.z)[0],k=b.n%2?1:-1;e.boat=null;e.ty='c';e.hp=95;e.up=1;e.mode='cover';e.acc=1;const x=b.x1+3.4,t=b.t1+(R()-.5)*2.5;e.x=x;e.z=-t;e.y=HTA(x,t);e.hx=e.cx=x;e.hz=e.cz=-t;e.vx=null;splash(b.x1+1,-t,2);const cv=covers.filter(c=>c.x<-56&&c.x>-76&&abs(-c.z-t)<13);e.gl=[];if(cv.length&&R()<.7){const c=pick(cv);e.gl.push([c.x-1.2,-c.z,1.6+R()*2])}e.gl.push([-55+R()*1.5,t+(R()-.5)*8,1+R()*1.5]);if(R()<.55)e.gl.push([-46.4,t+(R()-.5)*8,0]);e.dyn=1}}}}
const cut=(x,t)=>{const c=navNear(x,t,5);return c<0?null:[NVX+c%NW,-(NVT+floor(c/NW))]};
const rows=(t0,n)=>{for(let i=0;i<n;i++)BQ.push({at:time+(i>=n/2?2.6:0)+R()*.8,t1:mix(-52,28,(i+.5)/n)+(R()-.5)*6,o:{men:3,row:4,spread:8,rpg:R()<(LH.rp||.25)?1:0,mine:i==1&&LH.rw==1}})};
const shell=(x,t,d)=>shells.push({x,z:-t,t:d});
const LH={iy:[FL,FL+2.5,FL,FL+2.5,FL,FL+2.5,FL,FL+2.5],sky:0,mates:5,pix:[0,1,3,2,4,2,3,2,3],mgs:MGL,rng:185,wy:WY,dmg:.62,regen:[1.4,36],climb:1,flagAll:1,flag:()=>YD+.2+7.4,
 deep:()=>true,cov:(x,t,e)=>false,
 place(z){const g=MT;if(g.length<5)return;const S1=(m,p,yw)=>{m.fix=1;m.x=p[0];m.z=-p[1];m.y=floorY(m.x,m.z,HTA(p[0],p[1])+.2);m.yaw=m.y0=yw;m.vx=null};const n=z==7?'N3':'W2N',a=MGP('W2N'),b=z==5||z==6||z==7?POS('W1'):MGP('W2S');S1(g[2],[a.x+.5,a.t],PI/2);S1(g[3],[b.x+.5,b.t],PI/2);if(z<5)S1(g[4],[-48.9,-30.9],-PI/2);else S1(g[4],[-40.1,-39.9],PI/2);g[4].wn=1},
 fix(m,dt){m.fl-=dt;m.wk=0;m.up=1;m.v=0;if(m.wn){m.act=zone<3||zone>4?'':'rest';m.up=zone<3?1:0;if(zone==4&&!P.dead){m.up=1;m.act='rest';m.sit=1;const b=sin(P.bob*.5);m.MP=mul(T(P.x,P.y+P.eye-.02*abs(b)*(P.mv?1:0),P.z),mul(RY(P.yaw),RZ(b*.02*(P.mv?1:0))));m.lx=-.34;m.ly=-.74;m.lz=.12;m.ly0=.12;m.wx=P.x;m.wz=P.z;m.x=P.x;m.z=P.z;m.y=P.y}else if(m.MP){m.MP=null;m.sit=0;m.vx=null;LH.place(zone)}return}m.tm-=dt;if((m.sc=(m.sc||0)-dt)<0){m.sc=.7;m.t=null;let b=125;for(const e of E)if(!e.dead&&e.zn==zone){const l=hypot(e.x-m.x,e.z-m.z);if(l<b&&(e.boat||sees([m.x,m.y+1.5,m.z],[e.x,e.y+1.2,e.z]))){b=l;m.t=e}}}
  if(m.t&&!m.t.dead){m.yaw+=wrap(Math.atan2(-(m.t.x-m.x),-(m.t.z-m.z))-m.yaw)*min(1,dt*4);if(m.tm<0){m.b=(m.b||5)-1;m.tm=m.b?.09:1.6+R()*1.6;m.fl=.05;const h=R()<.055,e=m.t,a=[m.x-sin(m.yaw)*.8,m.y+1.45,m.z-cos(m.yaw)*.8],c=[e.x+(h?0:(R()-.5)*3),e.y+.6+(h?0:(R()-.5)*1.2),e.z+(h?0:(R()-.5)*3)];tracer(a,c,[1,.8,.45]);snd(1500,.22,.10);if(!h&&e.boat&&R()<.4)splash(c[0],c[2]);if(h)harm(e,60,1)}}else m.yaw+=wrap(m.y0+sin(time*.3+m.x)*.5-m.yaw)*min(1,dt*2)},
 reset(z){BT=[];BQ=[];DN=0;LH.rw=0;LH.rp=.25;LH.sv=null;for(const b of BRC)b.q.off=z>2;navBuild(-20,32);MGL.forEach(m=>{});LH.place(z)},
 act(z){},
 foe(e,dt){if(e.boat)return true;if(e.back){e.up=1;if(!e.path)e.path=navPath(e.x,e.z,shW(-e.z)+3,e.z)||[];if(follow(e,5.6,dt)||time>e.fleeT)e.dead=99;return true}
  if(e.gl&&e.gl.length){const g=e.gl[0];if(e.wt>0){e.wt-=dt;e.up=0;const d=hypot(P.x-e.x,P.z-e.z);e.yaw+=wrap(Math.atan2(-(P.x-e.x),-(P.z-e.z))-e.yaw)*min(1,dt*6);if((e.sf=(e.sf||R())-dt)<0&&d<70){e.up=1;e.sf=.16;if((e.sb=(e.sb??4)-1)<0){e.sb=3+floor(R()*3);e.sf=1.2+R()}else shotAt(e,P)}if(e.wt<=0)e.gl.shift();return true}
   e.up=1;e.mode='run';if(!e.path||e.pg!==g){e.pg=g;const c=cut(g[0],g[1]);e.path=c&&navPath(e.x,e.z,c[0],c[1],7000);if(!e.path){e.gl.shift();e.mode='cover';e.cx=e.x;e.cz=e.z;return true}e.path.shift();e.gt=time+16}
   if(hypot(P.x-e.x,P.z-e.z)<8&&abs(P.y-e.y)<2&&!P.dead){e.gl=[];e.path=null;e.mode='cover';e.tm=.3;e.cx=e.x;e.cz=e.z;return false}
   if(follow(e,g[2]?4.6:5,dt)||time>e.gt){e.path=null;e.cx=e.x;e.cz=e.z;e.hx=e.x;e.hz=e.z;if(g[2])e.wt=g[2];else{e.gl.shift();e.mode='cover';e.tm=.5}}return true}return false},
 ev(once,dt){boats(dt);BQ=BQ.filter(q=>{if(time<q.at)return true;launch(q.t1,q.u||0,q.o);return false});DY=[];for(const b of BT)if(b.st!='out')boatDraw(DY,b);
  for(const b of BRC)if(!b.q.off){const lay=[['bagwall0',mul(T(b.x-.7,FL-.04,-b.t),RY(.04))],['bagwall1',mul(T(b.x+.9,FL-.04,-b.t),RY(-.03))]];DY.push(...lay)}
  const S=STEPS[zone],z0=zone;
  // הרעשה: פגזים בכל מקום חוץ מתחת לגג
  if(zone<2){LH.sh=(LH.sh||0)-dt;if(LH.sh<0){LH.sh=(LITE?.75:.45)*(.6+R()*.9)*(act>11?2:1);const near=hypot(P.x+46.4,P.z+1.5)>2.6&&zone==1;let x,t;for(let i=0;i<9;i++){x=-78+R()*90;t=-P.z-45+R()*90;if(hypot(x-P.x,t+P.z)>(near?2.5:10))break}if(near&&R()<.4){x=P.x+(R()-.5)*7;t=-P.z+(R()-.5)*7}shell(x,t,.9);if(R()<.35&&ac)whistle()}}
  once('jt',zone==0,()=>{JETS.push({t:-.2,x:-260,y:64,z:-10,a:-PI/2-.05,bt:1.55,bombs:[[-30,24,.4],[-12,14,.6],[4,8,.8]]},{t:-.7,x:-280,y:78,z:-46,a:-PI/2+.06,bt:1.7,bombs:[[-24,50,.4],[-2,58,.7]]});LH.lf=time});
  once('jt2',zone==1,()=>{JETS.push({t:-3,x:-260,y:58,z:20,a:-PI/2,bt:1.5,bombs:[[-34,-20,.4],[-14,-18,.7]]},{t:-6.5,x:-90,y:60,z:-330,a:PI,bt:1.7,bombs:[[-60,30,.3],[-60,8,.5],[-58,-18,.7]]});talk([['יוסי','מטוס בצלילה! לתוך המקורה!']])});
  once('bt',(zone==1&&act>3)||zone==2,()=>{const N=10;for(let i=0;i<N;i++){const r=i<5?0:1;launch(mix(21,-10,((i%5)+(r?.5:0))/4.5)+(R()-.5)*1.5,(r?.10:.24)+R()*.02+(zone==2?.10:0),{spread:60,rpg:i%4==1,mine:i==3})}talk([['יוסי','סירות יוצאות מהרציף בפורט תאופיק! חותרים אלינו!']])});
  once('wv3',zone==3,()=>{[0,1,2].forEach(i=>launch(-32-i*8,.42-i*.04,{sp:1.7,men:4,rpg:i==0}))});
  once('n5',zone==5,()=>{launch(58,.86,{men:3,row:3,rpg:1,spread:20});launch(70,.80,{men:3,row:2,spread:20})});
  if(zone==4&&!P.dead)P.carry=1;else P.carry=0;
  if(zone>1&&zone!=4){LH.ar=(LH.ar??30)-dt;if(LH.ar<0){LH.ar=38+R()*20;const n=3+floor(R()*3);for(let i=0;i<n;i++)shell(P.x+(R()<.5?-1:1)*(9+R()*22),-P.z+(R()-.5)*44,1.3+i*(.6+R()*.8));if(ac)whistle();tell('רוני','פגזים! לרדת!',1)}}},
 t1(S){if(S.k=='cover')return'עוד '+Math.ceil(max(0,S.t-act))+' שניות';if(S.k=='boats'||S.k=='north'){const n=E.filter(e=>!e.dead&&e.zn==zone).length;if(S.mg&&!P.mg&&n)return'עלה על המא״ג';return n?'נותרו '+n+' אויבים':'מתקרבים...'}if(S.k=='last')return LH.sv==null?'עלה על המא״ג':'עוד '+Math.ceil(max(0,LH.sv))+' שניות'},
 goal(S,dt,near){if(S.k=='cover'){const ok=hypot(P.x-S.at[0],P.z+S.at[1])<2.4;if(!P.dead&&(ok||act>0))act+=dt*(ok?1:.3);return act>S.t}
  if(S.k=='boats'){const n=E.some(e=>!e.dead&&e.zn==zone);DN=n||BQ.length||time<(LH.t0?.[zone]??1e9)?0:DN+dt;(LH.t0??={})[zone]??=time+4;if(S.mg&&!P.mg&&near&&!P.dead&&!(P.mgT>0)&&!evt.mg1){evt.mg1=1;mount(W2)}return DN>1.6&&!P.dead}
  if(S.k=='north'){const q=evt.nq??=0;if(q<3&&(evt.nt=(evt.nt??1.5)-dt)<0){evt.nq++;evt.nt=10;for(let i=0;i<4;i++){const s=i%2;setN(s,i*.7,q%2==0&&i==0)}}return q>=3&&!NQ2.length&&!E.some(e=>!e.dead&&e.zn==zone)&&!P.dead&&(DN+=dt)>1.5}
  if(S.k=='last'){if(LH.sv==null){if(P.mg||(evt.lw=(evt.lw||0)+dt)>40){LH.sv=S.t;LH.nr=0;LH.rw=0;for(let i=0;i<5;i++)launch(mix(-44,26,i/4),.30+R()*.05,{men:3,spread:10,rpg:i==2})}else if(near&&!P.dead&&!(P.mgT>0)&&!evt.mg2){evt.mg2=1;mount(W2)}}
   else{if(!P.dead)LH.sv-=dt;const u=1-LH.sv/S.t;envMix(TOD.day,{...TOD.dusk,d:TOD.dusk.d},sm(.05,1,u));LH.nr-=dt;const al=BT.filter(b=>b.st=='go'&&!b.sink).length;if(LH.nr<0&&al<(LITE?12:16)){LH.rw++;LH.nr=u>.76?14:u>.38?18:22;LH.rp=u>.76?.35:.25;for(let i=0;i<6;i++)BQ.push({at:time+(i>2?2.6:0)+R(),t1:mix(-48,28,((i%3)+(i>2?.8:.3))/3)+(R()-.5)*5,u:.16,o:{men:3,row:4,spread:8,rpg:R()<LH.rp?1:0,mine:LH.rw==2&&i==1}})}
    if(u>.38&&!evt.l1){evt.l1=1;tell('יוסי','עוד שורות יוצאות מהרציף!',1)}if(LH.sv<60&&!evt.l2){evt.l2=1;tell('רוני','דקה אחרונה! מחזיקים!',1)}
    if(LH.sv<=0&&!evt.rt){evt.rt=time;BQ=[];for(const b of BT)if(b.st=='go')b.back=1;for(const e of E)if(!e.dead&&!e.boat&&e.zn==zone){e.back=1;e.path=null;e.fleeT=time+9;e.gl=null}tell('יוסי','הם... הם חוזרים אחורה!',1)}if(evt.rt&&time-evt.rt>5&&!over)win()}return false}
  return false},
 fx(o){farFx(o)}};
let NQ2=[];const setN=(s,d,rp)=>{const e=mkFoe(['c',s?-21:5.5,s?109.4:114,zone,rp?'rpg':0]);e.on=true;e.dyn=1;e.wt=.01+d;const S1=TRN[s?5:4].p;e.gl=[[e.x,-e.z,.01+d],[S1[2][0],S1[2][1],.6+R()*1.6],[S1[3][0],S1[3][1]-1,.3],[-8+(R()-.5)*8,87.4,0]];e.acc=.8;E.push(e)};
