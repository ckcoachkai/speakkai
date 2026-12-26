(()=>{/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */function M(n){if(!n)throw new Error("Assertion failed.")}var Zs=Math.PI/180,ih=180/Math.PI,yi=n=>{let e=(n%360+360)%360;if(e===0||e===90||e===180||e===270)return e;throw new Error(`Invalid rotation ${n}.`)},Js=[1,0,0,0,1,0,0,0,1],rc=(n,e,t)=>{let[i,r,,a,s]=n,o=Math.abs(i)*e+Math.abs(a)*t,c=Math.abs(r)*e+Math.abs(s)*t;return Rn(Rn(nc(-e/2,-t/2),n),nc(o/2,c/2))},xi=n=>{let[e,t]=n,i=Math.atan2(t,js(n)?-e:e);return yi(gr(i*ih,90))},js=n=>{let[e,t,,i,r]=n;return e*r-t*i<0},sc=n=>{let e=n*Zs,t=Math.round(Math.cos(e)),i=Math.round(Math.sin(e));return[t,i,0,-i,t,0,0,0,1]},nc=(n,e)=>[1,0,0,0,1,0,n,e,1],ac=(n,e)=>[n,0,0,0,e,0,0,0,1],Rn=(n,e)=>{let t=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)t[3*i+r]=n[3*i]*e[r]+n[3*i+1]*e[3+r]+n[3*i+2]*e[6+r];return t},oc=(n,e,t,i)=>({rotation:yi(n+(e?-t:t)),flip:e!==i}),me=n=>n&&n[n.length-1];var F=n=>{let e=0;for(;n.readBits(1)===0&&e<32;)e++;if(e>=32)throw new Error("Invalid exponential-Golomb code.");return 2**e-1+n.readBits(e)},nn=(n,e)=>{let t=e+1,i=Math.floor(Math.log2(t));n.writeBits(i,0),n.writeBits(1,1),n.writeBits(i,t-2**i)},at=n=>{let e=F(n);return e%2===0?-(e/2):(e+1)/2},xe=n=>n.constructor===Uint8Array?n:ArrayBuffer.isView(n)?new Uint8Array(n.buffer,n.byteOffset,n.byteLength):new Uint8Array(n),$=n=>n.constructor===DataView?n:ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n);var Qs=typeof globalThis.TextDecoder<"u"?globalThis.TextDecoder:class{constructor(e="utf-8"){let t=e.trim().toLowerCase();if(t==="utf-8"||t==="utf8"||t==="unicode-1-1-utf-8")this.encoding="utf-8";else if(t==="utf-16le"||t==="utf-16")this.encoding="utf-16le";else if(t==="utf-16be")this.encoding="utf-16be";else throw new RangeError(`The encoding label provided ('${e}') is invalid.`)}decode(e){let t=e?xe(e):new Uint8Array(0),i=[];if(this.encoding==="utf-8"){let a=t.length>=3&&t[0]===239&&t[1]===187&&t[2]===191?3:0;for(;a<t.length;){let s=t[a];if(s<128){i.push(s),a++;continue}let o,c;if(s>=194&&s<224)o=1,c=s&31;else if(s>=224&&s<240)o=2,c=s&15;else if(s>=240&&s<245)o=3,c=s&7;else{i.push(65533),a++;continue}let l=s===224?160:s===240?144:128,u=s===237?159:s===244?143:191,h=1;for(;h<=o;h++){let d=a+h<t.length?t[a+h]:0;if(d<l||d>u)break;c=c<<6|d&63,l=128,u=191}a+=h,h<=o?i.push(65533):c>=65536?(c-=65536,i.push(55296|c>>10,56320|c&1023)):i.push(c)}}else{let a=this.encoding==="utf-16le",s=a?255:254,o=a?254:255,c=t.length>=2&&t[0]===s&&t[1]===o?2:0;for(;c+1<t.length;){let l=a?t[c]|t[c+1]<<8:t[c]<<8|t[c+1];if(c+=2,l>=55296&&l<=56319){let u=c+1<t.length?a?t[c]|t[c+1]<<8:t[c]<<8|t[c+1]:-1;u>=56320&&u<=57343?(i.push(l,u),c+=2):(i.push(65533),c+1===t.length&&c++)}else l>=56320&&l<=57343?i.push(65533):i.push(l)}c<t.length&&i.push(65533)}let r="";for(let a=0;a<i.length;a+=8192)r+=String.fromCharCode(...i.slice(a,a+8192));return r}},He=new Qs;var ea=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[t,e])),In={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},ot=ea(In),kn={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ct=ea(kn),Pn={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},lt=ea(Pn),Dn=n=>!!n&&!!n.primaries&&!!n.transfer&&!!n.matrix&&n.fullRange!=null;var dr={primaries:void 0,transfer:void 0,matrix:void 0,fullRange:void 0},fr=n=>n instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer||ArrayBuffer.isView(n);var cc=/^[0-9a-fA-F]+$/,Nt=n=>[...n].map(e=>e.toString(16).padStart(2,"0")).join(""),lc=n=>{M(n.length%2===0);let e=new Uint8Array(n.length/2);for(let t=0;t<n.length;t+=2)e[t/2]=parseInt(n.slice(t,t+2),16);return e},ta=n=>(n=n>>1&1431655765|(n&1431655765)<<1,n=n>>2&858993459|(n&858993459)<<2,n=n>>4&252645135|(n&252645135)<<4,n=n>>8&16711935|(n&16711935)<<8,n=n>>16&65535|(n&65535)<<16,n>>>0),na=(n,e,t)=>{let i=0,r=n.length-1,a=-1;for(;i<=r;){let s=i+r>>1,o=t(n[s]);o===e?(a=s,r=s-1):o<e?i=s+1:r=s-1}return a},re=(n,e,t)=>{let i=0,r=n.length-1,a=-1;for(;i<=r;){let s=i+(r-i+1)/2|0;t(n[s])<=e?(a=s,i=s+1):r=s-1}return a},ia=(n,e,t)=>{let i=re(n,t(e),t);n.splice(i+1,0,e)},be=()=>{let n,e;return{promise:new Promise((i,r)=>{n=i,e=r}),resolve:n,reject:e}},_i=(n,e)=>{let t=n.indexOf(e);t!==-1&&n.splice(t,1)};var pr=(n,e)=>{for(let t=n.length-1;t>=0;t--)if(e(n[t]))return t;return-1},uc=async function*(n){Symbol.iterator in n?yield*n[Symbol.iterator]():yield*n[Symbol.asyncIterator]()},hc=n=>{if(!(Symbol.iterator in n)&&!(Symbol.asyncIterator in n))throw new TypeError("Argument must be an iterable or async iterable.")},ze=n=>{throw new Error(`Unexpected value: ${n}`)},rn=(n,e,t)=>{let i=n.getUint8(e),r=n.getUint8(e+1),a=n.getUint8(e+2);return t?i|r<<8|a<<16:i<<16|r<<8|a},dc=(n,e,t)=>rn(n,e,t)<<8>>8,fc=(n,e,t,i)=>{t=t>>>0,t=t&16777215,i?(n.setUint8(e,t&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t>>>16&255)):(n.setUint8(e,t>>>16&255),n.setUint8(e+1,t>>>8&255),n.setUint8(e+2,t&255))};var ra=(n,e)=>({async next(){let t=await n.next();if(t.done)return{value:void 0,done:!0};try{let i=e(t.value);return{value:N(i)?await i:i,done:!1}}catch(i){throw await n.return(),i}},return(){return n.return()},throw(t){return n.throw(t)},[Symbol.asyncIterator](){return this}}),ut=(n,e,t)=>Math.max(e,Math.min(t,n));var Fn="und",mr=n=>{let e=Math.round(n);return Math.abs(n/e-1)<10*Number.EPSILON?e:n},gr=(n,e)=>Math.round(n/e)*e,yr=(n,e)=>Math.round(n*e)/e;var pc=n=>{let e=0;for(;n;)e++,n>>=1;return e},xr=n=>{let e=0;for(;n!==0;)n&=n-1,e++;return e},rh=/^[a-z]{3}$/,_r=n=>rh.test(n),ht=1e6*(1+Number.EPSILON);var gi=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let t=this.currentPromise.then(e);return this.currentPromise=t.catch(()=>{}),t}},Xs=null,St=()=>Xs!==null?Xs:Xs=!!(typeof navigator<"u"&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))),Ys=null,bi=()=>Ys!==null?Ys:Ys=typeof navigator<"u"&&navigator.userAgent?.includes("Firefox"),Ks=null,sn=()=>Ks!==null?Ks:Ks=!!(typeof navigator<"u"&&(navigator.vendor?.includes("Google Inc")||/Chrome/.test(navigator.userAgent)));var $s=null,mc=()=>$s!==null?$s:$s=typeof navigator<"u"&&/Android/.test(navigator.userAgent),sa=n=>typeof globalThis.isSecureContext<"u"&&!globalThis.isSecureContext?`${n} is not available in this environment; this may be because this page is running in an insecure context. A secure browser context is required.`:`${n} is not available in this environment.`;var sh=(async()=>{})().constructor,N=n=>n instanceof sh||n instanceof Promise?!0:typeof n?.then=="function";var br=(n,e,t,i)=>n<=i&&t<=e;var gc=(n,e)=>{if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0},Bn=()=>{Symbol.dispose??=Symbol("Symbol.dispose")},Un=n=>typeof n=="number"&&!Number.isNaN(n);var yc=(n,e)=>{let t=0;for(let i=0;i<n.length;i++)e(n[i])&&t++;return t},vr=(n,e)=>{let t=-1,i=1/0;for(let r=0;r<n.length;r++){let a=e(n[r]);(t===-1||a<i)&&(i=a,t=r)}return t};var vi=n=>{M(Number.isInteger(n.num)),M(Number.isInteger(n.den)),M(n.den!==0);let e=Math.abs(n.num),t=Math.abs(n.den);for(;t!==0;){let r=e%t;e=t,t=r}let i=e||1;return{num:n.num/i,den:n.den/i}},xc=(n,e)=>{if(typeof n!="object"||!n)throw new TypeError(`${e} must be an object.`);if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(`${e}.left must be a non-negative integer.`);if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(`${e}.top must be a non-negative integer.`);if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(`${e}.width must be a non-negative integer.`);if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(`${e}.height must be a non-negative integer.`)};var ic=new Map,_c=(n,e)=>{let t=globalThis[Symbol.for("mediabunny:workerUrl")];if(t!==void 0&&typeof t!="string"&&!(t instanceof URL))throw new TypeError("globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.");if(t!==void 0)return new Worker(t,{name:n});let i=ic.get(e);return i||(i=URL.createObjectURL(new Blob([`(${e.toString()})();`],{type:"text/javascript"})),ic.set(e,i)),new Worker(i,{name:n})};var Ot=class{constructor(){this._listeners=new Map}on(e,t,i){this._listeners.has(e)||this._listeners.set(e,new Set);let r={fn:t,once:i?.once??!1};return this._listeners.get(e).add(r),()=>{this._listeners.get(e)?.delete(r)}}_emit(...e){let[t,i]=e,r=this._listeners.get(t);if(r){for(let a of[...r])if(r.has(a)){a.once&&r.delete(a);try{a.fn(i)}catch(s){console.error(s)}}}}};var ah=/^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2})(?:\.(\d+))?)?)?)?)?)?(?:Z|([+-])(\d{2})(?::?(\d{2}))?)?$/,On=n=>{let e=ah.exec(n);if(!e)return null;let[,t,i="01",r="01",a="00",s="00",o="00",c="",l="+",u="00",h="00"]=e,d=`${t}-${i}-${r}T${a}:${s}:${o}`,f=new Date(`${d}.${c.padEnd(3,"0").slice(0,3)}Z`);if(Number.isNaN(f.getTime())||!f.toISOString().startsWith(d)||Number(u)>23||Number(h)>59)return null;let p=(l==="-"?-1:1)*(60*Number(u)+Number(h));return f.setTime(f.getTime()-6e4*p),f};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var dt;(function(n){n[n.Silent=0]="Silent",n[n.Errors=1]="Errors",n[n.Warnings=2]="Warnings",n[n.Info=3]="Info"})(dt||(dt={}));var q=class n{constructor(){}static get level(){return n._level}static set level(e){if(e!==dt.Silent&&e!==dt.Errors&&e!==dt.Warnings&&e!==dt.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");n._level=e}static get _emitter(){return n._emitterInstance??=new Ot}static on(e,t,i){return n._emitter.on(e,t,i)}static _error(...e){n._emitter._emit("error",e),n._level>=dt.Errors&&console.error(...e)}static _warn(...e){n._emitter._emit("warn",e),n._level>=dt.Warnings&&console.warn(...e)}static _info(...e){n._emitter._emit("info",e),n._level>=dt.Info&&console.info(...e)}};q._level=dt.Info;q._emitterInstance=null;/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Lt=class{constructor(e,t){if(this.data=e,this.mimeType=t,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(typeof t!="string")throw new TypeError("mimeType must be a string.")}},Sr=class{constructor(e,t,i,r){if(this.data=e,this.mimeType=t,this.name=i,this.description=r,!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!==void 0&&typeof t!="string")throw new TypeError("mimeType, when provided, must be a string.");if(i!==void 0&&typeof i!="string")throw new TypeError("name, when provided, must be a string.");if(r!==void 0&&typeof r!="string")throw new TypeError("description, when provided, must be a string.")}};var wr={default:!0,primary:!0,forced:!1,original:!1,commentary:!1,hearingImpaired:!1,visuallyImpaired:!1};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var se=class n{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,i=7-(this.pos&7),r=(t&1<<i)>>i;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let i=0;i<e;i++)t=2*t+this.readBit();return t}writeBits(e,t){let i=this.pos+e;for(let r=this.pos;r<i;r++){let a=Math.floor(r/8),s=this.bytes[a],o=7-(r&7),c=Math.floor(t/2**(i-r-1))&1;s&=~(1<<o),s|=c<<o,this.bytes[a]=s}this.pos=i}copyBits(e,t){let i=0;for(i;i<e-7;i+=8)this.writeBits(8,t.readBits(8));let r=e-i;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let e=new n(this.bytes);return e.pos=this.pos,e}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Si=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Sc=[-1,1,2,3,4,5,6,8],oh=[1,2,3,4,6,7,17,19,20,21,22],an=n=>{if(!n||n.byteLength<2)throw new TypeError("AAC description must be at least 2 bytes long.");let e=new se(n),t=aa(e),{frequencyIndex:i,sampleRate:r}=oa(e),a=e.readBits(4),s=null;a>=1&&a<=7&&(s=Sc[a]);let o=t,c=t===5||t===29,l=!1,u=r;(t===5||t===29)&&(l=t===29,u=oa(e).sampleRate,o=aa(e),o===22&&e.skipBits(4));let h=1024,d=null;if(oh.includes(o)&&(h=e.readBits(1)?960:1024,a===0&&(e.readBits(1)&&e.skipBits(14),e.skipBits(1),d=uh(e),s=hh(d))),t!==5&&t!==29)for(;e.getBitsLeft()>15;){let f=e.pos;if(e.readBits(11)!==695){e.pos=f+1;continue}aa(e)===5&&e.readBits(1)&&(c=!0,u=oa(e).sampleRate,e.getBitsLeft()>11&&e.readBits(11)===1352&&(l=!!e.readBits(1)));break}return s!==null&&s>1&&(l=!1),{objectType:t,coreObjectType:o,frequencyIndex:i,channelConfiguration:a,coreSampleRate:r,outputSampleRate:u,outputNumberOfChannels:l&&s===1?2:s,frameLength:h,sbrPresent:c,programConfigElement:d}},aa=n=>{let e=n.readBits(5);return e===31?32+n.readBits(6):e},oa=n=>{let e=n.readBits(4);return e===15?{frequencyIndex:e,sampleRate:n.readBits(24)}:{frequencyIndex:e,sampleRate:e<Si.length?Si[e]:null}},wc=n=>{let e=n.objectType===5||n.objectType===29,t=n.objectType===29,i=e?n.outputSampleRate/2:n.outputSampleRate,r=t?1:n.outputNumberOfChannels,a=n.programConfigElement?0:Sc.indexOf(r);if(a===-1)throw new TypeError(`Unsupported number of channels: ${n.outputNumberOfChannels}`);let s=16;n.objectType>=32&&(s+=6),ca(i)===15&&(s+=24),e&&(s+=9,ca(n.outputSampleRate)===15&&(s+=24));let o=Math.ceil(s/8)+(n.programConfigElement?ch(n.programConfigElement):0),c=new Uint8Array(o),l=new se(c);return bc(l,n.objectType),vc(l,i),l.writeBits(4,a),e&&(vc(l,n.outputSampleRate),bc(l,2)),l.writeBits(3,0),n.programConfigElement&&lh(l,n.programConfigElement),c.subarray(0,Math.ceil(l.pos/8))},bc=(n,e)=>{e<32?n.writeBits(5,e):(n.writeBits(5,31),n.writeBits(6,e-32))},vc=(n,e)=>{let t=ca(e);n.writeBits(4,t),t===15&&n.writeBits(24,e)},ca=n=>{let e=Si.indexOf(n);return e===-1?15:e};var ch=n=>64+n.comment.byteLength,lh=(n,e)=>{n.writeBits(4,e.elementInstanceTag),n.writeBits(2,e.objectType),n.writeBits(4,e.samplingFrequencyIndex),n.writeBits(4,e.frontElements.length),n.writeBits(4,e.sideElements.length),n.writeBits(4,e.backElements.length),n.writeBits(2,e.lfeElementTags.length),n.writeBits(3,e.assocDataElementTags.length),n.writeBits(4,e.ccElements.length),n.writeBits(1,+(e.monoMixdownElementNumber!==null)),e.monoMixdownElementNumber!==null&&n.writeBits(4,e.monoMixdownElementNumber),n.writeBits(1,+(e.stereoMixdownElementNumber!==null)),e.stereoMixdownElementNumber!==null&&n.writeBits(4,e.stereoMixdownElementNumber),n.writeBits(1,+(e.matrixMixdown!==null)),e.matrixMixdown&&(n.writeBits(2,e.matrixMixdown.index),n.writeBits(1,+e.matrixMixdown.pseudoSurroundEnabled));for(let t of[...e.frontElements,...e.sideElements,...e.backElements])n.writeBits(1,+t.isCpe),n.writeBits(4,t.tagSelect);for(let t of[...e.lfeElementTags,...e.assocDataElementTags])n.writeBits(4,t);for(let t of e.ccElements)n.writeBits(1,+t.isIndependentlySwitched),n.writeBits(4,t.tagSelect);n.pos=8*Math.ceil(n.pos/8),n.writeBits(8,e.comment.byteLength),n.bytes.set(e.comment,n.pos/8),n.pos+=8*e.comment.byteLength};var uh=n=>{let e=n.readBits(4),t=n.readBits(2),i=n.readBits(4),r=n.readBits(4),a=n.readBits(4),s=n.readBits(4),o=n.readBits(2),c=n.readBits(3),l=n.readBits(4),u=n.readBits(1)?n.readBits(4):null,h=n.readBits(1)?n.readBits(4):null,d=n.readBits(1)?{index:n.readBits(2),pseudoSurroundEnabled:!!n.readBits(1)}:null,f=A=>Array.from({length:A},()=>({isCpe:!!n.readBits(1),tagSelect:n.readBits(4)})),p=f(r),m=f(a),g=f(s),y=Array.from({length:o},()=>n.readBits(4)),x=Array.from({length:c},()=>n.readBits(4)),b=Array.from({length:l},()=>({isIndependentlySwitched:!!n.readBits(1),tagSelect:n.readBits(4)}));n.pos=8*Math.ceil(n.pos/8);let v=n.readBits(8),_=n.bytes.slice(n.pos/8,n.pos/8+v);return n.pos+=8*v,{elementInstanceTag:e,objectType:t,samplingFrequencyIndex:i,frontElements:p,sideElements:m,backElements:g,lfeElementTags:y,assocDataElementTags:x,ccElements:b,monoMixdownElementNumber:u,stereoMixdownElementNumber:h,matrixMixdown:d,comment:_}},hh=n=>[...n.frontElements,...n.sideElements,...n.backElements].reduce((t,i)=>t+(i.isCpe?2:1),n.lfeElementTags.length);/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var dh=[44100,48e3,32e3],fh=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,32,40,48,56,64,80,96,112,128,160,192,224,256,320,-1,-1,32,48,56,64,80,96,112,128,160,192,224,256,320,384,-1,-1,32,64,96,128,160,192,224,256,288,320,352,384,416,448,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,16,24,32,40,48,56,64,80,96,112,128,144,160,-1,-1,8,16,24,32,40,48,56,64,80,96,112,128,144,160,-1,-1,32,48,56,64,80,96,112,128,144,160,176,192,224,256,-1];var ph=(n,e,t,i,r)=>e===0?0:e===1?Math.floor(144*t/(i<<n))+r:e===2?Math.floor(144*t/i)+r:(Math.floor(12*t/i)+r)*4;var Tc=(n,e)=>{let t=n>>>24,i=n>>>16&255,r=n>>>8&255,a=n&255;if(t!==255&&i!==255&&r!==255&&a!==255)return{header:null,bytesAdvanced:4};if(t!==255)return{header:null,bytesAdvanced:1};if((i&224)!==224)return{header:null,bytesAdvanced:1};let s=0,o=0;i&16?s=i&8?0:1:(s=1,o=1);let c=i>>3&3,l=i>>1&3,u=r>>4&15,h=r>>2&3;if(c===1||h===3)return{header:null,bytesAdvanced:1};let d=r>>1&1,f=a>>6&3,p=a>>4&3,m=a>>3&1,g=a>>2&1,y=a&3,x=fh[s*16*4+l*16+u];if(x===-1)return{header:null,bytesAdvanced:1};let b=x*1e3,v=dh[h]>>s+o,_=ph(s,l,b,v,d);if(e!==null&&e<_)return{header:null,bytesAdvanced:1};let A;return c===3?A=l===3?384:1152:l===3?A=384:l===2?A=1152:A=576,{header:{totalSize:_,mpegVersionId:c,lowSamplingFrequency:s,layer:l,bitrate:b,frequencyIndex:h,sampleRate:v,channel:f,modeExtension:p,copyright:m,original:g,emphasis:y,audioSamplesInFrame:A},bytesAdvanced:1}};var Ac;(function(n){n[n.FrameCount=1]="FrameCount",n[n.FileSize=2]="FileSize",n[n.Toc=4]="Toc",n[n.Quality=8]="Quality"})(Ac||(Ac={}));/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Nn=[48e3,44100,32e3],la=[24e3,22050,16e3];/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Ln=class{constructor(e){this.input=e}dispose(){}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var wt=new Uint8Array(0),Pe=class n{constructor(e,t,i,r,a=-1,s,o){if(this.data=e,this.type=t,this.timestamp=i,this.duration=r,this.sequenceNumber=a,e===wt&&s===void 0)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(s===void 0&&(s=e.byteLength),!(e instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError('type must be either "key" or "delta".');if(!Number.isFinite(i))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(r)||r<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(a))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(s)||s<0)throw new TypeError("byteLength must be a non-negative integer.");if(o!==void 0&&(typeof o!="object"||!o))throw new TypeError("sideData, when provided, must be an object.");if(o?.alpha!==void 0&&!(o.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(o?.alphaByteLength!==void 0&&(!Number.isInteger(o.alphaByteLength)||o.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=s,this.sideData=o??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===wt}get microsecondTimestamp(){return Math.trunc(ht*this.timestamp)}get microsecondDuration(){return Math.trunc(ht*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if(typeof EncodedVideoChunk>"u")throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if(typeof EncodedAudioChunk>"u")throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(e,t){if(!(e instanceof EncodedVideoChunk||e instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");let i=new Uint8Array(e.byteLength);return e.copyTo(i),new n(i,e.type,e.timestamp/1e6,(e.duration??0)/1e6,void 0,void 0,t)}clone(e){if(e!==void 0&&(typeof e!="object"||e===null))throw new TypeError("options, when provided, must be an object.");if(e?.data!==void 0&&!(e.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(e?.type!==void 0&&e.type!=="key"&&e.type!=="delta")throw new TypeError('options.type, when provided, must be either "key" or "delta".');if(e?.timestamp!==void 0&&!Number.isFinite(e.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(e?.duration!==void 0&&!Number.isFinite(e.duration))throw new TypeError("options.duration, when provided, must be a number.");if(e?.sequenceNumber!==void 0&&!Number.isFinite(e.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(e?.sideData!==void 0&&(typeof e.sideData!="object"||e.sideData===null))throw new TypeError("options.sideData, when provided, must be an object.");return new n(e?.data??this.data,e?.type??this.type,e?.timestamp??this.timestamp,e?.duration??this.duration,e?.sequenceNumber??this.sequenceNumber,e?.data?.byteLength??this.byteLength,e?.sideData??this.sideData)}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Mc=2082844800,Ec=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isQuickTime?"quicktime":"mp4");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings)];t+=`; codecs="${i.join(", ")}"`}return t},Cc=n=>{if(n.length<24)throw new Error("Invalid pssh box: too small.");let e=$(n),t=0,i=e.getUint8(t);t+=1,t+=3;let r=Nt(n.subarray(t,t+16));t+=16;let a=null;if(i>0){let o=e.getUint32(t);if(t+=4,t+16*o+4>n.length)throw new Error("Invalid pssh box: key ID count exceeds box size.");if(o>0){a=[];for(let c=0;c<o;c++)a.push(Nt(n.subarray(t,t+16))),t+=16}}let s=e.getUint32(t);return t+=4,{systemId:r,keyIds:a,data:n.slice(t,t+s)}},Rc=(n,e)=>{if(n.systemId!==e.systemId||!gc(n.data,e.data))return!1;let t=n.keyIds,i=e.keyIds;return!t||!i?t===i:t.length===i.length&&t.every((r,a)=>r===i[a])};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var on=8,zn=16,At=n=>{let e=P(n),t=Ge(n,4),i=8;e===1&&(e=Me(n),i=16);let a=e-i;return a<0?null:{name:t,totalSize:e,headerSize:i,contentSize:a}},zt=n=>Tt(n)/65536,Ar=n=>Tt(n)/1073741824,ua=n=>{let e=0;for(let t=0;t<4;t++){e<<=7;let i=V(n);if(e|=i&127,(i&128)===0)break}return e},Ic=n=>{if(V(n)!==3)throw new Error("Invalid esds: expected ES_Descriptor.");ua(n),n.skip(2);let t=V(n),i=(t&128)!==0,r=(t&64)!==0,a=(t&32)!==0;if(i&&n.skip(2),r){let h=V(n);n.skip(h)}if(a&&n.skip(2),V(n)!==4)throw new Error("Invalid esds: expected DecoderConfigDescriptor.");let o=ua(n),c=n.filePos,l=V(n);n.skip(12);let u=null;if(o>n.filePos-c){if(V(n)!==5)throw new Error("Invalid esds: expected DecoderSpecificInfo.");let d=ua(n);u=Y(n,d)}return{objectTypeIndication:l,decoderSpecificInfo:u}},We=n=>{let e=fe(n);return n.skip(2),e=Math.min(e,n.remainingLength),He.decode(Y(n,e))},ha=n=>{let e=At(n);if(!e||e.name!=="data"||e.contentSize<8||n.remainingLength<8)return null;let t=P(n);n.skip(4);let i=Y(n,e.contentSize-8);switch(t){case 1:return He.decode(i);case 2:return new Qs("utf-16be").decode(i);case 13:return new Lt(i,"image/jpeg");case 14:return new Lt(i,"image/png");case 27:return new Lt(i,"image/bmp");default:return i}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var da=16,Mt=new Uint32Array(256),Vn=new Uint32Array(256),Hn=new Uint32Array(256),Wn=new Uint32Array(256),Gn=new Uint32Array(256),Ee=new Uint32Array(256),kc=new Uint32Array(10),Pc=!1,mh=()=>{let n=new Uint8Array(256),e=new Uint8Array(256),t=new Uint8Array(256);for(let a=0,s=1;a<256;a++)t[a]=s,e[s]=a,s=s^s<<1^(s&128?283:0);let i=(a,s)=>a&&s?t[(e[a]+e[s])%255]:0;n[0]=99;for(let a=1;a<256;a++){let s=t[255-e[a]],o=s^s<<1^s<<2^s<<3^s<<4;o=o>>>8^o&255^99,n[a]=o}for(let a=0;a<256;a++){let s=n[a],o=n.indexOf(a);Mt[a]=s<<24|s<<16|s<<8|s,Ee[a]=o<<24|o<<16|o<<8|o;let c=i(o,14),l=i(o,9),u=i(o,13),h=i(o,11),d=c<<24|l<<16|u<<8|h;Vn[a]=d,Hn[a]=d>>>8|d<<24,Wn[a]=d>>>16|d<<16,Gn[a]=d>>>24|d<<8}let r=1;for(let a=0;a<10;a++)kc[a]=r<<24,r=r<<1^(r&128?283:0);Pc=!0},Tr=class{constructor(){this.roundkey=new Uint32Array(44),this.iv=new Uint32Array(da/Uint32Array.BYTES_PER_ELEMENT),this.in=new Uint8Array(da),this.out=new Uint8Array(da),this.inView=new DataView(this.in.buffer),this.outView=new DataView(this.out.buffer)}init({key:e,iv:t}){M(e.byteLength===16),M(t.byteLength===16),Pc||mh();let i=new DataView(e.buffer,e.byteOffset,e.byteLength),r=new DataView(t.buffer,t.byteOffset,t.byteLength);this.roundkey[0]=i.getUint32(0,!1),this.roundkey[1]=i.getUint32(4,!1),this.roundkey[2]=i.getUint32(8,!1),this.roundkey[3]=i.getUint32(12,!1),this.iv[0]=r.getUint32(0,!1),this.iv[1]=r.getUint32(4,!1),this.iv[2]=r.getUint32(8,!1),this.iv[3]=r.getUint32(12,!1);for(let a=4;a<44;a+=4){let s=this.roundkey[a-1];this.roundkey[a]=this.roundkey[a-4]^Mt[s>>>16&255]&4278190080^Mt[s>>>8&255]&16711680^Mt[s>>>0&255]&65280^Mt[s>>>24&255]&255^kc[a/4-1],this.roundkey[a+1]=this.roundkey[a-3]^this.roundkey[a],this.roundkey[a+2]=this.roundkey[a-2]^this.roundkey[a+1],this.roundkey[a+3]=this.roundkey[a-1]^this.roundkey[a+2]}for(let a=0,s=40;a<s;a+=4,s-=4)for(let o=0;o<4;o++){let c=this.roundkey[a+o];this.roundkey[a+o]=this.roundkey[s+o],this.roundkey[s+o]=c}for(let a=4;a<40;a+=4)for(let s=0;s<4;s++){let o=this.roundkey[a+s];this.roundkey[a+s]=Vn[Mt[o>>>24&255]&255]^Hn[Mt[o>>>16&255]&255]^Wn[Mt[o>>>8&255]&255]^Gn[Mt[o>>>0&255]&255]}}decrypt(){let e=this.inView.getUint32(0,!1)^this.roundkey[0],t=this.inView.getUint32(4,!1)^this.roundkey[1],i=this.inView.getUint32(8,!1)^this.roundkey[2],r=this.inView.getUint32(12,!1)^this.roundkey[3],a=this.inView.getUint32(0,!1),s=this.inView.getUint32(4,!1),o=this.inView.getUint32(8,!1),c=this.inView.getUint32(12,!1),l,u,h,d;for(let y=1;y<10;y++){let x=y*4;l=Vn[e>>>24]^Hn[r>>>16&255]^Wn[i>>>8&255]^Gn[t&255]^this.roundkey[x],u=Vn[t>>>24]^Hn[e>>>16&255]^Wn[r>>>8&255]^Gn[i&255]^this.roundkey[x+1],h=Vn[i>>>24]^Hn[t>>>16&255]^Wn[e>>>8&255]^Gn[r&255]^this.roundkey[x+2],d=Vn[r>>>24]^Hn[i>>>16&255]^Wn[t>>>8&255]^Gn[e&255]^this.roundkey[x+3],e=l,t=u,i=h,r=d}let f=Ee[e>>>24&255]&4278190080^Ee[r>>>16&255]&16711680^Ee[i>>>8&255]&65280^Ee[t>>>0&255]&255^this.roundkey[40],p=Ee[t>>>24&255]&4278190080^Ee[e>>>16&255]&16711680^Ee[r>>>8&255]&65280^Ee[i>>>0&255]&255^this.roundkey[41],m=Ee[i>>>24&255]&4278190080^Ee[t>>>16&255]&16711680^Ee[e>>>8&255]&65280^Ee[r>>>0&255]&255^this.roundkey[42],g=Ee[r>>>24&255]&4278190080^Ee[i>>>16&255]&16711680^Ee[t>>>8&255]&65280^Ee[e>>>0&255]&255^this.roundkey[43];this.outView.setUint32(0,f^this.iv[0],!1),this.outView.setUint32(4,p^this.iv[1],!1),this.outView.setUint32(8,m^this.iv[2],!1),this.outView.setUint32(12,g^this.iv[3],!1),this.iv[0]=a,this.iv[1]=s,this.iv[2]=o,this.iv[3]=c}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Dc=[2,1,1,2,2,2,2,1,1,2,2,1,1],gh=64,Er=class n extends Ln{constructor(e){super(e),this.moovSlice=null,this.currentTrack=null,this.tracks=[],this.idToTrack=new Map,this.metadataPromise=null,this.movieTimescale=-1,this.movieDurationInTimescale=-1,this.movieMatrix=Js,this.isQuickTime=!1,this.metadataTags={},this.currentMetadataKeys=null,this.isFragmented=!1,this.fragmentTrackDefaults=new Map,this.psshBoxes=[],this.currentFragment=null,this.isReadingTraf=!1,this.currentFragmentTrackState=null,this.lastReadFragment=null,this.fragmentSummaries=new Map,this.decryptionKeyCache=new Map,this.boxNestingDepth=0,this.reader=e._reader}async getTrackBackings(){return await this.readMetadata(),this.tracks.map(e=>e.trackBacking)}async getMimeType(){await this.readMetadata();let e=await this.getTrackBackings(),t=await Promise.all(e.map(i=>i.getDecoderConfig().then(r=>r?.codec??null)));return Ec({isQuickTime:this.isQuickTime,hasVideo:this.tracks.some(i=>i.info?.type==="video"),hasAudio:this.tracks.some(i=>i.info?.type==="audio"),codecStrings:t.filter(Boolean)})}async getMetadataTags(){return await this.readMetadata(),this.metadataTags}readMetadata(){return this.metadataPromise??=(async()=>{let e=0,t=!1,i=!1;for(;;){let r=this.reader.requestSliceRange(e,on,zn);if(N(r)&&(r=await r),!r)break;let a=e,s=At(r);if(!s)break;if((s.name==="ftyp"||s.name==="styp")&&r.remainingLength>=4){let o=Ge(r,4);this.isQuickTime=o==="qt  "}else if(s.name==="moov"){let o=this.reader.requestSlice(r.filePos,s.contentSize);if(N(o)&&(o=await o),!o)break;if(this.moovSlice=o,this.readContiguousBoxes(this.moovSlice),this.movieTimescale===-1)throw new Error("Invalid moov box: missing mvhd box.");let c=this.metadataTags.raw?.iTunSMPB;for(let l of this.tracks){if(typeof c=="string"&&l.info?.type==="audio"&&l.info.codec==="aac"&&l.timestampOffset===0){let h=Number.parseInt(c.trim().split(/\s+/)[1]??"",16);if(h>0){let d=h/l.info.sampleRate;l.timestampOffset=Math.round(d*l.timescale)}}let u=l.editListPreviousSegmentDurations/this.movieTimescale;l.timestampOffset-=Math.round(u*l.timescale)}t=this.isFragmented&&this.reader.fileSize!==null&&this.reader.fileSize>a+s.totalSize,i=!0;break}else if(s.name==="moof"){if(!this.input._initInput)throw new Error('"moof" box encountered with no "moov" box present; this file is likely a Segment as described in ISO/IEC 14496-12 Section 8.16. A separate init file that contains a "moov" box is required to read this file, please provide it using InputOptions.initInput.');await this.copyMetadataFromInitInput(this.input._initInput),t=!1,i=!0;break}e=a+s.totalSize}if(!i){if(!this.input._initInput)throw new Error('No "moov" box found; the file is invalid or incomplete.');await this.copyMetadataFromInitInput(this.input._initInput)}if(t){M(this.reader.fileSize!==null);let r=this.reader.requestSlice(this.reader.fileSize-4,4);N(r)&&(r=await r),M(r);let a=P(r),s=this.reader.fileSize-a;if(s>=0&&s<=this.reader.fileSize-zn){let o=this.reader.requestSliceRange(s,on,zn);if(N(o)&&(o=await o),o){let c=At(o);if(c&&c.name==="mfra"){let l=this.reader.requestSlice(o.filePos,c.contentSize);N(l)&&(l=await l),l&&this.readContiguousBoxes(l)}}}}for(let r of this.tracks){let a=r.fragmentLookupTable;a.sort((o,c)=>o.timestamp-c.timestamp);let s=0;for(let o of a)(s===0||o.timestamp!==a[s-1].timestamp)&&(a[s++]=o);a.length=s}})()}async copyMetadataFromInitInput(e){let t=await e._getDemuxer();if(t.constructor!==n)throw new Error("Init input must match the input's format.");await t.readMetadata(),this.movieTimescale=t.movieTimescale,this.movieDurationInTimescale=t.movieDurationInTimescale,this.movieMatrix=t.movieMatrix,this.metadataTags=t.metadataTags,this.isFragmented=!0,this.fragmentTrackDefaults=t.fragmentTrackDefaults,this.psshBoxes=t.psshBoxes;for(let i of t.tracks){let r={id:i.id,demuxer:this,trackBacking:null,disposition:i.disposition,timescale:i.timescale,durationInMediaTimescale:i.durationInMediaTimescale,durationInMovieTimescale:i.durationInMovieTimescale,matrix:i.matrix,internalCodecId:i.internalCodecId,name:i.name,languageCode:i.languageCode,sampleTableByteOffset:null,sampleTable:null,fragmentLookupTable:[],fragmentPositionCache:[],editListPreviousSegmentDurations:i.editListPreviousSegmentDurations,timestampOffset:i.timestampOffset,encryptionInfo:i.encryptionInfo,encryptionAuxInfo:null,frmaCodecString:null,maxBitrate:i.maxBitrate,avgBitrate:i.avgBitrate,info:i.info};if(i.trackBacking){if(M(r.info),r.info.type==="video"&&r.info.width!==-1){let a=r;r.trackBacking=new Rr(a),this.tracks.push(r),this.idToTrack.set(r.id,r)}else if(r.info.type==="audio"&&r.info.numberOfChannels!==-1){let a=r;r.trackBacking=new Ir(a),this.tracks.push(r),this.idToTrack.set(r.id,r)}}}}getSampleTableForTrack(e){if(e.sampleTable)return e.sampleTable;let t={sampleTimingEntries:[],sampleCompositionTimeOffsets:[],sampleSizes:[],sampleCount:0,cumulativeSampleSizes:null,keySampleIndices:null,chunkOffsets:[],sampleToChunk:[],sortedCompositionTimeOffsets:null};if(e.sampleTable=t,e.sampleTableByteOffset===null)return t;M(this.moovSlice);let i=this.moovSlice.slice(e.sampleTableByteOffset);this.currentTrack=e;try{this.traverseBox(i)}catch(c){throw e.sampleTable=null,c}finally{this.currentTrack=null}let r=me(t.sampleTimingEntries),a=re(t.sampleToChunk,t.chunkOffsets.length-1,c=>c.startChunkIndex),s=t.sampleToChunk[a];if(t.sampleCount=Math.min(t.sampleCount,r?r.startIndex+r.count:0,s?s.startSampleIndex+(t.chunkOffsets.length-s.startChunkIndex)*s.samplesPerChunk:0),Uc(t.sampleTimingEntries,t.sampleCount),Uc(t.sampleCompositionTimeOffsets,t.sampleCount),e.info?.type==="audio"&&e.info.codec&&ft.includes(e.info.codec)&&t.sampleCompositionTimeOffsets.length===0&&t.sampleTimingEntries.length>0){M(e.info?.type==="audio");let c=Yn(e.info.codec),l=[],u=[];for(let h=0;h<t.sampleToChunk.length;h++){let d=t.sampleToChunk[h],f=t.sampleToChunk[h+1],p=Math.min(f?f.startChunkIndex:1/0,t.chunkOffsets.length)-d.startChunkIndex,m=u.length;for(let g=0;g<p;g++){let y=d.startSampleIndex+g*d.samplesPerChunk,x=y+d.samplesPerChunk,b=re(t.sampleTimingEntries,y,D=>D.startIndex),v=t.sampleTimingEntries[b],_=re(t.sampleTimingEntries,x,D=>D.startIndex),A=t.sampleTimingEntries[_],T=v.startDecodeTimestamp+(y-v.startIndex)*v.delta,E=A.startDecodeTimestamp+(x-A.startIndex)*A.delta-T,R=me(l);R&&R.delta===E?R.count++:l.push({startIndex:u.length,startDecodeTimestamp:T,count:1,delta:E});let I=Math.round(E*e.info.sampleRate/e.timescale)*c.sampleSize*e.info.numberOfChannels;u.push(I)}d.startSampleIndex=m,d.samplesPerChunk=1}t.sampleTimingEntries=l,t.sampleSizes=u,t.sampleCount=u.length}if(t.sampleCompositionTimeOffsets.length>0){let c=t.sampleCompositionTimeOffsets,l=me(c),u=l.startIndex+l.count;u<t.sampleCount&&c.push({startIndex:u,count:t.sampleCount-u,offset:0,startTimestamp:-1,lastTimestamp:-1,maxLastTimestamp:-1});let h=c.filter(g=>g.count>0),d=t.sampleTimingEntries,f=0,p=g=>{for(;f+1<d.length&&d[f+1].startIndex<=g;)f++;let y=d[f];return y.startDecodeTimestamp+(g-y.startIndex)*y.delta};for(let g of h){let y=g.startIndex+g.count-1;g.startTimestamp=p(g.startIndex)+g.offset,g.lastTimestamp=p(y)+g.offset}h.sort((g,y)=>g.startTimestamp-y.startTimestamp||g.startIndex-y.startIndex);let m=-1/0;for(let g of h)m=Math.max(m,g.lastTimestamp),g.maxLastTimestamp=m;t.sortedCompositionTimeOffsets=h}if(t.sampleSizes.length>1){t.cumulativeSampleSizes=[0];for(let c=0;c<t.sampleSizes.length;c++)t.cumulativeSampleSizes.push(t.cumulativeSampleSizes[c]+t.sampleSizes[c])}return t}readFragment(e){if(this.lastReadFragment?.moofOffset===e)return this.lastReadFragment.promise;let t=(async()=>{let i=this.reader.requestSliceRange(e,on,zn);N(i)&&(i=await i),M(i);let r=At(i);M(r?.name==="moof");let a=this.reader.requestSlice(e,r.totalSize);if(N(a)&&(a=await a),!a)return null;this.traverseBox(a);let s=this.currentFragment;M(s&&s.moofOffset===e),this.currentFragment=null,this.fragmentSummaries.set(e,{moofSize:s.moofSize,trackIds:new Set(s.trackData.keys())});for(let[,o]of s.trackData){let c=o.track,{fragmentPositionCache:l}=c;if(!o.startTimestampIsFinal){let f=na(c.fragmentLookupTable,s.moofOffset,g=>g.moofOffset),p=c.fragmentLookupTable[f];if(p&&o.trunSampleCounts.length>=p.trunNumber&&o.trunSampleCounts[p.trunNumber-1]>=p.sampleNumber){let g=0;for(let b=1;b<p.trunNumber;b++)g+=o.trunSampleCounts[b-1];g+=p.sampleNumber-1;let y=o.samples[g];M(y);let x=p.timestamp-y.presentationTimestamp;Mr(o,x)}else{let g=re(l,s.moofOffset-1,y=>y.moofOffset);if(g!==-1){let y=l[g];Mr(o,y.endDecodeTimestamp)}else{let y=me(this.getSampleTableForTrack(c).sampleTimingEntries);if(y){let{startDecodeTimestamp:x,count:b,delta:v}=y;Mr(o,x+b*v)}}}o.startTimestampIsFinal=!0}let u=re(l,o.startTimestamp,f=>f.startTimestamp),h=l[u],d=l[u+1];if((!h||h.moofOffset<s.moofOffset)&&(!d||d.moofOffset>s.moofOffset)&&l.splice(u+1,0,{moofOffset:s.moofOffset,startTimestamp:o.startTimestamp,endDecodeTimestamp:o.endDecodeTimestamp,hasKeyFrame:o.firstKeyFrameTimestamp!==null}),o.encryptionAuxInfo&&c.encryptionInfo){let f=await Wc(this.reader,c.encryptionInfo,o.encryptionAuxInfo);for(let p=0;p<Math.min(o.samples.length,f.length);p++){let m=f[p];o.samples[p].encryption=m}}}return s})();return this.lastReadFragment={moofOffset:e,promise:t},t.catch(()=>{this.lastReadFragment?.promise===t&&(this.lastReadFragment=null)}),t}readContiguousBoxes(e){if(this.boxNestingDepth===gh)throw new Error("Invalid file: boxes are nested too deeply.");let t=e.filePos;this.boxNestingDepth++;try{for(;e.filePos-t<=e.length-on&&this.traverseBox(e););}finally{this.boxNestingDepth--}}*iterateContiguousBoxes(e){let t=e.filePos;for(;e.filePos-t<=e.length-on;){let i=e.filePos,r=At(e);if(!r)break;yield{boxInfo:r,slice:e},e.filePos=i+r.totalSize}}traverseBox(e){let t=e.filePos,i=At(e);if(!i)return!1;let r=e.filePos,a=t+i.totalSize;switch(i.name){case"mdia":case"minf":case"dinf":case"mfra":case"edts":case"sinf":case"schi":this.readContiguousBoxes(e.slice(r,i.contentSize));break;case"mvhd":{let s=V(e);e.skip(3);let o;if(s===1?(o=Me(e),e.skip(8),this.movieTimescale=P(e),this.movieDurationInTimescale=Me(e)):(o=P(e),e.skip(4),this.movieTimescale=P(e),this.movieDurationInTimescale=P(e)),o!==0&&(this.metadataTags.creationTime=new Date(1e3*(o-Mc))),this.movieTimescale===0)throw new Error("Invalid mvhd box: timescale must not be 0.");e.skip(16),this.movieMatrix=Fc(e)}break;case"trak":{if(this.currentFragment||this.currentTrack)break;let s={id:-1,demuxer:this,trackBacking:null,disposition:{...wr,primary:!1},info:null,timescale:-1,durationInMovieTimescale:-1,durationInMediaTimescale:-1,matrix:Js,internalCodecId:null,name:null,languageCode:Fn,sampleTableByteOffset:-1,sampleTable:null,fragmentLookupTable:[],fragmentPositionCache:[],editListPreviousSegmentDurations:0,timestampOffset:0,encryptionInfo:null,encryptionAuxInfo:null,frmaCodecString:null,maxBitrate:null,avgBitrate:null};if(this.currentTrack=s,this.readContiguousBoxes(e.slice(r,i.contentSize)),s.id!==-1&&s.timescale!==-1&&s.info!==null&&s.sampleTableByteOffset!==-1){if(s.info.type==="video"&&s.info.width!==-1){let o=s;s.trackBacking=new Rr(o),this.tracks.push(s),this.idToTrack.set(s.id,s)}else if(s.info.type==="audio"&&s.info.numberOfChannels!==-1){let o=s;s.trackBacking=new Ir(o),this.tracks.push(s),this.idToTrack.set(s.id,s)}}this.currentTrack=null}break;case"tkhd":{let s=this.currentTrack;if(!s||this.currentFragment)break;let o=V(e),l=!!(Et(e)&1);if(s.disposition.default=l,o===0)e.skip(8),s.id=P(e),e.skip(4),s.durationInMovieTimescale=P(e);else if(o===1)e.skip(16),s.id=P(e),e.skip(4),s.durationInMovieTimescale=Me(e);else throw new Error(`Incorrect track header version ${o}.`);e.skip(16);let u=Fc(e);s.matrix=Rn(u,this.movieMatrix)}break;case"elst":{let s=this.currentTrack;if(!s)break;let o=V(e);e.skip(3);let c=!1,l=0,u=P(e);for(let h=0;h<u;h++){let d=o===1?Me(e):P(e),f=o===1?qc(e):Tt(e),p=zt(e);if(c){q._warn("Unsupported edit list: multiple edits are not currently supported. Only using first edit.");break}if(f===-1){l+=d;continue}if(p!==1){q._warn("Unsupported edit list entry: media rate must be 1.");break}s.editListPreviousSegmentDurations=l,s.timestampOffset=f,c=!0}}break;case"mdhd":{let s=this.currentTrack;if(!s)break;let o=V(e);if(e.skip(3),o===0?(e.skip(8),s.timescale=P(e),s.durationInMediaTimescale=P(e)):o===1&&(e.skip(16),s.timescale=P(e),s.durationInMediaTimescale=Me(e)),s.durationInMediaTimescale===2**(o===1?64:32)-1&&(s.durationInMediaTimescale=-1),s.timescale===0)throw new Error("Invalid mdhd box: timescale must not be 0.");let c=fe(e);if(c>0){s.languageCode="";for(let l=0;l<3;l++)s.languageCode=String.fromCharCode(96+(c&31))+s.languageCode,c>>=5;_r(s.languageCode)||(s.languageCode=Fn)}}break;case"hdlr":{let s=this.currentTrack;if(!s)break;e.skip(8);let o=Ge(e,4);o==="vide"?s.info={type:"video",width:-1,height:-1,squarePixelWidth:-1,squarePixelHeight:-1,codec:null,codecDescription:null,colorSpace:{...dr},avcType:null,avcCodecInfo:null,hevcType:null,hevcCodecInfo:null,vp9CodecInfo:null,av1CodecInfo:null,proresCodecInfo:null,proresFormat:null}:o==="soun"&&(s.info={type:"audio",numberOfChannels:-1,sampleRate:-1,codec:null,codecDescription:null,aacCodecInfo:null,dtsFormat:null,pcmLittleEndian:!1,pcmSampleSize:null})}break;case"stbl":{let s=this.currentTrack;if(!s)break;s.sampleTableByteOffset=t,this.readContiguousBoxes(e.slice(r,i.contentSize))}break;case"stsd":{let s=this.currentTrack;if(!s||s.info===null||s.sampleTable)break;let o=V(e);e.skip(3);let c=P(e);for(let l=0;l<c;l++){let u=e.filePos,h=At(e);if(!h)break;s.internalCodecId=h.name;let d=h.name.toLowerCase();if(s.info.type==="video"){e.skip(24),s.info.width=fe(e),s.info.height=fe(e),s.info.squarePixelWidth=s.info.width,s.info.squarePixelHeight=s.info.height,e.skip(50),s.frmaCodecString=null,this.readContiguousBoxes(e.slice(e.filePos,u+h.totalSize-e.filePos));let f=d==="encv"?s.frmaCodecString:d;s.frmaCodecString=null,f==="avc1"||f==="avc3"||f==="aivx"||f==="xalg"||f==="avlg"?(s.info.codec="avc",s.info.avcType=f==="avc3"||f==="aivx"?3:1):f==="hvc1"||f==="hev1"?(s.info.codec="hevc",s.info.hevcType=f):f==="vp08"?s.info.codec="vp8":f==="vp09"?s.info.codec="vp9":f==="av01"?s.info.codec="av1":Ti.includes(d)?(s.info.codec="prores",s.info.proresFormat=d):f===null?q._warn("Unknown encrypted video codec due to missing frma box."):q._warn(`Unsupported video codec (sample entry type '${h.name}').`)}else{e.skip(8);let f=fe(e);e.skip(6);let p=fe(e),m=fe(e);e.skip(4);let g=P(e)/65536,y=null;o===0&&f>0&&(f===1?(e.skip(4),m=8*P(e),e.skip(8)):f===2&&(e.skip(4),g=kr(e),p=P(e),e.skip(4),m=P(e),y=P(e),e.skip(8))),s.info.numberOfChannels=p,s.info.sampleRate=g||s.timescale,s.frmaCodecString=null,this.readContiguousBoxes(e.slice(e.filePos,u+h.totalSize-e.filePos));let x=d==="enca"?s.frmaCodecString:d;if(s.frmaCodecString=null,x!=="mp4a")if(x===".mp3")s.info.codec="mp3";else if(x==="opus")s.info.codec="opus",s.info.sampleRate=Vt;else if(x==="flac")s.info.codec="flac";else if(x==="ulaw")s.info.codec="ulaw";else if(x==="alaw")s.info.codec="alaw";else if(x==="ac-3")s.info.codec="ac3";else if(x==="ec-3")s.info.codec="eac3";else if(Jc.includes(x))s.info.codec="dts",s.info.dtsFormat=x;else if(x==="mlpa")s.info.codec="truehd";else if(x==="twos")m===8?s.info.codec="pcm-s8":m===16?s.info.codec=s.info.pcmLittleEndian?"pcm-s16":"pcm-s16be":(q._warn(`Unsupported sample size ${m} for codec 'twos'.`),s.info.codec=null);else if(x==="sowt")m===8?s.info.codec="pcm-s8":m===16?s.info.codec="pcm-s16":(q._warn(`Unsupported sample size ${m} for codec 'sowt'.`),s.info.codec=null);else if(x==="raw ")s.info.codec="pcm-u8";else if(x==="in24")s.info.codec=s.info.pcmLittleEndian?"pcm-s24":"pcm-s24be";else if(x==="in32")s.info.codec=s.info.pcmLittleEndian?"pcm-s32":"pcm-s32be";else if(x==="fl32")s.info.codec=s.info.pcmLittleEndian?"pcm-f32":"pcm-f32be";else if(x==="fl64")s.info.codec=s.info.pcmLittleEndian?"pcm-f64":"pcm-f64be";else if(x==="ipcm"){let b=s.info.pcmSampleSize;s.info.pcmLittleEndian?b===16?s.info.codec="pcm-s16":b===24?s.info.codec="pcm-s24":b===32?s.info.codec="pcm-s32":(q._warn(`Invalid ipcm sample size ${b}.`),s.info.codec=null):b===16?s.info.codec="pcm-s16be":b===24?s.info.codec="pcm-s24be":b===32?s.info.codec="pcm-s32be":(q._warn(`Invalid ipcm sample size ${b}.`),s.info.codec=null)}else if(x==="fpcm"){let b=s.info.pcmSampleSize;s.info.pcmLittleEndian?b===32?s.info.codec="pcm-f32":b===64?s.info.codec="pcm-f64":(q._warn(`Invalid fpcm sample size ${b}.`),s.info.codec=null):b===32?s.info.codec="pcm-f32be":b===64?s.info.codec="pcm-f64be":(q._warn(`Invalid fpcm sample size ${b}.`),s.info.codec=null)}else if(x==="lpcm"&&y!==null){let b=m+7>>3,v=!!(y&1),_=!!(y&2),A=y&4?-1:0;m>0&&m<=64&&(v?m===32?s.info.codec=_?"pcm-f32be":"pcm-f32":m===64&&(s.info.codec=_?"pcm-f64be":"pcm-f64"):A&1<<b-1?b===1?s.info.codec="pcm-s8":b===2?s.info.codec=_?"pcm-s16be":"pcm-s16":b===3?s.info.codec=_?"pcm-s24be":"pcm-s24":b===4&&(s.info.codec=_?"pcm-s32be":"pcm-s32"):b===1&&(s.info.codec="pcm-u8")),s.info.codec===null&&q._warn("Unsupported PCM format.")}else x===null?q._warn("Unknown encrypted audio codec due to missing frma box."):q._warn(`Unsupported audio codec (sample entry type '${h.name}').`)}e.filePos=u+h.totalSize}}break;case"frma":{let s=this.currentTrack;if(!s)break;let c=Ge(e,4).toLowerCase();s.frmaCodecString=c}break;case"schm":{let s=this.currentTrack;if(!s)break;e.skip(4);let o=Ge(e,4);o==="cenc"||o==="cens"||o==="cbcs"?s.encryptionInfo={scheme:o,defaultKid:null,defaultIsProtected:null,defaultPerSampleIvSize:null,defaultConstantIv:null,defaultCryptByteBlock:null,defaultSkipByteBlock:null}:q._warn(`Unsupported encryption scheme '${o}'.`)}break;case"tenc":{let s=this.currentTrack;if(!s||!s.encryptionInfo)break;let o=V(e);e.skip(3),e.skip(1);let c=V(e);if(o>0?(s.encryptionInfo.defaultCryptByteBlock=c>>4,s.encryptionInfo.defaultSkipByteBlock=c&15):(s.encryptionInfo.defaultCryptByteBlock=0,s.encryptionInfo.defaultSkipByteBlock=0),s.encryptionInfo.defaultIsProtected=V(e)!==0,s.encryptionInfo.defaultPerSampleIvSize=V(e),s.encryptionInfo.defaultKid=Nt(Y(e,16)),s.encryptionInfo.defaultPerSampleIvSize>16)throw new Error("Invalid tenc box: IV size must not exceed 16 bytes.");if(s.encryptionInfo.defaultIsProtected&&s.encryptionInfo.defaultPerSampleIvSize===0){let l=V(e);if(l>16)throw new Error("Invalid tenc box: IV size must not exceed 16 bytes.");let u=new Uint8Array(16);u.set(Y(e,l),0),s.encryptionInfo.defaultConstantIv=u}}break;case"avcC":{let s=this.currentTrack;if(!s||s.info?.type!=="video"||i.contentSize===0)break;s.info.codecDescription=Y(e,i.contentSize);let o=qn(s.info.codecDescription)?.sequenceParameterSets[0],c=o&&Ct(o);c&&Bc(s,c.pixelAspectRatio)}break;case"hvcC":{let s=this.currentTrack;if(!s||s.info?.type!=="video"||i.contentSize===0)break;s.info.codecDescription=Y(e,i.contentSize);let o=Fr(s.info.codecDescription)?.arrays.find(l=>l.nalUnitType===ge.SPS_NUT)?.nalUnits[0],c=o&&Ai(o);c&&Bc(s,c.pixelAspectRatio)}break;case"vpcC":{let s=this.currentTrack;if(!s||s.info?.type!=="video")break;e.skip(4);let o=V(e),c=V(e),l=V(e),u=l>>4,h=l>>1&7,d=l&1,f=V(e),p=V(e),m=V(e);s.info.vp9CodecInfo={profile:o,level:c,bitDepth:u,chromaSubsampling:h,videoFullRangeFlag:d,colourPrimaries:f,transferCharacteristics:p,matrixCoefficients:m}}break;case"av1C":{let s=this.currentTrack;if(!s||s.info?.type!=="video")break;e.skip(1);let o=V(e),c=o>>5,l=o&31,u=V(e),h=u>>7,d=u>>6&1,f=u>>5&1,p=u>>4&1,m=u>>3&1,g=u>>2&1,y=u&3,x=c===2&&d?f?12:10:d?10:8;e.skip(1);let b=Y(e,i.contentSize-4),v=Xn(b);s.info.av1CodecInfo={profile:c,level:l,tier:h,bitDepth:x,monochrome:p,chromaSubsamplingX:m,chromaSubsamplingY:g,chromaSamplePosition:y,videoFullRangeFlag:v?.videoFullRangeFlag??0,colourPrimaries:v?.colourPrimaries??2,transferCharacteristics:v?.transferCharacteristics??2,matrixCoefficients:v?.matrixCoefficients??2}}break;case"colr":{let s=this.currentTrack;if(!s||s.info?.type!=="video")break;let o=Ge(e,4);if(o!=="nclx"&&o!=="nclc")break;let c=fe(e),l=fe(e),u=fe(e),h;o==="nclx"&&(h=!!(V(e)&128)),s.info.colorSpace={primaries:ot[c],transfer:ct[l],matrix:lt[u],fullRange:h}}break;case"pasp":{let s=this.currentTrack;if(!s||s.info?.type!=="video")break;let o=P(e),c=P(e);o>0&&c>0&&(s.info.squarePixelWidth=s.info.width,s.info.squarePixelHeight=s.info.height,o>c?s.info.squarePixelWidth=Math.round(s.info.width*o/c):s.info.squarePixelHeight=Math.round(s.info.height*c/o))}break;case"btrt":{let s=this.currentTrack;if(!s)break;e.skip(4);let o=P(e),c=P(e);s.maxBitrate=o>0?o:null,s.avgBitrate=c>0?c:null}break;case"wave":this.readContiguousBoxes(e.slice(r,i.contentSize));break;case"esds":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;e.skip(4);let{objectTypeIndication:o,decoderSpecificInfo:c}=Ic(e);if(o===64||o===103?(s.info.codec="aac",s.info.aacCodecInfo={isMpeg2:o===103,objectType:null}):o===105||o===107?s.info.codec="mp3":o===221?s.info.codec="vorbis":o===169?s.info.codec="dts":q._warn(`Unsupported audio codec (objectTypeIndication ${o}) - discarding track.`),c&&(s.info.codecDescription=c,s.info.codec==="aac")){let l=an(s.info.codecDescription);l.outputNumberOfChannels!==null&&(s.info.numberOfChannels=l.outputNumberOfChannels),l.outputSampleRate!==null&&(s.info.sampleRate=l.outputSampleRate)}}break;case"enda":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;s.info.pcmLittleEndian=!!(fe(e)&255)}break;case"pcmC":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;e.skip(4);let o=V(e);s.info.pcmLittleEndian=!!(o&1),s.info.pcmSampleSize=V(e)}break;case"srat":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;e.skip(4),s.info.sampleRate=P(e)}break;case"dOps":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;e.skip(1);let o=V(e),c=fe(e),l=P(e),u=wi(e),h=V(e),d=h!==0?Y(e,i.contentSize-11):new Uint8Array(0),f=new Uint8Array(19+d.byteLength),p=new DataView(f.buffer);p.setUint32(0,1332770163,!1),p.setUint32(4,1214603620,!1),p.setUint8(8,1),p.setUint8(9,o),p.setUint16(10,c,!0),p.setUint32(12,l,!0),p.setInt16(16,u,!0),p.setUint8(18,h),f.set(d,19),s.info.codecDescription=f,s.info.numberOfChannels=o}break;case"dfLa":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;e.skip(4);let o=127,c=128,l=e.filePos;for(;e.filePos<a;){let p=V(e),m=Et(e);if((p&o)===Nr.STREAMINFO){e.skip(10);let y=P(e),x=y>>>12,b=(y>>9&7)+1;s.info.sampleRate=x,s.info.numberOfChannels=b,e.skip(20)}else e.skip(m);if(p&c)break}let u=e.filePos;e.filePos=l;let h=Y(e,u-l),d=new Uint8Array(4+h.byteLength);new DataView(d.buffer).setUint32(0,1716281667,!1),d.set(h,4),s.info.codecDescription=d}break;case"dac3":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;let o=Y(e,3),c=new se(o),l=c.readBits(2);c.skipBits(8);let u=c.readBits(3),h=c.readBits(1);l<3&&(s.info.sampleRate=Nn[l]),s.info.numberOfChannels=ma[u]+h}break;case"dec3":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;let o=Y(e,i.contentSize),c=Yc(o);if(!c){q._warn("Invalid dec3 box contents, ignoring.");break}let l=Kc(c);l!==null&&(s.info.sampleRate=l),s.info.numberOfChannels=$c(c)}break;case"ddts":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;let o=Y(e,Math.min(i.contentSize,ya)),c=Zc(o);if(!c){q._warn("Invalid ddts box contents, ignoring.");break}s.info.sampleRate=c.sampleRate,c.numberOfChannels!==null&&(s.info.numberOfChannels=c.numberOfChannels)}break;case"dmlp":{let s=this.currentTrack;if(!s||s.info?.type!=="audio")break;let o=P(e),c=o>>>28;if(c===15){q._warn("Invalid dmlp box contents, ignoring.");break}s.info.sampleRate=(c&8?44100:48e3)<<(c&7);let l=o>>>15&31,h=o&8191||l,d=0;for(let f=0;f<Dc.length;f++)h&1<<f&&(d+=Dc[f]);s.info.numberOfChannels=d}break;case"stts":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4);let o=P(e),c=0,l=0;for(let u=0;u<o;u++){let h=P(e),d=P(e);s.sampleTable.sampleTimingEntries.push({startIndex:c,startDecodeTimestamp:l,count:h,delta:d}),c+=h,l+=h*d}}break;case"ctts":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4);let o=P(e),c=0;for(let l=0;l<o;l++){let u=P(e),h=Tt(e);s.sampleTable.sampleCompositionTimeOffsets.push({startIndex:c,count:u,offset:h,startTimestamp:-1,lastTimestamp:-1,maxLastTimestamp:-1}),c+=u}}break;case"stsz":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4);let o=P(e),c=P(e);if(o===0)for(let l=0;l<c;l++){let u=P(e);s.sampleTable.sampleSizes.push(u)}else s.sampleTable.sampleSizes.push(o);s.sampleTable.sampleCount=c}break;case"stz2":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4),e.skip(3);let o=V(e),c=P(e);if(o!==4&&o!==8&&o!==16)throw new Error(`Invalid stz2 box: unsupported field size ${o}.`);let l=Y(e,Math.ceil(c*o/8)),u=new se(l);for(let h=0;h<c;h++){let d=u.readBits(o);s.sampleTable.sampleSizes.push(d)}s.sampleTable.sampleCount=c}break;case"stss":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4),s.sampleTable.keySampleIndices=[];let o=P(e);for(let c=0;c<o;c++){let l=P(e)-1;s.sampleTable.keySampleIndices.push(l)}s.sampleTable.keySampleIndices.sort((c,l)=>c-l),s.sampleTable.keySampleIndices[0]!==0&&s.sampleTable.keySampleIndices.unshift(0)}break;case"stsc":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4);let o=P(e),c=0;for(let u=0;u<o;u++){let h=P(e)-1,d=P(e),f=P(e),p=me(s.sampleTable.sampleToChunk);if(p&&h<=p.startChunkIndex){c++;continue}s.sampleTable.sampleToChunk.push({startSampleIndex:-1,startChunkIndex:h,samplesPerChunk:d,sampleDescriptionIndex:f})}c>0&&q._warn(`Skipped ${c} invalid stsc entries whose chunk indices weren't strictly increasing.`);let l=0;for(let u=0;u<s.sampleTable.sampleToChunk.length;u++)if(s.sampleTable.sampleToChunk[u].startSampleIndex=l,u<s.sampleTable.sampleToChunk.length-1){let d=s.sampleTable.sampleToChunk[u+1].startChunkIndex-s.sampleTable.sampleToChunk[u].startChunkIndex;l+=d*s.sampleTable.sampleToChunk[u].samplesPerChunk}}break;case"stco":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4);let o=P(e);for(let c=0;c<o;c++){let l=P(e);s.sampleTable.chunkOffsets.push(l)}}break;case"co64":{let s=this.currentTrack;if(!s||!s.sampleTable)break;e.skip(4);let o=P(e);for(let c=0;c<o;c++){let l=Me(e);s.sampleTable.chunkOffsets.push(l)}}break;case"mvex":this.isFragmented=!0,this.readContiguousBoxes(e.slice(r,i.contentSize));break;case"mehd":{let s=V(e);e.skip(3);let o=s===1?Me(e):P(e);this.movieDurationInTimescale=o}break;case"trex":{e.skip(4);let s=P(e),o=P(e),c=P(e),l=P(e),u=P(e);this.fragmentTrackDefaults.set(s,{trackId:s,defaultSampleDescriptionIndex:o,defaultSampleDuration:c,defaultSampleSize:l,defaultSampleFlags:u})}break;case"tfra":{let s=V(e);e.skip(3);let o=P(e),c=this.idToTrack.get(o);if(!c)break;let l=P(e),u=(l&48)>>4,h=(l&12)>>2,d=l&3,f=[V,fe,Et,P],p=f[u],m=f[h],g=f[d],y=P(e);for(let x=0;x<y;x++){let b=s===1?Me(e):P(e),v=s===1?Me(e):P(e);p(e);let _=m(e),A=g(e);_>=1&&A>=1&&c.fragmentLookupTable.push({timestamp:b,moofOffset:v,trunNumber:_,sampleNumber:A})}}break;case"moof":{if(this.currentFragment)break;this.currentFragment={moofOffset:t,moofSize:i.totalSize,implicitBaseDataOffset:t,trackData:new Map,psshBoxes:[],sampleCount:0};try{this.readContiguousBoxes(e.slice(r,i.contentSize))}catch(s){throw this.currentFragment=null,s}finally{this.currentTrack=null,this.currentFragmentTrackState=null}}break;case"traf":{if(!this.currentFragment||this.isReadingTraf)break;this.isReadingTraf=!0;try{this.readContiguousBoxes(e.slice(r,i.contentSize))}finally{this.isReadingTraf=!1}let s=this.currentFragmentTrackState;if(this.currentFragmentTrackState=null,this.currentTrack){M(s);let o=this.currentFragment.trackData.get(this.currentTrack.id);e:if(o){if(o.samples.length===0){this.currentFragment.trackData.delete(this.currentTrack.id);break e}o.presentationTimestamps=o.samples.map((u,h)=>({presentationTimestamp:u.presentationTimestamp,sampleIndex:h})).sort((u,h)=>u.presentationTimestamp-h.presentationTimestamp);for(let u=0;u<o.presentationTimestamps.length;u++){let h=o.presentationTimestamps[u],d=o.samples[h.sampleIndex];if(o.firstKeyFrameTimestamp===null&&d.isKeyFrame&&(o.firstKeyFrameTimestamp=d.presentationTimestamp),u<o.presentationTimestamps.length-1){let p=o.presentationTimestamps[u+1].presentationTimestamp-h.presentationTimestamp;d.duration=p}}let c=o.samples[o.presentationTimestamps[0].sampleIndex],l=o.samples[me(o.presentationTimestamps).sampleIndex];o.startTimestamp=c.presentationTimestamp,o.endTimestamp=l.presentationTimestamp+l.duration,o.endDecodeTimestamp=s.currentTimestamp,s.startTimestamp!==null&&(Mr(o,s.startTimestamp),o.startTimestampIsFinal=!0),s.encryptionAuxInfo&&!o.samples[0].encryption&&(o.encryptionAuxInfo=s.encryptionAuxInfo)}this.currentTrack=null}}break;case"pssh":{if(this.input._formatOptions.isobmff?._suppressPsshParsing)break;let s=Cc(Y(e,i.contentSize));this.currentFragment?this.currentFragment.psshBoxes.push(s):this.currentTrack||this.psshBoxes.push(s)}break;case"tfhd":{if(!this.currentFragment||!this.isReadingTraf||this.currentFragmentTrackState)break;e.skip(1);let s=Et(e),o=!!(s&1),c=!!(s&2),l=!!(s&8),u=!!(s&16),h=!!(s&32),d=!!(s&65536),f=!!(s&131072),p=P(e),m=this.fragmentTrackDefaults.get(p),g={baseDataOffset:this.currentFragment.implicitBaseDataOffset,sampleDescriptionIndex:m?.defaultSampleDescriptionIndex??null,defaultSampleDuration:m?.defaultSampleDuration??null,defaultSampleSize:m?.defaultSampleSize??null,defaultSampleFlags:m?.defaultSampleFlags??null,startTimestamp:null,encryptionAuxInfo:null,currentOffset:null,currentTimestamp:0};this.currentFragmentTrackState=g,o?g.baseDataOffset=Me(e):f&&(g.baseDataOffset=this.currentFragment.moofOffset),c&&(g.sampleDescriptionIndex=P(e)),l&&(g.defaultSampleDuration=P(e)),u&&(g.defaultSampleSize=P(e)),h&&(g.defaultSampleFlags=P(e)),d&&(g.defaultSampleDuration=0);let y=this.idToTrack.get(p);if(!y)break;if(this.currentFragment.trackData.has(p)){q._warn(`Multiple traf boxes for track ${p} in the same moof box; ignoring the samples of all but the first.`);break}this.currentTrack=y}break;case"tfdt":{if(!this.currentFragmentTrackState)break;let s=V(e);e.skip(3);let o=s===0?P(e):Me(e);this.currentFragmentTrackState.startTimestamp=o}break;case"trun":{let s=this.currentFragmentTrackState;if(!s||!this.currentFragment)break;let o=this.currentTrack;e.skip(1);let c=Et(e),l=!!(c&1),u=!!(c&4),h=!!(c&256),d=!!(c&512),f=!!(c&1024),p=!!(c&2048),m=P(e),{defaultSampleDuration:g,defaultSampleSize:y,defaultSampleFlags:x}=s;if(m>0&&(!h&&g===null||!d&&y===null||!f&&x===null))throw new Error("Invalid trun box: sample values are missing and there are no defaults.");if(this.currentFragment.sampleCount+=m,this.currentFragment.sampleCount>2**20)throw new Error("Too many (> 2^20) samples in fragment.");let b=null;l&&(b=Tt(e));let v=null;u&&(v=P(e));let _=b!==null?s.baseDataOffset+b:s.currentOffset??s.baseDataOffset,A=null;o&&(A=this.currentFragment.trackData.get(o.id)??null,A||(A={track:o,startTimestamp:0,endTimestamp:0,endDecodeTimestamp:0,firstKeyFrameTimestamp:null,samples:[],presentationTimestamps:[],startTimestampIsFinal:!1,trunSampleCounts:[],encryptionAuxInfo:null},this.currentFragment.trackData.set(o.id,A)),A.trunSampleCounts.push(m));for(let T=0;T<m;T++){let w;h?w=P(e):w=g;let E;d?E=P(e):E=y;let R;f?R=P(e):R=x,T===0&&v!==null&&(R=v);let k=0;p&&(k=Tt(e)),A?.samples.push({presentationTimestamp:s.currentTimestamp+k,duration:w,byteOffset:_,byteSize:E,isKeyFrame:!(R&65536),encryption:null}),_+=E,s.currentTimestamp+=w}s.currentOffset=_,this.currentFragment.implicitBaseDataOffset=_}break;case"saiz":{let s=this.currentTrack;if(!s||!s.encryptionInfo)break;if(e.skip(1),Et(e)&1){let d=Ge(e,4),f=P(e);if(d!==s.encryptionInfo.scheme||f!==0)break}let c=V(e),l=P(e),u=null;c===0&&l>0&&(u=Y(e,l));let h=Oc(s,this.currentFragmentTrackState);h.defaultSampleInfoSize=c,h.sampleSizes=u,h.sampleCount=l}break;case"saio":{let s=this.currentTrack;if(!s||!s.encryptionInfo)break;let o=V(e);if(Et(e)&1){let d=Ge(e,4),f=P(e);if(d!==s.encryptionInfo.scheme||f!==0)break}let l=P(e);if(l===0)break;l>1&&q._warn("Multiple saio entries are not supported; using the first offset only.");let u=o===0?P(e):Number(Me(e));this.currentFragment&&(M(this.currentFragmentTrackState),u+=this.currentFragmentTrackState.baseDataOffset);let h=Oc(s,this.currentFragmentTrackState);h.offset=u}break;case"senc":{let s=this.currentTrack;if(!s||!s.encryptionInfo)break;let o=this.currentFragment?.trackData.get(s.id);if(!o)break;e.skip(1);let l=!!(Et(e)&2),u=P(e),h=s.encryptionInfo.defaultPerSampleIvSize;if(h===null)throw new Error("Invalid file: encrypted track is missing its tenc box.");for(let d=0;d<Math.min(u,o.samples.length);d++){let f=new Uint8Array(16);if(h>0)f.set(Y(e,h),0);else if(s.encryptionInfo.defaultConstantIv)f.set(s.encryptionInfo.defaultConstantIv,0);else throw new Error("Invalid file: encrypted sample has no IV.");let p=null;if(l){let g=fe(e);p=[];for(let y=0;y<g;y++){let x=fe(e),b=P(e);p.push({clearLen:x,protectedLen:b})}}let m=o.samples[d];m.encryption={iv:f,subsamples:p}}}break;case"udta":{let s=this.iterateContiguousBoxes(e.slice(r,i.contentSize));for(let{boxInfo:o,slice:c}of s){if(o.name!=="meta"&&!this.currentTrack){let l=c.filePos;this.metadataTags.raw??={},o.name[0]==="©"?this.metadataTags.raw[o.name]??=We(c):this.metadataTags.raw[o.name]??=Y(c,o.contentSize),c.filePos=l}switch(o.name){case"meta":c.skip(-o.headerSize),this.traverseBox(c);break;case"©nam":this.currentTrack?this.currentTrack.name=We(c):this.metadataTags.title??=We(c);break;case"name":this.currentTrack?this.currentTrack.name=He.decode(Y(c,o.contentSize)):this.metadataTags.title??=We(c);break;case"©des":this.currentTrack||(this.metadataTags.description??=We(c));break;case"©ART":this.currentTrack||(this.metadataTags.artist??=We(c));break;case"©alb":this.currentTrack||(this.metadataTags.album??=We(c));break;case"albr":this.currentTrack||(this.metadataTags.albumArtist??=We(c));break;case"©gen":this.currentTrack||(this.metadataTags.genre??=We(c));break;case"©day":if(!this.currentTrack){let l=On(We(c));l&&(this.metadataTags.date??=l)}break;case"©cmt":this.currentTrack||(this.metadataTags.comment??=We(c));break;case"©lyr":this.currentTrack||(this.metadataTags.lyrics??=We(c));break}}}break;case"meta":{if(this.currentTrack)break;let o=P(e)!==0;this.currentMetadataKeys=new Map,o?this.readContiguousBoxes(e.slice(r,i.contentSize)):this.readContiguousBoxes(e.slice(r+4,i.contentSize-4)),this.currentMetadataKeys=null}break;case"keys":{if(!this.currentMetadataKeys)break;e.skip(4);let s=P(e);for(let o=0;o<s;o++){let c=P(e);if(c<8)throw new Error("Invalid keys box: key size must be at least 8.");e.skip(4);let l=He.decode(Y(e,c-8));this.currentMetadataKeys.set(o+1,l)}}break;case"ilst":{if(!this.currentMetadataKeys)break;let s=this.iterateContiguousBoxes(e.slice(r,i.contentSize));for(let{boxInfo:o,slice:c}of s){let l=o.name,u=(l.charCodeAt(0)<<24)+(l.charCodeAt(1)<<16)+(l.charCodeAt(2)<<8)+l.charCodeAt(3);this.currentMetadataKeys.has(u)&&(l=this.currentMetadataKeys.get(u));let h=null;if(l==="----"){let d=null,f=c.slice(c.filePos,o.contentSize),p=this.iterateContiguousBoxes(f);for(let{boxInfo:m,slice:g}of p)if(m.name==="name"&&d===null){if(m.contentSize<4)throw new Error("Invalid 'name' box: too small.");g.skip(4),d=He.decode(Y(g,m.contentSize-4))}else m.name==="data"&&h===null&&(g.filePos-=m.headerSize,h=ha(g));if(d===null)continue;l=d}else h=ha(c);switch(this.metadataTags.raw??={},this.metadataTags.raw[l]??=h,l){case"©nam":case"titl":case"com.apple.quicktime.title":case"title":typeof h=="string"&&(this.metadataTags.title??=h);break;case"©des":case"desc":case"dscp":case"com.apple.quicktime.description":case"description":typeof h=="string"&&(this.metadataTags.description??=h);break;case"©ART":case"com.apple.quicktime.artist":case"artist":typeof h=="string"&&(this.metadataTags.artist??=h);break;case"©alb":case"albm":case"com.apple.quicktime.album":case"album":typeof h=="string"&&(this.metadataTags.album??=h);break;case"aART":case"album_artist":typeof h=="string"&&(this.metadataTags.albumArtist??=h);break;case"©cmt":case"com.apple.quicktime.comment":case"comment":typeof h=="string"&&(this.metadataTags.comment??=h);break;case"©gen":case"gnre":case"com.apple.quicktime.genre":case"genre":typeof h=="string"&&(this.metadataTags.genre??=h);break;case"©lyr":case"lyrics":typeof h=="string"&&(this.metadataTags.lyrics??=h);break;case"©day":case"rldt":case"com.apple.quicktime.creationdate":case"date":if(typeof h=="string"){let d=On(h);d&&(this.metadataTags.date??=d)}break;case"tmpo":if(h instanceof Uint8Array&&h.length>=2){let d=$(h).getInt16(0,!1);d>0&&(this.metadataTags.beatsPerMinute??=d)}break;case"covr":case"com.apple.quicktime.artwork":h instanceof Lt?(this.metadataTags.images??=[],this.metadataTags.images.push({data:h.data,kind:"coverFront",mimeType:h.mimeType})):h instanceof Uint8Array&&(this.metadataTags.images??=[],this.metadataTags.images.push({data:h,kind:"coverFront",mimeType:"image/*"}));break;case"track":if(typeof h=="string"){let d=h.split("/"),f=Number.parseInt(d[0],10),p=d[1]&&Number.parseInt(d[1],10);Number.isInteger(f)&&f>0&&(this.metadataTags.trackNumber??=f),p&&Number.isInteger(p)&&p>0&&(this.metadataTags.tracksTotal??=p)}break;case"trkn":if(h instanceof Uint8Array&&h.length>=6){let d=$(h),f=d.getUint16(2,!1),p=d.getUint16(4,!1);f>0&&(this.metadataTags.trackNumber??=f),p>0&&(this.metadataTags.tracksTotal??=p)}break;case"disc":case"disk":if(h instanceof Uint8Array&&h.length>=6){let d=$(h),f=d.getUint16(2,!1),p=d.getUint16(4,!1);f>0&&(this.metadataTags.discNumber??=f),p>0&&(this.metadataTags.discsTotal??=p)}break}}}break}return e.filePos=a,!0}},Cr=class{constructor(e){this.internalTrack=e,this.packetToSampleIndex=new WeakMap,this.packetToFragmentLocation=new WeakMap,this.nextEac3Frames=new WeakMap,this.inFileSampleCount=null}getNumber(){let e=this.internalTrack.demuxer,t=this.internalTrack.trackBacking.getType(),i=0;for(let r of e.tracks)if(r.trackBacking.getType()===t&&i++,r===this.internalTrack)break;return i}getCodec(){throw new Error("Not implemented on base class.")}getInternalCodecId(){return this.internalTrack.internalCodecId}getName(){return this.internalTrack.name}getLanguageCode(){return this.internalTrack.languageCode}getTimeResolution(){return this.internalTrack.timescale}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getDisposition(){return this.internalTrack.disposition}getPairingMask(){return 1n}getBitrate(){return this.internalTrack.maxBitrate}getAverageBitrate(){return this.internalTrack.avgBitrate}async getDurationFromMetadata(){let e=this.internalTrack;return e.durationInMediaTimescale<=0||e.demuxer.isFragmented&&e.demuxer.getSampleTableForTrack(e).sampleCount>0?null:(M(e.trackBacking),((await e.trackBacking.getFirstPacket({metadataOnly:!0}))?.timestamp??0)+e.durationInMediaTimescale/e.timescale)}async getLiveRefreshInterval(){return null}async getFirstPacket(e){let t=await this.fetchPacketForSampleIndex(0,e);return t||!this.internalTrack.demuxer.isFragmented?t:this.fetchFirstFragmentedPacket(!1,e)}mapTimestampIntoTimescale(e){return mr(e*this.internalTrack.timescale)+this.internalTrack.timestampOffset}async getPacket(e,t){let i=this.mapTimestampIntoTimescale(e),r=await this.fetchPacketForTimestamp(i,t,fa);if(!this.internalTrack.demuxer.isFragmented)return r;let a=this.internalTrack.demuxer.reader.fileSize!==null,s=()=>this.performFragmentedLookup(null,c=>{let l=c.trackData.get(this.internalTrack.id);if(!l)return{sampleIndex:-1,correctSampleFound:!1};let u=re(l.presentationTimestamps,i,f=>f.presentationTimestamp);for(;u!==-1;){let f=l.samples[l.presentationTimestamps[u].sampleIndex];if(this.isFragmentSampleInFile(f))break;u--}let h=u!==-1?l.presentationTimestamps[u].sampleIndex:-1,d=u!==-1&&i<l.endTimestamp;return{sampleIndex:h,correctSampleFound:d}},i,i,t),o=await s();return!o&&!a&&this.internalTrack.demuxer.reader.fileSize!==null&&(o=await s()),!r||!o?r??o:r.timestamp>o.timestamp?r:o}async getNextPacket(e,t){let i=this.nextEac3Frames.get(e);if(i)return i;let r=this.packetToSampleIndex.get(e);if(r!==void 0){let s=await this.fetchPacketForSampleIndex(r+1,t);return s||!this.internalTrack.demuxer.isFragmented?s:this.fetchFirstFragmentedPacket(!1,t)}let a=this.packetToFragmentLocation.get(e);if(a===void 0)throw new Error("Packet was not created from this track.");return this.performFragmentedLookup(a.fragment,s=>{if(s===a.fragment){let o=s.trackData.get(this.internalTrack.id);if(a.sampleIndex+1<o.samples.length)return{sampleIndex:a.sampleIndex+1,correctSampleFound:!0}}else if(s.trackData.get(this.internalTrack.id))return{sampleIndex:0,correctSampleFound:!0};return{sampleIndex:-1,correctSampleFound:!1}},-1/0,1/0,t)}async getKeyPacket(e,t){let i=this.mapTimestampIntoTimescale(e),r=await this.fetchPacketForTimestamp(i,t,yh);if(!this.internalTrack.demuxer.isFragmented)return r;let a=this.internalTrack.demuxer.reader.fileSize!==null,s=()=>this.performFragmentedLookup(null,c=>{let l=c.trackData.get(this.internalTrack.id);if(!l)return{sampleIndex:-1,correctSampleFound:!1};let u=pr(l.presentationTimestamps,f=>{let p=l.samples[f.sampleIndex];return p.isKeyFrame&&f.presentationTimestamp<=i&&this.isFragmentSampleInFile(p)}),h=u!==-1?l.presentationTimestamps[u].sampleIndex:-1,d=u!==-1&&i<l.endTimestamp;return{sampleIndex:h,correctSampleFound:d}},i,i,t,!0),o=await s();return!o&&!a&&this.internalTrack.demuxer.reader.fileSize!==null&&(o=await s()),!r||!o?r??o:r.timestamp>o.timestamp?r:o}async getNextKeyPacket(e,t){let i=this.nextEac3Frames.get(e);if(i)return i;let r=this.packetToSampleIndex.get(e);if(r!==void 0){let s=this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),o=bh(s,r),c=await this.fetchPacketForSampleIndex(o,t);return c||!this.internalTrack.demuxer.isFragmented?c:this.fetchFirstFragmentedPacket(!0,t)}let a=this.packetToFragmentLocation.get(e);if(a===void 0)throw new Error("Packet was not created from this track.");return this.performFragmentedLookup(a.fragment,s=>{if(s===a.fragment){let o=s.trackData.get(this.internalTrack.id);for(let c=a.sampleIndex+1;c<o.samples.length;c++)if(o.samples[c].isKeyFrame)return{sampleIndex:c,correctSampleFound:!0}}else{let o=s.trackData.get(this.internalTrack.id);if(o&&o.firstKeyFrameTimestamp!==null){let c=o.samples.findIndex(l=>l.isKeyFrame);return M(c!==-1),{sampleIndex:c,correctSampleFound:!0}}}return{sampleIndex:-1,correctSampleFound:!1}},-1/0,1/0,t)}fetchFirstFragmentedPacket(e,t){return this.performFragmentedLookup(null,i=>{let a=i.trackData.get(this.internalTrack.id)?.samples.findIndex(s=>!e||s.isKeyFrame)??-1;return{sampleIndex:a,correctSampleFound:a!==-1}},-1/0,1/0,t)}async fetchPacketForTimestamp(e,t,i){let r=this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),a=i(r,e,r.sampleCount),s=await this.fetchPacketForSampleIndex(a,t,e),o=this.internalTrack.demuxer.reader.fileSize;return s||a===-1||o===null?s:(this.inFileSampleCount??=xh(r,o),this.fetchPacketForSampleIndex(i(r,e,this.inFileSampleCount),t,e))}async fetchPacketForSampleIndex(e,t,i=-1/0){if(e===-1)return null;let r=this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),a=zc(r,e);if(!a)return null;let s=this.internalTrack.demuxer.reader.fileSize;if(s!==null&&a.sampleOffset+a.sampleSize>s)return null;let o;if(t.metadataOnly&&this.internalTrack.info?.codec!=="eac3")o=wt;else{let h=this.internalTrack.demuxer.reader.requestSlice(a.sampleOffset,a.sampleSize);if(N(h)&&(h=await h),!h)return null;if(o=Y(h,a.sampleSize),this.internalTrack.encryptionInfo){let d=null;if(this.internalTrack.encryptionAuxInfo){let f=await Wc(this.internalTrack.demuxer.reader,this.internalTrack.encryptionInfo,this.internalTrack.encryptionAuxInfo);e<f.length&&(d=f[e])}d??=Nc(this.internalTrack.encryptionInfo),d&&(o=await Lc(this.internalTrack,d,o,null))}}let c=(a.presentationTimestamp-this.internalTrack.timestampOffset)/this.internalTrack.timescale,l=a.duration/this.internalTrack.timescale,u=new Pe(o,a.isKeyFrame?"key":"delta",c,l,e,a.sampleSize);return this.internalTrack.info?.codec==="eac3"?this.splitEac3Sample(u,t,i,this.packetToSampleIndex,e):(this.packetToSampleIndex.set(u,e),u)}async fetchPacketInFragment(e,t,i,r){if(t===-1)return null;let s=e.trackData.get(this.internalTrack.id).samples[t];if(M(s),!this.isFragmentSampleInFile(s))return null;let o;if(i.metadataOnly&&this.internalTrack.info?.codec!=="eac3")o=wt;else{let h=this.internalTrack.demuxer.reader.requestSlice(s.byteOffset,s.byteSize);if(N(h)&&(h=await h),!h)return null;if(o=Y(h,s.byteSize),this.internalTrack.encryptionInfo){let d=s.encryption??Nc(this.internalTrack.encryptionInfo);d&&(o=await Lc(this.internalTrack,d,o,e))}}let c=(s.presentationTimestamp-this.internalTrack.timestampOffset)/this.internalTrack.timescale,l=s.duration/this.internalTrack.timescale,u=new Pe(o,s.isKeyFrame?"key":"delta",c,l,e.moofOffset+t,s.byteSize);return this.internalTrack.info?.codec==="eac3"?this.splitEac3Sample(u,i,r,this.packetToFragmentLocation,{fragment:e,sampleIndex:t}):(this.packetToFragmentLocation.set(u,{fragment:e,sampleIndex:t}),u)}isFragmentSampleInFile(e){let t=this.internalTrack.demuxer.reader.fileSize;return t===null||e.byteOffset+e.byteSize<=t}async performFragmentedLookup(e,t,i,r,a,s=!1){let{demuxer:o,fragmentLookupTable:c,fragmentPositionCache:l}=this.internalTrack,u=null,h=-1;if(e){let{sampleIndex:m,correctSampleFound:g}=t(e);if(g)return this.fetchPacketInFragment(e,m,a,i);m!==-1&&(u=e,h=m)}let d=re(c,i,m=>m.timestamp),f=re(l,i,m=>m.startTimestamp),p=1/0;for(;;){for(;d!==-1&&c[d].moofOffset>=p;)d--;for(;f!==-1&&(l[f].moofOffset>=p||s&&!l[f].hasKeyFrame);)f--;let m=Math.max(c[d]?.moofOffset??0,l[f]?.moofOffset??0)||null,g,y=null;e?m===null||e.moofOffset>=m?(g=e.moofOffset+e.moofSize,y=e):g=m:g=m??0;let x=y?y.moofOffset:g;for(;g<p;){if(y){let T=y.trackData.get(this.internalTrack.id);if(T&&T.startTimestamp>r)break;y=null}let b=o.fragmentSummaries.get(g);if(b&&!b.trackIds.has(this.internalTrack.id)){g+=b.moofSize;continue}let v=o.reader.requestSliceRange(g,on,zn);if(N(v)&&(v=await v),!v)break;let _=g,A=At(v);if(!A)break;if(A.name==="moof"){if(y=await o.readFragment(_),!y)break;let{sampleIndex:T,correctSampleFound:w}=t(y);if(w)return this.fetchPacketInFragment(y,T,a,i);T!==-1&&(u=y,h=T)}g=_+A.totalSize}if(m===null||u&&u.moofOffset>=m)break;p=x,e=null}return u?this.fetchPacketInFragment(u,h,a,i):null}splitEac3Sample(e,t,i,r,a){let s=this.internalTrack.info;M(s?.type==="audio");let o=ga(e.data)??[{offset:0,size:e.data.byteLength,blockCount:6}],c=(i-this.internalTrack.timestampOffset)/this.internalTrack.timescale,l=null,u=null,h=0;for(let d=0;d<o.length;d++){let f=o[d],p=e.timestamp+256*h/s.sampleRate,m=o.length===1?e.duration:256*f.blockCount/s.sampleRate,g=new Pe(t.metadataOnly?wt:e.data.subarray(f.offset,f.offset+f.size),"key",p,m,8*e.sequenceNumber+d,f.size);r.set(g,a),u&&this.nextEac3Frames.set(u,g),(d===0||p<=c)&&(l=g),u=g,h+=f.blockCount}return M(l),l}},Rr=class extends Cr{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return"video"}getCodec(){return this.internalTrack.info.codec}getCodedWidth(){return this.internalTrack.info.width}getCodedHeight(){return this.internalTrack.info.height}getSquarePixelWidth(){return this.internalTrack.info.squarePixelWidth}getSquarePixelHeight(){return this.internalTrack.info.squarePixelHeight}getTransformationMatrix(){return[...this.internalTrack.matrix]}async getColorSpace(){let e=await this.getDecoderConfig();return e?{primaries:e.colorSpace?.primaries,transfer:e.colorSpace?.transfer,matrix:e.colorSpace?.matrix,fullRange:e.colorSpace?.fullRange}:this.internalTrack.info.colorSpace}async canBeTransparent(){return this.internalTrack.info.codec==="prores"&&(this.internalTrack.info.proresFormat==="ap4h"||this.internalTrack.info.proresFormat==="ap4x")}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{if(this.internalTrack.info.codec==="avc"&&!this.internalTrack.info.codecDescription){let t=await this.getFirstPacket({});this.internalTrack.info.avcCodecInfo=t&&Pr(t.data)}else if(this.internalTrack.info.codec==="hevc"&&!this.internalTrack.info.codecDescription){let t=await this.getFirstPacket({});this.internalTrack.info.hevcCodecInfo=t&&Dr(t.data)}else if(this.internalTrack.info.codec==="vp9"&&(!this.internalTrack.info.vp9CodecInfo||!Xc(this.internalTrack.info.vp9CodecInfo))){let t=await this.getFirstPacket({}),i=t&&Br(t.data);i&&(this.internalTrack.info.vp9CodecInfo={...this.internalTrack.info.vp9CodecInfo??i,videoFullRangeFlag:i.videoFullRangeFlag,colourPrimaries:i.colourPrimaries,transferCharacteristics:i.transferCharacteristics,matrixCoefficients:i.matrixCoefficients})}else if(this.internalTrack.info.codec==="av1"&&(!this.internalTrack.info.av1CodecInfo||!Ur(this.internalTrack.info.av1CodecInfo))){let t=await this.getFirstPacket({}),i=t&&Xn(t.data);i&&(this.internalTrack.info.av1CodecInfo=i)}else if(this.internalTrack.info.codec==="prores"&&!this.internalTrack.info.proresCodecInfo){let t=await this.getFirstPacket({});this.internalTrack.info.proresCodecInfo=t&&Or(t.data)}if(!Dn(this.internalTrack.info.colorSpace)){let t=Vr(this.internalTrack.info);this.internalTrack.info.colorSpace.primaries??=t.primaries,this.internalTrack.info.colorSpace.transfer??=t.transfer,this.internalTrack.info.colorSpace.matrix??=t.matrix,this.internalTrack.info.colorSpace.fullRange??=t.fullRange}let e={codec:zr(this.internalTrack.info),codedWidth:this.internalTrack.info.width,codedHeight:this.internalTrack.info.height,description:this.internalTrack.info.codecDescription??void 0,colorSpace:this.internalTrack.info.colorSpace};return(this.internalTrack.info.width!==this.internalTrack.info.squarePixelWidth||this.internalTrack.info.height!==this.internalTrack.info.squarePixelHeight)&&(e.displayAspectWidth=this.internalTrack.info.squarePixelWidth,e.displayAspectHeight=this.internalTrack.info.squarePixelHeight),e})():null}},Ir=class extends Cr{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return"audio"}getCodec(){return this.internalTrack.info.codec}getNumberOfChannels(){return this.internalTrack.info.numberOfChannels}getSampleRate(){return this.internalTrack.info.sampleRate}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{if(this.internalTrack.info.codec==="dts"&&!this.internalTrack.info.dtsFormat){let e=await this.getFirstPacket({});this.internalTrack.info.dtsFormat=e&&Lr(e.data)}return{codec:Mi(this.internalTrack.info),numberOfChannels:this.internalTrack.info.numberOfChannels,sampleRate:this.internalTrack.info.sampleRate,description:this.internalTrack.info.codecDescription??void 0}})():null}},fa=(n,e,t)=>{if(n.sortedCompositionTimeOffsets)return Vc(n,e,!1,t);{let i=re(n.sampleTimingEntries,e,s=>s.startDecodeTimestamp);if(i===-1)return-1;let r=n.sampleTimingEntries[i],a=r.delta===0?r.startIndex+r.count-1:r.startIndex+Math.min(Math.floor((e-r.startDecodeTimestamp)/r.delta),r.count-1);return Math.min(a,t-1)}},yh=(n,e,t)=>{if(!n.keySampleIndices)return fa(n,e,t);if(n.sortedCompositionTimeOffsets)return Vc(n,e,!0,t);{let i=fa(n,e,t),r=re(n.keySampleIndices,i,a=>a);return n.keySampleIndices[r]??-1}},xh=(n,e)=>{let t=0,i=n.sampleCount;for(;t<i;){let r=Math.floor((t+i)/2),a=zc(n,r);M(a),a.sampleOffset+a.sampleSize<=e?t=r+1:i=r}return t},zc=(n,e)=>{if(e>=n.sampleCount)return null;let t=re(n.sampleTimingEntries,e,g=>g.startIndex),i=n.sampleTimingEntries[t],a=i.startDecodeTimestamp+(e-i.startIndex)*i.delta,s=re(n.sampleCompositionTimeOffsets,e,g=>g.startIndex),o=n.sampleCompositionTimeOffsets[s];o&&e-o.startIndex<o.count&&(a+=o.offset);let c=n.sampleSizes[Math.min(e,n.sampleSizes.length-1)],l=re(n.sampleToChunk,e,g=>g.startSampleIndex),u=n.sampleToChunk[l],h=u.startChunkIndex+Math.floor((e-u.startSampleIndex)/u.samplesPerChunk),d=n.chunkOffsets[h],f=u.startSampleIndex+(h-u.startChunkIndex)*u.samplesPerChunk,p=d;n.sampleSizes.length===1?p+=c*(e-f):p+=n.cumulativeSampleSizes[e]-n.cumulativeSampleSizes[f];let m=i.delta;if(n.sortedCompositionTimeOffsets){let g=_h(n,e,a);g!==null&&(m=g-a)}return{presentationTimestamp:a,duration:m,sampleOffset:p,sampleSize:c,chunkOffset:d,isKeyFrame:n.keySampleIndices?na(n.keySampleIndices,e,g=>g)!==-1:!0}},Vc=(n,e,t,i)=>{let r=n.sortedCompositionTimeOffsets,a=-1,s=-1/0,o=re(r,e,c=>c.startTimestamp);for(let c=o;c>=0;c--){let l=r[c];if(l.maxLastTimestamp<s)break;let u=Math.min(l.lastTimestamp<=e?l.startIndex+l.count-1:Hc(n,l,(d,f)=>f>e)-1,i-1);if(t){let d=re(n.keySampleIndices,u,f=>f);u=n.keySampleIndices[d]??-1}if(u<l.startIndex)continue;let h=pa(n,u)+l.offset;(h>s||h===s&&u>a)&&(a=u,s=h)}return a},_h=(n,e,t)=>{let i=n.sortedCompositionTimeOffsets,r=re(i,t,s=>s.startTimestamp),a=i[r+1]?.startTimestamp??null;for(let s=r;s>=0;s--){let o=i[s];if(o.maxLastTimestamp<t)break;let c=Hc(n,o,(u,h)=>h>t||h===t&&u>e);if(c===o.startIndex+o.count)continue;let l=pa(n,c)+o.offset;(a===null||l<a)&&(a=l)}return a},Hc=(n,e,t)=>{let i=e.startIndex,r=e.startIndex+e.count;for(;i<r;){let a=Math.floor((i+r)/2);t(a,pa(n,a)+e.offset)?r=a:i=a+1}return i},pa=(n,e)=>{let t=re(n.sampleTimingEntries,e,r=>r.startIndex),i=n.sampleTimingEntries[t];return i.startDecodeTimestamp+(e-i.startIndex)*i.delta},bh=(n,e)=>{if(!n.keySampleIndices)return e+1;let t=re(n.keySampleIndices,e,i=>i);return n.keySampleIndices[t+1]??-1},Mr=(n,e)=>{n.startTimestamp+=e,n.endTimestamp+=e,n.endDecodeTimestamp+=e;for(let t of n.samples)t.presentationTimestamp+=e;for(let t of n.presentationTimestamps)t.presentationTimestamp+=e},Fc=n=>[zt(n),zt(n),Ar(n),zt(n),zt(n),Ar(n),zt(n),zt(n),Ar(n)],Bc=(n,e)=>{let t=n.info;if(t.type!=="video")return;let{num:i,den:r}=e;!(i>0&&r>0)||i===r||(i>r?(t.squarePixelWidth=Math.round(t.width*i/r),t.squarePixelHeight=t.height):(t.squarePixelWidth=t.width,t.squarePixelHeight=Math.round(t.height*r/i)))},Uc=(n,e)=>{for(;n.length>0&&me(n).startIndex>=e;)n.pop();let t=me(n);t&&(t.count=Math.min(t.count,e-t.startIndex))},Oc=(n,e)=>e?e.encryptionAuxInfo??={defaultSampleInfoSize:0,sampleSizes:null,sampleCount:0,offset:null,resolved:null}:n.encryptionAuxInfo??={defaultSampleInfoSize:0,sampleSizes:null,sampleCount:0,offset:null,resolved:null},Wc=async(n,e,t)=>{if(t.resolved)return t.resolved;if(t.offset===null||t.sampleCount===0)throw new Error("Incomplete saiz/saio info; cannot resolve encryption data.");let i=0;if(t.defaultSampleInfoSize>0)i=t.defaultSampleInfoSize*t.sampleCount;else{M(t.sampleSizes);for(let o=0;o<t.sampleCount;o++)i+=t.sampleSizes[o]}let r=n.requestSlice(t.offset,i);if(N(r)&&(r=await r),!r)throw new Error("Failed to read auxiliary encryption info.");let a=e.defaultPerSampleIvSize;if(a===null)throw new Error("Invalid file: encrypted track is missing its tenc box.");let s=[];for(let o=0;o<t.sampleCount;o++){let c=t.defaultSampleInfoSize>0?t.defaultSampleInfoSize:t.sampleSizes[o],l=new Uint8Array(16);if(a>0)l.set(Y(r,a),0);else if(e.defaultConstantIv)l.set(e.defaultConstantIv,0);else throw new Error("Invalid file: encrypted sample has no IV.");let u=null;if(c>a){let h=fe(r);u=[];for(let d=0;d<h;d++){let f=fe(r),p=P(r);u.push({clearLen:f,protectedLen:p})}}s.push({iv:l,subsamples:u})}return t.resolved=s,s},Nc=n=>n.defaultConstantIv?{iv:n.defaultConstantIv,subsamples:null}:null,Lc=async(n,e,t,i)=>{M(n.encryptionInfo);let r=n.encryptionInfo;if(r.defaultKid===null)throw new Error("Invalid file: encrypted track is missing its tenc box.");let a=r.defaultKid,s,o=n.demuxer.decryptionKeyCache.get(a);if(o)s=await o;else{if(!n.demuxer.input._formatOptions.isobmff?.resolveKeyId)throw new Error("Encrypted media samples encountered. To decrypt them, please provide a callback for InputOptions.formatOptions.isobmff.resolveKeyId.");let c=(async()=>{let l=n.demuxer.psshBoxes;if(i){l=[...l,...i.psshBoxes].filter(h=>h.keyIds===null||h.keyIds.includes(a));for(let h=0;h<l.length-1;h++)for(let d=h+1;d<l.length;d++)Rc(l[h],l[d])&&(l.splice(d,1),d--)}let u=await n.demuxer.input._formatOptions.isobmff.resolveKeyId({keyId:a,psshBoxes:l});if(!(typeof u=="string"&&u.length===32&&cc.test(u)||u instanceof Uint8Array&&u.byteLength===16))throw new TypeError("resolveKeyId must return a 32-character hex string or a 16-byte Uint8Array containing the decryption key.");return u instanceof Uint8Array?u:lc(u)})();n.demuxer.decryptionKeyCache.set(a,c),s=await c}return r.scheme==="cenc"||r.scheme==="cens"?vh(s,r,e,t):Sh(s,r,e,t)},vh=async(n,e,t,i)=>{let r=new Uint8Array(16);r.set(t.iv,0);let a=await crypto.subtle.importKey("raw",n,{name:"AES-CTR"},!1,["decrypt"]),s=async p=>{let m=await crypto.subtle.decrypt({name:"AES-CTR",counter:r,length:64},a,p);return new Uint8Array(m)};if(!t.subsamples)return s(i);M(e.defaultCryptByteBlock!==null&&e.defaultSkipByteBlock!==null);let o=Gc(t.subsamples,e.defaultCryptByteBlock,e.defaultSkipByteBlock,i.length),c=0;for(let p of o)for(let m of p.perSubsample)c+=m.length;let l=new Uint8Array(c),u=0;for(let p of o)for(let m of p.perSubsample)l.set(i.subarray(m.offset,m.offset+m.length),u),u+=m.length;let h=await s(l),d=new Uint8Array(i),f=0;for(let p of o)for(let m of p.perSubsample)d.set(h.subarray(f,f+m.length),m.offset),f+=m.length;return d},Sh=(n,e,t,i)=>{let r=new Tr;r.init({key:n,iv:t.iv});let a=e.defaultCryptByteBlock,s=e.defaultSkipByteBlock;if(M(a!==null&&s!==null),!t.subsamples){let u=new Uint8Array(i),h=Math.floor(i.length/16);for(let d=0;d<h;d++){let f=d*16;r.in.set(i.subarray(f,f+16)),r.decrypt(),u.set(r.out,f)}return u}if(a===0&&s===0)throw new Error("cbcs with subsamples requires pattern encryption.");let o=new Uint8Array(i),c=Gc(t.subsamples,a,s,i.length),l=new DataView(t.iv.buffer,t.iv.byteOffset,16);for(let u of c){r.iv[0]=l.getUint32(0,!1),r.iv[1]=l.getUint32(4,!1),r.iv[2]=l.getUint32(8,!1),r.iv[3]=l.getUint32(12,!1);for(let h of u.perSubsample){let d=h.length/16;for(let f=0;f<d;f++){let p=h.offset+f*16;r.in.set(i.subarray(p,p+16)),r.decrypt(),o.set(r.out,p)}}}return o},Gc=(n,e,t,i)=>{let r=[],a=e!==0||t!==0,s=0;for(let o of n){if(s+o.clearLen+o.protectedLen>i)throw new Error("Invalid encryption info: subsamples exceed the sample size.");s+=o.clearLen;let c=[];if(!a)o.protectedLen>0&&c.push({offset:s,length:o.protectedLen}),s+=o.protectedLen;else{let l=o.protectedLen,u=s;for(;l>0&&!(l<16*e);){let h=16*e;c.push({offset:u,length:h}),u+=h,l-=h;let d=Math.min(16*t,l);u+=d,l-=d}s+=o.protectedLen}r.push({perSubsample:c})}return r};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var C;(function(n){n[n.EBML=440786851]="EBML",n[n.EBMLVersion=17030]="EBMLVersion",n[n.EBMLReadVersion=17143]="EBMLReadVersion",n[n.EBMLMaxIDLength=17138]="EBMLMaxIDLength",n[n.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",n[n.DocType=17026]="DocType",n[n.DocTypeVersion=17031]="DocTypeVersion",n[n.DocTypeReadVersion=17029]="DocTypeReadVersion",n[n.Void=236]="Void",n[n.Segment=408125543]="Segment",n[n.SeekHead=290298740]="SeekHead",n[n.Seek=19899]="Seek",n[n.SeekID=21419]="SeekID",n[n.SeekPosition=21420]="SeekPosition",n[n.Duration=17545]="Duration",n[n.Info=357149030]="Info",n[n.TimestampScale=2807729]="TimestampScale",n[n.DateUTC=17505]="DateUTC",n[n.Title=31657]="Title",n[n.MuxingApp=19840]="MuxingApp",n[n.WritingApp=22337]="WritingApp",n[n.Tracks=374648427]="Tracks",n[n.TrackEntry=174]="TrackEntry",n[n.TrackNumber=215]="TrackNumber",n[n.TrackUID=29637]="TrackUID",n[n.TrackType=131]="TrackType",n[n.FlagEnabled=185]="FlagEnabled",n[n.FlagDefault=136]="FlagDefault",n[n.FlagForced=21930]="FlagForced",n[n.FlagOriginal=21934]="FlagOriginal",n[n.FlagHearingImpaired=21931]="FlagHearingImpaired",n[n.FlagVisualImpaired=21932]="FlagVisualImpaired",n[n.FlagCommentary=21935]="FlagCommentary",n[n.FlagLacing=156]="FlagLacing",n[n.MaxBlockAdditionID=21998]="MaxBlockAdditionID",n[n.Name=21358]="Name",n[n.Language=2274716]="Language",n[n.LanguageBCP47=2274717]="LanguageBCP47",n[n.CodecID=134]="CodecID",n[n.CodecPrivate=25506]="CodecPrivate",n[n.CodecDelay=22186]="CodecDelay",n[n.SeekPreRoll=22203]="SeekPreRoll",n[n.DefaultDuration=2352003]="DefaultDuration",n[n.Video=224]="Video",n[n.PixelWidth=176]="PixelWidth",n[n.PixelHeight=186]="PixelHeight",n[n.DisplayWidth=21680]="DisplayWidth",n[n.DisplayHeight=21690]="DisplayHeight",n[n.DisplayUnit=21682]="DisplayUnit",n[n.StereoMode=21432]="StereoMode",n[n.AlphaMode=21440]="AlphaMode",n[n.Audio=225]="Audio",n[n.SamplingFrequency=181]="SamplingFrequency",n[n.OutputSamplingFrequency=30901]="OutputSamplingFrequency",n[n.Channels=159]="Channels",n[n.BitDepth=25188]="BitDepth",n[n.SimpleBlock=163]="SimpleBlock",n[n.BlockGroup=160]="BlockGroup",n[n.Block=161]="Block",n[n.BlockAdditions=30113]="BlockAdditions",n[n.BlockMore=166]="BlockMore",n[n.BlockAdditional=165]="BlockAdditional",n[n.BlockAddID=238]="BlockAddID",n[n.BlockDuration=155]="BlockDuration",n[n.ReferenceBlock=251]="ReferenceBlock",n[n.Cluster=524531317]="Cluster",n[n.Timestamp=231]="Timestamp",n[n.Cues=475249515]="Cues",n[n.CuePoint=187]="CuePoint",n[n.CueTime=179]="CueTime",n[n.CueTrackPositions=183]="CueTrackPositions",n[n.CueTrack=247]="CueTrack",n[n.CueClusterPosition=241]="CueClusterPosition",n[n.CueRelativePosition=240]="CueRelativePosition",n[n.Colour=21936]="Colour",n[n.MatrixCoefficients=21937]="MatrixCoefficients",n[n.TransferCharacteristics=21946]="TransferCharacteristics",n[n.Primaries=21947]="Primaries",n[n.Range=21945]="Range",n[n.Projection=30320]="Projection",n[n.ProjectionType=30321]="ProjectionType",n[n.ProjectionPoseYaw=30323]="ProjectionPoseYaw",n[n.ProjectionPosePitch=30324]="ProjectionPosePitch",n[n.ProjectionPoseRoll=30325]="ProjectionPoseRoll",n[n.Attachments=423732329]="Attachments",n[n.AttachedFile=24999]="AttachedFile",n[n.FileDescription=18046]="FileDescription",n[n.FileName=18030]="FileName",n[n.FileMediaType=18016]="FileMediaType",n[n.FileData=18012]="FileData",n[n.FileUID=18094]="FileUID",n[n.Chapters=272869232]="Chapters",n[n.Tags=307544935]="Tags",n[n.Tag=29555]="Tag",n[n.Targets=25536]="Targets",n[n.TargetTypeValue=26826]="TargetTypeValue",n[n.TargetType=25546]="TargetType",n[n.TagTrackUID=25541]="TagTrackUID",n[n.TagEditionUID=25545]="TagEditionUID",n[n.TagChapterUID=25540]="TagChapterUID",n[n.TagAttachmentUID=25542]="TagAttachmentUID",n[n.SimpleTag=26568]="SimpleTag",n[n.TagName=17827]="TagName",n[n.TagLanguage=17530]="TagLanguage",n[n.TagString=17543]="TagString",n[n.TagBinary=17541]="TagBinary",n[n.ContentEncodings=28032]="ContentEncodings",n[n.ContentEncoding=25152]="ContentEncoding",n[n.ContentEncodingOrder=20529]="ContentEncodingOrder",n[n.ContentEncodingScope=20530]="ContentEncodingScope",n[n.ContentCompression=20532]="ContentCompression",n[n.ContentCompAlgo=16980]="ContentCompAlgo",n[n.ContentCompSettings=16981]="ContentCompSettings",n[n.ContentEncryption=20533]="ContentEncryption"})(C||(C={}));var xa=[C.EBML,C.Segment],Kn=[C.SeekHead,C.Info,C.Cluster,C.Tracks,C.Cues,C.Attachments,C.Chapters,C.Tags],Ei=[...xa,...Kn];var jc=Date.UTC(2001,0,1),Qc=8,Ve=2,it=2*Qc,_a=n=>{if(n.remainingLength<1)return null;let e=V(n);if(n.skip(-1),e===0)return null;let t=1,i=128;for(;(e&i)===0;)t++,i>>=1;return n.remainingLength<t?null:t},$n=n=>{if(n.remainingLength<1)return null;let e=V(n);if(e===0)return null;let t=1,i=128;for(;(e&i)===0;)t++,i>>=1;if(n.remainingLength<t-1)return null;let r=e&i-1;for(let a=1;a<t;a++)r*=256,r+=V(n);return r},X=(n,e)=>{if(e>8)throw new Error("Bad unsigned int size "+e);let t=0;for(let i=0;i<e;i++)t*=256,t+=V(n);return t},ba=(n,e)=>{if(e>8)throw new Error("Bad unsigned int size "+e);let t=0n;for(let i=0;i<e;i++)t<<=8n,t+=BigInt(V(n));return t};var el=(n,e)=>e===0?0n:BigInt.asIntN(8*e,ba(n,e)),tl=n=>{let e=_a(n);return e===null||n.remainingLength<e?null:X(n,e)},va=n=>{let e=n.filePos,t=$n(n);if(t===null)return null;let i=n.filePos-e;if(t!==2**(7*i)-1)return t},Je=n=>{M(n.remainingLength>=Ve);let e=tl(n);if(e===null)return null;let t=va(n);return t===null?null:{id:e,size:t}},Ht=(n,e)=>{let t=Y(n,e),i="";for(let r=0;r<e&&t[r]!==0;r++)i+=String.fromCharCode(t[r]);return i},cn=(n,e)=>{let t=Y(n,e),i=0;for(;i<e&&t[i]!==0;)i+=1;return He.decode(t.subarray(0,i))},ln=(n,e)=>{if(e===0)return 0;if(e!==4&&e!==8)throw new Error("Bad float size "+e);return e===4?nl(n):kr(n)},Hr=async(n,e,t,i)=>{let r=new Set(t),a=e;for(;i===null||a<i;){let s=n.requestSliceRange(a,Ve,it);if(N(s)&&(s=await s),!s)break;let o=Je(s);if(!o)break;if(r.has(o.id))return{pos:a,found:!0};pt(o.size),a=s.filePos+o.size}return{pos:i!==null&&i>a?i:a,found:!1}},Sa=async(n,e,t,i)=>{let a=new Set(t),s=e;for(;s<i;){let o=n.requestSliceRange(s,0,Math.min(65536,i-s));if(N(o)&&(o=await o),!o||o.length===0)break;let c=Math.max(o.length-Qc,1);for(let l=0;l<c;l++){o.filePos=s;let u=tl(o);if(u!==null&&a.has(u))return s;s++}}return null},Ce={avc:"V_MPEG4/ISO/AVC",hevc:"V_MPEGH/ISO/HEVC",vp8:"V_VP8",vp9:"V_VP9",av1:"V_AV1",prores:"V_PRORES",aac:"A_AAC",mp3:"A_MPEG/L3",opus:"A_OPUS",vorbis:"A_VORBIS",flac:"A_FLAC",ac3:"A_AC3",eac3:"A_EAC3",dts:"A_DTS",truehd:"A_TRUEHD","pcm-u8":"A_PCM/INT/LIT","pcm-s16":"A_PCM/INT/LIT","pcm-s16be":"A_PCM/INT/BIG","pcm-s24":"A_PCM/INT/LIT","pcm-s24be":"A_PCM/INT/BIG","pcm-s32":"A_PCM/INT/LIT","pcm-s32be":"A_PCM/INT/BIG","pcm-f32":"A_PCM/FLOAT/IEEE","pcm-f64":"A_PCM/FLOAT/IEEE",webvtt:"S_TEXT/WEBVTT"};function pt(n){if(n===void 0)throw new Error("Undefined element size is used in a place where it is not supported.")}/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var il=n=>{let t=(n.hasVideo?"video/":n.hasAudio?"audio/":"application/")+(n.isWebM?"webm":"x-matroska");if(n.codecStrings.length>0){let i=[...new Set(n.codecStrings.filter(Boolean))];t+=`; codecs="${i.join(", ")}"`}return t};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Zn;(function(n){n[n.None=0]="None",n[n.Xiph=1]="Xiph",n[n.FixedSize=2]="FixedSize",n[n.Ebml=3]="Ebml"})(Zn||(Zn={}));var Ci;(function(n){n[n.Block=1]="Block",n[n.Private=2]="Private",n[n.Next=4]="Next"})(Ci||(Ci={}));var Ri;(function(n){n[n.Zlib=0]="Zlib",n[n.Bzlib=1]="Bzlib",n[n.lzo1x=2]="lzo1x",n[n.HeaderStripping=3]="HeaderStripping"})(Ri||(Ri={}));var wa=[{id:C.SeekHead,flag:"seekHeadSeen"},{id:C.Info,flag:"infoSeen"},{id:C.Tracks,flag:"tracksSeen"},{id:C.Cues,flag:"cuesSeen"}],rl=10*2**20,Ah=64,Gr=class extends Ln{constructor(e){super(e),this.readMetadataPromise=null,this.segments=[],this.currentSegment=null,this.currentTrack=null,this.currentCluster=null,this.currentBlock=null,this.currentBlockAdditional=null,this.currentCueTime=null,this.currentDecodingInstruction=null,this.currentProjection=null,this.currentTagTargetIsMovie=!0,this.currentSimpleTagName=null,this.currentAttachedFile=null,this.isWebM=!1,this.claimedSeekTargets=new Set,this.elementNestingDepth=0,this.reader=e._reader}async getTrackBackings(){return await this.readMetadata(),this.segments.flatMap(e=>e.tracks.map(t=>t.trackBacking))}async getMimeType(){await this.readMetadata();let e=await this.getTrackBackings(),t=await Promise.all(e.map(i=>i.getDecoderConfig().then(r=>r?.codec??null)));return il({isWebM:this.isWebM,hasVideo:this.segments.some(i=>i.tracks.some(r=>r.info?.type==="video")),hasAudio:this.segments.some(i=>i.tracks.some(r=>r.info?.type==="audio")),codecStrings:t.filter(Boolean)})}async getMetadataTags(){await this.readMetadata();for(let t of this.segments)t.metadataTagsPromise||(this.reader.fileSize!==null?t.metadataTagsPromise=this.loadSegmentMetadata(t):t.metadataTagsPromise=Promise.resolve()),await t.metadataTagsPromise;let e={};for(let t of this.segments)e={...e,...t.metadataTags};return e}readMetadata(){return this.readMetadataPromise??=(async()=>{let e=0;for(;;){let t=this.reader.requestSliceRange(e,Ve,it);if(N(t)&&(t=await t),!t)break;let i=Je(t);if(!i)break;let r=i.id,a=i.size,s=t.filePos;if(r===C.EBML){pt(a);let o=this.reader.requestSlice(s,a);if(N(o)&&(o=await o),!o)break;this.readContiguousElements(o)}else if(r===C.Segment){if(await this.readSegment(s,a),a===void 0||this.reader.fileSize===null)break}else if(r===C.Cluster){if(this.reader.fileSize===null)break;a===void 0&&(a=(await Hr(this.reader,s,Ei,this.reader.fileSize)).pos-s);let o=me(this.segments);o&&(o.elementEndPos=s+a)}pt(a),e=s+a}if(this.segments.length===0)throw new Error("No Segment element found; the file is invalid or incomplete.")})()}async readSegment(e,t){this.currentSegment={seekHeadSeen:!1,infoSeen:!1,tracksSeen:!1,cuesSeen:!1,tagsSeen:!1,attachmentsSeen:!1,timestampScale:-1,timestampFactor:-1,duration:-1,seekEntries:[],tracks:[],idToTrack:new Map,cuePoints:[],dataStartPos:e,elementEndPos:t===void 0?null:e+t,clusterSeekStartPos:e,lastReadCluster:null,clusterSummaries:new Map,metadataTags:{},metadataTagsPromise:null},this.segments.push(this.currentSegment);let i=e,r=new Set;for(;this.currentSegment.elementEndPos===null||i<this.currentSegment.elementEndPos;){let o=this.reader.requestSliceRange(i,Ve,it);if(N(o)&&(o=await o),!o)break;let c=i,l=Je(o);if(!l||!Kn.includes(l.id)&&l.id!==C.Void){let p=await Sa(this.reader,c+1,Kn,Math.min(this.currentSegment.elementEndPos??1/0,c+rl));if(p){i=p;continue}else break}let{id:u,size:h}=l,d=o.filePos,f=wa.findIndex(p=>p.id===u);if(f!==-1){let p=wa[f].flag;this.currentSegment[p]=!0,u===C.SeekHead&&r.add(c-e),pt(h);let m=this.reader.requestSlice(d,h);N(m)&&(m=await m),m&&this.readContiguousElements(m)}else if(u===C.Tags||u===C.Attachments){u===C.Tags?this.currentSegment.tagsSeen=!0:this.currentSegment.attachmentsSeen=!0,pt(h);let p=this.reader.requestSlice(d,h);N(p)&&(p=await p),p&&this.readContiguousElements(p)}else if(u===C.Cluster){this.currentSegment.clusterSeekStartPos=c;break}if(h===void 0)break;i=d+h}if(this.reader.fileSize!==null)for(let o=0;o<this.currentSegment.seekEntries.length;o++){let c=this.currentSegment.seekEntries[o];if(c.id!==C.SeekHead||r.has(c.segmentPosition)||(r.add(c.segmentPosition),!this.claimSeekTarget(e+c.segmentPosition)))continue;let l=this.reader.requestSliceRange(e+c.segmentPosition,Ve,it);if(N(l)&&(l=await l),!l)continue;let u=Je(l);if(!u||u.id!==C.SeekHead)continue;let{size:h}=u;pt(h);let d=this.reader.requestSlice(l.filePos,h);N(d)&&(d=await d),d&&this.readContiguousElements(d)}if(this.currentSegment.seekEntries.sort((o,c)=>o.segmentPosition-c.segmentPosition),this.reader.fileSize!==null)for(let o of this.currentSegment.seekEntries){let c=wa.find(p=>p.id===o.id);if(!c||this.currentSegment[c.flag]||!this.claimSeekTarget(e+o.segmentPosition))continue;let l=this.reader.requestSliceRange(e+o.segmentPosition,Ve,it);if(N(l)&&(l=await l),!l)continue;let u=Je(l);if(!u)continue;let{id:h,size:d}=u;if(h!==c.id)continue;pt(d),this.currentSegment[c.flag]=!0;let f=this.reader.requestSlice(l.filePos,d);N(f)&&(f=await f),f&&this.readContiguousElements(f)}this.currentSegment.timestampScale===-1&&(this.currentSegment.timestampScale=1e6,this.currentSegment.timestampFactor=1e9/1e6);for(let o of this.currentSegment.tracks)o.defaultDurationNs!==null&&(o.defaultDuration=this.currentSegment.timestampFactor*o.defaultDurationNs/1e9),o.codecDelay=Math.round(this.currentSegment.timestampFactor*o.codecDelayNs/1e9);for(let o of this.currentSegment.cuePoints){let c=this.currentSegment.idToTrack.get(o.trackId);c&&c.cuePoints.push(o)}for(let o of this.currentSegment.tracks){let c=o.cuePoints;c.sort((u,h)=>u.time-h.time);let l=0;for(let u of c)(l===0||u.time!==c[l-1].time)&&(c[l++]=u);c.length=l}let a=null,s=-1/0;for(let o of this.currentSegment.tracks)o.cuePoints.length>s&&(s=o.cuePoints.length,a=o);for(let o of this.currentSegment.tracks)o.cuePoints.length===0&&(o.cuePoints=a.cuePoints);this.currentSegment=null}async readCluster(e,t){if(t.lastReadCluster?.elementStartPos===e)return t.lastReadCluster;let i=this.reader.requestSliceRange(e,Ve,it);N(i)&&(i=await i),M(i);let r=e,a=Je(i);M(a);let s=a.id;M(s===C.Cluster);let o=a.size,c=i.filePos;o===void 0&&(o=(await Hr(this.reader,c,Ei,t.elementEndPos)).pos-c);let l=this.reader.requestSliceRange(c,0,o);N(l)&&(l=await l);let u={segment:t,elementStartPos:r,elementEndPos:c+o,dataStartPos:c,timestamp:-1,trackData:new Map};if(l){this.currentCluster=u;try{let h=this.readContiguousElements(l,Ei);u.elementEndPos=h}finally{this.currentCluster=null,this.currentBlock=null}}for(let[,h]of u.trackData){let d=h.track;M(h.blocks.length>0);let f=d.info?.type==="audio"?d.info.codec:null,p=f!==null&&(d.decodingInstructions.length===0||!Yr.includes(f));for(let v of h.blocks){if(v.timestamp+=u.timestamp,v.frames=this.getBlockFrames(v),p){v.isKeyFrame=!1;for(let _ of v.frames){let A=v.data.subarray(_.offset,_.offset+_.size);_.isKeyFrame=Xr(f,A)==="key",v.isKeyFrame||=_.isKeyFrame}}h.hasKeyFrame||=v.isKeyFrame}h.presentationTimestamps=h.blocks.map((v,_)=>({timestamp:v.timestamp,blockIndex:_})).sort((v,_)=>v.timestamp-_.timestamp);for(let v=0;v<h.presentationTimestamps.length;v++){let _=h.presentationTimestamps[v],A=h.blocks[_.blockIndex];if(v<h.presentationTimestamps.length-1){let T=h.presentationTimestamps[v+1];A.duration=T.timestamp-A.timestamp}else A.duration===0&&d.defaultDuration!=null&&(A.duration=Math.round(A.frames.length*d.defaultDuration))}let m=h.blocks[h.presentationTimestamps[0].blockIndex],g=h.blocks[me(h.presentationTimestamps).blockIndex];h.startTimestamp=m.timestamp,h.endTimestamp=g.timestamp+g.duration;let y=re(d.clusterPositionCache,h.startTimestamp,v=>v.startTimestamp),x=d.clusterPositionCache[y],b=d.clusterPositionCache[y+1];(!x||x.elementStartPos<r)&&(!b||b.elementStartPos>r)&&d.clusterPositionCache.splice(y+1,0,{elementStartPos:u.elementStartPos,startTimestamp:h.startTimestamp,hasKeyFrame:h.hasKeyFrame})}return t.lastReadCluster=u,t.clusterSummaries.set(e,{elementEndPos:u.elementEndPos,trackIds:new Set(u.trackData.keys())}),u}getTrackDataInCluster(e,t){let i=e.trackData.get(t);if(!i){let r=e.segment.idToTrack.get(t);if(!r)return null;i={track:r,startTimestamp:0,endTimestamp:0,hasKeyFrame:!1,blocks:[],presentationTimestamps:[],lastBlockDurationResolved:!1},e.trackData.set(t,i)}return i}getBlockFrames(e){if(e.lacing===Zn.None)return[{offset:0,size:e.data.byteLength,filePos:e.dataFilePos,isKeyFrame:e.isKeyFrame}];let t=mt.tempFromBytes(e.data);if(t.length===0)throw new Error("Invalid laced block: no data.");let i=[],r=V(t)+1;switch(e.lacing){case Zn.Xiph:{let o=0;for(let c=0;c<r-1;c++){let l=0;for(;t.bufferPos<t.length;){let u=V(t);if(l+=u,u<255){i.push(l),o+=l;break}}}i.push(t.length-(t.bufferPos+o))}break;case Zn.FixedSize:{let o=t.length-1,c=Math.floor(o/r);for(let l=0;l<r;l++)i.push(c)}break;case Zn.Ebml:{if(r===1){i.push(t.length-t.bufferPos);break}let o=$n(t);if(o===null)throw new Error("Invalid EBML lacing: bad frame size.");let c=o;i.push(c);let l=c;for(let u=1;u<r-1;u++){let h=t.bufferPos,d=$n(t);if(d===null)throw new Error("Invalid EBML lacing: bad frame size.");let f=d,m=(1<<(t.bufferPos-h)*7-1)-1,g=f-m;c+=g,i.push(c),l+=c}i.push(t.length-(t.bufferPos+l))}break;default:M(!1)}if(i.length!==r||i.some(o=>o<=0))throw new Error("Invalid block lacing: frame sizes don't match the block.");let a=[],s=t.bufferPos;for(let o of i)a.push({offset:s,size:o,filePos:e.dataFilePos+s,isKeyFrame:e.isKeyFrame}),s+=o;return a}async loadSegmentMetadata(e){for(let t of e.seekEntries){if(!(t.id===C.Tags&&!e.tagsSeen)){if(!(t.id===C.Attachments&&!e.attachmentsSeen))continue}if(!this.claimSeekTarget(e.dataStartPos+t.segmentPosition))continue;let i=this.reader.requestSliceRange(e.dataStartPos+t.segmentPosition,Ve,it);if(N(i)&&(i=await i),!i)continue;let r=Je(i);if(!r||r.id!==t.id)continue;let{size:a}=r;pt(a);let s=this.reader.requestSlice(i.filePos,a);if(N(s)&&(s=await s),s){M(!this.currentSegment),this.currentSegment=e;try{this.readContiguousElements(s)}finally{this.currentSegment=null}}t.id===C.Tags?e.tagsSeen=!0:t.id===C.Attachments&&(e.attachmentsSeen=!0)}}claimSeekTarget(e){return this.claimedSeekTargets.has(e)?!1:(this.claimedSeekTargets.add(e),!0)}readContiguousElements(e,t){if(this.elementNestingDepth===Ah)throw new Error("Invalid file: elements are nested too deeply.");this.elementNestingDepth++;try{for(;e.remainingLength>=Ve;){let i=e.filePos;if(!this.traverseElement(e,t))return i}return e.filePos}finally{this.elementNestingDepth--}}traverseElement(e,t){let i=Je(e);if(!i||t&&t.includes(i.id))return!1;let{id:r,size:a}=i,s=e.filePos;if(pt(a),s+a>e.end)return!1;switch(r){case C.DocType:this.isWebM=Ht(e,a)==="webm";break;case C.Seek:{if(!this.currentSegment)break;let o={id:-1,segmentPosition:-1};this.currentSegment.seekEntries.push(o),this.readContiguousElements(e.slice(s,a)),(o.id===-1||o.segmentPosition===-1)&&this.currentSegment.seekEntries.pop()}break;case C.SeekID:{let o=this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length-1];if(!o)break;o.id=X(e,a)}break;case C.SeekPosition:{let o=this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length-1];if(!o)break;o.segmentPosition=X(e,a)}break;case C.TimestampScale:{if(!this.currentSegment)break;let o=a===0?1e6:X(e,a);if(o===0)throw new Error("Invalid TimestampScale element: must not be 0.");this.currentSegment.timestampScale=o,this.currentSegment.timestampFactor=1e9/o}break;case C.Duration:{if(!this.currentSegment)break;this.currentSegment.duration=ln(e,a)}break;case C.DateUTC:{if(!this.currentSegment)break;let o=el(e,a);this.currentSegment.metadataTags.creationTime=new Date(jc+Number(o/1000000n))}break;case C.Title:{if(!this.currentSegment)break;this.currentSegment.metadataTags.title??=cn(e,a)}break;case C.TrackEntry:{if(!this.currentSegment||(this.currentTrack={id:-1,segment:this.currentSegment,demuxer:this,clusterPositionCache:[],cuePoints:[],disposition:{...wr,primary:!1},trackBacking:null,codecId:null,codecPrivate:null,defaultDuration:null,defaultDurationNs:null,codecDelay:0,codecDelayNs:0,name:null,languageCode:"eng",hasLanguageBcp47:!1,decodingInstructions:[],info:null},this.readContiguousElements(e.slice(s,a)),!this.currentTrack))break;if(this.currentTrack.decodingInstructions.some(o=>o.data?.type!=="decompress"||o.scope!==Ci.Block||o.data.algorithm!==Ri.HeaderStripping)&&(q._warn(`Track #${this.currentTrack.id} has an unsupported content encoding; dropping.`),this.currentTrack=null),this.currentTrack&&this.currentSegment.idToTrack.has(this.currentTrack.id)&&(q._warn(`Track #${this.currentTrack.id} is defined more than once; dropping.`),this.currentTrack=null),this.currentTrack&&this.currentTrack.id!==-1&&this.currentTrack.codecId&&this.currentTrack.info){let o=this.currentTrack.codecId.indexOf("/"),c=o===-1?this.currentTrack.codecId:this.currentTrack.codecId.slice(0,o);if(this.currentTrack.info.type==="video"&&this.currentTrack.info.width!==-1&&this.currentTrack.info.height!==-1){this.currentTrack.info.squarePixelWidth=this.currentTrack.info.width,this.currentTrack.info.squarePixelHeight=this.currentTrack.info.height;let l=this.currentTrack.info.displayWidth,u=this.currentTrack.info.displayHeight,h=this.currentTrack.info.stereoMode;if(l!==null&&[1,8,9,11].includes(h)&&(l*=2),u!==null&&[2,3,6,7].includes(h)&&(u*=2),this.currentTrack.info.displayUnit===0&&(l??=this.currentTrack.info.width,u??=this.currentTrack.info.height),this.currentTrack.info.displayUnit!==4&&l!==null&&u!==null){let f=l*this.currentTrack.info.height,p=u*this.currentTrack.info.width;f>0&&p>0&&(f>p?this.currentTrack.info.squarePixelWidth=Math.round(this.currentTrack.info.width*f/p):this.currentTrack.info.squarePixelHeight=Math.round(this.currentTrack.info.height*p/f))}if(this.currentTrack.codecId===Ce.avc)this.currentTrack.info.codec="avc",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate;else if(this.currentTrack.codecId===Ce.hevc)this.currentTrack.info.codec="hevc",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate;else if(c===Ce.vp8)this.currentTrack.info.codec="vp8";else if(c===Ce.vp9)this.currentTrack.info.codec="vp9";else if(c===Ce.av1)this.currentTrack.info.codec="av1";else if(c===Ce.prores){let f=this.currentTrack.codecPrivate?He.decode(this.currentTrack.codecPrivate):"";Ti.includes(f)&&(this.currentTrack.info.codec="prores",this.currentTrack.info.proresFormat=f)}let d=this.currentTrack;this.currentTrack.trackBacking=new Aa(d),this.currentSegment.tracks.push(this.currentTrack),this.currentSegment.idToTrack.set(this.currentTrack.id,this.currentTrack)}else if(this.currentTrack.info.type==="audio"){if(this.currentTrack.info.outputSampleRate!==null&&(this.currentTrack.info.sampleRate=this.currentTrack.info.outputSampleRate),c===Ce.aac){if(this.currentTrack.info.codec="aac",this.currentTrack.info.aacCodecInfo={isMpeg2:this.currentTrack.codecId.includes("MPEG2"),objectType:null},this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate,!this.currentTrack.codecPrivate&&this.currentTrack.codecId!==Ce.aac){let u=this.currentTrack.codecId.split("/")[2]??"",h=["MAIN","LC","SSR","LTP"].indexOf(u)+1;if(h===0)throw new Error(`Unknown Matroska AAC codec ID '${this.currentTrack.codecId}'.`);let d=this.currentTrack.codecId.endsWith("/SBR");d&&this.currentTrack.info.outputSampleRate===null&&(this.currentTrack.info.sampleRate*=2),this.currentTrack.info.codecDescription=wc({objectType:d?5:h,outputSampleRate:this.currentTrack.info.sampleRate,outputNumberOfChannels:this.currentTrack.info.numberOfChannels,programConfigElement:null})}}else this.currentTrack.codecId===Ce.mp3?this.currentTrack.info.codec="mp3":c===Ce.opus?(this.currentTrack.info.codec="opus",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate,this.currentTrack.info.sampleRate=Vt):c===Ce.vorbis?(this.currentTrack.info.codec="vorbis",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):c===Ce.flac?(this.currentTrack.info.codec="flac",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):c===Ce.ac3?(this.currentTrack.info.codec="ac3",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):c===Ce.eac3?(this.currentTrack.info.codec="eac3",this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):c===Ce.dts?(this.currentTrack.info.codec="dts",this.currentTrack.codecId==="A_DTS/EXPRESS"?this.currentTrack.info.dtsFormat="dtse":this.currentTrack.codecId==="A_DTS/LOSSLESS"&&(this.currentTrack.info.dtsFormat="dtsl")):c===Ce.truehd?this.currentTrack.info.codec="truehd":this.currentTrack.codecId==="A_PCM/INT/LIT"?this.currentTrack.info.bitDepth===8?this.currentTrack.info.codec="pcm-u8":this.currentTrack.info.bitDepth===16?this.currentTrack.info.codec="pcm-s16":this.currentTrack.info.bitDepth===24?this.currentTrack.info.codec="pcm-s24":this.currentTrack.info.bitDepth===32&&(this.currentTrack.info.codec="pcm-s32"):this.currentTrack.codecId==="A_PCM/INT/BIG"?this.currentTrack.info.bitDepth===8?this.currentTrack.info.codec="pcm-u8":this.currentTrack.info.bitDepth===16?this.currentTrack.info.codec="pcm-s16be":this.currentTrack.info.bitDepth===24?this.currentTrack.info.codec="pcm-s24be":this.currentTrack.info.bitDepth===32&&(this.currentTrack.info.codec="pcm-s32be"):this.currentTrack.codecId==="A_PCM/FLOAT/IEEE"&&(this.currentTrack.info.bitDepth===32?this.currentTrack.info.codec="pcm-f32":this.currentTrack.info.bitDepth===64&&(this.currentTrack.info.codec="pcm-f64"));let l=this.currentTrack;this.currentTrack.trackBacking=new Ta(l),this.currentSegment.tracks.push(this.currentTrack),this.currentSegment.idToTrack.set(this.currentTrack.id,this.currentTrack)}}this.currentTrack=null}break;case C.TrackNumber:{if(!this.currentTrack)break;this.currentTrack.id=X(e,a)}break;case C.TrackType:{if(!this.currentTrack)break;let o=X(e,a);o===1?this.currentTrack.info={type:"video",width:-1,height:-1,displayWidth:null,displayHeight:null,displayUnit:0,stereoMode:0,squarePixelWidth:-1,squarePixelHeight:-1,horizontalScale:1,verticalScale:1,rotation:0,codec:null,codecDescription:null,colorSpace:{...dr},alphaMode:!1,proresFormat:null}:o===2&&(this.currentTrack.info={type:"audio",numberOfChannels:1,sampleRate:8e3,outputSampleRate:null,bitDepth:-1,codec:null,codecDescription:null,aacCodecInfo:null,dtsFormat:null})}break;case C.FlagEnabled:{if(!this.currentTrack)break;(a===0?1:X(e,a))||(this.currentTrack=null)}break;case C.FlagDefault:{if(!this.currentTrack)break;this.currentTrack.disposition.default=a===0||!!X(e,a)}break;case C.FlagForced:{if(!this.currentTrack)break;this.currentTrack.disposition.forced=!!X(e,a)}break;case C.FlagOriginal:{if(!this.currentTrack)break;this.currentTrack.disposition.original=!!X(e,a)}break;case C.FlagHearingImpaired:{if(!this.currentTrack)break;this.currentTrack.disposition.hearingImpaired=!!X(e,a)}break;case C.FlagVisualImpaired:{if(!this.currentTrack)break;this.currentTrack.disposition.visuallyImpaired=!!X(e,a)}break;case C.FlagCommentary:{if(!this.currentTrack)break;this.currentTrack.disposition.commentary=!!X(e,a)}break;case C.CodecID:{if(!this.currentTrack)break;this.currentTrack.codecId=Ht(e,a)}break;case C.CodecPrivate:{if(!this.currentTrack)break;this.currentTrack.codecPrivate=Y(e,a)}break;case C.DefaultDuration:{if(!this.currentTrack)break;this.currentTrack.defaultDurationNs=X(e,a)}break;case C.CodecDelay:{if(!this.currentTrack)break;this.currentTrack.codecDelayNs=X(e,a)}break;case C.Name:{if(!this.currentTrack)break;this.currentTrack.name=cn(e,a)}break;case C.Language:{if(!this.currentTrack||this.currentTrack.hasLanguageBcp47)break;this.currentTrack.languageCode=a===0?"eng":Ht(e,a),_r(this.currentTrack.languageCode)||(this.currentTrack.languageCode=Fn)}break;case C.LanguageBCP47:{if(!this.currentTrack)break;let c=Ht(e,a).split("-")[0];c?this.currentTrack.languageCode=c:this.currentTrack.languageCode=Fn,this.currentTrack.hasLanguageBcp47=!0}break;case C.Video:{if(this.currentTrack?.info?.type!=="video")break;this.readContiguousElements(e.slice(s,a))}break;case C.PixelWidth:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.width=X(e,a)}break;case C.PixelHeight:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.height=X(e,a)}break;case C.DisplayWidth:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.displayWidth=X(e,a)}break;case C.DisplayHeight:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.displayHeight=X(e,a)}break;case C.DisplayUnit:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.displayUnit=X(e,a)}break;case C.StereoMode:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.stereoMode=X(e,a)}break;case C.AlphaMode:{if(this.currentTrack?.info?.type!=="video")break;this.currentTrack.info.alphaMode=X(e,a)===1}break;case C.Colour:{if(this.currentTrack?.info?.type!=="video")break;this.readContiguousElements(e.slice(s,a))}break;case C.MatrixCoefficients:{if(this.currentTrack?.info?.type!=="video")break;let o=a===0?2:X(e,a),c=lt[o];this.currentTrack.info.colorSpace.matrix=c}break;case C.Range:{if(this.currentTrack?.info?.type!=="video")break;let o=X(e,a);this.currentTrack.info.colorSpace.fullRange=o===1||o===2?o===2:void 0}break;case C.TransferCharacteristics:{if(this.currentTrack?.info?.type!=="video")break;let o=a===0?2:X(e,a),c=ct[o];this.currentTrack.info.colorSpace.transfer=c}break;case C.Primaries:{if(this.currentTrack?.info?.type!=="video")break;let o=a===0?2:X(e,a),c=ot[o];this.currentTrack.info.colorSpace.primaries=c}break;case C.Projection:{if(this.currentTrack?.info?.type!=="video")break;let o=this.currentTrack.info,c={type:0,yaw:0,pitch:0,roll:0};if(this.currentProjection=c,this.readContiguousElements(e.slice(s,a)),this.currentProjection=null,c.type!==0)break;let l=u=>{try{return Math.round(Math.cos(yi(u)*Zs))}catch{return 1}};o.horizontalScale=l(c.yaw),o.verticalScale=l(c.pitch);try{o.rotation=yi(-c.roll)}catch{}}break;case C.ProjectionType:{if(!this.currentProjection)break;this.currentProjection.type=X(e,a)}break;case C.ProjectionPoseYaw:{if(!this.currentProjection)break;this.currentProjection.yaw=ln(e,a)}break;case C.ProjectionPosePitch:{if(!this.currentProjection)break;this.currentProjection.pitch=ln(e,a)}break;case C.ProjectionPoseRoll:{if(!this.currentProjection)break;this.currentProjection.roll=ln(e,a)}break;case C.Audio:{if(this.currentTrack?.info?.type!=="audio")break;this.readContiguousElements(e.slice(s,a))}break;case C.SamplingFrequency:{if(this.currentTrack?.info?.type!=="audio")break;let o=a===0?8e3:ln(e,a);if(!(o>0)||!Number.isFinite(o))throw new Error("Invalid SamplingFrequency element: must be a positive, finite number.");this.currentTrack.info.sampleRate=o}break;case C.OutputSamplingFrequency:{if(this.currentTrack?.info?.type!=="audio")break;let o=ln(e,a);if(!(o>0)||!Number.isFinite(o))throw new Error("Invalid OutputSamplingFrequency element: must be a positive, finite number.");this.currentTrack.info.outputSampleRate=o}break;case C.Channels:{if(this.currentTrack?.info?.type!=="audio")break;let o=a===0?1:X(e,a);if(o===0)throw new Error("Invalid Channels element: must not be 0.");this.currentTrack.info.numberOfChannels=o}break;case C.BitDepth:{if(this.currentTrack?.info?.type!=="audio")break;this.currentTrack.info.bitDepth=X(e,a)}break;case C.CuePoint:{if(!this.currentSegment)break;this.readContiguousElements(e.slice(s,a)),this.currentCueTime=null}break;case C.CueTime:this.currentCueTime=X(e,a);break;case C.CueTrackPositions:{if(this.currentCueTime===null||!this.currentSegment)break;let o={time:this.currentCueTime,trackId:-1,clusterPosition:-1};this.currentSegment.cuePoints.push(o),this.readContiguousElements(e.slice(s,a)),(o.trackId===-1||o.clusterPosition===-1)&&this.currentSegment.cuePoints.pop()}break;case C.CueTrack:{let o=this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length-1];if(!o)break;o.trackId=X(e,a)}break;case C.CueClusterPosition:{let o=this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length-1];if(!o)break;M(this.currentSegment),o.clusterPosition=this.currentSegment.dataStartPos+X(e,a)}break;case C.Timestamp:{if(!this.currentCluster)break;this.currentCluster.timestamp=X(e,a)}break;case C.SimpleBlock:{if(!this.currentCluster)break;let o=e.slice(s,a),c=$n(o);if(c===null||o.remainingLength<3)break;let l=this.getTrackDataInCluster(this.currentCluster,c);if(!l)break;let u=wi(o),h=V(o),d=h>>1&3,f=!!(h&128),p=o.filePos,m=Y(o,o.remainingLength);l.blocks.push({timestamp:u,duration:0,isKeyFrame:f,data:m,dataFilePos:p,lacing:d,frames:[],processed:!1,mainAdditional:null})}break;case C.BlockGroup:{if(!this.currentCluster)break;this.readContiguousElements(e.slice(s,a)),this.currentBlock=null}break;case C.Block:{if(!this.currentCluster)break;let o=e.slice(s,a),c=$n(o);if(c===null||o.remainingLength<3)break;let l=this.getTrackDataInCluster(this.currentCluster,c);if(!l)break;let u=wi(o),d=V(o)>>1&3,f=o.filePos,p=Y(o,o.remainingLength);this.currentBlock={timestamp:u,duration:0,isKeyFrame:!0,data:p,dataFilePos:f,lacing:d,frames:[],processed:!1,mainAdditional:null},l.blocks.push(this.currentBlock)}break;case C.BlockAdditions:this.readContiguousElements(e.slice(s,a));break;case C.BlockMore:{let o=this.currentBlock;if(!o)break;let c={addId:1,data:null};this.currentBlockAdditional=c,this.readContiguousElements(e.slice(s,a)),c.data&&c.addId===1&&(o.mainAdditional=c.data),this.currentBlockAdditional=null}break;case C.BlockAdditional:{if(!this.currentBlockAdditional)break;this.currentBlockAdditional.data=Y(e,a)}break;case C.BlockAddID:{if(!this.currentBlockAdditional)break;this.currentBlockAdditional.addId=a===0?1:X(e,a)}break;case C.BlockDuration:{if(!this.currentBlock)break;this.currentBlock.duration=X(e,a)}break;case C.ReferenceBlock:{if(!this.currentBlock)break;this.currentBlock.isKeyFrame=!1}break;case C.Tag:this.currentTagTargetIsMovie=!0,this.readContiguousElements(e.slice(s,a));break;case C.Targets:this.readContiguousElements(e.slice(s,a));break;case C.TargetTypeValue:(a===0?50:X(e,a))!==50&&(this.currentTagTargetIsMovie=!1);break;case C.TagTrackUID:case C.TagEditionUID:case C.TagChapterUID:case C.TagAttachmentUID:this.currentTagTargetIsMovie=!1;break;case C.SimpleTag:{if(!this.currentTagTargetIsMovie)break;this.currentSimpleTagName=null,this.readContiguousElements(e.slice(s,a))}break;case C.TagName:this.currentSimpleTagName=cn(e,a);break;case C.TagString:{if(!this.currentSimpleTagName)break;let o=cn(e,a);this.processTagValue(this.currentSimpleTagName,o)}break;case C.TagBinary:{if(!this.currentSimpleTagName)break;let o=Y(e,a);this.processTagValue(this.currentSimpleTagName,o)}break;case C.AttachedFile:{if(!this.currentSegment||this.currentAttachedFile)break;this.currentAttachedFile={fileUid:null,fileName:null,fileMediaType:null,fileData:null,fileDescription:null},this.readContiguousElements(e.slice(s,a));let o=this.currentSegment.metadataTags;if(this.currentAttachedFile.fileUid&&this.currentAttachedFile.fileData&&(o.raw??={},o.raw[this.currentAttachedFile.fileUid.toString()]=new Sr(this.currentAttachedFile.fileData,this.currentAttachedFile.fileMediaType??void 0,this.currentAttachedFile.fileName??void 0,this.currentAttachedFile.fileDescription??void 0)),this.currentAttachedFile.fileMediaType?.startsWith("image/")&&this.currentAttachedFile.fileData){let c=this.currentAttachedFile.fileName,l="unknown";if(c){let u=c.toLowerCase();u.startsWith("cover.")?l="coverFront":u.startsWith("back.")&&(l="coverBack")}o.images??=[],o.images.push({data:this.currentAttachedFile.fileData,mimeType:this.currentAttachedFile.fileMediaType,kind:l,name:this.currentAttachedFile.fileName??void 0,description:this.currentAttachedFile.fileDescription??void 0})}this.currentAttachedFile=null}break;case C.FileUID:{if(!this.currentAttachedFile)break;this.currentAttachedFile.fileUid=ba(e,a)}break;case C.FileName:{if(!this.currentAttachedFile)break;this.currentAttachedFile.fileName=cn(e,a)}break;case C.FileMediaType:{if(!this.currentAttachedFile)break;this.currentAttachedFile.fileMediaType=Ht(e,a)}break;case C.FileData:{if(!this.currentAttachedFile)break;this.currentAttachedFile.fileData=Y(e,a)}break;case C.FileDescription:{if(!this.currentAttachedFile)break;this.currentAttachedFile.fileDescription=cn(e,a)}break;case C.ContentEncodings:{let o=this.currentTrack;if(!o)break;this.readContiguousElements(e.slice(s,a)),o.decodingInstructions.sort((c,l)=>l.order-c.order)}break;case C.ContentEncoding:{let o=this.currentTrack;if(!o)break;let c={order:0,scope:Ci.Block,data:null};this.currentDecodingInstruction=c,this.readContiguousElements(e.slice(s,a)),c.data&&o.decodingInstructions.push(c),this.currentDecodingInstruction=null}break;case C.ContentEncodingOrder:{if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.order=X(e,a)}break;case C.ContentEncodingScope:{if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.scope=a===0?Ci.Block:X(e,a)}break;case C.ContentCompression:{if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.data={type:"decompress",algorithm:Ri.Zlib,settings:null},this.readContiguousElements(e.slice(s,a))}break;case C.ContentCompAlgo:{if(this.currentDecodingInstruction?.data?.type!=="decompress")break;this.currentDecodingInstruction.data.algorithm=X(e,a)}break;case C.ContentCompSettings:{if(this.currentDecodingInstruction?.data?.type!=="decompress")break;this.currentDecodingInstruction.data.settings=Y(e,a)}break;case C.ContentEncryption:{if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.data={type:"decrypt"}}break}return e.filePos=s+a,!0}decodeBlockData(e,t){M(e.decodingInstructions.length>0);let i=t;for(let r of e.decodingInstructions)switch(M(r.data),r.data.type){case"decompress":switch(r.data.algorithm){case Ri.HeaderStripping:if(r.data.settings&&r.data.settings.length>0){let a=r.data.settings,s=new Uint8Array(a.length+i.length);s.set(a,0),s.set(i,a.length),i=s}break;default:}break;default:}return i}processTagValue(e,t){if(!this.currentSegment?.metadataTags)return;let i=this.currentSegment.metadataTags;if(i.raw??={},i.raw[e]??=t,typeof t=="string")switch(e.toLowerCase()){case"title":i.title??=t;break;case"description":i.description??=t;break;case"artist":i.artist??=t;break;case"album":i.album??=t;break;case"album_artist":i.albumArtist??=t;break;case"genre":i.genre??=t;break;case"bpm":{let r=Number.parseInt(t,10);Number.isInteger(r)&&r>0&&(i.beatsPerMinute??=r)}break;case"comment":i.comment??=t;break;case"lyrics":i.lyrics??=t;break;case"date":{let r=On(t);r&&(i.date??=r)}break;case"track_number":case"part_number":{let r=t.split("/"),a=Number.parseInt(r[0],10),s=r[1]&&Number.parseInt(r[1],10);Number.isInteger(a)&&a>0&&(i.trackNumber??=a),s&&Number.isInteger(s)&&s>0&&(i.tracksTotal??=s)}break;case"disc_number":case"disc":{let r=t.split("/"),a=Number.parseInt(r[0],10),s=r[1]&&Number.parseInt(r[1],10);Number.isInteger(a)&&a>0&&(i.discNumber??=a),s&&Number.isInteger(s)&&s>0&&(i.discsTotal??=s)}break}}getDurationFromMetadata(e){if(e.duration<=0)return null;let t=Math.min(...e.tracks.map(i=>i.codecDelay));return(e.duration-t)/e.timestampFactor}},qr=class{constructor(e){this.internalTrack=e,this.packetToClusterLocation=new WeakMap}getNumber(){let e=this.internalTrack.demuxer,t=this.internalTrack.trackBacking.getType(),i=0;for(let r of e.segments)for(let a of r.tracks)if(a.trackBacking.getType()===t&&i++,a===this.internalTrack)return i;M(!1)}getCodec(){throw new Error("Not implemented on base class.")}getInternalCodecId(){return this.internalTrack.codecId}getName(){return this.internalTrack.name}getLanguageCode(){return this.internalTrack.languageCode}getTimeResolution(){return this.internalTrack.segment.timestampFactor}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getDisposition(){return this.internalTrack.disposition}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return this.internalTrack.demuxer.getDurationFromMetadata(this.internalTrack.segment)}async getLiveRefreshInterval(){return null}async getFirstPacket(e){return this.doPacketLookup(null,t=>t.trackData.get(this.internalTrack.id)?{blockIndex:0,correctBlockFound:!0}:{blockIndex:-1,correctBlockFound:!1},-1/0,1/0,()=>0,e)}intoTimescale(e){return mr(e*this.internalTrack.segment.timestampFactor)+this.internalTrack.codecDelay}async getPacket(e,t){let i=this.intoTimescale(e);return this.doPacketLookup(null,r=>{let a=r.trackData.get(this.internalTrack.id);if(!a)return{blockIndex:-1,correctBlockFound:!1};let s=re(a.presentationTimestamps,i,l=>l.timestamp),o=s!==-1?a.presentationTimestamps[s].blockIndex:-1,c=s!==-1&&i<a.endTimestamp;return{blockIndex:o,correctBlockFound:c}},i,i,r=>{let a=r.frames.length-1;for(;a>0&&Wr(r,a)>i;)a--;return a},t)}async getNextPacket(e,t){let i=this.packetToClusterLocation.get(e);if(i===void 0)throw new Error("Packet was not created from this track.");let{cluster:r,blockIndex:a,frameIndex:s}=i,o=r.trackData.get(this.internalTrack.id).blocks[a];return s+1<o.frames.length?this.fetchPacketInCluster(r,a,()=>s+1,t):this.doPacketLookup(i.cluster,c=>{if(c===i.cluster){let l=c.trackData.get(this.internalTrack.id);if(i.blockIndex+1<l.blocks.length)return{blockIndex:i.blockIndex+1,correctBlockFound:!0}}else if(c.trackData.get(this.internalTrack.id))return{blockIndex:0,correctBlockFound:!0};return{blockIndex:-1,correctBlockFound:!1}},-1/0,1/0,()=>0,t)}async getKeyPacket(e,t){let i=this.intoTimescale(e);return this.doPacketLookup(null,r=>{let a=r.trackData.get(this.internalTrack.id);if(!a)return{blockIndex:-1,correctBlockFound:!1};let s=pr(a.presentationTimestamps,l=>a.blocks[l.blockIndex].isKeyFrame&&l.timestamp<=i),o=s!==-1?a.presentationTimestamps[s].blockIndex:-1,c=s!==-1&&i<a.endTimestamp;return{blockIndex:o,correctBlockFound:c}},i,i,r=>{for(let a=r.frames.length-1;a>0;a--)if(r.frames[a].isKeyFrame&&Wr(r,a)<=i)return a;return r.frames.findIndex(a=>a.isKeyFrame)},t,!0)}async getNextKeyPacket(e,t){let i=this.packetToClusterLocation.get(e);if(i===void 0)throw new Error("Packet was not created from this track.");let{cluster:r,blockIndex:a,frameIndex:s}=i,c=r.trackData.get(this.internalTrack.id).blocks[a].frames.findIndex((l,u)=>u>s&&l.isKeyFrame);return c!==-1?this.fetchPacketInCluster(r,a,()=>c,t):this.doPacketLookup(i.cluster,l=>{if(l===i.cluster){let u=l.trackData.get(this.internalTrack.id);for(let h=i.blockIndex+1;h<u.blocks.length;h++)if(u.blocks[h].isKeyFrame)return{blockIndex:h,correctBlockFound:!0}}else{let u=l.trackData.get(this.internalTrack.id);if(u&&u.hasKeyFrame){let h=u.blocks.findIndex(d=>d.isKeyFrame);return M(h!==-1),{blockIndex:h,correctBlockFound:!0}}}return{blockIndex:-1,correctBlockFound:!1}},-1/0,1/0,l=>l.frames.findIndex(u=>u.isKeyFrame),t)}async doPacketLookup(e,t,i,r,a,s,o=!1){let c=await this.performClusterLookup(e,t,i,r,o);return c&&this.fetchPacketInCluster(c.cluster,c.blockIndex,a,s)}async fetchPacketInCluster(e,t,i,r){let a=e.trackData.get(this.internalTrack.id),s=a.blocks[t];M(s);let{demuxer:o,decodingInstructions:c,info:l}=this.internalTrack,u=l?.codec==="prores";if(!s.processed&&(c.length>0||u)){let A=s.frames.map(w=>{let E=s.data.subarray(w.offset,w.offset+w.size);if(c.length>0&&(E=o.decodeBlockData(this.internalTrack,E)),u&&!(E.length>=8&&E[4]===105&&E[5]===99&&E[6]===112&&E[7]===102)){let k=new Uint8Array(E.length+8);$(k).setUint32(0,k.length,!1),k[4]=105,k[5]=99,k[6]=112,k[7]=102,k.set(E,8),E=k}return E}),T=0;for(let w=0;w<A.length;w++)s.frames[w].offset=T,s.frames[w].size=A[w].byteLength,T+=A[w].byteLength;if(A.length===1)s.data=A[0];else{s.data=new Uint8Array(T);for(let w=0;w<A.length;w++)s.data.set(A[w],s.frames[w].offset)}}if(s.processed=!0,!a.lastBlockDurationResolved&&s.duration===0&&t===me(a.presentationTimestamps).blockIndex){let A=await this.performClusterLookup(e,T=>T!==e&&T.trackData.has(this.internalTrack.id)?{blockIndex:0,correctBlockFound:!0}:{blockIndex:-1,correctBlockFound:!1},-1/0,1/0);if(A){let T=A.cluster.trackData.get(this.internalTrack.id).startTimestamp;T>s.timestamp&&(s.duration=T-s.timestamp,a.endTimestamp=T)}else if(l?.type==="audio"&&l.codec){let T={codec:Mi(l),numberOfChannels:l.numberOfChannels,sampleRate:l.sampleRate,description:l.codecDescription??void 0};try{let w=0,E=null;for(let R of s.frames){let k=s.data.subarray(R.offset,R.offset+R.size);w+=sl(l.codec,T,k,E),E=k}s.duration=Math.round(this.internalTrack.segment.timestampFactor*w),a.endTimestamp=s.timestamp+s.duration}catch{}}a.lastBlockDurationResolved=!0}let h=i(s),d=s.frames[h];M(d);let f=s.data.subarray(d.offset,d.offset+d.size),p=r.metadataOnly?wt:f,{codecDelay:m,segment:g}=this.internalTrack,y=Wr(s,h),x=(y-m)/g.timestampFactor,b=(Wr(s,h+1)-y)/g.timestampFactor,v={};s.mainAdditional&&l?.type==="video"&&l.alphaMode&&(v.alpha=r.metadataOnly?wt:s.mainAdditional,v.alphaByteLength=s.mainAdditional.byteLength);let _=new Pe(p,d.isKeyFrame?"key":"delta",x,b,d.filePos,f.byteLength,v);return this.packetToClusterLocation.set(_,{cluster:e,blockIndex:t,frameIndex:h}),_}async performClusterLookup(e,t,i,r,a=!1){let{demuxer:s,segment:o,cuePoints:c,clusterPositionCache:l}=this.internalTrack,u=null,h=-1;if(e){let{blockIndex:m,correctBlockFound:g}=t(e);if(g)return{cluster:e,blockIndex:m};m!==-1&&(u=e,h=m)}let d=re(c,i,m=>m.time),f=re(l,i,m=>m.startTimestamp),p=1/0;for(;;){for(;d!==-1&&c[d].clusterPosition>=p;)d--;for(;f!==-1&&(l[f].elementStartPos>=p||a&&!l[f].hasKeyFrame);)f--;let m=Math.max(c[d]?.clusterPosition??0,l[f]?.elementStartPos??0)||null,g,y=null;e?m===null||e.elementStartPos>=m?(g=e.elementEndPos,y=e):g=m:g=m??o.clusterSeekStartPos;let x=y?y.elementStartPos:g;for(;(o.elementEndPos===null||g<=o.elementEndPos-Ve)&&g<p;){if(y){let R=y.trackData.get(this.internalTrack.id);if(R&&R.startTimestamp>r)break;y=null}let b=o.clusterSummaries.get(g);if(b&&!b.trackIds.has(this.internalTrack.id)){g=b.elementEndPos;continue}let v=s.reader.requestSliceRange(g,Ve,it);if(N(v)&&(v=await v),!v)break;let _=g,A=Je(v);if(o.elementEndPos===null&&A&&xa.includes(A.id)){o.elementEndPos=_;break}if(!A||!Kn.includes(A.id)&&A.id!==C.Void){let R=await Sa(s.reader,_+1,Kn,Math.min(o.elementEndPos??1/0,_+rl));if(R){g=R;continue}else break}let T=A.id,w=A.size,E=v.filePos;if(T===C.Cluster){y=await s.readCluster(_,o),w=y.elementEndPos-E;let{blockIndex:R,correctBlockFound:k}=t(y);if(k)return{cluster:y,blockIndex:R};R!==-1&&(u=y,h=R)}w===void 0&&(M(T!==C.Cluster),w=(await Hr(s.reader,E,Ei,o.elementEndPos)).pos-E),g=E+w}if(m===null||u&&u.elementStartPos>=m)break;p=x,e=null}return u?{cluster:u,blockIndex:h}:null}},Wr=(n,e)=>n.timestamp+Math.floor(n.duration*e/n.frames.length),Aa=class extends qr{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return"video"}getCodec(){return this.internalTrack.info.codec}getCodedWidth(){return this.internalTrack.info.width}getCodedHeight(){return this.internalTrack.info.height}getSquarePixelWidth(){return this.internalTrack.info.squarePixelWidth}getSquarePixelHeight(){return this.internalTrack.info.squarePixelHeight}getTransformationMatrix(){let e=this.internalTrack.info,t=Rn(ac(e.horizontalScale,e.verticalScale),sc(e.rotation));return rc(t,e.width,e.height)}async getColorSpace(){let e=await this.getDecoderConfig();return e?{primaries:e.colorSpace?.primaries,transfer:e.colorSpace?.transfer,matrix:e.colorSpace?.matrix,fullRange:e.colorSpace?.fullRange}:this.internalTrack.info.colorSpace}async canBeTransparent(){return this.internalTrack.info.alphaMode||this.internalTrack.info.codec==="prores"&&(this.internalTrack.info.proresFormat==="ap4h"||this.internalTrack.info.proresFormat==="ap4x")}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{let e=this.internalTrack.codecPrivate,t=this.internalTrack.info.codec==="av1"&&e?Xn(e.subarray(4)):null,i=null;(this.internalTrack.info.codec==="vp9"||this.internalTrack.info.codec==="av1"&&!t||this.internalTrack.info.codec==="prores"||this.internalTrack.info.codec==="avc"&&!this.internalTrack.info.codecDescription||this.internalTrack.info.codec==="hevc"&&!this.internalTrack.info.codecDescription)&&(i=await this.getFirstPacket({})),this.internalTrack.info.codec==="av1"&&i&&(t=Xn(i.data));let a={width:this.internalTrack.info.width,height:this.internalTrack.info.height,codec:this.internalTrack.info.codec,codecDescription:this.internalTrack.info.codecDescription,colorSpace:this.internalTrack.info.colorSpace,avcType:1,avcCodecInfo:this.internalTrack.info.codec==="avc"&&i?Pr(i.data):null,hevcType:"hev1",hevcCodecInfo:this.internalTrack.info.codec==="hevc"&&i?Dr(i.data):null,vp9CodecInfo:this.internalTrack.info.codec==="vp9"&&i?Br(i.data):null,av1CodecInfo:t,proresCodecInfo:this.internalTrack.info.codec==="prores"&&i?Or(i.data):null,proresFormat:this.internalTrack.info.proresFormat};if(!Dn(this.internalTrack.info.colorSpace)){let o=Vr(a);this.internalTrack.info.colorSpace.primaries??=o.primaries,this.internalTrack.info.colorSpace.transfer??=o.transfer,this.internalTrack.info.colorSpace.matrix??=o.matrix,this.internalTrack.info.colorSpace.fullRange??=o.fullRange}let s={codec:zr(a),codedWidth:this.internalTrack.info.width,codedHeight:this.internalTrack.info.height,description:this.internalTrack.info.codecDescription??void 0,colorSpace:this.internalTrack.info.colorSpace};return(this.internalTrack.info.width!==this.internalTrack.info.squarePixelWidth||this.internalTrack.info.height!==this.internalTrack.info.squarePixelHeight)&&(s.displayAspectWidth=this.internalTrack.info.squarePixelWidth,s.displayAspectHeight=this.internalTrack.info.squarePixelHeight),s})():null}},Ta=class extends qr{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return"audio"}getCodec(){return this.internalTrack.info.codec}getNumberOfChannels(){return this.internalTrack.info.numberOfChannels}getSampleRate(){return this.internalTrack.info.sampleRate}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{if(this.internalTrack.info.codec==="dts"&&!this.internalTrack.info.dtsFormat){let e=await this.getFirstPacket({});this.internalTrack.info.dtsFormat=e&&Lr(e.data)}return{codec:Mi({codec:this.internalTrack.info.codec,codecDescription:this.internalTrack.info.codecDescription,aacCodecInfo:this.internalTrack.info.aacCodecInfo,dtsFormat:this.internalTrack.info.dtsFormat}),numberOfChannels:this.internalTrack.info.numberOfChannels,sampleRate:this.internalTrack.info.sampleRate,description:this.internalTrack.info.codecDescription??void 0}})():null}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Th=79764919,Mh=new Uint32Array(256);for(let n=0;n<256;n++){let e=n<<24;for(let t=0;t<8;t++)e=e&2147483648?e<<1^Th:e<<1;Mh[n]=e>>>0&4294967295}var Ma=(n,e,t)=>{let i=0,r=null;if(n.length>0)if(e.codec==="vorbis"){M(e.vorbisInfo);let a=e.vorbisInfo.modeBlockflags.length,o=(1<<pc(a-1))-1<<1,c=(n[0]&o)>>1;if(c>=e.vorbisInfo.modeBlockflags.length)throw new Error("Invalid mode number.");let l=t??e.vorbisInfo.blocksizes[0],u=e.vorbisInfo.modeBlockflags[c];if(r=e.vorbisInfo.blocksizes[u],u===1){let h=(o|1)+1,d=n[0]&h?1:0;l=e.vorbisInfo.blocksizes[d]}i=l+r>>2}else e.codec==="opus"&&(i=Ea(n).durationInSamples);return{durationInSamples:i,vorbisBlockSize:r}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var al=n=>n===0?null:n===1?192:n>=2&&n<=5?144*2**n:n===6?"uncommon-u8":n===7?"uncommon-u16":n>=8&&n<=15?2**n:null,ol=(n,e)=>{switch(n){case 0:return e;case 1:return 88200;case 2:return 176400;case 3:return 192e3;case 4:return 8e3;case 5:return 16e3;case 6:return 22050;case 7:return 24e3;case 8:return 32e3;case 9:return 44100;case 10:return 48e3;case 11:return 96e3;case 12:return"uncommon-u8";case 13:return"uncommon-u16";case 14:return"uncommon-u16-10";default:return null}},cl=n=>{let e=0,t=new se(Y(n,1));for(;t.readBits(1)===1;)e++;if(e===0)return t.readBits(7);let i=[],r=e-1,a=new se(Y(n,r)),s=8-e-1;for(let c=0;c<s;c++)i.unshift(t.readBits(1));for(let c=0;c<r;c++)for(let l=0;l<8;l++){let u=a.readBits(1);l<2||i.unshift(u)}return i.reduce((c,l,u)=>c+l*2**u,0)},ll=(n,e)=>{if(e==="uncommon-u16")return fe(n)+1;if(e==="uncommon-u8")return V(n)+1;if(typeof e=="number")return e;ze(e),M(!1)},ul=(n,e)=>e==="uncommon-u16"?fe(n):e==="uncommon-u16-10"?fe(n)*10:e==="uncommon-u8"?1e3*V(n):typeof e=="number"?e:null;/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */Bn();var Ra=0,Ia=1/0,je=class extends Ot{constructor(){super(),this._disposed=!1,this._refCount=0,this._usedForHls=!1,this._refFinalizationRegistry=null,this._sizePromise=null,this.onread=null,typeof FinalizationRegistry<"u"&&(this._refFinalizationRegistry=new FinalizationRegistry(e=>{e._decrementRefCount()}))}async getSizeOrNull(){if(this._disposed)throw new pe;return this._sizePromise??=(async()=>{let e=this._getFileSize();return e!==void 0||(await this._read(0,1,Ra,Ia),e=this._getFileSize(),M(e!==void 0)),e})()}async getSize(){if(this._disposed)throw new pe;let e=await this.getSizeOrNull();if(e===null)throw new Error("Cannot determine the size of an unsized source.");return e}slice(e,t){if(!Number.isInteger(e)||e<0)throw new TypeError("offset must be a non-negative integer.");if(t!==void 0&&(!Number.isInteger(t)||t<0))throw new TypeError("length, when provided, must be a non-negative integer.");return new Kr(this,e,t)}_dispatchRead(e,t){this.onread?.(e,t),this._emit("read",{start:e,end:t})}ref(){return new un(this)}_incrementRefCount(){this._refCount++}_decrementRefCount(){this._refCount--,this._refCount===0&&(this._dispose(),this._disposed=!0)}},un=class{constructor(e){if(this._freed=!1,e._disposed)throw new Error("Cannot ref a disposed source.");e._incrementRefCount(),e._refFinalizationRegistry?.register(this,e,this),this._source=e}get source(){if(!this._source)throw new Error("Can't get source; ref has already been freed.");return this._source}get freed(){return this._freed}free(){if(this._freed)throw new Error("Illegal operation: double free on SourceRef.");let e=this.source;M(e._refCount>0),e._decrementRefCount(),e._refFinalizationRegistry?.unregister(this),this._freed=!0,this._source=null}[Symbol.dispose](){this.freed||this.free()}},Ii=class extends je{constructor(e,t){if(typeof e!="string")throw new TypeError("rootPath must be a string.");if(typeof t!="function")throw new TypeError("requestHandler must be a function.");super(),this.rootPath=e,this.requestHandler=t}_resolveRequest(e){let t=this.requestHandler(e),i=r=>{if(!(r instanceof je||r instanceof un))throw new TypeError("requestHandler must return or resolve to a Source or SourceRef.");let a=r instanceof je?r.ref():r;return a.source._usedForHls||=this._usedForHls,a};return N(t)?t.then(i):i(t)}},ka=(n,e)=>n.path===e.path;var hl=typeof FinalizationRegistry<"u"?new FinalizationRegistry(n=>{n.cancel().catch(()=>{})}):null,ki=class extends je{constructor(e,t={}){if(!(e instanceof Blob))throw new TypeError("blob must be a Blob.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(t.maxCacheSize!==void 0&&(!Un(t.maxCacheSize)||t.maxCacheSize<0))throw new TypeError("options.maxCacheSize, when provided, must be a non-negative number.");if(t.useStreamReader!==void 0&&typeof t.useStreamReader!="boolean")throw new TypeError("options.useStreamReader, when provided, must be a boolean.");if(t.handleUnhandledError!==void 0&&typeof t.handleUnhandledError!="function")throw new TypeError("options.handleUnhandledError, when provided, must be a function.");super(),this._readers=new WeakMap,this._blob=e,this._options=t,this._orchestrator=new Ca({maxCacheSize:t.maxCacheSize??8*2**20,maxWorkerCount:4,runWorker:this._runWorker.bind(this),onIdleWorkerRemoved:i=>{let r=this._readers.get(i);r&&(this._readers.delete(i),hl?.unregister(i),r.cancel().catch(()=>{}))},prefetchProfile:Rh.fileSystem,handleUnhandledError:t.handleUnhandledError}),this._orchestrator.fileSize=e.size}_getFileSize(){return this._orchestrator.fileSize}_read(e,t,i,r){return this._orchestrator.read(e,t,i,r)}async _runWorker(e){M(e.strictTarget);let t=this._readers.get(e);for(t===void 0&&("stream"in this._blob&&!St()&&this._options.useStreamReader!==!1?(t=this._blob.slice(e.currentPos).stream().getReader(),hl?.register(e,t,e)):t=null,this._readers.set(e,t));e.currentPos<e.targetPos&&!e.aborted;)if(t){let{done:i,value:r}=await t.read();if(i)throw this._orchestrator.onWorkerFinished(e),new Error("Blob reader stopped unexpectedly before all requested data was read.");if(e.aborted)break;this._dispatchRead(e.currentPos,e.currentPos+r.length),this._orchestrator.supplyWorkerData(e,r)}else{let i=await this._blob.slice(e.currentPos,e.targetPos).arrayBuffer();if(e.aborted)break;this._dispatchRead(e.currentPos,e.currentPos+i.byteLength),this._orchestrator.supplyWorkerData(e,new Uint8Array(i))}this._orchestrator.signalWorkerStoppedRunning(e),e.aborted&&await t?.cancel().catch(()=>{})}_dispose(){this._orchestrator.dispose()}},Eh=.5*2**20;var Ch=null;typeof FinalizationRegistry<"u"&&(Ch=new FinalizationRegistry(n=>{n.close()}));var Rh={none:(n,e)=>({start:n,end:e}),fileSystem:(n,e)=>(n=Math.floor((n-65536)/65536)*65536,e=Math.ceil((e+65536)/65536)*65536,{start:n,end:e}),network:(n,e,t)=>{n=Math.max(0,Math.floor((n-65536)/65536)*65536);for(let r of t){let s=Math.max((r.startPos+r.targetPos)/2,r.targetPos-8388608);if(br(n,e,s,r.targetPos)){let o=r.targetPos-r.startPos,c=Math.ceil((o+1)/8388608)*8388608,l=2**Math.ceil(Math.log2(o+1)),u=Math.min(l,c);e=Math.max(e,r.startPos+u)}}return e=Math.max(e,n+Eh),{start:n,end:e}}},Ca=class{constructor(e){this.options=e,this.fileSize=null,this.nextAge=0,this.workers=[],this.cache=[],this.currentCacheSize=0,this.disposed=!1,this.queuedReads=[]}read(e,t,i,r){M(!this.disposed);let a=this.options.prefetchProfile(e,t,this.workers),s=Math.max(a.start,i),o=Math.min(a.end,this.fileSize??1/0,r);M(s<=e&&t<=o);let c=null,l=re(this.cache,e,_=>_.start),u=l!==-1?this.cache[l]:null;u&&u.start<=e&&t<=u.end&&(u.age=this.nextAge++,c={bytes:u.bytes,view:u.view,offset:u.start});let h=re(this.cache,s,_=>_.start),d=c?null:new Uint8Array(t-e),f=0,p=s,m=[];if(h!==-1){for(let _=h;_<this.cache.length;_++){let A=this.cache[_];if(A.start>=o)break;if(A.end<=s)continue;let T=Math.max(s,A.start),w=Math.min(o,A.end);if(M(T<=w),p<T&&m.push({start:p,end:T}),p=w,d){let E=Math.max(e,A.start),R=Math.min(t,A.end);if(E<R){let k=E-e;d.set(A.bytes.subarray(E-A.start,R-A.start),k),k===f&&(f=R-e)}}A.age=this.nextAge++}p<o&&m.push({start:p,end:o})}else m.push({start:s,end:o});if(d&&f>=d.length&&(c={bytes:d,view:$(d),offset:e}),m.length===0)return M(c),c;let{promise:g,resolve:y,reject:x}=be(),b=[];for(let _ of m){let A=Math.max(e,_.start),T=Math.min(t,_.end);A===_.start&&T===_.end?b.push(_):A<T&&b.push({start:A,end:T})}let v=d&&{start:e,bytes:d,holes:b,resolve:y,reject:x};e:for(let _ of m){for(let w of this.workers)if(this.checkHoleAgainstWorker(w,_,v?[v]:[])){this.checkQueuedReadsAgainstWorker(w);continue e}let A=_.end<o||this.fileSize!==null,T=this.createWorker(_.start,_.end,A);if(T)v&&(T.pendingSlices=[v]),this.runWorker(T);else{let w=re(this.queuedReads,_.start,R=>R.hole.start),E=w!==-1?this.queuedReads[w]:null;for(E&&_.start<=E.hole.end?(E.hole.end=Math.max(E.hole.end,_.end),E.strictTarget&&=A,v&&E.pendingSlices.push(v)):(w++,E={hole:{start:_.start,end:_.end},strictTarget:A,pendingSlices:v?[v]:[],age:this.nextAge++},this.queuedReads.splice(w,0,E));w+1<this.queuedReads.length;){let R=this.queuedReads[w+1];if(R.hole.start>E.hole.end)break;E.hole.end=Math.max(E.hole.end,R.hole.end),E.pendingSlices.push(...R.pendingSlices),E.strictTarget&&=R.strictTarget,E.age=Math.min(E.age,R.age),this.queuedReads.splice(w+1,1)}}}return c?g.catch(_=>{if(!this.disposed)if(this.options.handleUnhandledError)this.options.handleUnhandledError(_);else throw _}):(M(d),c=g.then(_=>_&&{bytes:_,view:$(_),offset:e})),c}checkHoleAgainstWorker(e,t,i){if(br(t.start-131072,t.start,e.currentPos,e.targetPos)){e.targetPos=Math.max(e.targetPos,t.end);for(let a=0;a<i.length;a++){let s=i[a];e.pendingSlices.includes(s)||e.pendingSlices.push(s)}return e.running||this.runWorker(e),!0}return!1}checkQueuedReadsAgainstWorker(e){let t=!1;for(let i=0;i<this.queuedReads.length;i++){let r=this.queuedReads[i];if(this.checkHoleAgainstWorker(e,r.hole,r.pendingSlices))this.queuedReads.splice(i,1),i--,t=!0;else if(t)break}}createWorker(e,t,i){if(this.workers.length>=this.options.maxWorkerCount){let a=null,s=null;for(let o=0;o<this.workers.length;o++){let c=this.workers[o];!c.running&&c.pendingSlices.length===0&&(!a||c.age<a.age)&&(s=o,a=c)}if(a)M(s!==null),M(a.pendingSlices.length===0),this.workers.splice(s,1),this.options.onIdleWorkerRemoved?.(a);else return null}let r={startPos:e,currentPos:e,targetPos:t,strictTarget:i,running:!1,aborted:this.disposed,pendingSlices:[],age:this.nextAge++};return this.workers.push(r),r}runWorker(e){M(!e.running),M(e.currentPos<e.targetPos),e.running=!0,e.age=this.nextAge++,this.options.runWorker(e).catch(t=>{if(e.running=!1,e.pendingSlices.length>0)e.pendingSlices.forEach(i=>i.reject(t)),e.pendingSlices.length=0;else if(!e.aborted&&!this.disposed)if(this.options.handleUnhandledError)this.options.handleUnhandledError(t);else throw t}).finally(()=>{if(!e.running&&this.queuedReads.length>0){let t=0;for(let a=1;a<this.queuedReads.length;a++)this.queuedReads[a].age<this.queuedReads[t].age&&(t=a);let i=this.queuedReads[t],r=this.createWorker(i.hole.start,i.hole.end,i.strictTarget);if(!r)return;this.queuedReads.splice(t,1),r.pendingSlices=i.pendingSlices,this.runWorker(r)}})}supplyWorkerData(e,t){M(!e.aborted);let i=e.currentPos,r=i+t.length;this.insertIntoCache({start:i,end:r,bytes:t,view:$(t),age:this.nextAge++}),e.currentPos+=t.length,e.currentPos>e.targetPos&&(e.targetPos=e.currentPos,this.checkQueuedReadsAgainstWorker(e));for(let a=0;a<e.pendingSlices.length;a++){let s=e.pendingSlices[a],o=Math.max(i,s.start),c=Math.min(r,s.start+s.bytes.length);o<c&&s.bytes.set(t.subarray(o-i,c-i),o-s.start);for(let l=0;l<s.holes.length;l++){let u=s.holes[l];i<=u.start&&r>u.start&&(u.start=r),u.end<=u.start&&(s.holes.splice(l,1),l--)}s.holes.length===0&&(s.resolve(s.bytes),e.pendingSlices.splice(a,1),a--)}for(let a=0;a<this.workers.length;a++){let s=this.workers[a];e===s||s.running||br(i,r,s.currentPos,s.targetPos)&&(this.workers.splice(a,1),this.options.onIdleWorkerRemoved?.(s),a--)}}supplyFileSize(e){M(this.fileSize===null),this.fileSize=e;for(let t of this.workers){t.targetPos=Math.min(t.targetPos,e),t.strictTarget=!0;for(let i=0;i<t.pendingSlices.length;i++){let r=t.pendingSlices[i];for(let a of r.holes)if(a.end>e){r.resolve(null),t.pendingSlices.splice(i,1),i--;break}}}for(let t=0;t<this.queuedReads.length;t++){let i=this.queuedReads[t];for(let r=0;r<i.pendingSlices.length;r++){let a=i.pendingSlices[r];a.start+a.bytes.length>e&&(a.resolve(null),i.pendingSlices.splice(r,1),r--)}i.hole.start>=e?(this.queuedReads.splice(t,1),t--):(i.hole.end=Math.min(i.hole.end,e),i.strictTarget=!0)}}signalWorkerStoppedRunning(e){e.running=!1,e.aborted||(e.pendingSlices.length=0)}onWorkerFinished(e){let t=this.workers.indexOf(e);M(t!==-1),e.running=!1,this.workers.splice(t,1),this.options.onIdleWorkerRemoved?.(e),this.fileSize===null&&this.supplyFileSize(e.currentPos);for(let i of e.pendingSlices)i.start+i.bytes.length>e.currentPos&&i.resolve(null)}insertIntoCache(e){if(this.options.maxCacheSize===0)return;let t=re(this.cache,e.start,i=>i.start)+1;if(t>0){let i=this.cache[t-1];if(i.end>=e.end)return;if(i.end>e.start){let r=new Uint8Array(e.end-i.start);r.set(i.bytes,0),r.set(e.bytes,e.start-i.start),this.currentCacheSize+=e.end-i.end,i.bytes=r,i.view=$(r),i.end=e.end,t--,e=i}else this.cache.splice(t,0,e),this.currentCacheSize+=e.bytes.length}else this.cache.splice(t,0,e),this.currentCacheSize+=e.bytes.length;for(let i=t+1;i<this.cache.length;i++){let r=this.cache[i];if(e.end<=r.start)break;if(e.end>=r.end){this.cache.splice(i,1),this.currentCacheSize-=r.bytes.length,i--;continue}let a=new Uint8Array(r.end-e.start);a.set(e.bytes,0),a.set(r.bytes,r.start-e.start),this.currentCacheSize-=e.end-r.start,e.bytes=a,e.view=$(a),e.end=r.end,this.cache.splice(i,1);break}for(;this.currentCacheSize>this.options.maxCacheSize;){let i=0,r=this.cache[0];for(let a=1;a<this.cache.length;a++){let s=this.cache[a];s.age<r.age&&(i=a,r=s)}if(this.currentCacheSize-r.bytes.length<=this.options.maxCacheSize)break;this.cache.splice(i,1),this.currentCacheSize-=r.bytes.length}}dispose(){for(let e of this.workers){for(let t of e.pendingSlices)t.reject(new pe);e.pendingSlices.length=0,e.aborted=!0,e.running||this.options.onIdleWorkerRemoved?.(e)}for(let e of this.queuedReads)for(let t of e.pendingSlices)t.reject(new pe);this.workers.length=0,this.cache.length=0,this.queuedReads.length=0,this.disposed=!0}};var Kr=class extends je{constructor(e,t,i){if(super(),this._ref=null,this._removeReadListener=null,e._disposed)throw new Error("Cannot create a slice of a disposed source.");this._baseSource=e,this._offset=t,this._length=i??null}_getFileSize(){if(this._length!==null)return this._length;let e=this._baseSource._getFileSize();return e==null?e:Math.max(e-this._offset,0)}_read(e,t,i,r){if(this._length!==null&&t>this._length)return null;let a=this._baseSource._getFileSize(),s=typeof a=="number"&&this._offset+t>a?null:this._baseSource._read(this._offset+e,this._offset+t,this._offset+i,this._offset+Math.min(r,this._length??1/0)),o=c=>{if(!c){if(this._length!==null){let l=this._offset+this._length;throw new Error(`Underlying data too short, expected a length of at least ${l} bytes.`)}return null}return c.offset-=this._offset,c};return N(s)?s.then(o):o(s)}_dispose(){this._ref?.free(),this._removeReadListener?.()}ref(){return this._ref||(this._ref=this._baseSource.ref(),this._removeReadListener=this._baseSource.on("read",({start:e,end:t})=>{let i=Math.max(e-this._offset,0),r=Math.min(t-this._offset,this._length??1/0);i<r&&this._dispatchRead(i,r)})),super.ref()}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var hn=class{constructor(){this._isIsobmff=!1}},Pi=class extends hn{constructor(){super(...arguments),this._isIsobmff=!0}async _findMajorBrand(e){let t=0;for(let i=0;i<10;i++){let r=e._reader.requestSlice(t,8);if(N(r)&&(r=await r),!r)return null;let a=P(r),s=8;if(a===1){let c=e._reader.requestSlice(t+8,8);if(N(c)&&(c=await c),!c)return null;a=Me(c),s=16}if(a<s)return null;let o=Ge(r,4);if(o==="ftyp"||o==="styp"){let c=e._reader.requestSlice(t+s,4);return N(c)&&(c=await c),c?{majorBrand:Ge(c,4)}:null}else{if(o==="moof"||o==="sidx"||o==="moov"||o==="mdat")return{majorBrand:null};if(o==="emsg"||o==="prft"||o==="free"||o==="skip"||o==="wide")t+=a;else return null}}return null}_createDemuxer(e){return new Er(e)}get supportsTimestampedMediaData(){return!0}},$r=class extends Pi{async _getMatchPosition(e){let t=await this._findMajorBrand(e);return t&&t.majorBrand!=="qt  "?0:null}get name(){return"MP4"}get mimeType(){return"video/mp4"}},Zr=class extends Pi{async _getMatchPosition(e){return(await this._findMajorBrand(e))?.majorBrand==="qt  "?0:null}get name(){return"QuickTime File Format"}get mimeType(){return"video/quicktime"}},Di=class extends hn{async isSupportedEBMLOfDocType(e,t){let i=e._reader.requestSlice(0,it);if(N(i)&&(i=await i),!i)return!1;let r=_a(i);if(r===null||r<1||r>8||X(i,r)!==C.EBML)return!1;let s=va(i);if(typeof s!="number")return!1;let o=e._reader.requestSlice(i.filePos,s);if(N(o)&&(o=await o),!o)return!1;let c=i.filePos;for(;o.filePos<=c+s-Ve;){let l=Je(o);if(!l)break;let{id:u,size:h}=l,d=o.filePos;if(h===void 0||d+h>c+s||h>8&&u!==C.DocType)return!1;switch(u){case C.EBMLReadVersion:if(X(o,h)!==1)return!1;break;case C.DocType:if(Ht(o,h)!==t)return!1;break;case C.DocTypeReadVersion:if(X(o,h)>4)return!1;break}o.filePos=d+h}return!0}async _getMatchPosition(e){return await this.isSupportedEBMLOfDocType(e,"matroska")?0:null}_createDemuxer(e){return new Gr(e)}get name(){return"Matroska"}get mimeType(){return"video/x-matroska"}get supportsTimestampedMediaData(){return!0}},Jr=class extends Di{async _getMatchPosition(e){return await this.isSupportedEBMLOfDocType(e,"webm")?0:null}get name(){return"WebM"}get mimeType(){return"video/webm"}};var Pa=new $r,Da=new Zr,Fa=new Di,Ba=new Jr;var dl=(n,e)=>{if(!n||typeof n!="object")throw new TypeError(`${e}, when provided, must be an object.`);if(n.isobmff!==void 0){if(!n.isobmff||typeof n.isobmff!="object")throw new TypeError(`${e}.isobmff, when provided, must be an object.`);if(n.isobmff.resolveKeyId!==void 0&&typeof n.isobmff.resolveKeyId!="function")throw new TypeError(`${e}.isobmff.resolveKeyId, when provided, must be a function.`)}if(n.hls!==void 0){if(!n.hls||typeof n.hls!="object")throw new TypeError(`${e}.hls, when provided, must be an object.`);if(n.hls.offsetTimestampsByDateTime!==void 0&&typeof n.hls.offsetTimestampsByDateTime!="boolean")throw new TypeError(`${e}.hls.offsetTimestampsByDateTime, when provided, must be a boolean.`)}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Ih=function(n,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var i,r;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");i=e[Symbol.asyncDispose]}if(i===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");i=e[Symbol.dispose],t&&(r=i)}if(typeof i!="function")throw new TypeError("Object not disposable.");r&&(i=function(){try{r.call(this)}catch(a){return Promise.reject(a)}}),n.stack.push({value:e,dispose:i,async:t})}else t&&n.stack.push({async:!0});return e},kh=(function(n){return function(e){function t(s){e.error=e.hasError?new n(s,e.error,"An error was suppressed during disposal."):s,e.hasError=!0}var i,r=0;function a(){for(;i=e.stack.pop();)try{if(!i.async&&r===1)return r=0,e.stack.push(i),Promise.resolve().then(a);if(i.dispose){var s=i.dispose.call(i.value);if(i.async)return r|=2,Promise.resolve(s).then(a,function(o){return t(o),a()})}else r|=1}catch(o){t(o)}if(r===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return a()}})(typeof SuppressedError=="function"?SuppressedError:function(n,e,t){var i=new Error(t);return i.name="SuppressedError",i.error=n,i.suppressed=e,i});Bn();var fl=-1/0,pl=-1/0,Ni=null;typeof FinalizationRegistry<"u"&&(Ni=new FinalizationRegistry(n=>{let e=performance.now();n.type==="video"?(e-fl>=1e3&&(q._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."),fl=e),typeof VideoFrame<"u"&&n.data instanceof VideoFrame&&n.data.close()):(e-pl>=1e3&&(q._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."),pl=e),typeof AudioData<"u"&&n.data instanceof AudioData&&n.data.close())}));var Rt=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}},Oa=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],Ph=new Set(Oa),Jn=class n{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180===0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180===0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc(ht*this.timestamp)}get microsecondDuration(){return Math.trunc(ht*this.duration)}get hasAlpha(){return this.format&&this.format.includes("A")}constructor(e,t){if(this._closed=!1,e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e)){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.format===void 0||!Ph.has(t.format))throw new TypeError("init.format must be one of: "+Oa.join(", "));if(!Number.isInteger(t.codedWidth)||t.codedWidth<=0)throw new TypeError("init.codedWidth must be a positive integer.");if(!Number.isInteger(t.codedHeight)||t.codedHeight<=0)throw new TypeError("init.codedHeight must be a positive integer.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.layout!==void 0){if(!Array.isArray(t.layout))throw new TypeError("init.layout, when provided, must be an array.");for(let s of t.layout){if(!s||typeof s!="object"||Array.isArray(s))throw new TypeError("Each entry in init.layout must be an object.");if(!Number.isInteger(s.offset)||s.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(s.stride)||s.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}let a=Li(t.format).length;if(t.layout.length!==a)throw new TypeError(`init.layout must have ${a} entries for format ${t.format}.`)}if(t.visibleRect!==void 0&&Ua(t.visibleRect),t.displayWidth!==void 0&&(!Number.isInteger(t.displayWidth)||t.displayWidth<=0))throw new TypeError("init.displayWidth, when provided, must be a positive integer.");if(t.displayHeight!==void 0&&(!Number.isInteger(t.displayHeight)||t.displayHeight<=0))throw new TypeError("init.displayHeight, when provided, must be a positive integer.");if(t.displayWidth!==void 0!=(t.displayHeight!==void 0))throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");this.format=t.format,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0;let i=t.layout??Bh(t.format,t.codedWidth,t.codedHeight),r=t.colorSpace??null;r===null&&(this.format==="RGBA"||this.format==="RGBX"||this.format==="BGRA"||this.format==="BGRX"?r={primaries:"bt709",transfer:"iec61966-2-1",matrix:"rgb",fullRange:!0}:r={primaries:"bt709",transfer:"bt709",matrix:"bt709",fullRange:!1}),this.visibleRect={left:t.visibleRect?.left??0,top:t.visibleRect?.top??0,width:t.visibleRect?.width??t.codedWidth,height:t.visibleRect?.height??t.codedHeight},t.displayWidth!==void 0?(this.squarePixelWidth=this.rotation%180===0?t.displayWidth:t.displayHeight,this.squarePixelHeight=this.rotation%180===0?t.displayHeight:t.displayWidth):(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height),this._data=t._doNotCopy?xe(e):xe(e).slice(),this._layout=i,this.colorSpace=new Oi(r)}else if(typeof VideoFrame<"u"&&e instanceof VideoFrame){if(e.codedWidth===0)throw new TypeError("data must not be a closed VideoFrame.");if(t?.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t?.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(t?.timestamp!==void 0&&!Number.isFinite(t?.timestamp))throw new TypeError("init.timestamp, when provided, must be a number.");if(t?.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");t?.visibleRect!==void 0&&Ua(t.visibleRect),this._data=e,this._layout=null,this.format=e.format,this.visibleRect={left:e.visibleRect?.x??0,top:e.visibleRect?.y??0,width:e.visibleRect?.width??e.codedWidth,height:e.visibleRect?.height??e.codedHeight},this.rotation=t?.rotation??0,this.flip=t?.flip??!1,this.squarePixelWidth=e.displayWidth,this.squarePixelHeight=e.displayHeight,this.timestamp=t?.timestamp??e.timestamp/1e6,this.duration=t?.duration??(e.duration??0)/1e6;let{primaries:i,transfer:r,matrix:a,fullRange:s}=e.colorSpace;this.colorSpace=new Oi({primaries:i!==null&&i in In?i:null,transfer:r!==null&&r in kn?r:null,matrix:a!==null&&a in Pn?a:null,fullRange:s})}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof SVGImageElement<"u"&&e instanceof SVGImageElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(t.visibleRect!==void 0&&Ua(t.visibleRect),typeof VideoFrame<"u")return new n(new VideoFrame(e,{timestamp:Math.trunc(t.timestamp*ht),duration:Math.trunc((t.duration??0)*ht)||void 0,visibleRect:t.visibleRect&&{x:t.visibleRect.left,y:t.visibleRect.top,width:t.visibleRect.width,height:t.visibleRect.height}}),t);let i=0,r=0;if("naturalWidth"in e?(i=e.naturalWidth,r=e.naturalHeight):"videoWidth"in e?(i=e.videoWidth,r=e.videoHeight):"width"in e&&(i=Number(e.width),r=Number(e.height)),!i||!r)throw new TypeError("Could not determine dimensions.");let a=t.visibleRect??{left:0,top:0,width:i,height:r},s=new OffscreenCanvas(a.width,a.height),o=s.getContext("2d",{alpha:bi(),willReadFrequently:!0});if(!o)throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");o.drawImage(e,-a.left,-a.top),this._data=s,this._layout=null,this.format="RGBX",this.visibleRect={left:0,top:0,width:a.width,height:a.height},this.squarePixelWidth=a.width,this.squarePixelHeight=a.height,this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=new Oi({matrix:"rgb",primaries:"bt709",transfer:"iec61966-2-1",fullRange:!0})}else if(e instanceof Rt){if(!t||typeof t!="object")throw new TypeError("init must be an object.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("init.flip, when provided, must be a boolean.");if(!Number.isFinite(t.timestamp))throw new TypeError("init.timestamp must be a number.");if(t.duration!==void 0&&(!Number.isFinite(t.duration)||t.duration<0))throw new TypeError("init.duration, when provided, must be a non-negative number.");if(this.format=e.getFormat(),this.format!==null&&!Oa.includes(this.format))throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");if(this.visibleRect={left:0,top:0,width:e.getCodedWidth(),height:e.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw new TypeError("getCodedWidth() must return a positive integer.");if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw new TypeError("getCodedHeight() must return a positive integer.");if(this.squarePixelWidth=e.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw new TypeError("getSquarePixelWidth() must return a positive integer.");if(this.squarePixelHeight=e.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw new TypeError("getSquarePixelHeight() must return a positive integer.");this.rotation=t.rotation??0,this.flip=t.flip??!1,this.timestamp=t.timestamp,this.duration=t.duration??0,this.colorSpace=e.getColorSpace(),this._data=e,e._referenceCount++}else throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");this.encodeOptions=t?.encodeOptions??{},this.pixelAspectRatio=vi({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),Ni?.register(this,{type:"video",data:this._data},this)}clone(){if(this._closed)throw new Error("VideoSample is closed.");return M(this._data!==null),this._data instanceof Rt?new n(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):Bi(this._data)?new n(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(M(this._layout),new n(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new n(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||(Ni?.unregister(this),this._data instanceof Rt?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):Bi(this._data)?this._data.close():this._data=null,this._closed=!0)}allocationSize(e={}){if(yl(e),this._closed)throw new Error("VideoSample is closed.");if((e.format??this.format)==null)throw new Error("Cannot get allocation size when format is null.");return Bi(this._data)?this._data.allocationSize(e):xl(this,e).allocationSize}async copyTo(e,t={}){if(!fr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(yl(t),this._closed)throw new Error("VideoSample is closed.");if((t.format??this.format)==null)throw new Error("Cannot copy video sample data when format is null.");if(M(this._data!==null),Bi(this._data))return this._data.copyTo(e,t);if(t.format&&!["RGBA","RGBX","BGRA","BGRX"].includes(this.format)&&["RGBA","RGBX","BGRA","BGRX"].includes(t.format))if(this._data instanceof Rt){let l={stack:[],error:void 0,hasError:!1};try{let u=Ih(l,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},t.colorSpace??"srgb"),!1);if(!(u instanceof n))throw new TypeError("toRgbSample() must return a VideoSample.");if(!["RGBA","RGBX","BGRA","BGRX"].includes(u.format))throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${u.format}' instead.`);return await u.copyTo(e,t)}catch(u){l.error=u,l.hasError=!0}finally{kh(l)}}else{if(typeof VideoFrame>"u")throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");let l=this.toVideoFrame();try{return await l.copyTo(e,t)}finally{l.close()}}let i=xl(this,t);M(this.format);let r=xe(e);if(r.byteLength<i.allocationSize)throw new TypeError(`Destination buffer too small. Required: ${i.allocationSize}, Available: ${r.byteLength}`);let a=Li(this.format),s;if(this._data instanceof Rt){let l=this._data.getDataPlanes();if(N(l)&&(l=await l),!Array.isArray(l)||l.some(u=>!(u.data instanceof Uint8Array)||!Number.isInteger(u.stride)||u.stride<0))throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');s=l}else if(this._data instanceof Uint8Array)M(this._layout),M(this._layout.length===a.length),s=this._layout.map((l,u)=>{let h=Math.ceil((this.visibleRect.top+this.visibleRect.height)/a[u].heightDivisor);return{data:this._data.subarray(l.offset,l.offset+l.stride*h),stride:l.stride}});else{let u=this._data.getContext("2d");M(u);let h=u.getImageData(0,0,this.codedWidth,this.codedHeight);s=[{data:xe(h.data),stride:4*this.codedWidth}]}let o=[],c=a.length;for(let l=0;l<c;l++){let u=i.computedLayouts[l],h=s[l].stride,d=s[l].data,f=u.sourceTop*h;f+=u.sourceLeftBytes;let p=u.destinationOffset,m=u.sourceWidthBytes,g={offset:p,stride:u.destinationStride};for(let y=0;y<u.sourceHeight;y++){if(f+m>d.byteLength)throw new Error("Source buffer OOB read.");if(p+m>r.byteLength)throw new Error("Destination buffer OOB write.");let x=d.subarray(f,f+m);r.set(x,p),f+=h,p+=u.destinationStride}o.push(g)}if(t.format!==void 0){let l=this.format.startsWith("RGB")!==t.format.startsWith("RGB"),u=this.format.includes("X")&&t.format.includes("A");if(l||u){let h=i.computedLayouts[0];for(let d=0;d<h.sourceHeight;d++){let f=h.destinationOffset+d*h.destinationStride,p=f+h.sourceWidthBytes;for(let m=f;m<p;m+=4){if(l){let g=r[m],y=r[m+2];r[m]=y,r[m+2]=g}u&&(r[m+3]=255)}}}}return o}toVideoFrame(){if(this._closed)throw new Error("VideoSample is closed.");M(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Rt){if(this.format===null)throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");let t=this._data.getDataPlanes();if(N(t))throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");let i=t.reduce((o,c)=>o+c.data.byteLength,0),r=new Uint8Array(i),a=0,s=[];for(let o of t)r.set(o.data,a),s.push(a),a+=o.data.byteLength;return new VideoFrame(r,{format:this.format,layout:t.map((o,c)=>({offset:s[c],stride:o.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}else return Bi(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(M(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,t,i,r,a,s,o,c,l){let u=0,h=0,d=this.displayWidth,f=this.displayHeight,p=0,m=0,g=this.displayWidth,y=this.displayHeight;if(s!==void 0?(u=t,h=i,d=r,f=a,p=s,m=o,c!==void 0?(g=c,y=l):(g=d,y=f)):(p=t,m=i,r!==void 0&&(g=r,y=a)),!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!Number.isFinite(u))throw new TypeError("sx must be a number.");if(!Number.isFinite(h))throw new TypeError("sy must be a number.");if(!Number.isFinite(d)||d<0)throw new TypeError("sWidth must be a non-negative number.");if(!Number.isFinite(f)||f<0)throw new TypeError("sHeight must be a non-negative number.");if(!Number.isFinite(p))throw new TypeError("dx must be a number.");if(!Number.isFinite(m))throw new TypeError("dy must be a number.");if(!Number.isFinite(g)||g<0)throw new TypeError("dWidth must be a non-negative number.");if(!Number.isFinite(y)||y<0)throw new TypeError("dHeight must be a non-negative number.");if(this._closed)throw new Error("VideoSample is closed.");({sx:u,sy:h,sWidth:d,sHeight:f}=this._unmapSourceRegion(u,h,d,f,this.rotation,this.flip));let x=this.toCanvasImageSource();e.save();let b=p+g/2,v=m+y/2;e.translate(b,v),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let _=this.rotation%180===0?1:g/y;e.scale(1/_,_),e.drawImage(x,u,h,d,f,-g/2,-y/2,g,y),e.restore()}drawWithFit(e,t){if(!(typeof CanvasRenderingContext2D<"u"&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<"u"&&e instanceof OffscreenCanvasRenderingContext2D))throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!["fill","contain","cover"].includes(t.fit))throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");t.crop!==void 0&&es(t.crop,"options.");let i=e.canvas.width,r=e.canvas.height,a=t.rotation??this.rotation,s=t.flip??this.flip,[o,c]=a%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],l=t.crop;l&&(l=Qr(l,o,c));let u,h,d,f,{sx:p,sy:m,sWidth:g,sHeight:y}=this._unmapSourceRegion(l?.left??0,l?.top??0,l?.width??o,l?.height??c,a,s);if(t.fit==="fill")u=0,h=0,d=i,f=r;else{let[v,_]=l?[l.width,l.height]:[o,c],A=t.fit==="contain"?Math.min(i/v,r/_):Math.max(i/v,r/_);d=v*A,f=_*A,u=(i-d)/2,h=(r-f)/2}let x=this.toCanvasImageSource();e.save();let b=a%180===0?1:d/f;e.translate(i/2,r/2),s&&e.scale(-1,1),e.rotate(a*Math.PI/180),e.scale(1/b,b),e.translate(-i/2,-r/2),e.drawImage(x,p,m,g,y,u,h,d,f),e.restore()}_unmapSourceRegion(e,t,i,r,a,s){return s&&(e=(a%180===0?this.squarePixelWidth:this.squarePixelHeight)-e-i),a===90?[e,t,i,r]=[t,this.squarePixelHeight-e-i,r,i]:a===180?[e,t]=[this.squarePixelWidth-e-i,this.squarePixelHeight-t-r]:a===270&&([e,t,i,r]=[this.squarePixelWidth-t-r,e,r,i]),{sx:e,sy:t,sWidth:i,sHeight:r}}_drawWithFitAndMipmapping(e,t,i){let r=e.width,a=e.height,[s,o]=i.rotation%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=i.crop?i.crop.width:s,l=i.crop?i.crop.height:o,u=0;2*r<c&&2*a<l&&(u=Math.floor(Math.log2(Math.min(c/r,l/a))));let h=r*2**u,d=a*2**u,{canvas:f,context:p,isNew:m}=u>0?gl(h,d):{canvas:e,context:t,isNew:i.targetIsFresh};p.imageSmoothingQuality="high",i.fillBlack?(p.fillStyle="black",p.fillRect(0,0,h,d)):m||p.clearRect(0,0,h,d),this.drawWithFit(p,{fit:i.fit,rotation:i.rotation,flip:i.flip,crop:i.crop}),p.globalCompositeOperation="copy";for(let g=u;g>1;g--){let y=r*2**g,x=a*2**g;p.drawImage(f,0,0,y,x,0,0,y/2,x/2)}p.globalCompositeOperation="source-over",u>0&&(t.imageSmoothingQuality="high",t.globalCompositeOperation="copy",t.drawImage(f,0,0,2*r,2*a,0,0,r,a),t.globalCompositeOperation="source-over")}toCanvasImageSource(){if(this._closed)throw new Error("VideoSample is closed.");if(M(this._data!==null),this._data instanceof Rt||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}else return this._data}async transform(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.width!==void 0&&(!Number.isInteger(e.width)||e.width<=0))throw new TypeError("options.width, when provided, must be a positive integer.");if(e.height!==void 0&&(!Number.isInteger(e.height)||e.height<=0))throw new TypeError("options.height, when provided, must be a positive integer.");if(e.roundDimensionsTo!==void 0&&(!Number.isInteger(e.roundDimensionsTo)||e.roundDimensionsTo<=0))throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");if(e.fit!==void 0&&!["fill","contain","cover"].includes(e.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(e.width!==void 0&&e.height!==void 0&&e.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(e.rotate!==void 0&&![0,90,180,270].includes(e.rotate))throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");if(e.flip!==void 0&&typeof e.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(e.crop!==void 0&&es(e.crop,"options."),e.alpha!==void 0&&!["keep","discard"].includes(e.alpha))throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");let{rotation:t,flip:i}=oc(this.rotation,this.flip,e.rotate??0,e.flip??!1),[r,a]=t%180===0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],s=e.crop;s&&(s=Qr(s,r,a));let o=s?s.width:r,c=s?s.height:a,l=o/c,u,h;e.width!==void 0&&e.height===void 0?(u=e.width,h=u/l):e.width===void 0&&e.height!==void 0?(h=e.height,u=h*l):e.width!==void 0&&e.height!==void 0?(u=e.width,h=e.height):(u=o,h=c),u=gr(u,e.roundDimensionsTo??1),h=gr(h,e.roundDimensionsTo??1);let d={width:u,height:h,fit:e.fit??"fill",rotation:t,flip:i,crop:s??{left:0,top:0,width:r,height:a},alpha:e.alpha??"keep"};for(let g of Dh){let y=g(this,d);if(N(y)&&(y=await y),y!==null)return y}let{canvas:f,context:p,isNew:m}=gl(d.width,d.height);return this._drawWithFitAndMipmapping(f,p,{fit:d.fit,rotation:d.rotation,flip:d.flip,crop:d.crop,targetIsFresh:m,fillBlack:d.alpha==="discard"}),new n(f,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw new TypeError("newRotation must be 0, 90, 180, or 270.");this.rotation=e}setFlip(e){if(typeof e!="boolean")throw new TypeError("newFlip must be a boolean.");this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw new TypeError("newDuration must be a non-negative number.");this.duration=e}setEncodeOptions(e){if(!e||typeof e!="object")throw new TypeError("newEncodeOptions must be an object.");this.encodeOptions=e}[Symbol.dispose](){this.close()}},Dh=[];var Fh=3,Fi=[],ml=0,gl=(n,e)=>{for(let r of Fi)if(r.canvas.width===n&&r.canvas.height===e)return r.age=ml++,{canvas:r.canvas,context:r.context,isNew:!1};let t;if(typeof OffscreenCanvas<"u")t=new OffscreenCanvas(n,e);else{if(typeof window>"u"||typeof document>"u")throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");t=document.createElement("canvas"),t.width=n,t.height=e}let i=t.getContext("2d",{alpha:!0,willReadFrequently:!1});if(!i)throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");return Fi.length>=Fh&&Fi.splice(vr(Fi,r=>r.age),1),Fi.push({canvas:t,context:i,age:ml++}),{canvas:t,context:i,isNew:!0}},Oi=class{constructor(e){if(e!==void 0){if(!e||typeof e!="object")throw new TypeError("init.colorSpace, when provided, must be an object.");let t=Object.keys(In);if(e.primaries!=null&&!t.includes(e.primaries))throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(", ")}.`);let i=Object.keys(kn);if(e.transfer!=null&&!i.includes(e.transfer))throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${i.join(", ")}.`);let r=Object.keys(Pn);if(e.matrix!=null&&!r.includes(e.matrix))throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(", ")}.`);if(e.fullRange!=null&&typeof e.fullRange!="boolean")throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}},Bi=n=>typeof VideoFrame<"u"&&n instanceof VideoFrame,Qr=(n,e,t)=>{let i=Math.min(n.left,e),r=Math.min(n.top,t),a=Math.min(n.width,e-i),s=Math.min(n.height,t-r);return M(a>=0),M(s>=0),{left:i,top:r,width:a,height:s}},es=(n,e)=>{if(!n||typeof n!="object")throw new TypeError(e+"crop, when provided, must be an object.");if(!Number.isInteger(n.left)||n.left<0)throw new TypeError(e+"crop.left must be a non-negative integer.");if(!Number.isInteger(n.top)||n.top<0)throw new TypeError(e+"crop.top must be a non-negative integer.");if(!Number.isInteger(n.width)||n.width<0)throw new TypeError(e+"crop.width must be a non-negative integer.");if(!Number.isInteger(n.height)||n.height<0)throw new TypeError(e+"crop.height must be a non-negative integer.")},Ua=n=>{if(xc(n,"init.visibleRect"),n.width===0||n.height===0)throw new TypeError("init.visibleRect must not be empty.")},yl=n=>{if(!n||typeof n!="object")throw new TypeError("options must be an object.");if(n.colorSpace!==void 0&&!["display-p3","srgb"].includes(n.colorSpace))throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");if(n.format!==void 0&&typeof n.format!="string")throw new TypeError("options.format, when provided, must be a string.");if(n.layout!==void 0){if(!Array.isArray(n.layout))throw new TypeError("options.layout, when provided, must be an array.");for(let e of n.layout){if(!e||typeof e!="object")throw new TypeError("Each entry in options.layout must be an object.");if(!Number.isInteger(e.offset)||e.offset<0)throw new TypeError("plane.offset must be a non-negative integer.");if(!Number.isInteger(e.stride)||e.stride<0)throw new TypeError("plane.stride must be a non-negative integer.")}}if(n.rect!==void 0){if(!n.rect||typeof n.rect!="object")throw new TypeError("options.rect, when provided, must be an object.");if(n.rect.x!==void 0&&(!Number.isInteger(n.rect.x)||n.rect.x<0))throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");if(n.rect.y!==void 0&&(!Number.isInteger(n.rect.y)||n.rect.y<0))throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");if(n.rect.width!==void 0&&(!Number.isInteger(n.rect.width)||n.rect.width<0))throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");if(n.rect.height!==void 0&&(!Number.isInteger(n.rect.height)||n.rect.height<0))throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")}},Bh=(n,e,t)=>{let i=Li(n),r=[],a=0;for(let s of i){let o=Math.ceil(e/s.widthDivisor),c=Math.ceil(t/s.heightDivisor),l=o*s.sampleBytes,u=l*c;r.push({offset:a,stride:l}),a+=u}return r},Li=n=>{let e=(t,i,r,a,s)=>{let o=[{sampleBytes:t,widthDivisor:1,heightDivisor:1},{sampleBytes:i,widthDivisor:r,heightDivisor:a},{sampleBytes:i,widthDivisor:r,heightDivisor:a}];return s&&o.push({sampleBytes:t,widthDivisor:1,heightDivisor:1}),o};switch(n){case"I420":return e(1,1,2,2,!1);case"I420P10":case"I420P12":return e(2,2,2,2,!1);case"I420A":return e(1,1,2,2,!0);case"I420AP10":case"I420AP12":return e(2,2,2,2,!0);case"I422":return e(1,1,2,1,!1);case"I422P10":case"I422P12":return e(2,2,2,1,!1);case"I422A":return e(1,1,2,1,!0);case"I422AP10":case"I422AP12":return e(2,2,2,1,!0);case"I444":return e(1,1,1,1,!1);case"I444P10":case"I444P12":return e(2,2,1,1,!1);case"I444A":return e(1,1,1,1,!0);case"I444AP10":case"I444AP12":return e(2,2,1,1,!0);case"NV12":return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case"RGBA":case"RGBX":case"BGRA":case"BGRX":return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:ze(n),M(!1)}},xl=(n,e)=>{let t={x:n.visibleRect.left,y:n.visibleRect.top,width:n.visibleRect.width,height:n.visibleRect.height},i=e.rect,r=Uh(t,i,n.visibleRect.left+n.visibleRect.width,n.visibleRect.top+n.visibleRect.height,n.format),a=e.layout,s;if(!e.format||e.format===n.format)s=n.format;else if(["RGBA","RGBX","BGRA","BGRX"].includes(e.format))s=e.format;else throw new Error("NotSupportedError: Invalid destination format.");return Nh(r,s,a)},Uh=(n,e,t,i,r)=>{let a={...n};if(e!==void 0){if(!e.width||!e.height)throw new TypeError("visibleRect dimensions cannot be zero.");if((e.x||0)+(e.width||0)>t)throw new TypeError("visibleRect exceeds codedWidth.");if((e.y||0)+(e.height||0)>i)throw new TypeError("visibleRect exceeds codedHeight.");a.x=e.x||0,a.y=e.y||0,a.width=e.width||0,a.height=e.height||0}if(!Oh(r,a))throw new TypeError("visibleRect alignment is invalid for the format.");return a},Oh=(n,e)=>{if(n===null)return!0;let t=Li(n);for(let i=0;i<t.length;i++){let r=t[i],a=r.widthDivisor,s=r.heightDivisor;if((e.x||0)%a!==0||(e.y||0)%s!==0)return!1}return!0},Nh=(n,e,t)=>{let i=Li(e),r=i.length;if(t!==void 0&&t.length!==r)throw new TypeError(`Layout must have ${r} planes.`);let a=0,s=[],o=[];for(let c=0;c<r;c++){let l=i[c],u=l.sampleBytes,h=l.widthDivisor,d=l.heightDivisor,f={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(f.sourceTop=Math.ceil(Math.trunc(n.y||0)/d),f.sourceHeight=Math.ceil(Math.trunc(n.height||0)/d),f.sourceLeftBytes=Math.floor(Math.trunc(n.x||0)/h)*u,f.sourceWidthBytes=Math.ceil(Math.trunc(n.width||0)/h)*u,t!==void 0){let g=t[c];if(g.stride<f.sourceWidthBytes)throw new TypeError(`Stride for plane ${c} is too small.`);f.destinationOffset=g.offset,f.destinationStride=g.stride}else f.destinationOffset=a,f.destinationStride=f.sourceWidthBytes;let m=f.destinationStride*f.sourceHeight+f.destinationOffset;if(m>4294967295)throw new TypeError("Allocation size exceeds limit.");o.push(m),a=Math.max(a,m);for(let g=0;g<c;g++){let y=s[g];if(!(o[c]<=y.destinationOffset||o[g]<=f.destinationOffset))throw new TypeError("Planes overlap.")}s.push(f)}return{allocationSize:a,computedLayouts:s}},jr=new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]),dn=class{constructor(){this._referenceCount=0}},jn=class n{get microsecondTimestamp(){return Math.trunc(ht*this.timestamp)}get microsecondDuration(){return Math.trunc(ht*this.duration)}constructor(e){if(this._closed=!1,Ui(e)){if(e.format===null)throw new TypeError("AudioData with null format is not supported.");this._data=e,this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=e.numberOfFrames,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp/1e6,this.duration=e.numberOfFrames/e.sampleRate}else if(e instanceof dn){if(this.format=e.getFormat(),!jr.has(this.format))throw new TypeError("getFormat() must return an AudioSampleFormat.");if(this.sampleRate=e.getSampleRate(),!Number.isInteger(this.sampleRate)||this.sampleRate<=0)throw new TypeError("getSampleRate() must return a positive integer.");if(this.numberOfFrames=e.getNumberOfFrames(),!Number.isInteger(this.numberOfFrames)||this.numberOfFrames<0)throw new TypeError("getNumberOfFrames() must return a non-negative integer.");if(this.numberOfChannels=e.getNumberOfChannels(),!Number.isInteger(this.numberOfChannels)||this.numberOfChannels<=0)throw new TypeError("getNumberOfChannels() must return a positive integer.");if(this.timestamp=e.getTimestamp(),!Number.isFinite(this.timestamp))throw new TypeError("getTimestamp() must return a finite number.");this.duration=this.numberOfFrames/this.sampleRate,this._data=e,e._referenceCount++}else{if(!e||typeof e!="object")throw new TypeError("Invalid AudioDataInit: must be an object.");if(!jr.has(e.format))throw new TypeError("Invalid AudioDataInit: invalid format.");if(!Number.isFinite(e.sampleRate)||e.sampleRate<=0)throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");if(!Number.isInteger(e.numberOfChannels)||e.numberOfChannels<=0)throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");if(!Number.isFinite(e?.timestamp))throw new TypeError("init.timestamp must be a number.");let t=e.data.byteLength/(Wt(e.format)*e.numberOfChannels);if(!Number.isInteger(t))throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");this.format=e.format,this.sampleRate=e.sampleRate,this.numberOfFrames=t,this.numberOfChannels=e.numberOfChannels,this.timestamp=e.timestamp,this.duration=t/e.sampleRate;let i;if(e.data instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e.data instanceof SharedArrayBuffer)i=new Uint8Array(e.data);else if(ArrayBuffer.isView(e.data))i=new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength);else throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");let r=this.numberOfFrames*this.numberOfChannels*Wt(this.format);if(i.byteLength<r)throw new TypeError("Invalid AudioDataInit: insufficient data size.");this._data=e._doNotCopy?i:i.slice()}Ni?.register(this,{type:"audio",data:this._data},this)}allocationSize(e){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(e.planeIndex)||e.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(e.format!==void 0&&!jr.has(e.format))throw new TypeError("Invalid format.");if(e.frameOffset!==void 0&&(!Number.isInteger(e.frameOffset)||e.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(e.frameCount!==void 0&&(!Number.isInteger(e.frameCount)||e.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let t=e.format??this.format,i=e.frameOffset??0;if(i>0&&i>=this.numberOfFrames)throw new RangeError("frameOffset out of range");let r=e.frameCount!==void 0?e.frameCount:this.numberOfFrames-i;if(r>this.numberOfFrames-i)throw new RangeError("frameCount out of range");let a=Wt(t),s=fn(t);if(s&&e.planeIndex>=this.numberOfChannels)throw new RangeError("planeIndex out of range");if(!s&&e.planeIndex!==0)throw new RangeError("planeIndex out of range");return(s?r:r*this.numberOfChannels)*a}copyTo(e,t){if(!fr(e))throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");if(!t||typeof t!="object")throw new TypeError("options must be an object.");if(!Number.isInteger(t.planeIndex)||t.planeIndex<0)throw new TypeError("planeIndex must be a non-negative integer.");if(t.format!==void 0&&!jr.has(t.format))throw new TypeError("Invalid format.");if(t.frameOffset!==void 0&&(!Number.isInteger(t.frameOffset)||t.frameOffset<0))throw new TypeError("frameOffset must be a non-negative integer.");if(t.frameCount!==void 0&&(!Number.isInteger(t.frameCount)||t.frameCount<0))throw new TypeError("frameCount must be a non-negative integer.");if(this._closed)throw new Error("AudioSample is closed.");let{format:i,frameCount:r,frameOffset:a}=t,{planeIndex:s}=t,o=this.format,c=i??this.format;if(!c)throw new Error("Destination format not determined");let l=this.numberOfFrames,u=this.numberOfChannels,h=a??0;if(h>0&&h>=l)throw new RangeError("frameOffset out of range");let d=r!==void 0?r:l-h;if(d>l-h)throw new RangeError("frameCount out of range");let f=Wt(c),p=fn(c);if(p&&s>=u)throw new RangeError("planeIndex out of range");if(!p&&s!==0)throw new RangeError("planeIndex out of range");let g=(p?d:d*u)*f;if(e.byteLength<g)throw new RangeError("Destination buffer is too small");let y=$(e),x=bl(c);if(Ui(this._data))if(St()&&u>2&&c!==o){Lh(this._data,y,o,c,u,s,h,d);return}else try{this._data.copyTo(e,{planeIndex:s,frameOffset:h,frameCount:d,format:c});return}catch(w){if(c==="f32-planar")throw w;o="f32-planar"}let b=_l(o),v=Wt(o),_=fn(o),A;if(this._data instanceof dn){let w=E=>{let R=this._data.getDataPlane(E);if(!(R instanceof Uint8Array))throw new TypeError("getDataPlane() must return a Uint8Array.");let k=l*v*(_?1:u);if(R.byteLength!==k)throw new TypeError(`Data plane ${E} has invalid size. Expected exactly ${k} bytes, got ${R.byteLength} bytes.`);return R};if(_)if(p)A=w(s),s=0;else{A=new Uint8Array(l*v*u);for(let E=0;E<u;E++){let R=w(E);A.set(R,E*l*v)}}else A=w(0)}else if(this._data instanceof Uint8Array)A=this._data;else if(M(o==="f32-planar"),p)A=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:s})),this._data.copyTo(A,{format:"f32-planar",planeIndex:s}),s=0;else{A=new Uint8Array(this._data.allocationSize({format:"f32-planar",planeIndex:0})*u);for(let w=0;w<u;w++)this._data.copyTo(A.subarray(w*l*v,(w+1)*l*v),{format:"f32-planar",planeIndex:w})}let T=$(A);for(let w=0;w<d;w++)if(p){let E=w*f,R;_?R=(s*l+(w+h))*v:R=((w+h)*u+s)*v;let k=b(T,R);x(y,E,k)}else for(let E=0;E<u;E++){let k=(w*u+E)*f,I;_?I=(E*l+(w+h))*v:I=((w+h)*u+E)*v;let D=b(T,I);x(y,k,D)}}clone(){if(this._closed)throw new Error("AudioSample is closed.");if(this._data instanceof dn){let e=new n(this._data);return e.setTimestamp(this.timestamp),e}else if(Ui(this._data)){let e=new n(this._data.clone());return e.setTimestamp(this.timestamp),e}else return new n({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp,data:this._data,_doNotCopy:!0})}trim(e,t=this.numberOfFrames){if(!Number.isInteger(e)||e<0)throw new TypeError("startFrame must be a non-negative integer.");if(!Number.isInteger(t)||t<0)throw new TypeError("endFrame must be a non-negative integer.");if(e>this.numberOfFrames)throw new RangeError("startFrame out of range.");if(t>this.numberOfFrames)throw new RangeError("endFrame out of range.");if(t<e)throw new RangeError("endFrame must not be less than startFrame.");if(this._closed)throw new Error("AudioSample is closed.");let i=t-e,r=Wt(this.format),a;if(fn(this.format)){let s=i*r;if(a=new Uint8Array(s*this.numberOfChannels),i>0)for(let o=0;o<this.numberOfChannels;o++)this.copyTo(a.subarray(o*s,(o+1)*s),{planeIndex:o,format:this.format,frameOffset:e,frameCount:i})}else a=new Uint8Array(i*this.numberOfChannels*r),i>0&&this.copyTo(a,{planeIndex:0,format:this.format,frameOffset:e,frameCount:i});return new n({data:a,format:this.format,sampleRate:this.sampleRate,numberOfChannels:this.numberOfChannels,timestamp:this.timestamp+e/this.sampleRate,_doNotCopy:!0})}close(){this._closed||(Ni?.unregister(this),this._data instanceof dn?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):Ui(this._data)?this._data.close():this._data=new Uint8Array(0),this._closed=!0)}toAudioData(){if(this._closed)throw new Error("AudioSample is closed.");return this._data instanceof dn?this._createAudioDataFromData():Ui(this._data)?this._data.timestamp===this.microsecondTimestamp?this._data.clone():this._createAudioDataFromData():new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:this._data.buffer instanceof ArrayBuffer?this._data:this._data.slice()})}_createAudioDataFromData(){if(fn(this.format)){let e=this.allocationSize({planeIndex:0,format:this.format}),t=new ArrayBuffer(e*this.numberOfChannels);for(let i=0;i<this.numberOfChannels;i++)this.copyTo(new Uint8Array(t,i*e,e),{planeIndex:i,format:this.format});return new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:t})}else{let e=new ArrayBuffer(this.allocationSize({planeIndex:0,format:this.format}));return this.copyTo(e,{planeIndex:0,format:this.format}),new AudioData({format:this.format,sampleRate:this.sampleRate,numberOfFrames:this.numberOfFrames,numberOfChannels:this.numberOfChannels,timestamp:this.microsecondTimestamp,data:e})}}toAudioBuffer(){if(this._closed)throw new Error("AudioSample is closed.");let e=new AudioBuffer({numberOfChannels:this.numberOfChannels,length:this.numberOfFrames,sampleRate:this.sampleRate}),t=new Float32Array(this.allocationSize({planeIndex:0,format:"f32-planar"})/4);for(let i=0;i<this.numberOfChannels;i++)this.copyTo(t,{planeIndex:i,format:"f32-planar"}),e.copyToChannel(t,i);return e}setTimestamp(e){if(!Number.isFinite(e))throw new TypeError("newTimestamp must be a number.");this.timestamp=e}[Symbol.dispose](){this.close()}static*_fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let i=48e3*5,r=e.numberOfChannels,a=e.sampleRate,s=e.length,o=Math.floor(i/r),c=0,l=s;for(;l>0;){let u=Math.min(o,l),h=new Float32Array(r*u);for(let d=0;d<r;d++)e.copyFromChannel(h.subarray(d*u,(d+1)*u),d,c);yield new n({format:"f32-planar",sampleRate:a,numberOfFrames:u,numberOfChannels:r,timestamp:t+c/a,data:h,_doNotCopy:!0}),c+=u,l-=u}}static fromAudioBuffer(e,t){if(!(e instanceof AudioBuffer))throw new TypeError("audioBuffer must be an AudioBuffer.");let i=48e3*5,r=e.numberOfChannels,a=e.sampleRate,s=e.length,o=Math.floor(i/r),c=0,l=s,u=[];for(;l>0;){let h=Math.min(o,l),d=new Float32Array(r*h);for(let p=0;p<r;p++)e.copyFromChannel(d.subarray(p*h,(p+1)*h),p,c);let f=new n({format:"f32-planar",sampleRate:a,numberOfFrames:h,numberOfChannels:r,timestamp:t+c/a,data:d,_doNotCopy:!0});u.push(f),c+=h,l-=h}return u}},Wt=n=>{switch(n){case"u8":case"u8-planar":return 1;case"s16":case"s16-planar":return 2;case"s32":case"s32-planar":return 4;case"f32":case"f32-planar":return 4;default:throw new Error("Unknown AudioSampleFormat")}},fn=n=>{switch(n){case"u8-planar":case"s16-planar":case"s32-planar":case"f32-planar":return!0;default:return!1}},_l=n=>{switch(n){case"u8":case"u8-planar":return(e,t)=>(e.getUint8(t)-128)/128;case"s16":case"s16-planar":return(e,t)=>e.getInt16(t,!0)/32768;case"s32":case"s32-planar":return(e,t)=>e.getInt32(t,!0)/2147483648;case"f32":case"f32-planar":return(e,t)=>e.getFloat32(t,!0)}},bl=n=>{switch(n){case"u8":case"u8-planar":return(e,t,i)=>e.setUint8(t,ut(Math.round(i*128)+128,0,255));case"s16":case"s16-planar":return(e,t,i)=>e.setInt16(t,ut(Math.round(i*32768),-32768,32767),!0);case"s32":case"s32-planar":return(e,t,i)=>e.setInt32(t,ut(Math.round(i*2147483648),-2147483648,2147483647),!0);case"f32":case"f32-planar":return(e,t,i)=>e.setFloat32(t,i,!0)}},Ui=n=>typeof AudioData<"u"&&n instanceof AudioData;var Lh=(n,e,t,i,r,a,s,o)=>{let c=_l(t),l=bl(i),u=Wt(t),h=Wt(i),d=fn(t);if(fn(i))if(d){let p=new ArrayBuffer(o*u),m=$(p);n.copyTo(p,{planeIndex:a,frameOffset:s,frameCount:o,format:t});for(let g=0;g<o;g++){let y=g*u,x=g*h,b=c(m,y);l(e,x,b)}}else{let p=new ArrayBuffer(o*r*u),m=$(p);n.copyTo(p,{planeIndex:0,frameOffset:s,frameCount:o,format:t});for(let g=0;g<o;g++){let y=(g*r+a)*u,x=g*h,b=c(m,y);l(e,x,b)}}else if(d){let p=o*u,m=new ArrayBuffer(p),g=$(m);for(let y=0;y<r;y++){n.copyTo(m,{planeIndex:y,frameOffset:s,frameCount:o,format:t});for(let x=0;x<o;x++){let b=x*u,v=(x*r+y)*h,_=c(g,b);l(e,v,_)}}}else{let p=new ArrayBuffer(o*r*u),m=$(p);n.copyTo(p,{planeIndex:0,frameOffset:s,frameCount:o,format:t});for(let g=0;g<o;g++)for(let y=0;y<r;y++){let x=g*r+y,b=x*u,v=x*h,_=c(m,b);l(e,v,_)}}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var ts=[],ns=[];/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var vl=n=>{let t=0,i=0,r=~n;r&128&&(r&=-129,t=-1),i=((r&240)>>4)+5;let a=(1<<i|(r&15)<<i-4|1<<i-5)-33;return(t===0?a:-a)<<2};var Sl=n=>{let e=0,t=0,i=n^85;i&128&&(i&=-129,e=-1),t=((i&240)>>4)+4;let r=0;return t!==4?r=1<<t|(i&15)<<t-4|1<<t-5:r=i<<1|1,(e===0?-r:r)<<3};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var pn=n=>{if(!n||typeof n!="object")throw new TypeError("options must be an object.");if(n.metadataOnly!==void 0&&typeof n.metadataOnly!="boolean")throw new TypeError("options.metadataOnly, when defined, must be a boolean.");if(n.verifyKeyPackets!==void 0&&typeof n.verifyKeyPackets!="boolean")throw new TypeError("options.verifyKeyPackets, when defined, must be a boolean.");if(n.verifyKeyPackets&&n.metadataOnly)throw new TypeError("options.verifyKeyPackets and options.metadataOnly cannot be enabled together.");if(n.skipLiveWait!==void 0&&typeof n.skipLiveWait!="boolean")throw new TypeError("options.skipLiveWait, when defined, must be a boolean.")},Gt=n=>{if(!Un(n))throw new TypeError("timestamp must be a number.")},Na=(n,e,t)=>t.verifyKeyPackets?e.then(async i=>{if(!i||i.type==="delta")return i;let r=await n.determinePacketType(i);return r&&(i.type=r),i}):e,qt=class{constructor(e){if(!(e instanceof Qn))throw new TypeError("track must be an InputTrack.");this._track=e}async getFirstPacket(e={}){if(pn(e),this._track.input._disposed)throw new pe;return Na(this._track,this._track._backing.getFirstPacket(e),e)}async getFirstKeyPacket(e={}){pn(e);let t=await this.getFirstPacket(e);return t?t.type==="key"?t:this.getNextKeyPacket(t,e):null}async getPacket(e,t={}){if(Gt(e),pn(t),this._track.input._disposed)throw new pe;return Na(this._track,this._track._backing.getPacket(e,t),t)}async getNextPacket(e,t={}){if(!(e instanceof Pe))throw new TypeError("packet must be an EncodedPacket.");if(pn(t),this._track.input._disposed)throw new pe;return Na(this._track,this._track._backing.getNextPacket(e,t),t)}async getKeyPacket(e,t={}){if(Gt(e),pn(t),this._track.input._disposed)throw new pe;if(!t.verifyKeyPackets)return this._track._backing.getKeyPacket(e,t);let i=await this._track._backing.getKeyPacket(e,t);for(;i;){if(M(i.type==="key"),await this._track.determinePacketType(i)!=="delta")return i;let a=1/await this._track.getTimeResolution(),s;for(;s=await this._track._backing.getKeyPacket(i.timestamp-a,t),!(!s||s.timestamp<i.timestamp);)a*=2;i=s}return null}async getNextKeyPacket(e,t={}){if(!(e instanceof Pe))throw new TypeError("packet must be an EncodedPacket.");if(pn(t),this._track.input._disposed)throw new pe;if(!t.verifyKeyPackets)return this._track._backing.getNextKeyPacket(e,t);let i=await this._track._backing.getNextKeyPacket(e,t);for(;i;){if(M(i.type==="key"),await this._track.determinePacketType(i)!=="delta")return i;i=await this._track._backing.getNextKeyPacket(i,t)}return null}packets(e,t,i={}){if(e!==void 0&&!(e instanceof Pe))throw new TypeError("startPacket must be an EncodedPacket.");if(e!==void 0&&e.isMetadataOnly&&!i?.metadataOnly)throw new TypeError("startPacket can only be metadata-only if options.metadataOnly is enabled.");if(t!==void 0&&!(t instanceof Pe))throw new TypeError("endPacket must be an EncodedPacket.");if(pn(i),this._track.input._disposed)throw new pe;let r=[],{promise:a,resolve:s}=be(),{promise:o,resolve:c}=be(),l=!1,u=!1,h=null,d=!1,f=()=>{if(r.length>=128)return!0;if(r.length<8)return!1;let m=1/0,g=-1/0;for(let y of r)m=Math.min(m,y.timestamp),g=Math.max(g,y.timestamp);return g-m>=1};(async()=>{let m=e??await this.getFirstPacket(i);for(;m&&!u&&!this._track.input._disposed&&!(t&&m.sequenceNumber>=t?.sequenceNumber);){if(f()){({promise:o,resolve:c}=be()),await o;continue}r.push(m),s(),{promise:a,resolve:s}=be(),m=await this.getNextPacket(m,i)}l=!0,s()})().catch(m=>{d||(h=m,d=!0,s())});let p=this._track;return{async next(){for(;;){if(p.input._disposed)throw new pe;if(u)return{value:void 0,done:!0};if(d)throw h;if(r.length>0){let m=r.shift();return c(),{value:m,done:!1}}else{if(l)return{value:void 0,done:!0};await a}}},async return(){return u=!0,c(),s(),{value:void 0,done:!0}},async throw(m){throw m},[Symbol.asyncIterator](){return this}}}},wl=4,zi=class{constructor(e,t){this.onSample=e,this.onError=t,this.onDequeue=null}},Vi=class{mediaSamplesInRange(e=-1/0,t=1/0,i){Gt(e),Gt(t);let r=[],a=!1,s=null,{promise:o,resolve:c}=be(),{promise:l,resolve:u}=be(),h=!1,d=!1,f=!1,p=null,m=null,g=!1,y={...i,verifyKeyPackets:!0,metadataOnly:!1},x=this._track,b=()=>{s?.close(),s=null;for(let _ of r)_.close();r.length=0},v=()=>{f=!0,d=!0,u(),c()};return x.input._disposed||x.input._disposeCallbacks.add(v),(async()=>{p=await this._createDecoder(I=>{if(u(),I.timestamp>=t&&(d=!0),d){I.close();return}s&&(I.timestamp>e?(r.push(s),a=!0):s.close()),I.timestamp>=e&&(r.push(I),a=!0),s=a?null:I,r.length>0&&(c(),{promise:o,resolve:c}=be())},I=>{f||(m=I,g=!0,v(),b())}),p.onDequeue=()=>u();let _=this._createPacketSink(),A=await this._getPreRollDuration(),{keyPacket:T}=await Al(_,e,A,y),w=T??await _.getFirstKeyPacket(y),E=w,k=_.packets(w??void 0,void 0,y);for(await k.next();E&&!d&&!this._track.input._disposed;){if(r.length+p.getDecodeQueueSize()>=wl){({promise:l,resolve:u}=be()),await l;continue}p.decode(E);let I=await k.next();if(I.done)break;E=I.value}await k.return(),!f&&!this._track.input._disposed&&await p.flush(),!a&&s&&(r.push(s),s=null),h=!0,c()})().catch(_=>{f||(m=_,g=!0,v(),b())}).finally(()=>{x.input._disposeCallbacks.delete(v),p?.close(),x.input._disposed&&b()}),{async next(){for(;;){if(x.input._disposed)throw v(),b(),new pe;if(g)throw g=!1,m;if(f)return{value:void 0,done:!0};if(r.length>0){let _=r.shift();return u(),{value:_,done:!1}}else if(!h)await o;else return{value:void 0,done:!0}}},async return(){return v(),b(),{value:void 0,done:!0}},async throw(_){throw await this.return(),_},[Symbol.asyncIterator](){return this}}}mediaSamplesAtTimestamps(e,t){hc(e);let i=uc(e),r=[],a=[],{promise:s,resolve:o}=be(),{promise:c,resolve:l}=be(),u=!1,h=!1,{promise:d,resolve:f}=be(),p=null,m=null,g=!1,y=w=>{a.push(w),o(),{promise:s,resolve:o}=be()},x=null,b=w=>{for(let E=0;E<w;E++)y(x&&(E<w-1?x.clone():x));w===0&&x?.close(),x=null},v={...t,verifyKeyPackets:!0,metadataOnly:!1},_=this._track,A=()=>{x?.close(),x=null;for(let w of a)w?.close();a.length=0},T=()=>{h=!0,f(),l(),o()};return _.input._disposed||_.input._disposeCallbacks.add(T),(async()=>{p=await this._createDecoder(L=>{if(l(),h){L.close();return}let ae=0;for(;r.length>0&&L.timestamp-r[0]>1e-10;)ae++,r.shift();b(ae),x=L},L=>{h||(m=L,g=!0,T(),A())}),p.onDequeue=()=>l();let w=this._createPacketSink(),E=await this._getPreRollDuration(),R=null,k=-1/0,I=null,D=null,O=-1,H=async()=>{M(I),M(p);let L=D;for(;!L||L.sequenceNumber<O;){for(;a.length+p.getDecodeQueueSize()>=wl&&!h;)({promise:c,resolve:l}=be()),await c;if(h)break;let ae=L?await w.getNextPacket(L,v):I;if(!ae)throw new Error("Internal error: couldn't get next packet when one was expected.");p.decode(ae),L=ae}D=L},K=async()=>{M(p),await p.flush(),b(r.length),r.length=0};try{for(;;){let L=i.next();L.catch(()=>{});let ae=await Promise.race([L,d]);if({promise:d,resolve:f}=be(),!ae||ae.done)break;let de=ae.value;if(Gt(de),h||this._track.input._disposed)break;let ye=await Al(w,de,E,v),oe=ye.targetPacket,Te=ye.keyPacket;if(oe&&!Te){let Oe=await w.getFirstKeyPacket(v);Oe&&Oe.timestamp<=oe.timestamp&&(Te=Oe)}if(!oe||!Te){R&&await K(),y(null),R=null;continue}(!R||Te.sequenceNumber>O+1||de<k)&&(R&&await K(),I=Te,D=null,O=-1),r.push(de),O=Math.max(oe.sequenceNumber,O),R=oe,k=de,await H()}}finally{i.return().catch(()=>{})}!h&&!this._track.input._disposed&&await K(),u=!0,o()})().catch(w=>{h||(m=w,g=!0,T(),A())}).finally(()=>{_.input._disposeCallbacks.delete(T),p?.close(),_.input._disposed&&A()}),{async next(){for(;;){if(_.input._disposed)throw T(),A(),new pe;if(g)throw g=!1,m;if(h)return{value:void 0,done:!0};if(a.length>0){let w=a.shift();return M(w!==void 0),l(),{value:w,done:!1}}else if(!u)await s;else return{value:void 0,done:!0}}},async return(){return T(),A(),{value:void 0,done:!0}},async throw(w){throw await this.return(),w},[Symbol.asyncIterator](){return this}}}},Al=async(n,e,t,i)=>{let[r,a]=await Promise.all([n.getPacket(e,i),n.getKeyPacket(e-t,i)]);return r&&a&&a.timestamp>r.timestamp-t?{targetPacket:r,keyPacket:await n.getKeyPacket(r.timestamp-t,i)}:{targetPacket:r,keyPacket:a}},La=class extends zi{constructor(e,t,i,r,a,s,o){super(e,t),this.codec=i,this.decoderConfig=r,this.rotation=a,this.flip=s,this.timeResolution=o,this.decoder=null,this.customDecoder=null,this.customDecoderCallSerializer=new gi,this.customDecoderQueueSize=0,this.inputTimestamps=[],this.sampleQueue=[],this.currentPacketIndex=0,this.raslSkipped=!1,this.alphaDecoder=null,this.alphaHadKeyframe=!1,this.colorQueue=[],this.alphaQueue=[],this.merger=null,this.decodedAlphaChunkCount=0,this.alphaDecoderQueueSize=0,this.nullAlphaFrameQueue=[],this.currentAlphaPacketIndex=0,this.alphaRaslSkipped=!1,this.finalSamples=[],this.mergeAlphaPromises=[],this.flushing=!1,this.frameCopyContext=null;let c=ts.find(l=>l.supports(i,r));if(c)this.customDecoder=new c,this.customDecoder.codec=i,this.customDecoder.config=r,this.customDecoder.onSample=l=>{if(!(l instanceof Jn))throw new TypeError("The argument passed to onSample must be a VideoSample.");this.finalizeAndEmitSample(l)},this.customDecoder.onError=l=>{t(l)},this.customDecoderCallSerializer.call(()=>this.customDecoder.init()).catch(l=>t(l));else{let l=h=>{if(this.alphaQueue.length>0){let d=this.alphaQueue.shift();M(d!==void 0),this.mergeAlpha(h,d)}else this.colorQueue.push(h)};if(sn()){if(i==="avc"&&this.decoderConfig.description){let h=qn(xe(this.decoderConfig.description));if(h&&h.sequenceParameterSets.length>0){let d=Ct(h.sequenceParameterSets[0]);d&&d.frameMbsOnlyFlag===0&&(this.decoderConfig={...this.decoderConfig,hardwareAcceleration:"prefer-software"});let f=!1;for(let p=0;p<h.sequenceParameterSets.length;p++){let m=Ct(h.sequenceParameterSets[p]);m&&m.maxDecFrameBuffering!==0&&m.bitstreamRestrictionFlag!==1&&(h.sequenceParameterSets[p]=Wa(m),f=!0)}f&&(this.decoderConfig={...this.decoderConfig,description:El(h)})}}Dn(this.decoderConfig.colorSpace)||(this.decoderConfig={...this.decoderConfig,colorSpace:{primaries:this.decoderConfig.colorSpace?.primaries??"bt709",matrix:this.decoderConfig.colorSpace?.matrix??"bt709",transfer:this.decoderConfig.colorSpace?.transfer??"bt709",fullRange:this.decoderConfig.colorSpace?.fullRange??!1}})}let u=new Error("Decoding error").stack;this.decoder=new VideoDecoder({output:h=>{try{l(this.copyFrameIfNeeded(h))}catch(d){this.onError(d)}},error:h=>{h.stack=u,this.onError(h)}}),this.decoder.addEventListener("dequeue",()=>{this.onDequeue?.()}),this.decoder.configure(this.decoderConfig)}}getDecodeQueueSize(){return this.customDecoder?this.customDecoderQueueSize:(M(this.decoder),Math.max(this.decoder.decodeQueueSize,this.alphaDecoder?.decodeQueueSize??0)+this.finalSamples.length)}decode(e){if(this.codec==="hevc"&&this.currentPacketIndex>0&&!this.raslSkipped){if(this.hasHevcRaslPicture(e.data))return;this.raslSkipped=!0}if(this.customDecoder)this.customDecoderQueueSize++,this.customDecoderCallSerializer.call(()=>this.customDecoder.decode(e)).catch(t=>this.onError(t)).finally(()=>{this.customDecoderQueueSize--,this.onDequeue?.()});else{if(M(this.decoder),!St()){let t=Il(this.codec,e.data);for(let i=0;i<t;i++)ia(this.inputTimestamps,e.timestamp,r=>r)}if(sn()&&this.currentPacketIndex===0){let t=this.fixFirstPacketDataForChromium(e.data);t&&(e=e.clone({data:t}))}this.decoder.decode(e.toEncodedVideoChunk()),this.decodeAlphaData(e)}this.currentPacketIndex++}decodeAlphaData(e){if(!e.sideData.alpha){this.pushNullAlphaFrame();return}if(this.merger||(this.merger=new za),!this.alphaDecoder){let i=a=>{if(this.colorQueue.length>0){let s=this.colorQueue.shift();M(s!==void 0),this.mergeAlpha(s,a)}else this.alphaQueue.push(a);for(this.decodedAlphaChunkCount++;this.nullAlphaFrameQueue.length>0&&this.nullAlphaFrameQueue[0]===this.decodedAlphaChunkCount;)if(this.nullAlphaFrameQueue.shift(),this.colorQueue.length>0){let s=this.colorQueue.shift();M(s!==void 0),this.mergeAlpha(s,null)}else this.alphaQueue.push(null);this.alphaDecoderQueueSize--},r=new Error("Decoding error").stack;this.alphaDecoder=new VideoDecoder({output:a=>{try{i(this.copyFrameIfNeeded(a))}catch(s){this.onError(s)}},error:a=>{a.stack=r,this.onError(a)}}),this.alphaDecoder.addEventListener("dequeue",()=>{this.onDequeue?.()}),this.alphaDecoder.configure({...this.decoderConfig,colorSpace:{fullRange:!0,matrix:"bt709",primaries:"bt709",transfer:"bt709"}})}let t=rs(this.codec,this.decoderConfig,e.sideData.alpha);if(this.alphaHadKeyframe||(this.alphaHadKeyframe=t==="key"),this.alphaHadKeyframe){if(this.codec==="hevc"&&this.currentAlphaPacketIndex>0&&!this.alphaRaslSkipped){if(this.hasHevcRaslPicture(e.sideData.alpha)){this.pushNullAlphaFrame();return}this.alphaRaslSkipped=!0}if(sn()&&this.currentAlphaPacketIndex===0){let i=this.fixFirstPacketDataForChromium(e.sideData.alpha);i&&(e=e.clone({sideData:{...e.sideData,alpha:i}}))}this.currentAlphaPacketIndex++,this.alphaDecoder.decode(e.alphaToEncodedVideoChunk(t??e.type)),this.alphaDecoderQueueSize++}else this.pushNullAlphaFrame()}fixFirstPacketDataForChromium(e){if(this.codec==="avc"){let t=[],i=!1;for(let r of Ga(e,this.decoderConfig)){let a=Gi(e[r.offset]);if(i||=a>=1&&a<=5,a===Qe.AUD){if(i)break;t.length=0}a>=20&&a<=31||t.push(e.subarray(r.offset,r.offset+r.length))}if(!this.decoderConfig.description)for(let r=0;r<t.length;r++){let a=t[r];if(Gi(a[0])!==Qe.SPS)continue;let s=Ct(a);s&&s.maxDecFrameBuffering!==0&&s.bitstreamRestrictionFlag!==1&&(t[r]=Wa(s))}return Ml(t,this.decoderConfig)}else return this.codec==="hevc"?Cl(e,this.decoderConfig):null}pushNullAlphaFrame(){this.alphaDecoderQueueSize===0?this.alphaQueue.push(null):this.nullAlphaFrameQueue.push(this.decodedAlphaChunkCount+this.alphaDecoderQueueSize)}hasHevcRaslPicture(e){for(let t of qi(e,this.decoderConfig)){let i=Xi(e[t.offset]);if(i===ge.RASL_N||i===ge.RASL_R)return!0}return!1}sampleHandler(e){if(St()){if(this.sampleQueue.length>0&&e.timestamp>=me(this.sampleQueue).timestamp){for(let t of this.sampleQueue)this.finalizeAndEmitSample(t);this.sampleQueue.length=0}ia(this.sampleQueue,e,t=>t.timestamp)}else{let t=this.inputTimestamps.shift();M(t!==void 0),e.setTimestamp(t),this.finalizeAndEmitSample(e)}}finalizeAndEmitSample(e){e.setTimestamp(Math.round(e.timestamp*this.timeResolution)/this.timeResolution),e.setDuration(Math.round(e.duration*this.timeResolution)/this.timeResolution),e.setRotation(this.rotation),e.setFlip(this.flip),this.onSample(e)}async mergeAlpha(e,t){let i=be();this.mergeAlphaPromises.push(i.promise);let r={sample:null};this.finalSamples.push(r);try{if(!t)r.sample=new Jn(e);else{M(this.merger);let a=await this.merger.merge(e,t);r.sample=new Jn(a)}for(;this.finalSamples.length>0&&this.finalSamples[0].sample!==null;){let a=this.finalSamples.shift();this.sampleHandler(a.sample)}}catch(a){for(_i(this.finalSamples,r);this.finalSamples.length>0&&this.finalSamples[0].sample!==null;)this.finalSamples.shift().sample.close();this.onError(a)}finally{_i(this.mergeAlphaPromises,i.promise),i.resolve()}}copyFrameIfNeeded(e){if(!sn()||!mc())return e;let t=e.visibleRect,i=t.width,r=t.height;if(!this.frameCopyContext){let o;if(typeof OffscreenCanvas<"u"?o=new OffscreenCanvas(i,r).getContext("2d",{alpha:!1}):o=document.createElement("canvas").getContext("2d",{alpha:!1}),!o)throw new Error("The '2d' canvas context is required to decode video on Chromium for Android.");this.frameCopyContext=o}let a=this.frameCopyContext.canvas;(a.width!==i||a.height!==r)&&(a.width=i,a.height=r),this.frameCopyContext.drawImage(e,0,0,i,r),this.flushing&&this.frameCopyContext.getImageData(0,0,1,1);let s=new VideoFrame(a,{timestamp:e.timestamp,duration:e.duration??void 0,displayWidth:e.displayWidth,displayHeight:e.displayHeight});return e.close(),s}async flush(){if(this.customDecoder?await this.customDecoderCallSerializer.call(()=>this.customDecoder.flush()):(M(this.decoder),this.flushing=!0,await Promise.all([this.decoder.flush(),this.alphaDecoder?.flush()]),this.flushing=!1,await Promise.all(this.mergeAlphaPromises),this.inputTimestamps.length=0,this.colorQueue.forEach(e=>e.close()),this.colorQueue.length=0,this.alphaQueue.forEach(e=>e?.close()),this.alphaQueue.length=0,this.alphaHadKeyframe=!1,this.decodedAlphaChunkCount=0,this.alphaDecoderQueueSize=0,this.nullAlphaFrameQueue.length=0,this.currentAlphaPacketIndex=0,this.alphaRaslSkipped=!1),St()){for(let e of this.sampleQueue)this.finalizeAndEmitSample(e);this.sampleQueue.length=0}this.currentPacketIndex=0,this.raslSkipped=!1}close(){this.customDecoder?this.customDecoderCallSerializer.call(()=>this.customDecoder.close()).catch(e=>this.onError(e)):(M(this.decoder),this.decoder.state!=="closed"&&this.decoder.close(),this.alphaDecoder&&this.alphaDecoder.state!=="closed"&&this.alphaDecoder.close(),this.colorQueue.forEach(e=>e.close()),this.colorQueue.length=0,this.alphaQueue.forEach(e=>e?.close()),this.alphaQueue.length=0,this.merger?.close());for(let e of this.sampleQueue)e.close();this.sampleQueue.length=0}},za=class{constructor(){this.workers=[],this.nextWorkerIndex=0,this.pendingRequests=new Map,this.nextRequestId=0}merge(e,t){if(this.workers.length===0){let s=ut(navigator.hardwareConcurrency,1,4);for(let o=0;o<s;o++){let c=_c("color-alpha-merger",zh);c.addEventListener("message",l=>{let u=l.data,h=this.pendingRequests.get(u.id);if(!h){"frame"in u&&u.frame.close();return}this.pendingRequests.delete(u.id),"error"in u?h.reject(new Error(u.error)):h.resolve(u.frame)}),c.addEventListener("error",l=>{let u=new Error(l.message||"Color/alpha merge worker error.");for(let h of this.pendingRequests.values())h.reject(u);this.pendingRequests.clear()}),this.workers.push(c)}}let i=this.nextRequestId++,r=be();this.pendingRequests.set(i,r);let a=this.workers[this.nextWorkerIndex];return this.nextWorkerIndex=(this.nextWorkerIndex+1)%this.workers.length,a.postMessage({id:i,color:e,alpha:t},{transfer:[e,t]}),r.promise}close(){for(let t of this.workers)t.terminate();this.workers.length=0;let e=new Error("Color/alpha merger closed.");for(let t of this.pendingRequests.values())t.reject(e);this.pendingRequests.clear()}},zh=()=>{let n=null,e=null,t=Promise.resolve();self.addEventListener("message",c=>{let{id:l,color:u,alpha:h}=c.data;t=t.then(async()=>{try{let d=await i(u,h);self.postMessage({id:l,frame:d},{transfer:[d]})}catch(d){self.postMessage({id:l,error:d.message})}finally{u.close(),h.close()}})});let i=async(c,l)=>{let u=c.format,h=l.format;if(!u||!h)throw new Error("CPU color/alpha merging requires a known VideoFrame format.");let d=u.includes("P10"),f=u.includes("P12"),p=h.includes("P10"),m=h.includes("P12");if(p!==d||m!==f)throw new Error(`CPU color/alpha merging requires the alpha frame to have the same bit depth as the color frame (color: '${u}', alpha: '${h}').`);if(u==="RGBX"||u==="RGBA"||u==="BGRX"||u==="BGRA")return await r(c,l,u);if(u==="I420"||u==="I420P10"||u==="I420P12"||u==="I422"||u==="I422P10"||u==="I422P12"||u==="I444"||u==="I444P10"||u==="I444P12")return await a(c,l,u);if(u==="NV12")return await s(c,l);throw new Error(`CPU color/alpha merging does not support format '${u}'.`)},r=async(c,l,u)=>{let h=c.visibleRect?.width??c.codedWidth,d=c.visibleRect?.height??c.codedHeight,f=h*d,p=new Uint8Array(f*4);await c.copyTo(p);let m=await o(l,h,d,1);for(let x=0,b=3;x<f;x++,b+=4)p[b]=m[x];let y={format:u==="RGBX"||u==="RGBA"?"RGBA":"BGRA",codedWidth:h,codedHeight:d,displayWidth:c.displayWidth,displayHeight:c.displayHeight,colorSpace:c.colorSpace.toJSON(),timestamp:c.timestamp,duration:c.duration??void 0,transfer:[p.buffer]};return new VideoFrame(p,y)},a=async(c,l,u)=>{let h=c.visibleRect?.width??c.codedWidth,d=c.visibleRect?.height??c.codedHeight,f=u.includes("P10"),p=u.includes("P12"),m=f||p?2:1,g,y;u.startsWith("I420")?(g=Math.ceil(h/2),y=Math.ceil(d/2)):u.startsWith("I422")?(g=Math.ceil(h/2),y=d):(g=h,y=d);let x=h*d,b=g*y,v=x*m,_=b*m,A=x*m,T=v+2*_+A,w=new Uint8Array(T);await c.copyTo(w);let E=await o(l,h,d,m),R=v+2*_;w.set(E,R);let I={format:u.slice(0,4)+"A"+u.slice(4),codedWidth:h,codedHeight:d,displayWidth:c.displayWidth,displayHeight:c.displayHeight,colorSpace:c.colorSpace.toJSON(),timestamp:c.timestamp,duration:c.duration??void 0,transfer:[w.buffer]};return new VideoFrame(w,I)},s=async(c,l)=>{let u=c.visibleRect?.width??c.codedWidth,h=c.visibleRect?.height??c.codedHeight,d=u*h,f=Math.ceil(u/2),p=Math.ceil(h/2),m=f*p,g=c.allocationSize();(!e||e.byteLength!==g)&&(e=new Uint8Array(g)),await c.copyTo(e);let y=new Uint8Array(d+2*m+d);y.set(e.subarray(0,d),0);let x=d,b=d+m,v=d;for(let T=0;T<m;T++)y[x+T]=e[v+T*2],y[b+T]=e[v+T*2+1];let _=await o(l,u,h,1);y.set(_,d+2*m);let A={format:"I420A",codedWidth:u,codedHeight:h,displayWidth:c.displayWidth,displayHeight:c.displayHeight,colorSpace:c.colorSpace.toJSON(),timestamp:c.timestamp,duration:c.duration??void 0,transfer:[y.buffer]};return new VideoFrame(y,A)},o=async(c,l,u,h)=>{let d=c.allocationSize();(!n||n.byteLength!==d)&&(n=new Uint8Array(d)),await c.copyTo(n);let f=c.format;if(f==="RGBA"||f==="BGRA"||f==="RGBX"||f==="BGRX"){let p=f==="RGBA"||f==="RGBX"?0:2,m=l*u;for(let g=0;g<m;g++)n[g]=n[g*4+p];return n.subarray(0,m)}else{let p=n.subarray(0,l*u*h);if(c.colorSpace.fullRange===!1){let m=f.includes("P12")?12:f.includes("P10")?10:8,g=16<<m-8,y=235<<m-8,x=(1<<m)-1,b=h===2?new Uint16Array(p.buffer,0,l*u):p;for(let v=0;v<b.length;v++){let _=Math.round((b[v]-g)*x/(y-g));b[v]=Math.min(Math.max(_,0),x)}}return p}}},Tl=n=>{if(!n||typeof n!="object")throw new TypeError("decoderOptions must be an object.");if(n.hardwareAcceleration!==void 0&&!["no-preference","prefer-hardware","prefer-software"].includes(n.hardwareAcceleration))throw new TypeError("decoderOptions.hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");if(n.optimizeForLatency!==void 0&&typeof n.optimizeForLatency!="boolean")throw new TypeError("decoderOptions.optimizeForLatency, when provided, must be a boolean.")},is=class extends Vi{constructor(e,t={}){if(!(e instanceof Xt))throw new TypeError("videoTrack must be an InputVideoTrack.");Tl(t),super(),this._track=e,this._decoderOptions=t}async _createDecoder(e,t){if(!await this._track.canDecode())throw typeof VideoDecoder>"u"?new Error(sa("VideoDecoder")):new Error("This video track cannot be decoded in this environment. Make sure to check decodability before using a track.");let i=await this._track.getCodec(),r=await this._track.getRotation(),a=await this._track.getFlip(),s=await this._track.getDecoderConfig(),o=await this._track.getTimeResolution();return M(i&&s),s={...s,hardwareAcceleration:this._decoderOptions.hardwareAcceleration,optimizeForLatency:this._decoderOptions.optimizeForLatency},new La(e,t,i,s,r,a,o)}_createPacketSink(){return new qt(this._track)}async _getPreRollDuration(){return 0}async getSample(e,t={}){Gt(e);for await(let i of this.mediaSamplesAtTimestamps([e],t))return i;throw new Error("Internal error: Iterator returned nothing.")}samples(e,t,i={}){return this.mediaSamplesInRange(e,t,i)}samplesAtTimestamps(e,t={}){return this.mediaSamplesAtTimestamps(e,t)}},Hi=class{constructor(e,t={}){if(this._rotation=0,this._flip=!1,this._initPromise=null,this._nextCanvasIndex=0,!(e instanceof Xt))throw new TypeError("videoTrack must be an InputVideoTrack.");if(t&&typeof t!="object")throw new TypeError("options must be an object.");if(t.alpha!==void 0&&typeof t.alpha!="boolean")throw new TypeError("options.alpha, when provided, must be a boolean.");if(t.width!==void 0&&(!Number.isInteger(t.width)||t.width<=0))throw new TypeError("options.width, when defined, must be a positive integer.");if(t.height!==void 0&&(!Number.isInteger(t.height)||t.height<=0))throw new TypeError("options.height, when defined, must be a positive integer.");if(t.fit!==void 0&&!["fill","contain","cover"].includes(t.fit))throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');if(t.width!==void 0&&t.height!==void 0&&t.fit===void 0)throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw new TypeError("options.rotation, when provided, must be 0, 90, 180 or 270.");if(t.flip!==void 0&&typeof t.flip!="boolean")throw new TypeError("options.flip, when provided, must be a boolean.");if(t.crop!==void 0&&es(t.crop,"options."),t.poolSize!==void 0&&(typeof t.poolSize!="number"||!Number.isInteger(t.poolSize)||t.poolSize<0))throw new TypeError("poolSize must be a non-negative integer.");t.decoderOptions!==void 0&&Tl(t.decoderOptions),this._videoTrack=e,this._alpha=t.alpha??!1,this._options=t,this._fit=t.fit??"fill",this._videoSampleSink=new is(e,t.decoderOptions),this._canvasPool=Array.from({length:t.poolSize??0},()=>null)}_ensureInit(){return this._initPromise??=(async()=>{let e=this._options,t=this._videoTrack,i=e.rotation??await t.getRotation(),r=e.flip??await t.getFlip(),a=await t.getSquarePixelWidth(),s=await t.getSquarePixelHeight(),[o,c]=i%180===0?[a,s]:[s,a],l=e.crop;l&&(l=Qr(l,o,c));let[u,h]=l?[l.width,l.height]:[o,c],d=u/h;e.width!==void 0&&e.height===void 0?(u=e.width,h=Math.round(u/d)):e.width===void 0&&e.height!==void 0?(h=e.height,u=Math.round(h*d)):e.width!==void 0&&e.height!==void 0&&(u=e.width,h=e.height),this._width=u,this._height=h,this._rotation=i,this._flip=r,this._crop=l})()}async _videoSampleToWrappedCanvas(e){try{await this._ensureInit();let t=this._width,i=this._height,r=this._canvasPool[this._nextCanvasIndex],a=!1;r||(typeof document<"u"?(r=document.createElement("canvas"),r.width=t,r.height=i):r=new OffscreenCanvas(t,i),this._canvasPool.length>0&&(this._canvasPool[this._nextCanvasIndex]=r),a=!0),this._canvasPool.length>0&&(this._nextCanvasIndex=(this._nextCanvasIndex+1)%this._canvasPool.length);let s=r.getContext("2d",{alpha:this._alpha||bi()});return M(s),e._drawWithFitAndMipmapping(r,s,{fit:this._fit,rotation:this._rotation,flip:this._flip,crop:this._crop,targetIsFresh:a,fillBlack:!this._alpha&&bi()}),{canvas:r,timestamp:e.timestamp,duration:e.duration}}finally{e.close()}}async getCanvas(e,t){Gt(e),await this._ensureInit();let i=await this._videoSampleSink.getSample(e,t);return i&&this._videoSampleToWrappedCanvas(i)}canvases(e,t,i){return ra(this._videoSampleSink.samples(e,t,i),r=>this._videoSampleToWrappedCanvas(r))}canvasesAtTimestamps(e,t){return ra(this._videoSampleSink.samplesAtTimestamps(e,t),i=>i&&this._videoSampleToWrappedCanvas(i))}},Va=class extends zi{constructor(e,t,i,r){super(e,t),this.decoder=null,this.customDecoder=null,this.customDecoderCallSerializer=new gi,this.customDecoderQueueSize=0,this.currentTimestamp=null,this.expectedFirstTimestamp=null,this.timestampOffset=0,this.packetsSinceFlush=0,this.inputTimestampShift=0,this.referencePacketIndex=i==="vorbis"?1:0;let a=i==="opus"&&r.description?Rl(xe(r.description)).preSkip/Vt:0,s=c=>{if(c.numberOfFrames===0){c.close();return}let l=c.timestamp;this.expectedFirstTimestamp!==null&&this.currentTimestamp===null&&(this.timestampOffset=this.expectedFirstTimestamp+a-l),l+=this.timestampOffset,(this.currentTimestamp===null||Math.abs(l-this.currentTimestamp)>=c.duration)&&(this.currentTimestamp=l);let u=this.currentTimestamp;this.currentTimestamp+=c.duration;let h=r.sampleRate;c.setTimestamp(Math.round(u*h)/h),e(c)},o=ns.find(c=>c.supports(i,r));if(o)this.customDecoder=new o,this.customDecoder.codec=i,this.customDecoder.config=r,this.customDecoder.onSample=c=>{if(!(c instanceof jn))throw new TypeError("The argument passed to onSample must be an AudioSample.");s(c)},this.customDecoder.onError=c=>{t(c)},this.customDecoderCallSerializer.call(()=>this.customDecoder.init()).catch(c=>t(c));else{let c=new Error("Decoding error").stack;this.decoder=new AudioDecoder({output:l=>{try{s(new jn(l))}catch(u){this.onError(u)}},error:l=>{l.stack=c,this.onError(l)}}),this.decoder.addEventListener("dequeue",()=>{this.onDequeue?.()}),this.decoder.configure(r)}}getDecodeQueueSize(){return this.customDecoder?this.customDecoderQueueSize:(M(this.decoder),this.decoder.decodeQueueSize)}decode(e){if(this.customDecoder)this.customDecoderQueueSize++,this.customDecoderCallSerializer.call(()=>this.customDecoder.decode(e)).catch(t=>this.onError(t)).finally(()=>{this.customDecoderQueueSize--,this.onDequeue?.()});else{M(this.decoder),this.packetsSinceFlush===0&&(this.inputTimestampShift=-e.timestamp),this.packetsSinceFlush===this.referencePacketIndex&&(this.expectedFirstTimestamp=e.timestamp),this.packetsSinceFlush++;let t=e.clone({timestamp:e.timestamp+this.inputTimestampShift});this.decoder.decode(t.toEncodedAudioChunk())}}async flush(){this.customDecoder?await this.customDecoderCallSerializer.call(()=>this.customDecoder.flush()):(M(this.decoder),await this.decoder.flush()),this.currentTimestamp=null,this.expectedFirstTimestamp=null,this.packetsSinceFlush=0,this.inputTimestampShift=0,this.timestampOffset=0}close(){this.customDecoder?this.customDecoderCallSerializer.call(()=>this.customDecoder.close()).catch(e=>this.onError(e)):(M(this.decoder),this.decoder.state!=="closed"&&this.decoder.close())}},Ha=class extends zi{constructor(e,t,i){super(e,t),this.decoderConfig=i,this.currentTimestamp=null,M(ft.includes(i.codec)),this.codec=i.codec;let{dataType:r,sampleSize:a,littleEndian:s}=Yn(this.codec);switch(this.inputSampleSize=a,a){case 1:r==="unsigned"?this.readInputValue=(o,c)=>o.getUint8(c)-2**7:r==="signed"?this.readInputValue=(o,c)=>o.getInt8(c):r==="ulaw"?this.readInputValue=(o,c)=>vl(o.getUint8(c)):r==="alaw"?this.readInputValue=(o,c)=>Sl(o.getUint8(c)):M(!1);break;case 2:r==="unsigned"?this.readInputValue=(o,c)=>o.getUint16(c,s)-2**15:r==="signed"?this.readInputValue=(o,c)=>o.getInt16(c,s):M(!1);break;case 3:r==="unsigned"?this.readInputValue=(o,c)=>rn(o,c,s)-2**23:r==="signed"?this.readInputValue=(o,c)=>dc(o,c,s):M(!1);break;case 4:r==="unsigned"?this.readInputValue=(o,c)=>o.getUint32(c,s)-2**31:r==="signed"?this.readInputValue=(o,c)=>o.getInt32(c,s):r==="float"?this.readInputValue=(o,c)=>o.getFloat32(c,s):M(!1);break;case 8:r==="float"?this.readInputValue=(o,c)=>o.getFloat64(c,s):M(!1);break;default:ze(a),M(!1)}switch(a){case 1:r==="ulaw"||r==="alaw"?(this.outputSampleSize=2,this.outputFormat="s16",this.writeOutputValue=(o,c,l)=>o.setInt16(c,l,!0)):(this.outputSampleSize=1,this.outputFormat="u8",this.writeOutputValue=(o,c,l)=>o.setUint8(c,l+2**7));break;case 2:this.outputSampleSize=2,this.outputFormat="s16",this.writeOutputValue=(o,c,l)=>o.setInt16(c,l,!0);break;case 3:this.outputSampleSize=4,this.outputFormat="s32",this.writeOutputValue=(o,c,l)=>o.setInt32(c,l<<8,!0);break;case 4:this.outputSampleSize=4,r==="float"?(this.outputFormat="f32",this.writeOutputValue=(o,c,l)=>o.setFloat32(c,l,!0)):(this.outputFormat="s32",this.writeOutputValue=(o,c,l)=>o.setInt32(c,l,!0));break;case 8:this.outputSampleSize=4,this.outputFormat="f32",this.writeOutputValue=(o,c,l)=>o.setFloat32(c,l,!0);break;default:ze(a),M(!1)}}getDecodeQueueSize(){return 0}decode(e){let t=$(e.data),i=Math.floor(e.byteLength/this.decoderConfig.numberOfChannels/this.inputSampleSize);if(i===0)return;let r=i*this.decoderConfig.numberOfChannels*this.outputSampleSize,a=new ArrayBuffer(r),s=new DataView(a);for(let h=0;h<i*this.decoderConfig.numberOfChannels;h++){let d=h*this.inputSampleSize,f=h*this.outputSampleSize,p=this.readInputValue(t,d);this.writeOutputValue(s,f,p)}let o=i/this.decoderConfig.sampleRate;(this.currentTimestamp===null||Math.abs(e.timestamp-this.currentTimestamp)>=o)&&(this.currentTimestamp=e.timestamp);let c=this.currentTimestamp;this.currentTimestamp+=o;let l=this.decoderConfig.sampleRate,u=new jn({format:this.outputFormat,data:a,numberOfChannels:this.decoderConfig.numberOfChannels,sampleRate:l,numberOfFrames:i,timestamp:yr(c,l),_doNotCopy:!0});this.onSample(u)}async flush(){this.currentTimestamp=null}close(){}},Wi=class extends Vi{constructor(e){if(!(e instanceof mn))throw new TypeError("audioTrack must be an InputAudioTrack.");super(),this._track=e}async _createDecoder(e,t){if(!await this._track.canDecode())throw typeof AudioDecoder>"u"?new Error(sa("AudioDecoder")):new Error("This audio track cannot be decoded in this environment. Make sure to check decodability before using a track.");let i=await this._track.getCodec(),r=await this._track.getDecoderConfig();return M(i&&r),ft.includes(r.codec)?new Ha(e,t,r):new Va(e,t,i,r)}_createPacketSink(){return new qt(this._track)}async _getPreRollDuration(){let e=await this._track.getPreRollDuration();return M(e!==null),e}async getSample(e,t={}){Gt(e);for await(let i of this.mediaSamplesAtTimestamps([e],t))return i;throw new Error("Internal error: Iterator returned nothing.")}samples(e,t,i={}){return this.mediaSamplesInRange(e,t,i)}samplesAtTimestamps(e,t={}){return this.mediaSamplesAtTimestamps(e,t)}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Qn=class n{constructor(e,t){this.input=e,this._backing=t}isVideoTrack(){return this instanceof Xt}isAudioTrack(){return this instanceof mn}get id(){let e=this.input._trackBackingsCache;M(e);let t=e.indexOf(this._backing);return M(t!==-1),t+1}get number(){return this._backing.getNumber()}async getInternalCodecId(){return this._backing.getInternalCodecId()}get internalCodecId(){return he(this._backing.getInternalCodecId(),"internalCodecId","getInternalCodecId")}async getLanguageCode(){return this._backing.getLanguageCode()}get languageCode(){return he(this._backing.getLanguageCode(),"languageCode","getLanguageCode")}async getName(){return this._backing.getName()}get name(){return he(this._backing.getName(),"name","getName")}async getTimeResolution(){return this._backing.getTimeResolution()}get timeResolution(){return he(this._backing.getTimeResolution(),"timeResolution","getTimeResolution")}async isRelativeToUnixEpoch(){return this._backing.isRelativeToUnixEpoch()}async getUnixTimeForTimestamp(e){return this._backing.getUnixTimeForTimestamp(e)}async hasUnixTimeMapping(){return await this._backing.getUnixTimeForTimestamp(await this.getFirstTimestamp())!==null}async getDisposition(){return this._backing.getDisposition()}get disposition(){return he(this._backing.getDisposition(),"disposition","getDisposition")}async getBitrate(){return this._backing.getBitrate()}async getAverageBitrate(){return this._backing.getAverageBitrate()}async getFirstTimestamp(){return await this.getFirstTimestampOrNull()??0}async getFirstTimestampOrNull(){return(await this._backing.getFirstPacket({metadataOnly:!0}))?.timestamp??null}async computeDuration(e){return await this.computeDurationOrNull(e)??0}async computeDurationOrNull(e){let t=await this._backing.getPacket(1/0,{metadataOnly:!0,...e});return t?yr(t.timestamp+t.duration,await this.getTimeResolution()):null}async getDurationFromMetadata(e={}){return this._backing.getDurationFromMetadata(e)}async computePacketStats(e=1/0,t){let i=new qt(this),r=1/0,a=-1/0,s=0,o=0;for await(let l of i.packets(void 0,void 0,{metadataOnly:!0,...t})){if(s>=e&&l.timestamp>=a&&a>r)break;r=Math.min(r,l.timestamp),a=Math.max(a,l.timestamp+l.duration),s++,o+=l.byteLength}let c=a-r;return{packetCount:s,averagePacketRate:s>0?Number((s/c).toPrecision(16)):0,averageBitrate:o>0?Number((8*o/c).toPrecision(16)):0}}async isLive(){return await this._backing.getLiveRefreshInterval()!==null}async getLiveRefreshInterval(){return this._backing.getLiveRefreshInterval()}canBePairedWith(e){if(!(e instanceof n))throw new TypeError("other must be an InputTrack.");return this.input!==e.input||this===e?!1:(this._backing.getPairingMask()&e._backing.getPairingMask())!==0n}async getPairableTracks(e){return this.input.getTracks(Yt({filter:t=>t.canBePairedWith(this)},e))}async getPairableVideoTracks(e){return this.input.getVideoTracks(Yt({filter:t=>t.canBePairedWith(this)},e))}async getPairableAudioTracks(e){return this.input.getAudioTracks(Yt({filter:t=>t.canBePairedWith(this)},e))}async getPrimaryPairableVideoTrack(e){return this.input.getPrimaryVideoTrack(Yt({filter:t=>t.canBePairedWith(this)},e))}async getPrimaryPairableAudioTrack(e){return this.input.getPrimaryAudioTrack(Yt({filter:t=>t.canBePairedWith(this)},e))}async hasPairableTrack(e){e&&=qa(e);let t=await this.input.getTracks();for(let i of t)if(this.canBePairedWith(i)&&(!e||await e(i)))return!0;return!1}hasPairableVideoTrack(e){return e&&=qa(e),this.hasPairableTrack(async t=>t.isVideoTrack()&&(!e||await e(t)))}hasPairableAudioTrack(e){return e&&=qa(e),this.hasPairableTrack(async t=>t.isAudioTrack()&&(!e||await e(t)))}},he=(n,e,t)=>{if(N(n))throw new Error(`'${e}' is deprecated and not available synchronously for this track. Use the preferred '${t}()' instead.`);return n},qa=n=>{if(n!==void 0&&typeof n!="function")throw new TypeError("predicate, when provided, must be a function.");return n?e=>{let t=r=>{if(typeof r!="boolean")throw new TypeError("predicate must return or resolve to a boolean value.");return r},i=n(e);return N(i)?i.then(t):t(i)}:void 0},Xt=class extends Qn{constructor(e,t){super(e,t),this._pixelAspectRatioCache=null}get type(){return"video"}async getCodec(){return this._backing.getCodec()}get codec(){return he(this._backing.getCodec(),"codec","getCodec")}async hasOnlyKeyPackets(){return await this._backing.getHasOnlyKeyPackets?.()??await this._backing.getCodec()==="prores"}async getCodedWidth(){return this._backing.getCodedWidth()}get codedWidth(){return he(this._backing.getCodedWidth(),"codedWidth","getCodedWidth")}async getCodedHeight(){return this._backing.getCodedHeight()}get codedHeight(){return he(this._backing.getCodedHeight(),"codedHeight","getCodedHeight")}async getTransformationMatrix(){return this._backing.getTransformationMatrix()}async getRotation(){return xi(await this._backing.getTransformationMatrix())}get rotation(){return xi(he(this._backing.getTransformationMatrix(),"rotation","getRotation"))}async getFlip(){return js(await this._backing.getTransformationMatrix())}async getSquarePixelWidth(){return this._backing.getSquarePixelWidth()}get squarePixelWidth(){return he(this._backing.getSquarePixelWidth(),"squarePixelWidth","getSquarePixelWidth")}async getSquarePixelHeight(){return this._backing.getSquarePixelHeight()}get squarePixelHeight(){return he(this._backing.getSquarePixelHeight(),"squarePixelHeight","getSquarePixelHeight")}async getPixelAspectRatio(){return this._pixelAspectRatioCache??=kl(await this.getSquarePixelWidth()*await this.getCodedHeight(),await this.getSquarePixelHeight()*await this.getCodedWidth())}get pixelAspectRatio(){return this._pixelAspectRatioCache??=kl(he(this._backing.getSquarePixelWidth(),"pixelAspectRatio","getPixelAspectRatio")*he(this._backing.getCodedHeight(),"pixelAspectRatio","getPixelAspectRatio"),he(this._backing.getSquarePixelHeight(),"pixelAspectRatio","getPixelAspectRatio")*he(this._backing.getCodedWidth(),"pixelAspectRatio","getPixelAspectRatio"))}async getDisplayWidth(){let e=await this._backing.getMetadataDisplayWidth?.();return e??(await this.getRotation()%180===0?this.getSquarePixelWidth():this.getSquarePixelHeight())}get displayWidth(){let e=this._backing.getMetadataDisplayWidth?.();if(e!==void 0){let r=he(e,"displayWidth","getDisplayWidth");if(r!==null)return r}let i=xi(he(this._backing.getTransformationMatrix(),"displayWidth","getDisplayWidth"))%180===0?this._backing.getSquarePixelWidth():this._backing.getSquarePixelHeight();return he(i,"displayWidth","getDisplayWidth")}async getDisplayHeight(){let e=await this._backing.getMetadataDisplayHeight?.();return e??(await this.getRotation()%180===0?this.getSquarePixelHeight():this.getSquarePixelWidth())}get displayHeight(){let e=this._backing.getMetadataDisplayHeight?.();if(e!==void 0){let r=he(e,"displayHeight","getDisplayHeight");if(r!==null)return r}let i=xi(he(this._backing.getTransformationMatrix(),"displayHeight","getDisplayHeight"))%180===0?this._backing.getSquarePixelHeight():this._backing.getSquarePixelWidth();return he(i,"displayHeight","getDisplayHeight")}async getColorSpace(){return this._backing.getColorSpace()}async hasHighDynamicRange(){let e=await this._backing.getColorSpace();return e.transfer==="pq"||e.transfer==="hlg"}async canBeTransparent(){return this._backing.canBeTransparent()}async getDecoderConfig(){return this._backing.getDecoderConfig()}async getCodecParameterString(){let e=await this._backing.getMetadataCodecParameterString?.();return e??(await this._backing.getDecoderConfig())?.codec??null}async canDecode(){try{let e=await this._backing.getDecoderConfig();if(!e)return!1;let t=await this._backing.getCodec();return M(t!==null),ts.some(r=>r.supports(t,e))?!0:typeof VideoDecoder>"u"?!1:(await VideoDecoder.isConfigSupported(e)).supported===!0}catch(e){return q._error("Error during decodability check:",e),!1}}async determinePacketType(e){if(!(e instanceof Pe))throw new TypeError("packet must be an EncodedPacket.");if(e.isMetadataOnly)throw new TypeError("packet must not be metadata-only to determine its type.");let t=await this.getCodec();if(t===null)return null;let i=await this.getDecoderConfig();return M(i),rs(t,i,e.data)}async computeFrameRateMetrics(e={}){if(!e||typeof e!="object")throw new TypeError("options must be an object.");if(e.targetPacketCount!==void 0&&(!Un(e.targetPacketCount)||e.targetPacketCount<0))throw new TypeError("options.targetPacketCount must be a non-negative number.");let t=await this.getTimeResolution(),i=e.targetPacketCount??256,r=new qt(this),a=[],s=-1/0,o=0;for await(let R of r.packets(void 0,void 0,{metadataOnly:!0})){if(a.length>=i&&R.timestamp>=s)break;a.push(R.timestamp),s=Math.max(s,R.timestamp),o++}let c=new Float64Array(a.length);for(let R=0;R<a.length;R++)c[R]=Math.round(a[R]*t);c.sort();let l=1;for(let R=1;R<c.length;R++)c[R]!==c[l-1]&&(c[l++]=c[R]);if(l<2)return{underlyingFrameRate:null,bestGuessFrameRate:t,minFrameRate:t,maxFrameRate:t,averageFrameRate:t,medianFrameRate:t,frameRateIsConstant:!0,probedPacketCount:o};let u=c.subarray(0,l),h=Vh(u,t),d=h??t,f=h!==null?t/h:null,p=new Map,m=1/0,g=-1/0,y=0;for(let R=1;R<l;R++){let k=u[R]-u[R-1],I=f!==null?Math.max(1,Math.round(k/f)):k;p.set(I,(p.get(I)??0)+1),m=Math.min(m,I),g=Math.max(g,I),y+=I}let x=l-1,b=[...p.keys()].sort((R,k)=>R-k),v=x-1>>1,_=x>>1,A=0,T=0,w=0;for(let R of b)if(w+=p.get(R),A===0&&w>v&&(A=R),w>_){T=R;break}let E=(d/A+d/T)/2;return{underlyingFrameRate:h,bestGuessFrameRate:h!==null?h:Hh(E),minFrameRate:d/g,maxFrameRate:d/m,averageFrameRate:d*x/y,medianFrameRate:E,frameRateIsConstant:h!==null&&m===1&&g===1,probedPacketCount:o}}},kl=(n,e)=>n===0||e===0?{num:1,den:1}:vi({num:n,den:e}),mn=class extends Qn{constructor(e,t){super(e,t)}get type(){return"audio"}async getCodec(){return this._backing.getCodec()}get codec(){return he(this._backing.getCodec(),"codec","getCodec")}async hasOnlyKeyPackets(){let e=await this._backing.getCodec();return await this._backing.getHasOnlyKeyPackets?.()??(e===null||!Yr.includes(e))}async getNumberOfChannels(){return this._backing.getNumberOfChannels()}get numberOfChannels(){return he(this._backing.getNumberOfChannels(),"numberOfChannels","getNumberOfChannels")}async getSampleRate(){return this._backing.getSampleRate()}get sampleRate(){return he(this._backing.getSampleRate(),"sampleRate","getSampleRate")}async getDecoderConfig(){return this._backing.getDecoderConfig()}async getCodecParameterString(){let e=await this._backing.getMetadataCodecParameterString?.();return e??(await this._backing.getDecoderConfig())?.codec??null}async getPreRollDuration(){let e=await this._backing.getCodec();if(e===null)return null;let t=await this._backing.getDecoderConfig();return M(t),Dl(e,t)}async canDecode(){try{let e=await this._backing.getDecoderConfig();if(!e)return!1;let t=await this._backing.getCodec();return M(t!==null),ns.some(i=>i.supports(t,e))||ft.includes(e.codec)?!0:typeof AudioDecoder>"u"?!1:(await AudioDecoder.isConfigSupported(e)).supported===!0}catch(e){return q._error("Error during decodability check:",e),!1}}async determinePacketType(e){if(!(e instanceof Pe))throw new TypeError("packet must be an EncodedPacket.");if(e.isMetadataOnly)throw new TypeError("packet must not be metadata-only to determine its type.");let t=await this.getCodec();return t===null?null:Xr(t,e.data)}};var Xa=n=>-(n??-1/0),ei=n=>-n,ti=n=>{if(typeof n!="object"||!n)throw new TypeError("query must be an object.");if(n.filter!==void 0&&typeof n.filter!="function")throw new TypeError("query.filter, when provided, must be a function.");if(n.sortBy!==void 0&&typeof n.sortBy!="function")throw new TypeError("query.sortBy, when provided, must be a function.");return{filter:n.filter?e=>{let t=r=>{if(typeof r!="boolean")throw new TypeError("query.filter must return or resolve to a boolean.");return r},i=n.filter(e);return N(i)?i.then(t):t(i)}:void 0,sortBy:n.sortBy?e=>{let t=r=>{if(typeof r!="number"&&(!Array.isArray(r)||!r.every(a=>typeof a=="number")))throw new TypeError("query.sortBy must return or resolve to a number or an array of numbers.");return r},i=n.sortBy(e);return N(i)?i.then(t):t(i)}:void 0}},Yt=(n,e)=>({filter:n?.filter||e?.filter?t=>{let i=n?.filter?.(t)??!0,r=a=>a===!1?!1:e?.filter?.(t)??!0;return N(i)?i.then(r):r(i)}:void 0,sortBy:n?.sortBy||e?.sortBy?t=>{let i=n?.sortBy?.(t)??[],r=e?.sortBy?.(t)??[],a=(s,o)=>[...Array.isArray(s)?s:[s],...Array.isArray(o)?o:[o]];return N(i)||N(r)?Promise.all([i,r]).then(([s,o])=>a(s,o)):a(i,r)}:void 0}),ss=async(n,e)=>{let t=n;if(e?.filter){let s=n.map(c=>e.filter(c));if(s.some(c=>N(c))){let c=await Promise.all(s);t=n.filter((l,u)=>c[u])}else t=n.filter((c,l)=>s[l])}if(!e?.sortBy)return t;let i=t.map(s=>e.sortBy(s)),a=i.some(s=>N(s))?await Promise.all(i):i;return t.map((s,o)=>({track:s,sortValue:a[o]})).sort((s,o)=>{let c=Array.isArray(s.sortValue)?s.sortValue:[s.sortValue],l=Array.isArray(o.sortValue)?o.sortValue:[o.sortValue],u=Math.max(c.length,l.length);for(let h=0;h<u;h++){let d=c[h]??0,f=l[h]??0;if(d!==f)return d-f}return 0}).map(s=>s.track)},Vh=(n,e)=>{let r=1.000000001,a=1e3,s=[12,15,20,24e3/1001,24,25,3e4/1001,30,48,50,6e4/1001,60,100,12e4/1001,120,144,240];if(n.length<2)return null;let o=new Float64Array(n.length-1);for(let w=1;w<n.length;w++){let E=n[w]-n[w-1];if(!(E>0))return null;o[w-1]=E}let c=o.slice();c.sort();let l=c[Math.floor(c.length*.05)],u=1;for(let w=0;w<6;w++){let E=0,R=0;for(let I of o){let D=Math.max(1,Math.round(I/l));Math.abs(I-D*l)>=r+D*u||(E+=I,R+=D)}if(R===0)return null;let k=E/R;if(u=1/Math.min(R,a),Math.abs(k-l)<=1e-12*Math.max(1,l)){l=k;break}l=k}let h=0,d=0,f=0;for(let w of o){let E=Math.max(1,Math.round(w/l));Math.abs(w-E*l)>=r+E*u||(h++,d+=w,f+=E)}if(h/o.length<.98)return null;l=d/f;let p=1/Math.min(f,a),m=Math.max(Number.EPSILON,l-p),g=l+p,y=e/g,x=e/m,b=e/l,v=null,_=1/0;for(let w of s){if(w<y||w>x)continue;let E=Math.abs(w/b-1);E<_&&(v=w,_=E)}if(v===null){let w=Pl(m,g,1e6),E=Pl(y,x,1e6);if(E&&(!w||E.den<w.den||E.den===w.den&&E.num<=w.num))v=E.num/E.den;else if(w)v=e*w.den/w.num;else return null}let A=e/v,T=0;for(let w of o){let E=Math.max(1,Math.round(w/A));Math.abs(w-E*A)<r&&T++}return T/o.length<.98?null:v},Pl=(n,e,t)=>{for(let i=1;i<=t;i++){let r=Math.floor(n*i)+1;if(r/i<e)return vi({num:r,den:i})}return null},Hh=n=>{let e=[23.976023976023978,29.970029970029973,59.940059940059946,119.88011988011989],t=[12,15,20,24,25,30,48,50,60,100,120,144,240],i=5e-4,r=.025;for(let o of e)if(Math.abs(o/n-1)<=i)return o;let a=n,s=1/0;for(let o of t){let c=Math.abs(o/n-1);c<=r&&c<s&&(a=o,s=c)}return a};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */Bn();var Wh=1;var Yi=class n extends Ot{get disposed(){return this._disposed}constructor(e){if(super(),this._demuxerPromise=null,this._format=null,this._trackBackingsCache=null,this._backingToTrack=new Map,this._disposed=!1,this._disposeCallbacks=new Set,this._nextSourceCacheAge=0,this._sourceRefs=[],this._sourceCache=[],this._sourceCachePromises=[],this._onFormatDetermined=null,!e||typeof e!="object")throw new TypeError("options must be an object.");if(!Array.isArray(e.formats)||e.formats.some(t=>!(t instanceof hn)))throw new TypeError("options.formats must be an array of InputFormat.");if(!(e.source instanceof je||e.source instanceof un))throw new TypeError("options.source must be a Source or SourceRef.");if(e.source instanceof je&&e.source._disposed)throw new TypeError("options.source must not be a disposed Source.");if(e.initInput!==void 0&&!(e.initInput instanceof n))throw new TypeError("options.initInput, when provided, must be an Input.");e.formatOptions!==void 0&&dl(e.formatOptions,"formatOptions"),this._formats=e.formats,this._initInput=e.initInput??null,this._formatOptions=e.formatOptions??{},e.source instanceof je?this._rootRef=e.source.ref():this._rootRef=e.source,this._sourceRefs.push(this._rootRef)}get _rootSource(){if(this._disposed)throw new pe;return this._rootRef.source}async _getSourceUncached(e){M(this._rootSource instanceof Ii);let t=await this._rootSource._resolveRequest(e);return this._emit("source",{source:t.source,request:e,isRoot:e.isRoot}),t}_getSourceCached(e,t=Wh){let i=this._sourceCache.find(s=>s.cacheGroup===t&&ka(s.request,e));if(i)return i.age=this._nextSourceCacheAge++,Promise.resolve(i.sourceRef.source.ref());let r=this._sourceCachePromises.find(s=>s.cacheGroup===t&&ka(s.request,e));if(r)return r.promise.then(s=>s.sourceRef.source.ref());let a=(async()=>{let s;try{s=await this._getSourceUncached(e)}finally{let u=this._sourceCachePromises.findIndex(h=>h.request===e);M(u!==-1),this._sourceCachePromises.splice(u,1)}if(this._disposed)throw s.free(),new pe;if(yc(this._sourceCache,u=>u.cacheGroup===t&&u.sourceRef.source._refCount===1)>=4){let u=vr(this._sourceCache,d=>d.cacheGroup===t&&d.sourceRef.source._refCount===1?d.age:1/0);M(u!==-1);let h=this._sourceCache[u];this._sourceCache.splice(u,1),h.sourceRef.free(),_i(this._sourceRefs,h.sourceRef)}return this._sourceRefs.push(s),{request:e,sourceRef:s,age:this._nextSourceCacheAge++,cacheGroup:t}})();return this._sourceCachePromises.push({request:e,cacheGroup:t,promise:a}),a.then(s=>{let o=s.sourceRef.source.ref();return this._sourceCache.push(s),o})}_getDemuxer(){return this._demuxerPromise??=(async()=>{this._reader=new as(this._rootSource),this._emit("source",{source:this._rootSource,request:null,isRoot:!0});let e=null,t=1/0;for(let i of this._formats){let r=await i._getMatchPosition(this);if(r!==null&&r<t&&(e=i,t=r,r===0))break}if(!e)throw new Ki;return this._format=e,this._onFormatDetermined?.(e),e._createDemuxer(this)})()}get source(){return this._rootSource}async getFormat(){return await this._getDemuxer(),M(this._format),this._format}async canRead(){try{return await this._getDemuxer(),!0}catch(e){if(e instanceof Ki)return!1;throw e}}async getFirstTimestamp(e){e??=await this.getTracks();let t=e.filter(a=>a!==null);if(t.length===0)return 0;let i=await Promise.all(t.map(a=>a.getFirstTimestampOrNull())),r=Math.min(...i.map(a=>a??1/0));return r===1/0?0:r}async computeDuration(e,t){e??=await this.getTracks();let i=e.filter(s=>s!==null);if(i.length===0)return 0;let r=await Promise.all(i.map(s=>s.computeDurationOrNull(t))),a=Math.max(...r.map(s=>s??-1/0));return a===-1/0?0:a}async getDurationFromMetadata(e,t){e??=await this.getTracks();let i=e.filter(s=>s!==null),a=(await Promise.all(i.map(s=>s.getDurationFromMetadata(t)))).filter(s=>s!==null);return a.length===0?null:Math.max(...a)}async getTracks(e){e&&=ti(e);let i=(await this._getTrackBackings()).map(r=>this._wrapBackingAsTrack(r));return ss(i,e)}async getVideoTracks(e){e&&=ti(e);let i=(await this.getTracks()).filter(r=>r.isVideoTrack());return ss(i,e)}async getAudioTracks(e){e&&=ti(e);let i=(await this.getTracks()).filter(r=>r.isAudioTrack());return ss(i,e)}async getPrimaryVideoTrack(e){e&&=ti(e);let t=Yt(e,{sortBy:async r=>[ei((await r.getDisposition()).default),ei(await r.hasPairableAudioTrack()),ei(!await r.hasOnlyKeyPackets()),Xa(await r.getBitrate())]});return(await this.getVideoTracks(t))[0]??null}async getPrimaryAudioTrack(e){e&&=ti(e);let t=await this.getPrimaryVideoTrack(),i=Yt(e,{sortBy:async a=>[ei(!t||a.canBePairedWith(t)),ei((await a.getDisposition()).default),Xa(await a.getBitrate())]});return(await this.getAudioTracks(i))[0]??null}async _getTrackBackings(){let e=await this._getDemuxer();return this._trackBackingsCache??=await e.getTrackBackings()}_wrapBackingAsTrack(e){let t=this._backingToTrack.get(e);if(t)return t;let r=e.getType()==="video"?new Xt(this,e):new mn(this,e);return this._backingToTrack.set(e,r),r}async getMimeType(){return(await this._getDemuxer()).getMimeType()}async getMetadataTags(){return(await this._getDemuxer()).getMetadataTags()}dispose(){if(!this._disposed){this._disposed=!0;for(let e of this._disposeCallbacks)e();this._disposeCallbacks.clear();for(let e of this._sourceRefs)e.free();this._sourceRefs.length=0,this._sourceCache.length=0,this._demuxerPromise&&this._demuxerPromise.then(e=>e.dispose()).catch(()=>{})}}[Symbol.dispose](){this.dispose()}},Ki=class extends Error{constructor(e="Input has an unsupported or unrecognizable format."){super(e),this.name="UnsupportedInputFormatError"}},pe=class extends Error{constructor(e="Input has been disposed."){super(e),this.name="InputDisposedError"}};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var as=class{constructor(e){this.source=e}get fileSize(){let e=this.source._getFileSize();if(e===void 0)throw new Error("Reading file size too early; read required first.");return e}get fileSizeNonStrict(){return this.source._getFileSize()??null}requestSlice(e,t){if(this.source._disposed)throw new pe;if(e<0||this.fileSizeNonStrict!==null&&e+t>this.fileSizeNonStrict)return null;if(t===0){let a=new Uint8Array(0);return new mt(a,$(a),0,e,e)}let i=e+t,r=this.source._read(e,i,Ra,Ia);return N(r)?r.then(a=>a?new mt(a.bytes,a.view,a.offset,e,i):null):r?new mt(r.bytes,r.view,r.offset,e,i):null}requestSliceRange(e,t,i){if(this.source._disposed)throw new pe;if(e<0)return null;if(this.fileSizeNonStrict!==null)return this.requestSlice(e,ut(this.fileSizeNonStrict-e,t,i));{let r=this.requestSlice(e,i),a=s=>s||(M(this.fileSizeNonStrict!==null),this.requestSlice(e,ut(this.fileSizeNonStrict-e,t,i)));return N(r)?r.then(a):a(r)}}requestEntireFile(){if(this.fileSizeNonStrict!==null)return this.requestSlice(0,this.fileSizeNonStrict);let e=1024;return(async()=>{let t=[],i=0;for(;;){if(t.length===1&&this.fileSizeNonStrict!==null)return this.requestSlice(0,this.fileSizeNonStrict);let s=this.requestSliceRange(i,0,e);if(N(s)&&(s=await s),!s||s.length===0)break;let o=Y(s,s.length);t.push(o),i+=s.length}let r=new Uint8Array(i),a=0;for(let s of t)r.set(s,a),a+=s.length;return new mt(r,$(r),0,0,i)})()}},mt=class n{constructor(e,t,i,r,a){this.bytes=e,this.view=t,this.offset=i,this.start=r,this.end=a,this.bufferPos=r-i}static tempFromBytes(e){return new n(e,$(e),0,0,e.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(e,t=this.end-e){if(e<this.start||e+t>this.end)throw new RangeError("Slicing outside of original slice.");return new n(this.bytes,this.view,this.offset,e,e+t)}},gt=(n,e)=>{if(e<0||n.filePos<n.start||n.filePos+e>n.end)throw new RangeError(`Tried reading [${n.filePos}, ${n.filePos+e}), but slice is [${n.start}, ${n.end}). This is likely an internal error, please report it alongside the file that caused it.`)},Y=(n,e)=>{gt(n,e);let t=n.bytes.subarray(n.bufferPos,n.bufferPos+e);return n.bufferPos+=e,t},V=n=>(gt(n,1),n.view.getUint8(n.bufferPos++));var fe=n=>{gt(n,2);let e=n.view.getUint16(n.bufferPos,!1);return n.bufferPos+=2,e},Et=n=>{gt(n,3);let e=rn(n.view,n.bufferPos,!1);return n.bufferPos+=3,e},wi=n=>{gt(n,2);let e=n.view.getInt16(n.bufferPos,!1);return n.bufferPos+=2,e};var P=n=>{gt(n,4);let e=n.view.getUint32(n.bufferPos,!1);return n.bufferPos+=4,e};var Tt=n=>{gt(n,4);let e=n.view.getInt32(n.bufferPos,!1);return n.bufferPos+=4,e};var Me=n=>{let e=P(n),t=P(n);return e*4294967296+t},qc=n=>{let e=Tt(n),t=P(n);return e*4294967296+t};var nl=n=>{gt(n,4);let e=n.view.getFloat32(n.bufferPos,!1);return n.bufferPos+=4,e},kr=n=>{gt(n,8);let e=n.view.getFloat64(n.bufferPos,!1);return n.bufferPos+=8,e},Ge=(n,e)=>{gt(n,e);let t="";for(let i=0;i<e;i++)t+=String.fromCharCode(n.bytes[n.bufferPos++]);return t};/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Fl=7;/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var Qe;(function(n){n[n.NON_IDR_SLICE=1]="NON_IDR_SLICE",n[n.SLICE_DPA=2]="SLICE_DPA",n[n.SLICE_DPB=3]="SLICE_DPB",n[n.SLICE_DPC=4]="SLICE_DPC",n[n.IDR=5]="IDR",n[n.SEI=6]="SEI",n[n.SPS=7]="SPS",n[n.PPS=8]="PPS",n[n.AUD=9]="AUD",n[n.SPS_EXT=13]="SPS_EXT"})(Qe||(Qe={}));var ge;(function(n){n[n.RASL_N=8]="RASL_N",n[n.RASL_R=9]="RASL_R",n[n.BLA_W_LP=16]="BLA_W_LP",n[n.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",n[n.VPS_NUT=32]="VPS_NUT",n[n.SPS_NUT=33]="SPS_NUT",n[n.PPS_NUT=34]="PPS_NUT",n[n.AUD_NUT=35]="AUD_NUT",n[n.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",n[n.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"})(ge||(ge={}));var cs=function*(n){let e=0,t=-1;for(;e<n.length-2;){let i=n.indexOf(0,e);if(i===-1||i>=n.length-2)break;e=i;let r=0;if(e+3<n.length&&n[e+1]===0&&n[e+2]===0&&n[e+3]===1?r=4:n[e+1]===0&&n[e+2]===1&&(r=3),r===0){e++;continue}t!==-1&&e>t&&(yield{offset:t,length:e-t}),t=e+r,e=t}t!==-1&&t<n.length&&(yield{offset:t,length:n.length-t})},Ll=function*(n,e){let t=0,i=new DataView(n.buffer,n.byteOffset,n.byteLength);for(;t+e<=n.length;){let r;e===1?r=i.getUint8(t):e===2?r=i.getUint16(t,!1):e===3?r=rn(i,t,!1):(M(e===4),r=i.getUint32(t,!1)),t+=e,yield{offset:t,length:r},t+=r}},Ga=(n,e)=>{if(e.description){let r=(xe(e.description)[4]&3)+1;return Ll(n,r)}else return cs(n)},Gi=n=>n&31,ls=n=>{let e=new Uint8Array(n.length),t=n.length,i=0;for(let r=0;r<t;r++)r+2<t&&n[r]===0&&n[r+1]===0&&n[r+2]===3?(e[i++]=0,e[i++]=0,r+=2):e[i++]=n[r];return e.subarray(0,i)},qh=n=>{let e=[],t=0;for(let i of n)t===2&&i<=3&&(e.push(3),t=0),e.push(i),t=i===0?t+1:0;return new Uint8Array(e)},Ya=new Uint8Array([0,0,0,1]),zl=n=>{let e=n.reduce((r,a)=>r+Ya.byteLength+a.byteLength,0),t=new Uint8Array(e),i=0;for(let r of n)t.set(Ya,i),i+=Ya.byteLength,t.set(r,i),i+=r.byteLength;return t},Vl=(n,e)=>{let t=n.reduce((a,s)=>a+e+s.byteLength,0),i=new Uint8Array(t),r=0;for(let a of n){let s=new DataView(i.buffer,i.byteOffset,i.byteLength);switch(e){case 1:s.setUint8(r,a.byteLength);break;case 2:s.setUint16(r,a.byteLength,!1);break;case 3:fc(s,r,a.byteLength,!1);break;case 4:s.setUint32(r,a.byteLength,!1);break}r+=e,i.set(a,r),r+=a.byteLength}return i},Ml=(n,e)=>{if(e.description){let r=(xe(e.description)[4]&3)+1;return Vl(n,r)}else return zl(n)},Pr=n=>{try{let e=[],t=[],i=[];for(let o of cs(n)){let c=n.subarray(o.offset,o.offset+o.length),l=Gi(c[0]);l===Qe.SPS&&e.length<31?e.push(c):l===Qe.PPS&&t.length<255?t.push(c):l===Qe.SPS_EXT&&i.length<255&&i.push(c)}if(e.length===0||t.length===0)return null;let r=e[0],a=Ct(r);if(!a)return null;let s=Za(a.profileIdc);return{configurationVersion:1,avcProfileIndication:a.profileIdc,profileCompatibility:a.constraintFlags,avcLevelIndication:a.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:e,pictureParameterSets:t,chromaFormat:s?a.chromaFormatIdc:null,bitDepthLumaMinus8:s?a.bitDepthLumaMinus8:null,bitDepthChromaMinus8:s?a.bitDepthChromaMinus8:null,sequenceParameterSetExt:s?i:null}}catch(e){return q._error("Error building AVC Decoder Configuration Record:",e),null}},El=n=>{let e=[];e.push(n.configurationVersion),e.push(n.avcProfileIndication),e.push(n.profileCompatibility),e.push(n.avcLevelIndication),e.push(252|n.lengthSizeMinusOne&3),e.push(224|n.sequenceParameterSets.length&31);for(let t of n.sequenceParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}e.push(n.pictureParameterSets.length);for(let t of n.pictureParameterSets){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}if(Za(n.avcProfileIndication)&&n.chromaFormat!==null){M(n.bitDepthLumaMinus8!==null),M(n.bitDepthChromaMinus8!==null),M(n.sequenceParameterSetExt!==null),e.push(252|n.chromaFormat&3),e.push(248|n.bitDepthLumaMinus8&7),e.push(248|n.bitDepthChromaMinus8&7),e.push(n.sequenceParameterSetExt.length);for(let t of n.sequenceParameterSetExt){let i=t.byteLength;e.push(i>>8),e.push(i&255);for(let r=0;r<i;r++)e.push(t[r])}}return new Uint8Array(e)},qn=n=>{try{let e=$(n),t=0,i=e.getUint8(t++),r=e.getUint8(t++),a=e.getUint8(t++),s=e.getUint8(t++),o=e.getUint8(t++)&3,c=e.getUint8(t++)&31,l=[];for(let f=0;f<c;f++){let p=e.getUint16(t,!1);t+=2,l.push(n.subarray(t,t+p)),t+=p}let u=e.getUint8(t++),h=[];for(let f=0;f<u;f++){let p=e.getUint16(t,!1);t+=2,h.push(n.subarray(t,t+p)),t+=p}let d={configurationVersion:i,avcProfileIndication:r,profileCompatibility:a,avcLevelIndication:s,lengthSizeMinusOne:o,sequenceParameterSets:l,pictureParameterSets:h,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(Za(r)&&t+4<=n.length){let f=e.getUint8(t++)&3,p=e.getUint8(t++)&7,m=e.getUint8(t++)&7,g=e.getUint8(t++);d.chromaFormat=f,d.bitDepthLumaMinus8=p,d.bitDepthChromaMinus8=m;let y=[];for(let x=0;x<g;x++){let b=e.getUint16(t,!1);t+=2,y.push(n.subarray(t,t+b)),t+=b}d.sequenceParameterSetExt=y}return d}catch(e){return q._error("Error deserializing AVC Decoder Configuration Record:",e),null}},Za=n=>n!==66&&n!==77&&n!==88,Hl={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Ct=n=>{try{let e=ls(n),t=new se(e);if(t.skipBits(1),t.skipBits(2),t.readBits(5)!==7)return null;let r=t.readAlignedByte(),a=t.readAlignedByte(),s=t.readAlignedByte();F(t);let o=1,c=0,l=0,u=0;if((r===100||r===110||r===122||r===244||r===44||r===83||r===86||r===118||r===128||r===138||r===139||r===134||r===135||r===144)&&(o=F(t),o===3&&(u=t.readBits(1)),c=F(t),l=F(t),t.skipBits(1),t.readBits(1))){for(let L=0;L<(o!==3?8:12);L++)if(t.readBits(1)){let de=L<6?16:64,ye=8,oe=8;for(let Te=0;Te<de;Te++){if(oe!==0){let Oe=at(t);oe=(ye+Oe+256)%256}ye=oe===0?ye:oe}}}F(t);let h=F(t);if(h===0)F(t);else if(h===1){t.skipBits(1),at(t),at(t);let K=F(t);for(let L=0;L<K;L++)at(t)}let d=F(t);t.skipBits(1);let f=F(t),p=F(t),m=t.readBits(1);m||t.skipBits(1);let g=16*(f+1),y=16*(2-m)*(p+1),x=g,b=y;if(t.skipBits(1),t.readBits(1)){let K=F(t),L=F(t),ae=F(t),de=F(t),ye,oe;if((u===0?o:0)===0)ye=1,oe=2-m;else{let Oe=o===3?1:2,Cn=o===1?2:1;ye=Oe,oe=Cn*(2-m)}x-=ye*(K+L),b-=oe*(ae+de)}if(x<=0||b<=0)return null;let _=2,A=2,T=2,w=0,E={num:1,den:1},R=null,k=null,I=null,D=null,O=t.pos;if(t.readBits(1)){if(t.readBits(1)){let Oe=t.readBits(8);if(Oe===255)E={num:t.readBits(16),den:t.readBits(16)};else{let Cn=Hl[Oe];Cn&&(E=Cn)}}t.readBits(1)&&t.skipBits(1),t.readBits(1)&&(t.skipBits(3),w=t.readBits(1),t.readBits(1)&&(_=t.readBits(8),A=t.readBits(8),T=t.readBits(8))),t.readBits(1)&&(F(t),F(t)),t.readBits(1)&&(t.skipBits(32),t.skipBits(32),t.skipBits(1));let oe=t.readBits(1);oe&&Bl(t);let Te=t.readBits(1);Te&&Bl(t),(oe||Te)&&t.skipBits(1),t.skipBits(1),I=t.pos,D=t.readBits(1),D&&(t.skipBits(1),F(t),F(t),F(t),F(t),R=Math.min(F(t),16),k=Math.min(F(t),16))}if(R===null){M(k===null);let K=a&16;if((r===44||r===86||r===100||r===110||r===122||r===244)&&K)R=0,k=0;else{let L=f+1,ae=p+1,de=(2-m)*ae,ye=s===11&&K&&(r===66||r===77||r===88),oe=$a.find(Oe=>Oe.level>=(ye?10:s))??me($a),Te=Math.min(Math.floor(oe.maxDpbMbs/(L*de)),16);R=Te,k=Math.min(Math.max(Te,d),16)}}return M(k!==null),{emulationUnpreventedBytes:e,profileIdc:r,constraintFlags:a,levelIdc:s,frameMbsOnlyFlag:m,chromaFormatIdc:o,bitDepthLumaMinus8:c,bitDepthChromaMinus8:l,codedWidth:g,codedHeight:y,displayWidth:x,displayHeight:b,pixelAspectRatio:E,colourPrimaries:_,matrixCoefficients:T,transferCharacteristics:A,fullRangeFlag:w,numReorderFrames:R,maxDecFrameBuffering:k,vuiParametersFlagBitOffset:O,bitstreamRestrictionFlagBitOffset:I,bitstreamRestrictionFlag:D}}catch(e){return q._error("Error parsing AVC SPS:",e),null}},Bl=n=>{let e=F(n);n.skipBits(4),n.skipBits(4);for(let t=0;t<=e;t++)F(n),F(n),n.skipBits(1);n.skipBits(5),n.skipBits(5),n.skipBits(5),n.skipBits(5)},Wa=n=>{M(n.bitstreamRestrictionFlag!==1);let e=new Uint8Array(n.emulationUnpreventedBytes.byteLength+64),t=new se(n.emulationUnpreventedBytes),i=new se(e);n.bitstreamRestrictionFlag===null?(i.copyBits(n.vuiParametersFlagBitOffset,t),i.writeBits(1,1),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0),i.writeBits(1,0)):(M(n.bitstreamRestrictionFlagBitOffset!==null),i.copyBits(n.bitstreamRestrictionFlagBitOffset,t)),i.writeBits(1,1),i.writeBits(1,1),nn(i,2),nn(i,1),nn(i,16),nn(i,16),nn(i,n.numReorderFrames),nn(i,n.maxDecFrameBuffering),i.writeBits(1,1),i.writeBits((8-i.pos%8)%8,0);let r=i.pos/8;return M(Number.isInteger(r)),qh(e.subarray(0,r))},Xh=(n,e)=>{if(e.description){let r=(xe(e.description)[21]&3)+1;return Vl(n,r)}else return zl(n)},qi=(n,e)=>{if(e.description){let r=(xe(e.description)[21]&3)+1;return Ll(n,r)}else return cs(n)},Xi=n=>n>>1&63,Ai=n=>{try{let e=new se(ls(n));e.skipBits(16),e.readBits(4);let t=e.readBits(3),i=e.readBits(1),{general_profile_space:r,general_tier_flag:a,general_profile_idc:s,general_profile_compatibility_flags:o,general_constraint_indicator_flags:c,general_level_idc:l}=Yh(e,t);F(e);let u=F(e),h=0;u===3&&(h=e.readBits(1));let d=F(e),f=F(e),p=d,m=f;if(e.readBits(1)){let D=F(e),O=F(e),H=F(e),K=F(e),L=1,ae=1,de=h===0?u:0;de===1?(L=2,ae=2):de===2&&(L=2,ae=1),p-=(D+O)*L,m-=(H+K)*ae}if(p<=0||m<=0)return null;let g=F(e),y=F(e),x=F(e),v=e.readBits(1)?0:t,_=0;for(let D=v;D<=t;D++)F(e),_=F(e),F(e);F(e),F(e),F(e),F(e),F(e),F(e),e.readBits(1)&&e.readBits(1)&&Kh(e),e.skipBits(1),e.skipBits(1),e.readBits(1)&&(e.skipBits(4),e.skipBits(4),F(e),F(e),e.skipBits(1));let A=F(e);if($h(e,A),e.readBits(1)){let D=F(e);for(let O=0;O<D;O++)e.skipBits(x+4),e.skipBits(1)}e.skipBits(1),e.skipBits(1);let T=2,w=2,E=2,R=0,k=0,I={num:1,den:1};if(e.readBits(1)){let D=Jh(e,t);I=D.pixelAspectRatio,T=D.colourPrimaries,w=D.transferCharacteristics,E=D.matrixCoefficients,R=D.fullRangeFlag,k=D.minSpatialSegmentationIdc}return{displayWidth:p,displayHeight:m,pixelAspectRatio:I,colourPrimaries:T,transferCharacteristics:w,matrixCoefficients:E,fullRangeFlag:R,maxDecFrameBuffering:Math.min(_+1,16),spsMaxSubLayersMinus1:t,spsTemporalIdNestingFlag:i,generalProfileSpace:r,generalTierFlag:a,generalProfileIdc:s,generalProfileCompatibilityFlags:o,generalConstraintIndicatorFlags:c,generalLevelIdc:l,chromaFormatIdc:u,bitDepthLumaMinus8:g,bitDepthChromaMinus8:y,minSpatialSegmentationIdc:k}}catch(e){return q._error("Error parsing HEVC SPS:",e),null}},Dr=n=>{try{let e=[],t=[],i=[],r=[],a=[];for(let h of cs(n)){let d=n.subarray(h.offset,h.offset+h.length),f=Xi(d[0]);f===ge.VPS_NUT&&e.length<65535?e.push(d):f===ge.SPS_NUT&&t.length<65535?t.push(d):f===ge.PPS_NUT&&i.length<65535?i.push(d):f===ge.PREFIX_SEI_NUT&&r.length<65535?r.push(d):f===ge.SUFFIX_SEI_NUT&&a.length<65535&&a.push(d)}if(t.length===0||i.length===0)return null;let o=Ai(t[0]);if(!o)return null;let c=0;if(i.length>0){let h=i[0],d=new se(ls(h));d.skipBits(16),F(d),F(d),d.skipBits(1),d.skipBits(1),d.skipBits(3),d.skipBits(1),d.skipBits(1),F(d),F(d),at(d),d.skipBits(1),d.skipBits(1),d.readBits(1)&&F(d),at(d),at(d),d.skipBits(1),d.skipBits(1),d.skipBits(1),d.skipBits(1);let f=d.readBits(1),p=d.readBits(1);!f&&!p?c=0:f&&!p?c=2:!f&&p?c=3:c=0}let l=[...e.length?[{arrayCompleteness:1,nalUnitType:ge.VPS_NUT,nalUnits:e}]:[],...t.length?[{arrayCompleteness:1,nalUnitType:ge.SPS_NUT,nalUnits:t}]:[],...i.length?[{arrayCompleteness:1,nalUnitType:ge.PPS_NUT,nalUnits:i}]:[],...r.length?[{arrayCompleteness:0,nalUnitType:ge.PREFIX_SEI_NUT,nalUnits:r}]:[],...a.length?[{arrayCompleteness:0,nalUnitType:ge.SUFFIX_SEI_NUT,nalUnits:a}]:[]];return{configurationVersion:1,generalProfileSpace:o.generalProfileSpace,generalTierFlag:o.generalTierFlag,generalProfileIdc:o.generalProfileIdc,generalProfileCompatibilityFlags:o.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:o.generalConstraintIndicatorFlags,generalLevelIdc:o.generalLevelIdc,minSpatialSegmentationIdc:o.minSpatialSegmentationIdc,parallelismType:c,chromaFormatIdc:o.chromaFormatIdc,bitDepthLumaMinus8:o.bitDepthLumaMinus8,bitDepthChromaMinus8:o.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:o.spsMaxSubLayersMinus1+1,temporalIdNested:o.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:l}}catch(e){return q._error("Error building HEVC Decoder Configuration Record:",e),null}},Yh=(n,e)=>{let t=n.readBits(2),i=n.readBits(1),r=n.readBits(5),a=0;for(let u=0;u<32;u++)a=a<<1|n.readBits(1);let s=new Uint8Array(6);for(let u=0;u<6;u++)s[u]=n.readBits(8);let o=n.readBits(8),c=[],l=[];for(let u=0;u<e;u++)c.push(n.readBits(1)),l.push(n.readBits(1));if(e>0)for(let u=e;u<8;u++)n.skipBits(2);for(let u=0;u<e;u++)c[u]&&n.skipBits(88),l[u]&&n.skipBits(8);return{general_profile_space:t,general_tier_flag:i,general_profile_idc:r,general_profile_compatibility_flags:a,general_constraint_indicator_flags:s,general_level_idc:o}},Kh=n=>{for(let e=0;e<4;e++)for(let t=0;t<(e===3?2:6);t++)if(!n.readBits(1))F(n);else{let r=Math.min(64,1<<4+(e<<1));e>1&&at(n);for(let a=0;a<r;a++)at(n)}},$h=(n,e)=>{let t=[];for(let i=0;i<e;i++)t[i]=Zh(n,i,e,t)},Zh=(n,e,t,i)=>{let r=0,a=0,s=0;if(e!==0&&(a=n.readBits(1)),a){if(e===t){let c=F(n);s=e-(c+1)}else s=e-1;n.readBits(1),F(n);let o=i[s]??0;for(let c=0;c<=o;c++)(n.readBits(1)||n.readBits(1))&&r++}else{let o=F(n),c=F(n);for(let l=0;l<o;l++)F(n),n.readBits(1);for(let l=0;l<c;l++)F(n),n.readBits(1);r=o+c}return r},Jh=(n,e)=>{let t=2,i=2,r=2,a=0,s=0,o={num:1,den:1};if(n.readBits(1)){let c=n.readBits(8);if(c===255)o={num:n.readBits(16),den:n.readBits(16)};else{let l=Hl[c];l&&(o=l)}}return n.readBits(1)&&n.readBits(1),n.readBits(1)&&(n.readBits(3),a=n.readBits(1),n.readBits(1)&&(t=n.readBits(8),i=n.readBits(8),r=n.readBits(8))),n.readBits(1)&&(F(n),F(n)),n.readBits(1),n.readBits(1),n.readBits(1),n.readBits(1)&&(F(n),F(n),F(n),F(n)),n.readBits(1)&&(n.readBits(32),n.readBits(32),n.readBits(1)&&F(n),n.readBits(1)&&jh(n,!0,e)),n.readBits(1)&&(n.readBits(1),n.readBits(1),n.readBits(1),s=F(n),F(n),F(n),F(n),F(n)),{pixelAspectRatio:o,colourPrimaries:t,transferCharacteristics:i,matrixCoefficients:r,fullRangeFlag:a,minSpatialSegmentationIdc:s}},jh=(n,e,t)=>{let i=!1,r=!1,a=!1;e&&(i=n.readBits(1)===1,r=n.readBits(1)===1,(i||r)&&(a=n.readBits(1)===1,a&&(n.readBits(8),n.readBits(5),n.readBits(1),n.readBits(5)),n.readBits(4),n.readBits(4),a&&n.readBits(4),n.readBits(5),n.readBits(5),n.readBits(5)));for(let s=0;s<=t;s++){let o=n.readBits(1)===1,c=!0;o||(c=n.readBits(1)===1);let l=!1;c?F(n):l=n.readBits(1)===1;let u=1;l||(u=F(n)+1),i&&Ul(n,u,a),r&&Ul(n,u,a)}},Ul=(n,e,t)=>{for(let i=0;i<e;i++)F(n),F(n),t&&(F(n),F(n)),n.readBits(1)};var Fr=n=>{try{let e=$(n),t=0,i=e.getUint8(t++),r=e.getUint8(t++),a=r>>6&3,s=r>>5&1,o=r&31,c=e.getUint32(t,!1);t+=4;let l=n.subarray(t,t+6);t+=6;let u=e.getUint8(t++),h=(e.getUint8(t++)&15)<<8|e.getUint8(t++),d=e.getUint8(t++)&3,f=e.getUint8(t++)&3,p=e.getUint8(t++)&7,m=e.getUint8(t++)&7,g=e.getUint16(t,!1);t+=2;let y=e.getUint8(t++),x=y>>6&3,b=y>>3&7,v=y>>2&1,_=y&3,A=e.getUint8(t++),T=[];for(let w=0;w<A;w++){let E=e.getUint8(t++),R=E>>7&1,k=E&63,I=e.getUint16(t,!1);t+=2;let D=[];for(let O=0;O<I;O++){let H=e.getUint16(t,!1);t+=2,D.push(n.subarray(t,t+H)),t+=H}T.push({arrayCompleteness:R,nalUnitType:k,nalUnits:D})}return{configurationVersion:i,generalProfileSpace:a,generalTierFlag:s,generalProfileIdc:o,generalProfileCompatibilityFlags:c,generalConstraintIndicatorFlags:l,generalLevelIdc:u,minSpatialSegmentationIdc:h,parallelismType:d,chromaFormatIdc:f,bitDepthLumaMinus8:p,bitDepthChromaMinus8:m,avgFrameRate:g,constantFrameRate:x,numTemporalLayers:b,temporalIdNested:v,lengthSizeMinusOne:_,arrays:T}}catch(e){return q._error("Error deserializing HEVC Decoder Configuration Record:",e),null}},De;(function(n){n[n.audAllowed=0]="audAllowed",n[n.beforeFirstVcl=1]="beforeFirstVcl",n[n.afterFirstVcl=2]="afterFirstVcl",n[n.eoBitstreamAllowed=3]="eoBitstreamAllowed",n[n.noMoreDataAllowed=4]="noMoreDataAllowed"})(De||(De={}));var Cl=(n,e)=>{let t=new Set,i=De.audAllowed;for(let a of qi(n,e)){if(i===De.noMoreDataAllowed){t.add(a.offset);continue}let s=Xi(n[a.offset]);if(i===De.eoBitstreamAllowed&&s!==37){t.add(a.offset);continue}let o=!1;s===35?i>De.audAllowed?o=!0:i=De.beforeFirstVcl:s<=31?i>De.afterFirstVcl?o=!0:i=De.afterFirstVcl:s===36?i!==De.afterFirstVcl?o=!0:i=De.eoBitstreamAllowed:s===37?i<De.afterFirstVcl?o=!0:i=De.noMoreDataAllowed:s===32||s===33||s===34||s===39||s>=41&&s<=44||s>=48&&s<=55?i>De.beforeFirstVcl?o=!0:i=De.beforeFirstVcl:(s===38||s===40||s>=45&&s<=47||s>=56&&s<=63)&&i<De.afterFirstVcl&&(o=!0),o&&t.add(a.offset)}if(t.size===0)return null;let r=[];for(let a of qi(n,e))t.has(a.offset)||r.push(n.subarray(a.offset,a.offset+a.length));return Xh(r,e)},Qh={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},Br=n=>{let e=new se(n);if(e.readBits(2)!==2)return null;let i=e.readBits(1),a=(e.readBits(1)<<1)+i;if(a===3&&e.skipBits(1),e.readBits(1)===1||e.readBits(1)!==0||(e.skipBits(2),e.readBits(24)!==4817730))return null;let l=8;a>=2&&(l=e.readBits(1)?12:10);let u=e.readBits(3),h=0,d=0;if(u!==7)if(d=e.readBits(1),a===1||a===3){let w=e.readBits(1),E=e.readBits(1);h=!w&&!E?3:w&&!E?2:1,e.skipBits(1)}else h=1;else h=3,d=1,(a===1||a===3)&&e.skipBits(1);let f=e.readBits(16),p=e.readBits(16),m=f+1,g=p+1,y=m*g,x=me($i).level;for(let T of $i)if(y<=T.maxPictureSize){x=T.level;break}let b=Qh[u],v=b?.colourPrimaries??2,_=b?.transferCharacteristics??2,A=b?.matrixCoefficients??2;return{profile:a,level:x,bitDepth:l,chromaSubsampling:h,videoFullRangeFlag:d,colourPrimaries:v,transferCharacteristics:_,matrixCoefficients:A}},Xc=n=>n.colourPrimaries!==2||n.transferCharacteristics!==2||n.matrixCoefficients!==2,Wl=function*(n){let e=new se(n),t=()=>{let i=0;for(let r=0;r<8;r++){let a=e.readAlignedByte();if(i+=(a&127)*2**(r*7),!(a&128))break;if(r===7&&a&128)return null}return i>2**32-1?null:i};for(;e.getBitsLeft()>=8;){e.skipBits(1);let i=e.readBits(4),r=e.readBits(1),a=e.readBits(1);e.skipBits(1),r&&e.skipBits(8);let s;if(a){let o=t();if(o===null)return;s=o}else s=Math.floor(e.getBitsLeft()/8);M(e.pos%8===0),yield{type:i,data:n.subarray(e.pos/8,e.pos/8+s)},e.skipBits(s*8)}},Xn=n=>{for(let{type:e,data:t}of Wl(n)){if(e!==1)continue;let i=new se(t),r=i.readBits(3),a=i.readBits(1),s=i.readBits(1),o=0,c=0,l=0;if(s)o=i.readBits(5);else{let R=i.readBits(1),k=0;if(R){if(i.skipBits(32),i.skipBits(32),i.readBits(1)){let H=0;for(;H<32&&!i.readBits(1);)H++;H<32&&i.skipBits(H)}k=i.readBits(1),k&&(l=i.readBits(5),i.skipBits(32),i.skipBits(5),i.skipBits(5))}let I=i.readBits(1),D=i.readBits(5);for(let O=0;O<=D;O++){i.skipBits(12);let H=i.readBits(5);if(O===0&&(o=H),H>7){let K=i.readBits(1);O===0&&(c=K)}if(k&&i.readBits(1)){let L=l+1;i.skipBits(L),i.skipBits(L),i.skipBits(1)}I&&i.readBits(1)&&i.skipBits(4)}}let u=i.readBits(4),h=i.readBits(4),d=u+1;i.skipBits(d);let f=h+1;i.skipBits(f);let p=0;if(s?p=0:p=i.readBits(1),p&&(i.skipBits(4),i.skipBits(3)),i.skipBits(1),i.skipBits(1),i.skipBits(1),!s){i.skipBits(1),i.skipBits(1),i.skipBits(1),i.skipBits(1);let R=i.readBits(1);R&&(i.skipBits(1),i.skipBits(1));let k=i.readBits(1),I=0;k?I=2:I=i.readBits(1),I>0&&(i.readBits(1)||i.skipBits(1)),R&&i.skipBits(3)}i.skipBits(1),i.skipBits(1),i.skipBits(1);let m=i.readBits(1),g=8;r===2&&m?g=i.readBits(1)?12:10:r<=2&&(g=m?10:8);let y=0;r!==1&&(y=i.readBits(1));let x=2,b=2,v=2;i.readBits(1)&&(x=i.readBits(8),b=i.readBits(8),v=i.readBits(8));let A=0,T=1,w=1,E=0;return y?A=i.readBits(1):x===1&&b===13&&v===0?(A=1,T=0,w=0):(A=i.readBits(1),r===0?(T=1,w=1):r===1?(T=0,w=0):g===12?(T=i.readBits(1),w=T?i.readBits(1):0):(T=1,w=0),T&&w&&(E=i.readBits(2))),{profile:r,level:o,tier:c,bitDepth:g,monochrome:y,chromaSubsamplingX:T,chromaSubsamplingY:w,chromaSamplePosition:E,videoFullRangeFlag:A,colourPrimaries:x,transferCharacteristics:b,matrixCoefficients:v}}return null},Ur=n=>n.colourPrimaries!==2||n.transferCharacteristics!==2||n.matrixCoefficients!==2,Or=n=>{if(n.length<28)return null;let t=$(n);return t.getUint32(4)!==1768124518||t.getUint16(8)<20?null:{fullRange:!1,colourPrimaries:t.getUint8(22),transferCharacteristics:t.getUint8(23),matrixCoefficients:t.getUint8(24)}},Rl=n=>{if(n.byteLength<19)throw new Error("Invalid Opus identification header: too short.");let e=$(n),t=e.getUint8(9),i=e.getUint16(10,!0),r=e.getUint32(12,!0),a=e.getInt16(16,!0),s=e.getUint8(18),o=null;return s&&(o=n.subarray(19)),{outputChannelCount:t,preSkip:i,inputSampleRate:r,outputGain:a,channelMappingFamily:s,channelMappingTable:o}},ed=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],Ea=n=>{let e=n[0]>>3,t=n[0]&3,i;return t===0?i=1:t===1||t===2?i=2:i=n[1]&63,{durationInSamples:ed[e]*i}},td=n=>{if(n.length<7)throw new Error("Setup header is too short.");if(n[0]!==5)throw new Error("Wrong packet type in Setup header.");if(String.fromCharCode(...n.slice(1,7))!=="vorbis")throw new Error("Invalid packet signature in Setup header.");let t=n.length,i=new Uint8Array(t);for(let h=0;h<t;h++)i[h]=n[t-1-h];let r=new se(i),a=0;for(;r.getBitsLeft()>97;)if(r.readBits(1)===1){a=r.pos;break}if(a===0)throw new Error("Invalid Setup header: framing bit not found.");let s=0,o=!1,c=0;for(;r.getBitsLeft()>=97;){let h=r.pos,d=r.readBits(8),f=r.readBits(16),p=r.readBits(16);if(d>63||f!==0||p!==0){r.pos=h;break}if(r.skipBits(1),s++,s>64)break;r.clone().readBits(6)+1===s&&(o=!0,c=s)}if(!o)throw new Error("Invalid Setup header: mode header not found.");if(c>63)throw new Error(`Unsupported mode count: ${c}.`);let l=c;r.pos=0,r.skipBits(a);let u=Array(l).fill(0);for(let h=l-1;h>=0;h--)r.skipBits(40),u[h]=r.readBits(1);return{modeBlockflags:u}},rs=(n,e,t)=>{switch(n){case"avc":{for(let i of Ga(t,e)){let r=t[i.offset],a=Gi(r);if(a>=Qe.NON_IDR_SLICE&&a<=Qe.SLICE_DPC)return"delta";if(a===Qe.IDR)return"key";if(a===Qe.SEI&&!sn()){let s=t.subarray(i.offset,i.offset+i.length),o=ls(s),c=1;do{let l=0;for(;;){let d=o[c++];if(d===void 0||(l+=d,d<255))break}let u=0;for(;;){let d=o[c++];if(d===void 0||(u+=d,d<255))break}if(l===6){let d=new se(o);d.pos=8*c;let f=-1;try{f=F(d)}catch{}let p=d.readBits(1);if(f===0&&p===1)return"key"}c+=u}while(c<o.length-1)}}return"delta"}case"hevc":{for(let i of qi(t,e)){let r=Xi(t[i.offset]);if(r<ge.BLA_W_LP)return"delta";if(r<=ge.RSV_IRAP_VCL23)return"key"}return"delta"}case"vp8":return(t[0]&1)===0?"key":"delta";case"vp9":{let i=new se(t);if(i.readBits(2)!==2)return null;let r=i.readBits(1);return(i.readBits(1)<<1)+r===3&&i.skipBits(1),i.readBits(1)?null:i.readBits(1)===0?"key":"delta"}case"av1":{let i=!1;for(let{type:r,data:a}of Wl(t))if(r===1){let s=new se(a);s.skipBits(4),i=!!s.readBits(1)}else if(r===3||r===6||r===7){if(i)return"key";let s=new se(a);if(s.readBits(1))return null;let c=s.readBits(2),l=s.readBits(1);return c===0&&l===1?"key":"delta"}return null}case"prores":return"key";default:ze(n),M(!1)}},Il=(n,e)=>{if(n==="vp8")return e[0]>>4&1;if(n==="vp9"){let t=r=>{let a=new se(r);a.skipBits(2);let s=a.readBits(1),o=a.readBits(1);return s===1&&o===1&&a.skipBits(1),a.readBits(1)===1?!0:(a.skipBits(1),a.readBits(1)===1)},i=e[e.length-1];if((i&224)===192){let r=(i&7)+1,a=(i>>3&3)+1,s=e.length-(2+r*a);if(e[s]===i){let o=0,c=0;for(let l=0;l<r;l++){let u=0;for(let h=0;h<a;h++)u+=e[s+1+l*a+h]*2**(8*h);t(e.subarray(c,c+u))&&o++,c+=u}return o}}return t(e)?1:0}return 1},Xr=(n,e)=>n==="truehd"?(e.byteLength>=8?$(e).getUint32(4):null)===4168249274?"key":"delta":"key",sl=(n,e,t,i)=>{let{sampleRate:r,numberOfChannels:a}=e;if(t.length===0)return 0;switch(n){case"aac":{if(e.description){let c=an(xe(e.description));if(c.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return c.frameLength/c.coreSampleRate}if(t.length<Fl||t[0]!==255||t[1]>>4!==15)throw new Error("Invalid ADTS frame header.");let s=Si[t[2]>>2&15];if(s===void 0)throw new Error("Invalid AAC sampling frequency index.");return 1024*((t[6]&3)+1)/s}case"opus":return Ea(t).durationInSamples/Vt;case"mp3":{if(t.length<4)throw new Error("Invalid MP3 frame header.");let s=$(t).getUint32(0),{header:o}=Tc(s,null);if(!o)throw new Error("Invalid MP3 frame header.");return o.audioSamplesInFrame/o.sampleRate}case"vorbis":{M(e.description);let s=xe(e.description),o=1,c=[];for(let m=0;m<2;m++){let g=0;for(;;){let y=s[o++];if(g+=y,y<255)break}c.push(g)}let l=$(s).getUint32(o+12,!0),u=s[o+28],h=s.subarray(o+c[0]+c[1]),d={codec:"vorbis",vorbisInfo:{blocksizes:[1<<(u&15),1<<(u>>4)],modeBlockflags:td(h).modeBlockflags},opusInfo:null},f=i?Ma(i,d,null).vorbisBlockSize:null,{durationInSamples:p}=Ma(t,d,f);return p/l}case"flac":{if(t.length<4||(t[0]<<8|t[1])>>1!==32764)throw new Error("Invalid FLAC frame header.");let s=al(t[2]>>4);if(s===null)throw new Error("Invalid FLAC block size.");M(e.description);let o=xe(e.description),c=o[18]<<12|o[19]<<4|o[20]>>4,l=ol(t[2]&15,c);if(l===null)throw new Error("Invalid FLAC sample rate.");let u=mt.tempFromBytes(t);u.skip(4),cl(u);let h=ll(u,s),d=ul(u,l);if(!d)throw new Error("Invalid FLAC sample rate.");return h/d}case"ac3":{let s=0,o=0;for(;o<t.length;){if(o+5>t.length||t[o]!==11||t[o+1]!==119)throw new Error("Invalid AC-3 syncframe.");let c=t[o+4]>>6,l=t[o+4]&63;if(c===3||3*l>=Ol.length)throw new Error("Invalid AC-3 syncframe.");s+=nd/Nn[c],o+=Ol[3*l+c]}return s}case"eac3":{let s=ga(t);if(!s)throw new Error("Invalid E-AC-3 syncframes.");let o=t[4]>>6,c=o===3?la[t[4]>>4&3]:Nn[o];if(c===void 0)throw new Error("Invalid E-AC-3 sample rate.");return 256*s.reduce((u,h)=>u+h.blockCount,0)/c}case"dts":{if(t.length>=9&&$(t).getUint32(0)===rd){let o=((t[4]&1)<<6|t[5]>>2)+1,c=Gl[t[8]>>2&15];if(c===0)throw new Error("Invalid DTS sample rate.");return Ka*o/c}let s=ql(t);if(!s)throw new Error("Invalid DTS frame.");return s.sampleCount/s.sampleRate}case"truehd":{let s=r%44100===0?44100:48e3,o=0,c=0;for(;c<t.length;){let l=c+2<=t.length?2*((t[c]&15)<<8|t[c+1]):0;if(l<4||c+l>t.length)throw new Error("Invalid TrueHD access unit.");o+=40/s,c+=l}return o}case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return Math.floor(t.length/(Yn(n).sampleSize*a))/r;default:ze(n),M(!1)}},Nr;(function(n){n[n.STREAMINFO=0]="STREAMINFO",n[n.VORBIS_COMMENT=4]="VORBIS_COMMENT",n[n.PICTURE=6]="PICTURE"})(Nr||(Nr={}));var ma=[2,1,2,3,3,4,4,5];var Ol=[128,138,192,128,140,192,160,174,240,160,176,240,192,208,288,192,210,288,224,242,336,224,244,336,256,278,384,256,280,384,320,348,480,320,350,480,384,416,288*2,384,418,288*2,448,486,336*2,448,488,336*2,256*2,278*2,384*2,256*2,279*2,384*2,320*2,348*2,480*2,320*2,349*2,480*2,384*2,417*2,576*2,384*2,418*2,576*2,448*2,487*2,672*2,448*2,488*2,672*2,512*2,557*2,768*2,512*2,558*2,768*2,640*2,696*2,960*2,640*2,697*2,960*2,768*2,835*2,1152*2,768*2,836*2,1152*2,896*2,975*2,1344*2,896*2,976*2,1344*2,1024*2,1114*2,1536*2,1024*2,1115*2,1536*2,1152*2,1253*2,1728*2,1152*2,1254*2,1728*2,1280*2,1393*2,1920*2,1280*2,1394*2,1920*2],nd=1536,i1=new Uint8Array([5,4,65,67,45,51]),r1=new Uint8Array([5,4,69,65,67,51]),id=[1,2,3,6];var ga=n=>{let e=[],t=0;for(;t<n.length;){if(t+6>n.length||n[t]!==11||n[t+1]!==119)return null;let i=n[t+2]>>6,r=(n[t+2]&7)<<8|n[t+3],s=n[t+4]>>6===3?3:n[t+4]>>4&3,o=n[t+5]>>3,c=2*(r+1);if(o<=10||t+c>n.length)return null;if(i===1){let l=me(e);if(!l)return null;l.size+=c}else e.push({offset:t,size:c,blockCount:id[s]});t+=c}return e},Yc=n=>{if(n.length<2)return null;let e=new se(n),t=e.readBits(13),i=e.readBits(3),r=[];for(let a=0;a<=i&&!(Math.ceil(e.pos/8)+3>n.length);a++){let s=e.readBits(2),o=e.readBits(5);e.skipBits(1),e.skipBits(1);let c=e.readBits(3),l=e.readBits(3),u=e.readBits(1);e.skipBits(3);let h=e.readBits(4),d=0;h>0?d=e.readBits(9):e.skipBits(1),r.push({fscod:s,fscod2:null,bsid:o,bsmod:c,acmod:l,lfeon:u,numDepSub:h,chanLoc:d})}return r.length===0?null:{dataRate:t,substreams:r}},Kc=n=>{let e=n.substreams[0];return M(e),e.fscod<3?Nn[e.fscod]:e.fscod2!==null&&e.fscod2<3?la[e.fscod2]:null},$c=n=>{let e=n.substreams[0];M(e);let t=ma[e.acmod]+e.lfeon;if(e.numDepSub>0){let i=[2,2,1,1,2,2,2,1,1];for(let r=0;r<9;r++)e.chanLoc&1<<r&&(t+=i[r])}return t},rd=2147385345,sd=1683496997,ad=18,od=10;var Ka=32,ya=20,cd=8,Gl=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],ld=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],ud=[16,16,20,20,0,24,24,0],os=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],hd=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],dd=8,fd=44646,pd=[32e3,44100,48e3,0],md=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],gd=[512,1024,2048,4096],ql=n=>{let e=yd(n),t=$(n),i=e?Math.ceil(e.frameSize/4)*4:0,r=null;for(;i+4<=n.length&&t.getUint32(i)===sd;){let s=xd(n.subarray(i));if(!s)break;r??=s,i+=s.frameSize}if(e)return{frameSize:r?i:e.frameSize,sampleRate:e.sampleRate,numberOfChannels:e.numberOfChannels,sampleCount:e.sampleCount,channelLayout:e.channelLayout,pcmResolution:e.pcmResolution,bitRate:e.bitRate,core:e,hasExtensions:r!==null};if(!r?.asset)return null;let{asset:a}=r;return{frameSize:i,sampleRate:a.sampleRate,numberOfChannels:a.numberOfChannels,sampleCount:a.sampleCount,channelLayout:a.channelLayout,pcmResolution:a.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Lr=n=>{let e=ql(n);return e?.core?e.hasExtensions?"dtsh":"dtsc":null},yd=n=>{if(n.length<ad||n[0]!==127||n[1]!==254||n[2]!==128||n[3]!==1)return null;let e=new se(n);if(e.skipBits(32),e.skipBits(1),e.readBits(5)!==Ka-1)return null;let t=e.readBits(1),i=e.readBits(7)+1;if(i%cd!==0)return null;let r=e.readBits(14)+1;if(r<96)return null;let a=e.readBits(6);if(a>=os.length)return null;let s=Gl[e.readBits(4)];if(s===0)return null;let o=ld[e.readBits(5)];if(e.readBits(1)!==0)return null;e.skipBits(4);let c=e.readBits(3),l=e.readBits(1);e.skipBits(1);let u=e.readBits(2);if(u===3)return null;e.skipBits(1),t&&e.skipBits(16),e.skipBits(7);let h=ud[e.readBits(3)];if(h===0)return null;let d=u!==0;return{frameSize:r,sampleRate:s,numberOfChannels:os[a]+(d?1:0),sampleCount:i*Ka,channelLayout:hd[a]|(d?dd:0),amode:a,lfePresent:d,bitRate:o,pcmResolution:h,extAudioId:l?c:null}},xd=n=>{if(n.length<od||n[0]!==100||n[1]!==88||n[2]!==32||n[3]!==37)return null;let e=new se(n);e.skipBits(32),e.skipBits(8);let t=e.readBits(2),i=e.readBits(1),r=8+4*i,a=16+4*i;e.skipBits(r);let s=e.readBits(a)+1,o={frameSize:s,asset:null};if(!e.readBits(1))return o;let c=pd[e.readBits(2)],l=512*(e.readBits(3)+1);e.readBits(1)&&e.skipBits(36);let u=e.readBits(3)+1,h=e.readBits(3)+1,d=[];for(let y=0;y<u;y++)d.push(e.readBits(t+1));for(let y of d)e.skipBits(8*xr(y));if(e.readBits(1)){e.skipBits(2);let y=e.readBits(2)+1<<2,x=e.readBits(2)+1;e.skipBits(x*y)}for(let y=0;y<h;y++)e.skipBits(a);e.skipBits(9),e.skipBits(3),e.readBits(1)&&e.skipBits(4),e.readBits(1)&&e.skipBits(24),e.readBits(1)&&e.skipBits(8*(e.readBits(10)+1));let f=e.readBits(5)+1,p=md[e.readBits(4)],m=e.readBits(8)+1,g=0;if(e.readBits(1)&&(m>2&&e.skipBits(1),m>6&&e.skipBits(1),e.readBits(1))){let y=e.readBits(2)+1<<2;g=e.readBits(y)}return c===0||e.getBitsLeft()<0?o:{frameSize:s,asset:{sampleRate:p,numberOfChannels:m,sampleCount:Math.round(l*p/c),channelLayout:g,pcmResolution:f}}},Zc=n=>{if(n.length<ya)return null;let e=$(n),t=e.getUint32(0);if(t===0)return null;let i=new se(n);i.seekToByte(13);let r=i.readBits(2);i.skipBits(5);let a=i.readBits(1),s=i.readBits(6);i.skipBits(14),i.skipBits(1),i.skipBits(3);let o=i.readBits(16),c=null;return o!==0?c=_d(o):s<os.length&&(c=os[s]+a),{sampleRate:t,maxBitrate:e.getUint32(4),avgBitrate:e.getUint32(8),pcmSampleDepth:n[12],sampleCount:gd[r],channelLayout:o,numberOfChannels:c}};var _d=n=>xr(n)+xr(n&fd);/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var ft=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],bd=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts","truehd"],l1=[...bd,...ft];var Yr=["truehd"],$a=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}];var $i=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],Xl=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:"M",level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:"M",level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:"M",level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:"M",level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:"M",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:"H",level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:"M",level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:"H",level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:"M",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:"H",level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:"M",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:"H",level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:"M",level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:"H",level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:"M",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:"H",level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:"M",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:"H",level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:"M",level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:"H",level:19}],Yl=".01.01.01.01.00",Kl=".0.110.01.01.01.0",Ti=["ap4x","ap4h","apch","apcn","apcs","apco"],Jc=["dtsc","dtsh","dtsl","dtse"];var zr=n=>{let{codec:e,codecDescription:t,colorSpace:i,avcCodecInfo:r,hevcCodecInfo:a,vp9CodecInfo:s,av1CodecInfo:o,proresFormat:c}=n;if(e==="avc"){if(M(n.avcType!==null),r){let l=new Uint8Array([r.avcProfileIndication,r.profileCompatibility,r.avcLevelIndication]);return`avc${n.avcType}.${Nt(l)}`}if(!t||t.byteLength<4)throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");return`avc${n.avcType}.${Nt(t.subarray(1,4))}`}else if(e==="hevc"){M(n.hevcType!==null);let l,u,h,d,f,p;if(a)l=a.generalProfileSpace,u=a.generalProfileIdc,h=ta(a.generalProfileCompatibilityFlags),d=a.generalTierFlag,f=a.generalLevelIdc,p=[...a.generalConstraintIndicatorFlags];else{if(!t||t.byteLength<23)throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");let g=$(t),y=g.getUint8(1);l=y>>6&3,u=y&31,h=ta(g.getUint32(2)),d=y>>5&1,f=g.getUint8(12),p=[];for(let x=0;x<6;x++)p.push(g.getUint8(6+x))}let m=`${n.hevcType}.`;for(m+=["","A","B","C"][l]+u,m+=".",m+=h.toString(16).toUpperCase(),m+=".",m+=d===0?"L":"H",m+=f;p.length>0&&p[p.length-1]===0;)p.pop();return p.length>0&&(m+=".",m+=p.map(g=>g.toString(16).toUpperCase()).join(".")),m}else{if(e==="vp8")return"vp8";if(e==="vp9"){let l=n.width*n.height,u=me($i).level;for(let v of $i)if(l<=v.maxPictureSize){u=v.level;break}if(!s)return`vp09.00.${u.toString().padStart(2,"0")}.08`;let h=s.profile.toString().padStart(2,"0"),d=(s.level===0?u:s.level).toString().padStart(2,"0"),f=s.bitDepth.toString().padStart(2,"0"),p=s.chromaSubsampling.toString().padStart(2,"0"),m=s.colourPrimaries.toString().padStart(2,"0"),g=s.transferCharacteristics.toString().padStart(2,"0"),y=s.matrixCoefficients.toString().padStart(2,"0"),x=s.videoFullRangeFlag.toString().padStart(2,"0"),b=`vp09.${h}.${d}.${f}.${p}`;return b+=`.${m}.${g}.${y}.${x}`,b.endsWith(Yl)&&(b=b.slice(0,-Yl.length)),b}else if(e==="av1"){if(!o){let v=n.width*n.height,_=me(Xl).level;for(let A of Xl)if(v<=A.maxPictureSize&&n.width<=A.maxHSize&&n.height<=A.maxVSize){_=A.level;break}return`av01.0.${_.toString().padStart(2,"0")}M.08`}let l=o.profile,u=o.level.toString().padStart(2,"0"),h=o.tier?"H":"M",d=o.bitDepth.toString().padStart(2,"0"),f=o.monochrome?"1":"0",p=100*o.chromaSubsamplingX+10*o.chromaSubsamplingY+1*(o.chromaSubsamplingX&&o.chromaSubsamplingY?o.chromaSamplePosition:0),m,g,y,x;Ur(o)?(m=o.colourPrimaries,g=o.transferCharacteristics,y=o.matrixCoefficients,x=o.videoFullRangeFlag):(m=i?.primaries?In[i.primaries]:1,g=i?.transfer?kn[i.transfer]:1,y=i?.matrix?Pn[i.matrix]:1,x=i?.fullRange?1:0);let b=`av01.${l}.${u}${h}.${d}`;return b+=`.${f}.${p.toString().padStart(3,"0")}`,b+=`.${m.toString().padStart(2,"0")}`,b+=`.${g.toString().padStart(2,"0")}`,b+=`.${y.toString().padStart(2,"0")}`,b+=`.${x}`,b.endsWith(Kl)&&(b=b.slice(0,-Kl.length)),b}else{if(e==="prores")return c??"apch";e!==null&&ze(e)}}throw new TypeError(`Unhandled codec '${e}'.`)},Vr=n=>{switch(n.codec){case"avc":{let e=n.avcCodecInfo?.sequenceParameterSets[0];if(!e&&n.codecDescription&&(e=qn(n.codecDescription)?.sequenceParameterSets[0]),e){let t=Ct(e);if(t)return{primaries:ot[t.colourPrimaries],transfer:ct[t.transferCharacteristics],matrix:lt[t.matrixCoefficients],fullRange:!!t.fullRangeFlag}}}break;case"hevc":{let e=n.hevcCodecInfo?.arrays.find(t=>t.nalUnitType===ge.SPS_NUT)?.nalUnits[0];if(!e&&n.codecDescription&&(e=Fr(n.codecDescription)?.arrays.find(t=>t.nalUnitType===ge.SPS_NUT)?.nalUnits[0]),e){let t=Ai(e);if(t)return{primaries:ot[t.colourPrimaries],transfer:ct[t.transferCharacteristics],matrix:lt[t.matrixCoefficients],fullRange:!!t.fullRangeFlag}}}break;case"vp8":break;case"vp9":if(n.vp9CodecInfo)return{primaries:ot[n.vp9CodecInfo.colourPrimaries],transfer:ct[n.vp9CodecInfo.transferCharacteristics],matrix:lt[n.vp9CodecInfo.matrixCoefficients],fullRange:!!n.vp9CodecInfo.videoFullRangeFlag};break;case"av1":if(n.av1CodecInfo)return{primaries:ot[n.av1CodecInfo.colourPrimaries],transfer:ct[n.av1CodecInfo.transferCharacteristics],matrix:lt[n.av1CodecInfo.matrixCoefficients],fullRange:!!n.av1CodecInfo.videoFullRangeFlag};break;case"prores":if(n.proresCodecInfo)return{primaries:ot[n.proresCodecInfo.colourPrimaries],transfer:ct[n.proresCodecInfo.transferCharacteristics],matrix:n.proresCodecInfo.matrixCoefficients===0?void 0:lt[n.proresCodecInfo.matrixCoefficients],fullRange:n.proresCodecInfo.fullRange};break}return{primaries:void 0,transfer:void 0,matrix:void 0,fullRange:void 0}};var Mi=n=>{let{codec:e,codecDescription:t,aacCodecInfo:i,dtsFormat:r}=n;if(e==="aac"){if(!i)throw new TypeError("AAC codec info must be provided.");if(i.isMpeg2)return"mp4a.67";{let a;return i.objectType!==null?a=i.objectType:a=an(t).objectType,`mp4a.40.${a}`}}else{if(e==="mp3")return"mp3";if(e==="opus")return"opus";if(e==="vorbis")return"vorbis";if(e==="flac")return"flac";if(e==="ac3")return"ac-3";if(e==="eac3")return"ec-3";if(e==="dts")return r??"dtsc";if(e==="truehd")return"mlpa";if(e&&ft.includes(e))return e}throw new TypeError(`Unhandled codec '${e}'.`)};var Dl=(n,e)=>{switch(n){case"aac":{if(!e.description)return 1024/e.sampleRate;let t=an(xe(e.description));if(t.coreSampleRate===null)throw new Error("Invalid AAC sampling frequency index.");return(t.sbrPresent?3:1)*t.frameLength/t.coreSampleRate}case"opus":return vd;case"mp3":{let{sampleRate:t,numberOfChannels:i}=e,r=t>=32e3,a=r?1152:576,s=r?32e3:8e3,o=r?511:255,c=r?i===1?17:32:i===1?9:17,u=Math.floor(a/8*s/t)-4-c;return(1+Math.ceil(o/u))*a/t}case"vorbis":{M(e.description);let t=xe(e.description),i=1,r=2;for(;r>0;)t[i++]<255&&r--;return(1<<(t[i+28]>>4))/2/e.sampleRate}case"ac3":case"eac3":return 256/e.sampleRate;case"dts":return 512/e.sampleRate;case"flac":case"truehd":case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":case"pcm-u8":case"pcm-s8":case"ulaw":case"alaw":return 0;default:ze(n),M(!1)}};var Vt=48e3,vd=.4,Sd=/^pcm-([usf])(\d+)(be)?$/,Yn=n=>{if(M(ft.includes(n)),n==="ulaw")return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if(n==="alaw")return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};let e=Sd.exec(n);M(e);let t;e[1]==="u"?t="unsigned":e[1]==="s"?t="signed":t="float";let i=Number(e[2])/8,r=e[3]!=="be",a=n==="pcm-u8"?2**7:0;return{dataType:t,sampleSize:i,littleEndian:r,silentValue:a}};var u1=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Ti];/*!
 * Copyright (c) 2026-present, Vanilagy and contributors
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */var $l=Symbol.for("mediabunny loaded");globalThis[$l]&&q._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`);globalThis[$l]=!0;/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var go=0,yo=1,xo=2,_o=3,bo=4,vo=5,So=6,wo=7;var Ao=300;var ro=1e3,Ji=1001,so=1002;var ou=1006;var cu=1008;var lu=1009;var uu=1023;var Qi=2300,gs=2301,ps=2302,ao=2400,oo=2401,co=2402;var To="",tt="srgb",lo="srgb-linear",uo="linear",ms="srgb";var ji=2e3,ho=2001;var er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var H1=Math.PI/180,wd=180/Math.PI;function Mo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[e&255]+Fe[e>>8&255]+"-"+Fe[e>>16&15|64]+Fe[e>>24&255]+"-"+Fe[t&63|128]+Fe[t>>8&255]+"-"+Fe[t>>16&255]+Fe[t>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function ce(n,e,t){return Math.max(e,Math.min(t,n))}function Ad(n,e){return(n%e+e)%e}function Ja(n,e,t){return(1-t)*n+t*e}var st=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ce(this.x,e.x,t.x),this.y=ce(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ce(this.x,e,t),this.y=ce(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ce(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=a[s+0],f=a[s+1],p=a[s+2],m=a[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(h!==m||c!==d||l!==f||u!==p){let g=1-o,y=c*d+l*f+u*p+h*m,x=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){let _=Math.sqrt(b),A=Math.atan2(_,y*x);g=Math.sin(g*A)/_,o=Math.sin(o*A)/_}let v=o*x;if(c=c*g+d*v,l=l*g+f*v,u=u*g+p*v,h=h*g+m*v,g===1-o){let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=a[s],d=a[s+1],f=a[s+2],p=a[s+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(a/2),d=c(i/2),f=c(r/2),p=c(a/2);switch(s){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(a-l)*f,this._z=(s-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(a-l)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(s-r)/f,this._x=(a+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ce(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*c,this._y=r*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-r*o,this._w=s*u-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=s*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+c*l+s*h-o*u,this.y=i+c*u+o*l-a*h,this.z=r+c*h+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ce(this.x,e.x,t.x),this.y=ce(this.y,e.y,t.y),this.z=ce(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ce(this.x,e,t),this.y=ce(this.y,e,t),this.z=ce(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ce(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new Z,Zl=new Ne,j=class n{constructor(e,t,i,r,a,s,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],m=r[0],g=r[3],y=r[6],x=r[1],b=r[4],v=r[7],_=r[2],A=r[5],T=r[8];return a[0]=s*m+o*x+c*_,a[3]=s*g+o*b+c*A,a[6]=s*y+o*v+c*T,a[1]=l*m+u*x+h*_,a[4]=l*g+u*b+h*A,a[7]=l*y+u*v+h*T,a[2]=d*m+f*x+p*_,a[5]=d*g+f*b+p*A,a[8]=d*y+f*v+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*s-o*l,d=o*c-u*a,f=l*a-s*c,p=t*h+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(r*l-u*i)*m,e[2]=(o*i-r*s)*m,e[3]=d*m,e[4]=(u*t-r*c)*m,e[5]=(r*a-o*t)*m,e[6]=f*m,e[7]=(i*c-l*t)*m,e[8]=(s*t-i*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qa=new j;function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var Jl={};function po(n){n in Jl||(Jl[n]=!0,console.warn(n))}var jl=new j().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new j().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let n={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ms&&(r.r=kt(r.r),r.g=kt(r.g),r.b=kt(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ms&&(r.r=ai(r.r),r.g=ai(r.g),r.b=ai(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===To?uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lo]:{primaries:e,whitePoint:i,transfer:uo,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:e,whitePoint:i,transfer:ms,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),n}var et=Td();function kt(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ai(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ni,ys=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ni===void 0&&(ni=fo("canvas")),ni.width=e.width,ni.height=e.height;let r=ni.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ni}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=kt(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kt(t[i]/255)*255):t[i]=kt(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Md=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(eo(r[s].image)):a.push(eo(r[s]))}else a=eo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function eo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ys.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ed=0,to=new Z,oi=class n extends er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,r=Ji,a=ou,s=cu,o=uu,c=lu,l=n.DEFAULT_ANISOTROPY,u=To){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Mo(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new j,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ao)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Ao;oi.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e,t,i,r,a,s,o,c,l,u,h,d,f,p,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,u,h,d,f,p,m,g)}set(e,t,i,r,a,s,o,c,l,u,h,d,f,p,m,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=a,y[5]=s,y[9]=o,y[13]=c,y[2]=l,y[6]=u,y[10]=h,y[14]=d,y[3]=f,y[7]=p,y[11]=m,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ii.setFromMatrixColumn(e,0).length(),a=1/ii.setFromMatrixColumn(e,1).length(),s=1/ii.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=s*u,f=s*h,p=o*u,m=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-m*l,t[9]=-o*c,t[2]=m-d*l,t[6]=p+f*l,t[10]=s*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,m=l*h;t[0]=d+m*o,t[4]=p*o-f,t[8]=s*l,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=f*o-p,t[6]=m+d*o,t[10]=s*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,m=l*h;t[0]=d-m*o,t[4]=-s*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=s*u,t[9]=m-d*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let d=s*u,f=s*h,p=o*u,m=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+m,t[1]=c*h,t[5]=m*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let d=s*c,f=s*l,p=o*c,m=o*l;t[0]=c*u,t[4]=m-d*h,t[8]=p*h+f,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-m*h}else if(e.order==="XZY"){let d=s*c,f=s*l,p=o*c,m=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+m,t[5]=s*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Rd)}lookAt(e,t,i){let r=this.elements;return qe.subVectors(e,t),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Kt.crossVectors(i,qe),Kt.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Kt.crossVectors(i,qe)),Kt.normalize(),us.crossVectors(qe,Kt),r[0]=Kt.x,r[4]=us.x,r[8]=qe.x,r[1]=Kt.y,r[5]=us.y,r[9]=qe.y,r[2]=Kt.z,r[6]=us.z,r[10]=qe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],m=i[6],g=i[10],y=i[14],x=i[3],b=i[7],v=i[11],_=i[15],A=r[0],T=r[4],w=r[8],E=r[12],R=r[1],k=r[5],I=r[9],D=r[13],O=r[2],H=r[6],K=r[10],L=r[14],ae=r[3],de=r[7],ye=r[11],oe=r[15];return a[0]=s*A+o*R+c*O+l*ae,a[4]=s*T+o*k+c*H+l*de,a[8]=s*w+o*I+c*K+l*ye,a[12]=s*E+o*D+c*L+l*oe,a[1]=u*A+h*R+d*O+f*ae,a[5]=u*T+h*k+d*H+f*de,a[9]=u*w+h*I+d*K+f*ye,a[13]=u*E+h*D+d*L+f*oe,a[2]=p*A+m*R+g*O+y*ae,a[6]=p*T+m*k+g*H+y*de,a[10]=p*w+m*I+g*K+y*ye,a[14]=p*E+m*D+g*L+y*oe,a[3]=x*A+b*R+v*O+_*ae,a[7]=x*T+b*k+v*H+_*de,a[11]=x*w+b*I+v*K+_*ye,a[15]=x*E+b*D+v*L+_*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],m=e[7],g=e[11],y=e[15];return p*(+a*c*h-r*l*h-a*o*d+i*l*d+r*o*f-i*c*f)+m*(+t*c*f-t*l*d+a*s*d-r*s*f+r*l*u-a*c*u)+g*(+t*l*h-t*o*f-a*s*h+i*s*f+a*o*u-i*l*u)+y*(-r*o*u-t*c*h+t*o*d+r*s*h-i*s*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],m=e[13],g=e[14],y=e[15],x=h*g*l-m*d*l+m*c*f-o*g*f-h*c*y+o*d*y,b=p*d*l-u*g*l-p*c*f+s*g*f+u*c*y-s*d*y,v=u*m*l-p*h*l+p*o*f-s*m*f-u*o*y+s*h*y,_=p*h*c-u*m*c-p*o*d+s*m*d+u*o*g-s*h*g,A=t*x+i*b+r*v+a*_;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=x*T,e[1]=(m*d*a-h*g*a-m*r*f+i*g*f+h*r*y-i*d*y)*T,e[2]=(o*g*a-m*c*a+m*r*l-i*g*l-o*r*y+i*c*y)*T,e[3]=(h*c*a-o*d*a-h*r*l+i*d*l+o*r*f-i*c*f)*T,e[4]=b*T,e[5]=(u*g*a-p*d*a+p*r*f-t*g*f-u*r*y+t*d*y)*T,e[6]=(p*c*a-s*g*a-p*r*l+t*g*l+s*r*y-t*c*y)*T,e[7]=(s*d*a-u*c*a+u*r*l-t*d*l-s*r*f+t*c*f)*T,e[8]=v*T,e[9]=(p*h*a-u*m*a-p*i*f+t*m*f+u*i*y-t*h*y)*T,e[10]=(s*m*a-p*o*a+p*i*l-t*m*l-s*i*y+t*o*y)*T,e[11]=(u*o*a-s*h*a-u*i*l+t*h*l+s*i*f-t*o*f)*T,e[12]=_*T,e[13]=(u*m*r-p*h*r+p*i*d-t*m*d-u*i*g+t*h*g)*T,e[14]=(p*o*r-s*m*r-p*i*c+t*m*c+s*i*g-t*o*g)*T,e[15]=(s*h*r-u*o*r+u*i*c-t*h*c-s*i*d+t*o*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*s,0,l*c-r*o,u*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,h=o+o,d=a*l,f=a*u,p=a*h,m=s*u,g=s*h,y=o*h,x=c*l,b=c*u,v=c*h,_=i.x,A=i.y,T=i.z;return r[0]=(1-(m+y))*_,r[1]=(f+v)*_,r[2]=(p-b)*_,r[3]=0,r[4]=(f-v)*A,r[5]=(1-(d+y))*A,r[6]=(g+x)*A,r[7]=0,r[8]=(p+b)*T,r[9]=(g-x)*T,r[10]=(1-(d+m))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=ii.set(r[0],r[1],r[2]).length(),s=ii.set(r[4],r[5],r[6]).length(),o=ii.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],rt.copy(this);let l=1/a,u=1/s,h=1/o;return rt.elements[0]*=l,rt.elements[1]*=l,rt.elements[2]*=l,rt.elements[4]*=u,rt.elements[5]*=u,rt.elements[6]*=u,rt.elements[8]*=h,rt.elements[9]*=h,rt.elements[10]*=h,t.setFromRotationMatrix(rt),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=ji,c=!1){let l=this.elements,u=2*a/(t-e),h=2*a/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),p,m;if(c)p=a/(s-a),m=s*a/(s-a);else if(o===ji)p=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===ho)p=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=ji,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),p,m;if(c)p=1/(s-a),m=s/(s-a);else if(o===ji)p=-2/(s-a),m=-(s+a)/(s-a);else if(o===ho)p=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ii=new Z,rt=new yt,Cd=new Z(0,0,0),Rd=new Z(1,1,1),Kt=new Z,us=new Z,qe=new Z,eu=new yt,tu=new Ne,gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Id=0,nu=new Z,ri=new Ne,It=new yt,hs=new Z,Zi=new Z,kd=new Z,Pd=new Ne,iu=new Z(1,0,0),ru=new Z(0,1,0),su=new Z(0,0,1),au={type:"added"},Dd={type:"removed"},si={type:"childadded",child:null},no={type:"childremoved",child:null},ci=class n extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Z,t=new gn,i=new Ne,r=new Z(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new j}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(iu,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return nu.copy(e).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iu,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(It.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hs.copy(e):hs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?It.lookAt(Zi,hs,this.up):It.lookAt(hs,Zi,this.up),this.quaternion.setFromRotationMatrix(It),r&&(It.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(It),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),It.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),It.multiply(e.parent.matrixWorld)),e.applyMatrix4(It),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),f=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ci.DEFAULT_UP=new Z(0,1,0);ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$t={h:0,s:0,l:0},ds={h:0,s:0,l:0};function io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Ad(e,1),t=ce(t,0,1),i=ce(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=io(s,a,e+1/3),this.g=io(s,a,e),this.b=io(s,a,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=tt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let i=hu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}copyLinearToSRGB(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return et.workingToColorSpace(Be.copy(this),e),Math.round(ce(Be.r*255,0,255))*65536+Math.round(ce(Be.g*255,0,255))*256+Math.round(ce(Be.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Be.copy(this),t);let i=Be.r,r=Be.g,a=Be.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let h=s-o;switch(l=u<=.5?h/(s+o):h/(2-s-o),s){case i:c=(r-a)/h+(r<a?6:0);break;case r:c=(a-i)/h+2;break;case a:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Be.copy(this),t),e.r=Be.r,e.g=Be.g,e.b=Be.b,e}getStyle(e=tt){et.workingToColorSpace(Be.copy(this),e);let t=Be.r,i=Be.g,r=Be.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($t),this.setHSL($t.h+e,$t.s+t,$t.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($t),e.getHSL(ds);let i=Ja($t.h,ds.h,t),r=Ja($t.s,ds.s,t),a=Ja($t.l,ds.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Se;Se.NAMES=hu;function du(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Le(n){let e={};for(let t=0;t<n.length;t++){let i=du(n[t]);for(let r in i)e[r]=i[r]}return e}function fs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break t}s=t.length;break n}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break t}s=i,i=0;break n}break e}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bs=class extends yn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ao,endingEnd:ao}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case oo:a=e,o=2*t-i;break;case co:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case oo:s=e,c=2*i-t;break;case co:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),m=p*p,g=m*p,y=-d*g+2*d*m-d*p,x=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*m+.5*p,v=f*g-f*m;for(let _=0;_!==o;++_)a[_]=y*s[u+_]+x*s[l+_]+b*s[c+_]+v*s[h+_];return a}},vs=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)a[d]=s[l+d]*h+s[c+d]*u;return a}},Ss=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xe=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case ps:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return ps}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Fd(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ps,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[f+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=gs;var Zt=class extends Xe{constructor(e,t,i){super(e,t,i)}};Zt.prototype.ValueTypeName="bool";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=Qi;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Xe{constructor(e,t,i,r){super(e,t,i,r)}};ws.prototype.ValueTypeName="color";var As=class extends Xe{constructor(e,t,i,r){super(e,t,i,r)}};As.prototype.ValueTypeName="number";var Ts=class extends yn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ne.slerpFlat(a,0,s,l-o,s,l,c);return a}},tr=class extends Xe{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends Xe{constructor(e,t,i){super(e,t,i)}};Jt.prototype.ValueTypeName="string";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=Qi;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Xe{constructor(e,t,i,r){super(e,t,i,r)}};Ms.prototype.ValueTypeName="vector";var Es=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fu=new Es,Cs=class{constructor(e){this.manager=e!==void 0?e:fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo="\\[\\]\\.:\\/",Bd=new RegExp("["+Eo+"]","g"),Co="[^"+Eo+"]",Ud="[^"+Eo.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Co),Nd=/(WCOD+)?/.source.replace("WCOD",Ud),Ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Co),zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Co),Vd=new RegExp("^"+Od+Nd+Ld+zd+"$"),Hd=["material","materials","bones","map"],mo=class{constructor(e,t,i){let r=i||le.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},le=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(e){let t=Vd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Hd.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=mo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ff=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Uf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Np=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Zp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,um=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_m=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Q={alphahash_fragment:Wd,alphahash_pars_fragment:Gd,alphamap_fragment:qd,alphamap_pars_fragment:Xd,alphatest_fragment:Yd,alphatest_pars_fragment:Kd,aomap_fragment:$d,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:rf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:of,clipping_planes_vertex:cf,color_fragment:lf,color_pars_fragment:uf,color_pars_vertex:hf,color_vertex:df,common:ff,cube_uv_reflection_fragment:pf,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:yf,emissivemap_fragment:xf,emissivemap_pars_fragment:_f,colorspace_fragment:bf,colorspace_pars_fragment:vf,envmap_fragment:Sf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Af,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Uf,envmap_vertex:Mf,fog_vertex:Ef,fog_pars_vertex:Cf,fog_fragment:Rf,fog_pars_fragment:If,gradientmap_pars_fragment:kf,lightmap_pars_fragment:Pf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Ff,lights_pars_begin:Bf,lights_toon_fragment:Of,lights_toon_pars_fragment:Nf,lights_phong_fragment:Lf,lights_phong_pars_fragment:zf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Wf,lights_fragment_maps:Gf,lights_fragment_end:qf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:$f,map_fragment:Zf,map_pars_fragment:Jf,map_particle_fragment:jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:rp,morphtarget_pars_vertex:sp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:up,normal_vertex:hp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:yp,packing:xp,premultiplied_alpha_fragment:_p,project_vertex:bp,dithering_fragment:vp,dithering_pars_fragment:Sp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Mp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Cp,skinbase_vertex:Rp,skinning_pars_vertex:Ip,skinning_vertex:kp,skinnormal_vertex:Pp,specularmap_fragment:Dp,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:Up,transmission_fragment:Op,transmission_pars_fragment:Np,uv_pars_fragment:Lp,uv_pars_vertex:zp,uv_vertex:Vp,worldpos_vertex:Hp,background_vert:Wp,background_frag:Gp,backgroundCube_vert:qp,backgroundCube_frag:Xp,cube_vert:Yp,cube_frag:Kp,depth_vert:$p,depth_frag:Zp,distanceRGBA_vert:Jp,distanceRGBA_frag:jp,equirect_vert:Qp,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:rm,meshlambert_vert:sm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:cm,meshnormal_vert:lm,meshnormal_frag:um,meshphong_vert:hm,meshphong_frag:dm,meshphysical_vert:fm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:ym,points_frag:xm,shadow_vert:_m,shadow_frag:bm,sprite_vert:vm,sprite_frag:Sm},B={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j}},envmap:{envMap:{value:null},envMapRotation:{value:new j},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0},uvTransform:{value:new j}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}}},pu={basic:{uniforms:Le([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:Le([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new Se(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:Le([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:Le([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:Le([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new Se(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:Le([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:Le([B.points,B.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:Le([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:Le([B.common,B.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:Le([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:Le([B.sprite,B.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new j},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new j}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:Le([B.common,B.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:Le([B.lights,B.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};pu.physical={uniforms:Le([pu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var xn=(1+Math.sqrt(5))/2,li=1/xn,RA=[new Z(-xn,li,0),new Z(xn,li,0),new Z(-li,0,xn),new Z(li,0,xn),new Z(0,xn,-li),new Z(0,xn,li),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];var IA=new Float32Array(16),kA=new Float32Array(9),PA=new Float32Array(4);var DA={[go]:yo,[xo]:So,[bo]:wo,[_o]:vo,[yo]:go,[So]:xo,[wo]:bo,[vo]:_o};var Ro=new Map;function Dt(n){for(let e of n.trim().split(`
`)){let t=e.indexOf("|");t>0&&Ro.set(e.slice(0,t).trim(),e.slice(t+1).trim())}}Dt(`
Record|录制
EDITED|校订
Highlight words|逐词高亮
Face detail|面部细节
Inspect face regions|查看面部局部数据
Numbers on the mesh match the charts. Lip gap, nose wing width and eye-to-cheek distances use the distance between outer eye corners as 100%. Lip press and pucker are model strengths. Cheek traces show the speaker’s left in purple and right in blue.|网格编号与图表一致。双唇间距、鼻翼间距和眼角至脸颊的距离以两侧外眼角之间的距离为 100%。抿唇与嘟唇表示模型强度。脸颊紫线代表说话者左侧，蓝线代表右侧。
The ear line connects two estimated pose landmarks. Head turns, hair, hands and perspective can hide or shift them. Gaps mean unavailable. These signals cannot measure nostril opening, breathing or feelings.|双耳倾角来自两个姿态关键点。转头、头发、手和拍摄角度都可能造成遮挡或偏移。空白表示数据不可用。这些数据无法测量鼻孔张开程度、呼吸情况或内心感受。
Transcribe whole take|转写整段
Transcribing locally|正在本机转写
Spoken words|跟读文本
Correct words|校订文本
Save words|保存文本
Speech language|录音语言
Draft version|文本版本
Text|文字
Start (s)|起点（秒）
End (s)|终点（秒）
Listen here|听这一段
Save new draft|另存新版本
Pick a word to adjust its text or time. Clear to omit it. Extra words share the interval and can be retimed in the next draft.|点选一个词，修改文字或时间。清空即可略去。可用空格补词，新增的词先共用这段时间，保存后可逐个微调。
New draft saved. Original kept.|已另存新版本，保留原稿。
Invalid edit times.|请检查起止时间，不能超出录像范围或与其他词重叠。
Invalid edits.|请至少保留一个词。
No words found. Listen to the original.|未识别出词语，请听原声。
No usable recording audio.|没有可用的录音。
Invalid word version.|文本版本不可用。
Local transcription failed. Original kept.|本机转写失败，已保留原录像。
Recording in use. Wait a few minutes before recovery.|录像正在使用中，请稍后再恢复。
Stop recording|停止录制
Recordings|录像库
Record a speech|录制演讲
CLEAN VIDEO  +  LIVE ANALYTICS|原始画面和实时分析
Length|时长
Continuous · up to 30 min|连续录制 · 最长 30 分钟
Record your camera and voice on this computer. A fresh take starts at zero.|在本机录制摄像头画面和声音。本次录制从零开始。
Use the workshop picture and its sound. No camera or microphone.|使用工作坊片段的画面和原声。不会打开摄像头或麦克风。
Record with microphone|开启麦克风并录制
Record with clip audio|录制画面和原声
Record without sound|仅录画面
The library keeps your original and readings. After recording, transcribe the whole take or export a 4K MP4. Live word review covers the first 90 s.|原片和分析数据保存在本机录像库。录制后可转写整段，也可导出 4K MP4。实时练习的初稿仅涵盖前 90 秒。
Saved recordings|已保存的录像
Load older|加载更早的录像
Saving in another window|正在另一个窗口处理
Save your edits or press Cancel before closing.|请先保存修改，或点“取消”放弃未保存的修改。
Original|原片
4K dashboard|4K 分析视频
Sound on|开启声音
Dashboard export|导出分析视频
New graphics at 4K. The original camera resolution is preserved.|图表以 4K 重新绘制，原片保留拍摄时的分辨率。
Export 4K MP4|导出 4K MP4
Cancel export|取消导出
Recover recording|恢复录像
Save 4K MP4|另存 4K MP4
Finished exports|已导出的视频
Save original|另存原片
Save analysis|保存分析数据
Local folder|本机文件夹
Discard…|移出录像库…
Move this recording and its exports to the Discarded folder?|将这段录像及导出文件移至“Discarded”文件夹？
Move to Discarded|移入回收文件夹
Keep|保留
Group & 3D|多人和三维
Champions|冠军对比
Hands lowered|双手放低
Wrists close|双腕靠拢
Both wrists up|双腕高于肩
Left wrist up|左腕高于肩
Right wrist up|右腕高于肩
Wide reach|双臂展开
Side reach|侧向伸展
Wrist span|双腕间距
Left reach|左臂伸展
Right reach|右臂伸展
Arm position|手臂位置
Screen left|偏向画面左侧
Screen right|偏向画面右侧
Near center|接近正面
With sound|有声
Video only|无声
Mirrored|镜像
REC · Sound|录制中 · 有声
REC · Video only|录制中 · 无声
Recording duration|录制时长
Recording locally. Stop recording to review and export.|正在本机录制。停止后即可回放和导出。
Saving…|保存中…
Rendering 4K|正在绘制 4K 画面
Finishing MP4|正在生成 MP4
Export canceled. Original kept.|已取消导出，原片已保留。
Saved on this computer|已保存至本机
Partial take. Check the ending before sharing.|录制中断，请先检查结尾。
Interrupted take. Recover it or save the available original.|录制中断。可尝试恢复录像或另存已有原片。
Voice was requested but no sound track was received.|未收到音轨，请检查麦克风并重新录制。
Reading local recordings…|正在读取本机录像…
No recordings yet. Choose Record to keep a speech.|暂无录像。点击“录制”即可保存演讲。
Local operation timed out.|本机处理超时。
The local recording service did not respond.|本机录制服务未响应。
Could not load the selected source.|无法载入所选画面。
Recording needs a current Chrome or Edge browser.|请使用较新的 Chrome 或 Edge 浏览器录制。
This browser cannot record the workshop. Try Chrome or Edge.|此浏览器无法录制演练片段。请使用 Chrome 或 Edge。
No usable video track. Check the source and retry.|未收到可用画面。请检查输入后重试。
No voice track. Retry with a microphone or choose video only.|未找到音轨。请检查麦克风或选择“仅录画面”。
Recording interrupted. The available take was kept.|录制中断，已保留录到的片段。
This recording is closed.|本次录制已结束。
The disk is falling behind. The saved portion is available.|硬盘写入较慢。已保存的片段仍可查看。
No captured video arrived.|未收到视频，请重新录制。
Could not save this take. Check disk space and try again.|保存失败。请检查硬盘空间后重试。
Not enough local space. Keep at least 1 GB free.|硬盘空间不足，请至少保留 1 GB。
Recording file unavailable.|录像文件无法读取。
Recording too short. The source was kept.|录制时间过短。已保留原片。
Invalid recording options.|请重新选择录制设置。
Tracking data unavailable.|暂时无法获取跟踪数据。
Invalid recording packet.|录制数据格式错误。
Incomplete recording packet.|录制数据不完整。
Another export is running.|已有视频正在导出。
Could not start the local renderer.|无法启动本机视频导出。
Export failed. The original is safe. Try again.|导出失败。已保留原片，可重试。
Recording unavailable. Finish the current take first.|请先结束当前录制。
Recording library unavailable.|无法打开录像库。
Wait for the recording to finish.|请先等待录制完成。
Finish the current recording or export first.|请先结束录制或导出。
Recording in use. Wait a minute before recovery.|录像正在使用中，请稍等一分钟再尝试恢复。
Recording time limit reached.|已达到录制时长上限。
Recording size limit reached.|已达到录像大小上限。
Recording packets arrived out of order.|视频数据顺序异常。
Unsupported camera format.|暂不支持此视频格式。
Invalid tracking data.|跟踪数据无效。
Invalid timestamp.|时间数据有误。
Tracking samples arrived out of order.|跟踪数据顺序异常。
Invalid duration.|录像时长有误。
Could not inspect this recording.|无法读取这段录像。
The timing game is fictional. Truth points decrease from 100 to zero as voice and movement peaks separate by 450 ms. It cannot detect a lie. Video frames and optional audio stay on this computer. Practice saves no media. Record keeps a local video, measurements and any draft words you choose to include.|计时游戏仅供娱乐。声音和动作峰值的间隔从 0 增加到 450 毫秒时，游戏分数从 100 降到 0。不能用它测谎。画面和声音只在本机处理。普通练习不保存影音，选择录制才会在本机保留录像、分析数据及可选的转写文字。
LIVE RECORDING|演讲录像
Rehearsal|演练
Camera|摄像头
`);Dt(`
Live practice|实时练习
Speech so far|累计分析
Speaker and tracking|演讲者和跟踪标记
Finger shapes|手型
LIVE|实时练习
Ready|就绪
Preparing|准备中
Tracking|跟踪中
Rehearsing|演练中
Finished|已结束
Live Camera|实时练习
Take time|练习用时
Seconds remaining|剩余秒数
Elapsed time|已用时间
Length measured from the start of a fresh take|从本次练习开始计时
Take length|练习时长
10 seconds|10 秒
15 seconds|15 秒
Continuous|不限时
Start camera|开启摄像头
Start rehearsal|开始演练
Finish|结束本次
Restart take|重新开始
Reset the readings and start again with the same source|沿用当前画面来源，清零并重新开始
Mute|静音
Unmute|恢复声音
Camera off|关闭摄像头
Camera idle|摄像头已关
Corners up|嘴角上扬
Collection off|已停止采集
source paused|画面已暂停
Local draft ready|转写完成
Take log → Words|练习记录 → 转写
Draft ready|转写完成
first 90 seconds only|仅前 90 秒
Unsupported spoken language.|不支持所选语种。
Session idle|等待开始
Stop source|停止演练
Save take|保存报告
Camera and practice controls|摄像头和练习设置
Camera source|画面来源
Default camera|默认摄像头
Workshop clip|工作坊片段
Simulate denial|模拟权限被拒
Blank test|空白测试
Microphone|麦克风
Clip audio|片段音频
Clip audio off|片段音频已关
Enable Clip audio before starting|开始前可勾选片段音频
Workshop clip only · Camera and microphone stay off|仅使用演示片段，摄像头和麦克风均保持关闭
Simulated denial. Select Workshop clip to try again.|已模拟拒绝授权。选择“工作坊片段”后重试。
Turn on Clip audio before the next take to measure pauses.|下次开始前勾选片段音频，即可分析停顿。
Choose Clip audio and Word review before starting. The draft appears after Finish.|开始前勾选“片段音频”和“语音转写”。练习结束后可查看转写内容。
Word review|语音转写
Keep up to 90 seconds of sound in memory for a private local word pass after the take|仅在内存中保留前 90 秒音频，结束后在本机转写
Memory only · up to 90 seconds|仅存于内存，最多 90 秒
Local speech model unavailable|本机语音模型不可用
Preview framing|预览取景
Compact|近景
Wide|全景
Mirror|镜像
Practice|练习
Practice expression|练习表情
Free delivery|自由表达
Timing game|节奏游戏
Take log|练习记录
Help|帮助
Live measurements|实时数据
Unmarked speaker preview|演讲者原画面
Measured hands, finger opening, sweep and reach|手部形态、手指张开程度、移动幅度和伸展距离
Separate face mesh from 478 landmarks|由 478 个面部关键点绘制的独立网格
Inspect gesture history|查看手势记录
Inspect expression times|查看表情持续时间
Brief movements · —|短暂动作 · —
Inspect brief movements|查看短暂动作
Breath guide|换气提示
Breath guide on|已开启换气提示
GAME ONLY|仅供游戏
No cue|暂无同步信号
Mic off|麦克风已关
Movement + voice timing|动作与声音的时间差
Review and tag internal pauses|回看并标注句间或句内停顿
Choose a length, then start. Microphone is optional.|选择时长后开始。需要分析声音时，请勾选麦克风。
Save view|保存画面
Save the visible speaker and dashboard as one local PNG|将当前人物和数据面板一起保存为本地 PNG 图片
Save previous take|保存上一次报告
Tag pauses|标注停顿
Recording studio|录像分析
Close|关闭
Take measurements|本次练习数据
Expression|表情
Gestures|手势
Brief movements|短暂动作
Pauses|停顿
Words|转写
Practice guide|练习指南
One take at a time|每次练习单独计时
Choose 10 seconds, 15 seconds or Continuous. Time starts with the first live picture. Finish freezes the readings and disables the feeds. Restart take begins at zero on the same devices. Camera off releases them. Save take writes a local JSON report. Save view exports one dashboard image including the speaker. A restart keeps the last summary available until the next restart or page close.|选择 10 秒、15 秒或不限时。第一帧出现时开始计时。“结束本次”会暂停设备并定格数据。“重新开始”用同一设备从零计时。“关闭摄像头”会释放设备。报告以 JSON 格式保存在本机，保存的画面包含演讲者。重新开始后，可在下次重启或关闭页面前保存上一次报告。
Compact follows the face and visible hands. Wide shows the camera frame. Detection always uses the full image. Mirror changes the preview and the dashboard export. The saved original stays unchanged. Choose a camera after the first permission grant. Turn the camera off to change devices or the microphone.|近景会跟随脸和画面中的手，全景显示完整取景。检测始终使用全画面。镜像会改变预览和导出面板的方向，保留的原始录像不变。首次授权后可选摄像头。切换设备或更改麦克风设置前，先关闭摄像头。
Expression practice|表情练习
The gold mesh uses 478 tracked face landmarks. Choose a stage expression and follow the physical prompts. A match means your visible movements resemble the recipe. The labels describe performance cues. They cannot tell how someone feels. Speech, angle and glasses can shift the result.|金色网格根据 478 个面部关键点绘制。选一个舞台表情，按提示练习。匹配表示可见动作符合该表情的练习要点。说话、角度和眼镜都会影响结果，不能由此判断真实感受。
The three lines show movement strength over six seconds. Free delivery follows corner lift, brow lift and eye narrowing. Choosing a practice pose changes the lines to its main cues. The ring divides stable expression time, excluding unavailable views. Select it for all labels, onset times and durations. A seven-category estimate is kept separately in the take log. A raised lip and tightened lids help distinguish Disgust from a pressed-lip, lowered-brow Anger pose.|三条曲线显示最近六秒的动作强度。自由表达时跟踪嘴角上扬、抬眉和眯眼。选择练习表情后，曲线会切换到对应的关键动作。圆环只统计能看清表情的时间。点击后可查看全部类别、起止时间和时长。练习记录会另列七类模型的估计。练习“厌恶”时可提起上唇、收紧眼睑，练习“愤怒”时可压低眉毛、抿紧嘴唇。
Brief movements are sampled changes with a return toward a nearby baseline. A normal camera can miss short events. Blinking, articulation and head movement can look similar.|短暂动作指在几帧内出现变化后又回到先前状态附近。普通摄像头可能漏掉很短的动作。眨眼、发音和转头也会产生类似变化。
Hands and distance|手势与距离
Each shaped hand connects 21 measured joints. Side labels assume an unmirrored camera signal. Opening is the distance from thumb to little finger in palm widths. Sweep is recent palm travel across the picture. Reach is distance from nose to palm. Span is the distance between two palms. All three use visible face widths.|每只手由 21 个关键点绘成。左右手判断以摄像头原始画面未镜像为前提。张开度表示拇指和小指间距，以掌宽计。移动幅度、鼻尖到掌心的距离、双掌间距都以画面中的脸宽计。
Rehearse half a face width, one width, then two widths, leaving your eyes clear. The finger gap is the projected distance between two fingertips on a 112 px high picture. This is a small-screen check. Actual visibility also depends on audience distance. A cropped or turned hand can interrupt a hold.|从半个脸宽开始，逐步练到一个、两个脸宽，注意别挡住眼睛。指尖间距按画面高度 112 像素折算，可用来检查小屏上的辨识度。现场效果也取决于观众距离。手超出画面或侧转时，计时可能中断。
Voice and breath|声音与换气
Power is recorded level in dBFS. Pitch appears in Hz on periodic sound. Pace counts voiced accents per second across three seconds. Pauses require at least 0.30 s of quiet between supported speech sounds. Their share uses measured audio only. A live quiet stretch becomes a pause only if speech resumes.|音量以 dBFS 表示录音电平。检测到周期性声音时，以赫兹显示音高。节奏统计最近三秒每秒出现的声音重拍。再次说话后，前后有发声且持续至少 0.30 秒的安静时段才计为停顿。占比只按有效音频时长计算。
Tap a pause to describe it yourself. Optional Word review keeps up to 90 seconds of sound in memory for local processing after Finish. Draft punctuation and pitch suggest places to check. Only your tag describes whether you meant to pause or breathe.|点击停顿手动标注。勾选语音转写后，系统会在内存中保留前 90 秒音频，结束时在本机处理。转写标点与音高只提示值得回看的位置。是否有意停顿或换气，由你自己标注。
Breath guide repeats a four-second speaking prompt and one second for a comfortable reset. Use your own rhythm. The app does not measure breathing.|换气提示按说四秒、放松调整一秒循环。请按自己的节奏来，程序不测量呼吸。
Local controls|本机与隐私
`);Dt(`
Neutral|自然
Smile|微笑
Surprise|惊讶
Anger|愤怒
Disgust|厌恶
Fear|害怕
Sadness|悲伤
Delight|欣喜
Amusement|忍俊不禁
Laughter|大笑
Wry smile|歪嘴笑
Suppressed smile|忍笑
Worried smile|担忧的笑
Playful wink|俏皮眨眼
Relief|如释重负
Awe|惊叹
Alarm|惊慌
Disbelief|难以置信
Doubt|疑惑
Concern|忧虑
Frustration|懊恼
Grimace|龇牙皱脸
Skepticism|将信将疑
Disapproval|不赞同
Pout|噘嘴
Exasperation|无奈
Mock outrage|佯怒
Sly grin|狡黠的笑
Tensed grin|紧绷的笑
Puffed cheeks|鼓腮
Mixed|混合表情
Brows knit|皱眉
Wink|眨一只眼
Eyes closed|闭眼
Brows up|抬眉
Rounded lips|圆唇
Lips pressed|抿嘴
Eyes narrow|眯眼
Mouth open|张嘴
Parted lips|双唇微张
Eyes wide|睁大眼
Lift lip corners|嘴角上扬
Widen smile|笑得再开一些
Lift brows|抬起眉毛
Raise inner brows|抬高眉头
Draw brows together|眉头向中间靠拢
Narrow eyes|稍微眯眼
Open eyes wider|把眼睛睁大些
Close eyes|闭上眼睛
Close one eye|闭上一只眼
Part lips|双唇微微分开
Lower jaw|下巴放低
Close mouth|合上嘴
Firm lips|收紧嘴唇
Press lips|抿紧嘴唇
Round lips|把嘴唇收圆
Raise upper lip|提起上唇
Lift one side of lip|单侧上唇抬高
Lower corners|嘴角下压
Stretch lips sideways|嘴唇向两边拉开
Pull one corner|拉起一侧嘴角
Lift one brow|挑起一侧眉毛
Puff cheeks|鼓起脸颊
Relax corners|放松嘴角
Relax brow and eyes|放松眉眼
Hold this pose|保持这个表情
Broad smile|笑容幅度
Inner brows|眉头上抬
Brow knit|眉头收紧
Lids shut|闭眼程度
Lips apart|双唇分开
Jaw open|下颌张开
Mouth shut|合嘴
Lip press|抿嘴
Lip rounding|圆唇
Upper lip|上唇上提
One lip up|单侧提唇
Corners down|嘴角下压
Lip stretch|嘴唇横拉
One corner|单侧嘴角
One brow|挑眉
Cheeks|鼓腮
Relaxed lips|嘴唇放松
Relaxed eyes|眉眼放松
`);Dt(`
TRACKED TIME|有效跟踪时长
EXPRESSION|表情
CURRENT|当前
Current hold|持续时间
RECENT|最近记录
RECENT · View all|最近记录 · 查看全部
MOVEMENT STRENGTH|动作强度
No measured time yet|暂无有效时长
Start – end|开始 – 结束
Held|时长
Now|现在
Partial view|部分遮挡
No reading|暂无读数
No signal|暂无信号
BACK ROW|后排视角
112 px high|画面高 112 像素
Full picture|完整画面
Ready for a take|准备好就可以开始
HANDS|手部
No hand tracked|未跟踪到手
No hand|未检测到手
Raise a hand|抬手入镜
Waiting|等待中
Moving|移动中
Sweep|移动幅度
Reach|伸展距离
Opening|张开度
Span|双手间距
Finger gap|指尖间距
FACE|面部
No face tracked|未跟踪到面部
One face at a time|请单人入镜
Check face visibility|请确认面部清晰可见
GESTURE HISTORY|手势记录
In frame|完整入镜
No sustained gesture yet|暂无稳定手势
NEXT TAKE|下次试试
Start with hands in the frame|开始时双手放在镜头范围内
Power|音量
Pitch|音高
Pace|节奏
Pause|停顿
INTERNAL PAUSES|发言中的停顿
Of measured audio|按有效音频计算
Waiting for audio|等待音频
Count|次数
Total|总时长
Share|占比
No internal pause yet|暂无停顿
Turn on Mic before starting|开始前可勾选麦克风
Power · Pitch · Pace · Pause|音量 · 音高 · 节奏 · 停顿
Listening|正在听
Audio unavailable|暂无音频
LIVE CAMERA|实时练习
REHEARSAL|演练
WORKSHOP REPLAY|工作坊回放
PRACTICE|练习
DRAFT|转写
GESTURE + WORD|手势与用词
Forearms overlap|前臂在画面中交叉
Wrists near chest|手腕靠近胸前
Arms apart|双臂分开
Near edge|靠近画面边缘
Turn palm forward|掌心转向镜头
Index point|伸出食指
Two fingers|伸出两指
Three fingers|伸出三指
Open hand|手掌张开
Curled fingers|手指弯曲
Hand raised|举手
Hands together|双手靠拢
Open frame|双掌展开
Two hands|双手入镜
Keep the gesture beside your face|手势放在脸旁，别挡住面部
Step back to include your fingertips|后退一点，让指尖完整入镜
Compare crossed and open forearms|比较前臂交叉和打开时的效果
Try one beat farther from your chest|下一个重拍时，双手离胸口远一点
Lift one hand into view|抬起一只手，让它入镜
Frame the idea one face width apart|试着让双手相距一个脸宽
Try a two-width frame|双手拉开两个脸宽
Hold this wide frame through the word|保持这个宽度，说完关键词
Hold this spacing through the word|保持这个间距，说完关键词
Open the V a little wider|两指再分开一些
Keep the index still for one beat|食指保持一拍不动
Compare this with an open hand|试试展开手掌，比较效果
Try half a face width|先移动半个脸宽
Stretch to one face width|试着扩大到一个脸宽
Try a two-width sweep|试着移动两个脸宽
Hold the endpoint for one beat|动作结束时停一拍
Keep the full gesture in view|让手势完整入镜
One speaker at a time|请单人入镜
Right|右手
Left|左手
Brow dip|眉毛下压
Brow lift|抬眉
Eyes widen|睁眼
Lids narrow|眼睑收窄
Mouth closes|合嘴
Mouth opens|张嘴
Corners lower|嘴角下降
Corners lift|嘴角上扬
Lips narrow|嘴唇收窄
Lips widen|嘴唇拉宽
Brows even out|眉毛恢复对称
Uneven brows|眉毛高低变化
Check blink and glasses|留意眨眼和镜片影响
Check articulation|留意发音口型
Check head motion|留意头部动作
Unmarked|未标注
Deliberate|有意停顿
Hesitation|犹豫
Breath|换气
Check phrase|回看语句
Falling pitch|音高下降
Rising pitch|音高上升
Level pitch|音高平稳
Possible sentence break|可能在句末
Possible phrase break|可能在短语之间
Inside a phrase?|停在短语中间了吗？
Possible pitch ending|句末音高可能回落
No supported expression yet. Face the camera and keep your mouth and eyes visible.|暂时无法判断表情。请面向镜头，保持眼睛和嘴部清晰可见。
Keep a clear hand shape for three consecutive tracked samples.|保持手势清晰，连续跟踪三次后会显示记录。
No brief return to baseline detected. Check lighting and keep your head steady.|没有检测到短暂变化后恢复的动作。请检查光线，尽量保持头部稳定。
Turn on Microphone before the next take to measure pauses.|下次开始前勾选麦克风，即可分析停顿。
Try a comfortable breath before the next idea.|下一个观点开始前，自然换一口气。
Try repeating this gap deliberately.|有意重复一次同样长的停顿，比较效果。
Listening locally…|正在本机转写…
Choose Microphone and Word review before starting. The draft appears after Finish.|开始前勾选“麦克风”和“语音转写”。练习结束后可查看转写内容。
Local draft · word times are approximate|本机转写 · 词语时间为估计值
Local draft · first 90 seconds · approximate times|本机转写 · 仅前 90 秒 · 时间为估计值
Showing the latest 100 entries. Save the take for the full log.|此处显示最近 100 条。保存报告可查看全部记录。
Loading local tracking…|正在加载本机跟踪模型…
Finish freezes the readings. Restart take begins at zero.|“结束本次”定格数据，“重新开始”从零计时。
Matching words locally…|正在本机对齐转写…
Collection off · source paused|已停止采集，画面已暂停
Source released|设备已释放
Local draft ready · Take log → Words|转写完成 · 练习记录 → 转写
Save or start again|保存或重新开始
Preparing…|正在准备…
Source off|设备已关闭
Waiting for tracking|等待跟踪
Starting|正在启动
Local JSON prepared · includes measurements and any draft words|本地 JSON 报告已生成，包含测量数据和可用的转写文字
Word review is limited to 90 seconds|语音转写限前 90 秒
No supported words or audio gap|未识别到词语或音频有中断
No local words found|未识别到词语
Draft ready · first 90 seconds only|转写完成 · 仅前 90 秒
Word review canceled|已取消转写
Word review unavailable|转写不可用
Permission denied. Check the camera and microphone permissions, or start without the microphone.|未获授权。请检查浏览器的摄像头和麦克风权限，或关闭麦克风再试。
Camera busy. Close any other app using it, then try again.|摄像头正被占用。请关闭占用它的应用后重试。
Camera or microphone unavailable. Choose another source.|摄像头或麦克风不可用，请选择其他设备。
Source unavailable. Try again.|设备不可用，请重试。
Audio is unavailable in this browser. Start without the microphone.|此浏览器不支持音频分析，请先关闭麦克风再开始。
This browser cannot measure audio. Try without the microphone.|此浏览器暂时无法分析音频，请关闭麦克风后重试。
Camera unavailable. Open the local launcher in a current browser.|摄像头不可用。请使用新版浏览器打开本机启动链接。
Device disconnected. Reconnect and start again.|设备已断开，请重新连接后再开始。
Could not play the local rehearsal.|无法播放本机演练片段。
No new pictures. Check the source and start again.|画面已停止更新，请检查设备后重新开始。
Local service unavailable. Reopen Live practice.|本机服务不可用，请重新打开实时练习。
Local service unavailable.|本机服务不可用。
Another take is open. Finish it first.|另一次练习仍在运行，请先结束。
Tracking session closed. Start a new take.|跟踪已停止，请重新开始。
Invalid sample.|无效采样。
One frame at a time.|请等待上一帧处理完成。
Worker stopped|跟踪进程已停止
Local operation failed. Check media and free space.|本机操作未完成，请检查媒体文件和可用空间。
Local speech model missing.|缺少本机语音模型。
Another phrase review is still finishing.|上一次转写仍在处理中。
Language|界面语言
Spoken language|识别语种
Auto|自动识别
English audio|英语
Mandarin audio|普通话
`);Dt(`
LOCAL ONLY|仅在本机
Live Camera →|实时练习 →
Try example|查看示例
＋ Open media|＋ 打开音视频
DELIVERY REVIEW|演讲回看
What stands out|说话时，
when you speak?|哪些细节最突出？
Choose a recording to replay changes in voice, expression and movement alongside the words.|选择一段录音或视频，对照说话内容，回看声音、表情和动作的变化。
Choose a recording|选择音视频
Watch the example →|观看示例 →
Use a single speaker and a continuous shot. Up to 4 GB and 60 minutes. Your playback copy, transcript and reports stay in the local runs folder until you delete them.|建议选用单人连续镜头，文件不超过 4 GB、时长不超过 60 分钟。回放副本、转写和报告保存在本机 runs 文件夹中，可自行删除。
Angles CSV|角度 CSV
Landmark geometry|关键点与角度
Audio recording|音频
Face|面部
Body|身体
Hands|手部
Angles|角度
Trails|轨迹
Hide all|全部隐藏
Show all|全部显示
Play|播放
Back one review frame|后退一帧
Forward one review frame|前进一帧
Playback speed|播放速度
Seek|跳转时间
Level|电平
Compare with a script or phrase|与讲稿或短句对比
Paste a short phrase with several surrounding words, or select a local UTF-8 script. Phrase mode searches the draft near this cue first when matches tie.|粘贴带有少量上下文的短句，或选择本机 UTF-8 文本。多个位置相似时，优先匹配当前时刻附近的句子。
Reference text|参考文本
Enter the intended wording|输入原本想说的话
Reference scope|对比范围
Short phrase|短句
Whole script|整篇讲稿
Load TXT|导入 TXT
Compare|对比
What did you hear?|你听到了什么？
Say the words back before revealing the draft.|先复述听到的内容，再查看转写。
Listen|试听
Reveal words|显示词语
Check context, stress and sounds at normal speed. A wording difference alone cannot establish a pronunciation error.|用正常语速听上下文、重音和发音。用词不同本身不能说明发音有误。
Word replay|逐词回放
Hide text|隐藏文字
Show text|显示文字
Automatic draft · Tap a word to hear it in context at half speed. Check sounds and stress by ear.|自动转写 · 点击词语，以半速听前后文，再核对发音和重音。
Coaching moments|点评时刻
Show moments|查看时刻
Words & delivery|用词与表达
Play line|播放整句
Replay|回放
Inspect 30 fps|逐帧检查 · 30 帧/秒
Save MP4 ↓|保存 MP4 ↓
Overlay MOV ↓|透明叠层 MOV ↓
Motion study|动作观察
Signal coverage & measures|跟踪覆盖率与测量值
Before giving feedback|点评前须知
Eye and shoulder angles measure line tilt in the image, positive clockwise. Elbow angles use the projected arm joints. Gold trails show up to 0.8 s. Points between samples are estimated, hand points use the nearest sample. Speed includes camera motion and tracking jitter. MP4 exports include enabled layers.|眼线和肩线角度按画面倾斜度计算，顺时针为正。肘部角度根据画面中的关节位置计算。金色轨迹最长 0.8 秒。相邻采样间的位置为估计值，手部使用最近的采样。速度可能受运镜和跟踪抖动影响。导出的 MP4 包含已开启的图层。
Speech dashboard|演讲数据面板
Start|起点
Length|时长
s|秒
Use cue|使用当前片段
Choose up to 20 seconds.|选择不超过 20 秒的片段。
Tracked face and gesture dashboard|面部与手势跟踪面板
Play window|播放片段
Dashboard seek|面板播放位置
Coaching view|点评视图
Dashboard file|面板导出格式
1080p dashboard|1080p 数据面板
4K graphics + video|4K 图形与视频
Transparent panel MOV|透明数据面板 MOV
Mesh only MOV|仅网格 MOV
Save export ↓|导出文件 ↓
View|视图
Side analysis|侧边分析
Self-awareness|自我观察
Bluff game · timing only|真假游戏 · 仅按节奏计分
Expression history|表情记录
Action log ↓|动作记录 ↓
Brief facial actions · slow replay|短暂面部动作 · 慢速回放
Short changes can come from speech sounds, blinks or a change of angle. These are review cues only.|短暂变化可能来自发音、眨眼或角度改变，仅供回看。
Expression intervals · click to replay|表情时段 · 点击回放
How to read these signals|如何看懂这些数据
Try three sweeps beside your shoulder. Start with half a face width, then one, then two. Keep your mouth clear and compare the small picture.|在肩旁试三次手势。先移动半个脸宽，再到一个、两个脸宽。避免挡住嘴，比较小画面里的效果。
Outside dashboard window. Select Speech dashboard to return.|已超出片段范围。点击“演讲数据面板”返回。
Select a coaching moment first.|请先选择一个点评时刻。
Press Speech dashboard to scan this cue.|点击“演讲数据面板”分析这个片段。
Enter a valid start and up to 20 seconds.|请设置有效的起点和时长，最长 20 秒。
Tracking each frame locally…|正在本机逐帧跟踪…
No supported brief changes in this window.|片段中未检测到可靠的短暂变化。
Rendering locally…|正在本机渲染…
Highlights|重点时刻
Strength|亮点
Eyes|眼部
Voice|声音
No nearby sample|附近没有采样
Session unavailable. Reopen Speaker Lens.|会话已失效，请重新打开 Speaker Lens。
Reading your recording locally…|正在本机读取音视频…
Session expired.|会话已过期。
Sampled landmarks · Depth is approximate. Use the player for single-frame inspection. Missing points are unknown.|关键点采样 · 深度是估计值。可用播放器逐帧检查。未跟踪到的点没有读数。
No video track.|没有视频轨。
No moments detected. Check signal coverage below and review the recording manually.|未找到可用的点评时刻。请查看下方覆盖率，并手动回放。
30 fps active|已开启 30 帧/秒
Use a shorter UTF-8 text file.|请选择更短的 UTF-8 文本。
Could not read UTF-8 text. Paste the phrase instead.|无法读取 UTF-8 文本，请直接粘贴短句。
Aligned wording|措辞一致
No matching word|没有对应词语
Playback unavailable. Try the saved media in a browser with H.264 and AAC support.|无法播放。请用支持 H.264 和 AAC 的浏览器打开本机媒体文件。
Sampling…|正在采样…
Try again|重试
Rendering…|正在渲染…
Saving…|正在保存…
Cannot play this copy. Check H.264/AAC support or open the saved media locally.|无法播放副本。请检查 H.264 和 AAC 支持，或在本机打开已保存的媒体。
Reset|复位
No visible landmarks at this time|当前没有可见关键点
No motion samples in this recording|录制中没有动作采样
Only visible, tracked points are shown.|仅显示跟踪到的可见关键点。
Drag to rotate · Depth is approximate|拖动旋转 · 深度为估计值
Camera view · 2D|摄像头视角 · 二维
No nearby timed words. Replay the original and ask the speaker for the intended line.|附近没有带时间的转写。请回放原音，询问演讲者原本想说什么。
No qualifying visual change.|没有明显的视觉变化。
No qualifying vocal change.|没有明显的声音变化。
Candidates only. Draft errors, names, numbers, accent, code-switching or a changed script may explain differences. Missing words use nearby timing. Verify by ear before coaching pronunciation.|仅提示值得回听的位置。转写误差、人名、数字、口音、中英切换或改稿都可能造成差异。缺词使用附近时间。点评发音前请先核对原音。
Enter a reference phrase or script.|请输入参考短句或讲稿。
No timed draft available. Listen manually.|没有带时间的转写，请直接回听。
Use a shorter script, under 50,000 characters.|请使用少于 50,000 字符的讲稿。
No comparable words.|没有可对比的词语。
Use a shorter reference or recording.|请缩短参考文本或录音。
Possible omission|可能漏词
Extra draft word|转写可能多出词语
Possible substitution|可能换词
Too few matching words to locate this reliably. Include several surrounding words or check the language.|匹配词太少，无法可靠定位。请加入上下文或核对语言。
Review the candidate differences by ear.|请回听并核对可能的差异。
No wording differences found in this alignment. Pronunciation remains unverified.|本次对齐未发现用词差异，发音仍需回听核对。
Listen blind →|先盲听 →
`);Dt(`
Speech review|演讲回顾
BRIEF|短暂动作
VOICE  /  EXPRESSION  /  GESTURE|声音  /  表情  /  手势
HAND OVERLAP|手部遮挡
FACE TRACKED|已跟踪面部
MULTIPLE FACES|检测到多张脸
FACE UNAVAILABLE|未检测到面部
SOURCE TIME|原片时间
FACIAL MOVEMENT|面部动作
LAST 3 SECONDS|最近 3 秒
Brows|眉部
Eye opening|睁眼幅度
Mouth opening|张口幅度
NO SINGLE FACE|请单人入镜
FACE GEOMETRY|面部网格
NO HAND|未检测到手
SMALL VIEW|小画面
FINGER EXTENSION|手指伸展
Index|食指
2 fingers|两指
Middle|中指
Ring|无名指
Little|小指
OUT|伸出
TRACKED SHAPE|跟踪到的形态
Expression signals|表情信号
RANGE %|相对幅度 %
Range in this shot  /  5th–95th pct.|本镜头相对范围  /  第 5 至 95 百分位
SCORE|匹配度
View limited|视野受限
Brow height|眉毛高度
Lip corner lift|嘴角上扬
Mouth width|嘴部宽度
Brow difference|眉毛高度差
Thumb–pinky span|拇指和小指间距
Gesture range|手势幅度
No hand tracked|未跟踪到手
Two-hand span|双手间距
Thumb to pinky|拇指到小指
Sweep  /  last 1 s|移动幅度 / 最近 1 秒
Forearms|前臂
Move beside face|把手移到脸旁
Step back|往后退一步
Try open arms|试试打开双臂
Hold this spacing|保持这个间距
Widen the V|两指再分开一些
Hold through the word|保持手势，说完这个词
Sweep ½ face width|移动半个脸宽
Sweep 1 face width|移动一个脸宽
Hold the finish|到位后停一拍
Include both elbows|让两个手肘都入镜
RETAKE|再练一次
MOVEMENT  /  3 s|动作  /  最近 3 秒
Hand|手部
Head|头部
BLUFF GAME|真假游戏
TIMING POINTS|节奏得分
FACE POINTS|面部关键点
MESH EDGES|网格连线
End of draft|转写结束
No timed words|暂无带时间的转写
SIGNALS|动作信号
POWER|音量
PITCH|音高
PACE|节奏
PAUSE|停顿
QUIET|安静时长
EXPRESSION HISTORY|表情记录
Model scores  /  0 – 100%|模型得分  /  0 – 100%
Last 6 s|最近 6 秒
Waiting for a clear face|请让面部清晰入镜
Share of tracked time|有效时长占比
tracked|有效跟踪
Recent intervals|最近时段
Start – end  /  seconds|起止时间 / 秒
Unavailable|无法判断
Anger-like|愤怒
Disgust-like|厌恶
Fear-like|害怕
Smile-like|微笑
Neutral-like|自然
Sad-like|悲伤
Surprise-like|惊讶
Brows lower|压眉
Brows lift|抬眉
Two fingers out|伸出两指
Index extended|伸出食指
Hand accelerates|手部加速
Mouth widens|嘴唇横向拉宽
Mouth narrows|嘴唇收窄
Between changes|动作间歇
Brows raised|抬眉
Eyes narrowing|眼睛收窄
Brows lowered|压眉
Brows up · eyes wide|抬眉、睁眼
Lip corners raised|嘴角上扬
Smile-like shape|微笑口型
Lips together|双唇闭合
Mouth widened|唇幅变宽
Pitch rise to replay|回听音高上扬
Pitch fall to replay|回听音高下降
Listen for the word that stands out. Try the same contrast on the key word of another line.|听听哪个词最突出，再把同样的音高变化用到下一句的关键词上。
Try looking up before the phrase and again at the end. Which version makes it easier to follow the thought?|分别试试在短语开始前和结束时抬头，哪一种更容易让听众跟上你的思路？
Iris position shifts|虹膜位置变化
Check the camera and notes. Try looking up before the key phrase.|检查镜头和讲稿的位置。试试在说关键词前抬头。
Head angle shifts|头部角度变化
Try turning on a phrase boundary. Does it help the audience follow the transition?|试试在短语之间转头，听众会更容易理解过渡吗？
Steady forward framing|稳定朝前
Check whether this steady moment gives a key line room to land. Try it again on the closing phrase.|看看这个稳定的姿势是否让重点更突出，再用结尾句试一次。
Mouth opening changes|张口幅度变化
Listen for the vowel at this point. Replay once muted to compare the visible emphasis.|先听这里的元音，再静音回放，对比画面中的强调。
Watch the mouth movement silently, then listen for the vowel. Does the change coincide with the emphasis you intended? Try the line once with a longer vowel.|先静音看口型，再听元音。变化是否落在你想强调的位置？试试稍微延长元音再说一次。
Pronunciation replay|发音回听
Listen slowly, then at normal speed. Can a listener identify the word in context? Compare stress and sounds with a trusted example.|先慢速再正常回放。听众能根据上下文辨认这个词吗？对照可靠范例，比较重音和发音。
Sound fell below the local threshold. Listen to both sides of the gap.|录音电平低于局部阈值。请听停顿前后的内容。
Does this break give the previous idea time to land? Record the line with a shorter and a longer pause.|这个停顿能让听众消化前一个观点吗？分别用短停顿和长停顿再录一次。
Check the hand framing|检查手势取景
Hand landmarks appear in six consecutive samples and touch the frame edge in at least one.|连续六次跟踪到手，其中至少一次靠近画面边缘。
Replay the gesture. Would a wider shot make the movement easier to see?|回放这个手势。镜头再宽一些，是否更容易看清？
Shoulder position shifts|肩部位置变化
Compare a planted delivery with a deliberate step on the transition.|试试站定表达，再试着在过渡处迈一步，比较两种效果。
Pitch coverage|音高有效率
Share of 50 ms frames with periodic sound from about 64 to 533 Hz. Music and room noise may interfere.|统计每 50 毫秒内约 64 至 533 赫兹周期性声音的覆盖率。音乐和环境噪声可能影响结果。
Recorded level|录音电平
Middle 80% of periodic frames. Microphone distance and automatic gain can change the recorded level.|取周期性声音中间 80% 的范围。麦克风距离和自动增益会影响电平。
Pitch span|音高范围
Quiet gaps|静音间隔
Face tracked|面部跟踪率
Shoulders tracked|双肩跟踪率
Hands tracked|手部跟踪率
Iris usable|虹膜可测率
Hand points require three consecutive matched samples. Brief real gestures may be missed. Pose wrists are separate estimates.|手部关键点需要连续匹配三次，短暂的手势可能漏掉。手腕位置来自另一组姿态估计。
Single-speaker estimates at up to 8 samples/s. Cuts, zoom, occlusion and lighting can mimic changes. Short events may be missed.|按单人画面每秒最多采样 8 次。切镜、变焦、遮挡和光线变化都会影响结果，短暂动作可能漏掉。
One usable face.|单人面部清晰。
Both shoulders visible.|双肩可见。
At least one hand in a continuous run of 3+ samples. Brief or off-frame hands are unknown.|至少一只手连续跟踪到三次。短暂入镜或画外手势无法判断。
Both eyes pass geometry checks. This cannot measure eye contact.|双眼关键点符合测量条件，无法据此判断是否与观众对视。
Reading media|正在读取媒体
Reading media…|正在读取媒体…
Listening for pauses, pitch and words…|正在分析停顿、音高和词语…
Another clip is being analyzed. Please wait.|正在分析另一段录制，请稍候。
Another local job is in progress.|本机正在处理另一个任务，请稍候。
Analysis in progress.|正在分析，请稍候。
No saved session specified.|未指定已保存的记录。
Invalid dashboard window.|面板时间范围无效。
`);var Ue=n=>Ro.get(n)??wm.get(n.toUpperCase())??n,Pt=n=>n.replace(/(-?[\d.]+|—)\s+(ms|s|faces|palms|beats\/s|px|wpm|Hz|frames|samples|fps|semitones)(?!\w)/g,(e,t,i)=>t+" "+{ms:"毫秒",s:"秒",faces:"个脸宽",palms:"个掌宽","beats/s":"重拍/秒",px:"像素",wpm:"词/分钟",Hz:"赫兹",frames:"帧",samples:"次采样",fps:"帧/秒",semitones:"半音"}[i]);function mu(n){if(/^\d\d:\d\d\.\d{2}\s+·\s+/.test(n))return n.replace(/^(\d\d:\d\d\.\d{2})\s+·\s+(.+)$/,(t,i,r)=>i+" · "+_n(r));let e=Ue(n);if(e!==n)return e;if(/^(.+?)\s+(\d+\/\d+|—|[\d.]+ s)$/.test(n)){let[,t,i]=n.match(/^(.+?)\s+(\d+\/\d+|—|[\d.]+ s)$/);if(Ue(t)!==t)return Ue(t)+" "+Pt(i)}if(/^[\d.]+ s\s{2,}[A-Za-z]/.test(n)){let[,t,i]=n.match(/^([\d.]+ s)\s+(.+)$/);if(Ue(i)!==i)return Pt(t)+"  "+Ue(i)}if(/^[\d.]+ s face tracked$/.test(n))return Pt(n.replace(" face tracked"," 面部有效"));if(/^[\d.]+ s unavailable$/.test(n))return Pt(n.replace(" unavailable"," 无法跟踪"));if(/^BRIEF\s+\//.test(n))return n.replace("BRIEF","短暂动作");if(/^Place MOV frame 0 at /.test(n)){let t=n.match(/at ([\d.]+) s .*?\(frame (\d+) at 30 fps\)\. End before ([\d.]+) s/);if(t)return"将 MOV 的第 0 帧对齐原片 "+t[1]+" 秒处（30 帧/秒，第 "+t[2]+" 帧），到 "+t[3]+" 秒前结束。按原片显示方向等比缩放，使用直通 Alpha 和正常混合模式。变帧率或低帧率视频请核对同步。"}return/^Enable a visible Face, Body or Hands layer and try again\. /.test(n)?"请开启面部、身体或手部图层后重试。"+Ue(n.slice(n.indexOf(". ")+2)):/^Review the candidate differences by ear\. \d+ to replay\.$/.test(n)?"请回听核对 "+n.match(/\d+/)[0]+" 处可能的措辞差异。":/^Eight draft words in /.test(n)?"转写中的 8 个词用时 "+(n.match(/[\d.]+ s/)?.[0]??"").replace("s","秒")+"，仅为局部估计。":/\. Drag or use arrow keys to rotate\.$/.test(n)?_n(n.split(". Drag")[0])+"。拖动或使用方向键旋转。":/ in 2D\.$/.test(n)?_n(n.replace(" in 2D.",""))+" · 二维":/^Each relative geometry bar/.test(n)?"百分比按当前镜头中第 5 至 95 百分位的变化范围计算，超出时按边界值显示。变化太小、遮挡、侧脸或采样不足时留空。模型得分仅供比较。切镜、镜头移动和说话口型都可能影响结果。转写可能有误。节奏游戏只按动作和声音的时间差计分，不能判断情绪、意图或真假。":/^One speaker in a continuous shot/.test(n)?"建议使用单人连续镜头。请核对原片中的剪辑、其他人声、噪声、光线、取景与跟踪中断。转写和词语时间可能有误。无法据此判断真实情绪、意图、诚实程度或自我认知。":/^Lip corners relative to mouth center/.test(n)?"校正眼线倾斜后，嘴角相对唇部中心的高度变化为双眼中心距的 "+(n.match(/-?\d+% → -?\d+%/)?.[0]??"—")+"。发音也会改变口型。":/^Draft target /.test(n)?"转写中的词语 "+(n.match(/“.*”/)?.[0]??"")+"。识别结果不能判断发音是否准确。":/^Whisper draft \(/.test(n)?"Whisper 自动转写"+(n.match(/\([^)]*\)/)?.[0]??"").replace("(en)","（英语）").replace("(zh)","（中文）")+"。请核对原音和时间，尤其注意人名、口音和语种切换。多人的声音合并处理。":/^Hand landmarks reach the edge/.test(n)?"有 "+n.match(/\d+/)?.[0]+" 次采样的手部关键点靠近画面边缘。指尖位置可能有误，移动统计不含出画的手腕。":/^Share of 50 ms/.test(n)?"统计每 50 毫秒检测到周期性声音的覆盖率。音乐和环境噪声可能影响结果。":/^Sample [\d.]+ s/.test(n)?n.replace("Sample ","采样 ").replace(" s"," 秒").replace("Speed unavailable","无法测量速度").replace("nose","鼻尖").replace("left wrist","左手腕").replace("right wrist","右手腕").replace("hand","手部").replace("% frame width/s","% 画宽/秒"):/^Internal gaps ≥/.test(n)?"发声之间低于 "+(n.match(/-?[\d.]+ dBFS/)?.[0]??"阈值")+" 且至少持续 0.35 秒的间隔。剪辑、换气和噪声会影响计数。":/^Saved on this computer/.test(n)?n.replace("Saved on this computer","本机保存位置").replace("Delete this folder when the review is finished.","回看结束后可自行删除此文件夹。"):/^Draft\s+“/.test(n)?n.replace(/^Draft/,"转写"):/^Reference · |^Automatic draft · /.test(n)?n.replace(/^Reference · /,"原稿 · ").replace(/^Automatic draft · /,"转写 · ").replace(/No matching word$/,"没有对应词语"):/^No qualifying visual change\. No qualifying vocal change/.test(n)?"没有明显的视觉或声音变化。":/^Tag pause \d+$/.test(n)?"标注停顿 "+n.split(" ").at(-1):/^Appro(x|ximately)/.test(n)?n:/^\d+\/\d+ samples\. /.test(n)?n.replace(/^(\d+\/\d+) samples\. (.+)$/,(t,i,r)=>i+" 次采样。"+Ue(r)):/^PARTIAL VIEW/.test(n)?n.replace("PARTIAL VIEW","部分遮挡").replace("MOUTH","嘴部").replace("BROWS","眉部").replace("EYES","眼睛").replace("NOSE","鼻子"):/^Broad estimate/.test(n)?n.replace(/^Broad estimate · (.+) at ([\d.]+) s$/,(t,i,r)=>"基础模型 · "+Ue(i)+" · "+r+" 秒"):/^Other \d+$/.test(n)?"其他 "+n.slice(6)+" 类":/^All \(/.test(n)?n.replace("All","全部"):/^Fingers ·/.test(n)?Pt(n.replace("Fingers","指尖间距").replaceAll(" at ","，时间 ")):/^Truth \d+%/.test(n)?n.replace("Truth","真").replace("Lie","假"):/^HAND \d/.test(n)?n.replace("HAND","手势").replace("DRAFT","转写"):/^TRUTH\s|^LIE\s/.test(n)?n.replace("TRUTH","真").replace("LIE","假"):/^FRAME\s/.test(n)?n.replace("FRAME","帧"):/^Word overlap/.test(n)?n.replace("Word overlap","词语重合"):/^Fingers \d+ px apart/.test(n)?"指尖相距 "+n.match(/\d+/)[0]+" 像素":/^(\d+) frames\s+·/.test(n)?n.replace(/^(\d+) frames\s+·\s+(\d+) changes\s+·\s+(\d+) with face$/,"$1 帧  ·  $2 处变化  ·  $3 帧检测到面部"):/^(Index|2 fingers)\s+·/.test(n)?n.replace(/^(Index|2 fingers)\s+·\s+/,(t,i)=>(i==="Index"?"食指":"两指")+" · ").replace(/~([\d.]+) s (before|after) (“.*”)$/,(t,i,r,a)=>"比"+a+(r==="before"?"早":"晚")+"约 "+i+" 秒").replace("with ","同步于 "):/^~[\d.]+ s (before|after)/.test(n)?n.replace(/~([\d.]+) s (before|after) (“.*”)$/,(t,i,r,a)=>"比"+a+(r==="before"?"早":"晚")+"约 "+i+" 秒"):/^with “/.test(n)?n.replace("with ","同步于 "):/^(Head|Hand) (\+|and) voice peaks/.test(n)?Pt(n.replace("Head","头部动作").replace("Hand","手势").replace(/ (\+|and) voice peaks/,"与声音峰值").replace(" apart","").replace(" · "," · 相距 ")):/^(\d+) internal pauses/.test(n)?Pt(n.replace("internal pauses","次停顿").replace(" of ","，共 ").replace(" measured audio"," 有效音频")):/^(Saved with placement JSON)/.test(n)?n.replace("Saved with placement JSON in the run folder. Start ","文件和定位说明已保存到分析文件夹，起点 "):/^(\d+)% width\/s/.test(n)?n.replace("% width/s","% 画宽/秒"):/^(.+)  (\d+\/\d+|—)$/.test(n)?n.replace(/^(.+)  (\d+\/\d+|—)$/,(t,i,r)=>Ue(i)+"  "+r):/^\d\d:\d\d\.\d{2}\s+/.test(n)?n.replace(/^(\d\d:\d\d\.\d{2}\s+)(.+)$/,(t,i,r)=>i+_n(r)):/^(Strength|Hands|Face|Eyes|Body|Voice|Pace|Words)\s+\//i.test(n)?n.replace(/^[A-Z]+/i,t=>Ue(t)):/^(Strength|Hands|Face|Eyes|Body|Voice|Pace|Words)\s+·/i.test(n)?n.replace(/^[A-Z]+/i,t=>Ue(t)):/^(\d+) face landmarks$/.test(n)?n.replace(" face landmarks"," 个面部关键点"):/landmarks$/.test(n)&&/\d/.test(n)?n.replace(" landmarks"," 个关键点"):/^[\d.]+ s hold/.test(n)?"保持 "+n.replace(" s hold"," 秒"):/^[\d.]+ s quiet gap/.test(n)?"安静 "+n.replace(" s quiet gap"," 秒"):/^Recorded level (rose|fell)/.test(n)?n.replace("Recorded level rose by","录音电平上升").replace("Recorded level fell by","录音电平下降"):/^Iris center shifted/.test(n)?n.replace(/Iris center shifted from (\d+%) to (\d+%).*$/,"虹膜中心从 $1 移至 $2，按画面左侧起算。头部动作也会影响结果。"):/^Nose offset changed/.test(n)?n.replace(/Nose offset changed from ([-\d.]+) to ([-\d.]+).*$/,"鼻尖偏移从 $1 变为 $2，单位为半个眼距。取景和姿态都会影响结果。"):/^Nose stayed near/.test(n)?"连续 "+(n.match(/\d+/)?.[0]??"")+" 次采样中，鼻尖接近两侧外眼角的中点。":/^Lip gap moved/.test(n)?n.replace(/Lip gap moved from (\d+%) to (\d+%).*$/,"双唇间距从外眼角间距的 $1 变为 $2。正常发音也会改变口型。"):/^Shoulder midpoint/.test(n)?"肩部中点移动了画宽的 "+(n.match(/\d+%/)?.[0]??"")+"。请检查镜头是否移动。":/^Middle 80% of periodic frames. Median/.test(n)?"取周期性声音中间 80% 的范围，中位音高为 "+Pt(n.match(/\d+ Hz/)?.[0]??"—")+"。可能存在倍频或半频误差。":/ Hz across adjacent voiced windows/.test(n)?"相邻发声时段的音高为 "+n.split(" Hz")[0]+" 赫兹，请回听核对。":/ recognized words across the whole clip/.test(n)?"全片共识别出 "+n.match(/\d+/)?.[0]+" 个词，计时包括停顿。":/^\d+ hand(s)?$/.test(n)?n.replace(/ hands?/," 只手"):/^(\d+\.\d+|\d+) to [\d.]+ dBFS/.test(n)||n.endsWith(" dBFS")?n.replace(" to "," 至 "):/^(\d+) to replay\.$/.test(n)?n.replace(" to replay."," 处待回听。"):/^[A-Za-z ]+ \d+%$/.test(n)?n.replace(/^(.+) (\d+%)$/,(t,i,r)=>Ue(i.trim())+" "+r):/^(.+?)\s+(\d+%|—)$/.test(n)?n.replace(/^(.+?)\s+(\d+%|—)$/,(t,i,r)=>Ue(i)+"  "+r):Pt(n.replace(" eye spans"," 倍外眼角间距").replace(" measured audio"," 有效音频").replace(" unavailable"," 无法跟踪").replace(" face tracked"," 面部有效").replace(" tagged"," 已标注").replace(" tracked samples"," 次跟踪采样").replace(" tracking samples / s"," 次跟踪采样/秒").replace(" palm widths open"," 个掌宽的张开度").replace(" face widths swept"," 个脸宽的移动幅度").replace(" face widths apart"," 个脸宽的间距").replace(" PTS"," 点").replace("Gaps ","无法跟踪 ").replace("last ","上次 ").replace("Shoulders ","肩线 ").replace("Eye line ","眼线 ").replace("V GAP  ","指尖间距  ").replace("HOLD  ","保持  ").replace(" %/s"," %/秒").replace("Say one idea","说一个观点").replace("Reset breath","自然换气").replace("peak ","峰值 ").replace(" ms apart"," 毫秒").replace(" Hz"," 赫兹"))}function _n(n){if(typeof n!="string"||!n.trim())return n;let e=n.trim(),t=Ue(e),i=t!==e?t:mu(e);if(/^(Source released|Collection off · source paused)\s+·\s+/.test(e)){let[,a,s]=e.match(/^(Source released|Collection off · source paused)\s+·\s+(.+)$/);return n.replace(e,()=>Ue(a)+" · "+_n(s))}let r=/^(Saved on this computer|Draft |Reference ·|Automatic draft ·|Broad estimate|Fingers ·|Truth |Word overlap|Head \+|Hand \+|Head and|Hand and|\d+ frames\s+·|\d+ internal pauses|Sample [\d.]+ s|\d\d:\d\d\.\d+)/.test(e);return t===e&&!r&&/\s+·\s+/.test(e)&&(i=e.split(/\s+·\s+/).map(a=>mu(a)).join(" · ")),i===e&&/^(.+) \d+%$/.test(e)&&(i=e.replace(/^(.+) (\d+%)$/,(a,s,o)=>Ue(s.trim())+"  "+o)),n.replace(e,()=>i)}Dt(`
Peak|峰值
Quiet now|当前安静
Reset breath|自然换气
Say one idea|说一个观点
Camera|摄像头
Camera view|摄像头视角
No visible landmarks|暂无可见关键点
No motion detected|未检测到动作
Face signal unavailable|面部信号不可用
Three fingers out|伸出三指
Four fingers out|伸出四指
Lips come closer|双唇靠拢
Preparing a local playback copy…|正在生成本机回放副本…
Tracking face, posture and hands…|正在跟踪面部、姿态和手势…
Replay the line in a wider shot. Which word should coincide with the hand movement? Try holding the gesture until the phrase ends.|用更宽的画面回看这句话。手势应该配合哪个词？试着保持手势直到短语结束。
Watch once muted and listen once without the picture. Do the visible change and the vocal emphasis draw attention to the same part of the line?|先静音看一遍，再只听声音。画面上的变化和声音强调的是同一部分吗？
No additional measured change nearby. Listen first and ask which idea the speaker wanted to highlight.|附近没有测到其他明显变化。请先回听，再问演讲者想突出哪个观点。
Timing game only|仅供节奏游戏
Waiting for data|等待数据
Recordings|录像库
`);Dt(`
Listen for word boundaries|听清词与词的分界
Listen once without reading. Repeat in two thought groups and compare clarity.|先不看文字听一遍。再分成两个意群重说，比较清晰度。
Can you still hear the key word? Compare another take at a steady microphone distance.|还能听清关键词吗？与麦克风保持固定距离再试一次。
Compared median periodic levels in two half-second windows. Check mic movement and automatic gain.|比较两个半秒时段中周期性声音的电平中位数。请注意麦克风移动和自动增益的影响。
Span narrows|间距缩小
Span widens|间距增大
3D unavailable|三维视图不可用
`);Dt(`
Language changed for this page only.|语言仅在当前页面生效。
Analysis in progress.|正在分析，请稍候。
No saved session specified.|没有指定已保存的记录。
Enable Face, Body or Hands.|请开启面部、身体或手部图层。
Chinese font unavailable for export.|缺少用于导出的中文字体。
Export font unavailable.|缺少用于导出的字体。
`);var wm=new Map(Array.from(Ro,([n,e])=>[n.toUpperCase(),e]));var gu=!1,yu=n=>{gu=n===!0};var Am=new Map(`On device|本机处理
Help|帮助
Live coach|实时提醒
Hands|手势
Face|表情
Beeps|提示音
Coaching beeps|练习提示音
Coaching settings|设置练习提醒
Done|完成
Practice bigger gestures|练习把手势做大
Step back so your face, hands and waist are in view.|后退一步，让脸、双手和腰部都入镜。
Keep your waist in view. In a group, tap the speaker you want to coach.|请让腰部入镜。多人练习时，点选需要提醒的演讲者。
One low beep when both hands stay tucked in or low. Lift a hand and reach out toward the audience.|双手一直收在胸前或垂在身侧时，会响一声低音。试着抬起一只手，向观众伸出去。
Two higher beeps after little visible change. Try lifting your eyebrows on an important word.|表情一段时间没有明显变化时，会响两声高音。说到关键词时，试着抬一下眉毛。
Hand cue delay|手势提醒等待时间
Face cue delay|表情提醒等待时间
Test hand cue|测试手势提醒
Test face cue|测试表情提醒
Switch off Beeps for visual cues only. With a live microphone, use headphones to keep the beeps out of your recording.|关掉提示音后，画面仍会提示。使用麦克风录制时，请戴耳机，避免录入提示音。
Lift your hands|把手抬起来
Reach wider|手势再打开些
Vary your expression|让表情有变化
Show both wrists|请让双手入镜
Face the camera|请正对镜头
Wrists in view|已检测到手腕
Show your fingers to track hand shapes|让手指入镜，以便识别手形
Coaching cues|练习提醒记录
Beeps off|提示音已关
Sound unavailable. Visual cues are still on.|暂时无法播放提示音，仍会显示画面提醒。
3D view|三维视角
Camera unavailable. Choose a local video.|无法使用摄像头，请打开本机视频。
Recording is unavailable in this browser.|此浏览器不支持录制。
Video and audio stay on this device.|视频和声音仅在本机处理。
Preparing audio…|正在准备声音…
Opening video…|正在打开视频…
No audio track|无音轨
This browser cannot run tracking. Try a current browser.|当前浏览器不支持跟踪分析，请换用新版浏览器。
Keep recording a little longer before stopping.|请多录一会儿再停止。
The export stopped responding. Try again at 1080p.|导出没有响应，请使用 1080p 重试。
Tracking engine ready. Pose support is limited.|分析功能已就绪，身体姿态跟踪受限。
This video has no audio track. Record the picture only?|这个视频没有音轨。只录制画面吗？
This browser cannot record the source audio. Continue without sound?|当前浏览器无法录制这段声音。要继续无声录制吗？
The selected file is empty. Choose another video.|所选文件为空，请选择其他视频。
Recordings use WebM in this browser.|此浏览器使用 WebM 格式录制。
Audio is unavailable. Play the video without voice analysis.|声音暂不可用，可继续播放视频并查看画面分析。
Audio stopped. You can continue with video only.|声音已中断，可继续进行画面分析。
Start camera|开启摄像头
Open video|打开视频
Close source|关闭画面
Camera off|关闭摄像头
Close video|关闭视频
Microphone|麦克风
Group|多人
Far reach|远距离
Mirror|镜像
Studio|练习室
Live|实时
Video|视频
Finished|已结束
Starting|启动中
Paused|已暂停
Practice solo or together|单人、多人都能练
Fit up to four people in frame. Keep hands in view.|最多同时观察四人。请让双手入镜。
Play|播放
Replay|重播
Pause|暂停
Sound off|声音已关
Sound on|声音已开
Position|视频位置
Continuous|不限时
Take length|练习时长
Restart|重新开始
Finish take|结束练习
Record|录制
Stop recording|停止录制
Recording|录制
Face in 3D|三维面部
Reference|示例模型
Profile estimate|侧面估计
Side contour|侧脸轮廓
Three anchors|三个参考点
Previous shape|沿用本次脸形
Reference shape|标准脸形
Save 3D model|保存三维模型
Drag to turn|拖动旋转
Drag or use arrow keys to rotate|拖动或用方向键旋转
Follow|跟随
Front|正面
Profile|侧面
Three-quarter|斜侧面
Cropped|面部不全
Hand overlap|手部遮挡
Low detail|细节不足
Small face|脸部偏小
Speakers|演讲者
Speaker|演讲者
Separate tracks · shared sound|分人观察 · 共用声音
Tap a speaker · shared sound|点选演讲者 · 共用声音
Expression|表情
Practice target|表情练习目标
Free practice|自由练习
Expression history|表情变化
Gestures|手势
21 points per hand|每只手 21 个点
Hand shapes|手势形态
Voice|声音
Mic off|麦克风已关
Shared audio|共用声音
Power, pitch, pace and pauses|音量、音高、节奏与停顿
Face details & timeline|面部细节与时间记录
Save report|保存数据
Save dashboard|保存分析图
Video size|录制分辨率
Review|回看
Practice with everyone’s permission. Media stays on this device.|请先征得所有入镜者的同意。音视频仅在本机处理。
Credits|技术与许可
How it works|使用说明
Close|关闭
Check tracking engine|检测分析功能
Review recording|回看录制
Cancel|取消
Cancel export|取消导出
Retry export|重新导出
Save original|保存原片
Export|导出
Export canceled. Retry or save your source.|导出已取消。可重新导出或保存原片。
Export failed. Retry at 1080p or keep the original.|导出未成功。请改用 1080p 重试，或保留原片。
Encoding unavailable. Keep the original.|当前浏览器不支持该编码。请保留原片。
Export complete|导出完成
Keep source|保留原片
Recording has stopped. Download the movie before closing.|录制已停止。请在离开前下载视频。
Download|下载
Turn|转头
Nod|仰俯
Tilt|侧倾
Rotation|模型角度
Reference model · no camera|示例模型 · 未使用摄像头
Reference model · rotate to inspect|示例模型 · 可旋转查看
Face landmarks|面部关键点
478 face landmarks|478 个面部关键点
Dim points estimated|暗点为估计值
With front reference|已参考正面
Hold facing forward first|先正对镜头稍作停留
No face in view|未检测到面部
Looking for faces|正在寻找面部
Waiting for camera|等待摄像头
No live reading|暂无读数
No hand in view|未检测到手
Hand in view|手部入镜
Hands in view|双手入镜
Hands unclear|手部不清楚
Other hands unassigned|部分手部归属不明
Limit reached|人数已达上限
Spacing|间距
Spread|手指张幅
Sweep|移动幅度
Tip gap|指尖间距
face widths|个脸宽
palm widths|个掌宽
Near eye closed|近侧眼闭合
Firm expression|眉眼收紧
Open smile|张嘴笑
Smile & squint|笑时眯眼
Movement strength|动作强度
Smiling|嘴角上扬
Brows|眉毛
Opening|张口
Measured|已测
Tracked|可测时长
Missing|不可测
Other|其他
No readings|暂无数据
Time share|时间占比
View limited|角度受限
Turn toward camera|请朝向镜头
Power|音量
Pitch|音高
Pace|节奏
Pauses|停顿
peaks/s|峰/秒
internal pauses|次句间停顿
Speaking gaps|语流内停顿
File audio|视频音轨
Level|电平
Shared across speakers|多人共用声音
Choose microphone before starting|开启前可勾选麦克风
Tracked time|可测时长
Rest|静止
Lip gap|唇间距
Near eye|近侧眼睑
Nose width|鼻翼宽度
Left cheek|左脸颊
Right cheek|右脸颊
Ear tilt|双耳倾角
Brief changes|短时变化
Pause log|停顿记录
No match|未匹配
Mixed|混合
Angles in degrees|角度估计
No sound|无声音
No hands|未检测到手
Movement|动作
Loading face model…|正在加载面部模型…
Loading hand model…|正在加载手部模型…
Loading pose model…|正在加载姿态模型…
Loading on-device tracking…|正在加载本机分析功能…
Ready|已就绪
Camera and microphone are off.|摄像头和麦克风已关闭。
Camera access was blocked. Allow it for this site or open a video.|摄像头权限被拒绝。可在浏览器中允许本站使用或选择本机视频。
Microphone unavailable. Allow it or turn off Microphone, then start again.|麦克风不可用。请允许使用，或取消勾选麦克风后重试。
No camera signal. Check the device or open a video.|没有摄像头信号。检查设备或打开本机视频。
Camera disconnected. The last take is available below.|摄像头已断开。仍可在下方保存本次数据。
Microphone disconnected. Recording stopped.|麦克风已断开。录制已停止。
Tracking could not start. Check the connection or try a current browser.|分析功能未能启动。请检查网络或更新浏览器后重试。
Tracking paused. Restart the source to try again.|分析中断。请重新开启画面后重试。
This browser cannot play that file. Try an H.264 MP4 or open it in Chrome or Edge.|当前浏览器无法播放这个文件。请尝试使用 H.264 编码的 MP4 视频，或在 Chrome 或 Edge 中打开。
Seek starts a new analysis at this position.|从当前播放位置重新分析。
Live sound analysis is unavailable in this browser.|当前浏览器不支持实时声音分析。
Recording needs a compatible browser.|请使用支持录制的浏览器。
Start a new take?|开始新一轮练习？
This clears the current measurements. Save the report first to keep them.|当前数据会重置。如需保留，请先保存数据。
Start over|重新开始
Record without sound?|录制无声视频？
Your microphone is off. Cancel to turn it on before starting the camera.|麦克风已关闭。如需录音，请取消并在开启摄像头前勾选麦克风。
Record silently|录制无声视频
Replace unsaved recording?|替换未保存的录制？
Download the previous video before recording again if you want to keep it.|如需保留上一段视频，请先下载。
Replace|替换
Recording failed. Try 1080p in a current browser.|录制未成功。请在新版浏览器中尝试 1080p。
Recording saved in this tab. Download before leaving.|录制已完成。请在离开前下载。
Finishing recording…|正在完成录制…
Recording stopped at the browser size limit.|已达到浏览器录制大小上限，录制停止。
Graph|图表
Save|保存
Report|数据
Recording in progress|正在录制
Start the camera or open a video first.|请先开启摄像头或打开视频。
Check with group mode off only for solo practice.|单人练习时才可关闭多人模式。
Match|达到
Track|轨迹
Tracking|分析中
One voice track|单一音轨
Camera|摄像头
Decoder unavailable|无法解码
Voice analysis off|声音分析已关
Focus|当前观察
Source|画面
View|视角
Tracking lost|跟踪中断
Waiting|等待中
Current|当前
Recorded without sound|无声录制
Audio included|含音频
No speaker selected|未选演讲者
Angles estimated|角度估计
Observed|可见
Estimated|估计
File playback|本机回放
elapsed|已过
remaining|剩余
Enable the microphone before starting.|开启摄像头前勾选麦克风。
Turn sideways slowly after facing front.|先正对镜头，再慢慢转向侧面。
No microphone signal|无麦克风信号
Tracking engine ready|分析功能已就绪
3D view|三维视角
Keep hands separated|请让手势分开
Shape|形状
Hold|持续
Seconds|秒
Choose video|选择视频
Stop|停止
Front view needed|需要正面视角
Calibration|校准
Step closer for details|靠近镜头可观察细节
Seek to start a new take|拖动进度条会开始新一轮
Video analysis|视频分析
Options|选项
No track|未跟踪
Tap to play|点击播放
New length applies on restart.|下次重新开始时使用新时长。
Room|全场
Settings|设置
Open|打开
Sending nothing|仅本机
Draft|草稿`.split(`
`).map(n=>n.split("|"))),W=n=>n?gu?Am.get(n)??_n(String(n)):String(n):"";var Ft=(n,e,t)=>Math.max(e,Math.min(t,n));var bn={points:[[0,-3.4064,5.97951],[0,-1.12687,7.4756],[0,-2.08902,6.05827],[-.46393,.95536,6.63358],[0,-.46317,7.58658],[0,.36567,7.24287],[0,2.47325,5.78863],[-4.25308,2.57765,3.2797],[0,4.01904,5.28476],[0,4.88598,5.38526],[0,8.26178,4.48153],[0,-3.70681,5.86492],[0,-3.9183,5.56943],[0,-3.99444,5.21948],[0,-4.5424,5.40475],[0,-4.74558,5.52946],[0,-5.01957,5.60145],[0,-5.36512,5.53544],[0,-6.14962,5.07137],[0,-1.5011,7.1122],[-.41611,-1.46645,6.44766],[-7.08796,5.4348,.09962],[-2.62864,2.0359,3.84812],[-3.19836,1.98582,3.79695],[-3.77515,2.0394,3.64619],[-4.46582,2.42295,3.15517],[-2.16429,2.18987,3.85182],[-3.20823,3.22393,4.11582],[-2.6738,3.20534,4.0922],[-3.74519,3.16529,3.97241],[-4.16102,3.05907,3.71955],[-5.06201,1.93442,2.77609],[-2.26666,-7.42577,4.38981],[-4.44586,2.66399,3.17342],[-7.21453,2.26301,.07315],[-5.79979,2.34955,2.20406],[-2.84494,-.72087,4.43313],[-.71145,-3.32936,5.87704],[-.60603,-3.92456,5.44492],[-1.43161,-3.50095,5.49619],[-1.91491,-3.80315,5.02893],[-1.13104,-3.97394,5.18965],[-1.56355,-4.08276,4.84226],[-2.65011,-5.00365,4.18848],[-.42705,-1.09413,7.36053],[-.4964,-.47566,7.44036],[-5.25331,3.88158,3.36316],[-1.7187,.97461,4.55836],[-1.60863,-.94252,5.81419],[-1.65127,-.61087,5.58132],[-4.7655,-.70155,3.53463],[-.47831,.29577,7.10101],[-3.73496,4.50823,4.55045],[-4.5886,4.30204,4.04848],[-6.27933,6.61543,1.42585],[-1.22094,4.14217,5.10604],[-2.19349,3.10032,4.00058],[-3.10264,-4.35298,4.0959],[-6.71968,-4.78864,-1.7454],[-1.19382,-1.3068,5.73775],[-.72977,-1.59371,5.83321],[-2.45621,-4.34262,4.28388],[-2.20482,-4.30451,4.1625],[-4.98589,4.80246,3.75198],[-1.59229,-1.25771,5.45695],[-2.64455,4.52465,4.92156],[-2.76029,5.10097,5.01599],[-3.52396,8.00598,3.72916],[-5.59976,5.71547,2.72426],[-3.06393,6.56614,4.52998],[-5.72097,4.25458,2.83085],[-6.37439,4.78559,1.59169],[-.67273,-3.68802,5.7378],[-1.26256,-3.78769,5.41778],[-1.73255,-3.95277,5.00058],[-1.04362,-1.46497,5.66246],[-2.32123,-4.32907,4.25816],[-2.05685,-4.47767,4.52088],[-2.15308,-4.27632,4.03809],[-.94687,-1.03525,6.51227],[-1.46913,-4.03635,4.60491],[-1.02434,-3.98985,4.92669],[-.53342,-3.99322,5.1382],[-.76972,-6.09539,4.98588],[-.69961,-5.29185,5.4483],[-.66969,-4.94977,5.50961],[-.63095,-4.6951,5.44937],[-.58322,-4.51798,5.33987],[-1.53717,-4.42321,4.74547],[-1.6156,-4.47594,4.81363],[-1.72905,-4.61868,4.85446],[-1.83862,-4.82875,4.82374],[-2.36825,-3.10624,4.8681],[-7.54224,-1.04928,-2.43132],[0,-1.724,6.60139],[-1.82661,-4.39953,4.39902],[-1.92956,-4.41183,4.49705],[-.59744,-2.01369,5.86646],[-1.40563,-1.7142,5.24109],[-.66245,-1.81932,5.86376],[-2.34234,.57222,4.2943],[-3.32732,.10486,4.11386],[-1.72617,-.91917,5.27336],[-5.1332,7.4856,2.66044],[-4.53864,6.31991,3.68342],[-3.98656,5.10949,4.46631],[-2.16968,-5.44043,4.45587],[-1.39563,5.01196,5.31603],[-1.6195,6.59922,4.92111],[-1.8914,8.23638,4.275],[-4.19583,2.2352,3.3751],[-5.73334,1.41174,2.43173],[-1.85989,2.35576,3.84318],[-4.98861,3.07465,3.08386],[-1.30326,1.41645,4.83109],[-1.30576,-.67278,6.41596],[-6.46517,.93712,1.68987],[-5.25866,.94581,2.97431],[-4.43234,.7221,3.52261],[-3.30068,.86164,3.87278],[-2.43018,1.13149,4.03903],[-1.82073,1.46795,4.22412],[-.56322,2.30769,5.56679],[-6.33814,-.52928,1.88118],[-5.5877,3.20807,2.68784],[-.24262,-1.46286,7.07149],[-1.61125,.33933,4.89542],[-7.74309,2.365,-2.00517],[-1.39114,1.85105,4.449],[-1.78579,-.97828,4.85047],[-4.67096,2.66446,3.08407],[-1.33397,-.28376,6.09705],[-7.2709,-2.89092,-2.25245],[-1.85643,2.58524,3.7579],[-.92339,.07308,6.67194],[-5.00059,-6.13513,1.89252],[-5.08528,-7.17859,.71471],[-7.15929,-.81182,-.07204],[-5.84305,-5.24802,.92409],[-6.84726,3.66292,.7247],[-2.41294,-8.25885,4.11921],[-.17991,-1.68986,6.5733],[-2.10366,-.16395,4.56612],[-6.40757,2.23602,1.56084],[-3.67007,2.36015,3.63523],[-3.17719,2.29427,3.7757],[-2.19612,-4.59832,4.47979],[-6.23488,-1.94443,1.66354],[-1.29292,-9.29592,4.09406],[-3.21065,-8.53328,2.802],[-4.06893,-7.99311,1.92512],[0,6.54539,5.02731],[0,-9.40338,4.26449],[-2.72403,2.3158,3.77715],[-2.28846,2.39889,3.6976],[-1.99831,2.49655,3.68915],[-6.13004,3.39926,2.03852],[-2.28846,2.8865,3.77503],[-2.72403,2.96181,3.87177],[-3.17719,2.96414,3.87697],[-3.67007,2.92771,3.72432],[-4.01839,2.85736,3.48298],[-7.55581,4.10681,-.99192],[-4.01839,2.4837,3.4409],[0,-2.52194,5.93226],[-1.77622,-2.68395,5.21312],[-1.22224,-1.18244,5.95247],[-.73149,-2.53668,5.81534],[0,3.27103,5.23601],[-4.13527,-6.99664,2.67197],[-3.31181,-7.66081,3.38296],[-1.3137,-8.63999,4.70246],[-5.94052,-6.22363,-.63147],[-1.99831,2.74384,3.74403],[-.90145,1.23699,5.75426],[0,-8.76524,4.89144],[-2.30898,-8.9742,3.60907],[-6.95415,-2.43984,-.13116],[-1.09882,-4.45879,5.12073],[-1.18112,-4.58,5.18956],[-1.25582,-4.7879,5.23705],[-1.32509,-5.10651,5.20501],[-1.54639,-5.81939,4.75789],[-1.95375,-4.18389,4.43171],[-2.1178,-4.13709,4.5551],[-2.28534,-4.0512,4.58244],[-2.85016,-3.66572,4.48499],[-5.27854,-2.23894,2.86122],[-.94671,1.90763,5.19678],[-1.31417,3.10491,4.2314],[-1.78,2.86,3.88156],[-1.84511,-4.09888,4.24726],[-5.43619,-4.03048,2.10985],[-.76644,3.18213,4.86145],[-1.93862,-6.61441,4.52108],[0,1.05941,6.7746],[-.51657,1.58357,6.14836],[0,1.72837,6.31675],[-1.24681,.2303,5.68104],[0,-7.94219,5.18117],[0,-6.9915,5.15348],[-.99783,-6.93092,4.97958],[-3.28881,-5.38251,3.79575],[-2.31163,-1.56624,4.59009],[-2.68025,-6.11157,4.09615],[-3.83293,-1.53733,4.13773],[-2.96186,-2.27421,4.44094],[-4.3869,-2.68329,3.64389],[-1.2173,-7.83447,4.96929],[-1.54237,-.13684,5.20101],[-3.87838,-6.04176,3.31108],[-3.08404,-6.80984,3.81419],[-3.74732,-4.50354,3.72645],[-6.09413,-3.20599,1.47348],[-4.58899,-4.72873,2.98322],[-6.58323,-3.94127,.07027],[-3.49258,-3.19582,4.1302],[-1.25554,.80234,5.30755],[-1.12612,-.9336,6.53878],[-1.44311,-1.14277,5.90513],[-.92304,-.52904,7.00342],[-1.75539,3.52912,4.3277],[-2.63259,3.71383,4.36463],[-3.38806,3.72198,4.30903],[-4.07577,3.67541,4.07606],[-4.62291,3.47469,3.64632],[-5.17175,2.53575,2.67087],[-7.29733,.76317,-.04877],[-4.70683,1.651,3.10953],[-4.07171,1.47682,3.47694],[-3.26982,1.47066,3.73195],[-2.52757,1.61731,3.86544],[-1.97089,1.85851,3.96178],[-1.57954,2.09794,4.085],[-7.66418,.67313,-2.43587],[-1.39704,-1.34014,5.63038],[-.88484,.65874,6.23323],[-.7671,-.96803,7.07793],[-.46021,-1.33411,6.78745],[-.74862,-1.06799,6.7983],[-1.23641,-1.58557,5.48049],[-.38731,-1.40999,6.95771],[-.31993,-1.60793,6.50868],[-1.63963,2.5563,3.86374],[-1.25565,2.46714,4.2038],[-1.03136,2.38266,4.61585],[-4.25308,2.7723,3.3153],[-4.53,2.91,3.33968],[.46393,.95536,6.63358],[4.25308,2.57765,3.2797],[.41611,-1.46645,6.44766],[7.08796,5.4348,.09962],[2.62864,2.0359,3.84812],[3.19836,1.98582,3.79695],[3.77515,2.0394,3.64619],[4.46582,2.42295,3.15517],[2.16429,2.18987,3.85182],[3.20823,3.22393,4.11582],[2.6738,3.20534,4.0922],[3.74519,3.16529,3.97241],[4.16102,3.05907,3.71955],[5.06201,1.93442,2.77609],[2.26666,-7.42577,4.38981],[4.44586,2.66399,3.17342],[7.21453,2.26301,.07315],[5.79979,2.34955,2.20406],[2.84494,-.72087,4.43313],[.71145,-3.32936,5.87704],[.60603,-3.92456,5.44492],[1.43161,-3.50095,5.49619],[1.91491,-3.80315,5.02893],[1.13104,-3.97394,5.18965],[1.56355,-4.08276,4.84226],[2.65011,-5.00365,4.18848],[.42705,-1.09413,7.36053],[.4964,-.47566,7.44036],[5.25331,3.88158,3.36316],[1.7187,.97461,4.55836],[1.60863,-.94252,5.81419],[1.65127,-.61087,5.58132],[4.7655,-.70155,3.53463],[.47831,.29577,7.10101],[3.73496,4.50823,4.55045],[4.5886,4.30204,4.04848],[6.27933,6.61543,1.42585],[1.22094,4.14217,5.10604],[2.19349,3.10032,4.00058],[3.10264,-4.35298,4.0959],[6.71968,-4.78864,-1.7454],[1.19382,-1.3068,5.73775],[.72977,-1.59371,5.83321],[2.45621,-4.34262,4.28388],[2.20482,-4.30451,4.1625],[4.98589,4.80246,3.75198],[1.59229,-1.25771,5.45695],[2.64455,4.52465,4.92156],[2.76029,5.10097,5.01599],[3.52396,8.00598,3.72916],[5.59976,5.71547,2.72426],[3.06393,6.56614,4.52998],[5.72097,4.25458,2.83085],[6.37439,4.78559,1.59169],[.67273,-3.68802,5.7378],[1.26256,-3.78769,5.41778],[1.73255,-3.95277,5.00058],[1.04362,-1.46497,5.66246],[2.32123,-4.32907,4.25816],[2.05685,-4.47767,4.52088],[2.15308,-4.27632,4.03809],[.94687,-1.03525,6.51227],[1.46913,-4.03635,4.60491],[1.02434,-3.98985,4.92669],[.53342,-3.99322,5.1382],[.76972,-6.09539,4.98588],[.69961,-5.29185,5.4483],[.66969,-4.94977,5.50961],[.63095,-4.6951,5.44937],[.58322,-4.51798,5.33987],[1.53717,-4.42321,4.74547],[1.6156,-4.47594,4.81363],[1.72905,-4.61868,4.85446],[1.83862,-4.82875,4.82374],[2.36825,-3.10624,4.8681],[7.54224,-1.04928,-2.43132],[1.82661,-4.39953,4.39902],[1.92956,-4.41183,4.49705],[.59744,-2.01369,5.86646],[1.40563,-1.7142,5.24109],[.66245,-1.81932,5.86376],[2.34234,.57222,4.2943],[3.32732,.10486,4.11386],[1.72617,-.91917,5.27336],[5.1332,7.4856,2.66044],[4.53864,6.31991,3.68342],[3.98656,5.10949,4.46631],[2.16968,-5.44043,4.45587],[1.39563,5.01196,5.31603],[1.6195,6.59922,4.92111],[1.8914,8.23638,4.275],[4.19583,2.2352,3.3751],[5.73334,1.41174,2.43173],[1.85989,2.35576,3.84318],[4.98861,3.07465,3.08386],[1.30326,1.41645,4.83109],[1.30576,-.67278,6.41596],[6.46517,.93712,1.68987],[5.25866,.94581,2.97431],[4.43234,.7221,3.52261],[3.30068,.86164,3.87278],[2.43018,1.13149,4.03903],[1.82073,1.46795,4.22412],[.56322,2.30769,5.56679],[6.33814,-.52928,1.88118],[5.5877,3.20807,2.68784],[.24262,-1.46286,7.07149],[1.61125,.33933,4.89542],[7.74309,2.365,-2.00517],[1.39114,1.85105,4.449],[1.78579,-.97828,4.85047],[4.67096,2.66446,3.08407],[1.33397,-.28376,6.09705],[7.2709,-2.89092,-2.25245],[1.85643,2.58524,3.7579],[.92339,.07308,6.67194],[5.00059,-6.13513,1.89252],[5.08528,-7.17859,.71471],[7.15929,-.81182,-.07204],[5.84305,-5.24802,.92409],[6.84726,3.66292,.7247],[2.41294,-8.25885,4.11921],[.17991,-1.68986,6.5733],[2.10366,-.16395,4.56612],[6.40757,2.23602,1.56084],[3.67007,2.36015,3.63523],[3.17719,2.29427,3.7757],[2.19612,-4.59832,4.47979],[6.23488,-1.94443,1.66354],[1.29292,-9.29592,4.09406],[3.21065,-8.53328,2.802],[4.06893,-7.99311,1.92512],[2.72403,2.3158,3.77715],[2.28846,2.39889,3.6976],[1.99831,2.49655,3.68915],[6.13004,3.39926,2.03852],[2.28846,2.8865,3.77503],[2.72403,2.96181,3.87177],[3.17719,2.96414,3.87697],[3.67007,2.92771,3.72432],[4.01839,2.85736,3.48298],[7.55581,4.10681,-.99192],[4.01839,2.4837,3.4409],[1.77622,-2.68395,5.21312],[1.22224,-1.18244,5.95247],[.73149,-2.53668,5.81534],[4.13527,-6.99664,2.67197],[3.31181,-7.66081,3.38296],[1.3137,-8.63999,4.70246],[5.94052,-6.22363,-.63147],[1.99831,2.74384,3.74403],[.90145,1.23699,5.75426],[2.30898,-8.9742,3.60907],[6.95415,-2.43984,-.13116],[1.09882,-4.45879,5.12073],[1.18112,-4.58,5.18956],[1.25582,-4.7879,5.23705],[1.32509,-5.10651,5.20501],[1.54639,-5.81939,4.75789],[1.95375,-4.18389,4.43171],[2.1178,-4.13709,4.5551],[2.28534,-4.0512,4.58244],[2.85016,-3.66572,4.48499],[5.27854,-2.23894,2.86122],[.94671,1.90763,5.19678],[1.31417,3.10491,4.2314],[1.78,2.86,3.88156],[1.84511,-4.09888,4.24726],[5.43619,-4.03048,2.10985],[.76644,3.18213,4.86145],[1.93862,-6.61441,4.52108],[.51657,1.58357,6.14836],[1.24681,.2303,5.68104],[.99783,-6.93092,4.97958],[3.28881,-5.38251,3.79575],[2.31163,-1.56624,4.59009],[2.68025,-6.11157,4.09615],[3.83293,-1.53733,4.13773],[2.96186,-2.27421,4.44094],[4.3869,-2.68329,3.64389],[1.2173,-7.83447,4.96929],[1.54237,-.13684,5.20101],[3.87838,-6.04176,3.31108],[3.08404,-6.80984,3.81419],[3.74732,-4.50354,3.72645],[6.09413,-3.20599,1.47348],[4.58899,-4.72873,2.98322],[6.58323,-3.94127,.07027],[3.49258,-3.19582,4.1302],[1.25554,.80234,5.30755],[1.12612,-.9336,6.53878],[1.44311,-1.14277,5.90513],[.92304,-.52904,7.00342],[1.75539,3.52912,4.3277],[2.63259,3.71383,4.36463],[3.38806,3.72198,4.30903],[4.07577,3.67541,4.07606],[4.62291,3.47469,3.64632],[5.17175,2.53575,2.67087],[7.29733,.76317,-.04877],[4.70683,1.651,3.10953],[4.07171,1.47682,3.47694],[3.26982,1.47066,3.73195],[2.52757,1.61731,3.86544],[1.97089,1.85851,3.96178],[1.57954,2.09794,4.085],[7.66418,.67313,-2.43587],[1.39704,-1.34014,5.63038],[.88484,.65874,6.23323],[.7671,-.96803,7.07793],[.46021,-1.33411,6.78745],[.74862,-1.06799,6.7983],[1.23641,-1.58557,5.48049],[.38731,-1.40999,6.95771],[.31993,-1.60793,6.50868],[1.63963,2.5563,3.86374],[1.25565,2.46714,4.2038],[1.03136,2.38266,4.61585],[4.25308,2.7723,3.3153],[4.53,2.91,3.33968]],tris:[[127,34,139],[11,0,37],[232,231,120],[72,37,39],[128,121,47],[232,121,128],[104,69,67],[175,171,148],[118,50,101],[73,39,40],[9,151,108],[48,115,131],[194,204,211],[74,40,185],[80,42,183],[40,92,186],[230,229,118],[202,212,214],[83,18,17],[76,61,146],[160,29,30],[56,157,173],[106,204,194],[135,214,192],[203,165,98],[21,71,68],[51,45,4],[144,24,23],[77,146,91],[205,50,187],[201,200,18],[91,106,182],[90,91,181],[85,84,17],[206,203,36],[148,171,140],[92,40,39],[193,189,244],[159,158,28],[247,246,161],[236,3,196],[54,68,104],[193,168,8],[117,228,31],[189,193,55],[98,97,99],[126,47,100],[166,79,218],[155,154,26],[209,49,131],[135,136,150],[47,126,217],[223,52,53],[45,51,134],[211,170,140],[67,69,108],[43,106,91],[230,119,120],[226,130,247],[63,53,52],[238,20,242],[46,70,156],[78,62,96],[46,53,63],[143,34,227],[123,117,111],[44,125,19],[236,134,51],[216,206,205],[154,153,22],[39,37,167],[200,201,208],[36,142,100],[57,212,202],[20,60,99],[28,158,157],[35,226,113],[160,159,27],[204,202,210],[113,225,46],[43,202,204],[62,76,77],[137,123,116],[41,38,72],[203,129,142],[64,98,240],[49,102,64],[41,73,74],[212,216,207],[42,74,184],[169,170,211],[170,149,176],[105,66,69],[122,6,168],[123,147,187],[96,77,90],[65,55,107],[89,90,180],[101,100,120],[63,105,104],[93,137,227],[15,86,85],[129,102,49],[14,87,86],[55,8,9],[100,47,121],[145,23,22],[88,89,179],[6,122,196],[88,95,96],[138,172,136],[215,58,172],[115,48,219],[42,80,81],[195,3,51],[43,146,61],[171,175,199],[81,82,38],[53,46,225],[144,163,110],[52,65,66],[229,228,117],[34,127,234],[107,108,69],[109,108,151],[48,64,235],[62,78,191],[129,209,126],[111,35,143],[117,123,50],[222,65,52],[19,125,141],[221,55,65],[3,195,197],[25,7,33],[220,237,44],[70,71,139],[122,193,245],[247,130,33],[71,21,162],[170,169,150],[188,174,196],[216,186,92],[2,97,167],[141,125,241],[164,167,37],[72,38,12],[38,82,13],[63,68,71],[226,35,111],[101,50,205],[206,92,165],[209,198,217],[165,167,97],[220,115,218],[133,112,243],[239,238,241],[214,135,169],[190,173,133],[171,208,32],[125,44,237],[86,87,178],[85,86,179],[84,85,180],[83,84,181],[201,83,182],[137,93,132],[76,62,183],[61,76,184],[57,61,185],[212,57,186],[214,207,187],[34,143,156],[79,239,237],[123,137,177],[44,1,4],[201,194,32],[64,102,129],[213,215,138],[59,166,219],[242,99,97],[2,94,141],[75,59,235],[24,110,228],[25,130,226],[23,24,229],[22,23,230],[26,22,231],[112,26,232],[189,190,243],[221,56,190],[28,56,221],[27,28,222],[29,27,223],[30,29,224],[247,30,225],[238,79,20],[166,59,75],[60,75,240],[147,177,215],[20,79,166],[187,147,213],[112,233,244],[233,128,245],[128,114,188],[114,217,174],[131,115,220],[217,198,236],[198,131,134],[177,132,58],[143,35,124],[110,163,7],[228,110,25],[356,389,368],[11,302,267],[452,350,349],[302,303,269],[357,343,277],[452,453,357],[333,332,297],[175,152,377],[347,348,330],[303,304,270],[9,336,337],[278,279,360],[418,262,431],[304,408,409],[310,415,407],[270,409,410],[450,348,347],[422,430,434],[313,314,17],[306,307,375],[387,388,260],[286,414,398],[335,406,418],[364,367,416],[423,358,327],[251,284,298],[281,5,4],[373,374,253],[307,320,321],[425,427,411],[421,313,18],[321,405,406],[320,404,405],[315,16,17],[426,425,266],[377,400,369],[322,391,269],[417,465,464],[386,257,258],[466,260,388],[456,399,419],[284,332,333],[417,285,8],[346,340,261],[413,441,285],[327,460,328],[355,371,329],[392,439,438],[382,341,256],[429,420,360],[364,394,379],[277,343,437],[443,444,283],[275,440,363],[431,262,369],[297,338,337],[273,375,321],[450,451,349],[446,342,467],[293,334,282],[458,461,462],[276,353,383],[308,324,325],[276,300,293],[372,345,447],[352,345,340],[274,1,19],[456,248,281],[436,427,425],[381,256,252],[269,391,393],[200,199,428],[266,330,329],[287,273,422],[250,462,328],[258,286,384],[265,353,342],[387,259,257],[424,431,430],[342,353,276],[273,335,424],[292,325,307],[366,447,345],[271,303,302],[423,266,371],[294,455,460],[279,278,294],[271,272,304],[432,434,427],[272,407,408],[394,430,431],[395,369,400],[334,333,299],[351,417,168],[352,280,411],[325,319,320],[295,296,336],[319,403,404],[330,348,349],[293,298,333],[323,454,447],[15,16,315],[358,429,279],[14,15,316],[285,336,9],[329,349,350],[374,380,252],[318,402,403],[6,197,419],[318,319,325],[367,364,365],[435,367,397],[344,438,439],[272,271,311],[195,5,281],[273,287,291],[396,428,199],[311,271,268],[283,444,445],[373,254,339],[282,334,296],[449,347,346],[264,447,454],[336,296,299],[338,10,151],[278,439,455],[292,407,415],[358,371,355],[340,345,372],[346,347,280],[442,443,282],[19,94,370],[441,442,295],[248,419,197],[263,255,359],[440,275,274],[300,383,368],[351,412,465],[263,467,466],[301,368,389],[395,378,379],[412,351,419],[436,426,322],[2,164,393],[370,462,461],[164,0,267],[302,11,12],[268,12,13],[293,300,301],[446,261,340],[330,266,425],[426,423,391],[429,355,437],[391,327,326],[440,457,438],[341,382,362],[459,457,461],[434,430,394],[414,463,362],[396,369,262],[354,461,457],[316,403,402],[315,404,403],[314,405,404],[313,406,405],[421,418,406],[366,401,361],[306,408,407],[291,409,408],[287,410,409],[432,436,410],[434,416,411],[264,368,383],[309,438,457],[352,376,401],[274,275,4],[421,428,262],[294,327,358],[433,416,367],[289,455,439],[462,370,326],[2,326,370],[305,460,455],[254,449,448],[255,261,446],[253,450,449],[252,451,450],[256,452,451],[341,453,452],[413,464,463],[441,413,414],[258,442,441],[257,443,442],[259,444,443],[260,445,444],[467,342,445],[459,458,250],[289,392,290],[290,328,460],[376,433,435],[250,290,392],[411,416,433],[341,463,464],[453,464,465],[357,465,412],[343,412,399],[360,363,440],[437,399,456],[420,456,363],[401,435,288],[372,383,353],[339,255,249],[448,261,255],[133,243,190],[133,155,112],[33,246,247],[33,130,25],[398,384,286],[362,398,414],[362,463,341],[263,359,467],[263,249,255],[466,467,260],[75,60,166],[238,239,79],[162,127,139],[72,11,37],[121,232,120],[73,72,39],[114,128,47],[233,232,128],[103,104,67],[152,175,148],[119,118,101],[74,73,40],[107,9,108],[49,48,131],[32,194,211],[184,74,185],[191,80,183],[185,40,186],[119,230,118],[210,202,214],[84,83,17],[77,76,146],[161,160,30],[190,56,173],[182,106,194],[138,135,192],[129,203,98],[54,21,68],[5,51,4],[145,144,23],[90,77,91],[207,205,187],[83,201,18],[181,91,182],[180,90,181],[16,85,17],[205,206,36],[176,148,140],[165,92,39],[245,193,244],[27,159,28],[30,247,161],[174,236,196],[103,54,104],[55,193,8],[111,117,31],[221,189,55],[240,98,99],[142,126,100],[219,166,218],[112,155,26],[198,209,131],[169,135,150],[114,47,217],[224,223,53],[220,45,134],[32,211,140],[109,67,108],[146,43,91],[231,230,120],[113,226,247],[105,63,52],[241,238,242],[124,46,156],[95,78,96],[70,46,63],[116,143,227],[116,123,111],[1,44,19],[3,236,51],[207,216,205],[26,154,22],[165,39,167],[199,200,208],[101,36,100],[43,57,202],[242,20,99],[56,28,157],[124,35,113],[29,160,27],[211,204,210],[124,113,46],[106,43,204],[96,62,77],[227,137,116],[73,41,72],[36,203,142],[235,64,240],[48,49,64],[42,41,74],[214,212,207],[183,42,184],[210,169,211],[140,170,176],[104,105,69],[193,122,168],[50,123,187],[89,96,90],[66,65,107],[179,89,180],[119,101,120],[68,63,104],[234,93,227],[16,15,85],[209,129,49],[15,14,86],[107,55,9],[120,100,121],[153,145,22],[178,88,179],[197,6,196],[89,88,96],[135,138,136],[138,215,172],[218,115,219],[41,42,81],[5,195,51],[57,43,61],[208,171,199],[41,81,38],[224,53,225],[24,144,110],[105,52,66],[118,229,117],[227,34,234],[66,107,69],[10,109,151],[219,48,235],[183,62,191],[142,129,126],[116,111,143],[118,117,50],[223,222,52],[94,19,141],[222,221,65],[196,3,197],[45,220,44],[156,70,139],[188,122,245],[139,71,162],[149,170,150],[122,188,196],[206,216,92],[164,2,167],[242,141,241],[0,164,37],[11,72,12],[12,38,13],[70,63,71],[31,226,111],[36,101,205],[203,206,165],[126,209,217],[98,165,97],[237,220,218],[237,239,241],[210,214,169],[140,171,32],[241,125,237],[179,86,178],[180,85,179],[181,84,180],[182,83,181],[194,201,182],[177,137,132],[184,76,183],[185,61,184],[186,57,185],[216,212,186],[192,214,187],[139,34,156],[218,79,237],[147,123,177],[45,44,4],[208,201,32],[98,64,129],[192,213,138],[235,59,219],[141,242,97],[97,2,141],[240,75,235],[229,24,228],[31,25,226],[230,23,229],[231,22,230],[232,26,231],[233,112,232],[244,189,243],[189,221,190],[222,28,221],[223,27,222],[224,29,223],[225,30,224],[113,247,225],[99,60,240],[213,147,215],[60,20,166],[192,187,213],[243,112,244],[244,233,245],[245,128,188],[188,114,174],[134,131,220],[174,217,236],[236,198,134],[215,177,58],[156,143,124],[25,110,7],[31,228,25],[264,356,368],[0,11,267],[451,452,349],[267,302,269],[350,357,277],[350,452,357],[299,333,297],[396,175,377],[280,347,330],[269,303,270],[151,9,337],[344,278,360],[424,418,431],[270,304,409],[272,310,407],[322,270,410],[449,450,347],[432,422,434],[18,313,17],[291,306,375],[259,387,260],[424,335,418],[434,364,416],[391,423,327],[301,251,298],[275,281,4],[254,373,253],[375,307,321],[280,425,411],[200,421,18],[335,321,406],[321,320,405],[314,315,17],[423,426,266],[396,377,369],[270,322,269],[413,417,464],[385,386,258],[248,456,419],[298,284,333],[168,417,8],[448,346,261],[417,413,285],[326,327,328],[277,355,329],[309,392,438],[381,382,256],[279,429,360],[365,364,379],[355,277,437],[282,443,283],[281,275,363],[395,431,369],[299,297,337],[335,273,321],[348,450,349],[359,446,467],[283,293,282],[250,458,462],[300,276,383],[292,308,325],[283,276,293],[264,372,447],[346,352,340],[354,274,19],[363,456,281],[426,436,425],[380,381,252],[267,269,393],[421,200,428],[371,266,329],[432,287,422],[290,250,328],[385,258,384],[446,265,342],[386,387,257],[422,424,430],[445,342,276],[422,273,424],[306,292,307],[352,366,345],[268,271,302],[358,423,371],[327,294,460],[331,279,294],[303,271,304],[436,432,427],[304,272,408],[395,394,431],[378,395,400],[296,334,299],[6,351,168],[376,352,411],[307,325,320],[285,295,336],[320,319,404],[329,330,349],[334,293,333],[366,323,447],[316,15,315],[331,358,279],[317,14,316],[8,285,9],[277,329,350],[253,374,252],[319,318,403],[351,6,419],[324,318,325],[397,367,365],[288,435,397],[278,344,439],[310,272,311],[248,195,281],[375,273,291],[175,396,199],[312,311,268],[276,283,445],[390,373,339],[295,282,296],[448,449,346],[356,264,454],[337,336,299],[337,338,151],[294,278,455],[308,292,415],[429,358,355],[265,340,372],[352,346,280],[295,442,282],[354,19,370],[285,441,295],[195,248,197],[457,440,274],[301,300,368],[417,351,465],[251,301,389],[394,395,379],[399,412,419],[410,436,322],[326,2,393],[354,370,461],[393,164,267],[268,302,12],[312,268,13],[298,293,301],[265,446,340],[280,330,425],[322,426,391],[420,429,437],[393,391,326],[344,440,438],[458,459,461],[364,434,394],[428,396,262],[274,354,457],[317,316,402],[316,315,403],[315,314,404],[314,313,405],[313,421,406],[323,366,361],[292,306,407],[306,291,408],[291,287,409],[287,432,410],[427,434,411],[372,264,383],[459,309,457],[366,352,401],[1,274,4],[418,421,262],[331,294,358],[435,433,367],[392,289,439],[328,462,326],[94,2,370],[289,305,455],[339,254,448],[359,255,446],[254,253,449],[253,252,450],[252,256,451],[256,341,452],[414,413,463],[286,441,414],[286,258,441],[258,257,442],[257,259,443],[259,260,444],[260,467,445],[309,459,250],[305,289,290],[305,290,460],[401,376,435],[309,250,392],[376,411,433],[453,341,464],[357,453,465],[343,357,412],[437,343,399],[344,360,440],[420,437,456],[360,420,363],[361,401,288],[265,372,353],[390,339,249],[339,448,255]],brows:[[46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107],[276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]],mouth:[[61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]],eyes:[[263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362],[33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]],oval:[[10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]]};var Mm=new Z(...bn.points[168]),Em=new Z(...bn.points[10]).distanceTo(new Z(...bn.points[152])),_u={points:bn.points.map(n=>new Z(...n).sub(Mm).divideScalar(Em)),view:new Ne,hidden:[]},xu=180/Math.PI;var Cm=n=>new Ne().setFromEuler(new gn(...n,"YXZ"));function bu(n,e,t){let i=e.follow?n.view.clone():new Ne,r=Cm([e.y/xu,(t?-1:1)*e.x/xu,0]);i.premultiply(r);let a=h=>{let d=h.clone().applyQuaternion(i);return[t?-d.x:d.x,-d.y,d.z]},s=n.points.map(a),o=n.measured?.map(a)??[],c=n.contour?.map(a)??[],l=s.map(h=>h[0]),u=s.map(h=>h[1]);return{points:s,measured:o,contour:c,cx:(Math.max(...l)+Math.min(...l))/2,cy:(Math.max(...u)+Math.min(...u))/2}}var Rm={Neutral:"rest flat",Smile:"smile",Surprise:"lift wide part",Anger:"knit narrow tight shut press",Disgust:"upper narrow flat",Fear:"inner wide pull",Sadness:"inner down",Delight:"smile lift part",Amusement:"smile narrow",Laughter:"broad narrow open","Wry smile":"smile sideways","Suppressed smile":"smile press shut","Worried smile":"smile inner knit","Playful wink":"wink smile",Relief:"close smile",Awe:"lift round part",Alarm:"knit wide part",Disbelief:"tilted wide",Doubt:"tilted narrow",Concern:"inner knit flat",Frustration:"knit press shut",Grimace:"pull upper narrow",Skepticism:"tilted sideways",Disapproval:"down narrow",Pout:"round down",Exasperation:"lift close","Mock outrage":"knit wide round","Sly grin":"sideways smile narrow","Tensed grin":"smile pull knit","Puffed cheeks":"puff shut"},Im=Object.fromEntries(Object.entries(Rm).map(([n,e])=>[n,e.split(" ")]));var km=["#81afff","#ffdb29","#ff5d58","#ff8271","#c895ff","#ff88d1","#9ac4ff","#ffae57","#ff91bc","#ffe461","#c8a0ff","#ffc8a0","#eebcff","#ff797e","#c9dcff","#af8cff","#ff6962","#8587ff","#f7b3ff","#ffa4ab","#e49252","#ffe38b","#a988eb","#ff786e","#dd9dff","#a3a2ff","#da7182","#fff39a","#fa8f47","#f297ed"],Pm=Object.fromEntries(Object.keys(Im).map((n,e)=>[n,km[e]])),Rs=n=>Pm[n]??{Mixed:"#b4b5c3","Brows knit":"#ff987b",Wink:"#ff70aa","Eyes closed":"#b2afee","Brows up":"#ff6272","Rounded lips":"#c69bff","Lips pressed":"#f1ab5e","Eyes narrow":"#5595ff","Parted lips":"#f69b7f","Mouth open":"#a4b9ff","Eyes wide":"#9e83ff"}[n]??"#8f98a9";var Ie="#f5f3eb",Re="#acb6c7",en="#7caeff",tn="#f9d360",vn="#ff7169",vu="#c1a3ff",ui="#f2d3a0",nr="#343b47",Is=n=>[en,tn,vn,vu,"#ff99bf","#a0cf93"][(n-1)%6]||ui,Ke=(n,e=1)=>Number.isFinite(n)?n.toFixed(e):"—",Io=n=>Number.isFinite(n)?Ke(n,0)+"%":"—",ks=n=>Number.isFinite(n)?Math.round(n)+"°":"—",Su=(n,e=1)=>{let t=Math.floor(Math.max(0,n||0)*10**e+1e-5)/10**e;return String(Math.floor(t/60)).padStart(2,"0")+":"+(t%60).toFixed(e).padStart(e+3-(e===0?1:0),"0")};function ee(n,e,t,i,r,a=Ie,s=500,o="left",c=1e3,l=!1){n.font=s+" "+r+"px "+(l?'Consolas, "SFMono-Regular",monospace':'"Segoe UI","PingFang SC","Microsoft Yahei",Arial,sans-serif'),n.textAlign=o,n.textBaseline="middle",n.fillStyle=a,n.fillText(e,t,i,Math.max(1,c))}function Qt(n,e,t,i,r,a,s){n.beginPath(),n.roundRect(e,t,i,r,a),n.fillStyle=s,n.fill()}function Ye(n,e,t,i=1){e.length&&(n.strokeStyle=t,n.lineWidth=i,n.beginPath(),e.forEach((r,a)=>a?n.lineTo(r[0],r[1]):n.moveTo(r[0],r[1])),n.stroke())}function jt(n,e,t,i,r){n.fillStyle=r,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill()}var wu={x:0,y:0,follow:!0},Dm=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]);function ko(n,e,t,i,r,a=wu,s=!1,o=!1,c=!0){if(!i||((i===_u||i.coarse&&i.points.length===468)&&(r=bn),!r))return;let{points:l,cx:u,cy:h,measured:d,contour:f}=bu(i,a,s),p=o?e/2:e*.55,m=t*.494,g=Math.max(...l.map(k=>k[1]))-Math.min(...l.map(k=>k[1])),y=Math.max(...l.map(k=>k[0]))-Math.min(...l.map(k=>k[0])),x=Math.min(e*(o?.99:.695)/Math.max(.65,y),t*(o?.98:.91)/Math.max(.87,g)),b=l.map(([k,I,D])=>[p+x*(k-u),m+x*(I-h),D*x]),v=i.hidden;if(!o&&c){n.save(),n.translate(p,m);let k=Math.min(e*.36,t*.46);n.lineWidth=1,n.strokeStyle="#333740";for(let I of[1,1.1])n.beginPath(),n.ellipse(0,0,k*I,k*I*.285,-.115,0,Math.PI*2),n.stroke();for(let I of[-1,1])for(let D of[-1,1]){let O=Math.min(e*.37,k*1.1),H=t*.43;Ye(n,[[I*(O-13),D*H],[I*O,D*H],[I*O,D*(H-13)]],"#53525a")}Ye(n,[[-e*.41,0],[e*.405,0]],"#30343b"),Ye(n,[[0,-t*.495],[0,t*.495]],"#30343b");for(let I=-8;I<=8;I++)for(let D of[-1,1])Ye(n,[[e*.417*D,t*I/20],[e*.417*D-D*(I%4?3:7),t*I/20]],"#4b4d52");n.restore()}let _=[],A=new Set,T=s?1:-1;for(let k of r.tris){let[I,D,O]=k,H=b[I],K=b[D],L=b[O],ae=Dm(H,K,L)*T;if(ae<1e-4)continue;let de=((K[1]-H[1])*(L[2]-H[2])-(L[1]-H[1])*(K[2]-H[2]))*T,ye=((K[2]-H[2])*(L[0]-H[0])-(L[2]-H[2])*(K[0]-H[0]))*T,oe=Math.hypot(de,ye,ae),Te=Ft((-.56*de-.54*ye+.57*ae)/oe,0,1),Oe=v[I]||v[D]||v[O],Cn=H[2]+K[2]+L[2];_.push({a:H,b:K,d:L,lum:Te,z:Cn,dim:Oe}),A.add(I),A.add(D),A.add(O)}let w=Ft(x/312,.7,1.65),E=o?.38:.68*w;n.lineJoin="round",_.sort((k,I)=>k.z-I.z);for(let{a:k,b:I,d:D,lum:O,z:H,dim:K}of _){n.beginPath(),n.moveTo(k[0],k[1]),n.lineTo(I[0],I[1]),n.lineTo(D[0],D[1]),n.closePath();let L=Math.round(O*52+Math.pow(O,18)*42);n.fillStyle=K?"rgb(33,36,44)":"rgb("+(26+L)+","+(26+L*.88)+","+(28+L*.69)+")",n.fill(),n.strokeStyle=K?"rgba(163,172,190,.52)":"rgba(255,217,156,"+(.29+O*.35)+")",n.lineWidth=E,n.stroke()}function R(k,I,D){n.beginPath();for(let[O,H]of k)if(!(!b[O]||!b[H]||v[O]||v[H])&&!(O<468&&!A.has(O)&&!A.has(H))){if(O>=468){let K=O<473?[33,133]:[263,362];if(!K.some(L=>A.has(L))||!o&&Math.abs(b[K[0]][0]-b[K[1]][0])<.04*x)continue}n.moveTo(b[O][0],b[O][1]),n.lineTo(b[H][0],b[H][1])}n.lineWidth=o?.7:D*w,n.strokeStyle=I,n.stroke()}if(R(r.oval,"#eed0a9",1.1),R(r.brows,"#ffe0a8",1.25),R(r.eyes,"#fff1d0",1.4),R(r.mouth,"#ffd29b",1.25),i.coarse&&a.follow&&d.length){let k=I=>[p+x*(I[0]-u),m+x*(I[1]-h)];for(let I=1;I<f.length;I++){let D=f[I-1],O=f[I];Math.abs(D[1]-O[1])>.04||Ye(n,[k(D),k(O)],ui,o?1.05:2.4*w)}d.forEach((I,D)=>{let[O,H]=k(I);jt(n,O,H,o?1.5:5*w,"#111927"),jt(n,O,H,o?1:3.3*w,[en,tn,vn][D])})}if(!o)for(let k of A){let[I,D]=b[k];jt(n,I,D,(v[k]?.76:1.01)*w,v[k]?"#8490a2":"#fff2cb")}}function Au(n,e,t,i,r,a=16/9,s=!1){if(!i?.length)return;let o=i.flatMap(g=>g.h),c=o.map(g=>g[0]*a),l=o.map(g=>g[1]),u=Math.min(...c),h=Math.min(...l),d=Math.max(...c),f=Math.max(...l),p=Math.min(e*.88/Math.max(.001,d-u),t*.87/Math.max(.001,f-h)),m=g=>[e*.5+(r?-1:1)*p*(g[0]*a-(u+d)/2),t*.5+p*(g[1]-(h+f)/2)];n.save(),n.beginPath(),n.rect(0,0,e,t),n.clip(),n.lineCap="round",n.lineJoin="round";for(let[g,y]of i.entries()){let x=y.h.map(m),b=Ft(y.s*p*.15,s?1:2,s?4:10),v=g?tn:en,_=y.trail.map(T=>m(T.p));_.slice(1).forEach((T,w)=>{n.globalAlpha=.1+.77*(w+1)/_.length,Ye(n,[_[w],T],v,1.9)}),n.globalAlpha=1,Ye(n,[0,1,2,5,9,13,17,0].map(T=>x[T]),v,b*.5),n.fillStyle=v+"78",n.fill();for(let T of[1,5,9,13,17]){let w=x.slice(T,T+4);Ye(n,w,v,b*1.4),Ye(n,w,"#272e3b",b*.83)}x.forEach(([T,w],E)=>jt(n,T,w,E===0?b*.59:E%4?.21*b:.36*b,E%4?Ie:v))}n.restore()}function Po(n,e,t,i,r,a,s,o){if(o)i.seen?.length&&Au(n,e,t,i.seen,a,s,!0);else if(ko(n,e,t,i.model,r,wu,a,!0,!1),Number.isFinite(i.x)&&Number.isFinite(i.y)){let c=e*.35,l=t*.26,u=1,h=t-l-1;Qt(n,u,h,c,l,2,"#131720"),n.strokeStyle="#97a2b4",n.lineWidth=.7,n.strokeRect(u,h,c,l),jt(n,u+(a?1-i.x:i.x)*c,h+i.y*l,2.5,Is(i.id))}}function Tu(n,e,t,i,r,a,s,o,c,l,u){n.save(),n.beginPath(),n.rect(i-2,r-2,e+4,t+4),n.clip();let h=a.filter(f=>f.t>s-6.25&&f.t<=s+.03);n.lineCap="round",n.lineJoin="round";let d=null;for(let f of h){let p=o(f);if(!Number.isFinite(p)){d=null;continue}let m=i+e*(1-(s-f.t)/6),g=r+t*(1-Ft((p-c)/(l-c),0,1));d&&f.t-d[2]<.31?Ye(n,[d,[m,g]],u,1.8):jt(n,m,g,1.6,u),d=[m,g,f.t]}d&&s-d[2]<.34&&jt(n,d[0],d[1],2.7,u),n.restore()}function Fm(n,e,t,i,r){for(let a=0;a<7;a++)Ye(n,[[e+a*i/6,t],[e+a*i/6,t+r]],"#2d333c");for(let a=0;a<3;a++)Ye(n,[[e,t+a*r*.5],[e+i,t+a*r*.5]],nr)}function Mu(n,e,t,i){let r=i.selected,a=r?.history,s=e*.305,o=Ft(t/176,.8,1.2),c=r?.label??(r?.visible?"View limited":"No live reading");ee(n,W(c),15,18*o,18*o,r?.label?Rs(r.label):Re,620,"left",e*.69),ee(n,r?.label?Ke(a.current.duration)+" s":"—",e-15,18*o,16*o,Ie,600,"right",e*.25,!0);let l=s*.5+4,u=78*o,h=Math.min(34*o,(s-21)/2);n.lineWidth=7*o,n.strokeStyle=nr,n.beginPath(),n.arc(l,u,h,0,Math.PI*2),n.stroke();let d=-Math.PI/2;for(let v of a?.share??[]){let _=d+v.percent*.02*Math.PI;n.strokeStyle=Rs(v.label),n.beginPath(),n.arc(l,u,h,d,_),n.stroke(),d=_}let f=a?.share.find(v=>v.label===r?.label);ee(n,Io(f?.percent),l,u-5*o,14*o,Ie,650,"center",h*1.65),ee(n,W("Time share"),l,u+10*o,10.5*o,Re,450,"center",h*1.7);let p=s+12,m=e-p-15;ee(n,W("Movement strength"),p,43*o,11.5*o,Re,500,"left",m-45),ee(n,"−6 s",e-14,43*o,11*o,Re,500,"right",43,!0),Fm(n,p,56*o,m,52*o);let g=r?.goal?.items?.slice(0,3)??[{key:"smile",label:"Smile"},{key:"lift",label:"Brows"},{key:"open",label:"Opening"}];g.forEach(({key:v,label:_},A)=>{let T=[tn,vn,en][A];Tu(n,m,52*o,p,56*o,r?.recent??[],i.sampleTime??i.t,E=>E.signals?.[v],0,1,T);let w=p+A*m/g.length;jt(n,w+2,122*o,3,T),ee(n,W(_),w+10,122*o,11*o,Ie,500,"left",m/g.length-12)}),ee(n,Ke(a?.tracked)+" s",l,130*o,11.5*o,Ie,550,"center",s-8);let y=a?.recent??[],x=Math.max(0,(i.sampleTime??i.t)-10),b=e-32;Qt(n,16,145*o,b,6*o,2,nr);for(let v of y){if(!v.label||v.end<x)continue;let _=16+b*(Math.max(v.start,x)-x)/Math.max(1,i.t-x),A=16+b*(v.end-x)/Math.max(1,i.t-x);A>_&&Qt(n,_,145*o,A-_,6*o,1,Rs(v.label))}ee(n,W("Tracked")+" "+Ke(a?.tracked)+" s",16,166*o,12*o,Re,500,"left",e/2-18),ee(n,W("Missing")+" "+Ke(a?.missing)+" s",e-16,166*o,12*o,Re,500,"right",e/2-18)}function Eu(n,e,t,i,r){let a=i.selected,s=a?.g,o=Ft(t/176,.8,1.2),c=s?.label||s?.issue||(a?.seen?.length?"Hand in view":s?.wrists?"Wrists in view":"No hand in view");ee(n,W(c),15,18*o,18*o,s?.n?ui:Re,620,"left",e*.72);let l=s?.shapeSince;ee(n,l!=null?Ke((i.sampleTime??i.t)-l)+" s":"—",e-15,18*o,15*o,Ie,600,"right",e*.22,!0);let u=i.size[0]/i.size[1];if(n.save(),n.translate(7,36*o),Au(n,e*.47,126*o,a?.seen,r,u),!a?.seen?.length){for(let f of[1,2,3])n.strokeStyle="#323a48",n.lineWidth=1,n.beginPath(),n.arc(e*.22,60*o,o*15*f,0,Math.PI*2),n.stroke();ee(n,"—",e*.22,60*o,20,Re,500,"center")}n.restore();let h=s?.n===2;[[W("Spread"),s?.opening??s?.hands?.[0]?.opening,"×",tn],[W(h?"Spacing":"Sweep"),h?s?.span:s?.sweep,"×",en],[W("Tip gap"),s?.gapPx," px",vn]].forEach(([f,p,m,g],y)=>{let x=(55+39*y)*o;ee(n,f,e*.505,x,12.5*o,Re,500,"left",e*.25),ee(n,Number.isFinite(p)?Ke(p,y===2?0:1)+m:"—",e-15,x,14.5*o,Ie,600,"right",e*.24-8,!0);let b=e*.495-15;Qt(n,e*.505,x+13*o,b,3,1,nr),p>0&&Qt(n,e*.505,x+13*o,b*Math.min(p/[3,3,20][y],1),3,1,g)})}function Cu(n,e,t,i){let{current:r,count:a}=i.voice,s=Ft(t/176,.8,1.2),o=[["Power","db",r?.db," dBFS",-60,0,en],["Pitch","hz",r?.hz," Hz",70,425,vn],["Pace","rate",r?.rate," "+W("peaks/s"),0,6,tn],["Pauses","gap",a,"",0,1.3,vu]],c=Math.min(76,e*.23),l=e-Math.min(e*.32,99);o.forEach(([u,h,d,f,p,m,g],y)=>{let x=(23+43*y)*s;ee(n,W(u),15,x,13*s,Ie,550,"left",c-19),Ye(n,[[c,x+11*s],[l,x+11*s]],nr),Tu(n,l-c,26*s,c,x-13*s,i.audio,i.t,b=>b[h],p,m,g),ee(n,Number.isFinite(d)?Ke(d,h==="rate"?1:0)+f:"—",e-15,x,13*s,g,630,"right",e-l-19,!0)})}var Do=n=>n?.coarse&&!n.covered&&!n.cropped?(n.dir<0?"←":"→")+n.range.join("–")+"°":ks(n?.yaw);function Ru(n){return[["Turn",n?.yaw],["Nod",n?.pitch],["Tilt",n?.roll]]}function Iu(n,e=!1){if(e)return W("Reference model · rotate to inspect");let t=n?.model;return t?t.coarse?(t.covered||t.cropped?W("View limited"):W(t.contour.length?"Side contour":"Three anchors"))+" · "+W(t.anchorSource==="tracked"?"Previous shape":"Reference shape"):[W("478 face landmarks"),t.scale+" px",t.small?W("Step closer for details"):t.hidden.some(Boolean)?W("Dim points estimated"):null].filter(Boolean).join(" · "):W("No face in view")}function ku(n){let e=n.selected?.goal;if(e)return W(e.name)+" · "+(e.missing?W("Front view needed"):e.hit+"/"+e.items.length+" · "+W(e.items.find(i=>!i.met)?.label||"Match"));let t=n.selected?.history?.share??[];return t.length?t.slice(0,2).map(i=>W(i.label)+" "+Io(i.percent)).join("   ·   "):W("Turn sideways slowly after facing front.")}function Pu(n){return n.ambiguous&&!n.selected?.g?.n?W("Other hands unassigned"):W(n.selected?.g?.advice||"Keep the full gesture in view")}function Du(n){let e=n.voice;return e.on?e.total==null?W("No sound"):W("Pauses")+" "+Ke(e.total,2)+" s · "+Io(e.percent)+(e.ongoing?" · "+Ke(e.ongoing)+" s":""):W("Choose microphone before starting")}function Fu(n){let e=n?.faceDetail;return[["Lip gap",e?.lip],["Near eye",e?.eye],["Nose width",e?.alar],["Left cheek",e?.cheekA],["Right cheek",e?.cheekB],["Ear tilt",e?.ears]]}var Ps=(n,e,t,i,r,a)=>{n.save(),n.translate(e,t),n.beginPath(),n.rect(0,0,i,r),n.clip(),a(),n.restore()},Ds=(n,e,t,i,r)=>Qt(n,e,t,i,r,17,"#191c22");function Bu(n,e,t,i,r,a){let s=n.getContext("2d",{alpha:!1}),o=n.width/1920;s.setTransform(o,0,0,o,0,0),s.fillStyle="#0c0e12",s.fillRect(0,0,1920,1080),ee(s,"Speaker Lens",30,34,26,Ie,650),ee(s,"S P E A K K A I",210,35,13,ui,620),ee(s,W("Speakers")+"   "+t.count,970,34,18,Re,550,"center"),ee(s,Su(t.t,1),1886,35,24,Ie,650,"right",230,!0);let c=1038,l=584,u=28,h=66;if(Ds(s,u,h,c,l),e){let g=e.videoWidth||e.width,y=e.videoHeight||e.height;if(g&&y){s.save(),s.translate(u+c/2,h+l/2),s.scale(a?-1:1,1);let x=Math.min(c/g,l/y);s.drawImage(e,-g*x/2,-y*x/2,g*x,y*x),s.restore()}}let d=t.selected;Ds(s,1082,66,810,584),ee(s,W("Face in 3D")+(d?"    /    "+W("Speaker")+" "+d.id:""),1108,101,22,Ie,640),ee(s,d?.model?W(d.model.reason):W("No face in view"),1866,101,19,ui,550,"right"),Ps(s,1184,122,608,438,()=>ko(s,608,438,d?.model,i,r,a)),Ru(d?.model).forEach(([g,y],x)=>{ee(s,W(g),1119,209+x*105,18,Re),ee(s,x===0?Do(d?.model):ks(y),1118,246+x*105,35,[en,tn,vn][x],640,"left",110,!0)}),Fu(d).forEach(([g,y],x)=>{ee(s,W(g),1863,170+x*61,16,Re,500,"right",132),ee(s,y==null?"—":Ke(y)+(x===5?"°":"%"),1863,195+x*61,20,Ie,620,"right",125,!0)}),ee(s,Iu(d),1488,598,19,Re,550,"center",770),ee(s,W("View")+"  /  "+(r.follow?W("Follow"):ks(r.x)),1488,627,15,Re,550,"center");let f=a?t.shown.slice().reverse():t.shown;f.length||ee(s,W("No face in view"),965,704,18,Re,500,"center");let p=1878/Math.max(1,f.length)-14;for(let[g,y]of f.entries()){let x=28+(p+14)*g;Ds(s,x,665,p,75),y.id===d?.id&&Qt(s,x+2,679,4,48,2,Is(y.id)),Ps(s,x+13,670,70,65,()=>Po(s,70,65,y,i,a,t.size[0]/t.size[1],!1)),ee(s,W("Speaker")+" "+y.id+"    "+Do(y.model),x+94,688,19,Is(y.id),650,"left",p-190),ee(s,W(y.label||y.model.reason)+"   /   "+W(y.g?.label||(y.seen?.length?"Hand in view":y.g?.wrists?"Wrists in view":"No hand in view")),x+94,717,18,Ie,530,"left",p-190),Ps(s,x+p-94,670,81,64,()=>Po(s,81,64,y,i,a,t.size[0]/t.size[1],!0))}[["Expression",Mu,ku(t),d?.goal?W(d.goal.name):d?W("Speaker")+" "+d.id:""],["Gestures",Eu,Pu(t),d?.moves?.length?d.moves.slice(-2).map(g=>W(g.label)+" "+Ke(g.duration)+" s").join("   ·   "):""],["Voice",Cu,Du(t),t.voice.on?W(t.peak>1?"Shared audio":"One voice track"):W("Mic off")]].forEach(([g,y,x,b],v)=>{let _=28+626*v;Ds(s,_,756,612,300),ee(s,W(g),_+23,786,23,Ie,650),ee(s,b,_+589,786,16,Re,550,"right",390),Ps(s,_+4,802,604,214,()=>{s.scale(1.28,1.22),y(s,604/1.28,175,t,a)}),ee(s,x,_+23,1033,17,Ie,530,"left",567)})}var Go=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},S=(n,e,t)=>(Go(n,e,"read from private field"),t?t.call(n):e.get(n)),J=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Ae=(n,e,t,i)=>(Go(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),Bm=(n,e,t,i)=>({set _(r){Ae(n,e,r,t)},get _(){return S(n,e,i)}}),te=(n,e,t)=>(Go(n,e,"access private method"),t),ne=new Uint8Array(8),vt=new DataView(ne.buffer),ve=n=>[(n%256+256)%256],ie=n=>(vt.setUint16(0,n,!1),[ne[0],ne[1]]),Um=n=>(vt.setInt16(0,n,!1),[ne[0],ne[1]]),Ou=n=>(vt.setUint32(0,n,!1),[ne[1],ne[2],ne[3]]),U=n=>(vt.setUint32(0,n,!1),[ne[0],ne[1],ne[2],ne[3]]),Om=n=>(vt.setInt32(0,n,!1),[ne[0],ne[1],ne[2],ne[3]]),En=n=>(vt.setUint32(0,Math.floor(n/2**32),!1),vt.setUint32(4,n,!1),[ne[0],ne[1],ne[2],ne[3],ne[4],ne[5],ne[6],ne[7]]),qo=n=>(vt.setInt16(0,2**8*n,!1),[ne[0],ne[1]]),_t=n=>(vt.setInt32(0,2**16*n,!1),[ne[0],ne[1],ne[2],ne[3]]),Fo=n=>(vt.setInt32(0,2**30*n,!1),[ne[0],ne[1],ne[2],ne[3]]),nt=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},Ls=n=>n&&n[n.length-1],Xo=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},bt=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Nu=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},Lu=Nu(0),zu=n=>[_t(n[0]),_t(n[1]),Fo(n[2]),_t(n[3]),_t(n[4]),Fo(n[5]),_t(n[6]),_t(n[7]),Fo(n[8])],sr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(sr):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,sr(t)])),pi=n=>n>=0&&n<2**32,_e=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),ue=(n,e,t,i,r)=>_e(n,[ve(e),Ou(t),i??[]],r),Nm=n=>{let e=512;return n.fragmented?_e("ftyp",[nt("iso5"),U(e),nt("iso5"),nt("iso6"),nt("mp41")]):_e("ftyp",[nt("isom"),U(e),nt("isom"),n.holdsAvc?nt("avc1"):[],nt("mp41")])},Bo=n=>({type:"mdat",largeSize:n}),Lm=n=>({type:"free",size:n}),Fs=(n,e,t=!1)=>_e("moov",null,[zm(e,n),...n.map(i=>Vm(i,e)),t?xg(n):null]),zm=(n,e)=>{let t=bt(Math.max(0,...e.filter(s=>s.samples.length>0).map(s=>{let o=Xo(s.samples);return o.presentationTimestamp+o.duration})),No),i=Math.max(...e.map(s=>s.id))+1,r=!pi(n)||!pi(t),a=r?En:U;return ue("mvhd",+r,0,[a(n),a(n),U(No),a(t),_t(1),qo(1),Array(10).fill(0),zu(Lu),Array(24).fill(0),U(i)])},Vm=(n,e)=>_e("trak",null,[Hm(n,e),Wm(n,e)]),Hm=(n,e)=>{let t=Xo(n.samples),i=bt(t?t.presentationTimestamp+t.duration:0,No),r=!pi(e)||!pi(i),a=r?En:U,s;return n.info.type==="video"?s=typeof n.info.rotation=="number"?Nu(n.info.rotation):n.info.rotation:s=Lu,ue("tkhd",+r,3,[a(e),a(e),U(n.id),U(0),a(i),Array(8).fill(0),ie(0),ie(0),qo(n.info.type==="audio"?1:0),ie(0),zu(s),_t(n.info.type==="video"?n.info.width:0),_t(n.info.type==="video"?n.info.height:0)])},Wm=(n,e)=>_e("mdia",null,[Gm(n,e),qm(n.info.type==="video"?"vide":"soun"),Xm(n)]),Gm=(n,e)=>{let t=Xo(n.samples),i=bt(t?t.presentationTimestamp+t.duration:0,n.timescale),r=!pi(e)||!pi(i),a=r?En:U;return ue("mdhd",+r,0,[a(e),a(e),U(n.timescale),a(i),ie(21956),ie(0)])},qm=n=>ue("hdlr",0,0,[nt("mhlr"),nt(n),U(0),U(0),U(0),nt("mp4-muxer-hdlr",!0)]),Xm=n=>_e("minf",null,[n.info.type==="video"?Ym():Km(),$m(),jm(n)]),Ym=()=>ue("vmhd",0,1,[ie(0),ie(0),ie(0),ie(0)]),Km=()=>ue("smhd",0,0,[ie(0),ie(0)]),$m=()=>_e("dinf",null,[Zm()]),Zm=()=>ue("dref",0,0,[U(1)],[Jm()]),Jm=()=>ue("url ",0,1),jm=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return _e("stbl",null,[Qm(n),dg(n),fg(n),pg(n),mg(n),gg(n),e?yg(n):null])},Qm=n=>ue("stsd",0,0,[U(1)],[n.info.type==="video"?eg(Cg[n.info.codec],n):lg(Ig[n.info.codec],n)]),eg=(n,e)=>_e(n,[Array(6).fill(0),ie(1),ie(0),ie(0),Array(12).fill(0),ie(e.info.width),ie(e.info.height),U(4718592),U(4718592),U(0),ie(1),Array(32).fill(0),ie(24),Um(65535)],[Rg[e.info.codec](e),e.info.decoderConfig.colorSpace?rg(e):null]),tg={bt709:1,bt470bg:5,smpte170m:6},ng={bt709:1,smpte170m:6,"iec61966-2-1":13},ig={rgb:0,bt709:1,bt470bg:5,smpte170m:6},rg=n=>_e("colr",[nt("nclx"),ie(tg[n.info.decoderConfig.colorSpace.primaries]),ie(ng[n.info.decoderConfig.colorSpace.transfer]),ie(ig[n.info.decoderConfig.colorSpace.matrix]),ve((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),sg=n=>n.info.decoderConfig&&_e("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),ag=n=>n.info.decoderConfig&&_e("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),og=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return ue("vpcC",1,0,[ve(i),ve(r),ve(o),ve(2),ve(2),ve(2),ie(0)])},cg=()=>{let t=(1<<7)+1;return _e("av1C",[t,0,0,0])},lg=(n,e)=>_e(n,[Array(6).fill(0),ie(1),ie(0),ie(0),U(0),ie(e.info.numberOfChannels),ie(16),ie(0),ie(0),_t(e.info.sampleRate)],[kg[e.info.codec](e)]),ug=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return ue("esds",0,0,[U(58753152),ve(32+e.byteLength),ie(1),ve(0),U(75530368),ve(18+e.byteLength),ve(64),ve(21),Ou(0),U(130071),U(130071),U(92307584),ve(e.byteLength),...e,U(109084800),ve(1),ve(2)])},hg=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return _e("dOps",[ve(0),ve(n.info.numberOfChannels),ie(e),U(n.info.sampleRate),qo(t),ve(0)])},dg=n=>ue("stts",0,0,[U(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[U(e.sampleCount),U(e.sampleDelta)])]),fg=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return ue("stss",0,0,[U(e.length),e.map(([t])=>U(t+1))])},pg=n=>ue("stsc",0,0,[U(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[U(e.firstChunk),U(e.samplesPerChunk),U(1)])]),mg=n=>ue("stsz",0,0,[U(0),U(n.samples.length),n.samples.map(e=>U(e.size))]),gg=n=>n.finalizedChunks.length>0&&Ls(n.finalizedChunks).offset>=2**32?ue("co64",0,0,[U(n.finalizedChunks.length),n.finalizedChunks.map(e=>En(e.offset))]):ue("stco",0,0,[U(n.finalizedChunks.length),n.finalizedChunks.map(e=>U(e.offset))]),yg=n=>ue("ctts",0,0,[U(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[U(e.sampleCount),U(e.sampleCompositionTimeOffset)])]),xg=n=>_e("mvex",null,n.map(_g)),_g=n=>ue("trex",0,0,[U(n.id),U(1),U(0),U(0),U(0)]),Uu=(n,e)=>_e("moof",null,[bg(n),...e.map(vg)]),bg=n=>ue("mfhd",0,0,[U(n)]),Vu=n=>{let e=0,t=0,i=0,r=0,a=n.type==="delta";return t|=+a,a?e|=1:e|=2,e<<24|t<<16|i<<8|r},vg=n=>_e("traf",null,[Sg(n),wg(n),Ag(n)]),Sg=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Vu(t)};return ue("tfhd",0,e,[U(n.id),U(i.duration),U(i.size),U(i.flags)])},wg=n=>ue("tfdt",1,0,[En(bt(n.currentChunk.startTimestamp,n.timescale))]),Ag=n=>{let e=n.currentChunk.samples.map(m=>m.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(m=>m.size),i=n.currentChunk.samples.map(Vu),r=n.currentChunk.samples.map(m=>bt(m.presentationTimestamp-m.decodeTimestamp,n.timescale)),a=new Set(e),s=new Set(t),o=new Set(i),c=new Set(r),l=o.size===2&&i[0]!==i[1],u=a.size>1,h=s.size>1,d=!l&&o.size>1,f=c.size>1||[...c].some(m=>m!==0),p=0;return p|=1,p|=4*+l,p|=256*+u,p|=512*+h,p|=1024*+d,p|=2048*+f,ue("trun",1,p,[U(n.currentChunk.samples.length),U(n.currentChunk.offset-n.currentChunk.moofOffset||0),l?U(i[0]):[],n.currentChunk.samples.map((m,g)=>[u?U(e[g]):[],h?U(t[g]):[],d?U(i[g]):[],f?Om(r[g]):[]])])},Tg=n=>_e("mfra",null,[...n.map(Mg),Eg()]),Mg=(n,e)=>ue("tfra",1,0,[U(n.id),U(63),U(n.finalizedChunks.length),n.finalizedChunks.map(i=>[En(bt(i.startTimestamp,n.timescale)),En(i.moofOffset),U(e+1),U(1),U(1)])]),Eg=()=>ue("mfro",0,0,[U(0)]),Cg={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},Rg={avc:sg,hevc:ag,vp9:og,av1:cg},Ig={aac:"mp4a",opus:"Opus"},kg={aac:ug,opus:hg},oT=Symbol("isTarget"),qs=class{},Yo=class extends qs{constructor(){super(...arguments),this.buffer=null}},Hu=class extends qs{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Pg=class extends qs{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Sn,hi,Wu=class{constructor(){this.pos=0,J(this,Sn,new Uint8Array(8)),J(this,hi,new DataView(S(this,Sn).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){S(this,hi).setUint32(0,n,!1),this.write(S(this,Sn).subarray(0,4))}writeU64(n){S(this,hi).setUint32(0,Math.floor(n/2**32),!1),S(this,hi).setUint32(4,n,!1),this.write(S(this,Sn).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)S(this,hi).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(S(this,Sn));n.length%8!==0&&this.write(S(this,Sn).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let r of n.children)r&&this.writeBox(r);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};Sn=new WeakMap;hi=new WeakMap;var Bs,Mn,ur,ir,Us,Uo,Dg=class extends Wu{constructor(n){super(),J(this,Us),J(this,Bs,void 0),J(this,Mn,new ArrayBuffer(2**16)),J(this,ur,new Uint8Array(S(this,Mn))),J(this,ir,0),Ae(this,Bs,n)}write(n){te(this,Us,Uo).call(this,this.pos+n.byteLength),S(this,ur).set(n,this.pos),this.pos+=n.byteLength,Ae(this,ir,Math.max(S(this,ir),this.pos))}finalize(){te(this,Us,Uo).call(this,this.pos),S(this,Bs).buffer=S(this,Mn).slice(0,Math.max(S(this,ir),this.pos))}};Bs=new WeakMap;Mn=new WeakMap;ur=new WeakMap;ir=new WeakMap;Us=new WeakSet;Uo=function(n){let e=S(this,Mn).byteLength;for(;e<n;)e*=2;if(e===S(this,Mn).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(S(this,ur),0),Ae(this,Mn,t),Ae(this,ur,i)};var Fg=2**24,Bg=2,ar,wn,rr,Ut,Ze,zs,Oo,Ko,Gu,$o,qu,or,Vs,Zo=class extends Wu{constructor(n){super(),J(this,zs),J(this,Ko),J(this,$o),J(this,or),J(this,ar,void 0),J(this,wn,[]),J(this,rr,void 0),J(this,Ut,void 0),J(this,Ze,[]),Ae(this,ar,n),Ae(this,rr,n.options?.chunked??!1),Ae(this,Ut,n.options?.chunkSize??Fg)}write(n){S(this,wn).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(S(this,wn).length===0)return;let n=[],e=[...S(this,wn)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of S(this,wn))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);S(this,rr)?(te(this,zs,Oo).call(this,t.data,t.start),te(this,or,Vs).call(this)):S(this,ar).options.onData?.(t.data,t.start)}S(this,wn).length=0}finalize(){S(this,rr)&&te(this,or,Vs).call(this,!0)}};ar=new WeakMap;wn=new WeakMap;rr=new WeakMap;Ut=new WeakMap;Ze=new WeakMap;zs=new WeakSet;Oo=function(n,e){let t=S(this,Ze).findIndex(o=>o.start<=e&&e<o.start+S(this,Ut));t===-1&&(t=te(this,$o,qu).call(this,e));let i=S(this,Ze)[t],r=e-i.start,a=n.subarray(0,Math.min(S(this,Ut)-r,n.byteLength));i.data.set(a,r);let s={start:r,end:r+a.byteLength};if(te(this,Ko,Gu).call(this,i,s),i.written[0].start===0&&i.written[0].end===S(this,Ut)&&(i.shouldFlush=!0),S(this,Ze).length>Bg){for(let o=0;o<S(this,Ze).length-1;o++)S(this,Ze)[o].shouldFlush=!0;te(this,or,Vs).call(this)}a.byteLength<n.byteLength&&te(this,zs,Oo).call(this,n.subarray(a.byteLength),e+a.byteLength)};Ko=new WeakSet;Gu=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let a=Math.floor(t+(i-t+1)/2);n.written[a].start<=e.start?(t=a+1,r=a):i=a-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};$o=new WeakSet;qu=function(n){let t={start:Math.floor(n/S(this,Ut))*S(this,Ut),data:new Uint8Array(S(this,Ut)),written:[],shouldFlush:!1};return S(this,Ze).push(t),S(this,Ze).sort((i,r)=>i.start-r.start),S(this,Ze).indexOf(t)};or=new WeakSet;Vs=function(n=!1){for(let e=0;e<S(this,Ze).length;e++){let t=S(this,Ze)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)S(this,ar).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);S(this,Ze).splice(e--,1)}}};var Ug=class extends Zo{constructor(n){super(new Hu({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},No=1e3,Og=["avc","hevc","vp9","av1"],Ng=["aac","opus"],Lg=2082844800,zg=["strict","offset","cross-track-offset"],z,G,Hs,$e,ke,we,di,fi,Jo,An,Tn,cr,Lo,Xu,zo,Yu,jo,Ku,Vo,$u,Qo,Zu,Os,Ho,xt,Bt,ec,Ju,lr,Ws,Gs,tc,mi,hr,Ns,Wo,ju=class{constructor(n){if(J(this,Lo),J(this,zo),J(this,jo),J(this,Vo),J(this,Qo),J(this,Os),J(this,xt),J(this,ec),J(this,lr),J(this,Gs),J(this,mi),J(this,Ns),J(this,z,void 0),J(this,G,void 0),J(this,Hs,void 0),J(this,$e,void 0),J(this,ke,null),J(this,we,null),J(this,di,Math.floor(Date.now()/1e3)+Lg),J(this,fi,[]),J(this,Jo,1),J(this,An,[]),J(this,Tn,[]),J(this,cr,!1),te(this,Lo,Xu).call(this,n),n.video=sr(n.video),n.audio=sr(n.audio),n.fastStart=sr(n.fastStart),this.target=n.target,Ae(this,z,{firstTimestampBehavior:"strict",...n}),n.target instanceof Yo)Ae(this,G,new Dg(n.target));else if(n.target instanceof Hu)Ae(this,G,new Zo(n.target));else if(n.target instanceof Pg)Ae(this,G,new Ug(n.target));else throw new Error(`Invalid target: ${n.target}`);te(this,Vo,$u).call(this),te(this,zo,Yu).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(n.byteLength);n.copyTo(r),this.addVideoChunkRaw(r,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,r,a){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(a!==void 0&&!Number.isFinite(a))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(te(this,Ns,Wo).call(this),!S(this,z).video)throw new Error("No video track declared.");if(typeof S(this,z).fastStart=="object"&&S(this,ke).samples.length===S(this,z).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${S(this,z).fastStart.expectedVideoChunks}).`);let s=te(this,Os,Ho).call(this,S(this,ke),n,e,t,i,r,a);if(S(this,z).fastStart==="fragmented"&&S(this,we)){for(;S(this,Tn).length>0&&S(this,Tn)[0].decodeTimestamp<=s.decodeTimestamp;){let o=S(this,Tn).shift();te(this,xt,Bt).call(this,S(this,we),o)}s.decodeTimestamp<=S(this,we).lastDecodeTimestamp?te(this,xt,Bt).call(this,S(this,ke),s):S(this,An).push(s)}else te(this,xt,Bt).call(this,S(this,ke),s)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,r){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(te(this,Ns,Wo).call(this),!S(this,z).audio)throw new Error("No audio track declared.");if(typeof S(this,z).fastStart=="object"&&S(this,we).samples.length===S(this,z).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${S(this,z).fastStart.expectedAudioChunks}).`);let a=te(this,Os,Ho).call(this,S(this,we),n,e,t,i,r);if(S(this,z).fastStart==="fragmented"&&S(this,ke)){for(;S(this,An).length>0&&S(this,An)[0].decodeTimestamp<=a.decodeTimestamp;){let s=S(this,An).shift();te(this,xt,Bt).call(this,S(this,ke),s)}a.decodeTimestamp<=S(this,ke).lastDecodeTimestamp?te(this,xt,Bt).call(this,S(this,we),a):S(this,Tn).push(a)}else te(this,xt,Bt).call(this,S(this,we),a)}finalize(){if(S(this,cr))throw new Error("Cannot finalize a muxer more than once.");if(S(this,z).fastStart==="fragmented"){for(let e of S(this,An))te(this,xt,Bt).call(this,S(this,ke),e);for(let e of S(this,Tn))te(this,xt,Bt).call(this,S(this,we),e);te(this,Gs,tc).call(this,!1)}else S(this,ke)&&te(this,lr,Ws).call(this,S(this,ke)),S(this,we)&&te(this,lr,Ws).call(this,S(this,we));let n=[S(this,ke),S(this,we)].filter(Boolean);if(S(this,z).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=Fs(n,S(this,di)),a=S(this,G).measureBox(r);e=S(this,G).measureBox(S(this,$e));let s=S(this,G).pos+a+e;for(let o of S(this,fi)){o.offset=s;for(let{data:c}of o.samples)s+=c.byteLength,e+=c.byteLength}if(s<2**32)break;e>=2**32&&(S(this,$e).largeSize=!0)}let t=Fs(n,S(this,di));S(this,G).writeBox(t),S(this,$e).size=e,S(this,G).writeBox(S(this,$e));for(let i of S(this,fi))for(let r of i.samples)S(this,G).write(r.data),r.data=null}else if(S(this,z).fastStart==="fragmented"){let e=S(this,G).pos,t=Tg(n);S(this,G).writeBox(t);let i=S(this,G).pos-e;S(this,G).seek(S(this,G).pos-4),S(this,G).writeU32(i)}else{let e=S(this,G).offsets.get(S(this,$e)),t=S(this,G).pos-e;S(this,$e).size=t,S(this,$e).largeSize=t>=2**32,S(this,G).patchBox(S(this,$e));let i=Fs(n,S(this,di));if(typeof S(this,z).fastStart=="object"){S(this,G).seek(S(this,Hs)),S(this,G).writeBox(i);let r=e-S(this,G).pos;S(this,G).writeBox(Lm(r))}else S(this,G).writeBox(i)}te(this,mi,hr).call(this),S(this,G).finalize(),Ae(this,cr,!0)}};z=new WeakMap;G=new WeakMap;Hs=new WeakMap;$e=new WeakMap;ke=new WeakMap;we=new WeakMap;di=new WeakMap;fi=new WeakMap;Jo=new WeakMap;An=new WeakMap;Tn=new WeakMap;cr=new WeakMap;Lo=new WeakSet;Xu=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof qs))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Og.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!Ng.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!zg.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};zo=new WeakSet;Yu=function(){if(S(this,G).writeBox(Nm({holdsAvc:S(this,z).video?.codec==="avc",fragmented:S(this,z).fastStart==="fragmented"})),Ae(this,Hs,S(this,G).pos),S(this,z).fastStart==="in-memory")Ae(this,$e,Bo(!1));else if(S(this,z).fastStart!=="fragmented"){if(typeof S(this,z).fastStart=="object"){let n=te(this,jo,Ku).call(this);S(this,G).seek(S(this,G).pos+n)}Ae(this,$e,Bo(!0)),S(this,G).writeBox(S(this,$e))}te(this,mi,hr).call(this)};jo=new WeakSet;Ku=function(){if(typeof S(this,z).fastStart!="object")return;let n=0,e=[S(this,z).fastStart.expectedVideoChunks,S(this,z).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Vo=new WeakSet;$u=function(){if(S(this,z).video&&Ae(this,ke,{id:1,info:{type:"video",codec:S(this,z).video.codec,width:S(this,z).video.width,height:S(this,z).video.height,rotation:S(this,z).video.rotation??0,decoderConfig:null},timescale:S(this,z).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),S(this,z).audio&&(Ae(this,we,{id:S(this,z).video?2:1,info:{type:"audio",codec:S(this,z).audio.codec,numberOfChannels:S(this,z).audio.numberOfChannels,sampleRate:S(this,z).audio.sampleRate,decoderConfig:null},timescale:S(this,z).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),S(this,z).audio.codec==="aac")){let n=te(this,Qo,Zu).call(this,2,S(this,z).audio.sampleRate,S(this,z).audio.numberOfChannels);S(this,we).info.decoderConfig={codec:S(this,z).audio.codec,description:n,numberOfChannels:S(this,z).audio.numberOfChannels,sampleRate:S(this,z).audio.sampleRate}}};Qo=new WeakSet;Zu=function(n,e,t){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),a=t,s="";s+=n.toString(2).padStart(5,"0"),s+=r.toString(2).padStart(4,"0"),r===15&&(s+=e.toString(2).padStart(24,"0")),s+=a.toString(2).padStart(4,"0");let o=Math.ceil(s.length/8)*8;s=s.padEnd(o,"0");let c=new Uint8Array(s.length/8);for(let l=0;l<s.length;l+=8)c[l/8]=parseInt(s.slice(l,l+8),2);return c};Os=new WeakSet;Ho=function(n,e,t,i,r,a,s){let o=i/1e6,c=(i-(s??0))/1e6,l=r/1e6,u=te(this,ec,Ju).call(this,o,c,n);return o=u.presentationTimestamp,c=u.decodeTimestamp,a?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=a.decoderConfig:Object.assign(n.info.decoderConfig,a.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:l,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:bt(l,n.timescale)}};xt=new WeakSet;Bt=function(n,e){S(this,z).fastStart!=="fragmented"&&n.samples.push(e);let t=bt(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let r=bt(e.decodeTimestamp,n.timescale,!1),a=Math.round(r-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=a,n.lastSample.timescaleUnitsToNextSample=a,S(this,z).fastStart!=="fragmented"){let s=Ls(n.timeToSampleTable);s.sampleCount===1?(s.sampleDelta=a,s.sampleCount++):s.sampleDelta===a?s.sampleCount++:(s.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:a}));let o=Ls(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,S(this,z).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:bt(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let r=e.presentationTimestamp-n.currentChunk.startTimestamp;if(S(this,z).fastStart==="fragmented"){let a=S(this,ke)??S(this,we),s=S(this,z).minFragmentDuration??1;n===a&&e.type==="key"&&r>=s&&(i=!0,te(this,Gs,tc).call(this))}else i=r>=.5}i&&(n.currentChunk&&te(this,lr,Ws).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};ec=new WeakSet;Ju=function(n,e,t){let i=S(this,z).firstTimestampBehavior==="strict",r=t.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(S(this,z).firstTimestampBehavior==="offset"||S(this,z).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let s;S(this,z).firstTimestampBehavior==="offset"?s=t.firstDecodeTimestamp:s=Math.min(S(this,ke)?.firstDecodeTimestamp??1/0,S(this,we)?.firstDecodeTimestamp??1/0),e-=s,n-=s}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};lr=new WeakSet;Ws=function(n){if(S(this,z).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),S(this,fi).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Ls(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),S(this,z).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=S(this,G).pos;for(let e of n.currentChunk.samples)S(this,G).write(e.data),e.data=null;te(this,mi,hr).call(this)}};Gs=new WeakSet;tc=function(n=!0){if(S(this,z).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[S(this,ke),S(this,we)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=Bm(this,Jo)._++;if(t===1){let o=Fs(e,S(this,di),!0);S(this,G).writeBox(o)}let i=S(this,G).pos,r=Uu(t,e);S(this,G).writeBox(r);{let o=Bo(!1),c=0;for(let u of e)for(let h of u.currentChunk.samples)c+=h.size;let l=S(this,G).measureBox(o)+c;l>=2**32&&(o.largeSize=!0,l=S(this,G).measureBox(o)+c),o.size=l,S(this,G).writeBox(o)}for(let o of e){o.currentChunk.offset=S(this,G).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)S(this,G).write(c.data),c.data=null}let a=S(this,G).pos;S(this,G).seek(S(this,G).offsets.get(r));let s=Uu(t,e);S(this,G).writeBox(s),S(this,G).seek(a);for(let o of e)o.finalizedChunks.push(o.currentChunk),S(this,fi).push(o.currentChunk),o.currentChunk=null;n&&te(this,mi,hr).call(this)};mi=new WeakSet;hr=function(){S(this,G)instanceof Zo&&S(this,G).flush()};Ns=new WeakSet;Wo=function(){if(S(this,cr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};async function Qu(n,e){if(!self.VideoEncoder||!self.VideoFrame||e&&(!self.AudioEncoder||!self.AudioData))return null;let t=n*9/16;try{let i=e?{codec:"mp4a.40.2",sampleRate:e,numberOfChannels:1,bitrate:128e3}:null;if(i&&!(await AudioEncoder.isConfigSupported(i)).supported)return null;for(let r of n===3840?["640033","4d0033","420033"]:["64002a","4d002a","42002a"]){let a={codec:"avc1."+r,width:n,height:t,framerate:25,bitrate:n===3840?21e6:74e5,latencyMode:"realtime",avc:{format:"avc"}};if((await VideoEncoder.isConfigSupported(a)).supported)return{video:a,audio:i}}}catch{}return null}function eh(n,e,t,i,r){let a=n.width,s=n.height,{video:o,audio:c}=e,l=new Yo,u=new ju({target:l,video:{codec:"avc",width:a,height:s},...c?{audio:{codec:"aac",numberOfChannels:1,sampleRate:c.sampleRate}}:{},firstTimestampBehavior:"offset",fastStart:"in-memory"}),h=!1,d=!1,f=0,p=-1,m=-2,g=0,y=0,x=()=>{d||(d=!0,h||queueMicrotask(r))},b=I=>(D,O)=>{if(!d)try{I?u.addVideoChunk(D,O):u.addAudioChunk(D,O),y+=D.byteLength,y>=340*1024*1024&&!h&&queueMicrotask(i)}catch{x()}},v=new VideoEncoder({output:b(!0),error:x}),_=c?new AudioEncoder({output:b(!1),error:x}):null;try{v.configure(o),_&&_.configure(c)}catch(I){throw v.state!=="closed"&&v.close(),_&&_.state!=="closed"&&_.close(),I}let A=I=>Math.max(0,Math.round(I*1e6)),T=I=>!h&&!d&&v.encodeQueueSize<3&&(p===-1||A(I)-p>=31e3);function w(I,D=!1){if(!T(I)&&!D||h||d||A(I)<=p)return;let O;try{let H=I-m>=1.98;O=new VideoFrame(n,{timestamp:A(I),duration:4e4}),v.encode(O,{keyFrame:H}),H&&(m=I),f++,p=O.timestamp}catch{x()}finally{O?.close()}}function E(I){if(h||d||!_||!I?.length)return;let D;try{D=new AudioData({format:"f32",sampleRate:c.sampleRate,numberOfFrames:I.length,numberOfChannels:1,timestamp:A(g/c.sampleRate),data:I}),_.encode(D),g+=I.length}catch{x()}finally{D?.close()}}async function R(){if(h)return;h=!0;let I=null;try{if(await Promise.all([v.flush(),_?.flush()]),d||!f||_&&!g)throw Error();u.finalize(),I=new Blob([l.buffer],{type:"video/mp4"})}catch{d=!0}finally{v.state!=="closed"&&v.close(),_&&_.state!=="closed"&&_.close(),t({blob:I,error:d,audio:!!_,ext:"mp4",w:a,h:s,frames:f,pcm:g})}}return{wants:T,frame:w,pcm:E,stop:R,waitSound:async()=>{for(;!d&&_?.encodeQueueSize>30;)await new Promise(I=>setTimeout(I,2))}}}var Vg=()=>new Promise(n=>setTimeout(n,2)),th=n=>postMessage({type:"progress",percent:Math.round(n)}),nh=n=>n?.map(e=>new Z(...e))??[];function Hg(n){if(!n)return null;let{xyz:e,view:t,measured:i,contour:r,...a}=n,s=Array.from({length:e.length/3},(o,c)=>new Z().fromArray(e,c*3));return{...a,view:new Ne().fromArray(t),points:s,measured:nh(i),contour:nh(r)}}function Wg(n){let{frames:e,sound:t}=n,i=-1,r=-1,a=-1,s,o=0,c=0,l=new Map;return u=>{for(;a+1<t.samples.length&&t.samples[a+1].t<=u+5e-4;)a++;for(;c<t.pauses.length&&t.pauses[c].end<=u;)o+=t.pauses[c++].duration;for(;i+1<e.length&&e[i+1].t<=u+.004;){i++;let b=e[i];for(let v of b.people){let _=l.get(v.id)??[];for(_.push(v.row);_[0]?.t<u-6.2;)_.shift();l.set(v.id,_)}}let h=e[Math.max(0,i)],d=i<0&&h.t>.08||u-h.t>.39;(i!==r||!s)&&(s=h.people.map(b=>({...b,visible:!0,model:Hg(b.model),recent:l.get(b.id)??[]})),r=i);let f=d?[]:s,p=f.find(b=>b.id===h.selected)??f[0],m=Number.isFinite(o)?o:null,g=t.samples.slice(Math.max(0,a-157),a+1),y=g.at(-1),x={on:t.on,total:t.on&&a>=0?m:null,count:t.on?c:null,percent:u>0?100*m/u:null,current:y&&u-y.t<.16?y:null};return{t:u,origin:h.origin,size:h.size,sampleTime:u,mirror:h.mirror,zh:h.zh,angle:h.angle,peak:h.peak,ambiguous:!d&&h.ambiguous,count:f.length,selected:p,shown:f,voice:x,audio:g,practice:h.practice}}}async function Gg(n){if(!n.file||!n.frames.length||n.duration<=.07)throw Error("input");let e=new Yi({formats:[Pa,Da,Ba,Fa],source:new ki(n.file)});try{let t=await e.getPrimaryVideoTrack();if(!t||!await t.canDecode())throw Error("video");let i=await e.getPrimaryAudioTrack();if(i&&!await i.canDecode())throw Error("audio");let r=i?await i.getSampleRate():0,a=await Qu(n.width,r);if(!a)throw Error("codec");let s=Math.max(0,await e.getFirstTimestamp()+n.offset),o=await t.getFirstTimestamp(),c=n.duration,l=25,u=Math.max(1,Math.ceil(c*l-.01)),h=new OffscreenCanvas(n.width,n.width*9/16);h.getContext("2d",{willReadFrequently:!0,alpha:!1});let d=null,f,p=new Promise(A=>f=A),m=eh(h,a,f,()=>d="size",()=>d="codec");if(i){let A=new Wi(i),T=0,w=Math.round(r*c);for await(let E of A.samples(Math.max(0,s-.1),s+c+.002))try{if(d)throw Error(d);await m.waitSound();let R=E,k=Math.round((E.timestamp-s)*r);if(k>=w)break;if(k+R.numberOfFrames<=T)continue;k>T&&(m.pcm(new Float32Array(Math.min(w,k)-T)),T=k);let I=Math.max(0,T-k),D=Math.min(R.numberOfFrames-I,w-T);if(D<=0)continue;let O=new Float32Array(D);for(let H=0;H<R.numberOfChannels;H++){let K=new Float32Array(R.numberOfFrames);R.copyTo(K,{planeIndex:H,format:"f32-planar"});for(let L=0;L<D;L++)O[L]+=K[I+L]/R.numberOfChannels}m.pcm(O),T+=D}finally{E.close()}if(T<Math.min(w*.6,w-r*.12))throw Error("audio");T<w&&m.pcm(new Float32Array(w-T))}th(4);let g=Wg(n),y=new Hi(t,{poolSize:2});function*x(){for(let A=0;A<u;A++)yield Math.max(o+1e-6,s+A/l+1e-6)}let b=0,v;for await(let A of y.canvasesAtTimestamps(x())){if(d)throw Error(d);if(A&&(v=A.canvas),!v)throw Error("frame");let T=b/l;for(;!m.wants(T)&&!d;)await Vg();if(d)throw Error(d);let w=g(T);yu(w.zh),Bu(h,v,w,n.top,w.angle,w.mirror),m.frame(T),(++b%5===0||b===u)&&th(4+92*b/u)}if(b!==u)throw Error("count");await m.stop();let _=await p;if(_.error||!_.blob||_.frames!==u)throw Error("codec");postMessage({type:"done",movie:{..._,elapsed:c}})}finally{e.dispose()}}self.onmessage=({data:n})=>Gg(n).catch(e=>{let t=["input","audio","video","codec","size","frame","count"].includes(e.message)?e.message:"encode";postMessage({type:"failed",reason:t})});})();
