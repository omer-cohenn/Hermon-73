// עשן מעל העיר, הבזקים רחוקים ומטוסים
const FSM=[[-150,-120,2.2],[170,60,2.6],[60,260,1.8],[-190,180,2.4],[120,-190,1.6]];
function farFx(o){if(inside(P))return;const nt=ENVN=='night',K=ENV.lm,f=fwd();for(const[x,t,s]of FSM){const p=[x,0,-t];if((p[0]-o[0])*f[0]+(p[2]-o[2])*f[2]<0)continue;bill([p[0],3*s,p[2]],7*s,1,[1,.42,.12],(nt?.9:.5)*(.8+.2*sin(time*7+x)));for(let i=0;i<11;i++){const u=(i+(time*.03+x)%1)/11;bill([p[0]+u*u*46*s,u*62*s,p[2]+u*u*12],(5+u*20)*s,0,nt?[.05+u*.05,.05+u*.06,.07+u*.08]:[mix(.10,.42,u)*K,mix(.095,.40,u)*K,mix(.09,.37,u)*K],.70*(1-u)*sm(0,.06,u))}}
 for(let i=0;i<4;i++){const k=floor(time*.8+i*.43),u=(time*.8+i*.43)%1,a=hs(k,i)*6.28,d=230+hs(i,k)*120,p=[o[0]+sin(a)*d,5,o[2]-cos(a)*d];if(u<.12&&(p[0]-o[0])*f[0]+(p[2]-o[2])*f[2]>0)bill(p,nt?46:20,1,[1,.72,.38],(1-u/.12)*(nt?.9:.5))}
 if(nt)for(const[x,t]of[[70,236],[-46,240]]){const a=sin(time*.05+x)*.12;streak([x,1,-t],[x+sin(a)*60,150,-t+20],5,[.45,.52,.62],.16)}}
