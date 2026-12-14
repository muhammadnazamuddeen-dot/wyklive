import * as THREE from './three.module.js';
const colors={data:'#5a8eff',active:'#ffd166',done:'#3fe3b8',muted:'#60718d',error:'#ff7488'};
const sortIds=new Set(['bubble','selection','insertion','merge','quick','heap-sort']);
const roundIds=new Set(['bst','heap','bfs','dfs','dijkstra','trie','avl','word-ladder','graph','dsu','topological','kruskal','bellman-ford']);
const ease=t=>t*t*(3-2*t), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z);
function color(c,shade=1){let v=new THREE.Color(c);v.multiplyScalar(shade);return '#'+v.getHexString();}
export class Visualizer {
 constructor(stage,onSelect,onStatus){
  this.stage=stage;this.onSelect=onSelect;this.onStatus=onStatus;this.camera=new THREE.OrthographicCamera(-10,10,5,-5,.1,200);
  this.canvas=document.createElement('canvas');this.canvas.className='overlay';this.canvas.setAttribute('role','img');this.canvas.setAttribute('aria-label','Interactive data structure diagram');this.ctx=this.canvas.getContext('2d');
  stage.append(this.canvas);this.mode='3d';this.angle=.32;this.pitch=.25;this.zoom=1;this.drawn=[];this.targets=[];this.raf=0;this.gpu=null;this.hardwareAttempt=false;this.selected=null;
  this.canvas.addEventListener('pointerdown',e=>{this.pointer={x:e.clientX,y:e.clientY,angle:this.angle,pitch:this.pitch,drag:false};this.canvas.setPointerCapture(e.pointerId)});
  this.canvas.addEventListener('pointermove',e=>{if(!this.pointer||this.mode!=='3d')return;let dx=e.clientX-this.pointer.x,dy=e.clientY-this.pointer.y;if(Math.abs(dx)+Math.abs(dy)>5){this.pointer.drag=true;this.angle=clamp(this.pointer.angle+dx*.006,-.75,.75);this.pitch=clamp(this.pointer.pitch+dy*.006,-.38,.65);this.schedule()}});
  this.canvas.addEventListener('pointerup',e=>{let p=this.pointer;this.pointer=null;if(p&&!p.drag){let r=this.canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let hit=[...this.hits||[]].reverse().find(h=>Math.abs(h.x-x)<=h.w&&Math.abs(h.y-y)<=h.h);if(hit){this.selected=hit.node.key;this.onSelect(hit.node);this.schedule()}}});
  this.canvas.addEventListener('pointercancel',()=>{this.pointer=null});
  this.resize=new ResizeObserver(()=>this.schedule());this.resize.observe(stage);
 }
 destroy(){cancelAnimationFrame(this.raf);this.resize.disconnect();this.disposeScene();if(this.gpu){this.gpu.dispose();this.gpu.domElement.remove();this.gpu=null}this.canvas.remove()}
 initGpu(){if(this.hardwareAttempt)return;this.hardwareAttempt=true;try{const canvas=document.createElement('canvas');const attrs={antialias:true,alpha:true,powerPreference:'low-power'};const context=canvas.getContext('webgl2',attrs)||canvas.getContext('webgl',attrs);if(!context)return;const r=new THREE.WebGLRenderer({canvas,context,...attrs});r.setPixelRatio(Math.min(devicePixelRatio,2));r.setClearColor(0x000000,0);r.domElement.className='gpu';this.stage.prepend(r.domElement);r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();r.domElement.remove();this.gpu=null;this.disposeScene();this.schedule()});this.gpu=r;}catch{} }
 setMode(mode){this.mode=mode;if(mode==='3d')this.initGpu();this.schedule()}
 adjustZoom(delta){this.zoom=clamp(this.zoom+delta,.65,1.8);this.schedule()}
 resetCamera(){this.zoom=1;this.angle=.32;this.pitch=.25;this.schedule()}
 setLesson(lesson,frames){
  this.lesson=lesson;this.frames=frames;this.selected=null;this.drawn=[];this.targets=[];this.lastFrame=null;this.zoom=1;this.angle=.32;this.pitch=.25;
  this.allValues=frames.flatMap(f=>f.nodes).map(n=>+n.label).filter(Number.isFinite);this.maxVal=Math.max(1,...this.allValues.map(Math.abs));this.bars=sortIds.has(lesson.id)||lesson.id==='complexity';
  const nodes=frames.flatMap(f=>this.transform(f.nodes));
  this.extent={x:Math.max(3,...nodes.map(n=>Math.abs(n.x)+n.w/2+.5)),y:Math.max(2.2,...nodes.map(n=>Math.abs(n.y)+n.h/2+.5))};this.initGpu();
 }
 transform(nodes){const counts=new Map();return nodes.map(n=>{
  let key=n.id,shape=roundIds.has(this.lesson.id)?'round':'box',w=1.16,h=.85,x=n.x,y=n.y,z=0;
  if(this.bars&&Number.isFinite(+n.label)){const value=+n.label;h=Math.max(.12,Math.abs(value)/this.maxVal*2.55);y=n.y+(value<0?-h/2:h/2)-.65;w=1.13;shape='bar'}
  if(sortIds.has(this.lesson.id)||['queue','stack','linked','doubly','circular-list','deque'].includes(this.lesson.id)){let k=String(n.label),occ=counts.get(k)||0;counts.set(k,occ+1);key=k+'#'+occ}
  if(this.lesson.id==='hanoi'){w=n.width||1.15;h=.34;shape='disk';key=n.id}
  if(this.lesson.id==='complexity')shape='bar';
  if(this.lesson.group==='Object-oriented programming'&&n.label.length>6){w=1.5;h=1.05}
  return {...n,key,shape,w,h,x,y,z,alpha:1};
 })}
 setFrame(frame,duration=420,fresh=false){
  if(!frame)return;
  const prev=this.drawn.length?this.drawn:this.targets;
  const next=this.transform(frame.nodes);const oldBy=new Map(prev.map(n=>[n.key,n]));const nextBy=new Map(next.map(n=>[n.key,n]));
  this.targets=next;this.edges=frame.edges||[];this.frame=frame;this.t0=performance.now();this.duration=fresh?0:duration;
  this.motion=next.map(n=>({from:fresh?n:oldBy.get(n.key)||{...n,y:n.y-.35,z:-.1,alpha:0},to:n}));
  if(!fresh)for(const old of prev){if(!nextBy.has(old.key))this.motion.push({from:old,to:{...old,y:old.y+.4,alpha:0}})}
  this.schedule();
 }
 interpolate(now){
  const t=this.duration?clamp((now-this.t0)/this.duration,0,1):1,e=ease(t);
  const drawn=(this.motion||[]).map(({from:a,to:b})=>{
   const dx=b.x-a.x;const arc=Math.abs(dx)>.3&&a.alpha>0&&b.alpha>0?(this.lesson.id==='hanoi'?Math.sin(Math.PI*e)*1.8:sortIds.has(this.lesson.id)?Math.sin(Math.PI*e)*.5*Math.sign(dx):0):0;
   return {...b,x:THREE.MathUtils.lerp(a.x,b.x,e),y:THREE.MathUtils.lerp(a.y,b.y,e)+arc,z:THREE.MathUtils.lerp(a.z,b.z,e),h:THREE.MathUtils.lerp(a.h,b.h,e),alpha:THREE.MathUtils.lerp(a.alpha,b.alpha,e)};
  }).filter(n=>n.alpha>.01);this.drawn=drawn;return t;
 }
 schedule(){if(this.raf)return;this.raf=requestAnimationFrame(t=>{this.raf=0;this.draw(t)})}
 project(v){let p=v.clone().project(this.camera);return {x:(p.x+1)*this.w/2,y:(1-p.y)*this.h/2,z:p.z}}
 setupCamera(){let {w,h}=this,aspect=w/h,ext=this.extent||{x:4,y:3};let fit=Math.max((ext.y+.5), (ext.x+.75)/aspect)/this.zoom;this.camera.left=-fit*aspect;this.camera.right=fit*aspect;this.camera.top=fit;this.camera.bottom=-fit;this.camera.position.set(this.mode==='3d'?Math.sin(this.angle)*18:0,this.mode==='3d'?Math.sin(this.pitch)*18:0,18);this.camera.lookAt(0,0,0);this.camera.updateProjectionMatrix();this.camera.updateMatrixWorld(true)}
 path(points){let c=this.ctx;c.beginPath();points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y))}
 line(a,b,col='#44617d',width=1,dash=[]){let c=this.ctx;c.strokeStyle=col;c.lineWidth=width;c.setLineDash(dash);this.path([a,b]);c.stroke();c.setLineDash([])}
 label(text,x,y,color='#dbe8ff',size=12,max=200,weight=600){let c=this.ctx;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font=weight+' '+size+'px system-ui';c.fillText(String(text),x,y,max)}
 grid(){let c=this.ctx,ext=this.extent||{x:4,y:3},size=Math.ceil(Math.max(ext.x,ext.y)*1.9);let z=-.55;for(let i=-size;i<=size;i++){
   this.line(this.project(V(i,-size,z)),this.project(V(i,size,z)),i===0?'#38546b':'#243346',i===0?1:.65);
   this.line(this.project(V(-size,i,z)),this.project(V(size,i,z)),i===0?'#38546b':'#243346',i===0?1:.65);
  }if(this.bars){let a=this.project(V(-ext.x,-.65,.05)),b=this.project(V(ext.x,-.65,.05));this.line(a,b,'#95aac7',1.6);this.label('0',a.x+8,a.y-12,'#a1b3ce',11)}
 }
 polygon(n,front=true){let depth=this.mode==='3d'?.56:0,zz=n.z+(front?depth/2:-depth/2);let points=[];if(n.shape==='round'){for(let i=0;i<24;i++){let a=i*Math.PI/12;points.push(V(n.x+Math.cos(a)*n.w/2,n.y+Math.sin(a)*n.h/2,zz))}}else{for(let [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])points.push(V(n.x+x*n.w/2,n.y+y*n.h/2,zz))}return points}
 face(points,fill,stroke){let c=this.ctx;this.path(points.map(p=>this.project(p)));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}
 softNode(n){let c=this.ctx,col=colors[n.status]||colors.data,front=this.polygon(n),back=this.polygon(n,false);if(this.mode==='3d'){this.face(back,color(col,.35),color(col,.6));let faces=front.map((p,i)=>{let j=(i+1)%front.length;return {points:[p,front[j],back[j],back[i]],depth:([p,front[j],back[j],back[i]].reduce((s,v)=>s+this.project(v).z,0)/4),i}}).sort((a,b)=>b.depth-a.depth);for(let q of faces)this.face(q.points,color(col,.55+.15*Math.cos(q.i/front.length*Math.PI*2)),color(col,.86))}
  this.face(front,this.mode==='3d'?color(col,.71):color(col,.36),col);
 }
 disposeScene(){if(!this.scene)return;this.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});this.scene.clear();this.scene=null}
 hardwareNodes(nodes){if(!this.gpu)return;this.disposeScene();let s=new THREE.Scene();s.add(new THREE.AmbientLight(0xffffff,1.7));let a=new THREE.DirectionalLight(0xe2efff,2.5);a.position.set(-5,8,10);s.add(a);let b=new THREE.DirectionalLight(0x70aaff,.8);b.position.set(4,-3,-4);s.add(b);
  for(let n of nodes){let g=n.shape==='round'?new THREE.CylinderGeometry(n.w/2,n.w/2,.56,32):new THREE.BoxGeometry(n.w,n.h,.56);if(n.shape==='round'){g.rotateX(Math.PI/2);g.scale(1,n.h/n.w,1)}let mat=new THREE.MeshStandardMaterial({color:colors[n.status]||colors.data,roughness:.46,metalness:.1,transparent:n.alpha<.99,opacity:n.alpha});let mesh=new THREE.Mesh(g,mat);mesh.position.set(n.x,n.y,n.z);s.add(mesh);let edges=new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:colors[n.status]||colors.data,transparent:true,opacity:n.alpha*.75}));edges.position.copy(mesh.position);s.add(edges)}
  this.scene=s;this.gpu.setSize(this.w,this.h,false);this.gpu.render(s,this.camera)
 }
 drawEdges(nodes){let map=new Map(nodes.map(n=>[n.id,n]));for(let edge of this.edges||[]){let [a,b,label]=edge,A=map.get(a),B=map.get(b);if(!A||!B)continue;let dx=B.x-A.x,dy=B.y-A.y,dist=Math.hypot(dx,dy);if(dist<.01)continue;let start=this.project(V(A.x+dx/dist*.63,A.y+dy/dist*.47,.2)),end=this.project(V(B.x-dx/dist*.63,B.y-dy/dist*.47,.2));let angle=Math.atan2(end.y-start.y,end.x-start.x),c=this.ctx;this.line(start,end,'#a6badd',1.8);c.fillStyle='#a6badd';this.path([end,{x:end.x-8*Math.cos(angle-.45),y:end.y-8*Math.sin(angle-.45)},{x:end.x-8*Math.cos(angle+.45),y:end.y-8*Math.sin(angle+.45)}]);c.closePath();c.fill();if(label!==undefined){let x=(start.x+end.x)/2,y=(start.y+end.y)/2;c.fillStyle='#111c30';c.fillRect(x-12,y-10,24,20);this.label(label,x,y,'#d2e3fa',12)}}}
 draw(now){if(!this.lesson)return;let r=this.stage.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height),d=Math.min(devicePixelRatio,2);this.w=w;this.h=h;if(this.canvas.width!==Math.round(w*d)||this.canvas.height!==Math.round(h*d)){this.canvas.width=Math.round(w*d);this.canvas.height=Math.round(h*d)}let c=this.ctx;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);this.setupCamera();let t=this.interpolate(now);let nodes=[...this.drawn].sort((a,b)=>this.project(V(b.x,b.y,b.z)).z-this.project(V(a.x,a.y,a.z)).z);let gpu=!!this.gpu&&this.mode==='3d';if(this.gpu)this.gpu.domElement.style.display=gpu?'block':'none';
  if(this.lastStatus!==gpu+'|'+this.mode){this.lastStatus=gpu+'|'+this.mode;this.onStatus(gpu?'3D / WebGL':this.mode==='3d'?'3D / software projection':'2D / orthographic')}
  if(!gpu)this.grid();if(this.lesson.id==='hanoi'){for(let j=0;j<3;j++){let x=(j-1)*4.2,a=this.project(V(x,-1.58,-.25)),b=this.project(V(x,1.5,-.25));this.line(a,b,'#7d97b3',6);this.line(this.project(V(x-1.6,-1.6,-.25)),this.project(V(x+1.6,-1.6,-.25)),'#7d97b3',4);let p=this.project(V(x,-1.92,0));this.label('ROD '+['A','B','C'][j],p.x,p.y,'#bccfe6',12)}}this.drawEdges(nodes);
  if(gpu)this.hardwareNodes(nodes);this.hits=[];
  for(let n of nodes){c.globalAlpha=n.alpha;if(!gpu)this.softNode(n);let p=this.project(V(n.x,n.y,.32));let a=this.project(V(n.x-n.w/2,n.y,0)),b=this.project(V(n.x+n.w/2,n.y,0)),width=Math.max(22,Math.abs(b.x-a.x));let hNode=Math.max(16,Math.abs(this.project(V(n.x,n.y+n.h/2,0)).y-this.project(V(n.x,n.y-n.h/2,0)).y));if(n.key===this.selected){c.strokeStyle='#ffffff';c.lineWidth=2;c.setLineDash([5,3]);c.strokeRect(p.x-width/2-5,p.y-hNode/2-5,width+10,hNode+10);c.setLineDash([])}let fs=clamp(width/Math.max(2,n.label.length)*1.5,11,21);if(n.shape==='bar'&&hNode<24){p=this.project(V(n.x,n.y+(+n.label<0?-n.h/2-.18:n.h/2+.18),.32))}this.label(n.label,p.x,p.y,'#f4f8ff',fs,width+8,750);
   let sub=this.project(V(n.x,n.y-n.h/2-.25,.32));if(n.shape==='bar')sub=this.project(V(n.x,-.65-(+n.label<0?n.h+.25:.3),.32));this.label(n.sub,sub.x,sub.y,'#a9bdd6',clamp(width*.21,10,13),Math.max(width*1.4,45),500);this.hits.push({node:n,x:p.x,y:p.y,w:width/2+8,h:hNode/2+8});c.globalAlpha=1}
  if(!nodes.length)this.label('Empty structure',w/2,h/2,'#a9bdd6',17,250);if(t<1)this.schedule();
 }
}
