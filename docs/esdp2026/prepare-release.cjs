'use strict';
const path=require('node:path'),fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const args=process.argv.slice(2);
const check=args.includes('--check');
const option=k=>{
  if(!args.includes(k)) return null;
  const value=args[args.indexOf(k)+1];
  assert(value && !value.startsWith('--'),k+' needs a path');
  return path.resolve(value);
};
const dir=option('--site') || path.resolve(__dirname,'../../public/esdp2026');
const output=option('--offline');
if(output) assert(!check && output.toLowerCase().endsWith('.html') && !output.startsWith(dir+path.sep),'Export the standalone copy outside the live site folder');
for(const [tool,part] of [['build-banks','data'],['build-coaching','coaching']]){
  execFileSync(process.execPath,[path.join(__dirname,tool+'.cjs'),'--out',path.join(dir,part),...(check?['--check']:[])],{stdio:'inherit'});
}
const read=name=>fs.readFileSync(path.join(dir,name),'utf8').replace(/^\uFEFF/,'');
const normalized=s=>s.replace(/\r\n/g,'\n');
const digest=data=>crypto.createHash('sha256').update(data).digest('hex').slice(0,12);
let css=read('practice.css'),js=read('practice.js'),html=read('index.html');
const data={};
for(const sub of ['data','coaching']){
  for(const file of fs.readdirSync(path.join(dir,sub),{recursive:true}).sort()){
    if(!file.endsWith('.json')) continue;
    const key=(sub==='coaching'?sub+'/':'')+file.split(path.sep).join('/');
    data[key]=JSON.parse(read(sub+'/'+file));
  }
}
assert.equal(Object.keys(data).length,32);
const version=digest(JSON.stringify(data));
js=js.replace(/(folder\+name\+'\?v=)[a-z0-9]+/g,'$1'+version);
assert(js.includes("folder+name+'?v="+version+"'"),'JSON version missing');
// Make version keys stable across checkouts with different line endings.
const codeKey=s=>digest(normalized(s).replace(/\n/g,'\r\n'));
const cssHash=codeKey(css), jsHash=codeKey(js);
html=html.replace(/practice\.css\?v=\w+/g,'practice.css?v='+cssHash).replace(/practice\.js\?v=\w+/g,'practice.js?v='+jsHash);
assert(html.includes('css?v='+cssHash)&&html.includes('js?v='+jsHash),'Asset references missing');
const emit=(name,body)=>{
  if(check)assert.equal(normalized(read(name)),normalized(body),'Refresh '+name);
  else fs.writeFileSync(path.join(dir,name),body);
};
emit('practice.js',js);
for(const route of ['','all','hardest','words','quotes'])emit(path.join(route,'index.html'),html);
console.log({cssHash,jsHash,version});
if(!output)process.exit(0);
const safe=v=>JSON.stringify(v).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
let blocks='',getters='';
for(const [i,[n,record]] of Object.entries(data).entries()) {
  blocks+='<script type="application/json" id="bank-'+i+'">'+safe(record)+'</script>\n';
  getters+='Object.defineProperty(window.ESDP_DATA,'+safe(n)+',{get(){return fromPage('+i+')}});\n';
}
const boot='<script>\n(()=>{\nwindow.ESDP_DATA={};const cache={};function fromPage(i){return cache[i]??=JSON.parse(document.getElementById("bank-"+i).textContent)}\n'+getters+'})();\n</script>\n';
const offline=html.replace(/<link rel="stylesheet" href="\/esdp2026\/practice.css[^>]+>/,()=>'<style>'+css+'</style>')
  .replace(/<script src="\/esdp2026\/practice.js[^>]+><\/script>/,()=>blocks+boot+'<script>'+js+'</script>');
assert(!offline.includes('src="/esdp2026/')&&!offline.includes('href="/esdp2026/'));
assert(offline.includes('window.ESDP_DATA={}') && offline.includes('const material='));
fs.mkdirSync(path.dirname(output),{recursive:true});
fs.writeFileSync(output,offline,'utf8');
console.log({output,bytes:Buffer.byteLength(offline)});
