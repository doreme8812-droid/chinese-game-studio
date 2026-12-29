import{t as me,c as cs,m as ua,n as ha,s as ds,a as Y,b as Z,i as fe,d as Se,r as x,e as Qt,f as it,g as ot,h as ma,j as r,p as $,k as ne,l as He,P as fa,o as Et,q as tn,H as us,C as mt,S as Bn,T as Lt,u as Hn,B as bt,X as pa,v as ft,W as ga,w as Re,x as Me,y as sn,z as xa,A as ba}from"./index-9R0fXJ1n.js";const wa=()=>{};var nn={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wn=function(s){const e=[];let t=0;for(let n=0;n<s.length;n++){let a=s.charCodeAt(n);a<128?e[t++]=a:a<2048?(e[t++]=a>>6|192,e[t++]=a&63|128):(a&64512)===55296&&n+1<s.length&&(s.charCodeAt(n+1)&64512)===56320?(a=65536+((a&1023)<<10)+(s.charCodeAt(++n)&1023),e[t++]=a>>18|240,e[t++]=a>>12&63|128,e[t++]=a>>6&63|128,e[t++]=a&63|128):(e[t++]=a>>12|224,e[t++]=a>>6&63|128,e[t++]=a&63|128)}return e},ya=function(s){const e=[];let t=0,n=0;for(;t<s.length;){const a=s[t++];if(a<128)e[n++]=String.fromCharCode(a);else if(a>191&&a<224){const i=s[t++];e[n++]=String.fromCharCode((a&31)<<6|i&63)}else if(a>239&&a<365){const i=s[t++],o=s[t++],l=s[t++],c=((a&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{const i=s[t++],o=s[t++];e[n++]=String.fromCharCode((a&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Vn={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(s,e){if(!Array.isArray(s))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let a=0;a<s.length;a+=3){const i=s[a],o=a+1<s.length,l=o?s[a+1]:0,c=a+2<s.length,u=c?s[a+2]:0,d=i>>2,h=(i&3)<<4|l>>4;let m=(l&15)<<2|u>>6,w=u&63;c||(w=64,o||(m=64)),n.push(t[d],t[h],t[m],t[w])}return n.join("")},encodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(s):this.encodeByteArray(Wn(s),e)},decodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(s):ya(this.decodeStringToByteArray(s,e))},decodeStringToByteArray(s,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let a=0;a<s.length;){const i=t[s.charAt(a++)],l=a<s.length?t[s.charAt(a)]:0;++a;const u=a<s.length?t[s.charAt(a)]:64;++a;const h=a<s.length?t[s.charAt(a)]:64;if(++a,i==null||l==null||u==null||h==null)throw new va;const m=i<<2|l>>4;if(n.push(m),u!==64){const w=l<<4&240|u>>2;if(n.push(w),h!==64){const j=u<<6&192|h;n.push(j)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let s=0;s<this.ENCODED_VALS.length;s++)this.byteToCharMap_[s]=this.ENCODED_VALS.charAt(s),this.charToByteMap_[this.byteToCharMap_[s]]=s,this.byteToCharMapWebSafe_[s]=this.ENCODED_VALS_WEBSAFE.charAt(s),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[s]]=s,s>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(s)]=s,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(s)]=s)}}};class va extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Na=function(s){const e=Wn(s);return Vn.encodeByteArray(e,!0)},zn=function(s){return Na(s).replace(/\./g,"")},Gn=function(s){try{return Vn.decodeString(s,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _a(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ka=()=>_a().__FIREBASE_DEFAULTS__,ja=()=>{if(typeof process>"u"||typeof nn>"u")return;const s=nn.__FIREBASE_DEFAULTS__;if(s)return JSON.parse(s)},Sa=()=>{if(typeof document>"u")return;let s;try{s=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=s&&Gn(s[1]);return e&&JSON.parse(e)},Ns=()=>{try{return wa()||ka()||ja()||Sa()}catch(s){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${s}`);return}},Ia=s=>{var e,t;return(t=(e=Ns())==null?void 0:e.emulatorHosts)==null?void 0:t[s]},Kn=()=>{var s;return(s=Ns())==null?void 0:s.config},qn=s=>{var e;return(e=Ns())==null?void 0:e[`_${s}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ta{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ca(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(oe())}function Ea(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Pa(){const s=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof s=="object"&&s.id!==void 0}function Aa(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ma(){const s=oe();return s.indexOf("MSIE ")>=0||s.indexOf("Trident/")>=0}function Da(){try{return typeof indexedDB=="object"}catch{return!1}}function Ra(){return new Promise((s,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",a=self.indexedDB.open(n);a.onsuccess=()=>{a.result.close(),t||self.indexedDB.deleteDatabase(n),s(!0)},a.onupgradeneeded=()=>{t=!1},a.onerror=()=>{var i;e(((i=a.error)==null?void 0:i.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oa="FirebaseError";class Oe extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Oa,Object.setPrototypeOf(this,Oe.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,wt.prototype.create)}}class wt{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},a=`${this.service}/${e}`,i=this.errors[e],o=i?La(i,n):"Error",l=`${this.serviceName}: ${o} (${a}).`;return new Oe(a,l,n)}}function La(s,e){try{let t=0,n="";for(;t<s.length;){const a=s.indexOf("{$",t);if(a===-1){n+=s.substring(t);break}const i=s.indexOf("}",a+2);if(i===-1){n+=s.substring(t);break}const o=s.substring(a+2,i),l=e[o];n+=s.substring(t,a)+(l!=null?String(l):`<${o}?>`),t=i+1}return n}catch{return s}}function $a(s){for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e))return!1;return!0}function Qe(s,e){if(s===e)return!0;const t=Object.keys(s),n=Object.keys(e);for(const a of t){if(!n.includes(a))return!1;const i=s[a],o=e[a];if(rn(i)&&rn(o)){if(!Qe(i,o))return!1}else if(i!==o)return!1}for(const a of n)if(!t.includes(a))return!1;return!0}function rn(s){return s!==null&&typeof s=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yt(s){const e=[];for(const[t,n]of Object.entries(s))Array.isArray(n)?n.forEach(a=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(a))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Ua(s,e){const t=new Fa(s,e);return t.subscribe.bind(t)}class Fa{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let a;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");Ba(e,["next","error","complete"])?a=e:a={next:e,error:t,complete:n},a.next===void 0&&(a.next=Zt),a.error===void 0&&(a.error=Zt),a.complete===void 0&&(a.complete=Zt);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?a.error(this.finalError):a.complete()}catch{}}),this.observers.push(a),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Ba(s,e){if(typeof s!="object"||s===null)return!1;for(const t of e)if(t in s&&typeof s[t]=="function")return!0;return!1}function Zt(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(s){return s&&s._delegate?s._delegate:s}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _s(s){try{return(s.startsWith("http://")||s.startsWith("https://")?new URL(s).hostname:s).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ha(s){return(await fetch(s,{credentials:"include"})).ok}class Ze{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ue="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wa{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new Ta;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const a=this.getOrInitializeService({instanceIdentifier:t});a&&n.resolve(a)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),n=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(a){if(n)return null;throw a}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(za(e))try{this.getOrInitializeService({instanceIdentifier:Ue})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:a});n.resolve(i)}catch{}}}}clearInstance(e=Ue){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ue){return this.instances.has(e)}getOptions(e=Ue){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const a=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);n===l&&o.resolve(a)}return a}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),a=this.onInitCallbacks.get(n)??new Set;a.add(e),this.onInitCallbacks.set(n,a);const i=this.instances.get(n);return i&&e(i,n),()=>{a.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const a of n)try{a(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Va(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Ue){return this.component?this.component.multipleInstances?e:Ue:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Va(s){return s===Ue?void 0:s}function za(s){return s.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ga{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Wa(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G;(function(s){s[s.DEBUG=0]="DEBUG",s[s.VERBOSE=1]="VERBOSE",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.SILENT=5]="SILENT"})(G||(G={}));const Ka={debug:G.DEBUG,verbose:G.VERBOSE,info:G.INFO,warn:G.WARN,error:G.ERROR,silent:G.SILENT},qa=G.INFO,Ja={[G.DEBUG]:"log",[G.VERBOSE]:"log",[G.INFO]:"info",[G.WARN]:"warn",[G.ERROR]:"error"},Ya=(s,e,...t)=>{if(e<s.logLevel)return;const n=new Date().toISOString(),a=Ja[e];if(a)console[a](`[${n}]  ${s.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Jn{constructor(e){this.name=e,this._logLevel=qa,this._logHandler=Ya,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in G))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Ka[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,G.DEBUG,...e),this._logHandler(this,G.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,G.VERBOSE,...e),this._logHandler(this,G.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,G.INFO,...e),this._logHandler(this,G.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,G.WARN,...e),this._logHandler(this,G.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,G.ERROR,...e),this._logHandler(this,G.ERROR,...e)}}const Xa=(s,e)=>e.some(t=>s instanceof t);let an,on;function Qa(){return an||(an=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Za(){return on||(on=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Yn=new WeakMap,hs=new WeakMap,Xn=new WeakMap,es=new WeakMap,ks=new WeakMap;function ei(s){const e=new Promise((t,n)=>{const a=()=>{s.removeEventListener("success",i),s.removeEventListener("error",o)},i=()=>{t(De(s.result)),a()},o=()=>{n(s.error),a()};s.addEventListener("success",i),s.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Yn.set(t,s)}).catch(()=>{}),ks.set(e,s),e}function ti(s){if(hs.has(s))return;const e=new Promise((t,n)=>{const a=()=>{s.removeEventListener("complete",i),s.removeEventListener("error",o),s.removeEventListener("abort",o)},i=()=>{t(),a()},o=()=>{n(s.error||new DOMException("AbortError","AbortError")),a()};s.addEventListener("complete",i),s.addEventListener("error",o),s.addEventListener("abort",o)});hs.set(s,e)}let ms={get(s,e,t){if(s instanceof IDBTransaction){if(e==="done")return hs.get(s);if(e==="objectStoreNames")return s.objectStoreNames||Xn.get(s);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return De(s[e])},set(s,e,t){return s[e]=t,!0},has(s,e){return s instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in s}};function si(s){ms=s(ms)}function ni(s){return s===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=s.call(ts(this),e,...t);return Xn.set(n,e.sort?e.sort():[e]),De(n)}:Za().includes(s)?function(...e){return s.apply(ts(this),e),De(Yn.get(this))}:function(...e){return De(s.apply(ts(this),e))}}function ri(s){return typeof s=="function"?ni(s):(s instanceof IDBTransaction&&ti(s),Xa(s,Qa())?new Proxy(s,ms):s)}function De(s){if(s instanceof IDBRequest)return ei(s);if(es.has(s))return es.get(s);const e=ri(s);return e!==s&&(es.set(s,e),ks.set(e,s)),e}const ts=s=>ks.get(s);function ai(s,e,{blocked:t,upgrade:n,blocking:a,terminated:i}={}){const o=indexedDB.open(s,e),l=De(o);return n&&o.addEventListener("upgradeneeded",c=>{n(De(o.result),c.oldVersion,c.newVersion,De(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{i&&c.addEventListener("close",()=>i()),a&&c.addEventListener("versionchange",u=>a(u.oldVersion,u.newVersion,u))}).catch(()=>{}),l}const ii=["get","getKey","getAll","getAllKeys","count"],oi=["put","add","delete","clear"],ss=new Map;function ln(s,e){if(!(s instanceof IDBDatabase&&!(e in s)&&typeof e=="string"))return;if(ss.get(e))return ss.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,a=oi.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(a||ii.includes(t)))return;const i=async function(o,...l){const c=this.transaction(o,a?"readwrite":"readonly");let u=c.store;return n&&(u=u.index(l.shift())),(await Promise.all([u[t](...l),a&&c.done]))[0]};return ss.set(e,i),i}si(s=>({...s,get:(e,t,n)=>ln(e,t)||s.get(e,t,n),has:(e,t)=>!!ln(e,t)||s.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class li{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(ci(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function ci(s){const e=s.getComponent();return(e==null?void 0:e.type)==="VERSION"}const fs="@firebase/app",cn="0.16.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ie=new Jn("@firebase/app"),di="@firebase/app-compat",ui="@firebase/analytics-compat",hi="@firebase/analytics",mi="@firebase/app-check-compat",fi="@firebase/app-check",pi="@firebase/auth",gi="@firebase/auth-compat",xi="@firebase/database",bi="@firebase/data-connect",wi="@firebase/database-compat",yi="@firebase/functions",vi="@firebase/functions-compat",Ni="@firebase/installations",_i="@firebase/installations-compat",ki="@firebase/messaging",ji="@firebase/messaging-compat",Si="@firebase/performance",Ii="@firebase/performance-compat",Ti="@firebase/remote-config",Ci="@firebase/remote-config-compat",Ei="@firebase/storage",Pi="@firebase/storage-compat",Ai="@firebase/firestore",Mi="@firebase/ai",Di="@firebase/firestore-compat",Ri="firebase",Oi="12.18.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ps="[DEFAULT]",Li={[fs]:"fire-core",[di]:"fire-core-compat",[hi]:"fire-analytics",[ui]:"fire-analytics-compat",[fi]:"fire-app-check",[mi]:"fire-app-check-compat",[pi]:"fire-auth",[gi]:"fire-auth-compat",[xi]:"fire-rtdb",[bi]:"fire-data-connect",[wi]:"fire-rtdb-compat",[yi]:"fire-fn",[vi]:"fire-fn-compat",[Ni]:"fire-iid",[_i]:"fire-iid-compat",[ki]:"fire-fcm",[ji]:"fire-fcm-compat",[Si]:"fire-perf",[Ii]:"fire-perf-compat",[Ti]:"fire-rc",[Ci]:"fire-rc-compat",[Ei]:"fire-gcs",[Pi]:"fire-gcs-compat",[Ai]:"fire-fst",[Di]:"fire-fst-compat",[Mi]:"fire-vertex","fire-js":"fire-js",[Ri]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $t=new Map,$i=new Map,gs=new Map;function dn(s,e){try{s.container.addComponent(e)}catch(t){Ie.debug(`Component ${e.name} failed to register with FirebaseApp ${s.name}`,t)}}function pt(s){const e=s.name;if(gs.has(e))return Ie.debug(`There were multiple attempts to register component ${e}.`),!1;gs.set(e,s);for(const t of $t.values())dn(t,s);for(const t of $i.values())dn(t,s);return!0}function Qn(s,e){const t=s.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),s.container.getProvider(e)}function xe(s){return s==null?!1:s.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ui={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ne=new wt("app","Firebase",Ui);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fi{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Ze("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ne.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vt=Oi;function Zn(s,e={}){let t=s;typeof e!="object"&&(e={name:e});const n={name:ps,automaticDataCollectionEnabled:!0,...e},a=n.name;if(typeof a!="string"||!a)throw Ne.create("bad-app-name",{appName:String(a)});if(t||(t=Kn()),!t)throw Ne.create("no-options");const i=$t.get(a);if(i)if(Qe(t,i.options)){if(Qe(n,i.config))return i;throw Ne.create("duplicate-app",{appName:a,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Ne.create("duplicate-app",{appName:a,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});const o=new Ga(a);for(const c of gs.values())o.addComponent(c);const l=new Fi(t,n,o);return $t.set(a,l),l}function Bi(s=ps){const e=$t.get(s);if(!e&&s===ps&&Kn())return Zn();if(!e)throw Ne.create("no-app",{appName:s});return e}function Ke(s,e,t){let n=Li[s]??s;t&&(n+=`-${t}`);const a=n.match(/\s|\//),i=e.match(/\s|\//);if(a||i){const o=[`Unable to register library "${n}" with version "${e}":`];a&&o.push(`library name "${n}" contains illegal characters (whitespace or "/")`),a&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ie.warn(o.join(" "));return}pt(new Ze(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hi="firebase-heartbeat-database",Wi=1,gt="firebase-heartbeat-store";let ns=null;function er(){return ns||(ns=ai(Hi,Wi,{upgrade:(s,e)=>{switch(e){case 0:try{s.createObjectStore(gt)}catch(t){console.warn(t)}}}}).catch(s=>{throw Ne.create("idb-open",{originalErrorMessage:s.message})})),ns}async function Vi(s){try{const t=(await er()).transaction(gt),n=await t.objectStore(gt).get(tr(s));return await t.done,n}catch(e){if(e instanceof Oe)Ie.warn(e.message);else{const t=Ne.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Ie.warn(t.message)}}}async function un(s,e){try{const n=(await er()).transaction(gt,"readwrite");await n.objectStore(gt).put(e,tr(s)),await n.done}catch(t){if(t instanceof Oe)Ie.warn(t.message);else{const n=Ne.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Ie.warn(n.message)}}}function tr(s){return`${s.name}!${s.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zi=1024,Gi=30;class Ki{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Ji(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{const a=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=hn();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:a}),this._heartbeatsCache.heartbeats.length>Gi){const o=Yi(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){Ie.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=hn(),{heartbeatsToSend:n,unsentEntries:a}=qi(this._heartbeatsCache.heartbeats),i=zn(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,a.length>0?(this._heartbeatsCache.heartbeats=a,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return Ie.warn(t),""}}}function hn(){return new Date().toISOString().substring(0,10)}function qi(s,e=zi){const t=[];let n=s.slice();for(const a of s){const i=t.find(o=>o.agent===a.agent);if(i){if(i.dates.push(a.date),mn(t)>e){i.dates.pop();break}}else if(t.push({agent:a.agent,dates:[a.date]}),mn(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class Ji{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Da()?Ra().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Vi(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return un(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return un(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function mn(s){return zn(JSON.stringify({version:2,heartbeats:s})).length}function Yi(s){if(s.length===0)return-1;let e=0,t=s[0].date;for(let n=1;n<s.length;n++)s[n].date<t&&(t=s[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xi(s){pt(new Ze("platform-logger",e=>new li(e),"PRIVATE")),pt(new Ze("heartbeat",e=>new Ki(e),"PRIVATE")),Ke(fs,cn,s),Ke(fs,cn,"esm2020"),Ke("fire-js","")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xi("");var Qi="firebase",Zi="12.18.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ke(Qi,Zi,"app");function sr(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const eo=sr,nr=new wt("auth","Firebase",sr());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ut=new Jn("@firebase/auth");function rr(s,...e){Ut.logLevel<=G.WARN&&Ut.warn(`Auth (${vt}): ${s}`,...e)}function Pt(s,...e){Ut.logLevel<=G.ERROR&&Ut.error(`Auth (${vt}): ${s}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function we(s,...e){throw Ss(s,...e)}function pe(s,...e){return Ss(s,...e)}function js(s,e,t){const n={...eo(),[e]:t};return new wt("auth","Firebase",n).create(e,{appName:s.name})}function We(s){return js(s,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function to(s,e,t){const n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&we(s,"argument-error"),js(s,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ss(s,...e){if(typeof s!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=s.name),s._errorFactory.create(t,...n)}return nr.create(s,...e)}function I(s,e,...t){if(!s)throw Ss(e,...t)}function _e(s){const e="INTERNAL ASSERTION FAILED: "+s;throw Pt(e),new Error(e)}function Te(s,e){s||_e(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xs(){var s;return typeof self<"u"&&((s=self.location)==null?void 0:s.href)||""}function so(){return fn()==="http:"||fn()==="https:"}function fn(){var s;return typeof self<"u"&&((s=self.location)==null?void 0:s.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function no(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(so()||Pa()||"connection"in navigator)?navigator.onLine:!0}function ro(){if(typeof navigator>"u")return null;const s=navigator;return s.languages&&s.languages[0]||s.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{constructor(e,t){this.shortDelay=e,this.longDelay=t,Te(t>e,"Short delay should be less than long delay!"),this.isMobile=Ca()||Aa()}get(){return no()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is(s,e){Te(s.emulator,"Emulator should always be set here");const{url:t}=s.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;_e("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;_e("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;_e("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ao={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const io=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],oo=new Nt(3e4,6e4);function Ts(s,e){return s.tenantId&&!e.tenantId?{...e,tenantId:s.tenantId}:e}async function st(s,e,t,n,a={}){return ir(s,a,async()=>{let i={},o={};n&&(e==="GET"?o=n:i={body:JSON.stringify(n)});const l=yt({...o,key:s.config.apiKey}).slice(1),c=await s._getAdditionalHeaders();c["Content-Type"]="application/json",s.languageCode&&(c["X-Firebase-Locale"]=s.languageCode);const u={method:e,headers:c,...i};return Ea()||(u.referrerPolicy="strict-origin-when-cross-origin"),s.emulatorConfig&&_s(s.emulatorConfig.host)&&(u.credentials="include"),ar.fetch()(await or(s,s.config.apiHost,t,l),u)})}async function ir(s,e,t){s._canInitEmulator=!1;const n={...ao,...e};try{const a=new co(s),i=await Promise.race([t(),a.promise]);a.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw It(s,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[c,u]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw It(s,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw It(s,"email-already-in-use",o);if(c==="USER_DISABLED")throw It(s,"user-disabled",o);const d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw js(s,d,u);we(s,d)}}catch(a){if(a instanceof Oe)throw a;we(s,"network-request-failed",{message:String(a)})}}async function lo(s,e,t,n,a={}){const i=await st(s,e,t,n,a);return"mfaPendingCredential"in i&&we(s,"multi-factor-auth-required",{_serverResponse:i}),i}async function or(s,e,t,n){const a=`${e}${t}?${n}`,i=s,o=i.config.emulator?Is(s.config,a):`${s.config.apiScheme}://${a}`;return io.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}class co{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(pe(this.auth,"network-request-failed")),oo.get())})}}function It(s,e,t){const n={appName:s.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const a=pe(s,e,n);return a.customData._tokenResponse=t,a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uo(s,e){return st(s,"POST","/v1/accounts:delete",e)}async function Ft(s,e){return st(s,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ut(s){if(s)try{const e=new Date(Number(s));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ho(s,e=!1){const t=ze(s),n=await t.getIdToken(e),a=Cs(n);I(a&&a.exp&&a.auth_time&&a.iat,t.auth,"internal-error");const i=typeof a.firebase=="object"?a.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:a,token:n,authTime:ut(rs(a.auth_time)),issuedAtTime:ut(rs(a.iat)),expirationTime:ut(rs(a.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function rs(s){return Number(s)*1e3}function Cs(s){const[e,t,n]=s.split(".");if(e===void 0||t===void 0||n===void 0)return Pt("JWT malformed, contained fewer than 3 sections"),null;try{const a=Gn(t);return a?JSON.parse(a):(Pt("Failed to decode base64 JWT payload"),null)}catch(a){return Pt("Caught error parsing JWT payload as JSON",a==null?void 0:a.toString()),null}}function pn(s){const e=Cs(s);return I(e,"internal-error"),I(typeof e.exp<"u","internal-error"),I(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xt(s,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof Oe&&mo(n)&&s.auth.currentUser===s&&await s.auth.signOut(),n}}function mo({code:s}){return s==="auth/user-disabled"||s==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fo{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ut(this.lastLoginAt),this.creationTime=ut(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Bt(s){var h;const e=s.auth,t=await s.getIdToken(),n=await xt(s,Ft(e,{idToken:t}));I(n==null?void 0:n.users.length,e,"internal-error");const a=n.users[0];s._notifyReloadListener(a);const i=(h=a.providerUserInfo)!=null&&h.length?lr(a.providerUserInfo):[],o=go(s.providerData,i),l=s.isAnonymous,c=!(s.email&&a.passwordHash)&&!(o!=null&&o.length),u=l?c:!1,d={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:o,metadata:new bs(a.createdAt,a.lastLoginAt),isAnonymous:u};Object.assign(s,d)}async function po(s){const e=ze(s);await Bt(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function go(s,e){return[...s.filter(n=>!e.some(a=>a.providerId===n.providerId)),...e]}function lr(s){return s.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xo(s,e){const t=await ir(s,{},async()=>{const n=yt({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:a,apiKey:i}=s.config,o=await or(s,a,"/v1/token",`key=${i}`),l=await s._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:n};return s.emulatorConfig&&_s(s.emulatorConfig.host)&&(c.credentials="include"),ar.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function bo(s,e){return st(s,"POST","/v2/accounts:revokeToken",Ts(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){I(e.idToken,"internal-error"),I(typeof e.idToken<"u","internal-error"),I(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):pn(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){I(e.length!==0,"internal-error");const t=pn(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(I(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:a,expiresIn:i}=await xo(e,t);this.updateTokensAndExpiration(n,a,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:a,expirationTime:i}=t,o=new qe;return n&&(I(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),a&&(I(typeof a=="string","internal-error",{appName:e}),o.accessToken=a),i&&(I(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new qe,this.toJSON())}_performRefresh(){return _e("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ce(s,e){I(typeof s=="string"||typeof s>"u","internal-error",{appName:e})}class he{constructor({uid:e,auth:t,stsTokenManager:n,...a}){this.providerId="firebase",this.proactiveRefresh=new fo(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=a.displayName||null,this.email=a.email||null,this.emailVerified=a.emailVerified||!1,this.phoneNumber=a.phoneNumber||null,this.photoURL=a.photoURL||null,this.isAnonymous=a.isAnonymous||!1,this.tenantId=a.tenantId||null,this.providerData=a.providerData?[...a.providerData]:[],this.metadata=new bs(a.createdAt||void 0,a.lastLoginAt||void 0)}async getIdToken(e){const t=await xt(this,this.stsTokenManager.getToken(this.auth,e));return I(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return ho(this,e)}reload(){return po(this)}_assign(e){this!==e&&(I(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new he({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){I(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Bt(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(xe(this.auth.app))return Promise.reject(We(this.auth));const e=await this.getIdToken();return await xt(this,uo(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const n=t.displayName??void 0,a=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,l=t.tenantId??void 0,c=t._redirectEventId??void 0,u=t.createdAt??void 0,d=t.lastLoginAt??void 0,{uid:h,emailVerified:m,isAnonymous:w,providerData:j,stsTokenManager:T}=t;I(h&&T,e,"internal-error");const k=qe.fromJSON(this.name,T);I(typeof h=="string",e,"internal-error"),Ce(n,e.name),Ce(a,e.name),I(typeof m=="boolean",e,"internal-error"),I(typeof w=="boolean",e,"internal-error"),Ce(i,e.name),Ce(o,e.name),Ce(l,e.name),Ce(c,e.name),Ce(u,e.name),Ce(d,e.name);const f=new he({uid:h,auth:e,email:a,emailVerified:m,displayName:n,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:l,stsTokenManager:k,createdAt:u,lastLoginAt:d});return j&&Array.isArray(j)&&(f.providerData=j.map(y=>({...y}))),c&&(f._redirectEventId=c),f}static async _fromIdTokenResponse(e,t,n=!1){const a=new qe;a.updateFromServerResponse(t);const i=new he({uid:t.localId,auth:e,stsTokenManager:a,isAnonymous:n});return await Bt(i),i}static async _fromGetAccountInfoResponse(e,t,n){const a=t.users[0];I(a.localId!==void 0,"internal-error");const i=a.providerUserInfo!==void 0?lr(a.providerUserInfo):[],o=!(a.email&&a.passwordHash)&&!(i!=null&&i.length),l=new qe;l.updateFromIdToken(n);const c=new he({uid:a.localId,auth:e,stsTokenManager:l,isAnonymous:o}),u={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:i,metadata:new bs(a.createdAt,a.lastLoginAt),isAnonymous:!(a.email&&a.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,u),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gn=new Map;function ke(s){Te(s instanceof Function,"Expected a class definition");let e=gn.get(s);return e?(Te(e instanceof s,"Instance stored in cache mismatched with class"),e):(e=new s,gn.set(s,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cr{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}cr.type="NONE";const xn=cr;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function At(s,e,t){return`firebase:${s}:${e}:${t}`}class Je{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:a,name:i}=this.auth;this.fullUserKey=At(this.userKey,a.apiKey,i),this.fullPersistenceKey=At("persistence",a.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Ft(this.auth,{idToken:e}).catch(()=>{});return t?he._fromGetAccountInfoResponse(this.auth,t,e):null}return he._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new Je(ke(xn),e,n);const a=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let i=a[0]||ke(xn);const o=At(n,e.config.apiKey,e.name);let l=null;for(const u of t)try{const d=await u._get(o);if(d){let h;if(typeof d=="string"){const m=await Ft(e,{idToken:d}).catch(()=>{});if(!m)break;h=await he._fromGetAccountInfoResponse(e,m,d)}else h=he._fromJSON(e,d);u!==i&&(l=h),i=u;break}}catch{}const c=a.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Je(i,e,n):(i=c[0],l&&await i._set(o,l.toJSON()),await Promise.all(t.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new Je(i,e,n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bn(s){const e=s.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(mr(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(dr(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(pr(e))return"Blackberry";if(gr(e))return"Webos";if(ur(e))return"Safari";if((e.includes("chrome/")||hr(e))&&!e.includes("edge/"))return"Chrome";if(fr(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=s.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function dr(s=oe()){return/firefox\//i.test(s)}function ur(s=oe()){const e=s.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function hr(s=oe()){return/crios\//i.test(s)}function mr(s=oe()){return/iemobile/i.test(s)}function fr(s=oe()){return/android/i.test(s)}function pr(s=oe()){return/blackberry/i.test(s)}function gr(s=oe()){return/webos/i.test(s)}function Es(s=oe()){return/iphone|ipad|ipod/i.test(s)||/macintosh/i.test(s)&&/mobile/i.test(s)}function wo(s=oe()){var e;return Es(s)&&!!((e=window.navigator)!=null&&e.standalone)}function yo(){return Ma()&&document.documentMode===10}function xr(s=oe()){return Es(s)||fr(s)||gr(s)||pr(s)||/windows phone/i.test(s)||mr(s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function br(s,e=[]){let t;switch(s){case"Browser":t=bn(oe());break;case"Worker":t=`${bn(oe())}-${s}`;break;default:t=s}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${vt}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vo{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=i=>new Promise((o,l)=>{try{const c=e(i);o(c)}catch(c){l(c)}});n.onAbort=t,this.queue.push(n);const a=this.queue.length-1;return()=>{this.queue[a]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const a of t)try{a()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function No(s,e={}){return st(s,"GET","/v2/passwordPolicy",Ts(s,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _o=6;class ko{constructor(e){var n;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??_o,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((n=e.allowedNonAlphanumericCharacters)==null?void 0:n.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,a=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),a&&(t.meetsMaxPasswordLength=e.length<=a)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let a=0;a<e.length;a++)n=e.charAt(a),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,a,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=a)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jo{constructor(e,t,n,a){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=a,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new wn(this),this.idTokenSubscription=new wn(this),this.beforeStateQueue=new vo(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=nr,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=a.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ke(t)),this._initializationPromise=this.queue(async()=>{var n,a,i;if(!this._deleted&&(this.persistenceManager=await Je.create(this,e),(n=this._resolvePersistenceManagerAvailable)==null||n.call(this),!this._deleted)){if((a=this._popupRedirectResolver)!=null&&a._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Ft(this,{idToken:e}),n=await he._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(xe(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let n=t,a=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,l=n==null?void 0:n._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===l)&&(c!=null&&c.user)&&(n=c.user,a=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(a)try{await this.beforeStateQueue.runMiddleware(n)}catch(o){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return I(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Bt(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ro()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(xe(this.app))return Promise.reject(We(this));const t=e?ze(e):null;return t&&I(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&I(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return xe(this.app)?Promise.reject(We(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return xe(this.app)?Promise.reject(We(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ke(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await No(this),t=new ko(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new wt("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await bo(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ke(e)||this._popupRedirectResolver;I(t,this,"argument-error"),this.redirectPersistenceManager=await Je.create(this,[ke(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)==null?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,a){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(I(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,n,a);return()=>{o=!0,c()}}else{const c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return I(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=br(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var a;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((a=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:a.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){var t;if(xe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&rr(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function zt(s){return ze(s)}class wn{constructor(e){this.auth=e,this.observer=null,this.addObserver=Ua(t=>this.observer=t)}get next(){return I(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ps={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function So(s){Ps=s}function Io(s){return Ps.loadJS(s)}function To(){return Ps.gapiScript}function Co(s){return`__${s}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eo(s,e){const t=Qn(s,"auth");if(t.isInitialized()){const a=t.getImmediate(),i=t.getOptions();if(Qe(i,e??{}))return a;we(a,"already-initialized")}return t.initialize({options:e})}function Po(s,e){const t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(ke);e!=null&&e.errorMap&&s._updateErrorMap(e.errorMap),s._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}function Ao(s,e,t){const n=zt(s);I(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const a=!1,i=wr(e),{host:o,port:l}=Mo(e),c=l===null?"":`:${l}`,u={url:`${i}//${o}${c}/`},d=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:a})});if(!n._canInitEmulator){I(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),I(Qe(u,n.config.emulator)&&Qe(d,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=u,n.emulatorConfig=d,n.settings.appVerificationDisabledForTesting=!0,_s(o)?Ha(`${i}//${o}${c}`):Do()}function wr(s){const e=s.indexOf(":");return e<0?"":s.substr(0,e+1)}function Mo(s){const e=wr(s),t=/(\/\/)?([^?#/]+)/.exec(s.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",a=/^(\[[^\]]+\])(:|$)/.exec(n);if(a){const i=a[1];return{host:i,port:yn(n.substr(i.length+1))}}else{const[i,o]=n.split(":");return{host:i,port:yn(o)}}}function yn(s){if(!s)return null;const e=Number(s);return isNaN(e)?null:e}function Do(){function s(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",s):s())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yr{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return _e("not implemented")}_getIdTokenResponse(e){return _e("not implemented")}_linkToIdToken(e,t){return _e("not implemented")}_getReauthenticationResolver(e){return _e("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ye(s,e){return lo(s,"POST","/v1/accounts:signInWithIdp",Ts(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ro="http://localhost";class Ve extends yr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ve(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):we("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:a,...i}=t;if(!n||!a)return null;const o=new Ve(n,a);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return Ye(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Ye(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Ye(e,t)}buildRequest(){const e={requestUri:Ro,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=yt(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class As{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t extends As{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee extends _t{constructor(){super("facebook.com")}static credential(e){return Ve._fromParams({providerId:Ee.PROVIDER_ID,signInMethod:Ee.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ee.credentialFromTaggedObject(e)}static credentialFromError(e){return Ee.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ee.credential(e.oauthAccessToken)}catch{return null}}}Ee.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ee.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ue extends _t{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ve._fromParams({providerId:ue.PROVIDER_ID,signInMethod:ue.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return ue.credentialFromTaggedObject(e)}static credentialFromError(e){return ue.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return ue.credential(t,n)}catch{return null}}}ue.GOOGLE_SIGN_IN_METHOD="google.com";ue.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pe extends _t{constructor(){super("github.com")}static credential(e){return Ve._fromParams({providerId:Pe.PROVIDER_ID,signInMethod:Pe.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Pe.credentialFromTaggedObject(e)}static credentialFromError(e){return Pe.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Pe.credential(e.oauthAccessToken)}catch{return null}}}Pe.GITHUB_SIGN_IN_METHOD="github.com";Pe.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ae extends _t{constructor(){super("twitter.com")}static credential(e,t){return Ve._fromParams({providerId:Ae.PROVIDER_ID,signInMethod:Ae.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ae.credentialFromTaggedObject(e)}static credentialFromError(e){return Ae.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return Ae.credential(t,n)}catch{return null}}}Ae.TWITTER_SIGN_IN_METHOD="twitter.com";Ae.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,a=!1){const i=await he._fromIdTokenResponse(e,n,a),o=vn(n);return new et({user:i,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const a=vn(n);return new et({user:e,providerId:a,_tokenResponse:n,operationType:t})}}function vn(s){return s.providerId?s.providerId:"phoneNumber"in s?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ht extends Oe{constructor(e,t,n,a){super(t.code,t.message),this.operationType=n,this.user=a,Object.setPrototypeOf(this,Ht.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,a){return new Ht(e,t,n,a)}}function vr(s,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(s):t._getIdTokenResponse(s)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ht._fromErrorAndOperation(s,i,e,n):i})}async function Oo(s,e,t=!1){const n=await xt(s,e._linkToIdToken(s.auth,await s.getIdToken()),t);return et._forOperation(s,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Lo(s,e,t=!1){const{auth:n}=s;if(xe(n.app))return Promise.reject(We(n));const a="reauthenticate";try{const i=await xt(s,vr(n,a,e,s),t);I(i.idToken,n,"internal-error");const o=Cs(i.idToken);I(o,n,"internal-error");const{sub:l}=o;return I(s.uid===l,n,"user-mismatch"),et._forOperation(s,a,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&we(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $o(s,e,t=!1){if(xe(s.app))return Promise.reject(We(s));const n="signIn",a=await vr(s,n,e),i=await et._fromIdTokenResponse(s,n,a);return t||await s._updateCurrentUser(i.user),i}function Uo(s,e,t,n){return ze(s).onIdTokenChanged(e,t,n)}function Fo(s,e,t){return ze(s).beforeAuthStateChanged(e,t)}function Bo(s,e,t,n){return ze(s).onAuthStateChanged(e,t,n)}const Wt="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nr{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Wt,"1"),this.storage.removeItem(Wt),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ho=1e3,Wo=10;class _r extends Nr{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=xr(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),a=this.localCache[t];n!==a&&e(t,a,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,l,c)=>{this.notifyListeners(o,c)});return}const n=e.key;t?this.detachListener():this.stopPolling();const a=()=>{const o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},i=this.storage.getItem(n);yo()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(a,Wo):a()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const a of Array.from(n))a(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},Ho)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}_r.type="LOCAL";const Vo=_r;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr extends Nr{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}kr.type="SESSION";const jr=kr;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zo(s){return Promise.all(s.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gt{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(a=>a.isListeningto(e));if(t)return t;const n=new Gt(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:a,data:i}=t.data,o=this.handlersMap[a];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:a});const l=Array.from(o).map(async u=>u(t.origin,i)),c=await zo(l);t.ports[0].postMessage({status:"done",eventId:n,eventType:a,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Gt.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ms(s="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return s+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Go{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const a=typeof MessageChannel<"u"?new MessageChannel:null;if(!a)throw new Error("connection_unavailable");let i,o;return new Promise((l,c)=>{const u=Ms("",20);a.port1.start();const d=setTimeout(()=>{c(new Error("unsupported_event"))},n);o={messageChannel:a,onMessage(h){const m=h;if(m.data.eventId===u)switch(m.data.status){case"ack":clearTimeout(d),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(m.data.response);break;default:clearTimeout(d),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),a.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[a.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function be(){return window}function Ko(s){be().location.href=s}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sr(){return typeof be().WorkerGlobalScope<"u"&&typeof be().importScripts=="function"}async function qo(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Jo(){var s;return((s=navigator==null?void 0:navigator.serviceWorker)==null?void 0:s.controller)||null}function Yo(){return Sr()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ir="firebaseLocalStorageDb",Xo=1,Vt="firebaseLocalStorage",Tr="fbase_key";class kt{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Kt(s,e){return s.transaction([Vt],e?"readwrite":"readonly").objectStore(Vt)}function Qo(){const s=indexedDB.deleteDatabase(Ir);return new kt(s).toPromise()}function Cr(){const s=indexedDB.open(Ir,Xo);return new Promise((e,t)=>{s.addEventListener("error",()=>{t(s.error)}),s.addEventListener("upgradeneeded",()=>{const n=s.result;try{n.createObjectStore(Vt,{keyPath:Tr})}catch(a){t(a)}}),s.addEventListener("success",async()=>{const n=s.result;n.objectStoreNames.contains(Vt)?e(n):(n.close(),await Qo(),e(await Cr()))})})}async function Nn(s,e,t){const n=Kt(s,!0).put({[Tr]:e,value:t});return new kt(n).toPromise()}async function Zo(s,e){const t=Kt(s,!1).get(e),n=await new kt(t).toPromise();return n===void 0?null:n.value}function _n(s,e){const t=Kt(s,!0).delete(e);return new kt(t).toPromise()}const el=800,tl=3;class Er{registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow))}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.isClosing)throw new Error("Database is closing");return this.dbPromise?this.dbPromise:(this.dbPromise=Cr(),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async _withRetries(e){let t=0;for(;;)try{const n=await this._openDb();return await e(n)}catch(n){if(this.isClosing||t++>tl)throw n;this.dbPromise&&((await this.dbPromise).close(),this.dbPromise=null)}}async initializeServiceWorkerMessaging(){return Sr()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Gt._getInstance(Yo()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,n;if(this.activeServiceWorker=await qo(),!this.activeServiceWorker)return;this.sender=new Go(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(n=e[0])!=null&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Jo()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{return indexedDB?(await this._withRetries(async e=>{await Nn(e,Wt,"1"),await _n(e,Wt)}),!0):!1}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>Nn(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(n=>Zo(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>_n(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{const e=await this._withRetries(a=>{const i=Kt(a,!1).getAll();return new kt(i).toPromise()});if(this.isClosing)return[];if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],n=new Set;if(e.length!==0)for(const{fbase_key:a,value:i}of e)n.add(a),JSON.stringify(this.localCache[a])!==JSON.stringify(i)&&(this.notifyListeners(a,i),t.push(a));for(const a of Object.keys(this.localCache))this.localCache[a]&&!n.has(a)&&(this.notifyListeners(a,null),t.push(a));return t}catch(e){return this.isClosing||rr(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const a of Array.from(n))a(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),el)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}}Er.type="LOCAL";const sl=Er;new Nt(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pr(s,e){return e?ke(e):(I(s._popupRedirectResolver,s,"argument-error"),s._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ds extends yr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ye(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ye(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ye(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function nl(s){return $o(s.auth,new Ds(s),s.bypassAuthState)}function rl(s){const{auth:e,user:t}=s;return I(t,e,"internal-error"),Lo(t,new Ds(s),s.bypassAuthState)}async function al(s){const{auth:e,user:t}=s;return I(t,e,"internal-error"),Oo(t,new Ds(s),s.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ar{constructor(e,t,n,a,i=!1){this.auth=e,this.resolver=n,this.user=a,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:n,postBody:a,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:a||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return nl;case"linkViaPopup":case"linkViaRedirect":return al;case"reauthViaPopup":case"reauthViaRedirect":return rl;default:we(this.auth,"internal-error")}}resolve(e){Te(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Te(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const il=new Nt(2e3,1e4);async function Mr(s,e,t){if(xe(s.app))return Promise.reject(pe(s,"operation-not-supported-in-this-environment"));const n=zt(s);to(s,e,As);const a=Pr(n,t);return new Fe(n,"signInViaPopup",e,a).executeNotNull()}class Fe extends Ar{constructor(e,t,n,a,i){super(e,t,a,i),this.provider=n,this.authWindow=null,this.pollId=null,Fe.currentPopupAction&&Fe.currentPopupAction.cancel(),Fe.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return I(e,this.auth,"internal-error"),e}async onExecution(){Te(this.filter.length===1,"Popup operations only handle one event");const e=Ms();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(pe(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(pe(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Fe.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,n;if((n=(t=this.authWindow)==null?void 0:t.window)!=null&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(pe(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,il.get())};e()}}Fe.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ol="pendingRedirect",Mt=new Map;class ll extends Ar{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Mt.get(this.auth._key());if(!e){try{const n=await cl(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}Mt.set(this.auth._key(),e)}return this.bypassAuthState||Mt.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function cl(s,e){const t=hl(e),n=ul(s);if(!await n._isAvailable())return!1;const a=await n._get(t)==="true";return await n._remove(t),a}function dl(s,e){Mt.set(s._key(),e)}function ul(s){return ke(s._redirectPersistence)}function hl(s){return At(ol,s.config.apiKey,s.name)}async function ml(s,e,t=!1){if(xe(s.app))return Promise.reject(We(s));const n=zt(s),a=Pr(n,e),o=await new ll(n,a,t).execute();return o&&!t&&(delete o.user._redirectEventId,await n._persistUserIfCurrent(o.user),await n._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fl=600*1e3;class pl{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!gl(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!Dr(e)){const a=((n=e.error.code)==null?void 0:n.split("auth/")[1])||"internal-error";t.onError(pe(this.auth,a))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=fl&&this.cachedEventUids.clear(),this.cachedEventUids.has(kn(e))}saveEventToCache(e){this.cachedEventUids.add(kn(e)),this.lastProcessedEventTime=Date.now()}}function kn(s){return[s.type,s.eventId,s.sessionId,s.tenantId].filter(e=>e).join("-")}function Dr({type:s,error:e}){return s==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function gl(s){switch(s.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Dr(s);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xl(s,e={}){return st(s,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bl=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,wl=/^https?/;async function yl(s){if(s.config.emulator)return;const{authorizedDomains:e}=await xl(s);for(const t of e)try{if(vl(t))return}catch{}we(s,"unauthorized-domain")}function vl(s){const e=xs(),{protocol:t,hostname:n}=new URL(e);if(s.startsWith("chrome-extension://")){const o=new URL(s);return o.hostname===""&&n===""?t==="chrome-extension:"&&s.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===n}if(!wl.test(t))return!1;if(bl.test(s))return n===s;const a=s.replace(/\./g,"\\.");return new RegExp("^(.+\\."+a+"|"+a+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nl=new Nt(3e4,6e4);function jn(){const s=be().___jsl;if(s!=null&&s.H){for(const e of Object.keys(s.H))if(s.H[e].r=s.H[e].r||[],s.H[e].L=s.H[e].L||[],s.H[e].r=[...s.H[e].L],s.CP)for(let t=0;t<s.CP.length;t++)s.CP[t]=null}}function _l(s){return new Promise((e,t)=>{var a,i,o;function n(){jn(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{jn(),t(pe(s,"network-request-failed"))},timeout:Nl.get()})}if((i=(a=be().gapi)==null?void 0:a.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=be().gapi)!=null&&o.load)n();else{const l=Co("iframefcb");return be()[l]=()=>{gapi.load?n():t(pe(s,"network-request-failed"))},Io(`${To()}?onload=${l}`).catch(c=>t(c))}}).catch(e=>{throw Dt=null,e})}let Dt=null;function kl(s){return Dt=Dt||_l(s),Dt}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jl=new Nt(5e3,15e3),Sl="__/auth/iframe",Il="emulator/auth/iframe",Tl={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Cl=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function El(s){const e=s.config;I(e.authDomain,s,"auth-domain-config-required");const t=e.emulator?Is(e,Il):`https://${s.config.authDomain}/${Sl}`,n={apiKey:e.apiKey,appName:s.name,v:vt},a=Cl.get(s.config.apiHost);a&&(n.eid=a);const i=s._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${yt(n).slice(1)}`}async function Pl(s){const e=await kl(s),t=be().gapi;return I(t,s,"internal-error"),e.open({where:document.body,url:El(s),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Tl,dontclear:!0},n=>new Promise(async(a,i)=>{await n.restyle({setHideOnLeave:!1});const o=pe(s,"network-request-failed"),l=be().setTimeout(()=>{i(o)},jl.get());function c(){be().clearTimeout(l),a(n)}n.ping(c).then(c,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Al={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Ml=500,Dl=600,Rl="_blank",Ol="http://localhost";class Sn{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Ll(s,e,t,n=Ml,a=Dl){const i=Math.max((window.screen.availHeight-a)/2,0).toString(),o=Math.max((window.screen.availWidth-n)/2,0).toString();let l="";const c={...Al,width:n.toString(),height:a.toString(),top:i,left:o},u=oe().toLowerCase();t&&(l=hr(u)?Rl:t),dr(u)&&(e=e||Ol,c.scrollbars="yes");const d=Object.entries(c).reduce((m,[w,j])=>`${m}${w}=${j},`,"");if(wo(u)&&l!=="_self")return $l(e||"",l),new Sn(null);const h=window.open(e||"",l,d);I(h,s,"popup-blocked");try{h.focus()}catch{}return new Sn(h)}function $l(s,e){const t=document.createElement("a");t.href=s,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ul="__/auth/handler",Fl="emulator/auth/handler",Bl=encodeURIComponent("fac");async function In(s,e,t,n,a,i){I(s.config.authDomain,s,"auth-domain-config-required"),I(s.config.apiKey,s,"invalid-api-key");const o={apiKey:s.config.apiKey,appName:s.name,authType:t,redirectUrl:n,v:vt,eventId:a};if(e instanceof As){e.setDefaultLanguage(s.languageCode),o.providerId=e.providerId||"",$a(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,h]of Object.entries({}))o[d]=h}if(e instanceof _t){const d=e.getScopes().filter(h=>h!=="");d.length>0&&(o.scopes=d.join(","))}s.tenantId&&(o.tid=s.tenantId);const l=o;for(const d of Object.keys(l))l[d]===void 0&&delete l[d];const c=await s._getAppCheckToken(),u=c?`#${Bl}=${encodeURIComponent(c)}`:"";return`${Hl(s)}?${yt(l).slice(1)}${u}`}function Hl({config:s}){return s.emulator?Is(s,Fl):`https://${s.authDomain}/${Ul}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const as="webStorageSupport";class Wl{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=jr,this._completeRedirectFn=ml,this._overrideRedirectResult=dl}async _openPopup(e,t,n,a){var o;Te((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await In(e,t,n,xs(),a);return Ll(e,i,Ms())}async _openRedirect(e,t,n,a){await this._originValidation(e);const i=await In(e,t,n,xs(),a);return Ko(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:a,promise:i}=this.eventManagers[t];return a?Promise.resolve(a):(Te(i,"If manager is not set, promise should be"),i)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await Pl(e),n=new pl(e);return t.register("authEvent",a=>(I(a==null?void 0:a.authEvent,e,"invalid-auth-event"),{status:n.onEvent(a.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(as,{type:as},a=>{var o;const i=(o=a==null?void 0:a[0])==null?void 0:o[as];i!==void 0&&t(!!i),we(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=yl(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return xr()||ur()||Es()}}const Rs=Wl;var Tn="@firebase/auth",Cn="1.13.5";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vl{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){I(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zl(s){switch(s){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Gl(s){pt(new Ze("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),a=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=n.options;I(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});const c={apiKey:o,authDomain:l,clientPlatform:s,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:br(s)},u=new jo(n,a,i,c);return Po(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),pt(new Ze("auth-internal",e=>{const t=zt(e.getProvider("auth").getImmediate());return(n=>new Vl(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ke(Tn,Cn,zl(s)),Ke(Tn,Cn,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kl=300,ql=qn("authIdTokenMaxAge")||Kl;let En=null;const Jl=s=>async e=>{const t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>ql)return;const a=t==null?void 0:t.token;En!==a&&(En=a,await fetch(s,{method:a?"POST":"DELETE",headers:a?{Authorization:`Bearer ${a}`}:{}}))};function Yl(s=Bi()){const e=Qn(s,"auth");if(e.isInitialized())return e.getImmediate();const t=Eo(s,{popupRedirectResolver:Rs,persistence:[sl,Vo,jr]}),n=qn("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(n,location.origin);if(location.origin===i.origin){const o=Jl(i.toString());Fo(t,o,()=>o(t.currentUser)),Uo(t,l=>o(l))}}const a=Ia("auth");return a&&Ao(t,`http://${a}`),t}function Xl(){var s;return((s=document.getElementsByTagName("head"))==null?void 0:s[0])??document}So({loadJS(s){return new Promise((e,t)=>{const n=document.createElement("script");n.setAttribute("src",s),n.onload=e,n.onerror=a=>{const i=pe("internal-error");i.customData=a,t(i)},n.type="text/javascript",n.charset="UTF-8",Xl().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Gl("Browser");const Ql="teaching-journal-for-dora",Zl="1:511346767206:web:2e891178b50f61f3b944a7",ec="AIzaSyBOfWlRLGJ3jhkVYadFQEAjLdYENqw3ryo",tc="teaching-journal-for-dora.firebaseapp.com",sc="teaching-journal-for-dora.firebasestorage.app",nc="511346767206",rc="G-WLSHHVZRCL",ac="",ic="",oc={projectId:Ql,appId:Zl,apiKey:ec,authDomain:tc,storageBucket:sc,messagingSenderId:nc,measurementId:rc,oAuthClientId:ac,recaptchaSiteKey:ic},lc=Zn(oc),jt=Yl(lc),qt=new ue;qt.addScope("https://www.googleapis.com/auth/calendar.readonly");qt.addScope("https://www.googleapis.com/auth/drive.file");let Pn=!1,lt=null;const Os="dora_journal_google_token",Ls="dora_journal_google_token_expiry",cc=3e3*1e3;class $s extends Error{constructor(e="Google 授权已过期，请点击「重新连接 Google」续期（无需重新登录）。"){super(e),this.name="TokenRenewalError"}}const Rr=()=>{const s=localStorage.getItem(Os),e=localStorage.getItem(Ls);return s&&e&&parseInt(e,10)>Date.now()?s:null},Or=s=>{localStorage.setItem(Os,s),localStorage.setItem(Ls,(Date.now()+cc).toString())},Lr=()=>{localStorage.removeItem(Os),localStorage.removeItem(Ls)},dc=async()=>lt||(lt=(async()=>{try{const s=await Mr(jt,qt,Rs),e=ue.credentialFromResult(s),t=e==null?void 0:e.accessToken;if(!t)throw new Error("Failed to get access token from Firebase Auth");return Or(t),t}finally{lt=null}})(),lt),uc=(s,e)=>Bo(jt,async t=>{if(t){const n=Rr()||"";s&&s(t,n)}else Lr(),e&&e()}),$r=async()=>{try{Pn=!0;const s=await Mr(jt,qt,Rs),e=ue.credentialFromResult(s);if(!(e!=null&&e.accessToken))throw new Error("Failed to get access token from Firebase Auth");return Or(e.accessToken),{user:s.user,accessToken:e.accessToken}}catch(s){throw console.error("Sign in error:",s),s}finally{Pn=!1}},hc=async()=>{const s=await $r();if(!(s!=null&&s.accessToken))throw new $s;return s.accessToken},Us=async()=>{const s=Rr();if(s)return s;if(!jt.currentUser)return null;try{return await dc()}catch(e){throw(e==null?void 0:e.code)==="auth/popup-blocked"||(e==null?void 0:e.code)==="auth/cancelled-popup-request"||(e==null?void 0:e.code)==="auth/user-cancelled"||(e==null?void 0:e.code)==="auth/popup-closed-by-user"?new $s:e}},mc=async()=>{await jt.signOut(),Lr()},Ur="dora_teaching_journal_data.json";async function fc(s,e){const t=await Us();if(!t)throw new Error("No access token");const n=await fetch("https://www.googleapis.com/calendar/v3/users/me/calendarList",{headers:{Authorization:`Bearer ${t}`}});if(!n.ok)throw new Error("Failed to fetch calendar list");const a=await n.json(),i=new URLSearchParams({timeMin:s.toISOString(),timeMax:e.toISOString(),singleEvents:"true",orderBy:"startTime",maxResults:"2500"});let o=[];return await Promise.all(a.items.map(async l=>{if(!(l.id.includes("holiday@group.v.calendar.google.com")||l.id.includes("#contacts@group.v.calendar.google.com")))try{const c=await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(l.id)}/events?${i}`,{headers:{Authorization:`Bearer ${t}`}});if(c.ok){const u=await c.json();if(u.items){const d=u.items.map(h=>({...h,calendarId:l.id,calendarSummary:l.summary,isPrimaryCalendar:l.primary===!0}));o=o.concat(d)}}}catch{console.warn(`Failed to fetch events for calendar ${l.id}`)}})),o.sort((l,c)=>{var h,m,w,j;const u=new Date(((h=l.start)==null?void 0:h.dateTime)||((m=l.start)==null?void 0:m.date)).getTime(),d=new Date(((w=c.start)==null?void 0:w.dateTime)||((j=c.start)==null?void 0:j.date)).getTime();return u-d}),{items:o}}async function Fr(s){const e=new URLSearchParams({q:`name='${Ur}' and trashed=false`,spaces:"drive",fields:"files(id, name)"}),n=await(await fetch(`https://www.googleapis.com/drive/v3/files?${e}`,{headers:{Authorization:`Bearer ${s}`}})).json();return n.files&&n.files.length>0?n.files[0].id:null}async function pc(){const s=await Us();if(!s)throw new Error("No access token");const e=await Fr(s);if(!e)return{};const t=await fetch(`https://www.googleapis.com/drive/v3/files/${e}?alt=media`,{headers:{Authorization:`Bearer ${s}`}});if(!t.ok)throw new Error("Failed to load journal data");return t.json()}async function ge(s){const e=await Us();if(!e)throw new Error("No access token");let t=await Fr(e);const n={name:Ur,mimeType:"application/json"},a=new FormData;a.append("metadata",new Blob([JSON.stringify(n)],{type:"application/json"})),a.append("file",new Blob([JSON.stringify(s,null,2)],{type:"application/json"}));let i="https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart",o="POST";t&&(i=`https://www.googleapis.com/upload/drive/v3/files/${t}?uploadType=multipart`,o="PATCH");const l=await fetch(i,{method:o,headers:{Authorization:`Bearer ${e}`},body:a});if(!l.ok)throw new Error("Failed to save journal data");return l.json()}function Fs(s,e,t){const n=me(s,t==null?void 0:t.in);return isNaN(e)?cs(s,NaN):(e&&n.setDate(n.getDate()+e),n)}function Bs(s,e,t){const n=me(s,t==null?void 0:t.in);if(isNaN(e))return cs(s,NaN);if(!e)return n;const a=n.getDate(),i=cs(s,n.getTime());i.setMonth(n.getMonth()+e+1,0);const o=i.getDate();return a>=o?i:(n.setFullYear(i.getFullYear(),i.getMonth(),a),n)}function gc(s,e,t){return Fs(s,e*7,t)}function xc(s){return e=>{const t=Math.trunc,n=t(e);return n===0?0:n}}function bc(s,e){return+me(s)-+me(e)}function wc(s,e,t){const n=bc(s,e)/ua;return xc()(n)}function Br(s,e){const t=me(s,e==null?void 0:e.in),n=t.getMonth();return t.setFullYear(t.getFullYear(),n+1,0),t.setHours(23,59,59,999),t}function Hs(s,e){const t=me(s,e==null?void 0:e.in);return t.setDate(1),t.setHours(0,0,0,0),t}function Rt(s,e){return+me(s)>+me(e)}function yc(s,e,t){const[n,a]=ha(t==null?void 0:t.in,s,e);return+ds(n,t)==+ds(a,t)}function Be(s,e,t){const n=+me(s,t==null?void 0:t.in),[a,i]=[+me(e.start,t==null?void 0:t.in),+me(e.end,t==null?void 0:t.in)].sort((o,l)=>o-l);return n>=a&&n<=i}function Xe(s,e,t){return Fs(s,-e,t)}function vc(s,e,t){return Bs(s,-6,t)}function An(s,e,t){return gc(s,-e,t)}/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nc=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],_c=Y("calendar-days",Nc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],ws=Y("calendar",kc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jc=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],Sc=Y("chart-column",jc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ic=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Tc=Y("check",Ic);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cc=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Ec=Y("chevron-left",Cc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pc=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Hr=Y("chevron-right",Pc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ac=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Mc=Y("circle-x",Ac);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dc=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],je=Y("clock",Dc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rc=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Oc=Y("copy",Rc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lc=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],$c=Y("external-link",Lc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uc=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],Fc=Y("file-search",Uc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bc=[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9",key:"7kw0sc"}]],Hc=Y("git-merge",Bc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wc=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Vc=Y("log-out",Wc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zc=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Gc=Y("mail",zc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kc=[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M15 9.34V5a3 3 0 0 0-5.68-1.33",key:"1gzdoj"}],["path",{d:"M16.95 16.95A7 7 0 0 1 5 12v-2",key:"cqa7eg"}],["path",{d:"M18.89 13.23A7 7 0 0 0 19 12v-2",key:"16hl24"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v3a3 3 0 0 0 5.12 2.12",key:"r2i35w"}]],qc=Y("mic-off",Kc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jc=[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]],Yc=Y("mic",Jc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xc=[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89",key:"znwnzq"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",key:"c9qhm2"}]],Qc=Y("pin-off",Xc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zc=[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]],Wr=Y("pin",Zc);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ed=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],td=Y("printer",ed);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Ws=Y("refresh-cw",sd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M18 5v16",key:"1ethyx"}],["path",{d:"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6",key:"zywc2d"}],["path",{d:"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11",key:"1d4ql0"}],["path",{d:"M6 5v16",key:"1sn0nx"}],["circle",{cx:"12",cy:"9",r:"2",key:"1092wv"}]],Vr=Y("school",nd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],ys=Y("sparkles",rd);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],vs=Y("trending-up",ad);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],od=Y("triangle-alert",id);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],zr=Y("users",ld),Gr={1:"#7986cb",2:"#33b679",3:"#8e24aa",4:"#e67c73",5:"#f6bf26",6:"#f4511e",7:"#039be5",8:"#616161",9:"#3f51b5",10:"#0b8043",11:"#d50000"},Mn={1:"薰衣草",2:"绿",3:"葡萄紫",4:"粉红",5:"橙黄",6:"橘红",7:"孔雀蓝",8:"灰",9:"深蓝",10:"深绿",11:"红"},Ge={work:{label:"工作 · 上课",emoji:"💼"},personal:{label:"个人学习·娱乐",emoji:"🎨"},kids:{label:"孩子课程",emoji:"🧒"},life:{label:"生活任务",emoji:"🏠"}},cd=["work","personal","kids","life"],Kr={2:"work",10:"work",5:"personal",11:"kids",6:"kids",4:"kids",8:"life"};function qr(s,e){if(Vs(s.summary))return"personal";if(!s.colorId)return"work";const t=e==null?void 0:e[s.colorId];return t||Kr[s.colorId]||"work"}const dd=["唱歌","网球","羽毛球","游泳","健身","瑜伽","跑步","乒乓球","篮球","足球"];function Vs(s){if(!s)return!1;const e=s.trim();return e?dd.some(t=>e===t||e===`${t}课`||e.endsWith("课")&&e.includes(t)):!1}function ud(s){return s.colorId?Gr[s.colorId]||"#94a3b8":null}function hd(s){const{studentProfiles:e,entries:t,events:n,whiteboards:a,getEventStudentName:i,blocked:o}=s,l=new Map,c=new Set((o||[]).map(d=>Z(d).trim()).filter(Boolean)),u=d=>{const h=Z(d).trim();if(!h||h==="未命名"||fe(h)||Se(h)||c.has(h))return null;let m=l.get(h);return m||(m={name:h,sources:{profile:!1,entries:!1,events:!1,whiteboards:!1},entryCount:0,classCount:0,wbCount:0},l.set(h,m)),m};return Object.entries(e).forEach(([d,h])=>{const m=u(d);m&&(m.sources.profile=!0,h.audience&&(m.audience=h.audience))}),Object.values(t).forEach(d=>{if(!d.studentName)return;const h=u(d.studentName);h&&(h.sources.entries=!0,h.entryCount+=1)}),n.forEach(d=>{var j;if(!((j=d.start)!=null&&j.dateTime))return;const h=i(d),m=u(h);if(!m)return;m.sources.events=!0,m.classCount+=1;const w=d.start.dateTime;(!m.firstClass||w<m.firstClass)&&(m.firstClass=w),(!m.lastClass||w>m.lastClass)&&(m.lastClass=w)}),Object.values(a).forEach(d=>{if(!d.studentName)return;const h=u(d.studentName);h&&(h.sources.whiteboards=!0,h.wbCount+=1)}),Array.from(l.values()).sort((d,h)=>d.name.localeCompare(h.name,"zh"))}function md(s){const{studentProfiles:e,entries:t,whiteboards:n}=s,a=[],i=new Set,o=(l,c)=>{const u=Z(l).trim();if(!(!u||u==="未命名")&&(fe(u)||Se(u))){const d=`${c}::${l}`;if(i.has(d))return;i.add(d);const h=a.find(m=>m.raw===l&&m.source===c);h?h.count+=1:a.push({raw:l,canonical:u,source:c,count:1})}};return Object.keys(e).forEach(l=>o(l,"profile")),Object.values(t).forEach(l=>o(l.studentName||"","entries")),Object.values(n).forEach(l=>{l.studentName&&o(l.studentName,"whiteboards")}),a}const Dn={profile:"学生档案",entries:"课程记录",events:"日历课程",whiteboards:"教学白板"};function fd(){const[s,e]=x.useState(!1),[t,n]=x.useState(""),[a,i]=x.useState(null);x.useEffect(()=>{if(typeof window<"u"){const c=window.SpeechRecognition||window.webkitSpeechRecognition;if(c){const u=new c;u.continuous=!0,u.interimResults=!0,u.lang="zh-CN",u.onresult=d=>{let h="";for(let m=d.resultIndex;m<d.results.length;++m)d.results[m].isFinal,h+=d.results[m][0].transcript;n(h)},u.onerror=d=>{console.error("Speech recognition error",d.error),e(!1)},u.onend=()=>{e(!1)},i(u)}}},[]);const o=x.useCallback(()=>{a?(n(""),a.start(),e(!0)):alert("Your browser does not support Speech Recognition.")},[a]),l=x.useCallback(()=>{a&&(a.stop(),e(!1))},[a]);return{isListening:s,transcript:t,startListening:o,stopListening:l,setTranscript:n}}let is=null,ct=null;const pd="https://cdn.jsdelivr.net/gh/doreme8812-droid/teaching-assistant@main/public/kb-index.json",gd=[".jpg",".jpeg",".png",".gif",".webp",".bmp",".svg",".ppt",".pptx",".pdf",".doc",".docx",".xls",".xlsx",".mp4",".mov",".mp3",".m4a",".wav",".zip",".rar",".7z"];function xd(s){const e=s.toLowerCase();return!gd.some(t=>e.endsWith(t))}async function Rn(s){const e=await fetch(s);if(!e.ok)throw new Error("kb-index 加载失败: "+e.status);const t=await e.json();return Array.isArray(t.categories)&&(t.categories=t.categories.filter(xd)),t}async function bd(s=!1){if(!s&&is)return is;if(!s&&ct)return ct;ct=(async()=>{let e;try{e=await Rn(pd+"?t="+Date.now())}catch(t){console.warn("[KB] 实时索引拉取失败，回退到本地打包索引:",t),e=await Rn("./kb-index.json")}return e.generatedAt,is=e,e})();try{return await ct}finally{ct=null}}function Jr(s,e){const{q:t,audience:n,category:a,type:i,limit:o=200}=e,l=(t||"").toLowerCase().split(/\s+/).map(u=>u.trim()).filter(Boolean),c=[];for(const u of s.files)if(!(n&&u.a!==n)&&!(a&&u.t!==a)&&!(i&&u.e!==i)){if(l.length>0){const d=(u.n+" "+u.p).toLowerCase();if(!l.every(h=>d.includes(h)))continue}if(c.push(u),c.length>=o)break}return c}function wd(s,e=20){if(!s)return[];const t=s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(i=>i.length>=2),n=new Set,a=[];for(const i of t)if(n.has(i)||(n.add(i),a.push(i)),a.length>=e)break;return a}function Yr(s,e,t,n=new Set,a=24){if(!e)return[];const i=e.audience,o=e.tracks||[],l=(e.tags||[]).map(h=>h.toLowerCase()),c=(t||"").toLowerCase(),u=wd(t),d=[];for(const h of s.files){if(n.has(h.p))continue;let m=0;const w=[];i&&h.a===i&&(m+=4,w.push("人群匹配")),i&&i.includes("粤语")&&h.a==="粤语"&&h.sa&&(h.sa==="幼儿粤语"?"少儿粤语":h.sa)===i&&(m+=4,w.push("人群匹配")),o.includes(h.t)&&(m+=5,w.push("课程分类"));const j=h.n.toLowerCase(),T=(h.n+" "+h.p).toLowerCase(),k=j.replace(/\.[^.]+$/,"").trim();k&&k.length>=2&&c.includes(k)&&(m+=8,w.push("最近在用"));for(const f of l)T.includes(f)&&(m+=4,w.includes("主题标签")||w.push("主题标签"));for(const f of u)j.includes(f)?(m+=2,w.includes("近期用过")||w.push("近期用过")):T.includes(f)&&(m+=1,w.includes("近期用过")||w.push("近期用过"));m>0&&d.push({file:h,score:m,reasons:w})}return d.sort((h,m)=>m.score-h.score||h.file.p.localeCompare(m.file.p)),d.slice(0,a)}function yd(s){return s?s<1024?s+" B":s<1024*1024?(s/1024).toFixed(0)+" KB":s<1024*1024*1024?(s/1024/1024).toFixed(1)+" MB":(s/1024/1024/1024).toFixed(2)+" GB":""}const vd={pdf:{label:"PDF",badgeClass:"bg-red-50 text-red-600 border-red-100"},ppt:{label:"PPT",badgeClass:"bg-orange-50 text-orange-600 border-orange-100"},pptx:{label:"PPT",badgeClass:"bg-orange-50 text-orange-600 border-orange-100"},doc:{label:"Word",badgeClass:"bg-blue-50 text-blue-600 border-blue-100"},docx:{label:"Word",badgeClass:"bg-blue-50 text-blue-600 border-blue-100"},txt:{label:"文本",badgeClass:"bg-slate-50 text-slate-600 border-slate-200"},xls:{label:"Excel",badgeClass:"bg-green-50 text-green-600 border-green-100"},xlsx:{label:"Excel",badgeClass:"bg-green-50 text-green-600 border-green-100"},jpg:{label:"图片",badgeClass:"bg-purple-50 text-purple-600 border-purple-100"},jpeg:{label:"图片",badgeClass:"bg-purple-50 text-purple-600 border-purple-100"},png:{label:"图片",badgeClass:"bg-purple-50 text-purple-600 border-purple-100"},gif:{label:"图片",badgeClass:"bg-purple-50 text-purple-600 border-purple-100"},webp:{label:"图片",badgeClass:"bg-purple-50 text-purple-600 border-purple-100"},svg:{label:"图片",badgeClass:"bg-purple-50 text-purple-600 border-purple-100"},mp3:{label:"音频",badgeClass:"bg-amber-50 text-amber-600 border-amber-100"},wav:{label:"音频",badgeClass:"bg-amber-50 text-amber-600 border-amber-100"},m4a:{label:"音频",badgeClass:"bg-amber-50 text-amber-600 border-amber-100"},mp4:{label:"视频",badgeClass:"bg-rose-50 text-rose-600 border-rose-100"},mov:{label:"视频",badgeClass:"bg-rose-50 text-rose-600 border-rose-100"},zip:{label:"压缩包",badgeClass:"bg-slate-100 text-slate-500 border-slate-200"},rar:{label:"压缩包",badgeClass:"bg-slate-100 text-slate-500 border-slate-200"},xmind:{label:"导图",badgeClass:"bg-teal-50 text-teal-600 border-teal-100"},mm:{label:"导图",badgeClass:"bg-teal-50 text-teal-600 border-teal-100"},html:{label:"网页",badgeClass:"bg-cyan-50 text-cyan-600 border-cyan-100"},htm:{label:"网页",badgeClass:"bg-cyan-50 text-cyan-600 border-cyan-100"}};function Nd(s){return vd[s]||{label:s?s.toUpperCase():"文件",badgeClass:"bg-slate-50 text-slate-500 border-slate-200"}}function On(s,e){return s.root+"/"+e.p}const _d={lessThanXSeconds:{one:"不到 1 秒",other:"不到 {{count}} 秒"},xSeconds:{one:"1 秒",other:"{{count}} 秒"},halfAMinute:"半分钟",lessThanXMinutes:{one:"不到 1 分钟",other:"不到 {{count}} 分钟"},xMinutes:{one:"1 分钟",other:"{{count}} 分钟"},xHours:{one:"1 小时",other:"{{count}} 小时"},aboutXHours:{one:"大约 1 小时",other:"大约 {{count}} 小时"},xDays:{one:"1 天",other:"{{count}} 天"},aboutXWeeks:{one:"大约 1 个星期",other:"大约 {{count}} 个星期"},xWeeks:{one:"1 个星期",other:"{{count}} 个星期"},aboutXMonths:{one:"大约 1 个月",other:"大约 {{count}} 个月"},xMonths:{one:"1 个月",other:"{{count}} 个月"},aboutXYears:{one:"大约 1 年",other:"大约 {{count}} 年"},xYears:{one:"1 年",other:"{{count}} 年"},overXYears:{one:"超过 1 年",other:"超过 {{count}} 年"},almostXYears:{one:"将近 1 年",other:"将近 {{count}} 年"}},kd=(s,e,t)=>{let n;const a=_d[s];return typeof a=="string"?n=a:e===1?n=a.one:n=a.other.replace("{{count}}",String(e)),t!=null&&t.addSuffix?t.comparison&&t.comparison>0?n+"内":n+"前":n},jd={full:"y'年'M'月'd'日' EEEE",long:"y'年'M'月'd'日'",medium:"yyyy-MM-dd",short:"yy-MM-dd"},Sd={full:"zzzz a h:mm:ss",long:"z a h:mm:ss",medium:"a h:mm:ss",short:"a h:mm"},Id={full:"{{date}} {{time}}",long:"{{date}} {{time}}",medium:"{{date}} {{time}}",short:"{{date}} {{time}}"},Td={date:Qt({formats:jd,defaultWidth:"full"}),time:Qt({formats:Sd,defaultWidth:"full"}),dateTime:Qt({formats:Id,defaultWidth:"full"})};function Ln(s,e,t){const n="eeee p";return yc(s,e,t)?n:s.getTime()>e.getTime()?"'下个'"+n:"'上个'"+n}const Cd={lastWeek:Ln,yesterday:"'昨天' p",today:"'今天' p",tomorrow:"'明天' p",nextWeek:Ln,other:"PP p"},Ed=(s,e,t,n)=>{const a=Cd[s];return typeof a=="function"?a(e,t,n):a},Pd={narrow:["前","公元"],abbreviated:["前","公元"],wide:["公元前","公元"]},Ad={narrow:["1","2","3","4"],abbreviated:["第一季","第二季","第三季","第四季"],wide:["第一季度","第二季度","第三季度","第四季度"]},Md={narrow:["一","二","三","四","五","六","七","八","九","十","十一","十二"],abbreviated:["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"],wide:["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"]},Dd={narrow:["日","一","二","三","四","五","六"],short:["日","一","二","三","四","五","六"],abbreviated:["周日","周一","周二","周三","周四","周五","周六"],wide:["星期日","星期一","星期二","星期三","星期四","星期五","星期六"]},Rd={narrow:{am:"上",pm:"下",midnight:"凌晨",noon:"午",morning:"早",afternoon:"下午",evening:"晚",night:"夜"},abbreviated:{am:"上午",pm:"下午",midnight:"凌晨",noon:"中午",morning:"早晨",afternoon:"中午",evening:"晚上",night:"夜间"},wide:{am:"上午",pm:"下午",midnight:"凌晨",noon:"中午",morning:"早晨",afternoon:"中午",evening:"晚上",night:"夜间"}},Od={narrow:{am:"上",pm:"下",midnight:"凌晨",noon:"午",morning:"早",afternoon:"下午",evening:"晚",night:"夜"},abbreviated:{am:"上午",pm:"下午",midnight:"凌晨",noon:"中午",morning:"早晨",afternoon:"中午",evening:"晚上",night:"夜间"},wide:{am:"上午",pm:"下午",midnight:"凌晨",noon:"中午",morning:"早晨",afternoon:"中午",evening:"晚上",night:"夜间"}},Ld=(s,e)=>{const t=Number(s);switch(e==null?void 0:e.unit){case"date":return t.toString()+"日";case"hour":return t.toString()+"时";case"minute":return t.toString()+"分";case"second":return t.toString()+"秒";default:return"第 "+t.toString()}},$d={ordinalNumber:Ld,era:it({values:Pd,defaultWidth:"wide"}),quarter:it({values:Ad,defaultWidth:"wide",argumentCallback:s=>s-1}),month:it({values:Md,defaultWidth:"wide"}),day:it({values:Dd,defaultWidth:"wide"}),dayPeriod:it({values:Rd,defaultWidth:"wide",formattingValues:Od,defaultFormattingWidth:"wide"})},Ud=/^(第\s*)?\d+(日|时|分|秒)?/i,Fd=/\d+/i,Bd={narrow:/^(前)/i,abbreviated:/^(前)/i,wide:/^(公元前|公元)/i},Hd={any:[/^(前)/i,/^(公元)/i]},Wd={narrow:/^[1234]/i,abbreviated:/^第[一二三四]刻/i,wide:/^第[一二三四]刻钟/i},Vd={any:[/(1|一)/i,/(2|二)/i,/(3|三)/i,/(4|四)/i]},zd={narrow:/^(一|二|三|四|五|六|七|八|九|十[二一]?)/i,abbreviated:/^(一|二|三|四|五|六|七|八|九|十[二一]?|\d|1[0-2])月/i,wide:/^(一|二|三|四|五|六|七|八|九|十[二一]?)月/i},Gd={narrow:[/^一/i,/^二/i,/^三/i,/^四/i,/^五/i,/^六/i,/^七/i,/^八/i,/^九/i,/^十(?!(一|二))/i,/^十一/i,/^十二/i],any:[/^(一|1(?!\d))/i,/^(二|2)/i,/^(三|3)/i,/^(四|4)/i,/^(五|5)/i,/^(六|6)/i,/^(七|7)/i,/^(八|8)/i,/^(九|9)/i,/^(十(?!(一|二))|10)/i,/^(十一|11)/i,/^(十二|12)/i]},Kd={narrow:/^[一二三四五六日]/i,short:/^[一二三四五六日]/i,abbreviated:/^周[一二三四五六日]/i,wide:/^星期[一二三四五六日]/i},qd={any:[/日/i,/一/i,/二/i,/三/i,/四/i,/五/i,/六/i]},Jd={any:/^(上午?|下午?|午夜|[中正]午|早上?|下午|晚上?|凌晨|)/i},Yd={any:{am:/^上午?/i,pm:/^下午?/i,midnight:/^午夜/i,noon:/^[中正]午/i,morning:/^早上/i,afternoon:/^下午/i,evening:/^晚上?/i,night:/^凌晨/i}},Xd={ordinalNumber:ma({matchPattern:Ud,parsePattern:Fd,valueCallback:s=>parseInt(s,10)}),era:ot({matchPatterns:Bd,defaultMatchWidth:"wide",parsePatterns:Hd,defaultParseWidth:"any"}),quarter:ot({matchPatterns:Wd,defaultMatchWidth:"wide",parsePatterns:Vd,defaultParseWidth:"any",valueCallback:s=>s+1}),month:ot({matchPatterns:zd,defaultMatchWidth:"wide",parsePatterns:Gd,defaultParseWidth:"any"}),day:ot({matchPatterns:Kd,defaultMatchWidth:"wide",parsePatterns:qd,defaultParseWidth:"any"}),dayPeriod:ot({matchPatterns:Jd,defaultMatchWidth:"any",parsePatterns:Yd,defaultParseWidth:"any"})},Tt={code:"zh-CN",formatDistance:kd,formatLong:Td,formatRelative:Ed,localize:$d,match:Xd,options:{weekStartsOn:1,firstWeekContainsDate:4}};function ht({kb:s,file:e,reasons:t,pinned:n,onTogglePin:a,onPick:i,pickLabel:o="插入"}){const[l,c]=x.useState(!1),u=Nd(e.e),d=async h=>{h.stopPropagation();try{await navigator.clipboard.writeText(On(s,e)),c(!0),setTimeout(()=>c(!1),1500)}catch{alert(`复制失败，请手动复制：
`+On(s,e))}};return r.jsx("div",{className:"group border border-slate-100 rounded-xl p-3 hover:border-teal-200 hover:bg-teal-50/30 transition-all",children:r.jsxs("div",{className:"flex items-start gap-3",children:[r.jsxs("div",{className:"flex-1 min-w-0",children:[r.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[r.jsx("span",{className:`px-1.5 py-0.5 rounded text-[10px] font-medium border shrink-0 ${u.badgeClass}`,children:u.label}),r.jsx("p",{className:"text-sm font-medium text-slate-800 truncate",title:e.n,children:e.n}),n&&r.jsx("span",{className:"text-[10px] text-amber-600 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded shrink-0",children:"已 Pin"})]}),r.jsxs("p",{className:"text-[11px] text-slate-400 mt-1 truncate font-mono",title:e.p,children:[e.t," / ",e.p]}),r.jsxs("div",{className:"flex items-center gap-2 mt-1.5 flex-wrap",children:[r.jsx("span",{className:"text-[11px] text-slate-400",children:yd(e.s)}),e.a&&r.jsx("span",{className:"text-[10px] text-slate-500 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded",children:e.a}),t==null?void 0:t.map(h=>r.jsx("span",{className:"text-[10px] text-teal-600 bg-teal-50 border border-teal-100 px-1.5 py-0.5 rounded",children:h},h))]})]}),r.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[i&&r.jsx("button",{onClick:()=>i(e),className:"px-2.5 py-1.5 text-xs font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-100 rounded-lg transition-colors",children:o}),r.jsx("button",{onClick:d,title:"复制本地完整路径",className:"p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors",children:l?r.jsx(Tc,{className:"w-3.5 h-3.5 text-teal-500"}):r.jsx(Oc,{className:"w-3.5 h-3.5"})}),a&&r.jsx("button",{onClick:()=>a(e.p),title:n?"取消 Pin":"Pin 到学生档案",className:`p-1.5 rounded-lg transition-colors ${n?"text-amber-500 hover:bg-amber-50":"text-slate-400 hover:text-amber-500 hover:bg-amber-50"}`,children:n?r.jsx(Qc,{className:"w-3.5 h-3.5"}):r.jsx(Wr,{className:"w-3.5 h-3.5"})})]})]})})}function Xr({kb:s,q:e,setQ:t,audience:n,setAudience:a,category:i,setCategory:o}){return r.jsxs("div",{className:"space-y-2",children:[r.jsxs("div",{className:"relative",children:[r.jsx(Fc,{className:"w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"}),r.jsx("input",{type:"text",value:e,onChange:l=>t(l.target.value),placeholder:"搜索全库 7758 个文件：关键词、课程、主题…",className:"w-full bg-slate-100/50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"})]}),r.jsxs("div",{className:"flex gap-2",children:[a&&r.jsxs("select",{value:n||"",onChange:l=>a(l.target.value),className:"bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-600 focus:outline-none focus:border-teal-400",children:[r.jsx("option",{value:"",children:"全部人群"}),s.audiences.map(l=>r.jsx("option",{value:l,children:l},l))]}),o&&r.jsxs("select",{value:i||"",onChange:l=>o(l.target.value),className:"bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-600 focus:outline-none focus:border-teal-400 max-w-[180px]",children:[r.jsx("option",{value:"",children:"全部分类"}),s.categories.map(l=>r.jsx("option",{value:l,children:l},l))]})]})]})}function os(s,e){return e(s)?"安安":Z(s.summary||"未命名")}const Qd=["少儿汉语","成人汉语","少儿粤语","成人粤语"];function Zd({kb:s,events:e,journalData:t,profiles:n,whiteboards:a,students:i,onProfilesChange:o,onSelectEvent:l,onDeleteEntry:c,onOpenWhiteboard:u,onCreateWhiteboardForStudent:d,onGoWhiteboard:h,onMergeDuplicateStudents:m,onCheckStudents:w,onDeleteStudent:j,mergeStatus:T,isPersonalEvent:k,isEvelynEvent:f,blockedStudents:y=[],onRefreshKb:v,kbGeneratedAt:q}){const[E,ee]=x.useState(null),[K,C]=x.useState(""),S=i,z=S.filter(g=>g.toLowerCase().includes(K.toLowerCase())),V=x.useMemo(()=>{const g={};return Object.values(t.entries||{}).forEach(_=>{if(Se(_.studentName)||fe(_.studentName))return;const P=Z(_.studentName);!P||fe(P)||(g[P]||(g[P]=[]),g[P].push(_))}),Object.keys(g).forEach(_=>{g[_].sort((P,M)=>new Date(M.date).getTime()-new Date(P.date).getTime())}),g},[t]),le=x.useMemo(()=>{const g={};return Object.values(a||{}).forEach(_=>{if(!_.studentName)return;const P=Z(_.studentName);g[P]||(g[P]=[]),g[P].push(_)}),Object.keys(g).forEach(_=>g[_].sort((P,M)=>M.updatedAt-P.updatedAt)),g},[a]),D=x.useMemo(()=>{const g=new Map,_=M=>{let W=g.get(M);return W||(W={students:new Set,hours:0},g.set(M,W)),W};e.forEach(M=>{var $e,St;if(!(($e=M.start)!=null&&$e.dateTime)||k(M))return;const W=(M.summary||"").toLowerCase();if(W.includes("le francais")||W.includes("法语"))return;const se=os(M,f);if(!se||se==="未命名"||Se(se)||fe(se)||y.includes(Z(se)))return;const ye=ne($(M.start.dateTime),"yyyy-MM"),ae=_(ye);ae.students.add(se);let ce=1;if((St=M.end)!=null&&St.dateTime){const nt=$(M.end.dateTime).getTime()-$(M.start.dateTime).getTime();ce=nt>0?nt/36e5:1}ae.hours+=ce});const P=[];if(g.size>0){const M=Array.from(g.keys()).sort();let W=$(M[0]+"-01");const se=Hs(new Date);for(;W<=se;){const ye=ne(W,"yyyy-MM"),ae=g.get(ye);P.push({key:ye,label:ne(W,"M月"),students:(ae==null?void 0:ae.students.size)||0,hours:(ae==null?void 0:ae.hours)||0}),W=Bs(W,1)}}return P.slice(-24)},[e,k,f,y]);x.useEffect(()=>{!E&&S.length>0&&ee(S[0])},[S,E]);const B=x.useMemo(()=>{const g=new Date;return e.filter(_=>{var P;return!((P=_.start)!=null&&P.dateTime)||k(_)?!1:He($(_.start.dateTime),g)}).sort((_,P)=>new Date(_.start.dateTime).getTime()-new Date(P.start.dateTime).getTime())},[e,k]),R=E?n[E]:void 0,Le=g=>{if(!E)return;const _={...n[E]||{},...g,updatedAt:Date.now()};o({...n,[E]:_})},p=x.useMemo(()=>new Set((R==null?void 0:R.pinnedFiles)||[]),[R]),H=g=>{if(!E)return;const _=(R==null?void 0:R.pinnedFiles)||[],P=_.includes(g)?_.filter(M=>M!==g):[..._,g];Le({pinnedFiles:P})},J=x.useMemo(()=>{if(!E)return null;const g=new Date;return e.filter(P=>{var M;return!((M=P.start)!=null&&M.dateTime)||k(P)?!1:os(P,f)===E&&Rt($(P.start.dateTime),g)}).sort((P,M)=>new Date(P.start.dateTime).getTime()-new Date(M.start.dateTime).getTime())[0]||null},[e,E,k,f]),X=x.useMemo(()=>E?(V[E]||[]).slice(0,5).map(g=>`${g.materials||""} ${g.focus||""}`).join(" "):"",[V,E]),te=x.useMemo(()=>Yr(s,R,X,p,18),[s,R,X,p]),F=x.useMemo(()=>{const g=new Map;return s.files.forEach(_=>g.set(_.p,_)),((R==null?void 0:R.pinnedFiles)||[]).map(_=>g.get(_)).filter(_=>!!_)},[s,R]);return r.jsxs("div",{className:"space-y-5",children:[r.jsx(su,{data:D}),r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 p-4 shadow-sm",children:[r.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[r.jsx(_c,{className:"w-4 h-4 text-teal-500"}),r.jsx("h3",{className:"text-sm font-medium text-slate-700",children:"今日课程"}),r.jsx("span",{className:"text-xs text-slate-400",children:ne(new Date,"M月d日 EEEE",{locale:Tt})})]}),B.length===0?r.jsx("p",{className:"text-xs text-slate-400 py-2",children:"今天没有课 — 享受休息日 ☕"}):r.jsx("div",{className:"flex gap-2 overflow-x-auto pb-1",children:B.map(g=>{const _=os(g,f),P=_===E;return r.jsxs("div",{className:`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer transition-all ${P?"bg-teal-50 border-teal-200 text-teal-800":"bg-slate-50 border-slate-100 text-slate-600 hover:border-teal-100 hover:bg-teal-50/40"}`,onClick:()=>ee(_),children:[r.jsx("span",{className:"text-xs font-medium font-mono",children:ne($(g.start.dateTime),"HH:mm")}),r.jsx("span",{className:"text-xs font-medium",children:_}),r.jsx("button",{onClick:M=>{M.stopPropagation(),l(g)},title:"记录本节课",className:"p-1 rounded-md hover:bg-white/70 text-slate-400 hover:text-teal-600 transition-colors",children:r.jsx(fa,{className:"w-3 h-3"})})]},g.id)})})]}),r.jsxs("div",{className:"bg-gradient-to-r from-teal-50 to-white rounded-3xl border border-teal-100/70 shadow-sm p-4 flex items-center justify-between gap-4 flex-wrap",children:[r.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[r.jsx("div",{className:"shrink-0 w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center",children:r.jsx(Et,{className:"w-5 h-5 text-white"})}),r.jsxs("div",{className:"min-w-0",children:[r.jsx("h3",{className:"text-sm font-semibold text-slate-800",children:"教学白板"}),r.jsxs("p",{className:"text-xs text-slate-500 truncate",children:["共 ",Object.keys(a).length," 份笔记 · 普通話拼音 / 粵語耶魯 / 粵語粵拼 自动注音"]})]})]}),r.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[E&&d&&r.jsxs("button",{onClick:()=>d(E),className:"flex items-center gap-1.5 px-3 py-2 text-xs bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-medium transition-colors",children:[r.jsx(tn,{className:"w-3.5 h-3.5"}),"为 ",E," 建白板"]}),h&&r.jsxs("button",{onClick:h,className:"flex items-center gap-1.5 px-3 py-2 text-xs bg-white border border-teal-200 text-teal-700 rounded-lg hover:bg-teal-50 font-medium transition-colors",children:[r.jsx(Et,{className:"w-3.5 h-3.5"}),"打开白板工具"]})]})]}),r.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-5",children:[r.jsxs("div",{className:"lg:col-span-3 bg-white rounded-3xl border border-teal-100/50 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-16rem)]",children:[r.jsxs("div",{className:"p-4 border-b border-slate-100 space-y-3 shrink-0",children:[r.jsxs("div",{className:"flex items-center justify-between gap-2",children:[r.jsxs("h3",{className:"text-lg font-semibold text-slate-800 flex items-center gap-2",children:[r.jsx(us,{className:"w-4 h-4 text-teal-500"}),"学生 (",S.length,")"]}),r.jsxs("div",{className:"flex items-center gap-1.5",children:[m&&r.jsxs("button",{onClick:m,title:"手动合并同一学生的不同写法（如 Business Chinese lesson- 秀莹 → 秀莹；Adrian - Preply lesson → Adrian）",className:"flex items-center gap-1 px-2 py-1 text-[10px] font-medium text-teal-700 bg-teal-50 border border-teal-100 rounded-lg hover:bg-teal-100 transition-colors",children:[r.jsx(Hc,{className:"w-3 h-3"}),"合并"]}),w&&r.jsxs("button",{onClick:w,title:"检查学生名单：找出混入的非真实学生名并确认清除",className:"flex items-center gap-1 px-2 py-1 text-[10px] font-medium text-amber-700 bg-amber-50 border border-amber-100 rounded-lg hover:bg-amber-100 transition-colors",children:[r.jsx(mt,{className:"w-3 h-3"}),"检查"]})]})]}),T&&r.jsx("div",{className:`text-[10px] px-2 py-1 rounded-lg ${T.changed?"bg-amber-50 text-amber-700 border border-amber-100":"bg-teal-50 text-teal-700 border border-teal-100"}`,children:T.changed?`已合并 ${T.count} 个重复学生记录`:"没有发现重复学生"}),r.jsxs("div",{className:"relative",children:[r.jsx(Bn,{className:"w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"}),r.jsx("input",{type:"text",placeholder:"搜索学生...",value:K,onChange:g=>C(g.target.value),className:"w-full bg-slate-100/50 border border-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"})]})]}),r.jsx("div",{className:"flex-1 overflow-y-auto p-2 space-y-1",children:z.length===0?r.jsx("p",{className:"text-slate-400 text-xs text-center py-8",children:"没有匹配的学生"}):z.map(g=>{var M;const _=n[g],P=((M=V[g])==null?void 0:M.length)||0;return r.jsxs("div",{onClick:()=>ee(g),className:`group w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between gap-2 cursor-pointer ${E===g?"bg-teal-50 text-teal-800 border border-teal-100":"text-slate-600 hover:bg-slate-100 border border-transparent"}`,children:[r.jsxs("div",{className:"min-w-0",children:[r.jsx("div",{className:"text-sm font-medium truncate",children:g}),_!=null&&_.audience?r.jsxs("div",{className:"text-[10px] text-slate-400 truncate",children:[_.audience,_.tracks&&_.tracks.length>0?" · "+_.tracks[0]:""]}):r.jsx("div",{className:"text-[10px] text-amber-500",children:"未设置档案"})]}),r.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[r.jsx("span",{className:`text-[10px] px-1.5 py-0.5 rounded-full ${E===g?"bg-teal-100 text-teal-700":"bg-slate-100 text-slate-400"}`,children:P}),j&&r.jsx("button",{onClick:W=>{W.stopPropagation(),j(g)},title:`删除学生「${g}」`,className:"p-1 rounded-md text-slate-300 hover:text-rose-500 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all",children:r.jsx(Lt,{className:"w-3.5 h-3.5"})})]})]},g)})})]}),r.jsx("div",{className:"lg:col-span-5 space-y-5 min-w-0",children:E?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 shadow-sm p-6",children:[r.jsxs("div",{className:"flex items-center justify-between mb-4",children:[r.jsxs("div",{children:[r.jsx("h3",{className:"text-xl font-semibold text-slate-800",children:E}),J?r.jsxs("p",{className:"text-xs text-slate-400 mt-1 flex items-center gap-1.5",children:[r.jsx(je,{className:"w-3 h-3 text-teal-400"}),"下次课：",ne($(J.start.dateTime),"M月d日 HH:mm",{locale:Tt})," ·"," ",J.summary]}):r.jsx("p",{className:"text-xs text-slate-300 mt-1",children:"近期暂无排课"})]}),r.jsx("span",{className:"text-[11px] text-slate-300",children:"档案自动保存"})]}),r.jsxs("div",{className:"mb-4",children:[r.jsx("label",{className:"text-xs font-medium text-slate-500 block mb-2",children:"适用人群"}),r.jsx("div",{className:"flex gap-2",children:Qd.map(g=>r.jsx("button",{onClick:()=>Le({audience:(R==null?void 0:R.audience)===g?void 0:g}),className:`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${(R==null?void 0:R.audience)===g?"bg-teal-600 text-white border-teal-600":"bg-white text-slate-500 border-slate-200 hover:border-teal-200"}`,children:g},g))})]}),r.jsxs("div",{className:"mb-4",children:[r.jsxs("label",{className:"text-xs font-medium text-slate-500 block mb-2",children:["课程分类 ",(R==null?void 0:R.tracks)&&R.tracks.length>0&&`(${R.tracks.length})`]}),r.jsx("div",{className:"flex flex-wrap gap-1.5 max-h-36 overflow-y-auto border border-slate-100 rounded-xl p-2.5 bg-slate-50/50",children:s.categories.map(g=>{var P;const _=(P=R==null?void 0:R.tracks)==null?void 0:P.includes(g);return r.jsx("button",{onClick:()=>{const M=(R==null?void 0:R.tracks)||[],W=_?M.filter(se=>se!==g):[...M,g];Le({tracks:W.length>0?W:void 0})},className:`px-2 py-1 rounded-lg text-[11px] border transition-all ${_?"bg-teal-50 text-teal-700 border-teal-200 font-medium":"bg-white text-slate-500 border-slate-200 hover:border-teal-200"}`,children:g},g)})})]}),r.jsx(au,{tags:(R==null?void 0:R.tags)||[],onChange:g=>Le({tags:g.length>0?g:void 0})})]}),r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 shadow-sm p-6",children:[r.jsx("h4",{className:"text-lg font-semibold text-slate-800 mb-4",children:"最近课程"}),(V[E]||[]).slice(0,3).map(g=>r.jsxs("div",{className:"border border-slate-100 rounded-2xl p-4 mb-3 last:mb-0 group",children:[r.jsxs("div",{className:"flex items-center justify-between mb-2",children:[r.jsxs("div",{className:"flex items-center gap-2 text-slate-400 text-xs",children:[r.jsx(je,{className:"w-3.5 h-3.5 text-teal-400"}),ne($(g.date),"yyyy年M月d日 HH:mm",{locale:Tt})]}),r.jsx("button",{onClick:()=>c(g.id),title:"删除记录",className:"p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100",children:r.jsx(Lt,{className:"w-3.5 h-3.5"})})]}),r.jsxs("div",{className:"space-y-2 text-sm",children:[g.materials&&r.jsxs("p",{className:"text-slate-600",children:[r.jsx("span",{className:"text-teal-600/60 text-xs font-medium",children:"📚 资料"})," ",g.materials]}),g.focus&&r.jsxs("p",{className:"text-slate-600",children:[r.jsx("span",{className:"text-teal-600/60 text-xs font-medium",children:"📌 重点"})," ",g.focus]}),g.nextPlan&&r.jsxs("p",{className:"text-slate-600",children:[r.jsx("span",{className:"text-teal-600/60 text-xs font-medium",children:"🎯 计划"})," ",g.nextPlan]})]})]},g.id)),(V[E]||[]).length===0&&r.jsx("p",{className:"text-xs text-slate-400 py-4 text-center",children:"还没有课程记录 — 到 Timeline 记录第一节课"})]}),r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 shadow-sm p-6",children:[r.jsxs("div",{className:"flex items-center justify-between mb-4",children:[r.jsxs("h4",{className:"text-lg font-semibold text-slate-800 flex items-center gap-2",children:[r.jsx(Et,{className:"w-4 h-4 text-teal-500"}),"白板记录"]}),E&&d&&r.jsxs("button",{onClick:()=>d(E),className:"flex items-center gap-1 px-3 py-1.5 text-xs bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-medium transition-colors",children:[r.jsx(tn,{className:"w-3.5 h-3.5"}),"新建白板"]})]}),(le[E]||[]).map(g=>{const _=g.pages.reduce((M,W)=>{var se;return M+(((se=W.items)==null?void 0:se.length)||0)},0),P=g.pages.map(M=>M.items.filter(W=>W.kind==="text").map(W=>W.text).filter(Boolean).join(" ／ ")).filter(Boolean).slice(0,2).join(" ｜ ")||"（空白板）";return r.jsxs("div",{className:"border border-slate-100 rounded-2xl p-4 mb-3 last:mb-0 flex items-center justify-between gap-3",children:[r.jsxs("div",{className:"min-w-0 flex-1",children:[r.jsxs("div",{className:"flex items-center gap-2 text-slate-400 text-xs mb-1",children:[r.jsx(je,{className:"w-3.5 h-3.5 text-teal-400"}),ne($(g.date),"yyyy年M月d日",{locale:Tt}),r.jsx("span",{className:"text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-600",children:Hn(g)}),r.jsxs("span",{className:"text-slate-300",children:["· ",g.pages.length," 页 · ",_," 物件"]})]}),r.jsx("p",{className:"text-sm font-medium text-slate-700 truncate",children:g.title}),r.jsx("p",{className:"text-xs text-slate-400 truncate",children:P})]}),u&&r.jsx("button",{onClick:()=>u(g.id),className:"shrink-0 px-3 py-1.5 text-xs bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-lg font-medium transition-colors",children:"打开"})]},g.id)}),(le[E]||[]).length===0&&r.jsx("p",{className:"text-xs text-slate-400 py-4 text-center",children:"还没有白板 — 点右上「新建白板」为该学生建一份，或到「白板」Tab 新建"})]})]}):r.jsx("div",{className:"bg-white rounded-3xl border border-teal-100/50 border-dashed p-12 text-center text-slate-400",children:"从左侧选择一个学生开始"})}),r.jsx("div",{className:"lg:col-span-4 min-w-0",children:r.jsx(iu,{kb:s,studentName:E,profile:R,recommendations:te,pinnedFiles:F,pinnedPaths:p,onTogglePin:H})})]})]})}const Ot={students:"#14b8a6",hours:"#f59e0b"},eu="#e2e8f0",$n="#64748b";function tu(s){if(s<=0)return{maxVal:1,ticks:[0,.5,1]};const e=s<=5?1:s<=10?2:s<=20?5:s<=50?10:20,t=Math.ceil(s/e)*e;return{maxVal:t,ticks:[0,t/2,t]}}function su({data:s}){const[e,t]=x.useState("students"),n=s[s.length-1],a=n?n[e]:0;return r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 shadow-sm p-5",children:[r.jsxs("div",{className:"flex items-start justify-between gap-4 mb-1",children:[r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("div",{className:"w-10 h-10 rounded-xl flex items-center justify-center shrink-0",style:{background:`${Ot[e]}15`},children:e==="students"?r.jsx(zr,{className:"w-5 h-5",style:{color:Ot.students}}):r.jsx(je,{className:"w-5 h-5",style:{color:Ot.hours}})}),r.jsxs("div",{children:[r.jsx("div",{className:"text-2xl font-bold text-slate-800 leading-tight",children:e==="students"?a:a.toFixed(1)}),r.jsx("div",{className:"text-xs text-slate-500 mt-0.5",children:e==="students"?"本月上课学生数":"本月总教学时长（小时）"})]})]}),r.jsx("div",{className:"flex items-center bg-slate-100 rounded-lg p-0.5 shrink-0",children:[{key:"students",label:"上课学生数"},{key:"hours",label:"总教学时长"}].map(i=>r.jsx("button",{onClick:()=>t(i.key),className:`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${e===i.key?"bg-white text-slate-800 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:i.label},i.key))})]}),s.length===0?r.jsx("p",{className:"text-xs text-slate-400 py-8 text-center",children:"还没有足够的课程数据来生成趋势图"}):r.jsx(nu,{data:s,metric:e})]})}function nu({data:s,metric:e}){const d=s.length,h=Ot[e],{maxVal:m,ticks:w}=tu(Math.max(1,...s.map(y=>y[e]))),j=y=>d<=1?34+712/2:34+712*y/(d-1),T=y=>146-132*y/m,k=s.map((y,v)=>`${v===0?"M":"L"}${j(v).toFixed(1)},${T(y[e]).toFixed(1)}`).join(" "),f=Math.max(1,Math.ceil(d/10));return r.jsxs("svg",{viewBox:"0 0 760 180",className:"w-full h-auto",role:"img","aria-label":"每月趋势折线图",children:[w.map(y=>r.jsxs("g",{children:[r.jsx("line",{x1:34,y1:T(y),x2:746,y2:T(y),stroke:eu,strokeWidth:1}),r.jsx("text",{x:28,y:T(y)+3,textAnchor:"end",fontSize:9,fill:$n,children:Number.isInteger(y)?y:y.toFixed(1)})]},`y-${y}`)),r.jsx("path",{d:k,fill:"none",stroke:h,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),s.map((y,v)=>r.jsx("circle",{cx:j(v),cy:T(y[e]),r:3,fill:"#fff",stroke:h,strokeWidth:2,children:r.jsx("title",{children:e==="students"?`${y.key}：上课学生 ${y.students} 人`:`${y.key}：总教学时长 ${y.hours.toFixed(1)} 小时`})},`p-${y.key}`)),s.map((y,v)=>v%f===0||v===d-1?r.jsx("text",{x:j(v),y:164,textAnchor:"end",fontSize:9,fill:$n,transform:`rotate(-35, ${j(v)}, 164)`,children:y.label},`x-${y.key}`):null)]})}const ru=[{label:"考试/课程",tags:["HSK1","HSK2","HSK3","HSK4","HSK5","HSK6","YCT1","YCT2","YCT3","YCT4","AP","IB","A-Level","商务汉语"]},{label:"话题",tags:["家庭","动物","食物","旅行","天气","颜色","数字","学校","职业","节日","购物","健康","运动","时间","身体","方位"]},{label:"语法",tags:["量词","把字句","被字句","比较句","疑问句","进行时","过去时"]},{label:"技能",tags:["口语","听力","阅读","写作","汉字","拼音"]},{label:"人群",tags:["幼儿","少儿","成人","粤语"]},{label:"素材",tags:["故事","儿歌","绘本","文化","复习"]}];function au({tags:s,onChange:e}){const[t,n]=x.useState(""),a=o=>{const l=(o??t).trim();l&&!s.includes(l)&&e([...s,l]),o===void 0&&n("")},i=new Set(s);return r.jsxs("div",{children:[r.jsx("label",{className:"text-xs font-medium text-slate-500 block mb-2",children:"主题标签（用于匹配资料，如：家庭、动物、旅行）"}),r.jsxs("div",{className:"flex flex-wrap gap-1.5 items-center border border-slate-200 rounded-xl p-2 min-h-10 bg-white",children:[s.map(o=>r.jsxs("span",{className:"px-2 py-1 rounded-lg bg-purple-50 text-purple-600 text-[11px] font-medium flex items-center gap-1 border border-purple-100",children:[o,r.jsx("button",{onClick:()=>e(s.filter(l=>l!==o)),className:"text-purple-300 hover:text-purple-500",children:"×"})]},o)),r.jsx("input",{type:"text",value:t,onChange:o=>n(o.target.value),onKeyDown:o=>{o.key==="Enter"&&(o.preventDefault(),a())},onBlur:()=>a(),placeholder:s.length===0?"输入标签后回车":"",className:"flex-1 min-w-24 bg-transparent text-xs outline-none px-1 py-0.5"})]}),r.jsxs("div",{className:"mt-2 space-y-1.5",children:[r.jsx("p",{className:"text-[11px] text-slate-400",children:"点击添加常用标签："}),ru.map(o=>{const l=o.tags.filter(c=>!i.has(c));return l.length===0?null:r.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[r.jsx("span",{className:"text-[10px] text-slate-400 w-14 shrink-0",children:o.label}),l.map(c=>r.jsxs("button",{type:"button",onClick:()=>a(c),className:"px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[11px] hover:bg-purple-100 hover:text-purple-600 border border-slate-200",children:["+ ",c]},c))]},o.label)})]})]})}function iu({kb:s,studentName:e,profile:t,recommendations:n,pinnedFiles:a,pinnedPaths:i,onTogglePin:o,onRefreshKb:l,kbGeneratedAt:c}){const[u,d]=x.useState("rec"),[h,m]=x.useState(""),[w,j]=x.useState(""),[T,k]=x.useState(""),f=x.useMemo(()=>Jr(s,{q:h.trim(),audience:w,category:T,limit:120}),[s,h,w,T]),y=[{key:"rec",label:`推荐${n.length?" "+n.length:""}`},{key:"search",label:"全库搜索"},{key:"pin",label:`已 Pin ${a.length||""}`}];return r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-16rem)]",children:[r.jsxs("div",{className:"p-4 border-b border-slate-100 shrink-0",children:[r.jsxs("h3",{className:"text-lg font-semibold text-slate-800 flex items-center gap-2 mb-1",children:[r.jsx(bt,{className:"w-4 h-4 text-teal-500"}),"资料库",r.jsxs("span",{className:"text-[10px] text-slate-300 font-sans font-normal",children:[s.files.length," 个文件"]}),l&&r.jsx("button",{onClick:l,title:"刷新资料库（从线上拉取最新索引）",className:"ml-auto p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-teal-600 transition-colors",children:r.jsx(Ws,{className:"w-3.5 h-3.5"})})]}),c&&r.jsxs("p",{className:"text-[10px] text-slate-400 mb-3",children:["索引更新于 ",new Date(c).toLocaleString("zh-CN",{hour12:!1}),"（资料库文件变动后自动同步）"]}),r.jsx("div",{className:"flex gap-1 bg-slate-100 p-1 rounded-xl",children:y.map(v=>r.jsx("button",{onClick:()=>d(v.key),className:`flex-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${u===v.key?"bg-white text-teal-700 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:v.label},v.key))})]}),r.jsxs("div",{className:"flex-1 overflow-y-auto p-4 space-y-3",children:[u==="rec"&&r.jsx(r.Fragment,{children:t?n.length===0?r.jsxs("div",{className:"text-center py-10 px-4",children:[r.jsx("p",{className:"text-sm text-slate-400 mb-2",children:"暂无匹配的推荐"}),r.jsx("p",{className:"text-xs text-slate-400",children:"试试添加课程分类或主题标签"})]}):r.jsxs(r.Fragment,{children:[r.jsxs("p",{className:"text-[11px] text-slate-400 flex items-center gap-1.5",children:[r.jsx(ys,{className:"w-3 h-3 text-teal-400"}),"按档案匹配 · 近期用过加权"]}),n.map(({file:v,reasons:q})=>r.jsx(ht,{kb:s,file:v,reasons:q,pinned:i.has(v.p),onTogglePin:o},v.p))]}):r.jsxs("div",{className:"text-center py-10 px-4 space-y-2",children:[r.jsx(ys,{className:"w-8 h-8 mx-auto text-slate-200"}),r.jsxs("p",{className:"text-sm text-slate-400",children:["为 ",e||"学生"," 设置人群和课程分类后"]}),r.jsx("p",{className:"text-xs text-slate-400",children:"这里会自动推荐匹配的资料"})]})}),u==="search"&&r.jsxs(r.Fragment,{children:[r.jsx(Xr,{kb:s,q:h,setQ:m,audience:w,setAudience:j,category:T,setCategory:k}),r.jsxs("p",{className:"text-[11px] text-slate-400",children:[f.length," 个结果"]}),f.map(v=>r.jsx(ht,{kb:s,file:v,pinned:i.has(v.p),onTogglePin:o},v.p)),f.length===0&&r.jsx("div",{className:"text-center py-10 text-sm text-slate-400",children:"没有找到，试试其他关键词"})]}),u==="pin"&&r.jsx(r.Fragment,{children:a.length===0?r.jsxs("div",{className:"text-center py-10 px-4 space-y-2",children:[r.jsx(Wr,{className:"w-8 h-8 mx-auto text-slate-200"}),r.jsx("p",{className:"text-sm text-slate-400",children:"还没有 Pin 任何资料"}),r.jsx("p",{className:"text-xs text-slate-400",children:"在推荐或搜索结果里点 📌 固定常用资料"})]}):a.map(v=>r.jsx(ht,{kb:s,file:v,pinned:!0,onTogglePin:o},v.p))})]}),r.jsx("div",{className:"p-3 border-t border-slate-100 bg-slate-50/50 shrink-0",children:r.jsxs("p",{className:"text-[10px] text-slate-400 text-center leading-relaxed",children:["路径基于本地「网盘同步文件/对外汉语」目录",r.jsx("br",{}),"点复制按钮获取完整路径，在 Finder 中前往"]})})]})}function ou({kb:s,studentName:e,profile:t,pinnedPaths:n,recentMaterials:a="",onTogglePin:i,onPick:o,onClose:l}){var y;const[c,u]=x.useState(""),[d,h]=x.useState(""),[m,w]=x.useState(((y=t==null?void 0:t.tracks)==null?void 0:y[0])||""),j=c.trim()!==""||d!==""||m!=="",T=x.useMemo(()=>Yr(s,t,a,new Set,50),[s,t,a]),k=x.useMemo(()=>Jr(s,{q:c.trim(),audience:d,category:m,limit:150}),[s,c,d,m]),f=v=>{o(v)};return r.jsx("div",{className:"fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-[60] flex items-end sm:items-center justify-center p-4",onClick:l,children:r.jsxs("div",{className:"bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl shadow-teal-900/10 overflow-hidden flex flex-col max-h-[85vh] border border-white/50",onClick:v=>v.stopPropagation(),children:[r.jsxs("div",{className:"px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0",children:[r.jsxs("div",{children:[r.jsx("h3",{className:"text-xl font-semibold text-slate-800",children:"📚 从资料库挑选"}),r.jsxs("p",{className:"text-sm text-slate-500 mt-0.5",children:["为 ",r.jsx("span",{className:"text-teal-700 font-medium",children:e})," 选择教材资料，选中后自动填入"]})]}),r.jsx("button",{onClick:l,className:"text-slate-400 hover:text-slate-600 p-2.5 rounded-full hover:bg-slate-50 transition-colors",children:r.jsx(pa,{className:"w-5 h-5"})})]}),r.jsxs("div",{className:"p-6 overflow-y-auto flex-1 bg-slate-50/50 space-y-4",children:[r.jsx(Xr,{kb:s,q:c,setQ:u,audience:d,setAudience:h,category:m,setCategory:w}),j?r.jsxs(r.Fragment,{children:[r.jsxs("p",{className:"text-xs text-slate-400",children:["搜索结果 ",k.length," 个"]}),r.jsxs("div",{className:"space-y-2",children:[k.map(v=>r.jsx(ht,{kb:s,file:v,pinned:n.has(v.p),onTogglePin:i,onPick:f},v.p)),k.length===0&&r.jsx("div",{className:"text-center py-12 text-slate-400 text-sm",children:"没有找到匹配的资料，试试其他关键词或清空筛选"})]})]}):r.jsx(r.Fragment,{children:T.length>0?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-teal-700",children:[r.jsx(ys,{className:"w-3.5 h-3.5"}),"按 ",e," 的档案与近期记录自动推荐（人群 / 课程 / 标签 / 最近在用）"]}),r.jsx("div",{className:"space-y-2",children:T.slice(0,50).map(({file:v,reasons:q})=>r.jsx(ht,{kb:s,file:v,reasons:q,pinned:n.has(v.p),onTogglePin:i,onPick:f},v.p))})]}):r.jsxs("div",{className:"text-center py-10 text-slate-400 text-sm space-y-2",children:[r.jsxs("p",{children:["还没有为 ",e," 设置学生档案"]}),r.jsx("p",{className:"text-xs",children:"到「工作台」给学生设置人群和课程分类后，这里会自动推荐匹配的资料；现在也可以直接搜索全库"})]})})]}),r.jsx("div",{className:"p-4 border-t border-slate-100 bg-white text-center shrink-0",children:r.jsxs("p",{className:"text-[11px] text-slate-400",children:["资料库共 ",s.files.length," 个文件 · 路径基于本地「网盘同步文件/对外汉语」目录，复制路径后可在 Finder 打开"]})})]})})}const Ct="https://chinese-game-studio-production.up.railway.app".replace(/\/$/,""),lu="43198990017fb28af49d2f60c215caf258665318e2be653c",Un="dora_booking_admin_token",cu={awaiting_teacher:{label:"待你最终确认",cls:"bg-amber-100 text-amber-800"},awaiting_payment:{label:"待付款",cls:"bg-slate-100 text-slate-600"},pending_payment:{label:"待付款",cls:"bg-slate-100 text-slate-600"},confirmed:{label:"已确认",cls:"bg-teal-100 text-teal-800"},needs_reschedule:{label:"已建议改期",cls:"bg-orange-100 text-orange-800"},cancelled:{label:"已取消",cls:"bg-slate-100 text-slate-400"}};function ls(s){return new Intl.DateTimeFormat("zh-CN",{timeZone:"Asia/Shanghai",month:"numeric",day:"numeric",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date(s))+" 北京时间"}function Fn(s,e){if(!e)return"";try{return new Intl.DateTimeFormat("en-GB",{timeZone:e,weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date(s))+` (${e})`}catch{return""}}function du({events:s}){const[e,t]=x.useState([]),[n,a]=x.useState([]),[i,o]=x.useState(!0),[l,c]=x.useState(null),[u,d]=x.useState(()=>lu),[h,m]=x.useState(""),[w,j]=x.useState("action"),[T,k]=x.useState(null),[f,y]=x.useState(null),[v,q]=x.useState(null),[E,ee]=x.useState(""),[K,C]=x.useState(""),S=x.useCallback(async()=>{try{const p=u?{Authorization:`Bearer ${u}`}:{},H=await fetch(`${Ct}/api/admin/bookings`,{headers:p});if(!H.ok){const te=await H.json().catch(()=>({}));throw new Error(te.error||`HTTP ${H.status}`)}const J=await H.json();t(J.bookings||[]);const X=await fetch(`${Ct}/api/admin/learning-needs`,{headers:p}).catch(()=>null);if(X&&X.ok){const te=await X.json().catch(()=>({}));a(te.needs||[])}c(null)}catch(p){c(p.message||"无法连接订课后端")}finally{o(!1)}},[u]);x.useEffect(()=>{S();const p=setInterval(S,2e4);return()=>clearInterval(p)},[S]);const z=p=>p?typeof p=="number"?p:p instanceof Date?p.getTime():p.dateTime?new Date(p.dateTime).getTime():p.date?new Date(p.date+"T00:00:00+08:00").getTime():new Date(p).getTime():0,V=p=>{const H=p.start,J=p.start+(p.duration||60)*6e4;return s.find(X=>{const te=z(X.start),F=z(X.end);return te<J&&F>H})},le=async(p,H,J={})=>{k(p),y(null);try{const X=await fetch(`${Ct}/api/admin/bookings/${p}/${H}`,{method:"POST",headers:Object.assign({"Content-Type":"application/json"},u?{Authorization:`Bearer ${u}`}:{}),body:JSON.stringify(J)}),te=await X.json().catch(()=>({}));if(!X.ok)throw new Error(te.error||"操作失败");y(H==="confirm"?"已确认订课，系统已发确认邮件与日历链接给学生。":H==="suggest-reschedule"?"已发送改期建议邮件给学生（付款可沿用）。":"已取消该订单。"),q(null),ee(""),C(""),await S()}catch(X){y("操作失败："+(X.message||"未知错误"))}finally{k(null)}},D=e.filter(p=>p.status==="awaiting_teacher"),B=w==="action"?e.filter(p=>["awaiting_teacher","needs_reschedule","confirmed"].includes(p.status)):e,R=p=>{const H=V(p);return H?`Sorry, that time clashes with another commitment (${H.summary||"another lesson"}). Could you pick another open slot? Your payment will be carried over.`:""},Le=p=>{q(p.id),ee(R(p)),C("")};return r.jsxs("main",{className:"max-w-6xl mx-auto px-4 py-8",children:[r.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6",children:[r.jsxs("div",{children:[r.jsx("h1",{className:"text-2xl font-bold text-slate-800",children:"订课管理"}),r.jsx("p",{className:"text-sm text-slate-500 mt-1",children:"学生付款后由你做最终确认。每 20 秒自动刷新，无需手动。"})]}),r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold",children:[r.jsx(je,{className:"w-4 h-4"})," 待确认 ",D.length]}),r.jsxs("button",{onClick:S,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-600 hover:bg-slate-50",children:[r.jsx(Ws,{className:`w-4 h-4 ${i?"animate-spin":""}`})," 刷新"]})]})]}),f&&r.jsx("div",{className:"mb-4 px-4 py-3 rounded-xl bg-teal-50 text-teal-800 text-sm border border-teal-100",children:f}),l&&r.jsxs("div",{className:"mb-4 px-4 py-3 rounded-xl bg-orange-50 text-orange-800 text-sm border border-orange-100",children:["无法连接订课后端（",l,"）。后端地址 ",r.jsx("code",{children:Ct}),"；若提示未授权，请在下方填写管理员令牌。"]}),(!u||/Admin token required|401/i.test(l||""))&&r.jsxs("form",{className:"mb-4 px-4 py-3 rounded-xl bg-white border border-slate-200 flex flex-wrap items-end gap-3",onSubmit:p=>{p.preventDefault();const H=h.trim();H&&(localStorage.setItem(Un,H),d(H),m(""))},children:[r.jsxs("label",{className:"flex-1 min-w-[220px] text-sm text-slate-600",children:[r.jsx("span",{className:"block font-medium mb-1",children:"管理员令牌（只需填一次，保存在本机浏览器）"}),r.jsx("input",{type:"password",value:h,onChange:p=>m(p.target.value),placeholder:"与订课后端 ADMIN_TOKEN 一致",className:"w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"})]}),r.jsx("button",{type:"submit",className:"px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-700",children:"保存并连接"}),u&&r.jsx("button",{type:"button",onClick:()=>{localStorage.removeItem(Un),d("")},className:"px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-slate-800",children:"清除令牌"})]}),r.jsxs("div",{className:"flex gap-2 mb-5",children:[r.jsx("button",{onClick:()=>j("action"),className:`px-3 py-1.5 rounded-lg text-sm font-medium ${w==="action"?"bg-teal-600 text-white":"bg-slate-100 text-slate-600"}`,children:"待处理 / 已确认"}),r.jsxs("button",{onClick:()=>j("all"),className:`px-3 py-1.5 rounded-lg text-sm font-medium ${w==="all"?"bg-teal-600 text-white":"bg-slate-100 text-slate-600"}`,children:["全部订单 (",e.length,")"]})]}),!i&&B.length===0&&r.jsx("div",{className:"bg-white rounded-2xl border border-slate-100 p-10 text-center text-slate-400 text-sm",children:"暂无订单。"}),r.jsx("div",{className:"space-y-4",children:B.map(p=>{var g,_,P,M,W,se,ye,ae;const H=V(p),J=cu[p.status]||{label:p.status,cls:"bg-slate-100 text-slate-600"},X=Fn(p.start,p.timezone),te=p.suggestedStart?Fn(p.suggestedStart,p.timezone)||ls(p.suggestedStart):"",F=n.find(ce=>ce.email&&ce.email.toLowerCase()===(p.email||"").toLowerCase());return r.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 shadow-sm p-5",children:[r.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-3",children:[r.jsxs("div",{children:[r.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[r.jsx("span",{className:"text-lg font-bold text-slate-800",children:p.name}),r.jsxs("span",{className:"text-xs text-slate-400",children:["#",p.id]}),r.jsx("span",{className:`text-xs font-semibold px-2.5 py-1 rounded-full ${J.cls}`,children:J.label}),p.status==="awaiting_teacher"&&r.jsx("span",{className:"text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700",children:"已标记付款"})]}),r.jsxs("div",{className:"text-sm text-slate-600 mt-1",children:[p.language==="cantonese"?"粵語":"普通话"," · ",p.lessonType==="trial"?"30 分钟试听":`${p.duration||60} 分钟正课`," · ",p.currency||"USD"," ",p.price||"—"]}),r.jsxs("div",{className:"text-sm text-slate-500 mt-1",children:[p.email," · 母语 ",p.nativeLang||"—"," · 第二语言 ",p.secondLang||"—"]})]}),r.jsxs("div",{className:"text-right",children:[r.jsx("div",{className:"text-base font-bold text-teal-800",children:ls(p.start)}),X&&r.jsxs("div",{className:"text-xs text-slate-500 mt-0.5",children:["学生端：",X]})]})]}),p.note&&r.jsxs("div",{className:"mt-3 text-sm text-slate-600 bg-slate-50 rounded-xl px-3 py-2",children:["学生备注：",p.note]}),F&&r.jsxs("div",{className:"mt-3 text-sm text-teal-900 bg-teal-50 rounded-xl px-4 py-3",children:[r.jsx("div",{className:"font-semibold mb-1.5",children:"Learning needs · 学生学习需求"}),r.jsxs("div",{className:"flex flex-wrap gap-x-4 gap-y-1 text-xs leading-6",children:[r.jsxs("span",{children:["目标语言：",F.language||"—"]}),r.jsxs("span",{children:["目标：",F.goal||"—"]}),r.jsxs("span",{children:["每月课时：",F.lessonsPerMonth??"—"]}),r.jsxs("span",{children:["当前水平：",F.level||"—"]})]}),(((g=F.focus)==null?void 0:g.length)||((_=F.days)==null?void 0:_.length)||((P=F.times)==null?void 0:P.length))&&r.jsxs("div",{className:"flex flex-wrap gap-x-4 gap-y-1 text-xs leading-6 mt-1 text-teal-800",children:[(M=F.focus)!=null&&M.length?r.jsxs("span",{children:["专注：",F.focus.join(" / ")]}):null,(W=F.days)!=null&&W.length?r.jsxs("span",{children:["可上课日：",F.days.join(" / ")]}):null,(se=F.times)!=null&&se.length?r.jsxs("span",{children:["偏好时段：",F.times.join(" / "),"（",F.timezone||"当地时区","）"]}):null]}),(F.nativeLang||((ye=F.interests)==null?void 0:ye.length)||F.notes)&&r.jsxs("div",{className:"flex flex-wrap gap-x-4 gap-y-1 text-xs leading-6 mt-1 text-teal-800",children:[F.nativeLang?r.jsxs("span",{children:["母语：",F.nativeLang]}):null,(ae=F.interests)!=null&&ae.length?r.jsxs("span",{children:["兴趣：",F.interests.join(" / ")]}):null,F.notes?r.jsxs("span",{children:["补充：",F.notes]}):null]})]}),H&&p.status!=="cancelled"&&p.status!=="confirmed"&&r.jsxs("div",{className:"mt-3 flex items-start gap-2 text-sm text-orange-800 bg-orange-50 rounded-xl px-3 py-2",children:[r.jsx(od,{className:"w-4 h-4 mt-0.5 shrink-0"}),r.jsxs("span",{children:["与日历冲突：",r.jsx("b",{children:H.summary||"已有日程"}),"（",ls(z(H.start)),"）。建议点「建议改期」并向学生说明。"]})]}),p.status==="needs_reschedule"&&r.jsxs("div",{className:"mt-3 text-sm text-orange-800 bg-orange-50 rounded-xl px-3 py-2",children:["已发改期建议",p.suggestedStart?`（建议 ${te}）`:"","：",p.rejectReason]}),p.status==="awaiting_teacher"&&v!==p.id&&r.jsxs("div",{className:"mt-4 flex flex-wrap gap-2",children:[r.jsxs("button",{disabled:T===p.id,onClick:()=>le(p.id,"confirm"),className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-50",children:[r.jsx(ft,{className:"w-4 h-4"})," 确认订课时间"]}),r.jsxs("button",{disabled:T===p.id,onClick:()=>Le(p),className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 text-amber-800 text-sm font-semibold hover:bg-amber-200 disabled:opacity-50",children:[r.jsx(uu,{})," 建议更换时间"]}),r.jsxs("button",{disabled:T===p.id,onClick:()=>{window.confirm("确定取消该订单？")&&le(p.id,"cancel")},className:"inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-500 text-sm hover:bg-slate-200 disabled:opacity-50",children:[r.jsx(Mc,{className:"w-4 h-4"})," 取消"]}),r.jsxs("span",{className:"inline-flex items-center gap-1 text-xs text-slate-400 ml-auto",children:[r.jsx(Gc,{className:"w-3.5 h-3.5"})," 请先在邮箱核对该笔到账通知"]})]}),v===p.id&&r.jsxs("div",{className:"mt-4 bg-amber-50 rounded-xl p-4 space-y-3",children:[r.jsx("div",{className:"text-sm font-semibold text-amber-900",children:"给学生的改期说明（会写进邮件）"}),r.jsx("textarea",{value:E,onChange:ce=>ee(ce.target.value),rows:3,placeholder:"例如：该时段已有其他安排，请另选时间，付款可沿用。",className:"w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-300"}),r.jsx("div",{className:"text-xs text-slate-500",children:"可选：建议一个具体时间（北京时间，格式如 2026-12-28T14:00）"}),r.jsx("input",{type:"datetime-local",value:K,onChange:ce=>C(ce.target.value),className:"rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm text-slate-800"}),r.jsxs("div",{className:"flex gap-2",children:[r.jsx("button",{disabled:T===p.id||!E.trim(),onClick:()=>le(p.id,"suggest-reschedule",{reason:E.trim(),suggestedStart:K?new Date(K+":00+08:00").getTime():null}),className:"px-4 py-2 rounded-xl bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 disabled:opacity-50",children:"发送改期建议"}),r.jsx("button",{onClick:()=>{q(null),ee(""),C("")},className:"px-4 py-2 rounded-xl bg-white text-slate-600 text-sm",children:"返回"})]})]}),p.status==="confirmed"&&r.jsxs("div",{className:"mt-3 flex items-center gap-3 text-xs text-teal-700",children:[r.jsx(ft,{className:"w-4 h-4"}),r.jsx("span",{children:"已发确认邮件，课前 8 小时与 1 小时自动提醒"}),p.googleCalendarUrl&&r.jsxs("a",{href:p.googleCalendarUrl,target:"_blank",rel:"noopener",className:"inline-flex items-center gap-1 underline",children:["日历 ",r.jsx($c,{className:"w-3 h-3"})]})]})]},p.id)})})]})}function uu(){return r.jsxs("svg",{className:"w-4 h-4",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),r.jsx("path",{d:"M16 2v4M8 2v4M3 10h18M12 14v3l2 1"})]})}function hu(s){let e=!1;const t={};for(const[n,a]of Object.entries(s)){let i=a.audience;const o=a.subAudience;i==="粤语"&&o?(i=o==="幼儿粤语"?"少儿粤语":"成人粤语",e=!0):i==="粤语"&&!o&&(i="成人粤语",e=!0),o&&(e=!0),t[n]={...a,audience:i,subAudience:void 0}}return{profiles:t,changed:e}}function mu(){const[s,e]=x.useState(!0),[t,n]=x.useState(null),[a,i]=x.useState(!1),[o,l]=x.useState(!0),[c,u]=x.useState(null),[d,h]=x.useState([]),[m,w]=x.useState({entries:{}}),[j,T]=x.useState(null),[k,f]=x.useState(!1),[y,v]=x.useState(new Date),[q,E]=x.useState(()=>new Date),ee=x.useRef(null),[K,C]=x.useState("timeline"),[S,z]=x.useState(null),[V,le]=x.useState(!1),[D,B]=x.useState(null),[R,Le]=x.useState(null),[p,H]=x.useState({}),[J,X]=x.useState({}),[te,F]=x.useState([]),[g,_]=x.useState({}),[P,M]=x.useState({saving:!1,savedAt:null,error:null}),[W,se]=x.useState(null),[ye,ae]=x.useState(null),[ce,$e]=x.useState([]),[St,nt]=x.useState(new Set),zs=x.useRef(!1),U=x.useRef({entries:{},studentProfiles:{},whiteboards:{},blockedStudentNames:[],colorCategoryMap:{}});x.useEffect(()=>{U.current={entries:m.entries||{},studentProfiles:p,whiteboards:J,blockedStudentNames:te,colorCategoryMap:g}},[m,p,J,te,g]),x.useEffect(()=>{bd().then(B).catch(b=>console.warn("资料库索引加载失败:",b))},[]),x.useEffect(()=>{const b=uc((N,A)=>{n(N),e(!1),rt()},()=>{e(!0),l(!1)});return()=>b()},[]),x.useEffect(()=>{if(s)return;const b=()=>{const N=new Date;N.setHours(24,0,0,0);const A=N.getTime()-Date.now();ee.current=window.setTimeout(()=>{E(new Date),rt({silent:!0}),b()},A)};return b(),()=>{ee.current&&window.clearTimeout(ee.current)}},[s]);const rt=async(b={})=>{b.silent||l(!0),T(null),f(!1);try{const N=q,A=Hs(vc(N,6)),L=Br(Bs(N,3)),[re,O]=await Promise.all([fc(A,L),pc()]);let ie=O.entries||{},Q=O.studentProfiles||{},de=O.whiteboards||{};const en=re.items||[],Yt=vu(ie,en);Yt.changed&&(ie=Yt.entries);const Xt=hu(Q);Xt.changed&&(Q=Xt.profiles);const at=sn({studentProfiles:Q,entries:ie,whiteboards:de});if(at.changed&&(Q=at.studentProfiles,ie=at.entries,de=at.whiteboards),h(en),w({entries:ie}),H(Q),X(de),F(O.blockedStudentNames||[]),_(O.colorCategoryMap||{}),u(new Date),Yt.changed||Xt.changed||at.changed)try{await ge({entries:ie,studentProfiles:Q,whiteboards:de,blockedStudentNames:O.blockedStudentNames||[],colorCategoryMap:O.colorCategoryMap||{}}),console.log("Rebuilt/migrated/merged student data and saved.")}catch(da){console.error("Failed to save rebuilt/migrated student data",da)}}catch(N){console.error("Error loading data:",N),f(N instanceof $s||(N==null?void 0:N.message)==="No access token"),T(N.message||"Failed to load data. Please ensure Google Calendar and Drive APIs are enabled in your Google Cloud Project.")}finally{b.silent||l(!1)}},ea=async()=>{const b=sn({studentProfiles:U.current.studentProfiles,entries:U.current.entries,whiteboards:U.current.whiteboards}),N=Object.entries(b.aliases).filter(([A,L])=>A!==L).length;if(ae({changed:b.changed,count:N}),b.changed){H(b.studentProfiles),w({entries:b.entries}),X(b.whiteboards);try{await ge({entries:b.entries,studentProfiles:b.studentProfiles,whiteboards:b.whiteboards,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap})}catch(A){console.error("Failed to save merged student data",A)}}window.setTimeout(()=>ae(null),4e3)},Gs=async b=>{if(!window.confirm(`确定删除学生「${b}」吗？
将同时移除其档案、所有课程记录与白板关联，并永久从名单中屏蔽（含日历课程），此操作无法撤销。`))return;const N={...p};Object.keys(N).forEach(O=>{Z(O)===b&&delete N[O]});const A={...m.entries};Object.keys(A).forEach(O=>{Z(A[O].studentName)===b&&delete A[O]});const L={...J};Object.keys(L).forEach(O=>{Z(L[O].studentName)===b&&(L[O]={...L[O],studentName:""})});const re=Array.from(new Set([...te,b]));H(N),w({entries:A}),X(L),F(re);try{await ge({entries:A,studentProfiles:N,whiteboards:L,blockedStudentNames:re,colorCategoryMap:U.current.colorCategoryMap})}catch(O){console.error("Failed to delete student",O),alert("删除失败，请重试。")}},Ks=()=>{const b=md({studentProfiles:p,entries:m.entries||{},whiteboards:J});nt(new Set),$e(b)},ta=async b=>{const N=b.canonical,A={...p};A[b.raw]&&delete A[b.raw];const L={...m.entries};Object.keys(L).forEach(O=>{Z(L[O].studentName)===N&&(L[O]={...L[O],studentName:""})});const re={...J};Object.keys(re).forEach(O=>{re[O].studentName&&Z(re[O].studentName)===N&&(re[O]={...re[O],studentName:""})}),H(A),w({entries:L}),X(re),$e(O=>O.filter(ie=>!(ie.raw===b.raw&&ie.source===b.source)));try{await ge({entries:L,studentProfiles:A,whiteboards:re,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap})}catch(O){console.error("Failed to clear orphan",O)}},sa=async(b,N)=>{const A={...g,[b]:N};_(A);try{await ge({entries:U.current.entries,studentProfiles:U.current.studentProfiles,whiteboards:U.current.whiteboards,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:A})}catch(L){console.error("Failed to save color category map",L)}};x.useEffect(()=>{zs.current||Object.keys(p).length===0&&Object.keys(m.entries||{}).length===0&&Object.keys(J).length===0||(zs.current=!0,Ks())},[p,m,J]);const qs=x.useRef(void 0),Js=b=>{H(b),window.clearTimeout(qs.current),qs.current=window.setTimeout(async()=>{try{await ge({entries:U.current.entries,studentProfiles:b,whiteboards:U.current.whiteboards,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap})}catch(N){console.error("Failed to save student profiles",N)}},1200)},Ys=x.useRef(void 0),Xs=b=>{X(b),M({saving:!0,savedAt:null,error:null}),window.clearTimeout(Ys.current),Ys.current=window.setTimeout(async()=>{try{await ge({entries:U.current.entries,studentProfiles:U.current.studentProfiles,whiteboards:b,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap}),M({saving:!1,savedAt:Date.now(),error:null})}catch(N){console.error("Failed to save whiteboards",N),M({saving:!1,savedAt:null,error:"保存失败，请检查网络后重试"})}},1500)},na=async b=>{const N=$(b.date),A={...m.entries||{}};let L=null;for(const[Q,de]of Object.entries(A))if(de.studentName&&b.studentName&&de.studentName===b.studentName&&He($(de.date),N)){L=Q;break}const O=b.pages.map(Q=>Q.items.filter(de=>de.kind==="text").map(de=>de.text).filter(Boolean).join(" ／ ")).filter(Boolean).join(`
`),ie=`【白板 · ${b.title}】(${Hn(b)})
${O}`;if(L){const Q=A[L];A[L]={...Q,notes:(Q.notes?Q.notes+`

`:"")+ie,updatedAt:Date.now()}}else{const Q=b.courseEventId||"wb-"+b.id;A[Q]={id:Q,eventId:b.courseEventId||Q,studentName:b.studentName||"未命名",date:b.date,focus:"",homework:"",nextPlan:"",notes:ie,updatedAt:Date.now()}}w(Q=>({...Q,entries:A}));try{await ge({entries:A,studentProfiles:U.current.studentProfiles,whiteboards:U.current.whiteboards,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap}),alert("已把白板内容存入当天日志（備註）。可在「Students / Timeline」查看。")}catch(Q){console.error("Failed to insert whiteboard into journal",Q),alert("存入日志失败，请检查网络后重试。")}},ra=b=>{var ie;const N="wb_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7),A=new Date,L=p[b],re=L&&((ie=L.audience)!=null&&ie.includes("粤语")||L.language==="粤语")?"cantonese":"mandarin",O={id:N,title:`${b} - ${ne(A,"yyyy-MM-dd")}`,studentName:b,date:A.toISOString(),langMode:re,cantoRoman:"yale",display:"both",rubyScale:.6,charGap:.15,pages:[{id:"p_"+Date.now().toString(36),items:[]}],createdAt:Date.now(),updatedAt:Date.now()};Xs({...J,[N]:O}),se(N),C("whiteboard")},Qs=x.useMemo(()=>hd({studentProfiles:p,entries:m.entries||{},events:d,whiteboards:J,getEventStudentName:tt,blocked:te}),[p,m,d,J,te]),Jt=x.useMemo(()=>Qs.map(b=>b.name).sort((b,N)=>b.localeCompare(N,"zh")),[Qs]),Zs=async b=>{if(!window.confirm("确定要删除这条课程记录吗？此操作无法撤销。"))return;const N={...m.entries};delete N[b];const A={entries:N,studentProfiles:U.current.studentProfiles,whiteboards:U.current.whiteboards,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap};try{await ge(A),w({entries:N})}catch(L){console.error("Failed to delete entry",L),alert("删除失败，请重试。")}},aa=(b,N)=>{var re;const A=((re=p[b])==null?void 0:re.pinnedFiles)||[],L=A.includes(N)?A.filter(O=>O!==N):[...A,N];Js({...p,[b]:{...p[b]||{},pinnedFiles:L,updatedAt:Date.now()}})},ia=async()=>{i(!0);try{const b=await $r();b&&(n(b.user),e(!1),rt())}catch(b){console.error("Login failed",b)}finally{i(!1)}},oa=async()=>{await mc(),e(!0),n(null)},la=async()=>{i(!0);try{await hc(),f(!1),await rt()}catch(b){console.error("Reconnect failed",b)}finally{i(!1)}},ca=async()=>{l(!0),await rt()};return s?r.jsx("div",{className:"min-h-screen flex items-center justify-center bg-[#f4f9f6]",children:r.jsxs("div",{className:"bg-white p-10 rounded-3xl shadow-xl shadow-teal-100/50 border border-teal-50 max-w-sm w-full text-center",children:[r.jsx("div",{className:"w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6",children:r.jsx("span",{className:"text-4xl",children:"👩🏻‍🏫"})}),r.jsx("h1",{className:"text-2xl font-semibold text-slate-800 mb-2",children:"Teaching Journal"}),r.jsx("p",{className:"text-slate-500 mb-8 text-sm",children:"Sign in to sync your Google Calendar and Drive."}),r.jsx("button",{onClick:ia,disabled:a,className:"w-full flex items-center justify-center gap-3 bg-teal-600 text-white py-3.5 rounded-xl hover:bg-teal-700 transition-colors shadow-sm disabled:opacity-50 font-medium",children:a?"Signing in...":"Sign in with Google"})]})}):r.jsxs("div",{className:"min-h-screen bg-[#f4f9f6] text-slate-800 font-sans selection:bg-teal-100 selection:text-teal-900",children:[r.jsx("header",{className:"bg-white/80 backdrop-blur-md border-b border-teal-100/50 sticky top-0 z-10",children:r.jsxs("div",{className:"max-w-5xl mx-auto px-4 h-16 flex items-center justify-between",children:[r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsx("div",{className:"w-8 h-8 bg-teal-50 text-teal-600 rounded-lg flex items-center justify-center",children:r.jsx("span",{className:"text-xl",children:"👩🏻‍🏫"})}),r.jsx("h1",{className:"text-lg font-semibold text-slate-800",children:"Dora's Journal"})]}),r.jsxs("div",{className:"flex items-center gap-4",children:[r.jsx("button",{onClick:ca,title:"手动刷新",className:"p-2 text-slate-400 hover:text-teal-600 rounded-full hover:bg-teal-50 transition-colors",children:r.jsx(Ws,{className:"w-4 h-4"})}),r.jsxs("div",{className:"hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50/60 border border-teal-100 text-[11px] text-teal-700",children:[r.jsx("span",{className:"relative flex h-1.5 w-1.5",children:r.jsx("span",{className:"relative inline-flex rounded-full h-1.5 w-1.5 bg-teal-500"})}),"每日 0 点滚动更新",c&&r.jsxs("span",{className:"text-teal-500/70",children:["· 数据更新于 ",ne(c,"MM/dd HH:mm")]})]}),r.jsxs("div",{className:"flex items-center bg-slate-100 p-1 rounded-lg",children:[r.jsx("button",{onClick:()=>C("timeline"),className:`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${K==="timeline"?"bg-white text-teal-700 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:"Timeline"}),r.jsx("button",{onClick:()=>C("students"),className:`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${K==="students"?"bg-white text-teal-700 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:"Students"}),r.jsxs("button",{onClick:()=>C("workbench"),className:`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${K==="workbench"?"bg-white text-teal-700 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:[r.jsx(bt,{className:"w-3.5 h-3.5"}),"工作台"]}),r.jsxs("button",{onClick:()=>C("whiteboard"),className:`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${K==="whiteboard"?"bg-white text-teal-700 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:[r.jsx(Et,{className:"w-3.5 h-3.5"}),"白板"]}),r.jsxs("button",{onClick:()=>C("bookings"),className:`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${K==="bookings"?"bg-white text-teal-700 shadow-sm":"text-slate-500 hover:text-slate-700"}`,children:[r.jsx(ws,{className:"w-3.5 h-3.5"}),"订课管理"]})]}),r.jsxs("button",{onClick:oa,className:"text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1.5 transition-colors font-medium",children:[r.jsx(Vc,{className:"w-4 h-4"})," Sign out"]})]})]})}),K==="bookings"?r.jsx(du,{events:d}):K==="whiteboard"?r.jsx(ga,{events:d,profiles:p,students:Jt,whiteboards:J,onWhiteboardsChange:Xs,saveState:P,onInsertToJournal:na,openDocId:W}):K==="workbench"?r.jsx("main",{className:"max-w-7xl mx-auto px-4 py-8",children:D?r.jsx(Zd,{kb:D,events:d,journalData:m,profiles:p,whiteboards:J,students:Jt,onProfilesChange:Js,onSelectEvent:z,onDeleteEntry:Zs,onOpenWhiteboard:b=>{se(b),C("whiteboard")},onCreateWhiteboardForStudent:ra,onGoWhiteboard:()=>C("whiteboard"),onMergeDuplicateStudents:ea,onCheckStudents:Ks,onDeleteStudent:Gs,mergeStatus:ye,isPersonalEvent:Me,isEvelynEvent:Re,blockedStudents:te}):r.jsxs("div",{className:"animate-pulse space-y-4",children:[r.jsx("div",{className:"bg-white h-24 rounded-3xl border border-teal-100/50"}),r.jsx("div",{className:"bg-white h-96 rounded-3xl border border-teal-100/50"})]})}):r.jsx("main",{className:"max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8",children:K==="timeline"?r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"lg:col-span-12",children:r.jsx(ku,{events:d,journalData:m,now:q})}),r.jsxs("div",{className:"lg:col-span-8 space-y-6",children:[r.jsxs("div",{className:"flex items-center justify-between mb-8",children:[r.jsx("h2",{className:"text-2xl font-semibold text-slate-800",children:"Timeline"}),r.jsxs("div",{className:"flex items-center gap-3 bg-white border border-teal-100/50 rounded-full p-1 shadow-sm",children:[r.jsx("button",{onClick:()=>v(Xe(y,1)),className:"p-1.5 hover:bg-teal-50 rounded-full transition-colors text-slate-600",children:r.jsx(Ec,{className:"w-5 h-5"})}),r.jsx("button",{onClick:()=>v(new Date),className:"px-2.5 py-1 text-xs font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-full transition-colors",children:"Today"}),r.jsx("span",{className:"text-sm font-medium w-32 text-center text-slate-700",children:ne(y,"MMM d, yyyy")}),r.jsx("button",{onClick:()=>v(Fs(y,1)),className:"p-1.5 hover:bg-teal-50 rounded-full transition-colors text-slate-600",children:r.jsx(Hr,{className:"w-5 h-5"})})]})]}),j?r.jsxs("div",{className:"bg-red-50 border border-red-100 p-6 rounded-3xl text-red-800 shadow-sm",children:[r.jsxs("h3",{className:"font-medium text-lg mb-2 flex items-center gap-2",children:[r.jsx(mt,{className:"w-5 h-5"})," Failed to Load Data"]}),r.jsx("p",{className:"text-sm leading-relaxed mb-4",children:j}),k&&r.jsx("button",{onClick:la,disabled:a,className:"mb-4 inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2.5 rounded-xl hover:bg-teal-700 transition-colors text-sm font-medium disabled:opacity-50",children:a?"正在重新连接…":"重新连接 Google（无需重新登录）"}),r.jsxs("div",{className:"bg-white/60 p-4 rounded-xl text-sm border border-red-100/50",children:[r.jsx("strong",{children:"Troubleshooting Steps:"}),r.jsxs("ol",{className:"list-decimal pl-5 mt-2 space-y-1.5 marker:text-red-400 text-red-900/80",children:[r.jsxs("li",{children:["Go to ",r.jsx("a",{href:"https://console.cloud.google.com/",target:"_blank",rel:"noreferrer",className:"underline font-medium",children:"Google Cloud Console"}),"."]}),r.jsxs("li",{children:["Select your project ",r.jsx("strong",{children:"teaching-journal-for-dora"}),"."]}),r.jsxs("li",{children:["Search for ",r.jsx("strong",{children:'"Google Calendar API"'})," and enable it."]}),r.jsxs("li",{children:["Search for ",r.jsx("strong",{children:'"Google Drive API"'})," and enable it."]}),r.jsx("li",{children:`Make sure your Google account is added as a Test User in "OAuth consent screen" if it's still in Testing mode.`}),r.jsx("li",{children:"Try signing out and signing in again."})]})]})]}):o?r.jsx("div",{className:"animate-pulse space-y-4",children:[1,2,3].map(b=>r.jsx("div",{className:"bg-white h-32 rounded-3xl border border-teal-100/50"},b))}):r.jsx(pu,{events:d,currentDate:y,journalData:m,onSelectEvent:z,colorCategoryMap:g,onSetColorCategory:sa})]}),r.jsx("div",{className:"lg:col-span-4 space-y-6",children:r.jsx(fu,{events:d,now:q,colorCategoryMap:g})})]}):r.jsxs("div",{className:"lg:col-span-12 space-y-6",children:[r.jsx(ju,{events:d,studentProfiles:p,now:q,blockedStudents:te}),r.jsx(Iu,{allEntries:m.entries,students:Jt,onDeleteStudent:Gs,onDeleteEntry:Zs})]})}),S&&(()=>{const b=Re(S)?"安安":Z(S.summary||"Student"),N=p[b];return r.jsx(gu,{event:S,existingEntry:m.entries[S.id],allEntries:m.entries,allEvents:d,kb:D,studentName:b,profile:N,pinnedPaths:new Set((N==null?void 0:N.pinnedFiles)||[]),onTogglePin:A=>aa(b,A),onClose:()=>z(null),onSave:async A=>{le(!0);try{const L={entries:{...m.entries,[S.id]:A},studentProfiles:U.current.studentProfiles,whiteboards:U.current.whiteboards,blockedStudentNames:U.current.blockedStudentNames,colorCategoryMap:U.current.colorCategoryMap};await ge(L),w({entries:L.entries}),z(null)}catch(L){console.error("Failed to save",L),alert("Failed to save journal entry.")}finally{le(!1)}},isSaving:V})})(),ce.length>0&&(()=>{const b=ce.filter(N=>!St.has(`${N.raw}::${N.source}`));return b.length===0?null:r.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40",onClick:()=>$e([]),children:r.jsxs("div",{className:"bg-white rounded-3xl shadow-xl max-w-lg w-full max-h-[80vh] flex flex-col",onClick:N=>N.stopPropagation(),children:[r.jsxs("div",{className:"p-5 border-b border-slate-100 flex items-start gap-3",children:[r.jsx("div",{className:"w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center shrink-0",children:r.jsx(mt,{className:"w-5 h-5 text-amber-500"})}),r.jsxs("div",{children:[r.jsx("h3",{className:"text-base font-semibold text-slate-800",children:"学生名单检查"}),r.jsxs("p",{className:"text-xs text-slate-500 mt-0.5",children:["以下名字出现在「",b.map(N=>Dn[N.source]).join(" / "),"」中，但不在统一学生名单里，可能并非真实学生。请确认是否清除。"]})]})]}),r.jsx("div",{className:"p-3 overflow-y-auto space-y-2",children:b.map(N=>r.jsxs("div",{className:"flex items-center justify-between gap-3 bg-slate-50 rounded-xl px-3 py-2.5",children:[r.jsxs("div",{className:"min-w-0",children:[r.jsxs("div",{className:"text-sm font-medium text-slate-800 truncate",children:["「",N.raw,"」"]}),r.jsxs("div",{className:"text-[11px] text-slate-400",children:[Dn[N.source],N.count>1?` ×${N.count}`:"",N.canonical!==N.raw?` · 归一化为「${N.canonical}」`:""]})]}),r.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[r.jsx("button",{onClick:()=>ta(N),className:"px-2.5 py-1.5 text-xs bg-rose-500 text-white rounded-lg hover:bg-rose-600 font-medium transition-colors",children:"删除"}),r.jsx("button",{onClick:()=>nt(A=>new Set(A).add(`${N.raw}::${N.source}`)),className:"px-2.5 py-1.5 text-xs bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 font-medium transition-colors",children:"保留"})]})]},`${N.raw}::${N.source}`))}),r.jsxs("div",{className:"p-4 border-t border-slate-100 flex items-center justify-between gap-3",children:[r.jsxs("span",{className:"text-xs text-slate-400",children:["剩 ",b.length," 项待处理"]}),r.jsx("button",{onClick:()=>$e([]),className:"px-4 py-2 text-xs bg-slate-800 text-white rounded-lg hover:bg-slate-900 font-medium transition-colors",children:"全部保留并关闭"})]})]})})})()]})}function fu({events:s,now:e,colorCategoryMap:t}){const n=e,a=n.getDate()>=10&&n.getDate()<=15,i=x.useMemo(()=>{const l=new Set,c=e.getMonth(),u=e.getFullYear();return s.forEach(d=>{var y;if(!d.start||!d.start.dateTime)return;const h=new Date(d.start.dateTime);if(h.getMonth()!==c||h.getFullYear()!==u||Me(d))return;const m=(d.summary||"").toLowerCase(),w=m.includes("le francais")||m.includes("法语"),j=Re(d),T=((y=d.calendarSummary)==null?void 0:y.toLowerCase().includes("preply"))||m.includes("preply"),k=qr(d,t);if((d.colorId==="5"||d.isPrimaryCalendar)&&k==="work"&&!T&&!j&&!w&&!Vs(d.summary)&&d.summary){const v=tt(d);!Se(v)&&!fe(v)&&l.add(v)}}),Array.from(l)},[s,e,t]),o=x.useMemo(()=>{const l={},c=ds(e,{weekStartsOn:1}),u=An(c,1),d=An(c,2);s.forEach(m=>{if(!m.summary||!m.start.dateTime||Me(m))return;const w=tt(m);if(Se(w)||fe(w))return;l[w]||(l[w]={thisWeek:0,lastWeek:0,twoWeeksAgo:0});const j=$(m.start.dateTime);Rt(j,c)||He(j,c)?l[w].thisWeek++:Rt(j,u)||He(j,u)?l[w].lastWeek++:(Rt(j,d)||He(j,d))&&l[w].twoWeeksAgo++});const h=[];for(const[m,w]of Object.entries(l))w.twoWeeksAgo>0&&w.lastWeek===0&&w.thisWeek===0&&h.push(m);return h},[s,e]);return r.jsxs("div",{className:"bg-white rounded-3xl border border-teal-100/50 p-6 shadow-xl shadow-teal-100/20 sticky top-24",children:[r.jsxs("h3",{className:"font-semibold text-lg mb-5 flex items-center gap-2 text-slate-800",children:[r.jsx(mt,{className:"w-5 h-5 text-teal-500"})," Tasks & Alerts"]}),r.jsxs("div",{className:"space-y-4",children:[a?r.jsxs("div",{className:"p-4 rounded-2xl bg-amber-50/50 border border-amber-100/50",children:[r.jsx("h4",{className:"text-amber-800 font-medium text-sm mb-1",children:"Monthly Billing Reminder"}),r.jsx("p",{className:"text-amber-700/80 text-xs mb-3 leading-relaxed",children:"It's time to send invoices to direct payment students."}),i.length>0?r.jsx("ul",{className:"text-xs text-amber-800/90 space-y-1.5 list-disc pl-4 marker:text-amber-300",children:i.map(l=>r.jsx("li",{children:l},l))}):r.jsx("p",{className:"text-xs text-amber-600/70",children:"No recent direct payment students found in calendar."})]}):r.jsxs("div",{className:"p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3",children:[r.jsx(ft,{className:"w-5 h-5 text-teal-400 shrink-0"}),r.jsxs("div",{children:[r.jsx("h4",{className:"text-slate-700 font-medium text-sm",children:"No pending billing"}),r.jsx("p",{className:"text-slate-500 text-xs mt-1 leading-relaxed",children:"Billing reminder will appear around the 12th of each month."})]})]}),r.jsxs("div",{className:`p-4 rounded-2xl border ${o.length>0?"bg-red-50/50 border-red-100/50":"bg-slate-50 border-slate-100"}`,children:[r.jsx("h4",{className:`font-medium text-sm mb-1 ${o.length>0?"text-red-800":"text-slate-700"}`,children:"Student Volume Check"}),o.length>0?r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"text-red-700/80 text-xs mb-3 leading-relaxed",children:"The following students have had a significant drop in scheduled classes:"}),r.jsx("ul",{className:"text-xs text-red-800/90 space-y-1.5 list-disc pl-4 marker:text-red-300",children:o.map(l=>r.jsx("li",{children:l},l))})]}):r.jsxs("p",{className:"text-slate-500 text-xs flex items-center gap-2 leading-relaxed",children:[r.jsx(ft,{className:"w-4 h-4 text-teal-400"})," All regular student schedules look stable."]})]})]})]})}function pu({events:s,currentDate:e,journalData:t,onSelectEvent:n,colorCategoryMap:a,onSetColorCategory:i}){const[o,l]=x.useState(()=>{const f=typeof window<"u"?window.localStorage.getItem("tl-cat-filter"):null;return f==="work"||f==="personal"?f:"all"}),[c,u]=x.useState(!1);x.useEffect(()=>{window.localStorage.setItem("tl-cat-filter",o)},[o]);const d=["work","personal"],h=f=>qr(f,a),m=s.filter(f=>{if(!f.start.dateTime||Me(f)||Re(f)||(f.summary||"").toLowerCase().includes("安安"))return!1;const y=h(f);if(y==="kids"||y==="life")return!1;const v=$(f.start.dateTime);return He(v,e)}).sort((f,y)=>new Date(f.start.dateTime).getTime()-new Date(y.start.dateTime).getTime()),w=o==="all"?m:m.filter(f=>h(f)===o),j={all:m.length};d.forEach(f=>{j[f]=m.filter(y=>h(y)===f).length});const T=Array.from(new Set(s.map(f=>f.colorId).filter(Boolean)));if(m.length===0)return r.jsx("div",{className:"text-center py-24 bg-white rounded-3xl border border-teal-100/50 border-dashed",children:r.jsx("p",{className:"text-slate-400 font-medium",children:"No classes scheduled for today."})});let k="";return r.jsxs("div",{className:"space-y-6",children:[r.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[["all",...d].map(f=>{const y=o===f,v=f==="all"?"全部":`${Ge[f].emoji} ${Ge[f].label}`;return r.jsxs("button",{onClick:()=>l(f),className:`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${y?"bg-teal-600 text-white border-teal-600":"bg-white text-slate-600 border-slate-200 hover:border-teal-300 hover:text-teal-700"}`,children:[v,r.jsx("span",{className:`ml-1.5 ${y?"text-teal-100":"text-slate-400"}`,children:j[f]??0})]},f)}),r.jsx("button",{onClick:()=>u(f=>!f),className:`ml-auto px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${c?"bg-slate-800 text-white border-slate-800":"bg-white text-slate-500 border-slate-200 hover:text-slate-700"}`,title:"按你在 Google Calendar 里使用的颜色区分工作 / 个人 / 孩子 / 生活",children:"⚙ 颜色分类"})]}),c&&r.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-4 shadow-sm",children:[r.jsx("p",{className:"text-xs text-slate-500 mb-3 leading-relaxed",children:"对应你在 Google Calendar 里给事件设置的颜色。哪一种颜色归错类了，直接改下拉框即可（自动保存）。"}),r.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:[T.length===0&&r.jsx("p",{className:"text-xs text-slate-400",children:"你的日历事件还没有设置过颜色。"}),T.map(f=>{const y=(a==null?void 0:a[f])||Kr[f]||"work";return r.jsxs("div",{className:"flex items-center gap-2.5 bg-slate-50 rounded-xl px-3 py-2",children:[r.jsx("span",{className:"w-4 h-4 rounded-full shrink-0 border border-black/10",style:{background:Gr[f]||"#94a3b8"}}),r.jsx("span",{className:"text-xs text-slate-600 w-16 shrink-0",children:Mn[f]||f}),r.jsx("select",{value:y,onChange:v=>i(f,v.target.value),className:"flex-1 text-xs bg-white border border-slate-200 rounded-lg px-2 py-1 outline-none focus:border-teal-400",children:cd.map(v=>r.jsxs("option",{value:v,children:[Ge[v].emoji," ",Ge[v].label]},v))})]},f)})]})]}),w.length===0&&r.jsx("div",{className:"text-center py-12 bg-white rounded-3xl border border-slate-100 border-dashed",children:r.jsx("p",{className:"text-slate-400 text-sm",children:"这个分类今天没有日程。"})}),w.map(f=>{var le,D;const y=ne($(f.start.dateTime),"EEEE, MMM d"),v=y!==k;k=y;const q=!!t.entries[f.id],E=(f.summary||"").toLowerCase(),ee=E.includes("le francais")||E.includes("法语"),K=Re(f),C=h(f),S=((le=f.calendarSummary)==null?void 0:le.toLowerCase().includes("preply"))||E.includes("preply"),z=(f.colorId==="5"||f.isPrimaryCalendar)&&C==="work"&&!S&&!K&&!ee&&!Vs(f.summary),V=ud(f);return r.jsxs("div",{children:[v&&r.jsx("h3",{className:"text-sm font-medium text-teal-700/60 mb-4 mt-8 uppercase tracking-widest",children:y}),r.jsxs("div",{onClick:()=>n(f),className:`group cursor-pointer bg-white rounded-3xl p-5 border shadow-sm hover:shadow-md transition-all duration-200 flex gap-4 ${q?"border-teal-200 shadow-teal-100/50":"border-slate-100 hover:border-teal-100"}`,children:[r.jsxs("div",{className:"w-16 shrink-0 flex flex-col items-center justify-center text-slate-400",children:[r.jsx("span",{className:"text-sm font-medium text-slate-700",children:ne($(f.start.dateTime),"HH:mm")}),r.jsx("span",{className:"text-xs text-slate-400",children:ne($(f.end.dateTime),"HH:mm")})]}),r.jsxs("div",{className:"flex-1 border-l border-slate-100 pl-5",children:[r.jsxs("div",{className:"flex items-center gap-2.5 mb-1.5 flex-wrap",children:[V&&r.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{background:V},title:`Google 日历颜色：${Mn[f.colorId]||f.colorId}`}),r.jsx("h4",{className:"font-medium text-slate-800 text-base",children:K?"安安":f.summary||"Untitled Event"}),K&&r.jsx("span",{className:"px-2 py-0.5 rounded-md text-[10px] font-medium bg-rose-50 text-rose-600 border border-rose-100/50",children:"安安"}),z&&r.jsx("span",{className:"px-2 py-0.5 rounded-md text-[10px] font-medium bg-amber-50 text-amber-600 border border-amber-100/50",children:"直付"}),((D=f.calendarSummary)==null?void 0:D.toLowerCase().includes("preply"))&&r.jsx("span",{className:"px-2 py-0.5 rounded-md text-[10px] font-medium bg-blue-50 text-blue-600 border border-blue-100/50",children:"Preply"}),C!=="work"&&r.jsxs("span",{className:"px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-50 text-slate-500 border border-slate-200",children:[Ge[C].emoji," ",Ge[C].label]})]}),q?r.jsx("p",{className:"text-sm text-slate-500 line-clamp-1 leading-relaxed",children:t.entries[f.id].focus||"Log completed"}):r.jsx("p",{className:"text-sm text-slate-400 italic",children:"No notes yet"})]}),r.jsx("div",{className:"flex items-center pr-2",children:q?r.jsx(ft,{className:"w-5 h-5 text-teal-400"}):r.jsx("div",{className:"w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors",children:r.jsx(Hr,{className:"w-4 h-4 text-slate-400 group-hover:text-teal-500 transition-colors"})})})]})]},f.id)})]})}function gu({event:s,existingEntry:e,allEntries:t,allEvents:n,onClose:a,onSave:i,isSaving:o,kb:l,studentName:c,profile:u,pinnedPaths:d,onTogglePin:h}){const m=Re(s),w=c||(m?"安安":Z(s.summary||"Student")),[j,T]=x.useState(!1),k=x.useMemo(()=>{const D=Object.values(t||{}).filter(B=>Z(B.studentName)===w&&B.eventId!==s.id&&new Date(B.date)<new Date(s.start.dateTime)).sort((B,R)=>new Date(R.date).getTime()-new Date(B.date).getTime());return D.length>0?D[0]:null},[s,t,w]),[f,y]=x.useState({focus:(e==null?void 0:e.focus)||"",homework:(e==null?void 0:e.homework)||"",nextPlan:(e==null?void 0:e.nextPlan)||"",notes:(e==null?void 0:e.notes)||"",materials:(e==null?void 0:e.materials)!==void 0?e.materials:(k==null?void 0:k.materials)||""}),{isListening:v,transcript:q,startListening:E,stopListening:ee,setTranscript:K}=fd(),[C,S]=x.useState(null),z=x.useMemo(()=>Object.values(t||{}).filter(D=>Z(D.studentName)===w).sort((D,B)=>new Date(B.date).getTime()-new Date(D.date).getTime()).slice(0,5).map(D=>`${D.materials||""} ${D.focus||""}`).join(" "),[t,w]);x.useEffect(()=>{q&&C&&(y(D=>({...D,[C]:D[C]?D[C]+" "+q:q})),K(""))},[q,C,K]);const V=D=>{v&&C===D?(ee(),S(null)):(v&&ee(),S(D),setTimeout(()=>E(),100))},le=()=>{i({id:(e==null?void 0:e.id)||Date.now().toString(),eventId:s.id,studentName:w,date:s.start.dateTime,...f,updatedAt:Date.now()})};return r.jsx("div",{className:"fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4",children:r.jsxs("div",{className:"bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl shadow-teal-900/10 overflow-hidden flex flex-col max-h-[90vh] border border-white/50",children:[r.jsxs("div",{className:"px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-white",children:[r.jsxs("div",{children:[r.jsx("h3",{className:"text-xl font-semibold text-slate-800",children:w}),r.jsxs("p",{className:"text-sm text-slate-500 flex items-center gap-1.5 mt-0.5",children:[r.jsx(je,{className:"w-3.5 h-3.5 text-teal-400"}),ne($(s.start.dateTime),"MMM d, h:mm a")]})]}),r.jsx("button",{onClick:a,className:"text-slate-400 hover:text-slate-600 p-2.5 rounded-full hover:bg-slate-50 transition-colors",children:"✕"})]}),r.jsxs("div",{className:"p-8 overflow-y-auto flex-1 space-y-8 bg-slate-50/50",children:[Me(s)&&r.jsxs("div",{className:"bg-amber-50 border border-amber-100 rounded-2xl p-4 text-sm flex items-start gap-3",children:[r.jsx(mt,{className:"w-5 h-5 text-amber-500 shrink-0 mt-0.5"}),r.jsxs("div",{children:[r.jsx("p",{className:"font-medium text-amber-800",children:"这是日常生活事件，不会计入学生列表"}),r.jsx("p",{className:"text-xs text-amber-700/70 mt-1",children:"系统已将其识别为个人日程。建议不要为个人日程写教学日志，以免污染学生目录。"})]})]}),k&&r.jsxs("div",{className:"bg-white border border-teal-100/60 shadow-sm shadow-teal-50 rounded-2xl p-5 text-sm",children:[r.jsxs("h4",{className:"font-medium text-teal-800 mb-3 text-xs uppercase tracking-widest flex items-center gap-2",children:[r.jsx(je,{className:"w-3.5 h-3.5"})," Previous Class Context"]}),r.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4",children:[r.jsxs("div",{children:[r.jsx("span",{className:"text-teal-700/60 text-xs block mb-1.5 font-medium",children:"📌 Focus"}),r.jsx("p",{className:"text-slate-700 leading-relaxed",children:k.focus||"-"})]}),r.jsxs("div",{children:[r.jsx("span",{className:"text-teal-700/60 text-xs block mb-1.5 font-medium",children:"📝 Homework Given"}),r.jsx("p",{className:"text-slate-700 leading-relaxed",children:k.homework||"-"})]})]}),r.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-5",children:[r.jsxs("div",{children:[r.jsx("span",{className:"text-teal-700/60 text-xs block mb-1.5 font-medium",children:"🎯 Next Plan"}),r.jsx("p",{className:"text-slate-700 leading-relaxed",children:k.nextPlan||"-"})]}),r.jsxs("div",{children:[r.jsx("span",{className:"text-teal-700/60 text-xs block mb-1.5 font-medium",children:"💡 Notes"}),r.jsx("p",{className:"text-slate-700 leading-relaxed",children:k.notes||"-"})]})]})]}),r.jsxs("div",{className:"space-y-6",children:[r.jsx(dt,{label:"📚 教材资料 Materials",name:"materials",value:f.materials,onChange:D=>y(B=>({...B,materials:D})),onToggleVoice:()=>V("materials"),isListening:v&&C==="materials",onOpenPicker:l?()=>T(!0):void 0,pickerHint:d.size>0?`已 Pin ${d.size} 个资料`:void 0}),r.jsx(dt,{label:"📌 本课重点 Focus",name:"focus",value:f.focus,onChange:D=>y(B=>({...B,focus:D})),onToggleVoice:()=>V("focus"),isListening:v&&C==="focus"}),r.jsx(dt,{label:"📝 课后作业 Homework",name:"homework",value:f.homework,onChange:D=>y(B=>({...B,homework:D})),onToggleVoice:()=>V("homework"),isListening:v&&C==="homework"}),r.jsx(dt,{label:"🎯 下次计划 Next Plan",name:"nextPlan",value:f.nextPlan,onChange:D=>y(B=>({...B,nextPlan:D})),onToggleVoice:()=>V("nextPlan"),isListening:v&&C==="nextPlan"}),r.jsx(dt,{label:"💡 备注 Notes",name:"notes",value:f.notes,onChange:D=>y(B=>({...B,notes:D})),onToggleVoice:()=>V("notes"),isListening:v&&C==="notes"})]})]}),r.jsxs("div",{className:"p-5 border-t border-slate-100 bg-white flex justify-end gap-3",children:[r.jsx("button",{onClick:a,className:"px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-colors",children:"Cancel"}),r.jsxs("button",{onClick:le,disabled:o||Me(s),title:Me(s)?"日常生活事件不能保存为教学日志":void 0,className:"px-6 py-2.5 bg-teal-600 text-white font-medium hover:bg-teal-700 rounded-xl transition-colors flex items-center gap-2.5 disabled:opacity-50 shadow-sm",children:[r.jsx(xa,{className:"w-4 h-4"}),o?"Saving...":"Save Log"]})]}),j&&l&&r.jsx(ou,{kb:l,studentName:w,profile:u,pinnedPaths:d,recentMaterials:z,onTogglePin:h,onPick:D=>{y(B=>({...B,materials:B.materials?B.materials.replace(/\s+$/,"")+`
- ${D.n}（${D.p}）`:`- ${D.n}（${D.p}）`}))},onClose:()=>T(!1)})]})})}function dt({label:s,name:e,value:t,onChange:n,onToggleVoice:a,isListening:i,onOpenPicker:o,pickerHint:l}){return r.jsxs("div",{children:[r.jsxs("div",{className:"flex items-center justify-between mb-2.5",children:[r.jsx("label",{className:"text-sm font-medium text-slate-700",children:s}),r.jsxs("div",{className:"flex items-center gap-2",children:[o&&r.jsxs("button",{onClick:o,title:l||"按学生档案推荐 + 全库搜索",className:"px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 text-xs font-medium bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-100",children:[r.jsx(bt,{className:"w-3.5 h-3.5"}),"从资料库挑选"]}),r.jsx("button",{onClick:a,className:`px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 text-xs font-medium ${i?"bg-red-50 text-red-600 border border-red-100":"bg-white text-slate-500 hover:bg-slate-50 border border-slate-200"}`,children:i?r.jsxs(r.Fragment,{children:[r.jsx(qc,{className:"w-3.5 h-3.5"})," Stop Dictation"]}):r.jsxs(r.Fragment,{children:[r.jsx(Yc,{className:"w-3.5 h-3.5"})," Dictate"]})})]})]}),r.jsx("textarea",{value:t,onChange:c=>n(c.target.value),rows:2,className:`w-full bg-white border rounded-2xl p-4 text-slate-800 focus:outline-none focus:ring-4 transition-all resize-none leading-relaxed ${i?"border-red-200 ring-red-50":"border-slate-200 focus:border-teal-300 focus:ring-teal-50 hover:border-slate-300"}`,placeholder:"Type or use voice dictation..."})]})}function Qr(s){var t;if(!((t=s.start)!=null&&t.dateTime)||Me(s)||Re(s))return!1;const e=(s.summary||"").toLowerCase();return!(e.includes("le francais")||e.includes("法语"))}function xu(s){var e,t;return!((e=s.start)!=null&&e.dateTime)||!((t=s.end)!=null&&t.dateTime)?0:Math.max(0,wc($(s.end.dateTime),$(s.start.dateTime)))}function bu(s,e){var c,u,d,h;if(!((c=s.start)!=null&&c.dateTime)||!((u=s.end)!=null&&u.dateTime)||!((d=e.start)!=null&&d.dateTime)||!((h=e.end)!=null&&h.dateTime))return!1;const t=$(s.start.dateTime).getTime(),n=$(s.end.dateTime).getTime(),a=$(e.start.dateTime).getTime(),i=$(e.end.dateTime).getTime(),o=Math.min(n,i)-Math.max(t,a);if(o<=0)return!1;const l=Math.min(n-t,i-a);return l>0&&o/l>.6}function Zr(s){const e=[...s].sort((n,a)=>{var l,c;const i=(l=n.start)!=null&&l.dateTime?$(n.start.dateTime).getTime():0,o=(c=a.start)!=null&&c.dateTime?$(a.start.dateTime).getTime():0;return i-o}),t=[];for(const n of e)t.some(a=>bu(a,n))||t.push(n);return t}function wu(s){const e=xu(s);return e<=0?0:e>=45&&e<=55?1:e>=20&&e<=30?.5:Math.max(.5,Math.round(e/25)*.5)}function yu(s){return s<=0?"0h":`${Number.isInteger(s)?s:s.toFixed(1)}h`}function tt(s){return Re(s)?"安安":Z(s.summary||"未命名")}function vu(s,e){const t=new Map(e.map(i=>[i.id,i])),n={};let a=!1;return Object.entries(s).forEach(([i,o])=>{const l=t.get(o.eventId||i);if(l){const c=tt(l);if(c!==o.studentName){n[i]={...o,studentName:c},a=!0;return}}n[i]=o}),{entries:n,changed:a}}function Nu(s,e,t,n,a){const i=s.filter(l=>{var c;return((c=l.start)==null?void 0:c.dateTime)&&Be($(l.start.dateTime),{start:e,end:t})}).length,o=s.filter(l=>{var c;return((c=l.start)==null?void 0:c.dateTime)&&Be($(l.start.dateTime),{start:n,end:a})}).length;return{current:i,prev:o,change:o===0?null:Math.round((i-o)/o*100)}}function _u({change:s,unit:e}){if(s===null)return r.jsx("span",{className:"text-[11px] text-slate-400",children:"—"});const t=s>=0;return r.jsxs("span",{className:`text-[11px] font-semibold flex items-center gap-1 px-1.5 py-0.5 rounded-md ${t?"text-teal-700 bg-teal-50":"text-rose-600 bg-rose-50"}`,children:[r.jsx(vs,{className:`w-3.5 h-3.5 ${t?"":"rotate-180"}`}),t?"+":"",s,e||"%"]})}function ve({label:s,value:e,sub:t,icon:n,change:a,compact:i=!1,wide:o=!1}){return r.jsxs("div",{className:`bg-white rounded-2xl border border-slate-100 shadow-sm p-3 flex flex-col justify-between ${o?"flex-1 min-w-0":i?"min-w-[110px]":"min-w-[130px]"} hover:shadow-md transition-shadow`,children:[r.jsxs("div",{className:"flex items-start justify-between gap-2 mb-2",children:[r.jsx("span",{className:"text-[11px] font-medium text-slate-500 leading-tight",children:s}),r.jsx(n,{className:"w-3.5 h-3.5 text-slate-300 shrink-0"})]}),r.jsxs("div",{children:[r.jsx("div",{className:`font-bold text-slate-800 ${o?"text-3xl":i?"text-lg":"text-2xl"}`,children:e}),r.jsxs("div",{className:"flex items-center gap-1.5 mt-1",children:[a!==void 0&&r.jsx(_u,{change:a}),t&&r.jsx("span",{className:"text-[10px] text-slate-400 truncate",children:t})]})]})]})}function ku({events:s,journalData:e,now:t}){const n=Xe(t,30),a=t,i=Xe(n,30),o=n,l=Zr(s.filter(Qr)),{current:c,change:u}=Nu(l,n,a,i,o),d=Hs(t),h=Br(t),m=l.filter(k=>{var f;return((f=k.start)==null?void 0:f.dateTime)&&Be($(k.start.dateTime),{start:d,end:h})}),w=m.length,j=m.reduce((k,f)=>k+wu(f),0),T=l.filter(k=>{var f;return((f=k.start)==null?void 0:f.dateTime)&&He($(k.start.dateTime),t)}).length;return r.jsx("div",{className:"bg-gradient-to-r from-teal-50 to-slate-50 rounded-3xl border border-teal-100/60 p-5 shadow-sm",children:r.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8",children:[r.jsxs("div",{className:"shrink-0",children:[r.jsx("h2",{className:"text-xl font-bold text-slate-800",children:"Overview"}),r.jsx("p",{className:"text-xs text-slate-500 mt-0.5",children:"Your teaching business at a glance."}),r.jsxs("div",{className:"mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-teal-100 rounded-xl text-xs text-slate-600",children:[r.jsx(ws,{className:"w-3.5 h-3.5 text-teal-500"}),"Last 30 days"]})]}),r.jsx("div",{className:"flex-1",children:r.jsxs("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-3",children:[r.jsx(ve,{label:"本月标准课时",value:yu(j),sub:`${ne(t,"yyyy年M月")} · 25分=0.5h／50分=1h`,icon:je,wide:!0}),r.jsx(ve,{label:"本月课时数",value:w,sub:`${ne(t,"yyyy年M月")}`,icon:ws,wide:!0}),r.jsx(ve,{label:"课时数",value:c,sub:"近30天",icon:bt,change:u,wide:!0}),r.jsx(ve,{label:"今日课程",value:T,sub:T===0?"无课":"待上/已完成",icon:Vr,wide:!0})]})})]})})}function ju({events:s,studentProfiles:e,now:t,blockedStudents:n}){const a=Zr(s.filter(Qr)),i=new Set((n||[]).map(C=>Z(C).trim()).filter(Boolean)),o={};a.forEach(C=>{var V;if(!((V=C.start)!=null&&V.dateTime))return;const S=tt(C);if(Se(S)||fe(S)||i.has(Z(S)))return;const z=$(C.start.dateTime);(!o[S]||z<o[S])&&(o[S]=z)});const l=Xe(t,30),c=Xe(t,90),u=Xe(t,120),d=new Set,h=new Set,m=new Set;a.forEach(C=>{var V;if(!((V=C.start)!=null&&V.dateTime))return;const S=$(C.start.dateTime),z=tt(C);Se(z)||fe(z)||i.has(Z(z))||(Be(S,{start:c,end:t})&&d.add(z),Be(S,{start:l,end:t})&&h.add(z),Be(S,{start:u,end:l})&&m.add(z))});const w=Array.from(d).filter(C=>{const S=o[C];return S&&Be(S,{start:l,end:t})}),j=d.size,T=m.size,k=j-T,f=T===0?null:Math.round(Math.abs(k)/T*100);let y=0,v=0,q=0,E=0;d.forEach(C=>{var V;const S=e[C];if(!S)return;const z=((V=S.audience)==null?void 0:V.includes("粤语"))||S.language==="粤语";(S.audience==="成人汉语"||S.audience==="成人粤语")&&y++,(S.audience==="少儿汉语"||S.audience==="少儿粤语")&&v++,(S.audience==="成人汉语"||S.audience==="少儿汉语")&&q++,z&&E++});const ee=k<0?"流失":k>0?"增多":"持平",K=k<0?"text-rose-500":k>0?"text-teal-600":"text-slate-400";return r.jsx("div",{className:"bg-gradient-to-r from-teal-50 to-slate-50 rounded-3xl border border-teal-100/60 p-5 shadow-sm",children:r.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8",children:[r.jsxs("div",{className:"shrink-0",children:[r.jsx("h2",{className:"text-xl font-bold text-slate-800",children:"Overview"}),r.jsx("p",{className:"text-xs text-slate-500 mt-0.5",children:"Student directory at a glance."})]}),r.jsx("div",{className:"flex-1 overflow-x-auto",children:r.jsxs("div",{className:"flex items-stretch gap-3 min-w-max",children:[r.jsx(ve,{label:"总学生数",value:j,sub:"近90天有课",icon:zr}),r.jsx(ve,{label:"活跃学生",value:h.size,sub:"近30天有课",icon:vs}),r.jsx(ve,{label:"新增学生",value:w.length,sub:"近30天首课",icon:Sc}),r.jsxs("div",{className:"bg-white rounded-2xl border border-slate-100 shadow-sm p-3 flex flex-col justify-between min-w-[130px]",children:[r.jsxs("div",{className:"flex items-start justify-between gap-2 mb-2",children:[r.jsx("span",{className:"text-[11px] font-medium text-slate-500 leading-tight",children:"流失率"}),r.jsx(vs,{className:"w-3.5 h-3.5 text-slate-300 shrink-0"})]}),r.jsxs("div",{children:[r.jsxs("div",{className:`font-bold text-slate-800 text-2xl ${K}`,children:[k>0?"+":"",k]}),r.jsxs("div",{className:"flex items-center gap-1.5 mt-0.5",children:[r.jsx("span",{className:`text-[10px] font-medium ${K}`,children:ee}),f!==null&&r.jsxs("span",{className:"text-[10px] text-slate-400",children:["较上周期 ",f,"%"]})]})]})]}),r.jsx(ve,{label:"成人 / 少儿",value:`${y} / ${v}`,sub:"按人群(含粤语)",icon:Vr,compact:!0}),r.jsx(ve,{label:"普通话 / 粤语",value:`${q} / ${E}`,sub:"按教学语言",icon:bt,compact:!0})]})})]})})}function Su(s,e){const t=window.open("","_blank");if(!t){alert("Please allow popups to generate the PDF.");return}const n=`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${s} - Journal History</title>
        <style>
          body {
            font-family: 'PingFang SC', 'HarmonyOS Sans SC', 'Hiragino Sans GB', 'Heiti SC', 'Microsoft YaHei', 'Noto Sans SC', 'Source Han Sans SC', system-ui, sans-serif;
            color: #1e293b;
            line-height: 1.5;
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          h1 {
            font-family: 'PingFang SC', 'HarmonyOS Sans SC', 'Hiragino Sans GB', 'Heiti SC', 'Microsoft YaHei', 'Noto Sans SC', 'Source Han Sans SC', system-ui, sans-serif;
            color: #0f172a;
            border-bottom: 2px solid #0d9488;
            padding-bottom: 10px;
            margin-bottom: 30px;
          }
          .entry {
            margin-bottom: 40px;
            page-break-inside: avoid;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 24px;
          }
          .date {
            color: #0d9488;
            font-weight: 600;
            font-size: 0.9em;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
          }
          .grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }
          .field-label {
            font-size: 0.75em;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #64748b;
            margin-bottom: 4px;
            font-weight: 600;
          }
          .field-value {
            font-size: 0.9em;
            white-space: pre-wrap;
          }
          @media print {
            body { padding: 0; }
            .entry {
              background: white;
              border: 1px solid #cbd5e1;
            }
          }
        </style>
      </head>
      <body>
        <h1>${s}'s Teaching Journal</h1>
        ${e.map(a=>`
          <div class="entry">
            <div class="date">
              📅 ${ne($(a.date),"MMMM d, yyyy - h:mm a")}
            </div>
            <div class="grid">
              <div style="grid-column: 1 / -1; margin-bottom: -10px;">
                <div class="field-label">📚 Materials</div>
                <div class="field-value">${a.materials||"-"}</div>
              </div>
              <div>
                <div class="field-label">📌 Focus</div>
                <div class="field-value">${a.focus||"-"}</div>
              </div>
              <div>
                <div class="field-label">📝 Homework</div>
                <div class="field-value">${a.homework||"-"}</div>
              </div>
              <div>
                <div class="field-label">🎯 Next Plan</div>
                <div class="field-value">${a.nextPlan||"-"}</div>
              </div>
              <div>
                <div class="field-label">💡 Notes</div>
                <div class="field-value">${a.notes||"-"}</div>
              </div>
            </div>
          </div>
        `).join("")}
        <script>
          window.onload = () => {
            setTimeout(() => {
              window.print();
            }, 500);
          };
        <\/script>
      </body>
    </html>
  `;t.document.write(n),t.document.close()}function Iu({allEntries:s,students:e,onDeleteStudent:t,onDeleteEntry:n}){const[a,i]=x.useState(null),[o,l]=x.useState(""),c=x.useMemo(()=>{const d={};return Object.values(s).forEach(h=>{if(Se(h.studentName)||fe(h.studentName))return;const m=Z(h.studentName);!m||fe(m)||(d[m]||(d[m]=[]),d[m].push(h))}),Object.keys(d).forEach(h=>{d[h].sort((m,w)=>new Date(w.date).getTime()-new Date(m.date).getTime())}),d},[s]),u=e.filter(d=>d.toLowerCase().includes(o.toLowerCase()));return r.jsxs("div",{className:"bg-white rounded-[2rem] shadow-xl shadow-teal-900/5 overflow-hidden flex flex-col md:flex-row border border-teal-100/50 min-h-[600px] h-[calc(100vh-12rem)]",children:[r.jsxs("div",{className:"md:w-80 border-b md:border-b-0 md:border-r border-slate-100 flex flex-col bg-slate-50/50",children:[r.jsxs("div",{className:"p-6 border-b border-slate-100 bg-white space-y-4",children:[r.jsxs("h2",{className:"text-xl font-semibold text-slate-800 flex items-center gap-2",children:[r.jsx(us,{className:"w-5 h-5 text-teal-500"}),"Students Directory"]}),r.jsxs("div",{className:"relative",children:[r.jsx(Bn,{className:"w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"}),r.jsx("input",{type:"text",placeholder:"Search students...",value:o,onChange:d=>l(d.target.value),className:"w-full bg-slate-100/50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"})]})]}),r.jsx("div",{className:"flex-1 overflow-y-auto p-4 space-y-1.5",children:e.length===0?r.jsx("p",{className:"text-slate-500 text-sm p-4 text-center",children:"No student records found."}):u.length===0?r.jsx("p",{className:"text-slate-500 text-sm p-4 text-center",children:"No students match your search."}):u.map(d=>{var h;return r.jsxs("div",{className:`group w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-medium flex items-center justify-between gap-2 ${a===d?"bg-teal-50 text-teal-800 shadow-sm border border-teal-100":"text-slate-600 hover:bg-slate-100 border border-transparent"}`,children:[r.jsx("button",{onClick:()=>i(d),className:"flex-1 min-w-0 text-left truncate",children:r.jsx("span",{className:"truncate",children:d})}),r.jsx("span",{className:`text-xs px-2 py-0.5 rounded-full shrink-0 ${a===d?"bg-teal-100 text-teal-700":"bg-slate-200 text-slate-500"}`,children:((h=c[d])==null?void 0:h.length)||0}),r.jsx("button",{onClick:m=>{m.stopPropagation(),t(d)},title:"删除该学生（同时移除档案、所有记录与白板关联）",className:"shrink-0 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100",children:r.jsx(Lt,{className:"w-4 h-4"})})]},d)})})]}),r.jsxs("div",{className:"flex-1 flex flex-col bg-white min-w-0",children:[r.jsxs("div",{className:"px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-sm z-10",children:[r.jsx("h3",{className:"text-xl font-semibold text-slate-800 truncate pr-4",children:a?`${a}'s Records`:"Select a student"}),a&&r.jsxs("button",{onClick:()=>Su(a,c[a]),className:"flex items-center gap-2 px-4 py-2 text-sm bg-teal-50 text-teal-700 hover:bg-teal-100 rounded-xl transition-all font-medium border border-teal-100 shadow-sm shrink-0",children:[r.jsx(td,{className:"w-4 h-4"})," Save as PDF"]})]}),r.jsx("div",{className:"flex-1 overflow-y-auto p-6 space-y-6",children:a?(c[a]||[]).map(d=>r.jsxs("div",{className:"bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-teal-200 hover:shadow-md hover:shadow-teal-100/50 transition-all",children:[r.jsxs("div",{className:"flex items-center justify-between mb-4",children:[r.jsxs("div",{className:"flex items-center gap-2 text-slate-500 text-sm font-medium",children:[r.jsx(je,{className:"w-4 h-4 text-teal-500"}),ne($(d.date),"MMMM d, yyyy - h:mm a")]}),r.jsx("button",{onClick:()=>n(d.id),title:"删除记录",className:"p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors",children:r.jsx(Lt,{className:"w-4 h-4"})})]}),r.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[r.jsxs("div",{className:"col-span-1 md:col-span-2",children:[r.jsx("h4",{className:"text-xs uppercase tracking-widest font-medium text-slate-400 mb-2",children:"📚 Materials"}),r.jsx("p",{className:"text-slate-700 whitespace-pre-wrap text-sm leading-relaxed",children:d.materials||"-"})]}),r.jsxs("div",{children:[r.jsx("h4",{className:"text-xs uppercase tracking-widest font-medium text-slate-400 mb-2",children:"📌 Focus"}),r.jsx("p",{className:"text-slate-700 whitespace-pre-wrap text-sm leading-relaxed",children:d.focus||"-"})]}),r.jsxs("div",{children:[r.jsx("h4",{className:"text-xs uppercase tracking-widest font-medium text-slate-400 mb-2",children:"📝 Homework"}),r.jsx("p",{className:"text-slate-700 whitespace-pre-wrap text-sm leading-relaxed",children:d.homework||"-"})]}),r.jsxs("div",{children:[r.jsx("h4",{className:"text-xs uppercase tracking-widest font-medium text-slate-400 mb-2",children:"🎯 Next Plan"}),r.jsx("p",{className:"text-slate-700 whitespace-pre-wrap text-sm leading-relaxed",children:d.nextPlan||"-"})]}),r.jsxs("div",{children:[r.jsx("h4",{className:"text-xs uppercase tracking-widest font-medium text-slate-400 mb-2",children:"💡 Notes"}),r.jsx("p",{className:"text-slate-700 whitespace-pre-wrap text-sm leading-relaxed",children:d.notes||"-"})]})]})]},d.id)):r.jsx("div",{className:"h-full flex items-center justify-center text-slate-400",children:r.jsxs("div",{className:"text-center",children:[r.jsx(us,{className:"w-12 h-12 mx-auto mb-3 opacity-20"}),r.jsx("p",{children:"Select a student from the sidebar to view their history."})]})})})]})]})}ba.createRoot(document.getElementById("root")).render(r.jsx(x.StrictMode,{children:r.jsx(mu,{})}));
