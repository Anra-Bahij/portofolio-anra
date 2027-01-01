// Kartu identitas gantung: bisa ditarik, lalu berayun kembali.
;(()=>{
const card=document.querySelector('.idcard'),strap=document.querySelector('.strap')
const still=matchMedia('(prefers-reduced-motion:reduce)')
const TOP=-40
let ax,rx,ry,x,y,vx=0,vy=0,drag=null,raf=0,last=0
function draw(){const dx=x-ax,dy=y-TOP,a=-Math.atan2(dx,dy)
strap.style.height=Math.hypot(dx,dy)+'px'
strap.style.transform=`translate(${ax-7}px,${TOP}px) rotate(${a}rad)`
card.style.transform=`translate(${x-50}px,${y-8}px) rotate(${a}rad)`}
function step(now){const dt=Math.min((now-last)/1000,.032);last=now
if(!drag){vx+=((rx-x)*30-vx*1.4)*dt;vy+=((ry-y)*120-vy*6)*dt;x+=vx*dt;y+=vy*dt}
draw()
raf=drag||Math.abs(rx-x)+Math.abs(ry-y)+Math.abs(vx)+Math.abs(vy)>.5?requestAnimationFrame(step):0}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function layout(){const w=document.documentElement.clientWidth
ax=w<760?w-38:w*.9;rx=ax-(w<760?18:24);ry=w<760?70:90
x=rx;y=ry;vx=vy=0;draw()}
card.onpointerdown=e=>{clearInterval(hint);card.setPointerCapture(e.pointerId);drag={dx:x-e.pageX,dy:y-e.pageY};vx=vy=0;wake()}
card.onpointermove=e=>{if(!drag)return
const nx=Math.max(50,Math.min(document.documentElement.clientWidth-50,e.pageX+drag.dx)),ny=Math.max(60,e.pageY+drag.dy)
vx=(nx-x)*12;vy=(ny-y)*12;x=nx;y=ny}
card.onpointerup=card.onpointercancel=()=>{drag=null;if(still.matches){x=rx;y=ry;vx=vy=0}wake()}
let width=innerWidth
addEventListener('resize',()=>{if(innerWidth!=width){width=innerWidth;layout()}})
layout()
if(!still.matches){x+=18;wake()}
// Goyangan kecil berkala sebagai petunjuk bisa ditarik; berhenti setelah kartu pertama kali disentuh.
const hint=setInterval(()=>{if(!still.matches){vx+=90;wake()}},3000)
})()
