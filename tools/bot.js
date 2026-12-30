(seed)=>{const p=proto,dt=1/30,out={deaths:0,dz:{},tt:{},min:{}};let i=0,z0=0,t0=0,pd=0,lx=0,lz=0,ds=0,dd=1,burst=0,rx=.16+Math.random()*.10,err=.030+Math.random()*.03,seen=0,cov=0;p.P.bot=1;p.reset(0);p.P.bot=1;const inp=p.inp;
for(;i<30*1500&&!p.s.over;i++){const P=p.P,o=p.eye(),z=p.s.zone,S=p.STEPS[z];if(z!=z0){out.tt[z0]=Math.round((i-t0)/30);t0=i;z0=z}
 let b=null,bd=1e9,be=null;for(const e of p.E)if(!e.dead&&e.vis&&e.zn<=z){const v=[e.x-o[0],e.y+e.vis*(e.up?1:.62)-o[1],e.z-o[2]],l=Math.hypot(...v);if(l<(P.mg?170:62)&&l<bd){b=v;bd=l;be=e}}
 const st=p.st;let quiet=S.quiet&&be&&be.ty=='s'&&bd>16;if(quiet){b=null}seen=b?seen+dt:0;const can=b&&seen>rx;
 if(can&&!P.carry){P.yaw=Math.atan2(-b[0],-b[2])+(Math.random()-.5)*err*1.6;P.pitch=Math.asin(b[1]/bd)+(Math.random()-.5)*err}
 inp.aim=!!can;inp.fire=!!can&&!P.carry&&(P.mg?i%60<40:i%42<(bd<14?20:9));inp.crouch=!!S.quiet&&bd>8||P.hp<45&&!!b;
 if(can&&P.nade>0&&bd>11&&bd<24&&P.still>2.2&&Math.random()<.012){P.pitch+=.16;p.nade()}
 let w=p.WP[0],g=w?[w[0],w[1]]:p.wayGoal().slice(0,2).map((v,k)=>k?-v:v);while(p.WP.length>1&&Math.hypot(p.WP[0][0]-P.x,p.WP[0][1]-P.z)<.8){p.WP.shift();g=p.WP[0]}
 let mv=1;if(S.mg&&!P.mg&&Math.hypot(S.at[0]-P.x,S.at[1]+P.z)<1.4){const m=p.MGR.find(m=>Math.hypot(m.x-P.x,m.t+P.z)<1.6);if(m)p.mount(m)}if(P.mg||S.k=='cover'&&Math.hypot(S.at[0]-P.x,S.at[1]+P.z)<1)mv=0;if(S.k=='hold'){const c=S.at,k=(i/30/9|0)%3;g=[c[0]+[0,2.4,-2.4][k],-c[1]+[0,1.5,1.5][k]];if(Math.hypot(g[0]-P.x,g[1]-P.z)<1)mv=0}
 if(st.fuse>0)g=[P.x+(z==10?2:-1),P.z+6];
 if(P.hp<38&&b){g=[P.x-b[0]/bd*3,P.z-b[2]/bd*3]}else if(b&&bd<34&&i%170<112&&S.k!='cover'&&!P.carry)mv=0;if((S.k=='act'||S.k=='north'||S.k=='breach'||S.k=='plant'&&!(st.fuse>0)||S.k=='flag')&&Math.hypot(P.x-S.at[0],P.z+S.at[1])<1.2)mv=0;
 const dx=g[0]-P.x,dz2=g[1]-P.z,l=Math.hypot(dx,dz2),gy=Math.atan2(-dx,-dz2);if((!b||P.carry)&&mv&&l>.3){let q=gy-P.yaw;while(q>Math.PI)q-=6.283;while(q<-Math.PI)q+=6.283;P.yaw+=q*.3;P.pitch*=.9}
 if(i%24==0){if(mv&&l>.6&&Math.hypot(P.x-lx,P.z-lz)<.45){ds=14;dd=-dd}lx=P.x;lz=P.z}
 const a=gy-P.yaw;inp.my=mv&&l>.2?Math.cos(a)*.8:0;inp.mx=mv&&l>.2?-Math.sin(a)*.8:0;if(ds>0){ds--;inp.mx=dd;inp.my=.2}
 p.step(dt);out.min[z]=Math.round(Math.min(out.min[z]??100,P.hp));if(P.dead&&!pd){out.deaths++;out.dz[z]=(out.dz[z]||0)+1}pd=P.dead;if(i-t0>30*240)break}
 const P=p.P;return JSON.stringify({ok:p.s.over,sec:Math.round(i/30),zone:p.s.zone,kills:p.s.kills,...out,pos:[+P.x.toFixed(1),+(-P.z).toFixed(1)],left:p.s.over?[]:p.E.filter(e=>!e.dead&&e.zn==p.s.zone).map(e=>[e.ty,+e.x.toFixed(1),+(-e.z).toFixed(1),e.mode])})}
