(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,T=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),E=1e4,D=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>E&&(t=Object.create(null),n=1),t[r]=e(r)):i})},O=/-\w/g,k=D(e=>e.replace(O,e=>e.slice(1).toUpperCase())),ee=/\B([A-Z])/g,A=D(e=>e.replace(ee,`-$1`).toLowerCase()),te=D(e=>e.charAt(0).toUpperCase()+e.slice(1)),j=D(e=>e?`on${te(e)}`:``),ne=(e,t)=>!Object.is(e,t),M=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},re=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},ie=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ae,oe=()=>ae||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function N(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?ue(r):N(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var se=/;(?![^(]*\))/g,ce=/:([^]+)/,le=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function ue(e){let t={};return e.replace(le,e=>e.startsWith(`/*`)?``:e).split(se).forEach(e=>{if(e){let n=e.split(ce);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function P(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=P(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var de=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,fe=e(de);de+``;function pe(e){return!!e||e===``}function F(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=I(e[i],t[i],n);return r}function me(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&I(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function he(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?me(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!I(e[r],t[r],n))return!1}return L(e)===L(t)}function ge(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function I(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?ge(e,t,n,F):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:ge(e,t,n,he):String(e)===String(t))))}function _e(e,t){return e.findIndex(e=>I(e,t))}function L(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var ve=e=>!!(e&&e.__v_isRef===!0),R=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?ve(e)?R(e.value):JSON.stringify(e,ye,2):String(e),ye=(e,t)=>ve(t)?ye(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[be(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>be(e))}:_(t)?be(t):v(t)&&!d(t)&&!C(t)?String(t):t,be=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,xe,Se=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&xe&&(xe.active?(this.parent=xe,this.index=(xe.scopes||(xe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=xe;try{return xe=this,e()}finally{xe=t}}}on(){++this._on===1&&(this.prevScope=xe,xe=this)}off(){if(this._on>0&&--this._on===0){if(xe===this)xe=this.prevScope;else{let e=xe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Ce(){return xe}function we(e,t=!1){xe&&(xe.active?xe.cleanups.push(e):e())}var Te,Ee=new WeakSet,et=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,xe&&(xe.active?xe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ee.has(this)&&(Ee.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||it(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,_t(this),st(this);let e=Te,t=pt;Te=this,pt=!0;try{return this.fn()}finally{ct(this),Te=e,pt=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)dt(e);this.deps=this.depsTail=void 0,_t(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ee.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){lt(this)&&this.run()}get dirty(){return lt(this)}},tt=0,nt,rt;function it(e,t=!1){e.flags|=8,t?(e.next=rt,rt=e):(e.next=nt,nt=e)}function at(){tt++}function ot(){if(--tt>0)return;if(rt){let e=rt;for(rt=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;nt;){let t=nt;for(nt=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function st(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function ct(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),dt(r),ft(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function lt(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(ut(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function ut(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===vt)||(e.globalVersion=vt,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!lt(e))))return;e.flags|=2;let t=e.dep,n=Te,r=pt;Te=e,pt=!0;try{st(e);let n=e.fn(e._value);(t.version===0||ne(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{Te=n,pt=r,ct(e),e.flags&=-3}}function dt(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)dt(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function ft(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var pt=!0,mt=[];function ht(){mt.push(pt),pt=!1}function gt(){let e=mt.pop();pt=e===void 0||e}function _t(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=Te;Te=void 0;try{t()}finally{Te=e}}}var vt=0,yt=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},bt=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Te||!pt||Te===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Te)t=this.activeLink=new yt(Te,this),Te.deps?(t.prevDep=Te.depsTail,Te.depsTail.nextDep=t,Te.depsTail=t):Te.deps=Te.depsTail=t,xt(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=Te.depsTail,t.nextDep=void 0,Te.depsTail.nextDep=t,Te.depsTail=t,Te.deps===t&&(Te.deps=e)}return t}trigger(e){this.version++,vt++,this.notify(e)}notify(e){at();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{ot()}}};function xt(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)xt(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var St=new WeakMap,Ct=Symbol(``),wt=Symbol(``),Tt=Symbol(``);function Et(e,t,n){if(pt&&Te){let t=St.get(e);t||St.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new bt),r.map=t,r.key=n),r.track()}}function en(e,t,n,r,i,a){let o=St.get(e);if(!o){vt++;return}let s=e=>{e&&e.trigger()};if(at(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===Tt||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(Tt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(Ct)),f(e)&&s(o.get(wt)));break;case`delete`:i||(s(o.get(Ct)),f(e)&&s(o.get(wt)));break;case`set`:f(e)&&s(o.get(Ct))}}ot()}function tn(e){let t=_r(e);return t===e||(Et(t,`iterate`,Tt),hr(e))?t:mr(e)?pr(e)?t.map(e=>yr(vr(e))):t.map(yr):t.map(vr)}function nn(e){return Et(e=_r(e),`iterate`,Tt),e}var rn=e=>yr(vr(e));function an(e){return mr(e)?pr(e)?rn:yr:vr}var on={__proto__:null,[Symbol.iterator](){return sn(this,Symbol.iterator,an(this))},concat(...e){return tn(this).concat(...e.map(e=>d(e)?tn(e):e))},entries(){let e=an(this);return sn(this,`entries`,t=>(t[1]=e(t[1]),t))},every(e,t){return un(this,`every`,e,t,void 0,arguments)},filter(e,t){return un(this,`filter`,e,t,e=>e.map(an(this)),arguments)},find(e,t){return un(this,`find`,e,t,e=>an(this)(e),arguments)},findIndex(e,t){return un(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return un(this,`findLast`,e,t,e=>an(this)(e),arguments)},findLastIndex(e,t){return un(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return un(this,`forEach`,e,t,void 0,arguments)},includes(...e){return fn(this,`includes`,e)},indexOf(...e){return fn(this,`indexOf`,e)},join(e){return tn(this).join(e)},lastIndexOf(...e){return fn(this,`lastIndexOf`,e)},map(e,t){return un(this,`map`,e,t,void 0,arguments)},pop(){return pn(this,`pop`)},push(...e){return pn(this,`push`,e)},reduce(e,...t){return dn(this,`reduce`,e,t)},reduceRight(e,...t){return dn(this,`reduceRight`,e,t)},shift(){return pn(this,`shift`)},some(e,t){return un(this,`some`,e,t,void 0,arguments)},splice(...e){return pn(this,`splice`,e)},toReversed(){return tn(this).toReversed()},toSorted(e){return tn(this).toSorted(e)},toSpliced(...e){return tn(this).toSpliced(...e)},unshift(...e){return pn(this,`unshift`,e)},values(){return sn(this,`values`,an(this))}};function sn(e,t,n){let r=nn(e),i=r[t],a=i.call(r);if(r!==e&&!hr(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>cn(a.next(),n),i!==ln[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>cn(a._next(),n)}return a}function cn(e,t){return e.done||(e.value=t(e.value)),e}var ln=Array.prototype;function un(e,t,n,r,i,a){let o=nn(e),s=o!==e&&!hr(e),c=o[t];if(c!==ln[t]){let t=c.apply(e,a);return s?vr(t):t}let l=n;if(o!==e){if(s){let t=an(e);l=function(r,i){return n.call(this,t(r),i,e)}}else n.length>2&&(l=function(t,r){return n.call(this,t,r,e)})}let u=c.call(o,l,r);return s&&i?i(u):u}function dn(e,t,n,r){let i=nn(e),a=i!==e&&!hr(e),o=n,s=!1;if(i!==e){if(a){let t=an(e);s=r.length===0,o=function(r,i,a){return s&&(s=!1,r=t(r)),n.call(this,r,t(i),a,e)}}else n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)})}let c=i[t](o,...r);return s?an(e)(c):c}function fn(e,t,n){let r=_r(e);Et(r,`iterate`,Tt);let i=r[t](...n);return(i===-1||i===!1)&&gr(n[0])?(n[0]=_r(n[0]),r[t](...n)):i}function pn(e,t,n=[]){ht(),at();let r=_r(e)[t].apply(e,n);return ot(),gt(),r}var mn=e(`__proto__,__v_isRef,__isVue`),hn=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function gn(e){_(e)||(e=String(e));let t=_r(this);return Et(t,`has`,e),t.hasOwnProperty(e)}var _n=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?cr:sr:i?or:ar).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=on[t]))return e;if(t===`hasOwnProperty`)return gn}let o=Reflect.get(e,t,br(e)?e:n);if((_(t)?hn.has(t):mn(t))||(r||Et(e,`get`,t),i))return o;if(br(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?dr(e):e}return v(o)?r?dr(o):ur(o):o}},vn=class extends _n{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=mr(i);if(!hr(n)&&!mr(n)&&(i=_r(i),n=_r(n)),!a&&br(i)&&!br(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,br(e)?e:r);return e===_r(r)&&s&&(o?ne(n,i)&&en(e,`set`,t,n,i):en(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&en(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&hn.has(t)||Et(e,`has`,t),n}ownKeys(e){return Et(e,`iterate`,d(e)?`length`:Ct),Reflect.ownKeys(e)}},yn=class extends _n{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},bn=new vn,xn=new yn,Sn=new vn(!0),Cn=e=>e,wn=e=>Reflect.getPrototypeOf(e);function Tn(e,t,n){return function(...r){let i=this.__v_raw,a=_r(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?Cn:t?yr:vr;return!t&&Et(a,`iterate`,l?wt:Ct),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function En(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function er(e,t){let n={get(n){let r=this.__v_raw,i=_r(r),a=_r(n);e||(ne(n,a)&&Et(i,`get`,n),Et(i,`get`,a));let{has:o}=wn(i),s=t?Cn:e?yr:vr;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&Et(_r(t),`iterate`,Ct),t.size},has(t){let n=this.__v_raw,r=_r(n),i=_r(t);return e||(ne(t,i)&&Et(r,`has`,t),Et(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=_r(a),s=t?Cn:e?yr:vr;return!e&&Et(o,`iterate`,Ct),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:En(`add`),set:En(`set`),delete:En(`delete`),clear:En(`clear`)}:{add(e){let n=_r(this),r=wn(n),i=_r(e),a=!t&&!hr(e)&&!mr(e)?i:e;return r.has.call(n,a)||ne(e,a)&&r.has.call(n,e)||ne(i,a)&&r.has.call(n,i)||(n.add(a),en(n,`add`,a,a)),this},set(e,n){t||hr(n)||mr(n)||(n=_r(n));let r=_r(this),{has:i,get:a}=wn(r),o=i.call(r,e);o||=(e=_r(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?ne(n,s)&&en(r,`set`,e,n,s):en(r,`add`,e,n),this},delete(e){let t=_r(this),{has:n,get:r}=wn(t),i=n.call(t,e);i||=(e=_r(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&en(t,`delete`,e,void 0,a),o},clear(){let e=_r(this),t=e.size!==0,n=e.clear();return t&&en(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Tn(r,e,t)}),n}function tr(e,t){let n=er(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var nr={get:tr(!1,!1)},rr={get:tr(!1,!0)},ir={get:tr(!0,!1)},ar=new WeakMap,or=new WeakMap,sr=new WeakMap,cr=new WeakMap;function lr(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function ur(e){return mr(e)?e:fr(e,!1,bn,nr,ar)}function dr(e){return fr(e,!0,xn,ir,sr)}function fr(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=lr(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function pr(e){return mr(e)?pr(e.__v_raw):!!(e&&e.__v_isReactive)}function mr(e){return!!(e&&e.__v_isReadonly)}function hr(e){return!!(e&&e.__v_isShallow)}function gr(e){return e?!!e.__v_raw:!1}function _r(e){let t=e&&e.__v_raw;return t?_r(t):e}var vr=e=>v(e)?ur(e):e,yr=e=>v(e)?dr(e):e;function br(e){return e?e.__v_isRef===!0:!1}var xr={get:(e,t,n)=>{var r;return t===`__v_raw`?e:(r=Reflect.get(e,t,n),br(r)?r.value:r)},set:(e,t,n,r)=>{let i=e[t];return br(i)&&!br(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Sr(e){return pr(e)?e:new Proxy(e,xr)}var Cr=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new bt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=vt-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&Te!==this)return it(this,!0),!0}get value(){let e=this.dep.track();return ut(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function wr(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new Cr(r,i,n)}var Tr={},Er=new WeakMap,ei=void 0;function ti(e,t=!1,n=ei){if(n){let t=Er.get(n);t||Er.set(n,t=[]),t.push(e)}}function ni(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f,onStop:p}=i,m=e=>o?e:hr(e)||o===!1||o===0?ri(e,1):ri(e),g,_,v,y,b=!1,x=!1;if(br(e)?(_=()=>e.value,b=hr(e)):pr(e)?(_=()=>m(e),b=!0):d(e)?(x=!0,b=e.some(e=>pr(e)||hr(e)),_=()=>e.map(e=>{if(br(e))return e.value;if(pr(e))return m(e);if(h(e))return f?f(e,2):e()})):_=h(e)?n?f?()=>f(e,2):e:()=>{if(v){ht();try{v()}finally{gt()}}let t=ei;ei=g;try{return f?f(e,3,[y]):e(y)}finally{ei=t}}:r,n&&o){let e=_,t=o===!0?1/0:o;_=()=>ri(e(),x?t+1:t)}let S=Ce(),C=()=>{g.stop(),S&&S.active&&c(S.effects,g)},w=!1;if(s&&n){let e=n;n=(...t)=>{w=!0;try{return e(...t)}finally{C()}}}let T=x?Array(e.length).fill(Tr):Tr,E=e=>{if(!w&&g.flags&1&&(g.dirty||e)){if(n){let t=g.run();if(e||o||b||(x?t.some((e,t)=>ne(e,T[t])):ne(t,T))){let e=ei;ht();try{v&&v(),ei=g;let e=[t,T===Tr?void 0:x&&T[0]===Tr?[]:T,y];T=t,f?f(n,3,e):n(...e)}finally{ei=e,gt()}}}else g.run()}};return u&&u(E),g=new et(_),g.scheduler=l?()=>l(E,!1):E,y=e=>ti(e,!1,g),v=g.onStop=()=>{let e=Er.get(g);if(e){if(f)f(e,4);else for(let t of e)t();Er.delete(g)}},p&&(g.onStop=()=>{v(),p()}),n?a?E(!0):T=g.run():l?l(E.bind(null,!0),!0):g.run(),C.pause=g.pause.bind(g),C.resume=g.resume.bind(g),C.stop=C,C}function ri(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||((n||=new Map).get(e)||0)>=t)return e;if(n.set(e,t),t--,br(e))ri(e.value,t,n);else if(d(e)){if(pr(e)&&!mr(e)&&!hr(e)){let r=_r(e);Et(r,`iterate`,Tt);for(let e=0;e<r.length;e++){let i=r[e];ri(br(i)?i:vr(i),t,n)}}else for(let r=0;r<e.length;r++)ri(e[r],t,n)}else if(p(e)||f(e))e.forEach(e=>{ri(e,t,n)});else if(C(e)){for(let r in e)ri(e[r],t,n);let r=_r(e);for(let i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&ri(e[i],t,n)}return e}function ii(e,t,n,r){try{return r?e(...r):e()}catch(e){oi(e,t,n)}}function ai(e,t,n,r){if(h(e)){let i=ii(e,t,n,r);return i&&y(i)&&i.catch(e=>{oi(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(ai(e[a],t,n,r));return i}}function oi(e,n,r,i=!0,a=!1){let o=n?n.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:c}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,o=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n&&!t.isUnmounted&&(!a||t.scope.active)){for(let t=0;t<n.length;t++)if(n[t](e,i,o)===!1)return}t=t.parent}if(s){ht(),ii(s,null,10,[e,i,o]),gt();return}}si(e,r,o,i,c)}function si(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var ci=[],li=-1,ui=[],di=null,fi=0,pi=Promise.resolve(),mi=null;function hi(e){let t=mi||pi;return e?t.then(this?e.bind(this):e):t}function gi(e){let t=li+1,n=ci.length;for(;t<n;){let r=t+n>>>1,i=ci[r],a=wi(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function _i(e){if(!(e.flags&1)){let t=wi(e),n=ci[ci.length-1];!n||!(e.flags&2)&&t>=wi(n)?ci.push(e):ci.splice(gi(t),0,e),e.flags|=1,vi()}}function vi(){mi||=pi.then(Ti)}function yi(e){if(!d(e))di&&e.id===-1?di.splice(fi+1,0,e):e.flags&1||(ui.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)ui.push(e[t]);vi()}function bi(e,t,n,r=li+1){for(;r<ci.length;r++){let n=ci[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;ci.splice(r,1),r=e?r-1:li,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function xi(e,t,n=0){if(ui.length){let e=ui,r=0;if(t){e=[];for(let i=0;i<ui.length;i++){let a=ui[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?ui[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>wi(e)-wi(t));if(ui.length=r,di){for(let e=0;e<i.length;e++)di.push(i[e]);return}for(di=i,fi=0;fi<di.length;fi++){let e=di[fi];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}di=null,fi=0}}var Si=!1;function Ci(e,t){if(Si){e();return}let n=t===void 0?void 0:new Set(ui);e(),Si=!0;try{bi(void 0,t),xi(void 0,n,t)}finally{Si=!1}}var wi=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Ti(e){try{for(li=0;li<ci.length;li++){let e=ci[li];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ii(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;li<ci.length;li++){let e=ci[li];e&&(e.flags&=-2)}li=-1,ci.length=0,xi(e),mi=null,(ci.length||ui.length)&&Ti(e)}}var Ei=null,ea=null;function ta(e){let t=Ei;return Ei=e,ea=e&&e.type.__scopeId||null,t}function na(e,t=Ei,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&ml(-1);let i=ta(t),a=ul.length,o;try{o=e(...n)}finally{for(let e=ul.length;e>a;e--)fl();ta(i),r._d&&ml(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function ra(e,n){if(Ei===null)return e;let r=bu(Ei),i=e.dirs||=[];for(let e=0;e<n.length;e++){let a=n[e],o=a[0],s=a[1],c=a[2],l=a[3]===void 0?t:a[3];o&&(h(o)&&(o={mounted:o,updated:o}),o.deep&&ri(s),i.push({dir:o,instance:r,value:s,oldValue:void 0,arg:c,modifiers:l}))}return e}function ia(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(ht(),ai(u,n,8,[e.el,l,i,t]),gt())}}function aa(e,t){if(ou){let n=ou.provides,r=ou.parent&&ou.parent.provides;r===n&&(n=ou.provides=Object.create(r)),n[e]=t}}function oa(e,t,n=!1){let r=su();if(r||_s){let i=_s?_s._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var sa=Symbol.for(`v-scx`),ca=()=>oa(sa);function la(e,t,n){return ua(e,t,n)}function ua(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(pu){if(c===`sync`){let e=ca();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=ou,m;if(p&&Ce()!==p.scope){if(p.scope.active){let e=p.scope.run(()=>new Se);e.run(()=>we(()=>Promise.resolve().then(()=>{p=null,m&&(m.i=null)}))),u.onStop=()=>e.stop()}else p=null}u.call=(e,t,n)=>ai(e,p,t,n);let h=!1;c===`post`?u.scheduler=e=>{e.i=p,Sc(e,p&&p.suspense)}:c!==`sync`&&(h=!0,u.scheduler=(e,t)=>{t?e():_i(e)}),u.augmentJob=e=>{m=e,n&&(e.flags|=4),h&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let g=ni(e,n,u);return pu&&(f?f.push(g):d&&g()),g}function da(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?fa(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=uu(this),s=ua(i,a.bind(r),n);return o(),s}function fa(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var pa=Symbol(`_vte`),ma=e=>e.__isTeleport,ha=Symbol(`_leaveCb`);function ga(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==cl){t=n;break}}return t}function _a(e){if(!Ea(e))return ma(e.type)&&e.children?ga(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function va(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;va(ma(n.type)&&_a(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&va(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===ol&&d(e.children)){let n=ws(e.children,!1);n&&va(n,t)}}function ya(e){if(e.component)return ya(e.component.subTree);if(e.type===ol){let t=d(e.children)&&ws(e.children,!1);return t?ya(t):void 0}if(e.type!==cl)return e}function ba(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function xa(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Sa=new WeakMap;function Ca(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>Ca(e,n&&(d(n)?n[t]:n),r,a,o));return}if(Ta(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&Ca(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?bu(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=_r(v),b=v===t?i:e=>!xa(_,e)&&u(y,e),x=(e,t)=>!(t&&xa(_,t));if(m!=null&&m!==p){if(wa(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(br(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))ii(p,f,12,[l,_]);else{let t=g(p),n=br(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Sa.delete(e)};t.id=-1,Sa.set(e,t),Sc(t,r)}else wa(e),i()}}}function wa(e){let t=Sa.get(e);t&&(t.flags|=8,Sa.delete(e))}oe().requestIdleCallback,oe().cancelIdleCallback;var Ta=e=>!!e.type.__asyncLoader,Ea=e=>e.type.__isKeepAlive;function eo(e,t){no(e,`a`,t)}function to(e,t){no(e,`da`,t)}function no(e,t,n=ou){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(io(t,r,n),n){let e=n.parent;for(;e&&e.parent;)Ea(e.parent.vnode)&&ro(r,t,n,e),e=e.parent}}function ro(e,t,n,r){let i=io(t,e,r,!0),a=io(`um`,()=>c(r[t],i),n);a.flags=16}function io(e,t,n=ou,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{ht();let i=uu(n),a=ai(t,n,e,r);return i(),gt(),a};return r?i.unshift(a):i.push(a),a}}var ao=e=>(t,n=ou)=>{pu&&e!==`sp`||io(e,(...e)=>t(...e),n)},oo=ao(`bm`),so=ao(`m`),co=ao(`bu`),lo=ao(`u`),uo=ao(`bum`),fo=ao(`um`),po=ao(`sp`),mo=ao(`rtg`),ho=ao(`rtc`);function go(e,t=ou){io(`ec`,e,t)}var _o=`components`;function vo(e,t){return bo(_o,e,!0,t)||e}var yo=Symbol.for(`v-ndc`);function bo(e,t,n=!0,r=!1){let i=Ei||ou;if(i){let n=i.type;if(e===_o){let e=xu(n,!1);if(e&&(e===t||e===k(t)||e===te(k(t))))return n}let a=xo(i[e]||n[e],t)||xo(i.appContext[e],t);return!a&&r?n:a}}function xo(e,t){return e&&(e[t]||e[k(t)]||e[te(k(t))])}function So(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&pr(e),r=!1,s=!1;n&&(r=!hr(e),s=mr(e),e=nn(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?yr(vr(e[n])):vr(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}var Co=e=>e?fu(e)?bu(e):Co(e.parent):null,wo=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Co(e.parent),$root:e=>Co(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>os(e),$forceUpdate:e=>e.f||=()=>{_i(e.update)},$nextTick:e=>e.n||=hi.bind(e.proxy),$watch:e=>da.bind(e)}),To=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),Eo={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(To(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else ts&&(s[n]=0)}let d=wo[n],f,p;if(d)return n===`$attrs`&&Et(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return To(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||To(n,c)||u(o,c)||u(i,c)||u(wo,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function es(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var ts=!0;function ns(e){let t=os(e),n=e.proxy,i=e.ctx;ts=!1,t.beforeCreate&&is(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:T,renderTracked:E,renderTriggered:D,errorCaptured:O,serverPrefetch:k,expose:ee,inheritAttrs:A,components:te,directives:j,filters:ne}=t;if(u&&rs(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=ur(t))}if(ts=!0,o)for(let e in o){let t=o[e],a=Su({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)as(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{aa(t,e[t])})}f&&is(f,e,`c`);function M(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(M(oo,p),M(so,m),M(co,g),M(lo,_),M(eo,y),M(to,b),M(go,O),M(ho,E),M(mo,D),M(uo,S),M(fo,w),M(po,k),d(ee)){if(ee.length){let t=e.exposed||={};ee.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}T&&e.render===r&&(e.render=T),A!=null&&(e.inheritAttrs=A),te&&(e.components=te),j&&(e.directives=j),k&&ba(e)}function rs(e,t,n=r){d(e)&&(e=us(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?oa(r.from||n,r.default,!0):oa(r.from||n):oa(r),br(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function is(e,t,n){ai(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function as(e,t,n,r){let i=r.includes(`.`)?fa(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&la(i,n)}else if(h(e))la(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>as(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&la(i,r,e)}}}function os(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>ss(c,e,o,!0)),ss(c,t,o)),v(t)&&a.set(t,c),c}function ss(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&ss(e,a,n,!0),i&&i.forEach(t=>ss(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=cs[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var cs={data:ls,props:ps,emits:ps,methods:fs,computed:fs,beforeCreate:ds,created:ds,beforeMount:ds,mounted:ds,beforeUpdate:ds,updated:ds,beforeDestroy:ds,beforeUnmount:ds,destroyed:ds,unmounted:ds,activated:ds,deactivated:ds,errorCaptured:ds,serverPrefetch:ds,components:fs,directives:fs,watch:function(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=ds(e[r],t[r]);return n},provide:ls,inject:function(e,t){return fs(us(e),us(t))}};function ls(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function us(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ds(e,t){return e?[...new Set([].concat(e,t))]:t}function fs(e,t){return e?s(Object.create(null),e,t):t}function ps(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),es(e),es(t??{})):t}function ms(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var hs=0;function gs(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=ms(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:hs++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Cu,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||xl(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,bu(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(ai(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=_s;_s=l;try{return e()}finally{_s=t}}};return l}}var _s=null,vs=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${k(t)}Modifiers`]||e[`${A(t)}Modifiers`];function ys(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&vs(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(ie)));let c,l=i[c=j(n)]||i[c=j(k(n))];!l&&o&&(l=i[c=j(A(n))]),l&&ai(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,ai(u,e,6,a)}}var bs=new WeakMap;function xs(e,t,n=!1){let r=n?bs:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=xs(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function Ss(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,A(t))||u(e,t))}function Cs(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=ta(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=Tl(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=Tl(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:Ts(c)}}catch(t){ul.length=0,oi(t,e,1),v=xl(cl)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=Es(y,a)),b=Sl(b,y,!1,!0))}return n.dirs&&(b=Sl(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&va(ma(b.type)&&_a(b)||b,n.transition),v=b,ta(_),v}function ws(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(_l(r)){if(r.type!==cl||r.children===`v-if`){if(n)return;n=r}}else return}return n}var Ts=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},Es=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function ec(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?tc(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(nc(o,r,n)&&!Ss(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||tc(r,o,l):!!o;return!1}function tc(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||nc(t,e,a)&&!Ss(n,a))return!0}return!1}function nc(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!I(r,i):r!==i}function rc({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var ic={},ac=()=>Object.create(ic),oc=e=>Object.getPrototypeOf(e)===ic;function sc(e,t,n,r=!1){let i={},a=ac();e.propsDefaults=Object.create(null),lc(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:function(e){return fr(e,!1,Sn,rr,or)}(i):e.type.props?i:a,e.attrs=a}function cc(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=_r(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Ss(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=k(o);i[t]=uc(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{lc(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=A(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=uc(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&en(e.attrs,`set`,``)}function lc(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(T(t))continue;let l=n[t],d;a&&u(a,d=k(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:Ss(e.emitsOptions,t)||t in i&&l===i[t]||(i[t]=l,s=!0)}if(o){let n=_r(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=uc(a,n,s,i[s],e,!u(i,s))}}return s}function uc(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=uu(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===A(n))&&(r=!0))}return r}var dc=new WeakMap;function fc(e,r,i=!1){let a=i?dc:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=fc(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=k(c[e]);pc(n)&&(l[n]=t)}else if(c)for(let e in c){let t=k(e);if(pc(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function pc(e){return e[0]!==`$`&&!T(e)}var mc=e=>e===`_`||e===`_ctx`||e===`$stable`,hc=e=>d(e)?e.map(Tl):[Tl(e)],gc=(e,t,n)=>{if(t._n)return t;let r=na((...e)=>hc(t(...e)),n);return r._c=!1,r},_c=(e,t,n)=>{let r=e._ctx;for(let n in e){if(mc(n))continue;let i=e[n];if(h(i))t[n]=gc(n,i,r);else if(i!=null){let e=hc(i);t[n]=()=>e}}},vc=(e,t)=>{let n=hc(t);e.slots.default=()=>n},yc=(e,t,n)=>{for(let r in t)(n||!mc(r))&&(e[r]=t[r])},bc=(e,t,n)=>{let r=e.slots=ac();if(e.vnode.shapeFlag&32){let e=t._;e?(yc(r,t,n),n&&re(r,`_`,e,!0)):_c(t,r)}else t&&vc(e,t)},xc=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:yc(a,n,r):(o=!n.$stable,_c(n,a)),s=n}else n&&(vc(e,n),s={default:1});if(o)for(let e in a)!mc(e)&&s[e]==null&&delete a[e]},Sc=function(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):yi(e)};function Cc(e,i){let a=oe();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!vl(e,t)&&(i=F(e),ue(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case sl:y(e,t,r,i);break;case cl:b(e,t,r,i);break;case ll:e??x(t,r,i,s);break;case ol:te(e,t,r,i,a,o,s,c,l);break;default:f&1?w(e,t,r,i,a,o,s,c,l):f&6?j(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,he)}d!=null&&a?Ca(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&Ca(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)E(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),k(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},E=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&O(e.children,d,null,r,i,wc(e,a),s,u),_&&ia(e,null,r,`created`),D(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!T(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&nu(f,r,e)}_&&ia(e,null,r,`beforeMount`);let v=function(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}(i,g);v?g.beforeEnter(d):g&&!g.persisted&&(d[al]=!0),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&Sc(()=>{try{f&&nu(f,r,e),v&&g.enter(d),_&&ia(e,null,r,`mounted`)}finally{}},i)},D=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||il(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;D(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},O=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?El(e[l]):Tl(e[l]);v(null,c,t,n,r,i,a,o,s)}},k=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&Tc(r,!1),(g=h.onVnodeBeforeUpdate)&&nu(g,r,n,e),f&&ia(n,e,r,`beforeUpdate`),r&&Tc(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?ee(e.dynamicChildren,d,l,r,i,wc(n,a),o):s||N(e,n,l,null,r,i,wc(n,a),o,!1),u>0){if(u&16)A(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&A(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&Sc(()=>{g&&nu(g,r,n,e),f&&ia(n,e,r,`updated`)},i)},ee=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||rl(c),d=u&&(c.type===ol||!vl(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},A=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!T(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(T(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},te=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),O(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(ee(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Ec(e,t,!0)):N(e,t,n,f,i,a,s,c,l)},j=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ne(t,n,r,i,a,o,c):re(e,t,c)},ne=(e,t,n,r,i,a,o)=>{let s=e.component=au(e,r,i);if(Ea(e)&&(s.ctx.renderer=he),mu(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,ie,o,a),!e.el){let r=s.subTree=xl(cl);b(null,r,t,n),e.placeholder=r.el}}else ie(s,e,t,n,i,a,o)},re=(e,t,n)=>{let r=t.component=e.component;if(ec(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ae(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},ie=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=tl(e);if(n){t&&(t.el=c.el,ae(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?Sc(t,i):l())};t.flags=48,Sc(t,i)});return}}let u=t,d;Tc(e,!1),t?(t.el=c.el,ae(e,t,o)):t=c,n&&M(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&nu(d,s,t,c),Tc(e,!0);let f=Cs(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el||rl(p)),F(p),e,i,a),t.el=f.el,u===null&&rc(e,f.el),r&&Sc(r,i),(d=t.props&&t.props.onVnodeUpdated)&&Sc(()=>nu(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=Ta(t);if(Tc(e,!1),l&&M(l),!m&&(o=c&&c.onVnodeBeforeMount)&&nu(o,d,t),Tc(e,!0),s&&I){let t=()=>{e.subTree=Cs(e),I(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Cs(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&Sc(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;Sc(()=>nu(o,d,e),i)}(t.shapeFlag&256||d&&Ta(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&Sc(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new et(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>_i(u),Tc(e,!0),l()},ae=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,cc(e,t.props,r,n),xc(e,t.children,n),ht(),bi(e),gt()},N=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){ce(l,d,n,r,i,a,o,s,c);return}if(f&256){se(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&pe(l,i,a),d!==l&&p(n,d)):u&16?m&16?ce(l,d,n,r,i,a,o,s,c):pe(l,i,a,!0):(u&8&&p(n,``),m&16&&O(d,n,r,i,a,o,s,c))},se=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?El(t[p]):Tl(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?pe(e,a,o,!0,!1,f):O(t,r,i,a,o,s,c,l,f)},ce=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?El(t[u]):Tl(t[u]);if(vl(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?El(t[p]):Tl(t[p]);if(vl(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?El(t[u]):Tl(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)ue(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?El(t[u]):Tl(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u],i;if(y>=b)ue(n,a,o,!0);else{if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&vl(n,t[_])){i=_;break}i===void 0?ue(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}}let w=x?el(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||rl(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?le(n,r,p,2):_--)}}},le=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)le(e.component.subTree,t,n,r);else if(d&128)e.suspense.move(t,n,r);else if(d&64)c.move(e,t,n,he);else if(c===ol){o(a,t,n);for(let e=0;e<u.length;e++)le(u[e],t,n,r);o(e.anchor,t,n)}else if(c===ll)S(e,t,n);else if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[ha]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),Sc(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[ha];a._isLeaving&&a[ha](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},ue=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(ht(),Ca(s,null,n,e,!0),gt()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!Ta(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&nu(_,t,e),u&6)fe(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&ia(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,he,r):l&&!l.hasOnce&&(a!==ol||d>0&&d&64)?pe(l,t,n,!1,!0):(a===ol&&d&384||!i&&u&16)&&pe(c,t,n),r&&P(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&Sc(()=>{_&&nu(_,t,e),h&&ia(e,null,t,`unmounted`),v&&(e.el=null)},n)},P=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===ol;if(a&&!i){de(n,r);return}if(t===ll){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?ya(e):e,c=()=>{a?m(n)&&de(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},de=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},fe=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;nl(c),nl(l),r&&M(r),i.stop(),a?(a.flags|=8,ue(o,e,t,n)):o&&(o.transition=e.vnode.transition,ue(o,e,t,n)),s&&Sc(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,Sc(u,t)},pe=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)ue(e[o],t,n,r,i)},F=e=>{if(e.shapeFlag&6)return F(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[pa];return n?h(n):t},me=(e,t,n)=>{Ci(()=>{e==null?t._vnode&&ue(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:iu)},he={p:v,um:ue,m:le,r:P,mt:ne,mc:O,pc:N,pbc:ee,n:F,o:e},ge,I;return i&&([ge,I]=i(he)),{render:me,hydrate:ge,createApp:gs(me,ge)}}function wc({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Tc({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Ec(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=El(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Ec(t,a)),a.type===sl&&(a.patchFlag===-1&&(a=i[e]=El(a)),a.el=t.el),a.type===ll&&(a=i[e]=El(a),a.el=t.el,a.anchor=t.anchor),a.type===cl&&!a.el&&(a.el=t.el)}}function el(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function tl(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:tl(t)}function nl(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function rl(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return rl(t.subTree);let n=e.suspense;return n&&n.activeBranch?rl(n.activeBranch):null}var il=e=>e.__isSuspense,al=Symbol(`_deferredEnter`),ol=Symbol.for(`v-fgt`),sl=Symbol.for(`v-txt`),cl=Symbol.for(`v-cmt`),ll=Symbol.for(`v-stc`),ul=[],dl=null;function z(e=!1){ul.push(dl=e?null:[])}function fl(){ul.pop(),dl=ul[ul.length-1]||null}var pl=1;function ml(e,t=!1){pl+=e,e<0&&dl&&t&&(dl.hasOnce=!0)}function hl(e){return e.dynamicChildren=pl>0?dl||n:null,fl(),pl>0&&dl&&dl.push(e),e}function B(e,t,n,r,i,a){return hl(V(e,t,n,r,i,a,!0))}function gl(e,t,n,r,i){return hl(xl(e,t,n,r,i,!0))}function _l(e){return e?e.__v_isVNode===!0:!1}function vl(e,t){return e.type===t.type&&e.key===t.key}var yl=({key:e})=>e??null,bl=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||br(e)||h(e)?{i:Ei,r:e,k:t,f:!!n}:e);function V(e,t=null,n=null,r=0,i=null,a=e===ol?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&yl(t),ref:t&&bl(t),scopeId:ea,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Ei};return s?(eu(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),pl>0&&!o&&dl&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&dl.push(c),c}var xl=function(e,t=null,n=null,r=0,i=null,a=!1){var o;if(e&&e!==yo||(e=cl),_l(e)){let r=Sl(e,t,!0);if(n&&eu(r,n),pl>0&&!a&&dl){let t=r.shapeFlag&6?dl.indexOf(e):-1;t>-1?dl[t]=r:dl.push(r)}return r.patchFlag=-2,r}if(o=e,h(o)&&`__vccOpts`in o&&(e=e.__vccOpts),t){t=function(e){return e?gr(e)?s({},e):oc(e)?s({},e[vu]||e):e:null}(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=P(e)),v(n)&&(gr(n)&&!d(n)&&(n=s({},n)),t.style=N(n))}let c=g(e)?1:il(e)?128:ma(e)?64:v(e)?4:h(e)?2:0;return V(e,t,n,r,i,c,a,!0)};function Sl(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?tu(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&yl(l),ref:t&&t.ref?n&&a?d(a)?a.concat(bl(t)):[a,bl(t)]:bl(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==ol?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Sl(e.ssContent),ssFallback:e.ssFallback&&Sl(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&va(u,c.clone(u)),u}function Cl(e=` `,t=0){return xl(sl,null,e,t)}function wl(e=``,t=!1){return t?(z(),gl(cl,null,e)):xl(cl,null,e)}function Tl(e){return e==null||typeof e==`boolean`?xl(cl):d(e)?xl(ol,null,e.slice()):_l(e)?El(e):xl(sl,null,String(e))}function El(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Sl(e)}function eu(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),eu(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!oc(t)?t._ctx=Ei:r===3&&Ei&&(Ei.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){eu(e,{default:t});return}t={default:t,_ctx:Ei},n=32}else t=String(t),r&64?(n=16,t=[Cl(t)]):n=8;e.children=t,e.shapeFlag|=n}function tu(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=P([t.class,r.class]));else if(e===`style`)t.style=N([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function nu(e,t,n,r=null){ai(e,t,7,[n,r])}var ru=ms(),iu=0;function au(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||ru,o={uid:iu++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Se(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:fc(i,a),emitsOptions:xs(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=ys.bind(null,o),e.ce&&e.ce(o),o}var ou=null,su=()=>ou||Ei,cu,lu;{let e=oe(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};cu=t(`__VUE_INSTANCE_SETTERS__`,e=>ou=e),lu=t(`__VUE_SSR_SETTERS__`,e=>pu=e)}var uu=e=>{let t=ou;return cu(e),e.scope.on(),()=>{e.scope.off(),cu(t)}},du=()=>{ou&&ou.scope.off(),cu(null)};function fu(e){return e.vnode.shapeFlag&4}var pu=!1;function mu(e,t=!1,n=!1){t&&lu(t);let{props:r,children:i}=e.vnode,a=fu(e);sc(e,r,a,t),bc(e,i,n||t);let o=a?hu(e,t):void 0;return t&&lu(!1),o}function hu(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Eo);let{setup:r}=n;if(r){ht();let n=e.setupContext=r.length>1?function(e){return{attrs:new Proxy(e.attrs,yu),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}(e):null,i=uu(e),a=ii(r,e,0,[e.props,n]),o=y(a);if(gt(),i(),(o||e.sp)&&!Ta(e)&&ba(e),o){if(a.then(du,du),t)return a.then(n=>{lu(!0);try{gu(e,n,t)}finally{lu(!1)}}).catch(t=>{oi(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else gu(e,a,t)}else _u(e,t)}function gu(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=Sr(t)),_u(e,n)}function _u(e,t,n){let i=e.type;e.render||=i.render||r;{let t=uu(e);ht();try{ns(e)}finally{gt(),t()}}}var vu=Symbol(),yu={get(e,t){return Et(e,`get`,``),t===vu?e:e[t]}};function bu(e){var t;return e.exposed?e.exposeProxy||=new Proxy(Sr((t=e.exposed,!u(t,`__v_skip`)&&Object.isExtensible(t)&&re(t,`__v_skip`,!0),t)),{get(t,n){if(n in t)return t[n];if(n in wo)return wo[n](e)},has(e,t){return t in e||t in wo}}):e.proxy}function xu(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}var Su=(e,t)=>wr(e,t,pu),Cu=`3.5.48`,wu=void 0,Tu=typeof window<`u`&&window.trustedTypes;if(Tu)try{wu=Tu.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Eu=wu?e=>wu.createHTML(e):e=>e,ed=`http://www.w3.org/2000/svg`,td=`http://www.w3.org/1998/Math/MathML`,nd=typeof document<`u`?document:null,rd=nd&&nd.createElement(`template`),id={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?nd.createElementNS(ed,e):t===`mathml`?nd.createElementNS(td,e):n?nd.createElement(e,{is:n}):nd.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>nd.createTextNode(e),createComment:e=>nd.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>nd.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{rd.innerHTML=Eu(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=rd.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},ad=Symbol(`_vtc`),od=Symbol(`_vod`),sd=Symbol(`_vsh`),cd={name:`show`,beforeMount(e,{value:t},n){e[od]=dd(e,n);let{transition:r}=n;r&&t?r.beforeEnter(e):ld(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),ld(e,!0),r.enter(e)):r.leave(e,()=>{ld(e,!1)}):ld(e,t))},beforeUnmount(e,{value:t}){ld(e,t)}};function ld(e,t){e.style.display=t?e[od]:`none`,e[sd]=!t}var ud;function dd(e,{props:t}){let n=e.style.display,r=t&&t.style;return n===`none`&&r&&(md(ud||=document.createElement(`div`),null,r),n=ud.style.display,ud.style.cssText=``),n===`none`?``:n}var fd=Symbol(``),pd=/(?:^|;)\s*display\s*:/;function md(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??gd(r,t,``)}else for(let e in t)n[e]??gd(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?gd(r,i,``):bd(e,i,!g(t)&&t?t[i]:void 0,o)||gd(r,i,o)}}else if(i){if(t!==n){let e=r[fd];e&&(n+=`;`+e),r.cssText=n,a=pd.test(n)}}else t&&e.removeAttribute(`style`);od in e&&(i&&t===n||(e[od]=a?r.display:``),e[sd]&&(r.display=`none`))}var hd=/\s*!important$/;function gd(e,t,n){if(d(n))n.forEach(n=>gd(e,t,n));else if(n??=``,t.startsWith(`--`))hd.test(n)?e.setProperty(t,n.replace(hd,``),`important`):e.setProperty(t,n);else{let r=yd(e,t);hd.test(n)?e.setProperty(A(r),n.replace(hd,``),`important`):e[r]=n}}var _d=[`Webkit`,`Moz`,`ms`],vd={};function yd(e,t){let n=vd[t];if(n)return n;let r=k(t);if(r!==`filter`&&r in e)return vd[t]=r;r=te(r);for(let n=0;n<_d.length;n++){let i=_d[n]+r;if(i in e)return vd[t]=i}return t}function bd(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var xd=`http://www.w3.org/1999/xlink`;function Sd(e,t,n,r,i,a=fe(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(xd,t.slice(6,t.length)):e.setAttributeNS(xd,t,n):n==null||a&&!pe(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Cd(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Eu(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=pe(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function wd(e,t,n,r){e.addEventListener(t,n,r)}var Td=Symbol(`_vei`);function Ed(e,t,n,r,i=null){let a=e[Td]||(e[Td]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=nf(t);r?wd(e,n,a[t]=sf(r,i),s):o&&(function(e,t,n,r){e.removeEventListener(t,n,r)}(e,n,o,s),a[t]=void 0)}}var ef=/(Once|Passive|Capture)$/,tf=/^on:?(?:Once|Passive|Capture)$/;function nf(e){let t,n;for(;(n=e.match(ef))&&!tf.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):A(e.slice(2)),t]}var rf=0,af=Promise.resolve(),of=()=>rf||=(af.then(()=>rf=0),Date.now());function sf(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&ai(e,t,5,a)}}else ai(r,t,5,[e])};return n.value=e,n.attached=of(),n}var cf=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,lf=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?function(e,t,n){let r=e[ad];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}(e,r,c):t===`style`?md(e,n,r):a(t)?o(t)||Ed(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):uf(e,t,r,c))?(Cd(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||Sd(e,t,r,c,s,t!==`value`)):e._isVueCE&&(df(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Cd(e,k(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Sd(e,t,r,c))};function uf(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&cf(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return cf(t)&&g(n)?!1:t in e}function df(e,t){let n=e._def.props;if(!n)return!1;let r=k(t);return Array.isArray(n)?n.some(e=>k(e)===r):Object.keys(n).some(e=>k(e)===r)}var ff=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>M(t,e):t};function pf(e){e.target.composing=!0}function mf(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var hf=Symbol(`_assign`),gf=Symbol(`_initialValue`);function _f(e,t,n){return t&&(e=e.trim()),n&&(e=ie(e)),e}var vf={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[gf]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[gf]=e.defaultValue.replace(/\r\n?/g,`
`))),e[hf]=ff(i);let a=r||i.props&&i.props.type===`number`;wd(e,t?`change`:`input`,t=>{t.target.composing||e[hf](_f(e.value,n,a))}),(n||a)&&wd(e,`change`,()=>{e.value=_f(e.value,n,a)}),t||(wd(e,`compositionstart`,pf),wd(e,`compositionend`,mf),wd(e,`change`,mf))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[gf];delete e[gf],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[hf](_f(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[hf]=ff(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?ie(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},yf={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,wd(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?ie(Sf(e)):Sf(e)),r=e.multiple,i=r?p(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?d(i)?t.slice():t:i];try{e[hf](i)}finally{hi(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[hf]=ff(r)},mounted(e,{value:t,modifiers:{number:n}}){xf(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[hf]=ff(n)},updated(e,{value:t,modifiers:{number:n}}){let r=e._pendingValue;e._pendingValue=void 0,r&&r[0]===e.multiple&&bf(t,r[1],r[0])||xf(e,t,n)}};function bf(e,t,n){if(!n||d(e))return I(e,t);if(p(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}function xf(e,t,n=!1){let r=e.multiple,i=d(t);if(!r||i||p(t)){for(let a=0,o=e.options.length;a<o;a++){let o=e.options[a],s=Sf(o);if(r){if(i){let e=typeof s;o.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(s)):_e(t,s)>-1}else o.selected=t.has(s)||n&&typeof s==`string`&&t.has(ie(s))}else if(I(Sf(o),t)){e.selectedIndex!==a&&(e.selectedIndex=a);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Sf(e){return`_value`in e?e._value:e.value}var Cf=[`ctrl`,`shift`,`alt`,`meta`],wf={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Cf.some(n=>e[`${n}Key`]&&!t.includes(n))},Tf=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=wf[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Ef={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},ep=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`),i=n[r];if(i)return i;let a=t.some(e=>e===`left`||e===`right`);return n[r]=(n=>{if(!(`key`in n))return a?e(n):void 0;let r=A(n.key);if(t.some(e=>e===r||Ef[e]===r))return e(n)})},tp=s({patchProp:lf},id),np,rp=((...e)=>{let t=(np||=function(e){return Cc(e)}(tp)).createApp(...e),{mount:n}=t;return t.mount=e=>{let r=g(e)?document.querySelector(e):e;if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,ip(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function ip(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}var ap=e=>new Promise(t=>setTimeout(t,e));function op(e){let t=String(e||``).toLowerCase().replace(/[\s，。,.、；;：:！!？?「」“”"'（）()]/g,``),n=new Set;for(let e=0;e<t.length-1;e++)n.add(t.slice(e,e+2));return n}function sp(e,t){let n=op(e),r=op(t);if(!n.size||!r.size)return 0;let i=0;for(let e of n)r.has(e)&&i++;return 2*i/(n.size+r.size)}var cp=`apartment`,lp={templates:[{id:`studio-28-l`,name:`28㎡ 奇葩出租屋（L型拐角）`,shortName:`28㎡ L型出租屋`,tag:`爆款粉丝户型`,areaSqm:28.2,wallHeightCm:260,wallThicknessCm:16,polygon:[{x:0,z:0},{x:580,z:0},{x:580,z:520},{x:140,z:520},{x:140,z:380},{x:0,z:380}],zones:[{id:`bath`,label:`卫浴湿区`,x:0,z:0,widthCm:160,depthCm:175,material:`tile-bath`},{id:`kitchen`,label:`迷你厨区`,x:0,z:175,widthCm:95,depthCm:205,material:`tile-kitchen`}],openings:[{id:`win-main`,type:`window`,wallIndex:0,offsetCm:215,widthCm:260,sillHeightCm:78,heightCm:152,label:`主采光窗`},{id:`win-side`,type:`window`,wallIndex:5,offsetCm:235,widthCm:105,sillHeightCm:178,heightCm:56,label:`卫浴高窗`},{id:`door-entry`,type:`door`,wallIndex:2,offsetCm:315,widthCm:88,sillHeightCm:0,heightCm:208,hinge:`end`,label:`入户门`}]},{id:`studio-18-narrow`,name:`18㎡ 极小长条单间`,shortName:`18㎡ 长条单间`,tag:`高频踩坑`,areaSqm:18,wallHeightCm:255,wallThicknessCm:16,polygon:[{x:0,z:0},{x:600,z:0},{x:600,z:300},{x:0,z:300}],zones:[{id:`bath`,label:`卫浴`,x:0,z:0,widthCm:145,depthCm:145,material:`tile-bath`},{id:`kitchen`,label:`厨台`,x:145,z:0,widthCm:135,depthCm:75,material:`tile-kitchen`}],openings:[{id:`win-main`,type:`window`,wallIndex:0,offsetCm:320,widthCm:210,sillHeightCm:82,heightCm:145,label:`南向窗`},{id:`door-entry`,type:`door`,wallIndex:2,offsetCm:485,widthCm:85,sillHeightCm:0,heightCm:205,hinge:`end`,label:`入户门`}]},{id:`studio-36-loft`,name:`36㎡ 一室一厅带小阳台`,shortName:`36㎡ 带阳台一居`,tag:`舒适升级`,areaSqm:35.8,wallHeightCm:268,wallThicknessCm:16,polygon:[{x:0,z:0},{x:640,z:0},{x:640,z:560},{x:0,z:560}],zones:[{id:`bath`,label:`卫浴`,x:0,z:0,widthCm:170,depthCm:185,material:`tile-bath`},{id:`balcony`,label:`阳光阳台`,x:170,z:0,widthCm:470,depthCm:95,material:`tile-balcony`},{id:`kitchen`,label:`开放厨区`,x:0,z:185,widthCm:100,depthCm:200,material:`tile-kitchen`}],openings:[{id:`win-main`,type:`window`,wallIndex:0,offsetCm:205,widthCm:350,sillHeightCm:58,heightCm:180,label:`落地景观窗`},{id:`win-side`,type:`window`,wallIndex:3,offsetCm:390,widthCm:100,sillHeightCm:175,heightCm:58,label:`侧高窗`},{id:`door-entry`,type:`door`,wallIndex:2,offsetCm:495,widthCm:90,sillHeightCm:0,heightCm:210,hinge:`end`,label:`入户门`}]}],catalog:[{id:`bed-120`,name:`1.2m 单人原木床`,category:`sleep`,role:`bed`,model:`bed`,widthCm:120,depthCm:200,heightCm:88,priceCny:699,color:`#D8B58A`,accentColor:`#F5EFE6`,secondaryColor:`#C5D3C0`,note:`含基础椰棕床垫`},{id:`bed-150`,name:`1.5m 双人奶油床`,category:`sleep`,role:`bed`,model:`bed`,widthCm:150,depthCm:200,heightCm:94,priceCny:980,color:`#E5D5C3`,accentColor:`#FAF6F0`,secondaryColor:`#D9A78B`,note:`小户型最易挤占过道`},{id:`bed-150-gaming`,name:`1.5m 深灰布艺床`,category:`sleep`,role:`bed`,model:`bed`,widthCm:150,depthCm:200,heightCm:92,priceCny:1180,color:`#5C6470`,accentColor:`#E9ECEF`,secondaryColor:`#8B9EB3`,note:`防猫抓科技布`},{id:`bed-120-care`,name:`1.2m 适老低矮护理床`,category:`sleep`,role:`bed`,model:`bed`,widthCm:120,depthCm:200,heightCm:76,priceCny:1680,color:`#E8DFD3`,accentColor:`#FBF8F3`,secondaryColor:`#B8C9C4`,note:`床面 42cm 方便起坐`},{id:`nightstand`,name:`迷你床头柜`,category:`sleep`,role:`decor`,model:`nightstand`,widthCm:40,depthCm:40,heightCm:50,priceCny:119,color:`#D9B991`,accentColor:`#F5EFE6`,emissiveEvening:!0},{id:`wardrobe-120`,name:`1.2m 对开门衣柜`,category:`storage`,role:`wardrobe`,model:`wardrobe`,widthCm:120,depthCm:58,heightCm:200,priceCny:540,color:`#F2ECE2`,accentColor:`#C8A986`,doorSwing:{side:`front`,clearanceCm:55,type:`hinged`,label:`衣柜门`},note:`平开门前需留 ≥55cm`},{id:`wardrobe-100`,name:`1.0m 极简小衣柜`,category:`storage`,role:`wardrobe`,model:`wardrobe`,widthCm:100,depthCm:52,heightCm:195,priceCny:420,color:`#EFE9DF`,accentColor:`#D0B493`,doorSwing:{side:`front`,clearanceCm:48,type:`hinged`,label:`衣柜门`},note:`窄深省空间`},{id:`shoe-cabinet`,name:`超薄翻斗鞋柜`,category:`storage`,role:`shoe`,model:`shoe-cabinet`,widthCm:80,depthCm:28,heightCm:98,priceCny:168,color:`#F3EDE4`,accentColor:`#C9A882`},{id:`bookshelf`,name:`开放式置物架`,category:`storage`,role:`decor`,model:`bookshelf`,widthCm:80,depthCm:34,heightCm:165,priceCny:199,color:`#DFC4A3`,accentColor:`#FAF5EE`},{id:`desk-120`,name:`1.2m 原木书桌`,category:`work`,role:`desk`,model:`desk`,widthCm:120,depthCm:60,heightCm:75,priceCny:289,color:`#D8B78E`,accentColor:`#3B4252`,secondaryColor:`#F4EFE8`,emissiveEvening:!0},{id:`desk-140-gaming`,name:`1.4m 双屏电竞桌`,category:`work`,role:`desk`,model:`desk`,widthCm:140,depthCm:65,heightCm:75,priceCny:890,color:`#3F4552`,accentColor:`#7CC6FE`,secondaryColor:`#F29F6D`,emissiveEvening:!0,note:`含洞洞板与氛围灯带`},{id:`chair-minimal`,name:`简约餐/书椅`,category:`work`,role:`decor`,model:`chair`,widthCm:46,depthCm:46,heightCm:82,priceCny:129,color:`#C7A27C`,accentColor:`#F0E6D8`},{id:`chair-ergo`,name:`人体工学电竞椅`,category:`work`,role:`decor`,model:`chair`,widthCm:58,depthCm:56,heightCm:112,priceCny:760,color:`#464D5B`,accentColor:`#E89973`},{id:`sofa-140`,name:`1.4m 双人小沙发`,category:`living`,role:`sofa`,model:`sofa`,widthCm:140,depthCm:76,heightCm:78,priceCny:799,color:`#E7DDD0`,accentColor:`#D69F7E`},{id:`sofa-90`,name:`0.9m 懒人单人沙发`,category:`living`,role:`sofa`,model:`sofa`,widthCm:88,depthCm:78,heightCm:76,priceCny:359,color:`#D8C7B4`,accentColor:`#A8BCA1`},{id:`coffee-table`,name:`圆角小茶几`,category:`living`,role:`decor`,model:`coffee-table`,widthCm:80,depthCm:48,heightCm:42,priceCny:149,color:`#DEC29F`,accentColor:`#F8F3EC`},{id:`dining-table`,name:`0.8m 圆形小餐桌`,category:`living`,role:`sofa`,model:`dining-table`,widthCm:80,depthCm:80,heightCm:74,priceCny:269,color:`#F5EFE7`,accentColor:`#CFAF89`},{id:`kitchen-120`,name:`1.2m 一体灶台水槽`,category:`kitchen`,role:`kitchen`,model:`kitchen-counter`,widthCm:120,depthCm:58,heightCm:86,priceCny:0,color:`#F2ECE3`,accentColor:`#8B949E`,secondaryColor:`#D9C3A8`,note:`原房自带厨台`},{id:`fridge-55`,name:`双门小冰箱`,category:`kitchen`,role:`fridge`,model:`fridge`,widthCm:54,depthCm:56,heightCm:158,priceCny:0,color:`#E6EAE8`,accentColor:`#B8C1BE`,doorSwing:{side:`front`,clearanceCm:50,type:`hinged`,label:`冰箱门`},note:`开门前需留 ≥50cm`},{id:`vanity-60`,name:`0.6m 洗手台镜柜`,category:`bath`,role:`vanity`,model:`vanity`,widthCm:62,depthCm:46,heightCm:175,priceCny:0,color:`#F7F5F0`,accentColor:`#B9D0D9`,note:`原房自带卫浴`},{id:`toilet`,name:`陶瓷座便器`,category:`bath`,role:`toilet`,model:`toilet`,widthCm:42,depthCm:64,heightCm:76,priceCny:0,color:`#FBFBF9`,accentColor:`#DCE1E3`},{id:`cat-tree`,name:`实木通天猫爬架`,category:`pet`,role:`pet`,model:`cat-tree`,widthCm:56,depthCm:56,heightCm:168,priceCny:420,color:`#D7B58C`,accentColor:`#F3E5D0`,secondaryColor:`#E59F71`},{id:`cat-litter`,name:`封闭式智能猫砂盆`,category:`pet`,role:`pet`,model:`cat-litter`,widthCm:52,depthCm:52,heightCm:50,priceCny:899,color:`#F5F2EC`,accentColor:`#98A8B3`},{id:`grab-bar`,name:`L型防滑安全扶手`,category:`elderly`,role:`elderly`,model:`grab-bar`,widthCm:70,depthCm:14,heightCm:88,priceCny:188,color:`#F2B84B`,accentColor:`#F8F6F2`,note:`防撞圆角高对比度`},{id:`rug-160`,name:`奶油棋盘地毯`,category:`decor`,role:`rug`,model:`rug`,widthCm:160,depthCm:120,heightCm:2,priceCny:89,color:`#EFE5D6`,accentColor:`#D6C2A8`,walkable:!0},{id:`rug-180-cool`,name:`雾蓝编织地毯`,category:`decor`,role:`rug`,model:`rug`,widthCm:180,depthCm:130,heightCm:2,priceCny:149,color:`#CFD9E2`,accentColor:`#9FB1C1`,walkable:!0},{id:`plant-tall`,name:`大型琴叶榕绿植`,category:`decor`,role:`decor`,model:`plant`,widthCm:44,depthCm:44,heightCm:132,priceCny:98,color:`#6E9A6E`,accentColor:`#D49A74`},{id:`floor-lamp`,name:`百褶暖光落地灯`,category:`decor`,role:`lamp`,model:`floor-lamp`,widthCm:38,depthCm:38,heightCm:152,priceCny:159,color:`#F7E7C6`,accentColor:`#C8A377`,emissiveEvening:!0},{id:`bed-180`,name:`1.8m 双人大床`,category:`sleep`,role:`bed`,model:`bed`,widthCm:180,depthCm:200,heightCm:96,priceCny:1580,color:`#DCCBB6`,accentColor:`#FAF6F0`,secondaryColor:`#B9C4CF`,note:`主卧大床，房间面宽建议 ≥3m`},{id:`bed-90-kid`,name:`0.9m 儿童床`,category:`sleep`,role:`bed`,model:`bed`,widthCm:90,depthCm:190,heightCm:78,priceCny:599,color:`#F1DFC2`,accentColor:`#FFFBF2`,secondaryColor:`#F2B8A0`,note:`儿童/青少年单人床`},{id:`bunk-bed`,name:`上下铺儿童床`,category:`sleep`,role:`bed`,model:`bunk-bed`,widthCm:100,depthCm:200,heightCm:165,priceCny:1299,color:`#E3C79F`,accentColor:`#FBF6EC`,secondaryColor:`#A9C7DC`,note:`二孩共用一间时省面积`},{id:`crib`,name:`实木婴儿床`,category:`sleep`,role:`crib`,model:`crib`,widthCm:70,depthCm:130,heightCm:95,priceCny:499,color:`#EBD9BC`,accentColor:`#FFFDF8`,note:`建议紧挨大床一侧`},{id:`tatami-150`,name:`1.5m 榻榻米地台床`,category:`sleep`,role:`bed`,model:`tatami`,widthCm:150,depthCm:200,heightCm:42,priceCny:1880,color:`#D9BE93`,accentColor:`#D8DCB8`,secondaryColor:`#F4EEE2`,note:`日式原木地台，含床垫`},{id:`wardrobe-180`,name:`1.8m 推拉门大衣柜`,category:`storage`,role:`wardrobe`,model:`wardrobe`,widthCm:180,depthCm:60,heightCm:220,priceCny:1580,color:`#F0EAE0`,accentColor:`#BFA282`,note:`推拉门，门前不需开门净空`},{id:`cabinet-80`,name:`0.8m 五斗柜`,category:`storage`,role:`decor`,model:`cabinet`,widthCm:80,depthCm:42,heightCm:95,priceCny:329,color:`#E9DCC8`,accentColor:`#B9976F`},{id:`bookshelf-120`,name:`1.2m 通顶书柜`,category:`storage`,role:`decor`,model:`bookshelf`,widthCm:120,depthCm:32,heightCm:200,priceCny:459,color:`#DDBF98`,accentColor:`#FAF5EE`},{id:`toy-shelf`,name:`儿童玩具收纳架`,category:`storage`,role:`decor`,model:`bookshelf`,widthCm:100,depthCm:36,heightCm:80,priceCny:189,color:`#F3E3C4`,accentColor:`#F5B69C`},{id:`desk-100-kid`,name:`1.0m 儿童学习桌`,category:`work`,role:`desk`,model:`desk`,widthCm:100,depthCm:60,heightCm:75,priceCny:399,color:`#EFD9B4`,accentColor:`#3B4252`,secondaryColor:`#F4EFE8`,emissiveEvening:!0},{id:`desk-160`,name:`1.6m 大书桌`,category:`work`,role:`desk`,model:`desk`,widthCm:160,depthCm:70,heightCm:75,priceCny:690,color:`#CFAE85`,accentColor:`#3B4252`,secondaryColor:`#F4EFE8`,emissiveEvening:!0},{id:`dresser`,name:`0.8m 梳妆台`,category:`storage`,role:`decor`,model:`dresser`,widthCm:80,depthCm:42,heightCm:130,priceCny:359,color:`#F3EADC`,accentColor:`#D9EEF5`,note:`配一把椅子`},{id:`sofa-200`,name:`2.0m 三人沙发`,category:`living`,role:`sofa`,model:`sofa`,widthCm:200,depthCm:88,heightCm:80,priceCny:1680,color:`#E2D8CB`,accentColor:`#C9A88A`},{id:`tv-stand-160`,name:`1.6m 电视柜（含 55 寸电视）`,category:`living`,role:`tv`,model:`tv-stand`,widthCm:160,depthCm:40,heightCm:115,priceCny:2299,color:`#D9BC95`,accentColor:`#22262E`,emissiveEvening:!0,note:`放在沙发或床正对的墙`},{id:`projector-screen`,name:`100 寸投影幕布（含投影仪）`,category:`living`,role:`tv`,model:`screen`,widthCm:220,depthCm:12,heightCm:200,priceCny:2499,color:`#F6F6F2`,accentColor:`#2B303A`,emissiveEvening:!0,note:`贴墙，需沙发或床正对`},{id:`dining-table-120`,name:`1.2m 长方餐桌`,category:`living`,role:`dining`,model:`dining-table-rect`,widthCm:120,depthCm:70,heightCm:75,priceCny:459,color:`#E3C9A4`,accentColor:`#C6A77F`,note:`可配 2~4 把椅子`},{id:`piano`,name:`电钢琴`,category:`living`,role:`decor`,model:`piano`,widthCm:138,depthCm:42,heightCm:85,priceCny:2899,color:`#2F333B`,accentColor:`#F5F3EE`,note:`配一把椅子`},{id:`treadmill`,name:`折叠跑步机`,category:`living`,role:`decor`,model:`treadmill`,widthCm:70,depthCm:160,heightCm:120,priceCny:1699,color:`#3A3F49`,accentColor:`#E89973`},{id:`yoga-mat`,name:`瑜伽垫`,category:`decor`,role:`rug`,model:`rug`,widthCm:65,depthCm:180,heightCm:1,priceCny:59,color:`#C9B8E0`,accentColor:`#B4A0D2`,walkable:!0},{id:`washer`,name:`滚筒洗衣机`,category:`bath`,role:`decor`,model:`washer`,widthCm:60,depthCm:58,heightCm:85,priceCny:1499,color:`#F4F5F3`,accentColor:`#9CA9B3`},{id:`shower`,name:`0.9m 淋浴房`,category:`bath`,role:`decor`,model:`shower`,widthCm:90,depthCm:90,heightCm:200,priceCny:1200,color:`#E8F0F2`,accentColor:`#B9D0D9`},{id:`dog-bed`,name:`宠物狗窝`,category:`pet`,role:`pet`,model:`pet-bed`,widthCm:80,depthCm:60,heightCm:22,priceCny:129,color:`#C9B092`,accentColor:`#F3E9DA`}],categories:{sleep:{label:`睡眠`,emoji:`🛏️`},storage:{label:`收纳`,emoji:`🚪`},work:{label:`办公`,emoji:`💻`},living:{label:`休闲`,emoji:`🛋️`},kitchen:{label:`厨电`,emoji:`🍳`},bath:{label:`卫浴`,emoji:`🪥`},pet:{label:`养猫`,emoji:`🐱`},elderly:{label:`适老`,emoji:`🤍`},decor:{label:`软装`,emoji:`🪴`}},presetsByTemplate:JSON.parse(`{"studio-28-l":[{"id":"original","name":"原始布局","badge":"待爆改","budgetHint":"现状","accent":"#E06D53","description":"房东乱塞大床与衣柜，床尾过道仅 48cm 撞腿，衣柜门也被挡住打不开。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":120,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":112,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":30,"z":248,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":342,"rotation":270,"priceOverride":0},{"catalogId":"bed-150","x":478,"z":110,"rotation":90,"priceOverride":0},{"catalogId":"wardrobe-120","x":470,"z":260,"rotation":180,"priceOverride":0},{"catalogId":"desk-120","x":470,"z":488,"rotation":180,"priceOverride":0},{"catalogId":"chair-minimal","x":470,"z":432,"rotation":0,"priceOverride":0},{"catalogId":"sofa-140","x":292,"z":120,"rotation":270,"priceOverride":0},{"catalogId":"shoe-cabinet","x":320,"z":504,"rotation":180,"priceOverride":0}]},{"id":"minimal-2k","name":"¥2000 极简","badge":"租房爆款","budgetHint":"≈¥1,990","accent":"#5B9A7A","description":"顺墙释放 90cm+ 阳光主通道，1.2m 原木床 + 采光窗边书桌，全部柜门畅通。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":120,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":112,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":30,"z":248,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":342,"rotation":270,"priceOverride":0},{"catalogId":"bed-120","x":518,"z":102,"rotation":0},{"catalogId":"nightstand","x":432,"z":22,"rotation":0},{"catalogId":"desk-120","x":300,"z":32,"rotation":0},{"catalogId":"chair-minimal","x":300,"z":96,"rotation":180},{"catalogId":"wardrobe-100","x":552,"z":380,"rotation":90},{"catalogId":"rug-160","x":335,"z":245,"rotation":0},{"catalogId":"plant-tall","x":552,"z":492,"rotation":0},{"catalogId":"shoe-cabinet","x":365,"z":504,"rotation":180}]},{"id":"cat-gaming-5k","name":"¥5000 养猫电竞","badge":"年轻人最爱","budgetHint":"≈¥4,997","accent":"#6376B8","description":"1.4m 双屏电竞桌直面自然光 + 通天猫爬架观景位 + 1.5m 防猫抓大床。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":120,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":112,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":30,"z":248,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":342,"rotation":270,"priceOverride":0},{"catalogId":"desk-140-gaming","x":275,"z":34,"rotation":0},{"catalogId":"chair-ergo","x":275,"z":102,"rotation":180},{"catalogId":"cat-tree","x":382,"z":30,"rotation":0},{"catalogId":"bed-150-gaming","x":503,"z":102,"rotation":0},{"catalogId":"wardrobe-120","x":549,"z":390,"rotation":90},{"catalogId":"cat-litter","x":342,"z":492,"rotation":180},{"catalogId":"rug-180-cool","x":315,"z":265,"rotation":0},{"catalogId":"floor-lamp","x":550,"z":492,"rotation":0}]},{"id":"elderly-care","name":"适老化改造","badge":"80cm 无障碍","budgetHint":"≈¥3,460","accent":"#C98A3E","description":"全屋主通道自动按 ≥80cm 轮椅/助行器标准校验，增设低矮护理床与防滑扶手。","accessibilityMode":"elderly","items":[{"catalogId":"vanity-60","x":32,"z":120,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":112,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"grab-bar","x":152,"z":42,"rotation":90},{"catalogId":"kitchen-120","x":30,"z":248,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":342,"rotation":270,"priceOverride":0},{"catalogId":"bed-120-care","x":518,"z":104,"rotation":0},{"catalogId":"nightstand","x":432,"z":24,"rotation":0},{"catalogId":"dining-table","x":275,"z":58,"rotation":0},{"catalogId":"chair-minimal","x":275,"z":126,"rotation":180},{"catalogId":"wardrobe-100","x":552,"z":388,"rotation":90},{"catalogId":"sofa-90","x":375,"z":478,"rotation":180},{"catalogId":"floor-lamp","x":446,"z":494,"rotation":0},{"catalogId":"plant-tall","x":552,"z":494,"rotation":0}]}],"studio-18-narrow":[{"id":"original","name":"原始布局","badge":"待爆改","budgetHint":"现状","accent":"#E06D53","description":"3m 窄开间横放双人床，床边仅剩 44cm，衣柜门根本打不开。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":105,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":108,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":212,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"fridge-55","x":305,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"bed-150","x":522,"z":102,"rotation":0,"priceOverride":0},{"catalogId":"wardrobe-120","x":396,"z":155,"rotation":270,"priceOverride":0},{"catalogId":"desk-120","x":245,"z":268,"rotation":180,"priceOverride":0},{"catalogId":"chair-minimal","x":245,"z":214,"rotation":0,"priceOverride":0}]},{"id":"minimal-2k","name":"¥2000 极简","badge":"租房爆款","budgetHint":"≈¥1,890","accent":"#5B9A7A","description":"改用 1.2m 纵置单人床 + 窗边窄桌，3m 宽单间也能留出 1m+ 通畅动线。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":105,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":108,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":212,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"fridge-55","x":305,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"bed-120","x":498,"z":62,"rotation":90},{"catalogId":"desk-120","x":420,"z":268,"rotation":180},{"catalogId":"chair-minimal","x":420,"z":212,"rotation":0},{"catalogId":"wardrobe-100","x":255,"z":272,"rotation":180},{"catalogId":"rug-160","x":390,"z":162,"rotation":0},{"catalogId":"plant-tall","x":572,"z":272,"rotation":0}]},{"id":"cat-gaming-5k","name":"¥5000 养猫电竞","badge":"年轻人最爱","budgetHint":"≈¥4,620","accent":"#6376B8","description":"紧凑电竞一角 + 窗边猫爬架，把 18㎡ 压榨出治愈幸福感。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":105,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":108,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":212,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"fridge-55","x":305,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"bed-120","x":498,"z":62,"rotation":90},{"catalogId":"desk-140-gaming","x":440,"z":266,"rotation":180},{"catalogId":"chair-ergo","x":440,"z":204,"rotation":0},{"catalogId":"cat-tree","x":364,"z":30,"rotation":0},{"catalogId":"cat-litter","x":195,"z":272,"rotation":180},{"catalogId":"wardrobe-100","x":292,"z":272,"rotation":180},{"catalogId":"floor-lamp","x":574,"z":274,"rotation":0}]},{"id":"elderly-care","name":"适老化改造","badge":"80cm 无障碍","budgetHint":"≈¥2,980","accent":"#C98A3E","description":"精简冗余家具，确保 18㎡ 单间中心通道 ≥80cm。","accessibilityMode":"elderly","items":[{"catalogId":"vanity-60","x":32,"z":105,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":108,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"grab-bar","x":140,"z":42,"rotation":90},{"catalogId":"kitchen-120","x":212,"z":30,"rotation":0,"priceOverride":0},{"catalogId":"bed-120-care","x":498,"z":62,"rotation":90},{"catalogId":"dining-table","x":350,"z":256,"rotation":0},{"catalogId":"chair-minimal","x":416,"z":256,"rotation":90},{"catalogId":"wardrobe-100","x":215,"z":272,"rotation":180},{"catalogId":"floor-lamp","x":572,"z":274,"rotation":0}]}],"studio-36-loft":[{"id":"original","name":"原始布局","badge":"待爆改","budgetHint":"现状","accent":"#E06D53","description":"大开间功能混乱，沙发与茶几把动线挤成 45cm 细缝。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":122,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":118,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":30,"z":252,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":348,"rotation":270,"priceOverride":0},{"catalogId":"bed-150","x":536,"z":175,"rotation":90,"priceOverride":0},{"catalogId":"wardrobe-120","x":535,"z":325,"rotation":180,"priceOverride":0},{"catalogId":"sofa-140","x":320,"z":260,"rotation":0,"priceOverride":0},{"catalogId":"coffee-table","x":320,"z":362,"rotation":0,"priceOverride":0},{"catalogId":"desk-120","x":320,"z":526,"rotation":180,"priceOverride":0}]},{"id":"minimal-2k","name":"¥2000 极简","badge":"租房爆款","budgetHint":"≈¥2,290","accent":"#5B9A7A","description":"阳台独享阅读绿植区，卧区与会客区自然分隔，通透明亮。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":122,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":118,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":30,"z":252,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":348,"rotation":270,"priceOverride":0},{"catalogId":"bed-150","x":562,"z":205,"rotation":0},{"catalogId":"nightstand","x":462,"z":125,"rotation":0},{"catalogId":"desk-120","x":315,"z":125,"rotation":0},{"catalogId":"chair-minimal","x":315,"z":188,"rotation":180},{"catalogId":"wardrobe-120","x":608,"z":425,"rotation":90},{"catalogId":"sofa-90","x":310,"z":516,"rotation":180},{"catalogId":"rug-160","x":340,"z":345,"rotation":0},{"catalogId":"plant-tall","x":215,"z":36,"rotation":0},{"catalogId":"plant-tall","x":604,"z":36,"rotation":0}]},{"id":"cat-gaming-5k","name":"¥5000 养猫电竞","badge":"年轻人最爱","budgetHint":"≈¥5,280","accent":"#6376B8","description":"独立阳台猫主子晒太阳区 + 双屏电竞角 + 舒适会客沙发。","accessibilityMode":"standard","items":[{"catalogId":"vanity-60","x":32,"z":122,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":118,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"kitchen-120","x":30,"z":252,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":348,"rotation":270,"priceOverride":0},{"catalogId":"cat-tree","x":245,"z":42,"rotation":0},{"catalogId":"plant-tall","x":605,"z":42,"rotation":0},{"catalogId":"desk-140-gaming","x":320,"z":132,"rotation":0},{"catalogId":"chair-ergo","x":320,"z":200,"rotation":180},{"catalogId":"bed-150-gaming","x":562,"z":205,"rotation":0},{"catalogId":"wardrobe-120","x":608,"z":425,"rotation":90},{"catalogId":"sofa-140","x":335,"z":518,"rotation":180},{"catalogId":"coffee-table","x":335,"z":428,"rotation":0},{"catalogId":"cat-litter","x":462,"z":530,"rotation":180},{"catalogId":"rug-180-cool","x":345,"z":360,"rotation":0},{"catalogId":"floor-lamp","x":608,"z":530,"rotation":0}]},{"id":"elderly-care","name":"适老化改造","badge":"80cm 无障碍","budgetHint":"≈¥3,680","accent":"#C98A3E","description":"36㎡ 宽敞回转空间，全屋无障碍 80cm+ 环形动线。","accessibilityMode":"elderly","items":[{"catalogId":"vanity-60","x":32,"z":122,"rotation":270,"priceOverride":0},{"catalogId":"toilet","x":118,"z":36,"rotation":0,"priceOverride":0},{"catalogId":"grab-bar","x":162,"z":42,"rotation":90},{"catalogId":"kitchen-120","x":30,"z":252,"rotation":270,"priceOverride":0},{"catalogId":"fridge-55","x":30,"z":348,"rotation":270,"priceOverride":0},{"catalogId":"bed-120-care","x":576,"z":208,"rotation":0},{"catalogId":"nightstand","x":488,"z":128,"rotation":0},{"catalogId":"dining-table","x":320,"z":158,"rotation":0},{"catalogId":"chair-minimal","x":320,"z":226,"rotation":180},{"catalogId":"wardrobe-100","x":610,"z":425,"rotation":90},{"catalogId":"sofa-90","x":345,"z":516,"rotation":180},{"catalogId":"floor-lamp","x":422,"z":532,"rotation":0},{"catalogId":"plant-tall","x":225,"z":38,"rotation":0}]}]}`),dashboardUrl:``},up=JSON.parse(`[{"id":"bedroom","prompt":"画一间 15 平米的主卧，1.8 米床、大衣柜、靠窗书桌","fromRoomId":null,"elapsedMs":10387,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"15㎡ 主卧，1.8米床靠东墙，大衣柜靠西墙，书桌靠北窗","durationMs":10387}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"6 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"主卧","accessibilityMode":"standard","summary":"15㎡ 主卧，1.8米床靠东墙，大衣柜靠西墙，书桌靠北窗","source":"ai","score":100,"budgetCny":3816,"rounds":1,"newRoom":true,"notes":[]},"room":{"id":"ai-ab9574","name":"主卧（15㎡）","shortName":"主卧","tag":"AI 生成","areaSqm":15,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":300,"z":0},{"x":300,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":165,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":70,"widthCm":160,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-b875ea4a","catalogId":"desk-120","x":151,"z":32,"rotation":0},{"uid":"ai-7af72161","catalogId":"chair-minimal","x":151,"z":88,"rotation":180},{"uid":"ai-48b4a640","catalogId":"bed-180","x":198,"z":261,"rotation":90},{"uid":"ai-ae30ae38","catalogId":"nightstand","x":278,"z":374,"rotation":90},{"uid":"ai-aa545f13","catalogId":"nightstand","x":278,"z":148,"rotation":90},{"uid":"ai-51d94dbf","catalogId":"wardrobe-180","x":32,"z":99,"rotation":270}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":45,"maxX":135,"minZ":410,"maxZ":500},"blocked":false,"blockedByCm":0,"arc":{"cx":45,"cz":500,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":5.9,"occupancyRatio":0.39544,"minPassageCm":60}}}],"room":{"id":"ai-ab9574","name":"主卧（15㎡）","shortName":"主卧","tag":"AI 生成","areaSqm":15,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":300,"z":0},{"x":300,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":165,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":70,"widthCm":160,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-b875ea4a","catalogId":"desk-120","x":151,"z":32,"rotation":0},{"uid":"ai-7af72161","catalogId":"chair-minimal","x":151,"z":88,"rotation":180},{"uid":"ai-48b4a640","catalogId":"bed-180","x":198,"z":261,"rotation":90},{"uid":"ai-ae30ae38","catalogId":"nightstand","x":278,"z":374,"rotation":90},{"uid":"ai-aa545f13","catalogId":"nightstand","x":278,"z":148,"rotation":90},{"uid":"ai-51d94dbf","catalogId":"wardrobe-180","x":32,"z":99,"rotation":270}]},{"id":"bedroom-edit","prompt":"把床换成 1.5 米的，再加一个书架","fromRoomId":"ai-ab9574","elapsedMs":7184,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"将床换成1.5米双人床，并在房间内增加一个书架","durationMs":7184}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"7 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"AI 布局","accessibilityMode":"standard","summary":"将床换成1.5米双人床，并在房间内增加一个书架","source":"ai","score":100,"budgetCny":3675,"rounds":1,"newRoom":false,"notes":[]},"room":null,"items":[{"uid":"ai-b875ea4a","catalogId":"desk-120","x":151,"z":32,"rotation":0},{"uid":"ai-7af72161","catalogId":"chair-minimal","x":151,"z":88,"rotation":180},{"uid":"ai-51d94dbf","catalogId":"wardrobe-180","x":32,"z":99,"rotation":270},{"uid":"ai-48b4a640","catalogId":"bed-150","x":198,"z":256,"rotation":90},{"uid":"ai-aa545f13","catalogId":"nightstand","x":278,"z":354,"rotation":90},{"uid":"ai-ae30ae38","catalogId":"nightstand","x":278,"z":158,"rotation":90},{"uid":"ai-605cafe4","catalogId":"bookshelf-120","x":18,"z":299,"rotation":270}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":45,"maxX":135,"minZ":410,"maxZ":500},"blocked":false,"blockedByCm":0,"arc":{"cx":45,"cz":500,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":5.7,"occupancyRatio":0.38104,"minPassageCm":64}}}],"room":{"id":"ai-ab9574","name":"主卧（15㎡）","shortName":"主卧","tag":"AI 生成","areaSqm":15,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":300,"z":0},{"x":300,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":165,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":70,"widthCm":160,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-b875ea4a","catalogId":"desk-120","x":151,"z":32,"rotation":0},{"uid":"ai-7af72161","catalogId":"chair-minimal","x":151,"z":88,"rotation":180},{"uid":"ai-51d94dbf","catalogId":"wardrobe-180","x":32,"z":99,"rotation":270},{"uid":"ai-48b4a640","catalogId":"bed-150","x":198,"z":256,"rotation":90},{"uid":"ai-aa545f13","catalogId":"nightstand","x":278,"z":354,"rotation":90},{"uid":"ai-ae30ae38","catalogId":"nightstand","x":278,"z":158,"rotation":90},{"uid":"ai-605cafe4","catalogId":"bookshelf-120","x":18,"z":299,"rotation":270}]},{"id":"apartment","prompt":"30 平单身公寓，带卫生间和厨房，养一只猫，预算两万","fromRoomId":null,"elapsedMs":26534,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"30㎡单身公寓，带卫生间、厨房，适合养猫，预算两万","durationMs":26533}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"15 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"30㎡单身公寓","accessibilityMode":"standard","summary":"30㎡单身公寓，带卫生间、厨房，适合养猫，预算两万","source":"ai","score":100,"budgetCny":7703,"rounds":1,"newRoom":true,"notes":["「1.4m 双人小沙发」在东墙放不下，已改放北墙"]},"room":{"id":"ai-84069d","name":"30㎡单身公寓（27.6㎡）","shortName":"30㎡单身公寓","tag":"AI 生成","areaSqm":27.6,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":200,"z":0},{"x":600,"z":0},{"x":600,"z":500},{"x":0,"z":500},{"x":0,"z":120},{"x":200,"z":120}],"zones":[{"id":"bath","label":"卫浴","x":0,"z":325,"widthCm":160,"depthCm":175,"material":"tile-bath"},{"id":"kitchen","label":"厨房","x":505,"z":0,"widthCm":95,"depthCm":205,"material":"tile-kitchen"}],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":327,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":24,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"},{"id":"win-2","type":"window","wallIndex":3,"offsetCm":255,"widthCm":105,"sillHeightCm":175,"heightCm":56,"label":"高窗"}]},"items":[{"uid":"ai-46ad3513","catalogId":"wardrobe-100","x":228,"z":69,"rotation":270},{"uid":"ai-b7a01f5b","catalogId":"shower","x":47,"z":364,"rotation":270},{"uid":"ai-bd51f20a","catalogId":"kitchen-120","x":569,"z":151,"rotation":90},{"uid":"ai-5fe559c6","catalogId":"fridge-55","x":570,"z":58,"rotation":90},{"uid":"ai-9da7cce7","catalogId":"vanity-60","x":128,"z":475,"rotation":180},{"uid":"ai-80fd1dd8","catalogId":"toilet","x":34,"z":428,"rotation":270},{"uid":"ai-56bf51b3","catalogId":"bed-150","x":498,"z":286,"rotation":90},{"uid":"ai-5d827aa1","catalogId":"nightstand","x":578,"z":384,"rotation":90},{"uid":"ai-1269a16f","catalogId":"sofa-140","x":121,"z":160,"rotation":0},{"uid":"ai-93f49195","catalogId":"coffee-table","x":121,"z":257,"rotation":0},{"uid":"ai-61ef1679","catalogId":"desk-120","x":381,"z":32,"rotation":0},{"uid":"ai-1db42104","catalogId":"chair-minimal","x":381,"z":88,"rotation":180},{"uid":"ai-8a8f74b6","catalogId":"cat-tree","x":30,"z":231,"rotation":270},{"uid":"ai-05b233d5","catalogId":"cat-litter","x":28,"z":283,"rotation":270},{"uid":"ai-3333a80c","catalogId":"tv-stand-160","x":359,"z":478,"rotation":180}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":183,"maxX":273,"minZ":410,"maxZ":500},"blocked":false,"blockedByCm":0,"arc":{"cx":183,"cz":500,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}},{"id":"fdoor-ai-46ad3513","label":"衣柜门","kind":"furniture-door","rect":{"minX":254,"maxX":302,"minZ":25,"maxZ":113},"blocked":false,"blockedByCm":0},{"id":"fdoor-ai-5fe559c6","label":"冰箱门","kind":"furniture-door","rect":{"minX":492,"maxX":542,"minZ":37,"maxZ":79},"blocked":false,"blockedByCm":0}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":9.6,"occupancyRatio":0.3494927536231885,"minPassageCm":67}}}],"room":{"id":"ai-84069d","name":"30㎡单身公寓（27.6㎡）","shortName":"30㎡单身公寓","tag":"AI 生成","areaSqm":27.6,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":200,"z":0},{"x":600,"z":0},{"x":600,"z":500},{"x":0,"z":500},{"x":0,"z":120},{"x":200,"z":120}],"zones":[{"id":"bath","label":"卫浴","x":0,"z":325,"widthCm":160,"depthCm":175,"material":"tile-bath"},{"id":"kitchen","label":"厨房","x":505,"z":0,"widthCm":95,"depthCm":205,"material":"tile-kitchen"}],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":327,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":24,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"},{"id":"win-2","type":"window","wallIndex":3,"offsetCm":255,"widthCm":105,"sillHeightCm":175,"heightCm":56,"label":"高窗"}]},"items":[{"uid":"ai-46ad3513","catalogId":"wardrobe-100","x":228,"z":69,"rotation":270},{"uid":"ai-b7a01f5b","catalogId":"shower","x":47,"z":364,"rotation":270},{"uid":"ai-bd51f20a","catalogId":"kitchen-120","x":569,"z":151,"rotation":90},{"uid":"ai-5fe559c6","catalogId":"fridge-55","x":570,"z":58,"rotation":90},{"uid":"ai-9da7cce7","catalogId":"vanity-60","x":128,"z":475,"rotation":180},{"uid":"ai-80fd1dd8","catalogId":"toilet","x":34,"z":428,"rotation":270},{"uid":"ai-56bf51b3","catalogId":"bed-150","x":498,"z":286,"rotation":90},{"uid":"ai-5d827aa1","catalogId":"nightstand","x":578,"z":384,"rotation":90},{"uid":"ai-1269a16f","catalogId":"sofa-140","x":121,"z":160,"rotation":0},{"uid":"ai-93f49195","catalogId":"coffee-table","x":121,"z":257,"rotation":0},{"uid":"ai-61ef1679","catalogId":"desk-120","x":381,"z":32,"rotation":0},{"uid":"ai-1db42104","catalogId":"chair-minimal","x":381,"z":88,"rotation":180},{"uid":"ai-8a8f74b6","catalogId":"cat-tree","x":30,"z":231,"rotation":270},{"uid":"ai-05b233d5","catalogId":"cat-litter","x":28,"z":283,"rotation":270},{"uid":"ai-3333a80c","catalogId":"tv-stand-160","x":359,"z":478,"rotation":180}]},{"id":"apartment-edit","prompt":"去掉沙发和茶几，再加一个书架","fromRoomId":"ai-84069d","elapsedMs":9652,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"移除沙发和茶几，增加一个书架，优化布局","durationMs":9651}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"14 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"AI 布局","accessibilityMode":"standard","summary":"移除沙发和茶几，增加一个书架，优化布局","source":"ai","score":100,"budgetCny":7214,"rounds":1,"newRoom":false,"notes":[]},"room":null,"items":[{"uid":"ai-46ad3513","catalogId":"wardrobe-100","x":228,"z":69,"rotation":270},{"uid":"ai-b7a01f5b","catalogId":"shower","x":47,"z":364,"rotation":270},{"uid":"ai-bd51f20a","catalogId":"kitchen-120","x":569,"z":151,"rotation":90},{"uid":"ai-5fe559c6","catalogId":"fridge-55","x":570,"z":58,"rotation":90},{"uid":"ai-9da7cce7","catalogId":"vanity-60","x":128,"z":475,"rotation":180},{"uid":"ai-80fd1dd8","catalogId":"toilet","x":34,"z":428,"rotation":270},{"uid":"ai-56bf51b3","catalogId":"bed-150","x":498,"z":286,"rotation":90},{"uid":"ai-5d827aa1","catalogId":"nightstand","x":578,"z":384,"rotation":90},{"uid":"ai-61ef1679","catalogId":"desk-120","x":381,"z":32,"rotation":0},{"uid":"ai-1db42104","catalogId":"chair-minimal","x":381,"z":88,"rotation":180},{"uid":"ai-8a8f74b6","catalogId":"cat-tree","x":30,"z":231,"rotation":270},{"uid":"ai-05b233d5","catalogId":"cat-litter","x":28,"z":283,"rotation":270},{"uid":"ai-3333a80c","catalogId":"tv-stand-160","x":359,"z":478,"rotation":180},{"uid":"ai-52726aa2","catalogId":"bookshelf-120","x":139,"z":138,"rotation":0}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":183,"maxX":273,"minZ":410,"maxZ":500},"blocked":false,"blockedByCm":0,"arc":{"cx":183,"cz":500,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}},{"id":"fdoor-ai-46ad3513","label":"衣柜门","kind":"furniture-door","rect":{"minX":254,"maxX":302,"minZ":25,"maxZ":113},"blocked":false,"blockedByCm":0},{"id":"fdoor-ai-5fe559c6","label":"冰箱门","kind":"furniture-door","rect":{"minX":492,"maxX":542,"minZ":37,"maxZ":79},"blocked":false,"blockedByCm":0}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":8.6,"occupancyRatio":0.31094202898550727,"minPassageCm":67}}}],"room":{"id":"ai-84069d","name":"30㎡单身公寓（27.6㎡）","shortName":"30㎡单身公寓","tag":"AI 生成","areaSqm":27.6,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":200,"z":0},{"x":600,"z":0},{"x":600,"z":500},{"x":0,"z":500},{"x":0,"z":120},{"x":200,"z":120}],"zones":[{"id":"bath","label":"卫浴","x":0,"z":325,"widthCm":160,"depthCm":175,"material":"tile-bath"},{"id":"kitchen","label":"厨房","x":505,"z":0,"widthCm":95,"depthCm":205,"material":"tile-kitchen"}],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":327,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":24,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"},{"id":"win-2","type":"window","wallIndex":3,"offsetCm":255,"widthCm":105,"sillHeightCm":175,"heightCm":56,"label":"高窗"}]},"items":[{"uid":"ai-46ad3513","catalogId":"wardrobe-100","x":228,"z":69,"rotation":270},{"uid":"ai-b7a01f5b","catalogId":"shower","x":47,"z":364,"rotation":270},{"uid":"ai-bd51f20a","catalogId":"kitchen-120","x":569,"z":151,"rotation":90},{"uid":"ai-5fe559c6","catalogId":"fridge-55","x":570,"z":58,"rotation":90},{"uid":"ai-9da7cce7","catalogId":"vanity-60","x":128,"z":475,"rotation":180},{"uid":"ai-80fd1dd8","catalogId":"toilet","x":34,"z":428,"rotation":270},{"uid":"ai-56bf51b3","catalogId":"bed-150","x":498,"z":286,"rotation":90},{"uid":"ai-5d827aa1","catalogId":"nightstand","x":578,"z":384,"rotation":90},{"uid":"ai-61ef1679","catalogId":"desk-120","x":381,"z":32,"rotation":0},{"uid":"ai-1db42104","catalogId":"chair-minimal","x":381,"z":88,"rotation":180},{"uid":"ai-8a8f74b6","catalogId":"cat-tree","x":30,"z":231,"rotation":270},{"uid":"ai-05b233d5","catalogId":"cat-litter","x":28,"z":283,"rotation":270},{"uid":"ai-3333a80c","catalogId":"tv-stand-160","x":359,"z":478,"rotation":180},{"uid":"ai-52726aa2","catalogId":"bookshelf-120","x":139,"z":138,"rotation":0}]},{"id":"elder","prompt":"给爸妈设计一间 20 平的适老卧室，两张单人床，留轮椅通道","fromRoomId":null,"elapsedMs":10537,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"20㎡适老卧室，两张单人床，留轮椅通道","durationMs":10537}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"7 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"适老双床卧室","accessibilityMode":"elderly","summary":"20㎡适老卧室，两张单人床，留轮椅通道","source":"ai","score":100,"budgetCny":4394,"rounds":1,"newRoom":true,"notes":[]},"room":{"id":"ai-2535c3","name":"适老双床卧室（20㎡）","shortName":"适老双床卧室","tag":"AI 生成","areaSqm":20,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":400,"z":0},{"x":400,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":203,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":106,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-6145eb26","catalogId":"bed-120-care","x":62,"z":309,"rotation":0},{"uid":"ai-f1eb3fcd","catalogId":"nightstand","x":145,"z":229,"rotation":0},{"uid":"ai-182432bf","catalogId":"wardrobe-100","x":71,"z":28,"rotation":0},{"uid":"ai-adc2f394","catalogId":"grab-bar","x":391,"z":286,"rotation":90},{"uid":"ai-39491838","catalogId":"grab-bar","x":9,"z":444,"rotation":270},{"uid":"ai-2e09277b","catalogId":"bed-120-care","x":338,"z":151,"rotation":0},{"uid":"ai-037589e5","catalogId":"nightstand","x":255,"z":71,"rotation":0}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":107,"maxX":197,"minZ":410,"maxZ":500},"blocked":false,"blockedByCm":0,"arc":{"cx":107,"cz":500,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}},{"id":"fdoor-ai-182432bf","label":"衣柜门","kind":"furniture-door","rect":{"minX":27,"maxX":115,"minZ":54,"maxZ":102},"blocked":false,"blockedByCm":0}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":5.8,"occupancyRatio":0.2918,"minPassageCm":113}}}],"room":{"id":"ai-2535c3","name":"适老双床卧室（20㎡）","shortName":"适老双床卧室","tag":"AI 生成","areaSqm":20,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":400,"z":0},{"x":400,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":203,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":106,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-6145eb26","catalogId":"bed-120-care","x":62,"z":309,"rotation":0},{"uid":"ai-f1eb3fcd","catalogId":"nightstand","x":145,"z":229,"rotation":0},{"uid":"ai-182432bf","catalogId":"wardrobe-100","x":71,"z":28,"rotation":0},{"uid":"ai-adc2f394","catalogId":"grab-bar","x":391,"z":286,"rotation":90},{"uid":"ai-39491838","catalogId":"grab-bar","x":9,"z":444,"rotation":270},{"uid":"ai-2e09277b","catalogId":"bed-120-care","x":338,"z":151,"rotation":0},{"uid":"ai-037589e5","catalogId":"nightstand","x":255,"z":71,"rotation":0}]},{"id":"kids","prompt":"12 平儿童房，上下铺、学习桌和玩具架","fromRoomId":null,"elapsedMs":7955,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"12㎡ 儿童房，配备上下铺床、学习桌和玩具架","durationMs":7955}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"4 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"儿童房","accessibilityMode":"standard","summary":"12㎡ 儿童房，配备上下铺床、学习桌和玩具架","source":"ai","score":100,"budgetCny":2016,"rounds":1,"newRoom":true,"notes":[]},"room":{"id":"ai-9b5948","name":"儿童房（12㎡）","shortName":"儿童房","tag":"AI 生成","areaSqm":12,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":300,"z":0},{"x":300,"z":400},{"x":0,"z":400}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":141,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":20,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-88d2f4d0","catalogId":"bunk-bed","x":248,"z":121,"rotation":180},{"uid":"ai-1a988bf7","catalogId":"desk-100-kid","x":81,"z":32,"rotation":0},{"uid":"ai-e81535fc","catalogId":"chair-minimal","x":81,"z":88,"rotation":180},{"uid":"ai-a5d78f9d","catalogId":"toy-shelf","x":20,"z":279,"rotation":270}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":69,"maxX":159,"minZ":310,"maxZ":400},"blocked":false,"blockedByCm":0,"arc":{"cx":69,"cz":400,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":3.2,"occupancyRatio":0.26430000000000003,"minPassageCm":67}}}],"room":{"id":"ai-9b5948","name":"儿童房（12㎡）","shortName":"儿童房","tag":"AI 生成","areaSqm":12,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":300,"z":0},{"x":300,"z":400},{"x":0,"z":400}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":141,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":20,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-88d2f4d0","catalogId":"bunk-bed","x":248,"z":121,"rotation":180},{"uid":"ai-1a988bf7","catalogId":"desk-100-kid","x":81,"z":32,"rotation":0},{"uid":"ai-e81535fc","catalogId":"chair-minimal","x":81,"z":88,"rotation":180},{"uid":"ai-a5d78f9d","catalogId":"toy-shelf","x":20,"z":279,"rotation":270}]},{"id":"living","prompt":"25 平客厅，三人沙发、电视柜、餐桌配四把椅子","fromRoomId":null,"elapsedMs":10450,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"25㎡客厅，配备三人沙发、电视柜和四人餐桌","durationMs":10450}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"7 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"现代客厅","accessibilityMode":"standard","summary":"25㎡客厅，配备三人沙发、电视柜和四人餐桌","source":"ai","score":100,"budgetCny":4954,"rounds":1,"newRoom":true,"notes":[]},"room":{"id":"ai-12bd0a","name":"现代客厅（25㎡）","shortName":"现代客厅","tag":"AI 生成","areaSqm":25,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":500,"z":0},{"x":500,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":265,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":165,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-db9ef016","catalogId":"sofa-200","x":339,"z":454,"rotation":180},{"uid":"ai-9c0f6474","catalogId":"tv-stand-160","x":341,"z":22,"rotation":0},{"uid":"ai-8be0c052","catalogId":"dining-table-120","x":463,"z":251,"rotation":90},{"uid":"ai-d226160a","catalogId":"chair-minimal","x":402,"z":221,"rotation":270},{"uid":"ai-6a057790","catalogId":"chair-minimal","x":402,"z":281,"rotation":270},{"uid":"ai-a1cfbeb6","catalogId":"chair-minimal","x":463,"z":337,"rotation":180},{"uid":"ai-bd0027cd","catalogId":"chair-minimal","x":463,"z":165,"rotation":0}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"房门","kind":"room-door","rect":{"minX":145,"maxX":235,"minZ":410,"maxZ":500},"blocked":false,"blockedByCm":0,"arc":{"cx":145,"cz":500,"radius":90,"startAngle":0,"endAngle":-1.5707963267948966}}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":4.1,"occupancyRatio":0.16345599999999996,"minPassageCm":106}}}],"room":{"id":"ai-12bd0a","name":"现代客厅（25㎡）","shortName":"现代客厅","tag":"AI 生成","areaSqm":25,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":500,"z":0},{"x":500,"z":500},{"x":0,"z":500}],"zones":[],"openings":[{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":265,"widthCm":90,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"房门"},{"id":"win-1","type":"window","wallIndex":0,"offsetCm":165,"widthCm":260,"sillHeightCm":80,"heightCm":150,"label":"采光窗"}]},"items":[{"uid":"ai-db9ef016","catalogId":"sofa-200","x":339,"z":454,"rotation":180},{"uid":"ai-9c0f6474","catalogId":"tv-stand-160","x":341,"z":22,"rotation":0},{"uid":"ai-8be0c052","catalogId":"dining-table-120","x":463,"z":251,"rotation":90},{"uid":"ai-d226160a","catalogId":"chair-minimal","x":402,"z":221,"rotation":270},{"uid":"ai-6a057790","catalogId":"chair-minimal","x":402,"z":281,"rotation":270},{"uid":"ai-a1cfbeb6","catalogId":"chair-minimal","x":463,"z":337,"rotation":180},{"uid":"ai-bd0027cd","catalogId":"chair-minimal","x":463,"z":165,"rotation":0}]},{"id":"gaming","prompt":"预算五千，喜欢打游戏，养一只猫，帮我重新布置","fromRoomId":"studio-28-l","elapsedMs":17079,"events":[{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"模型正在理解需求并设计布局…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"28㎡ L型出租屋，重新布置为适合打游戏和养猫的空间","durationMs":10454}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"12 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"warn","title":"体检校验","message":"体检 100/100 · 1 个问题，交回模型修正：家具总价 ¥5637 超出预算 ¥5000，请换便宜款或减少件数"}},{"event":"agent_step","data":{"role":"surveyor","state":"thinking","title":"理解需求","message":"第 2 轮：模型根据校验结果修正方案…"}},{"event":"agent_step","data":{"role":"surveyor","state":"done","title":"理解需求","message":"28㎡ L型出租屋，重新布置为适合打游戏和养猫的空间，调整预算","durationMs":6624}},{"event":"agent_step","data":{"role":"stylist","state":"done","title":"落位求解","message":"12 件家具全部落位"}},{"event":"agent_step","data":{"role":"inspector","state":"done","title":"体检校验","message":"通过校验 · 体检 100/100"}},{"event":"renovate_ready","data":{"plan":{"presetId":"ai","presetName":"AI 布局","accessibilityMode":"standard","summary":"28㎡ L型出租屋，重新布置为适合打游戏和养猫的空间，调整预算","source":"ai","score":100,"budgetCny":4285,"rounds":2,"newRoom":false,"notes":["「1.0m 极简小衣柜」在西墙放不下，已改放东墙","「实木通天猫爬架」在西墙放不下，已改放东墙"]},"room":null,"items":[{"catalogId":"vanity-60","x":32,"z":120,"rotation":270,"priceOverride":0,"uid":"d-1"},{"catalogId":"toilet","x":112,"z":36,"rotation":0,"priceOverride":0,"uid":"d-2"},{"catalogId":"kitchen-120","x":30,"z":248,"rotation":270,"priceOverride":0,"uid":"d-3"},{"catalogId":"fridge-55","x":30,"z":342,"rotation":270,"priceOverride":0,"uid":"d-4"},{"uid":"ai-1945b188","catalogId":"bed-150-gaming","x":478,"z":106,"rotation":90},{"uid":"ai-4efc235d","catalogId":"sofa-140","x":339,"z":480,"rotation":180},{"uid":"ai-5cfa3e20","catalogId":"coffee-table","x":339,"z":383,"rotation":180},{"uid":"ai-f8307fc9","catalogId":"desk-120","x":251,"z":32,"rotation":0},{"uid":"ai-b17aea27","catalogId":"chair-minimal","x":251,"z":88,"rotation":180},{"uid":"ai-efadffe5","catalogId":"wardrobe-100","x":552,"z":361,"rotation":90},{"uid":"ai-244fcb8e","catalogId":"cat-tree","x":550,"z":209,"rotation":90},{"uid":"ai-fe6c11cf","catalogId":"cat-litter","x":168,"z":407,"rotation":270}],"report":{"score":100,"diagnostics":[],"doorZones":[{"id":"door-door-entry","label":"入户门","kind":"room-door","rect":{"minX":177,"maxX":265,"minZ":432,"maxZ":520},"blocked":false,"blockedByCm":0,"arc":{"cx":177,"cz":520,"radius":88,"startAngle":0,"endAngle":-1.5707963267948966}},{"id":"fdoor-d-4","label":"冰箱门","kind":"furniture-door","rect":{"minX":58,"maxX":108,"minZ":321,"maxZ":363},"blocked":false,"blockedByCm":0},{"id":"fdoor-ai-efadffe5","label":"衣柜门","kind":"furniture-door","rect":{"minX":478,"maxX":526,"minZ":317,"maxZ":405},"blocked":false,"blockedByCm":0}],"errorCount":0,"warningCount":0,"occupiedAreaSqm":8,"occupancyRatio":0.2849645390070922,"minPassageCm":67}}}],"room":{"id":"studio-28-l","name":"28㎡ 奇葩出租屋（L型拐角）","shortName":"28㎡ L型出租屋","tag":"爆款粉丝户型","areaSqm":28.2,"wallHeightCm":260,"wallThicknessCm":16,"polygon":[{"x":0,"z":0},{"x":580,"z":0},{"x":580,"z":520},{"x":140,"z":520},{"x":140,"z":380},{"x":0,"z":380}],"zones":[{"id":"bath","label":"卫浴湿区","x":0,"z":0,"widthCm":160,"depthCm":175,"material":"tile-bath"},{"id":"kitchen","label":"迷你厨区","x":0,"z":175,"widthCm":95,"depthCm":205,"material":"tile-kitchen"}],"openings":[{"id":"win-main","type":"window","wallIndex":0,"offsetCm":215,"widthCm":260,"sillHeightCm":78,"heightCm":152,"label":"主采光窗"},{"id":"win-side","type":"window","wallIndex":5,"offsetCm":235,"widthCm":105,"sillHeightCm":178,"heightCm":56,"label":"卫浴高窗"},{"id":"door-entry","type":"door","wallIndex":2,"offsetCm":315,"widthCm":88,"sillHeightCm":0,"heightCm":208,"hinge":"end","label":"入户门"}]},"items":[{"catalogId":"vanity-60","x":32,"z":120,"rotation":270,"priceOverride":0,"uid":"d-1"},{"catalogId":"toilet","x":112,"z":36,"rotation":0,"priceOverride":0,"uid":"d-2"},{"catalogId":"kitchen-120","x":30,"z":248,"rotation":270,"priceOverride":0,"uid":"d-3"},{"catalogId":"fridge-55","x":30,"z":342,"rotation":270,"priceOverride":0,"uid":"d-4"},{"uid":"ai-1945b188","catalogId":"bed-150-gaming","x":478,"z":106,"rotation":90},{"uid":"ai-4efc235d","catalogId":"sofa-140","x":339,"z":480,"rotation":180},{"uid":"ai-5cfa3e20","catalogId":"coffee-table","x":339,"z":383,"rotation":180},{"uid":"ai-f8307fc9","catalogId":"desk-120","x":251,"z":32,"rotation":0},{"uid":"ai-b17aea27","catalogId":"chair-minimal","x":251,"z":88,"rotation":180},{"uid":"ai-efadffe5","catalogId":"wardrobe-100","x":552,"z":361,"rotation":90},{"uid":"ai-244fcb8e","catalogId":"cat-tree","x":550,"z":209,"rotation":90},{"uid":"ai-fe6c11cf","catalogId":"cat-litter","x":168,"z":407,"rotation":270}]}]`),dp=`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23f97316'/%3E%3Cg fill='none' stroke='%232a1405' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 5.2 6.6 10.6v10.6L16 26.8l9.4-5.6V10.6z'/%3E%3Cpath d='M16 5.2v10.6M6.6 21.2 16 15.8l9.4 5.4'/%3E%3C/g%3E%3Cpath d='M16 18.7 20.1 21.1 16 23.5 11.9 21.1z' fill='%232a1405'/%3E%3C/svg%3E`;if(typeof document<`u`){let e=document.querySelector(`link[rel~="icon"]`);e||(e=document.createElement(`link`),e.rel=`icon`,document.head.appendChild(e)),e.type=`image/svg+xml`,e.href=dp}var fp=()=>typeof window<`u`&&window.__FITROOM_DEMO__||null,pp=()=>!!fp();function mp(){return fp()?.autoPlay?.()||[]}async function hp(){if(fp())return fp().config;let e=await(await fetch(`/api/fitroom/config`)).json();return e?.success?e.data:null}async function gp(){if(fp())return fp().bootstrap;let e=await(await fetch(`/api/fitroom/bootstrap`)).json();return e?.success?e.data:null}async function _p(e){if(fp())return null;let t=await(await fetch(`/api/fitroom/analyze/floorplan`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e)})).json();return t?.success&&t.data?t.data:null}async function vp(e,t){if(fp())return fp().renovate(e,t);let n=await fetch(`/api/fitroom/renovate/stream`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e)}),r=n.body?.getReader();if(!n.ok||!r)throw Error(`生成接口不可用（HTTP ${n.status}）`);let i=new TextDecoder,a=``;for(;;){let{done:e,value:n}=await r.read();if(e)break;a+=i.decode(n,{stream:!0});let o=a.split(`

`);a=o.pop()||``;for(let e of o){let n=`message`,r=``,i;for(let t of e.split(`
`))t.startsWith(`event:`)?n=t.slice(6).trim():t.startsWith(`data:`)&&(r+=t.slice(5).trim());if(r){try{i=JSON.parse(r)}catch{continue}t(n,i)}}}}var yp=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},bp=()=>pp()?`../`:`https://fsiaonma.github.io/elpis-fitroom/`,xp={props:{templates:{type:Array,default:()=>[]},roomId:String,room:{type:Object,default:()=>({})},timeMinutes:Number,orientation:String,sunPlaying:Boolean,sun:{type:Object,required:!0},dashboardUrl:{type:String,default:`#`}},emits:[`select-template`,`open-upload`,`toggle-sun`,`set-time`,`set-orientation`,`rotate`,`reset-view`],computed:{isCustomRoom(){return!this.templates.some(e=>e.id===this.roomId)}},data(){return{brandIcon:dp,homeUrl:bp(),orientations:[{id:`south`,label:`朝南`},{id:`east`,label:`朝东`},{id:`west`,label:`朝西`}]}}},Sp={class:`fr-top`},Cp={class:`fr-panel fr-brand-row`},wp=[`href`],Tp=[`src`],Ep=[`value`],em=[`value`],tm=[`value`],nm=[`href`],rm={class:`fr-panel fr-sun-row`},im=[`title`],am={class:`fr-time`},om={class:`fr-slider-wrap`},sm=[`value`],cm={class:`fr-sun-meta`},lm={class:`mid`},um=[`onClick`],dm={class:`fr-panel fr-cam-row`},fm=yp(xp,[[`render`,function(e,t,n,r,i,a){return z(),B(`header`,Sp,[V(`div`,Cp,[V(`a`,{class:`fr-brand-link`,href:i.homeUrl,title:`回到官网首页`},[V(`img`,{class:`fr-logo`,src:i.brandIcon,alt:``},null,8,Tp),t[6]||=V(`div`,{class:`fr-brand-text`},[V(`b`,null,`小屋沙盘`),V(`span`,null,`FitRoom · 2.5D 爆改沙盘`)],-1)],8,wp),t[7]||=V(`div`,{class:`fr-sep`},null,-1),V(`select`,{class:`fr-select`,value:n.roomId,onChange:t[0]||=t=>e.$emit(`select-template`,t.target.value)},[a.isCustomRoom?(z(),B(`option`,{key:0,value:n.roomId},R(n.room.shortName)+` · `+R(n.room.areaSqm)+`㎡`,9,em)):wl(`v-if`,!0),(z(!0),B(ol,null,So(n.templates,e=>(z(),B(`option`,{key:e.id,value:e.id},R(e.shortName)+` · `+R(e.areaSqm)+`㎡`,9,tm))),128))],40,Ep),V(`button`,{class:`fr-btn dark`,onClick:t[1]||=t=>e.$emit(`open-upload`)},`上传户型图`),n.dashboardUrl?(z(),B(`a`,{key:0,class:`fr-btn ghost`,href:n.dashboardUrl,target:`_blank`,rel:`noreferrer`},`后台`,8,nm)):wl(`v-if`,!0)]),V(`div`,rm,[V(`button`,{class:`fr-icon-btn`,title:n.sunPlaying?`暂停`:`播放日照`,onClick:t[2]||=t=>e.$emit(`toggle-sun`)},R(n.sunPlaying?`❚❚`:`▶`),9,im),V(`span`,null,R(n.sun.eveningFactor>.35?`🌇`:`☀️`),1),V(`span`,am,R(n.sun.timeLabel),1),V(`div`,om,[V(`input`,{class:`fr-sun-slider`,type:`range`,min:`420`,max:`1125`,step:`5`,value:n.timeMinutes,onInput:t[3]||=t=>e.$emit(`set-time`,Number(t.target.value))},null,40,sm),V(`div`,cm,[t[8]||=V(`span`,null,`07:00`,-1),V(`span`,lm,R(n.sun.phaseLabel)+` · `+R(n.sun.elevationDeg)+`°`,1),t[9]||=V(`span`,null,`18:45`,-1)])]),t[10]||=V(`div`,{class:`fr-sep`},null,-1),(z(!0),B(ol,null,So(i.orientations,t=>(z(),B(`button`,{key:t.id,class:P([`fr-chip`,{active:n.orientation===t.id}]),onClick:n=>e.$emit(`set-orientation`,t.id)},R(t.label),11,um))),128))]),V(`div`,dm,[V(`button`,{class:`fr-icon-btn`,title:`旋转 90°`,onClick:t[4]||=t=>e.$emit(`rotate`)},`↻`),V(`button`,{class:`fr-icon-btn`,title:`重置视角`,onClick:t[5]||=t=>e.$emit(`reset-view`)},`⛶`)])])}]]),pm={props:{presets:{type:Array,default:()=>[]},activePresetId:String,agentRunning:Boolean,catalogOpen:Boolean},emits:[`apply-preset`,`toggle-agent`,`toggle-catalog`]},mm={class:`fr-dock-wrap`},hm={class:`fr-panel fr-dock`},gm=[`title`,`onClick`],_m=yp(pm,[[`render`,function(e,t,n,r,i,a){return z(),B(`div`,mm,[V(`div`,hm,[V(`button`,{class:P([`fr-btn`,n.catalogOpen?`dark`:`ghost`]),onClick:t[0]||=t=>e.$emit(`toggle-catalog`)},`＋ 家具库`,2),t[2]||=V(`div`,{class:`fr-sep`},null,-1),(z(!0),B(ol,null,So(n.presets,t=>(z(),B(`button`,{key:t.id,class:P([`fr-preset`,{active:n.activePresetId===t.id}]),title:t.description,onClick:n=>e.$emit(`apply-preset`,t.id)},[V(`span`,{class:`dot`,style:N({background:t.accent})},null,4),V(`span`,null,[V(`b`,null,R(t.id===`original`?``:`✦ `)+R(t.name),1),V(`small`,null,R(t.badge)+` · `+R(t.budgetHint),1)])],10,gm))),128)),t[3]||=V(`div`,{class:`fr-sep`},null,-1),V(`button`,{class:P([`fr-btn`,n.agentRunning?`danger`:`hot`]),onClick:t[1]||=t=>e.$emit(`toggle-agent`)},R(n.agentRunning?`■ 收回小人`:`🚶 放出小人走日常`),3)])])}]]),vm={props:{open:Boolean,showUnlock:{type:Boolean,default:!1},room:Object,report:Object,items:{type:Array,default:()=>[]},catalogMap:Object,mode:String,showBadges:Boolean,budget:Number},emits:[`toggle`,`toggle-badges`,`set-mode`,`select`,`unlock`],computed:{previewItems(){return this.items.slice(0,5).map(e=>{let t=this.catalogMap[e.catalogId]||{};return{uid:e.uid,name:t.name||e.catalogId,size:`${t.widthCm}×${t.depthCm}cm`,price:e.priceOverride===void 0?t.priceCny||0:e.priceOverride}})}}},ym={key:1,class:`fr-panel fr-inspector`},bm={class:`fr-inspector-head`},xm={class:`fr-inspector-body`},Sm={class:`fr-score-row`},Cm={class:`money`},wm={class:`fr-mode`},Tm={class:`fr-sec-title`},Em={key:0,class:`fr-ok`},eh=[`onClick`],th={class:`fr-sec-title`,style:{"margin-top":`14px`}},nh={class:`fr-list`},rh=[`onClick`],ih={key:0,class:`fr-inspector-foot`},ah=yp(vm,[[`render`,function(e,t,n,r,i,a){return n.open?(z(),B(`aside`,ym,[V(`div`,bm,[V(`div`,null,[t[6]||=V(`b`,null,`真实尺寸体检`,-1),V(`span`,null,R(n.room.areaSqm)+`㎡ · 占地 `+R(n.report.occupiedAreaSqm)+`㎡ (`+R(Math.round(n.report.occupancyRatio*100))+`%)`,1)]),V(`div`,null,[V(`button`,{class:`fr-icon-btn`,onClick:t[1]||=t=>e.$emit(`toggle-badges`)},R(n.showBadges?`👁`:`🚫`),1),V(`button`,{class:`fr-icon-btn`,onClick:t[2]||=t=>e.$emit(`toggle`)},`›`)])]),V(`div`,xm,[V(`div`,Sm,[V(`div`,{class:`ring`,style:N({"--ring":n.report.score>=90?`#10b981`:n.report.score>=75?`#f59e0b`:`#f43f5e`})},R(n.report.score),5),V(`div`,null,[t[7]||=V(`small`,null,`预估改造总预算`,-1),V(`div`,Cm,R(n.budget===0?`¥0（现状）`:`¥${n.budget.toLocaleString()}`),1),V(`small`,null,R(n.report.minPassageCm===null?`通道极度宽敞`:`最窄净距 ${n.report.minPassageCm}cm`),1)])]),V(`div`,wm,[V(`button`,{class:P({active:n.mode===`standard`}),onClick:t[3]||=t=>e.$emit(`set-mode`,`standard`)},`标准过道 ≥60cm`,2),V(`button`,{class:P([`amber`,{active:n.mode===`elderly`}]),onClick:t[4]||=t=>e.$emit(`set-mode`,`elderly`)},`适老轮椅 ≥80cm`,2)]),V(`div`,Tm,[t[8]||=V(`span`,null,`碰撞与动线报警`,-1),V(`span`,{style:N({color:n.report.diagnostics.length?`#e11d48`:`#059669`})},R(n.report.diagnostics.length?`${n.report.diagnostics.length} 处隐患`:`全部合格`),5)]),n.report.diagnostics.length?wl(`v-if`,!0):(z(),B(`div`,Em,`所有过道、房门与柜门均畅通无阻，放心按尺寸下单！`)),(z(!0),B(ol,null,So(n.report.diagnostics,t=>(z(),B(`button`,{key:t.id,class:P([`fr-alert`,{warn:t.severity!==`error`}]),onClick:n=>t.uids[0]&&e.$emit(`select`,t.uids[0])},[V(`b`,null,R(t.severity===`error`?`⛔`:`⚠️`)+` `+R(t.badge),1),V(`p`,null,R(t.detail),1)],10,eh))),128)),V(`div`,th,[t[9]||=V(`span`,null,`家具尺寸清单`,-1),V(`span`,null,`共 `+R(n.items.length)+` 件`,1)]),V(`div`,nh,[(z(!0),B(ol,null,So(a.previewItems,t=>(z(),B(`button`,{key:t.uid,onClick:n=>e.$emit(`select`,t.uid)},[V(`span`,null,[V(`b`,null,R(t.name),1),V(`small`,null,R(t.size),1)]),V(`b`,null,R(t.price===0?`保留`:`¥${t.price}`),1)],8,rh))),128))])]),n.showUnlock?(z(),B(`div`,ih,[V(`button`,{class:`fr-btn dark`,onClick:t[5]||=t=>e.$emit(`unlock`)},`🔒 ¥19.9 解锁完整尺寸图 + 清单`)])):wl(`v-if`,!0)])):(z(),B(`button`,{key:0,class:`fr-panel fr-reopen`,onClick:t[0]||=t=>e.$emit(`toggle`)},`体检与清单 · `+R(n.report.diagnostics.length),1))}]]),oh={props:{open:Boolean,catalog:{type:Array,default:()=>[]},categories:{type:Object,default:()=>({})}},emits:[`close`,`add`],data(){return{activeCat:`all`}},computed:{filtered(){return this.activeCat===`all`?this.catalog:this.catalog.filter(e=>e.category===this.activeCat)}}},sh={key:0,class:`fr-panel fr-catalog`},ch={class:`fr-inspector-head`},lh={class:`fr-cats`},uh=[`onClick`],dh={class:`fr-cat-list`},fh=[`onClick`],ph={class:`price`},mh=yp(oh,[[`render`,function(e,t,n,r,i,a){return n.open?(z(),B(`aside`,sh,[V(`div`,ch,[t[2]||=V(`div`,null,[V(`b`,null,`真实尺寸家具库`),V(`span`,null,`点击即放入房间 · 按 R 旋转`)],-1),V(`button`,{class:`fr-icon-btn`,onClick:t[0]||=t=>e.$emit(`close`)},`✕`)]),V(`div`,lh,[V(`button`,{class:P([`fr-chip`,{active:i.activeCat===`all`}]),onClick:t[1]||=e=>i.activeCat=`all`},`全部`,2),(z(!0),B(ol,null,So(n.categories,(e,t)=>(z(),B(`button`,{key:t,class:P([`fr-chip`,{active:i.activeCat===t}]),onClick:e=>i.activeCat=t},R(e.emoji)+` `+R(e.label),11,uh))),128))]),V(`div`,dh,[(z(!0),B(ol,null,So(a.filtered,t=>(z(),B(`button`,{key:t.id,class:`fr-cat-item`,onClick:n=>e.$emit(`add`,t.id)},[V(`span`,{class:`swatch`,style:N({background:t.color})},null,4),V(`span`,null,[V(`b`,null,R(t.name),1),V(`small`,null,R(t.widthCm)+`×`+R(t.depthCm)+`×`+R(t.heightCm)+` cm`,1)]),V(`span`,ph,R(t.priceCny===0?`自带`:`¥${t.priceCny}`),1)],8,fh))),128))])])):wl(`v-if`,!0)}]]),hh={props:{diagnosticLabels:{type:Array,default:()=>[]},diagnostics:{type:Array,default:()=>[]},selectedAnchor:Object,dragMeasures:{type:Array,default:()=>[]},agentHud:Object,selectedItem:Object,selectedCat:Object,showBadges:Boolean},emits:[`select`,`rotate`,`duplicate`,`delete`,`toggle-pause`],computed:{diagMap(){return Object.fromEntries((this.diagnostics||[]).map(e=>[e.id,e]))},selectedSize(){if(!this.selectedItem||!this.selectedCat)return``;let e=this.selectedItem.rotation===90||this.selectedItem.rotation===270;return`${e?this.selectedCat.depthCm:this.selectedCat.widthCm}×${e?this.selectedCat.widthCm:this.selectedCat.depthCm} cm`}}},gh={class:`fr-overlays`},_h=[`onClick`],vh={key:0,class:`alert`},yh=yp(hh,[[`render`,function(e,t,n,r,i,a){return z(),B(`div`,gh,[(z(!0),B(ol,null,So(n.showBadges?n.diagnosticLabels:[],t=>ra((z(),B(`button`,{key:t.id,class:P([`fr-badge`,{warn:a.diagMap[t.id]?.severity!==`error`}]),style:N({left:t.screenX+`px`,top:t.screenY+`px`}),onClick:n=>a.diagMap[t.id]?.uids?.[0]&&e.$emit(`select`,a.diagMap[t.id].uids[0])},R(a.diagMap[t.id]?.badge),15,_h)),[[cd,t.visible&&a.diagMap[t.id]]])),128)),(z(!0),B(ol,null,So(n.dragMeasures,(e,t)=>(z(),B(`div`,{key:`m`+t,class:P([`fr-measure`,e.status]),style:N({left:e.midScreenX+`px`,top:e.midScreenY+`px`})},R(e.cm)+` cm`,7))),128)),n.selectedItem&&n.selectedCat&&n.selectedAnchor?.visible?(z(),B(`div`,{key:0,class:`fr-selbar`,style:N({left:n.selectedAnchor.x+`px`,top:Math.max(82,n.selectedAnchor.y)+`px`})},[V(`span`,null,[V(`b`,null,R(n.selectedCat.name),1),V(`small`,null,R(a.selectedSize),1)]),V(`button`,{title:`旋转 90° (R)`,onClick:t[0]||=t=>e.$emit(`rotate`)},`↻`),V(`button`,{title:`复制`,onClick:t[1]||=t=>e.$emit(`duplicate`)},`⧉`),V(`button`,{title:`删除 (Del)`,onClick:t[2]||=t=>e.$emit(`delete`)},`🗑`)],4)):wl(`v-if`,!0),n.agentHud?.active&&n.agentHud.visible?(z(),B(`div`,{key:1,class:`fr-agent`,style:N({left:n.agentHud.screenX+`px`,top:Math.max(82,n.agentHud.screenY)+`px`})},[n.agentHud.alertText?(z(),B(`div`,vh,`⚠️ `+R(n.agentHud.alertText),1)):wl(`v-if`,!0),V(`div`,{class:P([`pill`,n.agentHud.status])},[V(`span`,null,R(n.agentHud.stepEmoji),1),V(`span`,null,R(n.agentHud.stepLabel),1),V(`button`,{onClick:t[3]||=t=>e.$emit(`toggle-pause`)},R(n.agentHud.paused||n.agentHud.completed?`▶`:`❚❚`),1)],2)],4)):wl(`v-if`,!0)])}]]),bh={props:{open:Boolean,templates:{type:Array,default:()=>[]},vlEnabled:{type:Boolean,default:!1}},emits:[`close`,`confirm`],data(){return{scanning:!1,previewUrl:``,templateId:`studio-28-l`,areaSqm:28,roomName:`粉丝 28㎡ 奇葩出租屋`,hint:``}},methods:{onPick(e){let t=e.target.files?.[0];t&&this.analyze(t)},onDrop(e){let t=e.dataTransfer.files?.[0];t&&this.analyze(t)},async analyze(e){this.scanning=!0,this.hint=``;try{let t=await new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result)),r.onerror=()=>n(Error(`无法读取图片`)),r.readAsDataURL(e)}),n=await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>n(Error(`图片格式不支持`)),r.src=t});await new Promise(e=>setTimeout(e,900));let r=Math.min(1,220/Math.max(n.width,n.height)),i=Math.max(16,Math.round(n.width*r)),a=Math.max(16,Math.round(n.height*r)),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`),c=n.width/Math.max(1,n.height);if(s){s.drawImage(n,0,0,i,a);let{data:e}=s.getImageData(0,0,i,a),t=i,r=0,o=a,l=0,u=0;for(let n=0;n<a;n++)for(let a=0;a<i;a++){let s=(n*i+a)*4;.299*e[s]+.587*e[s+1]+.114*e[s+2]<145&&e[s+3]>80&&(u++,a<t&&(t=a),a>r&&(r=a),n<o&&(o=n),n>l&&(l=n))}u>40&&r-t>20&&l-o>20&&(c=(r-t)/(l-o))}let l=c<1?1/c:c;this.previewUrl=t;let u=``;try{let e=await _p({imageDataUrl:t,aspectRatio:l,areaSqm:this.areaSqm,mode:this.vlEnabled?`auto`:`offline`});e&&(this.templateId=e.templateId||this.templateId,this.areaSqm=e.suggestedAreaSqm||this.areaSqm,this.roomName=e.roomName||this.roomName,u=e.hint||``,e.source===`hybrid`||e.source===`vl`)&&(u=`（${e.source===`vl`?`视觉模型`:`视觉+轮廓`}）${u}`)}catch{}u||=(this.templateId=l>=1.55?`studio-18-narrow`:this.areaSqm>=33?`studio-36-loft`:`studio-28-l`,this.templateId===`studio-18-narrow`&&(this.areaSqm=18),this.roomName=`导入 · ${this.areaSqm}㎡ 实测户型`,`已识别主轮廓宽高比 ${l.toFixed(2)} : 1，请确认套内面积校准比例尺。`),this.hint=u}catch(e){this.hint=e.message||`解析失败`}finally{this.scanning=!1}},confirm(){this.$emit(`confirm`,{templateId:this.templateId,areaSqm:this.areaSqm,name:this.roomName,underlayUrl:this.previewUrl})}}},xh={class:`fr-modal`},Sh={class:`fr-modal-head`},Ch={class:`fr-modal-body`},wh=[`src`],Th={key:1},Eh={key:0,class:`fr-ok`},eg={class:`fr-form-grid`},tg=[`value`],ng={class:`fr-form-grid`,style:{"grid-template-columns":`1fr`}},rg={class:`fr-modal-foot`},ig=[`disabled`],ag=yp(bh,[[`render`,function(e,t,n,r,i,a){return n.open?(z(),B(`div`,{key:0,class:`fr-modal-mask`,onClick:t[10]||=Tf(t=>e.$emit(`close`),[`self`])},[V(`div`,xh,[V(`div`,Sh,[t[11]||=V(`div`,null,[V(`h2`,null,`上传户型图 · 秒变 2.5D 沙盘`),V(`p`,null,`支持 PNG / JPG / WebP，自动匹配比例尺与轮廓`)],-1),V(`button`,{class:`fr-icon-btn`,onClick:t[0]||=t=>e.$emit(`close`)},`✕`)]),V(`div`,Ch,[V(`div`,{class:P([`fr-drop`,{scan:i.scanning}]),onClick:t[2]||=t=>e.$refs.file.click(),onDragover:t[3]||=Tf(()=>{},[`prevent`]),onDrop:t[4]||=Tf((...e)=>a.onDrop&&a.onDrop(...e),[`prevent`])},[V(`input`,{ref:`file`,type:`file`,accept:`image/*`,hidden:``,onChange:t[1]||=(...e)=>a.onPick&&a.onPick(...e)},null,544),i.previewUrl?(z(),B(`img`,{key:0,src:i.previewUrl,alt:`户型图预览`},null,8,wh)):(z(),B(`div`,Th,[...t[12]||=[V(`div`,{style:{"font-size":`28px`}},`🖼️`,-1),V(`b`,null,`点击或拖拽粉丝户型图到此处`,-1),V(`p`,{style:{"font-size":`11px`,color:`#a8a29e`}},`也可直接选标准户型 + 输入套内面积`,-1)]]))],34),i.hint?(z(),B(`div`,Eh,R(i.hint),1)):wl(`v-if`,!0),V(`div`,eg,[V(`label`,null,[t[13]||=V(`span`,null,`匹配基础轮廓`,-1),ra(V(`select`,{"onUpdate:modelValue":t[5]||=e=>i.templateId=e},[(z(!0),B(ol,null,So(n.templates,e=>(z(),B(`option`,{key:e.id,value:e.id},R(e.shortName),9,tg))),128))],512),[[yf,i.templateId]])]),V(`label`,null,[t[14]||=V(`span`,null,`实际套内面积（㎡）`,-1),ra(V(`input`,{"onUpdate:modelValue":t[6]||=e=>i.areaSqm=e,type:`number`,min:`12`,max:`60`,step:`0.5`},null,512),[[vf,i.areaSqm,void 0,{number:!0}]])])]),V(`label`,ng,[t[15]||=V(`span`,{style:{"font-size":`11px`,"font-weight":`750`}},`沙盘名称`,-1),ra(V(`input`,{"onUpdate:modelValue":t[7]||=e=>i.roomName=e,type:`text`,style:{width:`100%`,border:`1px solid #e7e5e4`,"border-radius":`12px`,padding:`8px 10px`}},null,512),[[vf,i.roomName]])])]),V(`div`,rg,[V(`button`,{class:`fr-btn ghost`,onClick:t[8]||=t=>e.$emit(`close`)},`取消`),V(`button`,{class:`fr-btn hot`,disabled:i.scanning,onClick:t[9]||=(...e)=>a.confirm&&a.confirm(...e)},`✦ 生成 2.5D 沙盘`,8,ig)])])])):wl(`v-if`,!0)}]]),og={props:{open:Boolean,room:Object,items:{type:Array,default:()=>[]},catalogMap:Object,report:Object,budget:Number},emits:[`close`,`unlocked`],data(){return{unlocked:!1,unlocking:!1}},computed:{bounds(){let e=this.room?.polygon||[{x:0,z:0}],t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of e)t=Math.min(t,a.x),n=Math.min(n,a.z),r=Math.max(r,a.x),i=Math.max(i,a.z);return{minX:t,minZ:n,maxX:r,maxZ:i}},vb(){return{x:this.bounds.minX-55,y:this.bounds.minZ-55,w:this.bounds.maxX-this.bounds.minX+110,h:this.bounds.maxZ-this.bounds.minZ+110}},viewBox(){return`${this.vb.x} ${this.vb.y} ${this.vb.w} ${this.vb.h}`},poly(){return(this.room?.polygon||[]).map(e=>`${e.x},${e.z}`).join(` `)},blueprintItems(){return this.items.map(e=>{let t=this.catalogMap[e.catalogId]||{widthCm:40,depthCm:40,color:`#ddd`,walkable:!1},n=e.rotation===90||e.rotation===270,r=n?t.depthCm:t.widthCm,i=n?t.widthCm:t.depthCm;return{uid:e.uid,minX:e.x-r/2,minZ:e.z-i/2,w:r,d:i,walkable:!!t.walkable,fill:t.walkable?`rgba(200,185,165,0.28)`:t.color}})}},watch:{open(e){e&&(this.unlocked=!1)}},methods:{async unlock(){this.unlocking=!0;try{let e=await(await fetch(`/api/fitroom/unlock`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({title:`${this.room.shortName} · 解锁方案`,room:this.room,items:this.items})})).json();e?.success&&(this.unlocked=!0,this.$emit(`unlocked`,e.data))}finally{this.unlocking=!1}},exportSvg(){let e=document.getElementById(`fitroom-blueprint-svg`);if(!e)return;let t=new Blob([e.outerHTML],{type:`image/svg+xml;charset=utf-8`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`fitroom-${this.room.id}-${this.room.areaSqm}sqm.svg`,n.click(),URL.revokeObjectURL(n.href)},exportJson(){let e={room:{name:this.room.name,areaSqm:this.room.areaSqm,polygonCm:this.room.polygon},score:this.report.score,totalBudgetCny:this.budget,items:this.items.map(e=>{let t=this.catalogMap[e.catalogId]||{};return{name:t.name,widthCm:t.widthCm,depthCm:t.depthCm,heightCm:t.heightCm,centerCm:{x:e.x,z:e.z},rotationDeg:e.rotation,priceCny:e.priceOverride??t.priceCny}}),diagnostics:(this.report.diagnostics||[]).map(e=>({badge:e.badge,detail:e.detail}))},t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=`fitroom-bom-${this.room.id}.json`,n.click(),URL.revokeObjectURL(n.href)}}},sg={class:`fr-modal wide`},cg={class:`fr-bp`},lg={style:{display:`flex`,"justify-content":`space-between`,"align-items":`center`}},ug={style:{"font-size":`10px`,color:`#78716c`}},dg={style:{"font-size":`10px`,"font-weight":`750`,color:`#047857`,background:`#d1fae5`,"border-radius":`999px`,padding:`2px 8px`}},fg={style:{position:`relative`,"margin-top":`12px`}},pg=[`viewBox`],mg=[`x`,`y`,`width`,`height`],hg=[`points`],gg=[`x`,`y`,`width`,`height`,`fill`,`stroke-width`,`stroke-dasharray`],_g=[`x`,`y`],vg=[`x1`,`y1`,`x2`,`y2`],yg=[`x`,`y`],bg={key:0,style:{position:`absolute`,inset:`0`,display:`grid`,"place-items":`center`,"pointer-events":`none`}},xg={class:`fr-pay`},Sg={style:{display:`flex`,"justify-content":`space-between`}},Cg={style:{margin:`0`,"font-size":`16px`}},wg={style:{margin:`4px 0 0`,"font-size":`12px`,color:`#78716c`}},Tg={key:0,class:`price`},Eg={style:{display:`flex`,"flex-direction":`column`,gap:`8px`}},e_=[`disabled`],t_=yp(og,[[`render`,function(e,t,n,r,i,a){return n.open?(z(),B(`div`,{key:0,class:`fr-modal-mask`,onClick:t[4]||=Tf(t=>e.$emit(`close`),[`self`])},[V(`div`,sg,[V(`div`,cg,[V(`div`,lg,[V(`div`,null,[t[5]||=V(`b`,null,`2D 厘米级施工尺寸图`,-1),V(`div`,ug,R(n.room.name)+` · `+R(Math.round(a.bounds.maxX-a.bounds.minX))+`×`+R(Math.round(a.bounds.maxZ-a.bounds.minZ))+` cm`,1)]),V(`span`,dg,`体检 `+R(n.report.score)+` 分`,1)]),V(`div`,fg,[(z(),B(`svg`,{id:`fitroom-blueprint-svg`,xmlns:`http://www.w3.org/2000/svg`,viewBox:a.viewBox,style:N({filter:i.unlocked?`none`:`blur(1.5px)`})},[V(`rect`,{x:a.vb.x,y:a.vb.y,width:a.vb.w,height:a.vb.h,fill:`#FCFBF9`},null,8,mg),V(`polygon`,{points:a.poly,fill:`#F4EFE6`,stroke:`#3B332B`,"stroke-width":`10`},null,8,hg),(z(!0),B(ol,null,So(a.blueprintItems,e=>(z(),B(`g`,{key:e.uid},[V(`rect`,{x:e.minX,y:e.minZ,width:e.w,height:e.d,rx:`6`,fill:e.fill,stroke:`#4A4036`,"stroke-width":e.walkable?2:4,"stroke-dasharray":e.walkable?`8 6`:void 0},null,8,gg),!e.walkable&&e.w>=45&&e.d>=38?(z(),B(`text`,{key:0,x:e.minX+e.w/2,y:e.minZ+e.d/2,"text-anchor":`middle`,"dominant-baseline":`middle`,"font-size":`16`,"font-weight":`700`,fill:`#2A241E`},R(Math.round(e.w))+`×`+R(Math.round(e.d)),9,_g)):wl(`v-if`,!0)]))),128)),V(`line`,{x1:a.bounds.minX,y1:a.bounds.minZ-26,x2:a.bounds.maxX,y2:a.bounds.minZ-26,stroke:`#8C7B6B`,"stroke-width":`3`},null,8,vg),V(`text`,{x:(a.bounds.minX+a.bounds.maxX)/2,y:a.bounds.minZ-34,"text-anchor":`middle`,"font-size":`20`,"font-weight":`700`,fill:`#6B5B4B`},R(Math.round(a.bounds.maxX-a.bounds.minX))+` cm`,9,yg)],12,pg)),i.unlocked?wl(`v-if`,!0):(z(),B(`div`,bg,[...t[6]||=[V(`span`,{style:{background:`rgba(28,25,23,0.88)`,color:`#fff`,"border-radius":`999px`,padding:`6px 14px`,"font-size":`12px`,"font-weight":`750`}},`🔒 解锁后去除水印并下载高清矢量图`,-1)]]))])]),V(`div`,xg,[V(`div`,null,[V(`div`,Sg,[V(`div`,null,[V(`h2`,Cg,R(i.unlocked?`已解锁完整图纸包 ✨`:`解锁完整尺寸与清单`),1),V(`p`,wg,[t[7]||=Cl(`本次方案预估总预算 `,-1),V(`b`,null,`¥`+R(n.budget.toLocaleString()),1)])]),V(`button`,{class:`fr-icon-btn`,onClick:t[0]||=t=>e.$emit(`close`)},`✕`)]),V(`ul`,null,[t[8]||=V(`li`,null,`✓ 1:1 厘米级 2D 平面尺寸图（SVG）`,-1),V(`li`,null,`✓ 完整 `+R(n.items.length)+` 件家具长宽高与坐标 JSON 清单`,1),t[9]||=V(`li`,null,`✓ 门扇 / 过道碰撞避坑核验报告`,-1),t[10]||=V(`li`,null,`✓ 可发给木工或照着网购精准下单`,-1)]),i.unlocked?wl(`v-if`,!0):(z(),B(`div`,Tg,[...t[11]||=[V(`div`,{style:{display:`flex`,"justify-content":`space-between`,"align-items":`baseline`}},[V(`span`,null,`单套方案完整包`),V(`span`,null,[V(`b`,null,`¥19.9`),V(`s`,null,`¥49.9`)])],-1),V(`div`,{style:{"font-size":`10px`,color:`#92400e`,"margin-top":`4px`}},`Demo 体验模式：点击下方立即免费模拟解锁并导出真实文件`,-1)]]))]),V(`div`,Eg,[i.unlocked?(z(),B(ol,{key:0},[V(`button`,{class:`fr-btn dark`,onClick:t[1]||=(...e)=>a.exportSvg&&a.exportSvg(...e)},`下载 2D SVG 尺寸图`),V(`button`,{class:`fr-btn ghost`,onClick:t[2]||=(...e)=>a.exportJson&&a.exportJson(...e)},`下载家具尺寸清单 (JSON)`)],64)):(z(),B(`button`,{key:1,class:`fr-btn hot`,disabled:i.unlocking,onClick:t[3]||=(...e)=>a.unlock&&a.unlock(...e)},R(i.unlocking?`解锁中…`:`¥19.9 立即解锁（体验免费）`),9,e_))])])])])):wl(`v-if`,!0)}]]),n_={props:{llmEnabled:{type:Boolean,default:!1},generating:{type:Boolean,default:!1},steps:{type:Array,default:()=>[]},result:{type:Object,default:null},error:{type:String,default:``},demo:{type:Boolean,default:!1},examples:{type:Array,default:null}},emits:[`submit`,`dismiss`],data(){return{prompt:``,scope:`auto`,scopes:[{id:`auto`,label:`自动`},{id:`new`,label:`画新房间`},{id:`current`,label:`改当前房间`}],builtinExamples:[`画一间 15 平米的主卧，1.8 米床、大衣柜、靠窗书桌`,`30 平单身公寓，带卫生间和厨房，养一只猫，预算两万`,`预算五千，喜欢打游戏，不养宠物`,`把床换成 1.2 米的，再加一个书架`]}},computed:{exampleList(){return this.examples||this.builtinExamples},showExamples(){return this.generating||!this.llmEnabled||!this.exampleList.length?!1:this.demo?!0:!this.steps.length&&!this.result&&!this.error},placeholder(){return this.demo?`在线演示：点下方示例，回放真实模型生成的房间`:this.scope===`new`?`描述你想要的房间：类型、面积、要放什么、预算…`:this.scope===`current`?`描述怎么布置或修改当前房间：预算、生活方式，或「把书桌挪到窗边」`:`说出你的需求：画一间什么样的房间，或怎么改当前房间`}},methods:{pickExample(e){this.prompt=e,this.demo&&this.submit()},submit(){let e=this.prompt.trim();e&&!this.generating&&this.llmEnabled&&this.$emit(`submit`,{prompt:e,scope:this.scope})}}},r_={class:`fr-panel fr-ai-bar`},i_={class:`fr-ai-row`},a_=[`title`],o_={key:0,class:`fr-ai-scope`,title:`AI 是新画一间房，还是在当前房间里布置`},s_=[`disabled`,`onClick`],c_=[`disabled`,`placeholder`],l_=[`disabled`],u_={key:0,class:`fr-ai-examples`},d_=[`onClick`],f_={key:1,class:`fr-ai-steps`},p_={key:2,class:`fr-ai-result error`},m_={class:`fr-ai-result-head`},h_={key:0},g_={key:1},__={key:2},v_={key:3},y_=yp(n_,[[`render`,function(e,t,n,r,i,a){return z(),B(`div`,r_,[V(`div`,i_,[V(`span`,{class:P([`fr-ai-tag`,{on:n.llmEnabled}]),title:n.demo?`在线演示没有接入大模型：这里回放的是真实模型事先生成好的结果`:``},R(n.demo?`演示回放`:n.llmEnabled?`AI 在线`:`AI 未配置`),11,a_),n.demo?wl(`v-if`,!0):(z(),B(`div`,o_,[(z(!0),B(ol,null,So(i.scopes,e=>(z(),B(`button`,{key:e.id,class:P([`fr-chip`,{active:i.scope===e.id}]),disabled:n.generating,onClick:t=>i.scope=e.id},R(e.label),11,s_))),128))])),ra(V(`input`,{"onUpdate:modelValue":t[0]||=e=>i.prompt=e,class:`fr-ai-input`,type:`text`,disabled:n.generating||!n.llmEnabled,placeholder:n.llmEnabled?a.placeholder:`请先在 config/config.local.js 配置大模型 API Key 并重启`,onKeydown:t[1]||=ep(Tf((...e)=>a.submit&&a.submit(...e),[`prevent`]),[`enter`])},null,40,c_),[[vf,i.prompt]]),V(`button`,{class:`fr-btn hot`,disabled:n.generating||!n.llmEnabled||!i.prompt.trim(),onClick:t[2]||=(...e)=>a.submit&&a.submit(...e)},R(n.generating?`生成中…`:`✦ AI 生成`),9,l_)]),a.showExamples?(z(),B(`div`,u_,[V(`span`,null,R(n.demo?`点一个示例回放：`:`试试：`),1),(z(!0),B(ol,null,So(a.exampleList,e=>(z(),B(`button`,{key:e,class:`fr-ai-example`,onClick:t=>a.pickExample(e)},R(e),9,d_))),128))])):wl(`v-if`,!0),n.generating&&n.steps.length?(z(),B(`div`,f_,[(z(!0),B(ol,null,So(n.steps,e=>(z(),B(`span`,{key:e.role,class:P(e.state)},R(e.title)+`：`+R(e.message),3))),128))])):wl(`v-if`,!0),n.error?(z(),B(`div`,p_,[t[5]||=V(`b`,null,`生成失败`,-1),V(`span`,null,R(n.error),1),V(`button`,{class:`fr-ai-close`,title:`关闭`,onClick:t[3]||=t=>e.$emit(`dismiss`)},`×`)])):n.result&&!n.generating?(z(),B(`div`,{key:3,class:P([`fr-ai-result`,{warn:n.result.notes.length}])},[V(`div`,m_,[V(`b`,null,R(n.result.newRoom?`已生成新房间`:`已更新当前房间`),1),V(`span`,null,`体检 `+R(n.result.score)+`/100 · 家具 ¥`+R(n.result.budgetCny.toLocaleString(`zh-CN`))+` · 模型 `+R(n.result.rounds)+` 轮`,1),V(`button`,{class:`fr-ai-close`,title:`关闭`,onClick:t[4]||=t=>e.$emit(`dismiss`)},`×`)]),n.result.summary?(z(),B(`p`,h_,R(n.result.summary),1)):wl(`v-if`,!0),n.result.notes.length?(z(),B(`ul`,g_,[(z(!0),B(ol,null,So(n.result.notes,(e,t)=>(z(),B(`li`,{key:t},R(e),1))),128))])):wl(`v-if`,!0),n.demo?(z(),B(`small`,__,`可以直接拖拽微调。这是回放的录制结果；本地配置模型 API Key 后可以自由输入需求和修改。`)):(z(),B(`small`,v_,`可以直接拖拽微调，或继续输入「把书桌挪到窗边」「去掉沙发」这类修改。`))],2)):wl(`v-if`,!0)])}]]),b_={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},x_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S_=1e3,C_=1001,w_=1002,T_=1003,E_=1004,e1=1005,t1=1006,n1=1007,r1=1008,i1=1009,a1=1010,o1=1011,s1=1012,c1=1013,l1=1014,u1=1015,d1=1016,f1=1017,p1=1018,m1=1020,h1=35902,g1=1021,_1=1022,v1=1023,y1=1026,b1=1027,x1=1028,S1=1029,C1=1030,w1=1031,T1=1033,E1=33776,e0=33777,t0=33778,n0=33779,r0=35840,i0=35841,a0=35842,o0=35843,s0=36196,c0=37492,l0=37496,u0=37808,d0=37809,f0=37810,p0=37811,m0=37812,h0=37813,g0=37814,_0=37815,v0=37816,y0=37817,b0=37818,x0=37819,S0=37820,C0=37821,w0=36492,T0=36494,E0=36495,ev=36283,tv=36284,nv=36285,rv=36286,iv=2300,av=2301,ov=2302,sv=2400,cv=2401,lv=2402,uv=3200,dv=3201,fv=`srgb`,pv=`srgb-linear`,mv=`linear`,hv=`srgb`,gv=7680,_v=35044,vv=2e3,yv=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bv=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xv=1234567,Sv=Math.PI/180,Cv=180/Math.PI;function wv(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bv[e&255]+bv[e>>8&255]+bv[e>>16&255]+bv[e>>24&255]+`-`+bv[t&255]+bv[t>>8&255]+`-`+bv[t>>16&15|64]+bv[t>>24&255]+`-`+bv[n&63|128]+bv[n>>8&255]+`-`+bv[n>>16&255]+bv[n>>24&255]+bv[r&255]+bv[r>>8&255]+bv[r>>16&255]+bv[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function Tv(e,t){return(e%t+t)%t}function Ev(e,t,n){return(1-n)*e+n*t}function ey(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function ty(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var ny={DEG2RAD:Sv,RAD2DEG:Cv,generateUUID:wv,clamp:H,euclideanModulo:Tv,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ev,damp:function(e,t,n,r){return Ev(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Tv(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(xv=e);let t=xv+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Sv},radToDeg:function(e){return e*Cv},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ty,denormalize:ey},U=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},W=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ry.makeScale(e,t)),this}rotate(e){return this.premultiply(ry.makeRotation(-e)),this}translate(e,t){return this.premultiply(ry.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ry=new W;function iy(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ay(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function oy(){let e=ay(`canvas`);return e.style.display=`block`,e}var sy={};function cy(e){e in sy||(sy[e]=!0,console.warn(e))}function ly(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function uy(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dy(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fy=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),py=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),my=function(){let e={enabled:!0,workingColorSpace:pv,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hy(e.r),e.g=hy(e.g),e.b=hy(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gy(e.r),e.g=gy(e.g),e.b=gy(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mv:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pv]:{primaries:t,whitePoint:r,transfer:mv,toXYZ:fy,fromXYZ:py,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fv},outputColorSpaceConfig:{drawingBufferColorSpace:fv}},[fv]:{primaries:t,whitePoint:r,transfer:hv,toXYZ:fy,fromXYZ:py,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fv}}}),e}();function hy(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gy(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _y,vy=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_y===void 0&&(_y=ay(`canvas`)),_y.width=e.width,_y.height=e.height;let t=_y.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_y}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ay(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hy(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hy(t[e]/255)*255):t[e]=hy(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yy=0,by=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=wv(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xy(r[t].image)):e.push(xy(r[t]))}else e=xy(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xy(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vy.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Sy=0,Cy=class e extends yv{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=C_,i=C_,a=t1,o=r1,s=v1,c=i1,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=wv(),this.name=``,this.source=new by(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case S_:e.x-=Math.floor(e.x);break;case C_:e.x=e.x<0?0:1;break;case w_:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case S_:e.y-=Math.floor(e.y);break;case C_:e.y=e.y<0?0:1;break;case w_:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cy.DEFAULT_IMAGE=null,Cy.DEFAULT_MAPPING=300,Cy.DEFAULT_ANISOTROPY=1;var wy=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ty=class extends yv{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth?n.depth:1,this.scissor=new wy(0,0,e,t),this.scissorTest=!1,this.viewport=new wy(0,0,e,t);let r={width:e,height:t,depth:this.depth};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:t1,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},n);let i=new Cy(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new by(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ey=class extends Ty{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},e2=class extends Cy{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T_,this.minFilter=T_,this.wrapR=C_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t2=class extends Cy{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=T_,this.minFilter=T_,this.wrapR=C_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},n2=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(i2.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(i2.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return r2.copy(this).projectOnVector(e),this.sub(r2)}reflect(e){return this.sub(r2.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},r2=new G,i2=new n2,a2=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(s2.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(s2.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=s2.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,s2):s2.fromBufferAttribute(r,t),s2.applyMatrix4(e.matrixWorld),this.expandByPoint(s2);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),c2.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),c2.copy(e.boundingBox)),c2.applyMatrix4(e.matrixWorld),this.union(c2)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,s2),s2.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(h2),g2.subVectors(this.max,h2),l2.subVectors(e.a,h2),u2.subVectors(e.b,h2),d2.subVectors(e.c,h2),f2.subVectors(u2,l2),p2.subVectors(d2,u2),m2.subVectors(l2,d2);let t=[0,-f2.z,f2.y,0,-p2.z,p2.y,0,-m2.z,m2.y,f2.z,0,-f2.x,p2.z,0,-p2.x,m2.z,0,-m2.x,-f2.y,f2.x,0,-p2.y,p2.x,0,-m2.y,m2.x,0];return!y2(t,l2,u2,d2,g2)||(t=[1,0,0,0,1,0,0,0,1],!y2(t,l2,u2,d2,g2))?!1:(_2.crossVectors(f2,p2),t=[_2.x,_2.y,_2.z],y2(t,l2,u2,d2,g2))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,s2).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(s2).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(o2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),o2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),o2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),o2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),o2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),o2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),o2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),o2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(o2)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},o2=[new G,new G,new G,new G,new G,new G,new G,new G],s2=new G,c2=new a2,l2=new G,u2=new G,d2=new G,f2=new G,p2=new G,m2=new G,h2=new G,g2=new G,_2=new G,v2=new G;function y2(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){v2.fromArray(e,a);let o=i.x*Math.abs(v2.x)+i.y*Math.abs(v2.y)+i.z*Math.abs(v2.z),s=t.dot(v2),c=n.dot(v2),l=r.dot(v2);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var b2=new a2,x2=new G,S2=new G,C2=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?b2.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;x2.subVectors(e,this.center);let t=x2.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(x2,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(S2.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(x2.copy(e.center).add(S2)),this.expandByPoint(x2.copy(e.center).sub(S2))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},w2=new G,T2=new G,E2=new G,e4=new G,t4=new G,n4=new G,r4=new G,i4=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,w2)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=w2.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(w2.copy(this.origin).addScaledVector(this.direction,t),w2.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){T2.copy(e).add(t).multiplyScalar(.5),E2.copy(t).sub(e).normalize(),e4.copy(this.origin).sub(T2);let i=e.distanceTo(t)*.5,a=-this.direction.dot(E2),o=e4.dot(this.direction),s=-e4.dot(E2),c=e4.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(T2).addScaledVector(E2,d),f}intersectSphere(e,t){w2.subVectors(e.center,this.origin);let n=w2.dot(this.direction),r=w2.dot(w2)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,w2)!==null}intersectTriangle(e,t,n,r,i){t4.subVectors(t,e),n4.subVectors(n,e),r4.crossVectors(t4,n4);let a=this.direction.dot(r4),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;e4.subVectors(this.origin,e);let s=o*this.direction.dot(n4.crossVectors(e4,n4));if(s<0)return null;let c=o*this.direction.dot(t4.cross(e4));if(c<0||s+c>a)return null;let l=-o*e4.dot(r4);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},a4=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/o4.setFromMatrixColumn(e,0).length(),i=1/o4.setFromMatrixColumn(e,1).length(),a=1/o4.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c4,e,l4)}lookAt(e,t,n){let r=this.elements;return f4.subVectors(e,t),f4.lengthSq()===0&&(f4.z=1),f4.normalize(),u4.crossVectors(n,f4),u4.lengthSq()===0&&(Math.abs(n.z)===1?f4.x+=1e-4:f4.z+=1e-4,f4.normalize(),u4.crossVectors(n,f4)),u4.normalize(),d4.crossVectors(f4,u4),r[0]=u4.x,r[4]=d4.x,r[8]=f4.x,r[1]=u4.y,r[5]=d4.y,r[9]=f4.y,r[2]=u4.z,r[6]=d4.z,r[10]=f4.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],A=r[10],te=r[14],j=r[3],ne=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*ee+c*ne,i[8]=a*C+o*D+s*A+c*M,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*ee+f*ne,i[9]=l*C+u*D+d*A+f*M,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*ee+g*ne,i[10]=p*C+m*D+h*A+g*M,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*ee+b*ne,i[11]=_*C+v*D+y*A+b*M,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=o4.set(r[0],r[1],r[2]).length(),a=o4.set(r[4],r[5],r[6]).length(),o=o4.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],s4.copy(this);let s=1/i,c=1/a,l=1/o;return s4.elements[0]*=s,s4.elements[1]*=s,s4.elements[2]*=s,s4.elements[4]*=c,s4.elements[5]*=c,s4.elements[6]*=c,s4.elements[8]*=l,s4.elements[9]*=l,s4.elements[10]*=l,t.setFromRotationMatrix(s4),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=vv){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vv){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},o4=new G,s4=new a4,c4=new G(0,0,0),l4=new G(1,1,1),u4=new G,d4=new G,f4=new G,p4=new a4,m4=new n2,h4=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return p4.makeRotationFromQuaternion(e),this.setFromRotationMatrix(p4,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return m4.setFromEuler(this),this.setFromQuaternion(m4,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};h4.DEFAULT_ORDER=`XYZ`;var g4=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_4=0,v4=new G,y4=new n2,b4=new a4,x4=new G,S4=new G,C4=new G,w4=new n2,T4=new G(1,0,0),E4=new G(0,1,0),e3=new G(0,0,1),t3={type:`added`},n3={type:`removed`},r3={type:`childadded`,child:null},i3={type:`childremoved`,child:null},a3=class e extends yv{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_4++}),this.uuid=wv(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new h4,r=new n2,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new a4},normalMatrix:{value:new W}}),this.matrix=new a4,this.matrixWorld=new a4,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new g4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return y4.setFromAxisAngle(e,t),this.quaternion.multiply(y4),this}rotateOnWorldAxis(e,t){return y4.setFromAxisAngle(e,t),this.quaternion.premultiply(y4),this}rotateX(e){return this.rotateOnAxis(T4,e)}rotateY(e){return this.rotateOnAxis(E4,e)}rotateZ(e){return this.rotateOnAxis(e3,e)}translateOnAxis(e,t){return v4.copy(e).applyQuaternion(this.quaternion),this.position.add(v4.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(T4,e)}translateY(e){return this.translateOnAxis(E4,e)}translateZ(e){return this.translateOnAxis(e3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(b4.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?x4.copy(e):x4.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),S4.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?b4.lookAt(S4,x4,this.up):b4.lookAt(x4,S4,this.up),this.quaternion.setFromRotationMatrix(b4),r&&(b4.extractRotation(r.matrixWorld),y4.setFromRotationMatrix(b4),this.quaternion.premultiply(y4.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(t3),r3.child=e,this.dispatchEvent(r3),r3.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n3),i3.child=e,this.dispatchEvent(i3),i3.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),b4.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),b4.multiply(e.parent.matrixWorld)),e.applyMatrix4(b4),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(t3),r3.child=e,this.dispatchEvent(r3),r3.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S4,e,C4),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S4,w4,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?{min:e.boundingBox.min.toArray(),max:e.boundingBox.max.toArray()}:void 0,boundingSphere:e.boundingSphere?{radius:e.boundingSphere.radius,center:e.boundingSphere.center.toArray()}:void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};a3.DEFAULT_UP=new G(0,1,0),a3.DEFAULT_MATRIX_AUTO_UPDATE=!0,a3.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var o3=new G,s3=new G,c3=new G,l3=new G,u3=new G,d3=new G,f3=new G,p3=new G,m3=new G,h3=new G,g3=new wy,_3=new wy,v3=new wy,y3=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),o3.subVectors(e,t),r.cross(o3);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){o3.subVectors(r,t),s3.subVectors(n,t),c3.subVectors(e,t);let a=o3.dot(o3),o=o3.dot(s3),s=o3.dot(c3),c=s3.dot(s3),l=s3.dot(c3),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,l3)!==null&&l3.x>=0&&l3.y>=0&&l3.x+l3.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,l3)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,l3.x),s.addScaledVector(a,l3.y),s.addScaledVector(o,l3.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return g3.setScalar(0),_3.setScalar(0),v3.setScalar(0),g3.fromBufferAttribute(e,t),_3.fromBufferAttribute(e,n),v3.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(g3,i.x),a.addScaledVector(_3,i.y),a.addScaledVector(v3,i.z),a}static isFrontFacing(e,t,n,r){return o3.subVectors(n,t),s3.subVectors(e,t),o3.cross(s3).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return o3.subVectors(this.c,this.b),s3.subVectors(this.a,this.b),o3.cross(s3).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;u3.subVectors(r,n),d3.subVectors(i,n),p3.subVectors(e,n);let s=u3.dot(p3),c=d3.dot(p3);if(s<=0&&c<=0)return t.copy(n);m3.subVectors(e,r);let l=u3.dot(m3),u=d3.dot(m3);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(u3,a);h3.subVectors(e,i);let f=u3.dot(h3),p=d3.dot(h3);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(d3,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return f3.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(f3,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(u3,a).addScaledVector(d3,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},b3={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},x3={h:0,s:0,l:0},S3={h:0,s:0,l:0};function C3(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fv){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,my.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=my.workingColorSpace){return this.r=e,this.g=t,this.b=n,my.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=my.workingColorSpace){if(e=Tv(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=C3(i,r,e+1/3),this.g=C3(i,r,e),this.b=C3(i,r,e-1/3)}return my.toWorkingColorSpace(this,r),this}setStyle(e,t=fv){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fv){let n=b3[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hy(e.r),this.g=hy(e.g),this.b=hy(e.b),this}copyLinearToSRGB(e){return this.r=gy(e.r),this.g=gy(e.g),this.b=gy(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fv){return my.fromWorkingColorSpace(w3.copy(this),e),Math.round(H(w3.r*255,0,255))*65536+Math.round(H(w3.g*255,0,255))*256+Math.round(H(w3.b*255,0,255))}getHexString(e=fv){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=my.workingColorSpace){my.fromWorkingColorSpace(w3.copy(this),t);let n=w3.r,r=w3.g,i=w3.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=my.workingColorSpace){return my.fromWorkingColorSpace(w3.copy(this),t),e.r=w3.r,e.g=w3.g,e.b=w3.b,e}getStyle(e=fv){my.fromWorkingColorSpace(w3.copy(this),e);let t=w3.r,n=w3.g,r=w3.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(x3),this.setHSL(x3.h+e,x3.s+t,x3.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(x3),e.getHSL(S3);let n=Ev(x3.h,S3.h,t),r=Ev(x3.s,S3.s,t),i=Ev(x3.l,S3.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},w3=new K;K.NAMES=b3;var T3=0,E3=class extends yv{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T3++}),this.uuid=wv(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gv,this.stencilZFail=gv,this.stencilZPass=gv,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},e6=class extends E3{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new h4,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},t6=new G,n6=new U,r6=0,i6=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r6++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_v,this.updateRanges=[],this.gpuType=u1,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)n6.fromBufferAttribute(this,t),n6.applyMatrix3(e),this.setXY(t,n6.x,n6.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)t6.fromBufferAttribute(this,t),t6.applyMatrix3(e),this.setXYZ(t,t6.x,t6.y,t6.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)t6.fromBufferAttribute(this,t),t6.applyMatrix4(e),this.setXYZ(t,t6.x,t6.y,t6.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)t6.fromBufferAttribute(this,t),t6.applyNormalMatrix(e),this.setXYZ(t,t6.x,t6.y,t6.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)t6.fromBufferAttribute(this,t),t6.transformDirection(e),this.setXYZ(t,t6.x,t6.y,t6.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ey(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ty(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ey(t,this.array)),t}setX(e,t){return this.normalized&&(t=ty(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ey(t,this.array)),t}setY(e,t){return this.normalized&&(t=ty(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ey(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ty(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ey(t,this.array)),t}setW(e,t){return this.normalized&&(t=ty(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ty(t,this.array),n=ty(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ty(t,this.array),n=ty(n,this.array),r=ty(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ty(t,this.array),n=ty(n,this.array),r=ty(r,this.array),i=ty(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},a6=class extends i6{constructor(e,t,n){super(new Uint16Array(e),t,n)}},o6=class extends i6{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends i6{constructor(e,t,n){super(new Float32Array(e),t,n)}},s6=0,c6=new a4,l6=new a3,u6=new G,d6=new a2,f6=new a2,p6=new G,m6=class e extends yv{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s6++}),this.uuid=wv(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(iy(e)?o6:a6)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return c6.makeRotationFromQuaternion(e),this.applyMatrix4(c6),this}rotateX(e){return c6.makeRotationX(e),this.applyMatrix4(c6),this}rotateY(e){return c6.makeRotationY(e),this.applyMatrix4(c6),this}rotateZ(e){return c6.makeRotationZ(e),this.applyMatrix4(c6),this}translate(e,t,n){return c6.makeTranslation(e,t,n),this.applyMatrix4(c6),this}scale(e,t,n){return c6.makeScale(e,t,n),this.applyMatrix4(c6),this}lookAt(e){return l6.lookAt(e),l6.updateMatrix(),this.applyMatrix4(l6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(u6).negate(),this.translate(u6.x,u6.y,u6.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new a2);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];d6.setFromBufferAttribute(n),this.morphTargetsRelative?(p6.addVectors(this.boundingBox.min,d6.min),this.boundingBox.expandByPoint(p6),p6.addVectors(this.boundingBox.max,d6.max),this.boundingBox.expandByPoint(p6)):(this.boundingBox.expandByPoint(d6.min),this.boundingBox.expandByPoint(d6.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new C2);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(d6.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];f6.setFromBufferAttribute(n),this.morphTargetsRelative?(p6.addVectors(d6.min,f6.min),d6.expandByPoint(p6),p6.addVectors(d6.max,f6.max),d6.expandByPoint(p6)):(d6.expandByPoint(f6.min),d6.expandByPoint(f6.max))}d6.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)p6.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(p6));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)p6.fromBufferAttribute(a,t),o&&(u6.fromBufferAttribute(e,t),p6.add(u6)),r=Math.max(r,n.distanceToSquared(p6))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new i6(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let c=new G,l=new G,u=new G,d=new U,f=new U,p=new U,m=new G,h=new G;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new G,y=new G,b=new G,x=new G;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new i6(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)p6.fromBufferAttribute(e,t),p6.normalize(),e.setXYZ(t,p6.x,p6.y,p6.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new i6(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},h6=new a4,g6=new i4,_6=new C2,v6=new G,y6=new G,b6=new G,x6=new G,S6=new G,C6=new G,w6=new G,T6=new G,J=class extends a3{constructor(e=new m6,t=new e6){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){C6.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(S6.fromBufferAttribute(s,e),a?C6.addScaledVector(S6,r):C6.addScaledVector(S6.sub(t),r))}t.add(C6)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_6.copy(n.boundingSphere),_6.applyMatrix4(i),g6.copy(e.ray).recast(e.near),_6.containsPoint(g6.origin)===!1&&(g6.intersectSphere(_6,v6)===null||g6.origin.distanceToSquared(v6)>(e.far-e.near)**2)||(h6.copy(i).invert(),g6.copy(e.ray).applyMatrix4(h6),(n.boundingBox===null||g6.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,g6)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=eb(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=eb(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=eb(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=eb(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function E6(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;T6.copy(s),T6.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(T6);return c<n.near||c>n.far?null:{distance:c,point:T6.clone(),object:e}}function eb(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,y6),e.getVertexPosition(c,b6),e.getVertexPosition(l,x6);let u=E6(e,t,n,r,y6,b6,x6,w6);if(u){let e=new G;y3.getBarycoord(w6,y6,b6,x6,e),i&&(u.uv=y3.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=y3.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=y3.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};y3.getNormal(y6,b6,x6,t.normal),u.face=t,u.barycoord=e}return u}var tb=class e extends m6{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nb(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function rb(e){let t={};for(let n=0;n<e.length;n++){let r=nb(e[n]);for(let e in r)t[e]=r[e]}return t}function ib(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ab(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:my.workingColorSpace}var ob={clone:nb,merge:rb},sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lb=class extends E3{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sb,this.fragmentShader=cb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nb(e.uniforms),this.uniformsGroups=ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ub=class extends a3{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new a4,this.projectionMatrix=new a4,this.projectionMatrixInverse=new a4,this.coordinateSystem=vv}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},db=new G,fb=new U,pb=new U,mb=class extends ub{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cv*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sv*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cv*2*Math.atan(Math.tan(Sv*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){db.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(db.x,db.y).multiplyScalar(-e/db.z),db.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(db.x,db.y).multiplyScalar(-e/db.z)}getViewSize(e,t){return this.getViewBounds(e,fb,pb),t.subVectors(pb,fb)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sv*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hb=-90,gb=1,_b=class extends a3{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mb(hb,gb,e,t);r.layers=this.layers,this.add(r);let i=new mb(hb,gb,e,t);i.layers=this.layers,this.add(i);let a=new mb(hb,gb,e,t);a.layers=this.layers,this.add(a);let o=new mb(hb,gb,e,t);o.layers=this.layers,this.add(o);let s=new mb(hb,gb,e,t);s.layers=this.layers,this.add(s);let c=new mb(hb,gb,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vb=class extends Cy{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yb=class extends Ey{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vb(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?t1:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tb(5,5,5),i=new lb({name:`CubemapFromEquirect`,uniforms:nb(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=t1),new _b(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bb=class extends a3{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xb={type:`move`},Sb=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bb,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bb,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bb,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xb)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bb;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cb=class extends a3{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new h4,this.environmentIntensity=1,this.environmentRotation=new h4,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wb=new G,Tb=new G,Eb=new W,e8=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wb.subVectors(n,t).cross(Tb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wb),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Eb.getNormalMatrix(e),r=this.coplanarPoint(wb).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},t8=new C2,n8=new G,r8=class{constructor(e=new e8,t=new e8,n=new e8,r=new e8,i=new e8,a=new e8){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vv){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),t8.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),t8.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(t8)}intersectsSprite(e){return t8.center.set(0,0,0),t8.radius=.7071067811865476,t8.applyMatrix4(e.matrixWorld),this.intersectsSphere(t8)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(n8.x=r.normal.x>0?e.max.x:e.min.x,n8.y=r.normal.y>0?e.max.y:e.min.y,n8.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(n8)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},i8=class extends E3{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},a8=new G,o8=new G,s8=new a4,c8=new i4,l8=new C2,u8=new G,d8=new G,f8=class extends a3{constructor(e=new m6,t=new i8){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)a8.fromBufferAttribute(t,e-1),o8.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=a8.distanceTo(o8);e.setAttribute(`lineDistance`,new q(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),l8.copy(n.boundingSphere),l8.applyMatrix4(r),l8.radius+=i,e.ray.intersectsSphere(l8)===!1)return;s8.copy(r).invert(),c8.copy(e.ray).applyMatrix4(s8);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=p8(this,e,c8,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=p8(this,e,c8,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=p8(this,e,c8,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=p8(this,e,c8,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function p8(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(a8.fromBufferAttribute(s,i),o8.fromBufferAttribute(s,a),n.distanceSqToSegment(a8,o8,u8,d8)>r)return;u8.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(u8);if(!(c<t.near||c>t.far))return{distance:c,point:d8.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var m8=new G,h8=new G,g8=class extends f8{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)m8.fromBufferAttribute(t,e),h8.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+m8.distanceTo(h8);e.setAttribute(`lineDistance`,new q(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_8=class extends Cy{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},v8=class extends Cy{constructor(e,t,n=l1,r,i,a,o=T_,s=T_,c,l=y1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new by(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},y8=class e extends m6{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},b8=class e extends m6{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},x8=class e extends m6{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new U,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},S8=class e extends m6{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new G,t=new G,n=new G,r=new G,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},C8=new G,w8=new G,T8=new G,E8=new y3,ex=class extends m6{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Sv*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=E8;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),E8.getNormal(T8),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=E8[c[e]],o=E8[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(T8.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:T8.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];C8.fromBufferAttribute(a,t),w8.fromBufferAttribute(a,n),d.push(C8.x,C8.y,C8.z),d.push(w8.x,w8.y,w8.z)}this.setAttribute(`position`,new q(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},tx=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new a4;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},nx=class extends tx{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rx=class extends nx{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ix(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ax=new G,ox=new ix,sx=new ix,cx=new ix,lx=class extends tx{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ax.subVectors(r[0],r[1]).add(r[0]),c=ax);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ax.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ax),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ox.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),sx.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),cx.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ox.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),sx.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),cx.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ox.calc(s),sx.calc(s),cx.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ux(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function dx(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function fx(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var px=class extends tx{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fx(e,r.x,i.x,a.x,o.x),fx(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mx=class extends tx{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(fx(e,r.x,i.x,a.x,o.x),fx(e,r.y,i.y,a.y,o.y),fx(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hx=class extends tx{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gx=class extends tx{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_x=class extends tx{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(dx(e,r.x,i.x,a.x),dx(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vx=class extends tx{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(dx(e,r.x,i.x,a.x),dx(e,r.y,i.y,a.y),dx(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yx=class extends tx{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ux(o,s.x,c.x,l.x,u.x),ux(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},bx=Object.freeze({__proto__:null,ArcCurve:rx,CatmullRomCurve3:lx,CubicBezierCurve:px,CubicBezierCurve3:mx,EllipseCurve:nx,LineCurve:hx,LineCurve3:gx,QuadraticBezierCurve:_x,QuadraticBezierCurve3:vx,SplineCurve:yx}),xx=class extends tx{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new bx[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new bx[n.type]().fromJSON(n))}return this}},Sx=class extends xx{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new hx(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new _x(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new px(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new yx([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nx(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cx=class extends Sx{constructor(e){super(e),this.uuid=wv(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Sx().fromJSON(n))}return this}};function wx(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Tx(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=a5(e,t,a,n)),e.length>80*n){c=s=1/0;let t=-1/0,r=-1/0;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return e5(a,o,n,s,c,l,0),o}function Tx(e,t,n,r,i){let a;if(i===n7(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=E5(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=E5(i/r|0,e[i],e[i+1],a);return a&&v5(a,a.next)&&(e7(a),a=a.next),a}function Ex(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(v5(n,n.next)||_5(n.prev,n,n.next)===0)){if(e7(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function e5(e,t,n,r,i,a,o){if(!e)return;!o&&a&&u5(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?n5(e,r,i,a):t5(e))t.push(c.i,e.i,l.i),e7(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=r5(Ex(e),t),e5(e,t,n,r,i,a,2)):o===2&&i5(e,t,n,r,i,a):e5(Ex(e),t,n,r,i,a,1);break}}}function t5(e){let t=e.prev,n=e,r=e.next;if(_5(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&h5(i,s,a,c,o,l,m.x,m.y)&&_5(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function n5(e,t,n,r){let i=e.prev,a=e,o=e.next;if(_5(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=f5(p,m,t,n,r),v=f5(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&h5(s,u,c,d,l,f,y.x,y.y)&&_5(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&h5(s,u,c,d,l,f,b.x,b.y)&&_5(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&h5(s,u,c,d,l,f,y.x,y.y)&&_5(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&h5(s,u,c,d,l,f,b.x,b.y)&&_5(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function r5(e,t){let n=e;do{let r=n.prev,i=n.next.next;!v5(r,i)&&y5(r,n,n.next,i)&&C5(r,i)&&C5(i,r)&&(t.push(r.i,n.i,i.i),e7(n),e7(n.next),n=e=i),n=n.next}while(n!==e);return Ex(n)}function i5(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&g5(o,e)){let s=T5(o,e);o=Ex(o,o.next),s=Ex(s,s.next),e5(o,t,n,r,i,a,0),e5(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function a5(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Tx(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(p5(o))}i.sort(o5);for(let e=0;e<i.length;e++)n=s5(i[e],n);return n}function o5(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function s5(e,t){let n=c5(e,t);if(!n)return t;let r=T5(n,e);return Ex(r,r.next),Ex(n,n.next)}function c5(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(v5(e,n))return n;do{if(v5(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&m5(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);C5(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&l5(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function l5(e,t){return _5(e.prev,e,t.prev)<0&&_5(t.next,e,e.next)<0}function u5(e,t,n,r){let i=e;do i.z===0&&(i.z=f5(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,d5(i)}function d5(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function f5(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function p5(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function m5(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function h5(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&m5(e,t,n,r,i,a,o,s)}function g5(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!S5(e,t)&&(C5(e,t)&&C5(t,e)&&w5(e,t)&&(_5(e.prev,e,t.prev)||_5(e,t.prev,t))||v5(e,t)&&_5(e.prev,e,e.next)>0&&_5(t.prev,t,t.next)>0)}function _5(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function v5(e,t){return e.x===t.x&&e.y===t.y}function y5(e,t,n,r){let i=x5(_5(e,t,n)),a=x5(_5(e,t,r)),o=x5(_5(n,r,e)),s=x5(_5(n,r,t));return!!(i!==a&&o!==s||i===0&&b5(e,n,t)||a===0&&b5(e,r,t)||o===0&&b5(n,e,r)||s===0&&b5(n,t,r))}function b5(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function x5(e){return e>0?1:e<0?-1:0}function S5(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&y5(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function C5(e,t){return _5(e.prev,e,e.next)<0?_5(e,t,e.next)>=0&&_5(e,e.prev,t)>=0:_5(e,t,e.prev)<0||_5(e,e.next,t)<0}function w5(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function T5(e,t){let n=t7(e.i,e.x,e.y),r=t7(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function E5(e,t,n,r){let i=t7(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function e7(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function t7(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n7(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var r7=class{static triangulate(e,t,n=2){return wx(e,t,n)}},i7=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];a7(e),o7(n,e);let a=e.length;t.forEach(a7);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,o7(n,t[e]);let o=r7.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function a7(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function o7(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var s7=class e extends m6{constructor(e=new Cx([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new q(r,3)),this.setAttribute(`uv`,new q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?c7:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new G,b=new G,x=new G),l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!i7.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];i7.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function ee(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=ee(D[e],D[n],D[r]);let te=[],j,ne=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=ee(t[e],t[r],t[i]);te.push(j),ne=ne.concat(j)}let M;if(p===0)M=i7.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}M=i7.triangulateShape(e,t)}let re=M.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ne[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ne[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=M[e];N(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=M[e];N(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=M[e];N(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=M[e];N(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function N(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return l7(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bx[i.type]().fromJSON(i)),new e(r,t.options)}},c7={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function l7(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var u7=class e extends S8{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},d7=class e extends m6{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},f7=class e extends m6{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},p7=class e extends m6{constructor(e=new Cx([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;i7.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];i7.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=i7.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return m7(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function m7(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var h7=class e extends m6{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},g7=class extends E3{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new K(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},_7=class extends E3{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new h4,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},v7=class extends _7{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},y7=class extends E3{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=uv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},b7=class extends E3{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},x7=class extends i8{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function S7(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function C7(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var w7=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},T7=class extends w7{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sv,endingEnd:sv}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cv:i=e,o=2*t-n;break;case lv:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case cv:a=e,s=2*n-t;break;case lv:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},E7=class extends w7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},e9=class extends w7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},t9=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=S7(t,this.TimeBufferType),this.values=S7(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:S7(e.times,Array),values:S7(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new e9(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new E7(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new T7(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case iv:t=this.InterpolantFactoryMethodDiscrete;break;case av:t=this.InterpolantFactoryMethodLinear;break;case ov:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return iv;case this.InterpolantFactoryMethodLinear:return av;case this.InterpolantFactoryMethodSmooth:return ov}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&C7(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ov,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};t9.prototype.ValueTypeName=``,t9.prototype.TimeBufferType=Float32Array,t9.prototype.ValueBufferType=Float32Array,t9.prototype.DefaultInterpolation=av;var n9=class extends t9{constructor(e,t,n){super(e,t,n)}};n9.prototype.ValueTypeName=`bool`,n9.prototype.ValueBufferType=Array,n9.prototype.DefaultInterpolation=iv,n9.prototype.InterpolantFactoryMethodLinear=void 0,n9.prototype.InterpolantFactoryMethodSmooth=void 0;var r9=class extends t9{constructor(e,t,n,r){super(e,t,n,r)}};r9.prototype.ValueTypeName=`color`;var i9=class extends t9{constructor(e,t,n,r){super(e,t,n,r)}};i9.prototype.ValueTypeName=`number`;var a9=class extends w7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)n2.slerpFlat(i,0,a,c-o,a,c,s);return i}},o9=class extends t9{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new a9(this.times,this.values,this.getValueSize(),e)}};o9.prototype.ValueTypeName=`quaternion`,o9.prototype.InterpolantFactoryMethodSmooth=void 0;var s9=class extends t9{constructor(e,t,n){super(e,t,n)}};s9.prototype.ValueTypeName=`string`,s9.prototype.ValueBufferType=Array,s9.prototype.DefaultInterpolation=iv,s9.prototype.InterpolantFactoryMethodLinear=void 0,s9.prototype.InterpolantFactoryMethodSmooth=void 0;var c9=class extends t9{constructor(e,t,n,r){super(e,t,n,r)}};c9.prototype.ValueTypeName=`vector`;var l9={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},u9=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},d9=class{constructor(e){this.manager=e===void 0?u9:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};d9.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var f9=class extends d9{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=l9.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=ay(`img`);function s(){l(),l9.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},p9=class extends d9{constructor(e){super(e)}load(e,t,n,r){let i=new Cy,a=new f9(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},m9=class extends a3{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},h9=class extends m9{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(a3.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},g9=new a4,_9=new G,v9=new G,y9=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=i1,this.map=null,this.mapPass=null,this.matrix=new a4,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new r8,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new wy(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_9.setFromMatrixPosition(e.matrixWorld),t.position.copy(_9),v9.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v9),t.updateMatrixWorld(),g9.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(g9),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(g9)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},b9=new a4,x9=new G,S9=new G,C9=class extends y9{constructor(){super(new mb(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new U(4,2),this._viewportCount=6,this._viewports=[new wy(2,1,1,1),new wy(0,1,1,1),new wy(3,1,1,1),new wy(1,1,1,1),new wy(3,0,1,1),new wy(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),x9.setFromMatrixPosition(e.matrixWorld),n.position.copy(x9),S9.copy(n.position),S9.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(S9),n.updateMatrixWorld(),r.makeTranslation(-x9.x,-x9.y,-x9.z),b9.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(b9)}},w9=class extends m9{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new C9}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},T9=class extends ub{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},E9=class extends y9{constructor(){super(new T9(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eS=class extends m9{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(a3.DEFAULT_UP),this.updateMatrix(),this.target=new a3,this.shadow=new E9}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tS=class extends mb{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},nS=RegExp(`[\\[\\]\\.:\\/]`,`g`),rS=`[^\\[\\]\\.:\\/]`,iS=`((?:WC+[\\/:])*)`.replace(`WC`,rS),aS=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rS),oS=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rS),sS=RegExp(`^`+iS+`([^\\[\\]:\\/]+)?`+aS+oS+`$`),cS=[`material`,`materials`,`bones`,`map`],lS=class{constructor(e,t,n){let r=n||uS.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uS=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nS,``)}static parseTrackName(e){let t=sS.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cS.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uS.Composite=lS,uS.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uS.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uS.prototype.GetterByBindingType=[uS.prototype._getValue_direct,uS.prototype._getValue_array,uS.prototype._getValue_arrayElement,uS.prototype._getValue_toArray],uS.prototype.SetterByBindingTypeAndVersioning=[[uS.prototype._setValue_direct,uS.prototype._setValue_direct_setNeedsUpdate,uS.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uS.prototype._setValue_array,uS.prototype._setValue_array_setNeedsUpdate,uS.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uS.prototype._setValue_arrayElement,uS.prototype._setValue_arrayElement_setNeedsUpdate,uS.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uS.prototype._setValue_fromArray,uS.prototype._setValue_fromArray_setNeedsUpdate,uS.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dS=new a4,fS=class{constructor(e,t,n=0,r=1/0){this.ray=new i4(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new g4,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dS),this}intersectObject(e,t=!0,n=[]){return mS(e,this,n,t),n.sort(pS),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mS(e[r],this,n,t);return n.sort(pS),n}};function pS(e,t){return e.distance-t.distance}function mS(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)mS(r[e],t,n,!0)}}var hS=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=H(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(H(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},gS=class extends yv{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){e===void 0?console.warn(`THREE.Controls: connect() now requires an element.`):(this.domElement!==null&&this.disconnect(),this.domElement=e)}disconnect(){}dispose(){}update(){}};function _S(e,t,n,r){let i=vS(r);switch(n){case g1:return e*t;case x1:case S1:return e*t/i.components*i.byteLength;case C1:case w1:return e*t*2/i.components*i.byteLength;case _1:return e*t*3/i.components*i.byteLength;case v1:case T1:return e*t*4/i.components*i.byteLength;case E1:case e0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case t0:case n0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case i0:case o0:return Math.max(e,16)*Math.max(t,8)/4;case r0:case a0:return Math.max(e,8)*Math.max(t,8)/2;case s0:case c0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case l0:case u0:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case d0:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case f0:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case p0:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case m0:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case h0:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case g0:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _0:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case v0:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case y0:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case b0:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case x0:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case S0:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case C0:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case w0:case T0:case E0:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ev:case tv:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nv:case rv:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vS(e){switch(e){case i1:case a1:return{byteLength:1,components:1};case s1:case o1:case d1:return{byteLength:2,components:1};case f1:case p1:return{byteLength:2,components:4};case l1:case c1:case u1:return{byteLength:4,components:1};case h1:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`176`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`176`);function yS(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bS(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},xS={basic:{uniforms:rb([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:rb([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:rb([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:rb([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:rb([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:rb([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:rb([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:rb([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:rb([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:rb([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:rb([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distanceRGBA:{uniforms:rb([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distanceRGBA_vert,fragmentShader:Y.distanceRGBA_frag},shadow:{uniforms:rb([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};xS.physical={uniforms:rb([xS.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var SS={r:0,b:0,g:0},CS=new h4,wS=new a4;function TS(e,t,n,r,i,a,o){let s=new K(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(SS,ab(e)),r.buffers.color.setClear(SS.r,SS.g,SS.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new J(new tb(1,1,1),new lb({name:`BackgroundCubeMaterial`,uniforms:nb(xS.backgroundCube.uniforms),vertexShader:xS.backgroundCube.vertexShader,fragmentShader:xS.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),CS.copy(n.backgroundRotation),CS.x*=-1,CS.y*=-1,CS.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(CS.y*=-1,CS.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(CS)),u.material.toneMapped=my.getTransfer(r.colorSpace)!==hv,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new J(new d7(2,2),new lb({name:`BackgroundMaterial`,uniforms:nb(xS.background.uniforms),vertexShader:xS.background.vertexShader,fragmentShader:xS.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=my.getTransfer(r.colorSpace)!==hv,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function ES(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function eC(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function tC(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function nC(e){let t=this,n=null,r=0,i=!1,a=!1,o=new e8,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function rC(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new yb(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var iC=4,aC=[.125,.215,.35,.446,.526,.582],oC=20,sC=new T9,cC=new K,lC=null,uC=0,dC=0,fC=!1,pC=(1+Math.sqrt(5))/2,mC=1/pC,hC=[new G(-pC,mC,0),new G(pC,mC,0),new G(-mC,0,pC),new G(mC,0,pC),new G(0,pC,-mC),new G(0,pC,mC),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],gC=new G,_C=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gC}=i;lC=this._renderer.getRenderTarget(),uC=this._renderer.getActiveCubeFace(),dC=this._renderer.getActiveMipmapLevel(),fC=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=CC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=SC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lC,uC,dC),this._renderer.xr.enabled=fC,e.scissorTest=!1,bC(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lC=this._renderer.getRenderTarget(),uC=this._renderer.getActiveCubeFace(),dC=this._renderer.getActiveMipmapLevel(),fC=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:t1,minFilter:t1,generateMipmaps:!1,type:d1,format:v1,colorSpace:pv,depthBuffer:!1},r=yC(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yC(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vC(r)),this._blurMaterial=xC(r,e,t)}return r}_compileMaterial(e){let t=new J(this._lodPlanes[0],e);this._renderer.compile(t,sC)}_sceneToCubeUV(e,t,n,r,i){let a=new mb(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(cC),c.toneMapping=0,c.autoClear=!1;let d=new e6({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new J(new tb,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(cC),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;bC(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=CC()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=SC());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new J(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;bC(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,sC)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=hC[(r-t-1)%hC.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new J(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):oC;m>oC&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oC}`);let h=[],g=0;for(let e=0;e<oC;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];bC(t,3*v*(r>_-iC?r-_+iC:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,sC)}};function vC(e){let t=[],n=[],r=[],i=e,a=e-iC+1+aC.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-iC?s=aC[o-e+iC-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new m6;h.setAttribute(`position`,new i6(f,3)),h.setAttribute(`uv`,new i6(p,2)),h.setAttribute(`faceIndex`,new i6(m,1)),t.push(h),i>iC&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function yC(e,t,n){let r=new Ey(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function bC(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function xC(e,t,n){let r=new Float32Array(oC),i=new G(0,1,0);return new lb({name:`SphericalGaussianBlur`,defines:{n:oC,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wC(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function SC(){return new lb({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:wC(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function CC(){return new lb({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wC(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function wC(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function TC(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new _C(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new _C(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function EC(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cy(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function ew(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(iy(n)?o6:a6)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function tw(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function nw(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function rw(e,t,n){let r=new WeakMap,i=new wy;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new e2(h,p,m,u);g.type=u1,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function iw(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var aw=new Cy,ow=new v8(1,1),sw=new e2,cw=new t2,lw=new vb,uw=[],dw=[],fw=new Float32Array(16),pw=new Float32Array(9),mw=new Float32Array(4);function hw(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uw[i];if(a===void 0&&(a=new Float32Array(i),uw[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gw(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _w(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vw(e,t){let n=dw[t];n===void 0&&(n=new Int32Array(t),dw[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gw(n,t))return;e.uniform2fv(this.addr,t),_w(n,t)}}function xw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gw(n,t))return;e.uniform3fv(this.addr,t),_w(n,t)}}function Sw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gw(n,t))return;e.uniform4fv(this.addr,t),_w(n,t)}}function Cw(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gw(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_w(n,t)}else{if(gw(n,r))return;mw.set(r),e.uniformMatrix2fv(this.addr,!1,mw),_w(n,r)}}function ww(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gw(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_w(n,t)}else{if(gw(n,r))return;pw.set(r),e.uniformMatrix3fv(this.addr,!1,pw),_w(n,r)}}function Tw(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gw(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_w(n,t)}else{if(gw(n,r))return;fw.set(r),e.uniformMatrix4fv(this.addr,!1,fw),_w(n,r)}}function Ew(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gw(n,t))return;e.uniform2iv(this.addr,t),_w(n,t)}}function tT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gw(n,t))return;e.uniform3iv(this.addr,t),_w(n,t)}}function nT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gw(n,t))return;e.uniform4iv(this.addr,t),_w(n,t)}}function rT(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function iT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gw(n,t))return;e.uniform2uiv(this.addr,t),_w(n,t)}}function aT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gw(n,t))return;e.uniform3uiv(this.addr,t),_w(n,t)}}function oT(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gw(n,t))return;e.uniform4uiv(this.addr,t),_w(n,t)}}function sT(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ow.compareFunction=515,a=ow):a=aw,n.setTexture2D(t||a,i)}function cT(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cw,i)}function lT(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||lw,i)}function uT(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sw,i)}function dT(e){switch(e){case 5126:return yw;case 35664:return bw;case 35665:return xw;case 35666:return Sw;case 35674:return Cw;case 35675:return ww;case 35676:return Tw;case 5124:case 35670:return Ew;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return rT;case 36294:return iT;case 36295:return aT;case 36296:return oT;case 35678:case 36198:case 36298:case 36306:case 35682:return sT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return uT}}function fT(e,t){e.uniform1fv(this.addr,t)}function pT(e,t){let n=hw(t,this.size,2);e.uniform2fv(this.addr,n)}function mT(e,t){let n=hw(t,this.size,3);e.uniform3fv(this.addr,n)}function hT(e,t){let n=hw(t,this.size,4);e.uniform4fv(this.addr,n)}function gT(e,t){let n=hw(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _T(e,t){let n=hw(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vT(e,t){let n=hw(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yT(e,t){e.uniform1iv(this.addr,t)}function bT(e,t){e.uniform2iv(this.addr,t)}function xT(e,t){e.uniform3iv(this.addr,t)}function ST(e,t){e.uniform4iv(this.addr,t)}function CT(e,t){e.uniform1uiv(this.addr,t)}function wT(e,t){e.uniform2uiv(this.addr,t)}function TT(e,t){e.uniform3uiv(this.addr,t)}function ET(e,t){e.uniform4uiv(this.addr,t)}function eE(e,t,n){let r=this.cache,i=t.length,a=vw(n,i);gw(r,a)||(e.uniform1iv(this.addr,a),_w(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||aw,a[e])}function tE(e,t,n){let r=this.cache,i=t.length,a=vw(n,i);gw(r,a)||(e.uniform1iv(this.addr,a),_w(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cw,a[e])}function nE(e,t,n){let r=this.cache,i=t.length,a=vw(n,i);gw(r,a)||(e.uniform1iv(this.addr,a),_w(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||lw,a[e])}function rE(e,t,n){let r=this.cache,i=t.length,a=vw(n,i);gw(r,a)||(e.uniform1iv(this.addr,a),_w(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sw,a[e])}function iE(e){switch(e){case 5126:return fT;case 35664:return pT;case 35665:return mT;case 35666:return hT;case 35674:return gT;case 35675:return _T;case 35676:return vT;case 5124:case 35670:return yT;case 35667:case 35671:return bT;case 35668:case 35672:return xT;case 35669:case 35673:return ST;case 5125:return CT;case 36294:return wT;case 36295:return TT;case 36296:return ET;case 35678:case 36198:case 36298:case 36306:case 35682:return eE;case 35679:case 36299:case 36307:return tE;case 35680:case 36300:case 36308:case 36293:return nE;case 36289:case 36303:case 36311:case 36292:return rE}}var aE=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dT(t.type)}},oE=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iE(t.type)}},sE=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cE=/(\w+)(\])?(\[|\.)?/g;function lE(e,t){e.seq.push(t),e.map[t.id]=t}function uE(e,t,n){let r=e.name,i=r.length;for(cE.lastIndex=0;;){let a=cE.exec(r),o=cE.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lE(n,l===void 0?new aE(s,e,t):new oE(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sE(s),lE(n,e)),n=e}}}var dE=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uE(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fE(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pE=37297,mE=0;function hE(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gE=new W;function _E(e){my._getMatrix(gE,my.workingColorSpace,e);let t=`mat3( ${gE.elements.map(e=>e.toFixed(4))} )`;switch(my.getTransfer(e)){case mv:return[t,`LinearTransferOETF`];case hv:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vE(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hE(e.getShaderSource(t),r)}return i}function yE(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var bE=new G;function xE(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function SE(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function CE(e){return e!==``}function wE(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function TE(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var EE=/^[ \t]*#include +<([\w\d./]+)>/gm;function eD(e){return e.replace(EE,nD)}var tD=new Map;function nD(e,t){let n=Y[t];if(n===void 0){let e=tD.get(t);if(e!==void 0)n=Y[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return eD(n)}var rD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iD(e){return e.replace(rD,aD)}function aD(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function oD(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function sD(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function cD(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function lD(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function uD(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function dD(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=sD(n),d=cD(n),f=lD(n),p=uD(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(CE).join(`
`),h=xE(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(CE).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(CE).join(`
`)).length>0&&(v+=`
`)):(_=[oD(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(CE).join(`
`),v=[oD(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:yE(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=_E(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(my.getLuminanceCoefficients(bE),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bE.x.toFixed(4)}, ${bE.y.toFixed(4)}, ${bE.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(CE).join(`
`)),s=eD(s),s=wE(s,n),s=TE(s,n),c=eD(c),c=wE(c,n),c=TE(c,n),s=iD(s),c=iD(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=fE(a,a.VERTEX_SHADER,b),C=fE(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g).trim(),r=a.getShaderInfoLog(S).trim(),i=a.getShaderInfoLog(C).trim(),o=!0,s=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=vE(a,S,`vertex`),r=vE(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||i===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:_},fragmentShader:{log:i,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new dE(a,g),E=SE(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,pE)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mE++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var fD=0,pD=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mD(e),t.set(e,n)),n}},mD=class{constructor(e){this.id=fD++,this.code=e,this.usedTimes=0}};function hD(e,t,n,r,i,a,o){let s=new g4,c=new pD,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,ee;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=xS[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),ee=c.getFragmentShaderID(a);let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,M=!!a.map,re=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,N=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,P=!!a.roughnessMap,de=a.anisotropy>0,fe=a.clearcoat>0,pe=a.dispersion>0,F=a.iridescence>0,me=a.sheen>0,he=a.transmission>0,ge=de&&!!a.anisotropyMap,I=fe&&!!a.clearcoatMap,_e=fe&&!!a.clearcoatNormalMap,L=fe&&!!a.clearcoatRoughnessMap,ve=F&&!!a.iridescenceMap,R=F&&!!a.iridescenceThicknessMap,ye=me&&!!a.sheenColorMap,be=me&&!!a.sheenRoughnessMap,xe=!!a.specularMap,Se=!!a.specularColorMap,Ce=!!a.specularIntensityMap,we=he&&!!a.transmissionMap,Te=he&&!!a.thicknessMap,Ee=!!a.gradientMap,et=!!a.alphaMap,tt=a.alphaTest>0,nt=!!a.alphaHash,rt=!!a.extensions,it=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(it=e.toneMapping);let at={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:pv,alphaToCoverage:!!a.alphaToCoverage,map:M,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:N,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:P,anisotropy:de,anisotropyMap:ge,clearcoat:fe,clearcoatMap:I,clearcoatNormalMap:_e,clearcoatRoughnessMap:L,dispersion:pe,iridescence:F,iridescenceMap:ve,iridescenceThicknessMap:R,sheen:me,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:he,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:a.combine,mapUv:M&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:N&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:P&&h(a.roughnessMap.channel),anisotropyMapUv:ge&&h(a.anisotropyMap.channel),clearcoatMapUv:I&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:_e&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:R&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:be&&h(a.sheenRoughnessMap.channel),specularMapUv:xe&&h(a.specularMap.channel),specularColorMapUv:Se&&h(a.specularColorMap.channel),specularIntensityMapUv:Ce&&h(a.specularIntensityMap.channel),transmissionMapUv:we&&h(a.transmissionMap.channel),thicknessMapUv:Te&&h(a.thicknessMap.channel),alphaMapUv:et&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||de),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(M||et),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:M&&a.map.isVideoTexture===!0&&my.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&my.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:rt&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=xS[t];n=ob.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new dD(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function gD(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _D(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vD(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yD(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_D),r.length>1&&r.sort(t||vD),i.length>1&&i.sort(t||vD)}}}function bD(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new yD,e.set(t,[i])):n>=r.length?(i=new yD,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function xD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new G,color:new K};break;case`SpotLight`:n={position:new G,direction:new G,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function SD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var CD=0;function wD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function TD(e){let t=new xD,n=SD(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new a4,o=new a4;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(wD);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=CD++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function ED(e){let t=new TD(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function eO(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ED(e),t.set(n,[a])):r>=i.length?(a=new ED(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var tO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nO=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rO(e,t,n){let r=new r8,i=new U,a=new U,o=new wy,s=new y7({depthPacking:dv}),c=new b7,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new lb({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:tO,fragmentShader:nO}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new m6;m.setAttribute(`position`,new i6(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new J(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:T_,magFilter:T_};d.map!==null&&d.map.dispose(),d.map=new Ey(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ey(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var iO={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function aO(e,t){let n=new function(){let t=!1,n=new wy,r=null,i=new wy(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=iO[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new K(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ee=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),k=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(A)[1]),k=ee>=1);let te=null,j={},ne=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),re=new wy().fromArray(ne),ie=new wy().fromArray(M);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),P(!1),de(1),N(e.CULL_FACE),ue(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(se(e.BLEND),f=!1);else if(f===!1&&(N(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(ce[n],ce[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function P(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function de(t){t===0?se(e.CULL_FACE):(N(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function fe(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:se,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),P(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:P,setCullFace:de,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:fe,setScissorTest:function(t){t?N(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+O-1:te);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},te=null,j={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new K(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function oO(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):ay(`canvas`)}function h(e,t,n){let r=1,i=de(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?mv:my.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{M(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ee={[S_]:e.REPEAT,[C_]:e.CLAMP_TO_EDGE,[w_]:e.MIRRORED_REPEAT},A={[T_]:e.NEAREST,[E_]:e.NEAREST_MIPMAP_NEAREST,[e1]:e.NEAREST_MIPMAP_LINEAR,[t1]:e.LINEAR,[n1]:e.LINEAR_MIPMAP_NEAREST,[r1]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,A[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,A[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function M(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=my.getPrimaries(my.workingColorSpace),r=o.colorSpace===``?null:my.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=P(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);j(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===b1,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,v,p.data)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=_S(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=_S(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=de(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=de(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function re(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=my.getPrimaries(my.workingColorSpace),r=o.colorSpace===``?null:my.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=P(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=de(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ae(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=le(n);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=le(n);r&&ue(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=le(i);if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function N(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?oe(i.__webglFramebuffer[0],t):oe(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ae(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ae(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[],ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function P(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(my.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function de(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ie(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&N(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ae(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ie(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ie(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a);n.bindTexture(e.TEXTURE_2D,o.__webglTexture),j(e.TEXTURE_2D,a),ie(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),g(a)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ie(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ie(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&N(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(se.length=0,ce.length=0,se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(se.push(l),ce.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ue}function sO(e,t){return{convert:function(n,r=``){let i,a=my.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var cO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lO=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uO=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Cy,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lb({vertexShader:cO,fragmentShader:lO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new d7(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dO=class extends yv{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=new uO,h=t.getContextAttributes(),g=null,_=null,v=[],y=[],b=new U,x=null,S=new mb;S.viewport=new wy;let C=new mb;C.viewport=new wy;let w=[S,C],T=new tS,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=v[e];return t===void 0&&(t=new Sb,v[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=v[e];return t===void 0&&(t=new Sb,v[e]=t),t.getGripSpace()},this.getHand=function(e){let t=v[e];return t===void 0&&(t=new Sb,v[e]=t),t.getHandSpace()};function O(e){let t=y.indexOf(e.inputSource);if(t===-1)return;let n=v[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,O),r.removeEventListener(`selectstart`,O),r.removeEventListener(`selectend`,O),r.removeEventListener(`squeeze`,O),r.removeEventListener(`squeezestart`,O),r.removeEventListener(`squeezeend`,O),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<v.length;e++){let t=y[e];t!==null&&(y[e]=null,v[e].disconnect(t))}E=null,D=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,_=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(g=e.getRenderTarget(),r.addEventListener(`select`,O),r.addEventListener(`selectstart`,O),r.addEventListener(`selectend`,O),r.addEventListener(`squeeze`,O),r.addEventListener(`squeezestart`,O),r.addEventListener(`squeezeend`,O),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,ee),h.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),typeof XRWebGLBinding<`u`&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;h.depth&&(o=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=h.stencil?b1:y1,a=h.stencil?m1:l1);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ey(d.textureWidth,d.textureHeight,{format:v1,type:i1,depthTexture:new v8(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ey(f.framebufferWidth,f.framebufferHeight,{format:v1,type:i1,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=y.indexOf(n);r>=0&&(y[r]=null,v[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=y.indexOf(n);if(r===-1){for(let e=0;e<v.length;e++)if(e>=y.length){y.push(n),r=e;break}else if(y[e]===null){y[e]=n,r=e;break}if(r===-1)break}let i=v[r];i&&i.connect(n)}}let A=new G,te=new G;function j(e,t,n){A.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=A.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;m.texture!==null&&(m.depthNear>0&&(t=m.depthNear),m.depthFar>0&&(n=m.depthFar)),T.near=C.near=S.near=t,T.far=C.far=S.far=n,(E!==T.near||D!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far),S.layers.mask=e.layers.mask|2,C.layers.mask=e.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;let i=e.parent,a=T.cameras;ne(T,i);for(let e=0;e<a.length;e++)ne(a[e],i);a.length===2?j(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),M(e,T,i)};function M(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Cv*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)};let re=null,ie=new yS;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let n=!1;t.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(_,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(_))}let o=w[r];o===void 0&&(o=new mb,o.layers.enable(r),o.viewport=new wy,w[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(T.matrix.copy(o.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),n===!0&&T.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&u){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&m.init(e,n,r.renderState)}}for(let e=0;e<v.length;e++){let t=y[e],n=v[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},fO=new h4,pO=new a4;function mO(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,fO.copy(o),fO.x*=-1,fO.y*=-1,fO.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(fO.y*=-1,fO.z*=-1),e.envMapRotation.value.setFromMatrix4(pO.makeRotationFromEuler(fO)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ab(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function hO(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var gO=class{constructor(e={}){let{canvas:t=oy(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=fv;let x=0,S=0,C=null,w=-1,T=null,E=new wy,D=new wy,O=null,k=new K(0),ee=0,A=t.width,te=t.height,j=1,ne=null,M=null,re=new wy(0,0,A,te),ie=new wy(0,0,A,te),ae=!1,oe=new r8,N=!1,se=!1,ce=new a4,le=new a4,ue=new G,P=new wy,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return C===null?j:1}let F=n;function me(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r176`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),F===null){let t=`webgl2`;if((F=me(t,e))===null)throw me(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let he,ge,I,_e,L,ve,R,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct;function lt(){he=new EC(F),he.init(),ot=new sO(F,he),ge=new tC(F,he,e,ot),I=new aO(F,he),ge.reverseDepthBuffer&&d&&I.buffers.depth.setReversed(!0),_e=new nw(F),L=new gD,ve=new oO(F,he,I,L,ge,ot,_e),R=new rC(y),ye=new TC(y),be=new bS(F),st=new ES(F,be),xe=new ew(F,be,_e,st),Se=new iw(F,xe,be,_e),rt=new rw(F,ge,ve),et=new nC(L),Ce=new hD(y,R,ye,he,ge,st,et),we=new mO(y,L),Te=new bD,Ee=new eO(he),nt=new TS(y,R,ye,I,Se,f,s),tt=new rO(y,Se,ge),ct=new hO(F,_e,ge,I),it=new eC(F,he,_e),at=new tw(F,he,_e),_e.programs=Ce.programs,y.capabilities=ge,y.extensions=he,y.properties=L,y.renderLists=Te,y.shadowMap=tt,y.state=I,y.info=_e}lt();let ut=new dO(y,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&(j=e,this.setSize(A,te,!1))},this.getSize=function(e){return e.set(A,te)},this.setSize=function(e,n,r=!0){ut.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(A=e,te=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(A*j,te*j).floor()},this.setDrawingBufferSize=function(e,n,r){A=e,te=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(re)},this.setViewport=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),I.viewport(E.copy(re).multiplyScalar(j).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),I.scissor(D.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){I.setScissorTest(ae=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){M=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,F.clearBufferuiv(F.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,F.clearBufferiv(F.COLOR,0,m))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),nt.dispose(),Te.dispose(),Ee.dispose(),L.dispose(),R.dispose(),ye.dispose(),Se.dispose(),st.dispose(),ct.dispose(),Ce.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,_t),ut.removeEventListener(`sessionend`,vt),yt.stop()};function dt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function ft(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=_e.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;lt(),_e.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ce.releaseProgram(e)}),e.isShaderMaterial&&Ce.releaseShaderCache(e))})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=de);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=tn(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=xe.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=be.get(c),(g=at).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)cy(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(he.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?be.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,n),e.side=0,e.needsUpdate=!0,Tt(e,t,n),e.side=2):Tt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=Ee.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ht(a,n,e),r.add(a)}else ht(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){L.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(){yt.stop()}function vt(){yt.start()}let yt=new yS;yt.setAnimationLoop(function(e){gt&&gt(e)}),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){gt=e,ut.setAnimationLoop(e),e===null?yt.stop():yt.start()},ut.addEventListener(`sessionstart`,_t),ut.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=Ee.get(e,v.length),g.init(t),v.push(g),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(le),se=this.localClippingEnabled,N=et.init(this.clippingPlanes,se),h=Te.get(e,_.length),h.init(),_.push(h),ut.enabled===!0&&ut.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,y.sortObjects)}bt(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(ne,M),(fe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1)&&nt.addToRenderList(h,e),this.info.render.frame++,N===!0&&et.beginShadows();let n=g.state.shadowsArray;tt.render(n,e,t),N===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)St(r,i,e,n[t]);fe&&nt.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];xt(h,e,r,r.viewport)}}else i.length>0&&St(r,i,e,t),fe&&nt.render(e),xt(h,e,t);C!==null&&S===0&&(ve.updateMultisampleRenderTarget(C),ve.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),st.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],N===!0&&et.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&P.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let t=Se.update(e),i=e.material;i.visible&&h.push(e,t,i,n,P.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=Se.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),P.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),P.copy(e.boundingSphere.center)),P.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,P.z,o)}}else i.visible&&h.push(e,t,i,n,P.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),N===!0&&et.setGlobalState(y.clippingPlanes,n),r&&I.viewport(E.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new Ey(1,1,{generateMipmaps:!0,type:he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`)?d1:i1,minFilter:r1,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:my.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(k),(ee=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),fe&&nt.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),N===!0&&et.setGlobalState(y.clippingPlanes,r),Ct(e,n,r),ve.updateMultisampleRenderTarget(a),ve.updateRenderTargetMipmap(a),he.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,wt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(ve.updateMultisampleRenderTarget(a),ve.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(k,ee),l!==void 0&&(r.viewport=l),y.toneMapping=c}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function Tt(e,t,n){t.isScene!==!0&&(t=de);let r=L.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Ce.getParameters(e,i.state,a,t,n),c=Ce.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?ye:R).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return en(e,s),u}else s.uniforms=Ce.getUniforms(e),e.onBeforeCompile(s,y),u=Ce.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=et.uniform),en(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dE.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function en(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tn(e,t,n,r,i){t.isScene!==!0&&(t=de),ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:pv,c=(r.isMeshStandardMaterial?ye:R).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=L.get(r),b=g.state.lights;if(N===!0&&(se===!0||e!==T)){let t=e===T&&r.id===w;et.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=Tt(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),ee=v.uniforms;if(I.useProgram(S.program)&&(O=D=E=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){I.buffers.depth.getReversed()?(ce.copy(e.projectionMatrix),uy(ce),dy(ce),k.setValue(F,`projectionMatrix`,ce)):k.setValue(F,`projectionMatrix`,e.projectionMatrix),k.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(F,ue.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&k.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(F,i,`bindMatrix`),k.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(F,`boneTexture`,e.boneTexture,ve))}i.isBatchedMesh&&(k.setOptional(F,i,`batchingTexture`),k.setValue(F,`batchingTexture`,i._matricesTexture,ve),k.setOptional(F,i,`batchingIdTexture`),k.setValue(F,`batchingIdTexture`,i._indirectTexture,ve),k.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(F,`batchingColorTexture`,i._colorsTexture,ve));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&rt.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(F,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(ee.envMap.value=c,ee.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(F,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&nn(ee,O),a&&r.fog===!0&&we.refreshFogUniforms(ee,a),we.refreshMaterialUniforms(ee,r,j,te,g.state.transmissionRenderTarget[e.id]),dE.upload(F,Et(v),ee,ve)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dE.upload(F,Et(v),ee,ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(F,`center`,i.center),k.setValue(F,`modelViewMatrix`,i.modelViewMatrix),k.setValue(F,`normalMatrix`,i.normalMatrix),k.setValue(F,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function nn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let rn=F.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=L.get(e);if(s.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(F.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ve.setupRenderTarget(e);else if(s.__hasExternalTextures)ve.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ve.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ve.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(re).multiplyScalar(j).floor(),D.copy(ie).multiplyScalar(j).floor(),O=ae;if(n!==0&&(i=rn),I.bindFramebuffer(F.FRAMEBUFFER,i)&&r&&I.drawBuffers(e,i),I.viewport(E),I.scissor(D),I.setScissorTest(O),a){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=L.get(e.texture),i=t;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,n,i)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){I.bindFramebuffer(F.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!ge.textureFormatReadable(s)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ge.textureTypeReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ot.convert(s),ot.convert(c),a)}finally{let e=C===null?null:L.get(C).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,s);let o=e.texture,c=o.format,l=o.type;if(!ge.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let u=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,u),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),0);let d=C===null?null:L.get(C).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,d);let f=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ly(F,f,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,u),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.deleteBuffer(u),F.deleteSync(f),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ve.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()};let an=F.createFramebuffer(),on=F.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(cy(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(ve.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ve.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ve.setTexture2D(t,0),v=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(F.UNPACK_ROW_LENGTH),b=F.getParameter(F.UNPACK_IMAGE_HEIGHT),x=F.getParameter(F.UNPACK_SKIP_PIXELS),S=F.getParameter(F.UNPACK_SKIP_ROWS),C=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,l),F.pixelStorei(F.UNPACK_SKIP_ROWS,u),F.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,o,s,f,p,o,s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,an),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,on);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,o,s,f,p,o,s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(F.UNPACK_ROW_LENGTH,y),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(F.UNPACK_SKIP_PIXELS,x),F.pixelStorei(F.UNPACK_SKIP_ROWS,S),F.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&F.generateMipmap(v),I.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return cy(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ve.setTextureCube(e,0):e.isData3DTexture?ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ve.setTexture2DArray(e,0):ve.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,I.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vv}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=my._getDrawingBufferColorSpace(e),t.unpackColorSpace=my._getUnpackColorSpace()}},_O={type:`change`},vO={type:`start`},yO={type:`end`},bO=new i4,xO=new e8,SO=Math.cos(70*ny.DEG2RAD),CO=new G,wO=2*Math.PI,TO={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},EO=1e-6,ek=class extends gS{constructor(e,t=null){super(e,t),this.state=TO.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:b_.ROTATE,MIDDLE:b_.DOLLY,RIGHT:b_.PAN},this.touches={ONE:x_.ROTATE,TWO:x_.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new n2,this._lastTargetPosition=new G,this._quat=new n2().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hS,this._sphericalDelta=new hS,this._scale=1,this._panOffset=new G,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new G,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=nk.bind(this),this._onPointerDown=tk.bind(this),this._onPointerUp=rk.bind(this),this._onContextMenu=uk.bind(this),this._onMouseWheel=ok.bind(this),this._onKeyDown=sk.bind(this),this._onTouchStart=ck.bind(this),this._onTouchMove=lk.bind(this),this._onMouseDown=ik.bind(this),this._onMouseMove=ak.bind(this),this._interceptControlDown=dk.bind(this),this._interceptControlUp=fk.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_O),this.update(),this.state=TO.NONE}update(e=null){let t=this.object.position;CO.copy(t).sub(this.target),CO.applyQuaternion(this._quat),this._spherical.setFromVector3(CO),this.autoRotate&&this.state===TO.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=wO:n>Math.PI&&(n-=wO),r<-Math.PI?r+=wO:r>Math.PI&&(r-=wO),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(CO.setFromSpherical(this._spherical),CO.applyQuaternion(this._quatInverse),t.copy(this.target).add(CO),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=CO.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new G(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new G(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=CO.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(bO.origin.copy(this.object.position),bO.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bO.direction))<SO?this.object.lookAt(this.target):(xO.setFromNormalAndCoplanarPoint(this.object.up,this.target),bO.intersectPlane(xO,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>EO||8*(1-this._lastQuaternion.dot(this.object.quaternion))>EO||this._lastTargetPosition.distanceToSquared(this.target)>EO?(this.dispatchEvent(_O),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?wO/60/60*this.autoRotateSpeed:wO/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){CO.setFromMatrixColumn(t,0),CO.multiplyScalar(-e),this._panOffset.add(CO)}_panUp(e,t){this.screenSpacePanning===!0?CO.setFromMatrixColumn(t,1):(CO.setFromMatrixColumn(t,0),CO.crossVectors(this.object.up,CO)),CO.multiplyScalar(e),this._panOffset.add(CO)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;CO.copy(r).sub(this.target);let i=CO.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wO*this._rotateDelta.x/t.clientHeight),this._rotateUp(wO*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wO*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wO*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wO*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wO*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wO*this._rotateDelta.x/t.clientHeight),this._rotateUp(wO*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function tk(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function nk(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function rk(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(yO),this.state=TO.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ik(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case b_.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=TO.DOLLY;break;case b_.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=TO.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=TO.ROTATE}break;case b_.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=TO.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=TO.PAN}break;default:this.state=TO.NONE}this.state!==TO.NONE&&this.dispatchEvent(vO)}function ak(e){switch(this.state){case TO.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case TO.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case TO.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function ok(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===TO.NONE&&(e.preventDefault(),this.dispatchEvent(vO),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(yO))}function sk(e){this.enabled!==!1&&this._handleKeyDown(e)}function ck(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case x_.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=TO.TOUCH_ROTATE;break;case x_.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=TO.TOUCH_PAN;break;default:this.state=TO.NONE}break;case 2:switch(this.touches.TWO){case x_.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=TO.TOUCH_DOLLY_PAN;break;case x_.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=TO.TOUCH_DOLLY_ROTATE;break;default:this.state=TO.NONE}break;default:this.state=TO.NONE}this.state!==TO.NONE&&this.dispatchEvent(vO)}function lk(e){switch(this._trackPointer(e),this.state){case TO.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case TO.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case TO.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case TO.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=TO.NONE}}function uk(e){this.enabled!==!1&&e.preventDefault()}function dk(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function fk(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function pk(){let e=new bb,t=new bb;e.add(t);let n=new _7({color:`#F9D8C0`,roughness:.72}),r=new _7({color:`#E07A5F`,roughness:.78}),i=new _7({color:`#3D405B`,roughness:.85}),a=new _7({color:`#3B2F2F`,roughness:.8}),o=new y8(.06,.34,6,10),s=new J(o,i);s.position.set(-.085,.24,0),s.castShadow=!0,t.add(s);let c=new J(o,i);c.position.set(.085,.24,0),c.castShadow=!0,t.add(c);let l=new J(new y8(.165,.36,8,14),r);l.position.y=.74,l.castShadow=!0,t.add(l);let u=new y8(.048,.28,6,10),d=new J(u,r);d.position.set(-.22,.74,0),d.castShadow=!0,t.add(d);let f=new J(u,r);f.position.set(.22,.74,0),f.castShadow=!0,t.add(f);let p=new J(new h7(.175,16,14),n);p.position.y=1.24,p.castShadow=!0,t.add(p);let m=new J(new h7(.184,16,12,0,Math.PI*2,0,Math.PI*.56),a);m.position.y=1.255,m.castShadow=!0,t.add(m);let h=new J(new h7(.068,10,8),a);h.position.set(0,1.44,-.08),t.add(h);let g=new h7(.018,8,8),_=new J(g,a);_.position.set(-.058,1.24,.158),t.add(_);let v=new J(g,a);v.position.set(.058,1.24,.158),t.add(v);let y=new f7(.22,.28,28);y.rotateX(-Math.PI/2);let b=new e6({color:3900150,transparent:!0,opacity:.7,side:2}),x=new J(y,b);return x.position.y=.018,e.add(x),e.visible=!1,{group:e,body:t,leftLeg:s,rightLeg:c,leftArm:d,rightArm:f,ring:x,ringMat:b}}var mk=new G;function hk(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;mk.copy(t),mk[r]=0,mk.normalize();let l=.5*o/(o+s),u=1-mk.angleTo(e)/c;return Math.sign(mk[n])===1?u*l:s/(o+s)+l+l*(1-u)}var gk=class extends tb{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new G,s=new G,c=new G(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new G,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=hk(p,s,`z`,`y`,i,n),d[a+1]=1-hk(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-hk(p,s,`z`,`y`,i,n),d[a+1]=1-hk(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-hk(p,s,`x`,`z`,i,e),d[a+1]=hk(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-hk(p,s,`x`,`z`,i,e),d[a+1]=1-hk(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-hk(p,s,`x`,`y`,i,e),d[a+1]=1-hk(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=hk(p,s,`x`,`y`,i,e),d[a+1]=1-hk(p,s,`y`,`x`,i,t)}}},Z=.01,_k=(e,t,n)=>Math.max(t,Math.min(n,e)),vk=(e,t,n)=>e+(t-e)*n,yk=e=>1-(1-_k(e,0,1))**3;function bk(e,t=1.35){let n=_k(e,0,1);return 1+(t+1)*(n-1)**3+t*(n-1)**2}function xk(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#E4C9A8`,t.fillRect(0,0,512,512);let n=[`#E6CCA9`,`#DFC29D`,`#E9D2B3`,`#D9BA93`,`#E3C7A3`];for(let e=0;e<8;e++){let r=e*64,i=e%2*140+e*37%80,a=[i-512,i,i+266.24,i+512];for(let i=0;i<a.length-1;i++){let o=a[i],s=a[i+1];t.fillStyle=n[(e*3+i)%n.length],t.fillRect(o,r+1,s-o-1,62),t.strokeStyle=`rgba(138, 98, 60, 0.07)`,t.lineWidth=1;for(let n=0;n<6;n++){let i=r+8+n*9;t.beginPath(),t.moveTo(o+2,i),t.bezierCurveTo(o+(s-o)*.33,i+((e+n)%2==0?2:-2),o+(s-o)*.66,i+((e+n)%2==0?-1.5:1.5),s-2,i),t.stroke()}t.fillStyle=`rgba(122, 86, 52, 0.16)`,t.fillRect(s-1,r,1.5,64)}t.fillStyle=`rgba(122, 86, 52, 0.18)`,t.fillRect(0,r,512,1.5)}let r=new _8(e);return r.wrapS=S_,r.wrapT=S_,r.colorSpace=fv,r.repeat.set(.45,.45),r.anisotropy=4,r}function Sk(e,t,n,r=6){let i=document.createElement(`canvas`);i.width=256,i.height=256;let a=i.getContext(`2d`);a.fillStyle=t,a.fillRect(0,0,256,256);let o=256/r;for(let t=0;t<r;t++)for(let i=0;i<r;i++)a.fillStyle=(t+i)%2==0?e:n,a.fillRect(i*o+1.5,t*o+1.5,o-3,o-3);let s=new _8(i);return s.wrapS=S_,s.wrapT=S_,s.colorSpace=fv,s.anisotropy=4,s}function Ck(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=256;let r=n.getContext(`2d`);r.fillStyle=e,r.fillRect(0,0,256,256),r.fillStyle=t,r.globalAlpha=.42;for(let e=0;e<4;e++)for(let t=0;t<6;t++)(e+t)%2==1&&r.fillRect(t*42.666666666666664+2,e*64+2,38.666666666666664,60);r.globalAlpha=.25,r.strokeStyle=`#FFFFFF`,r.lineWidth=4,r.strokeRect(8,8,240,240);let i=new _8(n);return i.colorSpace=fv,i}function Q(e,t={},n){let r=new _7({color:e,roughness:t.roughness??.82,metalness:t.metalness??.04,emissive:t.emissive?new K(t.emissive):new K(0),emissiveIntensity:t.emissiveIntensity??0});return n&&n.push({mat:r,baseColor:new K(e)}),r}function $(e,t,n,r,i,a,o,s,c=.015){let l=Math.min(c,t*.28,n*.28,r*.28),u=new J(l>.004?new gk(t,n,r,2,l):new tb(t,n,r),s);return u.position.set(i,a,o),u.castShadow=!0,u.receiveShadow=!0,e.add(u),u}function wk(e){let t=new bb,n=new bb;t.add(n);let r=[],i=[],a=e.widthCm*Z,o=e.heightCm*Z,s=e.depthCm*Z,c=Q(e.color,{roughness:.78},i),l=Q(e.accentColor,{roughness:.86},i),u=Q(e.secondaryColor??e.accentColor,{roughness:.84},i);switch(e.model){case`bed`:{let t=o*.28;$(n,a,t,s,0,t/2+.05,0,c,.025);let r=Q(`#B48A60`,{roughness:.75},i);for(let e of[-1,1])for(let t of[-1,1])$(n,.055,.07,.055,e*(a/2-.06),.035,t*(s/2-.06),r,.01);$(n,a+.02,o*.92,.09,0,o*.46,-s/2+.045,c,.03);let d=.22;$(n,a-.06,d,s-.14,0,t+.05+d/2-.02,.03,l,.04);let f=s*.64;$(n,a-.02,.09,f,0,t+.05+d+.015,s/2-f/2-.03,u,.035),$(n,a-.03,.06,.16,0,t+.05+d+.05,s/2-f+.05,l,.025);let p=e.widthCm>=140?2:1,m=p===2?a*.4:a*.56;for(let e=0;e<p;e++){let r=$(n,m,.14,.34,p===2?e===0?-a*.23:a*.23:0,t+.05+d+.05,-s/2+.3,l,.06);r.rotation.x=.14}break}case`wardrobe`:{$(n,a,o,s-.03,0,o/2,-.015,c,.02),$(n,a+.02,.03,s,0,o-.015,0,c,.008);let t=(a-.04)/2,r=Q(e.color,{roughness:.72},i);$(n,t,o-.1,.026,-t/2-.008,o/2+.02,s/2-.013,r,.01),$(n,t,o-.1,.026,t/2+.008,o/2+.02,s/2-.013,r,.01),$(n,.022,.28,.03,-.045,o*.52,s/2+.01,l,.008),$(n,.022,.28,.03,.045,o*.52,s/2+.01,l,.008);break}case`desk`:{$(n,a,.045,s,0,o-.022,0,c,.012);let t=e.id.includes(`gaming`),l=Q(t?`#2D313B`:`#FAF6F0`,{roughness:.68,metalness:.15},i);$(n,.045,o-.04,s-.08,-a/2+.05,(o-.04)/2,0,l,.008),$(n,.045,o-.04,s-.08,a/2-.05,(o-.04)/2,0,l,.008);let u=Q(t?`#7CC6FE`:`#DDE9F5`,{roughness:.3,emissive:t?`#5EB1FF`:`#CFE6FF`,emissiveIntensity:t?.55:.2},i);r.push({mat:u,maxIntensity:t?1.45:.95});let d=Q(`#2B303A`,{roughness:.45},i);for(let e of t?[-.26,.26]:[0])$(n,.46,.29,.026,e,o+.23,-s/2+.16,d,.008),$(n,.42,.25,.008,e,o+.23,-s/2+.175,u,.002),$(n,.04,.1,.03,e,o+.05,-s/2+.15,d,.005),$(n,.16,.014,.12,e,o+.007,-s/2+.16,d,.004);if($(n,.32,.016,.11,0,o+.008,.08,d,.005),t){let e=Q(`#F29F6D`,{emissive:`#FF8E6E`,emissiveIntensity:.7},i);r.push({mat:e,maxIntensity:1.6}),$(n,a-.1,.02,.015,0,o-.055,-s/2+.01,e,.004)}else{$(n,.09,.09,.09,a/2-.14,o+.045,-s/2+.14,Q(`#D99A73`,{roughness:.85},i),.02);let e=new J(new h7(.065,10,8),Q(`#7AA67A`,{roughness:.8},i));e.position.set(a/2-.14,o+.12,-s/2+.14),e.castShadow=!0,n.add(e)}break}case`chair`:{let t=.44;if($(n,a,.06,s,0,t,0,l,.025),$(n,a-.02,o-t,.065,0,t+(o-t)/2,-s/2+.035,c,.028),e.id.includes(`ergo`)){let e=Q(`#303642`,{metalness:.4,roughness:.45},i),r=new J(new x8(.03,.03,t,10),e);r.position.y=t/2,r.castShadow=!0,n.add(r),$(n,a*.85,.035,.05,0,.02,0,e,.01),$(n,.05,.035,s*.85,0,.02,0,e,.01),$(n,.05,.2,.28,-a/2+.025,.54,0,c,.015),$(n,.05,.2,.28,a/2-.025,.54,0,c,.015)}else for(let e of[-1,1])for(let r of[-1,1])$(n,.035,t,.035,e*(a/2-.045),t/2,r*(s/2-.045),c,.008);break}case`sofa`:{$(n,a,.2,s,0,.16,0,c,.03);let t=Q(`#A9805A`,{roughness:.78},i);for(let e of[-1,1])for(let r of[-1,1])$(n,.05,.07,.05,e*(a/2-.07),.035,r*(s/2-.07),t,.01);$(n,a,o-.2,.18,0,.2+(o-.2)/2,-s/2+.09,c,.05),$(n,.14,.34,s-.06,-a/2+.07,.42,.02,c,.04),$(n,.14,.34,s-.06,a/2-.07,.42,.02,c,.04),$(n,a-.3,.16,s-.22,0,.34,.07,c,.045),$(n,.28,.26,.11,-a/2+.3,.54,-s/2+.28,l,.04).rotation.set(-.18,.32,.12),e.widthCm>=120&&$(n,.26,.24,.1,a/2-.3,.53,-s/2+.28,l,.04).rotation.set(-.15,-.28,-.1);break}case`coffee-table`:$(n,a,.045,s,0,o-.022,0,c,.02),$(n,a-.12,.025,s-.12,0,o*.42,0,l,.01);for(let e of[-1,1])for(let t of[-1,1])$(n,.038,o-.04,.038,e*(a/2-.07),(o-.04)/2,t*(s/2-.07),c,.01);break;case`dining-table`:{let e=new J(new x8(a/2,a/2,.04,24),c);e.position.y=o-.02,e.castShadow=!0,e.receiveShadow=!0,n.add(e);let t=new J(new x8(.055,.08,o-.04,16),l);t.position.y=(o-.04)/2,t.castShadow=!0,n.add(t);let r=new J(new x8(a*.3,a*.32,.03,20),l);r.position.y=.015,r.receiveShadow=!0,n.add(r);break}case`kitchen-counter`:$(n,a,o-.05,s,0,(o-.05)/2,0,c,.015),$(n,a+.02,.05,s+.02,0,o-.025,0,u,.01),$(n,a*.34,.018,s*.62,-a*.24,o+.005,0,l,.006),$(n,.026,.16,.026,-a*.24,o+.08,-s*.28,l,.006),$(n,.024,.024,.11,-a*.24,o+.15,-s*.2,l,.006),$(n,a*.36,.016,s*.62,a*.24,o+.008,0,Q(`#333842`,{roughness:.28,metalness:.2},i),.006);break;case`fridge`:$(n,a,o,s,0,o/2,0,c,.035),$(n,a+.008,.016,.02,0,o*.34,s/2-.005,l,.004),$(n,.022,.26,.03,-a/2+.07,o*.62,s/2+.014,l,.008),$(n,.022,.16,.03,-a/2+.07,o*.2,s/2+.014,l,.008);break;case`vanity`:$(n,a,.82,s,0,.41,0,c,.018),$(n,a*.72,.03,s*.64,0,.83,0,Q(`#E7ECEF`,{roughness:.35}),.008),$(n,a-.04,.62,.08,0,o-.36,-s/2+.04,Q(`#D9EEF5`,{roughness:.18,metalness:.12},i),.012);break;case`toilet`:{$(n,a-.02,o,.2,0,o/2,-s/2+.1,c,.025);let e=new J(new x8(a*.44,a*.34,.38,16),c);e.scale.set(1,1,1.2),e.position.set(0,.19,.08),e.castShadow=!0,n.add(e);let t=new J(new x8(a*.45,a*.45,.04,16),l);t.scale.set(1,1,1.2),t.position.set(0,.4,.08),t.castShadow=!0,n.add(t);break}case`cat-tree`:{$(n,a,.04,s,0,.02,0,c,.015);let e=new J(new x8(.048,.048,o-.08,12),Q(`#C9A87C`,{roughness:.96},i));e.position.set(0,(o-.08)/2,0),e.castShadow=!0,n.add(e),$(n,a*.76,.035,s*.62,-.06,o*.38,.04,l,.015),$(n,a*.72,.035,s*.62,.06,o*.68,-.04,l,.015);let t=new J(new x8(a*.4,a*.38,.09,16),l);t.position.y=o-.05,t.castShadow=!0,n.add(t);let r=new J(new h7(.11,12,10),u);r.scale.set(1.2,.72,.95),r.position.set(0,o+.04,0),r.castShadow=!0,n.add(r);break}case`cat-litter`:{$(n,a,o*.52,s,0,o*.26,0,c,.04);let e=new J(new h7(a*.46,16,12,0,Math.PI*2,0,Math.PI*.55),c);e.position.y=o*.46,e.castShadow=!0,n.add(e);let t=new J(new b8(.11,14),Q(`#3B424D`));t.position.set(0,o*.42,s/2+.005),n.add(t);break}case`plant`:{let e=new J(new x8(a*.34,a*.24,o*.28,14),l);e.position.y=o*.14,e.castShadow=!0,n.add(e);let t=new J(new x8(.022,.032,o*.55,8),Q(`#7C5A3E`,{roughness:.9}));t.position.y=o*.46,t.castShadow=!0,n.add(t);for(let[e,t,r,i]of[[0,o*.78,0,a*.42],[-.11,o*.68,.08,a*.29],[.12,o*.72,-.06,a*.28],[.04,o*.89,.05,a*.25]]){let a=new J(new u7(i,1),c);a.position.set(e,t,r),a.castShadow=!0,n.add(a)}break}case`rug`:{let t=new _7({map:Ck(e.color,e.accentColor),roughness:.96,metalness:0});i.push({mat:t,baseColor:new K(`#FFFFFF`)});let r=new J(new tb(a,.012,s),t);r.position.y=.008,r.receiveShadow=!0,n.add(r);break}case`floor-lamp`:{let t=new J(new x8(.14,.15,.03,16),l);t.position.y=.015,t.castShadow=!0,n.add(t);let a=new J(new x8(.016,.016,o-.28,10),l);a.position.y=(o-.28)/2,a.castShadow=!0,n.add(a);let s=Q(e.color,{roughness:.7,emissive:`#FFD08A`,emissiveIntensity:.22},i);r.push({mat:s,maxIntensity:1.6});let c=new J(new x8(.11,.2,.28,18),s);c.position.y=o-.16,c.castShadow=!0,n.add(c);break}case`nightstand`:{$(n,a,o,s,0,o/2,0,c,.02),$(n,a-.06,o*.36,.02,0,o*.68,s/2+.005,l,.008),$(n,.08,.018,.02,0,o*.68,s/2+.018,c,.005);let e=Q(`#FFF2D6`,{emissive:`#FFCC7A`,emissiveIntensity:.18},i);r.push({mat:e,maxIntensity:1.4});let t=new J(new h7(.085,12,10),e);t.position.set(0,o+.095,0),n.add(t);break}case`grab-bar`:$(n,a,.045,.045,0,o*.85,0,c,.02),$(n,.045,o*.85,.045,-a/2+.04,o*.425,0,c,.02),$(n,.045,o*.85,.045,a/2-.04,o*.425,0,c,.02);break;case`bunk-bed`:{let t=Q(e.color,{roughness:.74},i);for(let e of[-1,1])for(let r of[-1,1])$(n,.06,o,.06,e*(a/2-.03),o/2,r*(s/2-.03),t,.012);for(let e of[.28,o*.62]){$(n,a,.08,s,0,e,0,c,.02),$(n,a-.1,.14,s-.12,0,e+.11,0,l,.04),$(n,a-.12,.07,s*.58,0,e+.2,s*.16,u,.03);let t=$(n,a*.56,.1,.3,0,e+.22,-s/2+.26,l,.05);t.rotation.x=.12}$(n,.03,.26,s-.1,-a/2+.02,o*.62+.24,0,c,.01),$(n,.03,.26,s*.55,a/2-.02,o*.62+.24,-s*.2,c,.01),$(n,a,.4,.04,0,o*.62+.2,-s/2+.02,c,.012);for(let e=0;e<4;e++)$(n,.04,.03,.34,a/2+.01,.34+e*((o*.62-.3)/4),s/2-.22,t,.008);break}case`crib`:$(n,a,.06,s,0,.34,0,c,.015),$(n,a-.08,.09,s-.08,0,.41,0,l,.03);for(let e of[-1,1])for(let t of[-1,1])$(n,.045,o,.045,e*(a/2-.022),o/2,t*(s/2-.022),c,.01);for(let t of[-1,1]){$(n,.03,.03,s-.05,t*(a/2-.02),o-.02,0,c,.008);let r=Math.max(5,Math.round((e.depthCm-10)/11));for(let e=1;e<r;e++)$(n,.016,o-.38,.016,t*(a/2-.02),.36+(o-.38)/2,-s/2+s*e/r,c,.004)}for(let e of[-1,1])$(n,a-.05,o-.36,.024,0,.36+(o-.36)/2,e*(s/2-.02),c,.01);break;case`tatami`:$(n,a,o*.72,s,0,o*.72/2,0,c,.015),$(n,a+.02,.025,s+.02,0,o*.72+.012,0,Q(`#C9A977`,{roughness:.8},i),.006);for(let e of[-a/4,a/4])$(n,a/2-.05,o*.46,.012,e,o*.36,s/2+.004,Q(`#CDB084`,{roughness:.8},i),.006);$(n,a-.1,.1,s-.3,0,o*.72+.075,.1,l,.035),$(n,a-.1,.06,s*.5,0,o*.72+.15,s*.2,u,.03);for(let e of[-a*.23,a*.23]){let t=$(n,a*.38,.1,.3,e,o*.72+.16,-s/2+.3,u,.05);t.rotation.x=.1}break;case`tv-stand`:{$(n,a,.33999999999999997,s,0,.25,0,c,.015);for(let e of[-1,1])for(let t of[-1,1])$(n,.04,.08,.04,e*(a/2-.08),.04,t*(s/2-.06),Q(`#8A6B4A`,{roughness:.7},i),.008);for(let t of[-a/3,0,a/3])$(n,a/3-.04,.26,.012,t,.25,s/2+.004,Q(e.color,{roughness:.7},i),.006);let t=Q(e.accentColor,{roughness:.4},i),l=Q(`#9CC9F5`,{roughness:.3,emissive:`#7FB8F5`,emissiveIntensity:.25},i);r.push({mat:l,maxIntensity:1.3});let u=Math.min(a-.3,1.24),d=o-.42-.1;$(n,.26,.02,.16,0,.43,-.02,t,.005),$(n,.05,.08,.03,0,.47,-.04,t,.005),$(n,u,d,.035,0,.5+d/2,-.04,t,.008),$(n,u-.04,d-.04,.008,0,.5+d/2,-.02,l,.002);break}case`screen`:{let t=Q(e.accentColor,{roughness:.5},i),c=Q(e.color,{roughness:.6,emissive:`#DDE9FF`,emissiveIntensity:.12},i);r.push({mat:c,maxIntensity:1.1});let l=a*.5625,u=Math.min(o,.55+l);$(n,a,.07,.07,0,u+.035,-s/2+.04,t,.015),$(n,a-.06,l,.012,0,u-l/2,-s/2+.03,c,.003),$(n,a-.04,.025,.03,0,u-l-.012,-s/2+.03,t,.006);break}case`bookshelf`:{let t=.022;$(n,t,o,s,-a/2+t/2,o/2,0,c,.006),$(n,t,o,s,a/2-t/2,o/2,0,c,.006),$(n,a,o,.012,0,o/2,-s/2+.006,l,.004);let r=Math.max(2,Math.round(e.heightCm/38)),u=[`#D99A73`,`#8FB0C9`,`#A8BCA1`,`#E2C27A`,`#C9A0B8`,`#F1E9DC`];for(let l=0;l<=r;l++){let d=t/2+(o-t)*l/r;if($(n,a-.01,t,s,0,d,0,c,.006),l===r)continue;let f=(o-t)/r,p=Math.max(3,Math.round(e.widthCm/16));for(let e=0;e<p;e++){if((e*7+l*3)%5==0)continue;let r=(a-.1)/p-.012,o=f*(.5+(e*13+l*5)%7/7*.32);$(n,r,o,s*.62,-a/2+.05+(e+.5)*((a-.1)/p),d+t/2+o/2,.01,Q(u[(e+l*2)%u.length],{roughness:.85},i),.006)}}break}case`cabinet`:{$(n,a,o-.1,s,0,.1+(o-.1)/2,0,c,.018);for(let e of[-1,1])for(let t of[-1,1])$(n,.04,.1,.04,e*(a/2-.06),.05,t*(s/2-.06),l,.008);let t=Math.max(3,Math.round((e.heightCm-10)/20));for(let r=0;r<t;r++){let c=(o-.14)/t,u=.12+c*(r+.5);$(n,a-.05,c-.02,.014,0,u,s/2+.004,Q(e.color,{roughness:.7},i),.006),$(n,.12,.014,.02,0,u,s/2+.018,l,.005)}break}case`dresser`:{$(n,a,.04,s,0,.74,0,c,.012),$(n,a-.04,.14,s-.04,0,.65,0,c,.01);for(let e of[-a/4,a/4])$(n,.1,.012,.02,e,.65,s/2-.008,Q(`#C8A986`,{roughness:.6},i),.004);for(let e of[-1,1])for(let t of[-1,1])$(n,.035,.5800000000000001,.035,e*(a/2-.04),.29000000000000004,t*(s/2-.04),c,.008);let t=new J(new x8(a*.3,a*.3,.02,28),Q(e.accentColor,{roughness:.15,metalness:.2},i));t.rotation.x=Math.PI/2,t.position.set(0,Math.min(o-a*.3,.76+a*.34),-s/2+.03),t.castShadow=!0,n.add(t);break}case`washer`:{$(n,a,o,s,0,o/2,0,c,.03),$(n,a-.06,.1,.012,0,o-.08,s/2+.004,l,.006);let e=new J(new x8(a*.3,a*.3,.03,24),l);e.rotation.x=Math.PI/2,e.position.set(0,o*.44,s/2+.01),n.add(e);let t=new J(new x8(a*.22,a*.22,.035,24),Q(`#3F4A56`,{roughness:.2,metalness:.2},i));t.rotation.x=Math.PI/2,t.position.set(0,o*.44,s/2+.014),n.add(t);break}case`shower`:{$(n,a,.08,s,0,.04,0,Q(`#F4F6F5`,{roughness:.5},i),.015);let t=new v7({color:e.color,transparent:!0,opacity:.28,roughness:.08,depthWrite:!1}),r=new J(new tb(a,o-.08,.012),t);r.position.set(0,.08+(o-.08)/2,s/2-.006),n.add(r);let c=new J(new tb(.012,o-.08,s),t);c.position.set(a/2-.006,.08+(o-.08)/2,0),n.add(c);let l=Q(`#B8C1C6`,{roughness:.3,metalness:.6},i);for(let[e,t]of[[a/2-.01,s/2-.01],[-a/2+.01,s/2-.01],[a/2-.01,-s/2+.01]])$(n,.022,o,.022,e,o/2,t,l,.005);$(n,.02,o*.6,.02,-a/2+.08,o*.6,-s/2+.05,l,.005),$(n,.16,.02,.16,-a/2+.14,o*.9,-s/2+.12,l,.008);break}case`treadmill`:{let t=Q(e.color,{roughness:.6},i);$(n,a,.12,s,0,.1,0,t,.02),$(n,a-.16,.014,s-.3,0,.167,.08,Q(`#23262C`,{roughness:.9},i),.004);for(let e of[-1,1]){let r=$(n,.05,o-.1,.05,e*(a/2-.04),(o-.1)/2+.1,-s/2+.16,t,.012);r.rotation.x=-.12,$(n,.04,.04,.46,e*(a/2-.04),o*.82,-s/2+.36,l,.015)}$(n,a-.06,.2,.06,0,o-.06,-s/2+.1,t,.02),$(n,a*.5,.11,.012,0,o-.05,-s/2+.135,Q(`#7CC6FE`,{emissive:`#5EB1FF`,emissiveIntensity:.4},i),.004);break}case`pet-bed`:$(n,a,o*.45,s,0,o*.225,0,c,.05),$(n,a,o,.1,0,o/2,-s/2+.05,c,.05),$(n,.1,o,s,-a/2+.05,o/2,0,c,.05),$(n,.1,o,s,a/2-.05,o/2,0,c,.05),$(n,a-.2,.06,s-.16,0,o*.5,.03,l,.03);break;case`dining-table-rect`:{$(n,a,.045,s,0,o-.022,0,c,.015);for(let e of[-1,1])for(let t of[-1,1])$(n,.05,o-.045,.05,e*(a/2-.07),(o-.045)/2,t*(s/2-.07),l,.01);let e=new J(new x8(.04,.05,.14,12),Q(`#E8E2D6`,{roughness:.5},i));e.position.set(0,o+.07,0),e.castShadow=!0,n.add(e);let t=new J(new u7(.08,1),Q(`#7AA67A`,{roughness:.8},i));t.position.set(0,o+.2,0),t.castShadow=!0,n.add(t);break}case`piano`:$(n,a,.16,s,0,o-.08,0,c,.015),$(n,a-.08,.014,s*.42,0,o-.165,s*.24,l,.003),$(n,a-.08,.18,.03,0,o+.09,-s/2+.04,c,.008);for(let e of[-1,1])$(n,.045,o-.16,s-.06,e*(a/2-.04),(o-.16)/2,0,c,.01);$(n,a-.1,.03,.03,0,.14,-s/2+.08,c,.008);break;case`shoe-cabinet`:$(n,a,o,s,0,o/2,0,c,.015);for(let t=0;t<3;t++){let r=(o-.08)/3;$(n,a-.04,r-.02,.012,0,.05+r*(t+.5),s/2+.004,Q(e.color,{roughness:.7},i),.006),$(n,.14,.014,.018,0,.05+r*(t+.86),s/2+.014,l,.004)}break;default:$(n,a,o,s,0,o/2,0,c,.02),$(n,a-.06,o-.12,.02,0,o/2,s/2+.005,l,.008)}let d=new g8(new ex(new tb(a+.06,Math.max(o,.08)+.05,s+.06)),new i8({color:3108845,transparent:!0,opacity:.92}));return d.position.y=Math.max(o,.08)/2+.01,d.visible=!1,t.add(d),{group:t,emissiveMaterials:r,baseMaterials:i,selectionBox:d}}function Tk(e){return e===`elderly`?{comfortCm:80,blockedCm:58}:{comfortCm:60,blockedCm:38}}function Ek(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r.x*i.z-i.x*r.z}return t*.5}function eA(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of e)a.x<t&&(t=a.x),a.z<n&&(n=a.z),a.x>r&&(r=a.x),a.z>i&&(i=a.z);return{minX:t,minZ:n,maxX:r,maxZ:i}}function tA(e){let t=Ek(e)>=0;return e.map((n,r)=>{let i=e[(r+1)%e.length],a=i.x-n.x,o=i.z-n.z,s=Math.hypot(a,o)||1,c=a/s,l=o/s;return{index:r,start:n,end:i,lengthCm:s,nx:t?l:-l,nz:t?-c:c,dx:c,dz:l}})}function nA(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=e.x-t.x,o=e.z-t.z,s=a*r+o*i;if(s<=0)return Math.hypot(e.x-t.x,e.z-t.z);let c=r*r+i*i;if(c<=s)return Math.hypot(e.x-n.x,e.z-n.z);let l=s/c;return Math.hypot(e.x-(t.x+l*r),e.z-(t.z+l*i))}function rA(e,t,n=1.5){for(let r=0;r<t.length;r++)if(nA(e,t[r],t[(r+1)%t.length])<=n)return!0;let r=!1;for(let n=0,i=t.length-1;n<t.length;i=n++){let a=t[n].x,o=t[n].z,s=t[i].x,c=t[i].z;o>e.z!=c>e.z&&e.x<(s-a)*(e.z-o)/(c-o+1e-9)+a&&(r=!r)}return r}function iA(e,t){let{w:n,d:r}=function(e,t,n){return n===90||n===270?{w:t,d:e}:{w:e,d:t}}(t.widthCm,t.depthCm,e.rotation);return{minX:e.x-n/2,maxX:e.x+n/2,minZ:e.z-r/2,maxZ:e.z+r/2}}function aA(e,t,n){return n===90?{x:-t,z:e}:n===180?{x:-e,z:-t}:n===270?{x:t,z:-e}:{x:e,z:t}}function oA(e,t){let n=Math.max(e.minX,t.minX),r=Math.min(e.maxX,t.maxX),i=Math.max(e.minZ,t.minZ),a=Math.min(e.maxZ,t.maxZ);return r<=n||a<=i?null:{minX:n,maxX:r,minZ:i,maxZ:a}}function sA(e,t){let n=Math.min(e.maxX,t.maxX)-Math.max(e.minX,t.minX),r=Math.min(e.maxZ,t.maxZ)-Math.max(e.minZ,t.minZ);if(r>0&&(t.minX>=e.maxX||e.minX>=t.maxX)){let n=t.minX>=e.maxX?t.minX-e.maxX:e.minX-t.maxX,i=t.minX>=e.maxX?e.maxX:t.maxX,a=t.minX>=e.maxX?t.minX:e.minX,o=(Math.max(e.minZ,t.minZ)+Math.min(e.maxZ,t.maxZ))/2;return{gapCm:n,overlapLenCm:r,segment:[{x:i,z:o},{x:a,z:o}],anchor:{x:(i+a)/2,z:o}}}if(n>0&&(t.minZ>=e.maxZ||e.minZ>=t.maxZ)){let r=t.minZ>=e.maxZ?t.minZ-e.maxZ:e.minZ-t.maxZ,i=t.minZ>=e.maxZ?e.maxZ:t.maxZ,a=t.minZ>=e.maxZ?t.minZ:e.minZ,o=(Math.max(e.minX,t.minX)+Math.min(e.maxX,t.maxX))/2;return{gapCm:r,overlapLenCm:n,segment:[{x:o,z:i},{x:o,z:a}],anchor:{x:o,z:(i+a)/2}}}return null}var cA=[`desk`,`dining-table`,`dining-table-rect`,`dresser`,`piano`],lA=[`bed`,`bunk-bed`,`tatami`,`crib`];function uA(e,t,n){let r=[e.model,t.model];return r.includes(`chair`)&&r.some(e=>cA.includes(e))?!0:r.includes(`sofa`)&&r.includes(`coffee-table`)?n<60:r.includes(`nightstand`)&&r.some(e=>lA.includes(e))?n<35:e.model===`grab-bar`||t.model===`grab-bar`?n<45:n<20}function dA(e,t,n,r,i=12){let a=Math.abs(n[0].z-n[1].z)<.1;for(let n of r)if(a&&Math.abs(n.dz)<.01){let r=n.start.z;if(Math.min(Math.abs(e.minZ-r),Math.abs(e.maxZ-r))<=i&&Math.min(Math.abs(t.minZ-r),Math.abs(t.maxZ-r))<=i)return!0}else if(!a&&Math.abs(n.dx)<.01){let r=n.start.x;if(Math.min(Math.abs(e.minX-r),Math.abs(e.maxX-r))<=i&&Math.min(Math.abs(t.minX-r),Math.abs(t.maxX-r))<=i)return!0}return!1}function fA(e,t,n,r=`standard`){let i=Tk(r),a=tA(e.polygon),o=[],s=[],c=t.map(e=>{let t=n[e.catalogId];return t&&!t.walkable?{item:e,cat:t,rect:iA(e,t)}:null}).filter(Boolean);for(let t of c){let n=t.rect;[{x:n.minX+3,z:n.minZ+3},{x:n.maxX-3,z:n.minZ+3},{x:n.maxX-3,z:n.maxZ-3},{x:n.minX+3,z:n.maxZ-3},{x:(n.minX+n.maxX)/2,z:(n.minZ+n.maxZ)/2}].every(t=>rA(t,e.polygon,3))||o.push({id:`oob-${t.item.uid}`,kind:`out_of_bounds`,severity:`error`,badge:`${t.cat.name} 穿墙了！`,detail:`${t.cat.name}（${t.cat.widthCm}×${t.cat.depthCm}cm）超出房间墙体边界，请向内移动。`,anchor:{x:t.item.x,z:t.item.z},valueCm:0,uids:[t.item.uid]})}let l=new Set;for(let e=0;e<c.length;e++)for(let t=e+1;t<c.length;t++){let n=c[e],r=c[t],i=oA(n.rect,r.rect);if(i){let e=i.maxX-i.minX,t=i.maxZ-i.minZ;if(e>3&&t>3){l.add(`${n.item.uid}|${r.item.uid}`);let a=Math.round(Math.min(e,t));o.push({id:`ov-${n.item.uid}-${r.item.uid}`,kind:`overlap`,severity:`error`,badge:`家具碰撞重叠 ${a}cm！`,detail:`${n.cat.name} 与 ${r.cat.name} 发生物理重叠（约 ${a}cm），无法同时摆放。`,anchor:{x:(i.minX+i.maxX)/2,z:(i.minZ+i.maxZ)/2},valueCm:a,uids:[n.item.uid,r.item.uid]})}}}for(let t of e.openings){if(t.type!==`door`)continue;let e=a[t.wallIndex];if(!e)continue;let n=e.start.x+e.dx*t.offsetCm,r=e.start.z+e.dz*t.offsetCm,i=n+e.dx*t.widthCm,l=r+e.dz*t.widthCm,u=-e.nx,d=-e.nz,f=t.widthCm,p={x:n,z:r},m={x:i,z:l},h={x:i+u*f,z:l+d*f},g={x:n+u*f,z:r+d*f},_=t.hinge===`end`?m:p,v=t.hinge===`end`?p:m,y={x:_.x+u*f,z:_.z+d*f},b={id:`door-${t.id}`,label:t.label||`房门`,kind:`room-door`,rect:{minX:Math.min(p.x,m.x,h.x,g.x),maxX:Math.max(p.x,m.x,h.x,g.x),minZ:Math.min(p.z,m.z,h.z,g.z),maxZ:Math.max(p.z,m.z,h.z,g.z)},blocked:!1,blockedByCm:0,arc:{cx:_.x,cz:_.z,radius:f,startAngle:Math.atan2(v.z-_.z,v.x-_.x),endAngle:Math.atan2(y.z-_.z,y.x-_.x)}},x=0,S=``,C=``;for(let e of c){let t=oA(b.rect,e.rect);if(t){let n=Math.min(t.maxX-t.minX,t.maxZ-t.minZ);n>3&&n>x&&(x=n,S=e.cat.name,C=e.item.uid)}}x>3&&(b.blocked=!0,b.blockedByCm=Math.round(x),o.push({id:`db-${t.id}`,kind:`door_blocked`,severity:`error`,badge:`${b.label}打不开！被挡 ${b.blockedByCm}cm`,detail:`${b.label}向内开启半径 ${t.widthCm}cm，被「${S}」挡住约 ${b.blockedByCm}cm。`,anchor:{x:(b.rect.minX+b.rect.maxX)/2,z:(b.rect.minZ+b.rect.maxZ)/2},valueCm:b.blockedByCm,uids:C?[C]:[]})),s.push(b)}for(let e of c){if(!e.cat.doorSwing)continue;let{side:t,clearanceCm:n,label:r}=e.cat.doorSwing,i=t===`front`?{x:0,z:1}:t===`left`?{x:-1,z:0}:{x:1,z:0},a=aA(i.x,i.z,e.item.rotation),u=e.rect,d=a.z>.5?{minX:u.minX+6,maxX:u.maxX-6,minZ:u.maxZ,maxZ:u.maxZ+n}:a.z<-.5?{minX:u.minX+6,maxX:u.maxX-6,minZ:u.minZ-n,maxZ:u.minZ}:a.x>.5?{minX:u.maxX,maxX:u.maxX+n,minZ:u.minZ+6,maxZ:u.maxZ-6}:{minX:u.minX-n,maxX:u.minX,minZ:u.minZ+6,maxZ:u.maxZ-6},f={id:`fdoor-${e.item.uid}`,label:r,kind:`furniture-door`,rect:d,blocked:!1,blockedByCm:0},p=0,m=``,h=``;for(let t of c){if(t.item.uid===e.item.uid||l.has(`${e.item.uid}|${t.item.uid}`)||l.has(`${t.item.uid}|${e.item.uid}`))continue;let n=oA(d,t.rect);if(n){let e=Math.min(n.maxX-n.minX,n.maxZ-n.minZ);e>4&&e>p&&(p=e,m=t.cat.name,h=t.item.uid)}}p>4&&(f.blocked=!0,f.blockedByCm=Math.round(p),o.push({id:`fdb-${e.item.uid}`,kind:`door_blocked`,severity:`error`,badge:`${f.label}打不开！被挡 ${f.blockedByCm}cm`,detail:`${e.cat.name}的${f.label}需 ${n}cm 开启净空，被「${m}」挡住 ${f.blockedByCm}cm。`,anchor:{x:(d.minX+d.maxX)/2,z:(d.minZ+d.maxZ)/2},valueCm:f.blockedByCm,uids:[e.item.uid,h].filter(Boolean)})),s.push(f)}let u=null;for(let e=0;e<c.length;e++)for(let t=e+1;t<c.length;t++){let n=c[e],s=c[t],l=sA(n.rect,s.rect);if(!l||l.overlapLenCm<28||uA(n.cat,s.cat,l.gapCm)||dA(n.rect,s.rect,l.segment,a))continue;let d=Math.round(l.gapCm);if(d>=20&&(u===null||d<u)&&(u=d),d>=20&&d<i.comfortCm){if(o.some(e=>e.kind===`door_blocked`&&e.uids.includes(n.item.uid)&&e.uids.includes(s.item.uid)))continue;let e=d<i.blockedCm;o.push({id:`gap-${n.item.uid}-${s.item.uid}`,kind:e?`blocked_passage`:`narrow_passage`,severity:e?`error`:`warning`,badge:e?`缝隙仅 ${d}cm，过不去！`:r===`elderly`?`走道 ${d}cm，轮椅难通过`:`走道 ${d}cm，撞腿！`,detail:`${n.cat.name} 与 ${s.cat.name} 之间净距 ${d}cm（${r===`elderly`?`适老化建议 ≥80cm`:`舒适通行建议 ≥60cm`}）。`,anchor:l.anchor,segment:l.segment,valueCm:d,uids:[n.item.uid,s.item.uid]})}}o.sort((e,t)=>e.severity===t.severity?e.valueCm-t.valueCm:e.severity===`error`?-1:1);let d=0;for(let e of o)e.kind===`overlap`||e.kind===`out_of_bounds`?d+=18:e.kind===`door_blocked`?d+=15:e.kind===`blocked_passage`?d+=14:d+=8;let f=c.reduce((e,t)=>e+t.cat.widthCm*t.cat.depthCm/1e4,0),p=function(e){return Math.abs(Ek(e))/1e4}(e.polygon)||e.areaSqm;return{score:Math.max(20,Math.min(100,100-d)),diagnostics:o,doorZones:s,errorCount:o.filter(e=>e.severity===`error`).length,warningCount:o.filter(e=>e.severity===`warning`).length,occupiedAreaSqm:Number(f.toFixed(1)),occupancyRatio:Math.min(1,f/p),minPassageCm:u}}function pA(e,t,n,r,i){let{comfortCm:a,blockedCm:o}=Tk(i),s=r[e.catalogId];if(!s)return[];let c=iA(e,s),l=tA(t.polygon),u=[];for(let t of n){if(t.uid===e.uid)continue;let n=r[t.catalogId];if(!n||n.walkable)continue;let i=sA(c,iA(t,n));if(!i||i.overlapLenCm<18||i.gapCm>180)continue;let s=Math.round(i.gapCm);u.push({x1:i.segment[0].x,z1:i.segment[0].z,x2:i.segment[1].x,z2:i.segment[1].z,cm:s,status:s<o?`bad`:s<a?`tight`:`ok`})}for(let e of l)if(Math.abs(e.dz)<.01){if(Math.min(c.maxX,Math.max(e.start.x,e.end.x))-Math.max(c.minX,Math.min(e.start.x,e.end.x))<25)continue;let t=e.nz<0?c.minZ-e.start.z:e.start.z-c.maxZ;if(t>2&&t<=160){let n=(Math.max(c.minX,Math.min(e.start.x,e.end.x))+Math.min(c.maxX,Math.max(e.start.x,e.end.x)))/2,r=Math.round(t);u.push({x1:n,z1:e.nz<0?e.start.z:c.maxZ,x2:n,z2:e.nz<0?c.minZ:e.start.z,cm:r,status:r<o?`bad`:r<a?`tight`:`ok`})}}else if(Math.abs(e.dx)<.01){if(Math.min(c.maxZ,Math.max(e.start.z,e.end.z))-Math.max(c.minZ,Math.min(e.start.z,e.end.z))<25)continue;let t=e.nx<0?c.minX-e.start.x:e.start.x-c.maxX;if(t>2&&t<=160){let n=(Math.max(c.minZ,Math.min(e.start.z,e.end.z))+Math.min(c.maxZ,Math.max(e.start.z,e.end.z)))/2,r=Math.round(t);u.push({x1:e.nx<0?e.start.x:c.maxX,z1:n,x2:e.nx<0?c.minX:e.start.x,z2:n,cm:r,status:r<o?`bad`:r<a?`tight`:`ok`})}}return u.sort((e,t)=>e.cm-t.cm).slice(0,4)}function mA(e){let t=new bb,n=eA(e.polygon),r=(n.minX+n.maxX)/2*Z,i=(n.minZ+n.maxZ)/2*Z,a=Math.max(n.maxX-n.minX,n.maxZ-n.minZ)*Z,o=new Cx;e.polygon.forEach((e,t)=>{t===0?o.moveTo(e.x*Z,e.z*Z):o.lineTo(e.x*Z,e.z*Z)}),o.closePath();let s=new s7(o,{depth:.24,bevelEnabled:!1});s.rotateX(Math.PI/2);let c=new J(s,new _7({color:`#DDD1C2`,roughness:.92}));c.position.y=-.002,c.receiveShadow=!0,t.add(c);let l=new d7(a*2.8,a*2.8);l.rotateX(-Math.PI/2);let u=new J(l,new g7({opacity:.12}));u.position.set(r,-.25,i),u.receiveShadow=!0,t.add(u);let d=new p7(o);d.rotateX(Math.PI/2);let f=xk(),p=new J(d,new _7({map:f,roughness:.78,metalness:.02,side:2}));p.position.y=.001,p.receiveShadow=!0,t.add(p);let m={"tile-bath":Sk(`#E3ECE8`,`#C6D2CD`,`#DCE6E2`,6),"tile-kitchen":Sk(`#EFEBE4`,`#D7D0C5`,`#E9E4DC`,4),"tile-balcony":Sk(`#E7DCCE`,`#CEC0AE`,`#E1D4C4`,4),wood:f};for(let n of e.zones){let e=m[n.material].clone();e.needsUpdate=!0,e.repeat.set(Math.max(1,n.widthCm/120),Math.max(1,n.depthCm/120));let r=new d7(n.widthCm*Z,n.depthCm*Z);r.rotateX(-Math.PI/2);let i=new J(r,new _7({map:e,roughness:.74,metalness:.03}));i.position.set((n.x+n.widthCm/2)*Z,.004,(n.z+n.depthCm/2)*Z),i.receiveShadow=!0,t.add(i)}e.underlayUrl&&new p9().load(e.underlayUrl,e=>{e.colorSpace=fv;let a=new d7((n.maxX-n.minX)*Z,(n.maxZ-n.minZ)*Z);a.rotateX(-Math.PI/2);let o=new J(a,new e6({map:e,transparent:!0,opacity:.22,depthWrite:!1}));o.position.set(r,.007,i),t.add(o)});let h=[];for(let e=n.minX;e<=n.maxX;e+=50)h.push(e*Z,.005,n.minZ*Z,e*Z,.005,n.maxZ*Z);for(let e=n.minZ;e<=n.maxZ;e+=50)h.push(n.minX*Z,.005,e*Z,n.maxX*Z,.005,e*Z);let g=new m6;g.setAttribute(`position`,new q(h,3)),t.add(new g8(g,new i8({color:8153170,transparent:!0,opacity:.09})));let _=tA(e.polygon),v=e.wallHeightCm*Z,y=e.wallThicknessCm*Z,b=new _7({color:`#FFFDF9`,roughness:.88}),x=new _7({color:`#EDE2D3`,roughness:.86}),S=new _7({color:`#E2CBB0`,roughness:.72}),C=new v7({color:`#DCEEFF`,transparent:!0,opacity:.24,roughness:.08,depthWrite:!1}),w=new _7({color:`#E9DFD2`,roughness:.82}),T=[];for(let n of _){let a=new bb,o=n.lengthCm*Z;a.position.set(n.start.x*Z+n.nx*y/2,0,n.start.z*Z+n.nz*y/2),a.rotation.y=Math.atan2(-n.dz,n.dx);let s=e.openings.filter(e=>e.wallIndex===n.index).sort((e,t)=>e.offsetCm-t.offsetCm),c=0,l=(e,t,n,r)=>{let i=t-e,o=r-n;if(i<=.005||o<=.005)return;let s=new J(new tb(i,o,y),b);if(s.position.set(e+i/2,n+o/2,0),s.castShadow=!0,s.receiveShadow=!0,a.add(s),Math.abs(r-v)<.01){let t=new J(new tb(i+.004,.025,y+.01),x);t.position.set(e+i/2,v+.012,0),a.add(t)}if(n<.01){let t=new J(new tb(i,.09,.016),w);t.position.set(e+i/2,.045,y/2+.006),t.receiveShadow=!0,a.add(t)}};for(let e of s){let t=e.offsetCm*Z,n=(e.offsetCm+e.widthCm)*Z,r=e.sillHeightCm*Z,i=Math.min(v,(e.sillHeightCm+e.heightCm)*Z);l(c,t,0,v),l(t,n,0,r),l(t,n,i,v);let o=n-t,s=i-r,u=t+o/2,d=r+s/2,f=.045;if(e.type===`window`){let e=new J(new tb(o,f,y+.02),S);e.position.set(u,i-f/2,0),e.castShadow=!0,a.add(e);let c=new J(new tb(o+.04,.06,y+.07),S);c.position.set(u,r+f/2,.02),c.castShadow=!0,c.receiveShadow=!0,a.add(c);for(let e of[t+f/2,n-f/2]){let t=new J(new tb(f,s,y+.02),S);t.position.set(e,d,0),t.castShadow=!0,a.add(t)}let l=o>2?3:2;for(let e=1;e<l;e++){let n=new J(new tb(.032,s,.045),S);n.position.set(t+o*e/l,d,0),n.castShadow=!0,a.add(n)}let p=new J(new tb(o,.028,.04),S);p.position.set(u,r+s*.65,0),p.castShadow=!0,a.add(p);let m=new J(new d7(o-f,s-f),C);m.position.set(u,d,0),a.add(m)}else{for(let e of[t+f/2,n-f/2]){let t=new J(new tb(f,s,y+.02),S);t.position.set(e,s/2,0),a.add(t)}let e=new J(new tb(o,f,y+.02),S);e.position.set(u,i-f/2,0),a.add(e)}c=n}l(c,o,0,v);let u=new J(new tb(y,v+.02,y),x);u.position.set(o,v/2,0),u.castShadow=!0,a.add(u),t.add(a),T.push({group:a,nx:n.nx,nz:n.nz,relX:(n.start.x+n.end.x)/2*Z-r,relZ:(n.start.z+n.end.z)/2*Z-i,lengthM:o,currentScaleY:1})}return{group:t,walls:T,centerX:r,centerZ:i,span:a}}var hA=class{constructor(e,t){this.container=e,this.callbacks=t,this.catalogMap={},this.furnitureGroup=new bb,this.overlayGroup=new bb,this.dragLineGroup=new bb,this.pathGroup=new bb,this.puffGroup=new bb,this.instances=new Map,this.puffs=[],this.roomRoot=null,this.currentRoom=null,this.currentItems=[],this.currentReport=null,this.currentMode=`standard`,this.selectedUid=null,this.eveningFactor=0,this.frustumSize=8.8,this.targetYawDelta=0,this.raycaster=new fS,this.pointer=new U,this.floorPlane=new e8(new G(0,1,0),0),this.draggingUid=null,this.dragOffset=new G,this.pointerDownPos={x:0,y:0},this.didDrag=!1,this.routinePlan=null,this.agentActive=!1,this.agentPaused=!1,this.agentCompleted=!1,this.agentDistCm=0,this.agentCumDist=[],this.agentWalkPhase=0,this.agentAlertHoldUntil=0,this.agentAlertText=null,this.lastTimeMs=performance.now(),this.lastOverlayEmitMs=0,this.disposed=!1;let n=Math.max(1,e.clientWidth),r=Math.max(1,e.clientHeight),i=n/r;this.renderer=new gO({antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(n,r),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.14,e.appendChild(this.renderer.domElement),this.scene=new Cb,this.camera=new T9(-this.frustumSize*i/2,this.frustumSize*i/2,this.frustumSize/2,-this.frustumSize/2,-40,80),this.camera.position.set(11,10.5,11),this.controls=new ek(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.screenSpacePanning=!0,this.controls.minZoom=.55,this.controls.maxZoom=2.4,this.controls.minPolarAngle=.42,this.controls.maxPolarAngle=1.18,this.hemiLight=new h9(`#FFF9F0`,`#EFE1CF`,1.05),this.scene.add(this.hemiLight),this.sunLight=new eS(`#FFF1D9`,2.35),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.5,this.sunLight.shadow.camera.far=36;let a=6.8;Object.assign(this.sunLight.shadow.camera,{left:-6.8,right:a,top:a,bottom:-6.8}),this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.025,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.fillLight=new eS(`#FFF7EE`,.55),this.fillLight.position.set(8,9,10),this.scene.add(this.fillLight),this.interiorLight=new w9(`#FFC978`,0,9,1.4),this.interiorLight.position.set(3,2.2,2.5),this.scene.add(this.interiorLight),this.scene.add(this.furnitureGroup,this.overlayGroup,this.dragLineGroup,this.pathGroup,this.puffGroup),this.agent=pk(),this.scene.add(this.agent.group),this.onDown=this.handlePointerDown.bind(this),this.onMove=this.handlePointerMove.bind(this),this.onUp=this.handlePointerUp.bind(this),this.renderer.domElement.addEventListener(`pointerdown`,this.onDown),window.addEventListener(`pointermove`,this.onMove),window.addEventListener(`pointerup`,this.onUp),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.animate=this.animate.bind(this),this.rafId=requestAnimationFrame(this.animate)}setCatalogMap(e){this.catalogMap=e}setRoom(e,t=!0){this.currentRoom=e,this.roomRoot&&(this.scene.remove(this.roomRoot.group),this.disposeObject(this.roomRoot.group)),this.roomRoot=mA(e),this.scene.add(this.roomRoot.group),this.interiorLight.position.set(this.roomRoot.centerX,2.2,this.roomRoot.centerZ),this.sunLight.target.position.set(this.roomRoot.centerX,0,this.roomRoot.centerZ),this.sunLight.target.updateMatrixWorld(),t&&this.resetCamera()}resetCamera(){if(!this.roomRoot)return;let{centerX:e,centerZ:t,span:n}=this.roomRoot;this.frustumSize=_k(n*1.56,8.2,11.4),this.handleResize(),this.controls.target.set(e+.95,.45,t-.15),this.camera.position.set(e+9.8,9,t+9.8),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.controls.update()}rotateBy90(){this.targetYawDelta+=Math.PI/2}setSun(e){this.eveningFactor=e.eveningFactor;let t=this.roomRoot?.centerX??3,n=this.roomRoot?.centerZ??2.6;this.sunLight.position.set(t+e.dirX*16,e.dirY*16,n+e.dirZ*16),this.sunLight.color.set(e.lightColor),this.sunLight.intensity=e.lightIntensity,this.hemiLight.color.set(e.skyColor),this.hemiLight.groundColor.set(e.groundColor),this.hemiLight.intensity=e.ambientIntensity,this.interiorLight.intensity=e.eveningFactor*3.8;for(let t of this.instances.values())for(let n of t.built.emissiveMaterials)n.mat.emissiveIntensity=vk(.18,n.maxIntensity,e.eveningFactor)}clearFurniture(){for(let e of this.instances.values())this.furnitureGroup.remove(e.built.group),this.disposeObject(e.built.group);this.instances.clear(),this.currentItems=[]}syncFurniture(e,t){this.currentItems=e;let n=performance.now(),r=new Set(e.map(e=>e.uid));for(let[e,t]of this.instances.entries())r.has(e)||(this.furnitureGroup.remove(t.built.group),this.disposeObject(t.built.group),this.instances.delete(e));let i=new Map([...e].sort((e,t)=>e.x+e.z-(t.x+t.z)).map((e,t)=>[e.uid,t]));for(let r of e){let e=this.instances.get(r.uid);if(!e||e.catalogId!==r.catalogId){e&&(this.furnitureGroup.remove(e.built.group),this.disposeObject(e.built.group));let a=this.catalogMap[r.catalogId];if(!a)continue;let o=wk(a);o.group.traverse(e=>{e.userData.uid=r.uid});for(let e of o.emissiveMaterials)e.mat.emissiveIntensity=vk(.18,e.maxIntensity,this.eveningFactor);if(this.furnitureGroup.add(o.group),e={uid:r.uid,catalogId:r.catalogId,built:o},this.instances.set(r.uid,e),t){let t=i.get(r.uid)??0;e.anim={startMs:n,delayMs:t*45,durationMs:460,fromY:2.3+t%3*.25,puffed:!1},o.group.position.set(r.x*Z,e.anim.fromY,r.z*Z),o.group.scale.setScalar(.001)}else o.group.position.set(r.x*Z,0,r.z*Z)}else e.anim||e.built.group.position.set(r.x*Z,0,r.z*Z);e.built.group.rotation.y=-r.rotation*Math.PI/180,e.built.selectionBox.visible=r.uid===this.selectedUid}}setSelected(e){this.selectedUid=e;for(let t of this.instances.values())t.built.selectionBox.visible=t.uid===e}setSpatialReport(e,t){this.currentReport=e,this.currentMode=t,this.rebuildSpatialOverlays(e);let n=new Set;for(let t of e.diagnostics)(t.kind===`overlap`||t.kind===`out_of_bounds`)&&t.uids.forEach(e=>n.add(e));let r=new K(`#FF6B6B`);for(let e of this.instances.values()){let t=n.has(e.uid);for(let n of e.built.baseMaterials)n.mat.color.copy(n.baseColor).lerp(r,t?.32:0)}}rebuildSpatialOverlays(e){for(;this.overlayGroup.children.length;){let e=this.overlayGroup.children[0];this.overlayGroup.remove(e),this.disposeObject(e)}for(let t of e.doorZones){let e=(t.rect.maxX-t.rect.minX)*Z,n=(t.rect.maxZ-t.rect.minZ)*Z,r=(t.rect.minX+t.rect.maxX)/2*Z,i=(t.rect.minZ+t.rect.maxZ)/2*Z;if(t.blocked||t.kind===`room-door`){let a=new J(new d7(e,n),new e6({color:t.blocked?0xef4444:7041664,transparent:!0,opacity:t.blocked?.24:.06,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(r,.011,i),this.overlayGroup.add(a);let o=new g8(new ex(new d7(e,n)),new i8({color:t.blocked?0xdc2626:9141876,transparent:!0,opacity:t.blocked?.85:.35}));o.rotation.x=-Math.PI/2,o.position.set(r,.014,i),this.overlayGroup.add(o)}if(t.arc){let e=[],n=t.arc.startAngle,r=t.arc.endAngle;for(;r-n>Math.PI;)r-=Math.PI*2;for(;r-n<-Math.PI;)r+=Math.PI*2;for(let i=0;i<=20;i++){let a=vk(n,r,i/20);e.push(new G((t.arc.cx+Math.cos(a)*t.arc.radius)*Z,.016,(t.arc.cz+Math.sin(a)*t.arc.radius)*Z))}let i=new f8(new m6().setFromPoints(e),new x7({color:t.blocked?0xdc2626:8154980,dashSize:.07,gapSize:.05,transparent:!0,opacity:t.blocked?.9:.55}));i.computeLineDistances(),this.overlayGroup.add(i)}}for(let t of e.diagnostics){if(!t.segment)continue;let[e,n]=t.segment,r=t.severity===`error`?0xdc2626:0xea580c;this.overlayGroup.add(new f8(new m6().setFromPoints([new G(e.x*Z,.035,e.z*Z),new G(n.x*Z,.035,n.z*Z)]),new i8({color:r})));for(let t of[e,n]){let e=new J(new b8(.055,14),new e6({color:r}));e.rotation.x=-Math.PI/2,e.position.set(t.x*Z,.036,t.z*Z),this.overlayGroup.add(e)}}}startRoutine(e){this.routinePlan=e,this.agentActive=e.waypoints.length>1,this.agentPaused=!1,this.agentCompleted=!1,this.agentDistCm=0,this.agentAlertText=null,this.agentCumDist=[0];for(let t=1;t<e.waypoints.length;t++)this.agentCumDist.push(this.agentCumDist[t-1]+Math.hypot(e.waypoints[t].x-e.waypoints[t-1].x,e.waypoints[t].z-e.waypoints[t-1].z));this.rebuildPathTrail(e),this.agentActive?(this.agent.group.position.set(e.waypoints[0].x*Z,0,e.waypoints[0].z*Z),this.agent.group.visible=!0):this.agent.group.visible=!1}stopRoutine(){for(this.agentActive=!1,this.agentCompleted=!1,this.routinePlan=null,this.agent.group.visible=!1;this.pathGroup.children.length;){let e=this.pathGroup.children[0];this.pathGroup.remove(e),this.disposeObject(e)}}toggleAgentPause(){this.agentActive&&(this.agentCompleted?(this.agentDistCm=0,this.agentCompleted=!1,this.agentPaused=!1):this.agentPaused=!this.agentPaused)}rebuildPathTrail(e){for(;this.pathGroup.children.length;){let e=this.pathGroup.children[0];this.pathGroup.remove(e),this.disposeObject(e)}if(e.waypoints.length<2)return;let t=new f8(new m6().setFromPoints(e.waypoints.map(e=>new G(e.x*Z,.025,e.z*Z))),new x7({color:3900150,dashSize:.09,gapSize:.06,transparent:!0,opacity:.72}));t.computeLineDistances(),this.pathGroup.add(t);for(let t of e.waypoints){if(!t.tight)continue;let e=new J(new b8(.05,10),new e6({color:0xef4444,transparent:!0,opacity:.75}));e.rotation.x=-Math.PI/2,e.position.set(t.x*Z,.028,t.z*Z),this.pathGroup.add(e)}for(let t of e.blockedSteps){let e=new f8(new m6().setFromPoints([new G(t.stopPoint.x*Z,.04,t.stopPoint.z*Z),new G(t.targetPoint.x*Z,.04,t.targetPoint.z*Z)]),new x7({color:0xdc2626,dashSize:.08,gapSize:.06}));e.computeLineDistances(),this.pathGroup.add(e)}}spawnPuff(e,t){let n=new f7(.08,.14,24);n.rotateX(-Math.PI/2);let r=new e6({color:0xffffff,transparent:!0,opacity:.65,depthWrite:!1}),i=new J(n,r);i.position.set(e,.015,t),this.puffGroup.add(i),this.puffs.push({mesh:i,mat:r,startMs:performance.now(),durationMs:360})}updatePointer(e){let t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1}handlePointerDown(e){if(e.button!==0)return;this.updatePointer(e),this.pointerDownPos={x:e.clientX,y:e.clientY},this.didDrag=!1,this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.intersectObjects(this.furnitureGroup.children,!0);if(!t.length)return;let n=(t.find(e=>{let t=this.currentItems.find(t=>t.uid===e.object.userData.uid);return t&&!this.catalogMap[t.catalogId]?.walkable})||t[0]).object.userData.uid,r=this.instances.get(n);if(!r)return;this.draggingUid=n,this.controls.enabled=!1,this.renderer.domElement.style.cursor=`grabbing`;let i=new G;this.raycaster.ray.intersectPlane(this.floorPlane,i),this.dragOffset.copy(r.built.group.position).sub(i),this.callbacks.onSelect(n)}handlePointerMove(e){if(this.updatePointer(e),this.draggingUid){Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>3&&(this.didDrag=!0),this.raycaster.setFromCamera(this.pointer,this.camera);let t=new G;if(this.raycaster.ray.intersectPlane(this.floorPlane,t)){let n=e.shiftKey?1:5;this.callbacks.onMoveFurniture(this.draggingUid,Math.round((t.x+this.dragOffset.x)/Z/n)*n,Math.round((t.z+this.dragOffset.z)/Z/n)*n)}}else this.raycaster.setFromCamera(this.pointer,this.camera),this.renderer.domElement.style.cursor=this.raycaster.intersectObjects(this.furnitureGroup.children,!0).length?`grab`:`default`}handlePointerUp(e){if(this.draggingUid)for(this.draggingUid=null,this.controls.enabled=!0,this.renderer.domElement.style.cursor=`grab`;this.dragLineGroup.children.length;){let e=this.dragLineGroup.children[0];this.dragLineGroup.remove(e),this.disposeObject(e)}else if(e.button===0&&!this.didDrag&&Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)<4){let t=this.renderer.domElement.getBoundingClientRect();e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom&&(this.updatePointer(e),this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.intersectObjects(this.furnitureGroup.children,!0).length||this.callbacks.onSelect(null))}}handleResize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight),n=e/t;this.camera.left=-this.frustumSize*n/2,this.camera.right=this.frustumSize*n/2,this.camera.top=this.frustumSize/2,this.camera.bottom=-this.frustumSize/2,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}project(e,t,n){let r=new G(e,t,n).project(this.camera);return{x:(r.x*.5+.5)*this.container.clientWidth,y:(-r.y*.5+.5)*this.container.clientHeight,visible:r.z>=-1&&r.z<=1}}animate(e){if(this.disposed)return;this.rafId=requestAnimationFrame(this.animate);let t=Math.min(.05,(e-this.lastTimeMs)/1e3);if(this.lastTimeMs=e,Math.abs(this.targetYawDelta)>.002){let e=this.targetYawDelta*Math.min(1,t*10);this.targetYawDelta-=e;let n=this.camera.position.clone().sub(this.controls.target).applyAxisAngle(new G(0,1,0),e);this.camera.position.copy(this.controls.target).add(n)}if(this.controls.update(),this.roomRoot){let e=this.camera.position.x-this.controls.target.x,n=this.camera.position.z-this.controls.target.z,r=Math.hypot(e,n)||1,i=e/r,a=n/r;for(let e of this.roomRoot.walls){let n=e.nx*i+e.nz*a,r=e.lengthM<2.2&&e.relX*i+e.relZ*a>.12;e.currentScaleY=vk(e.currentScaleY,n>.12||r?.065:1,Math.min(1,t*12)),e.group.scale.y=e.currentScaleY}}for(let t of this.instances.values()){if(!t.anim)continue;let n=e-t.anim.startMs-t.anim.delayMs;if(n<0)continue;let r=_k(n/t.anim.durationMs,0,1);t.built.group.position.y=Math.max(0,vk(t.anim.fromY,0,bk(r,.9)));let i=yk(Math.min(1,r*2.4)),a=i,o=i,s=i;if(r>.72){let e=Math.sin((r-.72)/.28*Math.PI)*.11;o=1-e,a=1+e*.55,s=1+e*.55,t.anim.puffed||(t.anim.puffed=!0,this.spawnPuff(t.built.group.position.x,t.built.group.position.z))}t.built.group.scale.set(a,o,s),r>=1&&(t.built.group.position.y=0,t.built.group.scale.set(1,1,1),t.anim=void 0)}for(let t=this.puffs.length-1;t>=0;t--){let n=this.puffs[t],r=_k((e-n.startMs)/n.durationMs,0,1);n.mesh.scale.setScalar(1+yk(r)*3.4),n.mat.opacity=(1-r)*.55,r>=1&&(this.puffGroup.remove(n.mesh),n.mesh.geometry.dispose(),n.mat.dispose(),this.puffs.splice(t,1))}let n=null;if(this.agentActive&&this.routinePlan&&this.routinePlan.waypoints.length>1){let r=this.routinePlan,i=this.agentCumDist[this.agentCumDist.length-1];!this.agentPaused&&!this.agentCompleted&&(this.agentDistCm+=105*t,this.agentDistCm>=i&&(this.agentDistCm=i,this.agentCompleted=!0));let a=0;for(;a<this.agentCumDist.length-2&&this.agentCumDist[a+1]<this.agentDistCm;)a++;let o=this.agentCumDist[a],s=this.agentCumDist[a+1],c=s>o?(this.agentDistCm-o)/(s-o):0,l=r.waypoints[a],u=r.waypoints[a+1],d=vk(l.x,u.x,c),f=vk(l.z,u.z,c);if(this.agent.group.position.set(d*Z,0,f*Z),Math.hypot(u.x-l.x,u.z-l.z)>.1){let e=Math.atan2(u.x-l.x,u.z-l.z)-this.agent.body.rotation.y;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;this.agent.body.rotation.y+=e*Math.min(1,t*12)}let p=l.tight||u.tight,m=this.agentCompleted&&r.blockedSteps.length>0;p&&(this.agentAlertText=`走道约 ${Math.min(l.passageWidthCm,u.passageWidthCm)}cm，撞腿！`,this.agentAlertHoldUntil=e+1100);let h=e<this.agentAlertHoldUntil?this.agentAlertText:null;if(!this.agentPaused&&!this.agentCompleted){this.agentWalkPhase+=t*(p?13:9.5);let e=Math.sin(this.agentWalkPhase)*.42;this.agent.leftLeg.rotation.x=e,this.agent.rightLeg.rotation.x=-e,this.agent.leftArm.rotation.x=-e*.8,this.agent.rightArm.rotation.x=e*.8,this.agent.body.position.y=Math.abs(Math.sin(this.agentWalkPhase))*.04,this.agent.body.rotation.z=p?Math.sin(this.agentWalkPhase*1.4)*.14:0}else this.agent.leftLeg.rotation.x=this.agent.rightLeg.rotation.x=this.agent.leftArm.rotation.x=this.agent.rightArm.rotation.x=0,this.agent.body.position.y=0,this.agent.body.rotation.z=m?Math.sin(e*.015)*.12:0;this.agent.ringMat.color.setHex(m||p||h?0xef4444:this.agentCompleted?1096065:3900150);let g=1+Math.sin(e*.008)*(p||m?.18:.06);this.agent.ring.scale.set(g,g,1);let _=r.steps[u.stepIndex]||r.steps[r.steps.length-1],v=this.project(d*Z,1.68,f*Z);n={active:!0,completed:this.agentCompleted,paused:this.agentPaused,stepLabel:this.agentCompleted?r.blockedSteps.length?`卡在「${r.blockedSteps[0].label}」`:`日常动线全通！`:_.label,stepEmoji:this.agentCompleted?r.blockedSteps.length?`🚫`:`✨`:_.emoji,status:m?`blocked`:p||h?`tight`:this.agentCompleted?`done`:`walking`,alertText:m?`无法通过，被挡住了！`:h,screenX:v.x,screenY:v.y,visible:v.visible}}if(this.renderer.render(this.scene,this.camera),e-this.lastOverlayEmitMs>=(this.draggingUid||this.agentActive?16:33)){this.lastOverlayEmitMs=e;let t=(this.currentReport?.diagnostics||[]).slice(0,5).map(e=>{let t=this.project(e.anchor.x*Z,.95,e.anchor.z*Z);return{id:e.id,screenX:t.x,screenY:t.y,visible:t.visible}}),r=null;if(this.selectedUid){let e=this.currentItems.find(e=>e.uid===this.selectedUid),t=e&&this.catalogMap[e.catalogId];e&&t&&(r=this.project(e.x*Z,Math.max(t.heightCm,55)*Z+.35,e.z*Z))}let i=[];for(;this.dragLineGroup.children.length;){let e=this.dragLineGroup.children[0];this.dragLineGroup.remove(e),this.disposeObject(e)}if(this.draggingUid&&this.currentRoom){let e=this.currentItems.find(e=>e.uid===this.draggingUid);if(e)for(let t of pA(e,this.currentRoom,this.currentItems,this.catalogMap,this.currentMode)){let e=t.status===`bad`?0xdc2626:t.status===`tight`?0xea580c:366185;this.dragLineGroup.add(new f8(new m6().setFromPoints([new G(t.x1*Z,.05,t.z1*Z),new G(t.x2*Z,.05,t.z2*Z)]),new i8({color:e})));let n=this.project((t.x1+t.x2)/2*Z,.16,(t.z1+t.z2)/2*Z);i.push({...t,midScreenX:n.x,midScreenY:n.y})}}this.callbacks.onOverlayFrame({diagnostics:t,selectedAnchor:r,dragMeasures:i,agentHud:n})}}disposeObject(e){e.traverse(e=>{e.geometry&&e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material&&e.material.dispose()})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.resizeObserver.disconnect(),this.renderer.domElement.removeEventListener(`pointerdown`,this.onDown),window.removeEventListener(`pointermove`,this.onMove),window.removeEventListener(`pointerup`,this.onUp),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}},gA=12,_A=15;function vA(e,t){return Math.hypot(Math.max(t.minX-e.x,0,e.x-t.maxX),Math.max(t.minZ-e.z,0,e.z-t.maxZ))}function yA(e,t,n,r=`standard`){let i=eA(e.polygon),a=Math.ceil((i.maxX-i.minX)/gA),o=Math.ceil((i.maxZ-i.minZ)/gA),s=new Float32Array(a*o),c=new Uint8Array(a*o),l=tA(e.polygon),u=t.map(e=>{let t=n[e.catalogId];return t&&!t.walkable&&t.model!==`grab-bar`?iA(e,t):null}).filter(Boolean);for(let t=0;t<o;t++)for(let n=0;n<a;n++){let r=t*a+n,o={x:i.minX+(n+.5)*gA,z:i.minZ+(t+.5)*gA};if(!rA(o,e.polygon,.5))continue;c[r]=1;let d=1/0;for(let e of l)d=Math.min(d,nA(o,e.start,e.end));for(let e of u)if((d=Math.min(d,vA(o,e)))<=0)break;s[r]=d}let d=(e,t)=>({x:i.minX+(e+.5)*gA,z:i.minZ+(t+.5)*gA}),f=(e,t=12)=>{let n=Math.round((e.x-i.minX)/gA-.5),r=Math.round((e.z-i.minZ)/gA-.5),l=null,u=1/0;for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i,d=r+e;if(t<0||t>=a||d<0||d>=o)continue;let f=d*a+t;if(!c[f]||s[f]<_A)continue;let p=Math.hypot(i,e);p<u&&(u=p,l={c:t,r:d})}return l},p=e=>{let t=(e.minX+e.maxX)/2,n=(e.minZ+e.maxZ)/2,r=[];for(let i of[{x:t,z:e.maxZ+28},{x:t,z:e.minZ-28},{x:e.minX-28,z:n},{x:e.maxX+28,z:n}]){let e=f(i,4);e&&r.push({...e,clr:s[e.r*a+e.c]})}if(r.sort((e,t)=>t.clr-e.clr),r.length)return r.map(e=>d(e.c,e.r));let i=f({x:t,z:n},14);return i?[d(i.c,i.r)]:[]},m=Tk(r).comfortCm/2,h=(e,t)=>{let n=a*o,r=new Float32Array(n).fill(1/0),i=new Float32Array(n).fill(1/0),l=new Int32Array(n).fill(-1),u=new Uint8Array(n),d=new Uint8Array(n),f=e.r*a+e.c,p=t.r*a+t.c;r[f]=0,i[f]=Math.hypot(t.c-e.c,t.r-e.r);let h=[f];d[f]=1;let g=f,_=i[f],v=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[-1,1,1.414],[1,-1,1.414],[-1,-1,1.414]],y=e=>{let t=[],n=e;for(;n!==-1;)t.push({c:n%a,r:Math.floor(n/a)}),n=l[n];return t.reverse()};for(;h.length;){let e=0;for(let t=1;t<h.length;t++)i[h[t]]<i[h[e]]&&(e=t);let n=h[e];if(h[e]=h[h.length-1],h.pop(),d[n]=0,n===p)return{cells:y(n),reached:!0};u[n]=1;let f=n%a,b=Math.floor(n/a);for(let[e,p,y]of v){let v=f+e,x=b+p;if(v<0||v>=a||x<0||x>=o)continue;let S=x*a+v;if(u[S]||!c[S]||s[S]<_A)continue;let C=s[S]<m?(m-s[S])/m*2.2:0,w=r[n]+y+C;if(w<r[S]){l[S]=n,r[S]=w;let e=Math.hypot(t.c-v,t.r-x);i[S]=w+e,e<_&&(_=e,g=S),d[S]||(h.push(S),d[S]=1)}}}return{cells:y(g),reached:!1}},g=e=>t.find(t=>n[t.catalogId]?.role===e),_=[],v=new Map,y=(e,t,r,i,a)=>{if(!i)return;let o=p(iA(i,n[i.catalogId]));o.length&&(_.push({id:e,label:t,emoji:r,target:o[0],role:a}),v.set(e,o))};y(`wake`,`起床`,`🛏️`,g(`bed`),`bed`),y(`brush`,`刷牙洗漱`,`🪥`,g(`vanity`)||g(`toilet`),`vanity`),y(`cook`,`做早饭`,`🍳`,g(`kitchen`)||g(`fridge`),`kitchen`);let b=e.openings.find(e=>e.type===`door`);if(b&&l[b.wallIndex]){let e=l[b.wallIndex],t=e.start.x+e.dx*(b.offsetCm+b.widthCm/2)-e.nx*46,n=e.start.z+e.dz*(b.offsetCm+b.widthCm/2)-e.nz*46,r=f({x:t,z:n},10);_.push({id:`parcel`,label:`开门拿快递`,emoji:`📦`,target:r?d(r.c,r.r):{x:t,z:n},role:`door`})}y(`relax`,`办公/摸鱼`,`💻`,g(`desk`)||g(`sofa`),`desk`);let x=[],S=[];if(!_.length)return{steps:_,waypoints:x,blockedSteps:S};let C=v.get(_[0].id)||[];if(_.length>1&&C.length>1){let e=f((_.find(e=>e.role===`door`)||_[1]).target,8);for(let t of C){let n=f(t,8);if(n&&e&&h(n,e).reached){_[0].target=t;break}}}let w=_[0].target;for(let e=1;e<_.length;e++){let t=f(w,8),n=f(_[e].target,8);if(!t||!n){S.push({stepIndex:e,label:_[e].label,emoji:_[e].emoji,stopPoint:w,targetPoint:_[e].target});continue}let r=h(t,n);if(!r.reached)for(let i of(v.get(_[e].id)||[]).slice(1)){let a=f(i,8);if(!a)continue;let o=h(t,a);if(o.reached){r=o,n=a,_[e].target=i;break}}if(r.cells.forEach((t,n)=>{let i=d(t.c,t.r),o=s[t.r*a+t.c],c=n<2||n>r.cells.length-3;x.push({x:i.x,z:i.z,clearanceCm:Math.round(o),passageWidthCm:Math.round(o*2),tight:!c&&o<m-1,stepIndex:e})}),r.reached)w=_[e].target;else{let n=r.cells[r.cells.length-1]||t,i=d(n.c,n.r);S.push({stepIndex:e,label:_[e].label,emoji:_[e].emoji,stopPoint:i,targetPoint:_[e].target}),w=i}}return{steps:_,waypoints:x,blockedSteps:S}}function bA(e,t,n){return Math.max(t,Math.min(n,e))}function xA(e,t,n){return e+(t-e)*n}function SA(e){let t=parseInt(e.replace(`#`,``),16);return[t>>16&255,t>>8&255,t&255]}function CA(e,t,n){let[r,i,a]=SA(e),[o,s,c]=SA(t);return function(e,t,n){let r=e=>bA(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}(xA(r,o,n),xA(i,s,n),xA(a,c,n))}var wA=[{t:420,light:`#FFD0A1`,sky:`#FFE8D4`,ground:`#E4CEB9`,bgTop:`#F8ECE2`,bgBottom:`#EAD7C6`,intensity:1.7,ambient:.9},{t:570,light:`#FFF1D9`,sky:`#FFF9F0`,ground:`#EFE1CF`,bgTop:`#F9F3EC`,bgBottom:`#EDE3D5`,intensity:2.35,ambient:1.05},{t:750,light:`#FFFDF8`,sky:`#F7FAFF`,ground:`#EFE4D6`,bgTop:`#F7F4EF`,bgBottom:`#EAE4DA`,intensity:2.55,ambient:1.12},{t:960,light:`#FFE0B5`,sky:`#FDEEDB`,ground:`#E2CBB2`,bgTop:`#F5EAE0`,bgBottom:`#E5D3C0`,intensity:2.15,ambient:.94},{t:1065,light:`#FFA86B`,sky:`#F4C9AD`,ground:`#C6AC9C`,bgTop:`#EAD8CD`,bgBottom:`#D4BFAF`,intensity:1.4,ambient:.72},{t:1125,light:`#8EA7D6`,sky:`#93A6CC`,ground:`#857D8A`,bgTop:`#D2D6E4`,bgBottom:`#B8BCCC`,intensity:.68,ambient:.55}];function TA(e){if(e<=wA[0].t)return wA[0];for(let t=0;t<wA.length-1;t++){let n=wA[t],r=wA[t+1];if(e<=r.t){let t=(e-n.t)/(r.t-n.t);return{light:CA(n.light,r.light,t),sky:CA(n.sky,r.sky,t),ground:CA(n.ground,r.ground,t),bgTop:CA(n.bgTop,r.bgTop,t),bgBottom:CA(n.bgBottom,r.bgBottom,t),intensity:xA(n.intensity,r.intensity,t),ambient:xA(n.ambient,r.ambient,t)}}}return wA[wA.length-1]}function EA(e,t){let n=bA(e,420,1125),r=TA(n),i=bA((n-360)/780,.04,.96),a=12+Math.sin(i*Math.PI)*44,o=a*Math.PI/180,s=xA(-72,72,i);t===`east`&&(s+=52),t===`west`&&(s-=52);let c=s*Math.PI/180,l=Math.cos(o),u=n<510?`清晨柔光`:n<660?`上午斜阳`:n<840?`正午明亮`:n<1005?`午后暖阳`:n<1090?`日落金光`:`蓝调开灯`;return{timeMinutes:n,timeLabel:function(e){let t=Math.round(bA(e,0,1439));return`${Math.floor(t/60).toString().padStart(2,`0`)}:${(t%60).toString().padStart(2,`0`)}`}(n),phaseLabel:u,elevationDeg:Math.round(a),dirX:Math.sin(c)*l,dirY:Math.sin(o),dirZ:-Math.cos(c)*l,lightColor:r.light,lightIntensity:r.intensity,skyColor:r.sky,groundColor:r.ground,ambientIntensity:r.ambient,eveningFactor:bA((n-1035)/75,0,1),bgTop:r.bgTop,bgBottom:r.bgBottom}}var ej=1,tj=()=>`f-${++ej}`,nj=!1,rj={components:{TopBar:fm,PresetDock:_m,RightInspector:ah,CatalogDrawer:mh,ViewportOverlays:yh,UploadModal:ag,UnlockModal:t_,AiRenovateBar:y_},data(){return{templates:[],catalog:[],catalogMap:{},categories:{},presetsByTemplate:{},dashboardUrl:`/view/dashboard?proj_key=studio#/schema?key=projects`,llmEnabled:!1,vlEnabled:!1,paywallEnabled:nj,demoMode:pp(),renovateGenerating:!1,renovateSteps:[],renovateResult:null,renovateError:``,room:{id:`studio-28-l`,shortName:`28㎡ L型出租屋`,areaSqm:28.2,polygon:[],zones:[],openings:[]},baseTemplate:null,items:[],presetId:`original`,mode:`standard`,selectedUid:null,timeMinutes:600,orientation:`south`,sunPlaying:!1,agentRunning:!1,catalogOpen:!1,inspectorOpen:!0,uploadOpen:!1,unlockOpen:!1,showBadges:!0,diagnosticLabels:[],selectedAnchor:null,dragMeasures:[],agentHud:null,engine:null,sunTimer:0,lastSunTs:0}},computed:{presets(){return this.presetsByTemplate[this.baseTemplate?.id||this.room.id]||[]},sun(){return EA(this.timeMinutes,this.orientation)},report(){return this.room?.polygon?.length?fA(this.room,this.items,this.catalogMap,this.mode):{score:100,diagnostics:[],doorZones:[],errorCount:0,warningCount:0,occupiedAreaSqm:0,occupancyRatio:0,minPassageCm:null}},budget(){return this.items.reduce((e,t)=>e+(t.priceOverride===void 0?this.catalogMap[t.catalogId]?.priceCny||0:t.priceOverride),0)},selectedItem(){return this.items.find(e=>e.uid===this.selectedUid)||null},selectedCat(){return this.selectedItem?this.catalogMap[this.selectedItem.catalogId]:null},demoExampleList(){return this.demoMode?function(e){return fp()?fp().examples(e):null}(this.room.id):null}},watch:{items:{deep:!0,handler(e){this.engine?.syncFurniture(e,!1)}},selectedUid(e){this.engine?.setSelected(e)},report:{deep:!0,handler(e){this.engine?.setSpatialReport(e,this.mode)}},sun:{deep:!0,handler(e){this.engine?.setSun(e)}},sunPlaying(e){if(cancelAnimationFrame(this.sunTimer),!e)return;this.lastSunTs=performance.now();let t=e=>{let n=(e-this.lastSunTs)/1e3;this.lastSunTs=e;let r=this.timeMinutes+n*85;this.timeMinutes=r>=1125?420:r,this.sunTimer=requestAnimationFrame(t)};this.sunTimer=requestAnimationFrame(t)}},async mounted(){window.addEventListener(`keydown`,this.onKey),await this.loadBootstrap(),this.engine=new hA(this.$refs.canvasHost,{onSelect:e=>{this.selectedUid=e},onMoveFurniture:(e,t,n)=>this.moveItem(e,t,n),onOverlayFrame:e=>{this.diagnosticLabels=e.diagnostics,this.selectedAnchor=e.selectedAnchor,this.dragMeasures=e.dragMeasures,this.agentHud=e.agentHud}}),this.engine.setCatalogMap(this.catalogMap),this.engine.setRoom(this.room,!0),this.engine.setSun(this.sun),this.engine.syncFurniture(this.items,!0),this.engine.setSpatialReport(this.report,this.mode);for(let e of mp())if(e.templateId&&this.room.id!==e.templateId&&this.selectTemplate(e.templateId),await this.runAiRenovate({prompt:e.prompt,scope:`auto`}),this.renovateError)break},beforeUnmount(){window.removeEventListener(`keydown`,this.onKey),cancelAnimationFrame(this.sunTimer),this.engine?.dispose()},methods:{async loadBootstrap(){try{let e=await hp();this.llmEnabled=!!e?.llmEnabled,this.vlEnabled=!!e?.vlEnabled}catch{}let e=await gp();e&&(this.templates=e.templates,this.catalog=e.catalog,this.categories=e.categories,this.presetsByTemplate=e.presetsByTemplate,this.dashboardUrl=e.dashboardUrl,this.catalogMap=Object.fromEntries(e.catalog.map(e=>[e.id,e])),this.baseTemplate=e.templates[0],this.room={...e.templates[0]},this.applyPreset(`original`,!1))},instantiate(e,t=1){return((this.presetsByTemplate[this.baseTemplate.id]||[]).find(t=>t.id===e)?.items||[]).map(e=>({...e,uid:tj(),x:Math.round(e.x*t),z:Math.round(e.z*t)}))},refreshEngine(e){this.engine?.setCatalogMap(this.catalogMap),this.engine?.setRoom(this.room,!0),this.engine?.syncFurniture(this.items,e),this.engine?.setSpatialReport(this.report,this.mode),this.engine?.setSun(this.sun)},selectTemplate(e){let t=this.templates.find(t=>t.id===e)||this.templates[0];this.baseTemplate=t,this.room={...t},this.mode=`standard`,this.applyPreset(`original`)},applyPreset(e,t=!0){let n=(this.presetsByTemplate[this.baseTemplate?.id]||[]).find(t=>t.id===e),r=this.baseTemplate?Math.sqrt(this.room.areaSqm/this.baseTemplate.areaSqm):1;this.presetId=e,this.mode=n?.accessibilityMode||`standard`,this.items=this.instantiate(e,r),this.selectedUid=null,this.stopAgent(),this.$nextTick(()=>{this.engine?.syncFurniture(this.items,t),this.engine?.setSpatialReport(this.report,this.mode)})},setMode(e){this.mode=e,this.agentRunning&&this.startAgent()},moveItem(e,t,n){this.items=this.items.map(r=>r.uid===e?{...r,x:t,z:n}:r),this.presetId=null},rotateSelected(){this.selectedUid&&(this.items=this.items.map(e=>e.uid===this.selectedUid?{...e,rotation:(e.rotation+90)%360}:e),this.presetId=null,this.agentRunning&&this.startAgent())},duplicateSelected(){let e=this.selectedItem;if(!e)return;let t={...e,uid:tj(),x:e.x+40,z:e.z+40,priceOverride:void 0};this.items=[...this.items,t],this.selectedUid=t.uid,this.presetId=null},deleteSelected(){this.selectedUid&&(this.items=this.items.filter(e=>e.uid!==this.selectedUid),this.selectedUid=null,this.presetId=null,this.agentRunning&&this.startAgent())},addFurniture(e){let t=this.room.polygon.map(e=>e.x),n=this.room.polygon.map(e=>e.z),r=Math.round((Math.min(...t)+Math.max(...t))/2/10)*10,i=Math.round((Math.min(...n)+Math.max(...n))/2/10)*10,a={uid:tj(),catalogId:e,x:r,z:i,rotation:0};this.items=[...this.items,a],this.selectedUid=a.uid,this.presetId=null},toggleAgent(){this.agentRunning?this.stopAgent():this.startAgent()},startAgent(){let e=yA(this.room,this.items,this.catalogMap,this.mode);this.agentRunning=!0,this.selectedUid=null,this.engine?.startRoutine(e)},stopAgent(){this.agentRunning=!1,this.agentHud=null,this.engine?.stopRoutine()},async runAiRenovate({prompt:e,scope:t}){if(!this.renovateGenerating){this.renovateGenerating=!0,this.renovateSteps=[],this.renovateResult=null,this.renovateError=``,this.stopAgent();try{let n=!1;if(await vp({prompt:e,scope:t,room:this.room,items:this.items},(e,t)=>{if(e===`agent_step`&&t.role)this.renovateSteps=[...this.renovateSteps.filter(e=>e.role!==t.role),t];else if(e===`error`)throw Error(t.message||`AI 生成失败`);else e===`renovate_ready`&&t.plan&&(n=!0,this.applyAiLayout(t))}),!n)throw Error(`生成中断：服务端没有返回布局结果`)}catch(e){this.renovateError=e?.message||`AI 生成失败，请稍后重试`}finally{this.renovateGenerating=!1}}},applyAiLayout(e){let t=e.plan;e.room?.polygon?.length&&(this.baseTemplate=e.room,this.room={...e.room}),this.presetId=t.presetId,this.mode=t.accessibilityMode||`standard`,this.selectedUid=null,this.engine?.clearFurniture(),this.items=(e.items||[]).map(e=>({...e,uid:e.uid||tj()})),this.renovateResult=t,this.$nextTick(()=>this.refreshEngine(!0))},applyImport({templateId:e,areaSqm:t,name:n,underlayUrl:r}){let i=this.templates.find(t=>t.id===e)||this.templates[0],a=Math.max(12,Math.min(60,Number(t)||i.areaSqm)),o=Math.sqrt(a/i.areaSqm);this.baseTemplate=i,this.room={...i,name:n||`${a}㎡ 导入户型`,shortName:`${Math.round(a)}㎡ 导入户型`,areaSqm:Number(a.toFixed(1)),polygon:i.polygon.map(e=>({x:Math.round(e.x*o),z:Math.round(e.z*o)})),zones:i.zones.map(e=>({...e,x:Math.round(e.x*o),z:Math.round(e.z*o),widthCm:Math.round(e.widthCm*o),depthCm:Math.round(e.depthCm*o)})),openings:i.openings.map(e=>({...e,offsetCm:Math.round(e.offsetCm*o),widthCm:Math.round(e.widthCm*o)})),underlayUrl:r},this.mode=`standard`,this.items=this.instantiate(`original`,o),this.presetId=`original`,this.uploadOpen=!1,this.stopAgent(),this.$nextTick(()=>this.refreshEngine(!0))},onKey(e){let t=e.target?.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(e.key===`r`||e.key===`R`?this.rotateSelected():e.key===`Delete`||e.key===`Backspace`?(e.preventDefault(),this.deleteSelected()):e.key===`Escape`&&(this.selectedUid=null,this.uploadOpen=!1,this.unlockOpen=!1))}}},ij={ref:`canvasHost`,class:`fr-canvas`},aj=yp(rj,[[`render`,function(e,t,n,r,i,a){let o=vo(`ViewportOverlays`),s=vo(`TopBar`),c=vo(`CatalogDrawer`),l=vo(`RightInspector`),u=vo(`PresetDock`),d=vo(`AiRenovateBar`),f=vo(`UploadModal`),p=vo(`UnlockModal`);return z(),B(`div`,{class:`fr-root`,style:N({background:`radial-gradient(circle at 46% 38%, ${a.sun.bgTop} 0%, ${a.sun.bgBottom} 100%)`})},[V(`div`,ij,null,512),t[17]||=V(`div`,{class:`fr-hint`},[Cl(`左键拖拽家具（按住 Shift 1cm 微调）· 右键/空白拖拽旋转 · 滚轮缩放 · `),V(`kbd`,null,`R`),Cl(` 旋转`)],-1),xl(o,{"diagnostic-labels":i.diagnosticLabels,diagnostics:a.report.diagnostics,"selected-anchor":i.selectedAnchor,"drag-measures":i.dragMeasures,"agent-hud":i.agentHud,"selected-item":a.selectedItem,"selected-cat":a.selectedCat,"show-badges":i.showBadges,onSelect:t[0]||=e=>i.selectedUid=e,onRotate:a.rotateSelected,onDuplicate:a.duplicateSelected,onDelete:a.deleteSelected,onTogglePause:t[1]||=e=>i.engine?.toggleAgentPause()},null,8,[`diagnostic-labels`,`diagnostics`,`selected-anchor`,`drag-measures`,`agent-hud`,`selected-item`,`selected-cat`,`show-badges`,`onRotate`,`onDuplicate`,`onDelete`]),xl(s,{templates:i.templates,"room-id":i.room.id,room:i.room,"time-minutes":i.timeMinutes,orientation:i.orientation,"sun-playing":i.sunPlaying,sun:a.sun,"dashboard-url":i.dashboardUrl,onSelectTemplate:a.selectTemplate,onOpenUpload:t[2]||=e=>i.uploadOpen=!0,onToggleSun:t[3]||=e=>i.sunPlaying=!i.sunPlaying,onSetTime:t[4]||=e=>i.timeMinutes=e,onSetOrientation:t[5]||=e=>i.orientation=e,onRotate:t[6]||=e=>i.engine?.rotateBy90(),onResetView:t[7]||=e=>i.engine?.resetCamera()},null,8,[`templates`,`room-id`,`room`,`time-minutes`,`orientation`,`sun-playing`,`sun`,`dashboard-url`,`onSelectTemplate`]),xl(c,{open:i.catalogOpen,catalog:i.catalog,categories:i.categories,onClose:t[8]||=e=>i.catalogOpen=!1,onAdd:a.addFurniture},null,8,[`open`,`catalog`,`categories`,`onAdd`]),xl(l,{open:i.inspectorOpen,room:i.room,report:a.report,items:i.items,"catalog-map":i.catalogMap,mode:i.mode,"show-badges":i.showBadges,budget:a.budget,onToggle:t[9]||=e=>i.inspectorOpen=!i.inspectorOpen,onToggleBadges:t[10]||=e=>i.showBadges=!i.showBadges,onSetMode:a.setMode,onSelect:t[11]||=e=>i.selectedUid=e,"show-unlock":i.paywallEnabled,onUnlock:t[12]||=e=>i.unlockOpen=!0},null,8,[`open`,`room`,`report`,`items`,`catalog-map`,`mode`,`show-badges`,`budget`,`onSetMode`,`show-unlock`]),xl(u,{presets:a.presets,"active-preset-id":i.presetId,"agent-running":i.agentRunning,"catalog-open":i.catalogOpen,onApplyPreset:a.applyPreset,onToggleAgent:a.toggleAgent,onToggleCatalog:t[13]||=e=>i.catalogOpen=!i.catalogOpen},null,8,[`presets`,`active-preset-id`,`agent-running`,`catalog-open`,`onApplyPreset`,`onToggleAgent`]),xl(d,{"llm-enabled":i.llmEnabled,generating:i.renovateGenerating,steps:i.renovateSteps,result:i.renovateResult,error:i.renovateError,demo:i.demoMode,examples:a.demoExampleList,onSubmit:a.runAiRenovate,onDismiss:t[14]||=e=>{i.renovateResult=null,i.renovateError=``}},null,8,[`llm-enabled`,`generating`,`steps`,`result`,`error`,`demo`,`examples`,`onSubmit`]),xl(f,{open:i.uploadOpen,templates:i.templates,"vl-enabled":i.vlEnabled,onClose:t[15]||=e=>i.uploadOpen=!1,onConfirm:a.applyImport},null,8,[`open`,`templates`,`vl-enabled`,`onConfirm`]),i.paywallEnabled?(z(),gl(p,{key:0,open:i.unlockOpen,room:i.room,items:i.items,"catalog-map":i.catalogMap,report:a.report,budget:a.budget,onClose:t[16]||=e=>i.unlockOpen=!1},null,8,[`open`,`room`,`items`,`catalog-map`,`report`,`budget`])):wl(`v-if`,!0)],4)}]]);window.__FITROOM_DEMO__=function(e,t){let n=e=>[...t.filter(t=>t.fromRoomId&&t.fromRoomId===e),...t.filter(e=>!e.fromRoomId)];return{config:{llmEnabled:!0,vlEnabled:!1},bootstrap:e,examples:e=>n(e).map(e=>e.prompt),autoPlay(){let e=new URLSearchParams(window.location.search).get(`example`);if(e===`none`)return[];let n=t.find(t=>t.id===e)||t.find(e=>e.id===cp);if(!n)return[];let r=[{prompt:n.prompt}];if(n.fromRoomId){let e=t.find(e=>!e.fromRoomId&&e.room?.id===n.fromRoomId);e?r.unshift({prompt:e.prompt}):r[0].templateId=n.fromRoomId}return r},async renovate(e,t){let r=n(e?.room?.id),i=null,a=0;for(let t of r){let n=sp(e?.prompt,t.prompt);n>a&&(i=t,a=n)}if(!i||a<.5)throw Error(`在线演示没有接入大模型，只能回放下方的示例。想自由输入需求，请把项目拉到本地、配置模型 API Key 后运行。`);for(let e of i.events)await ap(e.event===`renovate_ready`?500:650),t(e.event,JSON.parse(JSON.stringify(e.data)))}}}(lp,up),rp(aj).mount(`#root`);