// ========== כף יד אנטומית: משטח עור אחד רציף ==========
// שדה מרחק של עצמות (קפסולות מתחדדות) שמתמזגות ברכות, ורשת שנמתחת עליו. אצבעות נפרדות זו מזו אבל מחוברות בקרום אל כף היד.
const HANDC={};
function handGeo(kind,h){const key=kind+'_'+h;if(HANDC[key])return HANDC[key];
 const rad=Math.PI/180,FS=[[-.0310,-.0425,.96,.0100],[-.0102,-.0450,1.05,.0102],[.0106,-.0440,.99,.0097],[.0300,-.0405,.81,.0086]],
 AG=kind==2?[[3,13,20],[2,10,17],[5,15,22],[9,20,27]]:[[38,97,137],[36,95,136],[37,96,138],[40,100,142]];
 const caps=[],fing=[],nails=[],J=[],add=(L,a,b,ra,rb)=>L.push([...a,b[0]-a[0],b[1]-a[1],b[2]-a[2],ra,rb,1/((b[0]-a[0])**2+(b[1]-a[1])**2+(b[2]-a[2])**2+1e-12)]);
 FS.forEach(([z,y,l,r],i)=>{let p=[.008,y,z];const A=(kind==1&&i==0?[9,34,86]:AG[i]).map(v=>v*rad),LN=[.0420,.0260,.0205].map((v,q)=>v*l*(kind==1&&i==0?[.98,.95,.9][q]:1)),zs=kind==2?(i-1.4)*.10:-(z)*.10,L=[],P=[p];
  A.forEach((a,q)=>{p=[p[0]+cos(a)*LN[q],p[1]+sin(a)*LN[q],p[2]+zs*LN[q]*(kind==2?1:.6)];P.push(p)});
  // עצם קרובה, אמצעית וקצה. המפרק מעט רחב מהעצם שסביבו
  add(L,P[0],P[1],r*1.10,r*.97);add(L,P[1],P[2],r*.98,r*.86);add(L,P[2],P[3],r*.87,r*.74);
  const m01=lerp(P[0],P[1],.5),out=q=>[sin(A[q]),-cos(A[q]),0];
  add(L,P[1].map((v,k)=>v+out(0)[k]*r*.10),P[1].map((v,k)=>v+out(1)[k]*r*.10),r*.95,r*.95);
  // כרית בשרנית בצד הפנימי של כל פרק
  add(L,lerp(P[0],P[1],.30).map((v,k)=>v-out(0)[k]*r*.22),lerp(P[0],P[1],.66).map((v,k)=>v-out(0)[k]*r*.22),r*.92,r*.88);
  add(L,lerp(P[2],P[3],.45).map((v,k)=>v-out(2)[k]*r*.12),lerp(P[2],P[3],.95).map((v,k)=>v-out(2)[k]*r*.08),r*.80,r*.70);
  fing.push(L);J.push({P,A,r});const c=lerp(P[2],P[3],.86).map((v,k)=>v+out(2)[k]*r*.665);nails.push([c,A[2],r])});
 // אגודל
 const TH=kind==2?[[-.060,-.050,.014],[-.044,-.031,-.019],[-.0305,-.0035,-.0335],[-.0055,.0040,-.0400]]:[[-.060,-.050,.014],[-.0475,-.0255,-.0170],[-.0440,.0060,-.0265],[-.0240,.0245,-.0295]],TL=[];
 add(TL,TH[0],TH[1],.0150,.0118);add(TL,TH[1],TH[2],.0116,.0104);add(TL,TH[2],TH[3],.0106,.0086);add(TL,TH[2],TH[2].map((v,k)=>v+[-.0008,0,-.0002][k]),.0109,.0109);add(TL,lerp(TH[2],TH[3],.4),TH[3],.0100,.0084);
 // כף היד: עצמות המסרק, כרית האגודל, כרית הזרת ושורש היד השטוח
 const W1=[-.074,-.0565,.0352],pp=[.47,0,.88],wp=u=>W1.map((v,k)=>v+pp[k]*u),W2=[-.128,-.0655,.0650],wq=u=>W2.map((v,k)=>v+pp[k]*u);
 FS.forEach(([z,y,l,r],i)=>add(caps,lerp(wp(-.0110),wp(.0110),i/3).map((v,k)=>v+(k==1?.001:0)),[.004,y+.0008,z],.0128,r*1.16));
 for(const u of[-.0085,0,.0085])add(caps,wp(u),lerp(wp(u*.8),wq(u*.6),.10),.0172,.0160);
 add(caps,[-.064,-.0475,.020],[-.034,-.0375,-.010],.0150,.0125);add(caps,[-.066,-.0480,.040],[-.010,-.0375,.0285],.0135,.0110);add(caps,[-.030,-.0430,.004],[-.006,-.0405,.004],.0120,.0110);
 // גידים ופרקי אגרוף
 const ten=[];FS.forEach(([z,y,l,r],i)=>{add(ten,[.006,y-r*.98,z],[-.030,-.0590-(i==1?.001:0),z*.66+.013],.0017,.0011);add(ten,[-.030,-.0590,z*.66+.013],[-.066,-.0700,z*.32+.0300],.0013,.0006)});
 const ven=[];const vn=[[-.012,-.0585,.020],[-.028,-.0628,.0105],[-.046,-.0672,.0245],[-.070,-.0712,.0330]];for(let i=0;i<3;i++)add(ven,vn[i],vn[i+1],.0010,.0011);
 const cd=(c,x,y,z)=>{const a=x-c[0],b=y-c[1],e=z-c[2];let t=(a*c[3]+b*c[4]+e*c[5])*c[8];t=t<0?0:t>1?1:t;const u=a-c[3]*t,v=b-c[4]*t,w=e-c[5]*t;return Math.sqrt(u*u+v*v+w*w)-c[6]-(c[7]-c[6])*t},
 smn=(a,b,k)=>{const q=k-abs(a-b);return q>0?min(a,b)-q*q*.25/k:min(a,b)},un=(L,x,y,z,k)=>{let d=1e9;for(const c of L)d=smn(d,cd(c,x,y,z),k);return d};
 const palm=(x,y,z)=>{let d=un(caps,x,y,z,.0085);d=smn(d,un(ten,x,y,z,.002),.0042);return smn(d,un(ven,x,y,z,.002),.0036)};
 const F=(x,y,z)=>{const p=palm(x,y,z);let d=p;for(const L of fing)d=min(d,smn(p,un(L,x,y,z,.0030),.0075));return min(d,smn(p,un(TL,x,y,z,.0040),.0110))};
 // דגימה בבלוקים: מדלגים על אזורים רחוקים מהמשטח
 const lo=[-.137,-.092,-.060],hi=[.106,.046,.088],N=[0,1,2].map(i=>ceil((hi[i]-lo[i])/h)+1),D=new Float32Array(N[0]*N[1]*N[2]).fill(1),ix=(i,j,k)=>(k*N[1]+j)*N[0]+i,B=5,br=h*B*.9;
 for(let k=0;k<N[2];k+=B)for(let j=0;j<N[1];j+=B)for(let i=0;i<N[0];i+=B){const c=F(lo[0]+(i+B/2)*h,lo[1]+(j+B/2)*h,lo[2]+(k+B/2)*h),far=abs(c)>br+.004;for(let r=k;r<min(N[2],k+B);r++)for(let q=j;q<min(N[1],j+B);q++)for(let p=i;p<min(N[0],i+B);p++)D[ix(p,q,r)]=far?c:F(lo[0]+p*h,lo[1]+q*h,lo[2]+r*h)}
 // surface nets
 const id=new Int32Array(D.length).fill(-1),P=[],Nn=[],I=[],cr=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],v=new Float32Array(8);
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<N[0]-1;i++){let m=0;for(let c=0;c<8;c++){v[c]=D[ix(i+(c&1),j+(c>>1&1),k+(c>>2))];if(v[c]<0)m|=1<<c}if(m==0||m==255)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of cr){if((v[a]<0)==(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
  let p=[lo[0]+(i+x/n)*h,lo[1]+(j+y/n)*h,lo[2]+(k+z/n)*h];const e=.0006;let g=[0,1,0];for(let r=0;r<2;r++){const d=F(...p);g=nrm([F(p[0]+e,p[1],p[2])-F(p[0]-e,p[1],p[2]),F(p[0],p[1]+e,p[2])-F(p[0],p[1]-e,p[2]),F(p[0],p[1],p[2]+e)-F(p[0],p[1],p[2]-e)]);if(abs(d)<h)p=p.map((q,c)=>q-g[c]*d*.9)}id[ix(i,j,k)]=P.length;P.push(p);Nn.push(g)}
 const qd=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let k=1;k<N[2]-1;k++)for(let j=1;j<N[1]-1;j++)for(let i=1;i<N[0]-1;i++){const s=D[ix(i,j,k)]<0;if(s!=D[ix(i+1,j,k)]<0)qd(id[ix(i,j-1,k-1)],id[ix(i,j,k-1)],id[ix(i,j,k)],id[ix(i,j-1,k)],s);if(s!=D[ix(i,j+1,k)]<0)qd(id[ix(i-1,j,k-1)],id[ix(i-1,j,k)],id[ix(i,j,k)],id[ix(i,j,k-1)],s);if(s!=D[ix(i,j,k+1)]<0)qd(id[ix(i-1,j-1,k)],id[ix(i,j-1,k)],id[ix(i,j,k)],id[ix(i-1,j,k)],s)}
 // גוון: אודם בפרקים ובקצות האצבעות, קמטי עור מעל המפרקים וקפלים מבפנים
 const C=P.map((p,q)=>{const n=Nn[q];let k=1,red=0;J.forEach(({P:Q,A,r},f)=>{if(abs(p[2]-mix(Q[0][2],Q[3][2],.5))>r*1.7)return;for(let u=0;u<3;u++){const a=u==0?A[0]:(A[u-1]+A[u])/2,dx=p[0]-Q[u][0],dy=p[1]-Q[u][1],L=hypot(dx,dy,p[2]-Q[u][2]);if(L>r*2.1)continue;const al=dx*cos(a)+dy*sin(a),dor=n[0]*sin(a)-n[1]*cos(a);if(dor>.25){red=max(red,.55*Math.exp(-((L/r-.9)**2)*2)*dor);if(u)k-=(.10*Math.exp(-((al/.0007)**2))+.08*Math.exp(-(((al-.0021)/.0006)**2))+.08*Math.exp(-(((al+.0021)/.0006)**2)))*dor}else if(dor<-.2)k-=.20*Math.exp(-((al/.0009)**2))}const T2=hypot(p[0]-Q[3][0],p[1]-Q[3][1],p[2]-Q[3][2]);if(T2<r*1.5)red=max(red,.45*(1-T2/(r*1.5)))});k*=.95+noise(p[0]*170+3,p[2]*170+p[1]*90)*.11;return[k,red]});
 {const d=nrm(sub(TH[3],TH[2])),o1=kind==2?nrm([-.12,.62,-.78]):nrm([-.35,.30,-.88]),t=d[0]*o1[0]+d[1]*o1[1]+d[2]*o1[2],o2=nrm(o1.map((v,i)=>v-d[i]*t));nails.push([lerp(TH[2],TH[3],.90).map((v,i)=>v+o2[i]*.0066),null,.0112,d,o2])}
 return HANDC[key]={P,N:Nn,I,C,nails}}
function handSkin(o,F,kind){const h=LQ?.0058:LITE?.0034:.0020,G=handGeo(kind,h),b=o.p.length/3,NL=mt([F[0]*1.02,F[1]*1.0,F[2]*.98],.55,0,.1,9);
 for(let i=0;i<G.P.length;i++){const[k,r]=G.C[i],c=[F[0]*k*(1+r*.05),F[1]*k*(1-r*.17),F[2]*k*(1-r*.16)];c.m=F.m;c.l=F.l;vtx(o,G.P[i],G.N[i],c)}for(const v of G.I)o.i.push(b+v);
 for(const[c,a,r,d,u]of G.nails){const s=X4;let M;if(a!=null){const x=cos(a),y=sin(a);M=new Float32Array([x,y,0,0,-y,x,0,0,0,0,1,0,...c,1])}else{const z=cross(d,u);M=new Float32Array([...d,0,...u,0,...z,0,...c,1])}X4=s?mul(s,M):M;const n=LQ?5:9,W=r*.60,L=r*.66,g=a!=null?-1:1;grid(o,Array.from({length:n},(_,i)=>{const u=i/(n-1)*2-1;return Array.from({length:n},(_,j)=>{const v=j/(n-1)*2-1,rd=u<0?sqrt(max(0,1-u*u*.55)):1-.10*u*u;return[u*L,g*(.0011-v*v*rd*rd*r*.23-(abs(u)>.96?.0007:0)),v*W*rd]})}),(p,i)=>i>=n-(LQ?1:2)?mt([.78,.72,.64],.5,0,.1,9):i==0?tint(NL,.84):NL,1);X4=s}}
