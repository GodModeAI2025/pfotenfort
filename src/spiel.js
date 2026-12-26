import crates from './kisten.json';
import * as T from 'three';
import {net,PI,TAU,sin,cos,min,max,sqrt,abs,hypot,floor,atan2,clamp,smooth,mix,damp,vec,scene,camera,random,state,axes,pad,pointer,held,tap,run,stats,setText,load,store,sound,ambience,impact,moment,finish,view,project,flash} from './engine.js';
import {group,mesh,mat,unlit,box,rod,disc,torus,orb,loft,bake,grid,shade,paint,instances,glow,clouds,motes,world,label,sprite} from './art.js';
import {palms} from './shore.js';
import {pet,teams,paint as dye,blaster,paw} from './haustiere.js';
import {comicMaterials,linework} from './papier.js';
const scenery=group(),banners=[],actors=[],balls=[],bursts=[],covers=[],score=[0,0],seed=random(21);
const forts=[[0,11,1],[-6,-11,-1]];
const wood=mat(0xac5d30),cedar=mat(0xe88739),rope=mat(0xffda73),steel=mat(0x28253e),cream=mat(0xfff6d5);
const canopy=group(camera),pigment=['#a041fb','#ffa224'],planks=[wood,cedar,mat(0xe99d5a)];
const player=()=>actors[net.guest?1:0];
const human=a=>a.id===0||net.active&&a.id===1;
let remote,lastCommand,lastSeen;
let yaw,pitch,tagged,myHits,gameRandom,motion,landing,jumped,closest;

function emblem(team){
  return paint(384,256,(c,w,h)=>{
    c.fillStyle=team?'#e4273b':'#096af7';c.fillRect(0,0,w,h);
    c.fillStyle='#fffcde';c.translate(w/2,h/2);c.rotate(-.29);
    const dot=(x,y,r,d=r)=>{c.beginPath();c.ellipse(x,y,r,d,0,0,TAU);c.fill()};
    if(team){
      c.fillRect(-102,-19,204,38);
      for(const s of [-1,1])for(const a of [-1,1])dot(90*s,21*a,25);
    }else{
      dot(0,28,58,43);
      for(let j=0;j<4;j++)dot((j-1.5)*45,-64+24*abs(j-1.5),19,26);
    }
    c.fillStyle='#ffffff16';for(let i=-16;i<16;i++)c.fillRect(-273,i*15,549,3);
  },false);
}
function banner(x,y,z,team){
  rod(scenery,wood,vec(x,y,z),vec(x,y+5.88,z),.094);orb(scenery,rope,.159,.152,.153,x,y+5.9,z);
  const flag=grid(15,4,(u,v)=>[u*3.1,v*1.93,0]);
  const m=unlit(0xffffff,{map:emblem(team),side:T.DoubleSide});
  const obj=mesh(scene,flag,m,x,y+3.8,z);banners.push(obj);
}
function fort(x,z,s){
  for(const a of [-1,1])for(const b of [-1,1]){
    const px=x+a*2.39,pz=z+b*2.38;
    disc(scenery,wood,.253,4.87,px,2.4,pz,10);
    for(let i=0;i<3;i++)disc(scenery,rope,.271,.071,px,4.35+i*.09,pz,10);
  }
  for(let i=0;i<13;i++)box(scenery,planks[i%3],.411,.24,5.5,x+(i-6)*.423,3.48,z);
  for(let i=0;i<3;i++)box(scenery,wood,5.4,.155,.132,x,3.78+i*.418,z+2.42*s);
  for(const a of [-1,1])rod(scenery,cedar,vec(x-2.36,1,z+a*2.35),vec(x+2.31,3.47,z+a*2.35),.119,8);
  const rise=3.6/18,step=.427;
  for(let i=0;i<18;i++){
    const o=box(scenery,planks[i%3],step+.061,.18,2.43,x+s*(2.75+(i+.5)*step),3.49-(i+.5)*rise,z);
    o.rotation.z=-s*atan2(rise,step);
  }
  banner(x-2.38*s,4.48,z+2.41*s,s<0?1:0);
}
function crate(x,z,n){
  const g=group(scenery,x,0,z);
  for(let i=0;i<n;i++){
    const h=.708+i*1.409;
    box(g,cedar,1.43,1.41,1.43,0,h,0);
    for(const s of [-1,1])for(const side of [0,PI/2]){
      const f=group(g,0,h,0);f.rotation.y=side;
      box(f,wood,1.48,.142,.077,0,.62,.728*s);
      box(f,wood,1.48,.142,.077,0,-.62,.728*s);
      for(const h of [-.248,.248])box(f,wood,1.4,.026,.031,0,h,s*.709);
      box(f,wood,.164,1.78,.061,0,0,s*.735).rotation.z=s*.792;
      for(const u of [-1,1])for(const v of [-1,1])orb(f,steel,.037,.039,.037,u*.55,v*.61,s*.764,7);
    }
  }
  covers.push({x,z,h:n*1.409});
}
function beach(){
  world({top:'#0397e6',horizon:'#fff1ab',ground:'#f59c77',light:'#fffbe3',ambient:'#cce2ff',sun:[-42,55,18],power:3.16,hemi:1.28,reflect:0,
    density:.0097,fog:'#8cdfff',shadow:29,map:1024,far:420});
  const sand=paint(512,512,(c,w,h)=>{
    c.fillStyle='#ffca6c';c.fillRect(0,0,w,h);
    for(let i=0;i<14;i++){
      c.fillStyle=i%2?'#ffdc87':'#fbbc5e';
      c.beginPath();c.ellipse(86+166*(i%3),54+101*floor(i/3),53+20*cos(i),7+3*sin(i),-.19,0,TAU);c.fill();
    }
    for(let i=0;i<900;i++){
      c.fillStyle=i%2?'#fff5b0':'#eaa24c';
      c.beginPath();c.ellipse(seed(0,512),seed(0,512),seed(1,6),seed(.5,2.5),-.11,0,TAU);c.fill();
    }
  });
  sand.repeat.set(6,5);
  disc(scenery,mat(0xfff5df,{map:sand}),25.8,2,0,-1,0,46,24.72);
  disc(scenery,unlit(0x27c6d6),245,.1,0,-.47,0,66);
  for(let i=0;i<4;i++)torus(scenery,unlit(i%2?0x78edeb:0xf9fcdf),24.98+i*.514,.23-i*.023,0,-.4,0,76).rotation.x=PI/2;
  for(let i=0;i<162;i++){
    const a=2.39*i,r=27+((i*3.71)%31);
    orb(scenery,unlit(i%2?0x72edef:0xf5fff2),1.81+1.12*cos(i),.053,.17,r*sin(a),-.413,r*cos(a),8).rotation.y=a;
  }
  for(let j=0;j<8;j++){
    const theta=j*.785;
    clouds(scene,82*sin(theta),seed(13,19),82*cos(theta),seed(34,69),seed(15,23),j+4,'#67badc','#fffefa');
  }
  for(const f of forts)fort(...f);
  for(const [x,z,n] of crates)crate(x,z,n);
  const outer=Array.from({length:19},(_,i)=>{
    const a=TAU*i/19;
    return [sin(a)*21.6,0,cos(a)*21.6,seed(.69,1.21),seed(0,TAU)];
  });
  palms(scene,outer,92);banner(10.21,.04,-6.42,1);banner(-10.2,.04,7.77,0);
  const light=group(scenery,13,0,-17.3);
  for(let i=0;i<5;i++)disc(light,i%2?teams[1]:cream,2.28-i*.21,2.91,0,1.44+2.9*i,0,16,2.075-i*.21);
  disc(light,steel,1.95,.43,0,14.61,0,16);
  disc(light,unlit(0xffda43),1.04,2.13,0,15.92,0,12);
  for(let i=0;i<9;i++)disc(light,steel,.067,2.3,sin(i*TAU/9)*1.12,15.78,cos(i*TAU/9)*1.12,6);
  disc(light,teams[1],1.53,1.75,0,17.81,0,16,.041);
  bake(scenery);
}
function setup(){
  stats(['cats','Katzen'],['dogs','Hunde'],['hits','Eigene']);
  beach();
  for(let id=0;id<12;id++)actors.push({id,team:+(id>=6),rig:pet(id),pos:vec(),vel:vec()});
  for(let i=0;i<60;i++){
    const o=orb(scene,dye[i%2],.163,.153,.177,0,0,0,9);
    balls.push({o,team:i%2,vel:vec()});
  }
  const gun=blaster(canopy,0,.278,-.376,-.564);
  gun.rotation.y=PI+.119;gun.scale.set(.777,.708,1.116);
  const fur=mat(0xfaa03d);
  for(const s of [-1,1]){
    const px=s<0?.063:.458,pz=s<0?-.911:-.63,py=s<0?-.378:-.322;
    const hand=paw(canopy,fur,px,py,pz);hand.rotation.set(.504,-s*.13,s*1.03);
    rod(canopy,fur,vec(.229+s*.51,-.85,-.35),vec(px,py,pz),.094,11,.112);
    const end=vec(px,py,pz),from=vec(.229+s*.51,-.85,-.35);
    rod(canopy,teams[0],end.clone().lerp(from,.212),end.clone().lerp(from,.37),.117,12);
    rod(canopy,rope,end.clone().lerp(from,.239),end.clone().lerp(from,.272),.119,12);
    for(let k=0;k<3;k++)orb(canopy,cream,.041,.048,.045,px-.055*s,py+k*.048,pz+.083,9);
  }
  comicMaterials();
}
function reset(){
  score.fill(0);bursts.length=0;gameRandom=random(192);
  remote=[0,0,0,-.3,0,0];lastCommand='';lastSeen=-100;
  yaw=tagged=myHits=motion=landing=jumped=0;closest=null;pitch=-.46;
  for(const a of actors){
    const s=a.team?-1:1;
    const pts=[[0,11.38],[-9,9],[-4,5],[9,9],[6,7],[-13,3],[0,2.72],[6,-4.5],[1,-9],[-7,-6],[11,-6],[-11,-7.2]];
    const [x,z]=pts[a.id];
    if(net.active&&a.id===1)a.pos.set(1.47,3.6,11.38);else a.pos.set(x,a.id===0?3.6:0,z);
    a.vel.set(0,0,0);a.hits=0;a.paintedBy=-1;
    a.yaw=a.team?0:PI;a.aim=a.out=a.kick=a.moving=a.step=0;a.ground=true;
    a.reload=human(a)?0:.93+.17*(a.id%4);a.hop=a.id===6?.21:gameRandom(1.43,4.39);
  }
  for(const b of balls){b.life=0;b.o.visible=false}
}
function surface(x,z,y){
  let base=0;
  for(const [fx,fz,s] of forts){
    const side=s*(x-fx),range=abs(z-fz);
    if(range<=2.729&&abs(side)<2.78&&y>=3.44)base=3.6;
    if(range<1.241&&side>=2.69&&side<10.46){
      const slope=clamp(1-(side-2.75)/7.686)*3.6;if(y>slope-.21)base=slope;
    }
  }
  for(const c of covers)if(abs(c.x-x)<.99&&abs(c.z-z)<.99&&y>c.h-.21)base=c.h;
  return base;
}
function step(a,dt){
  const p=a.pos,v=a.vel,old=p.y;
  p.addScaledVector(v,dt);v.y-=18.72*dt;
  for(const c of covers){
    const dx=p.x-c.x,dz=p.z-c.z;
    if(abs(dx)>.992||abs(dz)>.992||p.y>=c.h-.14)continue;
    if(abs(dx)>abs(dz))p.x=c.x+Math.sign(dx)*.995;
    else p.z=c.z+Math.sign(dz)*.995;
  }
  const dist=hypot(p.x,p.z);if(dist>19.73){p.x*=19.73/dist;p.z*=19.73/dist}
  const ground=surface(p.x,p.z,old);
  if(p.y<=ground){
    if(a.id===0&&!a.ground&&v.y<-4.1){landing=.16;sound(438,87,.155,.22);impact(.134)}
    p.y=ground;v.y=0;a.ground=true;
  }else a.ground=false;
  a.moving=min(1,hypot(v.x,v.z)*.23);a.step+=dt*a.moving*13.9;
}

function distance(a,b){return a.pos.distanceTo(b.pos)}
function shoot(a,target,dir){
  const b=balls.find(b=>b.life<=0&&b.team===a.team);
  if(!b)return;
  const speed=human(a)?32.8:17.44;
  const start=a.pos.clone();start.y+=human(a)?1.451:1.04;
  const hit=target?.pos.clone();
  if(hit){
    const t=distance(a,target)/speed;
    hit.y+=1.17;
    if(human(a)){
      hit.addScaledVector(target.vel,t*.81);
      if(!target.ground)hit.y-=9.36*t*t;
      hit.y=max(1.13,hit.y);
    }else{
      hit.x+=gameRandom(-.59,.59);hit.y+=gameRandom(-.44,.44);hit.z+=gameRandom(-.52,.52);
    }
    dir=hit.sub(start).normalize();
  }
  b.life=1.48;b.o.visible=true;b.o.position.copy(start).addScaledVector(dir,.63);
  b.vel.copy(dir).multiplyScalar(speed);b.owner=a;
  b.leap=a.id===0&&jumped&&!a.ground&&a.pos.z<8.27;
  a.kick=1;a.reload=human(a)?.34:gameRandom(1.18,2.4);
  if(a.id===0||distance(a,player())<7.11)sound(686,125,.113,a.id===0?.267:.062,'triangle');
}
function hit(b,a){
  const n=b.team;
  a.out=2.24;score[n]++;b.owner.hits++;a.paintedBy=b.owner.id;
  if(b.owner.id===0){
    myHits++;tagged=.24;
    if(b.leap&&!player().ground&&!a.ground)moment('turmsprung',1);
  }
  const pos=a.pos.clone();pos.y+=1.42;
  bursts.push({who:a.id,pos,team:n,age:0,mine:b.owner.id===0});
  if(!a.id)impact(.36,.044);
  if(!a.id||!b.owner.id||distance(player(),a)<8){
    sound(1254,302,.247,.257);sound(326,751,.18,.22,'square');
  }
  if(score[n]===30)finish(n===0,n===0?'Pfoten vorn!':'Schnauzen vorn!',score[0]+' zu '+score[1]+'   ·   Deine Treffer '+myHits,'Die Farbe lässt sich abschütteln. Alle zwölf sind bereit für die nächste Runde.');
}
function fly(dt){
  for(const b of balls){
    if(b.life<=0)continue;
    const p=b.o.position;b.life-=dt;p.addScaledVector(b.vel,dt);
    if(p.y<.064||p.y<surface(p.x,p.z,p.y+.13)||covers.some(c=>abs(c.x-p.x)<.8&&abs(c.z-p.z)<.8&&p.y<c.h+.13))b.life=0;
    if(b.life>0)for(const a of actors){
      if(a.team===b.team||a.out>0)continue;
      const dx=a.pos.x-p.x,dy=p.y-a.pos.y,dz=a.pos.z-p.z;
      if(dx*dx+dz*dz+(dy-clamp(dy,.36,1.59))**2<.369){
        hit(b,a);b.life=0;break;
      }
    }
    b.o.visible=b.life>0;
    if(state.phase!=='playing')return;
  }
}
function command(a,dt){
  const axis=axes(),go=axis.y,side=held('KeyD')-held('KeyA')||pad.x;
  yaw+=dt*2.35*(held('ArrowRight','KeyE')-held('ArrowLeft','KeyQ'));
  if(pointer.down){
    yaw+=pointer.dx*1.52;
    pitch=clamp(pitch+pointer.dy*.94,-1.08,.87);
  }else if(!held('KeyI','KeyK'))pitch=damp(pitch,a.pos.y>2?-.441:-.104,3.98,dt);
  pitch=clamp(pitch+(held('KeyI')-held('KeyK'))*dt*1.5,-1.08,.87);
  return [go,side,yaw,pitch,+tap('Space'),+(held('KeyJ','Enter')||tap('KeyJ','Enter'))];
}
function pilot(a,dt){
  const [go,side,yaw,pitch,jump,trigger]=a.id===0?command(a,dt):state.frame-lastSeen<24?remote:[0,0,remote[2],remote[3],0,0];
  if(a.id)remote[4]=0;
  a.yaw=PI-yaw;a.aim=pitch;
  const factor=7.6/max(1,hypot(side,go));
  a.vel.x=damp(a.vel.x,(go*sin(yaw)+side*cos(yaw))*factor,15,dt);
  a.vel.z=damp(a.vel.z,(-go*cos(yaw)+side*sin(yaw))*factor,15,dt);
  if(jump&&a.ground){
    if(!a.id)jumped=a.pos.y>=3.55&&a.pos.z>8.2;a.vel.y=8.91;a.ground=false;
    sound(252,782,.286,.19,'sine');
  }
  if(!a.id&&a.ground&&a.pos.y<3.41)jumped=false;
  const dir=vec(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch));
  const target=acquire(a,dir);
  if(!a.id)closest=target;
  if(a.reload<=0&&trigger)shoot(a,target,dir);
}
function acquire(a,dir){
  let limit=.864,closest=null;
  for(const other of actors){
    if(!other.team||other.out)continue;
    const target=other.pos.clone().sub(a.pos);target.y-=.26;
    const gap=target.length(),val=target.normalize().dot(dir)-.003*gap;
    if(val>limit&&gap<30){limit=val;closest=other}
  }
  return closest;
}
const ways=Object.fromEntries(Object.entries(WEGE).map(([k,row])=>[k,atob(row)]));
function detour(a,target){
  const p=a.pos,v=a.vel;
  if(!a.ground||p.y>.15||!covers.some(c=>abs(c.x-p.x-v.x*.29)<1.07&&abs(c.z-p.z-v.z*.29)<1.07))return;
  const row=ways[(Math.round(p.z)+20)*41+Math.round(p.x)+20];
  const code=row?.charCodeAt((Math.round(target.z/4)+5)*11+Math.round(target.x/4)+5);
  if(!code)return;
  const dir=(code-1)*TAU/254-PI;
  v.x=3.65*sin(dir);v.z=3.65*cos(dir);
}
function bot(a,t,dt){
  let enemy,near=1e3;
  for(const b of actors){
    if(a.team===b.team||b.out)continue;
    const dist=distance(a,b);
    if(dist<near){near=dist;enemy=b}
  }
  if(!enemy){a.vel.x=a.vel.z=0;return}
  const angle=atan2(enemy.pos.x-a.pos.x,enemy.pos.z-a.pos.z);
  a.yaw=angle;a.aim=atan2(enemy.pos.y-a.pos.y,max(1.1,near));
  const strafe=sin(a.id+t*1.76)*2.46,run=clamp((near-5.8)*1.23,-2.14,3.65);
  a.vel.x=sin(angle)*run+cos(angle)*strafe;
  a.vel.z=cos(angle)*run-sin(angle)*strafe;
  if(net.active&&near>6.8)detour(a,enemy.pos);
  if(a.ground&&(a.hop-=dt)<0){
    a.hop=gameRandom(2.23,5.69);a.vel.y=7.82;a.ground=false;
  }
  if(a.reload<=0&&near<21.22)shoot(a,enemy);
}
function tick(dt,t){
  for(const b of bursts)b.age+=dt;
  while(bursts.length&&bursts[0].age>.588)bursts.shift();
  tagged=max(0,tagged-dt);landing=max(0,landing-dt);
  for(const a of actors){
    a.kick=max(0,a.kick-6.56*dt);a.reload-=dt;
    if(a.out){
      a.out=max(0,a.out-dt);a.vel.x=a.vel.z=0;
      if(!a.out){a.reload=.23;if(!a.id)sound(377,824,.155,.16,'triangle')}
    }else if(human(a))pilot(a,dt);
    else bot(a,t,dt);
    step(a,dt);
  }
  fly(dt);
  const p=player();
  ambience(741+p.moving*732,.092+p.moving*.14);
  if(p.ground&&p.moving>.32&&(motion-=dt)<=0){sound(432,102,.094,.155);motion=.239}
}
function draw(dt,t){
  const p=player(),intro=state.phase==='intro',small=camera.aspect<1;
  for(const a of actors){
    const {animal,shadow,pose}=a.rig;
    animal.visible=a!==p;shadow.visible=animal.visible;if(!animal.visible)continue;
    animal.position.copy(a.pos);animal.rotation.y=a.yaw;pose(a,t);
    shadow.position.set(a.pos.x,surface(a.pos.x,a.pos.z,a.pos.y)+.015,a.pos.z);
  }
  for(const f of banners){
    const p=f.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i);p.setZ(i,.085*x*sin(3.13*x-t*5));
    }
    p.needsUpdate=true;
  }
  const shake=sin(43*t)*smooth(.92,.56,p.out)*smooth(0,.14,p.out);
  const eye=p.pos.clone();
  eye.y+=1.521+.064*p.moving*sin(p.step*2)-.45*smooth(0,.241,p.out)-landing;
  const at=eye.clone().add(vec(8*sin(yaw)*cos(pitch),8*sin(pitch),-8*cos(yaw)*cos(pitch)));
  if(intro||state.phase==='ending'){
    eye.set(-2.41,1.55,7.23);at.set(small?.31:-2.052,small?.06:1.41,2.6);
  }
  if(state.phase==='ending'){
    const winner=actors.find(a=>a.id&&a.team===+(score[1]>score[0])&&!a.out);
    if(winner){
      winner.rig.animal.position.set(6.7,0,14.4);winner.rig.animal.rotation.y=-.23;
      winner.rig.shadow.position.set(6.7,.015,14.4);
      eye.set(7.23,1.08,small?17.42:16.69);at.set(small?6.7:5.74,small?.11:.97,14.4);
    }
    dt=0;
  }
  view(eye,at,(intro?53:67+3.68*p.moving+1.35*p.kick)+(small?9:0),dt,17,shake*.065);
  canopy.visible=!intro&&state.phase!=='ending';
  canopy.position.set((small?.052:.35)+.017*sin(p.step)*p.moving,-.074-.037*p.kick-.026*abs(cos(p.step))*p.moving-.38*smooth(0,.28,p.out),-.272+.058*p.kick);
  canopy.rotation.y=small?.221:.428;
  canopy.rotation.x=p.kick*.08;
  canopy.scale.setScalar(small?.81:1);
  setText('#cats',score[0]);setText('#dogs',score[1]);setText('#hits',myHits);
}
function burst(c,x,y,size,color,word){
  c.save();c.translate(x,y);c.rotate(-.16);
  c.beginPath();
  for(let i=0;i<24;i++){
    const a=TAU*i/24,r=size*(i%2?.54:1+.16*sin(56*i));
    c.lineTo(r*cos(a),r*sin(a)*.87);
  }
  c.closePath();c.fillStyle=color;c.strokeStyle='#191222';c.lineWidth=size*.065;c.stroke();c.fill();
  c.fillStyle='#fffbec';c.textAlign='center';c.textBaseline='middle';
  c.font='italic 1000 '+size*.47+'px "Arial Black", sans-serif';c.lineWidth=size*.08;
  c.strokeText(word,0,1);c.fillText(word,0,1);c.restore();
}
function overlay(c,w,h){
  if(state.phase!=='playing')return;
  const p=player(),s=min(w,h);
  c.save();
  if(p.out){
    for(let i=0;i<16;i++){
      const a=i/16*TAU;
      c.beginPath();c.fillStyle=pigment[1]+'d1';
      c.ellipse(w*(.5+.54*cos(a)),h*(.5+.55*sin(a)),.105*s,.132*s,a,0,TAU);c.fill();
    }
    burst(c,w*.5,h*.39,s*.19,'#ffb733',p.out>.851?'PATSCH':'LOS!');
  }else{
    c.translate(w*.5,h*.5);
    c.lineWidth=5;c.strokeStyle='#241329';c.beginPath();c.arc(0,0,tagged?14:10,0,TAU);c.stroke();
    c.lineWidth=2;c.strokeStyle=closest?'#fff336':'#fff';c.stroke();c.fillStyle=c.strokeStyle;c.fillRect(-2,-2,4,4);
  }
  c.restore();
  for(const b of bursts){
    if(b.who===p.id)continue;
    const a=project(b.pos);
    if(!a.visible||a.x<0||a.x>w||a.y<0||a.y>h)continue;
    const v=b.age/.588;
    const size=s*(b.mine?.136:.068)*min(1,.31+v*5)*smooth(1,.63,v);
    if(size>1){
      const offset=b.mine?1.89:.86;
      c.fillStyle=pigment[b.team];c.strokeStyle='#21132d';c.lineWidth=1.5;
      for(let j=0;j<9;j++){
        const theta=TAU*j/9,rad=size*(.35+.44*sin(theta*10)+1.4*v);
        c.beginPath();c.arc(a.x+rad*cos(theta),a.y+rad*sin(theta)+s*v*v*.172,size*(.041+.036*abs(cos(j))),0,TAU);c.stroke();c.fill();
      }
      burst(c,clamp(a.x+(a.x>w*.71?-1:1)*size*offset,size*1.12,w-size*1.12),clamp(a.y-v*.128*h,size,h-size),size,pigment[b.team],b.mine?'PLATSCH!':'POP!');
    }
  }
}
function snapshot(){
  const data=[...score,actors[0].hits,actors[1].hits];
  for(const a of actors)data.push(a.pos.x,a.pos.y,a.pos.z,a.yaw,a.aim,a.out,a.kick,a.moving,a.step,+a.ground,a.paintedBy);
  for(const b of balls)if(b.life>0)data.push(balls.indexOf(b),...b.o.position.toArray());
  return data.map(v=>Math.round(v*1000)/1000);
}
const base=4+12*11;
function validSnapshot(v){
  if(v.length<base||v.length>base+balls.length*4||(v.length-base)%4)return false;
  if(!v.slice(0,4).every(n=>Number.isInteger(n)&&n>=0&&n<=30))return false;
  if(!v.every(n=>abs(n)<1e6))return false;
  for(let i=base;i<v.length;i+=4)if(!Number.isInteger(v[i])||!balls[v[i]])return false;
  return true;
}
function apply(v){
  [score[0],score[1]]=v;
  if(myHits<v[3]){tagged=.24;sound(326,751,.18,.22,'square')}
  myHits=v[3];
  let i=4;
  for(const a of actors){
    const was=a.out,kick=a.kick;
    a.pos.fromArray(v,i);i+=3;
    a.yaw=v[i++];a.aim=v[i++];a.out=v[i++];a.kick=v[i++];a.moving=v[i++];a.step=v[i++];a.ground=!!v[i++];
    a.paintedBy=v[i++];
    if(!was&&a.out){
      if(a===player())impact(.36);
      bursts.push({who:a.id,pos:a.pos.clone().add(vec(0,1.42,0)),team:1-a.team,age:0,mine:a.paintedBy===1});
    }
    if(a===player()&&a.kick>kick+.4)sound(686,125,.113,.22,'triangle');
  }
  for(const b of balls)b.o.visible=false;
  for(;i<v.length;i+=4){
    const b=balls[v[i]];b.o.visible=true;b.o.position.fromArray(v,i+1);
  }
}
const duo={
  shared:true,read:snapshot,acceptEnd:validSnapshot,final:(_,v)=>apply(v),
  about:'Ihr spielt zwei Katzen im selben Team. Die übrigen vier Katzen und sechs Hunde werden vom Spiel gesteuert. Wer zuerst 30 Farbtreffer erzielt, gewinnt.',
  badge:v=>'Team · '+(net.host?'Katze 1':'Katze 2'),
  outcome:ok=>ok?'Die Katzen gewinnen!':'Die Hunde gewinnen!',
  summary:v=>v[0]+' zu '+v[1]+' · Deine Treffer '+v[3],
  accept:v=>net.guest?validSnapshot(v):v.length===6&&abs(v[0])<=1&&abs(v[1])<=1&&abs(v[2])<1e6&&v[3]>=-1.08&&v[3]<=.87&&v.slice(4).every(x=>x===1||x===0),
  receive(v){
    if(net.guest)apply(v);
    else{const roll=remote[4]||v[4];remote=v.slice();remote[4]=roll;lastSeen=state.frame}
  },
  control(dt){
    const p=player(),a=command(p,dt),cmd=a.join(',');
    if(cmd!==lastCommand||state.frame%9===1){net.send(a);lastCommand=cmd}
    closest=acquire(p,vec(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)));
    for(const b of bursts)b.age+=dt;
    while(bursts.length&&bursts[0].age>.588)bursts.shift();
    tagged=max(0,tagged-dt);ambience(741+p.moving*732,.092+p.moving*.14);
  },
  sync(){if(net.host&&state.frame%3===0)net.send(snapshot())}
};
run({duo,id:'pfotenfort',title:'Pfoten\nfort!',over:'Piratenbucht   /   Sechs gegen sechs',start:'Zum Turm',
  text:'Sechs Katzen, sechs Hunde, jede Menge Farbe. Wer zuerst 30 Treffer landet, gewinnt.',
  aside:'Spring vom Holzturm. Wenn dein Visier gelb wird, ist ein Hund in Reichweite.',
  controls:[['WASD','Laufen'],['J / Klick','Farbe schießen'],['Maus ziehen','Zielen und schießen'],['Q / E','Links und rechts drehen'],['I / K','Höher und tiefer zielen'],['Leertaste','Springen']],
  phone:'Links laufen. Rechts ziehen zum Zielen und Schießen. Mit „Sprung“ vom Turm abheben.',
  mouseKey:'KeyJ',actions:[['KeyJ','Farbe','J'],['Space','Sprung','␣']],victory:'Katzen gewinnen',loss:'Hunde gewinnen',
  setup,reset,tick,draw,overlay,render:linework(1.44)});
