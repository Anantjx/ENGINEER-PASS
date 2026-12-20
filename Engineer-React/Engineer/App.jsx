import React,{useEffect,useState,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import song from './mix.wav';
import portrait from './avatar.png';
import a from './ace0.png';
import b from './ace1.png';
import c from './ace2.png';

const bytes=Uint8Array.from(atob(song.split(',')[1]),c=>c.charCodeAt(0));
const audioUrl=URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
const profile={name:'Anant Jain',handle:'@anantjain',tag:'Turning ideas into reality.',
 skills:['Artificial Intelligence','Web Development','Creative Design','Entrepreneurship']};
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>1-(1-clamp(x))**3;
const bounce=x=>1+2.7*(clamp(x)-1)**3+1.7*(clamp(x)-1)**2;

function Badge({p}){
 // All timings are fractions of one scroll journey.
 function enter(start,x=0,y=0,angle=0,pop=false){
  const u=clamp((p-start)/.155),v=pop?bounce(u):ease(u);
  return {opacity:clamp(u*4),transform:'translate('+x*(1-v)+'px,'+y*(1-v)+'px) rotate('+angle+'deg) scale('+(pop?v:1)+')'};
 }
 return <article style={{transform:'rotate('+(-5*(1-ease(p/.25))+Math.sin(p*Math.PI*4)*(1-p)*2)+'deg)'}}>
  <div className="hole"/>
  <header><b>AJ<span>.</span></b><small>LIMITED EDITION</small></header>
  <div className="photo">
   <h1 style={{clipPath:'inset(0 '+100*(1-clamp((p-.04)/.22))+'% 0 0)'}}>CREATOR</h1>
   {[a,b,c].map((src,i)=><img key={i} alt="" className="ace" src={src} style={{left:10+i*41,top:117-i*18,...enter(.135+i*.051,-350,80, -26+i*16)}}/>)}
   <div className="halo" style={{opacity:ease((p-.27)/.09),scale:.5+.5*bounce((p-.27)/.15)}}/>
   <img alt="AI avatar" className="avatar" src={portrait} style={enter(.275,140,130,0,true)}/>
   {Array.from({length:18},(_,i)=>{
    const angle=i*Math.PI/9,t=clamp((p-.335)/.155),r=65+ease(t)*(144+i%4*22);
    return <i key={i} className="spark" style={{opacity:Math.sin(Math.PI*t),transform:'translate('+Math.cos(angle)*r+'px,'+Math.sin(angle)*r+'px) rotate('+angle+'rad)'}}/>
   })}
   <div className="shine" style={{left:(clamp((p-.403)/.145)*165-35)+'%'}}/>
   <div className="tape" style={enter(.42,-350,30,-9,true)}>#ANANT</div>
   <div className="star" style={{...enter(.365,350,-40,0,true),rotate:(-12+260*(1-ease((p-.365)/.19)))+'deg'}}><i/>VISIONARY</div>
  </div>
  <section>
   <h2 style={{clipPath:'inset(0 '+(100-10*Math.floor(10*clamp((p-.46)/.155)))+'% 0 0)'}}>{profile.name}<span>.</span></h2>
   <div className="role" style={enter(.525,-390)}><b>&lt;/&gt;</b> I am a Software Engineer<span>_</span></div>
   <p style={enter(.58,380)}>{profile.tag}</p>
   <div className="skills">{profile.skills.map((skill,i)=><div key={skill} style={enter(.645+i*.048,i%2?440:-440)}><em>0{i+1}</em>{skill}</div>)}</div>
   <footer style={enter(.825,0,120)}><strong>{profile.handle}</strong><div className="barcode"/></footer>
  </section>
 </article>
}
function App(){
 const [light,setLight]=useState(false),[p,setP]=useState(0),[scale,setScale]=useState(1);
 const timer=useRef(0),audio=useRef(null);
 const [playing,setPlaying]=useState(false),[muted,setMuted]=useState(false);
 const range=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);
 function stop(){
  cancelAnimationFrame(timer.current);
  audio.current?.pause();
  setPlaying(false);
 }
 function play(){
  stop();
  const track=audio.current;
  track.currentTime=0;
  track.play().catch(()=>setPlaying(false));
  setPlaying(true);
  function tick(){
   const t=clamp(track.currentTime/10);
   window.scrollTo(0,t*range());
   if(t<1)timer.current=requestAnimationFrame(tick);
  }
  tick();
 }
 useEffect(()=>{
  history.scrollRestoration='manual';
  const scroll=()=>setP(clamp(scrollY/range()));
  const resize=()=>{setScale(Math.min((innerWidth-32)/440,innerHeight/846,1.35));scroll()};
  const onTouch=e=>{if(!e.target.closest('button'))stop()};
  const onKey=e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key))stop()};
  const events={resize,scroll,wheel:stop,touchmove:onTouch,keydown:onKey};
  Object.entries(events).forEach(([e,fn])=>window.addEventListener(e,fn,{passive:true}));
  window.scrollTo(0,range());resize();
  return ()=>{cancelAnimationFrame(timer.current);Object.entries(events).forEach(([e,fn])=>window.removeEventListener(e,fn))};
 },[]);
 return <main className={light?'light':''}>
  <div className="stage" style={{transform:'translate(-50%,-50%) scale('+scale+')'}}>
   <Badge p={p}/>
   <div className="strap">
    <button role="switch" aria-label="Light mode" aria-checked={light} onClick={()=>setLight(!light)}>
     <svg viewBox="0 0 24 24"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>
     <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>
    </button>
    <div className="metal"/>
   </div>
   <audio ref={audio} muted={muted} preload="auto" src={audioUrl} onEnded={stop}/>
   <aside><button className="music" onClick={play}>{playing?'↻ REPLAY':muted?'▶ PLAY':'♫ PLAY WITH MUSIC'}</button><div className="line"><i style={{width:p*100+'%'}}/></div><button aria-pressed={muted} onClick={()=>setMuted(!muted)}>{muted?'UNMUTE':'MUTE'}</button></aside><div className="hint">↕ SCROLL TO SCRUB</div>
  </div>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
