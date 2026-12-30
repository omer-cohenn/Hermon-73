// ---------- מעוז המזח. המידות לפי הריפו yom-kipor-war: x = X+30, t = −Z ----------
const FL=6.0,TW=1.25,WY=.02,YD=2.7,WCX=t=>lin(t,[[-100,-49.2],[100,-50.7]]),
 TRN=[{p:[[24.5,93.8],[-27.9,83.6],[-47.2,76],[-46.6,30],[-46.4,-10],[-45.7,-68],[-25.9,-81.6],[20.5,-89.8]],a:YD,b:YD},{p:[[35.2,93.2],[61,85.6]],a:YD},{p:[[31.2,-89.3],[61,-81]],a:YD},
  {p:[[-45.7,8],[-37,7.6],[-28,7],[-17,6]],b:YD,f:[[0,FL],[7,FL-.2],[18,YD-.9],[28.8,YD-.3]]},
  {p:[[5.5,113.5],[1.5,106],[4.5,99],[2.7,91.5]],a:1.6,w:.85,f:[[0,1.9],[8,2.3],[15,3.8],[22,FL-.35]]},{p:[[-21,109],[-17,102],[-19.8,95.5],[-18.7,87.2]],a:1.6,w:.85,f:[[0,1.9],[8,2.3],[15,3.8],[22,FL-.35]]}];
for(const q of TRN){q.L=0;q.w=q.w??TW;q.bb=[1e9,-1e9,1e9,-1e9];q.p.forEach((c,i)=>{if(i)q.L+=hypot(c[0]-q.p[i-1][0],c[1]-q.p[i-1][1]);q.bb=[min(q.bb[0],c[0]-5),max(q.bb[1],c[0]+5),min(q.bb[2],c[1]-5),max(q.bb[3],c[1]+5)]})}
// ---------- סירת צליחה מעץ, חיילים יושבים ומשוטים ----------
{const UN=mt([.56,.49,.35],.05,0,1.6,5),UD=mt([.44,.38,.27],.05,0,1.6,5),HM=mt([.42,.39,.27],.25,.1,.6,4),SKN=mt([.52,.36,.26],.25,0,.3,9),BT=mt([.10,.09,.08],.3,0,.5,12),WB=mt([.33,.27,.19],.14,0,1,3),GR=mt([.36,.37,.28],.2,0,1,3);
 const sit=(o,row)=>{const J=(a,b,r1,r2,k)=>tube(o,[a,lerp(a,b,.5),b],[r1,(r1+r2)/2,r2],k,7);
  ell(o,0,.12,.04,.17,.13,.16,UD,9,7);loft(o,[[.10,.155,.125],[.30,.165,.13],[.48,.205,.135],[.60,.17,.115],[.66,.07,.07]],UN,10);boxTo(o,0,.40,-.155,.15,.16,.05,UD,.03);boxTo(o,0,.42,.19,.14,.17,.07,tint(UD,.9),.04);
  tube(o,[[0,.63,0],[0,.72,-.01]],.055,SKN,7);ell(o,0,.80,-.02,.083,.115,.10,SKN,10,9);loft(o,[[.80,.128,.140],[.83,.125,.138],[.90,.108,.120],[.955,.06,.07],[.965,.01,.01]],HM,12);
  for(const q of[-1,1]){J([q*.09,.13,-.06],[q*.13,.27,-.40],.082,.062,UN);J([q*.13,.27,-.40],[q*.12,-.10,-.44],.058,.042,UN);boxTo(o,q*.12,-.14,-.50,.045,.045,.11,BT,.02)}
  if(row){for(const q of[-1,1]){J([q*.20,.55,0],[q*.24,.36,-.20],.055,.045,UN);J([q*.24,.36,-.20],[q*.10,.40,-.42],.042,.032,UN);ell(o,q*.10,.40,-.45,.04,.045,.05,SKN,7,6)}}
  else{J([.20,.55,0],[.27,.38,-.14],.055,.045,UN);J([.27,.38,-.14],[.08,.52,-.26],.042,.033,UN);J([-.20,.55,0],[-.20,.40,-.26],.055,.045,UN);J([-.20,.40,-.26],[.01,.53,-.46],.042,.033,UN);ell(o,.06,.53,-.27,.04,.045,.05,SKN,7,6);ell(o,.02,.53,-.47,.04,.045,.05,SKN,7,6);
   tube(o,[[.05,.585,.05],[.05,.60,-.30],[.05,.61,-.80]],[.022,.024,.011],GUNM,7);boxTo(o,.05,.575,.02,.018,.045,.15,WOOD,.01);boxTo(o,.05,.51,-.30,.012,.09,.03,GUNM,.01);boxTo(o,.05,.60,-.46,.022,.022,.11,WOOD,.01)}};
 PROP('sitg',o=>sit(o,0),{ao:.045,l1:.05,l2:.12,far:420});PROP('sitr',o=>sit(o,1),{ao:.045,l1:.05,l2:.12,far:420});
 PROP('oar',o=>{tube(o,[[0,0,.7],[0,0,-1.7]],.024,WB,7);boxTo(o,0,0,-2.05,.075,.012,.38,WB,.01)},{ao:0,l1:.02,l2:.06,far:300});
 PROP('wboat',o=>{const L=4.2,n=22,W=u=>1.02*sqrt(max(.001,1-abs(u)**2.6)),Y0=u=>.16+.34*abs(u)**3,Y1=u=>.74+.36*abs(u)**2.6;
  const rib=(u,k)=>{const w=W(u)*k,y0=Y0(u),y1=Y1(u);return[[-w,y1],[-w*.96,mix(y0,y1,.66)],[-w*.84,mix(y0,y1,.33)],[-w*.52,y0+.03],[0,y0-.04],[w*.52,y0+.03],[w*.84,mix(y0,y1,.33)],[w*.96,mix(y0,y1,.66)],[w,y1]].map(([x,y])=>[x,y,-u*L])};
  const A=Array.from({length:n+1},(_,i)=>rib(i/n*2-1,1)),B=Array.from({length:n+1},(_,i)=>rib(i/n*2-1,.94).map(q=>[q[0],q[1]+.035,q[2]]));grid(o,A.slice().reverse(),(p,i,j)=>tint(GR,j%2?.92:1.05),1);grid(o,B,(p,i,j)=>tint(WB,j%2?.9:1.12),1);
  for(const s of[0,8])tube(o,A.map(r=>[r[s][0],r[s][1]+.01,r[s][2]]),.045,tint(WB,1.15),6);for(const z of[-3.0,-1.5,-.1,1.35,2.7]){const w=W(-z/L)*.92;boxTo(o,0,.52,z,w,.022,.15,tint(WB,1.05),.01)}for(let i=0;i<9;i++){const u=-.8+i*.2;tube(o,rib(u,.93).map(q=>[q[0],q[1]+.04,q[2]]),.022,tint(WB,.8),5)}boxTo(o,0,.27,0,.42,.015,2.9,tint(WB,.75),.01)},{ao:.06,l1:.05,l2:.13,far:460})}
// מקומות ישיבה: [x, z, חותר, צד]. חרטום לכיוון −z
const SEAT=[[-.42,2.7],[.42,2.7],[-.42,-.1],[.42,-.1],[-.42,-1.5],[.42,-1.5],[0,-3.0],[0,3.2],[-.34,1.35,1,-1],[.34,1.35,1,1],[-.34,-2.35,1,-1],[.34,-2.35,1,1]];
// מחזיר [מרחק מהציר פחות חצי הרוחב, גובה הרצפה, עוצמה]
const trd=(x,t)=>{let b=99,F=FL,k=0;for(const q of TRN){if(x<q.bb[0]||x>q.bb[1]||t<q.bb[2]||t>q.bb[3])continue;let L=0;for(let i=1;i<q.p.length;i++){const a=q.p[i-1],c=q.p[i],dx=c[0]-a[0],dy=c[1]-a[1],l=hypot(dx,dy),u=cl(((x-a[0])*dx+(t-a[1])*dy)/(l*l),0,1),d=hypot(x-a[0]-dx*u,t-a[1]-dy*u)-q.w,s=L+u*l;if(d<b){b=d;F=q.f?lin(s,q.f):FL;k=1;if(q.a!=null&&!q.f){const e=sm(0,9,s);F=mix(q.a,F,e);k=min(k,sm(.2,3,s))}if(q.b!=null&&!q.f){const e=sm(0,9,q.L-s);F=mix(q.b,F,e);k=min(k,sm(.2,3,q.L-s))}if(q.f&&q.a!=null)k=min(k,sm(.2,3,s))}L+=l}}return[b,F,k]};
const WP1=t=>{const q=TRN[0].p;for(let i=3;i<6;i++){const a=q[i-1],b=q[i];if(t<=a[1]&&t>=b[1])return mix(a[0],b[0],(t-a[1])/(b[1]-a[1]))}return t>76?-47.2:-45.7};
// עמדות: W לאורך הסוללה המערבית, N צפון, S דרום
const PW=(n,t,mg,b=270)=>({n,x:WP1(t)-3.0,t,a:(360-b)*PI/180,mg}),PH=FL+1.25,
 POST=[PW('W1',45,0,300),PW('W05',30,2,302),PW('W2N',19,1,274),PW('W2',8,1,270),PW('W2S',-4,1,266),PW('W3',-30,0,238),PW('W3S',-47.5,0,215),PW('W4',-62,1,252),{n:'N1',x:-8,t:90.3,a:.17,mg:1},{n:'N2',x:14,t:94.6,a:0},{n:'N3',x:43,t:93.6,a:-.09,mg:1},{n:'S1',x:-8,t:-87.6,a:PI-.17},{n:'S3',x:38,t:-90.2,a:PI+.09,mg:1}];
// חדרים חפורים בקיר הפנימי: [מרכז x, מרכז t, חצי x, חצי t]
const DGX=-41.0,BK=[[DGX,50,2.1,2.7],[DGX,21,2.1,2.7],[DGX,-41,2.1,2.7],[DGX,-66,2.1,2.7]],bkD=(x,t,b)=>max(abs(x-b[0])-b[2],abs(t-b[1])-b[3]);
const MZ=[[-60,-86],[0,-98],[46,-84],[64,-24],[60,38],[38,82],[-4,94],[-58,84],[-77,30],[-79,-30]].map(q=>[q[0]+30,-q[1]]);
const inP=(x,t,P1)=>{let c=false;for(let i=0,j=P1.length-1;i<P1.length;j=i++){const a=P1[i],b=P1[j];if(a[1]>t!=b[1]>t&&x<(b[0]-a[0])*(t-a[1])/(b[1]-a[1])+a[0])c=!c}return c},
 dP1=(x,t,P1)=>{let b=1e9;for(let i=0,j=P1.length-1;i<P1.length;j=i++){const a=P1[j],c=P1[i],dx=c[0]-a[0],dy=c[1]-a[1],u=cl(((x-a[0])*dx+(t-a[1])*dy)/(dx*dx+dy*dy),0,1);b=min(b,hypot(x-a[0]-dx*u,t-a[1]-dy*u))}return b};
const shW=t=>lin(t,[[-420,-60],[-300,-52],[-240,-46],[-100,-77.6],[100,-78.8],[300,-74],[440,-80]]),shE=t=>lin(t,[[-600,74],[-300,98],[-100,122],[100,128],[300,128],[560,122]]);
const CRS=[[-60,22,1.7],[-64,-6,2],[-61,34,1.5],[-70,10,1.6],[-66,-24,1.8],[-58,-14,1.3],[-30,24,2],[-24,-14,1.8],[-12,34,2.2],[-28,-42,1.7],[6,8,2.4],[-10,-52,1.9],[24,44,2.2],[-26,62,1.6],[-6,101,1.6],[-26,100,1.5],[14,105,1.9],[-34,96,1.4],[2,118,1.8]];
function base(x,t){const i0=x-shW(t),i1=shE(t)-x,inl=min(i0,i1);if(inl<0)return -.05-min(3,-inl*.10);
 let h=.45+.35*sm(0,14,inl)+1.65*sm(15,40,min(i0,i1+15))+(noise(x*.055,t*.055)-.5)*.35*sm(2,16,inl)+(noise(x*.3,t*.3)-.5)*.10;
 const w=abs(t)<340?5.55*Math.exp(-(((x+50.2)/6)**2))*sm(330,220,abs(t)):0,d=dP1(x,t,MZ),inn=inP(x,t,MZ),g8=sm(5,14,hypot(x-30,t-98))*sm(5,14,hypot(x-26,t+94));let f=max(w,4.7*(1-sm(2,8.5,d))*g8);
 if(inn){h=mix(h,YD,sm(0,7,d));h=max(h+f,YD);}else h+=f;return h}
const inBK=(x,t)=>BK.some(b=>bkD(x,t,b)<.1)||x>-45.4&&x<-43&&BK.some(b=>abs(t-b[1])<.72);
mkGround({fx:92,x0:-86,t0:-104,nx:183,nt:281,g:.82,tmin:-94,tmax:119,nvx:-80,nvt:-95,nw:143,nh:215,
 bl:t=>shW(t)+1.2,br:t=>62,
 raw:(x,t)=>{let h=base(x,t),R1=99;for(const b of BK){const d=bkD(x,t,b);R1=min(R1,d);if(d<6)h=max(h,mix(FL+2.95,h,sm(1.2,x>b[0]?6:3,d)))}
  const[d,F,k]=trd(x,t);if(d<4){h=mix(h,max(h,F+1.35),k*sm(3.6,1.6,d));h=mix(F,h,1-k*(1-sm(.05,1.05,d)))}
  for(const p of POST){const q=hypot(x-p.x,t-p.t);if(q<4.6){const ou=((x-p.x)*-sin(p.a)+(t-p.t)*cos(p.a));if(q>1.3&&ou>-.6)h=mix(h,PH+.72,sm(4.6,2.5,q)*sm(1.5,2.3,q)*sm(-.6,.6,ou));h=mix(PH,h,sm(1.45,ou<-.4?2.9:2.2,q))}}
  for(const c of CRS){const q=hypot(x-c[0],t-c[1])/c[2];if(q<1.7&&d>.6)h+=q<1?-(1-q*q)*c[2]*.24:.12*c[2]*sm(1.7,1.1,q)*sm(.9,1.1,q)}
  if(R1<1.05||x>-45.3&&x<-42.5&&BK.some(b=>abs(t-b[1])<.95))h=FL-.35;return h},
 flr:(x,t)=>inBK(x,t)?FL+.02:null,
 col:(x,t,h,N)=>{const n=noise(x*.5,t*.5),m=noise(x*.13+3,t*.13);let k=lerp([.72,.625,.46],[.63,.535,.385],sm(.3,.7,m)),g0=.06,l=20;k=lerp(k,[.78,.695,.53],sm(.55,.8,n)*.5);k=lerp(k,[.57,.48,.345],sm(.1,.4,1-N[1])*.6);const[d,F,q]=trd(x,t);if(d<1.4&&q>.15)k=lerp(k,[.47,.385,.275],sm(1.4,-.1,d)*q);if(x>-36&&inP(x,t,MZ)&&h<3.4)k=lerp(k,[.60,.55,.465],.6);
  const w=sm(.62,.14,h);k=lerp(k,[.37,.32,.245],w);g0=mix(g0,.45,w);if(h<-.25)k=lerp(k,[.18,.24,.22],sm(-.25,-1.6,h));for(const c of CRS){const e=hypot(x-c[0],t-c[1])/c[2];if(e<1.8)k=lerp(k,[.22,.185,.155],(1-sm(.4,1.8,e))*.8)}return[k,g0,l]}});
// שוליים גסים: המשך הלשון צפונה, דרומה ומזרחה
{const KS=(x,t,h)=>h<.3?mt([.36,.31,.24],.3,0,1,20):mt(lerp([.70,.61,.45],[.61,.53,.40],noise(x*.05,t*.05)),.05,0,1,20),band=(x0,x1,t0,t1,s)=>{const nx=ceil((x1-x0)/s),nt=ceil((t1-t0)/s),b=wo.p.length/3,a0=wo.i.length;for(let j=0;j<=nt;j++)for(let i=0;i<=nx;i++){const x=mix(x0,x1,i/nx),t=mix(t0,t1,j/nt),h=base(x,t)-.04,e=2;vtx(wo,[x,h,-t],nrm([base(x-e,t)-base(x+e,t),2*e,base(x,t+e)-base(x,t-e)]),KS(x,t,h))}for(let j=0;j<nt;j++)for(let i=0;i<nx;i++){const a=b+j*(nx+1)+i;wo.i.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}tagd.push([a0,wo.i.length,7])};
 band(63.2,136,-104,126,4);band(-100,136,125.6,420,8);band(-100,136,-420,-103.6,8)}
for(const[a,b,c,d]of[[-72,64,-105,126],[-430,-72,-430,560],[64,430,-430,560],[-72,64,-430,-105],[-72,64,126,430]])water(a,b,c,d,WY,[.075,.20,.24]);
// ===== דיפון התעלות =====
const nearP=(x,t,r)=>POST.some(p=>hypot(p.x-x,p.t-t)<r),ITM=['crate1','ammo','jerry','tins','blanket','casings','helmet','pack','bagpile'];
const nrB=(t,r)=>BK.some(b=>abs(b[1]-t)<r);
for(const T1 of TRN){const P1=T1.p,sap=T1.w<1;for(let i=1;i<P1.length;i++){const a=P1[i-1],c=P1[i],dx=c[0]-a[0],dy=c[1]-a[1],l=hypot(dx,dy),ux=dx/l,uy=dy/l,ry=Math.atan2(uy,ux),n=max(1,Math.round(l/2.25));for(let q=0;q<n;q++){const u=(q+.5)/n*l,x=a[0]+ux*u,t=a[1]+uy*u,y=HTA(x,t);if(x>61)continue;const nx=-uy,nt=ux,W=T1.w;if(!sap)for(const s of[-1,1]){const wx=x+nx*s*(W+1.35),wt=t+nt*s*(W+1.35),wy=HTA(wx,wt);if(wy<y+.8||trd(wx,wt)[0]<.7||wx>-45.6&&wx<-42&&nrB(wt,1.3))continue;at1('revet'+(rnd()<.93?0:1),x+nx*s*(W+.28),t+nt*s*(W+.28),y-.42,ry+(s>0?0:PI),l/n/2.25*1.02,(q=>[1.02*q,.96*q,.84*q])(.80+rnd()*.32));if(!nearP(wx,wt,2.9)&&!BK.some(b=>bkD(wx,wt,b)<1)){at1('bagrow',x+nx*s*(W+.92),t+nt*s*(W+.92),y+1.46,ry+(s>0?0:PI),1.04,.92+rnd()*.25);if(rnd()<.55)G1('bagrow',x+nx*s*(W+1.5),t+nt*s*(W+1.5),ry+(s>0?0:PI),1,.85+rnd()*.25,-.10)}}
 if(!sap&&y>FL-.4)for(const w of[-.45,.45])at1('duck',x+nx*w,t+nt*w,y-.02,ry+PI/2,1.12);if(rnd()<(sap?.1:.42)){const s=rnd()<.5?1:-1;at1(pick0(ITM),x+nx*(W-.25)*s,t+nt*(W-.25)*s,y,rnd()*6)}}}}
const MGL=[];for(const p of POST){at1('bagnest',p.x,p.t,PH+.02,p.a,1.12);const f=[-sin(p.a),cos(p.a)],c=cos(p.a),q=sin(p.a);for(let i=0;i<5;i++){const a=(i-2)*.62;boxes.push({x:p.x+sin(a)*1.6*c-cos(a)*1.6*q,y:PH+.44,z:-p.t-sin(a)*1.6*q-cos(a)*1.6*c,a:.40,b:.46,c:.40})}for(const s of[-1,1])at1('crate1',p.x-f[1]*s*1.0-f[0]*.5,p.t+f[0]*s*1.0-f[1]*.5,PH,rnd()*3);at1('casings',p.x,p.t,PH);covers.push({x:p.x+f[0]*1.5,y:PH+.4,z:-p.t-f[1]*1.5,a:.5,b:.4,c:.5});if(p.mg)MGL.push({n:p.n,x:p.x+f[0]*.42,t:p.t+f[1]*.42,yaw:p.a,arc:1.2,gy:PH+1.0,gd:1.15})}
const POS=n=>POST.find(p=>p.n==n),MGP=n=>MGL.find(p=>p.n==n);
// קטעים מקורים: קורות, פח ושקים
const ROOF=[33,1.5,-17];for(const tc of ROOF){const xc=WP1(tc);for(let i=0;i<7;i++)boxTo(wo,xc,FL+2.47,-(tc-1.6+i*.53),2.05,.08,.09,tint(TIM,.75+rnd()*.35),.03);for(const e of[-1.85,1.85])boxTo(wo,xc,FL+2.43,-(tc+e),2.15,.15,.15,tint(TIM,.8),.03);for(const e of[-1.3,0,1.3])boxTo(wo,xc,FL+2.60,-(tc+e),2.1,.022,.39,tint(RST,.8+rnd()*.4),0);boxes.push({x:xc,y:FL+2.66,z:-tc,a:2.1,b:.2,c:1.95});for(let j=0;j<3;j++)for(const s of[-1,1])at1('bagrow',xc+s*1.02,tc-1.3+j*1.3,FL+2.62,(rnd()-.5)*.1,.93,.85+rnd()*.25);
 for(const s of[-1,1]){for(let j=0;j<2;j++)at1('bagrow',xc+s*(TW+.55),tc-.95+j*1.9,FL+1.5,PI/2*s,.9,.9+rnd()*.2);at1('bagrow',xc+s*(TW+.55),tc,FL+2.0,PI/2*s,1.6,.9);for(const e of[-1.85,1.85])tube(wo,[[xc+s*1.42,FL-.1,-(tc+e)],[xc+s*1.42,FL+2.35,-(tc+e)]],.095,tint(TIM,.9),9)}}
// מרסנות שקים בתוך התעלה, לסירוגין
[[40,1],[26,-1],[13.2,1],[-10.5,-1],[-24,1],[-35,-1],[-54,1],[60,-1],[69,1]].forEach(([t,s],i)=>{const x=WP1(t)+s*1.15;at1('bagwall'+(i%2),x,t,FL-.04,(rnd()-.5)*.1,.72,.92+rnd()*.2);solid(x,t,.80,.42,.26,{cov:1},FL)});
// מחסומים שנפתחים לפי השלב
const BRC=[[26.8,1],[-14.2,1]].map(([t,z])=>{const x=WP1(t);const q={x,y:FL+.62,z:-t,a:1.75,b:.62,c:.35};boxes.push(q);return{x,t,q,z}});
// ===== חדרים חפורים =====
const WDK=mt([.50,.37,.24],.12,0,1,3),WDD=mt([.36,.27,.18],.10,0,1,3);
const plk=(x0,x1,t0,t1,y0,y1)=>{const al=x1-x0>t1-t0,L=al?x1-x0:t1-t0,n=max(1,Math.round(L/.28));for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,k=tint(WDK,.72+rnd()*.5);al?boxTo(wo,mix(x0,x1,(a+b)/2),(y0+y1)/2,-(t0+t1)/2,L/n/2-.008,(y1-y0)/2,(t1-t0)/2,k,.008):boxTo(wo,(x0+x1)/2,(y0+y1)/2,-mix(t0,t1,(a+b)/2),(x1-x0)/2,(y1-y0)/2,L/n/2-.008,k,.008)}boxes.push({x:(x0+x1)/2,y:(y0+y1)/2,z:-(t0+t1)/2,a:(x1-x0)/2,b:(y1-y0)/2,c:(t1-t0)/2})};
BK.forEach((b,i)=>{const[X,Tc,a,c]=b,h=2.42,x0=X-a,x1=X+a,y0=FL-.1,y1=FL+h;plk(x1,x1+.12,Tc-c,Tc+c,y0,y1);plk(x0,x1,Tc-c-.12,Tc-c,y0,y1);plk(x0,x1,Tc+c,Tc+c+.12,y0,y1);for(const s of[-1,1]){plk(x0-.12,x0,s<0?Tc-c:Tc+.74,s<0?Tc-.74:Tc+c,y0,y1);plk(-45.15,x0,Tc+s*.80-.06,Tc+s*.80+.06,y0,y1)}
 for(let q=0;q<14;q++)boxTo(wo,X-a+.15+q*.30,FL-.01,-Tc,.145,.03,c,tint(WDD,.8+rnd()*.5),.004);boxTo(wo,-44.2,FL-.01,-Tc,1,.03,.72,tint(WDD,.9),.004);
 for(let q=0;q<9;q++)boxTo(wo,X-.5,FL+h-.05,-(Tc-c+.2+q*(2*c-.4)/8),a+1.6,.08,.075,tint(WDD,.7+rnd()*.35),.02);boxTo(wo,X-.5,FL+h+.06,-Tc,a+1.7,.03,c+.1,tint(RST,.75),0);boxes.push({x:X-.4,y:FL+h+.3,z:-Tc,a:a+1.6,b:.28,c:c+.2});
 for(const sx of[x0+.09,x1-.09])for(const s of[-1,1])boxTo(wo,sx,FL+1.15,-(Tc+s*(c-.09)),.08,1.2,.08,WDD,.015);boxTo(wo,-45.1,FL+2.28,-Tc,.13,.12,1.05,tint(TIM,.8),.02);
 for(let q=0;q<3;q++)for(let j=0;j<3;j++)at1('bagrow',X-1.9+q*1.55,Tc-2+j*2,FL+h+.48,PI/2+(rnd()-.5)*.1,1.0,.88+rnd()*.25);for(const s of[-1,1])for(let j=0;j<3;j++)at1('bagrow',-45.0,Tc+s*2.0,FL+1.45+j*.5,PI/2,1.0,.9+rnd()*.2);at1('bagrow',-45.0,Tc,FL+2.52,PI/2,1.05,.95);
 IN[i]=[X-.4,Tc,a+.9,c];at1('lantern',X,Tc,FL+h-.42,0,1.1);LAMPS.push([X,FL+h-.38,-Tc,7.5,[4.4,3.0,1.55]])});
{const F=(n,x,t,ry=0,a=0,b=0,c=0,y=FL+.02)=>{at1(n,x,t,y,ry,1,.92+rnd()*.18);if(a)solid(x,t,a,b,c,{cov:b>.4},y)};let T1=50;
 F('cratestack',-39.6,T1-1.8,.1,.45,.45,.6);F('cratestack',-39.6,T1-.5,-.1,.45,.45,.6);F('crate0',-39.7,T1+1,.2,.4,.4,.4);F('crate0',-39.8,T1+1.05,.5,0,0,0,FL+.82);F('cratestack',-41.4,T1+2.1,PI/2,.6,.45,.4);F('ammo',-41.6,T1-2.2);F('ammo',-41.2,T1-2.3,.4);F('jerry',-42.6,T1-2.3);F('shelf',-42.6,T1+2.35,PI,.6,1,.25);
 T1=21;F('desk',-39.5,T1,-PI/2,.45,.47,1.0);F('radio',-39.4,T1-.3,-PI/2,0,0,0,FL+.80);F('phone',-39.5,T1+.6,-1.2,0,0,0,FL+.80);F('mapS',-39.6,T1+.15,-PI/2,0,0,0,FL+.80);F('chair',-40.5,T1,PI/2);F('mapboard',-41,T1+2.6,0);F('bunk',-41.2,T1-2.2,0,.97,.85,.42);F('crate1',-42.6,T1+2.2);F('helmet',-42.4,T1-1.2);F('finjan',-42.6,T1+2.2,0,0,0,0,FL+.32);
 T1=-41;F('stretcher',-40.0,T1+1.5,PI/2);F('bunk',-39.8,T1-1.9,PI/2*0,.97,.85,.42);F('table',-41.8,T1+2.1,0,.7,.42,.4);F('bottle',-41.6,T1+2.1,0,0,0,0,FL+.84);F('bottle',-41.9,T1+2.2,1,0,0,0,FL+.84);F('blanket',-42.5,T1-2.2,.5);F('crate1',-39.3,T1+.1,.4);F('locker',-42.4,T1-1.5,PI/2,.28,.9,.5);
 T1=-66;F('bunk',-39.9,T1-2.1,0,.97,.85,.42);F('bunk',-39.9,T1+2.1,PI,.97,.85,.42);F('table',-40.0,T1,PI/2,.4,.42,.6);F('chairf',-40.8,T1-.4,1);F('cup',-40,T1+.2,0,0,0,0,FL+.84);F('papers',-40,T1-.2,0,0,0,0,FL+.84);F('pack',-42.5,T1+2.2);F('shelf',-42.6,T1-2.35,0,.6,1,.25)}
// ===== החצר: צריפים, מכולות, מגדל, תורן, כלי רכב =====
const cv3=(n,x,t,r,a,b,c)=>{G1(n,x,t,r);const s=abs(sin(r)),k=abs(cos(r));solid(x,t,a*k+c*s,b,c*k+a*s,{cov:1})};
const hut=(X,Z,w,d,r,k,roof)=>{const x=X+30,t=-Z,y=HTA(cl(x,-80,60),t),q=3.1;at0(wo,mul(T(x,x>62?base(x,t):y,-t),RY(r)),()=>{for(const a of[-1,1])for(const b of[-1,1])boxTo(wo,a*(w/2-.25),.17,b*(d/2-.25),.18,.2,.18,CNC,.02);boxTo(wo,0,.32+q/2,0,w/2,q/2,d/2,k,.02);for(let i=0;i<d/.34;i++)for(const s of[-1,1])boxTo(wo,s*(w/2+.012),.32+q/2,-d/2+.17+i*.34,.012,q/2-.02,.012,tint(k,.72),0);at0(wo,mul(T(0,.32+q+.16,0),RZ(.06)),()=>{for(let i=0;i<(d+.7)/.2;i++)boxTo(wo,0,i%2*.022,-d/2-.35+.1+i*.2,w/2+.34,.022,.1,tint(roof,.8+rnd()*.35),0)});boxTo(wo,w*.2,1.3,d/2+.03,.46,.98,.03,mt([.30,.24,.17],.15,0,1,3),.01);boxTo(wo,w*.2,.13,d/2+.38,.55,.13,.35,CNC,.02);boxTo(wo,-w*.2,2.15,d/2+.03,.45,.35,.03,HOLE,0);for(const s of[-1,1])boxTo(wo,-w*.2+s*.47,2.15,d/2+.05,.03,.4,.03,tint(k,1.2),0);boxTo(wo,-w*.2,1.76,d/2+.07,.52,.035,.07,tint(k,1.2),0)});if(x<62){const c=abs(cos(r)),s=abs(sin(r));solid(x,t,w/2*c+d/2*s,1.7,d/2*c+w/2*s,{},y);for(const e of[-1,1])if(w>3)G1('bagrow',x+e*(w/2+.6)*c,t+e*(w/2+.6)*s*-1,PI/2+r)}};
const TIN=mt([.52,.52,.49],.35,.3,1,4),H1=mt([.72,.68,.58],.1,0,1,2),H2=mt([.64,.59,.48],.1,0,1,2),H3=mt([.40,.41,.29],.12,0,1,3),H4=mt([.45,.42,.29],.12,0,1,3);
for(const h of[[-50,-38,4,7,0,H1],[-54,14,4,6.5,0,H2],[-52,30,3.2,4.2,.1,H1],[-48,73,4.5,8,.5,H3],[13,-38,4,5,0,H1],[42,22,5,7,-.2,H4],[46,-42,4.2,6.5,.2,H2],[17,64,4,6,PI+.3,H1],[-10,-80,2.2,2.2,0,H1],[-14,80,2.2,2.2,PI,H1],[32,-4,3.6,5,-1.3,H4],[-60,4,3.4,5,PI/2,H1]])if(hypot(h[0]+60,h[1]-4)>1)hut(...h,TIN);
for(const[X,Z,r,k]of[[-60,50,1.2,[.44,.27,.18]],[-18,72,.05,[.38,.39,.26]],[31,24,PI/2,[.44,.27,.18]],[-56,-60,.8,[.30,.35,.38]]]){const x=X+30,t=-Z,y=HTA(cl(x,-80,60),t),K=mt(k,.3,.2,1,4);at0(wo,mul(T(x,y,-t),RY(r)),()=>{boxTo(wo,0,1.27,0,1.22,1.25,3,K,.03);for(let i=0;i<22;i++)for(const s of[-1,1])boxTo(wo,s*1.23,1.27,-2.85+i*.27,.025,1.2,.05,tint(K,.8),0);boxTo(wo,0,1.27,3.02,1.15,1.2,.03,tint(K,.7),.01);for(const s of[-1,1])cylB(wo,[s*.3,.1,3.08],[s*.3,2.4,3.08],.022,.022,STL,7)});if(x<62)solid(x,t,1.3*abs(cos(r))+3*abs(sin(r)),1.3,3*abs(cos(r))+1.3*abs(sin(r)),{cov:1},y)}
MAST[0]=-18;MAST[1]=22;tube(wo,[[-18,YD-.2,-22],[-18,YD+10.4,-22]],[.06,.035],tint(MET,1.1),9);G1('wtower',-32,60,.3);solid(-32,60,.7,1.5,.7);G1('mast',-12,40,.1);
cv3('ht',-26,38,2.6,1.6,1.1,2.4);cv3('truck',-14,-22,.4,1.6,1.2,2.8);cv3('jeep',-30,-2,1.9,1.9,.6,1.2);cv3('gener',-24,-26,.2,1.1,.55,.5);cv3('shot',24,-58,2.2,2.6,1.2,2.8);G1('camonet',-30,-18,0);for(const[x,t]of[[-30.6,-18],[-29.2,-18.8],[-12,14],[36.5,11.5]])cv3('cratestack',x,t,rnd()*3,.5,.45,.5);cv3('tent',-6,-34,.1,1.6,1,2);
for(const[x,t]of[[10,40],[20,24],[-8,10],[34,60],[4,-60]])G1('lampst',x,t,rnd()*6);for(const[x,t]of[[-34,30],[-33.4,30.6],[-8.6,97.6],[-20,96],[7.4,99.4]])drum(x,t);
// גדרות תיל על החוף ומצפון
for(let t=-90;t<96;t+=2.5){if(Math.round(t/2.5)%7!=3)G1('coil',shW(t)+5.5+(noise(t,3)-.5),t,PI/2);if(Math.round(t/2.5)%6!=1)G1('coil',shW(t)+12.5+(noise(t,7)-.5),t,PI/2)}for(let x=-52;x<60;x+=2.5)if(abs(x-5)>3&&abs(x+20.5)>3&&abs(x-30)>5){G1('wire3',x,107,0);G1('coil',x,108,0)}
// סלעים ושקים בחוף: מחסות לנוחתים
for(const[x,t,s]of[[-66,18,1.1],[-62,10,.95],[-67,2,1.2],[-61,-5,1],[-65,-14,1.1],[-62,-26,1],[-67,-36,1.2],[-63,28,1],[-66,40,1.15],[-61,50,1],[-65,58,1.1],[-62,-48,1.1],[-66,-58,1],[-72,24,.9],[-71,-9,1],[-72,-30,.9]])rk(x,t,s);for(const[x,t,r]of[[-59,14,PI/2],[-60,0,PI/2],[-59.6,-20,PI/2],[-59.4,46,PI/2],[-60,56,PI/2]])bagw(x,t,r);
for(const[x,t]of[[-68,-2],[-70,30]]){at1('wboat',x,t,HTA(x,t)-.16,1.9,1)}
// שיחים מצפון
for(let i=0;i<190;i++){const x=-60+rnd()*118,t=98+rnd()*60;if(abs(x-5)<2.4&&t<114||abs(x+20)<2.4&&t<110||abs(x-30)<4)continue;const b=rnd()<.62?'bush'+floor(rnd()*3):rnd()<.6?'thistle':'grass0',k=b[0]=='b'?[1.0,.95,.72]:1;if(t>112||x>60)at1(b,x,t,base(x,t)-.05,rnd()*6,.9+rnd()*.8,k);else if(t>103||b[0]!='b')GN(b,x,t,rnd()*6,.8+rnd()*.6,k)}
for(const[x,t,s]of[[8,117,1.3],[-24,113,1.2],[-12,110,1.1],[14,112,1.2],[-30,106,1.2],[0,111,.9]])rk(x,t,s);
for(let i=0;i<40;i++)GN(rnd()<.5?'grass0':'thistle',-34+rnd()*90,-76+rnd()*150,rnd()*6,.7+rnd()*.6);
for(const t of[44,33,22,11,2,-8,-19,-27,-37,-57,65])ammoBox(WP1(t)+.85,t);ammoBox(-8,87.8);ammoBox(0,89.6);ammoBox(-24,84.6);
// ===== מעבר לתעלה: רציפי פורט תאופיק, העיר, מסגד, ורכס עתאקה =====
{const QX=-221,k0=mt([.62,.52,.39],.05,0,1,20),qk=mt([.55,.52,.47],.15,0,1,6);boxTo(wo,QX-14,.9,0,14,1.0,230,qk,.02);for(let i=0;i<56;i++){const t=-226+i*8.2;boxTo(wo,QX+.12,.55,-t,.2,.9,.35,tint(qk,.6),0);if(i%3==0)at1('boll',QX-1.2,t,1.9,0,1.4)}
 for(let i=0;i<96;i++){const t=-300+i*6.6+rnd()*3,d=rnd(),x=QX-16-d*66,w=5+rnd()*8,h=(2+floor(rnd()*(4.4-d*1.4)))*3.3,k=tint(pick0([PLA,PLD,mt([.62,.47,.37],.08,0,1,2)]),.62+rnd()*.35);boxTo(wo,x,h/2+1.2,-t,5,h/2,w/2,k,.05);for(let f=0;f<h/3.3;f++)for(let q=0;q<floor(w/2.4);q++)if(rnd()<.85)boxTo(wo,x+5.01,f*3.3+2.9,-(t-w/2+1.2+q*2.4),.02,.75,.5,HOLE,0);if(rnd()<.35)boxTo(wo,x,h+2.2,-t,1.4,1,1.4,k,.05)}
 at1('mina',QX-22,34,1.2,0,1.9);at1('mush',QX-28,42,3,0,2.4);for(const[t,r]of[[-64,PI/2],[-92,PI/2],[74,PI/2],[128,PI/2]])at1('crane',QX-6,t,1.8,r,1.5);for(const t of[60,-34,100,10])at1('ware',QX-14,t,1.6,PI/2,1.4);for(let i=0;i<20;i++)at1('palm',QX-8-rnd()*3,-140+rnd()*290,1.7,rnd()*6,1.1+rnd()*.5);
 const n=70,R4=[];for(let j=0;j<4;j++)R4.push(Array.from({length:n+1},(_,i)=>{const a=-3.5+i/n*3.0,r=[540,600,680,780][j],h=[0,.45,1,.7][j]*(84+noise(i*.2,3)*130*(.55+.45*sin(i*.12+1)))*sm(0,14,i)*sm(n,n-14,i);return[sin(a)*r,h-4,-cos(a)*r]}));grid(wo,R4,p=>mt(lerp([.52,.40,.31],[.62,.50,.42],noise(p[0]*.02,p[1]*.05)),.04,0,1,1),1);
 const ks=mt([.70,.60,.45],.05,0,1,20),E2=[];for(let j=0;j<3;j++)E2.push(Array.from({length:41},(_,i)=>{const t=-360+i*22;return[[330,360,430][j],[-.4,3+noise(i*.5,2)*5,9+noise(i*.3,7)*24][j],-t]}));grid(wo,E2,ks,1);grid(wo,E2.slice().reverse(),ks,1)}
