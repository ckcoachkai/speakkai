'use strict';
// Complements the main regression suite by rendering every new bilingual panel.
// Run with --real, or with --url for an authorized site. No network by default.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {launch,scenario,base,out,source}=require('./driver.cjs');
const fields=['meaning','literal','credit','background','pitfall','alternative'];
const duo=p=>p?[p.en,p.zh]:[];
async function audit(t,part){
  await t.go(part+'/?lang=bi');
  const index=t.received['data/'+part+'/index.json'],library=t.received['data/library.json'];
  assert.equal(index.length,1000);
  await t.click('#sound');await t.click('#start');
  const requests=[];
  const report={displayed:0,adapted:0,withCredits:0,withBackground:0,withLiteral:0};
  for(let offset=0;offset<index.length;offset+=20){
    const batch=await t.page.evaluate(async fields=>{
      const el=id=>document.getElementById(id);
      const texts=selector=>[...document.querySelectorAll(selector)].map(n=>n.textContent);
      const rows=[];
      for(let k=0;k<20;k++){
        const id=el('source').textContent.match(/#(\w+)$/)?.[1];
        if(document.body.dataset.view!=='prep'||!el('tips').hidden||!el('help').hidden||el('detail').childNodes.length)throw Error('Unexpected initial panel for '+id);
        const question=texts('#question span'),adapted=!el('adapted').hidden,level=el('topicLevel').textContent;
        el('showHelp').click();
        if(el('tips').hidden||!el('help').hidden||el('detail').childNodes.length)throw Error('Initial disclosure failed at '+id);
        const strategies=texts('#steps li span');
        await new Promise((resolve,reject)=>{
          const timeout=AbortSignal.timeout(12000),observer=new MutationObserver(()=>{
            if(el('meaning')){clear();resolve();}
            else if(el('detail').querySelector('button')){clear();reject(Error('Load failed for '+id));}
          });
          function failed(){clear();reject(Error('Panel timeout at '+id));}
          function clear(){observer.disconnect();timeout.removeEventListener('abort',failed);}
          timeout.addEventListener('abort',failed);
          observer.observe(el('detail'),{childList:true,subtree:true});el('explain').click();
        });
        if(el('help').hidden||!el('tips').hidden)throw Error('Unexpected detail visibility at '+id);
        rows.push({id,question,level,adapted,strategies,ideas:texts('#ideas li span'),panels:Object.fromEntries(fields.map(field=>[field,texts('#'+field+' span')]))});
        el('skip').click();
        if(!el('help').hidden||el('detail').textContent||el('steps').textContent.trim())throw Error('Stale details after '+id);
      }
      return rows;
    },fields);
    for(const [n,row] of batch.entries()){
      const item=index[offset+n],file='data/'+part+'/'+item.chunk+'.json',notes=t.received[file]?.[item.id];
      if(!requests.includes(file))requests.push(file);
      assert.equal(item.chunk,Math.floor((offset+n)/100));
      assert.equal(row.id,item.id);assert.deepEqual(row.question,[item.q,item.cn]);
      assert.equal(row.level,'Level '+item.level+' 级');assert.equal(row.adapted,item.adapted===true);
      assert.deepEqual(row.strategies,item.strategies.flatMap(key=>duo(library.strategies[key])),row.id+' strategies');
      assert.equal(row.strategies.length,6);
      assert(notes?.meaning&&notes.pitfall&&notes.directions?.length===3,'missing notes '+row.id);
      for(const field of fields)assert.deepEqual(row.panels[field],duo(notes[field]),row.id+' '+field);
      assert.deepEqual(row.ideas,notes.directions.flatMap(duo),row.id+' three bilingual directions');
      report.displayed++;if(row.adapted)report.adapted++;
      if(notes.credit)report.withCredits++;if(notes.background)report.withBackground++;if(notes.literal)report.withLiteral++;
    }
    assert.deepEqual(t.hits.filter(f=>/^data\/(words|quotes)\/\d+[.]json$/.test(f)),requests,'one detail request per needed shard');
  }
  await t.stats(0,0,1000);await t.view('done');assert.equal(requests.length,10);
  return report;
}
(async()=>{
  const browser=await launch(),report={source,url:base,started:new Date().toISOString(),browser:browser.version(),files:{},banks:{}};
  try{
    for(const part of ['words','quotes']){
      const t=await scenario(browser);
      try{
        report.banks[part]=await audit(t,part);
        await t.done();
        for(const [filename,hash] of Object.entries(t.seen)){
          if(report.files[filename])assert.equal(report.files[filename],hash,'source changed '+filename);
          report.files[filename]=hash;
        }
        console.log('PASS',part,report.banks[part]);
      }catch(error){
        if(!t.page.isClosed())await t.snap('failed-every-panel-'+part).catch(()=>{});
        report.failure={part,error:error.message,errors:t.errors};throw error;
      }
    }
  }finally{
    await browser.close();
    report.durationSeconds=(Date.now()-Date.parse(report.started))/1000;
    fs.writeFileSync(path.join(out,'all-expanded.json'),JSON.stringify(report,null,2));
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
