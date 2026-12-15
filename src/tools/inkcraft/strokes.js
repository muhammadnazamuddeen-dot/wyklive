// Each entry gives the advance and the pen movements, with the baseline at 0.
const scriptForms={
a:[11,'M8 -8 C4 -13 -2 0 2 0 Q5 1 8 -9 Q6 3 11 -2'],
b:[11,'M1 0 Q2 -12 4 -16 C7 -19 4 -9 1 -3 C10 -19 12 0 3 0 Q1 -1 3 -2'],
c:[10,'M8 -7 C8 -14 -3 -2 2 0 Q5 1 10 -3'],
d:[12,'M8 -8 C3 -13 -2 0 2 0 Q6 0 10 -17 C11 -19 5 5 12 -2'],
e:[10,'M0 -4 C10 -5 8 -13 3 -8 C-2 -2 1 4 10 -3'],
f:[9,'M8 -14 C6 -20 2 -13 2 -3 C3 11 7 3 2 -2 M-1 -7 Q5 -8 9 -8'],
g:[11,'M8 -8 C3 -14 -3 2 3 0 Q6 -2 8 -9 C8 14 -5 8 0 5 Q4 2 11 -2'],
h:[12,'M1 0 Q2 -11 4 -16 C7 -19 3 -9 1 -1 C10 -18 9 -5 8 -2 Q8 1 12 -2'],
i:[6,'M2 -9 Q-1 4 6 -2 M3 -13 l.45 -.8'],
j:[6,'M3 -9 C4 8 -2 10 -4 5 M4 -13 l.5 -.6'],
k:[11,'M1 0 L3 -16 M9 -10 Q6 -6 1 -4 Q5 -6 7 -1 Q9 1 11 -1'],
l:[6,'M0 -6 C8 -17 4 -20 2 -14 Q-2 5 6 -2'],
m:[17,'M1 -9 L1 0 C4 -12 9 -13 6 0 C11 -14 14 -10 13 -3 Q12 1 17 -2'],
n:[12,'M1 -9 L1 0 C5 -13 10 -12 8 -3 Q7 2 12 -2'],
o:[11,'M7 -9 C3 -12 -2 -2 3 0 C9 2 11 -11 6 -9 Q7 -5 11 -6'],
p:[11,'M2 -9 Q2 0 1 7 M2 -4 C6 -14 12 -8 8 -3 Q5 1 2 -1'],
q:[11,'M8 -8 C3 -14 -3 2 3 0 Q7 -3 8 -9 L7 7 L10 3'],
r:[9,'M1 -9 L1 0 Q3 -12 8 -9'],
s:[9,'M8 -8 C6 -12 -2 -7 4 -5 C13 -1 2 2 0 -1'],
t:[8,'M4 -14 Q-1 5 8 -2 M-1 -8 L8 -9'],
u:[12,'M2 -9 Q-1 8 9 -9 Q6 4 12 -2'],
v:[11,'M1 -9 Q3 10 9 -9 Q9 -7 11 -7'],
w:[16,'M1 -9 Q1 10 7 -8 Q8 9 14 -9 Q14 -6 16 -7'],
x:[10,'M1 -9 L8 0 M9 -10 L0 0'],
y:[11,'M1 -9 Q0 7 8 -9 C8 10 -4 10 0 5 Q3 2 11 -2'],
z:[10,'M0 -8 Q4 -10 9 -9 L0 0 Q5 -2 10 0'],
A:[15,'M0 0 L8 -15 Q10 -18 13 0 M2 -5 L14 -6'],
B:[14,'M2 -14 L1 0 M0 -13 C12 -21 17 -10 3 -8 C17 -10 13 1 1 0'],
C:[14,'M13 -12 C12 -21 -3 -9 2 -2 Q6 3 13 -3'],
D:[15,'M2 -14 L2 0 M0 -14 C17 -20 18 -1 1 0'],
E:[13,'M12 -15 L2 -14 L1 0 L12 -1 M2 -7 L10 -8'],
F:[13,'M2 0 L3 -14 M0 -14 L13 -15 M1 -7 L10 -8'],
G:[15,'M13 -12 C7 -22 -5 -2 4 0 Q11 1 12 -7 L7 -6 M12 -7 L12 0'],
H:[15,'M3 -15 L1 0 M13 -15 L12 0 M1 -7 L13 -8'],
I:[8,'M1 -14 L8 -15 M5 -14 L3 0 M0 0 L7 -1'],
J:[11,'M1 -14 L11 -15 M8 -14 Q9 6 0 -2'],
K:[14,'M2 -15 L1 0 M13 -15 L2 -6 L12 0'],
L:[12,'M3 -15 L1 0 Q5 -1 12 -1'],
M:[18,'M1 0 L3 -15 L8 -4 L16 -15 L15 0'],
N:[15,'M1 0 L2 -15 L12 0 L14 -16'],
O:[16,'M9 -15 C0 -16 -3 1 6 0 C15 0 17 -16 9 -15'],
P:[13,'M2 -14 L1 0 M0 -13 C15 -22 17 -6 2 -6'],
Q:[16,'M9 -15 C0 -16 -3 1 6 0 C15 0 17 -16 9 -15 M9 -4 L15 2'],
R:[14,'M2 -14 L1 0 M0 -13 C14 -21 17 -7 3 -7 L13 0'],
S:[13,'M12 -13 C10 -18 -4 -10 6 -7 C19 -3 5 3 0 -2'],
T:[14,'M0 -14 Q7 -15 14 -15 M8 -15 L6 0'],
U:[15,'M2 -15 C-2 7 13 3 13 -15'],
V:[15,'M1 -15 L6 0 L14 -15'],
W:[20,'M1 -14 L4 0 L10 -13 L13 0 L19 -15'],
X:[14,'M1 -15 L12 0 M13 -15 L0 0'],
Y:[14,'M1 -15 L6 -7 L13 -15 M6 -7 L5 0'],
Z:[14,'M1 -14 L13 -15 L0 0 L13 -1']
};
const samples=new Map();
function pathsFor(ch){
 if(samples.has(ch))return samples.get(ch);
 const traces=scriptForms[ch][1].split('M').slice(1).map(segment=>{
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M'+segment);
  const len=path.getTotalLength(),steps=Math.max(2,Math.ceil(len/.56));
  return Array.from({length:steps+1},(_,i)=>{const pt=path.getPointAtLength(i*len/steps);return [pt.x,pt.y]});
 });
 samples.set(ch,traces);return traces;
}
function writeGlyph(c,ch,n,v,p,tool,alpha,size,random){
 const unit=size/24;c.scale(unit,unit);c.transform(1,0,-.115,1,0,0);
 const weight=({ball:1.24,fountain:1.38,gel:1.35,pencil:.92,fine:.84,brush:1.94,marker:2.32,chisel:2.58})[tool]*(.64+.57*p);
 const phase=random(n+18)*6.28,phase2=random(n+19)*6.28;
 for(const [j,trace] of pathsFor(ch).entries()){
  const points=trace.map(([x,y],k)=>[x+v*(.52*Math.sin(y*.32+phase)+.32*Math.sin(x*.46+phase2)+.055*Math.cos(k*1.7+n)),y+v*(.48*Math.sin(x*.37+phase)+.4*Math.cos(y*.31+phase2)+.05*Math.sin(k*1.3+n))]);
  const last=points.length-1;
  c.beginPath();
  const right=[];
  for(let k=0;k<=last;k++){
   const [x,y]=points[k],a=points[Math.max(k-1,0)],b=points[Math.min(k+1,last)],dx=b[0]-a[0],dy=b[1]-a[1],mag=Math.hypot(dx,dy)||1;
   const down=dy/mag,across=dx/mag;
   const flow=tool==='chisel'?.36+.74*Math.abs(.87*down+.49*across):tool==='brush'||tool==='fountain'?.77+.38*down:1+.075*down;
   const taper=last<5?1.26:Math.min(1,.62+k*.17,.29+(last-k)*.16);
   const r=weight*.5*flow*taper*(1+v*(.14*Math.sin(.27*k+phase)+.07*Math.cos(k*1.9+phase2)));
   c.lineTo(x-down*r,y+across*r);right.push([x+down*r,y-across*r]);
  }
  for(let k=last;k>=0;k--)c.lineTo(...right[k]);c.closePath();
  c.globalAlpha=Math.min(.99,alpha*(.98+.08*random(n+j+22)));c.fill();
  c.beginPath();for(const pt of points)c.lineTo(...pt);
  c.lineWidth=weight*(tool==='chisel'?.32:.41);c.globalAlpha=alpha*.58;c.stroke();
  if(tool==='ball'||tool==='pencil'){
   c.globalAlpha=alpha*.24;c.lineWidth=.21;c.translate(.26,.05);c.stroke();c.translate(-.26,-.05)
  }
 }
}
Object.assign(scriptForms,{
 '0':[12,'M7 -14 C1 -14 -2 1 5 0 C11 0 13 -15 7 -14'],
 '1':[8,'M0 -10 L5 -14 L4 0 M1 0 L8 0'],
 '2':[12,'M1 -11 C5 -19 17 -14 1 0 L11 -1'],
 '3':[11,'M0 -12 C10 -19 14 -11 4 -8 C15 -10 9 5 0 -1'],
 '4':[12,'M7 -15 L0 -5 L12 -6 M9 -12 L8 0'],
 '5':[11,'M11 -14 L3 -14 L1 -7 C11 -13 14 1 3 0 Q1 0 0 -1'],
 '6':[12,'M10 -14 C2 -15 -3 1 5 0 C11 0 13 -12 1 -6'],
 '7':[12,'M0 -13 L11 -14 Q6 -7 4 0 M3 -7 L10 -8'],
 '8':[12,'M6 -8 C18 -18 -6 -15 6 -8 C19 1 -8 3 6 -8'],
 '9':[12,'M10 -12 C6 -19 -3 -8 3 -6 Q7 -5 10 -13 Q10 -4 5 0'],
 '.':[5,'M1 -.8 l.5 .55'],',':[5,'M2 -1 Q2 1 0 3'],'-':[10,'M1 -5 L8 -5'],
 '?':[11,'M1 -11 C5 -18 16 -13 6 -7 Q4 -6 4 -4 M4 -.7 l.5 .5'],
 '!':[5,'M3 -14 L1 -4 M1 -.6 l.5 .5'],':':[5,'M2 -7 l.5 .5 M1 -.7 l.5 .5'],
 '+':[13,'M1 -6 L12 -7 M7 -12 L6 -1'],'=':[13,'M1 -8 L11 -9 M1 -4 L11 -5']
});

export {scriptForms, writeGlyph};
