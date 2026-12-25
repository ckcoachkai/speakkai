// Practice never stores audio. During a requested MP4, send one native
// sample-rate block with each analytical block for real-time encoding.
class LocalAudio extends AudioWorkletProcessor{
 constructor(){
  super();this.active=false
  this.port.onmessage=({data:d})=>{
   this.active=!!d.start;this.keep=!!d.encode;this.id=d.id;this.origin=d.origin
   this.phase=this.count=this.sum=this.index=this.offset=0
   this.block?.fill(0);this.full?.fill(0)
   this.block=new Float32Array(640)
   this.full=this.keep?new Float32Array(Math.ceil(sampleRate*.04)+2):null
  }
 }
 process(inputs,outputs){
  for(const out of outputs[0]||[])out.fill(0)
  if(!this.active||!inputs[0]?.length)return true
  const mono=inputs[0][0]
  for(let i=0;i<mono.length;i++){
   if(currentFrame+i<this.origin)continue
   const v=mono[i]
   if(this.keep)this.full[this.offset++]=v
   this.sum+=v;this.count++;this.phase+=16000
   if(this.phase>=sampleRate){
    this.phase-=sampleRate
    this.block[this.index++]=this.sum/this.count
    this.sum=this.count=0
    if(this.index===640){
     const b=this.block,pcm=this.full?.slice(0,this.offset)
     this.port.postMessage({id:this.id,t:Math.max(0,(currentFrame+i+1-this.origin)/sampleRate-.04),b,pcm},pcm?[b.buffer,pcm.buffer]:[b.buffer])
     this.index=this.offset=0;this.block=new Float32Array(640)
    }
   }
  }
  return true
 }
}
registerProcessor('stage-voice',LocalAudio)
