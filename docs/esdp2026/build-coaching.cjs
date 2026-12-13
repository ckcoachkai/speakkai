'use strict';
// Retain the original 785 question numbers and the extra 50 IDs, even for
// verbatim repeats. Keep explanations out of the initial packet script.
const path = require('node:path');
const {readFileSync,writeFileSync,mkdirSync} = require('node:fs');
const assert = require('node:assert/strict');
const args=process.argv.slice(2);
const out=args.includes('--out')?path.resolve(args[args.indexOf('--out')+1]):path.resolve(__dirname,'../../public/esdp2026/coaching');
const filename=path.join(__dirname,'ESDP_PACKET_COACHING.json');
const {forItem,notes}=JSON.parse(readFileSync(filename,'utf8').replace(/^\uFEFF/,''));
const data={};
const seen=new Set();
for(const i of Array.from({length:835},(_,n)=>n<785?String(n+1):'extra'+(n-784))) {
  const key=forItem[i];
  const record=notes[key];
  assert(record && typeof key==='string',i);seen.add(key);
  for(const f of ['task','pitfall','alternative','experience','literal','background']){
    const v=record[f];
    if(v===null && ['literal','background'].includes(f))continue;
    assert(v && /[a-zA-Z]/.test(v.en) && /[\u3400-\u9fff]/.test(v.zh),i+' '+f);
  }
  const group=i.startsWith('extra')?'extra':'packet-'+Math.floor((Number(i)-1)/100);
  (data[group]??={})[i]=record;
}
assert.equal(Object.keys(forItem).length,835);
assert.equal(seen.size,Object.keys(notes).length);
assert.equal(seen.size,713);
if(!args.includes('--check'))mkdirSync(out,{recursive:true});
for(const [key,group] of Object.entries(data)){
  const file=path.join(out,key+'.json');
  const body=JSON.stringify(group)+'\n';
  if(args.includes('--check'))assert.equal(readFileSync(file,'utf8').replace(/\r\n/g,'\n')===body,true,'Stale file '+key);
  else writeFileSync(file,body,'utf8');
}
console.log('Validated',seen.size,'distinct tasks across 835 existing IDs in',Object.keys(data).length,'coaching files');
