'use strict';
/**
 * Independent ESDP interaction checks. See README.md for local and optional live usage.
 * No app-internal function calls. Clock jumps, blocked storage, and fault injection
 * are confined to isolated browser contexts. All normal controls use Playwright input.
 */
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {setTimeout:delay}=require('node:timers/promises');
const {source,base,out,option,launch,scenario,legacy,original,legacyItems,hardItems}=require('./driver.cjs');
const cases=[], add=(name,run,prefs={})=>cases.push({name,run,prefs});
const dataFile=part=>'data/'+part+'/index.json';
const details=part=>new RegExp('^data/'+part+'/[0-9]+[.]json$');
const eq=assert.equal, deep=assert.deepEqual;
const on=async(t,selector)=>assert(await t.visible(selector),'Expected visible '+selector);
const off=async(t,selector)=>assert(!await t.visible(selector),'Expected hidden '+selector);
const pressed=async(t,selector,yes=true)=>eq(await t.attr(selector,'aria-pressed'),String(yes),selector);
const lang=async(t,l)=>{await t.click('button[data-lang="'+l+'"]');await pressed(t,'button[data-lang="'+l+'"]');};
const topic=async(t,item,l='en')=>{
  const values=await t.el('#question > span').allTextContents();
  deep(values,l==='bi'?[item.q,item.cn]:[l==='en'?item.q:item.cn],'prompt must be unchanged in '+l);
};
const filter=async(t,kind,value)=>t.click('#'+kind+' [data-value="'+value+'"]');
const review=async(t,kind)=>{await t.click('#options');await t.click('[data-review="'+kind+'"]');};
const checkText=async(t,selector,value)=>eq(await t.el(selector).textContent(),value,selector);
const audio=async t=>t.page.evaluate(()=>window.noteLog);
const start=async(t,part)=>{await t.go(part+'/');await t.click('#start');await t.view('prep');};
const beginSpeech=async t=>{await t.next(305000);await t.view('speak');};
const advance=async t=>{await beginSpeech(t);await t.click('#skip');await t.view('change');await t.next(5000);await t.view('prep');};
const marks=async(t,b,m)=>{await pressed(t,'#bookmark',b);await pressed(t,'#misunderstood',m);};
const viewPortClear=async(t,selectors)=>{
  const problems=await t.page.evaluate(selectors=>{
    const errors=[];
    if(document.documentElement.scrollWidth>innerWidth+1)errors.push('page extends outside width '+document.documentElement.scrollWidth+' > '+innerWidth);
    for(const selector of selectors) {
      const el=document.querySelector(selector),r=el.getBoundingClientRect();
      if(!r.width||!r.height||r.left< -1||r.right>innerWidth+1)errors.push(selector+' left '+r.left+' right '+r.right+' width '+r.width);
      if(r.top< -1||r.bottom>innerHeight+1)errors.push(selector+' top '+r.top+' bottom '+r.bottom+' in '+innerHeight);
      const center=document.elementFromPoint(r.left+r.width*.5,r.top+r.height*.5);
      if(el.matches('a,button')&&!el.contains(center))errors.push(selector+' covered by '+(center?.id||center?.tagName));
    }
    return errors;
  },selectors);
  deep(problems,[],'Layout');
};
const verifyAudio=notes=>{
  eq(notes.length,5,'one five-beep group');
  notes.forEach((note,n)=>{
    assert(Math.abs(note.at-notes[0].at-n)<0.002,'beep '+n+' spacing');
    assert(Math.abs(note.stop-note.at-.25)<0.002,'beep duration');
  });
};

add('menu-grid-legacy-contract',async t=>{
  await t.go();
  deep(legacy(t.received['practice.js']),original,'entire legacy material compared against checkpoint');
  deep([legacyItems.length,hardItems.length,original.extra.length],[785,36,50]);
  await lang(t,'bi');
  const tiles=await t.el('.paths a').evaluateAll(a=>a.map(el=>{const r=el.getBoundingClientRect();return {title:el.innerText,href:el.href,x:r.x,y:r.y,w:r.width,h:r.height};}));
  eq(tiles.length,4);
  for(const [n,part] of ['all','hardest','words','quotes'].entries()){
    const tile=tiles[n];
    eq(tile.href,base+part+'/?lang=bi');
    assert.match(tile.title,[/785/,/36[\s\S]*50/,/1,000/,/1,000/][n]);
    assert.match(tile.title,[/全部题目/,/高难度题目/,/单词与短语/,/名言与类比/][n]);
    assert(tile.w>130&&tile.h>85,'menu hit target');
  }
  eq(tiles[0].x,tiles[2].x);eq(tiles[1].x,tiles[3].x);eq(tiles[0].y,tiles[1].y);eq(tiles[2].y,tiles[3].y);
  assert(tiles[1].x>tiles[0].x && tiles[2].y>tiles[0].y);
  eq(t.hits.filter(name=>name.startsWith('data/')).length,0);
  await viewPortClear(t,['#languages button','#allLink','#hardLink','#wordsLink','#quotesLink']);
  await t.snap('menu-bi');
},{width:320,height:568,touch:true});
for(const [part,items] of [['all',legacyItems],['hardest',hardItems]])add('legacy-'+part+'-hints-extra',async t=>{
  await t.go(part+'/index.html?lang=bi');
  await t.stats(0,items.length);
  await t.click('#options');await off(t,'#filters');await t.press('Escape');
  await t.click('#start');
  const item=items[0];
  await topic(t,item,'bi');
  await off(t,'#tips');await off(t,'#help');
  await t.press('h');
  deep(await t.el('#steps li [lang=en]').allTextContents(),item.tips);
  deep(await t.el('#steps li [lang=zh-Hans]').allTextContents(),item.coach.slice(0,3));
  await t.click('#explain');await checkText(t,'#meaning',item.zh);
  deep(await t.el('#ideas li [lang=en]').allTextContents(),item.ideas);
  deep(await t.el('#ideas li [lang=zh-Hans]').allTextContents(),item.coach.slice(3,6));
  await t.click('#backHint');await on(t,'#tips');
  await t.click('#skip');await topic(t,items[1],'bi');await t.stats(0,items.length-1,1);
  await t.click('#bookmark');await t.click('#more');await t.view('ready');await t.stats(0,50);
  await t.click('#start');await topic(t,original.extra[0],'bi');
  await t.click('#skip');await topic(t,original.extra[1],'bi');
  await t.reload();await t.stats(0,49,1);await t.click('#more');await t.click('#start');await topic(t,items[1],'bi');await marks(t,true,false);
  await t.click('#browse');await t.click('[data-deck="1"]');await t.click('#grid button:last-child');
  await t.click('#start');await topic(t,original.extra[49],'bi');await t.click('#skip');await topic(t,original.extra[1],'bi');
  eq(t.hits.filter(name=>name.startsWith('data/')).length,0);
});
add('legacy-upgrade-and-continue',async t=>{
  await t.go('all/?lang=zh');eq(await t.text('#count'),'417 / 785');await t.stats(0,785);
  await t.click('#start');await topic(t,legacyItems[416],'zh');assert.match(await t.attr('#sound','title'),/开启声音/);
  await t.click('#skip');await t.reload();await t.stats(0,784,1);eq(await t.text('#count'),'418 / 785');
  await t.go('hardest/');await t.view('break');await t.stats(36,0);
  await t.click('#start');await topic(t,original.extra[0]);await t.stats(0,50);
  await t.click('#more');await t.view('break');
},{seed:{'speakKai-esdp-26-v3-all':{deck:0,index:416,muted:true},'speakKai-esdp-26-v3-hardest':{deck:0,index:35,finished:true}}});
add('back-forward-refresh-bank-isolation',async t=>{
  await t.go();await lang(t,'bi');
  for(const [id,part,count] of [['#allLink','all',785],['#hardLink','hardest',36],['#wordsLink','words',1000],['#quotesLink','quotes',1000]]){
    await t.click(id);await t.ready();await t.stats(0,count);await t.click('#start');
    await t.click('#skip');await t.click('#bookmark');const saved=await t.id();
    await t.click('#homeLink');await t.ready();await on(t,'#landing');
    await t.page.goBack();await t.ready();await t.stats(0,count-1,1);await t.click('#start');eq(await t.id(),saved);await marks(t,true,false);
    await t.page.goForward();await t.ready();await on(t,'#landing');
    const state=await t.storage();eq(state[part].banks[0].bookmarks.length,1);
  }
  deep(Object.keys(await t.storage()).sort(),['all','hardest','quotes','words']);
});
for(const part of ['words','quotes'])add('language-lazy-explanations-'+part,async t=>{
  await t.go(part+'/index.html?lang=zh');await t.stats(0,1000);
  const items=t.received[dataFile(part)],lib=t.received['data/library.json'];
  eq(items.length,1000);eq(new Set(items.map(i=>i.id)).size,1000);
  deep([...new Set(items.map(i=>i.level))],[1,2,3,4,5]);
  deep(t.hits.filter(name=>name.startsWith('data/')).sort(),['data/library.json',dataFile(part)]);
  const item=items[0];
  await t.click('#start');await topic(t,item,'zh');await off(t,'#more');await off(t,'#tips');await off(t,'#help');
  await t.next(43320);await lang(t,'bi');await topic(t,item,'bi');eq(await t.text('#time'),'4:17');
  await t.click('#showHelp');
  deep(await t.el('#steps li [lang=en]').allTextContents(),item.strategies.map(id=>lib.strategies[id].en));
  deep(await t.el('#steps li [lang=zh-Hans]').allTextContents(),item.strategies.map(id=>lib.strategies[id].zh));
  eq(t.hits.filter(name=>details(part).test(name)).length,0,'no explanation prefetch');
  await t.click('#explain');await onLoaded(t);
  const shard='data/'+part+'/'+item.chunk+'.json';
  const detail=t.received[shard][item.id];
  for(const mode of ['bi','zh','en']){
    if(mode!=='bi')await lang(t,mode);
    await onLoaded(t);await topic(t,item,mode);
    for(const field of ['meaning','literal','credit','background','pitfall','alternative']){
      const pair=detail[field];
      if(pair) await checkText(t,'#'+field,mode==='bi'?pair.en+pair.zh:pair[mode]);
      else eq(await t.el('#'+field).count(),0);
    }
    deep(await t.el('#ideas li').allTextContents(),detail.directions.map(p=>mode==='bi'?p.en+p.zh:p[mode]));
  }
  await t.click('#showHelp');await off(t,'#help');eq(await t.el('#detail').textContent(),'');
  await t.next(256680);await t.view('cue');await off(t,'#showHelp');await t.next(5000);await t.view('speak');
  await off(t,'#tips');await off(t,'#help');await topic(t,item);
  eq(t.hits.filter(name=>details(part).test(name)).length,1);
  await t.reload();await pressed(t,'button[data-lang="en"]');await t.click('#start');await topic(t,item);
});
async function onLoaded(t){await t.el('#meaning').waitFor({state:'visible'});}

add('full-round-every-phase-and-pause',async t=>{
  await start(t,'all');await t.click('#sound');eq(await t.text('#time'),'5:00');
  await t.next(22600);eq(await t.text('#time'),'4:38');await t.click('#pause');await t.next(32000);eq(await t.text('#time'),'4:38');
  await t.click('#pause');await t.next(277399);eq(await t.text('#time'),'0:01');await t.next(1);
  for(const phase of ['cue','change']){
    await t.view(phase);
    for(const left of ['5','4','3','2','1']){
      eq(await t.text('#time'),left);await off(t,'#showHelp');
      if(left==='3'){
        await t.click('#options');await t.next(8100);await t.press('Escape');eq(await t.text('#time'),'3');
      }
      await t.next(1000);
    }
    if(phase==='cue'){
      await t.view('speak');eq(await t.text('#time'),'1:30');await t.next(79999);eq(await t.text('#time'),'0:11');
      await t.next(1001);eq(await t.text('#time'),'0:09');assert.match(await t.attr('#timerBlock','class'),/urgent/);
      await t.next(9000);
    }
  }
  await t.view('prep');eq(await t.text('#time'),'5:00');await t.stats(1,784);eq(await t.id(),'2');
  eq((await audio(t)).length,0,'muted round');
});
add('keyboard-fullscreen-stop-reset-next',async t=>{
  await t.go('quotes/');await t.press('Space');await t.view('prep');
  // Fullscreen changes are asynchronous. Wait for the accessible control to
  // reflect the event and check the native state at each step.
  const full=async expected=>{
    await t.el('#screen[title^="'+(expected?'Exit full screen':'Full screen')+'"]').waitFor({state:'visible'});
    eq(await t.page.evaluate(()=>!!document.fullscreenElement),expected);
  };
  await full(true);
  for(let n=0;n<3;n++){await t.press('f');await full(false);await t.click('#screen');await full(true);}
  await t.press('m');assert.match(await t.attr('#sound','title'),/Turn sound on/);
  await t.press('q');await on(t,'#chooser');await t.press('s');await t.press('Escape');eq(await t.id(),'B0001');
  await t.press('h');await on(t,'#tips');await t.press('h');await off(t,'#tips');
  await t.next(13100);await t.press('Space');eq(await t.text('#time'),'4:47');await t.next(21000);eq(await t.text('#time'),'4:47');
  await t.press('r');eq(await t.text('#time'),'5:00');await t.next(3000);eq(await t.text('#time'),'5:00');
  await t.press('Space');await beginSpeech(t);await t.next(29700);await t.press('t');await t.view('stopped');eq(await t.text('#time'),'0:29');
  await t.next(58000);eq(await t.text('#time'),'0:29');await t.press('h');await on(t,'#tips');
  await t.press('n');await t.view('change');await t.next(4999);eq(await t.text('#time'),'1');await t.next(1);await t.view('prep');
  eq(await t.id(),'B0002');await t.stats(1,999);await t.press('s');eq(await t.id(),'B0003');await t.stats(1,998,1);
  await t.reload();assert.match(await t.attr('#sound','title'),/Turn sound on/);await t.stats(1,998,1);
});
add('speech-stop-pause-language-draft-cancel',async t=>{
  await start(t,'words');await beginSpeech(t);await t.next(16200);await t.click('#pause');await lang(t,'zh');
  await t.click('#options');await filter(t,'levels','5');await t.next(15000);await t.click('#closeSettings');eq(await t.text('#phase'),'暂停');eq(await t.text('#time'),'1:14');
  await t.click('#stop');await t.view('stopped');eq(await t.text('#time'),'0:16');await t.click('#options');await pressed(t,'#levels [data-value="all"]');await t.click('#apply');
  await t.view('stopped');await t.click('#skip');await t.view('change');await t.next(2011);
  await lang(t,'bi');eq(await t.text('#time'),'3');await t.click('#options');await filter(t,'levels','3');await t.click('#apply');await t.view('ready');
  const items=t.received[dataFile('words')],subset=items.filter(i=>i.level===3);
  await t.stats(0,subset.length);await t.click('#start');eq(await t.id(),subset[0].id);
  await t.click('#options');await filter(t,'levels','all');await t.click('#apply');await t.stats(1,999);
  await t.click('#start');eq(await t.id(),items[1].id);
});
for(const action of ['refresh','home','extra','choose','review'])add('changeover-'+action+'-counts-once',async t=>{
  await start(t,'hardest');await t.click('#bookmark');await beginSpeech(t);await t.click('#skip');await t.next(1700);await t.view('change');
  if(action==='refresh')await t.reload();
  if(action==='home'){await t.click('#homeLink');await t.ready();await t.click('#hardLink');await t.ready();}
  if(action==='extra'){await t.click('#more');await t.stats(0,50);await t.click('#more');}
  if(action==='choose'){await t.click('#browse');await t.click('#grid button:nth-child(2)');}
  if(action==='review'){await review(t,'bookmarks');await t.click('#options');await t.click('#returnMain');}
  await t.view('ready');await t.stats(1,35);await t.reload();await t.stats(1,35);
  await t.click('#start');eq(await t.id(),String(hardItems[1].id));
});
add('muted-then-resumed-cue-audio',async t=>{
  await start(t,'words');await t.next(300000);verifyAudio(await audio(t));
  await t.next(1200);await t.click('#sound');assert((await audio(t)).every(n=>n.canceledAt!==undefined),'mute cancels queued beeps');
  await t.next(400);await t.click('#sound');
  const resumed=(await audio(t)).slice(5);eq(resumed.length,3,'unmute schedules only remaining cue beeps');
  assert(Math.abs(resumed[0].at-resumed[0].scheduled-.4)<.002);
  await t.click('#pause');assert((await audio(t)).every(n=>n.canceledAt!==undefined),'pause cancels queued beeps');
  await t.next(40000);await t.click('#pause');eq((await audio(t)).length,11);
  await t.click('#reset');assert((await audio(t)).every(n=>n.canceledAt!==undefined),'reset cancels queued beeps');
});
add('native-audio-ends-two-groups-of-five',async t=>{
  await start(t,'all');await t.next(300000);
  const deltas=[];
  for(const phase of ['cue','change']){
    await t.view(phase);const index=phase==='cue'?0:5;
    for(let n=0;n<5;n++){
      eq(await t.text('#time'),String(5-n));await delay(1000);await t.next(1000);
    }
    const group=(await audio(t)).slice(index);
    verifyAudio(group);
    assert(group.every(n=>n.end!==undefined && n.end>=n.stop-.012),'native audio clock reached all stop times');
    deltas.push(group.map(n=>+(n.end-group[0].end).toFixed(3)));
    if(phase==='cue'){await t.view('speak');await t.next(90000);}
  }
  t.record('beepEndOffsetsSeconds',deltas);await t.stats(1,784);await t.view('prep');
});
add('marks-review-reload-detour-and-progress',async t=>{
  await start(t,'words');await t.click('#bookmark');await t.click('#misunderstood');await t.click('#misunderstood');await marks(t,true,false);
  await t.click('#skip');await t.click('#bookmark');await t.click('#misunderstood');await advance(t);
  await t.click('#misunderstood');await t.click('#skip');await t.click('#bookmark');await t.stats(1,997,2);
  await t.click('#options');deep(await t.el('#reviews button b').allTextContents(),['3','2','2']);
  await t.click('[data-review="bookmarks"]');await t.stats(0,3);await t.click('#start');eq(await t.id(),'A0001');
  await t.click('#bookmark');await advance(t);eq(await t.id(),'A0002');await t.stats(1,2);
  await t.reload();await t.stats(1,2);await t.click('#start');eq(await t.id(),'A0002');await marks(t,true,true);
  await t.click('#skip');eq(await t.id(),'A0004');await t.stats(1,1,1);
  await beginSpeech(t);await t.click('#skip');await t.view('reviewEnd');await t.stats(2,0,1);
  await t.reload();await t.view('reviewEnd');await t.click('#start');await t.view('ready');await t.stats(3,996,1);
  await t.click('#start');eq(await t.id(),'A0005');
  await review(t,'misunderstood');await t.stats(0,2);await t.click('#start');eq(await t.id(),'A0002');
  await t.click('#skip');eq(await t.id(),'A0003');await t.click('#misunderstood');await t.click('#options');await t.click('#returnMain');
  await t.stats(3,996,1);await t.click('#start');eq(await t.id(),'A0005');
  await review(t,'skipped');await t.stats(0,1);await t.click('#start');eq(await t.id(),'A0003');
  await beginSpeech(t);await t.next(90000);await t.view('reviewEnd');await t.click('#start');await t.stats(4,996);
  await t.click('#options');deep(await t.el('#reviews button b').allTextContents(),['2','0','1']);assert(await t.el('[data-review="skipped"]').isDisabled());
});
add('review-active-shortcut-does-not-repeat',async t=>{
  await start(t,'quotes');
  for(let i=0;i<3;i++){await t.click('#bookmark');await t.click('#skip');}
  await review(t,'bookmarks');await t.click('#start');await t.click('#skip');eq(await t.id(),'B0002');await t.next(10000);
  await t.click('#options');
  if(await t.el('[data-review="bookmarks"]').isEnabled()){
    await t.click('[data-review="bookmarks"]');
    if(await t.visible('#start'))await t.click('#start');
    eq(await t.id(),'B0002','reselecting the same active review repeated a visited question without warning');eq(await t.text('#time'),'4:50');await t.stats(0,2,1);
  }
});
add('skip-review-completes-shuffled-list-once',async t=>{
  await start(t,'quotes');await t.click('#options');await t.click('[data-order="shuffle"]');await t.click('#apply');await t.click('#start');
  const marked=[];
  for(let n=0;n<7;n++){marked.push(await t.id());await t.click('#skip');}
  eq(new Set(marked).size,7);
  const resume=await t.id();
  await review(t,'skipped');await t.click('#start');
  const seen=[];
  for(let n=0;n<7;n++){
    if(n===3){await t.reload();await t.click('#start');}
    seen.push(await t.id());await beginSpeech(t);await t.click('#skip');
    if(n<6){await t.view('change');await t.next(5000);}
  }
  deep(seen.sort(),marked.sort());await t.view('reviewEnd');await t.click('#start');await t.stats(7,993);await t.click('#start');eq(await t.id(),resume);
  await t.click('#options');assert(await t.el('[data-review="skipped"]').isDisabled());
});
for(const part of ['words','quotes'])add('combined-filter-persistence-'+part,async t=>{
  await t.go(part+'/');const items=t.received[dataFile(part)];
  const subs=[...new Set(items.filter(i=>[2,5].includes(i.level)).map(i=>i.sub))].slice(0,2);
  eq(subs.length,2);
  const subset=items.filter(i=>[2,5].includes(i.level)&&subs.includes(i.sub));
  await t.click('#options');for(const l of [2,5])await filter(t,'levels',l);for(const sub of subs)await filter(t,'subcategories',sub);
  assert((await t.text('#matches')).startsWith(String(subset.length)+' '));
  await t.click('#apply');await t.stats(0,subset.length);await t.click('#start');
  for(const item of subset.slice(0,4)){eq(await t.id(),item.id);await t.click('#skip');}
  await t.reload();await t.stats(0,subset.length-4,4);await t.click('#options');
  for(const value of subs)await pressed(t,'#subcategories [data-value="'+value+'"]');
  await t.click('[data-order="shuffle"]');await t.click('#apply');await t.click('#start');
  const got=[];
  for(let n=0;n<Math.min(12,subset.length-4);n++){got.push(await t.id());await t.click('#skip');}
  eq(new Set(got).size,got.length);assert(got.every(id=>subset.slice(4).some(i=>id===i.id)));
  const current=await t.id();await t.reload();await t.click('#start');eq(await t.id(),current);
  await t.click('#options');await filter(t,'levels','all');await filter(t,'subcategories','all');await t.click('[data-order="sequential"]');await t.click('#apply');
  await t.stats(0,1000-got.length-4,got.length+4);await t.click('#start');eq(await t.id(),items[0].id);
});
add('bank-restart-cancel-then-confirm',async t=>{
  await start(t,'words');await t.click('#bookmark');await t.click('#misunderstood');await t.click('#skip');await advance(t);await t.stats(1,998,1);
  await t.click('#options');await t.click('#restart');await t.click('#cancelRestart');await t.click('#closeSettings');
  await t.stats(1,998,1);eq(await t.id(),'A0003');
  await t.click('#options');await t.click('#restart');await t.click('#doRestart');await t.stats(0,1000);
  await t.reload();await t.stats(0,1000);await t.click('#start');eq(await t.id(),'A0001');await marks(t,true,true);
});
add('filtered-restart-preserves-unselected',async t=>{
  await start(t,'words');const items=t.received[dataFile('words')];
  await t.click('#skip');await advance(t);
  const sub=items.find(i=>i.level===5).sub,count=items.filter(i=>i.level===5&&i.sub===sub).length;
  await t.click('#options');await filter(t,'levels','5');await filter(t,'subcategories',sub);await t.click('#apply');await t.stats(0,count);
  for(let n=0;n<count;n++)await t.click('#welcomeSkip');
  await t.view('done');await t.stats(0,0,count);
  await t.click('#start');await t.stats(0,count);await t.click('#options');await filter(t,'levels','all');await filter(t,'subcategories','all');await t.click('#apply');
  await t.stats(1,998,1);await t.click('#start');eq(await t.id(),items[2].id);
});
add('startup-failure-retry-and-localization',async t=>{
  t.effects.set(dataFile('words'),{body:'not valid JSON',contentType:'application/json'});
  await t.go('words/?lang=zh');await on(t,'#retry');await off(t,'#start');await off(t,'#options');await on(t,'#homeLink');
  assert.match(await t.text('#loadingStatus'),/加载失败/);
  await lang(t,'en');assert.match(await t.text('#loadingStatus'),/could not load/);
  t.effects.set('data/library.json',{json:{strategies:{},subcategories:{}}});
  await t.click('#retry');await t.el('#retry').waitFor({state:'visible'});await off(t,'#start');
  await t.click('#retry');await t.el('#start').waitFor({state:'visible'});await t.stats(0,1000);await t.click('#start');eq(await t.id(),'A0001');
});
add('explanation-failure-retry-and-stale-response',async t=>{
  await start(t,'quotes');
  const shard='data/quotes/0.json';
  t.effects.set(shard,{json:{}});
  await t.click('#showHelp');await t.click('#explain');await t.el('#detail button').waitFor({state:'visible'});
  assert.match(await t.text('#detail button'),/Try again/);await t.click('#detail button');await onLoaded(t);
  await checkText(t,'#meaning',t.received[shard]['B0001'].meaning.en);await t.click('#skip');await off(t,'#help');
  await t.reload();const release=t.hold(shard);
  try{
    await t.click('#start');await t.click('#showHelp');await t.click('#explain');await on(t,'#help');
    const before=await t.text('#detail');assert.match(before,/Loading/);
    await t.click('#skip');eq(await t.id(),'B0003');await off(t,'#help');await t.click('#showHelp');await t.click('#explain');await lang(t,'zh');
  }finally{release();}
  await onLoaded(t);eq(await t.id(),'B0003');await checkText(t,'#meaning',t.received[shard]['B0003'].meaning.zh);
  eq(t.hits.filter(n=>n===shard).length,3,'overlapping detail requests should be shared');
});
add('blocked-storage-audio-and-fullscreen-fallbacks',async t=>{
  await t.context.addInitScript(()=>{Element.prototype.requestFullscreen=()=>Promise.reject(new Error('Fullscreen blocked'));});
  await t.go('words/');assert.match(await t.text('#toast'),/only be saved/);await t.click('#screen');assert.match(await t.text('#toast'),/full-screen/);
  await t.click('#start');assert.match(await t.text('#toast'),/Sound unavailable/);
  await t.next(300000);await t.view('cue');await t.next(5000);await t.view('speak');await t.click('#skip');await t.next(5000);
  await t.stats(1,999);await t.click('#bookmark');await t.click('#skip');await t.stats(1,998,1);
},{restricted:true,silent:true});
add('malformed-and-outdated-saved-state',async t=>{
  await t.go('words/?lang=unknown');await pressed(t,'button[data-lang="en"]');await t.stats(1,998,1);await t.click('#start');eq(await t.id(),'A0003');
  await marks(t,true,false);await t.go('all/');await t.stats(0,785);await t.click('#start');eq(await t.id(),'1');
},{seed:{'esdp26-language':'unknown','speakKai-esdp-26-v4-all':'{malformed','speakKai-esdp-26-v4-words':{deck:0,banks:[{cursor:'A0000',completed:['A0001','A0001','A9999'],skipped:['A0001','A0002'],levels:[6],subs:['unknown'],order:'unsupported',bookmarks:['A0003','A0003'],review:{kind:'obsolete',ids:['bad']}}]}}});
add('touch-reading-and-controls-portrait',async t=>{
  await t.go('quotes/?lang=bi');await t.el('#start').tap();
  await viewPortClear(t,['#homeLink','#browse','#options','#sound','#screen','#pause','#reset','#skip','#time','#showHelp']);
  await t.el('#showHelp').tap();await viewPortClear(t,['#explain','#pause','#reset','#skip','#time']);await t.el('#explain').tap();await onLoaded(t);
  await t.snap('phone-reading-bi');await viewPortClear(t,['#backHint','#pause','#reset','#skip','#time']);
  const scroll=()=>t.el('#detail').evaluate(el=>[el.scrollTop,el.scrollHeight-el.clientHeight]);
  const [pos,max]=await scroll();
  if(max>1){
    await on(t,'#readDetail');await t.el('#readDetail').tap();await delay(95);assert((await scroll())[0]>pos,'tap to scroll detailed reading');
    await t.el('#detail').focus();await t.press('End');await delay(240);assert((await scroll())[0]>=max-2,'keyboard can reach last section');
  }
  await t.el('#backHint').tap();await on(t,'#tips');await t.el('#options').tap();await viewPortClear(t,['#apply','#closeSettings']);
  await filter(t,'levels','5');await t.el('#apply').tap();await t.el('#start').tap();await t.el('#skip').tap();
  await t.snap('phone-l5-bi');
},{width:360,height:640,touch:true});
add('touch-landscape-classroom-controls',async t=>{
  await t.go('words/?lang=bi');await t.el('#start').tap();await t.el('#skip').tap();
  await viewPortClear(t,['#homeLink','#options','#pause','#skip','#showHelp','#bookmark','#misunderstood','#time']);
  await t.el('#showHelp').tap();await viewPortClear(t,['#pause','#skip','#time','#explain']);
  await t.snap('landscape-strategy');await t.el('#explain').tap();await onLoaded(t);await viewPortClear(t,['#pause','#skip','#time','#backHint']);
  await t.el('#showHelp').tap();await t.next(300000);await viewPortClear(t,['#pause','#skip','#time']);await t.next(5000);
  await viewPortClear(t,['#pause','#skip','#time','#reset','#stop']);await t.el('#stop').tap();await t.view('stopped');
},{width:640,height:360,touch:true});
add('keyboard-navigation-focus-dialog-and-links',async t=>{
  await t.go();const focused=()=>t.page.evaluate(()=>document.activeElement.id||document.activeElement.dataset.lang||document.activeElement.tagName);
  await t.press('Tab');eq(await focused(),'en');
  await t.press('Tab');await t.press('Space');await pressed(t,'button[data-lang="bi"]');
  await t.press('Tab');await t.press('Tab');eq(await focused(),'allLink');await t.press('Enter');await t.ready();
  await t.press('Space');await t.view('prep');await t.press('q');await on(t,'#chooser');
  await t.press('Escape');await off(t,'#chooser');await t.press('Tab');await t.press('h');await on(t,'#tips');eq(await focused(),'explain');
  await t.press('Space');await onLoaded(t);eq(await focused(),'detail');
  await t.press('h');await off(t,'#help');await t.press('s');eq(await t.id(),'2');
});

// Use DOM clicks in bounded groups to audit every ID while keeping the browser
// responsive. Read the actual topic spans, including Chinese text, at every step.
async function walk(t,expected,shuffle,end){
  const actual=[];
  while(actual.length<expected.length){
    const slice=await t.page.evaluate(count=>{
      const rows=[];
      for(let i=0;i<count;i++){
        if(document.body.dataset.view!=='prep')break;
        const src=document.getElementById('source').textContent;
        const texts=[...document.querySelectorAll('#question span')].map(el=>el.textContent);
        rows.push([src.match(/#(\w+)$/)?.[1],...texts]);
        document.getElementById('skip').click();
      }
      return rows;
    },Math.min(45,expected.length-actual.length));
    assert(slice.length,'bank exhausted early at '+actual.length);
    actual.push(...slice);
  }
  await t.view(end);await t.stats(0,0,expected.length);
  const rows=expected.map(i=>[String(i.id).replace(/^extra/,''),i.q,i.cn]);
  if(shuffle){
    assert(actual.some((row,n)=>row[0]!==rows[n][0]),'shuffle must change order');
    actual.sort();rows.sort();
  }
  for(let n=0;n<rows.length;n++)deep(actual[n],rows[n],'prompt '+(n+1));
  eq(new Set(actual.map(row=>row[0])).size,actual.length,'every displayed ID must be unique');
}
for(const part of ['all','hardest','words','quotes'])add('all-prompts-'+part,async t=>{
  const expanded=part==='words'||part==='quotes';
  await t.go(part+'/?lang=bi');
  const expected=expanded?t.received[dataFile(part)]:part==='all'?legacyItems:hardItems;
  await t.click('#sound');
  const shuffle=process.argv.includes('--reverse') ? part==='all'||part==='words' : part==='quotes'||part==='hardest';
  if(shuffle){await t.click('#options');await t.click('[data-order="shuffle"]');await t.click('#apply');}
  await t.click('#start');await walk(t,expected,shuffle,expanded?'done':'break');
  await t.reload();await t.stats(0,0,expected.length);await t.click('#start');
  if(!expanded){await walk(t,original.extra,false,'done');await t.click('#start');}
  await t.stats(0,expected.length);await t.view('prep');
  t.record('uniquePromptsInMainRun',expected.length);
  if(!expanded)t.record('uniqueExtraPrompts',50);
  eq(t.hits.filter(name=>/\/\d+[.]json$/.test(name)).length,0,'no detail shard for skip-only traversal');
});
for(const part of ['words','quotes'])add('range-picker-shard-boundaries-'+part,async t=>{
  await t.go(part+'/?lang=bi');
  const items=t.received[dataFile(part)];
  const samples=[0,99,100,199,200,380,400,555,660,707,801,999];
  for(const position of samples){
    await t.click('#browse');
    await t.el('#range').selectOption(String(48*Math.floor(position/48)));
    const item=items[position];
    await t.click('#grid button:nth-child('+(position%48+1)+')');await t.click('#start');await topic(t,item,'bi');
    await t.click('#showHelp');await t.click('#explain');await onLoaded(t);
    const notes=t.received['data/'+part+'/'+item.chunk+'.json'][item.id];
    await checkText(t,'#meaning',notes.meaning.en+notes.meaning.zh);
    deep(await t.el('#ideas li').allTextContents(),notes.directions.map(d=>d.en+d.zh));
  }
  eq(t.hits.filter(name=>details(part).test(name)).length,10,'each shard fetched once');
  t.record('sampledDetailIDs',samples.map(p=>items[p].id));
});

add('adaptation-label-level-and-source-gating',async t=>{
  // Add a synthetic badge to a fixture only. Real data supplies its own flags.
  if(source==='fixtures'){
    const fixture=require('./app-fixtures.cjs')()[dataFile('quotes')];
    fixture[0].adapted=true;
    t.effects.set(dataFile('quotes'),{json:fixture});
  }
  await t.go('quotes/?lang=bi');
  const items=source==='fixtures'?null:t.received[dataFile('quotes')];
  const position=items?items.findIndex(item=>item.adapted===true):0;
  if(position<0){t.record('limitation','No adaptation badges declared in the supplied index. Checked the normal level display only.');await t.click('#start');await on(t,'#topicLevel');await off(t,'#adapted');return;}
  if(position>0){
    await t.click('#browse');await t.el('#range').selectOption(String(48*Math.floor(position/48)));
    await t.click('#grid button:nth-child('+(position%48+1)+')');
  }
  await t.click('#start');await on(t,'#adapted');await on(t,'#topicLevel');
  assert.match(await t.text('#adapted'),/Adapted.*改写/i);
  assert.match(await t.text('#topicLevel'),new RegExp('Level '+(items?items[position].level:1)+' 级','i'));
  await viewPortClear(t,['#adapted','#topicLevel','#bookmark','#showHelp','#misunderstood','#pause','#skip']);
  await t.click('#showHelp');eq(t.hits.filter(n=>details('quotes').test(n)).length,0);await off(t,'#credit');
  await t.click('#explain');await onLoaded(t);await on(t,'#credit');
  await lang(t,'zh');eq(await t.text('#adapted'),'改写');
},{width:360,height:640,touch:true});
add('impossible-filter-blocked-and-recoverable',async t=>{
  // Force an unavailable combination via an isolated fixture index, not by
  // reaching into the app's selection code. This input is not a real-data audit.
  const mocked=require('./app-fixtures.cjs')();const fixture=mocked[dataFile('words')];
  for(const row of fixture)if(row.level===1&&row.sub==='sub0')row.sub='sub1';
  t.effects.set(dataFile('words'),{json:fixture});t.effects.set('data/library.json',{json:mocked['data/library.json']});
  await t.go('words/');await t.click('#options');await filter(t,'levels',1);await filter(t,'subcategories','sub0');
  assert(await t.el('#apply').isDisabled());assert.match(await t.text('#matches'),/No matches/);
  await filter(t,'levels',2);assert(await t.el('#apply').isEnabled());await t.click('#apply');
  const subset=fixture.filter(row=>row.sub==='sub0'&&row.level===2);await t.stats(0,subset.length);
  await t.click('#start');eq(await t.id(),subset[0].id);
});
require('./coaching.cjs')({add,lang,topic});
async function execute(){
  const browser=await launch();
  const report={source,url:base,started:new Date().toISOString(),browser:browser.version(),files:{},cases:[]};
  const expression=option('only'), pick=expression?new RegExp(expression):null;
  const dest=path.join(out,pick?'subset.json':'report.json');
  try{
    for(const test of cases){
      if(pick&&!pick.test(test.name))continue;
      const row={name:test.name},begin=Date.now();
      const t=await scenario(browser,test.prefs);
      t.record=(key,value)=>{row[key]=value;};
      try{
        await test.run(t);
        await t.done();row.status='pass';
      }catch(error){
        row.status='fail';row.message=error.message;row.stack=error.stack?.split('\n').slice(-5);row.errors=t.errors;
        if(!t.page.isClosed()){
          row.view=await t.page.evaluate(()=>({view:document.body.dataset.view,body:document.body.innerText.slice(0,700)})).catch(()=>null);
          await t.snap('failed-'+test.name).catch(()=>{});await t.context.close().catch(()=>{});
        }
      }
      for(const [filename,hash] of Object.entries(t.seen)){
        const old=report.files[filename];
        if(old&&old!==hash)(row.changedDuringRun??=[]).push(filename);
        report.files[filename]=hash;
      }
      row.durationMs=Date.now()-begin;
      report.cases.push(row);
      console.log(row.status.toUpperCase(),row.name,row.message?.slice(0,440)||'');
      fs.writeFileSync(dest,JSON.stringify(report,null,2));
    }
  }finally{await browser.close();}
  const pass=report.cases.filter(t=>t.status==='pass').length;
  report.durationSeconds=(Date.now()-Date.parse(report.started))/1000;
  report.passed=pass;report.total=report.cases.length;
  fs.writeFileSync(dest,JSON.stringify(report,null,2));
  console.log('Passed '+pass+' / '+report.total+' in '+report.durationSeconds+'s.');
  if(pass!==report.total||!pass)process.exitCode=1;
}
execute().catch(error=>{console.error(error);process.exitCode=1;});
