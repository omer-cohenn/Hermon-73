// עשן ואש מעבר לתעלה, הבזקים ומטוסים
const FSM=[[-262,30,3.4],[-280,-90,2.8],[-250,130,2.4],[60,330,2.4],[-290,-210,3.4]];
function farFx(o){if(inside(P)||CIN&&CIN.l===PRO&&CIN.i<2)return;const nt=ENVN=='night',K=ENV.lm,f=fwd();for(const[x,t,s]of FSM){if((x-o[0])*f[0]+(-t-o[2])*f[2]<0)continue;bill([x,4*s,-t],7*s,1,[1,.42,.12],(nt?.9:.5)*(.8+.2*sin(time*7+x)));for(let i=0;i<11;i++){const u=(i+(time*.03+x)%1)/11;bill([x+u*u*40*s,u*66*s,-t+u*u*12],(5+u*19)*s,0,nt?[.05+u*.05,.05+u*.06,.07+u*.08]:[mix(.10,.42,u)*K,mix(.095,.40,u)*K,mix(.09,.37,u)*K],.70*(1-u)*sm(0,.06,u))}}
 if(zone<11)for(let i=0;i<4;i++){const k=floor(time*.8+i*.43),u=(time*.8+i*.43)%1,x=-226-hs(k,i)*60,t=-190+hs(i,k)*380;if(u<.12&&(x-o[0])*f[0]+(-t-o[2])*f[2]>0)bill([x,5,-t],nt?40:18,1,[1,.72,.38],(1-u/.12)*(nt?.9:.5))}}
