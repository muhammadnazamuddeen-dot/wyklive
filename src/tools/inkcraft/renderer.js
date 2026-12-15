import { enhanceScan } from './scan.js';
import { combinedPdf } from './pdf.js';
// Alternate letterforms mapped to private-use characters in the local OFL font subsets.
const alternates=[{"A": ["A", "\ue000", "\ue001"], "B": ["B", "\ue002", "\ue003"], "C": ["C", "\ue004", "\ue005"], "D": ["D", "\ue006", "\ue007"], "E": ["E", "\ue008", "\ue009"], "F": ["F", "\ue00a", "\ue00b"], "G": ["G", "\ue00c", "\ue00d"], "H": ["H", "\ue00e", "\ue00f"], "I": ["I", "\ue010", "\ue011"], "J": ["J", "\ue012", "\ue013"], "K": ["K", "\ue014", "\ue015"], "L": ["L", "\ue016", "\ue017"], "M": ["M", "\ue018", "\ue019"], "N": ["N", "\ue01a", "\ue01b"], "O": ["O", "\ue01c", "\ue01d"], "P": ["P", "\ue01e", "\ue01f"], "Q": ["Q", "\ue020", "\ue021"], "R": ["R", "\ue022", "\ue023"], "S": ["S", "\ue024", "\ue025"], "T": ["T", "\ue026", "\ue027"], "U": ["U", "\ue028", "\ue029"], "V": ["V", "\ue02a", "\ue02b"], "W": ["W", "\ue02c", "\ue02d"], "X": ["X", "\ue02e", "\ue02f"], "Y": ["Y", "\ue030", "\ue031"], "Z": ["Z", "\ue032", "\ue033"], "a": ["a", "\ue034", "\ue035"], "b": ["b", "\ue036", "\ue037"], "c": ["c", "\ue038", "\ue039"], "d": ["d", "\ue03a", "\ue03b"], "e": ["e", "\ue03c", "\ue03d"], "f": ["f", "\ue03e", "\ue03f"], "g": ["g", "\ue040", "\ue041"], "h": ["h", "\ue042", "\ue043"], "i": ["i", "\ue044", "\ue045"], "j": ["j", "\ue046", "\ue047"], "k": ["k", "\ue048", "\ue049"], "l": ["l", "\ue04a", "\ue04b"], "m": ["m", "\ue04c", "\ue04d"], "n": ["n", "\ue04e", "\ue04f"], "o": ["o", "\ue050", "\ue051"], "p": ["p", "\ue052", "\ue053"], "q": ["q", "\ue054", "\ue055"], "r": ["r", "\ue056", "\ue057"], "s": ["s", "\ue058", "\ue059"], "t": ["t", "\ue05a", "\ue05b"], "u": ["u", "\ue05c", "\ue05d"], "v": ["v", "\ue05e", "\ue05f"], "w": ["w", "\ue060", "\ue061"], "x": ["x", "\ue062", "\ue063"], "y": ["y", "\ue064", "\ue065"], "z": ["z", "\ue066", "\ue067"]}, {"A": ["A", "\ue000", "\ue001"], "B": ["B", "\ue002", "\ue003"], "C": ["C", "\ue004", "\ue005"], "D": ["D", "\ue006", "\ue007"], "E": ["E", "\ue008", "\ue009"], "F": ["F", "\ue00a", "\ue00b"], "G": ["G", "\ue00c", "\ue00d"], "H": ["H", "\ue00e", "\ue00f"], "I": ["I", "\ue010", "\ue011"], "J": ["J", "\ue012", "\ue013"], "K": ["K", "\ue014", "\ue015"], "L": ["L", "\ue016", "\ue017"], "M": ["M", "\ue018", "\ue019"], "N": ["N", "\ue01a", "\ue01b"], "O": ["O", "\ue01c", "\ue01d"], "P": ["P", "\ue01e", "\ue01f"], "Q": ["Q", "\ue020", "\ue021"], "R": ["R", "\ue022", "\ue023"], "S": ["S", "\ue024", "\ue025"], "T": ["T", "\ue026", "\ue027"], "U": ["U", "\ue028", "\ue029"], "V": ["V", "\ue02a", "\ue02b"], "W": ["W", "\ue02c", "\ue02d"], "X": ["X", "\ue02e", "\ue02f"], "Y": ["Y", "\ue030", "\ue031"], "Z": ["Z", "\ue032", "\ue033"], "a": ["a", "\ue034", "\ue035"], "b": ["b", "\ue036", "\ue037"], "c": ["c", "\ue038", "\ue039"], "d": ["d", "\ue03a", "\ue03b"], "e": ["e", "\ue03c", "\ue03d"], "f": ["f", "\ue03e", "\ue03f"], "g": ["g", "\ue040", "\ue041"], "h": ["h", "\ue042", "\ue043"], "i": ["i", "\ue044", "\ue045"], "j": ["j", "\ue046", "\ue047"], "k": ["k", "\ue048", "\ue049"], "l": ["l", "\ue04a", "\ue04b"], "m": ["m", "\ue04c", "\ue04d"], "n": ["n", "\ue04e", "\ue04f"], "o": ["o", "\ue050", "\ue051"], "p": ["p", "\ue052", "\ue053"], "q": ["q", "\ue054", "\ue055"], "r": ["r", "\ue056", "\ue057"], "s": ["s", "\ue058", "\ue059"], "t": ["t", "\ue05a", "\ue05b"], "u": ["u", "\ue05c", "\ue05d"], "v": ["v", "\ue05e", "\ue05f"], "w": ["w", "\ue060", "\ue061"], "x": ["x", "\ue062", "\ue063"], "y": ["y", "\ue064", "\ue065"], "z": ["z", "\ue066", "\ue067"]}];
import { scriptForms, writeGlyph } from './strokes.js';

export function mount(root) {
const controller = new AbortController();
const { signal } = controller;

const $=id=>root.querySelector('#'+id);
const sample={heading:$('heading').value,body:$('body').value};
const defaults=Object.fromEntries([...root.querySelectorAll('input,select,textarea')].map(el=>[el.id,el.type==='checkbox'?el.checked:el.value]));
const dims={a4:[794,1123,'A4 · 210 × 297 mm','A4'],letter:[816,1056,'Letter · 8.5 × 11 in','letter'],a5:[559,794,'A5 · 148 × 210 mm','A5']};
const pens={
 ball:{weight:400,alpha:.97,stroke:.10,slant:.02,stretch:1},
 fountain:{weight:400,alpha:.98,stroke:.62,slant:.19,stretch:1.03},
 gel:{weight:700,alpha:.94,stroke:.12,slant:.02,stretch:1},
 pencil:{weight:400,alpha:.55,stroke:.04,slant:.02,stretch:1},
 fine:{weight:400,alpha:.96,stroke:0,slant:0,stretch:.89},
 brush:{weight:700,alpha:.92,stroke:.50,slant:.16,stretch:1.07},
 chisel:{weight:700,alpha:.88,stroke:1.1,slant:.12,stretch:1.1},
 marker:{weight:700,alpha:.93,stroke:1.6,slant:0,stretch:1.05}
};
const styles={
 script:{slant:.025,stretch:.94,noise:1.05,space:1.12},
 natural:{slant:0,stretch:1,noise:1,space:1},
 neat:{slant:0,stretch:1.03,noise:.40,space:1.1},
 slant:{slant:.25,stretch:1,noise:.75,space:.95},
 compact:{slant:.05,stretch:.81,noise:.55,space:.8},
 loose:{slant:.07,stretch:1.15,noise:1.5,space:1.2},
 upright:{slant:-.10,stretch:1.02,noise:.55,space:1.05}
};
let bodyPen='ball',seed=4821,page=0,zoom=1,layouts=[],state=null,raf=0;
const measure=document.createElement('canvas').getContext('2d');
const textFont=(pen,size)=>pen.weight+' '+size+'px InkcraftNotes, cursive';
function random(n){let t=(n+seed+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}
function getState(){
 const [w,h,desc,format]=dims[$('size').value];
 return {w,h,desc,format,light:$('light').checked,headScript:$('headScript').checked,texture:$('texture').checked,holes:$('holes').checked,heading:$('heading').value.trim(),body:$('body').value,pen:bodyPen,headPen:$('headPen').value,style:styles[$('style').value],ink:$('ink').value,headInk:$('headInk').value,decoration:$('decoration').value,paper:$('paper').value,marginLine:$('marginLine').checked,fs:+$('fontSize').value,line:+$('spacing').value/100,variation:+$('realism').value/100,pressure:+$('pressure').value/100};
}
function spec(s,kind){const head=kind!=='body',pen=pens[head?s.headPen:s.pen],size=s.fs*(kind==='title'?1.65:kind==='section'?1.3:1);return {pen,size,script:head?s.headScript:s.style===styles.script,style:head?(s.headScript?{slant:0,stretch:1,noise:.74,space:1.18}:styles.neat):s.style,color:head?s.headInk:s.ink,head};}
function advance(ch,sp){if(sp.script&&scriptForms[ch])return (scriptForms[ch][0]+(sp.head?1.4:.28))*sp.size/24*sp.pen.stretch*sp.style.stretch;if(ch===' '&&sp.script)return sp.size*.295*sp.style.space;measure.font=textFont(sp.pen,sp.size);return Math.max(sp.size*.12,(measure.measureText(ch).width)*sp.pen.stretch*sp.style.stretch)*(ch===' '?sp.style.space:1)+sp.size*.012}
function wrap(str,sp,max){
 const result=[];let line='',width=0;
 const tokens=str.match(/\S+\s*|\s+/gu)||[];
 for(const tok of tokens){const tw=[...tok].reduce((a,c)=>a+advance(c,sp),0);if(line.trim()&&width+tw>max){result.push(line.trimEnd());line='';width=0}
 for(const ch of tok){const cw=advance(ch,sp);if(width+cw>max&&line){result.push(line.trimEnd());line='';width=0}if(!line&&ch===' ')continue;line+=ch;width+=cw}}
 if(line||!result.length)result.push(line.trimEnd());return result;
}
function layout(s){
 const left=s.marginLine?Math.round(s.w*.115):Math.round(s.w*.08),right=Math.round(s.w*.08),top=Math.round(s.h*.075),bottom=Math.round(s.h*.065);
 const line=s.fs*s.line,all=[[]];let y=top+s.fs,idx=0;const addPage=()=>{all.push([]);y=top+s.fs};
 function add(text,kind){
  const sp=spec(s,kind),step=kind==='title'?2*line:kind==='section'&&s.line<1.24?2*line:line;
  const rows=wrap(text,sp,s.w-left-right-8);
  if(kind!=='body'&&y+step+line>s.h-bottom&&all.at(-1).length)addPage();
  for(const row of rows){if(y+sp.size*.25>s.h-bottom)addPage();all.at(-1).push({text:row,kind,x:left,y,idx:idx++});y+=step}
 }
 if(s.heading){add(s.heading,'title');}
 for(const raw of s.body.replace(/\r/g,'').split('\n')){if(!raw.trim()){if(all.at(-1).length)y+=line;continue}if(/^#{1,6}\s/.test(raw)){add(raw.replace(/^#{1,6}\s+/,''),'section')}else{add(raw.replace(/^\s*[-*]\s+/,'• '),'body')}}
 return {pages:all,left,top,bottom,line};
}
const grain=document.createElement('canvas');grain.width=grain.height=512;
{
 const g=grain.getContext('2d'),im=g.createImageData(512,512);
 for(let j=0;j<im.data.length;j+=4){let k=128+(random(j)+random(j+1)-1)*126;im.data.set([k,k,k,255],j)}
 g.putImageData(im,0,0);
 for(let i=0;i<3800;i++){g.strokeStyle=i%2?'#fff8':'#51433140';let x=random(i+600)*512,y=random(i+9000)*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+random(i+2300)*6-3,y+random(i+4000)*4-2);g.lineWidth=.65;g.stroke()}
}
function paper(c,s,L,index){
 const w=s.w,h=s.h,cream=s.paper==='cream',ruled=['ruled','cream','grid'].includes(s.paper);
 c.fillStyle=cream?'#f9efd4':'#fcfbf6';c.fillRect(0,0,w,h);
 if(s.texture){
  let light=c.createLinearGradient(0,0,w,0);
  for(let [t,v] of [[0,.15],[.009,.068],[.034,.028],[.061,.057],[.088,.013],[.24,0],[.64,.012],[.91,.028],[.985,.012],[1,.068]])light.addColorStop(t,'rgba(83,68,45,'+v+')');
  c.fillStyle=light;c.fillRect(0,0,w,h);
  light=c.createLinearGradient(0,0,w*.2,h);light.addColorStop(0,'#7154250b');light.addColorStop(.38,'#ffffff35');light.addColorStop(1,'#71674c12');c.fillStyle=light;c.fillRect(0,0,w,h);
 }
 if(s.light){
  const windowLight=c.createLinearGradient(w*.02,h*.23,w*.88,h*.79);
  for(const [at,tint] of [[0,'#fffdf150'],[.35,'#fffdf11a'],[.53,'#70665f06'],[.66,'#61574d19'],[.8,'#51483f1c'],[1,'#413b3514']])windowLight.addColorStop(at,tint);
  c.fillStyle=windowLight;c.fillRect(0,0,w,h);
  const gutter=c.createLinearGradient(0,0,w*.105,0);
  gutter.addColorStop(0,'#3d2a1430');gutter.addColorStop(.23,'#69574410');gutter.addColorStop(.55,'#fffef850');gutter.addColorStop(.69,'#fffef800');gutter.addColorStop(1,'#69574400');c.fillStyle=gutter;c.fillRect(0,0,w*.105,h);
 }
 const first=L.top+s.fs+3,dy=L.line;
 c.lineWidth=.95;c.strokeStyle='#82a6c68a';
 if(ruled){
  for(let y=first;y<h-L.bottom+6;y+=dy){c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(w*.48,y+.42,w,y-.13);c.stroke()}
  if(s.paper==='grid'){c.beginPath();for(let x=L.left%dy;x<w;x+=dy){c.moveTo(x,0);c.lineTo(x,h)}c.stroke()}
 }
 if(s.paper==='dots'){c.fillStyle='#889dafaa';for(let y=first;y<h-L.bottom+5;y+=dy/2)for(let x=L.left;x<w-L.left/2;x+=dy/2){c.beginPath();c.arc(x,y,1.1,0,Math.PI*2);c.fill()}}
 if(s.marginLine){c.strokeStyle='#ce6d79ab';c.lineWidth=1.25;c.beginPath();c.moveTo(L.left-14,0);c.lineTo(L.left-14.45,h);c.stroke()}
 if(s.holes){for(let f of [.139,.5,.861]){
  let x=w*.037,y=h*f,r=w*.012;
  c.save();c.beginPath();c.arc(x,y,r+.9,0,7);c.strokeStyle='#fffdf6';c.lineWidth=2.2;c.stroke();
  let shade=c.createLinearGradient(x-r,y-r,x+r*.5,y+r);shade.addColorStop(0,'#312c25');shade.addColorStop(.39,'#716656');shade.addColorStop(1,'#b6a892');c.fillStyle=shade;c.fill();c.restore()
 }}
}
function surface(c,s,index){
 if(!s.texture)return;
 for(const [sz,alpha] of [[255,.09],[650,.034],[1700,.014]]){
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=alpha;c.translate(-index*31%sz,-index*47%sz);c.scale(sz/512,sz/512);c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,(s.w+sz)*512/sz,(s.h+sz)*512/sz);c.restore()}
}
function decoration(ctx,s,r,sp,width){
 if(!sp.head||s.decoration==='none'||!width)return;
 ctx.save();ctx.strokeStyle=sp.color;ctx.lineCap='round';
 if(s.decoration==='highlight'){ctx.strokeStyle='#edc962';ctx.globalAlpha=.35;ctx.lineWidth=sp.size*.48;ctx.beginPath();ctx.moveTo(r.x-3,r.y-sp.size*.19);ctx.lineTo(r.x+width+4,r.y-sp.size*.21);ctx.stroke()}
 else {ctx.lineWidth=sp.size*.039;ctx.globalAlpha=.83;for(let j=0;j<(s.decoration==='double'?2:1);j++){ctx.beginPath();ctx.moveTo(r.x,r.y+5+j*4);ctx.bezierCurveTo(r.x+width*.23,r.y+8+j*4,r.x+width*.77,r.y+2+j*4,r.x+width+5,r.y+5+j*4);ctx.stroke();ctx.lineWidth=sp.size*.016;ctx.beginPath();ctx.moveTo(r.x+width-16,r.y+4+j*4);ctx.lineTo(r.x+width+11,r.y+5.7+j*4);ctx.stroke()}}
 ctx.restore();
}

function inkLine(ctx,s,r){
 const sp=spec(s,r.kind),pen=sp.pen,v=s.variation*sp.style.noise,tool=sp.head?s.headPen:s.pen;
 let x=r.x+(random(r.idx*101+41)-.42)*v*8;
 const width=[...r.text].reduce((a,c)=>a+advance(c,sp),0);
 if(s.decoration==='highlight')decoration(ctx,s,r,sp,width);
 let i=0,word=0;
 const rowSeed=r.idx*11917+3251;
 const drift=random(rowSeed+2)*6.28;
 for(const ch of r.text){
  const n=rowSeed+i++*37,adv=advance(ch,sp),a=word*143+rowSeed;
  if(ch===' '){word++;x+=adv*(1+(random(n)-.5)*v*.44);continue}
  const forms=alternates[pen.weight===700?1:0][ch];
  let choice=forms&&random(n+9)<Math.min(1,v*1.12)?Math.floor(random(n+7)*forms.length):0;
  const form=forms?.[choice] || ch;
  const slant=pen.slant+sp.style.slant+v*((random(a+12)-.5)*.14+(random(n+4)-.5)*.07);
  const stretch=pen.stretch*sp.style.stretch*(1+(random(n+3)-.5)*v*.17),scale=1+((random(a+5)-.5)*.12+(random(n+2)-.5)*.095)*v;
  const y=r.y+v*sp.size*(Math.sin(x/73+drift)*.066+Math.sin(x/31+drift)*.029+(random(n)-.5)*.066+(random(a+17)-.5)*.062);
  ctx.save();ctx.translate(x,y);ctx.rotate(((random(n+1)-.5)*.12+(random(a+11)-.5)*.075)*v);
  ctx.transform(stretch,0,-slant,scale,0,0);
  ctx.fillStyle=ctx.strokeStyle=sp.color;ctx.lineJoin='round';ctx.lineCap='round';
  const p=Math.max(.12,s.pressure+v*((random(n+5)-.5)*.45+(random(a+1)-.5)*.24));
  const opacity=Math.min(.99,pen.alpha*(.66+p*.45));
  ctx.globalAlpha=opacity;
  if(sp.script&&scriptForms[ch]){writeGlyph(ctx,ch,n,v,p,tool,opacity,sp.size,random)}else{
   ctx.font=textFont(pen,sp.size);
   if(form!==ch)ctx.scale(ctx.measureText(ch).width/(ctx.measureText(form).width||1),1);
   ctx.fillText(form,0,0);
   if(pen.stroke){
    ctx.lineWidth=pen.stroke*(.29+p)*sp.size/24;
    ctx.globalAlpha=opacity*.72;
    ctx.strokeText(form,0,0);
   }
   if(tool==='chisel'||tool==='fountain'){
    ctx.globalAlpha=opacity*.55;
    ctx.fillText(form,sp.size*(tool==='chisel'?.048:.016),-sp.size*.009);
   }
  }
  ctx.restore();x+=adv*(1+(random(n+6)-.51)*v*.09);
 }
 if(s.decoration!=='highlight')decoration(ctx,s,r,sp,width);
}
function paint(canvas,s,L,index,scale=2){
 canvas.width=Math.round(s.w*scale);canvas.height=Math.round(s.h*scale);const ctx=canvas.getContext('2d');ctx.scale(scale,scale);paper(ctx,s,L,index);for(const row of L.pages[index])inkLine(ctx,s,row);surface(ctx,s,index);
}
function paintPdfPage(canvas, sheet, book, index, scale, mode){
 if(mode==='original')return paint(canvas,sheet,book,index,scale);
 // The renderer knows the page bounds and lighting, so flatten them before
 // enhancing the ink. No desk pixels, cropped margins or perspective distortion.
 const flat={...sheet,light:false,texture:false,paper:sheet.paper==='cream'?'ruled':sheet.paper};
 paint(canvas,flat,book,index,scale);
 const context=canvas.getContext('2d');
 const pixels=context.getImageData(0,0,canvas.width,canvas.height);
 enhanceScan(pixels,mode==='gray');
 context.putImageData(pixels,0,0);
}
function render(){
 state=getState();
 for(const button of root.querySelectorAll('[data-pen]')){
  const card=button.querySelector('canvas'),ctx=card.getContext('2d');
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,65,36);
  inkLine(ctx,{...state,pen:button.dataset.pen,fs:32,ink:'#213c83'},{kind:'body',x:11,y:29,text:'Aa',idx:1});
 }
 layouts=layout(state);page=Math.min(page,layouts.pages.length-1);if($('scanPreview').checked)paintPdfPage($('preview'),state,layouts,page,2,$('scanMode').value);
 else paint($('preview'),state,layouts,page);
 $('pages').textContent='Page '+(page+1)+' of '+layouts.pages.length;$('previous').disabled=page===0;$('next').disabled=page===layouts.pages.length-1;
 $('dimensions').textContent=state.desc;$('count').textContent=(state.body.trim()?state.body.trim().split(/\s+/).length:0)+' words';
 $('fontSizeV').textContent=state.fs+' px';$('spacingV').textContent=state.line.toFixed(2)+'×';$('realismV').textContent=Math.round(state.variation*100)+'%';$('pressureV').textContent=Math.round(state.pressure*100)+'%';
 $('status').textContent=$('scanPreview').checked?'PDF preview':'● Live';$('paperwrap').style.width=(zoom*100)+'%';$('zoomLabel').textContent=zoom===1?'Fit':Math.round(zoom*100)+'%';
}
function schedule(){$('pdfStatus').textContent='';cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}
for(const el of root.querySelectorAll('input, textarea, select'))el.addEventListener('input',()=>{if(el.id==='ink')syncColors();schedule()},{signal});
function syncColors(){for(const b of root.querySelectorAll('[data-color]')){const selected=b.dataset.color===$('ink').value;b.classList.toggle('chosen',selected);b.setAttribute('aria-pressed',selected)}}
for(const b of root.querySelectorAll('[data-color]'))b.onclick=()=>{$('ink').value=b.dataset.color;syncColors();schedule()};
function selectPen(p){bodyPen=p;for(const b of root.querySelectorAll('[data-pen]')){const selected=b.dataset.pen===p;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',selected)}}
for(const b of root.querySelectorAll('[data-pen]'))b.onclick=()=>{selectPen(b.dataset.pen);schedule()};
$('previous').onclick=()=>{if(page>0){page--;render();$('desk').scrollTop=0}};
$('next').onclick=()=>{if(page<layouts.pages.length-1){page++;render();$('desk').scrollTop=0}};
$('zoomIn').onclick=()=>{zoom=Math.min(2,zoom+.25);schedule()};$('zoomOut').onclick=()=>{zoom=Math.max(.5,zoom-.25);schedule()};
$('shuffle').onclick=()=>{seed=(Math.random()*0x7fffffff)|0;schedule()};
$('clear').onclick=()=>{$('heading').value='';$('body').value='';page=0;schedule();$('body').focus()};
$('sample').onclick=()=>{$('heading').value=sample.heading;$('body').value=sample.body;page=0;schedule()};
$('reset').onclick=()=>{for(const [id,value] of Object.entries(defaults)){const e=$(id);if(e.type==='checkbox')e.checked=value;else e.value=value}selectPen('ball');syncColors();seed=4821;zoom=1;page=0;schedule()};
function downloadPage(){render();const c=document.createElement('canvas');paint(c,state,layouts,page,3);c.toBlob(blob=>{if(!blob){alert('Could not create image. Please try again.');return}const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='inkcraft-page-'+(page+1)+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)},'image/png')}
$('png').onclick=downloadPage;
$('pdf').onclick=async()=>{
 const button=$('pdf'), feedback=$('pdfStatus');
 if(button.disabled)return;
 const canvas=document.createElement('canvas');
 const controls=[button,$('shuffle'),$('reset'),$('print'),root.querySelector('.ink-fields')];
 try{
  render();
  const sheet=state, book=layouts, total=book.pages.length, mode=$('scanMode').value;
  controls.forEach(el=>{el.disabled=true});
  feedback.textContent='Preparing PDF…';
  const pdf=await combinedPdf(sheet.format,total,async index=>{
   if(signal.aborted)throw new Error('Editor closed');
   feedback.textContent=(mode==='original'?'Preparing page ':'Scanning page ')+(index+1)+' of '+total+'…';
   paintPdfPage(canvas,sheet,book,index,2.5,mode);
   const image=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94));
   return {image,width:canvas.width,height:canvas.height};
  });
  if(signal.aborted)return;
  const url=URL.createObjectURL(pdf);
  const link=document.createElement('a');
  link.href=url;
  link.download='inkcraft-notes.pdf';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  feedback.textContent='PDF ready · '+total+(total===1?' page':' pages');
 }catch(error){
  if(!signal.aborted)feedback.textContent='Could not create the PDF. Try again or use Print.';
 }finally{
  canvas.width=canvas.height=0;
  if(!signal.aborted)controls.forEach(el=>{el.disabled=false});
 }
};

$('print').onclick=()=>{render();const holder=$('printPages');holder.replaceChildren();let printStyle=document.getElementById('inkcraft-print');if(!printStyle){printStyle=document.createElement('style');printStyle.id='inkcraft-print';document.head.append(printStyle)}printStyle.textContent='@page {size:'+state.format+';margin:0}';for(let i=0;i<layouts.pages.length;i++){const c=document.createElement('canvas');paint(c,state,layouts,i,2.5);holder.append(c)}window.print()};
function clearPrint(){
 $('printPages').replaceChildren();
 document.getElementById('inkcraft-print')?.remove();
}
window.addEventListener('afterprint',clearPrint,{signal});
selectPen('ball');syncColors();
render();
return () => {
 controller.abort();
 cancelAnimationFrame(raf);
 clearPrint();
 for(const button of root.querySelectorAll('button'))button.onclick=null;
};
}
