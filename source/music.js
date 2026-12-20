// Both the synth and the visual envelopes use the audio clock.
let ctx, start, timer, tick=0
const step=60/96/4
const kicks=[0,6,10,14]
export function pulse(){
 if(ctx?.state!=='running') return 0
 const pos=(ctx.currentTime-start)/step
 if(pos<0)return 0
 return Math.exp(-4*Math.min(...kicks.map(k=>(pos+16-k)%16)))
}
export async function play(on){
 if(!on){clearInterval(timer);await ctx.suspend();return}
 ctx ||= new AudioContext()
 await ctx.resume()
 start ??= ctx.currentTime+.04
 function tone(t,f,a,d,type='sine',end=f){
   const o=ctx.createOscillator(),g=ctx.createGain()
   o.type=type
   o.frequency.setValueAtTime(f,t)
   o.frequency.exponentialRampToValueAtTime(end,t+Math.min(.11,d))
   g.gain.setValueAtTime(0,t)
   g.gain.linearRampToValueAtTime(a,t+.009)
   g.gain.exponentialRampToValueAtTime(.0001,t+d)
   o.connect(g).connect(ctx.destination)
   o.start(t);o.stop(t+d)
 }
 function queue(){
   tick=Math.max(tick,Math.floor((ctx.currentTime-start)/step))
   while(start+tick*step<ctx.currentTime+.18){
     const t=start+tick*step,i=tick%16,r=[55,43.654,65.406,49][Math.floor(tick/16)%4]
     if(kicks.includes(i)){
       tone(t,158,.43,.42,'sine',39)
       tone(t+.05,r,.23,.91,'triangle')
     }
     if(i===4||i===12) tone(t,270,.08,.17,'triangle',115)
     if(i%2===0||i===15)tone(t,7400,i%4===2?.023:.012,.052,'square',4200)
     if(i===0)for(let f of [4,6,9])tone(t,r*f,.038,3.8)
     const n=[2,5,9,12,15].indexOf(i)
     if(n>=0){
       const f=r*[12,18,16,12,9][n]
       tone(t,f,.054,.78);tone(t+step*3,f,.019,.7)
     }
     tick++
   }
 }
 queue();timer=setInterval(queue,50)
}
