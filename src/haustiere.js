import * as T from 'three';
import {PI,TAU,sin,cos,min,max,clamp,smooth,vec,scene} from './engine.js';
import {mat,mesh,group,orb,torus,tube,rod,loft,loftGeo,disc,bake,span,shade,box,unlit} from './art.js';

const dark=mat(0x21182e),ivory=mat(0xffefd1),pink=mat(0xff8373),gold=mat(0xffbd11);
export const teams=[mat(0x1266ff),mat(0xff3345)],paint=[mat(0x9d21ff),mat(0xffab13)];
export function blaster(parent,team,x,y,z){
  const g=group(parent,x,y,z),band=teams[team];
  const tube=(m,r,d,z)=>{const a=disc(g,m,r,d,0,0,z,12);a.rotation.x=PI/2;return a};
  tube(band,.145,.49,.11);tube(ivory,.107,.24,.452);tube(dark,.099,.085,.572);
  tube(gold,.137,.158,.649);tube(paint[team],.093,.01,.732);tube(dark,.049,.015,.737);
  orb(g,paint[team],.131,.157,.21,0,.135,.021);orb(g,ivory,.049,.021,.12,-.025,.274,-.018);
  tube(gold,.158,.055,.284);
  for(let i=0;i<3;i++)tube(ivory,.154,.019,i*.065-.067);
  disc(g,dark,.076,.25,0,-.196,.044,10).rotation.x=.31;
  return bake(g);
}
export function paw(parent,m,x,y,z){
  const g=group(parent,x,y,z);
  loft(g,m,[[-.155,.017],[-.139,.093],[.015,.147],[.082,.127],[.115,.039]],10);
  for(const s of [-1,0,1])orb(g,ivory,.053,.085,.081,s*.077,.093-.021*s*s,.026,8);
  return bake(g);
}
const sleeves=loftGeo([[-.62,0],[-.47,.85],[-.24,1],[.34,.83],[.58,.74],[.68,0]],8);
export function pet(id){
  const animal=group(),team=+(id>=6),m=teams[team],fur=mat([0xf89b36,0x899aa3,0xffce73,0xec6b2c,0x7d6861,0xfff2cc][id%6]),
    patch=mat([0x9a4224,0x324163,0xa46537,0x8e291e,0x30253e,0xdf772e][id%6]);
  const torso=group(animal),body=group(torso);
  loft(body,fur,[[-.149,.113,.11],[-.088,.28,.218],[.037,.321,.224],[.286,.273,.203],[.48,.29,.198],[.596,.187,.134],[.67,0]],13);
  orb(body,ivory,.195,.267,.094,0,.213,.16);
  disc(body,m,.31,.149,0,.498,0,13,.303);
  orb(body,m,.094,.084,.093,.239,.468,.206);
  rod(body,m,vec(.274,.468,.162),vec(.532,.319,.035),.083,7,.051);
  rod(body,m,vec(.241,.452,.154),vec(.317,.237,.03),.078,7,.073);
  const brim=torus(body,gold,.051,.011,0,.49,.307,10);
  bake(body);
  const head=group(torso,0,.847,.03),face=group(head);
  loft(face,fur,[[-.286,.09,.13],[-.257,.283,.227],[-.122,.428,.33],[.081,.421,.314],[.214,.365,.249],[.288,.191,.179],[.316,0]],16);
  const ears=[];
  for(const s of [-1,1]){
    const ear=group(head,s*(team?.337:.246),.162,-.008);
    if(team){
      loft(ear,patch,[[-.383,.016],[-.345,.106,.08],[-.218,.16,.104],[.042,.122,.119],[.143,.05,.05],[.16,0]],9);
    }else{
      loft(ear,fur,[[-.02,.16,.103],[.11,.142,.077],[.328,.017,.024,s*.067],[.347,0,0,s*.07]],8);
      loft(ear,pink,[[.024,.091,.028],[.145,.058,.022,s*.021],[.277,.004,.004,s*.056]],8,0,0,.064);
    }
    bake(ear);ears.push({ear,s});
    if(team&&s<0)orb(face,patch,.168,.17,.078,s*.194,.059,.239);
    orb(face,ivory,.104,.123,.062,s*.159,.041,.294,11);
    orb(face,dark,.064,.091,.042,s*.153,.029,.346,11);
    orb(face,unlit(0xffffff),.018,.027,.014,s*.152-.017,.067,.384,8);
    rod(face,patch,vec(.228*s,.152,.298),vec(.104*s,.132,.344),.022,7);
    orb(face,ivory,.13,.09,team?.116:.072,s*.088,-.099,.314,10);
    if(!team)for(let k=0;k<2;k++)rod(face,dark,vec(s*.16,-.098,.361),vec(s*.449,-.084-k*.092,.335),.01,5);
  }
  orb(face,dark,.081,.055,.056,0,-.045,team?.438:.392,10);
  orb(face,pink,.052,.043,.039,0,-.183,.343);
  const cap=group(face,0,.24,-.005);
  loft(cap,m,[[0,.315,.243],[.062,.319,.242],[.125,.24,.189],[.171,.053,.068],[.182,0]],12);
  orb(cap,m,.292,.039,.216,0,0,.197);
  disc(cap,gold,.047,.042,0,.17,0,9);
  cap.rotation.z=.08;cap.rotation.y=id*.24-.64;
  bake(face);
  const stain=group(head);
  for(let k=0;k<7;k++){
    const a=TAU*k/7;
    orb(stain,paint[1-team],.083,.116+.047*cos(k),.042,.111+.173*cos(a),.019+.149*sin(a),.373-.065*cos(a),9);
  }
  orb(stain,paint[1-team],.182,.16,.076,.132,.023,.34);
  orb(stain,paint[1-team],.256,.19,.085,0,-.553,.226);
  for(let j=0;j<4;j++)orb(stain,paint[1-team],.101,.079,.13,.172*sin(j*3),.315,.17*cos(j*2.7),8);
  orb(stain,paint[1-team],.14,.129,.124,-.183,-.341,.17,9);
  bake(stain);
  const tail=group(torso,0,.061,-.19);
  tube(tail,patch,[vec(),vec(.045,.044,-.223),vec(.036,.16,-.46),vec(-.044,.36,-.59),vec(-.092,.547,-.488)],.059,7,10);
  orb(tail,ivory,.078,.109,.081,-.092,.572,-.464,8);bake(tail);
  const parts=[-1,1].map(s=>({
    s,arm:mesh(animal,sleeves,fur),fore:mesh(animal,sleeves,fur),hand:paw(animal,fur,0,0,0),
    leg:mesh(animal,sleeves,fur),calf:mesh(animal,sleeves,patch),foot:orb(animal,ivory,.122,.109,.178,0,0,0,9)
  }));
  const gun=blaster(animal,team,-.131,.86,.454);
  const shadow=shade(scene,1.77,1.14,0,.02,0,.64);
  function pose(a,t){
    const seated=smooth(2.17,1.92,a.out)*smooth(0,.35,a.out),wave=a.out>.07&&a.out<.89?sin(48*t):0;
    const run=a.moving,step=a.step,hip=.657+.045*run*sin(2*step)-.394*seated;
    torso.position.y=hip;torso.rotation.x=run*.195-.154*seated;
    head.rotation.z=.043*sin(t*4+id)+wave*.303-.176*seated;
    head.rotation.x=-torso.rotation.x*.81-.21*seated-.25*a.aim;
    stain.visible=a.out>0;
    tail.rotation.y=.44+.66*sin(t*6+id)+.36*wave;
    tail.rotation.z=.19*sin(t*4);
    for(const {ear,s} of ears)ear.rotation.z=s*((team?.39:-.17)+.14*sin(step+t*4+s)+wave*.35);
    gun.position.y=hip+.238-.184*seated;
    gun.rotation.x=-a.aim+seated*.927;
    gun.position.z=.462-a.kick*.16;
    for(const {s,arm,fore,hand,leg,calf,foot} of parts){
      const swing=sin(step)*s*run,lift=max(0,cos(step)*s)*run;
      const knee=vec(s*(.161+.08*seated),hip-.252+lift*.114+.165*seated,.118+swing*.156+.143*seated);
      const heel=vec(s*(.156+.07*seated),.111+.202*lift,.041+.27*swing+.367*seated);
      span(leg,vec(.136*s,hip,0),knee,.139);span(calf,knee,heel,.101);
      foot.position.copy(heel);foot.rotation.x=-seated*.57;
      const elbow=vec(s*.378,hip+.151,.179),wrist=vec(s*.118-.107,gun.position.y-.067,.406-s*.058);
      span(arm,vec(.226*s,hip+.427,.033),elbow,.116);span(fore,elbow,wrist,.106);
      hand.position.copy(wrist);hand.rotation.x=.82;
    }
  }
  return {animal,shadow,pose};
}
