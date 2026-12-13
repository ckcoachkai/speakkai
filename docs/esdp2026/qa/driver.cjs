'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const {chromium}=require('playwright');
const binary=process.env.PLAYWRIGHT_EXECUTABLE;
const option = name => {
  const arg = process.argv.find(arg => arg.startsWith('--'+name+'='));
  return arg ? arg.substring(name.length+3) : (process.argv.includes('--'+name) ? process.argv[process.argv.indexOf('--'+name)+1] : null);
};
const live = option('url');
const base = (live || 'https://practice.invalid/esdp2026').replace(/\/+$/,'')+'/';
const remote = new URL(base);
assert.equal(remote.pathname, '/esdp2026/', 'Provide the /esdp2026/ app URL');
const source = live ? 'live' : process.argv.includes('--real') ? 'real' : 'fixtures';
const fixtures = source==='fixtures' ? require('./app-fixtures.cjs')() : {};
const out=path.resolve(option('out')||require('node:os').tmpdir(),'speakkai-esdp-qa',source);
fs.mkdirSync(out,{recursive:true});
const local=path.resolve(option('site')||path.join(root,'../public/esdp2026'));
const theme=option('theme');
const themeLink='<link rel="stylesheet" href="/editorial-theme.css?v=20261014">';
const types = {'.css':'text/css', '.js':'text/javascript', '.json':'application/json', '.html':'text/html'};
const digest = data => crypto.createHash('sha256').update(data).digest('hex');
const legacy = file => JSON.parse(file.match(/^const material=(.+);$/m)[1]);
const checkpoint='839c386d3909980a5867bf1071f3e7921a9c10f0:public/esdp2026/practice.js';
const baseline=option('baseline') || path.join(root,'../checkpoint/esdp2026/practice.js');
const original=legacy(fs.existsSync(baseline)?fs.readFileSync(baseline,'utf8'):
  require('node:child_process').execFileSync('git',['show',checkpoint],{encoding:'utf8',cwd:path.resolve(root,'..')}));
const legacyItems = original.bank.map(q => q.group ? {...q, ...original.groups[q.group], zh:q.cn} : q);
const hardItems = original.hard.map(id=>legacyItems[id-1]);
const launch = async () => chromium.launch({headless:true, ...(binary && fs.existsSync(binary) ? {executablePath:binary} : {}), args:['--mute-audio','--disable-background-networking']});
const clean = text => text.replace(/\s+/g,' ').trim();

// Capture the browser audio schedule without playing any system audio. The native
// Web Audio implementation runs in the real-time case, including oscillator events.
function observeAudio() {
  window.noteLog=[];
  const native=AudioContext.prototype.createOscillator;
  AudioContext.prototype.createOscillator=function(){
    const tone=native.call(this), start=tone.start.bind(tone), stop=tone.stop.bind(tone);
    let entry;
    tone.start=function(at){
      entry={at, scheduled:this.context.currentTime, hz:this.frequency.value, t:performance.now()};
      window.noteLog.push(entry);return start(at);
    };
    tone.stop=function(at){
      if(entry) {
        if(at===undefined) entry.canceledAt=this.context.currentTime;
        else entry.stop=at;
      }
      return stop(at);
    };
    tone.addEventListener('ended',()=>{if(entry) {entry.end=tone.context.currentTime;entry.endT=performance.now();}});
    return tone;
  };
}
async function scenario(browser, {width=1366,height=768, touch=false, freeze=true, seed, restricted=false, silent=false}={}) {
  const context = await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce',serviceWorkers:'block'});
  const page = await context.newPage();
  page.setDefaultTimeout(live ? 16000 : 2800);
  page.setDefaultNavigationTimeout(live ? 35000 : 5500);
  const hits=[], errors=[], received={}, seen={}, effects=new Map(), allowed=[];
  if(seed) await context.addInitScript(data=>{
    if(sessionStorage.getItem('seeded'))return;
    for(const [key,value] of Object.entries(data)) localStorage.setItem(key,typeof value==='string'?value:JSON.stringify(value));
    sessionStorage.setItem('seeded','1');
  },seed);
  if(restricted) await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError');}});});
  if(silent) await context.addInitScript(()=>{window.AudioContext=window.webkitAudioContext=undefined;});
  else await context.addInitScript(observeAudio);
  if(freeze){
    const t=new Date('2026-12-01T00:00:00Z');
    await page.clock.install({time:t});
    await page.clock.pauseAt(new Date(+t+10000));
  }
  page.on('pageerror',e=>errors.push('uncaught '+e.message));
  page.on('console',msg=>{
    if(msg.type()==='error' && !allowed.some(re=>re.test(msg.text())))errors.push(msg.text());
  });
  await context.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(!live && theme && url.origin===remote.origin && url.pathname==='/editorial-theme.css')return route.fulfill({path:theme,contentType:'text/css'});
    if(live && url.origin===remote.origin && url.pathname==='/editorial-theme.css' && route.request().method()==='GET')return route.continue();
    if(url.origin!==remote.origin||!url.pathname.startsWith(remote.pathname)||route.request().method()!=='GET'){
      errors.push('Unexpected request '+url.origin+url.pathname);
      return route.abort();
    }
    const name=url.pathname.slice(remote.pathname.length);
    hits.push(name);
    const effect=effects.get(name);
    if(effect){
      effects.delete(name);
      if(effect.then) await effect;
      else return route.fulfill(effect);
    }
    if(page.isClosed())return;
    let body, type;
    if(live){
      const response = await route.fetch({maxRetries:1,maxRedirects:0});
      if(!response.ok()) errors.push(name+' HTTP '+response.status());
      body = await response.body();
      type = response.headers()['content-type'];
    }else{
      const file=path.resolve(local,name,name.endsWith('/')||!name?'index.html':'');
      if(!file.startsWith(local+path.sep))return route.abort();
      if(Object.hasOwn(fixtures,name))body=Buffer.from(JSON.stringify(fixtures[name]));
      else if(fs.existsSync(file)&&fs.statSync(file).isFile())body=fs.readFileSync(file);
      else return route.fulfill({status:404,body:'Missing '+name});
      type=types[path.extname(file)]+';charset=utf-8';
    }
    if(!live && theme && type.startsWith('text/html'))body=Buffer.from(body.toString().replace('</head>',themeLink+'</head>'));
    seen[name]=digest(body);
    if(name.endsWith('.json'))received[name]=JSON.parse(body);
    if(name==='practice.js') received[name]=body.toString();
    if(!page.isClosed())await route.fulfill({contentType:type,body});
  });
  const el = selector => page.locator(selector);
  const click = selector => el(selector).click();
  const press = key => page.keyboard.press(key);
  const text = async selector=>clean(await el(selector).innerText());
  const visible = selector=>el(selector).isVisible();
  const attr = (selector,name)=>el(selector).getAttribute(name);
  const view = async expected=>assert.equal(await attr('body','data-view'),expected,'practice phase');
  const id = async () => (await text('#source')).match(/#(\w+)$/)?.[1];
  const ready = async ()=>el('#welcome:visible, #retry:visible, #landing:visible').first().waitFor({state:'visible'});
  const go = async (suffix='') => {await page.goto(base+suffix);await ready();};
  const reload=async()=>{await page.reload();await ready();};
  const next = async (ms)=>page.clock.fastForward(ms);
  const snap = async name=>page.screenshot({path:path.join(out,name+'.png'),fullPage:true,animations:'disabled'});
  const stats = async (completed,left,skipped=0)=>{
    const line=await text('#welcomeProgress:visible, #roundProgress:visible');
    const tokens=line.replace(/,/g,'').match(/\d+/g).map(Number);
    const expect=skipped?[completed,left,skipped]:[completed,left];
    if(await attr('body','data-lang')==='bi')expect.push(...expect);
    assert.deepEqual(tokens,expect,line);
  };
  const hold=name=>{let resolve;effects.set(name,new Promise(r=>{resolve=r;}));return resolve;};
  const storage=()=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('speakKai-esdp-26-v4-')).map(([k,v])=>[k.split('-').pop(),JSON.parse(v)])));
  const done = async ()=>{await context.close();assert.deepEqual(errors,[],'unexpected errors');};
  return {page,context,hits,errors,received,seen,effects,allowed,el,click,press,text,visible,attr,view,id,ready,go,reload,next,snap,stats,hold,storage,done};
}
module.exports={root,source,base,out,option,launch,scenario,legacy,original,legacyItems,hardItems,clean};
