var qo=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var ci=qo(function(Oa){Oa.byteLength=Ba;Oa.toByteArray=Ta;Oa.fromByteArray=$a;var Ee=[],we=[],La=typeof Uint8Array<"u"?Uint8Array:Array,Hn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(Ke=0,zn=Hn.length;Ke<zn;++Ke)Ee[Ke]=Hn[Ke],we[Hn.charCodeAt(Ke)]=Ke;var Ke,zn;we[45]=62;we[95]=63;function li(e){var t=e.length;if(t%4>0)throw Error("Invalid string. Length must be a multiple of 4");var n=e.indexOf("=");if(n===-1)n=t;var o=n===t?0:4-n%4;return[n,o]}function Ba(e){var t=li(e),n=t[0],o=t[1];return(n+o)*3/4-o}function Ia(e,t,n){return(t+n)*3/4-n}function Ta(e){var t,n=li(e),o=n[0],i=n[1],r=new La(Ia(e,o,i)),a=0,s=i>0?o-4:o,c;for(c=0;c<s;c+=4)t=we[e.charCodeAt(c)]<<18|we[e.charCodeAt(c+1)]<<12|we[e.charCodeAt(c+2)]<<6|we[e.charCodeAt(c+3)],r[a++]=t>>16&255,r[a++]=t>>8&255,r[a++]=t&255;if(i===2)t=we[e.charCodeAt(c)]<<2|we[e.charCodeAt(c+1)]>>4,r[a++]=t&255;if(i===1)t=we[e.charCodeAt(c)]<<10|we[e.charCodeAt(c+1)]<<4|we[e.charCodeAt(c+2)]>>2,r[a++]=t>>8&255,r[a++]=t&255;return r}function Ca(e){return Ee[e>>18&63]+Ee[e>>12&63]+Ee[e>>6&63]+Ee[e&63]}function Da(e,t,n){var o,i=[];for(var r=t;r<n;r+=3)o=(e[r]<<16&16711680)+(e[r+1]<<8&65280)+(e[r+2]&255),i.push(Ca(o));return i.join("")}function $a(e){var t,n=e.length,o=n%3,i=[],r=16383;for(var a=0,s=n-o;a<s;a+=r)i.push(Da(e,a,a+r>s?s:a+r));if(o===1)t=e[n-1],i.push(Ee[t>>2]+Ee[t<<4&63]+"==");else if(o===2)t=(e[n-2]<<8)+e[n-1],i.push(Ee[t>>10]+Ee[t>>4&63]+Ee[t<<2&63]+"=");return i.join("")}});var di=qo(function(Ua){/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */Ua.read=function(e,t,n,o,i){var r,a,s=i*8-o-1,c=(1<<s)-1,l=c>>1,d=-7,p=n?i-1:0,h=n?-1:1,m=e[t+p];p+=h,r=m&(1<<-d)-1,m>>=-d,d+=s;for(;d>0;r=r*256+e[t+p],p+=h,d-=8);a=r&(1<<-d)-1,r>>=-d,d+=o;for(;d>0;a=a*256+e[t+p],p+=h,d-=8);if(r===0)r=1-l;else if(r===c)return a?NaN:(m?-1:1)*(1/0);else a=a+Math.pow(2,o),r=r-l;return(m?-1:1)*a*Math.pow(2,r-o)};Ua.write=function(e,t,n,o,i,r){var a,s,c,l=r*8-i-1,d=(1<<l)-1,p=d>>1,h=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,m=o?0:r-1,u=o?1:-1,f=t<0||t===0&&1/t<0?1:0;if(t=Math.abs(t),isNaN(t)||t===1/0)s=isNaN(t)?1:0,a=d;else{if(a=Math.floor(Math.log(t)/Math.LN2),t*(c=Math.pow(2,-a))<1)a--,c*=2;if(a+p>=1)t+=h/c;else t+=h*Math.pow(2,1-p);if(t*c>=2)a++,c/=2;if(a+p>=d)s=0,a=d;else if(a+p>=1)s=(t*c-1)*Math.pow(2,i),a=a+p;else s=t*Math.pow(2,p-1)*Math.pow(2,i),a=0}for(;i>=8;e[n+m]=s&255,m+=u,s/=256,i-=8);a=a<<i|s,l+=i;for(;l>0;e[n+m]=a&255,m+=u,a/=256,l-=8);e[n+m-u]|=f*128}});var ka=(e)=>e/4294967296|0,Fa=(e)=>e>>>0;function Yo(e,t,n,o){let i=ka(n),r=Fa(n);e.setUint32(t,o?r:i,o),e.setUint32(t+4,o?i:r,o)}function Vo(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in e&&e.BYTES_PER_ELEMENT===1}var Rn=(e)=>e?`"${e}" `:"";function Pa(e,t=""){if(typeof e!=="number")throw TypeError(Rn(t)+"expected number, got "+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(Rn(t)+"expected integer >= 0, got "+e);return e}function Qt(e,t,n=""){if(Vo(e)&&(t===void 0||e.length===t))return e;if(t!==void 0)Pa(t,"length");let o=Vo(e),i=t!==void 0?` of length ${t}`:"",r=o?`length=${e.length}`:`type=${typeof e}`,a=Rn(n)+"expected Uint8Array"+i+", got "+r;if(!o)throw TypeError(a);throw RangeError(a)}var Ma=(e,t)=>{if(e===null||typeof e!=="object"||Array.isArray(e))throw TypeError((t==="object"?"":`"${t}" `)+"expected object, got type="+typeof e)},Jo=(e,t)=>{Ma(e,t);let n=Object.getPrototypeOf(e);if(n!==Object.prototype&&n!==null)throw TypeError(`"${t}" expected plain object`);if(Object.hasOwn(e,"__proto__"))throw TypeError(`"${t}.__proto__" is not allowed`)};function jn(e,t=!0){if(e.destroyed)throw Error("hash was destroyed");if(t&&e.finished)throw Error("digest() was already called")}function Xo(e,t){Qt(e,void 0,"output");let n=t.outputLen;if(!(e.length>=n))throw RangeError('"output" expected length >= '+n)}function Nn(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function en(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function Pe(e,t){return e<<32-t|e>>>t}var va=(()=>typeof Uint8Array.from([]).toHex==="function"&&typeof Uint8Array.fromHex==="function")(),Ea=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,"0"));function Zo(e){if(Qt(e),va)return e.toHex();let t="";for(let n=0;n<e.length;n++)t+=Ea[e[n]];return t}function Aa(e,t,n="opts"){if(Jo(e,"defaults"),t!==void 0)Jo(t,n);return Object.assign(Object.create(null),e,t)}function Qo(e,t={}){if(typeof e!=="function")throw TypeError('"hashCons" expected function, got type='+typeof e);t=Aa({},t,"info");let n=(i,r)=>e(r).update(i).digest(),o=e(void 0);return n.outputLen=o.outputLen,n.blockLen=o.blockLen,n.canXOF=o.canXOF,n.create=(i)=>e(i),Object.assign(n,t),Object.freeze(n)}var ei=(e)=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,e])});function ti(e,t,n){return e&t^~e&n}function ni(e,t,n){return e&t^e&n^t&n}class Un{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,o){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=o,this.buffer=new Uint8Array(e),this.view=en(this.buffer)}update(e){jn(this),Qt(e);let{view:t,buffer:n,blockLen:o}=this,i=e.length,r=!1;for(let a=0;a<i;){let s=Math.min(o-this.pos,i-a);if(s===o){let c=en(e);for(;o<=i-a;a+=o)this.process(c,a);r=!0;continue}if(n.set(a===0&&s===i?e:e.subarray(a,a+s),this.pos),this.pos+=s,a+=s,this.pos===o)this.process(t,0),this.pos=0,r=!0}if(this.length+=e.length,r)this.roundClean();return this}digestInto(e){jn(this),Xo(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:o,isLE:i}=this,{pos:r}=this;if(t[r++]=128,t.fill(0,r),this.padOffset>o-r)this.process(n,0),t.fill(0);Yo(n,o-8,this.length*8,i),this.process(n,0),this.roundClean();let a=e===t?n:en(e),s=this.outputLen,c=s/4,l=this.get();if(s%4||c>l.length)throw Error("invalid outputLen");for(let d=0;d<c;d++)a.setUint32(4*d,l[d],i)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:o,destroyed:i,pos:r}=this;if(e.destroyed=i,e.finished=o,e.length=n,e.pos=r,r)e.buffer.set(t);return e}clone(){return this._cloneInto()}}var oi=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Sa=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),We=new Uint32Array(64);class ii extends Un{A=0;B=0;C=0;D=0;E=0;F=0;G=0;H=0;constructor(e,t){super(64,e,8,!1);this.A=t[0]|0,this.B=t[1]|0,this.C=t[2]|0,this.D=t[3]|0,this.E=t[4]|0,this.F=t[5]|0,this.G=t[6]|0,this.H=t[7]|0}get(){let{A:e,B:t,C:n,D:o,E:i,F:r,G:a,H:s}=this;return[e,t,n,o,i,r,a,s]}set(e,t,n,o,i,r,a,s){this.A=e|0,this.B=t|0,this.C=n|0,this.D=o|0,this.E=i|0,this.F=r|0,this.G=a|0,this.H=s|0}_cloneInto(e){return(e||=new this.constructor).set(...this.get()),this._cloneIntoMeta(e)}process(e,t){for(let d=0;d<16;d++,t+=4)We[d]=e.getUint32(t,!1);for(let d=16;d<64;d++){let p=We[d-15],h=We[d-2],m=Pe(p,7)^Pe(p,18)^p>>>3,u=Pe(h,17)^Pe(h,19)^h>>>10;We[d]=u+We[d-7]+m+We[d-16]|0}let{A:n,B:o,C:i,D:r,E:a,F:s,G:c,H:l}=this;for(let d=0;d<64;d++){let p=Pe(a,6)^Pe(a,11)^Pe(a,25),h=l+p+ti(a,s,c)+Sa[d]+We[d]|0,u=(Pe(n,2)^Pe(n,13)^Pe(n,22))+ni(n,o,i)|0;l=c,c=s,s=a,a=r+h|0,r=i,i=o,o=n,n=h+u|0}n=n+this.A|0,o=o+this.B|0,i=i+this.C|0,r=r+this.D|0,a=a+this.E|0,s=s+this.F|0,c=c+this.G|0,l=l+this.H|0,this.set(n,o,i,r,a,s,c,l)}roundClean(){Nn(We)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0,0,0,0),Nn(this.buffer)}}class ri extends ii{constructor(){super(32,oi)}}var ai=Qo(()=>new ri,ei(1));function si(){let e=ai.create();return{update(t){return e.update(typeof t==="string"?new TextEncoder().encode(t):t),this},digest(){return Zo(e.digest())}}}/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */var Wn=ci(),mt=di(),pi=typeof Symbol==="function"&&typeof Symbol.for==="function"?Symbol.for("nodejs.util.inspect.custom"):null;var te=b;var Ei=50;var Kn=2147483647;b.TYPED_ARRAY_SUPPORT=Wa();if(!b.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error==="function")console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function Wa(){try{let e=new Uint8Array(1),t={foo:function(){return 42}};return Object.setPrototypeOf(t,Uint8Array.prototype),Object.setPrototypeOf(e,t),e.foo()===42}catch(e){return!1}}Object.defineProperty(b.prototype,"parent",{enumerable:!0,get:function(){if(!b.isBuffer(this))return;return this.buffer}});Object.defineProperty(b.prototype,"offset",{enumerable:!0,get:function(){if(!b.isBuffer(this))return;return this.byteOffset}});function $e(e){if(e>Kn)throw RangeError('The value "'+e+'" is invalid for option "size"');let t=new Uint8Array(e);return Object.setPrototypeOf(t,b.prototype),t}function b(e,t,n){if(typeof e==="number"){if(typeof t==="string")throw TypeError('The "string" argument must be of type string. Received type number');return Vn(e)}return fi(e,t,n)}b.poolSize=8192;function fi(e,t,n){if(typeof e==="string")return Ga(e,t);if(ArrayBuffer.isView(e))return qa(e);if(e==null)throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof e);if(Ae(e,ArrayBuffer)||e&&Ae(e.buffer,ArrayBuffer))return qn(e,t,n);if(typeof SharedArrayBuffer<"u"&&(Ae(e,SharedArrayBuffer)||e&&Ae(e.buffer,SharedArrayBuffer)))return qn(e,t,n);if(typeof e==="number")throw TypeError('The "value" argument must not be of type number. Received type number');let o=e.valueOf&&e.valueOf();if(o!=null&&o!==e)return b.from(o,t,n);let i=Ya(e);if(i)return i;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof e[Symbol.toPrimitive]==="function")return b.from(e[Symbol.toPrimitive]("string"),t,n);throw TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof e)}b.from=function(e,t,n){return fi(e,t,n)};Object.setPrototypeOf(b.prototype,Uint8Array.prototype);Object.setPrototypeOf(b,Uint8Array);function gi(e){if(typeof e!=="number")throw TypeError('"size" argument must be of type number');else if(e<0)throw RangeError('The value "'+e+'" is invalid for option "size"')}function Ka(e,t,n){if(gi(e),e<=0)return $e(e);if(t!==void 0)return typeof n==="string"?$e(e).fill(t,n):$e(e).fill(t);return $e(e)}b.alloc=function(e,t,n){return Ka(e,t,n)};function Vn(e){return gi(e),$e(e<0?0:Jn(e)|0)}b.allocUnsafe=function(e){return Vn(e)};b.allocUnsafeSlow=function(e){return Vn(e)};function Ga(e,t){if(typeof t!=="string"||t==="")t="utf8";if(!b.isEncoding(t))throw TypeError("Unknown encoding: "+t);let n=bi(e,t)|0,o=$e(n),i=o.write(e,t);if(i!==n)o=o.slice(0,i);return o}function Gn(e){let t=e.length<0?0:Jn(e.length)|0,n=$e(t);for(let o=0;o<t;o+=1)n[o]=e[o]&255;return n}function qa(e){if(Ae(e,Uint8Array)){let t=new Uint8Array(e);return qn(t.buffer,t.byteOffset,t.byteLength)}return Gn(e)}function qn(e,t,n){if(t<0||e.byteLength<t)throw RangeError('"offset" is outside of buffer bounds');if(e.byteLength<t+(n||0))throw RangeError('"length" is outside of buffer bounds');let o;if(t===void 0&&n===void 0)o=new Uint8Array(e);else if(n===void 0)o=new Uint8Array(e,t);else o=new Uint8Array(e,t,n);return Object.setPrototypeOf(o,b.prototype),o}function Ya(e){if(b.isBuffer(e)){let t=Jn(e.length)|0,n=$e(t);if(n.length===0)return n;return e.copy(n,0,0,t),n}if(e.length!==void 0){if(typeof e.length!=="number"||Zn(e.length))return $e(0);return Gn(e)}if(e.type==="Buffer"&&Array.isArray(e.data))return Gn(e.data)}function Jn(e){if(e>=Kn)throw RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+Kn.toString(16)+" bytes");return e|0}b.isBuffer=function(t){return t!=null&&t._isBuffer===!0&&t!==b.prototype};b.compare=function(t,n){if(Ae(t,Uint8Array))t=b.from(t,t.offset,t.byteLength);if(Ae(n,Uint8Array))n=b.from(n,n.offset,n.byteLength);if(!b.isBuffer(t)||!b.isBuffer(n))throw TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(t===n)return 0;let o=t.length,i=n.length;for(let r=0,a=Math.min(o,i);r<a;++r)if(t[r]!==n[r]){o=t[r],i=n[r];break}if(o<i)return-1;if(i<o)return 1;return 0};b.isEncoding=function(t){switch(String(t).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}};b.concat=function(t,n){if(!Array.isArray(t))throw TypeError('"list" argument must be an Array of Buffers');if(t.length===0)return b.alloc(0);let o;if(n===void 0){n=0;for(o=0;o<t.length;++o)n+=t[o].length}let i=b.allocUnsafe(n),r=0;for(o=0;o<t.length;++o){let a=t[o];if(Ae(a,Uint8Array))if(r+a.length>i.length){if(!b.isBuffer(a))a=b.from(a);a.copy(i,r)}else Uint8Array.prototype.set.call(i,a,r);else if(!b.isBuffer(a))throw TypeError('"list" argument must be an Array of Buffers');else a.copy(i,r);r+=a.length}return i};function bi(e,t){if(b.isBuffer(e))return e.length;if(ArrayBuffer.isView(e)||Ae(e,ArrayBuffer))return e.byteLength;if(typeof e!=="string")throw TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof e);let n=e.length,o=arguments.length>2&&arguments[2]===!0;if(!o&&n===0)return 0;let i=!1;for(;;)switch(t){case"ascii":case"latin1":case"binary":return n;case"utf8":case"utf-8":return Yn(e).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return n*2;case"hex":return n>>>1;case"base64":return vi(e).length;default:if(i)return o?-1:Yn(e).length;t=(""+t).toLowerCase(),i=!0}}b.byteLength=bi;function Va(e,t,n){let o=!1;if(t===void 0||t<0)t=0;if(t>this.length)return"";if(n===void 0||n>this.length)n=this.length;if(n<=0)return"";if(n>>>=0,t>>>=0,n<=t)return"";if(!e)e="utf8";while(!0)switch(e){case"hex":return rs(this,t,n);case"utf8":case"utf-8":return _i(this,t,n);case"ascii":return os(this,t,n);case"latin1":case"binary":return is(this,t,n);case"base64":return ts(this,t,n);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return as(this,t,n);default:if(o)throw TypeError("Unknown encoding: "+e);e=(e+"").toLowerCase(),o=!0}}b.prototype._isBuffer=!0;function Ze(e,t,n){let o=e[t];e[t]=e[n],e[n]=o}b.prototype.swap16=function(){let t=this.length;if(t%2!==0)throw RangeError("Buffer size must be a multiple of 16-bits");for(let n=0;n<t;n+=2)Ze(this,n,n+1);return this};b.prototype.swap32=function(){let t=this.length;if(t%4!==0)throw RangeError("Buffer size must be a multiple of 32-bits");for(let n=0;n<t;n+=4)Ze(this,n,n+3),Ze(this,n+1,n+2);return this};b.prototype.swap64=function(){let t=this.length;if(t%8!==0)throw RangeError("Buffer size must be a multiple of 64-bits");for(let n=0;n<t;n+=8)Ze(this,n,n+7),Ze(this,n+1,n+6),Ze(this,n+2,n+5),Ze(this,n+3,n+4);return this};b.prototype.toString=function(){let t=this.length;if(t===0)return"";if(arguments.length===0)return _i(this,0,t);return Va.apply(this,arguments)};b.prototype.toLocaleString=b.prototype.toString;b.prototype.equals=function(t){if(!b.isBuffer(t))throw TypeError("Argument must be a Buffer");if(this===t)return!0;return b.compare(this,t)===0};b.prototype.inspect=function(){let t="",n=Ei;if(t=this.toString("hex",0,n).replace(/(.{2})/g,"$1 ").trim(),this.length>n)t+=" ... ";return"<Buffer "+t+">"};if(pi)b.prototype[pi]=b.prototype.inspect;b.prototype.compare=function(t,n,o,i,r){if(Ae(t,Uint8Array))t=b.from(t,t.offset,t.byteLength);if(!b.isBuffer(t))throw TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof t);if(n===void 0)n=0;if(o===void 0)o=t?t.length:0;if(i===void 0)i=0;if(r===void 0)r=this.length;if(n<0||o>t.length||i<0||r>this.length)throw RangeError("out of range index");if(i>=r&&n>=o)return 0;if(i>=r)return-1;if(n>=o)return 1;if(n>>>=0,o>>>=0,i>>>=0,r>>>=0,this===t)return 0;let a=r-i,s=o-n,c=Math.min(a,s),l=this.slice(i,r),d=t.slice(n,o);for(let p=0;p<c;++p)if(l[p]!==d[p]){a=l[p],s=d[p];break}if(a<s)return-1;if(s<a)return 1;return 0};function yi(e,t,n,o,i){if(e.length===0)return-1;if(typeof n==="string")o=n,n=0;else if(n>2147483647)n=2147483647;else if(n<-2147483648)n=-2147483648;if(n=+n,Zn(n))n=i?0:e.length-1;if(n<0)n=e.length+n;if(n>=e.length)if(i)return-1;else n=e.length-1;else if(n<0)if(i)n=0;else return-1;if(typeof t==="string")t=b.from(t,o);if(b.isBuffer(t)){if(t.length===0)return-1;return mi(e,t,n,o,i)}else if(typeof t==="number"){if(t=t&255,typeof Uint8Array.prototype.indexOf==="function")if(i)return Uint8Array.prototype.indexOf.call(e,t,n);else return Uint8Array.prototype.lastIndexOf.call(e,t,n);return mi(e,[t],n,o,i)}throw TypeError("val must be string, number or Buffer")}function mi(e,t,n,o,i){let r=1,a=e.length,s=t.length;if(o!==void 0){if(o=String(o).toLowerCase(),o==="ucs2"||o==="ucs-2"||o==="utf16le"||o==="utf-16le"){if(e.length<2||t.length<2)return-1;r=2,a/=2,s/=2,n/=2}}function c(d,p){if(r===1)return d[p];else return d.readUInt16BE(p*r)}let l;if(i){let d=-1;for(l=n;l<a;l++)if(c(e,l)===c(t,d===-1?0:l-d)){if(d===-1)d=l;if(l-d+1===s)return d*r}else{if(d!==-1)l-=l-d;d=-1}}else{if(n+s>a)n=a-s;for(l=n;l>=0;l--){let d=!0;for(let p=0;p<s;p++)if(c(e,l+p)!==c(t,p)){d=!1;break}if(d)return l}}return-1}b.prototype.includes=function(t,n,o){return this.indexOf(t,n,o)!==-1};b.prototype.indexOf=function(t,n,o){return yi(this,t,n,o,!0)};b.prototype.lastIndexOf=function(t,n,o){return yi(this,t,n,o,!1)};function Ja(e,t,n,o){n=Number(n)||0;let i=e.length-n;if(!o)o=i;else if(o=Number(o),o>i)o=i;let r=t.length;if(o>r/2)o=r/2;let a;for(a=0;a<o;++a){let s=parseInt(t.substr(a*2,2),16);if(Zn(s))return a;e[n+a]=s}return a}function Xa(e,t,n,o){return tn(Yn(t,e.length-n),e,n,o)}function Za(e,t,n,o){return tn(ds(t),e,n,o)}function Qa(e,t,n,o){return tn(vi(t),e,n,o)}function es(e,t,n,o){return tn(ps(t,e.length-n),e,n,o)}b.prototype.write=function(t,n,o,i){if(n===void 0)i="utf8",o=this.length,n=0;else if(o===void 0&&typeof n==="string")i=n,o=this.length,n=0;else if(isFinite(n))if(n=n>>>0,isFinite(o)){if(o=o>>>0,i===void 0)i="utf8"}else i=o,o=void 0;else throw Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let r=this.length-n;if(o===void 0||o>r)o=r;if(t.length>0&&(o<0||n<0)||n>this.length)throw RangeError("Attempt to write outside buffer bounds");if(!i)i="utf8";let a=!1;for(;;)switch(i){case"hex":return Ja(this,t,n,o);case"utf8":case"utf-8":return Xa(this,t,n,o);case"ascii":case"latin1":case"binary":return Za(this,t,n,o);case"base64":return Qa(this,t,n,o);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return es(this,t,n,o);default:if(a)throw TypeError("Unknown encoding: "+i);i=(""+i).toLowerCase(),a=!0}};b.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function ts(e,t,n){if(t===0&&n===e.length)return Wn.fromByteArray(e);else return Wn.fromByteArray(e.slice(t,n))}function _i(e,t,n){n=Math.min(e.length,n);let o=[],i=t;while(i<n){let r=e[i],a=null,s=r>239?4:r>223?3:r>191?2:1;if(i+s<=n){let c,l,d,p;switch(s){case 1:if(r<128)a=r;break;case 2:if(c=e[i+1],(c&192)===128){if(p=(r&31)<<6|c&63,p>127)a=p}break;case 3:if(c=e[i+1],l=e[i+2],(c&192)===128&&(l&192)===128){if(p=(r&15)<<12|(c&63)<<6|l&63,p>2047&&(p<55296||p>57343))a=p}break;case 4:if(c=e[i+1],l=e[i+2],d=e[i+3],(c&192)===128&&(l&192)===128&&(d&192)===128){if(p=(r&15)<<18|(c&63)<<12|(l&63)<<6|d&63,p>65535&&p<1114112)a=p}}}if(a===null)a=65533,s=1;else if(a>65535)a-=65536,o.push(a>>>10&1023|55296),a=56320|a&1023;o.push(a),i+=s}return ns(o)}var hi=4096;function ns(e){let t=e.length;if(t<=hi)return String.fromCharCode.apply(String,e);let n="",o=0;while(o<t)n+=String.fromCharCode.apply(String,e.slice(o,o+=hi));return n}function os(e,t,n){let o="";n=Math.min(e.length,n);for(let i=t;i<n;++i)o+=String.fromCharCode(e[i]&127);return o}function is(e,t,n){let o="";n=Math.min(e.length,n);for(let i=t;i<n;++i)o+=String.fromCharCode(e[i]);return o}function rs(e,t,n){let o=e.length;if(!t||t<0)t=0;if(!n||n<0||n>o)n=o;let i="";for(let r=t;r<n;++r)i+=ms[e[r]];return i}function as(e,t,n){let o=e.slice(t,n),i="";for(let r=0;r<o.length-1;r+=2)i+=String.fromCharCode(o[r]+o[r+1]*256);return i}b.prototype.slice=function(t,n){let o=this.length;if(t=~~t,n=n===void 0?o:~~n,t<0){if(t+=o,t<0)t=0}else if(t>o)t=o;if(n<0){if(n+=o,n<0)n=0}else if(n>o)n=o;if(n<t)n=t;let i=this.subarray(t,n);return Object.setPrototypeOf(i,b.prototype),i};function ee(e,t,n){if(e%1!==0||e<0)throw RangeError("offset is not uint");if(e+t>n)throw RangeError("Trying to access beyond buffer length")}b.prototype.readUintLE=b.prototype.readUIntLE=function(t,n,o){if(t=t>>>0,n=n>>>0,!o)ee(t,n,this.length);let i=this[t],r=1,a=0;while(++a<n&&(r*=256))i+=this[t+a]*r;return i};b.prototype.readUintBE=b.prototype.readUIntBE=function(t,n,o){if(t=t>>>0,n=n>>>0,!o)ee(t,n,this.length);let i=this[t+--n],r=1;while(n>0&&(r*=256))i+=this[t+--n]*r;return i};b.prototype.readUint8=b.prototype.readUInt8=function(t,n){if(t=t>>>0,!n)ee(t,1,this.length);return this[t]};b.prototype.readUint16LE=b.prototype.readUInt16LE=function(t,n){if(t=t>>>0,!n)ee(t,2,this.length);return this[t]|this[t+1]<<8};b.prototype.readUint16BE=b.prototype.readUInt16BE=function(t,n){if(t=t>>>0,!n)ee(t,2,this.length);return this[t]<<8|this[t+1]};b.prototype.readUint32LE=b.prototype.readUInt32LE=function(t,n){if(t=t>>>0,!n)ee(t,4,this.length);return(this[t]|this[t+1]<<8|this[t+2]<<16)+this[t+3]*16777216};b.prototype.readUint32BE=b.prototype.readUInt32BE=function(t,n){if(t=t>>>0,!n)ee(t,4,this.length);return this[t]*16777216+(this[t+1]<<16|this[t+2]<<8|this[t+3])};b.prototype.readBigUInt64LE=Ge(function(t){t=t>>>0,ht(t,"offset");let n=this[t],o=this[t+7];if(n===void 0||o===void 0)Lt(t,this.length-8);let i=n+this[++t]*256+this[++t]*65536+this[++t]*16777216,r=this[++t]+this[++t]*256+this[++t]*65536+o*16777216;return BigInt(i)+(BigInt(r)<<BigInt(32))});b.prototype.readBigUInt64BE=Ge(function(t){t=t>>>0,ht(t,"offset");let n=this[t],o=this[t+7];if(n===void 0||o===void 0)Lt(t,this.length-8);let i=n*16777216+this[++t]*65536+this[++t]*256+this[++t],r=this[++t]*16777216+this[++t]*65536+this[++t]*256+o;return(BigInt(i)<<BigInt(32))+BigInt(r)});b.prototype.readIntLE=function(t,n,o){if(t=t>>>0,n=n>>>0,!o)ee(t,n,this.length);let i=this[t],r=1,a=0;while(++a<n&&(r*=256))i+=this[t+a]*r;if(r*=128,i>=r)i-=Math.pow(2,8*n);return i};b.prototype.readIntBE=function(t,n,o){if(t=t>>>0,n=n>>>0,!o)ee(t,n,this.length);let i=n,r=1,a=this[t+--i];while(i>0&&(r*=256))a+=this[t+--i]*r;if(r*=128,a>=r)a-=Math.pow(2,8*n);return a};b.prototype.readInt8=function(t,n){if(t=t>>>0,!n)ee(t,1,this.length);if(!(this[t]&128))return this[t];return(255-this[t]+1)*-1};b.prototype.readInt16LE=function(t,n){if(t=t>>>0,!n)ee(t,2,this.length);let o=this[t]|this[t+1]<<8;return o&32768?o|4294901760:o};b.prototype.readInt16BE=function(t,n){if(t=t>>>0,!n)ee(t,2,this.length);let o=this[t+1]|this[t]<<8;return o&32768?o|4294901760:o};b.prototype.readInt32LE=function(t,n){if(t=t>>>0,!n)ee(t,4,this.length);return this[t]|this[t+1]<<8|this[t+2]<<16|this[t+3]<<24};b.prototype.readInt32BE=function(t,n){if(t=t>>>0,!n)ee(t,4,this.length);return this[t]<<24|this[t+1]<<16|this[t+2]<<8|this[t+3]};b.prototype.readBigInt64LE=Ge(function(t){t=t>>>0,ht(t,"offset");let n=this[t],o=this[t+7];if(n===void 0||o===void 0)Lt(t,this.length-8);let i=this[t+4]+this[t+5]*256+this[t+6]*65536+(o<<24);return(BigInt(i)<<BigInt(32))+BigInt(n+this[++t]*256+this[++t]*65536+this[++t]*16777216)});b.prototype.readBigInt64BE=Ge(function(t){t=t>>>0,ht(t,"offset");let n=this[t],o=this[t+7];if(n===void 0||o===void 0)Lt(t,this.length-8);let i=(n<<24)+this[++t]*65536+this[++t]*256+this[++t];return(BigInt(i)<<BigInt(32))+BigInt(this[++t]*16777216+this[++t]*65536+this[++t]*256+o)});b.prototype.readFloatLE=function(t,n){if(t=t>>>0,!n)ee(t,4,this.length);return mt.read(this,t,!0,23,4)};b.prototype.readFloatBE=function(t,n){if(t=t>>>0,!n)ee(t,4,this.length);return mt.read(this,t,!1,23,4)};b.prototype.readDoubleLE=function(t,n){if(t=t>>>0,!n)ee(t,8,this.length);return mt.read(this,t,!0,52,8)};b.prototype.readDoubleBE=function(t,n){if(t=t>>>0,!n)ee(t,8,this.length);return mt.read(this,t,!1,52,8)};function pe(e,t,n,o,i,r){if(!b.isBuffer(e))throw TypeError('"buffer" argument must be a Buffer instance');if(t>i||t<r)throw RangeError('"value" argument is out of bounds');if(n+o>e.length)throw RangeError("Index out of range")}b.prototype.writeUintLE=b.prototype.writeUIntLE=function(t,n,o,i){if(t=+t,n=n>>>0,o=o>>>0,!i){let s=Math.pow(2,8*o)-1;pe(this,t,n,o,s,0)}let r=1,a=0;this[n]=t&255;while(++a<o&&(r*=256))this[n+a]=t/r&255;return n+o};b.prototype.writeUintBE=b.prototype.writeUIntBE=function(t,n,o,i){if(t=+t,n=n>>>0,o=o>>>0,!i){let s=Math.pow(2,8*o)-1;pe(this,t,n,o,s,0)}let r=o-1,a=1;this[n+r]=t&255;while(--r>=0&&(a*=256))this[n+r]=t/a&255;return n+o};b.prototype.writeUint8=b.prototype.writeUInt8=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,1,255,0);return this[n]=t&255,n+1};b.prototype.writeUint16LE=b.prototype.writeUInt16LE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,2,65535,0);return this[n]=t&255,this[n+1]=t>>>8,n+2};b.prototype.writeUint16BE=b.prototype.writeUInt16BE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,2,65535,0);return this[n]=t>>>8,this[n+1]=t&255,n+2};b.prototype.writeUint32LE=b.prototype.writeUInt32LE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,4,4294967295,0);return this[n+3]=t>>>24,this[n+2]=t>>>16,this[n+1]=t>>>8,this[n]=t&255,n+4};b.prototype.writeUint32BE=b.prototype.writeUInt32BE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,4,4294967295,0);return this[n]=t>>>24,this[n+1]=t>>>16,this[n+2]=t>>>8,this[n+3]=t&255,n+4};function wi(e,t,n,o,i){Mi(t,o,i,e,n,7);let r=Number(t&BigInt(4294967295));e[n++]=r,r=r>>8,e[n++]=r,r=r>>8,e[n++]=r,r=r>>8,e[n++]=r;let a=Number(t>>BigInt(32)&BigInt(4294967295));return e[n++]=a,a=a>>8,e[n++]=a,a=a>>8,e[n++]=a,a=a>>8,e[n++]=a,n}function xi(e,t,n,o,i){Mi(t,o,i,e,n,7);let r=Number(t&BigInt(4294967295));e[n+7]=r,r=r>>8,e[n+6]=r,r=r>>8,e[n+5]=r,r=r>>8,e[n+4]=r;let a=Number(t>>BigInt(32)&BigInt(4294967295));return e[n+3]=a,a=a>>8,e[n+2]=a,a=a>>8,e[n+1]=a,a=a>>8,e[n]=a,n+8}b.prototype.writeBigUInt64LE=Ge(function(t,n=0){return wi(this,t,n,BigInt(0),BigInt("0xffffffffffffffff"))});b.prototype.writeBigUInt64BE=Ge(function(t,n=0){return xi(this,t,n,BigInt(0),BigInt("0xffffffffffffffff"))});b.prototype.writeIntLE=function(t,n,o,i){if(t=+t,n=n>>>0,!i){let c=Math.pow(2,8*o-1);pe(this,t,n,o,c-1,-c)}let r=0,a=1,s=0;this[n]=t&255;while(++r<o&&(a*=256)){if(t<0&&s===0&&this[n+r-1]!==0)s=1;this[n+r]=(t/a>>0)-s&255}return n+o};b.prototype.writeIntBE=function(t,n,o,i){if(t=+t,n=n>>>0,!i){let c=Math.pow(2,8*o-1);pe(this,t,n,o,c-1,-c)}let r=o-1,a=1,s=0;this[n+r]=t&255;while(--r>=0&&(a*=256)){if(t<0&&s===0&&this[n+r+1]!==0)s=1;this[n+r]=(t/a>>0)-s&255}return n+o};b.prototype.writeInt8=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,1,127,-128);if(t<0)t=255+t+1;return this[n]=t&255,n+1};b.prototype.writeInt16LE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,2,32767,-32768);return this[n]=t&255,this[n+1]=t>>>8,n+2};b.prototype.writeInt16BE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,2,32767,-32768);return this[n]=t>>>8,this[n+1]=t&255,n+2};b.prototype.writeInt32LE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,4,2147483647,-2147483648);return this[n]=t&255,this[n+1]=t>>>8,this[n+2]=t>>>16,this[n+3]=t>>>24,n+4};b.prototype.writeInt32BE=function(t,n,o){if(t=+t,n=n>>>0,!o)pe(this,t,n,4,2147483647,-2147483648);if(t<0)t=4294967295+t+1;return this[n]=t>>>24,this[n+1]=t>>>16,this[n+2]=t>>>8,this[n+3]=t&255,n+4};b.prototype.writeBigInt64LE=Ge(function(t,n=0){return wi(this,t,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});b.prototype.writeBigInt64BE=Ge(function(t,n=0){return xi(this,t,n,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function ki(e,t,n,o,i,r){if(n+o>e.length)throw RangeError("Index out of range");if(n<0)throw RangeError("Index out of range")}function Fi(e,t,n,o,i){if(t=+t,n=n>>>0,!i)ki(e,t,n,4,340282346638528860000000000000000000000,-340282346638528860000000000000000000000);return mt.write(e,t,n,o,23,4),n+4}b.prototype.writeFloatLE=function(t,n,o){return Fi(this,t,n,!0,o)};b.prototype.writeFloatBE=function(t,n,o){return Fi(this,t,n,!1,o)};function Pi(e,t,n,o,i){if(t=+t,n=n>>>0,!i)ki(e,t,n,8,179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000,-179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000);return mt.write(e,t,n,o,52,8),n+8}b.prototype.writeDoubleLE=function(t,n,o){return Pi(this,t,n,!0,o)};b.prototype.writeDoubleBE=function(t,n,o){return Pi(this,t,n,!1,o)};b.prototype.copy=function(t,n,o,i){if(!b.isBuffer(t))throw TypeError("argument should be a Buffer");if(!o)o=0;if(!i&&i!==0)i=this.length;if(n>=t.length)n=t.length;if(!n)n=0;if(i>0&&i<o)i=o;if(i===o)return 0;if(t.length===0||this.length===0)return 0;if(n<0)throw RangeError("targetStart out of bounds");if(o<0||o>=this.length)throw RangeError("Index out of range");if(i<0)throw RangeError("sourceEnd out of bounds");if(i>this.length)i=this.length;if(t.length-n<i-o)i=t.length-n+o;let r=i-o;if(this===t&&typeof Uint8Array.prototype.copyWithin==="function")this.copyWithin(n,o,i);else Uint8Array.prototype.set.call(t,this.subarray(o,i),n);return r};b.prototype.fill=function(t,n,o,i){if(typeof t==="string"){if(typeof n==="string")i=n,n=0,o=this.length;else if(typeof o==="string")i=o,o=this.length;if(i!==void 0&&typeof i!=="string")throw TypeError("encoding must be a string");if(typeof i==="string"&&!b.isEncoding(i))throw TypeError("Unknown encoding: "+i);if(t.length===1){let a=t.charCodeAt(0);if(i==="utf8"&&a<128||i==="latin1")t=a}}else if(typeof t==="number")t=t&255;else if(typeof t==="boolean")t=Number(t);if(n<0||this.length<n||this.length<o)throw RangeError("Out of range index");if(o<=n)return this;if(n=n>>>0,o=o===void 0?this.length:o>>>0,!t)t=0;let r;if(typeof t==="number")for(r=n;r<o;++r)this[r]=t;else{let a=b.isBuffer(t)?t:b.from(t,i),s=a.length;if(s===0)throw TypeError('The value "'+t+'" is invalid for argument "value"');for(r=0;r<o-n;++r)this[r+n]=a[r%s]}return this};var pt={};function Xn(e,t,n){pt[e]=class extends n{constructor(){super();Object.defineProperty(this,"message",{value:t.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${e}]`,this.stack,delete this.name}get code(){return e}set code(i){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:i,writable:!0})}toString(){return`${this.name} [${e}]: ${this.message}`}}}Xn("ERR_BUFFER_OUT_OF_BOUNDS",function(e){if(e)return`${e} is outside of buffer bounds`;return"Attempt to access memory outside buffer bounds"},RangeError);Xn("ERR_INVALID_ARG_TYPE",function(e,t){return`The "${e}" argument must be of type number. Received type ${typeof t}`},TypeError);Xn("ERR_OUT_OF_RANGE",function(e,t,n){let o=`The value of "${e}" is out of range.`,i=n;if(Number.isInteger(n)&&Math.abs(n)>4294967296)i=ui(String(n));else if(typeof n==="bigint"){if(i=String(n),n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))i=ui(i);i+="n"}return o+=` It must be ${t}. Received ${i}`,o},RangeError);function ui(e){let t="",n=e.length,o=e[0]==="-"?1:0;for(;n>=o+4;n-=3)t=`_${e.slice(n-3,n)}${t}`;return`${e.slice(0,n)}${t}`}function ss(e,t,n){if(ht(t,"offset"),e[t]===void 0||e[t+n]===void 0)Lt(t,e.length-(n+1))}function Mi(e,t,n,o,i,r){if(e>n||e<t){let a=typeof t==="bigint"?"n":"",s;if(r>3)if(t===0||t===BigInt(0))s=`>= 0${a} and < 2${a} ** ${(r+1)*8}${a}`;else s=`>= -(2${a} ** ${(r+1)*8-1}${a}) and < 2 ** ${(r+1)*8-1}${a}`;else s=`>= ${t}${a} and <= ${n}${a}`;throw new pt.ERR_OUT_OF_RANGE("value",s,e)}ss(o,i,r)}function ht(e,t){if(typeof e!=="number")throw new pt.ERR_INVALID_ARG_TYPE(t,"number",e)}function Lt(e,t,n){if(Math.floor(e)!==e)throw ht(e,n),new pt.ERR_OUT_OF_RANGE(n||"offset","an integer",e);if(t<0)throw new pt.ERR_BUFFER_OUT_OF_BOUNDS;throw new pt.ERR_OUT_OF_RANGE(n||"offset",`>= ${n?1:0} and <= ${t}`,e)}var ls=/[^+/0-9A-Za-z-_]/g;function cs(e){if(e=e.split("=")[0],e=e.trim().replace(ls,""),e.length<2)return"";while(e.length%4!==0)e=e+"=";return e}function Yn(e,t){t=t||1/0;let n,o=e.length,i=null,r=[];for(let a=0;a<o;++a){if(n=e.charCodeAt(a),n>55295&&n<57344){if(!i){if(n>56319){if((t-=3)>-1)r.push(239,191,189);continue}else if(a+1===o){if((t-=3)>-1)r.push(239,191,189);continue}i=n;continue}if(n<56320){if((t-=3)>-1)r.push(239,191,189);i=n;continue}n=(i-55296<<10|n-56320)+65536}else if(i){if((t-=3)>-1)r.push(239,191,189)}if(i=null,n<128){if((t-=1)<0)break;r.push(n)}else if(n<2048){if((t-=2)<0)break;r.push(n>>6|192,n&63|128)}else if(n<65536){if((t-=3)<0)break;r.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((t-=4)<0)break;r.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw Error("Invalid code point")}return r}function ds(e){let t=[];for(let n=0;n<e.length;++n)t.push(e.charCodeAt(n)&255);return t}function ps(e,t){let n,o,i,r=[];for(let a=0;a<e.length;++a){if((t-=2)<0)break;n=e.charCodeAt(a),o=n>>8,i=n%256,r.push(i),r.push(o)}return r}function vi(e){return Wn.toByteArray(cs(e))}function tn(e,t,n,o){let i;for(i=0;i<o;++i){if(i+n>=t.length||i>=e.length)break;t[i+n]=e[i]}return i}function Ae(e,t){return e instanceof t||e!=null&&e.constructor!=null&&e.constructor.name!=null&&e.constructor.name===t.name}function Zn(e){return e!==e}var ms=function(){let t=Array(256);for(let n=0;n<16;++n){let o=n*16;for(let i=0;i<16;++i)t[o+i]="0123456789abcdef"[n]+"0123456789abcdef"[i]}return t}();function Ge(e){return typeof BigInt>"u"?hs:e}function hs(){throw Error("BigInt not supported")}var Qn={"/packages/geometry/butterfly.ts":`import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

export const model = JSON.parse(
  readFileSync(new URL('../../designs/butterfly-001/model.json', import.meta.url), 'utf8'),
)
export const sha256 = (bytes: string | Uint8Array) => createHash('sha256').update(bytes).digest('hex')
export function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, part) => {
    if (part && typeof part === 'object' && !Array.isArray(part)) {
      return Object.fromEntries(
        Object.keys(part)
          .sort()
          .map((key) => [key, part[key]]),
      )
    }
    return part
  })
}
export const generator = 'butterfly-b1-' + sha256(readFileSync(new URL(import.meta.url))).slice(0, 16)
export type Point = [number, number]
export type Line = {
  id: string
  points: Point[]
  closed?: boolean
  fill?: string
  stroke?: string
  weight?: number
  dash?: number[]
}
export type Label = { x: number; y: number; text: string; size: number; color?: string }
export type Drawing = { width: number; height: number; lines: Line[]; labels: Label[] }
export const rounded = (n: number) => Math.round(n * 1000) / 1000

export function editable(design_id: string, revision_id: string, span: number, appearance: string) {
  return {
    design_id,
    revision_id,
    generator_revision: generator,
    model,
    parameters: { span_mm: span },
    appearance_id: appearance,
    units: 'mm',
  }
}

// Sample each original cubic at equal parameter intervals. Both export formats cut this same polyline.
export function outline(span: number): Point[] {
  const half: Point[] = [[0, 0]]
  let [x, y] = model.half_outline_start
  const scale = span / (2 * model.half_span_mm)
  for (const [cx1, cy1, cx2, cy2, endX, endY] of model.half_outline_segments) {
    for (let i = 1; i <= 16; i++) {
      const t = i / 16,
        u = 1 - t
      const blend = (a: number, b: number, c: number, d: number) =>
        u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d
      half.push([rounded(scale * blend(x, cx1, cx2, endX)), rounded(blend(y, cy1, cy2, endY))])
    }
    ;[x, y] = [endX, endY]
  }
  const other: Point[] = half
    .slice(1, -1)
    .reverse()
    .map(([x, y]) => [-x, y])
  return [...half, ...other]
}

export function metrics(span: number) {
  const points = outline(span)
  let twiceArea = 0
  points.forEach(([x, y], i) => {
    const [nextX, nextY] = points[(i + 1) % points.length]
    twiceArea += x * nextY - nextX * y
  })
  return {
    span_mm: span,
    planform_area_mm2: rounded(Math.abs(twiceArea) / 2),
    classification: 'computed_geometry',
  }
}

const palettes: Record<string, string[]> = {
  blank: ['#ffffff'],
  meadow: ['#d5e8d9', '#408a78', '#f2d8a1'],
  apricot: ['#fae1cc', '#bb695e', '#f5bb77'],
}
export function butterfly(span: number, appearance: string, center: number, top: number) {
  const scale = span / (2 * model.half_span_mm)
  const place = ([x, y]: Point): Point => [rounded(center + x), rounded(top + y)]
  const colors = palettes[appearance]
  const lines: Line[] = [
    {
      id: 'cut',
      points: outline(span).map(place),
      closed: true,
      fill: colors[0],
      stroke: '#20382f',
      weight: 0.44,
    },
  ]
  const labels: Label[] = []
  for (const side of [-1, 1]) {
    const wing = (x: number, y: number): Point => place([side * scale * x, y])
    // The colored insets are decorative. The single continuous outer path is the cut line.
    if (appearance !== 'blank') {
      for (const [i, patch] of [
        [
          [10, 22],
          [33, 15],
          [61, 9],
          [73, 11],
          [55, 23],
          [26, 33],
          [13, 33],
        ],
        [
          [15, 42],
          [36, 30],
          [69, 19],
          [76, 21],
          [72, 30],
          [53, 41],
          [32, 47],
        ],
        [
          [14, 57],
          [33, 57],
          [54, 64],
          [59, 72],
          [51, 80],
          [35, 76],
          [21, 65],
        ],
      ].entries()) {
        lines.push({
          id: 'patch-' + side + '-' + i,
          points: patch.map(([x, y]) => wing(x, y)),
          closed: true,
          fill: colors[i === 1 ? 2 : 1],
        })
      }
    }
    const [start, end] = model.root_fold_y_mm
    lines.push({
      id: 'fold-' + side,
      points: [wing(model.root_x_mm, start), wing(model.root_x_mm, end)],
      stroke: '#35423b',
      weight: 0.35,
      dash: [2, 1.4],
    })
    lines.push({
      id: 'trim-' + side,
      points: model.trim_segment_mm.map(([x, y]: Point) => wing(x, y)),
      stroke: '#35423b',
      weight: 0.32,
      dash: [0.7, 1.0],
    })
  }
  for (const [station, y] of Object.entries(model.clip_stations_mm_from_nose) as [string, number][]) {
    lines.push({
      id: 'clip-' + station,
      points: [place([-3, y]), place([3, y])],
      stroke: '#20382f',
      weight: 0.35,
    })
    labels.push({ x: center + 10 * scale, y: top + y + 3.5, text: station, size: 3, color: '#152d22' })
  }
  return { lines, labels }
}
`,"/packages/geometry/workshop.ts":`import { readFileSync } from 'node:fs'
import { rounded, sha256, type Line, type Point } from './butterfly.ts'
import { toPaper, trimGeometry, wingArt, wingShape } from './workshop-art.ts'
import { type WorkshopModel, type WorkshopParameters } from './workshop-models.ts'

export { workshopModels, type WorkshopModel, type WorkshopParameters } from './workshop-models.ts'

// Bind editable records to the complete original airframe and artwork implementation.
const geometrySources = ['workshop.ts', 'workshop-art.ts', 'workshop-models.ts']
export const workshopGenerator =
  'butterfly-workshop-w1-' +
  sha256(
    Buffer.concat(geometrySources.map((file) => readFileSync(new URL(file, import.meta.url)))),
  ).slice(0, 16)

export function workshopEditable(
  model: WorkshopModel,
  design_id: string,
  revision_id: string,
  parameters: WorkshopParameters,
  appearance_id: string,
) {
  return {
    design_id,
    revision_id,
    generator_revision: workshopGenerator,
    model,
    parameters,
    appearance_id,
    units: 'mm',
    coordinates:
      'Nose at top. Edge control x is percent half-span. Edge control y is millimetres. Left and right are seen looking forward from the tail. Positive tab angles bend upward from their own wing.',
  }
}

export function workshopMetrics(model: WorkshopModel, parameters: Pick<WorkshopParameters, 'span_mm'>) {
  const outline = wingShape(model).outline.map((p) => toPaper(p, parameters.span_mm))
  let twiceArea = 0
  for (let i = 0; i < outline.length; i++) {
    const [x, y] = outline[i],
      [u, v] = outline[(i + 1) % outline.length]
    twiceArea += x * v - u * y
  }
  const area = Math.abs(twiceArea) / 2
  return {
    span_mm: parameters.span_mm,
    planform_area_mm2: rounded(area),
    aspect_ratio: rounded(parameters.span_mm ** 2 / area),
    classification: 'computed_geometry' as const,
  }
}

export function wingtipHeight(model: WorkshopModel, span: number) {
  return (
    (span / 2 - (span * model.geometry.root_x) / 200) *
    Math.sin((model.geometry.target_dihedral_deg * Math.PI) / 180)
  )
}

export function tabHeight(model: WorkshopModel, span: number, angle: number) {
  const shape = wingShape(model)
  const { hinges } = trimGeometry(model, shape.trailing)
  // The fold axis slopes slightly on the hindwing. Perpendicular depth sets the true rise.
  const dx = ((hinges[1][0] - hinges[0][0]) * span) / 200,
    dy = hinges[1][1] - hinges[0][1]
  return ((model.geometry.tab_depth_mm * dx) / Math.hypot(dx, dy)) * Math.sin((angle * Math.PI) / 180)
}

export function workshopArt(
  model: WorkshopModel,
  parameters: WorkshopParameters,
  appearance: string,
  forPrint = false,
) {
  const shape = wingShape(model)
  const span = parameters.span_mm
  const lines = wingArt(model, appearance, span, shape)
  const g = model.geometry,
    tab = trimGeometry(model, shape.trailing)
  const c = model.palettes[appearance as keyof typeof model.palettes]
  const ink = '#272239',
    pale = '#FFFEF4'
  if (!forPrint && (parameters.left_trim_deg || parameters.right_trim_deg)) {
    // Top-down orthographic rotation about each real, slightly sloped hinge.
    const [a, b] = tab.hinges.map((p) => toPaper(p, span))
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      length = Math.hypot(dx, dy),
      normal: Point = [-dy / length, dx / length]
    const liftLoss = [parameters.left_trim_deg, parameters.right_trim_deg].map(
      (angle) => 1 - Math.cos((angle * Math.PI) / 180),
    )
    const project = ([x, y]: Point): Point => {
      const absX = Math.abs(x),
        index = x < 0 ? 0 : 1
      if (!liftLoss[index] || absX < a[0] || absX > b[0]) return [x, y]
      const loss = ((absX - a[0]) * normal[0] + (y - a[1]) * normal[1]) * liftLoss[index]
      if (loss <= 0) return [x, y]
      return [rounded(Math.sign(x) * (absX - loss * normal[0])), rounded(y - loss * normal[1])]
    }
    for (const line of lines) line.points = line.points.map(project)
  }
  const markings = (id: string, points: Point[], dash?: number[]) => {
    lines.push(
      { id: id + '-halo', points, stroke: pale, weight: 1.42 },
      { id, points, stroke: ink, weight: 0.43, dash },
    )
  }
  if (forPrint) {
    lines.push({
      id: 'cut',
      points: shape.outline.map((p) => toPaper(p, span)),
      closed: true,
      stroke: ink,
      weight: 0.53,
    })
    const station = g.nose_y + g.clip_rear_from_nose_mm
    markings('clip-rear', [
      toPaper([-g.root_x + 0.4, station], span),
      toPaper([g.root_x - 0.4, station], span),
    ])
    markings('clip-cross', [toPaper([0, station - 2.0], span), toPaper([0, station + 2.0], span)])
  }
  for (const side of [-1, 1]) {
    const id = side < 0 ? 'left' : 'right'
    const paper = (p: Point) => toPaper(p, span, side)
    const angle = side < 0 ? parameters.left_trim_deg : parameters.right_trim_deg
    if (forPrint) {
      markings(
        'root-fold-' + id,
        [
          [g.root_x, g.fore_root_y],
          [g.root_x, g.hind_root_y],
        ].map((p) => paper(p as Point)),
        [2.9, 1.6],
      )
      for (let i = 0; i < 2; i++)
        markings('tab-slit-' + id + '-' + i, [tab.ends[i], tab.hinges[i]].map(paper))
      markings('tab-hinge-' + id, tab.hinges.map(paper), [0.55, 0.85])
    } else if (angle !== 0) {
      // Light catches an upturned hinge; a turned-under edge casts a shadow.
      const rise = Math.abs(tabHeight(model, span, angle))
      const gleam = appearance === 'coloring' ? '#80788C' : angle > 0 ? c.gleam : c.ink
      const lip = [
        tab.fromHinge(0.02, 0.18),
        tab.fromHinge(0.98, 0.18),
        tab.fromHinge(0.97, rise + 0.32),
        tab.fromHinge(0.04, rise + 0.35),
      ]
      lines.push(
        { id: 'creased-tab-' + id, points: lip.map(paper), closed: true, fill: gleam },
        {
          id: 'tab-relief-' + id,
          points: tab.hinges.map(paper),
          stroke: angle > 0 ? c.ink : c.gleam,
          weight: 0.26,
        },
      )
    }
  }
  return {
    lines,
    tab,
    minY: Math.min(...shape.outline.map((p) => p[1])),
    maxY: Math.max(...shape.outline.map((p) => p[1])),
  }
}

export function placeArt(lines: Line[], cx: number, top: number): Line[] {
  return lines.map((line) => ({
    ...line,
    points: line.points.map(([x, y]): Point => [rounded(cx + x), rounded(top + y)]),
  }))
}
`,"/packages/geometry/workshop-art.ts":`import { rounded, type Line, type Point } from './butterfly.ts'
import type { Segment, WorkshopModel, WingColors } from './workshop-models.ts'

function cubic(start: Point, segment: Segment, t: number): Point {
  const [cx, cy, dx, dy, ex, ey] = segment
  const u = 1 - t
  return [
    u ** 3 * start[0] + 3 * u ** 2 * t * cx + 3 * u * t ** 2 * dx + t ** 3 * ex,
    u ** 3 * start[1] + 3 * u ** 2 * t * cy + 3 * u * t ** 2 * dy + t ** 3 * ey,
  ]
}

function curves(start: Point, segments: Segment[]): Point[] {
  const points = [start]
  for (const segment of segments) {
    const from = points.at(-1)!
    for (let i = 1; i <= 14; i++) points.push(cubic(from, segment, i / 14))
  }
  return points
}

type Edge = { points: Point[]; distance: number[]; length: number }
function edge(points: Point[]): Edge {
  const distance = [0]
  for (let i = 1; i < points.length; i++) {
    distance.push(
      distance[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]),
    )
  }
  return { points, distance, length: distance.at(-1)! }
}
function interpolate(a: number, b: number, t: number) {
  return a + (b - a) * t
}
function pointBetween(a: Point, b: Point, t: number): Point {
  return [interpolate(a[0], b[0], t), interpolate(a[1], b[1], t)]
}
function along(path: Edge, fraction: number): Point {
  const distance = Math.max(0, Math.min(1, fraction)) * path.length
  let hi = path.distance.length - 1,
    lo = 0
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2)
    if (distance > path.distance[mid]) lo = mid
    else hi = mid
  }
  return pointBetween(
    path.points[lo],
    path.points[hi],
    (distance - path.distance[lo]) / (path.distance[hi] - path.distance[lo]),
  )
}
function sample<T>(count: number, fn: (t: number) => T): T[] {
  return Array.from({ length: count + 1 }, (_, i) => fn(i / count))
}

export function wingShape(model: WorkshopModel) {
  const g = model.geometry
  const fore = curves([g.root_x, g.fore_root_y], g.fore_edge)
  const hind = curves(fore.at(-1)!, g.hind_edge)
  const head = curves(
    [0, g.nose_y],
    [
      [2.4, g.nose_y, 3.8, g.nose_y + 1.0, 4.6, g.nose_y + 3.6],
      [5.2, g.nose_y + 6.5, g.root_x - 0.3, g.fore_root_y - 4, g.root_x, g.fore_root_y],
    ],
  )
  const tail = curves(hind.at(-1)!, [
    [g.root_x - 0.4, g.hind_root_y + 5, 3, g.abdomen_y, 0, g.abdomen_y],
  ])
  const half = [...head, ...fore.slice(1), ...hind.slice(1), ...tail.slice(1)]
  const outline = [
    ...half,
    ...half
      .slice(1, -1)
      .reverse()
      .map(([x, y]): Point => [-x, y]),
  ]
  // The swallowtail's narrow black streamer has no fan of colored scales.
  const coloredHind =
    model.species === 'swallowtail'
      ? curves(fore.at(-1)!, [
          ...g.hind_edge.slice(0, 4),
          [57, 73, 55, 74, 51, 74],
          ...g.hind_edge.slice(7),
        ])
      : hind
  return { outline, fore: edge(fore), hind: edge(coloredHind), trailing: hind }
}
export function toPaper(point: Point, span: number, side = 1): Point {
  const x = point[0] * side
  return [x === 0 ? 0 : Math.sign(x) * rounded((Math.abs(x) * span) / 200), rounded(point[1])]
}

// Intersect the actual cut polyline so both slits start exactly at the printed edge.
function trailingPoint(points: Point[], x: number): Point {
  const ys: number[] = []
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1],
      [x2, y2] = points[i]
    if (x1 !== x2 && x >= Math.min(x1, x2) && x <= Math.max(x1, x2))
      ys.push(interpolate(y1, y2, (x - x1) / (x2 - x1)))
  }
  if (!ys.length) throw Error('Trim station is outside the trailing edge')
  return [x, Math.max(...ys)]
}
export function trimGeometry(model: WorkshopModel, trailing: Point[]) {
  const [inner, outer] = model.geometry.tab_x.map((x) => trailingPoint(trailing, x))
  const depth = model.geometry.tab_depth_mm
  const hinges: [Point, Point] = [
    [inner[0], inner[1] - depth],
    [outer[0], outer[1] - depth],
  ]
  const fromHinge = (t: number, offset: number): Point => {
    const p = pointBetween(hinges[0], hinges[1], t)
    return [p[0], p[1] + offset]
  }
  return { hinges, ends: [inner, outer], fromHinge }
}
function surface(path: Edge, origin: Point, fore: boolean) {
  return (t: number, r: number): Point => {
    const [x, y] = pointBetween(origin, along(path, t), r)
    // Both fans curve around the indentation where the forewing overlaps the hindwing.
    const distance = fore ? (1 - t) / 0.1 : t / 0.38
    return [x, y + 11.5 * Math.exp(-(distance ** 2)) * Math.sin(Math.PI * r)]
  }
}
type MapWing = ReturnType<typeof surface>
type Add = (name: string, points: Point[], fill?: string, stroke?: string, weight?: number) => void

function strip(
  map: MapWing,
  start: number,
  end: number,
  inner: (t: number) => number,
  outer: (t: number) => number,
  count = 40,
): Point[] {
  const rail = (r: (t: number) => number) =>
    sample(count, (i) => {
      const t = interpolate(start, end, i)
      return map(t, r(t))
    })
  const side = (t: number, from: number, to: number) =>
    sample(10, (s) => map(t, interpolate(from, to, s))).slice(1, -1)
  return [
    ...rail(inner),
    ...side(end, inner(end), outer(end)),
    ...rail(outer).reverse(),
    ...side(start, outer(start), inner(start)),
  ]
}
const fixed = (n: number) => (_t: number) => n
function spot(map: MapWing, t: number, r: number, dt: number, dr: number, skew = 0): Point[] {
  return sample(20, (i) => {
    const a = i * Math.PI * 2,
      x = Math.cos(a),
      y = Math.sin(a)
    return map(t + dt * x + skew * y, r + dr * y)
  })
}
function ellipse(cx: number, cy: number, rx: number, ry: number): Point[] {
  return sample(
    26,
    (t) => [cx + rx * Math.cos(t * 2 * Math.PI), cy + ry * Math.sin(t * 2 * Math.PI)] as Point,
  )
}
function vein(map: MapWing, t0: number, t1: number, r0: number, r1: number, bow = 0): Point[] {
  return sample(18, (u) =>
    map(interpolate(t0, t1, u) + bow * Math.sin(Math.PI * u), interpolate(r0, r1, u)),
  )
}
function blend(a: string, b: string, weight: number) {
  let color = '#'
  for (let i = 1; i < 7; i += 2) {
    const channel = interpolate(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), weight)
    color += Math.round(channel).toString(16).padStart(2, '0')
  }
  return color.toUpperCase()
}

function ramp(stops: [number, string][], position: number) {
  let i = 1
  while (i < stops.length - 1 && position > stops[i][0]) i++
  const [from, a] = stops[i - 1],
    [to, b] = stops[i]
  return blend(a, b, Math.max(0, Math.min(1, (position - from) / (to - from))))
}

function monarch(map: MapWing, fore: boolean, c: WingColors, inkOnly: boolean, add: Add) {
  const rim = fore
    ? (t: number) => 0.93 - 0.15 * Math.exp(-((t - 0.55) ** 2) / 0.026) - 0.04 * Math.sin(Math.PI * t)
    : (t: number) => 0.9 - 0.055 * Math.sin(Math.PI * t)
  add('ground', strip(map, 0, 1, fixed(0.01), rim), c.base, inkOnly ? c.ink : undefined, 0.34)
  if (!inkOnly) {
    const stops: [number, string][] = [
      [0, blend(c.mid, c.shade, 0.3)],
      [0.28, c.mid],
      [0.53, c.base],
      [0.82, c.sun],
      [1, blend(c.sun, c.base, 0.45)],
    ]
    for (let i = 0; i < 16; i++) {
      const arc = (r: number) => (t: number) =>
        rim(t) * (r + 0.035 * Math.sin(Math.PI * r) * Math.sin(5 * t))
      add(
        'amber-scale-layer-' + i,
        strip(map, 0, 1, arc(i / 16), arc(Math.min(1, (i + 1.05) / 16))),
        ramp(stops, (i + 0.5) / 16),
      )
    }
    for (let k = 0; k < 10; k++)
      for (let j = 0; j < 4; j++) {
        const t = 0.19 + k * 0.078 + 0.009 * Math.sin(k + j),
          r = 0.27 + j * 0.124 + 0.037 * Math.sin(k * 1.73 + j)
        add(
          'pollen-glint-' + k + '-' + j,
          spot(map, t, r, 0.0045, 0.012, 0.001),
          blend(c.gleam, c.sun, 0.5 + 0.2 * Math.sin(k + j)),
        )
      }
  }
  const bone = (id: string, pts: Point[], width: number) =>
    add(id, pts, undefined, c.ink, inkOnly ? 0.32 : width)
  const branch = (id: string, t0: number, r0: number, t1: number, width: number) => {
    bone(id, vein(map, t0, t1, r0, rim(t1) + 0.006, 0.006), width)
  }
  if (fore) {
    // All secondaries spring from the same closed discal cell or its lower main vein.
    const top = 0.319,
      bottom = 0.735
    bone(
      'upper-main-vein',
      sample(30, (r) => map(top, r * (rim(top) + 0.008))),
      0.81,
    )
    bone(
      'lower-main-vein',
      sample(30, (r) => map(bottom, r * (rim(bottom) + 0.008))),
      0.95,
    )
    const cell = (u: number): [number, number] => [
      interpolate(top, bottom, u),
      0.49 + 0.11 * Math.sin(Math.PI * u),
    ]
    bone(
      'discal-crossvein',
      sample(32, (u) => map(...cell(u))),
      0.64,
    )
    for (const [i, u] of [0.12, 0.36, 0.61, 0.84].entries()) {
      const [t, r] = cell(u)
      branch('secondary-' + i, t, r, 0.39 + 0.085 * i, 0.67)
    }
    for (const [i, r] of [0.55, 0.35, 0.16].entries())
      branch('lower-fork-' + i, bottom, r, 0.81 + 0.066 * i, 0.72)
  } else
    for (let i = 0; i < 8; i++) {
      const t = 0.16 + i * 0.111
      bone(
        'hind-vein-' + i,
        vein(map, t * 0.48 + 0.18, t, 0, rim(t) + 0.006, -0.038),
        i % 3 === 0 ? 0.78 : 0.63,
      )
    }
  const stationCount = fore ? 19 : 17
  for (let i = 0; i < stationCount; i++) {
    const t = (fore ? 0.33 : 0.1) + i * (fore ? 0.034 : 0.049),
      border = rim(t)
    const radius = 0.0085 + 0.002 * Math.sin(i * 1.1)
    add(
      'milkspot-' + i,
      spot(map, t, border + (1 - border) * 0.64, radius, Math.min(0.02, (1 - border) * 0.19)),
      c.spot,
      inkOnly ? c.ink : undefined,
      0.2,
    )
    if (i > 0 && i < stationCount - 1)
      add(
        'milkspot-inner-' + i,
        spot(
          map,
          t + 0.006,
          border + (1 - border) * 0.29,
          radius * 0.9,
          Math.min(0.019, (1 - border) * 0.19),
        ),
        i % 4 === 0 ? c.gleam : c.spot,
        inkOnly ? c.ink : undefined,
        0.2,
      )
  }
  if (fore)
    for (let i = 0; i < 4; i++) {
      const t = 0.406 + i * 0.046
      add(
        'apical-window-' + i,
        spot(map, t, rim(t) - 0.014, 0.011, 0.032, 0.002),
        i % 2 ? c.spot : c.gleam,
        inkOnly ? c.ink : undefined,
        0.25,
      )
    }
}

function morpho(map: MapWing, fore: boolean, c: WingColors, inkOnly: boolean, add: Add) {
  const rim = (t: number) =>
    0.94 - 0.06 * Math.sin(Math.PI * t) - (fore ? 0.045 * Math.exp(-((t - 0.52) ** 2) / 0.018) : 0)
  add('ground', strip(map, 0, 1, fixed(0.01), rim), c.shade, inkOnly ? c.ink : undefined, 0.34)
  if (!inkOnly) {
    const stops: [number, string][] = [
      [0, c.shade],
      [0.18, c.base],
      [0.39, c.sun],
      [0.56, blend(c.gleam, c.sun, 0.45)],
      [0.71, c.sun],
      [0.84, c.mid],
      [1, c.base],
    ]
    const arc = (r: number) => (t: number) =>
      rim(t) * (r + 0.11 * Math.sin(Math.PI * r) * Math.sin(4.8 * t + (fore ? 0.1 : 1)))
    for (let i = 0; i < 28; i++) {
      add(
        'structural-blue-' + i,
        strip(map, 0, 1, arc(i / 28), arc(Math.min(1, (i + 1.08) / 28))),
        ramp(stops, (i + 0.5) / 28),
      )
    }
    for (let ray = 0; ray < 12; ray++)
      for (let i = 0; i < 5; i++) {
        const start = 0.15 + ray * 0.066 + 0.009 * Math.cos(i * 2),
          r = 0.23 + i * 0.12 + 0.035 * Math.cos(ray * 1.7)
        add(
          'scale-' + ray + '-' + i,
          sample(4, (u) => map(start + 0.01 * u, r + 0.006 * Math.sin(u * Math.PI))),
          undefined,
          blend(i % 2 ? c.gleam : c.base, c.sun, 0.45),
          0.19,
        )
      }
  }
  const cellPoint = (u: number): [number, number] => [
    0.335 + 0.311 * u,
    0.48 + 0.055 * Math.sin(Math.PI * u),
  ]
  for (let i = 0; i < 9; i++) {
    const tip = 0.18 + i * 0.093
    // The middle forewing veins branch from the discal crossvein; the others reach the wing joint.
    const [start, r0] = fore && i >= 2 && i <= 5 ? cellPoint((i - 2) / 3) : [tip * 0.79 + 0.065, 0.012]
    if (!inkOnly)
      add(
        'vein-sheen-' + i,
        vein(map, start + 0.004, tip + 0.005, r0, rim(tip), -0.025),
        undefined,
        c.gleam,
        0.24,
      )
    add(
      'vein-' + i,
      vein(map, start, tip, r0, rim(tip) + 0.007, -0.025),
      undefined,
      inkOnly ? c.ink : c.shade,
      inkOnly ? 0.3 : 0.42,
    )
  }
  if (fore) {
    add(
      'discal-crossvein',
      sample(20, (u) => map(...cellPoint(u))),
      undefined,
      inkOnly ? c.ink : c.shade,
      0.46,
    )
    for (const u of [0, 1]) {
      const [t, r] = cellPoint(u)
      add(
        'discal-rail-' + u,
        vein(map, t * 0.67 + 0.08, t, 0.012, r, 0.007),
        undefined,
        inkOnly ? c.ink : c.shade,
        0.43,
      )
    }
    for (let i = 0; i < 5; i++) {
      const t = 0.39 + i * 0.039
      add(
        'ivory-apex-' + i,
        spot(map, t, rim(t) + 0.045, 0.008, 0.013),
        c.spot,
        inkOnly ? c.ink : undefined,
        0.22,
      )
    }
  } else
    for (let i = 0; i < 9; i++) {
      const t = 0.22 + i * 0.075
      add(
        'edge-scale-' + i,
        spot(map, t, rim(t) + 0.019, 0.009, 0.01),
        inkOnly ? c.spot : c.mid,
        inkOnly ? c.ink : undefined,
        0.22,
      )
    }
}

function swallowtail(map: MapWing, fore: boolean, c: WingColors, inkOnly: boolean, add: Add) {
  const rim = (t: number) =>
    fore ? 0.91 - 0.1 * Math.exp(-((t - 0.58) ** 2) / 0.055) : 0.78 - 0.065 * Math.sin(Math.PI * t)
  add('ground', strip(map, 0, 1, fixed(0.01), rim), c.base, inkOnly ? c.ink : undefined, 0.34)
  if (!inkOnly) {
    const stops: [number, string][] = [
      [0, c.mid],
      [0.29, c.gleam],
      [0.62, c.sun],
      [1, c.base],
    ]
    for (let i = 0; i < 15; i++) {
      const arc = (r: number) => (t: number) =>
        rim(t) * (r + 0.09 * Math.sin(r * Math.PI) * Math.sin(5 * t))
      add(
        'butter-scales-' + i,
        strip(map, 0, 1, arc(i / 15), arc(Math.min(1, (i + 1.05) / 15))),
        ramp(stops, (i + 0.5) / 15),
      )
    }
    for (let k = 0; k < 11; k++)
      for (let j = 0; j < 4; j++) {
        const t = 0.16 + 0.069 * k + 0.012 * Math.sin(j + k),
          r = 0.24 + 0.128 * j + 0.029 * Math.cos(k * 1.7 + j)
        add('dusting-' + k + '-' + j, spot(map, t, r, 0.004, 0.008), blend(c.gleam, c.base, 0.35))
      }
  }
  if (fore) {
    // Black costal bars taper away from the leading edge and stop before the hind margin.
    for (const [i, [t, r, reach]] of [
      [0.24, 0.51, 0.6],
      [0.34, 0.6, 0.65],
      [0.44, 0.68, 0.71],
    ].entries()) {
      const a = sample(25, (u) =>
        map(interpolate(t, reach, u), interpolate(0.96, r, u) - 0.067 * Math.sin(u * Math.PI)),
      )
      const b = sample(25, (u) =>
        map(interpolate(reach, t - 0.066, u), interpolate(r, 0.97, u) + 0.035 * Math.sin(u * Math.PI)),
      )
      add('tiger-bar-' + i, [...a, ...b], inkOnly ? '#FFFFFF' : c.ink, inkOnly ? c.ink : undefined, 0.32)
    }
  }
  for (let i = 0; i < (fore ? 7 : 8); i++) {
    const t = 0.24 + i * (fore ? 0.105 : 0.095)
    add(
      'vein-' + i,
      vein(map, t * 0.67 + 0.07, t, 0.012, rim(t) + 0.005, 0.013),
      undefined,
      c.ink,
      inkOnly ? 0.3 : fore ? 0.52 : 0.72,
    )
  }
  const amount = fore ? 10 : 9
  for (let i = 0; i < amount; i++) {
    const t = (fore ? 0.415 : 0.175) + i * (fore ? 0.055 : 0.081)
    const r = rim(t)
    // Crescents follow the black hindwing margin; a second row sits nearer its scalloped edge.
    const cresc = (center: number, wide: number, deep: number) => [
      ...sample(14, (u) => map(t + wide * (u - 0.5), center + deep * Math.sin(Math.PI * u))),
      ...sample(14, (u) =>
        map(t + wide * (0.5 - u), center + deep * 0.16 * Math.sin(Math.PI * u) - 0.006),
      ),
    ]
    add(
      'crescent-' + i,
      cresc(r + (1 - r) * (fore ? 0.45 : 0.34), fore ? 0.038 : 0.056, fore ? 0.041 : 0.059),
      fore ? c.gleam : c.spot,
      inkOnly ? c.ink : undefined,
      0.24,
    )
    if (!fore)
      add(
        'yellow-moon-' + i,
        cresc(r + (1 - r) * 0.74, 0.05, 0.034),
        c.sun,
        inkOnly ? c.ink : undefined,
        0.22,
      )
  }
  if (!fore) {
    const t = 0.84
    add('red-eyespot-rim', spot(map, t, 0.735, 0.043, 0.073), c.ink)
    add('red-eyespot', spot(map, t, 0.735, 0.029, 0.05), c.blush, inkOnly ? c.ink : undefined, 0.22)
    add('eyespot-glint', spot(map, t - 0.008, 0.721, 0.012, 0.011), c.gleam)
  }
}

export function wingArt(
  model: WorkshopModel,
  appearance: string,
  span: number,
  shape: ReturnType<typeof wingShape>,
): Line[] {
  const c = model.palettes[appearance as keyof typeof model.palettes]
  if (!c) throw Error('Unknown workshop appearance')
  const inkOnly = appearance === 'coloring'
  const lines: Line[] = [
    {
      id: 'silhouette',
      points: shape.outline.map((p) => toPaper(p, span)),
      closed: true,
      fill: inkOnly ? '#FFFFFF' : c.ink,
      stroke: c.ink,
      weight: 0.44,
    },
  ]
  const painters = { monarch, morpho, swallowtail }
  for (const side of [-1, 1]) {
    for (const lobe of ['hind', 'fore'] as const) {
      const fore = lobe === 'fore'
      const origin = fore ? model.geometry.fore_origin : model.geometry.hind_origin
      const map = surface(shape[lobe], origin, fore)
      const add: Add = (name, points, fill, stroke, weight = 0) => {
        lines.push({
          id: (side < 0 ? 'left-' : 'right-') + lobe + '-' + name,
          points: points.map((p) => toPaper(p, span, side)),
          closed: !!fill,
          fill,
          stroke,
          weight,
        })
      }
      painters[model.species](map, fore, c, inkOnly, add)
    }
  }
  const g = model.geometry,
    thorax = g.fore_root_y + 5
  const art = (id: string, points: Point[], fill?: string, stroke?: string, weight = 0) => {
    lines.push({ id, points: points.map((p) => toPaper(p, span)), closed: !!fill, fill, stroke, weight })
  }
  const bodyInk = inkOnly ? '#FFFFFF' : blend(c.ink, '#000000', 0.22)
  const abdomen = curves(
    [0, thorax],
    [
      [5.5, thorax + 3, 5.3, g.hind_root_y + 2, 0, g.abdomen_y - 2],
      [-5.3, g.hind_root_y + 2, -5.5, thorax + 3, 0, thorax],
    ],
  )
  art('abdomen', abdomen, bodyInk, c.ink, 0.37)
  for (let i = 0; i < 5; i++) {
    const y = thorax + 10 + i * 5,
      width = 3.6 - i * 0.42
    art(
      'abdomen-segment-' + i,
      curves([-width, y], [[-0.7, y + 0.9, 0.7, y + 0.9, width, y]]),
      undefined,
      inkOnly ? c.ink : blend(c.ink, c.sun, 0.62),
      0.48,
    )
  }
  art('thorax', ellipse(0, thorax, 4.3, 7.6), bodyInk, c.ink, 0.35)
  art('head', ellipse(0, thorax - 8.8, 3.6, 3.65), bodyInk, c.ink, 0.35)
  for (const side of [-1, 1]) {
    const mirror = (p: Point): Point => [p[0] * side, p[1]]
    art(
      'antenna-' + side,
      curves([1.55, thorax - 11], [[3, thorax - 14, 4.4, g.nose_y + 9, 3.7, g.nose_y + 5]]).map(mirror),
      undefined,
      inkOnly ? c.ink : c.sun,
      0.52,
    )
    art('antenna-club-' + side, ellipse(side * 3.7, g.nose_y + 5, 0.62, 1.55), inkOnly ? c.ink : c.sun)
    art(
      'thorax-stripe-' + side,
      curves(
        [side * 1.8, thorax - 4.8],
        [[side * 3.1, thorax - 1.7, side * 2.5, thorax + 3, side * 1.2, thorax + 5.1]],
      ),
      undefined,
      inkOnly ? c.ink : c.sun,
      0.58,
    )
    art('eye-' + side, ellipse(side * 2.3, thorax - 9.1, 0.62, 0.83), inkOnly ? c.ink : c.spot)
    if (model.species === 'monarch') {
      for (const [i, [x, y]] of [
        [2.6, -5.7],
        [3.0, -2.2],
        [2.8, 1.8],
        [2.1, 4.8],
      ].entries())
        art(
          'thorax-milkspot-' + side + '-' + i,
          ellipse(side * x, thorax + y, 0.38, 0.54),
          inkOnly ? c.ink : c.spot,
        )
    }
  }
  return lines
}
`,"/packages/geometry/workshop-models.ts":`import type { Point } from './butterfly.ts'

export type Species = 'monarch' | 'morpho' | 'swallowtail'
export type Segment = [number, number, number, number, number, number]
export type WorkshopParameters = { span_mm: number; left_trim_deg: number; right_trim_deg: number }
export type WingColors = {
  ink: string
  shade: string
  base: string
  mid: string
  sun: string
  gleam: string
  spot: string
  blush: string
}
export type Shape = {
  // x is a percentage of half-span. y is full-size paper millimetres from the drawing datum.
  nose_y: number
  abdomen_y: number
  root_x: number
  fore_root_y: number
  hind_root_y: number
  fore_edge: Segment[]
  hind_edge: Segment[]
  fore_origin: Point
  hind_origin: Point
  tab_x: [number, number]
  tab_depth_mm: number
  clip_rear_from_nose_mm: number
  target_dihedral_deg: number
}

const definition = (
  name: string,
  unit: 'mm' | 'degrees',
  minimum: number,
  maximum: number,
  step: number,
  description: string,
) => ({ name, unit, minimum, maximum, step, description })
const parameter_definitions = [
  definition(
    'span_mm',
    'mm',
    148,
    184,
    2,
    'Width between the two cut wingtips. Chord and body length stay fixed.',
  ),
  definition(
    'left_trim_deg',
    'degrees',
    -12,
    12,
    2,
    'Left trailing tab angle from its own wing. Positive bends up, negative down. Look forward from the tail.',
  ),
  definition(
    'right_trim_deg',
    'degrees',
    -12,
    12,
    2,
    'Right trailing tab angle from its own wing. Positive bends up, negative down. Look forward from the tail.',
  ),
]
const appearances = [
  {
    appearance_id: 'natural',
    title: 'Field colors',
    ink_usage: 'full',
    description: 'Colors and markings inspired by the real butterfly.',
  },
  {
    appearance_id: 'carnival',
    title: 'Carnival',
    ink_usage: 'full',
    description: 'Candy-bright wings with a contrasting accent.',
  },
  {
    appearance_id: 'twilight',
    title: 'Twilight',
    ink_usage: 'full',
    description: 'Jewel tones and luminous pale markings.',
  },
  {
    appearance_id: 'coloring',
    title: 'Color your own',
    ink_usage: 'low',
    description: 'White wing cells with printable outlines to color by hand.',
  },
]

function colors(
  ink: string,
  shade: string,
  base: string,
  mid: string,
  sun: string,
  gleam: string,
  spot: string,
  blush: string,
): WingColors {
  return { ink, shade, base, mid, sun, gleam, spot, blush }
}
const coloring = colors(
  '#4D4351',
  '#FFFFFF',
  '#FFFFFF',
  '#FFFFFF',
  '#FFFFFF',
  '#FFFFFF',
  '#FFFFFF',
  '#FFFFFF',
)
const shared = {
  baseline_revision: 'w1',
  units: 'mm',
  parameter_definitions,
  appearance_id: 'natural',
  appearances,
  rights: {
    license_expression: 'CERN-OHL-W-2.0',
    license_url: 'https://spdx.org/licenses/CERN-OHL-W-2.0.html',
    attribution:
      'Open Flight contributors. Original paper airframes under CERN-OHL-W-2.0. Wing artwork and learning text under CC BY-SA 4.0.',
    status: 'original_with_license',
  },
}
type AirframeInput = {
  species: Species
  name: string
  span: number
  geometry: Shape
  palettes: Record<'natural' | 'carnival' | 'twilight', WingColors>
}
function airframe({ species, name, span, geometry, palettes }: AirframeInput) {
  return {
    ...shared,
    model: 'butterfly-' + species,
    species,
    name,
    geometry,
    parameters: { span_mm: span, left_trim_deg: 0, right_trim_deg: 0 },
    palettes: { ...palettes, coloring },
  }
}
export type WorkshopModel = ReturnType<typeof airframe>

export const workshopModels: WorkshopModel[] = [
  airframe({
    species: 'monarch',
    name: 'Monarch',
    span: 172,
    geometry: {
      nose_y: 9,
      abdomen_y: 84,
      root_x: 6,
      fore_root_y: 25,
      hind_root_y: 69,
      fore_origin: [6.2, 36.5],
      hind_origin: [6.2, 37.6],
      fore_edge: [
        [21, 21, 47, 13, 65, 8],
        [79, 3.5, 90, 0.8, 94, 2],
        [98, 3, 100, 7, 100, 12],
        [100, 22, 95, 29, 87, 35],
        [76, 43, 64, 47, 54, 50],
      ],
      hind_edge: [
        [62, 48, 73, 46, 78, 51],
        [83, 57, 75, 67, 67, 73],
        [58, 80, 49, 84, 39, 83],
        [26, 83, 14, 73, 6, 69],
      ],
      tab_x: [28, 51],
      tab_depth_mm: 10,
      clip_rear_from_nose_mm: 17,
      target_dihedral_deg: 12,
    },
    palettes: {
      natural: colors(
        '#23192C',
        '#9B3625',
        '#FF7916',
        '#F65B1B',
        '#FFAF29',
        '#FFE174',
        '#FFF6CF',
        '#E8553D',
      ),
      carnival: colors(
        '#3C1943',
        '#9B285D',
        '#F04685',
        '#F8466F',
        '#FF9870',
        '#FFE78F',
        '#FFF9E0',
        '#48D6BC',
      ),
      twilight: colors(
        '#261D49',
        '#543469',
        '#A86BED',
        '#8851C6',
        '#DE9CED',
        '#FFD09C',
        '#FFF1CB',
        '#EF91B7',
      ),
    },
  }),
  airframe({
    species: 'morpho',
    name: 'Blue Morpho',
    span: 160,
    geometry: {
      nose_y: 8,
      abdomen_y: 94,
      root_x: 6,
      fore_root_y: 25,
      hind_root_y: 79,
      fore_origin: [6.3, 40],
      hind_origin: [6.3, 41.4],
      fore_edge: [
        [20, 18.5, 34, 12, 53, 7],
        [69, 2, 87, 0, 94, 5],
        [98, 8, 100, 18, 100, 26],
        [100, 39, 93, 48, 80, 51],
        [75, 53, 70, 54.5, 68, 55.5],
      ],
      hind_edge: [
        [77, 54.5, 85, 54, 89, 59],
        [97, 70, 89, 81, 78, 87],
        [64, 95, 48, 100, 35, 96],
        [20, 92, 12, 86, 6, 79],
      ],
      tab_x: [32, 57],
      tab_depth_mm: 12,
      clip_rear_from_nose_mm: 18,
      target_dihedral_deg: 16,
    },
    palettes: {
      natural: colors(
        '#192840',
        '#2147A1',
        '#1558DB',
        '#337FF7',
        '#18BFEB',
        '#66F4F3',
        '#F4F5DD',
        '#3EEDFA',
      ),
      carnival: colors(
        '#322B58',
        '#6744AE',
        '#8157EF',
        '#A66DF4',
        '#70DED8',
        '#BAFBE3',
        '#FFF4E5',
        '#C9FF9E',
      ),
      twilight: colors(
        '#211F4B',
        '#3C3989',
        '#525AD3',
        '#777DEF',
        '#5AC6CB',
        '#ADFFE0',
        '#FEF0CA',
        '#79EBD6',
      ),
    },
  }),
  airframe({
    species: 'swallowtail',
    name: 'Swallowtail',
    span: 180,
    geometry: {
      nose_y: 9.5,
      abdomen_y: 81,
      root_x: 6,
      fore_root_y: 25,
      hind_root_y: 69,
      fore_origin: [6.25, 36],
      hind_origin: [6.25, 37.4],
      fore_edge: [
        [26, 21, 56, 10, 80, 5],
        [90, 2, 96, 0.7, 100, 1.5],
        [100, 7, 95, 17, 91, 22],
        [88, 24, 88, 27, 86, 29],
        [81, 30, 80, 33, 78, 35],
        [73, 36, 71, 39, 68, 41],
        [62, 42, 59, 45, 51, 48],
      ],
      hind_edge: [
        [63, 44, 76, 44, 80, 49],
        [80, 54, 78, 57, 74, 60],
        [71, 59, 70, 62, 68, 65],
        [64, 64, 63, 67, 61, 69],
        [60, 75, 59, 88, 56, 92],
        [54, 94, 52, 91, 52.8, 88],
        [54, 81, 53, 75, 51, 74],
        [47, 73, 47, 77, 44, 78],
        [40, 76, 38, 81, 34, 81],
        [30, 80, 28, 83, 25, 82],
        [17, 81, 10, 75, 6, 69],
      ],
      tab_x: [21, 41],
      tab_depth_mm: 9,
      clip_rear_from_nose_mm: 17,
      target_dihedral_deg: 10,
    },
    palettes: {
      natural: colors(
        '#24243C',
        '#B98229',
        '#FFDB3A',
        '#F1BB32',
        '#FFE766',
        '#FFF6A0',
        '#42C8D3',
        '#FC6F44',
      ),
      carnival: colors(
        '#43233D',
        '#BD6744',
        '#FF8340',
        '#FF9E52',
        '#FFC46A',
        '#FFE3A0',
        '#50E3CE',
        '#EA4B81',
      ),
      twilight: colors(
        '#271E4B',
        '#7650AA',
        '#BE92E8',
        '#A479DE',
        '#D8B5F3',
        '#EFD7FD',
        '#7DDBE5',
        '#FF9E8F',
      ),
    },
  }),
]
`,"/designs/butterfly-001/model.json":`{
  "model": "butterfly-001",
  "baseline_revision": "b1",
  "name": "Butterfly Glider",
  "units": "mm",
  "parameters": { "span_mm": 172 },
  "parameter_definitions": [
    { "name": "span_mm", "unit": "mm", "minimum": 148, "maximum": 184, "step": 2, "description": "Width of the flat cut outline. These bounds fit both sheets. Flight performance is unmeasured." }
  ],
  "appearance_id": "blank",
  "appearances": [
    { "appearance_id": "blank", "title": "Drawing paper", "ink_usage": "low", "description": "White wings with construction marks." },
    { "appearance_id": "meadow", "title": "Meadow", "ink_usage": "full", "description": "Mint and deep teal with original wing patches." },
    { "appearance_id": "apricot", "title": "Apricot", "ink_usage": "full", "description": "Warm peach and brick with the same cut outline." }
  ],
  "half_span_mm": 86,
  "half_outline_start": [0, 0],
  "half_outline_segments": [
    [2, 0, 4, 0, 6, 0], [6, 5, 6, 11, 6, 16],
    [21, 13, 48, 0, 67, 3], [77, 4, 86, 13, 86, 24],
    [86, 38, 70, 48, 48, 52], [59, 55, 69, 66, 66, 75],
    [63, 89, 47, 96, 35, 91], [22, 86, 13, 77, 6, 76],
    [6, 83, 5, 92, 3, 94], [2, 95, 1, 95, 0, 95]
  ],
  "root_x_mm": 6,
  "root_fold_y_mm": [16, 76],
  "clip_stations_mm_from_nose": { "A": 16, "B": 22 },
  "trim_segment_mm": [[29, 83], [44, 88]],
  "material_hypothesis": "One unlaminated sheet of plain copier paper, nominally 90 g/m² if available, and one small blunt paper clip. Record actual stock and clip.",
  "rights": {
    "license_expression": "CERN-OHL-W-2.0",
    "license_url": "https://spdx.org/licenses/CERN-OHL-W-2.0.html",
    "attribution": "Open Flight contributors, original Butterfly Glider b1. Wing artwork and learning text: CC BY-SA 4.0.",
    "status": "original_with_license"
  }
}
`,"/packages/field-guide/species.json":`[
  {
    "id": "monarch",
    "scientific_name": "Danaus plexippus",
    "photo": {
      "url": "https://pixabay.com/photos/monarch-butterfly-pink-flowers-60824/",
      "creator": "JamesDeMers",
      "local_path": "/assets/field-guide/monarch.jpg"
    },
    "natural_history": {
      "url": "https://www.fws.gov/species/monarch-danaus-plexippus",
      "source": "U.S. Fish & Wildlife Service"
    },
    "en": {
      "common_name": "Monarch",
      "observation": "Follow a black vein through the orange wing all the way to the edge. The dark rim has two rows of tiny white spots. Look for both details on the paper wings.",
      "flight_question": "Does this long-winged glider travel farther than the broad-winged morpho when you release both the same way?",
      "photo_alt": "An orange and black monarch hangs from pink flowers with its spotted wing edges folded together.",
      "steps": [
        {
          "id": "scale",
          "title": "Check the print size",
          "body": "Gather paper, scissors, a ruler and one small blunt paper clip. Print the flight sheet at 100% or Actual size. Measure the 50 mm bar. If it is longer or shorter, check the print setting.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Cut the outline and tab slits",
          "body": "Cut around the solid outside edge. Follow the tips of the long front wings around to the rounded back wings. Cut the two short solid lines beside each back tab. Stop at the dotted hinge so each tab stays attached. Ask for help with the small cuts.",
          "diagram": "/assets/field-guide/cut-monarch.svg"
        },
        {
          "id": "fold",
          "title": "Lift both wings",
          "body": "Point the nose away, printed side up. Keep the middle strip flat on the table and lift both wings along the long dashed lines. From behind, hold a ruler upright next to the outermost point of each wing. Match both heights to the millimetre target on your sheet (12°).",
          "diagram": "/assets/field-guide/fold-monarch.svg"
        },
        {
          "id": "clip",
          "title": "Balance the nose",
          "body": "Slide one small paper clip over the front of the middle strip. Stop when the back end reaches the cross. Keep that clip in place while you compare wing settings.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Set the little back tabs",
          "body": "Point the nose away from you. Left and right are now your left and right. Bend each tab at its dotted line to match your sheet. Positive angles lift it above the wing, negative angles bend it below, and 0° leaves it flat.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Try a gentle glide",
          "body": "Find a clear space. Hold the middle strip, keep the nose level and give a gentle push. Try five glides with flat tabs. Change only one tab, then make five more from the same place and height. Mark the first landing each time.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    },
    "ru": {
      "common_name": "Монарх",
      "observation": "Проследи за чёрной жилкой от середины оранжевого крыла до самого края. На тёмной кайме два ряда белых точек. Найди и жилки, и точки на бумажных крыльях.",
      "flight_question": "Какая модель пролетит дальше при одинаковом запуске — длиннокрылый монарх или ширококрылый морфо?",
      "photo_alt": "Оранжево-чёрный монарх сидит на розовых цветках. На сложенных крыльях видна кайма в белую крапинку.",
      "steps": [
        {
          "id": "scale",
          "title": "Проверь масштаб",
          "body": "Приготовь бумагу, ножницы, линейку и одну небольшую скрепку с закруглёнными концами. Напечатай выкройку в масштабе 100%. Измерь отрезок 50 мм. Если длина другая, проверь настройки печати.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Вырежи контур и надрежь язычки",
          "body": "Вырежи бабочку по внешней сплошной линии. Обведи ножницами кончики длинных передних крыльев, затем округлые задние крылья. По бокам каждого заднего язычка сделай два коротких надреза по сплошным линиям. Остановись у линии из точек, чтобы язычок остался на крыле. Если трудно, позови взрослого.",
          "diagram": "/assets/field-guide/cut-monarch.svg"
        },
        {
          "id": "fold",
          "title": "Приподними оба крыла",
          "body": "Положи бабочку рисунком вверх, носом от себя. Прижми среднюю полоску к столу и подними оба крыла по длинным штриховым линиям. Смотри сзади: поставь линейку вертикально рядом с самым дальним краем каждого крыла. Сверь обе высоты с отметкой в миллиметрах на выкройке (12°).",
          "diagram": "/assets/field-guide/fold-monarch.svg"
        },
        {
          "id": "clip",
          "title": "Надень скрепку на нос",
          "body": "Надень небольшую скрепку спереди на среднюю полоску. Её задний конец должен дойти до крестика. Пока сравниваешь положения язычков, оставляй скрепку на месте.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Настрой задние язычки",
          "body": "Разверни бабочку носом от себя. Теперь слева и справа — как у тебя. Согни каждый язычок по линии из точек на угол, указанный на выкройке. Плюс означает вверх от крыла, минус — вниз, а 0° — вровень с крылом.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Запусти планёр",
          "body": "Найди свободное место. Возьми планёр за среднюю полоску, держи нос горизонтально и мягко толкни вперёд. Сделай пять запусков с ровными язычками. Отогни только один язычок и сделай ещё пять запусков с того же места и высоты. Каждый раз отмечай место первого касания.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    },
    "trim_reference": {
      "url": "https://www.nasa.gov/pdf/205703main_Delta_Wing_Glider.pdf",
      "source": "NASA · Delta Wing Glider"
    },
    "es": {
      "common_name": "Monarca",
      "observation": "Sigue una vena negra del ala naranja hasta el borde. En el borde oscuro hay dos filas de puntitos blancos. Busca estos detalles en las alas de papel.",
      "flight_question": "Si los lanzas igual, ¿planea más lejos la monarca de alas largas o el morfo de alas anchas?",
      "photo_alt": "Mariposa monarca naranja y negra sobre flores rosas, con puntitos blancos en los bordes de las alas.",
      "steps": [
        {
          "id": "scale",
          "title": "Comprueba el tamaño de impresión",
          "body": "Prepara papel, tijeras, una regla y un clip pequeño con extremos redondeados. Imprime al 100 % o en «Tamaño real». La línea debe medir 50 mm. Si mide otra cosa, corrige el ajuste y vuelve a imprimir.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Recorta el contorno y los cortes cortos",
          "body": "Recorta por el borde continuo. Haz los dos cortes cortos de cada aleta de cola. Para al llegar a los puntos y deja esa línea unida al ala. Pide ayuda con los cortes pequeños.",
          "diagram": "/assets/field-guide/cut-monarch.svg"
        },
        {
          "id": "fold",
          "title": "Levanta las dos alas",
          "body": "Pon el lado impreso hacia arriba y la punta lejos de ti. Deja la franja central plana sobre la mesa y levanta ambas alas por las líneas largas de trazos. Desde atrás, pon la regla de pie junto al extremo de cada ala. Iguala las dos alturas con la medida en milímetros de la hoja (12°).",
          "diagram": "/assets/field-guide/fold-monarch.svg"
        },
        {
          "id": "clip",
          "title": "Coloca el clip en la punta",
          "body": "Desliza el clip por la punta de la franja central. Para cuando el extremo de atrás llegue a la cruz. Deja el mismo clip en su sitio durante las pruebas.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Ajusta las aletas de cola",
          "body": "Apunta la punta lejos de ti y mira desde atrás. Así encuentras tu izquierda y tu derecha. Dobla cada aleta por los puntos según tu hoja. El signo + indica arriba del ala, el signo − indica abajo y 0° indica que queda plana.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Prueba un planeo suave",
          "body": "Busca un espacio despejado. Sujeta la franja central, mantén la punta a nivel y empuja suavemente hacia delante. Haz cinco planeos con las aletas planas. Cambia solo una aleta y haz otros cinco desde el mismo sitio y a la misma altura. Marca dónde toca el suelo por primera vez.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    }
  },
  {
    "id": "morpho",
    "scientific_name": "Morpho peleides",
    "photo": {
      "url": "https://pixabay.com/photos/blue-morpho-butterfly-morpho-peleides-947714/",
      "creator": "Meli1670",
      "local_path": "/assets/field-guide/morpho.jpg"
    },
    "natural_history": {
      "url": "https://www.cambridgebutterfly.com/mpeleides/",
      "source": "Cambridge Butterfly Conservatory"
    },
    "en": {
      "common_name": "Blue morpho",
      "observation": "See the dark rim around the blue? On a living morpho the blue flashes as the light changes. When its wings close, the brown undersides show a row of eyespots.",
      "flight_question": "Try the broad wings with both tabs flat. If one wing starts just a little lower, does the butterfly rock back toward level?",
      "photo_alt": "A blue morpho rests on a pale sign with its wings spread. Turquoise panels shine between dark veins and rims.",
      "steps": [
        {
          "id": "scale",
          "title": "Check the print size",
          "body": "Gather paper, scissors, a ruler and one small blunt paper clip. Print the flight sheet at 100% or Actual size. Measure the 50 mm bar. If it is longer or shorter, check the print setting.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Cut the outline and tab slits",
          "body": "Cut around the solid outside edge. Turn the sheet as you cut around the broad, rounded wings. Cut the two short solid lines beside each back tab. Stop at the dotted hinge so each tab stays attached. Ask for help with the small cuts.",
          "diagram": "/assets/field-guide/cut-morpho.svg"
        },
        {
          "id": "fold",
          "title": "Lift both wings",
          "body": "Point the nose away, printed side up. Keep the middle strip flat on the table and lift both wings along the long dashed lines. From behind, hold a ruler upright next to the outermost point of each wing. Match both heights to the millimetre target on your sheet (16°).",
          "diagram": "/assets/field-guide/fold-morpho.svg"
        },
        {
          "id": "clip",
          "title": "Balance the nose",
          "body": "Slide one small paper clip over the front of the middle strip. Stop when the back end reaches the cross. Keep that clip in place while you compare wing settings.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Set the little back tabs",
          "body": "Point the nose away from you. Left and right are now your left and right. Bend each tab at its dotted line to match your sheet. Positive angles lift it above the wing, negative angles bend it below, and 0° leaves it flat.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Try a gentle glide",
          "body": "Find a clear space. Hold the middle strip, keep the nose level and give a gentle push. Try five glides with flat tabs. Change only one tab, then make five more from the same place and height. Mark the first landing each time.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    },
    "ru": {
      "common_name": "Голубой морфо",
      "observation": "Видишь тёмный край голубого крыла? У живого морфо синий цвет переливается на свету. Когда крылья складываются, видна коричневая изнанка с узором из глазков.",
      "flight_question": "Оставь оба язычка на широких крыльях ровными. Если при запуске одно крыло чуть ниже другого, выровняется ли модель в воздухе?",
      "photo_alt": "Голубой морфо раскрыл крылья на светлой табличке. Между тёмными жилками и каймой переливаются бирюзовые участки.",
      "steps": [
        {
          "id": "scale",
          "title": "Проверь масштаб",
          "body": "Приготовь бумагу, ножницы, линейку и одну небольшую скрепку с закруглёнными концами. Напечатай выкройку в масштабе 100%. Измерь отрезок 50 мм. Если длина другая, проверь настройки печати.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Вырежи контур и надрежь язычки",
          "body": "Вырежи бабочку по внешней сплошной линии. Поворачивай лист, пока вырезаешь широкие округлые крылья. По бокам каждого заднего язычка сделай два коротких надреза по сплошным линиям. Остановись у линии из точек, чтобы язычок остался на крыле. Если трудно, позови взрослого.",
          "diagram": "/assets/field-guide/cut-morpho.svg"
        },
        {
          "id": "fold",
          "title": "Приподними оба крыла",
          "body": "Положи бабочку рисунком вверх, носом от себя. Прижми среднюю полоску к столу и подними оба крыла по длинным штриховым линиям. Смотри сзади: поставь линейку вертикально рядом с самым дальним краем каждого крыла. Сверь обе высоты с отметкой в миллиметрах на выкройке (16°).",
          "diagram": "/assets/field-guide/fold-morpho.svg"
        },
        {
          "id": "clip",
          "title": "Надень скрепку на нос",
          "body": "Надень небольшую скрепку спереди на среднюю полоску. Её задний конец должен дойти до крестика. Пока сравниваешь положения язычков, оставляй скрепку на месте.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Настрой задние язычки",
          "body": "Разверни бабочку носом от себя. Теперь слева и справа — как у тебя. Согни каждый язычок по линии из точек на угол, указанный на выкройке. Плюс означает вверх от крыла, минус — вниз, а 0° — вровень с крылом.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Запусти планёр",
          "body": "Найди свободное место. Возьми планёр за среднюю полоску, держи нос горизонтально и мягко толкни вперёд. Сделай пять запусков с ровными язычками. Отогни только один язычок и сделай ещё пять запусков с того же места и высоты. Каждый раз отмечай место первого касания.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    },
    "trim_reference": {
      "url": "https://www.nasa.gov/pdf/205703main_Delta_Wing_Glider.pdf",
      "source": "NASA · Delta Wing Glider"
    },
    "es": {
      "common_name": "Morfo azul",
      "observation": "Fíjate en el borde oscuro alrededor del azul. En el morfo vivo el brillo azul cambia con la luz. Con las alas cerradas se ven manchas redondas en la cara marrón.",
      "flight_question": "Si un ala baja al salir, ¿se endereza el morfo durante el planeo?",
      "photo_alt": "Mariposa morfo con las alas azules abiertas y un borde oscuro.",
      "steps": [
        {
          "id": "scale",
          "title": "Comprueba el tamaño de impresión",
          "body": "Prepara papel, tijeras, una regla y un clip pequeño con extremos redondeados. Imprime al 100 % o en «Tamaño real». La línea debe medir 50 mm. Si mide otra cosa, corrige el ajuste y vuelve a imprimir.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Recorta el contorno y los cortes cortos",
          "body": "Recorta por el borde continuo. Haz los dos cortes cortos de cada aleta de cola. Para al llegar a los puntos y deja esa línea unida al ala. Pide ayuda con los cortes pequeños.",
          "diagram": "/assets/field-guide/cut-morpho.svg"
        },
        {
          "id": "fold",
          "title": "Levanta las dos alas",
          "body": "Pon el lado impreso hacia arriba y la punta lejos de ti. Deja la franja central plana sobre la mesa y levanta ambas alas por las líneas largas de trazos. Desde atrás, pon la regla de pie junto al extremo de cada ala. Iguala las dos alturas con la medida en milímetros de la hoja (16°).",
          "diagram": "/assets/field-guide/fold-morpho.svg"
        },
        {
          "id": "clip",
          "title": "Coloca el clip en la punta",
          "body": "Desliza el clip por la punta de la franja central. Para cuando el extremo de atrás llegue a la cruz. Deja el mismo clip en su sitio durante las pruebas.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Ajusta las aletas de cola",
          "body": "Apunta la punta lejos de ti y mira desde atrás. Así encuentras tu izquierda y tu derecha. Dobla cada aleta por los puntos según tu hoja. El signo + indica arriba del ala, el signo − indica abajo y 0° indica que queda plana.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Prueba un planeo suave",
          "body": "Busca un espacio despejado. Sujeta la franja central, mantén la punta a nivel y empuja suavemente hacia delante. Haz cinco planeos con las aletas planas. Cambia solo una aleta y haz otros cinco desde el mismo sitio y a la misma altura. Marca dónde toca el suelo por primera vez.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    }
  },
  {
    "id": "swallowtail",
    "scientific_name": "Papilio machaon",
    "photo": {
      "url": "https://pixabay.com/photos/macaon-papilio-machaon-butterfly-1710213/",
      "creator": "makamuki0",
      "local_path": "/assets/field-guide/swallowtail.jpg"
    },
    "natural_history": {
      "url": "https://www.norfolkwildlifetrust.org.uk/wildlife-explorer/swallowtail",
      "source": "Norfolk Wildlife Trust"
    },
    "en": {
      "common_name": "Old World swallowtail",
      "observation": "Find the little tail on each back wing. Follow the row of blue marks beside it to the red spot. The black lines split the yellow front wings into patches.",
      "flight_question": "Which wing dips first when you lift one tab on this tapered glider? Flatten it and try the same bend on the other side.",
      "photo_alt": "A yellow and black swallowtail rests among yellow flowers. The scalloped hindwings have blue marks, red accents and long tails.",
      "steps": [
        {
          "id": "scale",
          "title": "Check the print size",
          "body": "Gather paper, scissors, a ruler and one small blunt paper clip. Print the flight sheet at 100% or Actual size. Measure the 50 mm bar. If it is longer or shorter, check the print setting.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Cut the outline and tab slits",
          "body": "Cut around the solid outside edge. Keep both narrow swallowtail tips attached as you cut. Cut the two short solid lines beside each back tab. Stop at the dotted hinge so each tab stays attached. Ask for help with the small cuts.",
          "diagram": "/assets/field-guide/cut-swallowtail.svg"
        },
        {
          "id": "fold",
          "title": "Lift both wings",
          "body": "Point the nose away, printed side up. Keep the middle strip flat on the table and lift both wings along the long dashed lines. From behind, hold a ruler upright next to the outermost point of each wing. Match both heights to the millimetre target on your sheet (10°).",
          "diagram": "/assets/field-guide/fold-swallowtail.svg"
        },
        {
          "id": "clip",
          "title": "Balance the nose",
          "body": "Slide one small paper clip over the front of the middle strip. Stop when the back end reaches the cross. Keep that clip in place while you compare wing settings.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Set the little back tabs",
          "body": "Point the nose away from you. Left and right are now your left and right. Bend each tab at its dotted line to match your sheet. Positive angles lift it above the wing, negative angles bend it below, and 0° leaves it flat.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Try a gentle glide",
          "body": "Find a clear space. Hold the middle strip, keep the nose level and give a gentle push. Try five glides with flat tabs. Change only one tab, then make five more from the same place and height. Mark the first landing each time.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    },
    "ru": {
      "common_name": "Махаон",
      "observation": "Найди хвостик на каждом заднем крыле. Рядом тянется ряд синих пятнышек и виднеется красное пятно. Чёрные линии делят жёлтые передние крылья на ячейки.",
      "flight_question": "Какое крыло опустится первым, если отогнуть один язычок вверх? Расправь его и повтори опыт с другой стороны.",
      "photo_alt": "Жёлто-чёрный махаон сидит среди жёлтых цветов. На фигурном крае задних крыльев видны хвостики, синие и красные пятнышки.",
      "steps": [
        {
          "id": "scale",
          "title": "Проверь масштаб",
          "body": "Приготовь бумагу, ножницы, линейку и одну небольшую скрепку с закруглёнными концами. Напечатай выкройку в масштабе 100%. Измерь отрезок 50 мм. Если длина другая, проверь настройки печати.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Вырежи контур и надрежь язычки",
          "body": "Вырежи бабочку по внешней сплошной линии. Осторожно обойди ножницами оба узких хвостика махаона. По бокам каждого заднего язычка сделай два коротких надреза по сплошным линиям. Остановись у линии из точек, чтобы язычок остался на крыле. Если трудно, позови взрослого.",
          "diagram": "/assets/field-guide/cut-swallowtail.svg"
        },
        {
          "id": "fold",
          "title": "Приподними оба крыла",
          "body": "Положи бабочку рисунком вверх, носом от себя. Прижми среднюю полоску к столу и подними оба крыла по длинным штриховым линиям. Смотри сзади: поставь линейку вертикально рядом с самым дальним краем каждого крыла. Сверь обе высоты с отметкой в миллиметрах на выкройке (10°).",
          "diagram": "/assets/field-guide/fold-swallowtail.svg"
        },
        {
          "id": "clip",
          "title": "Надень скрепку на нос",
          "body": "Надень небольшую скрепку спереди на среднюю полоску. Её задний конец должен дойти до крестика. Пока сравниваешь положения язычков, оставляй скрепку на месте.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Настрой задние язычки",
          "body": "Разверни бабочку носом от себя. Теперь слева и справа — как у тебя. Согни каждый язычок по линии из точек на угол, указанный на выкройке. Плюс означает вверх от крыла, минус — вниз, а 0° — вровень с крылом.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Запусти планёр",
          "body": "Найди свободное место. Возьми планёр за среднюю полоску, держи нос горизонтально и мягко толкни вперёд. Сделай пять запусков с ровными язычками. Отогни только один язычок и сделай ещё пять запусков с того же места и высоты. Каждый раз отмечай место первого касания.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    },
    "trim_reference": {
      "url": "https://www.nasa.gov/pdf/205703main_Delta_Wing_Glider.pdf",
      "source": "NASA · Delta Wing Glider"
    },
    "es": {
      "common_name": "Macaón",
      "observation": "Busca las dos colas delgadas y las franjas oscuras sobre las alas amarillas. Busca los mismos detalles en la figura de papel.",
      "flight_question": "Si levantas una sola aleta de cola, ¿qué ala baja primero?",
      "photo_alt": "Mariposa amarilla con marcas negras y dos colas delgadas.",
      "steps": [
        {
          "id": "scale",
          "title": "Comprueba el tamaño de impresión",
          "body": "Prepara papel, tijeras, una regla y un clip pequeño con extremos redondeados. Imprime al 100 % o en «Tamaño real». La línea debe medir 50 mm. Si mide otra cosa, corrige el ajuste y vuelve a imprimir.",
          "diagram": "/assets/field-guide/scale.svg"
        },
        {
          "id": "cut",
          "title": "Recorta el contorno y los cortes cortos",
          "body": "Recorta por el borde continuo. Haz los dos cortes cortos de cada aleta de cola. Para al llegar a los puntos y deja esa línea unida al ala. Pide ayuda con los cortes pequeños.",
          "diagram": "/assets/field-guide/cut-swallowtail.svg"
        },
        {
          "id": "fold",
          "title": "Levanta las dos alas",
          "body": "Pon el lado impreso hacia arriba y la punta lejos de ti. Deja la franja central plana sobre la mesa y levanta ambas alas por las líneas largas de trazos. Desde atrás, pon la regla de pie junto al extremo de cada ala. Iguala las dos alturas con la medida en milímetros de la hoja (10°).",
          "diagram": "/assets/field-guide/fold-swallowtail.svg"
        },
        {
          "id": "clip",
          "title": "Coloca el clip en la punta",
          "body": "Desliza el clip por la punta de la franja central. Para cuando el extremo de atrás llegue a la cruz. Deja el mismo clip en su sitio durante las pruebas.",
          "diagram": "/assets/field-guide/clip.svg"
        },
        {
          "id": "trim",
          "title": "Ajusta las aletas de cola",
          "body": "Apunta la punta lejos de ti y mira desde atrás. Así encuentras tu izquierda y tu derecha. Dobla cada aleta por los puntos según tu hoja. El signo + indica arriba del ala, el signo − indica abajo y 0° indica que queda plana.",
          "diagram": "/assets/field-guide/trim.svg"
        },
        {
          "id": "launch",
          "title": "Prueba un planeo suave",
          "body": "Busca un espacio despejado. Sujeta la franja central, mantén la punta a nivel y empuja suavemente hacia delante. Haz cinco planeos con las aletas planas. Cambia solo una aleta y haz otros cinco desde el mismo sitio y a la misma altura. Marca dónde toca el suelo por primera vez.",
          "diagram": "/assets/field-guide/launch.svg"
        }
      ]
    }
  }
]
`,"/node_modules/dejavu-fonts-ttf/LICENSE":`Fonts are (c) Bitstream (see below). DejaVu changes are in public domain.
Glyphs imported from Arev fonts are (c) Tavmjong Bah (see below)


Bitstream Vera Fonts Copyright
------------------------------

Copyright (c) 2003 by Bitstream, Inc. All Rights Reserved. Bitstream Vera is
a trademark of Bitstream, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of the fonts accompanying this license ("Fonts") and associated
documentation files (the "Font Software"), to reproduce and distribute the
Font Software, including without limitation the rights to use, copy, merge,
publish, distribute, and/or sell copies of the Font Software, and to permit
persons to whom the Font Software is furnished to do so, subject to the
following conditions:

The above copyright and trademark notices and this permission notice shall
be included in all copies of one or more of the Font Software typefaces.

The Font Software may be modified, altered, or added to, and in particular
the designs of glyphs or characters in the Fonts may be modified and
additional glyphs or characters may be added to the Fonts, only if the fonts
are renamed to names not containing either the words "Bitstream" or the word
"Vera".

This License becomes null and void to the extent applicable to Fonts or Font
Software that has been modified and is distributed under the "Bitstream
Vera" names.

The Font Software may be sold as part of a larger software package but no
copy of one or more of the Font Software typefaces may be sold by itself.

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT,
TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL BITSTREAM OR THE GNOME
FOUNDATION BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING
ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF
THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE
FONT SOFTWARE.

Except as contained in this notice, the names of Gnome, the Gnome
Foundation, and Bitstream Inc., shall not be used in advertising or
otherwise to promote the sale, use or other dealings in this Font Software
without prior written authorization from the Gnome Foundation or Bitstream
Inc., respectively. For further information, contact: fonts at gnome dot
org.

Arev Fonts Copyright
------------------------------

Copyright (c) 2006 by Tavmjong Bah. All Rights Reserved.

Permission is hereby granted, free of charge, to any person obtaining
a copy of the fonts accompanying this license ("Fonts") and
associated documentation files (the "Font Software"), to reproduce
and distribute the modifications to the Bitstream Vera Font Software,
including without limitation the rights to use, copy, merge, publish,
distribute, and/or sell copies of the Font Software, and to permit
persons to whom the Font Software is furnished to do so, subject to
the following conditions:

The above copyright and trademark notices and this permission notice
shall be included in all copies of one or more of the Font Software
typefaces.

The Font Software may be modified, altered, or added to, and in
particular the designs of glyphs or characters in the Fonts may be
modified and additional glyphs or characters may be added to the
Fonts, only if the fonts are renamed to names not containing either
the words "Tavmjong Bah" or the word "Arev".

This License becomes null and void to the extent applicable to Fonts
or Font Software that has been modified and is distributed under the 
"Tavmjong Bah Arev" names.

The Font Software may be sold as part of a larger software package but
no copy of one or more of the Font Software typefaces may be sold by
itself.

THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL
TAVMJONG BAH BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

Except as contained in this notice, the name of Tavmjong Bah shall not
be used in advertising or otherwise to promote the sale, use or other
dealings in this Font Software without prior written authorization
from Tavmjong Bah. For further information, contact: tavmjong @ free
. fr.

TeX Gyre DJV Math
-----------------
Fonts are (c) Bitstream (see below). DejaVu changes are in public domain.

Math extensions done by B. Jackowski, P. Strzelczyk and P. Pianowski
(on behalf of TeX users groups) are in public domain.

Letters imported from Euler Fraktur from AMSfonts are (c) American
Mathematical Society (see below).
Bitstream Vera Fonts Copyright
Copyright (c) 2003 by Bitstream, Inc. All Rights Reserved. Bitstream Vera
is a trademark of Bitstream, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of the fonts accompanying this license (“Fonts”) and associated
documentation
files (the “Font Software”), to reproduce and distribute the Font Software,
including without limitation the rights to use, copy, merge, publish,
distribute,
and/or sell copies of the Font Software, and to permit persons  to whom
the Font Software is furnished to do so, subject to the following
conditions:

The above copyright and trademark notices and this permission notice
shall be
included in all copies of one or more of the Font Software typefaces.

The Font Software may be modified, altered, or added to, and in particular
the designs of glyphs or characters in the Fonts may be modified and
additional
glyphs or characters may be added to the Fonts, only if the fonts are
renamed
to names not containing either the words “Bitstream” or the word “Vera”.

This License becomes null and void to the extent applicable to Fonts or
Font Software
that has been modified and is distributed under the “Bitstream Vera”
names.

The Font Software may be sold as part of a larger software package but
no copy
of one or more of the Font Software typefaces may be sold by itself.

THE FONT SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS
OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT,
TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL BITSTREAM OR THE GNOME
FOUNDATION
BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL,
SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN
ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR
INABILITY TO USE
THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.
Except as contained in this notice, the names of GNOME, the GNOME
Foundation,
and Bitstream Inc., shall not be used in advertising or otherwise to promote
the sale, use or other dealings in this Font Software without prior written
authorization from the GNOME Foundation or Bitstream Inc., respectively.
For further information, contact: fonts at gnome dot org.

AMSFonts (v. 2.2) copyright

The PostScript Type 1 implementation of the AMSFonts produced by and
previously distributed by Blue Sky Research and Y&Y, Inc. are now freely
available for general use. This has been accomplished through the
cooperation
of a consortium of scientific publishers with Blue Sky Research and Y&Y.
Members of this consortium include:

Elsevier Science IBM Corporation Society for Industrial and Applied
Mathematics (SIAM) Springer-Verlag American Mathematical Society (AMS)

In order to assure the authenticity of these fonts, copyright will be
held by
the American Mathematical Society. This is not meant to restrict in any way
the legitimate use of the fonts, such as (but not limited to) electronic
distribution of documents containing these fonts, inclusion of these fonts
into other public domain or commercial font collections or computer
applications, use of the outline data to create derivative fonts and/or
faces, etc. However, the AMS does require that the AMS copyright notice be
removed from any derivative versions of the fonts which have been altered in
any way. In addition, to ensure the fidelity of TeX documents using Computer
Modern fonts, Professor Donald Knuth, creator of the Computer Modern faces,
has requested that any alterations which yield different font metrics be
given a different name.

$Id$
`,"/content/en/butterfly-001/build.md":`# Build the Butterfly Glider

Use the sheet with your design ID, revision and source hash. These instructions fit the b1 generator and its supported spans. The printed outline is an experimental pattern.

1. Choose one sheet of plain copier paper. About 90 g/m² is a starting hypothesis. Record the stock you actually use, its thickness or stated weight if known, and the paper clip you select.
2. Print at actual size on the selected A4 or US Letter paper. Turn off “Fit to page”. Measure the 50 mm line with a separate ruler and record the reading. If it misses 50 mm by more than 0.5 mm, correct the print settings and reprint before building.
3. Cut only the solid outer silhouette. Leave the central strip and all the interior markings intact. Ask an adult to help with scissors if needed.
4. With the printed face up, crease each long dashed wing root so the tips rise equally above the flat body. For the first build, try raising each tip 8 mm above the tabletop while holding the body flat. Record the actual height. Leave the dotted trim guides flat.
5. Slide one small blunt paper clip onto the front edge of the central strip. Align the rear end of the clip with A, 16 mm from the nose. Check that it grips the strip without twisting a wing. If it slips at either station, record the fit and try another clip before starting a comparison.
6. Predict how moving the same clip from A to B, 22 mm from the nose, might affect where the glider first touches down. Use the same build, fold, grip and gentle level release for both settings. Record five attempts per setting, including dives, tumbles and invalid launches.

Record masses, release height and distances only when measured. Keep the print sheet, source hash and trial log together.

Original Open Flight learning text. © Open Flight. Free to read, print and copy for personal, family and classroom use; all other rights reserved.
`,"/content/ru/butterfly-001/build.md":`# Соберите планер-бабочку

На листе указаны идентификатор модели, версия и хеш исходника. Инструкция подходит для генератора b1 и доступных в нём вариантов размаха. Выкройка экспериментальная.

1. Возьмите лист обычной офисной бумаги. Для первой пробы предлагается бумага плотностью около 90 г/м². Запишите, какую бумагу и скрепку вы использовали. Укажите плотность, если она известна.
2. Печатайте на выбранном листе A4 или US Letter в масштабе 100%. Отключите подгонку под страницу. Измерьте отдельной линейкой контрольный отрезок длиной 50 мм и запишите результат. Если расхождение больше 0,5 мм, исправьте масштаб и распечатайте лист заново.
3. Вырежьте бабочку только по сплошному внешнему контуру. Сохраните центральную полоску и все внутренние линии. При необходимости попросите взрослого помочь с ножницами.
4. Положите лист рисунком вверх. Согните крылья по длинным штриховым линиям так, чтобы обе законцовки поднялись одинаково. Для первой пробы прижмите корпус к столу и попробуйте поднять каждую законцовку на 8 мм. Запишите фактическую высоту. Линии мелкого пунктира оставьте плоскими.
5. Наденьте небольшую скрепку с закруглённым концом на передний край центральной полоски. Совместите задний конец скрепки с меткой A в 16 мм от носа. Если скрепка сползает или перекашивает крыло в любом из двух положений, запишите это и подберите другую до начала сравнения.
6. Предскажите, как изменится место первого касания пола, если передвинуть ту же скрепку к метке B в 22 мм от носа. Сохраняйте те же сгибы, захват и мягкий горизонтальный запуск. Сделайте по пять попыток в каждом положении. Записывайте также пикирования, кувырки и неудачные запуски.

Массу, высоту запуска и дальность указывайте по результатам измерения. Храните выкройку, хеш исходника и журнал испытаний вместе.

Учебный текст Open Flight. © Open Flight. Можно бесплатно читать, печатать и копировать для личного, семейного и учебного использования; остальные права защищены.
`,"/content/es/butterfly-001/build.md":`# Construye el planeador mariposa

Usa la hoja con el identificador, la revisión y el hash de tu diseño. Estas instrucciones sirven para el generador b1 y sus envergaduras disponibles. El patrón es experimental.

1. Elige una hoja de papel normal de impresora. Puedes empezar con papel de unos 90 g/m². Anota el papel que uses, su grosor o gramaje si lo conoces, y el clip elegido.
2. Imprime en «Tamaño real» en papel A4 o tamaño carta. Desactiva «Ajustar a la página». Mide la línea de 50 mm con otra regla y anota la lectura. Si se desvía más de 0,5 mm, corrige el ajuste y vuelve a imprimir.
3. Recorta solo el contorno continuo. Deja intactas la franja central y las marcas interiores. Pide ayuda a un adulto si la necesitas.
4. Con el lado impreso hacia arriba, dobla por las dos líneas largas de trazos. Sujeta la franja central sobre la mesa y eleva los dos extremos a la misma altura. Para el primer montaje, prueba con 8 mm. Anota la altura que midas. Deja planas las aletas marcadas con puntos.
5. Desliza un clip pequeño y con extremos redondeados sobre la punta. Alinea el extremo de atrás del clip con A, a 16 mm de la punta. Comprueba que el clip sujeta la franja sin torcer el ala. Si se desliza de alguna posición, anótalo y prueba otro clip antes de comparar.
6. Predice cómo cambiará el primer punto de contacto con el suelo al pasar el mismo clip de A a B, a 22 mm de la punta. Usa el mismo planeador, pliegue y agarre. Lanza suave y a nivel. Registra cinco intentos por ajuste, incluidos los picados, las volteretas y los lanzamientos inválidos.

Anota masa, altura de lanzamiento y distancias cuando las hayas medido. Guarda juntos la hoja impresa, el hash del diseño y el registro.

Texto didáctico original de Open Flight. © Open Flight. Se puede leer, imprimir y copiar gratis para uso personal, familiar y en el aula; reservados los demás derechos.
`,"/games/garden-gate/en.md":`# Garden Gate

Make one wide gate from two upright markers. Put a paper flower on the floor beyond it. Choose a clear space, mark the release line and measure the gate width, its distance from the line and the position of the flower. The first builder chooses these dimensions after observing the baseline glide.

Predict which clip setting will put the first landing closer to the flower. Alternate A and B until you have five attempts at each. Hold the release height, direction, glider and clip mass fixed. For every attempt, record whether the glider crossed between the markers before touching down. Separately measure the distance in centimetres from the first ground contact to the flower centre. Mark any contact with an obstacle or invalid launch and keep the row.

Compare gate passes out of five and the spread of landing errors at each setting. What would you keep the same for the next builder?

Original Open Flight game, first trial pending. © Open Flight. Free to read, print and copy for personal, family and classroom use; all other rights reserved.
`,"/games/garden-gate/ru.md":`# Садовые ворота

Поставьте две стойки, чтобы получились широкие ворота. За ними положите на пол бумажный цветок. Выберите свободное место и отметьте линию запуска. Измерьте ширину ворот, расстояние до линии и положение цветка. Для первого опыта выберите эти размеры после пробного планирования.

Предскажите, при каком положении скрепки планер впервые коснётся пола ближе к цветку. Чередуйте A и B, пока не наберётся по пять попыток на каждую метку. Сохраняйте ту же высоту и направление запуска, тот же планер и ту же скрепку. Для каждой попытки запишите, пролетел ли планер между стойками до касания пола. Отдельно измерьте в сантиметрах расстояние от места первого касания пола до центра цветка. Отмечайте столкновения и ошибки запуска. Сохраните каждую запись.

Сравните число проходов из пяти и разброс расстояний до цветка. Какие условия вы сохраните для следующего участника?

Игра Open Flight. Первое испытание ещё предстоит. © Open Flight. Можно бесплатно читать, печатать и копировать для личного, семейного и учебного использования; остальные права защищены.
`,"/games/garden-gate/es.md":`# La puerta del jardín

Haz una puerta ancha con dos marcas verticales. Coloca detrás una flor de papel en el suelo. Busca un espacio despejado, marca la línea de lanzamiento y mide el ancho de la puerta, su distancia a la línea y la posición de la flor. Decide esas medidas después de ver un primer planeo.

Predice en cuál de las dos posiciones del clip aterrizarás más cerca de la flor. Alterna A y B hasta tener cinco intentos en cada posición. Mantén la altura y la dirección del lanzamiento, el planeador y el clip. Anota si pasa entre las marcas antes de tocar el suelo. Mide en centímetros la distancia desde el primer contacto con el suelo hasta el centro de la flor. Si toca un obstáculo o el lanzamiento falla, regístralo en su fila.

Compara cuántas veces de cinco pasa por la puerta y cómo se reparten las distancias a la flor. ¿Qué mantendrías igual para la próxima persona?

Juego original de Open Flight, pendiente de primera prueba. © Open Flight. Se puede leer, imprimir y copiar gratis para uso personal, familiar y en el aula; reservados los demás derechos.
`},ut=new Map,eo,Ai=(e)=>new URL(e,import.meta.url);function to(e,t){if(!ut.has(e)){let n=fetch(Ai(t)).then(async(o)=>{if(!o.ok)throw Error("Cannot load print resource "+t);let i=te.from(await o.arrayBuffer());return ut.set(e,i),i}).catch((o)=>{throw ut.delete(e),o});ut.set(e,n)}return ut.get(e)}async function us(){if(globalThis.jspdf)return;eo??=new Promise((e,t)=>{let n=document.createElement("script");n.src=Ai("assets/planes/vendor/jspdf.js"),n.onload=e,n.onerror=()=>{eo=void 0,t(Error("Unable to load the PDF tools."))},document.head.append(n)}),await eo}async function no(e,t){let n=[];if(t.includes("pdf"))n.push(us(),to("/node_modules/dejavu-fonts-ttf/ttf/DejaVuSans.ttf","assets/planes/vendor/DejaVuSans.ttf"),...["OpenFlightText-Regular","OpenFlightText-Bold","Alegreya-Bold"].map((o)=>to("/apps/editor/assets/fonts/"+o+".ttf","assets/fonts/"+o+".ttf")));if(e&&t.includes("illustrated_guide")){let o=[e.photo.local_path,...e.en.steps.map((i)=>i.diagram)].filter(Boolean);for(let i of new Set(o))n.push(to("/apps/editor"+i,i.slice(1)))}await Promise.all(n)}function ne(e,t){let n=e.pathname;if(Object.hasOwn(Qn,n))return t==="utf8"?Qn[n]:te.from(Qn[n]);let o=ut.get(n);if(!te.isBuffer(o))throw Error("Unavailable print resource "+n);return t==="utf8"?o.toString("utf8"):o}var fe=JSON.parse(ne(new URL("../../designs/butterfly-001/model.json","https://print.invalid/packages/geometry/butterfly.ts"),"utf8")),Q=(e)=>si("sha256").update(e).digest("hex");function nn(e){return JSON.stringify(e,(t,n)=>{if(n&&typeof n==="object"&&!Array.isArray(n))return Object.fromEntries(Object.keys(n).sort().map((o)=>[o,n[o]]));return n})}var oo="butterfly-b1-"+Q(ne(new URL("https://print.invalid/packages/geometry/butterfly.ts"))).slice(0,16),F=(e)=>Math.round(e*1000)/1000;function Si(e,t,n,o){return{design_id:e,revision_id:t,generator_revision:oo,model:fe,parameters:{span_mm:n},appearance_id:o,units:"mm"}}function Li(e){let t=[[0,0]],[n,o]=fe.half_outline_start,i=e/(2*fe.half_span_mm);for(let[a,s,c,l,d,p]of fe.half_outline_segments){for(let h=1;h<=16;h++){let m=h/16,u=1-m,f=(y,g,_,w)=>u**3*y+3*u*u*m*g+3*u*m*m*_+m**3*w;t.push([F(i*f(n,a,c,d)),F(f(o,s,l,p))])}[n,o]=[d,p]}let r=t.slice(1,-1).reverse().map(([a,s])=>[-a,s]);return[...t,...r]}function Bi(e){let t=Li(e),n=0;return t.forEach(([o,i],r)=>{let[a,s]=t[(r+1)%t.length];n+=o*s-a*i}),{span_mm:e,planform_area_mm2:F(Math.abs(n)/2),classification:"computed_geometry"}}var fs={blank:["#ffffff"],meadow:["#d5e8d9","#408a78","#f2d8a1"],apricot:["#fae1cc","#bb695e","#f5bb77"]};function io(e,t,n,o){let i=e/(2*fe.half_span_mm),r=([l,d])=>[F(n+l),F(o+d)],a=fs[t],s=[{id:"cut",points:Li(e).map(r),closed:!0,fill:a[0],stroke:"#20382f",weight:0.44}],c=[];for(let l of[-1,1]){let d=(m,u)=>r([l*i*m,u]);if(t!=="blank")for(let[m,u]of[[[10,22],[33,15],[61,9],[73,11],[55,23],[26,33],[13,33]],[[15,42],[36,30],[69,19],[76,21],[72,30],[53,41],[32,47]],[[14,57],[33,57],[54,64],[59,72],[51,80],[35,76],[21,65]]].entries())s.push({id:"patch-"+l+"-"+m,points:u.map(([f,y])=>d(f,y)),closed:!0,fill:a[m===1?2:1]});let[p,h]=fe.root_fold_y_mm;s.push({id:"fold-"+l,points:[d(fe.root_x_mm,p),d(fe.root_x_mm,h)],stroke:"#35423b",weight:0.35,dash:[2,1.4]}),s.push({id:"trim-"+l,points:fe.trim_segment_mm.map(([m,u])=>d(m,u)),stroke:"#35423b",weight:0.32,dash:[0.7,1]})}for(let[l,d]of Object.entries(fe.clip_stations_mm_from_nose))s.push({id:"clip-"+l,points:[r([-3,d]),r([3,d])],stroke:"#20382f",weight:0.35}),c.push({x:n+10*i,y:o+d+3.5,text:l,size:3,color:"#152d22"});return{lines:s,labels:c}}function gs(e,t,n){let[o,i,r,a,s,c]=t,l=1-n;return[l**3*e[0]+3*l**2*n*o+3*l*n**2*r+n**3*s,l**3*e[1]+3*l**2*n*i+3*l*n**2*a+n**3*c]}function Oe(e,t){let n=[e];for(let o of t){let i=n.at(-1);for(let r=1;r<=14;r++)n.push(gs(i,o,r/14))}return n}function Ii(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return{points:e,distance:t,length:t.at(-1)}}function ge(e,t,n){return e+(t-e)*n}function ro(e,t,n){return[ge(e[0],t[0],n),ge(e[1],t[1],n)]}function bs(e,t){let n=Math.max(0,Math.min(1,t))*e.length,o=e.distance.length-1,i=0;while(o-i>1){let r=Math.floor((i+o)/2);if(n>e.distance[r])i=r;else o=r}return ro(e.points[i],e.points[o],(n-e.distance[i])/(e.distance[o]-e.distance[i]))}function me(e,t){return Array.from({length:e+1},(n,o)=>t(o/e))}function be(e){let t=e.geometry,n=Oe([t.root_x,t.fore_root_y],t.fore_edge),o=Oe(n.at(-1),t.hind_edge),i=Oe([0,t.nose_y],[[2.4,t.nose_y,3.8,t.nose_y+1,4.6,t.nose_y+3.6],[5.2,t.nose_y+6.5,t.root_x-0.3,t.fore_root_y-4,t.root_x,t.fore_root_y]]),r=Oe(o.at(-1),[[t.root_x-0.4,t.hind_root_y+5,3,t.abdomen_y,0,t.abdomen_y]]),a=[...i,...n.slice(1),...o.slice(1),...r.slice(1)],s=[...a,...a.slice(1,-1).reverse().map(([l,d])=>[-l,d])],c=e.species==="swallowtail"?Oe(n.at(-1),[...t.hind_edge.slice(0,4),[57,73,55,74,51,74],...t.hind_edge.slice(7)]):o;return{outline:s,fore:Ii(n),hind:Ii(c),trailing:o}}function J(e,t,n=1){let o=e[0]*n;return[o===0?0:Math.sign(o)*F(Math.abs(o)*t/200),F(e[1])]}function ys(e,t){let n=[];for(let o=1;o<e.length;o++){let[i,r]=e[o-1],[a,s]=e[o];if(i!==a&&t>=Math.min(i,a)&&t<=Math.max(i,a))n.push(ge(r,s,(t-i)/(a-i)))}if(!n.length)throw Error("Trim station is outside the trailing edge");return[t,Math.max(...n)]}function Qe(e,t){let[n,o]=e.geometry.tab_x.map((s)=>ys(t,s)),i=e.geometry.tab_depth_mm,r=[[n[0],n[1]-i],[o[0],o[1]-i]];return{hinges:r,ends:[n,o],fromHinge:(s,c)=>{let l=ro(r[0],r[1],s);return[l[0],l[1]+c]}}}function _s(e,t,n){return(o,i)=>{let[r,a]=ro(t,bs(e,o),i),s=n?(1-o)/0.1:o/0.38;return[r,a+11.5*Math.exp(-(s**2))*Math.sin(Math.PI*i)]}}function gt(e,t,n,o,i,r=40){let a=(c)=>me(r,(l)=>{let d=ge(t,n,l);return e(d,c(d))}),s=(c,l,d)=>me(10,(p)=>e(c,ge(l,d,p))).slice(1,-1);return[...a(o),...s(n,o(n),i(n)),...a(i).reverse(),...s(t,i(t),o(t))]}var ao=(e)=>(t)=>e;function Se(e,t,n,o,i,r=0){return me(20,(a)=>{let s=a*Math.PI*2,c=Math.cos(s),l=Math.sin(s);return e(t+o*c+r*l,n+i*l)})}function Bt(e,t,n,o){return me(26,(i)=>[e+n*Math.cos(i*2*Math.PI),t+o*Math.sin(i*2*Math.PI)])}function ft(e,t,n,o,i,r=0){return me(18,(a)=>e(ge(t,n,a)+r*Math.sin(Math.PI*a),ge(o,i,a)))}function Re(e,t,n){let o="#";for(let i=1;i<7;i+=2){let r=ge(parseInt(e.slice(i,i+2),16),parseInt(t.slice(i,i+2),16),n);o+=Math.round(r).toString(16).padStart(2,"0")}return o.toUpperCase()}function so(e,t){let n=1;while(n<e.length-1&&t>e[n][0])n++;let[o,i]=e[n-1],[r,a]=e[n];return Re(i,a,Math.max(0,Math.min(1,(t-o)/(r-o))))}function ws(e,t,n,o,i){let r=t?(l)=>0.93-0.15*Math.exp(-((l-0.55)**2)/0.026)-0.04*Math.sin(Math.PI*l):(l)=>0.9-0.055*Math.sin(Math.PI*l);if(i("ground",gt(e,0,1,ao(0.01),r),n.base,o?n.ink:void 0,0.34),!o){let l=[[0,Re(n.mid,n.shade,0.3)],[0.28,n.mid],[0.53,n.base],[0.82,n.sun],[1,Re(n.sun,n.base,0.45)]];for(let d=0;d<16;d++){let p=(h)=>(m)=>r(m)*(h+0.035*Math.sin(Math.PI*h)*Math.sin(5*m));i("amber-scale-layer-"+d,gt(e,0,1,p(d/16),p(Math.min(1,(d+1.05)/16))),so(l,(d+0.5)/16))}for(let d=0;d<10;d++)for(let p=0;p<4;p++){let h=0.19+d*0.078+0.009*Math.sin(d+p),m=0.27+p*0.124+0.037*Math.sin(d*1.73+p);i("pollen-glint-"+d+"-"+p,Se(e,h,m,0.0045,0.012,0.001),Re(n.gleam,n.sun,0.5+0.2*Math.sin(d+p)))}}let a=(l,d,p)=>i(l,d,void 0,n.ink,o?0.32:p),s=(l,d,p,h,m)=>{a(l,ft(e,d,h,p,r(h)+0.006,0.006),m)};if(t){a("upper-main-vein",me(30,(h)=>e(0.319,h*(r(0.319)+0.008))),0.81),a("lower-main-vein",me(30,(h)=>e(0.735,h*(r(0.735)+0.008))),0.95);let p=(h)=>[ge(0.319,0.735,h),0.49+0.11*Math.sin(Math.PI*h)];a("discal-crossvein",me(32,(h)=>e(...p(h))),0.64);for(let[h,m]of[0.12,0.36,0.61,0.84].entries()){let[u,f]=p(m);s("secondary-"+h,u,f,0.39+0.085*h,0.67)}for(let[h,m]of[0.55,0.35,0.16].entries())s("lower-fork-"+h,0.735,m,0.81+0.066*h,0.72)}else for(let l=0;l<8;l++){let d=0.16+l*0.111;a("hind-vein-"+l,ft(e,d*0.48+0.18,d,0,r(d)+0.006,-0.038),l%3===0?0.78:0.63)}let c=t?19:17;for(let l=0;l<c;l++){let d=(t?0.33:0.1)+l*(t?0.034:0.049),p=r(d),h=0.0085+0.002*Math.sin(l*1.1);if(i("milkspot-"+l,Se(e,d,p+(1-p)*0.64,h,Math.min(0.02,(1-p)*0.19)),n.spot,o?n.ink:void 0,0.2),l>0&&l<c-1)i("milkspot-inner-"+l,Se(e,d+0.006,p+(1-p)*0.29,h*0.9,Math.min(0.019,(1-p)*0.19)),l%4===0?n.gleam:n.spot,o?n.ink:void 0,0.2)}if(t)for(let l=0;l<4;l++){let d=0.406+l*0.046;i("apical-window-"+l,Se(e,d,r(d)-0.014,0.011,0.032,0.002),l%2?n.spot:n.gleam,o?n.ink:void 0,0.25)}}function xs(e,t,n,o,i){let r=(s)=>0.94-0.06*Math.sin(Math.PI*s)-(t?0.045*Math.exp(-((s-0.52)**2)/0.018):0);if(i("ground",gt(e,0,1,ao(0.01),r),n.shade,o?n.ink:void 0,0.34),!o){let s=[[0,n.shade],[0.18,n.base],[0.39,n.sun],[0.56,Re(n.gleam,n.sun,0.45)],[0.71,n.sun],[0.84,n.mid],[1,n.base]],c=(l)=>(d)=>r(d)*(l+0.11*Math.sin(Math.PI*l)*Math.sin(4.8*d+(t?0.1:1)));for(let l=0;l<28;l++)i("structural-blue-"+l,gt(e,0,1,c(l/28),c(Math.min(1,(l+1.08)/28))),so(s,(l+0.5)/28));for(let l=0;l<12;l++)for(let d=0;d<5;d++){let p=0.15+l*0.066+0.009*Math.cos(d*2),h=0.23+d*0.12+0.035*Math.cos(l*1.7);i("scale-"+l+"-"+d,me(4,(m)=>e(p+0.01*m,h+0.006*Math.sin(m*Math.PI))),void 0,Re(d%2?n.gleam:n.base,n.sun,0.45),0.19)}}let a=(s)=>[0.335+0.311*s,0.48+0.055*Math.sin(Math.PI*s)];for(let s=0;s<9;s++){let c=0.18+s*0.093,[l,d]=t&&s>=2&&s<=5?a((s-2)/3):[c*0.79+0.065,0.012];if(!o)i("vein-sheen-"+s,ft(e,l+0.004,c+0.005,d,r(c),-0.025),void 0,n.gleam,0.24);i("vein-"+s,ft(e,l,c,d,r(c)+0.007,-0.025),void 0,o?n.ink:n.shade,o?0.3:0.42)}if(t){i("discal-crossvein",me(20,(s)=>e(...a(s))),void 0,o?n.ink:n.shade,0.46);for(let s of[0,1]){let[c,l]=a(s);i("discal-rail-"+s,ft(e,c*0.67+0.08,c,0.012,l,0.007),void 0,o?n.ink:n.shade,0.43)}for(let s=0;s<5;s++){let c=0.39+s*0.039;i("ivory-apex-"+s,Se(e,c,r(c)+0.045,0.008,0.013),n.spot,o?n.ink:void 0,0.22)}}else for(let s=0;s<9;s++){let c=0.22+s*0.075;i("edge-scale-"+s,Se(e,c,r(c)+0.019,0.009,0.01),o?n.spot:n.mid,o?n.ink:void 0,0.22)}}function ks(e,t,n,o,i){let r=(s)=>t?0.91-0.1*Math.exp(-((s-0.58)**2)/0.055):0.78-0.065*Math.sin(Math.PI*s);if(i("ground",gt(e,0,1,ao(0.01),r),n.base,o?n.ink:void 0,0.34),!o){let s=[[0,n.mid],[0.29,n.gleam],[0.62,n.sun],[1,n.base]];for(let c=0;c<15;c++){let l=(d)=>(p)=>r(p)*(d+0.09*Math.sin(d*Math.PI)*Math.sin(5*p));i("butter-scales-"+c,gt(e,0,1,l(c/15),l(Math.min(1,(c+1.05)/15))),so(s,(c+0.5)/15))}for(let c=0;c<11;c++)for(let l=0;l<4;l++){let d=0.16+0.069*c+0.012*Math.sin(l+c),p=0.24+0.128*l+0.029*Math.cos(c*1.7+l);i("dusting-"+c+"-"+l,Se(e,d,p,0.004,0.008),Re(n.gleam,n.base,0.35))}}if(t)for(let[s,[c,l,d]]of[[0.24,0.51,0.6],[0.34,0.6,0.65],[0.44,0.68,0.71]].entries()){let p=me(25,(m)=>e(ge(c,d,m),ge(0.96,l,m)-0.067*Math.sin(m*Math.PI))),h=me(25,(m)=>e(ge(d,c-0.066,m),ge(l,0.97,m)+0.035*Math.sin(m*Math.PI)));i("tiger-bar-"+s,[...p,...h],o?"#FFFFFF":n.ink,o?n.ink:void 0,0.32)}for(let s=0;s<(t?7:8);s++){let c=0.24+s*(t?0.105:0.095);i("vein-"+s,ft(e,c*0.67+0.07,c,0.012,r(c)+0.005,0.013),void 0,n.ink,o?0.3:t?0.52:0.72)}let a=t?10:9;for(let s=0;s<a;s++){let c=(t?0.415:0.175)+s*(t?0.055:0.081),l=r(c),d=(p,h,m)=>[...me(14,(u)=>e(c+h*(u-0.5),p+m*Math.sin(Math.PI*u))),...me(14,(u)=>e(c+h*(0.5-u),p+m*0.16*Math.sin(Math.PI*u)-0.006))];if(i("crescent-"+s,d(l+(1-l)*(t?0.45:0.34),t?0.038:0.056,t?0.041:0.059),t?n.gleam:n.spot,o?n.ink:void 0,0.24),!t)i("yellow-moon-"+s,d(l+(1-l)*0.74,0.05,0.034),n.sun,o?n.ink:void 0,0.22)}if(!t)i("red-eyespot-rim",Se(e,0.84,0.735,0.043,0.073),n.ink),i("red-eyespot",Se(e,0.84,0.735,0.029,0.05),n.blush,o?n.ink:void 0,0.22),i("eyespot-glint",Se(e,0.832,0.721,0.012,0.011),n.gleam)}function Le(e,t,n,o){let i=e.palettes[t];if(!i)throw Error("Unknown workshop appearance");let r=t==="coloring",a=[{id:"silhouette",points:o.outline.map((m)=>J(m,n)),closed:!0,fill:r?"#FFFFFF":i.ink,stroke:i.ink,weight:0.44}],s={monarch:ws,morpho:xs,swallowtail:ks};for(let m of[-1,1])for(let u of["hind","fore"]){let f=u==="fore",y=f?e.geometry.fore_origin:e.geometry.hind_origin,g=_s(o[u],y,f),_=(w,P,x,B,T=0)=>{a.push({id:(m<0?"left-":"right-")+u+"-"+w,points:P.map((D)=>J(D,n,m)),closed:!!x,fill:x,stroke:B,weight:T})};s[e.species](g,f,i,r,_)}let c=e.geometry,l=c.fore_root_y+5,d=(m,u,f,y,g=0)=>{a.push({id:m,points:u.map((_)=>J(_,n)),closed:!!f,fill:f,stroke:y,weight:g})},p=r?"#FFFFFF":Re(i.ink,"#000000",0.22),h=Oe([0,l],[[5.5,l+3,5.3,c.hind_root_y+2,0,c.abdomen_y-2],[-5.3,c.hind_root_y+2,-5.5,l+3,0,l]]);d("abdomen",h,p,i.ink,0.37);for(let m=0;m<5;m++){let u=l+10+m*5,f=3.6-m*0.42;d("abdomen-segment-"+m,Oe([-f,u],[[-0.7,u+0.9,0.7,u+0.9,f,u]]),void 0,r?i.ink:Re(i.ink,i.sun,0.62),0.48)}d("thorax",Bt(0,l,4.3,7.6),p,i.ink,0.35),d("head",Bt(0,l-8.8,3.6,3.65),p,i.ink,0.35);for(let m of[-1,1]){let u=(f)=>[f[0]*m,f[1]];if(d("antenna-"+m,Oe([1.55,l-11],[[3,l-14,4.4,c.nose_y+9,3.7,c.nose_y+5]]).map(u),void 0,r?i.ink:i.sun,0.52),d("antenna-club-"+m,Bt(m*3.7,c.nose_y+5,0.62,1.55),r?i.ink:i.sun),d("thorax-stripe-"+m,Oe([m*1.8,l-4.8],[[m*3.1,l-1.7,m*2.5,l+3,m*1.2,l+5.1]]),void 0,r?i.ink:i.sun,0.58),d("eye-"+m,Bt(m*2.3,l-9.1,0.62,0.83),r?i.ink:i.spot),e.species==="monarch")for(let[f,[y,g]]of[[2.6,-5.7],[3,-2.2],[2.8,1.8],[2.1,4.8]].entries())d("thorax-milkspot-"+m+"-"+f,Bt(m*y,l+g,0.38,0.54),r?i.ink:i.spot)}return a}var lo=(e,t,n,o,i,r)=>({name:e,unit:t,minimum:n,maximum:o,step:i,description:r}),Fs=[lo("span_mm","mm",148,184,2,"Width between the two cut wingtips. Chord and body length stay fixed."),lo("left_trim_deg","degrees",-12,12,2,"Left trailing tab angle from its own wing. Positive bends up, negative down. Look forward from the tail."),lo("right_trim_deg","degrees",-12,12,2,"Right trailing tab angle from its own wing. Positive bends up, negative down. Look forward from the tail.")],Ps=[{appearance_id:"natural",title:"Field colors",ink_usage:"full",description:"Colors and markings inspired by the real butterfly."},{appearance_id:"carnival",title:"Carnival",ink_usage:"full",description:"Candy-bright wings with a contrasting accent."},{appearance_id:"twilight",title:"Twilight",ink_usage:"full",description:"Jewel tones and luminous pale markings."},{appearance_id:"coloring",title:"Color your own",ink_usage:"low",description:"White wing cells with printable outlines to color by hand."}];function Be(e,t,n,o,i,r,a,s){return{ink:e,shade:t,base:n,mid:o,sun:i,gleam:r,spot:a,blush:s}}var Ms=Be("#4D4351","#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF"),vs={baseline_revision:"w1",units:"mm",parameter_definitions:Fs,appearance_id:"natural",appearances:Ps,rights:{license_expression:"CERN-OHL-W-2.0",license_url:"https://spdx.org/licenses/CERN-OHL-W-2.0.html",attribution:"Open Flight contributors. Original paper airframes under CERN-OHL-W-2.0. Wing artwork and learning text under CC BY-SA 4.0.",status:"original_with_license"}};function co({species:e,name:t,span:n,geometry:o,palettes:i}){return{...vs,model:"butterfly-"+e,species:e,name:t,geometry:o,parameters:{span_mm:n,left_trim_deg:0,right_trim_deg:0},palettes:{...i,coloring:Ms}}}var he=[co({species:"monarch",name:"Monarch",span:172,geometry:{nose_y:9,abdomen_y:84,root_x:6,fore_root_y:25,hind_root_y:69,fore_origin:[6.2,36.5],hind_origin:[6.2,37.6],fore_edge:[[21,21,47,13,65,8],[79,3.5,90,0.8,94,2],[98,3,100,7,100,12],[100,22,95,29,87,35],[76,43,64,47,54,50]],hind_edge:[[62,48,73,46,78,51],[83,57,75,67,67,73],[58,80,49,84,39,83],[26,83,14,73,6,69]],tab_x:[28,51],tab_depth_mm:10,clip_rear_from_nose_mm:17,target_dihedral_deg:12},palettes:{natural:Be("#23192C","#9B3625","#FF7916","#F65B1B","#FFAF29","#FFE174","#FFF6CF","#E8553D"),carnival:Be("#3C1943","#9B285D","#F04685","#F8466F","#FF9870","#FFE78F","#FFF9E0","#48D6BC"),twilight:Be("#261D49","#543469","#A86BED","#8851C6","#DE9CED","#FFD09C","#FFF1CB","#EF91B7")}}),co({species:"morpho",name:"Blue Morpho",span:160,geometry:{nose_y:8,abdomen_y:94,root_x:6,fore_root_y:25,hind_root_y:79,fore_origin:[6.3,40],hind_origin:[6.3,41.4],fore_edge:[[20,18.5,34,12,53,7],[69,2,87,0,94,5],[98,8,100,18,100,26],[100,39,93,48,80,51],[75,53,70,54.5,68,55.5]],hind_edge:[[77,54.5,85,54,89,59],[97,70,89,81,78,87],[64,95,48,100,35,96],[20,92,12,86,6,79]],tab_x:[32,57],tab_depth_mm:12,clip_rear_from_nose_mm:18,target_dihedral_deg:16},palettes:{natural:Be("#192840","#2147A1","#1558DB","#337FF7","#18BFEB","#66F4F3","#F4F5DD","#3EEDFA"),carnival:Be("#322B58","#6744AE","#8157EF","#A66DF4","#70DED8","#BAFBE3","#FFF4E5","#C9FF9E"),twilight:Be("#211F4B","#3C3989","#525AD3","#777DEF","#5AC6CB","#ADFFE0","#FEF0CA","#79EBD6")}}),co({species:"swallowtail",name:"Swallowtail",span:180,geometry:{nose_y:9.5,abdomen_y:81,root_x:6,fore_root_y:25,hind_root_y:69,fore_origin:[6.25,36],hind_origin:[6.25,37.4],fore_edge:[[26,21,56,10,80,5],[90,2,96,0.7,100,1.5],[100,7,95,17,91,22],[88,24,88,27,86,29],[81,30,80,33,78,35],[73,36,71,39,68,41],[62,42,59,45,51,48]],hind_edge:[[63,44,76,44,80,49],[80,54,78,57,74,60],[71,59,70,62,68,65],[64,64,63,67,61,69],[60,75,59,88,56,92],[54,94,52,91,52.8,88],[54,81,53,75,51,74],[47,73,47,77,44,78],[40,76,38,81,34,81],[30,80,28,83,25,82],[17,81,10,75,6,69]],tab_x:[21,41],tab_depth_mm:9,clip_rear_from_nose_mm:17,target_dihedral_deg:10},palettes:{natural:Be("#24243C","#B98229","#FFDB3A","#F1BB32","#FFE766","#FFF6A0","#42C8D3","#FC6F44"),carnival:Be("#43233D","#BD6744","#FF8340","#FF9E52","#FFC46A","#FFE3A0","#50E3CE","#EA4B81"),twilight:Be("#271E4B","#7650AA","#BE92E8","#A479DE","#D8B5F3","#EFD7FD","#7DDBE5","#FF9E8F")}})];var Es=["workshop.ts","workshop-art.ts","workshop-models.ts"],po="butterfly-workshop-w1-"+Q(te.concat(Es.map((e)=>ne(new URL(e,"https://print.invalid/packages/geometry/workshop.ts"))))).slice(0,16);function on(e,t,n,o,i){return{design_id:t,revision_id:n,generator_revision:po,model:e,parameters:o,appearance_id:i,units:"mm",coordinates:"Nose at top. Edge control x is percent half-span. Edge control y is millimetres. Left and right are seen looking forward from the tail. Positive tab angles bend upward from their own wing."}}function Ti(e,t){let n=be(e).outline.map((r)=>J(r,t.span_mm)),o=0;for(let r=0;r<n.length;r++){let[a,s]=n[r],[c,l]=n[(r+1)%n.length];o+=a*l-c*s}let i=Math.abs(o)/2;return{span_mm:t.span_mm,planform_area_mm2:F(i),aspect_ratio:F(t.span_mm**2/i),classification:"computed_geometry"}}function rn(e,t){return(t/2-t*e.geometry.root_x/200)*Math.sin(e.geometry.target_dihedral_deg*Math.PI/180)}function mo(e,t,n){let o=be(e),{hinges:i}=Qe(e,o.trailing),r=(i[1][0]-i[0][0])*t/200,a=i[1][1]-i[0][1];return e.geometry.tab_depth_mm*r/Math.hypot(r,a)*Math.sin(n*Math.PI/180)}function ho(e,t,n,o=!1){let i=be(e),r=t.span_mm,a=Le(e,n,r,i),s=e.geometry,c=Qe(e,i.trailing),l=e.palettes[n],d="#272239",p="#FFFEF4";if(!o&&(t.left_trim_deg||t.right_trim_deg)){let[m,u]=c.hinges.map((x)=>J(x,r)),f=u[0]-m[0],y=u[1]-m[1],g=Math.hypot(f,y),_=[-y/g,f/g],w=[t.left_trim_deg,t.right_trim_deg].map((x)=>1-Math.cos(x*Math.PI/180)),P=([x,B])=>{let T=Math.abs(x),D=x<0?0:1;if(!w[D]||T<m[0]||T>u[0])return[x,B];let k=((T-m[0])*_[0]+(B-m[1])*_[1])*w[D];if(k<=0)return[x,B];return[F(Math.sign(x)*(T-k*_[0])),F(B-k*_[1])]};for(let x of a)x.points=x.points.map(P)}let h=(m,u,f)=>{a.push({id:m+"-halo",points:u,stroke:"#FFFEF4",weight:1.42},{id:m,points:u,stroke:"#272239",weight:0.43,dash:f})};if(o){a.push({id:"cut",points:i.outline.map((u)=>J(u,r)),closed:!0,stroke:"#272239",weight:0.53});let m=s.nose_y+s.clip_rear_from_nose_mm;h("clip-rear",[J([-s.root_x+0.4,m],r),J([s.root_x-0.4,m],r)]),h("clip-cross",[J([0,m-2],r),J([0,m+2],r)])}for(let m of[-1,1]){let u=m<0?"left":"right",f=(g)=>J(g,r,m),y=m<0?t.left_trim_deg:t.right_trim_deg;if(o){h("root-fold-"+u,[[s.root_x,s.fore_root_y],[s.root_x,s.hind_root_y]].map((g)=>f(g)),[2.9,1.6]);for(let g=0;g<2;g++)h("tab-slit-"+u+"-"+g,[c.ends[g],c.hinges[g]].map(f));h("tab-hinge-"+u,c.hinges.map(f),[0.55,0.85])}else if(y!==0){let g=Math.abs(mo(e,r,y)),_=n==="coloring"?"#80788C":y>0?l.gleam:l.ink,w=[c.fromHinge(0.02,0.18),c.fromHinge(0.98,0.18),c.fromHinge(0.97,g+0.32),c.fromHinge(0.04,g+0.35)];a.push({id:"creased-tab-"+u,points:w.map(f),closed:!0,fill:_},{id:"tab-relief-"+u,points:c.hinges.map(f),stroke:y>0?l.ink:l.gleam,weight:0.26})}}return{lines:a,tab:c,minY:Math.min(...i.outline.map((m)=>m[1])),maxY:Math.max(...i.outline.map((m)=>m[1]))}}function uo(e,t,n){return e.map((o)=>({...o,points:o.points.map(([i,r])=>[F(t+i),F(n+r)])}))}function je(e){return new globalThis.jspdf.jsPDF(e)}var q={page:"#FBF9F4",surface:"#FFFFFF",surfaceSunken:"#F2EEE5",surfaceStage:"#F0F5FA",surfaceSelected:"#E2ECF5",surfaceAttention:"#FAE5DC",surfaceSuccess:"#E2EFE5",surfaceCaution:"#FAEFD6",surfaceInverse:"#1D2731",text:"#1D2731",textMuted:"#4D5862",textInverse:"#FFFFFF",textLink:"#1D4A75",textAccent:"#A63A21",textSuccess:"#33704D",textCaution:"#87590F",textDanger:"#A63A21",rule:"#DCD5C6",border:"#7C858C",borderStrong:"#1D2731",grid:"#DCD5C6",action:"#B9452A",actionHover:"#A63A21",actionText:"#FFFFFF",selected:"#1D4A75",selectedText:"#FFFFFF",focus:"#2E6CA4",mark:"#D2552F",highlight:"#E3A83A",seriesA:"#1D4A75",seriesB:"#D2552F",seriesC:"#33704D",seriesD:"#E3A83A",lineCut:"#1D2731",lineValley:"#1D4A75",lineMountain:"#A63A21",lineGuide:"#7C858C",diagramFront:"#FFFFFF",diagramBack:"#C5D6E6",diagramMoving:"#E3A83A",diagramArrow:"#A63A21",diagramInk:"#1D2731",poster:"#C8281E",surfaceBirch:"#EFE9DC",night:"#0B1633",nightRaised:"#13224A",nightText:"#FBF9F4",nightMuted:"#A9B6CC",nightAccent:"#F0603F",nightInfo:"#C5D6E6",nightCaution:"#E3A83A",nightRule:"#566C99",brandInk:"#1D2731",brandKite:"#B9452A",brandSheet:"#FFFFFF"},fo={valley:"6 4",mountain:"6 3 1.5 3",guide:"1.5 4"},K={ink:"#000000",muted:"#4D5862",text:{min:9,body:10.5,step:12,title:18,display:24},leading:1.35,line:{min:0.3,fold:0.35,cut:0.5},dash:{valley:[3,1.5],mountain:[3,1,0.4,1],guide:[0.4,1.2]},safe:6,margin:12,calibration:50,brandMax:25};var As=0.35277777777777775,S=Object.freeze(Object.fromEntries(Object.entries(K.text).map(([e,t])=>[e,+(t*As).toFixed(3)]))),I=K.ink,R=K.muted,Di=q.textAccent,Y=Object.freeze({cut:{stroke:I,weight:K.line.cut},valley:{stroke:q.lineValley,weight:K.line.fold,dash:K.dash.valley},mountain:{stroke:q.lineMountain,weight:K.line.fold,dash:K.dash.mountain},guide:{stroke:R,weight:K.line.min,dash:K.dash.guide},rule:{stroke:R,weight:K.line.min}}),et=(e)=>Math.max(e??0,K.line.min),tt=(e)=>Math.max(e,S.min),gc=Object.freeze({text:"assets/fonts/OpenFlightText-Regular.ttf",bold:"assets/fonts/OpenFlightText-Bold.ttf",display:"assets/fonts/Alegreya-Bold.ttf"}),bt="Embedded fonts: Open Flight Text, a renamed subset of Andika by SIL International, and Alegreya by Juan Pablo del Peral (Huerta Tipográfica). Both under the SIL Open Font License 1.1.";function yt(e,t){e.addFileToVFS("OpenFlightText-Regular.ttf",t.text),e.addFont("OpenFlightText-Regular.ttf","OFText","normal"),e.addFileToVFS("OpenFlightText-Bold.ttf",t.bold),e.addFont("OpenFlightText-Bold.ttf","OFText","bold"),e.addFileToVFS("Alegreya-Bold.ttf",t.display),e.addFont("Alegreya-Bold.ttf","OFDisplay","bold"),e.setFont("OFText","normal")}function _t(e,t="text"){if(t==="display")e.setFont("OFDisplay","bold");else e.setFont("OFText",t==="bold"?"bold":"normal")}var Ci={en:["50 mm","Print at 100% (Actual size). Measure this line: it should be 50 mm."],es:["50 mm","Imprime al 100 % (Tamaño real). Mide esta línea: debe medir 50 mm."],ru:["50 мм","Печатайте в масштабе 100% («Фактический размер»). Длина линии — 50 мм."]},Ss=(e)=>Ci[e]??Ci.en;function qe(e,t,n="en",{note:o=!0,id:i="ruler"}={}){let[r,a]=Ss(n),s=K.calibration,c=[{id:i,points:[[e,t],[e+s,t]],stroke:I,weight:0.4}];for(let d=0;d<=s;d+=10){let p=d===0||d===s;c.push({id:`${i}-tick-${d}`,points:[[e+d,t],[e+d,t-(p?3:1.6)]],stroke:I,weight:p?0.4:K.line.min})}let l=[{x:e+s+2.5,y:t+0.4,text:r,size:S.min,color:I,font:"bold"}];if(o)l.push({x:e,y:t+5,text:a,size:S.min,color:I});return{lines:c,labels:l,width:s+2.5+r.length*S.min*0.6,height:o?8:4}}function Ye(e,t,n=4,{mono:o=!1}={}){let i=n/42,r=(l,d)=>[+(e+(l-4.5)*i).toFixed(3),+(t+(d-3.5)*i).toFixed(3)],a=o?I:q.brandKite,s=[{id:"brand-sheet",points:[r(24,11),r(6,11),r(6,42),r(37,42),r(37,24)],stroke:I,weight:Math.max(K.line.min,3*i)},{id:"brand-crease",points:[r(24,11),r(37,24)],stroke:I,weight:K.line.min,dash:[0.5,0.5]},{id:"brand-flap",points:[r(24,11),r(37,24),r(46,2)],closed:!0,fill:a,stroke:a,weight:K.line.min}],c=[{x:e+n*1.3,y:t+n*0.86,text:"Open Flight",size:Math.max(S.min,n*0.78),color:I,font:"display"}];return{lines:s,labels:c,width:Math.min(K.brandMax,n*1.3+4.4*Math.max(S.min,n*0.78))}}function $i({fontsBase:e="",paper:t}={}){let n=(r,a,s,c="normal")=>`@font-face{font-family:'${r}';src:url('${e}${a}') format('woff2');font-weight:${s};font-style:${c};font-display:swap}`;return(e?n("Open Flight Text","OpenFlightText-Regular.woff2",400)+n("Open Flight Text","OpenFlightText-Bold.woff2",700)+n("Open Flight Text","OpenFlightText-Italic.woff2",400,"italic")+n("Alegreya","Alegreya-Bold.woff2",700)+n("Alegreya","Alegreya-Italic.woff2",400,"italic"):"")+`@page{${t?`size:${t==="A4"?"A4":"Letter"};`:""}margin:${K.margin}mm}*{box-sizing:border-box}.print-calibration{display:none;align-items:center;gap:2mm;margin-top:4mm;font-size:${K.text.min}pt}.print-calibration svg{width:${K.calibration}mm;height:3mm;overflow:visible}body{margin:0;background:${q.page};color:${q.text};font:17px/1.55 'Open Flight Text',Andika,system-ui,sans-serif}main,article{max-width:46rem;margin:1.5rem auto;padding:2rem;background:${q.surface};border:1px solid ${q.rule};border-radius:8px}header{display:flex;justify-content:space-between;gap:1rem;padding-bottom:.5rem;border-bottom:1px dashed ${q.border};color:${q.textMuted};font-size:.85rem;font-weight:700}header b,header a{font-family:Alegreya,Georgia,serif;color:${q.text};font-size:1rem}h1,h2,h3{font-family:Alegreya,Georgia,serif;line-height:1.15;margin:1.2em 0 .4em}h1{font-size:2.3rem;margin-top:.6em}h2{font-size:1.45rem}h3{font-size:1.1rem}i,em{font-family:Alegreya,Georgia,serif}p{margin:.35em 0 .7em}li{margin:.45em 0}a{color:${q.textLink}}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}td,th{border:1px solid ${q.border};padding:.45em .55em;text-align:start;vertical-align:top}th{color:${q.textMuted};font-size:.85rem}dl{display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem;border:1px solid ${q.rule};border-radius:8px;padding:.7rem}dt{font-size:.85rem;color:${q.textMuted}}dd{margin:0;font-weight:700}.step{display:grid;grid-template-columns:2rem 1fr 34%;gap:.75rem;align-items:center;padding:.6rem 0;border-bottom:1px solid ${q.rule};break-inside:avoid}.number{display:grid;place-items:center;width:1.75rem;height:1.75rem;border:2px solid ${q.text};border-radius:50%;font-weight:700}.step img{display:block;width:100%;height:83px;object-fit:contain}.nature{display:flex;align-items:center;gap:1rem;margin-top:1rem}.photo{width:28%;height:95px;border-radius:4px;object-fit:cover}footer{margin-top:1rem;color:${q.textMuted};font-size:.85rem;overflow-wrap:anywhere}small{font-size:.85rem}@media(max-width:540px){main,article{margin:.5rem;padding:1rem}dl{grid-template-columns:1fr 1fr}.step{grid-template-columns:1.75rem 1fr}.step img{grid-column:2}table{display:block;overflow-x:auto}}@media print{body{background:#fff;color:${K.ink};font-size:${K.text.body}pt;line-height:${K.leading}}main,article{max-width:none;margin:0;padding:0;border:0;break-after:page}main:last-of-type,article:last-of-type{break-after:auto}h1{font-size:${K.text.display}pt}h2{font-size:${K.text.step}pt}h3{font-size:${K.text.body}pt}header,footer,small,th,dt{font-size:${K.text.min}pt}td,th{border:2px solid ${K.ink}}.step{border-bottom:2px solid ${K.muted};padding:3.5mm 0}.step img,.nature img{height:24mm}a{color:${K.ink}}table{break-inside:avoid}.print-calibration{display:flex}}`}var Ie={A4:[210,297],US_LETTER:[215.9,279.4]};var Ls={en:["Butterfly Glider","Experimental paper glider","Print at 100% / actual size. Measure the line before cutting.","Solid outline: cut. Dashed roots: fold both wings up equally.","Dotted trim marks: leave flat for the first comparison.","Slide the same paper clip onto the nose. Align its rear end with A or B.","Try plain copier paper. Record the actual paper and clip used.","Calibration","Flat span","Source"],ru:["Планер-бабочка","Экспериментальный бумажный планер","Печатайте в масштабе 100%. Измерьте линию перед вырезанием.","Вырежьте по контуру. По штриховым линиям одинаково поднимите крылья.","Линии мелкого пунктира оставьте плоскими для первого опыта.","Наденьте скрепку на нос. Совместите её задний конец с меткой A или B.","Возьмите офисную бумагу. Запишите, какую бумагу и скрепку использовали.","Контроль масштаба","Размах развёртки","Исходник"],es:["Planeador mariposa","Planeador de papel experimental","Imprime al 100 % en tamaño real. Mide la línea antes de recortar.","Recorta por el contorno continuo. Levanta ambas alas por las líneas de trazos.","Deja planas las aletas marcadas con puntos para la primera comparación.","Desliza el mismo clip por la punta. Alinea su extremo trasero con A o B.","Prueba con papel normal de impresora. Anota el papel y el clip que uses.","Control de escala","Envergadura en plano","Archivo fuente"]};function Ri(e,t,n){let[o,i]=Ie[t],r=Ls[n],{ref:a,parameters:s,appearance_id:c}=e,{lines:l,labels:d}=io(s.span_mm,c,o/2,54),p=(h,m,u,f,y="#23362e")=>d.push({x:h,y:m,text:u,size:f,color:y});p(14,17,"OPEN FLIGHT",3.6,"#486456"),p(14,31,r[0],8.5),p(14,40,r[1]+"  /  "+a.design_id+"  /  "+a.revision_id,3.2),p(14,165,r[8]+"  "+s.span_mm+" mm",3.7),r.slice(3,7).forEach((h,m)=>p(14,177+m*6,h,3.15)),p(14,211,r[7]+"  /  50 mm",3.6),l.push({id:"ruler",points:[[14,218],[64,218]],stroke:"#20382f",weight:0.42});for(let h=0;h<=50;h+=5)l.push({id:"tick-"+h,points:[[14+h,218],[14+h,h%10===0?214.8:216.3]],stroke:"#20382f",weight:0.32});return p(14,227,r[2],3.1),p(14,i-17,r[9]+" SHA-256",2.8),p(14,i-12,a.source_sha256,2.7),p(14,i-7,"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0",2.5),{width:o,height:i,lines:l,labels:d}}function Bs(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function go(e){let{width:t,height:n,lines:o,labels:i}=e,r=o.map((s)=>{let c="M"+s.points.map((l)=>l.join(" ")).join(" L")+(s.closed?" Z":"");return'<path id="'+s.id+'" d="'+c+'" fill="'+(s.fill??"none")+'" stroke="'+(s.stroke??"none")+'" stroke-width="'+(s.weight??0)+'"'+(s.dash?' stroke-dasharray="'+s.dash.join(" ")+'"':"")+"/>"}),a=i.map((s)=>'<text x="'+s.x+'" y="'+s.y+'" font-size="'+s.size+'" fill="'+(s.color??"#23362e")+'">'+Bs(s.text)+"</text>");return te.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+t+'mm" height="'+n+'mm" viewBox="0 0 '+t+" "+n+'" font-family="DejaVu Sans, sans-serif" stroke-linejoin="round">'+[...r,...a].join(`
`)+`</svg>
`)}function ji(e){return go({width:200,height:110,...io(e.parameters.span_mm,e.appearance_id,100,7)})}var Is=new URL("../../node_modules/dejavu-fonts-ttf/ttf/DejaVuSans.ttf","https://print.invalid/packages/print-export/b1-frozen.ts"),Ts=ne(new URL("../../node_modules/dejavu-fonts-ttf/LICENSE","https://print.invalid/packages/print-export/b1-frozen.ts"),"utf8"),Oi;function Ni(e,t=[]){let n=new je({unit:"mm",format:[e.width,e.height],compress:!0,putOnlyUsedFonts:!0,precision:5});n.setCreationDate("D:20000101000000+00'00'");let o=t.length?[e,...t]:e;if(n.setFileId(Q(JSON.stringify(o)).slice(0,32)),e.locale)n.setLanguage(e.locale);n.setProperties({title:"Open Flight - Butterfly Glider",author:"Open Flight contributors",subject:`Original design: CERN-OHL-W-2.0. Artwork: CC BY-SA 4.0. Embedded font notices:
`+Ts}),Oi??=ne(Is).toString("base64"),n.addFileToVFS("DejaVuSans.ttf",Oi),n.addFont("DejaVuSans.ttf","DejaVu","normal"),n.setFont("DejaVu","normal");for(let[i,r]of[e,...t].entries()){if(i)n.addPage([r.width,r.height]);n.setLineJoin("round");for(let a of r.lines){if(a.stroke)n.setDrawColor(a.stroke);if(a.fill)n.setFillColor(a.fill);n.setLineWidth(a.weight??0),n.setLineDashPattern(a.dash??[],0);let s=a.points.map((c,l)=>({op:l?"l":"m",c}));if(n.path(s),a.closed)n.close();if(a.fill&&a.stroke)n.fillStroke();else if(a.fill)n.fill();else n.stroke()}for(let a of r.labels)n.setFontSize(a.size*72/25.4),n.setTextColor(a.color??"#23362e"),n.text(a.text,a.x,a.y)}return te.from(n.output("arraybuffer"))}var bo={text:new URL("../../apps/editor/assets/fonts/OpenFlightText-Regular.ttf","https://print.invalid/packages/print-export/fonts.ts"),bold:new URL("../../apps/editor/assets/fonts/OpenFlightText-Bold.ttf","https://print.invalid/packages/print-export/fonts.ts"),display:new URL("../../apps/editor/assets/fonts/Alegreya-Bold.ttf","https://print.invalid/packages/print-export/fonts.ts")},Ui;function wt(){return Ui??={text:ne(bo.text).toString("base64"),bold:ne(bo.bold).toString("base64"),display:ne(bo.display).toString("base64")},Ui}var yo=new WeakSet;function Hi(e,t,n){let o=Ri(e,t,n);return yo.add(o),o}function zi(e){return ji(e)}function Cs(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ce(e){if(yo.has(e))return go(e);let{width:t,height:n,lines:o,labels:i}=e,r=o.map((s)=>{let c="M"+s.points.map((l)=>l.join(" ")).join(" L")+(s.closed?" Z":"");return'<path id="'+s.id+'" d="'+c+'" fill="'+(s.fill??"none")+'" stroke="'+(s.stroke??"none")+'" stroke-width="'+(s.stroke?et(s.weight):0)+'"'+(s.dash?' stroke-dasharray="'+s.dash.join(" ")+'"':"")+"/>"}),a=i.map((s)=>'<text x="'+s.x+'" y="'+s.y+'" font-size="'+tt(s.size)+'" fill="'+(s.color??I)+(s.font==="display"?'" font-family="Alegreya, Georgia, serif" font-weight="700':s.font==="bold"?'" font-weight="700':"")+'">'+Cs(s.text)+"</text>");return te.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+t+'mm" height="'+n+'mm" viewBox="0 0 '+t+" "+n+'" font-family="Open Flight Text, Andika, sans-serif" stroke-linejoin="round">'+[...r,...a].join(`
`)+`</svg>
`)}function xt(e,t=[]){if(yo.has(e))return Ni(e,t);let n=new je({unit:"mm",format:[e.width,e.height],compress:!0,putOnlyUsedFonts:!0,precision:5});n.setCreationDate("D:20000101000000+00'00'");let o=t.length?[e,...t]:e;if(n.setFileId(Q(JSON.stringify(o)).slice(0,32)),e.locale)n.setLanguage(e.locale);n.setProperties({title:"Open Flight - Butterfly Glider",author:"Open Flight contributors",subject:"Original design: CERN-OHL-W-2.0. Artwork and text: © Open Flight, free for personal and classroom use; all other rights reserved. "+bt}),yt(n,wt()),n.viewerPreferences({PrintScaling:"None"});for(let[i,r]of[e,...t].entries()){if(i)n.addPage([r.width,r.height]);n.setLineJoin("round");for(let a of r.lines){if(a.stroke)n.setDrawColor(a.stroke);if(a.fill)n.setFillColor(a.fill);n.setLineWidth(a.stroke?et(a.weight):0),n.setLineDashPattern(a.dash??[],0);let s=a.points.map((c,l)=>({op:l?"l":"m",c}));if(n.path(s),a.closed)n.close();if(a.fill&&a.stroke)n.fillStroke();else if(a.fill)n.fill();else n.stroke()}for(let a of r.labels)_t(n,a.font),n.setFontSize(tt(a.size)*72/25.4),n.setTextColor(a.color??I),n.text(a.text,a.x,a.y)}return te.from(n.output("arraybuffer"))}var Ds={en:{lab:"BUTTERFLY WORKSHOP",names:{monarch:"Monarch",morpho:"Blue Morpho",swallowtail:"Swallowtail"},flatSpan:"flat wingspan",scale:"Measure this line",print:"Print at 100% / actual size",legend:["Cut","Wing fold","Tab fold"],heading:"Build your butterfly",step:["Cut out the shape","Lift both wings","Clip the nose","Set each tail tab"],cut:["Follow the outside edge and the","two solid slits on each rear tab.","Stop at the dots. Keep the hinge."],fold:["Print side up, nose away. Keep the","center flat. Measure both outer tips."],clip:["Slide one small, blunt paper clip","onto the nose. Stop its back end","at the cross. Keep the clip in place."],tabs:["Read left and right from behind.","Bend each tab from its own wing."],side:["Left","Right"],flat:"flat",up:"up",down:"down",launch:"Launch gently and level in a clear space.",compare:"Try five level glides with flat tabs. Change one tab, then compare five more.",materials:"Use one sheet of plain copier paper and one small paper clip. Record which ones you use.",note:"Experimental paper glider",source:"Source",mm:"mm",sideMark:["L","R"]},ru:{lab:"МАСТЕРСКАЯ БАБОЧЕК",names:{monarch:"Монарх",morpho:"Голубой морфо",swallowtail:"Махаон"},flatSpan:"размах развёртки",scale:"Измерь эту линию",print:"Печать в масштабе 100%",legend:["Разрез","Сгиб крыла","Сгиб закрылка"],heading:"Собери свою бабочку",step:["Вырежи контур","Подними крылья","Надень скрепку","Отогни язычки"],cut:["Вырежи бабочку по контуру.","Сделай по два надреза на закрылках.","Остановись у точек. Сохрани сгиб."],fold:["Рисунком вверх, носом от себя.","Измерь высоту краёв над столом."],clip:["Надень на нос небольшую скрепку","с тупым концом. Совмести её задний","край с крестиком. Оставь её на месте."],tabs:["Смотри на бабочку сзади.","Отгибай закрылок от плоскости крыла."],side:["Левый","Правый"],flat:"ровно",up:"вверх",down:"вниз",launch:"Запускай мягко и ровно на свободном месте.",compare:"Сделай пять запусков с плоскими закрылками. Отогни один и сравни ещё пять полётов.",materials:"Возьми лист обычной офисной бумаги и небольшую скрепку. Запиши, какие именно.",note:"Экспериментальный планер",source:"Исходник",mm:"мм",sideMark:["Л","П"]},es:{lab:"TALLER DE MARIPOSAS",names:{monarch:"Monarca",morpho:"Morfo azul",swallowtail:"Macaón"},flatSpan:"de envergadura en plano",scale:"Mide esta línea",print:"Imprime al 100 %",legend:["Corte","Pliegue del ala","Pliegue de la aleta"],heading:"Construye tu mariposa",step:["Recorta la forma","Levanta las dos alas","Coloca el clip","Ajusta las aletas"],cut:["Recorta el borde y los dos cortes","cortos de cada aleta de cola.","Para en los puntos. Deja el pliegue."],fold:["Dibujo arriba, punta lejos de ti.","Mide los dos extremos desde la mesa."],clip:["Desliza un clip pequeño por la punta.","Alinea el extremo de atrás con la cruz.","Deja el clip en el mismo sitio."],tabs:["Mira desde atrás para ver los lados.","Dobla cada aleta desde su ala."],side:["Izquierda","Derecha"],flat:"plana",up:"arriba",down:"abajo",launch:"Lanza suave y a nivel en un espacio despejado.",compare:"Haz cinco planeos con las aletas planas. Cambia una aleta y compara otros cinco.",materials:"Usa papel normal de impresora y un clip pequeño. Anota cuáles usaste.",note:"Planeador de papel experimental",source:"Archivo fuente",mm:"mm",sideMark:["I","D"]}},$s={monarch:"Danaus plexippus",morpho:"Morpho peleides",swallowtail:"Papilio machaon"},oe=I,ue=R,It=Di,_o="#FFFFFF";function Os(e){if(e.id==="cut")return{...e,stroke:Y.cut.stroke,weight:Y.cut.weight};if(e.id.startsWith("root-fold-")&&!e.id.endsWith("-halo"))return{...e,...Y.valley};if(e.id.startsWith("tab-hinge-")&&!e.id.endsWith("-halo"))return{...e,...Y.guide,stroke:I};if(e.id.startsWith("tab-slit-")&&!e.id.endsWith("-halo"))return{...e,stroke:I,weight:Y.cut.weight};return e}function kt(e,t,n,o){return Array.from({length:27},(i,r)=>{let a=2*Math.PI*r/26;return[F(e+Math.cos(a)*n),F(t+Math.sin(a)*o)]})}function Rs(e,t){let n=String(Math.round(e*10)/10);return t==="en"?n:n.replace(".",",")}function Wi(e,t,n){let o=ho(e,t,n),i=1.75,r=t.span_mm+3.5,a=F(o.maxY-o.minY+3.5);return ce({width:r,height:a,lines:uo(o.lines,r/2,1.75-o.minY),labels:[]})}function an(e,t,n,o){let[i,r]=Ie[n],a=Ds[o],s=e.geometry,{parameters:c,appearance_id:l,ref:d}=t,p=ho(e,c,l,!0),h=45-p.minY,m=uo(p.lines,i/2,h).map(Os),u=[],f=(j,N,V=oe,ae=0.4,de)=>m.push({id:j,points:N,stroke:V,weight:ae,dash:de}),y=(j,N,V,ae,de=0.28)=>m.push({id:j,points:N,closed:!0,fill:V,stroke:ae,weight:de}),g=(j,N,V,ae=3.1,de=oe,Fe="text")=>u.push({x:j,y:N,text:V,size:ae,color:de,font:Fe}),_=(j,N,V,ae=4.9)=>V.forEach((de,Fe)=>g(j,N+Fe*ae,de,3.05)),w=(j,N,V)=>{y("number-ring-"+j,kt(N+2.6,V-1.3,2.65,2.65),oe),g(N+1.71,V-0.23,String(j+1),2.9,"#FFFFFF"),g(N+7.3,V,a.step[j],S.step,oe,"bold")},P=e.palettes[l].sun,x=l==="coloring"?oe:e.palettes.natural.shade,B=Ye(13,9);m.push(...B.lines),u.push(...B.labels),g(13+B.width+3,12.6,a.lab,S.min,ue),g(12.6,27.1,a.names[e.species],S.display,oe,"display"),g(13,35,$s[e.species]+"   ·   "+c.span_mm+" "+a.mm+" "+a.flatSpan,S.min,ue);let T=i-74;g(T,14.3,a.scale+"  ·  50 "+a.mm,S.min,oe,"bold");let D=qe(T,23.5,o,{note:!1});m.push(...D.lines),u.push(...D.labels),g(T,31.1,a.print,S.min,ue),f("masthead-rule",[[13,39.3],[i-13,39.3]],ue,0.3);for(let[j,N]of[-1,1].entries()){let[V,ae]=p.tab.fromHinge(0.5,s.tab_depth_mm*0.48),de=i/2+N*V*c.span_mm/200,Fe=h+ae;y("tab-badge-"+j,kt(de,Fe,1.9,1.9),_o),g(de-0.92,Fe+0.95,a.sideMark[j],2.65)}let k=150,E=[13,77,i-72],O=[void 0,Y.valley.dash,Y.guide.dash];E.forEach((j,N)=>{f("legend-"+N,[[j,k-1],[j+9.5,k-1]],oe,0.55,O[N]),g(j+12,k,a.legend[N],3.15)}),f("instruction-rule",[[13,154.8],[i-13,154.8]],ue,0.35),g(13,163.3,a.heading,S.title,oe,"display");let C=i/2+3;w(0,13,172.4),_(13,179,a.cut),f("diagram-tab-trailing",[[16,196.2],[46,196.2]],oe,0.42),f("diagram-tab-slit-one",[[21,196.2],[21,192.2]],oe,0.52),f("diagram-tab-slit-two",[[39.5,196.2],[39.5,192.2]],oe,0.52),f("diagram-tab-fold",[[21,192.2],[39.5,192.2]],It,0.48,[0.55,0.85]);for(let[j,N]of[21,39.5].entries())y("diagram-slit-stop-"+j,kt(N,192.2,0.84,0.84),_o,oe,0.4);w(1,C,172.4);let M=s.target_dihedral_deg*Math.PI/180,v=C+27,H=183.5,L=17,z=L*Math.tan(M);f("front-view-datum",[[v-3.2-L,H],[v+3.2+L,H]],ue,0.25,[1,1]),f("front-view-fold",[[v-3.2-L,H-z],[v-3.2,H],[v+3.2,H],[v+3.2+L,H-z]],x,0.9),f("front-view-rise",[[v+5.2+L,H-z],[v+5.2+L,H]],oe,0.32),f("front-view-rise-left",[[v-5.2-L,H-z],[v-5.2-L,H]],oe,0.32);for(let[j,N]of[v-3.2-L,v+3.2+L].entries())y("diagram-outer-tip-"+j,kt(N,H-z,0.75,0.75),_o,oe,0.35);g(v+8+L,H-1.2,s.target_dihedral_deg+"°",3.3),g(v+8+L,H+3.9,"≈ "+Math.round(rn(e,c.span_mm))+" "+a.mm,3.1,It),_(C,189.8,a.fold),f("row-rule",[[13,199],[i-13,199]],ue,0.27),w(3,C,208);for(let[j,N]of[c.left_trim_deg,c.right_trim_deg].entries()){let V=C+j*42,Fe=N*Math.PI/180,St=[V+3+20*Math.cos(Fe),220-20*Math.sin(Fe)];f("gauge-neutral-"+j,[[V,220],[V+26,220]],ue,0.31,[1.3,1]),f("gauge-tab-"+j,[[V+3,220],St],x,0.55),y("gauge-hinge-"+j,kt(V+3,220,0.75,0.75),oe),g(V,215,a.side[j]+"  "+(N>0?"+":"")+N+"°",3.05);let Xt=Math.abs(mo(e,c.span_mm,N)),dt=N===0?a.flat:Rs(Xt,o)+" "+a.mm+" "+(N>0?a.up:a.down);g(V,226,dt,2.95,It)}_(C,232,a.tabs),w(2,13,208),_(13,215,a.clip);let W=24,A=228.2;f("nose-schematic",[[W-3.5,A+10],[W-3.5,A],[W+3.5,A],[W+3.5,A+10]],ue,0.34),f("nose-target",[[W-5.1,A+7],[W+5.1,A+7]],It,0.4,[1.1,0.8]),f("nose-cross",[[W,A+5.7],[W,A+8.3]],It,0.38),f("clip-illustration",[[W+1.5,A+2],[W+1.5,A-1.1],[W+0.9,A-2.1],[W-1.05,A-2.1],[W-1.9,A-1.1],[W-1.9,A+5.8],[W-1.3,A+7],[W+1.4,A+7],[W+2.1,A+5.8],[W+2.1,A+0.9]],x,0.48),y("clip-color-key",kt(W+8,A+6.8,0.8,0.8),P,oe,0.22),g(W+10,A+7.8,s.clip_rear_from_nose_mm+" "+a.mm,2.95),f("test-rule",[[13,242],[i-13,242]],ue,0.35),g(13,247.5,a.launch,3.1),g(13,252,a.compare,3.1),g(13,256.5,a.materials,2.85,ue);let _e="/v1/designs/"+d.design_id+"/revisions/"+d.revision_id;return g(13,r-17.7,a.source+"  "+_e,2.6,ue),g(13,r-12.8,"SHA-256  "+d.source_sha256,2.55,ue),g(13,r-7.8,a.note+"   /   CERN-OHL-W-2.0   /   CC BY-SA 4.0",2.55,ue),{width:i,height:r,lines:m,labels:u,locale:o}}var Ne=(e)=>Error(e);function Tt(e){if(e===void 0)return;let t=he.find((n)=>n.species===e);if(!t)throw Ne("This butterfly model is unavailable.");return t}var Ki=[fe,...he],wo=(e)=>Tt(e)??fe,sn=(e)=>e===void 0?oo:po;function ln(e){return{span_mm:e.span_mm,left_trim_deg:e.left_trim_deg??0,right_trim_deg:e.right_trim_deg??0}}function cn(e,t,n){let o=Tt(n.species_id),{parameters:i,appearance_id:r}=n,a=o?on(o,e,t,ln(i),r):Si(e,t,i.span_mm,r);return nn(a)}function dn(e){let t=Tt(e.species_id);return t?Ti(t,ln(e.parameters)):Bi(e.parameters.span_mm)}function Gi(e){let t=Tt(e.species_id);return t?Wi(t,ln(e.parameters),e.appearance_id):zi(e)}function qi(e,t,n){let o=Tt(e.species_id);return o?an(o,{...e,parameters:ln(e.parameters)},t,n):Hi(e,t,n)}function xo(e,t={},n){let o=wo(e.species_id),i=o.parameter_definitions;for(let[a,s]of Object.entries(t)){let c=i.find((l)=>l.name===a);if(!c)throw Ne("Unknown parameter for this butterfly: "+a);if(!Number.isFinite(s)||s<c.minimum||s>c.maximum||!Number.isInteger((s-c.minimum)/c.step))throw Ne(`Choose ${a} from ${c.minimum} to ${c.maximum} in increments of ${c.step}.`)}let r=n??e.appearance_id;if(!o.appearances.some((a)=>a.appearance_id===r))throw Ne("Select an appearance available for this butterfly.");return{parameters:{...e.parameters,...t},appearance_id:r}}var js={en:{title:"Picture guide",span:"Flat wingspan",left:"Left tab",right:"Right tab",paint:"Colors",up:"up",down:"down",flat:"flat",palette:{natural:"Field colors",carnival:"Carnival",twilight:"Twilight",coloring:"Color your own"},look:"Look from behind the tail toward the nose.",page2:"Fold, tune and try",question:"Flight experiment",mm:"mm",reference:"In the wild",model:"Template",source:"Source",photo:"Photo",folds:"Build steps",tipHeight:"Target height at each outer tip",buildNote:"Optional build note: write down which steps needed help and the two tip heights you measured."},ru:{title:"Инструкция с рисунками",span:"Размах развёртки",left:"Левый язычок",right:"Правый язычок",paint:"Цвета",up:"вверх",down:"вниз",flat:"ровно",palette:{natural:"Окрас бабочки",carnival:"Карнавал",twilight:"Сумерки",coloring:"Раскрась сам"},look:"Смотри от хвоста к носу.",page2:"Сложи, настрой и запусти",question:"Опыт с полётом",mm:"мм",reference:"В природе",model:"Шаблон",source:"Исходник",photo:"Фото",folds:"Шаги сборки",tipHeight:"Высота края каждого крыла",buildNote:"По желанию запиши, на каких шагах понадобилась помощь и какой получилась высота с каждой стороны."},es:{title:"Guía ilustrada",span:"Envergadura en plano",left:"Aleta izquierda",right:"Aleta derecha",paint:"Colores",up:"arriba",down:"abajo",flat:"plana",palette:{natural:"Colores naturales",carnival:"Carnaval",twilight:"Atardecer",coloring:"Para colorear"},look:"Mira desde la cola hacia la punta.",page2:"Coloca el clip, ajusta y planea",question:"Experimento de vuelo",mm:"mm",reference:"En la naturaleza",model:"Patrón",source:"Archivo fuente",photo:"Foto",folds:"Pasos de montaje",tipHeight:"Altura de cada extremo",buildNote:"Si quieres, anota en qué pasos necesitaste ayuda y cuánto medía cada extremo."}},ie=(e)=>e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");function Yi(e){let t=/^\/assets\/field-guide\/([a-z0-9-]+\.(svg|jpg))$/.exec(e);if(!t)throw Error("Unknown field-guide illustration");let n=ne(new URL("../../apps/editor/assets/field-guide/"+t[1],"https://print.invalid/packages/print-export/build-guide.ts"));return"data:"+(t[2]==="svg"?"image/svg+xml":"image/jpeg")+";base64,"+n.toString("base64")}function Vi(e,t,n,o){let i=e[o],r=js[o],a=(g)=>g===0?"0° · "+r.flat:Math.abs(g)+"° "+(g>0?r.up:r.down),s=t.parameters,c=r.palette[t.appearance_id]??t.appearance_id,l=(g,_)=>"<div><dt>"+g+"</dt><dd>"+ie(_)+"</dd></div>",d=[l(r.span,s.span_mm+" "+r.mm),l(r.left,a(s.left_trim_deg)),l(r.right,a(s.right_trim_deg)),l(r.paint,c)].join(""),p=he.find((g)=>g.species===e.id),h=Math.round(rn(p,s.span_mm)),m=i.steps.map((g,_)=>`<section class="step"><span class="number">${_+1}</span>
    <div><h3>${ie(g.title)}</h3><p>${ie(g.body)}</p>${g.id==="fold"?`<p><strong>${r.tipHeight} · ≈ ${h} ${r.mm}</strong></p>`:""}</div>
    <img src="${Yi(g.diagram)}" alt=""></section>`),u=e.photo.local_path?`<img class="photo" src="${Yi(e.photo.local_path)}" alt="${ie(i.photo_alt)}">`:"",f=ie(i.common_name),y=ie(t.ref.design_id)+" / "+ie(t.ref.revision_id);return`<!doctype html><html lang="${o}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${f} · ${r.title} · Open Flight</title><style>
${$i({paper:n})}
</style><article><header><b>Open Flight</b><span>${r.title} · 1 / 2</span></header>
<h1>${f}</h1><p><i>${ie(e.scientific_name)}</i></p><dl>${d}</dl><p>${r.look}</p>
<h2>${r.folds}</h2>${m.slice(0,3).join("")}
<div class="nature">${u}<div><h3>${r.reference}</h3><p>${ie(i.observation)}</p><small>${r.photo} · <a href="${ie(e.photo.url)}">${ie(e.photo.creator)} · Pixabay</a></small></div></div>
<footer>${r.model} · ${y}</footer></article>
<article><header><b>Open Flight · ${f}</b><span>${r.title} · 2 / 2</span></header><h2>${r.page2}</h2>
${m.slice(3).join("")}<h2>${r.question}</h2><p>${ie(i.flight_question)}</p><p>${r.buildNote}</p>
<footer><a href="${ie(e.trim_reference.url)}">${ie(e.trim_reference.source)}</a> · <a href="${ie(e.natural_history.url)}">${ie(e.natural_history.source)}</a><br>${r.model} · ${y}<br>${r.source} SHA-256 · ${ie(t.ref.source_sha256)}</footer></article></html>`}var Ji={monarch:{en:{fold:"Put the colored side up and keep the middle strip flat on the table. Fold both wings up along the long dashed lines. Look from behind and match the two sides to 12° above the table.",launch:"Stand in a clear space. Hold the middle strip, level the nose and give a gentle push. Try both tabs flat first. Then lift one tab and repeat from the same spot. Mark where each glide lands."},ru:{fold:"Положи бабочку рисунком вверх и прижми среднюю полоску к столу. Отогни оба крыла вверх по длинным штриховым линиям. Посмотри сзади и выровняй крылья под углом 12° к столу.",launch:"Найди свободное место. Возьми модель за среднюю полоску, держи нос горизонтально и мягко толкни вперёд. Сначала оставь язычки ровными. Затем подними один и повтори запуск с того же места. Отметь места посадки."}},morpho:{en:{fold:"Put the colored side up and keep the middle strip flat on the table. Fold both wings up along the long dashed lines. Look from behind and match the two sides to 16° above the table.",launch:"Stand in a clear space. Hold the middle strip, level the nose and give a gentle push. Try both tabs flat first. Then lift one tab and repeat from the same spot. Mark where each glide lands."},ru:{fold:"Положи бабочку рисунком вверх и прижми среднюю полоску к столу. Отогни оба крыла вверх по длинным штриховым линиям. Посмотри сзади и выровняй крылья под углом 16° к столу.",launch:"Найди свободное место. Возьми модель за среднюю полоску, держи нос горизонтально и мягко толкни вперёд. Сначала оставь язычки ровными. Затем подними один и повтори запуск с того же места. Отметь места посадки."}},swallowtail:{en:{fold:"Put the colored side up and keep the middle strip flat on the table. Fold both wings up along the long dashed lines. Look from behind and match the two sides to 10° above the table.",launch:"Stand in a clear space. Hold the middle strip, level the nose and give a gentle push. Try both tabs flat first. Then lift one tab and repeat from the same spot. Mark where each glide lands."},ru:{fold:"Положи бабочку рисунком вверх и прижми среднюю полоску к столу. Отогни оба крыла вверх по длинным штриховым линиям. Посмотри сзади и выровняй крылья под углом 10° к столу.",launch:"Найди свободное место. Возьми модель за среднюю полоску, держи нос горизонтально и мягко толкни вперёд. Сначала оставь язычки ровными. Затем подними один и повтори запуск с того же места. Отметь места посадки."}}};var nt=JSON.parse(ne(new URL("../field-guide/species.json","https://print.invalid/packages/product-core/content.ts"),"utf8")),Ns=[["build-en","en","lesson","Build the Butterfly Glider","Cut, fold and set the clip.","content/en/butterfly-001/build.md"],["build-ru","ru","lesson","Соберите планер-бабочку","Вырежьте планер, согните крылья и установите скрепку.","content/ru/butterfly-001/build.md"],["build-es","es","lesson","Construye el planeador mariposa","Recorta, dobla y coloca el clip.","content/es/butterfly-001/build.md"],["garden-gate-en","en","game","Garden Gate","Count gate passes and measure landing error.","games/garden-gate/en.md"],["garden-gate-ru","ru","game","Садовые ворота","Считайте проходы и измеряйте расстояние до цветка.","games/garden-gate/ru.md"],["garden-gate-es","es","game","La puerta del jardín","Cuenta los cruces por la puerta y mide la distancia hasta la flor.","games/garden-gate/es.md"]],Us=Ns.map(([e,t,n,o,i,r])=>{let a=ne(new URL("../../"+r,"https://print.invalid/packages/product-core/content.ts"),"utf8");return{ref:{activity_id:e,revision_id:"a1",content_sha256:Q(a)},kind:n,title:o,locale:t,aircraft_kinds:["butterfly_glider"],summary:i,content_markdown:a,evidence_classification:n==="game"?"untested_activity":"instruction"}});function Xi(e,t,n){let o=e[t],i=n==="w1"&&t!=="es"?Ji[e.id][t]:void 0,r={en:"Build the ",ru:"Соберите планер «",es:"Construye la mariposa "}[t]+o.common_name+(t==="ru"?"»":""),a=["# "+r,o.observation,...o.steps.map((s,c)=>{let l=i&&(s.id==="fold"||s.id==="launch")?i[s.id]:s.body;return"## "+(c+1)+". "+s.title+`

`+l}),o.flight_question,"["+e.photo.creator+" · Pixabay]("+e.photo.url+")","["+e.trim_reference.source+"]("+e.trim_reference.url+")"].join(`

`)+`
`;return{ref:{activity_id:"workshop-"+e.id+"-"+t,revision_id:n,content_sha256:Q(a)},kind:"lesson",title:r,locale:t,aircraft_kinds:["butterfly_glider"],summary:o.flight_question,evidence_classification:"instruction",content_markdown:a,species_id:e.id}}var Hs=nt.flatMap((e)=>["en","ru","es"].map((t)=>Xi(e,t,"w2"))),zs=nt.flatMap((e)=>["en","ru"].map((t)=>Xi(e,t,"w1"))),Zi=[...Us,...Hs].sort((e,t)=>e.ref.activity_id<t.ref.activity_id?-1:e.ref.activity_id>t.ref.activity_id?1:0);function Qi(e,t){let n=(o)=>o.ref.activity_id===e&&o.ref.revision_id===t;return Zi.find(n)??zs.find(n)}function pn(e,t){return Zi.filter((n)=>(!t||n.locale===t)&&(n.kind==="game"||("species_id"in n?n.species_id===e:e===void 0)))}function er(e,t,n="en"){let o=t?.species_id,i=t?.parameters;return{schema_version:1,record_type:"flight_test",test_id:e.design_id+"-"+e.revision_id+"-planned",status:"planned",is_example:!1,evidence_kind:"physical",design:{design_id:e.design_id,revision:e.revision_id,source_sha256:e.source_sha256},protocol:{protocol_id:o?"wing-trim":"clip-position",revision:o?"w1":"b1",acceptance_rule:null,defined_at:null},setup:{aircraft_instance_id:null,material_spec:null,finished_mass_g:null,balance_mm_from_nose:null,launch_method:null,release_height_m:null,environment:null},performed_at:null,performed_by:null,trials:[],evidence_artifacts:[],review:{decision:"pending",reviewer:null,reviewed_at:null},notes:o&&i?n==="ru"?`Размах развёртки ${i.span_mm} мм. Если смотреть сзади, левый клапан ${i.left_trim_deg}°, правый ${i.right_trim_deg}°. Плюс означает сгиб вверх. Сравните плоские клапаны с одним изменённым. Чередуйте настройки по пять бросков с одной высоты. Используйте те же бумагу и скрепку. Запишите направление и место посадки при каждой попытке.`:n==="es"?`Montaje previsto de ${o}, envergadura en plano de ${i.span_mm} mm. Desde atrás, aleta izquierda ${i.left_trim_deg}° y derecha ${i.right_trim_deg}°. El signo + indica hacia arriba. Empieza con las aletas planas. Compara cinco lanzamientos con cada ajuste, cambiando una sola aleta. Mantén el mismo papel, clip y altura. Anota la dirección y el primer contacto con el suelo en cada intento.`:`Planned ${o} build, ${i.span_mm} mm flat span. Set left trim to ${i.left_trim_deg}° and right trim to ${i.right_trim_deg}°, viewed from behind (positive up). Start with flat tabs and change one tab. Alternate five gentle releases of each configuration with the same paper, clip and height. Record every landing and observed direction.`:{en:"Plan only. Record the actual station, stock, print calibration and launch conditions with the raw observations.",ru:"Запишите положение скрепки, бумагу, контроль масштаба и условия запуска вместе с наблюдениями.",es:"Anota la posición del clip, el papel, la escala de impresión y las condiciones de lanzamiento junto con las observaciones."}[n]}}function ko(e,t,n,o,i,r,a,s,c){let l=wo(c),d={parameters:o,appearance_id:i,species_id:c},p=cn(e,t,d),h={design_id:e,revision_id:t,source_sha256:Q(p)};return{source:p,dto:{ref:h,head_revision_id:t,name:n,kind:"butterfly_glider",...c?{species_id:c}:{},visibility:r?"private":"public",parameters:o,parameter_definitions:l.parameter_definitions,appearance_id:i,supported_appearances:l.appearances,evidence_state:r?"modified_experiment":"concept",evidence_record_ids:[],geometry:dn(d),created_at:s,provenance:{origin:a,parent:r,generator_revision:sn(c),rights:l.rights}}}}function tr(e,t,n){let{dto:o,source:i}=e,r=pn(o.species_id,t.locale),a=(t.activities??[]).map((c)=>{let l=r.find((d)=>d.ref.activity_id===c.activity_id&&d.ref.revision_id===c.revision_id&&d.ref.content_sha256===c.content_sha256);if(!l)throw Ne("Select an exact activity revision in the requested language.");return l}),s=t.formats.some((c)=>c==="pdf"||c==="svg")?qi(o,t.page_size,t.locale):void 0;for(let c of t.formats)switch(c){case"svg":n("print-svg","image/svg+xml",ce(s));break;case"pdf":n("print-pdf","application/pdf",xt(s));break;case"source_json":n("source","application/json",i);break;case"trial_sheet":n("trial","application/json",JSON.stringify(er(o.ref,o,t.locale),null,2)+`
`);break;case"illustrated_guide":{let l=nt.find((p)=>p.id===o.species_id);if(!l)throw Ne("The picture guide is available for the three workshop butterflies.");let d=r.find((p)=>p.kind==="lesson");n("guide","text/html",Vi(l,o,t.page_size,t.locale),[d.ref]);break}case"instructions":case"activity_assets":{let l=c==="instructions"?"lesson":"game",p=(a.length?a:r).filter((h)=>h.kind===l);if(!p.length)throw Ne("Select a matching "+l+" for "+c+" or omit the activity filter.");for(let h of new Set(p)){let m=o.ref.design_id+" / "+o.ref.revision_id+" / "+o.ref.source_sha256+`

`;n(l,"text/markdown",m+h.content_markdown,[h.ref])}break}}}var or=["cut","center","wings","table","clip","launch"],Fo={en:[["Cut out your butterfly","Start with the colors up and the nose pointing away. Cut only around the outside edge. Keep the paper between the wings whole. Ask a helper to cut around the tight corners.","The butterfly is one piece, with three fold lines down the middle."],["Bring the wingtips together","Lift both wings until the tips meet and the colored faces touch. Pinch the dotted center crease from nose to tail.","The tips line up and the colors are inside."],["Fold each wing back","Ask a helper to pinch the folded strip, or hold it with one hand. Fold one whole wing out along its dash-dot line, then the other.","Each wing has its own crease, and the two layers of the strip still touch."],["Set the wings flat","Place the butterfly color-side down on a flat table. Keep the folded strip standing straight up as you gently press both wings onto the table.","Both wings touch the table. The folded strip stands between them."],["Turn over and add the clip","Turn it color-side up, with the folded strip underneath. Slide a small rounded paper clip (about 6–8 mm wide) onto the nose so it grips both layers. Look from the side and stop with the back of the clip directly under the dots by the folds.","The clip holds both layers. Both wings sit at the same height."],["Let it glide","Hold the folded strip just behind the clip. Point the nose straight ahead with both wings level, then let go with a gentle forward push.","Watch where it touches down first. Point to that spot, or mark it and compare five launches."]],es:[["Recorta tu mariposa","Pon los colores hacia arriba y apunta la punta hacia delante. Recorta solo el borde de fuera. Deja entera la parte entre las alas. Pide ayuda para recortar las esquinas más cerradas.","La mariposa queda en una sola pieza, con tres líneas de doblez en el centro."],["Junta las puntas de las alas","Levanta las dos alas hasta juntar sus puntas y las caras de color. Marca con los dedos el doblez central de puntos, de la punta a la cola.","Las puntas coinciden y el color queda dentro."],["Dobla cada ala hacia fuera","Pide ayuda para sujetar la tira doblada o sujétala con una mano. Dobla un ala entera hacia fuera por su línea de rayas y puntos, y luego la otra.","Cada ala tiene su propio doblez y las dos capas de la tira siguen juntas."],["Apoya las alas en la mesa","Pon la mariposa con el color hacia abajo sobre una mesa plana. Mantén la tira doblada de pie y presiona suavemente las dos alas contra la mesa.","Las dos alas tocan la mesa. La tira doblada queda de pie entre ellas."],["Dale la vuelta y pon el clip","Dale la vuelta para dejar el color arriba y la tira doblada debajo. Desliza un clip pequeño y redondeado (de unos 6–8 mm de ancho) en la punta, abrazando las dos capas. Mira de lado y deja el extremo trasero del clip justo debajo de los puntos junto a los dobleces.","El clip agarra las dos capas. Las alas quedan a la misma altura."],["Deja que planee","Sujeta la tira doblada justo detrás del clip. Apunta la punta hacia delante con las alas a la misma altura, y suelta la mariposa con un empujón suave.","Mira dónde toca el suelo por primera vez. Señala ese lugar, o márcalo y compara cinco lanzamientos."]],ru:[["Вырежи бабочку","Положи лист цветной стороной вверх, носом от себя. Вырежи бабочку только по внешнему краю. Оставь бумагу между крыльями целой. Попроси взрослого помочь с крутыми поворотами.","Бабочка осталась целой, а в центре видны три линии сгиба."],["Соедини кончики крыльев","Подними оба крыла, чтобы их кончики совпали, а цветные стороны соприкоснулись. Прижми пальцами сгиб по точкам от носа до хвоста.","Кончики совпадают, цветные стороны внутри."],["Отогни каждое крыло","Попроси взрослого придержать сложенную полоску или зажми её одной рукой. Отогни одно крыло целиком наружу по линии из штрихов и точек, потом второе.","У каждого крыла свой сгиб, а слои полоски прижаты друг к другу."],["Уложи крылья на стол","Положи бабочку цветной стороной вниз на ровный стол. Держи сложенную полоску торчком и мягко прижми оба крыла к столу.","Оба крыла касаются стола. Сложенная полоска стоит между ними."],["Переверни и надень скрепку","Переверни бабочку цветной стороной вверх, чтобы сложенная полоска оказалась снизу. Надень на нос маленькую закруглённую скрепку шириной около 6–8 мм, захватив оба слоя. Посмотри сбоку. Задний край скрепки должен быть прямо под точками у сгибов.","Скрепка держит оба слоя. Крылья на одной высоте."],["Отпусти бабочку в полёт","Держи сложенную полоску сразу за скрепкой. Направь нос прямо перед собой, выровняй крылья и отпусти бабочку лёгким толчком вперёд.","Заметь, где бабочка впервые коснулась пола. Покажи это место или отметь его и сравни пять запусков."]]},Ws={en:{pattern:"Printed side up",center:"Center fold",wings:"Wing folds",rear:"From tail toward nose",side:"Side view",start:"Start",finish:"Finish",table:"Table",strip:"Folded strip",mark:"Back of clip",grip:"Hold here",nose:"Nose",mm:"mm"},es:{pattern:"Color hacia arriba",center:"Doblez central",wings:"Dobleces de las alas",rear:"De la cola a la punta",side:"Vista lateral",start:"Inicio",finish:"Final",table:"Mesa",strip:"Tira doblada",mark:"Parte trasera del clip",grip:"Sujeta aquí",nose:"Punta",mm:"mm"},ru:{pattern:"Цветом вверх",center:"Сгиб в центре",wings:"Сгибы крыльев",rear:"Вид от хвоста к носу",side:"Вид сбоку",start:"Начало",finish:"Конец",table:"Стол",strip:"Сложенная полоска",mark:"Задний край скрепки",grip:"Держи здесь",nose:"Нос",mm:"мм"}};function ir(e="en"){return(Object.hasOwn(Fo,e)?Fo[e]:Fo.en).map(([n,o,i],r)=>({id:or[r],title:n,action:o,check:i}))}var Te=q.diagramInk,nr=q.lineValley,Po=q.diagramArrow,rr=fo.valley,Mo=fo.mountain,ar=q.diagramBack,vo=(e)=>e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ot=([e,t])=>`${e.toFixed(2)},${t.toFixed(2)}`,Ft=(e)=>`M ${e.map(ot).join(" L ")}`,se=(e,t,n,o="middle")=>`<text x="${e}" y="${t}" text-anchor="${o}">${vo(n)}</text>`,Ct=(e,t)=>`<path d="${Ft(e)}" fill="none" stroke="${Te}" stroke-width="2" stroke-linecap="round" stroke-dasharray="${t}"/>`;function Ve(e,t,n){let o=Math.atan2(n[1]-t[1],n[0]-t[0]),i=[-0.52,0.52].map((r)=>[n[0]-Math.cos(o+r)*9,n[1]-Math.sin(o+r)*9]);return`<path d="M ${ot(e)} Q ${ot(t)} ${ot(n)} M ${ot(i[0])} L ${ot(n)} L ${ot(i[1])}" fill="none" stroke="${Po}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`}function Ks(e,t){let n=e.replace("<svg ",'<svg x="20" y="25" width="360" height="184" aria-hidden="true" ').replaceAll(' id="',' id="lesson-');return`${se(200,17,t.pattern)}
    ${n}
    ${Ct([[20,223],[46,223]],rr)}${se(53,228,t.center,"start")}
    ${Ct([[211,223],[237,223]],Mo)}${se(244,228,t.wings,"start")}`}function mn(e,t,n,o,i,r,a,s){let c=r?1:-1,l=t+c*s*Math.sin(o),d=Math.max(2,s*Math.cos(o));return[-1,1].map((p)=>{let h=[e+p*d,l],m=[h[0]+p*n*Math.cos(i),l+c*n*Math.sin(i)],u=[h,m].map(([f,y])=>[f-1.3*p*Math.sin(i),y+1.3*c*Math.cos(i)]);return`<path d="${Ft([[e,t],h])}" fill="none" stroke="${Te}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="${Ft([h,m])}" fill="none" stroke="${Te}" stroke-width="6" stroke-linecap="round"/>
      <path d="${Ft([h,m])}" fill="none" stroke="${a.diagramFront}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="${Ft(u)}" fill="none" stroke="${a}" stroke-width="1.7" stroke-linecap="round"/>`}).join("")}function Gs(e,t,n,o){let i=Math.PI/2,r=e===1;return`${se(200,30,t.rear)}
    ${se(100,69,t.start)}${se(300,69,t.finish)}
    <path d="M200 55v145" stroke="${n.rule}"/>
    ${mn(100,174,62,r?0:i,r?0:i,!1,n,o)}
    ${mn(300,174,62,i,r?i:0,!1,n,o)}
    ${r?`
      ${Ve([31,162],[31,129],[64,113])}${Ve([169,162],[169,129],[136,113])}
      ${Ct([[100,182],[100,200]],rr)}${se(100,219,t.center)}
    `:`
      ${Ve([91,101],[55,96],[43,132])}${Ve([109,101],[145,96],[157,132])}
      ${Ct([[74,169],[91,160]],Mo)}${Ct([[126,169],[109,160]],Mo)}
      ${se(100,219,t.wings)}
    `}`}function qs(e,t,n){return`${se(200,30,e.rear)}
    <path d="M28 145 H372 V186 H28 Z" fill="${ar}"/>
    <path d="M28 145 H372" stroke="${Te}" stroke-width="2"/>
    ${mn(200,145-n,121,Math.PI/2,0,!0,t,n)}
    ${Ve([75,83],[75,102],[75,125])}${Ve([325,83],[325,102],[325,125])}
    <path d="M200 117V89" fill="none" stroke="${Te}" stroke-width="1.4"/>
    ${se(200,82,e.strip)}${se(200,173,e.table)}`}function Ys(e,t,n,o,i){let r=e===5,a=82,s=143,c=Math.min(3.15,280/n.body_length_mm),l=82+n.clip_station_mm*c,d=82+n.body_length_mm*c,p=n.keel_depth_mm*c,h=r?l+32:l;return`${se(200,27,t.rear)}
    ${mn(200,86,110,Math.PI/2,0,!1,o,i)}
    <path d="M196 75v10q4 10 8 0v-10" fill="none" stroke="${Po}" stroke-width="2.4"/>
    ${se(200,121,t.side)}
    <path d="${Ft([[82,143],[d,143],[d,143+p],[82,143+p]])} Z" fill="${ar}" stroke="${Te}" stroke-width="1.8"/>
    <path d="M82 143H${d}" stroke="${o}" stroke-width="4"/>
    ${r?"":`<circle cx="${l}" cy="143" r="3" fill="${nr}"/><path d="M${l} 147v15" stroke="${nr}" stroke-dasharray="2 2"/>`}
    <path d="M${l} 161H85a6 6 0 0 1 0 -12h${l-82-10}a3 3 0 0 1 0 6h-${l-82-17}" fill="none" stroke="${Te}" stroke-width="2.5" stroke-linecap="round"/>
    ${r?`<circle cx="${h}" cy="156" r="7" fill="${Po}"/>${Ve([74,155],[56,155],[34,155])}`:`${Ve([31,155],[52,155],[74,155])}`}
    <path d="M${h} 171v18h9" fill="none" stroke="${Te}" stroke-width="1.4"/>
    ${se(h+13,194,r?t.grip:t.mark,"start")}
    ${r?se(79,124,t.nose):`<path d="M82 209v8m0-4h${l-82}m0-4v8" stroke="${Te}"/>${se(l+10,218,`${n.clip_station_mm} ${t.mm}`,"start")}`}`}function sr(e,t,n,o){let i=e.locale,r=Number.isInteger(t)&&t>=0&&t<or.length?t:0,a=Ws[i],{title:s,action:c,check:l}=e.steps[r],d=1.875*e.keel_depth_mm,p;if(r===0)p=Ks(o(),a);else if(r<3)p=Gs(r,a,n,d);else if(r===3)p=qs(a,n,d);else p=Ys(r,a,e,n,d);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" role="img" lang="${i}" aria-label="${vo(`${s}. ${c} ${l}`)}" font-family="system-ui, sans-serif" font-size="14" fill="${Te}">
    <title>${vo(s)}</title>
    <rect width="400" height="240" rx="12" fill="${n.surface}"/>
    ${p}
  </svg>`}var xe=6;var md=Object.freeze(["cut","whole"]);var lr={en:{title:"Back of the sheet",flip:(e)=>"Print both pages double-sided, flipping on the "+(e?"short":"long")+" edge, to see the fold lines on both faces.",swap:"Folds that are valleys on the front are mountains here.",check:"Hold the sheet to a window: each pair of crosses should overlap."},ru:{title:"Оборот листа",flip:(e)=>"Печатайте обе страницы с двух сторон, переворот по "+(e?"короткому":"длинному")+" краю: линии сгибов будут видны с обеих сторон.",swap:"Сгибы «долиной» на лицевой стороне здесь становятся «горой».",check:"Посмотрите лист на просвет: кресты должны совпасть."},es:{title:"Reverso de la hoja",flip:(e)=>"Imprime las dos páginas a doble cara, girando por el borde "+(e?"corto":"largo")+", para ver las líneas en las dos caras.",swap:"Los dobleces en valle de la cara impresa aquí son en montaña.",check:"Mira la hoja a contraluz: cada par de cruces debe coincidir."}};function Pt(e,t=!1,n){let o=lr[e]??lr.en,i=n??((r)=>r);return{title:i(o.title),lines:[o.flip(t),o.swap,o.check].map(i)}}var cr=8,Lo=he[0].parameter_definitions.find(({name:e})=>e==="span_mm"),Vs=he.map(({species:e})=>e);function dr(e){let{minimum:t,maximum:n,step:o}=Lo;return Number.isInteger(e)&&e>=t&&e<=n&&(e-t)%o===0}var Js="experimental_unvalidated",X=I,pr=Y.valley.stroke,Dt=Y.mountain.stroke,ye=I,Eo="#FFFFFF",Ao=Y.valley.dash,So=Y.mountain.dash;function un(e){let t=he.find((n)=>n.species===e);if(!t)throw Error("Unknown folded butterfly species");return t}function mr(e={},t="en"){let{format:n="open-flight-folded-butterfly",revision:o="k1",species:i="monarch",appearance_id:r="natural",paper:a="A4"}=e;if(n!=="open-flight-folded-butterfly")throw Error("Unknown folded butterfly source format");if(o!=="k1")throw Error("Unknown folded butterfly revision");let s=un(i),{span_mm:c=s.parameters.span_mm}=e;if(!dr(c)){let{minimum:h,maximum:m,step:u}=Lo;throw Error(`Finished span must be from ${h} to ${m} mm in ${u} mm increments`)}if(!Object.hasOwn(s.palettes,r))throw Error("Unknown butterfly appearance");if(!Object.hasOwn(Ie,a))throw Error("Unknown paper size");if(!Object.hasOwn($t,t))throw Error("Unknown print locale");let{nose_y:l,abdomen_y:d,clip_rear_from_nose_mm:p}=s.geometry;return{format:n,revision:o,species:i,span_mm:c,appearance_id:r,paper:a,locale:t,keel_depth_mm:cr,flat_span_mm:c+2*cr,clip_station_mm:p,body_length_mm:d-l,nose_y_mm:l,abdomen_y_mm:d,evidence:Js,steps:ir(t)}}function fn(e){let t=un(e.species),n=be(t),{nose_y_mm:o,abdomen_y_mm:i,keel_depth_mm:r,clip_station_mm:a}=e,s=(w)=>([P,x])=>[F(P+w*r),x],c=n.outline.map((w)=>J(w,e.span_mm)),l=c.findIndex(([w,P])=>w===0&&P===i),d=c.slice(0,l+1).map(s(1)),p=[c[l],...c.slice(l+1),c[0]].map(s(-1)),h=[...d,...p],m=[[-r,o],[r,o],[r,i],[-r,i]],u=[-r,0,r].map((w)=>({id:w===0?"center-valley":w<0?"left-mountain":"right-mountain",points:[[w,o],[w,i]],dash:w===0?Ao:So,stroke:w===0?pr:Dt,weight:0.46})),f=[-1,1].map((w)=>({id:w<0?"left-clip-stop":"right-clip-stop",points:[[w,o+a],[w*(r-1),o+a]],stroke:ye,weight:0.56})),y=[-1,1].map((w)=>({id:w<0?"left-clip-shoulder":"right-clip-shoulder",points:Array.from({length:16},(P,x)=>{let B=x*Math.PI/8;return[F(w*(r+2.3)+0.65*Math.cos(B)),F(o+a+0.65*Math.sin(B))]}),closed:!0,fill:ye,stroke:Eo,weight:0.45})),g=Le(t,e.appearance_id,e.span_mm,n),_=[{id:"paper-web",points:m,closed:!0,fill:"#FFFFFF"},{...g[0],id:"wing-background",points:d,stroke:void 0},{...g[0],id:"wing-background-left",points:p,stroke:void 0}];for(let w of g.slice(1))for(let P of[-1,1]){let x=Xs(w,P);for(let[B,T]of x.entries())_.push({...w,id:w.id+(P<0?"-l-":"-r-")+B,points:T.map(s(P))})}for(let w of[...u,...f])_.push({...w,id:w.id+"-halo",weight:1.25,stroke:Eo,dash:void 0},w);return _.push(...y),_.push({id:"cut",points:h,closed:!0,stroke:X,weight:0.52}),{outline:h,web:m,left:p,right:d,originalOutline:c,creases:u,clipStops:f,shoulders:y,lines:_}}function Xs(e,t){let n=e.points,o=([s])=>s*t>=0;if(n.every(o))return[n];if(!n.some(([s])=>s*t>0))return[];let i=([s,c],[l,d])=>[0,F(c-(d-c)*s/(l-s))];if(e.closed){let s=n.flatMap((c,l)=>{let d=n[(l+n.length-1)%n.length],p=o(d)===o(c)?[]:[i(d,c)];if(o(c))p.push(c);return p});return s.length>=3?[s]:[]}let r=[],a=o(n[0])?[n[0]]:[];for(let s=1;s<n.length;s++){let c=n[s-1],l=n[s];if(o(c)!==o(l)){if(a.push(i(c,l)),!o(l)){if(a.length>1)r.push(a);a=[]}}if(o(l))a.push(l)}if(a.length>1)r.push(a);return r}var $t={en:{names:{monarch:"Monarch",morpho:"Blue morpho",swallowtail:"Swallowtail"},note:"Experimental folded body · Physical build and flight trials pending",print:"Print at 100% / actual size. Measure this line before cutting.",labels:["Cut","Center valley","Wing mountains","Clip stop"],build:"Build with scissors and one small rounded paper clip",span:"finished span",flat:"flat span",rear:"View from tail toward nose",guide:"How to build and launch",next:"Follow the illustrated guide “How to build and launch”.",gauge:"Full-size nose and clip gauge",gaugeHelp:"Place the folded body on its side. Match its nose to the left line.",gaugeStop:"The back end of the clip should meet the thick stop line.",nose:"Nose",clip:"Back of clip",assembledTop:"Assembled · top view",assembledRear:"Tail view · both wings level",keelLayers:"Two layers touch"},es:{names:{monarch:"Monarca",morpho:"Morfo azul",swallowtail:"Macaón"},note:"Cuerpo plegado experimental · Pendiente de probar en papel y en vuelo",print:"Imprime al 100 % en tamaño real. Mide esta línea antes de recortar.",labels:["Corte","Doblez central","Dobleces de alas","Tope del clip"],build:"Construye con tijeras y un clip pequeño y redondeado",span:"envergadura final",flat:"envergadura en plano",rear:"Vista de la cola a la punta",guide:"Cómo construir y lanzar",next:"Sigue la guía ilustrada «Cómo construir y lanzar».",gauge:"Guía del clip a tamaño real",gaugeHelp:"Apoya de lado el cuerpo plegado. Alinea su punta con la línea izquierda.",gaugeStop:"El extremo trasero del clip debe llegar a la línea de tope gruesa.",nose:"Punta",clip:"Extremo trasero",assembledTop:"Plegada · vista superior",assembledRear:"Desde la cola · alas al mismo nivel",keelLayers:"Las dos capas se tocan"},ru:{names:{monarch:"Монарх",morpho:"Голубой морфо",swallowtail:"Махаон"},note:"Опытный сложенный корпус · Сборку и полёт ещё предстоит испытать",print:"Печатай в масштабе 100%. Перед вырезанием измерь эту линию.",labels:["Разрез","Сгиб в центре","Сгибы крыльев","Метка скрепки"],build:"Для сборки нужны ножницы и небольшая закруглённая скрепка",span:"размах крыльев",flat:"размах развёртки",rear:"Вид от хвоста к носу",guide:"Сборка и запуск",next:"Смотри рисунки в разделе «Сборка и запуск».",gauge:"Шкала для скрепки в натуральную величину",gaugeHelp:"Положи сложенный корпус набок. Совмести нос с левой линией.",gaugeStop:"Задний край скрепки должен совпасть с толстой линией упора.",nose:"Нос",clip:"Задний край",assembledTop:"В сборе · вид сверху",assembledRear:"Вид с хвоста · крылья на одном уровне",keelLayers:"Два слоя соприкасаются"}};function Mt(e,t,n,o=1){return e.map((i)=>({...i,points:i.points.map(([r,a])=>[F(t+o*r),F(n+o*a)])}))}function hn(e,t){let n=[],o="";for(let i of e.split(" ")){let r=o?o+" "+i:i;if(o&&r.length>t)n.push(o),o=i;else o=r}if(o)n.push(o);return n}function hr(e,t,n){let o=[],i=(a,s,c=X,l=0.48)=>o.push({id:e+"-"+a,points:s,stroke:c,weight:l}),r=(a,s)=>{i(a,s,Dt);let[c,l]=s.at(-1),[d,p]=s.at(-2),h=Math.atan2(l-p,c-d),m=(u)=>[c-1.45*Math.cos(h+u),l-1.45*Math.sin(h+u)];i(a+"-tip",[m(0.48),[c,l],m(-0.48)],Dt)};if(e==="cut"){let s=Math.min(...n.outline.map((c)=>c[1]));i("shape",n.outline.map(([c,l])=>[c*0.11,(l-s)*0.11])),o[0].closed=!0;for(let c of n.creases)i(c.id,c.points.map(([l,d])=>[l*0.11,(d-s)*0.11]),c.stroke,0.32)}else if(e==="center")i("paper",[[-12,5],[-4,5],[0,5],[4,5],[12,5]]),i("valley",[[0,4.45],[0,5.55]],pr,0.85),r("left-arrow",[[-12,4],[-10,1.8],[-7,0.5]]),r("right-arrow",[[12,4],[10,1.8],[7,0.5]]);else if(e==="wings")i("pinched",[[-1,7],[-1,2],[-1,0]],X),i("pinched-other",[[1,7],[1,2],[1,0]],X),i("crease",[[-1,3],[1,3]],Dt,0.65),r("left-arrow",[[-2,1],[-6,1.5],[-10,4]]),r("right-arrow",[[2,1],[6,1.5],[10,4]]);else if(e==="table")i("table",[[-15,6.5],[15,6.5]],R,0.7),i("paper",[[-12,6],[-0.55,6],[-0.55,0.5],[0.55,0.5],[0.55,6],[12,6]]),r("left-press",[[-8,0],[-8,4.9]]),r("right-press",[[8,0],[8,4.9]]);else if(e==="clip"){let s=-12+t.clip_station_mm*0.69;i("wall",[[-12,0.5],[13,0.5],[13,7.5],[-12,7.5],[-12,0.5]]),i("stop",[[s,1.1],[s,6.9]],ye,0.52),i("clip",[[-13.8,4.6],[s-1.2,4.6],[s,3.8],[s-1.2,3],[-12.65,3]],Dt,0.62)}else i("level",[[-12,1.5],[0,1.5],[12,1.5]]),i("grip",[[-0.48,1.5],[-0.48,7.1],[0.48,7.1],[0.48,1.5]]),i("finger-left",[[-3.2,4.7],[-2.1,6.15],[-0.55,6.15]],ye),i("finger-right",[[3.2,4.7],[2.1,6.15],[0.55,6.15]],ye);return o}function ur(e,t,n=!1){let[o,i]=Ie[e.paper],r=$t[e.locale],a=Mt(t.lines,o/2,29),s=[],c=(h,m,u,f,y=X,g="text")=>s.push({x:h,y:m,text:u,size:f,color:y,font:g}),l=Ye(9,6.5);a.push(...l.lines),s.push(...l.labels),c(9+l.width+2,10,"K1",S.min,R,"bold"),a.push(...gr(o,!1)),c(9,18.5,r.names[e.species],S.title,X,"display"),c(9,24,r.note,S.min),c(9,28.6,`${e.span_mm} mm ${r.span}  ·  ${e.flat_span_mm} mm ${r.flat}`,S.min,R);let d=[{id:"key-cut",stroke:X,weight:Y.cut.weight},{...t.creases[1],id:"key-center"},{...t.creases[0],id:"key-wings"},{...t.clipStops[0],id:"key-clip"}];for(let[h,m]of d.entries()){let u=9+h*((o-18)/d.length);a.push({...m,points:[[u,132],[u+10,132]]}),c(u+12,133,r.labels[h],S.min)}let p=qe(9,143,e.locale,{note:!1});if(a.push(...p.lines),s.push(...p.labels),c(73,143.5,r.print,S.min),c(9,151,r.build,S.step,X,"bold"),n){c(9,157,r.next,S.body,X,"bold");let h=(o-18)/2;e.steps.forEach((y,g)=>c(9+g%2*h,169+Math.floor(g/2)*9,g+1+". "+y.title,3.8));let m=10,u=218,f=m+e.clip_station_mm;a.push({id:"gauge-wall",points:[[m,u],[m+39,u],[m+39,u+8],[m,u+8]],closed:!0,fill:"#FFFFFF",stroke:R,weight:0.29},{id:"gauge-nose",points:[[m,u-1.3],[m,u+9.3]],stroke:X,weight:0.44},{id:"gauge-clip-stop",points:[[f,u-1.3],[f,u+9.3]],stroke:ye,weight:1}),c(m,202,r.gauge,4.5),c(m,u+15,r.nose,2.75),c(f,u+15,r.clip,2.75,ye),c(m,u+21,e.clip_station_mm+" mm",3.2),c(58,u+2.1,r.gaugeHelp,3.3),c(58,u+8.1,r.gaugeStop,3.3)}else{c(9,155.5,r.rear+" (2–4, 6)",2.35);let h=(o-18)/2;for(let[m,u]of e.steps.entries()){let f=9+m%2*h,y=163+Math.floor(m/2)*36;a.push(...Mt(hr(u.id,e,t),f+17,y-4.7)),c(f,y+9,m+1+". "+u.title,3);let g=y+13.7;for(let _ of hn(u.action,67))c(f,g,_,2.43),g+=3.25;g+=0.5;for(let _ of hn(u.check,67))c(f,g,_,2.43,ye),g+=3.25}}return c(9,i-xe-1.5,"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0",2.2),{width:o,height:i,lines:a,labels:s,locale:e.locale}}function fr(e,t){let[n,o]=Ie[e.paper],i=$t[e.locale],r=[],a=[{x:9,y:10,text:"Open Flight  ·  K1",size:S.min,color:R,font:"display"},{x:9,y:20,text:i.guide,size:S.title,font:"display"},{x:9,y:26.5,text:i.rear+" (2–4, 6)",size:3.15}],s=33;for(let[c,l]of e.steps.entries()){r.push({id:"step-rule-"+c,points:[[9,s],[n-9,s]],stroke:R,weight:0.32},...Mt(hr(l.id,e,t),34,s+10,1.48));let d=62;a.push({x:d,y:s+7.45,text:c+1+". "+l.title,size:4.12,color:ye});let p=s+13.7;for(let h of hn(l.action,65))a.push({x:d,y:p,text:h,size:3.53}),p+=4.75;p+=1.15;for(let h of hn(l.check,65))a.push({x:d,y:p,text:h,size:3.53,color:ye}),p+=4.75;s=Math.max(s+34,p-0.5)}return a.push({x:9,y:o-xe-1.5,text:"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0",size:2.2}),{width:n,height:o,lines:r,labels:a}}var Zs=(e)=>[[e-14,12],[e-30,12]];function gr(e,t){return Zs(e).flatMap(([n,o],i)=>{let r=t?e-n:n;return[{id:`register-ring-${i}`,points:Array.from({length:16},(a,s)=>[F(r+2.1*Math.cos(s*Math.PI/8)),F(o+2.1*Math.sin(s*Math.PI/8))]),closed:!0,fill:"#FFFFFF",stroke:X,weight:0.3},{id:`register-h-${i}`,points:[[r-3,o],[r+3,o]],stroke:X,weight:0.3},{id:`register-v-${i}`,points:[[r,o-3],[r,o+3]],stroke:X,weight:0.3}]})}function Qs(e,t){let[n,o]=Ie[e.paper],i=Pt(e.locale),r=(p)=>({...p,points:p.points.map(([h,m])=>[-h,m])}),a=(p)=>({...r(p),dash:p.dash===Ao?So:p.dash===So?Ao:p.dash}),s=[{id:"back-outline",points:t.outline.map(([p,h])=>[-p,h]),closed:!0,stroke:R,weight:0.3}];for(let p of[...t.creases,...t.clipStops])s.push({...r(p),id:p.id+"-back-halo",weight:1.25,stroke:Eo,dash:void 0}),s.push({...a(p),id:p.id+"-back"});s.push(...t.shoulders.map((p)=>({...r(p),id:p.id+"-back"})));let c=[...Mt(s,n/2,29),...gr(n,!0)],l=$t[e.locale],d=[{x:40,y:10,text:"Open Flight  ·  K1",size:S.min,color:R,font:"display"},{x:40,y:18,text:l.names[e.species]+"  ·  "+i.title,size:5.2,color:X},...i.lines.map((p,h)=>({x:9,y:140+h*4.4,text:p,size:2.8,color:X})),{x:9,y:o-xe-1.5,text:"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0",size:2.2,color:X}];return{width:n,height:o,lines:c,labels:d,locale:e.locale}}function br(e,t=!1){return ce(ur(e,fn(e),t)).toString("utf8")}function el(e){return ce(fr(e,fn(e))).toString("utf8")}function yr(e){let t=fn(e);return xt(ur(e,t,!0),[Qs(e,t),fr(e,t)])}function _r(e){let{format:t,revision:n,species:o,span_mm:i,appearance_id:r,paper:a}=e;return JSON.stringify({format:t,revision:n,species:o,span_mm:i,appearance_id:r,paper:a},null,2)+`
`}function wr(e){let t=fn(e),n=t.outline.map((s)=>s[1]),o=Math.min(...n),i=Math.max(...n),r=e.flat_span_mm+6,a=F(i-o+6);return ce({width:r,height:a,lines:Mt(t.lines,r/2,3-o),labels:[]}).toString("utf8").replace(` width="${r}mm" height="${a}mm"`,"")}function tl(e,t){let n=un(e.species).palettes[e.appearance_id].base;return sr(e,t,n,()=>wr(e))}function nl(e){let t=un(e.species),n=be(t),o=$t[e.locale],i=Le(t,e.appearance_id,e.span_mm,n),r=n.outline.map((g)=>g[1]),a=12-Math.min(...r),s=Math.max(...r)+a,c=e.span_mm+12,l=c/2,d=F(s+23),p=F(d+e.keel_depth_mm),h=F(p+7),m=t.palettes[e.appearance_id],u=Mt(i.map((g)=>({...g,id:"assembled-"+g.id})),l,a),f=[{id:"rear-wing-plane",points:[[6,d],[c-6,d]],stroke:X,weight:0.76},{id:"rear-color-left",points:[[6,d-0.47],[l,d-0.47]],stroke:m.base,weight:0.47},{id:"rear-color-right",points:[[l,d-0.47],[c-6,d-0.47]],stroke:m.base,weight:0.47},{id:"rear-wall-left",points:[[l-0.31,d],[l-0.31,p]],stroke:X,weight:0.62},{id:"rear-wall-right",points:[[l+0.31,d],[l+0.31,p]],stroke:R,weight:0.62},{id:"rear-center-crease",points:[[l-0.31,p],[l+0.31,p]],stroke:X,weight:0.61},{id:"rear-depth-mark",points:[[l+4,d],[l+6,d],[l+6,p],[l+4,p]],stroke:ye,weight:0.46}],y=[{x:6,y:7.5,text:o.assembledTop,size:3.65,color:X},{x:6,y:d-5.5,text:o.assembledRear,size:3.25,color:X},{x:l+9,y:p-2.6,text:e.keel_depth_mm+" mm",size:3.2,color:ye},{x:l+9,y:p+1.7,text:o.keelLayers,size:2.7,color:ye}];return ce({width:c,height:h,lines:[...u,...f],labels:y}).toString("utf8").replace(` width="${c}mm" height="${h}mm"`,"")}var xr=["pt-BR","zh-Hans","de","fr","it","ja","tr"],gn=(e)=>e==="ja"?"assets/fonts/NotoSansJP-Print.ttf":e==="zh-Hans"?"assets/fonts/NotoSansSC-Print.ttf":void 0;function kr(e,t){if(!xr.includes(t))throw Error("Unknown lab PDF locale");e.internal.events.subscribe("putCatalog",()=>e.internal.write(`/Lang (${t})`))}function Fr(e,t,n,o){if(!gn(o))return e.splitTextToSize(t,n);let i=new Intl.Segmenter(o,{granularity:"word"}),r=[],a="";for(let{segment:s}of i.segment(t)){let c=a+s;if(a&&e.getTextWidth(c)>n&&!/^[、。，．！？：；）】」』]/u.test(s))r.push(a.trimEnd()),a=s.trimStart();else a=c}if(a)r.push(a.trimEnd());return r}var it=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function Ot([e,t],n){let o=!1;for(let i=0,r=n.length-1;i<n.length;r=i++){let[a,s]=n[i],[c,l]=n[r];if(s>t!==l>t&&e<(c-a)*(t-s)/(l-s)+a)o=!o}return o}function rt(e){let t=0,n=0,o=0;for(let i=0;i<e.length;i++){let[r,a]=e[i],[s,c]=e[(i+1)%e.length],l=r*c-s*a;t+=l,n+=(r+s)*l,o+=(a+c)*l}return t/=2,{area:Math.abs(t),cx:n/(6*t),cy:o/(6*t)}}function Pr(e,t){let n=Math.sign(t.reduce((i,r,a)=>i+it([0,0],r,t[(a+1)%t.length]),0))||1,o=e;for(let i=0;i<t.length&&o.length;i++){let r=t[i],a=t[(i+1)%t.length],s=(d)=>n*it(r,a,d)>=0,c=(d,p)=>{let h=it(r,a,d)/(it(r,a,d)-it(r,a,p));return[d[0]+h*(p[0]-d[0]),d[1]+h*(p[1]-d[1])]},l=o;o=[];for(let d=0;d<l.length;d++){let p=l[d],h=l[(d+1)%l.length];if(s(h)){if(!s(p))o.push(c(p,h));o.push(h)}else if(s(p))o.push(c(p,h))}}return o}var Ue={monarch:{sweep_deg:10,costa_segments:1,head_mm:24,hem_root_mm:7,hem_tip_mm:4,hem_fraction:0.86,span_mm:172},morpho:{sweep_deg:7,costa_segments:1,head_mm:32,hem_root_mm:7,hem_tip_mm:4,hem_fraction:0.84,span_mm:164},swallowtail:{sweep_deg:10,costa_segments:0,head_mm:24,hem_root_mm:7,hem_tip_mm:4,hem_fraction:0.86,span_mm:176}},bn=(e,t)=>e*t/200,ol=(e,t)=>e*200/t;function il([e,t],[n,o],i){let r=e-n,a=t-o,s=Math.cos(i),c=Math.sin(i);return[n+r*s-a*c,o+r*c+a*s]}function Bo(e,t=Ue[e]){let n=he.find((_)=>_.species===e);if(!n)throw Error("Unknown butterfly species");let o=n.geometry,{span_mm:i,head_mm:r}=t,a=[bn(o.root_x,i),o.fore_root_y],s=t.sweep_deg*Math.PI/180,c=[bn(o.fore_edge.at(-1)[4],i),o.fore_edge.at(-1)[5]],l=Math.max(...o.fore_edge.map((_)=>bn(_[4],i))),d=(_)=>{let w=[bn(_[0],i),_[1]],P=Math.hypot(w[0]-c[0],w[1]-c[1]),x=Math.hypot(l-c[0],o.fore_edge[0][5]-c[1]),B=Math.min(1,P/x)**0.8,[T,D]=il(w,a,s*B);return[ol(T,i),D]},p=o.fore_edge.map((_)=>{let w=d([_[0],_[1]]),P=d([_[2],_[3]]),x=d([_[4],_[5]]);return[w[0],w[1],P[0],P[1],x[0],x[1]]}),h=[p[t.costa_segments][4],p[t.costa_segments][5]],m=[o.root_x,o.fore_root_y],u=(_)=>[m[0]+(h[0]-m[0])*_,m[1]+(h[1]-m[1])*_];p=[[...u(0.3333333333333333),...u(0.6666666666666666),...h],...p.slice(t.costa_segments+1)];let f=o.hind_edge,y=(_)=>[_[0],_[1]+r,_[2],_[3]+r,_[4],_[5]+r],g={...o,nose_y:o.nose_y,abdomen_y:o.abdomen_y+r,fore_root_y:o.fore_root_y+r,hind_root_y:o.hind_root_y+r,fore_origin:[o.fore_origin[0],o.fore_origin[1]+r],hind_origin:[o.hind_origin[0],o.hind_origin[1]+r],fore_edge:p.map(y),hind_edge:f.map(y)};return{...n,baseline_revision:"k2",geometry:g,parameters:{...n.parameters,span_mm:i}}}var He={"80":{gsm:80,thickness_mm:0.1,e_along_gpa:5.5,e_across_gpa:2.5},"100":{gsm:100,thickness_mm:0.12,e_along_gpa:5.5,e_across_gpa:2.5},"120":{gsm:120,thickness_mm:0.14,e_along_gpa:5.5,e_across_gpa:2.5},"160":{gsm:160,thickness_mm:0.19,e_along_gpa:5,e_across_gpa:2.3},"200":{gsm:200,thickness_mm:0.24,e_along_gpa:4.5,e_across_gpa:2.1}};function Mr(e){let t=0,n=0;for(let o=0;o<e.length;o++){let[i,r]=e[o],[a,s]=e[(o+1)%e.length],c=i*s-a*r;t+=c,n+=(r+s)*c}return t/=2,{area:Math.abs(t),cy:n/(6*t)}}function vr(e,t,n=240){let o=Math.max(...e.map((r)=>r[0])),i=[];for(let r=0;r<n;r++){let a=t+(r+0.5)/n*(o-t),s=[];for(let l=0;l<e.length;l++){let[d,p]=e[l],[h,m]=e[(l+1)%e.length];if((d-a)*(h-a)<0)s.push(p+(m-p)*(a-d)/(h-d))}s.sort((l,d)=>l-d);let c=0;for(let l=0;l+1<s.length;l+=2)c+=s[l+1]-s[l];if(c>0)i.push({x:a,dx:(o-t)/n,le:s[0],te:s.at(-1),chord:c})}return i}function _n(e){let{top:t,flat:n,paper:o,clip_g:i,clip_center_y:r}=e,a=e.target_margin??0.12,s=Mr(t),c=Mr(n),l=2*Math.max(...t.map((A)=>A[0])),d=vr(t,0),p=0,h=0,m=0;for(let A of d)p+=(A.le+A.chord/4)*A.chord*A.dx,h+=A.chord*A.dx,m+=A.chord*A.chord*A.dx;let u=p/h,f=m/h,y=c.area*0.000001*o.gsm,g=u-a*f,_=(y*c.cy+i*r)/(y+i),w=Math.max(0,y*(c.cy-g)/(g-r)),x=(y+i)*0.00981,B=x/(s.area*0.000001),T=(e.grain_along_span?o.e_along_gpa:o.e_across_gpa)*1e9,D=o.thickness_mm*0.001,k=T*D**3/12,E=vr(t,e.root_x_mm,300),O=x/2,C=E.reduce((A,_e)=>A+_e.chord*_e.dx,0),M=E.map((A)=>O*A.chord*A.dx/C),v=E.map((A,_e)=>{let j=0;for(let N=_e;N<E.length;N++)j+=M[N]*((E[N].x-A.x)*0.001);return j}),H=0,L=0;for(let A=0;A<E.length;A++){let _e=e.hem?e.hem.width_at(E[A].x):0,j=k*(E[A].chord+_e)*0.001,N=v[A]/j;H+=N*E[A].dx*0.001,L+=H*E[A].dx*0.001}let z=e.costa,W=z?Math.atan2(z[1][1]-z[0][1],z[1][0]-z[0][0])*180/Math.PI:NaN;return{span_mm:l,area_cm2:s.area/100,aspect_ratio:l*l/s.area,mac_mm:f,neutral_point_y:u,balance_target_y:g,paper_g:y,paper_centroid_y:c.cy,clip_g:i,clip_center_y:r,balance_y:_,static_margin:(u-_)/f,clip_needed_g:w,wing_loading_n_m2:B,glide_speed_m_s:Math.sqrt(2*B/0.72),tip_deflection_mm:L*1000,tip_deflection_launch_mm:L*1000*3,costa_sweep_deg:W}}function Er(e,t=Ue[e].span_mm){let n={...Ue[e],span_mm:t},o=Bo(e,n),i=be(o),r=o.geometry,a=J([r.root_x,r.fore_root_y],t),s=i.outline.map((M)=>J(M,t)),c=s.findIndex(([M,v])=>M===a[0]&&v===a[1]),d=[...rl(r.nose_y,r.fore_root_y,a),...s.slice(c+1)],p=d.findIndex(([M],v)=>v>0&&M===0),h=d.slice(0,p+1),m=[...h,...h.slice(1,-1).reverse().map(([M,v])=>[-M,v])],u=J([r.fore_edge[0][4],r.fore_edge[0][5]],t),f=Math.hypot(u[0]-a[0],u[1]-a[1]),y=[(u[0]-a[0])/f,(u[1]-a[1])/f],g=[y[1],-y[0]],_=n.hem_fraction*f,w=(M)=>n.hem_root_mm+(n.hem_tip_mm-n.hem_root_mm)*(M/_),P=(M,v=0)=>[F(a[0]+y[0]*M+g[0]*v),F(a[1]+y[1]*M+g[1]*v)],x=[P(0),P(n.hem_root_mm,n.hem_root_mm),P(_-n.hem_tip_mm,n.hem_tip_mm),P(_)],B=m.findIndex(([M,v])=>M===a[0]&&v===a[1]),T=m.findIndex(([M,v])=>M===u[0]&&v===u[1]);if(B<0||T<0)throw Error("Costa not found in outline");let D=([M,v])=>[-M,v],k=[...m.slice(0,B+1),...x.slice(1),...m.slice(T)],E=k.findIndex(([M],v)=>v>0&&M===0),O=k.slice(0,E+1),C=[...O,...O.slice(1,-1).reverse().map(D)];return{model:o,span_mm:t,top:m,cut:C,hem:{right:x,left:x.map(D)},costa:[a,u],hemEnd:P(_),root:a,shape:i}}function yn(e,t,n,o,i=8){return Array.from({length:i},(r,a)=>{let s=(a+1)/i,c=1-s;return[F(c**3*e[0]+3*c*c*s*t[0]+3*c*s*s*n[0]+s**3*o[0]),F(c**3*e[1]+3*c*c*s*t[1]+3*c*s*s*n[1]+s**3*o[1])]})}var Rt=1.6,Ar={x:3.2,y:2.6,rx:2,ry:2.5};function rl(e,t,n){let o=Ar,i=t-8.5,r=[0,e];return[r,...yn(r,[1.6,e-0.2],[o.x+o.rx,e-0.4],[o.x+o.rx,e+o.y]),...yn([o.x+o.rx,e+o.y],[o.x+o.rx,e+o.y+2.6],[Rt+0.6,e+o.y+o.ry+1.2],[Rt,e+o.y+o.ry+3]),[Rt,F(i)],...yn([Rt,i],[Rt+2.4,i+0.4],[3.9,t-5.5],[3.6,t-3.2]),...yn([3.6,t-3.2],[3.4,t-1.6],[n[0]-0.6,t-0.4],n)]}function Io(e,t){let n=e.model.geometry,o=Le(e.model,t,e.span_mm,e.shape).filter((s)=>!s.id.startsWith("antenna"));o[0]={...o[0],points:e.top};let i=t==="coloring",r=e.model.palettes[t],a=Ar;for(let s of[-1,1]){let c=([l,d])=>[F(s*l),F(d)];o.push({id:"antenna-"+s,points:[[0.7,n.fore_root_y-9],[0.75,n.nose_y+a.y+a.ry+4],[1.6,n.nose_y+a.y+a.ry+1],[a.x-0.4,n.nose_y+a.y+0.8]].map((l)=>c(l)),stroke:i?r.ink:r.sun,weight:0.5}),o.push({id:"antenna-club-"+s,points:Array.from({length:24},(l,d)=>{let p=d/24*2*Math.PI;return c([a.x+0.15+1*Math.cos(p),n.nose_y+a.y+0.4+1.5*Math.sin(p)])}),closed:!0,fill:i?r.ink:r.sun})}return o}function Sr(e,t){let[n,o]=e.costa,i=Ue[e.model.species],r=(t-n[0])/((o[0]-n[0])/Math.hypot(o[0]-n[0],o[1]-n[1])),a=i.hem_fraction*Math.hypot(o[0]-n[0],o[1]-n[1]);if(r<0||r>a)return 0;return i.hem_root_mm+(i.hem_tip_mm-i.hem_root_mm)*(r/a)}var To=(e,t,n,o,i,r,a,s)=>({ink:e,shade:t,base:n,mid:o,sun:i,gleam:r,spot:a,blush:s}),Lr={monarch:{modernista:To("#16285C","#C2401C","#F57A14","#EC5A1C","#FFB21E","#FFDF6E","#FFFFFF","#D62F2A")},morpho:{modernista:To("#0F1F4A","#16388F","#1E6FD6","#2B8EDB","#25C1C4","#8FE6D6","#FFF4D2","#E6B43A")},swallowtail:{modernista:To("#173A3A","#C98714","#FFC928","#F6B11E","#FFE066","#FFF2AC","#2BA6A0","#D8336B")}},Co=(e)=>({grout:"#F5F0E4",accents:e,piece_mm:5.8,gap_mm:0.38,accent_share:0.07}),Br={monarch:{modernista:Co(["#1F5FC4","#2BA6A0","#3E8E3A","#FFD84A"])},morpho:{modernista:Co(["#E6B43A","#3E9B4F","#C8384A","#7A4FC8"])},swallowtail:{modernista:Co(["#D8336B","#3E9B4F","#2B6CC4","#F57A14"])}};function al(e){let t=e>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}var Ir=(e)=>Math.round(e*1000)/1000;function sl(e){let t=e.map((n,o)=>Math.sign(it(e[o],e[(o+1)%e.length],e[(o+2)%e.length])));return t.every((n)=>n>=0)||t.every((n)=>n<=0)}function Tr(e){let t=e([0,0]),n=e([1,0]),o=e([0,1]),i=n[0]-t[0],r=n[1]-t[1],a=o[0]-t[0],s=o[1]-t[1],c=i*s-r*a;return([l,d])=>{let p=l-t[0],h=d-t[1];return[(s*p-a*h)/c,(-r*p+i*h)/c]}}var ll=(e)=>[1,3,5].map((t)=>parseInt(e.slice(t,t+2),16)/255);function cl([e,t,n]){let o=Math.max(e,t,n),i=Math.min(e,t,n),r=(o+i)/2;if(o===i)return[0,0,r];let a=o-i,s=r>0.5?a/(2-o-i):a/(o+i);return[(o===e?(t-n)/a+(t<n?6:0):o===t?(n-e)/a+2:(e-t)/a+4)/6,s,r]}function dl([e,t,n]){let o=(a)=>(a+e*12)%12,i=t*Math.min(n,1-n),r=(a)=>n-i*Math.max(-1,Math.min(o(a)-3,9-o(a),1));return"#"+[r(0),r(8),r(4)].map((a)=>Math.round(Math.min(1,Math.max(0,a))*255).toString(16).padStart(2,"0")).join("").toUpperCase()}function pl(e,t){let[n,o,i]=cl(ll(e));return dl([(n+(t()-0.5)*0.03+1)%1,Math.min(1,o*(1.05+t()*0.2)),Math.min(0.94,Math.max(0.06,i+(t()-0.5)*0.16))])}function Cr(e,t,n,o,i,r,a){let s=al(a),c=t.map((w)=>w[0]),l=t.map((w)=>w[1]),[d,p,h,m]=[Math.min(...c)-r.piece_mm,Math.min(...l)-r.piece_mm,Math.max(...c)+r.piece_mm,Math.max(...l)+r.piece_mm],u=Math.ceil((h-d)/r.piece_mm),f=Math.ceil((m-p)/r.piece_mm),y=[];for(let w=0;w<=f;w++){y.push([]);for(let P=0;P<=u;P++){let B=P===0||w===0||P===u||w===f?0:0.36*r.piece_mm;y[w].push([d+P*r.piece_mm+(s()-0.5)*2*B,p+w*r.piece_mm+(s()-0.5)*2*B])}}let g=[];for(let w=0;w<f;w++)for(let P=0;P<u;P++){let x=[y[w][P],y[w][P+1],y[w+1][P+1],y[w+1][P]];if(!sl(x)||s()<0.28)if(s()<0.5)g.push([x[0],x[1],x[2]],[x[0],x[2],x[3]]);else g.push([x[0],x[1],x[3]],[x[1],x[2],x[3]]);else g.push(x)}let _=[];for(let w of g){let P=Pr(t,w);if(P.length<3||rt(P).area<0.6)continue;let x=[P.reduce((k,E)=>k+E[0],0)/P.length,P.reduce((k,E)=>k+E[1],0)/P.length],B=n(x),T=i;for(let k of o)if(k.fill&&Ot(B,k.points))T=k.fill;T=s()<r.accent_share?r.accents[Math.floor(s()*r.accents.length)]:pl(T,s);let D=P.map(([k,E])=>{let O=k-x[0],C=E-x[1],M=Math.hypot(O,C)||1,v=Math.max(0,M-r.gap_mm)/M;return[Ir(x[0]+O*v),Ir(x[1]+C*v)]});_.push({id:`${e}-tessera-${_.length}`,points:D,closed:!0,fill:T})}return _}var Do={base_span_mm:200,fore_swing_deg:45,hind_swing_deg:20,head_mm:13,keel_front_mm:14,keel_tail_mm:5,sleeve_mm:13,doubler_root_mm:15,doubler_tip_mm:3,doubler_fraction:0.8,dihedral_deg:8,elevon_x:[0.42,0.66],elevon_depth_mm:9},xn={monarch:Do,morpho:{...Do,fore_swing_deg:50},swallowtail:{...Do}},kn={minimum:150,maximum:180,step:2},Oo={monarch:172,morpho:176,swallowtail:176};function Rr(e){let{minimum:t,maximum:n,step:o}=kn;return Number.isInteger(e)&&e>=t&&e<=n&&(e-t)%o===0}function jr(e,t){let n=xn[e];if(!n)throw Error("Unknown butterfly species");let o=n.base_span_mm*t/171;for(let i=0;i<6;i++){let r=No(e,{...n,base_span_mm:o}).span_mm;if(Math.abs(r-t)<0.05)break;o*=t/r}return{...n,base_span_mm:F(o)}}var at=Math.PI/180,Me=(e,t)=>[e[0]-t[0],e[1]-t[1]],re=(e,t)=>[e[0]+t[0],e[1]+t[1]],le=(e,t)=>[e[0]*t,e[1]*t],Ro=(e)=>Math.hypot(e[0],e[1]),jo=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],ke=(e)=>[F(e[0]),F(e[1])];function Dr(e,t,n){let[o,i]=Me(e,t),r=Math.cos(n),a=Math.sin(n);return[t[0]+o*r-i*a,t[1]+o*a+i*r]}function wn(e,t,n,o,i=10){return Array.from({length:i},(r,a)=>{let s=(a+1)/i,c=1-s;return[c**3*e[0]+3*c*c*s*t[0]+3*c*s*s*n[0]+s**3*o[0],c**3*e[1]+3*c*c*s*t[1]+3*c*s*s*n[1]+s**3*o[1]]})}function ml(e,t){let n=Math.max(0,Math.min(1,t))*e.length,o=e.distance.length-1,i=0;while(o-i>1){let r=Math.floor((i+o)/2);if(n>e.distance[r])i=r;else o=r}return jo(e.points[i],e.points[o],(n-e.distance[i])/(e.distance[o]-e.distance[i]||1))}function $r(e,t,n){return(o,i)=>{let[r,a]=jo(t,ml(e,o),i),s=n?(1-o)/0.1:o/0.38;return[r,a+11.5*Math.exp(-(s**2))*Math.sin(Math.PI*i)]}}function hl(e,t,n,o){let i=Me(t,e),r=Me(o,n),a=i[0]*r[1]-i[1]*r[0];if(Math.abs(a)<0.000000000001)return null;let s=Me(n,e),c=(s[0]*r[1]-s[1]*r[0])/a,l=(s[0]*i[1]-s[1]*i[0])/a;return c>=0&&c<=1&&l>=0&&l<=1?{t:c,u:l}:null}function No(e="monarch",t=xn[e]){if(!t)throw Error("Unknown butterfly species");let n=t.base_span_mm,o=Bo(e,{...Ue[e],sweep_deg:0,head_mm:0,span_mm:n}),i={...o,palettes:{...o.palettes,...Lr[e]}},r=i.geometry,a=be(i),s=(U)=>J(U,n),c=$r(a.fore,r.fore_origin,!0),l=$r(a.hind,r.hind_origin,!1),d=90,p=Array.from({length:d+1},(U,Z)=>s(c(Z/d,1))),h=Array.from({length:24},(U,Z)=>s(c(1,1-(Z+1)/24))),m=Array.from({length:24},(U,Z)=>s(l(0,Z/23))),u=a.trailing.map(s),f=s([r.root_x,r.fore_root_y]),y=s([r.root_x,r.hind_root_y]),g=(U)=>Dr(U,f,t.fore_swing_deg*at),_=(U)=>Dr(U,y,t.hind_swing_deg*at),w=[...p,...h].map(g),P=u.map(_),x=w,B=[...m.map(_),...P.slice(1)],T;for(let U=0;U+1<w.length&&!T;U++)for(let Z=0;Z+1<P.length;Z++){let On=hl(w[U],w[U+1],P[Z],P[Z+1]);if(On&&U>4){T={i:U,j:Z,point:jo(w[U],w[U+1],On.t)};break}}if(!T)throw Error("Forewing and hindwing do not meet in this pose");let D=T.point,k=[...w.slice(0,T.i+1),D,...P.slice(T.j+1)],E=f[0],O=f[1]-t.head_mm,C=ul(O,E),M=[E-1.1,O+9],v=[[0,O],...C.outline,...wn(C.outline.at(-1),[E+0.9,O+5.2],[M[0]+0.6,M[1]-1.8],M,6),...wn(M,[M[0]-0.2,M[1]+1.6],[E-0.3,f[1]-1.2],f,5)],H=k.filter((U,Z)=>Z===0||U[0]>=E-0.01),L=H.at(-1),z=L[1]+13,W=wn(L,[L[0]-0.4,L[1]+5],[2.8,z],[0,z],8),A=[...v,...H.slice(1),...W].map(ke),_e=[...A,...A.slice(1,-1).reverse().map(([U,Z])=>[-U,Z])],j=2*Math.max(...A.map(([U])=>U)),N=m.map(_).filter((U)=>U[0]>E+1&&!Ot(U,[f,...w])&&!Ot(U,k)),V=i.geometry.fore_edge[0],ae=g(s([V[4],V[5]])),de=[f,ae],Fe=Math.atan2(ae[1]-f[1],ae[0]-f[0])/at,St=Ur(de,t),Xt=Ro(Me(ae,f)),dt=le(Me(ae,f),1/Xt),ya=(U)=>{let Z=Me(U,f);return{s:Z[0]*dt[0]+Z[1]*dt[1],off:Math.abs(Z[0]*dt[1]-Z[1]*dt[0])}},Go=A.findIndex((U)=>U[0]===ke(f)[0]&&U[1]===ke(f)[1]),_a=t.doubler_fraction*Xt,Zt=Go+1;while(Zt<A.length){let U=ya(A[Zt]);if(U.off<0.05&&U.s<=_a+0.000001)Zt++;else break}let wa=[...A.slice(0,Go+1),...St.flat.slice(1).map(ke),...A.slice(Zt)],xa=[D,...P.slice(T.j+1)].filter((U)=>U[0]>=E);return{species:e,pose:t,model:i,half:A,top:_e,span_mm:F(j),head_y:F(O),tail_y:F(z),costa:de,sweep_deg:F(Fe),fore:x,hind:B,foreTransform:g,hindTransform:_,notch:D,exposed:N,antenna:C.outline,cutHalf:wa,doubler:St.flat,doublerFolded:St.folded,trailing:xa}}var Nr={length:14,width:2.3,lean_deg:24,club_r:1.9};function ul(e,t){let{length:n,width:o,lean_deg:i,club_r:r}=Nr,a=[Math.sin(i*at),-Math.cos(i*at)],s=[-a[1],a[0]],c=[1.6+o/2,e+1.2],l=re(c,le(a,n)),d=re(c,le(s,-o/2)),p=re(c,le(s,o/2)),h=re(l,le(a,r*0.4)),m=Math.atan2(-s[1],-s[0]),u=Array.from({length:15},(g,_)=>{let w=m-0.6+(Math.PI+1.2)*_/14;return re(h,[r*Math.cos(w),r*Math.sin(w)])});return{outline:[...wn([0,e],[0.7,e-0.1],[d[0]-0.3,d[1]+0.2],d,4),re(l,le(s,-o/2)),...u,re(l,le(s,o/2)),p,[t+0.6,e+3.4]],tip:l,base:c}}function Ur(e,t){let[n,o]=e,i=Ro(Me(o,n)),r=le(Me(o,n),1/i),a=[r[1],-r[0]],s=t.doubler_fraction*i,{doubler_root_mm:c,doubler_tip_mm:l}=t,d=(m,u)=>re(n,re(le(r,m),le(a,u))),p=[d(0,0),d(c,c),d(s-l,l),d(s,0)],h=p.map(([m,u])=>{let f=Me([m,u],n),y=f[0]*r[0]+f[1]*r[1],g=f[0]*a[0]+f[1]*a[1];return re(n,re(le(r,y),le(a,-g)))});return{flat:p,folded:h,width_at_s:(m)=>m<0||m>s?0:m<c?m:c+(l-c)*(m-c)/(s-c)}}function Fn(e){let{pose:t}=e,{keel_front_mm:n,keel_tail_mm:o}=t,i=e.tail_y-e.head_y,r=(o-n)/i,a=[r,Math.sqrt(1-r*r)],s=[a[1],-a[0]],c=[n,e.head_y],l=([x,B],T)=>{let D=re(c,re(le(a,B-e.head_y),le(s,Math.abs(x))));return ke([T*D[0],D[1]])},d=l([0,e.tail_y],1),p=e.cutHalf.map((x)=>l(x,1)),h=[...e.cutHalf].reverse().map((x)=>l(x,-1)),m=n-1,u=t.sleeve_mm,f=e.head_y,y=[[m,f],[m,f-u+2.5],[m-2.5,f-u],[-m+2.5,f-u],[-m,f-u+2.5],[-m,f]],_=[...p,[-d[0],d[1]],...h,[-n,f],...y.slice().reverse(),[n,f]].map(ke),w=_.filter((x,B)=>B===0||x[0]!==_[B-1][0]||x[1]!==_[B-1][1]),P=[[0,f],c,d,[0,d[1]]];return{outline:w,toFlat:l,crease:{center:[[0,f],[0,d[1]]],root:[c,d],sleeve:[[-m,f],[m,f]]},sleeve:y,keel:P}}var $o=13;function Pn(e,t=He["120"],n=1,o=0.1,i=!1){let{pose:r}=e,a=t.gsm*0.000001,s=[],c=(M,v,H)=>s.push({label:M,grams:v*a,y_from_head_mm:H-e.head_y}),l=rt(e.top);c("wings, head and body top",l.area,l.cy);let d=e.tail_y-e.head_y,{keel_front_mm:p,keel_tail_mm:h}=r;c("keel walls",d*(p+h),e.head_y+d*(p+2*h)/(3*(p+h)));let m=rt(e.doublerFolded);c("costa doublers",2*m.area,m.cy),c("nose sleeve",2*(p-1)*r.sleeve_mm,e.head_y+r.sleeve_mm/2);let u=s.reduce((M,v)=>M+v.grams,0),f=e.head_y+s.reduce((M,v)=>M+v.grams*v.y_from_head_mm,0)/u,y=e.head_y+$o,g=e.costa[0][0],_=Me(e.costa[1],e.costa[0]),w=_[0]/Ro(_),P=Ur(e.costa,r),x=_n({top:e.top,flat:e.top,root_x_mm:g,paper:t,grain_along_span:!0,clip_g:u-l.area*a+n,clip_center_y:y,hem:{polygon:e.doublerFolded,width_at:(M)=>(i?7:1)*P.width_at_s((M-g)/w)/w},target_margin:o,costa:e.costa}),{neutral_point_y:B,mac_mm:T}=x,D=(u*f+n*y)/(u+n),k=B-o*T,E=Math.max(0,u*(f-k)/(k-y)),C=(u+n)*0.00981/(l.area*0.000001);return{span_mm:e.span_mm,area_cm2:l.area/100,aspect_ratio:e.span_mm*e.span_mm/l.area,mac_mm:T,sweep_deg:e.sweep_deg,neutral_point_from_head_mm:B-e.head_y,paper_g:u,paper_centroid_from_head_mm:f-e.head_y,clip_g:n,clip_centre_from_head_mm:$o,balance_from_head_mm:D-e.head_y,static_margin:(B-D)/T,balance_target_from_head_mm:k-e.head_y,clip_needed_g:E,wing_loading_n_m2:C,glide_speed_m_s:Math.sqrt(2*C/0.72),tip_deflection_mm:x.tip_deflection_mm/w**3,pieces:s}}function Hr(e){let t=e.span_mm/2,n=e.pose.elevon_x.map((s)=>s*t*200/e.pose.base_span_mm),o={...e.model,geometry:{...e.model.geometry,tab_x:n,tab_depth_mm:e.pose.elevon_depth_mm}},i=e.trailing.map(([s,c])=>[s*200/e.pose.base_span_mm,c]),r=Qe(o,i),a=([s,c])=>[s*e.pose.base_span_mm/200,c];return{ends:r.ends.map(a),hinges:r.hinges.map(a)}}function Mn(e,t="natural"){let n=e.pose.base_span_mm,o=e.model,i=be(o),r=Le(o,t,n,i),a=o.palettes[t],s=t==="coloring",c=[{id:"silhouette",points:e.top,closed:!0,fill:s?"#FFFFFF":a.ink,stroke:a.ink,weight:0.44}],l=(p,h,m)=>({...p,points:p.points.map(([u,f])=>{let y=m([h*u,f]);return ke([h*y[0],y[1]])})}),d=Br[e.species][t];if(d)return gl(e,t,r,a,d,c,l);for(let p of[-1,1]){let h=p<0?"left-":"right-";for(let m of r.filter((u)=>u.id.startsWith(h+"hind-")))c.push(l(m,p,e.hindTransform));c.push({id:h+"fore-underlay",points:e.fore.map(([m,u])=>ke([p*m,u])),closed:!0,fill:s?"#FFFFFF":a.ink,stroke:s?a.ink:void 0,weight:s?0.3:0});for(let m of r.filter((u)=>u.id.startsWith(h+"fore-")))c.push(l(m,p,e.foreTransform))}return c.push(...zr(e,t,o,a,s)),c}var Or=/-(ground|amber-scale-layer-\d+|structural-blue-\d+|butter-scales-\d+)$/,fl=/-(pollen-glint|dusting|scale)-\d+-\d+$|-vein-sheen-\d+$/;function gl(e,t,n,o,i,r,a){let s=e.model,c=[...e.species+t].reduce((m,u)=>m*31+u.charCodeAt(0)>>>0,11),l=(m,u,f)=>{let g=n.filter((P)=>P.id.startsWith("right-"+m+"-")).filter((P)=>Or.test(P.id)&&P.closed&&P.fill);return{tesserae:Cr("right-"+m,u,Tr(f),g,o.ink,i,c+(m==="fore"?7:3)),marks:(P)=>n.filter((x)=>x.id.startsWith((P<0?"left-":"right-")+m+"-")&&!Or.test(x.id)&&!fl.test(x.id))}},d=l("hind",e.hind,e.hindTransform),p=l("fore",e.fore,e.foreTransform),h=(m,u)=>u>0?m:{...m,id:m.id.replace(/^right-/,"left-"),points:m.points.map(([f,y])=>ke([-f,y]))};for(let m of[-1,1]){let u=m<0?"left-":"right-";r.push({id:u+"hind-grout",points:e.hind.map(([f,y])=>ke([m*f,y])),closed:!0,fill:i.grout});for(let f of d.tesserae)r.push(h(f,m));for(let f of d.marks(m))r.push(a(f,m,e.hindTransform));r.push({id:u+"fore-underlay",points:e.fore.map(([f,y])=>ke([m*f,y])),closed:!0,fill:i.grout});for(let f of p.tesserae)r.push(h(f,m));for(let f of p.marks(m))r.push(a(f,m,e.foreTransform))}return r.push(...zr(e,t,s,o,!1)),r}function zr(e,t,n,o,i){let r=e.pose.base_span_mm,a=[],s=n.geometry,c={...n,geometry:{...s,nose_y:e.head_y-4,fore_root_y:e.head_y+13.2-5+0,hind_root_y:e.tail_y-16,abdomen_y:e.tail_y+1}},l=Le(c,t,r,be(c)).filter((d)=>!/^(left|right)-|^silhouette$|^antenna/.test(d.id));a.push(...l);for(let d of[-1,1]){let p=([P,x])=>ke([d*P,x]),{length:h,lean_deg:m,club_r:u,width:f}=Nr,y=[Math.sin(m*at),-Math.cos(m*at)],g=[1.6+f/2,e.head_y+1.2],_=re(g,le(y,h));a.push({id:"antenna-"+d,points:[re(g,[0,3]),g,_].map(p),stroke:i?o.ink:o.sun,weight:0.55});let w=re(_,le(y,u*0.4));a.push({id:"antenna-club-"+d,points:Array.from({length:18},(P,x)=>re(w,[1*Math.cos(x/18*2*Math.PI),1.25*Math.sin(x/18*2*Math.PI)])).map(p),closed:!0,fill:i?o.ink:o.sun})}return a}var zt={A4:[297,210],US_LETTER:[279.4,215.9]},Wr=8,bl=13,vn={paper:"120",clips:2,clip_g:0.5},Kr={minimum:148,maximum:184,step:2},yl=Kr,G=I,Je=Y.valley.stroke,Et=Y.mountain.stroke,jt=I,ve=I,En="#FFFFFF",Gr="#FFFFFF",Nt=Y.valley.dash,Ut=Y.mountain.dash;function qr(e={}){let t=e.species??"monarch";if(!Object.hasOwn(Ue,t))throw Error("Unknown butterfly species");let n=e.span_mm??Ue[t].span_mm,{minimum:o,maximum:i,step:r}=yl;if(!Number.isInteger(n)||n<o||n>i||(n-o)%r)throw Error(`Finished span must be from ${o} to ${i} mm in ${r} mm increments`);let a=e.paper??"A4";if(!Object.hasOwn(zt,a))throw Error("Unknown paper size");let s=e.locale??"en";if(!Object.hasOwn(An,s))throw Error("Unknown print locale");let c=e.appearance_id??"natural",l=Er(t,n);if(!Object.hasOwn(l.model.palettes,c))throw Error("Unknown butterfly appearance");let d=l.model.geometry,p=Yr(l,He[vn.paper],vn.clips*vn.clip_g),h=d.target_dihedral_deg;return{species:t,span_mm:n,appearance_id:c,paper:a,locale:s,outline:l,keel_depth_mm:Wr,nose_y_mm:d.nose_y,wing_root_y_mm:d.fore_root_y,tail_y_mm:d.abdomen_y,balance_from_nose_mm:Math.round(p.balance_target_y-d.nose_y),dihedral_deg:h,tip_height_mm:Math.round(n/2*Math.sin(h*Math.PI/180)),prediction:p,evidence:"experimental_unvalidated"}}function Yr(e,t=He["120"],n=1,o=!0){let i=e.model.geometry,r=e.cut.map(([a,s])=>[a===0?0:a+Math.sign(a)*Wr,s]);return _n({top:e.top,flat:r,root_x_mm:e.root[0],paper:t,grain_along_span:o,clip_g:n,clip_center_y:i.nose_y+bl,target_margin:0.1,hem:{polygon:e.hem.right,width_at:(a)=>Sr(e,a)},costa:e.costa})}function _l(e,t){let n=e.points,o=([s])=>s*t>=0;if(n.every(o))return[n];if(!n.some(([s])=>s*t>0))return[];let i=([s,c],[l,d])=>[0,F(c-(d-c)*s/(l-s))];if(e.closed){let s=n.flatMap((c,l)=>{let d=n[(l+n.length-1)%n.length],p=o(d)===o(c)?[]:[i(d,c)];if(o(c))p.push(c);return p});return s.length>=3?[s]:[]}let r=[],a=o(n[0])?[n[0]]:[];for(let s=1;s<n.length;s++){let c=n[s-1],l=n[s];if(o(c)!==o(l)){if(a.push(i(c,l)),!o(l)){if(a.length>1)r.push(a);a=[]}}if(o(l))a.push(l)}if(a.length>1)r.push(a);return r}function Ht(e,t,n,o=20){return Array.from({length:o},(i,r)=>[F(e+n*Math.cos(r/o*2*Math.PI)),F(t+n*Math.sin(r/o*2*Math.PI))])}function Wt(e){let{outline:t,keel_depth_mm:n,nose_y_mm:o,tail_y_mm:i}=e,r=(k)=>([E,O])=>[F(E+k*n),O],a=t.cut.findIndex(([k],E)=>E>0&&k===0),s=t.cut.slice(0,a+1).map(r(1)),c=t.cut.slice(0,a+1).map(([k,E])=>[-k,E]).reverse().map(r(-1)),l=[...s,...c],d=t.top.findIndex(([k],E)=>E>0&&k===0),p=t.top.slice(0,d+1),h=p.map(r(1)),m=p.map(([k,E])=>[-k,E]).map(r(-1)),u=Io(t,e.appearance_id),f=[{id:"paper-web",points:[[-n,o],[n,o],[n,i],[-n,i]],closed:!0,fill:"#FFFFFF"},...[1,-1].map((k)=>({id:k>0?"hem-right":"hem-left",points:(k>0?t.hem.right:t.hem.left).map(r(k)),closed:!0,fill:Gr})),{...u[0],id:"wing-background",points:h,stroke:void 0},{...u[0],id:"wing-background-left",points:[...m].reverse(),stroke:void 0}];for(let k of u.slice(1))for(let E of[-1,1])for(let[O,C]of _l(k,E).entries())f.push({...k,id:k.id+(E<0?"-l-":"-r-")+O,points:C.map(r(E))});let y=[{id:"center-valley",points:[[0,o],[0,i]],dash:Nt,stroke:Je,weight:0.46},...[1,-1].map((k)=>({id:k>0?"right-root-mountain":"left-root-mountain",points:[[k*n,o],[k*n,i]],dash:Ut,stroke:Et,weight:0.46})),...[1,-1].map((k)=>{let E=([O,C])=>[k*O,C];return{id:k>0?"right-costa-hem":"left-costa-hem",points:[E(t.root),E(t.hemEnd)].map(r(k)),dash:Ut,stroke:jt,weight:0.5}})],g=Qe(t.model,t.shape.trailing),_=[];for(let k of[1,-1]){let E=(C)=>r(k)(J(C,t.span_mm,k)),O=k>0?"right":"left";for(let C of[0,1])_.push({id:`${O}-tab-slit-${C}`,points:[E(g.ends[C]),E(g.hinges[C])],stroke:G,weight:0.52});_.push({id:`${O}-tab-hinge`,points:[E(g.hinges[0]),E(g.hinges[1])],dash:Nt,stroke:Et,weight:0.42})}let w=e.wing_root_y_mm-3,P=[1,-1].map((k)=>({id:k>0?"right-clip-zone":"left-clip-zone",points:[[k*1.4,o+1.5],[k*(n-1.4),o+1.5],[k*(n-1.4),w],[k*1.4,w]],closed:!0,stroke:ve,weight:0.4,dash:[1.2,0.8]})),x=F(o+e.balance_from_nose_mm),B=n+t.root[0]+12,T=[];for(let k of[1,-1])T.push({id:`balance-ring-${k}`,points:Ht(k*B,x,2.2),closed:!0,fill:En,stroke:ve,weight:0.55},{id:`balance-dot-${k}`,points:Ht(k*B,x,0.8,12),closed:!0,fill:ve});let D=[...y,..._.filter((k)=>k.dash),...P];for(let k of D)f.push({...k,id:k.id+"-halo",weight:1.2,stroke:En,dash:void 0,fill:void 0,closed:!1},k);return f.push(..._.filter((k)=>!k.dash),...T),f.push({id:"cut",points:l,closed:!0,stroke:G,weight:0.52}),{outline:l,lines:f,creases:y,tabs:_,clip:P,balance:T,balance_y:x}}var An={en:{names:{monarch:"Monarch",morpho:"Blue morpho",swallowtail:"Swallowtail"},note:"K2 costa glider · Fold the leading edge under each wing",span:"finished span",print:"Print at 100% / actual size, landscape. Measure this line before cutting.",legend:["Cut","Center valley","Wing and costa mountains","Edge strip folds under","Clip zone","Balance dot"],paperTitle:"Paper and clips",paper:(e)=>`${e} g/m² uncoated printer paper or light card (100–140 works).`,grain:"The wings run along the long side of the sheet. Most office paper is stiffer that way.",clips:(e)=>`${e} standard metal paper clips, 33 mm long.`,strip:"Tip-height strip",stripLine:"wingtip",stripHelp:(e)=>`Cut out. Stand it on the table beside a wingtip. ${e} mm above the body.`,guide:"Build, balance and trim",steps:[{title:"Cut",action:"Cut the outside line, including the edge strips and the antenna clubs. Cut the four short slits at the back of the hindwings.",check:"One piece. Each hindwing has a tab between two slits."},{title:"Score",action:"Lay a ruler on each dashed line and press along it with an empty ballpoint pen.",check:"Every fold line shows a groove. Thick paper now folds cleanly."},{title:"Fold the costa",action:"Fold each edge strip under its wing along its dashed line. Press it flat.",check:"The front edge is straight and doubled, like the costa vein of a real wing."},{title:"Fold the body",action:"Fold in half on the dashed centre line, colors inside. Then fold each wing back out on its dash-dot line.",check:"The two body layers hang underneath and touch."},{title:"Clip the head",action:"Slide both clips onto the head over the two body layers, one on top of the other, all the way to the nose.",check:"The clips stay inside the dashed clip box."},{title:"Balance",action:"Rest the wings on two fingertips under the ringed dots. Tail drops: add a clip. Nose drops: slide a clip back, or remove one.",check:"It stays level on your fingers."},{title:"Set the V",action:"Lift both wings into a shallow V. Look from the tail and compare each wingtip with the strip.",check:"Both tips are the same height."},{title:"Launch and trim",action:"Push it smoothly forward, nose level, about as fast as a jog. Dives: bend both tabs up 1–2 mm. Swoops up and stalls: flatten them.",check:"Turns left: bend the right tab up a little. Turns right: the left tab."}],predicted:(e)=>`Estimate for ${e.span_mm} mm on 120 g/m² with two clips: balance ${e.balance_from_nose_mm} mm behind the nose, glide about ${e.prediction.glide_speed_m_s.toFixed(1)} m/s. Not yet measured.`},es:{names:{monarch:"Monarca",morpho:"Morfo azul",swallowtail:"Macaón"},note:"Planeador K2 con costa · Dobla el borde delantero bajo cada ala",span:"envergadura final",print:"Imprime al 100 % en tamaño real y en horizontal. Mide esta línea antes de recortar.",legend:["Corte","Doblez central","Dobleces de alas y costa","La tira del borde va debajo","Zona del clip","Punto de equilibrio"],paperTitle:"Papel y clips",paper:(e)=>`Papel de impresora sin estucar de ${e} g/m² o cartulina ligera (sirve de 100 a 140).`,grain:"Las alas van a lo largo del lado largo de la hoja. Casi todo el papel de oficina es más rígido en esa dirección.",clips:(e)=>`${e} clips metálicos normales de 33 mm.`,strip:"Tira de altura",stripLine:"punta del ala",stripHelp:(e)=>`Recórtala. Ponla de pie en la mesa junto a una punta del ala. ${e} mm sobre el cuerpo.`,guide:"Construir, equilibrar y ajustar",steps:[{title:"Recorta",action:"Recorta la línea exterior, con las tiras del borde y las puntas de las antenas. Corta las cuatro ranuras cortas de las alas traseras.",check:"Es una sola pieza. Cada ala trasera tiene una aleta entre dos ranuras."},{title:"Marca los dobleces",action:"Apoya una regla en cada línea discontinua y repásala con un bolígrafo sin tinta.",check:"Cada doblez tiene un surco. El papel grueso se dobla limpio."},{title:"Dobla la costa",action:"Dobla cada tira del borde debajo de su ala por su línea de trazos. Aplánala bien.",check:"El borde delantero queda recto y doble, como la vena costal de un ala real."},{title:"Dobla el cuerpo",action:"Dobla por la mitad en la línea central de trazos, con los colores dentro. Luego dobla cada ala hacia fuera por su línea de trazo y punto.",check:"Las dos capas del cuerpo cuelgan debajo y se tocan."},{title:"Pon los clips en la cabeza",action:"Desliza los dos clips sobre las dos capas del cuerpo, uno encima del otro, hasta la punta.",check:"Los clips quedan dentro del recuadro de trazos."},{title:"Equilibra",action:"Apoya las alas en dos dedos bajo los puntos con anillo. Si cae la cola, añade un clip. Si cae la cabeza, retrasa un clip o quítalo.",check:"Se queda horizontal sobre tus dedos."},{title:"Forma la V",action:"Sube las dos alas en una V suave. Mira desde la cola y compara cada punta con la tira.",check:"Las dos puntas están a la misma altura."},{title:"Lanza y ajusta",action:"Empújala con suavidad hacia delante, con la punta recta, a la velocidad de un trote. Si cae en picado, sube las dos aletas 1–2 mm. Si sube y se frena, aplánalas.",check:"Gira a la izquierda: sube un poco la aleta derecha. Gira a la derecha: la izquierda."}],predicted:(e)=>`Estimación para ${e.span_mm} mm en 120 g/m² con dos clips: equilibrio a ${e.balance_from_nose_mm} mm de la punta, unos ${e.prediction.glide_speed_m_s.toFixed(1)} m/s. Aún sin medir.`},ru:{names:{monarch:"Монарх",morpho:"Голубой морфо",swallowtail:"Махаон"},note:"Планер K2 · Подогни переднюю кромку под каждое крыло",span:"размах крыльев",print:"Печатай в масштабе 100%, альбомная ориентация. Перед вырезанием измерь эту линию.",legend:["Разрез","Сгиб в центре","Сгибы крыльев и края","Полоска края уходит вниз","Зона скрепок","Точка баланса"],paperTitle:"Бумага и скрепки",paper:(e)=>`Бумага для принтера ${e} г/м² без покрытия или тонкий картон (подойдёт 100–140).`,grain:"Крылья идут вдоль длинной стороны листа. Офисная бумага обычно жёстче в этом направлении.",clips:(e)=>`${e} обычные металлические скрепки длиной 33 мм.`,strip:"Полоска высоты",stripLine:"кончик крыла",stripHelp:(e)=>`Вырежи. Поставь на стол рядом с кончиком крыла. ${e} мм выше корпуса.`,guide:"Сборка, баланс и настройка",steps:[{title:"Вырежи",action:"Вырежи по внешней линии, вместе с полосками края и булавами усиков. Сделай четыре коротких надреза сзади на задних крыльях.",check:"Одна деталь. На каждом заднем крыле есть закрылок между двумя надрезами."},{title:"Продави сгибы",action:"Приложи линейку к каждой пунктирной линии и проведи по ней пустой шариковой ручкой.",check:"На каждой линии сгиба есть бороздка. Плотная бумага сгибается ровно."},{title:"Согни край крыла",action:"Загни каждую полоску края под крыло по её пунктирной линии. Прижми.",check:"Передний край прямой и двойной, как костальная жилка настоящего крыла."},{title:"Согни корпус",action:"Согни пополам по центральной пунктирной линии, цветом внутрь. Затем отогни каждое крыло наружу по его штрихпунктирной линии.",check:"Два слоя корпуса висят снизу и касаются друг друга."},{title:"Надень скрепки на голову",action:"Надень обе скрепки на два слоя корпуса, одну поверх другой, до самого носа.",check:"Скрепки находятся внутри пунктирной рамки."},{title:"Проверь баланс",action:"Положи крылья на два пальца под точками в кружках. Хвост опускается: добавь скрепку. Нос опускается: сдвинь скрепку назад или сними её.",check:"Бабочка держится ровно на пальцах."},{title:"Сделай букву V",action:"Подними оба крыла в неглубокую V. Посмотри с хвоста и сравни каждый кончик с полоской.",check:"Оба кончика на одной высоте."},{title:"Запуск и настройка",action:"Плавно толкните вперёд, нос ровно, примерно со скоростью лёгкого бега. Пикирует: поднимите оба язычка на 1–2 мм. Взмывает и зависает: выпрямите их.",check:"Поворачивает влево: чуть подними правый закрылок. Вправо: левый."}],predicted:(e)=>`Оценка для ${e.span_mm} мм на 120 г/м² с двумя скрепками: баланс в ${e.balance_from_nose_mm} мм от носа, около ${e.prediction.glide_speed_m_s.toFixed(1)} м/с. Ещё не измерено.`}};function vt(e,t){let n=[],o="";for(let i of e.split(" ")){let r=o?o+" "+i:i;if(o&&r.length>t)n.push(o),o=i;else o=r}if(o)n.push(o);return n}function Sn(e,t,n,o=1){return e.map((i)=>({...i,points:i.points.map(([r,a])=>[F(t+o*r),F(n+o*a)])}))}function Vr(e){let[t,n]=zt[e.paper],o=An[e.locale],i=Wt(e),r=Math.min(...i.outline.map(([,M])=>M)),a=Math.max(...i.outline.map(([,M])=>M)),s=25,c=Sn(i.lines,t/2,25-r),l=[],d=(M,v,H,L,z=G,W="text")=>l.push({x:M,y:v,text:H,size:L,color:z,font:W}),p=Ye(9,6.5);c.push(...p.lines),l.push(...p.labels),d(9+p.width+2,10,"K2",S.min,R,"bold"),c.push(...Jr(t,!1)),d(9,18.5,o.names[e.species],S.title,G,"display"),d(9,23.5,`${e.span_mm} mm ${o.span}`,S.min);for(let[M,v]of vt(o.note,30).entries())d(9,28+M*4.2,v,S.min,R);let h=Math.min(n-58,25+(a-r)+8),m=[{id:"key-cut",points:[],stroke:G,weight:Y.cut.weight},{id:"key-center",points:[],stroke:Je,weight:0.46,dash:Nt},{id:"key-mountain",points:[],stroke:Et,weight:0.46,dash:Ut},{id:"key-hem",points:[],stroke:jt,weight:0.8},{id:"key-clip",points:[],stroke:ve,weight:0.4,dash:[1.2,0.8]}],u=o.legend.map((M)=>14+M.length*1.75),f=6,y=9,g=h,_=(M)=>{if(y>9&&y+M>t-9)y=9,g+=6.5;let v=[y,g];return y+=M+f,v};for(let[M,v]of m.entries()){let[H,L]=_(u[M]);if(v.id==="key-hem")c.push({id:"key-hem-fill",points:[[H,L-1.6],[H+10,L-1.6],[H+10,L+1.6],[H,L+1.6]],closed:!0,fill:Gr,stroke:jt,weight:0.3});else c.push({...v,points:[[H,L],[H+10,L]]});d(H+12,L+1,o.legend[M],S.min)}let[w,P]=_(u[5]);c.push({id:"key-balance-ring",points:Ht(w+5,P,2.2),closed:!0,fill:En,stroke:ve,weight:0.55},{id:"key-balance-dot",points:Ht(w+5,P,0.8,12),closed:!0,fill:ve}),d(w+12,P+1,o.legend[5],S.min);let x=g+10,B=qe(9,x,e.locale,{note:!1});c.push(...B.lines),l.push(...B.labels),d(73,x+0.5,o.print,S.min),d(9,x+8,o.paperTitle,S.body,G,"bold");let T=x+13;for(let M of[o.paper("120"),o.grain,o.clips(vn.clips)])for(let v of vt(M,95))d(9,T,v,S.min),T+=4.2;for(let M of vt(o.predicted(e),95))d(9,T,M,S.min,R),T+=4.2;let D=t-60,k=x-1,E=36,O=11,C=E-(e.keel_depth_mm+e.tip_height_mm);c.push({id:"strip-cut",points:[[D,k],[D+O,k],[D+O,k+E],[D,k+E]],closed:!0,stroke:G,weight:0.52},{id:"strip-body",points:[[D,k+E-e.keel_depth_mm],[D+O,k+E-e.keel_depth_mm]],stroke:R,weight:0.35,dash:[0.8,0.8]},{id:"strip-tip",points:[[D-1.5,k+C],[D+O+1.5,k+C]],stroke:ve,weight:0.8}),d(D,k-2.5,o.strip,3,ve),d(D+O+3,k+C+1,o.stripLine,2.5,ve);for(let[M,v]of vt(o.stripHelp(e.tip_height_mm),22).entries())d(D+O+3,k+C+6+M*4.2,v,S.min);return d(9,n-xe-1.5,"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0  /  K2",2.2),{width:t,height:n,lines:c,labels:l}}function wl(e,t){let n=[],o=(a,s,c=G,l=0.45,d={})=>n.push({id:`step${e}-${a}`,points:s,stroke:c,weight:l,...d}),i=(a,s)=>{o(a,s,Et,0.45);let[c,l]=s.at(-1),[d,p]=s.at(-2),h=Math.atan2(l-p,c-d),m=(u)=>[c-1.6*Math.cos(h+u),l-1.6*Math.sin(h+u)];o(a+"-tip",[m(0.5),[c,l],m(-0.5)],Et,0.45)},r=Wt(t);if(e===0||e===1){let a=Math.min(...r.outline.map(([,l])=>l)),s=0.17,c=r.outline.map(([l,d])=>[F(20+l*0.17),F(1+(d-a)*0.17)]);o("shape",c,G,0.35,{closed:!0});for(let l of e===1?r.creases:r.tabs)o(l.id,l.points.map(([d,p])=>[F(20+d*0.17),F(1+(p-a)*0.17)]),l.stroke,0.35,{dash:l.dash?[0.6,0.5]:void 0})}else if(e===2)o("wing",[[4,12],[36,12]],G,0.6),o("hem",[[4,13.2],[14,13.2]],jt,0.6),o("bend",[[4,12],[3.2,12.6],[4,13.2]],jt,0.6),i("turn",[[10,6],[5,6.5],[2.6,9.5]]),o("front",[[1,18],[6,18]],R,0.3);else if(e===3)o("left",[[3,6],[19.4,6]],G,0.6),o("right",[[20.6,6],[37,6]],G,0.6),o("wall-l",[[19.4,6],[19.4,15]],Je,0.6),o("wall-r",[[20.6,6],[20.6,15]],Je,0.6),o("keel",[[19.4,15],[20,15.6],[20.6,15]],Je,0.6);else if(e===4)o("body",[[2,6],[38,6],[38,14],[2,14]],Je,0.5,{closed:!0}),o("zone",[[3,7],[16,7],[16,13],[3,13]],ve,0.35,{closed:!0,dash:[1,0.7]}),o("clip1",[[2,8],[14,8],[14.8,9],[14.8,11],[14,12],[4,12],[3.3,11],[3.3,10],[12,10]],I,0.5),o("clip2",[[2,7.4],[15,7.4],[15.8,8.6],[15.8,11.4],[15,12.6],[2,12.6]],R,0.4),i("push",[[24,18],[17,18]]);else if(e===5){o("left",[[3,7],[19.4,7]],G,0.6),o("right",[[20.6,7],[37,7]],G,0.6),o("keel",[[20,7],[20,14]],Je,0.9);for(let a of[12,28])o("finger"+a,[[a-2,20],[a-2,9.6],[a,7.6],[a+2,9.6],[a+2,20]],R,0.45)}else if(e===6)o("left",[[3,6],[19.4,12]],G,0.6),o("right",[[20.6,12],[33,6]],G,0.6),o("keel",[[20,12],[20,18.5]],Je,0.9),o("table",[[1,18.5],[39,18.5]],R,0.3),o("strip",[[35,18.5],[35,3],[38,3],[38,18.5]],G,0.35),o("mark",[[34,6],[39,6]],ve,0.7);else o("wing",[[4,14],[26,14]],G,0.6),o("tab",[[26,14],[31,12]],Et,0.7),i("lift",[[33,15],[33,10]]),o("path",[[2,4],[12,5],[22,7],[36,9]],R,0.3,{dash:[0.8,0.8]});return n}function Jr(e,t){return[[e-14,12],[e-30,12]].flatMap(([n,o],i)=>{let r=t?e-n:n;return[{id:`register-ring-${i}`,points:Ht(r,o,2.1,16),closed:!0,fill:"#FFFFFF",stroke:G,weight:0.3},{id:`register-h-${i}`,points:[[r-3,o],[r+3,o]],stroke:G,weight:0.3},{id:`register-v-${i}`,points:[[r,o-3],[r,o+3]],stroke:G,weight:0.3}]})}function Xr(e){let[t,n]=zt[e.paper],o=An[e.locale],i=Pt(e.locale,!0),r=Wt(e),a=Math.min(...r.outline.map(([,h])=>h)),s=(h)=>({...h,points:h.points.map(([m,u])=>[-m,u])}),c=(h)=>h===Nt?Ut:h===Ut?Nt:h,l=[{id:"back-outline",points:r.outline.map(([h,m])=>[-h,m]),closed:!0,stroke:R,weight:0.3}];for(let h of[...r.creases,...r.tabs.filter((m)=>m.dash),...r.clip])l.push({...s(h),id:h.id+"-back-halo",weight:1.2,stroke:En,dash:void 0,fill:void 0,closed:!1}),l.push({...s(h),id:h.id+"-back",dash:c(h.dash)});l.push(...r.tabs.filter((h)=>!h.dash).map((h)=>({...s(h),id:h.id+"-back"})));let d=[...Sn(l,t/2,25-a),...Jr(t,!0)],p=[{x:40,y:10,text:"Open Flight  ·  K2",size:S.min,color:R,font:"display"},{x:40,y:17.5,text:o.names[e.species]+"  ·  "+i.title,size:5,color:G},...i.lines.map((h,m)=>({x:9,y:n-30+m*4.2,text:h,size:2.8,color:G})),{x:9,y:n-xe-1.5,text:"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0  /  K2",size:2.2,color:G}];return{width:t,height:n,lines:d,labels:p}}function Zr(e){let[t,n]=zt[e.paper],o=An[e.locale],i=[],r=[],a=(l,d,p,h,m=G,u="text")=>r.push({x:l,y:d,text:p,size:h,color:m,font:u});a(9,10,"Open Flight  ·  K2",S.min,R,"display"),a(9,18,o.guide+"  ·  "+o.names[e.species],S.title,G,"display");let s=4,c=(t-18)/s;for(let[l,d]of o.steps.entries()){let p=9+l%s*c,h=26+Math.floor(l/s)*((n-40)/2);i.push(...Sn(wl(l,e),p+2,h)),a(p,h+30,`${l+1}. ${d.title}`,S.body,G,"bold");let m=h+35;for(let u of vt(d.action,36))a(p,m,u,S.min),m+=4.1;m+=0.8;for(let u of vt(d.check,36))a(p,m,u,S.min,R),m+=4.1}return a(9,n-xe-1.5,"Open Flight  /  CERN-OHL-W-2.0  /  CC BY-SA 4.0  /  K2",2.2),{width:t,height:n,lines:i,labels:r}}function xl(e){let t=[Vr(e),Xr(e),Zr(e)],[n,o]=zt[e.paper],i=new je({unit:"mm",format:[n,o],orientation:"landscape",compress:!0,putOnlyUsedFonts:!0,precision:5});i.setCreationDate("D:20000101000000+00'00'"),i.setFileId(Q(JSON.stringify(t)).slice(0,32)),i.setLanguage(e.locale),i.setProperties({title:"Open Flight - K2 butterfly trial",author:"Open Flight contributors",subject:"Original design: CERN-OHL-W-2.0. Artwork: CC BY-SA 4.0. "+bt}),yt(i,wt()),i.viewerPreferences({PrintScaling:"None"});for(let[r,a]of t.entries()){if(r)i.addPage([n,o],"landscape");i.setLineJoin("round");for(let s of a.lines){if(!s.points.length)continue;if(s.stroke)i.setDrawColor(s.stroke);if(s.fill)i.setFillColor(s.fill);if(i.setLineWidth(s.stroke?et(s.weight):0),i.setLineDashPattern(s.dash??[],0),i.path(s.points.map((c,l)=>({op:l?"l":"m",c}))),s.closed)i.close();if(s.fill&&s.stroke)i.fillStroke();else if(s.fill)i.fill();else i.stroke()}for(let s of a.labels)_t(i,s.font),i.setFontSize(tt(s.size)*72/25.4),i.setTextColor(s.color??G),i.text(s.text,s.x,s.y)}return te.from(i.output("arraybuffer"))}var kl=(e)=>`<path d="M${e.points.map((t)=>t.join(" ")).join(" L")}${e.closed?" Z":""}" fill="${e.fill??"none"}" stroke="${e.stroke??"none"}" stroke-width="${e.weight??0}"${e.dash?` stroke-dasharray="${e.dash.join(" ")}"`:""}/>`;function Fl(e){let t=Io(e.outline,e.appearance_id),n=e.outline.top.map(([c])=>c),o=e.outline.top.map(([,c])=>c),i=Math.min(...n)-3,r=Math.min(...o)-3,a=Math.max(...n)+3-i,s=Math.max(...o)+3-r;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${F(i)} ${F(r)} ${F(a)} ${F(s)}" role="img">${t.map(kl).join("")}</svg>`}function Pl(e){let t=Wt(e),n=t.outline.map(([s])=>s),o=t.outline.map(([,s])=>s),i=F(Math.max(...n)-Math.min(...n)+6),r=Math.min(...o),a=F(Math.max(...o)-r+6);return ce({width:i,height:a,lines:Sn(t.lines,i/2,3-r),labels:[]}).toString("utf8").replace(` width="${i}mm" height="${a}mm"`,"")}function Ml(e,t=0){let n=[Vr,Xr,Zr][t](e);return ce(n).toString("utf8")}var Vt={A4:[297,210],US_LETTER:[279.4,215.9]},qt=Y.valley.dash,At=Y.mountain.dash,Xe=Y.valley.stroke,Ce=Y.mountain.stroke,Bn="#FFFFFF",lt="#1F7A4D",ta="#FFFFFF",vl="#EDE7DA",st={paper:"120",clips:1,clip_g:0.5};function na(e={}){let t=e.species??"monarch";if(!Object.hasOwn(xn,t))throw Error("Unknown butterfly species");let n=e.span_mm??Oo[t],{minimum:o,maximum:i,step:r}=kn;if(!Rr(n))throw Error(`Finished span must be from ${o} to ${i} mm in ${r} mm increments`);let a=e.paper??"A4";if(!Object.hasOwn(Vt,a))throw Error("Unknown paper size");let s=e.locale??"en";if(!Object.hasOwn(Yt,s))throw Error("Unknown print locale");let c=e.appearance_id??"natural",l=No(t,jr(t,n));if(!Object.hasOwn(l.model.palettes,c))throw Error("Unknown butterfly appearance");let d=st.clips*st.clip_g,p=Pn(l,He[st.paper],d),h=l.top.reduce((u,f)=>f[0]>u[0]?f:u)[1],m=l.span_mm/2*Math.sin(l.pose.dihedral_deg*Math.PI/180);return{species:t,span_mm:n,appearance_id:c,paper:a,locale:s,geo:l,prediction:p,estimate:p,estimateTwoClips:Pn(l,He[st.paper],2*st.clip_g),estimateBonded:Pn(l,He[st.paper],d,0.1,!0),keel_depth_mm:l.pose.keel_front_mm,keel_tail_mm:l.pose.keel_tail_mm,nose_y_mm:l.head_y,wing_root_y_mm:l.costa[0][1],tail_y_mm:l.tail_y,balance_from_nose_mm:Math.round(p.balance_from_head_mm),dihedral_deg:l.pose.dihedral_deg,tip_height_mm:Math.round(In(l,h)+m),revision:Q(JSON.stringify([l.pose,l.cutHalf,st])).slice(0,10),evidence:"experimental_unvalidated"}}var Uo=(e,t)=>e.toFixed(1).replace(".",t==="en"?".":","),Yt={en:{names:{monarch:"Monarch",morpho:"Blue morpho",swallowtail:"Swallowtail"},note:"K3 dart butterfly · Swept wings, a head with antennae and a folded body.",cutHint:"Cut the solid line, including the V between each antenna and the nose flap.",span:"finished span",mm:"mm",print:"Print at 100%, landscape. Measure this line before cutting.",legend:["Cut","Valley: folds toward you","Mountain: folds away","Balance dot"],paperLine:"120 g/m² uncoated paper or light card (100–140 works). One 33 mm metal paper clip, and a spare for trim. A glue stick makes the front edges stiffer.",predicted:(e)=>`Estimate for ${e.span_mm} mm on 120 g/m² with one clip: balance ${e.balance_from_nose_mm} mm behind the head, glide about ${Uo(e.prediction.glide_speed_m_s,"en")} m/s. Not yet measured.`,strip:"Tip-height strip",stripHelp:(e)=>`Stand it beside a wingtip: tip at ${e} mm.`,guide:"Fold, balance and trim",steps:[{title:"Cut",action:"Cut the solid outline. Cut the V between each antenna and the dark nose flap, and the four short slits at the back of the hindwings.",check:"One piece. The nose flap is free from both antennae."},{title:"Score",action:"Lay a ruler on every dashed line and press along it with an empty ballpoint pen.",check:"Each fold line shows a groove."},{title:"Fold the front edges",action:"Fold each tan strip (3) under its forewing on the dash-dot line. A glue stick under the strip makes the wing stiffer.",check:"The front edge runs straight from the head to the wingtip, doubled."},{title:"Tuck the nose flap",action:"Fold the dark nose flap (4) under, behind the head, on its dash-dot line. Press hard.",check:"The flap lies flat behind the head. Its eyes face down."},{title:"Fold the body",action:"Fold in half on the dashed centre line (5), colors inside. The nose flap wraps round the front of the body.",check:"The eyes now show on both sides of the head."},{title:"Open the wings",action:"Fold each wing back out on its dash-dot root line (6). Set a shallow V with the tip-height strip.",check:"The body is deep at the head and shallow at the tail. Both wingtips are the same height."},{title:"Clip and balance",action:"Slide one clip flat onto the outside of the keel at its front, under the wings, over the nose flap. Nothing on the head or wings. Rest the wings on two fingertips under the green dots.",check:"It stays level. Tail drops: push the clip fully on. Still drops, or flips up in flight: slide a second clip over the first. Nose drops: slide the clip back 2 mm."},{title:"Launch and trim",action:"Push it smoothly forward, nose level, about as fast as a jog. Dives: bend both hindwing tabs up 1–2 mm. Climbs and stalls: flatten them.",check:"Turns left: lift the right tab a little (seen from the tail). Turns right: the left tab."}]},es:{names:{monarch:"Monarca",morpho:"Morfo azul",swallowtail:"Macaón"},note:"Mariposa dardo K3 · Alas hacia atrás, cabeza con antenas y cuerpo plegado.",cutHint:"Recorta la línea continua, también la V entre cada antena y la solapa de la punta.",span:"envergadura final",mm:"mm",print:"Imprime al 100 % y en horizontal. Mide esta línea antes de recortar.",legend:["Corte","Valle: se dobla hacia ti","Montaña: se dobla hacia atrás","Punto de equilibrio"],paperLine:"Papel sin estucar de 120 g/m² o cartulina ligera (sirve de 100 a 140). Un clip metálico de 33 mm y otro de repuesto para ajustar. Con pegamento de barra, los bordes delanteros quedan más rígidos.",predicted:(e)=>`Estimación para ${e.span_mm} mm en 120 g/m² con un clip: equilibrio a ${e.balance_from_nose_mm} mm detrás de la cabeza, unos ${Uo(e.prediction.glide_speed_m_s,"es")} m/s. Aún sin medir.`,strip:"Tira de altura",stripHelp:(e)=>`Ponla junto a una punta del ala: punta a ${e} mm.`,guide:"Dobla, equilibra y ajusta",steps:[{title:"Recorta",action:"Recorta la línea continua. Corta la V entre cada antena y la solapa oscura de la punta, y las cuatro ranuras cortas de las alas traseras.",check:"Es una sola pieza. La solapa de la punta queda libre de las dos antenas."},{title:"Marca los dobleces",action:"Apoya una regla en cada línea discontinua y repásala con un bolígrafo sin tinta.",check:"Cada línea de doblez tiene un surco."},{title:"Dobla los bordes delanteros",action:"Dobla cada tira beige (3) debajo de su ala delantera por la línea de trazo y punto. Con pegamento de barra debajo, el ala queda más rígida.",check:"El borde delantero va recto y doble desde la cabeza hasta la punta del ala."},{title:"Mete la solapa de la punta",action:"Dobla la solapa oscura (4) hacia abajo, detrás de la cabeza, por su línea de trazo y punto. Presiona fuerte.",check:"La solapa queda plana detrás de la cabeza, con los ojos hacia abajo."},{title:"Dobla el cuerpo",action:"Dobla por la mitad en la línea central discontinua (5), con los colores dentro. La solapa abraza la parte delantera del cuerpo.",check:"Ahora se ven los ojos a los dos lados de la cabeza."},{title:"Abre las alas",action:"Dobla cada ala hacia fuera por su línea de trazo y punto junto al cuerpo (6). Forma una V suave con la tira de altura.",check:"El cuerpo es alto en la cabeza y bajo en la cola. Las dos puntas están a la misma altura."},{title:"Clip y equilibrio",action:"Desliza un clip plano por fuera de la quilla, en su parte delantera, bajo las alas, sobre la solapa. Nada en la cabeza ni en las alas. Apoya las alas en dos dedos bajo los puntos verdes.",check:"Se queda horizontal. Si cae la cola, mete bien el clip. Si sigue cayendo, o se encabrita al volar, pon un segundo clip sobre el primero. Si cae la cabeza, retrasa 2 mm el clip."},{title:"Lanza y ajusta",action:"Empújala con suavidad hacia delante, con la punta recta, a la velocidad de un trote. Si cae en picado, sube 1–2 mm las dos aletas traseras. Si sube y se frena, aplánalas.",check:"Gira a la izquierda: sube un poco la aleta derecha (mirando desde la cola). Gira a la derecha: la izquierda."}]},ru:{names:{monarch:"Монарх",morpho:"Голубой морфо",swallowtail:"Махаон"},note:"Бабочка-дротик K3 · Отведённые назад крылья, голова с усиками и сложенный корпус.",cutHint:"Вырежи по сплошной линии, включая V между каждым усиком и носовым клапаном.",span:"размах крыльев",mm:"мм",print:"Печатай в масштабе 100%, альбомная ориентация. Перед вырезанием измерь эту линию.",legend:["Разрез","Долина: сгиб к себе","Гора: сгиб от себя","Точка баланса"],paperLine:"Бумага 120 г/м² без покрытия или тонкий картон (подойдёт 100–140). Одна металлическая скрепка 33 мм и запасная для балансировки. С клеем-карандашом передние кромки жёстче.",predicted:(e)=>`Оценка для ${e.span_mm} мм на 120 г/м² с одной скрепкой: баланс в ${e.balance_from_nose_mm} мм за головой, около ${Uo(e.prediction.glide_speed_m_s,"ru")} м/с. Ещё не измерено.`,strip:"Полоска высоты",stripHelp:(e)=>`Поставь рядом с кончиком крыла: кончик на ${e} мм.`,guide:"Сложи, уравновесь и настрой",steps:[{title:"Вырежи",action:"Вырежи по сплошной линии. Прорежь V между каждым усиком и тёмным носовым клапаном и четыре коротких надреза сзади на задних крыльях.",check:"Одна деталь. Носовой клапан не соединён с усиками."},{title:"Продави сгибы",action:"Приложи линейку к каждой пунктирной линии и проведи по ней пустой шариковой ручкой.",check:"На каждой линии сгиба есть бороздка."},{title:"Подогни передние кромки",action:"Загни каждую бежевую полоску (3) под переднее крыло по штрихпунктирной линии. Клей-карандаш под полоской сделает крыло жёстче.",check:"Передняя кромка идёт прямо от головы до кончика крыла, в два слоя."},{title:"Заправь носовой клапан",action:"Загни тёмный клапан (4) вниз, за голову, по его штрихпунктирной линии. Сильно прижми.",check:"Клапан лежит плоско за головой, глазами вниз."},{title:"Согни корпус",action:"Согни пополам по центральной пунктирной линии (5), цветом внутрь. Клапан обхватит переднюю часть корпуса.",check:"Теперь глаза видны с обеих сторон головы."},{title:"Раскрой крылья",action:"Отогни каждое крыло наружу по штрихпунктирной линии у корпуса (6). Задай неглубокую V по полоске высоты.",check:"Корпус высокий у головы и низкий у хвоста. Оба кончика на одной высоте."},{title:"Скрепка и баланс",action:"Надень одну скрепку плашмя снаружи на переднюю часть киля под крыльями, поверх клапана. На голову и крылья ничего не надевай. Положи крылья на два пальца под зелёными точками.",check:"Бабочка держится ровно. Хвост опускается — надень скрепку до упора. Всё ещё опускается или в полёте задирает нос — надень вторую скрепку поверх первой. Нос опускается — сдвинь скрепку назад на 2 мм."},{title:"Запуск и настройка",action:"Плавно толкни её вперёд, нос ровно, примерно со скоростью лёгкого бега. Пикирует — подними оба задних язычка на 1–2 мм. Взмывает и зависает — выпрями их.",check:"Поворачивает влево — чуть подними правый язычок (если смотреть с хвоста). Вправо — левый."}]}};function Ho(e,t){if(!t)return Yt[e.locale];let{translate:n,number:o}=t,{names:i,note:r,cutHint:a,span:s,mm:c,print:l,legend:d,paperLine:p,strip:h,guide:m,steps:u}=Yt.en;return{names:{monarch:n(i.monarch),morpho:n(i.morpho),swallowtail:n(i.swallowtail)},note:n(r),cutHint:n(a),span:n(s),mm:c,print:n(l),legend:[n(d[0]),n(d[1]),n(d[2]),n(d[3])],paperLine:n(p),strip:n(h),guide:n(m),predicted:(f)=>n("Estimate for {span} mm on 120 g/m² with one clip: balance {balance} mm behind the head, glide about {speed} m/s. Not yet measured.").replace("{span}",o(f.span_mm)).replace("{balance}",o(f.balance_from_nose_mm)).replace("{speed}",o(Number(f.prediction.glide_speed_m_s.toFixed(1)))),stripHelp:(f)=>n("Stand it beside a wingtip: tip at {height} mm.").replace("{height}",o(f)),steps:u.map(({title:f,action:y,check:g})=>({title:n(f),action:n(y),check:n(g)}))}}var ze=(e,t,n,o=20)=>Array.from({length:o},(i,r)=>[F(e+n*Math.cos(r/o*2*Math.PI)),F(t+n*Math.sin(r/o*2*Math.PI))]),ct=(e,t,n,o=1)=>e.map((i)=>({...i,points:i.points.map(([r,a])=>[F(t+o*r),F(n+o*a)])}));function Kt(e,t){let n=[],o="";for(let i of e.split(" ")){let r=o?o+" "+i:i;if(o&&r.length>t)n.push(o),o=i;else o=r}if(o)n.push(o);return n}function El(e,t){let n=([s])=>s*t>=0,o=e.points;if(o.every(n))return[o];if(!o.some(([s])=>s*t>0))return[];let i=([s,c],[l,d])=>[0,F(c-(d-c)*s/(l-s))];if(e.closed){let s=o.flatMap((c,l)=>{let d=o[(l+o.length-1)%o.length],p=n(d)===n(c)?[]:[i(d,c)];if(n(c))p.push(c);return p});return s.length>=3?[s]:[]}let r=[],a=n(o[0])?[o[0]]:[];for(let s=1;s<o.length;s++){let c=o[s-1],l=o[s];if(n(c)!==n(l)){if(a.push(i(c,l)),!n(l)){if(a.length>1)r.push(a);a=[]}}if(n(l))a.push(l)}if(a.length>1)r.push(a);return r}function Tn(e){let{geo:t}=e,n=Fn(t),o=Mn(t,e.appearance_id),i=[];i.push({id:"paper",points:n.outline,closed:!0,fill:ta});let r="#2A2030";i.push({id:"sleeve-face",points:n.sleeve,closed:!0,fill:r});for(let p of[-1,1]){let h=(m)=>n.toFlat([p*m[0],m[1]],p);i.push({id:"doubler-"+p,points:t.doubler.map(h),closed:!0,fill:"#F3E3C4"});for(let[m,u]of o.entries()){if(u.id==="silhouette"){i.push({...u,id:"wing-ground-"+p,points:t.half.map(h),stroke:void 0});continue}for(let[f,y]of El(u,p).entries())i.push({...u,id:`${u.id}-${p}-${m}-${f}`,points:y.map((g)=>n.toFlat(g,p))})}}for(let p of[-1,1]){let h=t.head_y-t.pose.sleeve_mm*0.42,m=p*t.pose.keel_front_mm*0.42;i.push({id:"sleeve-eye-"+p,points:ze(m,h,2.4),closed:!0,fill:"#F7EFD9"}),i.push({id:"sleeve-pupil-"+p,points:ze(m,h,1.1),closed:!0,fill:r})}let a=[{id:"center-valley",points:n.crease.center,dash:qt,stroke:Xe,weight:0.46},{id:"sleeve-mountain",points:n.crease.sleeve,dash:At,stroke:Ce,weight:0.46},...[1,-1].map((p)=>({id:"root-mountain-"+p,points:n.crease.root.map(([h,m])=>[p*h,m]),dash:At,stroke:Ce,weight:0.46})),...[1,-1].map((p)=>({id:"costa-mountain-"+p,points:[t.doubler[0],t.doubler[3]].map((h)=>n.toFlat([p*h[0],h[1]],p)),dash:At,stroke:Ce,weight:0.5}))],s=Hr(t),c=[];for(let p of[1,-1]){let h=(m)=>n.toFlat([p*m[0],m[1]],p);for(let m of[0,1])c.push({id:`elevon-slit-${p}-${m}`,points:[h(s.ends[m]),h(s.hinges[m])],stroke:I,weight:0.52});a.push({id:"elevon-hinge-"+p,points:[h(s.hinges[0]),h(s.hinges[1])],dash:qt,stroke:Xe,weight:0.42})}let l=t.head_y+e.estimate.balance_from_head_mm,d=[];for(let p of[1,-1]){let h=n.toFlat([p*26,l],p);d.push({id:"balance-ring-"+p,points:ze(h[0],h[1],2.3),closed:!0,fill:Bn,stroke:lt,weight:0.55},{id:"balance-dot-"+p,points:ze(h[0],h[1],0.85,12),closed:!0,fill:lt})}for(let p of a)i.push({...p,id:p.id+"-halo",stroke:Bn,weight:1.2,dash:void 0},p);return i.push(...c,...d),i.push({id:"cut",points:n.outline,closed:!0,stroke:I,weight:0.52}),{flat:n,lines:i,creases:a,slits:c,balance:d,balance_y:l}}function In(e,t){let n=Math.max(0,Math.min(1,(t-e.head_y)/(e.tail_y-e.head_y)));return e.pose.keel_front_mm+(e.pose.keel_tail_mm-e.pose.keel_front_mm)*n}function Al(e,[t,n]){let o=e.pose.dihedral_deg*(Math.PI/180);return[t*Math.cos(o),n,In(e,n)+Math.abs(t)*Math.sin(o)]}function Gt(e,t){let n=e*Math.PI/180,o=t*Math.PI/180;return([i,r,a])=>{let s=i*Math.cos(n)-r*Math.sin(n),c=i*Math.sin(n)+r*Math.cos(n);return[F(s),F(c*Math.sin(o)-a*Math.cos(o))]}}function Qr(e,t){let{geo:n}=e,o=Mn(n,e.appearance_id),i=t==="perspective"?Gt(-24,58):t==="side"?Gt(-90,0.0001):t==="rear"?Gt(180,0.0001):Gt(0,90),r=[],a=[],s=20;for(let m=0;m<=20;m++)a.push([0,n.head_y+(n.tail_y-n.head_y)*m/20]);let c=[...a.map(([,m])=>[0,m,0]),...a.reverse().map(([,m])=>[0,m,In(n,m)])],l=[[0,n.head_y,0],[0,n.head_y+n.pose.sleeve_mm,0],[0,n.head_y+n.pose.sleeve_mm,In(n,n.head_y+n.pose.sleeve_mm)-1],[0,n.head_y,n.pose.keel_front_mm-1]],d=[[0,n.head_y-1.2,3],[0,n.head_y+31,3],[0,n.head_y+31,8.5],[0,n.head_y-1.2,8.5]],p=[{id:"keel",points:c.map(i),closed:!0,fill:vl,stroke:I,weight:0.35},{id:"sleeve",points:l.map(i),closed:!0,fill:"#2A2030",stroke:I,weight:0.3},{id:"clip",points:d.map(i),closed:!0,stroke:"#7D8794",weight:0.7}],h=o.map((m)=>({...m,points:m.points.map((u)=>i(Al(n,u)))}));if(t==="top")return h;if(t==="side")return[...h,...p];return[...p,...h]}var Ln=(e,t,n,o,i)=>{let r=e.flatMap((h)=>h.points.map(([m])=>m)),a=e.flatMap((h)=>h.points.map(([,m])=>m)),[s,c,l,d]=[Math.min(...r),Math.max(...r),Math.min(...a),Math.max(...a)],p=Math.min(o/(c-s),i/(d-l));return ct(e,t+(o-p*(c-s))/2-p*s,n+(i-p*(d-l))/2-p*l,p)},zo="Open Flight  /  CERN-OHL-W-2.0  /  © Open Flight · CC BY-NC 4.0  /  K3";function oa(e,t){return[[e-14,12],[e-30,12]].flatMap(([n,o],i)=>{let r=t?e-n:n;return[{id:`register-ring-${i}`,points:ze(r,o,2.1,16),closed:!0,fill:"#FFFFFF",stroke:I,weight:0.3},{id:`register-h-${i}`,points:[[r-3,o],[r+3,o]],stroke:I,weight:0.3},{id:`register-v-${i}`,points:[[r,o-3],[r,o+3]],stroke:I,weight:0.3}]})}var ia=14;function ra(e,t){let[n,o]=Vt[e.paper],i=Ho(e,t),r=Tn(e),a=r.flat.outline.map(([,L])=>L),s=ia,c=ct(r.lines,n/2,s-Math.min(...a)),l=[],d=(L,z,W,A,_e=I,j="text")=>l.push({x:L,y:z,text:W,size:A,color:_e,font:j}),p=Ye(9,6.5);c.push(...p.lines),l.push(...p.labels),d(9+p.width+2,10,"K3",S.min,R,"bold"),c.push(...oa(n,!1)),d(9,18.5,i.names[e.species],S.title,I,"display"),d(9,23.5,`${e.span_mm} ${i.mm} ${i.span}`,S.min);let h=29;for(let L of[i.note,i.cutHint])for(let z of t?t.wrap(L,58):Kt(L,26))d(9,h,z,S.min,L===i.note?R:I),h+=4.2;let m=(L)=>[n/2+L[0],s-Math.min(...a)+L[1]],u=e.geo,f=r.flat,y=(L,z)=>{let[W,A]=m(L);c.push({id:"tag-"+z+W,points:ze(W,A,2.6),closed:!0,fill:I}),d(W-1.05,A+1.1,z,3,"#FFFFFF","bold")},g=rt(u.doubler);for(let L of[1,-1])y(f.toFlat([L*g.cx,g.cy],L),"3");y([0,u.head_y-u.pose.sleeve_mm-4],"4"),y([4.5,(u.head_y+u.tail_y)/2+12],"5"),y([f.crease.root[1][0]+6,f.crease.root[1][1]-4],"6");let _=o-50,w=[{id:"k-cut",points:[],stroke:I,weight:0.52},{id:"k-valley",points:[],stroke:Xe,weight:0.46,dash:qt},{id:"k-mountain",points:[],stroke:Ce,weight:0.46,dash:At}],P=9;for(let[L,z]of w.entries())c.push({...z,points:[[P,_],[P+10,_]]}),d(P+12,_+1,i.legend[L],S.min),P+=18+(t?.width(i.legend[L])??i.legend[L].length*1.75);c.push({id:"k-ring",points:ze(P+4,_,2.3),closed:!0,fill:Bn,stroke:lt,weight:0.55},{id:"k-dot",points:ze(P+4,_,0.85,12),closed:!0,fill:lt}),d(P+9,_+1,i.legend[3],S.min);let x=qe(9,_+9,e.locale,{note:!1});c.push(...x.lines),l.push(...x.labels);let B=n-62,T=Math.floor((B-14)/1.95),D=t?t.wrap(i.print,B-82):Kt(i.print,Math.floor((B-82)/1.95));for(let[L,z]of D.entries())d(76,_+9.5+L*4.2,z,S.min);let k=_+17+(D.length-1)*4.2;for(let L of[i.paperLine,i.predicted(e)])for(let z of t?t.wrap(L,B-14):Kt(L,T))d(9,k,z,S.min,L===i.paperLine?I:R),k+=4.2;let E=e.tip_height_mm,O=B,C=o-62,M=40,v=10;c.push({id:"strip",points:[[O,C],[O+v,C],[O+v,C+M],[O,C+M]],closed:!0,stroke:I,weight:0.52},{id:"strip-mark",points:[[O-1.5,C+M-E],[O+v+1.5,C+M-E]],stroke:lt,weight:0.8}),d(O,C-2.5,i.strip,2.8,lt);let H=i.stripHelp(E);for(let[L,z]of(t?t.wrap(H,n-O-v-10):Kt(H,20)).entries())d(O+v+3,C+M-E+1+L*3.6,z,2.4);return d(9,o-xe-1.5,zo,2.2),{width:n,height:o,lines:c,labels:l}}function aa(e,t){let[n,o]=Vt[e.paper],i=Ho(e,t),r=Pt(e.locale,!0,t?.translate),a=Tn(e),s=Math.min(...a.flat.outline.map(([,u])=>u)),c=(u)=>({...u,points:u.points.map(([f,y])=>[-f,y])}),l=(u)=>u===qt?At:u===At?qt:u,d=(u)=>u===Xe?Ce:u===Ce?Xe:u,p=[{id:"back-outline",points:a.flat.outline.map(([u,f])=>[-u,f]),closed:!0,stroke:R,weight:0.3}];for(let u of a.creases)p.push({...c(u),id:u.id+"-back-halo",weight:1.2,stroke:Bn,dash:void 0}),p.push({...c(u),id:u.id+"-back",dash:l(u.dash),stroke:d(u.stroke)});p.push(...a.slits.map((u)=>({...c(u),id:u.id+"-back"})));let h=[...ct(p,n/2,ia-s),...oa(n,!0)],m=[{x:40,y:10,text:"Open Flight  ·  K3",size:S.min,color:R,font:"display"},{x:t?9:40,y:t?20:17.5,text:i.names[e.species]+"  ·  "+r.title,size:t?S.body:5,color:I},...r.lines.map((u,f)=>({x:9,y:o-30+f*4.2,text:u,size:2.8,color:I})),{x:9,y:o-xe-1.5,text:zo,size:2.2,color:I}];return{width:n,height:o,lines:h,labels:m}}var ea=(e,t,n)=>ze(e,t,n,14);function sa(e,t){let{geo:n}=t,o=Tn(t),i=o.flat,r=[],a=(d,p,h=I,m=0.4,u={})=>r.push({id:`s${e}-${d}`,points:p,stroke:h,weight:m,...u}),s={id:"outline",points:i.outline,closed:!0,stroke:I,weight:0.4,fill:ta};if(e<=1){let d=[s];if(e===0)d.push(...o.slits);else d.push(...o.creases.map((p)=>({...p,weight:0.4})));return Ln(d,0,0,44,26)}if(e===2){let d=[{...s,points:[...n.half,...n.half.slice(1,-1).reverse().map(([p,h])=>[-p,h])].map(([p,h])=>i.toFlat([p,h],p<0?-1:1))}];for(let p of[1,-1]){let h=(m)=>i.toFlat([p*m[0],m[1]],p);d.push({id:"folded-"+p,points:n.doublerFolded.map(h),closed:!0,fill:"#F3E3C4",stroke:Ce,weight:0.35,dash:[0.8,0.6]}),d.push({id:"ghost-"+p,points:n.doubler.map(h),closed:!0,stroke:R,weight:0.25,dash:[0.5,0.5]})}return Ln(d,0,0,44,26)}let c=(d,p)=>{a(d,p,Ce,0.45);let[h,m]=p.at(-1),[u,f]=p.at(-2),y=Math.atan2(m-f,h-u),g=(_)=>[h-1.8*Math.cos(y+_),m-1.8*Math.sin(y+_)];a(d+"-tip",[g(0.5),[h,m],g(-0.5)],Ce,0.45)},l=(d,p,h,m,u,f=16)=>Array.from({length:f+1},(y,g)=>{let _=m+(u-m)*g/f;return[F(d+h*Math.cos(_)),F(p+h*Math.sin(_))]});if(e===3)return a("body",[[16,9],[42,9]],I,0.8),a("head-mark",[[16,7.4],[22,7.4]],"#2A2030",1.2),a("flap-before",[[3,9],[16,9]],R,0.4,{dash:[0.8,0.6]}),a("flap-after",[[16,10.4],[29,10.4]],"#2A2030",1),a("crease",l(16,9.7,0.7,-Math.PI/2,-1.5*Math.PI,6),Ce,0.6),c("turn",l(16,10,9,-Math.PI*0.97,-Math.PI*1.6,14)),ct(r,0,2);if(e===4)return a("wing-l",[[3,8.5],[21.3,6]],I,0.8),a("wing-r",[[22.7,6],[41,8.5]],I,0.8),a("wall-l",[[21.3,6],[21.3,20]],Xe,0.7),a("wall-r",[[22.7,6],[22.7,20]],Xe,0.7),a("sleeve",[[20.2,9],[20.2,21.1],[22,21.9],[23.8,21.1],[23.8,9]],"#2A2030",1),a("eye-l",ea(18.8,13,0.9),"#2A2030",0.6,{closed:!0,fill:"#F7EFD9"}),a("eye-r",ea(25.2,13,0.9),"#2A2030",0.6,{closed:!0,fill:"#F7EFD9"}),r;if(e===5)return Ln(Qr(t,"perspective"),0,0,44,26);if(e===6){let d=Qr(t,"side"),p=n.head_y+t.estimate.balance_from_head_mm,h={id:"finger",points:[[p-3,40],[p-3,2],[p,-1],[p+3,2],[p+3,40]].map(([f,y])=>[f,y-30+25]),stroke:lt,weight:0.5},u=Gt(-90,0.0001)([0,p,0])[0];return h.points=[[u-3,28],[u-3,6],[u,3],[u+3,6],[u+3,28]],Ln([...d,h],0,0,44,26)}return a("wing",[[4,14],[28,14]],I,0.7),a("tab",[[28,14],[34,11.5]],Xe,0.8),a("path",[[2,4],[14,5.5],[26,7.5],[40,9]],R,0.3,{dash:[0.8,0.8]}),ct(r,2,2)}function la(e,t){let[n,o]=Vt[e.paper],i=Ho(e,t),r=[],a=[],s=(p,h,m,u,f=I,y="text")=>a.push({x:p,y:h,text:m,size:u,color:f,font:y});s(9,10,"Open Flight  ·  K3",S.min,R,"display"),s(9,18,i.guide+"  ·  "+i.names[e.species],S.title,I,"display");let c=4,l=(n-18)/c,d=Math.floor((l-4)/1.83);for(let[p,h]of i.steps.entries()){let m=9+p%c*l,u=26+Math.floor(p/c)*((o-40)/2);r.push(...ct(sa(p,e),m+2,u));let f=`${p+1}. ${h.title}`,y=t?t.wrap(f,l-5):[f],g=u+32;for(let w of y)s(m,g,w,S.body,I,"bold"),g+=5;let _=(w)=>t?t.wrap(w,l-5):Kt(w,d);for(let w of _(h.action))s(m,g,w,S.min),g+=4.1;g+=0.8;for(let w of _(h.check))s(m,g,w,S.min,R),g+=4.1}return s(9,o-xe-1.5,zo,2.2),{width:n,height:o,lines:r,labels:a}}function ca(e,t){let n=t?.font;if(yt(e,n?{text:n,bold:n,display:n}:wt()),!t)return;return e.setFontSize(S.min*72/25.4),{...t,wrap:(o,i)=>Fr(e,o,i,t.locale),width:(o)=>e.getTextWidth(o)}}function Sl(e,t,n,o){let[i,r]=Vt[t.paper],a=new je({unit:"mm",format:[i,r],orientation:"landscape",compress:!0,putOnlyUsedFonts:!0,precision:5}),s=e(ca(a,o));if(a.setCreationDate("D:20000101000000+00'00'"),a.setFileId(Q(JSON.stringify(s)).slice(0,32)),o)kr(a,o.locale);else a.setLanguage(t.locale);a.setProperties({title:n,author:"Open Flight contributors",subject:"Original design: CERN-OHL-W-2.0. Artwork and text: © Open Flight, CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/): free for non-commercial use with credit to Open Flight, openflight.design. "+(o?.font?`${gn(o.locale)} · SIL Open Font License 1.1.`:bt)}),a.viewerPreferences({PrintScaling:"None"});for(let[c,l]of s.entries()){if(c)a.addPage([i,r],"landscape");a.setLineJoin("round");for(let d of l.lines){if(!d.points.length)continue;if(d.stroke)a.setDrawColor(d.stroke);if(d.fill)a.setFillColor(d.fill);if(a.setLineWidth(d.stroke?et(d.weight):0),a.setLineDashPattern(d.dash??[],0),a.path(d.points.map((p,h)=>({op:h?"l":"m",c:p}))),d.closed)a.close();if(d.fill&&d.stroke)a.fillStroke();else if(d.fill)a.fill();else a.stroke()}for(let d of l.labels)_t(a,d.font),a.setFontSize(tt(d.size)*72/25.4),a.setTextColor(d.color??I),a.text(d.text,d.x,d.y)}return te.from(a.output("arraybuffer"))}function da(e,t){let n=t?t.translate(Yt.en.names[e.species])+" · K3":"K3 dart butterfly";return Sl((o)=>[ra(e,o),aa(e,o),la(e,o)],e,"Open Flight - "+n,t)}var pa=(e)=>`<path d="M${e.points.map((t)=>t.join(" ")).join(" L")}${e.closed?" Z":""}" fill="${e.fill??"none"}" stroke="${e.stroke??"none"}" stroke-width="${e.weight??0}"${e.dash?` stroke-dasharray="${e.dash.join(" ")}"`:""}/>`;function ma(e,t){let n=t??((o)=>o);return Yt[e.locale].steps.map((o,i)=>({title:n(o.title),action:n(o.action),check:n(o.check),diagram:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 26" aria-hidden="true">'+sa(i,e).map(pa).join("")+"</svg>"}))}function ha(e){let t=Mn(e.geo,e.appearance_id),n=e.geo.top.map(([l])=>l),o=e.geo.top.map(([,l])=>l),i=t.flatMap((l)=>l.points),r=Math.min(...n,...i.map(([l])=>l))-3,a=Math.min(...o,...i.map(([,l])=>l))-3,s=Math.max(...n,...i.map(([l])=>l))+3-r,c=Math.max(...o,...i.map(([,l])=>l))+3-a;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${F(r)} ${F(a)} ${F(s)} ${F(c)}" role="img">${t.map(pa).join("")}</svg>`}function ua(e){let t=Fn(e.geo).outline,n=t.map(([r])=>r),o=t.map(([,r])=>r),i=Math.max(...n.map(Math.abs));return{width:F(2*i+6),height:F(Math.max(...o)-Math.min(...o)+6),top:Math.min(...o)}}function Ll(e){let t=ua(e);return ce({width:t.width,height:t.height,lines:ct(Tn(e).lines,t.width/2,3-t.top),labels:[]}).toString("utf8").replace(` width="${t.width}mm" height="${t.height}mm"`,"")}function fa(e,t=0,n){let o=n&&ca(new je({unit:"mm"}),n),i=ce([ra,aa,la][t](e,o)).toString("utf8");return n?i.replace("<svg ",`<svg xml:lang="${n.locale}" `):i}function Bl(e){let{geo:t}=e,n=Fn(t),o=t.pose.dihedral_deg*Math.PI/180,i=(t.head_y+t.tail_y)/2,r=[];for(let c of[-1,1]){r.push({side:c,part:"wing",flat:t.half.map((h)=>n.toFlat(h,c)),points:t.half.map(([h,m])=>[F(c*h*Math.cos(o)),F(h*Math.sin(o)),F(m-i)])});let[l,d]=n.crease.root,p=[[0,t.head_y],[c*l[0],l[1]],[c*d[0],d[1]],[0,d[1]]];r.push({side:c,part:"wall",flat:p,points:[[0.12*c,-t.pose.keel_front_mm,F(t.head_y-i)],[0.12*c,0,F(t.head_y-i)],[0.12*c,0,F(t.tail_y-i)],[0.12*c,-t.pose.keel_tail_mm,F(t.tail_y-i)]]})}let a=t.head_y-i-1.2;return{faces:r,clips:[((c)=>[[a+31,0.5],[a+2,0.5],[a,2.5],[a+0.3,5],[a+2,7],[a+29,7],[a+31,5],[a+29,3],[a+4,3]].map(([l,d])=>[0.55+c,F(d-t.pose.keel_front_mm-0.3),F(l)]))(0)],center:i}}function Il(e){let t=he.find((l)=>l.species===e.species),n={...t.parameters,span_mm:e.span_mm},o=e.span_mm===t.parameters.span_mm&&e.appearance_id===t.appearance_id,i=o?t.model:"comparison-"+e.species+"-"+e.span_mm+"-"+e.appearance_id,r=o?t.baseline_revision:"pair1",a=on(t,i,r,n,e.appearance_id),s={design_id:i,revision_id:r,source_sha256:Q(nn(a))},c=an(t,{ref:s,parameters:n,appearance_id:e.appearance_id},e.paper,e.locale);if(!o){let l=c.labels.find((d)=>d.text.includes("/v1/designs/"));if(l)l.text="Open Flight · W1 / "+t.species+" / "+e.span_mm+" mm / "+e.appearance_id}return xt(c)}var Pp=()=>no(null,["pdf"]),Cn=new Map(Ki.map((e)=>{let t=ko(e.model,e.baseline_revision,e.name,e.parameters,e.appearance_id,null,"original","2026-11-23T00:00:00Z",e.species);return[e.model,t]})),Dn=new Map,Wo=new Map,Tl="open-flight-designs-v1:"+new URL(".",import.meta.url).pathname,Ko=new Promise((e,t)=>{let n=indexedDB.open(Tl,1);n.onupgradeneeded=()=>{n.result.createObjectStore("records"),n.result.createObjectStore("heads"),n.result.createObjectStore("receipts")},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Jt=(e)=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),De=(e)=>Response.json(e);async function ba(e,t,n){if(Cn.has(e)&&Cn.get(e).dto.ref.revision_id===t)return Cn.get(e);let o=n??(await Ko).transaction(["records","heads"]),[i,r]=await Promise.all([Jt(o.objectStore("records").get([e,t])),Jt(o.objectStore("heads").get(e))]);if(!i||!r)throw Error("This design is unavailable on this device.");return{source:i.source,dto:{...i.dto,head_revision_id:r.ref.revision_id}}}async function $n(e,t){let n=await ba(e.design_id,e.revision_id,t);if(n.dto.ref.source_sha256!==e.source_sha256||n.dto.provenance.generator_revision!==sn(n.dto.species_id)||n.source!==cn(e.design_id,e.revision_id,n.dto))throw Error("The saved source differs from this revision.");return n}async function Cl(e,t,n){let i=(await Ko).transaction(["records","heads","receipts"],"readwrite"),r=new Promise((l,d)=>{i.oncomplete=l,i.onerror=i.onabort=()=>d(i.error??Error("Save interrupted"))}),a=i.objectStore("receipts"),s=n.headers["Idempotency-Key"],c=JSON.stringify([e,n.headers["If-Match"],t]);try{let l=await Jt(a.get(s));if(l){if(l.fingerprint!==c)throw Error("This save key belongs to a different edit.");return await r,l.dto}let d,p,h;if(e){let f=await Jt(i.objectStore("heads").get(e));if(!f||n.headers["If-Match"]!=='"'+f.ref.revision_id+'"'){let y=Error("Reload the current revision before saving.");throw y.code="revision_conflict",y}d=(await $n(f.ref,i)).dto,p="r"+(Number(f.ref.revision_id.slice(1))+1),h=d.name}else{if(d=(await $n(t.source,i)).dto,h=String(t.name??"").trim(),!h||h.length>120)throw Error("Choose a name of up to 120 characters.");e="d-"+crypto.randomUUID(),p="r1"}let m=xo(d,t.parameters,t.appearance_id),u=ko(e,p,h,m.parameters,m.appearance_id,d.ref,p==="r1"?"fork":"revision",new Date().toISOString(),d.species_id);return i.objectStore("records").add(u,[e,p]),i.objectStore("heads").put(u.dto,e),a.add({fingerprint:c,dto:u.dto},s),await r,u.dto}catch(l){try{i.abort()}catch{}throw await r.catch(()=>{}),l}}function ga(e,t,n){let o=e+"-"+crypto.randomUUID();return Dn.set(o,new Blob([n],{type:t})),{artifact_id:o}}async function Mp(e,t={}){try{t.signal?.throwIfAborted();let n=new URL(e,location.origin),[,,o,i,r,a]=n.pathname.split("/"),s=t.body?JSON.parse(t.body):{};switch(o){case"capabilities":return De({enabled_operations:["previewDraft","previewDesign","forkDesign","reviseDesign","startExport","listDesigns","listActivities","getDesignRevision","getFieldGuide"]});case"field-guide":return De({species:nt});case"designs":{if(t.method==="POST")return De(await Cl(i,s,t));if(i)return De((await ba(i,a)).dto);let c=await Jt((await Ko).transaction("heads").objectStore("heads").getAll());return De({items:[...Cn.values()].map((l)=>l.dto).concat(c),next_cursor:null})}case"activities":{if(i)return De(Qi(i,a));let c=n.searchParams.get("species_id");return De({items:pn(c==="legacy"?void 0:c,n.searchParams.get("locale")),next_cursor:null})}case"previews":{let c=(await $n(s.design)).dto,l={...c,...xo(c,s.parameters,s.appearance_id)},d=Gi(l),p=i==="draft"?d.toString("utf8"):ga("preview","image/svg+xml",d);return De({svg:p,geometry:dn(l),is_flight_simulation:!1})}case"exports":{let c=await $n(s.design);await no(nt.find((p)=>p.id===c.dto.species_id),s.formats);let l=[];tr(c,s,(p,h,m)=>l.push(ga(p,h,m).artifact_id));let d={job_id:"job-"+crypto.randomUUID(),status:"succeeded",artifact_ids:l};return Wo.set(d.job_id,d),De(d)}case"jobs":if(Wo.has(i))return De(Wo.get(i));break;case"artifacts":if(Dn.has(i)){let c=Dn.get(i);return Dn.delete(i),new Response(c,{headers:{"Content-Type":c.type}})}break}return Response.json({message:"Unknown workshop resource."},{status:404})}catch(n){if(n.name==="AbortError")throw n;return Response.json({code:n.code,message:n.message},{status:400})}}export{Il as classicComparisonPdf,nl as foldedFinishedPreview,el as foldedGuideSvg,tl as foldedLessonSvg,yr as foldedPdf,wr as foldedPreview,_r as foldedSource,Lo as foldedSpanSpec,Vs as foldedSpecies,br as foldedSvg,dr as isFoldedSpan,Fl as k2FinishedSvg,Wt as k2Flat,Ml as k2PageSvg,xl as k2Pdf,Yr as k2Predict,Pl as k2Preview,Kr as k2SpanRange,ma as k3BuildSteps,Oo as k3DefaultSpan,Bl as k3Faces,ha as k3FinishedSvg,fa as k3PageSvg,da as k3Pdf,Ll as k3Preview,ua as k3PreviewBox,kn as k3SpanRange,mr as makeFoldedButterfly,qr as makeK2,na as makeK3,Pp as prepareFoldedPdf,Mp as publicRequest};
