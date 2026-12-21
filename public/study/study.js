/* No analytics or network writes. Notes live only in this browser. */
(() => {
 'use strict';
 const $ = (id) => document.getElementById(id);
 const meta = JSON.parse($('studyData').textContent);
 const chapters = meta.chapters.filter(c=>c.num);
 const names = Object.fromEntries(meta.chapters.map(c=>[c.id,c]));
 const $all = (s,p=document)=>[...p.querySelectorAll(s)];
 const small = matchMedia('(max-width:980px)');
 const storageKey = 'speakkai.study.v1.';
 let memory = Object.create(null);
 function read(key, fallback=''){
   if(Object.hasOwn(memory,key)) return memory[key];
   try { return localStorage.getItem(storageKey+key) ?? fallback; }
   catch { return fallback; }
 }
 function write(key,value){
   memory[key]=value;
   try { localStorage.setItem(storageKey+key,value); return true; }
   catch { return false; }
 }
 const chapterNumber=c=>String(c.num).padStart(2,'0');
 const toc=$('contents'), td=$('tocDialog'), search=$('searchDialog'), notes=$('notesDialog');
 const tocNav=toc.querySelector('.toc');
 const closeContents=toc.querySelector('.closeContents');
 const railLinks=$all('.toc a').filter(a=>a.hash!=='#top');
 const entries=new Map(railLinks.map(a=>[a.hash.substring(1),a]));
 const sectionList=$all('.chapter');
 let current=null;
 const allHeadings=$all('.chapter,.chapter h3,.chapter h4,.chapter details').filter(el=>el.matches('details')||!el.closest('details'));
 let offsets=[];
 function measure(){
   offsets=allHeadings.map(el=>el.getBoundingClientRect().top+scrollY);
 }
 function activeHeading(){
    let lo=0,hi=offsets.length-1, y=scrollY+innerHeight*.23+30;
    if(!offsets.length||y<offsets[0])return null;
    while(lo<hi){let mid=(lo+hi+1)>>1;if(offsets[mid]<=y)lo=mid;else hi=mid-1;}
    return allHeadings[lo];
 }
 function showCurrent(){
   let active=tocNav.querySelector('[aria-current]');
   if(!active||!tocNav.clientHeight) return;
   let b=active.getBoundingClientRect(),nav=tocNav.getBoundingClientRect();
   if(b.bottom>nav.bottom-2||b.top<nav.top+2)tocNav.scrollTop+=b.top-nav.top-nav.height*.33;
 }
 function flag(el,yes){
   if(yes)el.setAttribute('aria-current','location');
   else el.removeAttribute('aria-current');
 }
 let lastAnchor='', scrollQueued=false;
 function update(){
   scrollQueued=false;
   const head=activeHeading(),sec=head?.closest('.chapter')?.id||'';
   $('progress').style.width=Math.min(100,Math.max(0,scrollY*100/(document.documentElement.scrollHeight-innerHeight||1)))+'%';
   const navId=['midpoint','sources'].includes(head?.id)?head.id:sec;
   if(sec!==current || navId&&!entries.get(navId)?.hasAttribute('aria-current')){
     current=sec;
     for(let [id,el] of entries)flag(el,id===navId);
     if(!small.matches)showCurrent();
   }
   if(sec && names[sec].num && head?.id!==lastAnchor){
     lastAnchor=head.id;
     if(write('position',head.id))resume();
   }
 }
 function queueScroll(){
   if(!scrollQueued){scrollQueued=true;requestAnimationFrame(update);}
 }
 function resume(){
   const pos=read('position'),el=$(pos);
   if(!el||!allHeadings.includes(el))return;
   let sec=names[el.closest('.chapter').id];if(!sec?.num)return;
   $('startRead').href='#'+pos;
   $('startRead').querySelector('span').textContent='Resume '+chapterNumber(sec);
   $('lastRead').textContent='Last open in this browser · '+sec.label;
 }
 function count(){
   let n=0;
   $all('[data-done]').forEach(b=>{
     let done=read('done.'+b.dataset.done)==='1';
     b.setAttribute('aria-pressed',String(done));
     b.querySelector('.mark-label').textContent=done?'Studied':'Mark as studied';
     entries.get(b.dataset.done).classList.toggle('isDone',done);
     if(done)n++;
   });
   $('studied').textContent=n+' / '+chapters.length+' studied';
 }
 for(let b of $all('[data-done]'))b.onclick=()=>{
   write('done.'+b.dataset.done,b.getAttribute('aria-pressed')==='true'?'0':'1');
   count();
 };
 function restoreContents(){
    if(toc.parentElement!==td)return;
    closeContents.hidden=true;
    $('reading').before(toc);
 }
 function openContents(e){
    if(!small.matches){
      if(e){e.preventDefault();$('reading').scrollIntoView({block:'start'});tocNav.scrollTop=0;railLinks[0].focus({preventScroll:true});}
      return;
    }
    e?.preventDefault();
    if(td.open)return;
    td.append(toc);closeContents.hidden=false;td.showModal();showCurrent();
    closeContents.focus({preventScroll:true});
 }
 closeContents.onclick=()=>td.close();
 td.addEventListener('close',restoreContents);
 small.addEventListener('change',()=>{if(td.open){td.close();restoreContents();}});
 for(let el of $all('a[href="#contents"]'))el.onclick=openContents;
 function activeHash(hash){
   const el=$(hash.slice(1));
   if(!el)return;
   const details=el.closest('details'); if(details)details.open=true;
 }
 function navigate(id){
   for(const dialog of [td,search,notes])if(dialog.open)dialog.close();
   restoreContents();
   const t=$(id);if(!t)return;
   activeHash('#'+id);
   if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
   const target=t.matches('.chapter')?t.querySelector('h2'):t.matches('details')?t.querySelector('summary'):t;
   requestAnimationFrame(()=>{
     measure();t.scrollIntoView({block:'start',behavior:'instant'});
     target?.focus({preventScroll:true});queueScroll();
   });
 }
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   const id=a.hash.slice(1);
   if(id==='contents'||!$(id))return;
   e.preventDefault();navigate(id);
 });
 window.addEventListener('hashchange',()=>activeHash(location.hash));
 for(const b of $all('[data-close]'))b.addEventListener('click',()=>b.closest('dialog').close());
 for(let d of $all('dialog'))d.addEventListener('click',e=>{
    if(e.target!==d)return;let r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 });
 // Use the section headings as stable targets in search and in saved positions.
 let items=[];
 const normalized=s=>s.replace(/[‘’]/g,"'").replace(/[–—]/g,'-').toLowerCase();
 const taxonomy=$('sourceType'),year=$('sourceYear'),sourceSearch=$('sourceSearch');
 const clean=s=>normalized(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const corpus=meta.sources.map(x=>{
   const topics=x.chapters.map(c=>[c, names[c].label,names[c].title,names[c].num?'chapter '+names[c].num:'digest'].join(' '));
   return {...x,keywords:clean([x.author,x.name,x.kind,x.title,x.year,...topics].join(' '))};
 });
 for(let kind of [...new Set(corpus.map(z=>z.kind))].sort())taxonomy.add(new Option(kind,kind));
 let page=0;
 const limit=8;
 function displaySources(focus=false){
   const keywords=clean(sourceSearch.value).trim().split(/\s+/).filter(Boolean);
   const selected=corpus.filter(x=>{
     const newWork=['2025','2026'].includes(x.year);
     return (!taxonomy.value||x.kind===taxonomy.value)
      && (!year.value||x.year===year.value||year.value==='new'&&newWork||year.value==='early'&&!newWork&&x.year!=='nd')
      && keywords.every(word=>x.keywords.includes(word));
   });
   const start=page*limit,n=selected.length,end=Math.min(n,start+limit);
   $('sourceCount').textContent=n?(start+1)+'–'+end+' of '+n+' link'+(n===1?'':'s'):'No matches. Try a shorter term.';
   const box=$('sourceResults');box.replaceChildren();
   for(let item of selected.slice(start,end)){
     const row=document.createElement('div'),info=document.createElement('span'),a=document.createElement('a'),where=document.createElement('div');
     row.setAttribute('role','listitem');row.className='sourceItem';
     info.textContent=[item.year==='nd'?'Undated':item.year,item.kind,item.author].join('   ·   ');
     a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=item.title;
     where.append('Used in ');
     item.chapters.forEach((id,i)=>{
       const link=document.createElement('a');link.href='#'+item.places[id];
       link.textContent=names[id].num?'Ch. '+chapterNumber(names[id]):names[id].label;
       link.title=names[id].title;
       if(i)where.append(', ');
       where.append(link);
     });
     row.append(info,a,where);box.append(row);
   }
   $('sourcePages').hidden=n<=limit;
   $('sourcePage').textContent=(page+1)+' of '+Math.ceil(n/limit);
   $('sourcePrev').disabled=page===0;$('sourceNext').disabled=end===n;
   if(focus){$('sourceCount').parentElement.scrollIntoView({block:'start'});box.querySelector('a')?.focus({preventScroll:true});}
 }
 function filterSources(){page=0;displaySources();}
 sourceSearch.oninput=filterSources;
 year.onchange=taxonomy.onchange=filterSources;
 $('sourceReset').onclick=()=>{year.value=taxonomy.value=sourceSearch.value='';filterSources();sourceSearch.focus();};
 $('sourcePrev').onclick=()=>{page--;displaySources(true);};
 $('sourceNext').onclick=()=>{page++;displaySources(true);};
 displaySources();
 for(const section of sectionList){
    let part=section.id;
    for(const el of $all('h2,h3,h4,p,li,tr',section)){
      if(el.matches('h3,h4'))part=el.id;
      let copy=el.textContent.trim();
      if(el.matches('tr'))copy=$all('th,td',el).map(x=>x.textContent.trim()).join(' / ');
      if(el.matches('h2'))copy=names[section.id].label+' · '+copy;
      if(el.closest('details'))part=el.closest('details').id;
      if(copy)items.push({part,section:section.id,copy,low:normalized(copy),priority:el.matches('h2,h3,h4')?0:1});
    }
 }
 items.sort((a,b)=>a.priority-b.priority);
 function showResults(){
   const q=normalized($('query').value.trim()),found=new Set();
   const list=$('results');list.replaceChildren();
   if(!q){
     $('resultStatus').textContent='Jump to a topic or search across the complete text.';
     for(const name of ['changes','ch05','ch10','ch18','ch20','midpoint','ch21','sources','terms']){
        let a=document.createElement('a');a.href='#'+name;
        a.textContent=({sources:'Search the sources',midpoint:'Five practice cases'}[name]||names[name].label)+'  →';list.append(a);
     }
     return;
   }
   for(let item of items){
     let i=item.low.indexOf(q);
     if(i<0||found.has(item.part))continue;
     found.add(item.part);
     if(found.size>60)continue;
     let a=document.createElement('a');a.href='#'+item.part;
     let tag=document.createElement('small'),c=names[item.section];
     tag.textContent=(c.num?chapterNumber(c)+' · ':'')+c.label;
     let p=document.createElement('p'),m=document.createElement('mark');
     m.textContent=item.copy.slice(i,i+q.length);
     p.append((i>55?'…':'')+item.copy.slice(Math.max(0,i-55),i),m,item.copy.slice(i+q.length,i+q.length+100)+(i+q.length+100<item.copy.length?'…':''));
     a.append(tag,p);list.append(a);
   }
   $('resultStatus').textContent=found.size? (found.size>60?'First 60 of ':'')+found.size+' matching section'+(found.size!==1?'s':''):'No matching sections. Try a shorter phrase.';
   list.scrollTop=0;
 }
 function openSearch(){
   search.showModal();showResults();$('query').focus();$('query').select();
 }
 $('query').addEventListener('input',showResults);
 $('query').addEventListener('keydown',e=>{if(e.key==='Enter'&&$('results').firstElementChild){e.preventDefault();$('results').firstElementChild.click();}});
 document.addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();openSearch();}
 });
 const pick=$('which'),entry=$('entry'),fields=$('briefFields');
 chapters.forEach(c=>pick.add(new Option(chapterNumber(c)+' · '+c.label,c.id)));
 function saveNote(k,v){$('saveStatus').textContent=write(k,v)?'Saved in this browser':'Temporary only. Download to keep your work.';}
 function pickChapter(){
   entry.value=read('note.'+pick.value);
   $('prompt').textContent=names[pick.value].question;
 }
 pick.onchange=pickChapter;
 entry.oninput=()=>saveNote('note.'+pick.value,entry.value);
 meta.brief.forEach(([name,q],i)=>{
   let el=document.createElement('textarea'),label=document.createElement('label');
   el.rows=3;el.id='b'+i;el.placeholder=q;el.value=read('brief.'+i);
   el.oninput=()=>saveNote('brief.'+i,el.value);
   label.htmlFor=el.id;label.textContent=(i+1)+' · '+name;
   fields.append(label,el);
 });
 function setTab(brief){
   $('chapterNotes').hidden=brief;fields.hidden=!brief;
   $('showBrief').setAttribute('aria-pressed',String(brief));
   $('showChapter').setAttribute('aria-pressed',String(!brief));
   fields.parentElement.scrollTop=0;
 }
 $('showBrief').onclick=()=>setTab(true);$('showChapter').onclick=()=>setTab(false);
 function openNotes(id,brief){
   pick.value=names[id]?.num?id:names[current]?.num?current:pick.value||'ch01';
   pickChapter();setTab(brief);$('saveStatus').textContent='';notes.showModal();
 }
 for(let el of $all('[data-dialog]'))el.onclick=()=>{let n=el.dataset.dialog;if(n==='search')openSearch();else openNotes('',n==='brief');};
 for(let el of $all('[data-entry]'))el.onclick=()=>{
    openNotes(el.dataset.entry,false);
    if(el.closest('.lab'))$('prompt').textContent='What did you observe? What else might explain it? What would you try in lesson 11?';
 };
 // Keep each choice independent. A coach can revise one case without resetting the others.
 for(let b of $all('[data-trial]')){
   const group=b.closest('fieldset'),i=Number(b.dataset.trial),c=meta.practice[i];
   const feedback=$('reply'+i),radios=$all('input',group);
   function check(){
     const choice=radios.find(r=>r.checked);feedback.replaceChildren();
     if(!choice){feedback.textContent='Choose a test first.';radios[0].focus();return;}
     const label=document.createElement('b'),p=document.createElement('p'),steps=document.createElement('p');
     label.textContent=Number(choice.value)===c.best?'That tests the uncertainty.':'Compare your test with this one.';
     p.textContent=c.options[c.best]+' '+c.reason;
     steps.className='levelText';steps.textContent=c.levels;
     feedback.append(label,p,steps);write('trial.'+i,choice.value);
     b.textContent='Check again';
   }
   for(const input of radios){
     input.onchange=()=>{feedback.replaceChildren();write('trial.'+i,'');b.textContent='Check my choice';};
     if(input.value===read('trial.'+i)){input.checked=true;check();}
   }
   b.onclick=check;
 }
 $('exportNotes').onclick=()=>{
   let out=['# Curriculum design for speaking coaches','https://speakkai.com/study/','## My course brief'];
   meta.brief.forEach(([label,q],i)=>out.push('### '+(i+1)+' · '+label,q,read('brief.'+i)||''));
   out.push('## Chapter notes');
   chapters.forEach(c=>{
     let id=c.id;
     out.push('### '+chapterNumber(c)+' · '+c.label+(read('done.'+id)==='1'?' (studied)':''),'https://speakkai.com/study/#'+id,c.question,read('note.'+id)||'');
   });
   let trials=meta.practice.map((c,i)=>[c,read('trial.'+i)]).filter(([,v])=>v!=='');
   if(trials.length){
      out.push('## Lesson 10 decisions','https://speakkai.com/study/#midpoint');
      for(let [c,v] of trials)out.push('### '+c.label,c.question,'My choice — '+c.options[Number(v)],'Suggested test — '+c.options[c.best],c.reason,c.levels);
   }
   let u=URL.createObjectURL(new Blob([out.join('\n\n')+'\n'],{type:'text/markdown;charset=utf-8'}));
   let a=document.createElement('a');a.href=u;a.download='SpeakKai Study notes.md';document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(u),5000);
 };
 const grade=$('grade');
 function filterGrades(){
   const n=Number(grade.value);let count=0;
   $all('#courseMap tbody tr').forEach(row=>{
     const [lo,hi]=row.dataset.grades.split('-').map(Number);
     row.hidden=n!==0&&(n<lo||n>hi);if(!row.hidden)count++;
   });
   $('gradeStatus').textContent=count+' courses'+(n===9?' · Grade 9 spans both upper groups':'');
   measure();queueScroll();
 }
 grade.onchange=filterGrades;
 let openBefore=[];
 window.addEventListener('beforeprint',()=>{openBefore=$all('details:not(.sourceIndex)').filter(x=>!x.open);openBefore.forEach(x=>x.open=true);});
 window.addEventListener('afterprint',()=>{openBefore.forEach(x=>x.open=false);measure();});
 window.addEventListener('scroll',queueScroll,{passive:true});
 new ResizeObserver(()=>{measure();queueScroll();}).observe($('reading'));
 window.addEventListener('resize',()=>{measure();queueScroll();});
 window.addEventListener('storage',ev=>{if(ev.key&&ev.key.startsWith(storageKey)){delete memory[ev.key.slice(storageKey.length)];count();if(!notes.open)pickChapter();}});
 document.documentElement.classList.add('interactive');
 activeHash(location.hash);resume();count();filterGrades();measure();update();
 if(location.hash==='#contents'&&small.matches)openContents();
})();
