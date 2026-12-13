'use strict';
const assert=require('node:assert/strict');
const {legacyItems,hardItems,original}=require('./driver.cjs');
const eq=assert.equal,deep=assert.deepEqual;
const fileFor=id=>String(id).startsWith('extra')?'coaching/extra.json':'coaching/packet-'+Math.floor((Number(id)-1)/100)+'.json';
const calls=t=>t.hits.filter(name=>name.startsWith('coaching/'));
const pairText=(pair,mode)=>mode==='bi'?[pair.en,pair.zh]:[pair[mode]];
const fields=['task','experience','pitfall','alternative','literal','background'];
const fieldNames={task:['What the question asks','题目在问什么'],experience:['A moment to recall','回想一个瞬间'],pitfall:['Common misunderstanding','常见误解'],alternative:['Another way to see it','另一种理解'],literal:['Literal translation','字面翻译'],background:['Background','背景']};

async function expectClosed(t){
  eq(await t.visible('#tips'),false);
  eq(await t.visible('#help'),false);
  eq(await t.el('#detail').textContent(),'','discard previous detailed answer');
  deep(await t.el('#steps li').allTextContents(),['','',''],'discard previous strategy text');
}
async function expectPanel(t,item,mode){
  await t.el('#task').waitFor({state:'visible'});
  const supplement=t.received[fileFor(item.id)][item.id];
  assert(supplement?.task&&supplement?.experience&&supplement?.pitfall);
  for(const f of fields){
    if(!supplement[f]){eq(await t.el('#'+f).count(),0);continue;}
    deep(await t.el('#'+f+' span').allTextContents(),pairText(supplement[f],mode),item.id+' '+f);
    const heading=await t.el('#'+f).evaluate(el=>el.previousElementSibling.textContent);
    eq(heading,mode==='bi'?fieldNames[f].join(' '):fieldNames[f][mode==='en'?0:1]);
  }
  deep(await t.el('#ideas li').allTextContents(),item.ideas.map((v,i)=>pairText({en:v,zh:item.coach[i+3]},mode).join('')));
  eq(await t.el('#meaning').textContent(),item.zh);
  if(mode==='en'){
    eq(await t.visible('#meaning'),false,'English mode starts with the translation collapsed');
    await t.click('#detail details summary');eq(await t.visible('#meaning'),true);
    await t.click('#detail details summary');eq(await t.visible('#meaning'),false);
  }else eq(await t.visible('#meaning'),true);
}
async function stepAll(t,items,finalView){
  const prior=calls(t);
  const expectedFiles=[...new Set([...prior,...items.map(i=>fileFor(i.id))])];
  for(let start=0;start<items.length;start+=25){
    const count=Math.min(25,items.length-start);
    // Advance via the rendered buttons. A MutationObserver waits for each
    // asynchronous panel, including every first request at a shard boundary.
    const rows=await t.page.evaluate(async({count,fields})=>{
      const get=id=>document.getElementById(id);
      const texts=selector=>[...document.querySelectorAll(selector)].map(el=>el.textContent);
      const output=[];
      for(let n=0;n<count;n++){
        const id=get('source').textContent.match(/#(\w+)$/)?.[1];
        if(document.body.dataset.view!=='prep'||!get('tips').hidden||!get('help').hidden||get('detail').textContent)throw Error('Stale help before '+id);
        const question=texts('#question span');
        get('showHelp').click();
        if(get('tips').hidden||!get('help').hidden||get('detail').textContent)throw Error('Strategy disclosure at '+id);
        const tips=texts('#steps li');
        await new Promise((resolve,reject)=>{
          const target=get('detail');
          const abort=AbortSignal.timeout(12000);
          const observer=new MutationObserver(()=>{
            if(get('task')){finish();resolve();}
            else if(target.querySelector('button')){finish();reject(Error('Supplement failed at '+id));}
          });
          function fail(){finish();reject(Error('Panel timeout '+id));}
          function finish(){observer.disconnect();abort.removeEventListener('abort',fail);}
          abort.addEventListener('abort',fail);
          observer.observe(target,{childList:true,subtree:true});
          get('explain').click();
        });
        if(get('help').hidden||!get('tips').hidden)throw Error('Detailed help unavailable at '+id);
        const details=Object.fromEntries(fields.map(field=>[field,texts('#'+field+' span')]));
        output.push({id,question,tips,details,meaning:get('meaning').textContent,ideas:texts('#ideas li')});
        get('skip').click();
        if(!get('help').hidden||get('detail').textContent||get('steps').textContent.trim())throw Error('Stale help after '+id);
      }
      return output;
    },{count,fields});
    eq(rows.length,count);
    for(const [offset,row] of rows.entries()){
      const item=items[start+offset], supplement=t.received[fileFor(item.id)]?.[item.id];
      eq(row.id,String(item.id).replace(/^extra/,''));
      deep(row.question,[item.q,item.cn]);eq(row.meaning,item.zh);
      deep(row.tips,item.tips.map((tip,i)=>tip+item.coach[i]));
      deep(row.ideas,item.ideas.map((idea,i)=>idea+item.coach[i+3]));
      for(const f of fields){
        const value=supplement?.[f];
        if(['task','experience','pitfall','alternative'].includes(f))assert(value?.en?.trim()&&value?.zh?.trim(),'missing '+item.id+' '+f);
        deep(row.details[f],value?[value.en,value.zh]:[],item.id+' '+f);
      }
    }
  }
  deep(calls(t),expectedFiles,'one request per coaching file in first-use order');
  await t.view(finalView);await t.stats(0,0,items.length);
}

module.exports=({add,lang,topic})=>{
  for(const [part,items] of [['all',legacyItems],['hardest',hardItems]]){
    add('coaching-all-details-'+part,async t=>{
      await t.go(part+'/?lang=bi');await t.click('#sound');await t.click('#start');deep(calls(t),[]);
      await stepAll(t,items,'break');
      await t.click('#start');await stepAll(t,original.extra,'done');
      eq(t.hits.filter(name=>name.startsWith('data/')).length,0);
      if(part==='all'){
        const ids=calls(t).flatMap(name=>Object.keys(t.received[name]));
        deep(ids.sort(),[...items,...original.extra].map(i=>String(i.id)).sort(),'no omitted or orphan coaching keys');
      }
      t.record('packetPanels',items.length);t.record('extraPanels',original.extra.length);
      t.record('sourceFiles',calls(t));
    });
    add('coaching-language-gating-'+part,async t=>{
      await t.go(part+'/');await t.click('#start');
      for(const [idx,item] of [items[0],original.extra[0]].entries()){
        if(idx){await t.click('#more');await t.click('#start');}
        const previously=calls(t);
        await topic(t,item,'en');await expectClosed(t);await t.click('#showHelp');
        deep(await t.el('#steps li').allTextContents(),item.tips);
        await lang(t,'zh');deep(await t.el('#steps li').allTextContents(),item.coach.slice(0,3));
        deep(calls(t),previously,'supplement must wait for Full Explanation');
        await t.click('#explain');await expectPanel(t,item,'zh');
        for(const mode of ['bi','en','zh','en']){
          await lang(t,mode);await topic(t,item,mode);await expectPanel(t,item,mode);
        }
        if(part==='hardest')await t.snap(idx?'coaching-extra-en':'coaching-hardest-en');
        deep(calls(t),[...previously,fileFor(item.id)]);
        await t.click('#backHint');eq(await t.el('#detail').textContent(),'');
        await t.click('#explain');await expectPanel(t,item,'en');
        await t.click('#skip');await expectClosed(t);await topic(t,idx?original.extra[1]:items[1],'en');
        await t.next(305000);await t.view('speak');await expectClosed(t);
        await t.click('#showHelp');await t.click('#explain');await expectPanel(t,idx?original.extra[1]:items[1],'en');
        await t.click('#stop');await t.view('stopped');await expectClosed(t);
      }
    });
  }

  for(const [part,items,extra] of [['all',legacyItems,false],['hardest',hardItems,false],['hardest',original.extra,true]]){
    const label=extra?'extra':part;
    add('coaching-fallback-retry-'+label,async t=>{
      await t.go(part+'/');if(extra)await t.click('#more');await t.click('#start');
      const item=items[0],filename=fileFor(item.id);
      t.effects.set(filename,extra?{body:'{',contentType:'application/json'}:{json:{}});
      await t.click('#showHelp');await t.click('#explain');await t.el('#detail button').waitFor({state:'visible'});
      eq(await t.visible('#task'),false);await topic(t,item,'en');
      deep(await t.el('#ideas li').allTextContents(),item.ideas,'embedded English ideas survive a lost supplement');
      eq(await t.visible('#meaning'),false,'a missing supplement must not show the Chinese translation in English mode');
      eq(await t.el('#meaning').textContent(),item.zh);
      await t.click('#detail details summary');eq(await t.visible('#meaning'),true);
      await t.click('#detail details summary');eq(await t.visible('#meaning'),false);
      await t.click('#detail button');await expectPanel(t,item,'en');
      deep(calls(t),[filename,filename]);eq(await t.visible('#detail button'),false);
      await t.click('#skip');await expectClosed(t);
    });
    add('coaching-delay-skip-language-'+label,async t=>{
      await t.go(part+'/');if(extra)await t.click('#more');
      const position=extra?0:part==='all'?99:11;
      if(position){
        await t.click('#browse');
        if(part==='all')await t.el('#range').selectOption('96');
        await t.click('#grid button:nth-child('+(position%48+1)+')');
      }
      await t.click('#start');
      const current=items[position],next=items[position+1];
      await topic(t,current,'en');
      const first=fileFor(current.id),second=fileFor(next.id);
      const release=t.hold(first);
      const response=t.page.waitForResponse(res=>new URL(res.url()).pathname.endsWith('/'+first));
      try{
        const requested=t.page.waitForRequest(req=>new URL(req.url()).pathname.endsWith('/'+first));
        await t.click('#showHelp');await t.click('#explain');await requested;
        assert.match(await t.text('#detail'),/Loading/);
        await t.click('#skip');await expectClosed(t);await topic(t,next,'en');
        await t.click('#showHelp');await t.click('#explain');await lang(t,'zh');
        if(first!==second)await expectPanel(t,next,'zh');
      }finally{release();}
      await (await response).finished();
      await expectPanel(t,next,'zh');await topic(t,next,'zh');
      await lang(t,'bi');await expectPanel(t,next,'bi');
      deep(calls(t),[...new Set([first,second])]);
      await t.click('#skip');await expectClosed(t);
      t.record('delayedItem',current.id);t.record('displayedItem',next.id);
    });
  }
};
