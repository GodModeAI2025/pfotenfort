import * as T from 'three';
import {scene,camera,renderer,state,min,max} from './engine.js';

const steps=new T.DataTexture(new Uint8Array([36,135,255]),3,1,T.RedFormat);
steps.minFilter=steps.magFilter=T.NearestFilter;steps.needsUpdate=true;
const paints=new Map();
export function comicMaterials(parent=scene){
  parent.traverse(o=>{
    const m=o.material;
    if(!m?.isMeshStandardMaterial)return;
    if(!paints.has(m))paints.set(m,new T.MeshToonMaterial({
      color:m.color,map:m.map,vertexColors:m.vertexColors,gradientMap:steps,side:m.side,fog:m.fog,
      emissive:m.emissive,emissiveIntensity:m.emissiveIntensity,transparent:m.transparent,opacity:m.opacity
    }));
    o.material=paints.get(m);
  });
}
export function linework(size=1.44){
  const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1)});
  const world=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const px=new T.Vector2(),dims=new T.Vector2();
  const shader=new T.ShaderMaterial({
    uniforms:{tex:{value:target.texture},zmap:{value:target.depthTexture},px:{value:px}},
    vertexShader:`varying vec2 v;
      void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`varying vec2 v;
      uniform sampler2D tex,zmap;
      uniform vec2 px;
      float z(vec2 uv){return 1.0/(1.00013-texture2D(zmap,uv).r);}
      float edge(vec2 d,float c){
        float a=z(v+d),b=z(v-d);
        return abs(a+b-2.*c)/max(c,min(a,b));
      }
      void main(){
        float center=z(v);
        float e=max(edge(vec2(px.x,0.),center),edge(vec2(0.,px.y),center));
        vec3 col=texture2D(tex,v).rgb;
        col=mix(col,vec3(.008,.005,.014),smoothstep(.021,.071,e)*.988);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  });
  const panel=new T.Mesh(new T.PlaneGeometry(2,2),shader);panel.frustumCulled=false;world.add(panel);
  return ()=>{
    renderer.getDrawingBufferSize(dims);
    target.setSize(dims.x,dims.y);
    const s=max(1,size*min(1.38,dims.y/680));
    px.set(s/dims.x,s/dims.y);
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.render(world,eye);
  };
}
