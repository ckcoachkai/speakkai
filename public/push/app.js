(()=>{
'use strict';
const modules = Object.create(null);
const documents = typeof Speak60Library==='undefined'?null:Speak60Library;
async function readLocal(url) {
  const data = documents[url.split('?')[0]];
  if(data === undefined) throw Error('Missing bundled document: '+url);
  return {ok:true, json:async()=>data};
}
modules["audio.js"] = (()=>{
// Audio assets are recordings. Queue the cues on the audio clock for stable timing.
let ctx, enabled=true, report, generation=0;
const files=typeof Speak60Sounds==='undefined'?{}:Speak60Sounds;
const media={},decoded={},nodes=new Set(),timeouts=new Set();
function decode(key){
 if(!decoded[key]){
   const url=files[key],bytes=atob(url.slice(url.indexOf(',')+1));
   const raw=new Uint8Array(bytes.length);
   for(let i=0;i<bytes.length;i++)raw[i]=bytes.charCodeAt(i);
   // A synchronous decoder failure must not interrupt the spin or timer.
   decoded[key]=Promise.resolve().then(()=>ctx.decodeAudioData(raw.buffer)).catch(()=>null);
 }
 return decoded[key];
}
function setAudio(on,notify){
 enabled=on;report=notify;
 if(!on)quiet();
}
function unlock(){
 if(!enabled)return;
 try{
   const Context=window.AudioContext||window.webkitAudioContext;
   if((!ctx||ctx.state==="closed")&&Context){
     ctx=new Context();
     for(const key of Object.keys(decoded))delete decoded[key];
   }
   if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});
 }catch{}
}
function quiet(){
 generation++;
 for(const node of nodes){try{node.stop();node.disconnect()}catch{}}
 nodes.clear();
 for(const t of timeouts)clearTimeout(t);
 timeouts.clear();
 for(const clip of Object.values(media))clip.pause();
}
function play(key){schedule([{key,delay:0}])}
function schedule(events){
 quiet();
 if(!enabled)return;
 unlock();
 const id=generation,started=performance.now();
 const valid=()=>id===generation&&enabled;
 for(const {key,delay} of events){
  if(!files[key])continue;
  const left=()=>delay+started-performance.now();
  function fallback(){
   if(!valid())return;
   const run=()=>{
    if(!valid()||(key!=='drum'&&left() < -450))return;
    const clip=media[key]??=new Audio(files[key]);
    clip.loop=key==='drum';
    clip.currentTime=key==='drum'?Math.min(Math.max(0,-left()/1000),clip.duration||0):0;
    clip.play().catch(()=>{if(valid())report?.('Sound unavailable. Check your device volume.')});
   };
   if(left()>0)timeouts.add(setTimeout(run,left()));else run();
  }
  if(!ctx){fallback();continue}
  decode(key).then(async buffer=>{
   if(!valid())return;
   if(!buffer){fallback();return}
   if(ctx.state!=='running')await Promise.race([ctx.resume().catch(()=>{}),new Promise(r=>setTimeout(r,200))]);
   if(!valid())return;
   if(ctx.state!=='running'){fallback();return}
   if(key!=='drum'&&left() < -450)return;
   const node=ctx.createBufferSource();
   node.loop=key==='drum';node.buffer=buffer;node.connect(ctx.destination);nodes.add(node);
   node.onended=()=>{nodes.delete(node);node.disconnect()};
   node.start(ctx.currentTime+Math.max(0,left())/1000,key==='drum'?Math.max(0,-left())/1000:0);
  }).catch(fallback);
 }
}

return {play,quiet,schedule,setAudio,unlock};
})();
modules["reveal.js"] = (()=>{
const {play,quiet} = modules["audio.js"];
const reel=document.getElementById('reel');
const result=document.getElementById('result');
const colors=['#ff5148','#4286ff','#ffdf2b','#30d489','#b28bff','#ff9b3a','#ff82b5','#32cdd5'];
// A shuffled five-color ring fits the twenty pre-rendered rows exactly.
// It starts with the landing hue, so its last passing row is always different.
// Avoid grouping the two warm reds or the two blues consecutively.
function rowPalette(end){
 const other=colors.filter((_,i)=>i!==end);
 for(let i=other.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [other[i],other[j]]=[other[j],other[i]];
 }
 const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
 const contrast=(a,b)=>Math.hypot(...rgb(a).map((c,i)=>c-rgb(b)[i]));
 const order=[colors[end]];
 while(order.length<5){
   const score=c=>Math.min(contrast(order.at(-1),c),order.length===4?contrast(c,order[0]):Infinity);
   const usable=other.filter(c=>score(c)>=155);
   const next=usable[0]??other.sort((a,b)=>score(b)-score(a))[0];
   order.push(next);other.splice(other.indexOf(next),1);
 }
 return order;
}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
// A rapid continuous scroll, with a longer last step for the landing.

let landing=Math.floor(Math.random()*colors.length);
function colorPrompt(){
 // Pick once, before drawing. The colored result is the last card in the reel.
 landing=(landing+1+Math.floor(Math.random()*(colors.length-1)))%colors.length;
 result.style.background=colors[landing];
}
let finish;

function skipReveal(){
 if(!finish)return false;
 finish();return true;
}

function candidate(card,color){
 const item=document.createElement('div');
 item.className='candidate';
 item.setAttribute('aria-hidden','true');
 item.style.background=color;
 const label=document.createElement('span');
 label.textContent=card.text;
 if(card.pinyin)item.lang='zh-Hans';
 item.append(label);
 const length=card.text.length;
 const scale=card.pinyin?18:length>48?6.4:length>27?8.4:length>13?11:14;
 item.style.setProperty('--scale',scale+'cqw');
 return item;
}

function fitCards(cards){
 // Measure all labels together so even long concepts stay on whole words.
 const sizes=cards.map(card=>{
  const label=card.firstElementChild;
  const ratio=Math.max(1,label.scrollWidth/label.clientWidth,label.offsetHeight/(card.clientHeight*.88));
  return ratio>1?parseFloat(getComputedStyle(card).fontSize)*.98/ratio:null;
 });
 cards.forEach((card,i)=>{if(sizes[i])card.style.fontSize=sizes[i]+'px'});
}

// Measure individual words at one size. Reuse these widths across candidate
// line counts, including the fallbacks for Chinese and single long words.
function bestLines(words,widths,space,w,h,design){
 const {maxRows,span,inset,orphan,leading}=design;
 let best;
 const width=w*span;
 const n=words.length;
 const total=widths.reduce((a,x)=>a+x,0)+space*(n-1);
 for(let count=1;count<=Math.min(n,maxRows);count++){
  const heightCap=h*inset/(1+(count-1)*leading);
  if(best&&heightCap<=best.value)break;
  let start=0,remain=total;
  const lines=[],lengths=[];
  for(let line=0;line<count;line++){
   const rows=count-line,goal=(remain-space*(rows-1))/rows;
   let end=start+1,length=widths[start];
   while(end<n-rows+1){
    const x=length+space+widths[end];
    if(rows>1&&Math.abs(x-goal)>Math.abs(length-goal))break;
    length=x;end++;
   }
   lengths.push(length);lines.push(words.slice(start,end).join(' '));
   remain-=length+space;start=end;
  }
  const longest=Math.max(...lengths),shortest=Math.min(...lengths);
  const size=Math.min(width/Math.max(.01,longest),heightCap,h*.72,w*.16);
  const value=size*(1-orphan*(1-shortest/longest));
  if(!best||value>best.value)best={lines,lengths,size,value,leading};
 }
 return best;
}
const reelDesign={"maxRows":4,"span":0.92,"inset":0.91,"orphan":0.115,"leading":1.055};
// Render a small bank of reusable strips. Four prompts cross together so
// the screen advances about 1/5 of its height per frame instead of almost 1.
function makeStrip(w,h,pick,band,widths){
 const strip=document.createElement('canvas');
 strip.width=w;strip.height=h;
 const g=strip.getContext('2d');
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 const stops=[0,.25,.5,.75,1].map(f=>Math.round(f*h));
 for(let j=0;j<4;j++){
   const text=pick().text.trim().replace(/\s+/g,' ');
   const top=stops[j],height=stops[j+1]-top;
   g.fillStyle=band[j];g.fillRect(0,top,w,height);
   g.fillStyle='#111';g.fillRect(0,top,w,Math.max(1,Math.round(h/400)));
   const max=w*reelDesign.span;
   g.font='900 100px Inter,Arial,Han,sans-serif';
   const measure=part=>{
     if(!widths.has(part))widths.set(part,g.measureText(part).width/100);
     return widths.get(part);
   };
   const words=text.split(' ');
   const {size,lines,leading}=bestLines(words,words.map(measure),measure(' '),w,height,reelDesign);
   g.font='900 '+size+'px Inter,Arial,Han,sans-serif';
   g.save();g.beginPath();g.rect(0,top,w,height);g.clip();
   g.lineWidth=size*.093;g.strokeStyle='#fff';g.fillStyle='#111';
   lines.forEach((line,k)=>{
     const y=top+height/2+(k-(lines.length-1)/2)*size*leading;
     g.strokeText(line,w/2,y,max);g.fillText(line,w/2,y,max);
   });
   g.restore();
 }
 return strip;
}
function reveal(pool,chosen,settings,onFinish){
 const duration=settings.spin*1000;
 const available=pool.filter(c=>c.id!==chosen.id);
 if(!duration||!available.length){onFinish();return}
 let deck=[],frame,timeout;
 const pick=()=>{
   if(!deck.length)deck=available.slice();
   return deck.splice(Math.floor(Math.random()*deck.length),1)[0];
 };
 const complete=()=>{
   if(finish!==complete)return;
   finish=null;cancelAnimationFrame(frame);clearTimeout(timeout);
   reel.replaceChildren(result);result.style.transform='';
   result.removeAttribute('aria-hidden');quiet();onFinish();
 };
 finish=complete;
 result.setAttribute('aria-hidden','true');
 play('drum');
 const canvas=document.createElement('canvas');
 const palette=rowPalette(landing);
 const ctx=canvas.getContext('2d',{alpha:false});
 if((reduced.matches&&!settings.motion)||!ctx){
   const count=Math.min(4,settings.spin,available.length);
   const show=i=>{
     if(finish!==complete)return;
     if(i===count){complete();return}
     const card=candidate(pick(),palette[i+1]);
     reel.replaceChildren(card,result);fitCards([card]);
     timeout=setTimeout(()=>show(i+1),duration/count);
   };
   show(0);return;
 }
 const scale=Math.min(window.devicePixelRatio||1,1.6,1050/reel.clientWidth,700/reel.clientHeight);
 const widths=new Map();
 const w=canvas.width=Math.max(1,Math.round(reel.clientWidth*scale));
 const h=canvas.height=Math.max(1,Math.round(reel.clientHeight*scale));
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 canvas.setAttribute('aria-hidden','true');
 // Strips pass the viewport in descending order (0,4,3,2,1).
 const strips=Array.from({length:5},(_,n)=>{
   const band=Array.from({length:4},(_,j)=>palette[(4*(5-n)+j)%5]);
   return makeStrip(w,h,pick,band,widths);
 });
 result.style.transform='translateY(100%)';reel.prepend(canvas);
 // Preserve the fast preset's 50.6 prompts/s. Integrate a linear brake
 // during only the last half second, independently of display refresh.
 const rate=settings.speed/(2*.79*1000);
 const start=performance.now();
 const paint=now=>{
   if(finish!==complete)return;
   const elapsed=Math.max(0,now-start),left=duration-elapsed;
   if(left<=0){complete();return}
   const distance=rate*(left>500?left-250:left*left/1000);
   const n=Math.ceil(distance),y=Math.round((distance-n)*h);
   ctx.drawImage(strips[n%5],0,y);
   if(n>1)ctx.drawImage(strips[(n-1)%5],0,y+h);
   else{ctx.fillStyle=colors[landing];ctx.fillRect(0,y+h,w,-y);}
   if(distance<=1)result.style.transform='translateY('+distance*100+'%)';
   frame=requestAnimationFrame(paint);
 };
 paint(start);
 timeout=setTimeout(complete,duration+80);
}

return {colorPrompt,reveal,skipReveal};
})();
modules["icons.js"] = (()=>{
const shapes={
 analogies:'<path d="M3 8h18l-4-4m4 12H3l4 4"/>',
 quotes:'<path d="M4 6h6v7l-4 5H4l3-5H4zM14 6h6v7l-4 5h-2l3-5h-3z"/>',
 hypothetical:'<path d="M12 21v-6m0 0L5 8V3m7 12 7-7V3M2 6l3-3 3 3m8 0 3-3 3 3"/>',
 timer:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v4m6 2 2-2m-8 8 3-3"/>',
 bookmark:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4z"/>',
 history:'<path d="M3 4v5h5M3 9a9 9 0 1 1 0 6M12 7v5l3 2"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q3.5 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 deck:'<path d="M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>',
 play:'<path d="M6 4.5q0-1.4 1.5-.5l12 7q1.6 1 0 2l-12 7q-1.5.9-1.5-.5Z" fill="currentColor"/>',
 shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3.4-1.6 5-3.5M14 9.5C15.5 7.5 17 6 19 6h2m-3-3 3 3-3 3"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>',
 concepts:'<path d="M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zm1 4h4M12 17v-6m-2-1 2 2 2-2"/>',
 society:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 random:'<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M8 8h.1M16 16h.1M12 12h.1"/>',
 weird:'<path d="M10 3q.5 8 8 9-7.5 1-8 9-.5-8-8-9 7.5-1 8-9ZM19 2v6m-3-3h6"/>',
 china:'<path d="M4 8h16l-8-5zM2 14h20l-10-5zM6 14v6h12v-6M3 21h18M12 3V1"/>',
 slang:'<path d="M3 17V6q0-3 3-3h12q3 0 3 3v9q0 3-3 3H9l-6 3zM7 8h10M7 13h6"/>',
 chengyu:'<path d="M4 6h13M10 3v3M6 10q3 5 7 7m1-11q-2 9-11 13M14 21l4-10 4 10m-6-3h4"/>',
 explain:'<path d="M4 4q5-1 8 2 3-3 8-2v15q-5-1-8 2-3-3-8-2zM12 6v15"/>',
 stories:'<path d="M5 21h14V3H5zM3 8h4m-4 4h4m-4 4h4m3-9h5"/>',
 choices:'<path d="M12 21v-7L5 7m0 5V5h7m0 9 7-7m-7-2h7v7"/>',
 whatif:'<circle cx="12" cy="12" r="10"/><path d="M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.1"/>',
 table:'<rect x="3" y="4" width="18" height="14" rx="4"/><path d="m7 21 4-3M8 9h8m-8 4h5"/>',
 connection:'<path d="M12 21 4 13C-2 6 7-1 12 6c5-7 14 0 8 7z"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
const icon=name=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+shapes[name]+'</svg>';
document.querySelectorAll('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));

return {icon};
})();
modules["timing.mjs"] = ({speech,prep})=>{
const SPEECH=speech*1000, ROUND=SPEECH+prep*1000;
// Show all five seconds. Sound only the last three of each countdown.
const points=[SPEECH+3000,SPEECH+2000,SPEECH+1000,3000,2000,1000,0];
function cues(ms){
 return points.filter(t=>t<ms)
  .map(t=>({key:t===0?'end':'tick',delay:ms-t}));
}
function clockReadout(ms){
 const prep=ms>SPEECH,seconds=Math.ceil((prep?ms-SPEECH:ms)/1000);
 return {prep,seconds,label:prep?String(seconds):String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')};
}

return {ROUND,SPEECH,clockReadout,cues};
};
modules["million.js"] = (()=>{
// Stable question numbers. Each deck contains 100 subjects, 50 or 100 contexts
// and 10 questions. Only materialize the cards a speaker actually sees.

const fill=(frame,a,b)=>frame.replace('{a}',a).replace('{b}',b);
const key=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const pick=size=>Math.floor(Math.random()*size);

function makeCollection(decks){
 const contexts=decks[0].b.length;
 const stride=100*contexts,perDeck=stride*10;
 const total=decks.length*perDeck;
 const offsets=new Map(decks.map((deck,i)=>[deck.id,i*perDeck]));
 const index=decks.map(({a,b,frames,name})=>({
   a:a.map(parts=>key(parts.join(' '))),b:b.map(parts=>key(parts.join(' '))),
   frames:frames.map(pair=>key(name+' '+pair.slice(0,2).join(' ').replace(/\{[ab]\}/g,' ')))
 }));
 function at(n){
   if(!Number.isInteger(n)||n<1||n>total)return null;
   const i=n-1,deck=decks[Math.floor(i/perDeck)];
   const subject=deck.a[i%100],context=deck.b[Math.floor(i/100)%contexts];
   const frame=deck.frames[Math.floor(i/stride)%10];
   return {id:'m'+n,serial:n,group:deck.id,text:fill(frame[0],subject[0],context[0]),
     en:frame[2],zh:fill(frame[1],subject[1],context[1]),
     def:[subject[2],context[2]].filter(Boolean).join(' '),pinyin:'',equivalent:''};
 }
 function draw(group,excluded){
   const size=group==='all'?total:perDeck;
   const base=offsets.get(group)||0;
   // Vary the wording and subject across consecutive takes, even when
   // practicing just one category. Keep a bounded fallback for a full deck.
   const recent=Array.from(excluded).slice(-3).map(id=>Number(id.slice(1))-1);
   for(let attempt=0;attempt<24;attempt++){
     const i=base+pick(size);
     if(excluded.has('m'+(i+1)))continue;
     if(recent.some(r=>Math.floor(r/perDeck)===Math.floor(i/perDeck)&&
       (r%100===i%100||Math.floor(r/100)%contexts===Math.floor(i/100)%contexts||
        Math.floor(r/stride)===Math.floor(i/stride))))continue;
     return at(i+1);
   }
   const start=pick(size);
   for(let i=0;i<size;i++){
     const n=base+(start+i)%size+1;
     if(!excluded.has('m'+n))return at(n);
   }
   return at(base+start+1);
 }
 function preview(group,winner){
   const exclude=new Set([winner.id]),batch=[];
   for(let i=0;i<16;i++){
     const choice=draw(group,exclude);
     exclude.add(choice.id);batch.push(choice);
   }
   return batch;
 }
 // Look up exact numbers directly. For keywords, match the individual
 // components and combine only matching slots, in a varied, stable order.
 function search(query,limit=121){
   const q=key(query.trim());
   if(/^#?[\d,]+$/.test(q)){
     const match=at(Number(q.replace(/[#,]/g,'')));
     return match?[match]:[];
   }
   const tokens=[...new Set(q.split(/\s+/).filter(Boolean))];
   if(!tokens.length||tokens.length>30)return [];
   const cover=text=>tokens.reduce((mask,t,k)=>text.includes(t)?mask|(1<<k):mask,0);
   const all=(1<<tokens.length)-1;
   const matches=[];
   for(const [di,deck] of index.entries()){
     const aa=deck.a.map(cover),bb=deck.b.map(cover),ff=deck.frames.map(cover);
     const mask=arr=>arr.reduce((x,y)=>x|y,0);
     const ma=mask(aa),mb=mask(bb),mf=mask(ff);
     if((ma|mb|mf)!==all)continue;
     const found=[];
     // Visit different subjects first. Each step is coprime to its
     // respective list length, so every combination is reachable once.
     for(let k=0;k<10&&found.length<limit;k++){
       for(let j=0;j<contexts&&found.length<limit;j++){
         for(let i=0;i<100&&found.length<limit;i++){
           const a=(37*i+di)%100;
           const b=(i*13+j*17+di)%contexts;
           const f=(i+j+k*3+di)%10;
           if((aa[a]|bb[b]|ff[f])===all)found.push(1+di*perDeck+f*stride+b*100+a);
         }
       }
     }
     if(found.length)matches.push(found);
   }
   const output=[];
   for(let j=0;j<limit&&output.length<limit;j++){
     for(const deck of matches){
       if(j<deck.length)output.push(at(deck[j]));
       if(output.length===limit)break;
     }
   }
   return output;
 }
 return {at,draw,preview,search,total,perDeck};
}

return {makeCollection};
})();
modules["app.js"] = (()=>{
const {colorPrompt,reveal,skipReveal} = modules["reveal.js"];
const {unlock,play,schedule,quiet,setAudio} = modules["audio.js"];
const {icon} = modules["icons.js"];
const defaults={spin:5,speed:20,prep:5,speech:60,auto:true,sound:true,motion:false};
const choices={spin:[0,1,2,3,4,5,6,7,8,9,10],speed:[13,20,26],prep:[0,3,5,10,15,30,60],speech:[15,30,45,60,90,120,180,300]};
const settings={...defaults},key='speak60.settings.v1';
try{
 const saved=JSON.parse(localStorage.getItem(key));
 for(const k of Object.keys(defaults)){
   if(choices[k]?choices[k].includes(saved?.[k]):typeof saved?.[k]==='boolean')settings[k]=saved[k];
 }
}catch{}
let {SPEECH,ROUND,cues,clockReadout}=modules["timing.mjs"](settings);
let toastTimer;
const $=id=>document.getElementById(id), body=document.body;
const params=new URLSearchParams(location.search);
const edition2=params.get('edition')==='2';
function retrieve(k){try{return localStorage.getItem(k)}catch{return null}}
function storePref(k,v){try{localStorage.setItem(k,String(v))}catch{}}
const validMode=mode=>['simple','harder','q'].includes(mode);
const requested=validMode(params.get('level'))?params.get('level'):retrieve('speak60.level');
const validGrade=n=>Number.isInteger(n)&&n>=1&&n<=13;
const gradeParam=params.get('grade');
// The shared Q link always opens the grade chooser. A normal return visit
// restores the previous grade. Explicit grade links go straight to practice.
const firstGrade=gradeParam==='adults'?13:Number(gradeParam??(params.get('level')==='q'?0:retrieve('speak60.grade')));
const gradeLabel=n=>n===13?'Adults':'Grade '+n;
let level='',grade=0,simple=false,qMode=false,expanded=false,allLabel,prefix,collection,groups,groupsById,library;
const page=(v2,mode,g)=>'?'+(v2?'edition=2&':'')+'level='+mode+(mode==='q'?'&grade='+(g===13?'adults':g):'');
const levelButtons=[$('simple'),$('harder'),$('questions')];
const grades=$('grades');
levelButtons[0].onclick=()=>switchLevel('simple');
levelButtons[1].onclick=()=>switchLevel('harder');
levelButtons[2].onclick=$('grade').onclick=openGrades;
$('close-grades').onclick=()=>grades.close();
for(let g=1;g<=13;g++){
 const b=document.createElement('button');
 b.type='button';b.dataset.grade=g;
 b.textContent=g===13?'Adults':g;
 b.setAttribute('aria-label',gradeLabel(g));
 b.onclick=()=>{grades.close();switchLevel('q',g)};
 $('grade-list').append(b);
}
function openGrades(){
 if(!ready||changing||launchPending||grades.open)return;
 skipReveal();if(active())toggle();
 for(const button of $('grade-list').children)button.setAttribute('aria-pressed',String(qMode&&+button.dataset.grade===grade));
 grades.showModal();
 const choice=grades.querySelector('[aria-pressed="true"]')||$('grade-list').firstElementChild;
 choice.focus({preventScroll:true});
}
function reflectLevel(){
 prefix=qMode?'speak60.q.v1.'+grade+'.':(simple?'kids.':'')+(expanded?'speak60.v2.':'offscript.');
 allLabel=qMode?'All questions':expanded?'All 1M questions':'All categories';
 levelButtons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(level===['simple','harder','q'][i])));
 body.classList.toggle('simple',simple);
 body.classList.toggle('question-mode',qMode);
 body.classList.toggle('million',expanded);
 const edition=$('edition');
 edition.hidden=qMode;
 $('grade').hidden=!qMode;
 if(qMode){
   $('gradeName').textContent=gradeLabel(grade);
   $('grade').setAttribute('aria-label','Change level, '+gradeLabel(grade));
 }
 document.title=qMode?'Speak60 Q — '+gradeLabel(grade):expanded?'Speak60 V2 — One million questions':'Speak60 — One-minute speaking practice';
 search.placeholder=qMode?'Search this level':expanded?'Keyword or number':'Search prompts';
 search.setAttribute('aria-label',qMode?'Search all questions for '+gradeLabel(grade):expanded?'Search by keyword or question number':'Search prompts');
 edition.href=page(!edition2,simple?'simple':'harder');
 edition.innerHTML=edition2?'<span>V1</span><b>Classic</b>':'<span>V2</span><b>1M</b>';
 edition.title=edition2?'Classic prompts':'One million questions';
 edition.setAttribute('aria-label','Open Speak60 '+(edition2?'Classic':'V2 with one million questions')+(simple?', Simple':''));
}
let questionLoad;
function questionData(){
 if(typeof Speak60Questions!=='undefined')return Promise.resolve(Speak60Questions);
 if(!questionLoad)questionLoad=new Promise((resolve,reject)=>{
   const el=document.createElement('script');
   el.src='./questions.js?v=1';
   const fail=()=>{questionLoad=null;el.remove();reject(Error('Questions unavailable'))};
   el.onload=()=>typeof Speak60Questions==='undefined'?fail():resolve(Speak60Questions);
   el.onerror=fail;
   document.head.append(el);
 });
 return questionLoad;
}
async function questionBank(g){
 const {families,themes}=await questionData();
 const groups={},groupsById={},library=[];
 for(const {id,name,icon,family,questions} of themes){
  groups[id]=[name,'#eee',icon,family];
  groupsById[id]=questions.filter(row=>row[0]===g).map(([,text,zh,en],i)=>{
   const card={group:id,id:id+'-'+g+'-'+i,text,zh,en,pinyin:'',def:'',equivalent:'',
    searchText:normalize([text,zh,name,families[family]].join(' '))};
   library.push(card);return card;
  });
 }
 if(library.length!==100)throw Error('Question bank incomplete');
 groupsById.all=library;
 return {groups,groupsById,library};
}
function classicGroups(simple){
const groups={
  concepts:['Concepts','#eee'],society:['Social impact','#bddcf7'],random:['Random words','#bde7cd'],
  weird:['Weird things','#d9c8ff'],slang:['Slang','#fac2d7'],
  chengyu:['Chinese Chengyu','#ffe4a6'],explain:['Explain it','#abdfe0'],stories:['Personal stories','#ffca93'],
  choices:['Choices','#c1d9fd'],whatif:['What if?','#cccbff'],table:['Table Topics','#bce5cd'],connection:['36 Questions','#ffc4bd'],
  analogies:['Analogies','#ffce6a'],quotes:['Quotes','#b9e9bc'],hypothetical:['Hypothetical questions','#b2ceff']
};
if(simple){
 const labels=['Big ideas','Our world','Words','Silly things','Sayings','Chinese idioms','Explain it','My stories','Pick one','What if?','Questions','Friends','Analogies','Quotes','Hypothetical questions'];
 Object.keys(groups).forEach((k,i)=>{groups[k][0]=labels[i]});
}
return groups;
}
const groupIcon=id=>icon(id==='all'?'grid':groups[id]?.[2]||id);
const sessionCache=new Map();
const read=(k,f)=>{
 if(sessionCache.has(prefix+k))return sessionCache.get(prefix+k);
 try{
   const data=JSON.parse(localStorage.getItem(prefix+k));
   return Array.isArray(data)?data:f;
 }catch{return f}
};
const write=(k,v)=>{try{localStorage.setItem(prefix+k,JSON.stringify(v))}catch{sessionCache.set(prefix+k,v)}};
const number=n=>n.toLocaleString('en-US');
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const clock=$('clock'),prompt=$('prompt'),panel=$('panel'),list=$('list'),search=$('search');
let ready=false,launchPending=false,refs={},selected=[],draft=new Set(),pool=[];
let wakeLock=null,lockPending=false;
let current,category='all',phase='ready',remaining=ROUND,timer,deadline;
const active=()=>phase==='running'||phase==='preparing';
const normalize=q=>q.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const intro=$('intro');
let helpPrior='ready';
$('intro-help').onclick=()=>{if(ready&&!launchPending&&!changing)intro.showModal()};
$('close-intro').onclick=()=>intro.close();
$('intro-go').onclick=()=>{intro.close();push()};
let seen=new Set();
const atHome=()=>body.classList.contains('home');
const prefs=()=>read('position',['all',null]);
function chooseCategories(ids){
 const keys=Object.keys(groups);
 selected=keys.filter(k=>ids.includes(k));
 if(!selected.length)selected=keys;
 const all=selected.length===keys.length;
 category=all?'all':selected.join('+');
 const saved=read('seen.'+category,[]).filter(s=>typeof s==='string');
 seen=new Set(expanded?saved.filter(s=>/^m[1-9]\d{0,6}$/.test(s)&&Number(s.slice(1))<=collection.total).slice(-1000):saved);
 if(!expanded)pool=all?library:selected.flatMap(k=>groupsById[k]);
 if(!expanded){
   const valid=new Set(pool.map(c=>c.id));
   seen=new Set([...seen].filter(id=>valid.has(id)));
 }
 const family=familyFor(selected);
 const label=all?allLabel:family>=0?Speak60Questions.families[family]:selected.length===1?groups[category][0]:selected.length+(qMode?' topics':' categories');
 $('mixName').textContent=label;
 $('category-name').textContent=qMode?'Topics':label;
 $('browse').setAttribute('aria-label','Categories, '+label);
 $('categories').setAttribute('aria-label','Change categories, '+(qMode?gradeLabel(grade)+', ':'')+label);
 write('selected',all?['all']:selected);
 write('position',[category,null]);
}
function goHome(){
 if(!ready||launchPending||changing)return;
 skipReveal();reset();body.classList.add('home');
 $('launch').focus({preventScroll:true});
}
$('categories').onclick=()=>{
 skipReveal();
 if(active())toggle();
 openCategories();
};
$('home').onclick=goHome;
window.addEventListener('speak60-home',goHome);
function push(){
 if(!ready||!atHome()||launchPending||changing||grades.open)return;
 launchPending=true;play('push');
 $('launch').classList.add('pressed');$('mix').inert=true;
 setTimeout(()=>{
  launchPending=false;$('mix').inert=false;$('launch').classList.remove('pressed');
  draw();
 },180);
}
$('launch').onclick=push;
function toast(t){clearTimeout(toastTimer);$('toast').textContent=t;$('toast').classList.add('show');toastTimer=setTimeout(()=>$('toast').classList.remove('show'),1800)}
const dialog=$('settings'),fields=$('options').elements;
for(const [k,values] of Object.entries(choices)){
 for(const n of values)fields[k].add(new Option(k==='speed'?({13:'Classic',20:'Fast',26:'Turbo'})[n]:n?n+' sec':'Off',n));
}
function fillSettings(values){
 for(const k of Object.keys(defaults))fields[k][choices[k]?'value':'checked']=values[k];
 $('motion-choice').style.display=matchMedia('(prefers-reduced-motion: reduce)').matches?'flex':'none';
 updateSpeed();
}
function applySettings(){
 setAudio(settings.sound,toast);
 $('lengthText').textContent=settings.speech+' seconds';
}
applySettings();
function updateSpeed(){
 fields.speed.disabled=!Number(fields.spin.value)||($('motion-choice').style.display==='flex'&&!fields.motion.checked);
}
fields.spin.onchange=fields.motion.onchange=updateSpeed;
$('defaults').onclick=()=>fillSettings(defaults);
$('dismiss').onclick=()=>dialog.close();
for(const gear of document.querySelectorAll('.gear'))gear.onclick=()=>{
 if(launchPending||changing)return;
 skipReveal();
 if(active())toggle();
 fillSettings(settings);dialog.showModal();
};
$('options').onsubmit=e=>{
 e.preventDefault();
 for(const k of Object.keys(defaults))settings[k]=choices[k]?Number(fields[k].value):fields[k].checked;
 applySettings();dialog.close();
 try{localStorage.setItem(key,JSON.stringify(settings))}catch{toast('Settings saved for this visit only.')}
};
// Size against the actual rendered width and height, including sublines.
function maximize(min,max,set,ok){
 set(max);
 if(ok())return;
 for(let i=0;i<10;i++){
   const size=(min+max)/2;set(size);
   if(ok())min=size;else max=size;
 }
 set(Math.floor(min*2)/2);
}
const copy=prompt.closest('.copy');
const guide=$('guide'),translation=guide.querySelector('.translation');
// Size short lines separately when a single long word leaves spare height.
// The browser chooses the line breaks. Keep every word intact.
function fillShortLines(width,height,fits){
 const text=current.text;
 const node=prompt.firstChild;
 if(!node||current.def||text.length>52||prompt.offsetHeight>height*.94)return;
 const lines=[],range=document.createRange();
 for(const word of text.matchAll(/\S+/g)){
   range.setStart(node,word.index);
   range.setEnd(node,word.index+word[0].length);
   const box=range.getBoundingClientRect();
   const prev=lines.at(-1);
   if(!prev||Math.abs(prev.top-box.top)>2)lines.push({top:box.top,start:word.index,left:box.left,right:box.right});
   else prev.right=box.right;
 }
 if(lines.length<2||lines.length>5)return;
 const lineHeight=prompt.offsetHeight/lines.length;
 const factors=lines.map(({left,right})=>Math.max(0,Math.min(1.24,width*.985/(right-left))-1));
 const extra=factors.reduce((sum,x)=>sum+x*lineHeight,0);
 if(extra<3)return;
 const portion=Math.min(1,(height-prompt.offsetHeight-4)/extra);
 if(portion<=0)return;
 const parts=lines.map(({start},i)=>{
   const piece=document.createElement('span');
   piece.textContent=text.slice(start,lines[i+1]?.start);
   piece.style.fontSize=(1+factors[i]*portion)+'em';
   return piece;
 });
 prompt.replaceChildren(...parts);
 if(!fits())prompt.textContent=text;
}
function fit(){
 if(!current||atHome())return;
 const w=copy.clientWidth,h=copy.clientHeight;
 if(!w||!h)return;
 const contents=[...copy.children].filter(el=>!el.hidden);
 const fits=()=>contents.reduce((t,el)=>t+el.offsetHeight+parseFloat(getComputedStyle(el).marginTop),0)<=h-1
    && contents.every(el=>el.scrollWidth<=w+1);
 if(current.pinyin){
   maximize(11,Math.min(35,w*.062,h*.108),x=>copy.style.fontSize=x+'px',fits);
 }else{
   copy.style.fontSize='';
   if(prompt.childElementCount)prompt.textContent=current.text;
   const compact=w<h*1.12;
   prompt.style.setProperty('--width',compact?(current.text.length<=45?63:73):86);
   maximize(14,Math.min(w*.68,h*.94),x=>prompt.style.fontSize=x+'px',fits);
   if(compact)fillShortLines(w,h,fits);
 }
 if(phase==='help'){
   maximize(13,Math.min(43,w*.078),x=>translation.style.fontSize=x+'px',
     ()=>translation.offsetHeight<=guide.clientHeight*.90 && translation.scrollWidth<=guide.clientWidth*.92);
 }
}
function flip(show){
 $('faces').classList.toggle('flipped',show);
 $('slot').inert=show;
 guide.inert=!show;
 guide.setAttribute('aria-hidden',String(!show));
 $('help').setAttribute('aria-expanded',String(show));
 $('help').textContent=show?'Prompt':'Help';
}
function explain(){
 if(!current||atHome())return;
 if(phase==='help'){flip(false);state(!remaining?'done':helpPrior==='ready'?'ready':'paused');return}
 skipReveal();
 if(active())tick();
 clearTimeout(timer);quiet();helpPrior=phase;
 $('subject').textContent=current.text;
 $('subject').lang=current.pinyin?'zh-Hans':'en';
 $('english').textContent=current.en;
 $('chinese').textContent=current.zh;
 state('help');fit();flip(true);
 if(!usingPointer)$('start').focus({preventScroll:true});
}
$('help').onclick=explain;
function present(card){
 current=card;
 colorPrompt();
 body.classList.remove('home');
 $('source').hidden=!(card.group==='quotes'||(!simple&&card.group==='concepts'))||!refs[card.text];
 if(!$('source').hidden)$('source').href=refs[card.text];
 else $('source').removeAttribute('href');
 $('tag').innerHTML=groupIcon(card.group)+groups[card.group][0]+(card.serial?' · #'+number(card.serial):'');
 prompt.lang=card.group==='chengyu'?'zh-Hans':'en';
 prompt.style.fontSize='';
 prompt.textContent=card.text;
 $('result').classList.toggle('is-idiom',!!card.pinyin);
 $('pinyin').hidden=$('equivalent').hidden=!card.pinyin;
 $('equivalent').textContent=card.equivalent?'“'+card.equivalent+'”':'';
 $('pinyin').replaceChildren();
 if(card.pinyin){
   prompt.replaceChildren();
   for(const [id,parts] of [['prompt',Array.from(card.text)],['pinyin',card.pinyin.split(' ')]]){
     for(const part of parts){
       const span=document.createElement('span');span.textContent=part;$(id).append(span);
     }
   }
   $('pinyin').setAttribute('aria-label',card.pinyin);
 }
 $('definition').hidden=!card.def;
 $('definition').textContent=card.def;
 const inPool=expanded||pool.includes(card);
 if(inPool)seen.add(card.id);
 if(expanded&&seen.size>1000)seen.delete(seen.values().next().value);
 if(qMode){
   const label=groups[card.group][0];
   $('tag').replaceChildren();
   const categoryLabel=document.createElement('span');
   categoryLabel.textContent=label;
   const gradeBadge=document.createElement('span');
   gradeBadge.className='grade-badge';
   gradeBadge.textContent=gradeLabel(grade);
   $('tag').append(gradeBadge,categoryLabel);
   if(inPool){
    const progress=document.createElement('span');
    progress.className='draw-count';
    progress.textContent=seen.size+' / '+pool.length;
    progress.setAttribute('aria-label',seen.size+' of '+pool.length+' questions seen');
    $('tag').append(progress);
   }
 }
 write('seen.'+category,[...seen]);fit();
}
function randomGroup(){
 return category==='all'?'all':selected[Math.floor(Math.random()*selected.length)]
}
function preview(next){
 if(!expanded)return pool;
 if(category==='all'||selected.length===1)return collection.preview(category,next);
 const excluded=new Set([next.id]);
 return Array.from({length:16},()=>{
   const card=collection.draw(randomGroup(),excluded);
   excluded.add(card.id);return card;
 });
}
function nextCard(){
 if(expanded)return collection.draw(randomGroup(),seen);
 let fresh=pool.filter(c=>!seen.has(c.id));
 if(!fresh.length){
  const previous=(current&&pool.includes(current)?current.id:null)??[...seen].at(-1);
  seen.clear();fresh=pool.length>1?pool.filter(c=>c.id!==previous):pool;
 }
 if(!simple&&category==='connection')return fresh[0];
 return fresh[Math.floor(Math.random()*fresh.length)];
}
function draw(){
 if(skipReveal()||!ready)return;
 unlock();reset();
 const next=nextCard();
 state('drawing');present(next);
 const previews=settings.spin?preview(next):[];
 reveal(previews,next,settings,()=>{
   if(settings.auto)begin();else state('ready');
   if(!usingPointer)$('start').focus({preventScroll:true});
 });
}
function updateClock(){
 const {prep,seconds,label}=clockReadout(['drawing','ready'].includes(phase)?SPEECH:remaining);
 $('ready-label').hidden=!prep;
 clock.textContent=label;
 clock.setAttribute('datetime','PT'+seconds+'S');
 clock.setAttribute('aria-label',seconds+(seconds===1?' second':' seconds')+(prep?' to prepare':' remaining'));
 body.classList.toggle('urgent',!prep&&seconds<=5&&seconds>0);
}
async function syncWake(){
  if(!navigator.wakeLock)return;
  if(!active()||document.hidden){
    if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}
    return;
  }
  if(lockPending||wakeLock)return;
  lockPending=true;
  try{
    const held=await navigator.wakeLock.request('screen');
    if(active()&&!document.hidden){
      wakeLock=held;
      held.addEventListener('release',()=>{if(wakeLock===held)wakeLock=null});
    }else await held.release();
  }catch{}finally{lockPending=false}
}
function state(s){
 body.dataset.phase=phase=s;syncWake();
 const [a,b,msg]={
   drawing:['close','Skip spin',''],
   ready:['play','Start timer',''],
   preparing:['pause','Pause',''],
   running:['pause','Pause',''],
   help:['play','Go',remaining?'Paused · Take your time':'Go starts a new round'],
   paused:['play','Resume',''],
   done:['play','Try again','Time’s up!']
 }[s];
 $('start').innerHTML=icon(a)+'<span>'+b+'</span>';
 $('next').hidden=s==='drawing';
 $('restart').hidden=s!=='paused';
 $('status').textContent=msg;updateClock();
}
function reset(){({SPEECH,ROUND,cues,clockReadout}=modules["timing.mjs"](settings));clearTimeout(timer);quiet();remaining=ROUND;flip(false);state('ready')}
function tick(){
 if(!active())return;
 remaining=Math.max(0,deadline-performance.now());
 if(!remaining){clearTimeout(timer);state('done');return}
 else if(phase==='preparing'&&remaining<=SPEECH)state('running');
 else updateClock();
 armClock();
}
// Render at second boundaries. The monotonic deadline still handles tab
// suspension, early callbacks, pauses between seconds and slow devices.
function armClock(){
 clearTimeout(timer);
 const due=deadline-performance.now();
 timer=setTimeout(tick,Math.max(1,Math.ceil(due<=0?0:due%1000||1000)));
}
function begin(){
 if(!current||atHome())return;
 if(!remaining)reset();
 if(phase==='help')flip(false);
 clearTimeout(timer);
 deadline=performance.now()+remaining;
 schedule(cues(remaining));
 state(remaining>SPEECH?'preparing':'running');
 armClock();
}
function toggle(){
 if(skipReveal()||!current)return;
 if(active()){
   tick();
   if(remaining){clearTimeout(timer);quiet();state('paused')}
 }else begin();
}
$('start').onclick=toggle;
$('next').onclick=draw;
$('restart').onclick=()=>{reset();begin()};
document.addEventListener('visibilitychange',()=>{
  if(active())tick();
  if(document.hidden&&phase==='drawing'){skipReveal();if(active())toggle()}
  if(!document.hidden&&active())unlock();
  syncWake();
});
function familyKeys(i){return Object.keys(groups).filter(k=>groups[k][3]===i)}
function familyFor(keys){
 if(!qMode||!keys.length)return -1;
 const i=groups[keys[0]][3];
 return keys.every(k=>groups[k][3]===i)&&familyKeys(i).length===keys.length?i:-1;
}
function showFamilies(){
 const strip=$('families');strip.replaceChildren();
 if(!qMode)return;
 for(const [i,name] of Speak60Questions.families.entries()){
  const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.family=i;
  b.onclick=()=>{
   draft=new Set(familyFor([...draft])===i?Object.keys(groups):familyKeys(i));
   renderList();
   const first=list.querySelector('input:checked');
   if(first)first.closest('label').scrollIntoView({block:'nearest'});
  };
  strip.append(b);
 }
}
function updateChecks(){
 const family=familyFor([...draft]);
 for(const b of $('families').children)b.setAttribute('aria-pressed',String(+b.dataset.family===family));
 const all=draft.size===Object.keys(groups).length;
 $('selectAll').textContent=all?'Clear all':'Select all';
 $('apply').disabled=!draft.size;
 const count=Array.from(draft).reduce((n,k)=>n+groupsById[k].length,0);
 $('apply').textContent=count?'Done · '+number(count):'Choose at least one';
}
$('selectAll').onclick=()=>{
 const keys=Object.keys(groups);
 draft=new Set(draft.size===keys.length?[]:keys);renderList();
};
$('apply').onclick=()=>{
 if(!draft.size)return;
 chooseCategories([...draft]);panel.close();goHome();
};
function renderList(){
 const term=normalize(search.value.trim());
 const q=expanded||qMode?term:term.replace(/^(67|6 7|six seven six seven)$/,'six seven');
 list.replaceChildren();list.scrollTop=0;
 $('actions').hidden=!!q;
 $('families').hidden=!qMode||!!q;
 list.classList.toggle('checking',!q);
 if(!q){
  for(const [k,[label]] of Object.entries(groups)){
   const row=document.createElement('label');row.className='checkrow';
   const box=document.createElement('input');
   box.type='checkbox';box.value=k;box.checked=draft.has(k);
   box.onchange=()=>{box.checked?draft.add(k):draft.delete(k);updateChecks()};
   const name=document.createElement('span');name.textContent=label;
   row.append(box,name);
   row.title=label+' · '+number(groupsById[k].length);
   list.append(row);
  }
  updateChecks();
  const note=document.createElement('p');note.className='details';
  if(qMode){
    note.textContent='Tap a collection to select its topics. These are original practice questions, including ESDP-style prompts.';
    list.append(note);return;
  }
  if(expanded){
    note.textContent=simple?'Grades 1–6 · Type a word or a question number to find it again.':'Find a question by number (1–'+number(collection.total)+'). Each combines a topic, a situation and a question pattern.';
    list.append(note);
    return;
  }
  if(simple){
    note.textContent='Grades 1–6 · Tap Help on any card for a hint in English and Chinese.';
    list.append(note);return;
  }
  note.innerHTML='Table Topics draws inspiration from the <a href="https://toastmasters-ywcaquebec.ca/wp-content/uploads/2023/11/365_Sample_Table_Topics_Questions.pdf" rel="noopener noreferrer">365-question collection</a>. The <a href="https://ggia.berkeley.edu/practice/36_questions_for_increasing_closeness" rel="noopener noreferrer">36 Questions</a> are adapted for solo practice and follow the original order in their category.';
  list.append(note);
  return;
 }
 const matches=expanded?collection.search(q):library.filter(c=>c.searchText.includes(q)||(c.pinyin&&normalize(c.pinyin).replaceAll(' ','').includes(q.replaceAll(' ',''))));
 if(!matches.length){list.innerHTML='<p class="empty">No matches. Try a different word.</p>';return}
 for(const card of matches.slice(0,120)){
   const btn=document.createElement('button');btn.className='row';
   btn.innerHTML='<span class="symbol">'+groupIcon(card.group)+'</span><span>'+safe(card.text)+'<small class="meta">'+(card.pinyin?safe(card.pinyin)+' · ':'')+(card.def&&!card.serial?safe(card.def):groups[card.group][0])+(card.serial?' · #'+number(card.serial):'')+'</small></span>';
   btn.onclick=()=>{unlock();panel.close();reset();present(card);if(settings.auto)begin();else state('ready')};
   list.append(btn);
 }
 if(matches.length>120)list.insertAdjacentHTML('beforeend','<p class="details">Showing the first 120 matches. Type more to narrow your search.</p>');
}
function openCategories(focusSearch=false){
 if(!ready||changing||launchPending||panel.open)return;
 draft=new Set(selected);
 search.value='';$('dialog-title').textContent=qMode?gradeLabel(grade)+' questions':'Categories';
 showFamilies();
 renderList();panel.showModal();
 $('browse').setAttribute('aria-expanded','true');
 $('categories').setAttribute('aria-expanded','true');
 if(focusSearch)search.focus();
}
$('browse').onclick=()=>openCategories();
$('find').onclick=()=>openCategories(true);
panel.onclose=()=>{for(const id of ['browse','categories'])$(id).setAttribute('aria-expanded','false')};
let searchFrame;
search.oninput=()=>{
 cancelAnimationFrame(searchFrame);
 searchFrame=requestAnimationFrame(()=>{if(panel.open)renderList()});
};
$('close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
let usingPointer=false;
document.addEventListener('pointerdown',()=>{usingPointer=true});
document.addEventListener('keydown',e=>{
 if(e.key==='Tab')usingPointer=false;
 if(grades.open||changing||dialog.open||panel.open||intro.open||e.altKey||e.metaKey||e.ctrlKey||e.repeat||!ready||launchPending)return;
 if(e.key.toLowerCase()==='q'){e.preventDefault();openGrades();return}
 if(e.key.toLowerCase()==='n'){e.preventDefault();atHome()?push():draw();return}
 if(e.code==='Space'&&((usingPointer&&e.target.tagName!=='A')||!e.target.closest('button,a,select,input')||e.target.id==='start')){
   e.preventDefault();atHome()?push():toggle();
 }
 if(!atHome()&&e.key==='Escape'){if(phase==='help')explain();else if(!skipReveal())goHome()}
});
for(const wave of document.querySelectorAll('.wave')){
 wave.innerHTML=[12,28,51,33,70,93,59,35,56,42,22,33,14,8].map((n,i)=>'<b style="--h:'+n+'%;--delay:-'+(i*.307)+'s"></b>').join('');
}
let resizeFrame;
function requestFit(){
 if(!current||atHome())return;
 cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(fit);
}
window.addEventListener('resize',requestFit);
document.fonts?.addEventListener?.('loadingdone',requestFit);
if(window.ResizeObserver)new ResizeObserver(requestFit).observe(copy);
async function loadMillion(simple){
 const groups={},groupsById={};
 const [{makeCollection},decks]=await Promise.all([
   Promise.resolve(modules["million.js"]),
   readLocal(simple?'kids-million.json?v=8':'million.json?v=8').then(r=>r.json())
 ]);
 const collection=makeCollection(decks);
 for(const {id,name,icon} of decks){
   groups[id]=[name,'#eee',icon];
   groupsById[id]={length:collection.perDeck};
 }
 groupsById.all={length:collection.total};
 return {groups,groupsById,collection};
}
async function loadClassic(simple){
 const groups=classicGroups(simple),groupsById={},library=[];
 const starter=simple?await readLocal('kids-classic.json?v=10').then(r=>r.json()):null;
 const explanations=simple?null:await readLocal('help.json?v=10').then(r=>r.json());
 const groupsData=await Promise.all(Object.keys(groups).map(async group=>{
  if(simple)return [group,starter[group]];
  const r=await readLocal('data/'+group+'.json?v=5');
  if(!r.ok)throw Error('Missing prompts');
  return [group,await r.json()];
 }));
 for(const [group,items] of groupsData){
  groupsById[group]=items.map((item,index)=>{
   const [text,def='',pinyin='',equivalent='']=typeof item==='string'?[item]:item;
   const [en,zh]=simple?item.slice(4):explanations[group][index];
   const searchText=normalize([text,def,pinyin,equivalent,groups[group][0]+(!simple&&group==='connection'?' to fall in love':'')].join(' '));
   const card={text,def,pinyin,equivalent,en,zh,searchText,group,index,id:group+'-'+index};library.push(card);return card;
  });
 }
 groupsById.all=library;
 return {groups,groupsById,library};
}
const banks=new Map();
let changing=false;
async function setBank(mode,g=0){
 const wantsQ=mode==='q',easy=mode==='simple';
 if(wantsQ&&!validGrade(g))throw Error('Invalid grade');
 const bankKey=wantsQ?'q'+g:mode;
 if(!banks.has(bankKey)){
   const data=await (wantsQ?questionBank(g):edition2?loadMillion(easy):loadClassic(easy));
   banks.set(bankKey,data);
 }
 const oldChoice=ready&&!qMode&&!wantsQ?(category==='all'?['all']:selected):null;
 const live=!atHome();
 if(live){skipReveal();reset()}
 level=mode;grade=wantsQ?g:0;simple=easy;qMode=wantsQ;expanded=edition2&&!qMode;
 ({groups,groupsById,library,collection}=banks.get(bankKey));
 reflectLevel();
 const [initial]=prefs();
 const initialChoice=read('selected',typeof initial==='string'?initial.split('+'):['all']);
 const ids=oldChoice&&oldChoice.every(k=>Object.hasOwn(groupsById,k))?oldChoice:initialChoice;
 chooseCategories(ids);
 ready=true;
 storePref('speak60.level',level);
 if(qMode)storePref('speak60.grade',grade);
 if(live)draw();
 if(qMode||expanded||Object.keys(refs).length)return;
 refs={...documents['sources.json'],...documents['quote-sources.json']};
}
async function switchLevel(mode,g=0){
 if(changing||!ready||launchPending||mode===level&&g===grade)return;
 changing=true;
 $('launch').disabled=true;
 body.setAttribute('aria-busy','true');
 try{
   await setBank(mode,g);
   try{history.replaceState(null,'',page(edition2,level,grade))}catch{}
 }catch{
   toast('Could not load this level. Tap again to retry.');
 }finally{
   body.removeAttribute('aria-busy');
   $('launch').disabled=false;changing=false;
 }
}
async function init(){
 const startQ=requested==='q'&&validGrade(firstGrade);
 if(startQ){
   try{await setBank('q',firstGrade)}
   catch{await setBank('harder');toast('Questions unavailable. Tap Q to retry.')}
 }else await setBank(requested==='simple'?'simple':'harder');
 $('launch').disabled=false;
 document.fonts.ready.then(fit);body.classList.add('loaded');
 if(requested==='q'&&!validGrade(firstGrade))openGrades();
}
init().catch(e=>{
 console.error(e);$('loadError').hidden=false;body.classList.add('loaded');
 $('launch').querySelector('.launch-type').textContent='Retry';
 $('launch').disabled=false;$('launch').onclick=()=>location.reload();
});

return {};
})();
})();
