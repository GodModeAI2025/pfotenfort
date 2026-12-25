// Das Gelände ist unveränderlich. Recast und Detour laufen einmal beim Bauen.
const crates=require('./src/kisten.json');
const assert=require('node:assert/strict');

async function bake(){
  const {init,NavMeshQuery}=await import('@recast-navigation/core');
  const {generateSoloNavMesh}=await import('@recast-navigation/generators');
  await init();
  const half=.79;
  const edges=k=>[...new Set([-20,20,...crates.flatMap(c=>[c[k]-half,c[k]+half])])].sort((a,b)=>a-b);
  const a=edges(0),b=edges(1),pos=[],index=[];
  for(let i=1;i<a.length;i++)for(let j=1;j<b.length;j++){
    const [x,X,z,Z]=[a[i-1],a[i],b[j-1],b[j]],v=pos.length/3;
    if(crates.some(([sx,sz])=>Math.abs(sx-(x+X)/2)<half&&Math.abs(sz-(z+Z)/2)<half))continue;
    pos.push(x,0,z, x,0,Z, X,0,Z, X,0,z);
    index.push(v,v+1,v+2,v,v+2,v+3);
  }
  const built=generateSoloNavMesh(pos,index,{cs:.1,ch:.1,walkableRadius:3,walkableHeight:10,walkableClimb:1,maxSimplificationError:.64,minRegionArea:4,mergeRegionArea:8});
  if(!built.success)throw Error(built.error);
  const query=new NavMeshQuery(built.navMesh);
  const route=(x,z,X,Z)=>query.computePath({x,y:.1,z},{x:X,y:.1,z:Z},{halfExtents:{x:3,y:2,z:3}}).path;
  assert.ok(route(1,3,9,3).length>=3,'Der Weg muss um die beiden Kisten herumführen.');
  const table={};
  // Richtung zur nächsten Ecke pro Startzelle und Zielgebiet. Abseits der Kisten genügt die freie Sicht.
  for(let z=-12;z<=12;z++)for(let x=-15;x<=15;x++){
    if(!crates.some(([cx,cz])=>Math.max(Math.abs(x-cx),Math.abs(z-cz))<=2.75))continue;
    const directions=[];
    for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
      const way=route(x,z,i*4,j*4);
      const turn=way.slice(1).find(p=>Math.hypot(p.x-x,p.z-z)>.54);
      directions.push(turn?1+Math.round((Math.atan2(turn.x-x,turn.z-z)+Math.PI)*254/(2*Math.PI)):0);
    }
    table[(z+20)*41+x+20]=Buffer.from(directions).toString('base64');
  }
  assert.ok(Object.keys(table).length>75);
  query.destroy();built.navMesh.destroy();
  return table;
}
bake().then(data=>process.stdout.write(JSON.stringify(data))).catch(e=>{console.error(e);process.exitCode=1});
