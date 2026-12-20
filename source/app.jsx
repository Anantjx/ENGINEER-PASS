import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Moon,Sun,Maximize,Minimize,Mouse,ChevronDown,ChevronUp} from 'lucide-react'
import avatar from './creator.png'
import {play,pulse} from './music'

const scenes=['Turning ideas into reality.','Artificial Intelligence','Web Development','Creative Design','Entrepreneurship']
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function jump(i){window.scrollTo({top:i*innerHeight,behavior:reduced?'instant':'smooth'})}
function Badge({scene}){
 return <article aria-label="Anant Jain, Software Engineer">
  <div className="strap"><i>✳</i><b/></div>
  <div className="top"><strong>AJ<em>.</em></strong><div className="slot"/>LIMITED EDITION</div>
  <div className="hero" style={{backgroundImage:'url('+avatar+')'}} role="img" aria-label="Creator portrait with playing cards, #Anant and Visionary stickers">
   <div className="cards"/><div className="sticker"/>
  </div>
  <div className="details">
   <h1>Anant Jain<em>.</em></h1>
   <div className="role" key={scene} style={{'--n':scenes[scene].length}}>{scenes[scene]}</div>
   <div className="skills">{scenes.slice(1).map((s,i)=><button key={s} aria-pressed={scene===i+1} onClick={()=>jump(scene===i+1?0:i+1)}><small>0{i+1}</small>{s}</button>)}</div>
   <div className="bottom">@anantjain<div className="barcode"/></div>
  </div>
 </article>
}
function App(){
 const [light,theme]=useState(true),[sound,audio]=useState(false),[scene,change]=useState(0),[full,expand]=useState(false)
 const stage=useRef(), dust=useRef()
 useEffect(()=>{
 let x=0,y=0,p=0,v=0,a=0,b=0,frame,last=performance.now(),index=0,prev=0
 const c=dust.current,g=c.getContext('2d'),particles=[]
 function resize(){c.width=innerWidth;c.height=innerHeight}
 function move(e){x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
 function reset(){x=y=0}
 function sync(){expand(!!document.fullscreenElement)}
 function burst(count){
   for(let i=0;i<count;i++){
    const angle=Math.random()*6.28,speed=110+Math.random()*290
    particles.push({x:c.width/2,y:c.height*.52,dx:Math.cos(angle)*speed,dy:Math.sin(angle)*speed,t:1})
   }
 }
 function update(now){
   const dt=Math.min(.033,(now-last)/1000);last=now
   const goal=Math.min(4,Math.max(0,scrollY/innerHeight))
   v+=((goal-p)*105-v*15)*dt;p+=v*dt
   a+=(x-a)*dt*6;b+=(y-b)*dt*6
   const beat=pulse(),next=Math.round(reduced?goal:p)
   if(next!==index){index=next;change(next);if(!reduced)burst(75)}
   if(!reduced&&beat>.6&&prev<.4)burst(14)
   prev=beat
   const swing=Math.sin(p*Math.PI/2),lift=Math.sin(p*Math.PI)
   const style=stage.current.style
   if(!reduced)for(const [k,val] of Object.entries({beat,x:a,y:b,swing,lift,spin:Math.min(1,Math.max(-1,v/5))}))style.setProperty('--'+k,val.toFixed(3))
   g.clearRect(0,0,c.width,c.height)
   for(let i=particles.length-1;i>=0;i--){
    const q=particles[i];q.t-=dt*.84
    if(q.t<=0){particles.splice(i,1);continue}
    q.x+=dt*q.dx;q.y+=dt*q.dy;q.dy+=dt*70
    g.fillStyle=i%3?'#ceff40':'#fff';g.globalAlpha=q.t;g.fillRect(q.x,q.y,2,2)
   }
   frame=requestAnimationFrame(update)
 }
 resize();frame=requestAnimationFrame(update)
 const handlers={pointermove:move,pointerout:reset,resize,fullscreenchange:sync}
 for(const [k,h] of Object.entries(handlers))window.addEventListener(k,h)
 return ()=>{cancelAnimationFrame(frame);for(const [k,h] of Object.entries(handlers))window.removeEventListener(k,h)}
 },[])
 return <>
 {scenes.map(s=><section key={s}/>)}
 <main className={light?'light':''} ref={stage}>
 <canvas ref={dust}/>
 <header>
 <svg className="logo" viewBox="0 0 61 36" aria-label="AJ"><path fill="currentColor" d="M0 34L19 2H30L39 34H29L23 12L11 34ZM34 2H60L53 25Q50 35 41 34L39 26Q43 27 44 22L48 10H36Z"/><circle fill="var(--accent)" cx="20" cy="30" r="4"/></svg>
 <button className="sound" aria-pressed={sound} onClick={async()=>{await play(!sound);audio(!sound)}}><span>{[6,13,19,10,15,7].map((h,i)=><i key={i} style={{height:h,animationDelay:-i*.13+'s'}}/>)}</span>Sound {sound?'on':'off'}</button>
 <button aria-label={light?'Dark mode':'Light mode'} onClick={()=>theme(!light)}>{light?<Moon/>:<Sun/>}</button>
 </header>
 <Badge scene={scene}/>
 <footer>
 <nav><strong>0{scene+1}</strong>{scenes.map((s,i)=><button key={s} aria-label={s} aria-current={scene===i} onClick={()=>jump(i)}/>)}05</nav>
 <button className="scroll" onClick={()=>jump((scene+1)%5)}><Mouse/>{scene===4?'Back to top':'Scroll to explore'}{scene===4?<ChevronUp/>:<ChevronDown/>}</button>
 {document.fullscreenEnabled&&<button aria-label="Toggle fullscreen" onClick={()=>full?document.exitFullscreen():document.documentElement.requestFullscreen()}>{full?<Minimize/>:<Maximize/>}</button>}
 </footer>
 </main></>
}
createRoot(document.getElementById('root')).render(<App/>)
