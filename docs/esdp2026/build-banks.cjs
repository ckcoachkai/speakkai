'use strict';
// Run in the SpeakKai repository with node docs/esdp2026/build-banks.cjs.
// --check validates existing browser files without writing. Optional --out PATH
// selects an alternate data directory, useful when previewing locally.
const { readFileSync, writeFileSync, mkdirSync } = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const args = process.argv.slice(2);
const out = args.includes('--out') ? path.resolve(args[args.indexOf('--out')+1]) :
  path.resolve(__dirname, '../../public/esdp2026/data');
const check = args.includes('--check');
const preview = args.includes('--preview');
if (preview && !args.includes('--out')) throw new Error('Use a dedicated --out for previews');
const read = name => JSON.parse(readFileSync(path.join(__dirname, name), 'utf8').replace(/^\uFEFF/,''));
const library = read('ESDP_LIBRARY.json');
const plans = [
  ['A','words','ESDP_SINGLE_WORDS_PHRASES.json',
   {emotions:80,character:80,values:100,abstract:120,friendship:70,growth:80,social:80,objects:60,english:100,chengyu:100,vocabulary:80,contrasts:50}],
  ['B','quotes','ESDP_QUOTES_ANALOGIES.json',
   {wisdom:150,idiomstories:100,proverbs:100,books:100,animation:100,history:100,metaphors:120,paradox:80,ethics:80,original:70}]
];
const lenses = new Set('vocabulary semantic cultural abstract interpretation argument personal creativity translation'.split(' '));
const sourceTypes = new Set('vocabulary expression traditional translation excerpt theme original'.split(' '));
const keys = new Set(), english = new Set(), chinese = new Set(), concepts = new Set();
const files = new Map([['library.json',library]]);
const valid = s => typeof s==='string' && s.trim().length>0 && !/[\ufffd\u0000-\u001f]/.test(s);
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
function pair(v,id) {
  assert(v && valid(v.en) && valid(v.zh) && /[a-z]/i.test(v.en) && /[\u3400-\u9fff]/.test(v.zh), 'Missing bilingual field on '+id);
}
function unique(set,value,id) {
  assert(valid(value),id);
  const n=norm(value);
  assert(n && !set.has(n),'Duplicate '+id+' '+value);
  set.add(n);
}
function hasThree(values,id) {
  assert(Array.isArray(values) && values.length===3 && new Set(values).size===3,id);
}
assert.equal(Object.keys(library.strategies).length,12);
for(const [k,v] of Object.entries({...library.strategies,...library.subcategories})) pair(v,k);
for(const [prefix,category,name,targets] of plans) {
  const arr=read(name),index=[],shards=[],levels=[0,0,0,0,0],subs={};
  let previous=0;
  assert.equal(arr.length,1000);
  for(const c of arr) {
    const {id,englishTopic:q,chineseTopic:cn,difficultyLevel:level,difficultyTypes:types,
      subcategory:sub,speakingStrategies:strategies,source,meaning,literal,background,
      speakingDirections:directions,commonMisunderstanding:pitfall,alternativeInterpretation:alternative}=c;
    assert(id?.startsWith(prefix) && /^[AB]\d{4}$/.test(id) && c.category===category,id);
    unique(keys,id,id);
    unique(english,q,id);
    unique(chinese,cn,id);
    unique(concepts,c.concept,id);
    assert(/[a-z]/i.test(q) && /[\u3400-\u9fff]/.test(cn) && !/[?？]/.test(q),id);
    assert(Number.isInteger(level) && level>=1 && level<=5 && level>=previous,id);
    previous=level;
    levels[level-1]++;
    assert(library.subcategories[sub] && targets[sub],id);
    subs[sub]=(subs[sub]||0)+1;
    assert(types.length>=2 && types.length<=4 && new Set(types).size===types.length && types.every(t=>lenses.has(t)),id);
    hasThree(strategies,id);
    assert(strategies.every(k=>library.strategies[k]),id);
    hasThree(directions.map(x=>norm(x.en)),id);
    hasThree(directions.map(x=>norm(x.zh)),id);
    for(const v of [meaning,...directions,pitfall]) pair(v,id);
    for(const v of [literal,background,alternative,source.credit]) if(v!==null) pair(v,id);
    if(['english','chengyu','idiomstories','wisdom','proverbs','books','animation','history'].includes(sub)) {
      pair(background,id);pair(source.credit,id);
    }
    if(['english','chengyu','idiomstories','metaphors','original'].includes(sub)) pair(literal,id);
    assert(sourceTypes.has(source.type) && valid(source.key) && valid(source.verification) && valid(source.usage),id);
    assert(['original','researched'].includes(source.classification),id);
    assert(source.work===null || valid(source.work),id);
    assert(source.author===null || valid(source.author),id);
    assert(valid(source.reference) || valid(source.url),id);
    if(source.url!==null) assert(['https:','http:'].includes(new URL(source.url).protocol),id);
    if(['theme','original'].includes(source.type)) assert.equal(source.classification,'original',id);
    if(source.type==='theme') assert(valid(source.work) && source.credit && !source.author,id);
    if(source.type==='excerpt') assert(source.classification==='researched' && valid(source.work) && valid(source.reference),id);
    if(!preview) assert(c.qualityReview?.status==='accepted' && c.qualityReview?.independentReview===true,id);
    const chunk=Math.floor(index.length/100);
    index.push({id,q,cn,level,sub,types,strategies,chunk,...(source.type==='theme' ? {adapted:true}:{})});
    (shards[chunk]??={})[id]={meaning,literal,background,directions,pitfall,alternative,credit:source.credit};
  }
  assert.deepEqual(levels,[100,200,300,250,150]);
  assert.deepEqual(subs,targets);
  files.set(category+'/index.json',index);
  shards.forEach((shard,i)=>files.set(category+'/'+i+'.json',shard));
  console.log(category,index.length,'levels',levels.join('/'),'subjects',Object.keys(subs).length);
}
// Validate both banks completely before writing any generated file.
let size=0;
for(const [file,data] of files) {
  const p=path.join(out,file);
  const body=JSON.stringify(data)+'\n';
  size+=Buffer.byteLength(body);
  if(check) {
    assert(readFileSync(p,'utf8').replace(/\r\n/g,'\n')===body,'Stale data file '+file);
  } else {
    mkdirSync(path.dirname(p),{recursive:true});
    writeFileSync(p,body,'utf8');
  }
}
console.log(check?'Verified':'Built',files.size,'data files,',size,'bytes');
