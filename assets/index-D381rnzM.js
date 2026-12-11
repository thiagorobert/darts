var Dg=Object.defineProperty;var Cg=(l,o,s)=>o in l?Dg(l,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):l[o]=s;var At=(l,o,s)=>Cg(l,typeof o!="symbol"?o+"":o,s);import{r as w,d as u,R as ma,l as tu,m as au,f as nu}from"./styled-components-BpJn-4eN.js";import{r as Og,a as Ng}from"./react-vendor-9sitkZcQ.js";import{T as i0,D as Gc,a as r0,V as io,p as Qt,b as zc,g as Qa,S as ro,B as Ug,c as $g,l as Ti,r as _g,d as Bg,e as Lg,I as lu,f as Ec,h as Hg,i as yi,j as wh,k as Yg,m as qg,n as Gg,A as Xg,s as Qg,o as Vg,q as Zg,L as Kg,t as Jg}from"./utils-Dl5UPKn6.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const g of h.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&c(g)}).observe(document,{childList:!0,subtree:!0});function s(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function c(f){if(f.ep)return;f.ep=!0;const h=s(f);fetch(f.href,h)}})();var jc={exports:{}},vi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sh;function Pg(){if(Sh)return vi;Sh=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function s(c,f,h){var g=null;if(h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),"key"in f){h={};for(var y in f)y!=="key"&&(h[y]=f[y])}else h=f;return f=h.ref,{$$typeof:l,type:c,key:g,ref:f!==void 0?f:null,props:h}}return vi.Fragment=o,vi.jsx=s,vi.jsxs=s,vi}var zh;function Wg(){return zh||(zh=1,jc.exports=Pg()),jc.exports}var d=Wg(),kc={exports:{}},wi={},Tc={exports:{}},Ac={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Eh;function Fg(){return Eh||(Eh=1,(function(l){function o(O,q){var Q=O.length;O.push(q);e:for(;0<Q;){var ne=Q-1>>>1,he=O[ne];if(0<f(he,q))O[ne]=q,O[Q]=he,Q=ne;else break e}}function s(O){return O.length===0?null:O[0]}function c(O){if(O.length===0)return null;var q=O[0],Q=O.pop();if(Q!==q){O[0]=Q;e:for(var ne=0,he=O.length,Oe=he>>>1;ne<Oe;){var ze=2*(ne+1)-1,fe=O[ze],Ne=ze+1,rt=O[Ne];if(0>f(fe,Q))Ne<he&&0>f(rt,fe)?(O[ne]=rt,O[Ne]=Q,ne=Ne):(O[ne]=fe,O[ze]=Q,ne=ze);else if(Ne<he&&0>f(rt,Q))O[ne]=rt,O[Ne]=Q,ne=Ne;else break e}}return q}function f(O,q){var Q=O.sortIndex-q.sortIndex;return Q!==0?Q:O.id-q.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;l.unstable_now=function(){return h.now()}}else{var g=Date,y=g.now();l.unstable_now=function(){return g.now()-y}}var v=[],m=[],b=1,z=null,E=3,T=!1,C=!1,H=!1,$=!1,L=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,Y=typeof setImmediate<"u"?setImmediate:null;function G(O){for(var q=s(m);q!==null;){if(q.callback===null)c(m);else if(q.startTime<=O)c(m),q.sortIndex=q.expirationTime,o(v,q);else break;q=s(m)}}function V(O){if(H=!1,G(O),!C)if(s(v)!==null)C=!0,K||(K=!0,I());else{var q=s(m);q!==null&&Ye(V,q.startTime-O)}}var K=!1,ce=-1,de=5,ee=-1;function F(){return $?!0:!(l.unstable_now()-ee<de)}function oe(){if($=!1,K){var O=l.unstable_now();ee=O;var q=!0;try{e:{C=!1,H&&(H=!1,N(ce),ce=-1),T=!0;var Q=E;try{t:{for(G(O),z=s(v);z!==null&&!(z.expirationTime>O&&F());){var ne=z.callback;if(typeof ne=="function"){z.callback=null,E=z.priorityLevel;var he=ne(z.expirationTime<=O);if(O=l.unstable_now(),typeof he=="function"){z.callback=he,G(O),q=!0;break t}z===s(v)&&c(v),G(O)}else c(v);z=s(v)}if(z!==null)q=!0;else{var Oe=s(m);Oe!==null&&Ye(V,Oe.startTime-O),q=!1}}break e}finally{z=null,E=Q,T=!1}q=void 0}}finally{q?I():K=!1}}}var I;if(typeof Y=="function")I=function(){Y(oe)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,He=se.port2;se.port1.onmessage=oe,I=function(){He.postMessage(null)}}else I=function(){L(oe,0)};function Ye(O,q){ce=L(function(){O(l.unstable_now())},q)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(O){O.callback=null},l.unstable_forceFrameRate=function(O){0>O||125<O||(de=0<O?Math.floor(1e3/O):5)},l.unstable_getCurrentPriorityLevel=function(){return E},l.unstable_next=function(O){switch(E){case 1:case 2:case 3:var q=3;break;default:q=E}var Q=E;E=q;try{return O()}finally{E=Q}},l.unstable_requestPaint=function(){$=!0},l.unstable_runWithPriority=function(O,q){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var Q=E;E=O;try{return q()}finally{E=Q}},l.unstable_scheduleCallback=function(O,q,Q){var ne=l.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ne+Q:ne):Q=ne,O){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=Q+he,O={id:b++,callback:q,priorityLevel:O,startTime:Q,expirationTime:he,sortIndex:-1},Q>ne?(O.sortIndex=Q,o(m,O),s(v)===null&&O===s(m)&&(H?(N(ce),ce=-1):H=!0,Ye(V,Q-ne))):(O.sortIndex=he,o(v,O),C||T||(C=!0,K||(K=!0,I()))),O},l.unstable_shouldYield=F,l.unstable_wrapCallback=function(O){var q=E;return function(){var Q=E;E=q;try{return O.apply(this,arguments)}finally{E=Q}}}})(Ac)),Ac}var jh;function Ig(){return jh||(jh=1,Tc.exports=Fg()),Tc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kh;function eb(){if(kh)return wi;kh=1;var l=Ig(),o=Og(),s=Ng();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(h(e)!==e)throw Error(c(188))}function v(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var r=i.alternate;if(r===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===a)return y(i),e;if(r===n)return y(i),t;r=r.sibling}throw Error(c(188))}if(a.return!==n.return)a=i,n=r;else{for(var p=!1,x=i.child;x;){if(x===a){p=!0,a=i,n=r;break}if(x===n){p=!0,n=i,a=r;break}x=x.sibling}if(!p){for(x=r.child;x;){if(x===a){p=!0,a=r,n=i;break}if(x===n){p=!0,n=r,a=i;break}x=x.sibling}if(!p)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var b=Object.assign,z=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),L=Symbol.for("react.provider"),N=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),ee=Symbol.for("react.activity"),F=Symbol.for("react.memo_cache_sentinel"),oe=Symbol.iterator;function I(e){return e===null||typeof e!="object"?null:(e=oe&&e[oe]||e["@@iterator"],typeof e=="function"?e:null)}var se=Symbol.for("react.client.reference");function He(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case C:return"Fragment";case $:return"Profiler";case H:return"StrictMode";case V:return"Suspense";case K:return"SuspenseList";case ee:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case T:return"Portal";case Y:return(e.displayName||"Context")+".Provider";case N:return(e._context.displayName||"Context")+".Consumer";case G:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ce:return t=e.displayName||null,t!==null?t:He(e.type)||"Memo";case de:t=e._payload,e=e._init;try{return He(e(t))}catch{}}return null}var Ye=Array.isArray,O=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},ne=[],he=-1;function Oe(e){return{current:e}}function ze(e){0>he||(e.current=ne[he],ne[he]=null,he--)}function fe(e,t){he++,ne[he]=e.current,e.current=t}var Ne=Oe(null),rt=Oe(null),$t=Oe(null),Ka=Oe(null);function ba(e,t){switch(fe($t,t),fe(rt,e),fe(Ne,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Jp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Jp(t),e=Pp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ze(Ne),fe(Ne,e)}function _t(){ze(Ne),ze(rt),ze($t)}function Ja(e){e.memoizedState!==null&&fe(Ka,e);var t=Ne.current,a=Pp(t,e.type);t!==a&&(fe(rt,e),fe(Ne,a))}function ya(e){rt.current===e&&(ze(Ne),ze(rt)),Ka.current===e&&(ze(Ka),hi._currentValue=Q)}var va=Object.prototype.hasOwnProperty,wn=l.unstable_scheduleCallback,bt=l.unstable_cancelCallback,Di=l.unstable_shouldYield,Sn=l.unstable_requestPaint,ot=l.unstable_now,zn=l.unstable_getCurrentPriorityLevel,Ci=l.unstable_ImmediatePriority,wl=l.unstable_UserBlockingPriority,En=l.unstable_NormalPriority,qe=l.unstable_LowPriority,Pa=l.unstable_IdlePriority,px=l.log,hx=l.unstable_setDisableYieldValue,Sl=null,st=null;function wa(e){if(typeof px=="function"&&hx(e),st&&typeof st.setStrictMode=="function")try{st.setStrictMode(Sl,e)}catch{}}var ct=Math.clz32?Math.clz32:gx,xx=Math.log,mx=Math.LN2;function gx(e){return e>>>=0,e===0?32:31-(xx(e)/mx|0)|0}var Oi=256,Ni=4194304;function Wa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ui(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,r=e.suspendedLanes,p=e.pingedLanes;e=e.warmLanes;var x=n&134217727;return x!==0?(n=x&~r,n!==0?i=Wa(n):(p&=x,p!==0?i=Wa(p):a||(a=x&~e,a!==0&&(i=Wa(a))))):(x=n&~r,x!==0?i=Wa(x):p!==0?i=Wa(p):a||(a=n&~e,a!==0&&(i=Wa(a)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:i}function zl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bx(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Du(){var e=Oi;return Oi<<=1,(Oi&4194048)===0&&(Oi=256),e}function Cu(){var e=Ni;return Ni<<=1,(Ni&62914560)===0&&(Ni=4194304),e}function fo(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function El(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yx(e,t,a,n,i,r){var p=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var x=e.entanglements,S=e.expirationTimes,M=e.hiddenUpdates;for(a=p&~a;0<a;){var U=31-ct(a),B=1<<U;x[U]=0,S[U]=-1;var R=M[U];if(R!==null)for(M[U]=null,U=0;U<R.length;U++){var D=R[U];D!==null&&(D.lane&=-536870913)}a&=~B}n!==0&&Ou(e,n,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(p&~t))}function Ou(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-ct(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&4194090}function Nu(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-ct(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function po(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ho(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Uu(){var e=q.p;return e!==0?e:(e=window.event,e===void 0?32:xh(e.type))}function vx(e,t){var a=q.p;try{return q.p=e,t()}finally{q.p=a}}var Sa=Math.random().toString(36).slice(2),Pe="__reactFiber$"+Sa,et="__reactProps$"+Sa,jn="__reactContainer$"+Sa,xo="__reactEvents$"+Sa,wx="__reactListeners$"+Sa,Sx="__reactHandles$"+Sa,$u="__reactResources$"+Sa,jl="__reactMarker$"+Sa;function mo(e){delete e[Pe],delete e[et],delete e[xo],delete e[wx],delete e[Sx]}function kn(e){var t=e[Pe];if(t)return t;for(var a=e.parentNode;a;){if(t=a[jn]||a[Pe]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=eh(e);e!==null;){if(a=e[Pe])return a;e=eh(e)}return t}e=a,a=e.parentNode}return null}function Tn(e){if(e=e[Pe]||e[jn]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function kl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function An(e){var t=e[$u];return t||(t=e[$u]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ge(e){e[jl]=!0}var _u=new Set,Bu={};function Fa(e,t){Mn(e,t),Mn(e+"Capture",t)}function Mn(e,t){for(Bu[e]=t,e=0;e<t.length;e++)_u.add(t[e])}var zx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Lu={},Hu={};function Ex(e){return va.call(Hu,e)?!0:va.call(Lu,e)?!1:zx.test(e)?Hu[e]=!0:(Lu[e]=!0,!1)}function $i(e,t,a){if(Ex(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function _i(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Pt(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}var go,Yu;function Rn(e){if(go===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);go=t&&t[1]||"",Yu=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+go+e+Yu}var bo=!1;function yo(e,t){if(!e||bo)return"";bo=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var B=function(){throw Error()};if(Object.defineProperty(B.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(B,[])}catch(D){var R=D}Reflect.construct(e,[],B)}else{try{B.call()}catch(D){R=D}e.call(B.prototype)}}else{try{throw Error()}catch(D){R=D}(B=e())&&typeof B.catch=="function"&&B.catch(function(){})}}catch(D){if(D&&R&&typeof D.stack=="string")return[D.stack,R.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),p=r[0],x=r[1];if(p&&x){var S=p.split(`
`),M=x.split(`
`);for(i=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;i<M.length&&!M[i].includes("DetermineComponentFrameRoot");)i++;if(n===S.length||i===M.length)for(n=S.length-1,i=M.length-1;1<=n&&0<=i&&S[n]!==M[i];)i--;for(;1<=n&&0<=i;n--,i--)if(S[n]!==M[i]){if(n!==1||i!==1)do if(n--,i--,0>i||S[n]!==M[i]){var U=`
`+S[n].replace(" at new "," at ");return e.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",e.displayName)),U}while(1<=n&&0<=i);break}}}finally{bo=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Rn(a):""}function jx(e){switch(e.tag){case 26:case 27:case 5:return Rn(e.type);case 16:return Rn("Lazy");case 13:return Rn("Suspense");case 19:return Rn("SuspenseList");case 0:case 15:return yo(e.type,!1);case 11:return yo(e.type.render,!1);case 1:return yo(e.type,!0);case 31:return Rn("Activity");default:return""}}function qu(e){try{var t="";do t+=jx(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function yt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Gu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function kx(e){var t=Gu(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(p){n=""+p,r.call(this,p)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(p){n=""+p},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Bi(e){e._valueTracker||(e._valueTracker=kx(e))}function Xu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Gu(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Li(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Tx=/[\n"\\]/g;function vt(e){return e.replace(Tx,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function vo(e,t,a,n,i,r,p,x){e.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?e.type=p:e.removeAttribute("type"),t!=null?p==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+yt(t)):e.value!==""+yt(t)&&(e.value=""+yt(t)):p!=="submit"&&p!=="reset"||e.removeAttribute("value"),t!=null?wo(e,p,yt(t)):a!=null?wo(e,p,yt(a)):n!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.name=""+yt(x):e.removeAttribute("name")}function Qu(e,t,a,n,i,r,p,x){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null))return;a=a!=null?""+yt(a):"",t=t!=null?""+yt(t):a,x||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=x?e.checked:!!n,e.defaultChecked=!!n,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(e.name=p)}function wo(e,t,a){t==="number"&&Li(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Dn(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+yt(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Vu(e,t,a){if(t!=null&&(t=""+yt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+yt(a):""}function Zu(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(Ye(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=yt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n)}function Cn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Ax=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ku(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||Ax.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Ju(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&Ku(e,i,n)}else for(var r in t)t.hasOwnProperty(r)&&Ku(e,r,t[r])}function So(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Rx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hi(e){return Rx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var zo=null;function Eo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var On=null,Nn=null;function Pu(e){var t=Tn(e);if(t&&(e=t.stateNode)){var a=e[et]||null;e:switch(e=t.stateNode,t.type){case"input":if(vo(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[et]||null;if(!i)throw Error(c(90));vo(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Xu(n)}break e;case"textarea":Vu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Dn(e,!!a.multiple,t,!1)}}}var jo=!1;function Wu(e,t,a){if(jo)return e(t,a);jo=!0;try{var n=e(t);return n}finally{if(jo=!1,(On!==null||Nn!==null)&&(jr(),On&&(t=On,e=Nn,Nn=On=null,Pu(t),e)))for(t=0;t<e.length;t++)Pu(e[t])}}function Tl(e,t){var a=e.stateNode;if(a===null)return null;var n=a[et]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var Wt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ko=!1;if(Wt)try{var Al={};Object.defineProperty(Al,"passive",{get:function(){ko=!0}}),window.addEventListener("test",Al,Al),window.removeEventListener("test",Al,Al)}catch{ko=!1}var za=null,To=null,Yi=null;function Fu(){if(Yi)return Yi;var e,t=To,a=t.length,n,i="value"in za?za.value:za.textContent,r=i.length;for(e=0;e<a&&t[e]===i[e];e++);var p=a-e;for(n=1;n<=p&&t[a-n]===i[r-n];n++);return Yi=i.slice(e,1<n?1-n:void 0)}function qi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gi(){return!0}function Iu(){return!1}function tt(e){function t(a,n,i,r,p){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=r,this.target=p,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(a=e[x],this[x]=a?a(r):r[x]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Gi:Iu,this.isPropagationStopped=Iu,this}return b(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Gi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Gi)},persist:function(){},isPersistent:Gi}),t}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xi=tt(Ia),Ml=b({},Ia,{view:0,detail:0}),Dx=tt(Ml),Ao,Mo,Rl,Qi=b({},Ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Do,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Rl&&(Rl&&e.type==="mousemove"?(Ao=e.screenX-Rl.screenX,Mo=e.screenY-Rl.screenY):Mo=Ao=0,Rl=e),Ao)},movementY:function(e){return"movementY"in e?e.movementY:Mo}}),ed=tt(Qi),Cx=b({},Qi,{dataTransfer:0}),Ox=tt(Cx),Nx=b({},Ml,{relatedTarget:0}),Ro=tt(Nx),Ux=b({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),$x=tt(Ux),_x=b({},Ia,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bx=tt(_x),Lx=b({},Ia,{data:0}),td=tt(Lx),Hx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qx[e])?!!t[e]:!1}function Do(){return Gx}var Xx=b({},Ml,{key:function(e){if(e.key){var t=Hx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Yx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Do,charCode:function(e){return e.type==="keypress"?qi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qx=tt(Xx),Vx=b({},Qi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ad=tt(Vx),Zx=b({},Ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Do}),Kx=tt(Zx),Jx=b({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),Px=tt(Jx),Wx=b({},Qi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Fx=tt(Wx),Ix=b({},Ia,{newState:0,oldState:0}),em=tt(Ix),tm=[9,13,27,32],Co=Wt&&"CompositionEvent"in window,Dl=null;Wt&&"documentMode"in document&&(Dl=document.documentMode);var am=Wt&&"TextEvent"in window&&!Dl,nd=Wt&&(!Co||Dl&&8<Dl&&11>=Dl),ld=" ",id=!1;function rd(e,t){switch(e){case"keyup":return tm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function od(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Un=!1;function nm(e,t){switch(e){case"compositionend":return od(t);case"keypress":return t.which!==32?null:(id=!0,ld);case"textInput":return e=t.data,e===ld&&id?null:e;default:return null}}function lm(e,t){if(Un)return e==="compositionend"||!Co&&rd(e,t)?(e=Fu(),Yi=To=za=null,Un=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return nd&&t.locale!=="ko"?null:t.data;default:return null}}var im={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!im[e.type]:t==="textarea"}function cd(e,t,a,n){On?Nn?Nn.push(n):Nn=[n]:On=n,t=Dr(t,"onChange"),0<t.length&&(a=new Xi("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Cl=null,Ol=null;function rm(e){Xp(e,0)}function Vi(e){var t=kl(e);if(Xu(t))return e}function ud(e,t){if(e==="change")return t}var dd=!1;if(Wt){var Oo;if(Wt){var No="oninput"in document;if(!No){var fd=document.createElement("div");fd.setAttribute("oninput","return;"),No=typeof fd.oninput=="function"}Oo=No}else Oo=!1;dd=Oo&&(!document.documentMode||9<document.documentMode)}function pd(){Cl&&(Cl.detachEvent("onpropertychange",hd),Ol=Cl=null)}function hd(e){if(e.propertyName==="value"&&Vi(Ol)){var t=[];cd(t,Ol,e,Eo(e)),Wu(rm,t)}}function om(e,t,a){e==="focusin"?(pd(),Cl=t,Ol=a,Cl.attachEvent("onpropertychange",hd)):e==="focusout"&&pd()}function sm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Vi(Ol)}function cm(e,t){if(e==="click")return Vi(t)}function um(e,t){if(e==="input"||e==="change")return Vi(t)}function dm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ut=typeof Object.is=="function"?Object.is:dm;function Nl(e,t){if(ut(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!va.call(t,i)||!ut(e[i],t[i]))return!1}return!0}function xd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function md(e,t){var a=xd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=xd(a)}}function gd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?gd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function bd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Li(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Li(e.document)}return t}function Uo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var fm=Wt&&"documentMode"in document&&11>=document.documentMode,$n=null,$o=null,Ul=null,_o=!1;function yd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_o||$n==null||$n!==Li(n)||(n=$n,"selectionStart"in n&&Uo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Ul&&Nl(Ul,n)||(Ul=n,n=Dr($o,"onSelect"),0<n.length&&(t=new Xi("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=$n)))}function en(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var _n={animationend:en("Animation","AnimationEnd"),animationiteration:en("Animation","AnimationIteration"),animationstart:en("Animation","AnimationStart"),transitionrun:en("Transition","TransitionRun"),transitionstart:en("Transition","TransitionStart"),transitioncancel:en("Transition","TransitionCancel"),transitionend:en("Transition","TransitionEnd")},Bo={},vd={};Wt&&(vd=document.createElement("div").style,"AnimationEvent"in window||(delete _n.animationend.animation,delete _n.animationiteration.animation,delete _n.animationstart.animation),"TransitionEvent"in window||delete _n.transitionend.transition);function tn(e){if(Bo[e])return Bo[e];if(!_n[e])return e;var t=_n[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in vd)return Bo[e]=t[a];return e}var wd=tn("animationend"),Sd=tn("animationiteration"),zd=tn("animationstart"),pm=tn("transitionrun"),hm=tn("transitionstart"),xm=tn("transitioncancel"),Ed=tn("transitionend"),jd=new Map,Lo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Lo.push("scrollEnd");function Dt(e,t){jd.set(e,t),Fa(t,[e])}var kd=new WeakMap;function wt(e,t){if(typeof e=="object"&&e!==null){var a=kd.get(e);return a!==void 0?a:(t={value:e,source:t,stack:qu(t)},kd.set(e,t),t)}return{value:e,source:t,stack:qu(t)}}var St=[],Bn=0,Ho=0;function Zi(){for(var e=Bn,t=Ho=Bn=0;t<e;){var a=St[t];St[t++]=null;var n=St[t];St[t++]=null;var i=St[t];St[t++]=null;var r=St[t];if(St[t++]=null,n!==null&&i!==null){var p=n.pending;p===null?i.next=i:(i.next=p.next,p.next=i),n.pending=i}r!==0&&Td(a,i,r)}}function Ki(e,t,a,n){St[Bn++]=e,St[Bn++]=t,St[Bn++]=a,St[Bn++]=n,Ho|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Yo(e,t,a,n){return Ki(e,t,a,n),Ji(e)}function Ln(e,t){return Ki(e,null,null,t),Ji(e)}function Td(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-ct(a),e=r.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),r):null}function Ji(e){if(50<ri)throw ri=0,Zs=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hn={};function mm(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dt(e,t,a,n){return new mm(e,t,a,n)}function qo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ft(e,t){var a=e.alternate;return a===null?(a=dt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ad(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Pi(e,t,a,n,i,r){var p=0;if(n=e,typeof e=="function")qo(e)&&(p=1);else if(typeof e=="string")p=bg(e,a,Ne.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ee:return e=dt(31,a,t,i),e.elementType=ee,e.lanes=r,e;case C:return an(a.children,i,r,t);case H:p=8,i|=24;break;case $:return e=dt(12,a,t,i|2),e.elementType=$,e.lanes=r,e;case V:return e=dt(13,a,t,i),e.elementType=V,e.lanes=r,e;case K:return e=dt(19,a,t,i),e.elementType=K,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case L:case Y:p=10;break e;case N:p=9;break e;case G:p=11;break e;case ce:p=14;break e;case de:p=16,n=null;break e}p=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=dt(p,a,t,i),t.elementType=e,t.type=n,t.lanes=r,t}function an(e,t,a,n){return e=dt(7,e,n,t),e.lanes=a,e}function Go(e,t,a){return e=dt(6,e,null,t),e.lanes=a,e}function Xo(e,t,a){return t=dt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yn=[],qn=0,Wi=null,Fi=0,zt=[],Et=0,nn=null,It=1,ea="";function ln(e,t){Yn[qn++]=Fi,Yn[qn++]=Wi,Wi=e,Fi=t}function Md(e,t,a){zt[Et++]=It,zt[Et++]=ea,zt[Et++]=nn,nn=e;var n=It;e=ea;var i=32-ct(n)-1;n&=~(1<<i),a+=1;var r=32-ct(t)+i;if(30<r){var p=i-i%5;r=(n&(1<<p)-1).toString(32),n>>=p,i-=p,It=1<<32-ct(t)+i|a<<i|n,ea=r+e}else It=1<<r|a<<i|n,ea=e}function Qo(e){e.return!==null&&(ln(e,1),Md(e,1,0))}function Vo(e){for(;e===Wi;)Wi=Yn[--qn],Yn[qn]=null,Fi=Yn[--qn],Yn[qn]=null;for(;e===nn;)nn=zt[--Et],zt[Et]=null,ea=zt[--Et],zt[Et]=null,It=zt[--Et],zt[Et]=null}var Ie=null,Ae=null,xe=!1,rn=null,Bt=!1,Zo=Error(c(519));function on(e){var t=Error(c(418,""));throw Bl(wt(t,e)),Zo}function Rd(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Pe]=e,t[et]=n,a){case"dialog":re("cancel",t),re("close",t);break;case"iframe":case"object":case"embed":re("load",t);break;case"video":case"audio":for(a=0;a<si.length;a++)re(si[a],t);break;case"source":re("error",t);break;case"img":case"image":case"link":re("error",t),re("load",t);break;case"details":re("toggle",t);break;case"input":re("invalid",t),Qu(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),Bi(t);break;case"select":re("invalid",t);break;case"textarea":re("invalid",t),Zu(t,n.value,n.defaultValue,n.children),Bi(t)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Kp(t.textContent,a)?(n.popover!=null&&(re("beforetoggle",t),re("toggle",t)),n.onScroll!=null&&re("scroll",t),n.onScrollEnd!=null&&re("scrollend",t),n.onClick!=null&&(t.onclick=Cr),t=!0):t=!1,t||on(e)}function Dd(e){for(Ie=e.return;Ie;)switch(Ie.tag){case 5:case 13:Bt=!1;return;case 27:case 3:Bt=!0;return;default:Ie=Ie.return}}function $l(e){if(e!==Ie)return!1;if(!xe)return Dd(e),xe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||cc(e.type,e.memoizedProps)),a=!a),a&&Ae&&on(e),Dd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){Ae=Ot(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}Ae=null}}else t===27?(t=Ae,La(e.type)?(e=pc,pc=null,Ae=e):Ae=t):Ae=Ie?Ot(e.stateNode.nextSibling):null;return!0}function _l(){Ae=Ie=null,xe=!1}function Cd(){var e=rn;return e!==null&&(lt===null?lt=e:lt.push.apply(lt,e),rn=null),e}function Bl(e){rn===null?rn=[e]:rn.push(e)}var Ko=Oe(null),sn=null,ta=null;function Ea(e,t,a){fe(Ko,t._currentValue),t._currentValue=a}function aa(e){e._currentValue=Ko.current,ze(Ko)}function Jo(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Po(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var p=i.child;r=r.firstContext;e:for(;r!==null;){var x=r;r=i;for(var S=0;S<t.length;S++)if(x.context===t[S]){r.lanes|=a,x=r.alternate,x!==null&&(x.lanes|=a),Jo(r.return,a,e),n||(p=null);break e}r=x.next}}else if(i.tag===18){if(p=i.return,p===null)throw Error(c(341));p.lanes|=a,r=p.alternate,r!==null&&(r.lanes|=a),Jo(p,a,e),p=null}else p=i.child;if(p!==null)p.return=i;else for(p=i;p!==null;){if(p===e){p=null;break}if(i=p.sibling,i!==null){i.return=p.return,p=i;break}p=p.return}i=p}}function Ll(e,t,a,n){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var p=i.alternate;if(p===null)throw Error(c(387));if(p=p.memoizedProps,p!==null){var x=i.type;ut(i.pendingProps.value,p.value)||(e!==null?e.push(x):e=[x])}}else if(i===Ka.current){if(p=i.alternate,p===null)throw Error(c(387));p.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(hi):e=[hi])}i=i.return}e!==null&&Po(t,e,a,n),t.flags|=262144}function Ii(e){for(e=e.firstContext;e!==null;){if(!ut(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function cn(e){sn=e,ta=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function We(e){return Od(sn,e)}function er(e,t){return sn===null&&cn(e),Od(e,t)}function Od(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ta===null){if(e===null)throw Error(c(308));ta=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ta=ta.next=t;return a}var gm=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},bm=l.unstable_scheduleCallback,ym=l.unstable_NormalPriority,Be={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wo(){return{controller:new gm,data:new Map,refCount:0}}function Hl(e){e.refCount--,e.refCount===0&&bm(ym,function(){e.controller.abort()})}var Yl=null,Fo=0,Gn=0,Xn=null;function vm(e,t){if(Yl===null){var a=Yl=[];Fo=0,Gn=ec(),Xn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Fo++,t.then(Nd,Nd),t}function Nd(){if(--Fo===0&&Yl!==null){Xn!==null&&(Xn.status="fulfilled");var e=Yl;Yl=null,Gn=0,Xn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function wm(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var Ud=O.S;O.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&vm(e,t),Ud!==null&&Ud(e,t)};var un=Oe(null);function Io(){var e=un.current;return e!==null?e:Se.pooledCache}function tr(e,t){t===null?fe(un,un.current):fe(un,t.pool)}function $d(){var e=Io();return e===null?null:{parent:Be._currentValue,pool:e}}var ql=Error(c(460)),_d=Error(c(474)),ar=Error(c(542)),es={then:function(){}};function Bd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function nr(){}function Ld(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(nr,nr),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Yd(e),e;default:if(typeof t.status=="string")t.then(nr,nr);else{if(e=Se,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Yd(e),e}throw Gl=t,ql}}var Gl=null;function Hd(){if(Gl===null)throw Error(c(459));var e=Gl;return Gl=null,e}function Yd(e){if(e===ql||e===ar)throw Error(c(483))}var ja=!1;function ts(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function as(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ta(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(me&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Ji(e),Td(e,null,a),t}return Ki(e,n,t,a),Ji(e)}function Xl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Nu(e,a)}}function ns(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var p={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?i=r=p:r=r.next=p,a=a.next}while(a!==null);r===null?i=r=t:r=r.next=t}else i=r=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var ls=!1;function Ql(){if(ls){var e=Xn;if(e!==null)throw e}}function Vl(e,t,a,n){ls=!1;var i=e.updateQueue;ja=!1;var r=i.firstBaseUpdate,p=i.lastBaseUpdate,x=i.shared.pending;if(x!==null){i.shared.pending=null;var S=x,M=S.next;S.next=null,p===null?r=M:p.next=M,p=S;var U=e.alternate;U!==null&&(U=U.updateQueue,x=U.lastBaseUpdate,x!==p&&(x===null?U.firstBaseUpdate=M:x.next=M,U.lastBaseUpdate=S))}if(r!==null){var B=i.baseState;p=0,U=M=S=null,x=r;do{var R=x.lane&-536870913,D=R!==x.lane;if(D?(ue&R)===R:(n&R)===R){R!==0&&R===Gn&&(ls=!0),U!==null&&(U=U.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});e:{var W=e,J=x;R=t;var ve=a;switch(J.tag){case 1:if(W=J.payload,typeof W=="function"){B=W.call(ve,B,R);break e}B=W;break e;case 3:W.flags=W.flags&-65537|128;case 0:if(W=J.payload,R=typeof W=="function"?W.call(ve,B,R):W,R==null)break e;B=b({},B,R);break e;case 2:ja=!0}}R=x.callback,R!==null&&(e.flags|=64,D&&(e.flags|=8192),D=i.callbacks,D===null?i.callbacks=[R]:D.push(R))}else D={lane:R,tag:x.tag,payload:x.payload,callback:x.callback,next:null},U===null?(M=U=D,S=B):U=U.next=D,p|=R;if(x=x.next,x===null){if(x=i.shared.pending,x===null)break;D=x,x=D.next,D.next=null,i.lastBaseUpdate=D,i.shared.pending=null}}while(!0);U===null&&(S=B),i.baseState=S,i.firstBaseUpdate=M,i.lastBaseUpdate=U,r===null&&(i.shared.lanes=0),Ua|=p,e.lanes=p,e.memoizedState=B}}function qd(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Gd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)qd(a[e],t)}var Qn=Oe(null),lr=Oe(0);function Xd(e,t){e=ca,fe(lr,e),fe(Qn,t),ca=e|t.baseLanes}function is(){fe(lr,ca),fe(Qn,Qn.current)}function rs(){ca=lr.current,ze(Qn),ze(lr)}var Aa=0,te=null,be=null,Ue=null,ir=!1,Vn=!1,dn=!1,rr=0,Zl=0,Zn=null,Sm=0;function De(){throw Error(c(321))}function os(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ut(e[a],t[a]))return!1;return!0}function ss(e,t,a,n,i,r){return Aa=r,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?Af:Mf,dn=!1,r=a(n,i),dn=!1,Vn&&(r=Vd(t,a,n,i)),Qd(e),r}function Qd(e){O.H=fr;var t=be!==null&&be.next!==null;if(Aa=0,Ue=be=te=null,ir=!1,Zl=0,Zn=null,t)throw Error(c(300));e===null||Xe||(e=e.dependencies,e!==null&&Ii(e)&&(Xe=!0))}function Vd(e,t,a,n){te=e;var i=0;do{if(Vn&&(Zn=null),Zl=0,Vn=!1,25<=i)throw Error(c(301));if(i+=1,Ue=be=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}O.H=Mm,r=t(a,n)}while(Vn);return r}function zm(){var e=O.H,t=e.useState()[0];return t=typeof t.then=="function"?Kl(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(te.flags|=1024),t}function cs(){var e=rr!==0;return rr=0,e}function us(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function ds(e){if(ir){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ir=!1}Aa=0,Ue=be=te=null,Vn=!1,Zl=rr=0,Zn=null}function at(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ue===null?te.memoizedState=Ue=e:Ue=Ue.next=e,Ue}function $e(){if(be===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Ue===null?te.memoizedState:Ue.next;if(t!==null)Ue=t,be=e;else{if(e===null)throw te.alternate===null?Error(c(467)):Error(c(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Ue===null?te.memoizedState=Ue=e:Ue=Ue.next=e}return Ue}function fs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Kl(e){var t=Zl;return Zl+=1,Zn===null&&(Zn=[]),e=Ld(Zn,e,t),t=te,(Ue===null?t.memoizedState:Ue.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?Af:Mf),e}function or(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Kl(e);if(e.$$typeof===Y)return We(e)}throw Error(c(438,String(e)))}function ps(e){var t=null,a=te.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=te.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=fs(),te.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=F;return t.index++,a}function na(e,t){return typeof t=="function"?t(e):t}function sr(e){var t=$e();return hs(t,be,e)}function hs(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var i=e.baseQueue,r=n.pending;if(r!==null){if(i!==null){var p=i.next;i.next=r.next,r.next=p}t.baseQueue=i=r,n.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var x=p=null,S=null,M=t,U=!1;do{var B=M.lane&-536870913;if(B!==M.lane?(ue&B)===B:(Aa&B)===B){var R=M.revertLane;if(R===0)S!==null&&(S=S.next={lane:0,revertLane:0,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null}),B===Gn&&(U=!0);else if((Aa&R)===R){M=M.next,R===Gn&&(U=!0);continue}else B={lane:0,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},S===null?(x=S=B,p=r):S=S.next=B,te.lanes|=R,Ua|=R;B=M.action,dn&&a(r,B),r=M.hasEagerState?M.eagerState:a(r,B)}else R={lane:B,revertLane:M.revertLane,action:M.action,hasEagerState:M.hasEagerState,eagerState:M.eagerState,next:null},S===null?(x=S=R,p=r):S=S.next=R,te.lanes|=B,Ua|=B;M=M.next}while(M!==null&&M!==t);if(S===null?p=r:S.next=x,!ut(r,e.memoizedState)&&(Xe=!0,U&&(a=Xn,a!==null)))throw a;e.memoizedState=r,e.baseState=p,e.baseQueue=S,n.lastRenderedState=r}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function xs(e){var t=$e(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,r=t.memoizedState;if(i!==null){a.pending=null;var p=i=i.next;do r=e(r,p.action),p=p.next;while(p!==i);ut(r,t.memoizedState)||(Xe=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function Zd(e,t,a){var n=te,i=$e(),r=xe;if(r){if(a===void 0)throw Error(c(407));a=a()}else a=t();var p=!ut((be||i).memoizedState,a);p&&(i.memoizedState=a,Xe=!0),i=i.queue;var x=Pd.bind(null,n,i,e);if(Jl(2048,8,x,[e]),i.getSnapshot!==t||p||Ue!==null&&Ue.memoizedState.tag&1){if(n.flags|=2048,Kn(9,cr(),Jd.bind(null,n,i,a,t),null),Se===null)throw Error(c(349));r||(Aa&124)!==0||Kd(n,t,a)}return a}function Kd(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=te.updateQueue,t===null?(t=fs(),te.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Jd(e,t,a,n){t.value=a,t.getSnapshot=n,Wd(t)&&Fd(e)}function Pd(e,t,a){return a(function(){Wd(t)&&Fd(e)})}function Wd(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ut(e,a)}catch{return!0}}function Fd(e){var t=Ln(e,2);t!==null&&mt(t,e,2)}function ms(e){var t=at();if(typeof e=="function"){var a=e;if(e=a(),dn){wa(!0);try{a()}finally{wa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:e},t}function Id(e,t,a,n){return e.baseState=a,hs(e,be,typeof n=="function"?n:na)}function Em(e,t,a,n,i){if(dr(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){r.listeners.push(p)}};O.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,ef(t,r)):(r.next=a.next,t.pending=a.next=r)}}function ef(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var r=O.T,p={};O.T=p;try{var x=a(i,n),S=O.S;S!==null&&S(p,x),tf(e,t,x)}catch(M){gs(e,t,M)}finally{O.T=r}}else try{r=a(i,n),tf(e,t,r)}catch(M){gs(e,t,M)}}function tf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){af(e,t,n)},function(n){return gs(e,t,n)}):af(e,t,a)}function af(e,t,a){t.status="fulfilled",t.value=a,nf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,ef(e,a)))}function gs(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,nf(t),t=t.next;while(t!==n)}e.action=null}function nf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function lf(e,t){return t}function rf(e,t){if(xe){var a=Se.formState;if(a!==null){e:{var n=te;if(xe){if(Ae){t:{for(var i=Ae,r=Bt;i.nodeType!==8;){if(!r){i=null;break t}if(i=Ot(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ae=Ot(i.nextSibling),n=i.data==="F!";break e}}on(n)}n=!1}n&&(t=a[0])}}return a=at(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lf,lastRenderedState:t},a.queue=n,a=jf.bind(null,te,n),n.dispatch=a,n=ms(!1),r=Ss.bind(null,te,!1,n.queue),n=at(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Em.bind(null,te,i,r,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function of(e){var t=$e();return sf(t,be,e)}function sf(e,t,a){if(t=hs(e,t,lf)[0],e=sr(na)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Kl(t)}catch(p){throw p===ql?ar:p}else n=t;t=$e();var i=t.queue,r=i.dispatch;return a!==t.memoizedState&&(te.flags|=2048,Kn(9,cr(),jm.bind(null,i,a),null)),[n,r,e]}function jm(e,t){e.action=t}function cf(e){var t=$e(),a=be;if(a!==null)return sf(t,a,e);$e(),t=t.memoizedState,a=$e();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Kn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=te.updateQueue,t===null&&(t=fs(),te.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function cr(){return{destroy:void 0,resource:void 0}}function uf(){return $e().memoizedState}function ur(e,t,a,n){var i=at();n=n===void 0?null:n,te.flags|=e,i.memoizedState=Kn(1|t,cr(),a,n)}function Jl(e,t,a,n){var i=$e();n=n===void 0?null:n;var r=i.memoizedState.inst;be!==null&&n!==null&&os(n,be.memoizedState.deps)?i.memoizedState=Kn(t,r,a,n):(te.flags|=e,i.memoizedState=Kn(1|t,r,a,n))}function df(e,t){ur(8390656,8,e,t)}function ff(e,t){Jl(2048,8,e,t)}function pf(e,t){return Jl(4,2,e,t)}function hf(e,t){return Jl(4,4,e,t)}function xf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function mf(e,t,a){a=a!=null?a.concat([e]):null,Jl(4,4,xf.bind(null,t,e),a)}function bs(){}function gf(e,t){var a=$e();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&os(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function bf(e,t){var a=$e();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&os(t,n[1]))return n[0];if(n=e(),dn){wa(!0);try{e()}finally{wa(!1)}}return a.memoizedState=[n,t],n}function ys(e,t,a){return a===void 0||(Aa&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=wp(),te.lanes|=e,Ua|=e,a)}function yf(e,t,a,n){return ut(a,t)?a:Qn.current!==null?(e=ys(e,a,n),ut(e,t)||(Xe=!0),e):(Aa&42)===0?(Xe=!0,e.memoizedState=a):(e=wp(),te.lanes|=e,Ua|=e,t)}function vf(e,t,a,n,i){var r=q.p;q.p=r!==0&&8>r?r:8;var p=O.T,x={};O.T=x,Ss(e,!1,t,a);try{var S=i(),M=O.S;if(M!==null&&M(x,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var U=wm(S,n);Pl(e,t,U,xt(e))}else Pl(e,t,n,xt(e))}catch(B){Pl(e,t,{then:function(){},status:"rejected",reason:B},xt())}finally{q.p=r,O.T=p}}function km(){}function vs(e,t,a,n){if(e.tag!==5)throw Error(c(476));var i=wf(e).queue;vf(e,i,t,Q,a===null?km:function(){return Sf(e),a(n)})}function wf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:Q},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Sf(e){var t=wf(e).next.queue;Pl(e,t,{},xt())}function ws(){return We(hi)}function zf(){return $e().memoizedState}function Ef(){return $e().memoizedState}function Tm(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=xt();e=ka(a);var n=Ta(t,e,a);n!==null&&(mt(n,t,a),Xl(n,t,a)),t={cache:Wo()},e.payload=t;return}t=t.return}}function Am(e,t,a){var n=xt();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},dr(e)?kf(t,a):(a=Yo(e,t,a,n),a!==null&&(mt(a,e,n),Tf(a,t,n)))}function jf(e,t,a){var n=xt();Pl(e,t,a,n)}function Pl(e,t,a,n){var i={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(dr(e))kf(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var p=t.lastRenderedState,x=r(p,a);if(i.hasEagerState=!0,i.eagerState=x,ut(x,p))return Ki(e,t,i,0),Se===null&&Zi(),!1}catch{}finally{}if(a=Yo(e,t,i,n),a!==null)return mt(a,e,n),Tf(a,t,n),!0}return!1}function Ss(e,t,a,n){if(n={lane:2,revertLane:ec(),action:n,hasEagerState:!1,eagerState:null,next:null},dr(e)){if(t)throw Error(c(479))}else t=Yo(e,a,n,2),t!==null&&mt(t,e,2)}function dr(e){var t=e.alternate;return e===te||t!==null&&t===te}function kf(e,t){Vn=ir=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Tf(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Nu(e,a)}}var fr={readContext:We,use:or,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useLayoutEffect:De,useInsertionEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useSyncExternalStore:De,useId:De,useHostTransitionStatus:De,useFormState:De,useActionState:De,useOptimistic:De,useMemoCache:De,useCacheRefresh:De},Af={readContext:We,use:or,useCallback:function(e,t){return at().memoizedState=[e,t===void 0?null:t],e},useContext:We,useEffect:df,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,ur(4194308,4,xf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return ur(4194308,4,e,t)},useInsertionEffect:function(e,t){ur(4,2,e,t)},useMemo:function(e,t){var a=at();t=t===void 0?null:t;var n=e();if(dn){wa(!0);try{e()}finally{wa(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=at();if(a!==void 0){var i=a(t);if(dn){wa(!0);try{a(t)}finally{wa(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=Am.bind(null,te,e),[n.memoizedState,e]},useRef:function(e){var t=at();return e={current:e},t.memoizedState=e},useState:function(e){e=ms(e);var t=e.queue,a=jf.bind(null,te,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:bs,useDeferredValue:function(e,t){var a=at();return ys(a,e,t)},useTransition:function(){var e=ms(!1);return e=vf.bind(null,te,e.queue,!0,!1),at().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=te,i=at();if(xe){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Se===null)throw Error(c(349));(ue&124)!==0||Kd(n,t,a)}i.memoizedState=a;var r={value:a,getSnapshot:t};return i.queue=r,df(Pd.bind(null,n,r,e),[e]),n.flags|=2048,Kn(9,cr(),Jd.bind(null,n,r,a,t),null),a},useId:function(){var e=at(),t=Se.identifierPrefix;if(xe){var a=ea,n=It;a=(n&~(1<<32-ct(n)-1)).toString(32)+a,t="«"+t+"R"+a,a=rr++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Sm++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:ws,useFormState:rf,useActionState:rf,useOptimistic:function(e){var t=at();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Ss.bind(null,te,!0,a),a.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return at().memoizedState=Tm.bind(null,te)}},Mf={readContext:We,use:or,useCallback:gf,useContext:We,useEffect:ff,useImperativeHandle:mf,useInsertionEffect:pf,useLayoutEffect:hf,useMemo:bf,useReducer:sr,useRef:uf,useState:function(){return sr(na)},useDebugValue:bs,useDeferredValue:function(e,t){var a=$e();return yf(a,be.memoizedState,e,t)},useTransition:function(){var e=sr(na)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:Kl(e),t]},useSyncExternalStore:Zd,useId:zf,useHostTransitionStatus:ws,useFormState:of,useActionState:of,useOptimistic:function(e,t){var a=$e();return Id(a,be,e,t)},useMemoCache:ps,useCacheRefresh:Ef},Mm={readContext:We,use:or,useCallback:gf,useContext:We,useEffect:ff,useImperativeHandle:mf,useInsertionEffect:pf,useLayoutEffect:hf,useMemo:bf,useReducer:xs,useRef:uf,useState:function(){return xs(na)},useDebugValue:bs,useDeferredValue:function(e,t){var a=$e();return be===null?ys(a,e,t):yf(a,be.memoizedState,e,t)},useTransition:function(){var e=xs(na)[0],t=$e().memoizedState;return[typeof e=="boolean"?e:Kl(e),t]},useSyncExternalStore:Zd,useId:zf,useHostTransitionStatus:ws,useFormState:cf,useActionState:cf,useOptimistic:function(e,t){var a=$e();return be!==null?Id(a,be,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ps,useCacheRefresh:Ef},Jn=null,Wl=0;function pr(e){var t=Wl;return Wl+=1,Jn===null&&(Jn=[]),Ld(Jn,e,t)}function Fl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function hr(e,t){throw t.$$typeof===z?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Rf(e){var t=e._init;return t(e._payload)}function Df(e){function t(k,j){if(e){var A=k.deletions;A===null?(k.deletions=[j],k.flags|=16):A.push(j)}}function a(k,j){if(!e)return null;for(;j!==null;)t(k,j),j=j.sibling;return null}function n(k){for(var j=new Map;k!==null;)k.key!==null?j.set(k.key,k):j.set(k.index,k),k=k.sibling;return j}function i(k,j){return k=Ft(k,j),k.index=0,k.sibling=null,k}function r(k,j,A){return k.index=A,e?(A=k.alternate,A!==null?(A=A.index,A<j?(k.flags|=67108866,j):A):(k.flags|=67108866,j)):(k.flags|=1048576,j)}function p(k){return e&&k.alternate===null&&(k.flags|=67108866),k}function x(k,j,A,_){return j===null||j.tag!==6?(j=Go(A,k.mode,_),j.return=k,j):(j=i(j,A),j.return=k,j)}function S(k,j,A,_){var X=A.type;return X===C?U(k,j,A.props.children,_,A.key):j!==null&&(j.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===de&&Rf(X)===j.type)?(j=i(j,A.props),Fl(j,A),j.return=k,j):(j=Pi(A.type,A.key,A.props,null,k.mode,_),Fl(j,A),j.return=k,j)}function M(k,j,A,_){return j===null||j.tag!==4||j.stateNode.containerInfo!==A.containerInfo||j.stateNode.implementation!==A.implementation?(j=Xo(A,k.mode,_),j.return=k,j):(j=i(j,A.children||[]),j.return=k,j)}function U(k,j,A,_,X){return j===null||j.tag!==7?(j=an(A,k.mode,_,X),j.return=k,j):(j=i(j,A),j.return=k,j)}function B(k,j,A){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Go(""+j,k.mode,A),j.return=k,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case E:return A=Pi(j.type,j.key,j.props,null,k.mode,A),Fl(A,j),A.return=k,A;case T:return j=Xo(j,k.mode,A),j.return=k,j;case de:var _=j._init;return j=_(j._payload),B(k,j,A)}if(Ye(j)||I(j))return j=an(j,k.mode,A,null),j.return=k,j;if(typeof j.then=="function")return B(k,pr(j),A);if(j.$$typeof===Y)return B(k,er(k,j),A);hr(k,j)}return null}function R(k,j,A,_){var X=j!==null?j.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return X!==null?null:x(k,j,""+A,_);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case E:return A.key===X?S(k,j,A,_):null;case T:return A.key===X?M(k,j,A,_):null;case de:return X=A._init,A=X(A._payload),R(k,j,A,_)}if(Ye(A)||I(A))return X!==null?null:U(k,j,A,_,null);if(typeof A.then=="function")return R(k,j,pr(A),_);if(A.$$typeof===Y)return R(k,j,er(k,A),_);hr(k,A)}return null}function D(k,j,A,_,X){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return k=k.get(A)||null,x(j,k,""+_,X);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case E:return k=k.get(_.key===null?A:_.key)||null,S(j,k,_,X);case T:return k=k.get(_.key===null?A:_.key)||null,M(j,k,_,X);case de:var le=_._init;return _=le(_._payload),D(k,j,A,_,X)}if(Ye(_)||I(_))return k=k.get(A)||null,U(j,k,_,X,null);if(typeof _.then=="function")return D(k,j,A,pr(_),X);if(_.$$typeof===Y)return D(k,j,A,er(j,_),X);hr(j,_)}return null}function W(k,j,A,_){for(var X=null,le=null,Z=j,P=j=0,Ve=null;Z!==null&&P<A.length;P++){Z.index>P?(Ve=Z,Z=null):Ve=Z.sibling;var pe=R(k,Z,A[P],_);if(pe===null){Z===null&&(Z=Ve);break}e&&Z&&pe.alternate===null&&t(k,Z),j=r(pe,j,P),le===null?X=pe:le.sibling=pe,le=pe,Z=Ve}if(P===A.length)return a(k,Z),xe&&ln(k,P),X;if(Z===null){for(;P<A.length;P++)Z=B(k,A[P],_),Z!==null&&(j=r(Z,j,P),le===null?X=Z:le.sibling=Z,le=Z);return xe&&ln(k,P),X}for(Z=n(Z);P<A.length;P++)Ve=D(Z,k,P,A[P],_),Ve!==null&&(e&&Ve.alternate!==null&&Z.delete(Ve.key===null?P:Ve.key),j=r(Ve,j,P),le===null?X=Ve:le.sibling=Ve,le=Ve);return e&&Z.forEach(function(Xa){return t(k,Xa)}),xe&&ln(k,P),X}function J(k,j,A,_){if(A==null)throw Error(c(151));for(var X=null,le=null,Z=j,P=j=0,Ve=null,pe=A.next();Z!==null&&!pe.done;P++,pe=A.next()){Z.index>P?(Ve=Z,Z=null):Ve=Z.sibling;var Xa=R(k,Z,pe.value,_);if(Xa===null){Z===null&&(Z=Ve);break}e&&Z&&Xa.alternate===null&&t(k,Z),j=r(Xa,j,P),le===null?X=Xa:le.sibling=Xa,le=Xa,Z=Ve}if(pe.done)return a(k,Z),xe&&ln(k,P),X;if(Z===null){for(;!pe.done;P++,pe=A.next())pe=B(k,pe.value,_),pe!==null&&(j=r(pe,j,P),le===null?X=pe:le.sibling=pe,le=pe);return xe&&ln(k,P),X}for(Z=n(Z);!pe.done;P++,pe=A.next())pe=D(Z,k,P,pe.value,_),pe!==null&&(e&&pe.alternate!==null&&Z.delete(pe.key===null?P:pe.key),j=r(pe,j,P),le===null?X=pe:le.sibling=pe,le=pe);return e&&Z.forEach(function(Rg){return t(k,Rg)}),xe&&ln(k,P),X}function ve(k,j,A,_){if(typeof A=="object"&&A!==null&&A.type===C&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case E:e:{for(var X=A.key;j!==null;){if(j.key===X){if(X=A.type,X===C){if(j.tag===7){a(k,j.sibling),_=i(j,A.props.children),_.return=k,k=_;break e}}else if(j.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===de&&Rf(X)===j.type){a(k,j.sibling),_=i(j,A.props),Fl(_,A),_.return=k,k=_;break e}a(k,j);break}else t(k,j);j=j.sibling}A.type===C?(_=an(A.props.children,k.mode,_,A.key),_.return=k,k=_):(_=Pi(A.type,A.key,A.props,null,k.mode,_),Fl(_,A),_.return=k,k=_)}return p(k);case T:e:{for(X=A.key;j!==null;){if(j.key===X)if(j.tag===4&&j.stateNode.containerInfo===A.containerInfo&&j.stateNode.implementation===A.implementation){a(k,j.sibling),_=i(j,A.children||[]),_.return=k,k=_;break e}else{a(k,j);break}else t(k,j);j=j.sibling}_=Xo(A,k.mode,_),_.return=k,k=_}return p(k);case de:return X=A._init,A=X(A._payload),ve(k,j,A,_)}if(Ye(A))return W(k,j,A,_);if(I(A)){if(X=I(A),typeof X!="function")throw Error(c(150));return A=X.call(A),J(k,j,A,_)}if(typeof A.then=="function")return ve(k,j,pr(A),_);if(A.$$typeof===Y)return ve(k,j,er(k,A),_);hr(k,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,j!==null&&j.tag===6?(a(k,j.sibling),_=i(j,A),_.return=k,k=_):(a(k,j),_=Go(A,k.mode,_),_.return=k,k=_),p(k)):a(k,j)}return function(k,j,A,_){try{Wl=0;var X=ve(k,j,A,_);return Jn=null,X}catch(Z){if(Z===ql||Z===ar)throw Z;var le=dt(29,Z,null,k.mode);return le.lanes=_,le.return=k,le}finally{}}}var Pn=Df(!0),Cf=Df(!1),jt=Oe(null),Lt=null;function Ma(e){var t=e.alternate;fe(Le,Le.current&1),fe(jt,e),Lt===null&&(t===null||Qn.current!==null||t.memoizedState!==null)&&(Lt=e)}function Of(e){if(e.tag===22){if(fe(Le,Le.current),fe(jt,e),Lt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Lt=e)}}else Ra()}function Ra(){fe(Le,Le.current),fe(jt,jt.current)}function la(e){ze(jt),Lt===e&&(Lt=null),ze(Le)}var Le=Oe(0);function xr(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||fc(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function zs(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:b({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Es={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=xt(),i=ka(n);i.payload=t,a!=null&&(i.callback=a),t=Ta(e,i,n),t!==null&&(mt(t,e,n),Xl(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=xt(),i=ka(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=Ta(e,i,n),t!==null&&(mt(t,e,n),Xl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=xt(),n=ka(a);n.tag=2,t!=null&&(n.callback=t),t=Ta(e,n,a),t!==null&&(mt(t,e,a),Xl(t,e,a))}};function Nf(e,t,a,n,i,r,p){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,p):t.prototype&&t.prototype.isPureReactComponent?!Nl(a,n)||!Nl(i,r):!0}function Uf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Es.enqueueReplaceState(t,t.state,null)}function fn(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=b({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}var mr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}};function $f(e){mr(e)}function _f(e){}function Bf(e){mr(e)}function gr(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Lf(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function js(e,t,a){return a=ka(a),a.tag=3,a.payload={element:null},a.callback=function(){gr(e,t)},a}function Hf(e){return e=ka(e),e.tag=3,e}function Yf(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var r=n.value;e.payload=function(){return i(r)},e.callback=function(){Lf(t,a,n)}}var p=a.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(e.callback=function(){Lf(t,a,n),typeof i!="function"&&($a===null?$a=new Set([this]):$a.add(this));var x=n.stack;this.componentDidCatch(n.value,{componentStack:x!==null?x:""})})}function Rm(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&Ll(t,a,i,!0),a=jt.current,a!==null){switch(a.tag){case 13:return Lt===null?Js():a.alternate===null&&Me===0&&(Me=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===es?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Ws(e,n,i)),!1;case 22:return a.flags|=65536,n===es?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Ws(e,n,i)),!1}throw Error(c(435,a.tag))}return Ws(e,n,i),Js(),!1}if(xe)return t=jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Zo&&(e=Error(c(422),{cause:n}),Bl(wt(e,a)))):(n!==Zo&&(t=Error(c(423),{cause:n}),Bl(wt(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=wt(n,a),i=js(e.stateNode,n,i),ns(e,i),Me!==4&&(Me=2)),!1;var r=Error(c(520),{cause:n});if(r=wt(r,a),ii===null?ii=[r]:ii.push(r),Me!==4&&(Me=2),t===null)return!0;n=wt(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=js(a.stateNode,n,e),ns(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&($a===null||!$a.has(r))))return a.flags|=65536,i&=-i,a.lanes|=i,i=Hf(i),Yf(i,e,a,n),ns(a,i),!1}a=a.return}while(a!==null);return!1}var qf=Error(c(461)),Xe=!1;function Ze(e,t,a,n){t.child=e===null?Cf(t,null,a,n):Pn(t,e.child,a,n)}function Gf(e,t,a,n,i){a=a.render;var r=t.ref;if("ref"in n){var p={};for(var x in n)x!=="ref"&&(p[x]=n[x])}else p=n;return cn(t),n=ss(e,t,a,p,r,i),x=cs(),e!==null&&!Xe?(us(e,t,i),ia(e,t,i)):(xe&&x&&Qo(t),t.flags|=1,Ze(e,t,n,i),t.child)}function Xf(e,t,a,n,i){if(e===null){var r=a.type;return typeof r=="function"&&!qo(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Qf(e,t,r,n,i)):(e=Pi(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Os(e,i)){var p=r.memoizedProps;if(a=a.compare,a=a!==null?a:Nl,a(p,n)&&e.ref===t.ref)return ia(e,t,i)}return t.flags|=1,e=Ft(r,n),e.ref=t.ref,e.return=t,t.child=e}function Qf(e,t,a,n,i){if(e!==null){var r=e.memoizedProps;if(Nl(r,n)&&e.ref===t.ref)if(Xe=!1,t.pendingProps=n=r,Os(e,i))(e.flags&131072)!==0&&(Xe=!0);else return t.lanes=e.lanes,ia(e,t,i)}return ks(e,t,a,n,i)}function Vf(e,t,a){var n=t.pendingProps,i=n.children,r=e!==null?e.memoizedState:null;if(n.mode==="hidden"){if((t.flags&128)!==0){if(n=r!==null?r.baseLanes|a:a,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;t.childLanes=r&~n}else t.childLanes=0,t.child=null;return Zf(e,t,n,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&tr(t,r!==null?r.cachePool:null),r!==null?Xd(t,r):is(),Of(t);else return t.lanes=t.childLanes=536870912,Zf(e,t,r!==null?r.baseLanes|a:a,a)}else r!==null?(tr(t,r.cachePool),Xd(t,r),Ra(),t.memoizedState=null):(e!==null&&tr(t,null),is(),Ra());return Ze(e,t,i,a),t.child}function Zf(e,t,a,n){var i=Io();return i=i===null?null:{parent:Be._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&tr(t,null),is(),Of(t),e!==null&&Ll(e,t,n,!0),null}function br(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function ks(e,t,a,n,i){return cn(t),a=ss(e,t,a,n,void 0,i),n=cs(),e!==null&&!Xe?(us(e,t,i),ia(e,t,i)):(xe&&n&&Qo(t),t.flags|=1,Ze(e,t,a,i),t.child)}function Kf(e,t,a,n,i,r){return cn(t),t.updateQueue=null,a=Vd(t,n,a,i),Qd(e),n=cs(),e!==null&&!Xe?(us(e,t,r),ia(e,t,r)):(xe&&n&&Qo(t),t.flags|=1,Ze(e,t,a,r),t.child)}function Jf(e,t,a,n,i){if(cn(t),t.stateNode===null){var r=Hn,p=a.contextType;typeof p=="object"&&p!==null&&(r=We(p)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Es,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},ts(t),p=a.contextType,r.context=typeof p=="object"&&p!==null?We(p):Hn,r.state=t.memoizedState,p=a.getDerivedStateFromProps,typeof p=="function"&&(zs(t,a,p,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(p=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),p!==r.state&&Es.enqueueReplaceState(r,r.state,null),Vl(t,n,r,i),Ql(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var x=t.memoizedProps,S=fn(a,x);r.props=S;var M=r.context,U=a.contextType;p=Hn,typeof U=="object"&&U!==null&&(p=We(U));var B=a.getDerivedStateFromProps;U=typeof B=="function"||typeof r.getSnapshotBeforeUpdate=="function",x=t.pendingProps!==x,U||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(x||M!==p)&&Uf(t,r,n,p),ja=!1;var R=t.memoizedState;r.state=R,Vl(t,n,r,i),Ql(),M=t.memoizedState,x||R!==M||ja?(typeof B=="function"&&(zs(t,a,B,n),M=t.memoizedState),(S=ja||Nf(t,a,S,n,R,M,p))?(U||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=M),r.props=n,r.state=M,r.context=p,n=S):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,as(e,t),p=t.memoizedProps,U=fn(a,p),r.props=U,B=t.pendingProps,R=r.context,M=a.contextType,S=Hn,typeof M=="object"&&M!==null&&(S=We(M)),x=a.getDerivedStateFromProps,(M=typeof x=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(p!==B||R!==S)&&Uf(t,r,n,S),ja=!1,R=t.memoizedState,r.state=R,Vl(t,n,r,i),Ql();var D=t.memoizedState;p!==B||R!==D||ja||e!==null&&e.dependencies!==null&&Ii(e.dependencies)?(typeof x=="function"&&(zs(t,a,x,n),D=t.memoizedState),(U=ja||Nf(t,a,U,n,R,D,S)||e!==null&&e.dependencies!==null&&Ii(e.dependencies))?(M||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,D,S),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,D,S)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||p===e.memoizedProps&&R===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&R===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=D),r.props=n,r.state=D,r.context=S,n=U):(typeof r.componentDidUpdate!="function"||p===e.memoizedProps&&R===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&R===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,br(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=Pn(t,e.child,null,i),t.child=Pn(t,null,a,i)):Ze(e,t,a,i),t.memoizedState=r.state,e=t.child):e=ia(e,t,i),e}function Pf(e,t,a,n){return _l(),t.flags|=256,Ze(e,t,a,n),t.child}var Ts={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function As(e){return{baseLanes:e,cachePool:$d()}}function Ms(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=kt),e}function Wf(e,t,a){var n=t.pendingProps,i=!1,r=(t.flags&128)!==0,p;if((p=r)||(p=e!==null&&e.memoizedState===null?!1:(Le.current&2)!==0),p&&(i=!0,t.flags&=-129),p=(t.flags&32)!==0,t.flags&=-33,e===null){if(xe){if(i?Ma(t):Ra(),xe){var x=Ae,S;if(S=x){e:{for(S=x,x=Bt;S.nodeType!==8;){if(!x){x=null;break e}if(S=Ot(S.nextSibling),S===null){x=null;break e}}x=S}x!==null?(t.memoizedState={dehydrated:x,treeContext:nn!==null?{id:It,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},S=dt(18,null,null,0),S.stateNode=x,S.return=t,t.child=S,Ie=t,Ae=null,S=!0):S=!1}S||on(t)}if(x=t.memoizedState,x!==null&&(x=x.dehydrated,x!==null))return fc(x)?t.lanes=32:t.lanes=536870912,null;la(t)}return x=n.children,n=n.fallback,i?(Ra(),i=t.mode,x=yr({mode:"hidden",children:x},i),n=an(n,i,a,null),x.return=t,n.return=t,x.sibling=n,t.child=x,i=t.child,i.memoizedState=As(a),i.childLanes=Ms(e,p,a),t.memoizedState=Ts,n):(Ma(t),Rs(t,x))}if(S=e.memoizedState,S!==null&&(x=S.dehydrated,x!==null)){if(r)t.flags&256?(Ma(t),t.flags&=-257,t=Ds(e,t,a)):t.memoizedState!==null?(Ra(),t.child=e.child,t.flags|=128,t=null):(Ra(),i=n.fallback,x=t.mode,n=yr({mode:"visible",children:n.children},x),i=an(i,x,a,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,Pn(t,e.child,null,a),n=t.child,n.memoizedState=As(a),n.childLanes=Ms(e,p,a),t.memoizedState=Ts,t=i);else if(Ma(t),fc(x)){if(p=x.nextSibling&&x.nextSibling.dataset,p)var M=p.dgst;p=M,n=Error(c(419)),n.stack="",n.digest=p,Bl({value:n,source:null,stack:null}),t=Ds(e,t,a)}else if(Xe||Ll(e,t,a,!1),p=(a&e.childLanes)!==0,Xe||p){if(p=Se,p!==null&&(n=a&-a,n=(n&42)!==0?1:po(n),n=(n&(p.suspendedLanes|a))!==0?0:n,n!==0&&n!==S.retryLane))throw S.retryLane=n,Ln(e,n),mt(p,e,n),qf;x.data==="$?"||Js(),t=Ds(e,t,a)}else x.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=S.treeContext,Ae=Ot(x.nextSibling),Ie=t,xe=!0,rn=null,Bt=!1,e!==null&&(zt[Et++]=It,zt[Et++]=ea,zt[Et++]=nn,It=e.id,ea=e.overflow,nn=t),t=Rs(t,n.children),t.flags|=4096);return t}return i?(Ra(),i=n.fallback,x=t.mode,S=e.child,M=S.sibling,n=Ft(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,M!==null?i=Ft(M,i):(i=an(i,x,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,x=e.child.memoizedState,x===null?x=As(a):(S=x.cachePool,S!==null?(M=Be._currentValue,S=S.parent!==M?{parent:M,pool:M}:S):S=$d(),x={baseLanes:x.baseLanes|a,cachePool:S}),i.memoizedState=x,i.childLanes=Ms(e,p,a),t.memoizedState=Ts,n):(Ma(t),a=e.child,e=a.sibling,a=Ft(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(p=t.deletions,p===null?(t.deletions=[e],t.flags|=16):p.push(e)),t.child=a,t.memoizedState=null,a)}function Rs(e,t){return t=yr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function yr(e,t){return e=dt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Ds(e,t,a){return Pn(t,e.child,null,a),e=Rs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ff(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Jo(e.return,t,a)}function Cs(e,t,a,n,i){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i)}function If(e,t,a){var n=t.pendingProps,i=n.revealOrder,r=n.tail;if(Ze(e,t,n.children,a),n=Le.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ff(e,a,t);else if(e.tag===19)Ff(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}switch(fe(Le,n),i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&xr(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),Cs(t,!1,i,a,r);break;case"backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&xr(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}Cs(t,!0,a,null,r);break;case"together":Cs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ia(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Ua|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Ll(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Ft(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ft(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Os(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ii(e)))}function Dm(e,t,a){switch(t.tag){case 3:ba(t,t.stateNode.containerInfo),Ea(t,Be,e.memoizedState.cache),_l();break;case 27:case 5:Ja(t);break;case 4:ba(t,t.stateNode.containerInfo);break;case 10:Ea(t,t.type,t.memoizedProps.value);break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Ma(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Wf(e,t,a):(Ma(t),e=ia(e,t,a),e!==null?e.sibling:null);Ma(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(Ll(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return If(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),fe(Le,Le.current),n)break;return null;case 22:case 23:return t.lanes=0,Vf(e,t,a);case 24:Ea(t,Be,e.memoizedState.cache)}return ia(e,t,a)}function ep(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Xe=!0;else{if(!Os(e,a)&&(t.flags&128)===0)return Xe=!1,Dm(e,t,a);Xe=(e.flags&131072)!==0}else Xe=!1,xe&&(t.flags&1048576)!==0&&Md(t,Fi,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var n=t.elementType,i=n._init;if(n=i(n._payload),t.type=n,typeof n=="function")qo(n)?(e=fn(n,e),t.tag=1,t=Jf(null,t,n,e,a)):(t.tag=0,t=ks(null,t,n,e,a));else{if(n!=null){if(i=n.$$typeof,i===G){t.tag=11,t=Gf(null,t,n,e,a);break e}else if(i===ce){t.tag=14,t=Xf(null,t,n,e,a);break e}}throw t=He(n)||n,Error(c(306,t,""))}}return t;case 0:return ks(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=fn(n,t.pendingProps),Jf(e,t,n,i,a);case 3:e:{if(ba(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var r=t.memoizedState;i=r.element,as(e,t),Vl(t,n,null,a);var p=t.memoizedState;if(n=p.cache,Ea(t,Be,n),n!==r.cache&&Po(t,[Be],a,!0),Ql(),n=p.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:p.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Pf(e,t,n,a);break e}else if(n!==i){i=wt(Error(c(424)),t),Bl(i),t=Pf(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ae=Ot(e.firstChild),Ie=t,xe=!0,rn=null,Bt=!0,a=Cf(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(_l(),n===i){t=ia(e,t,a);break e}Ze(e,t,n,a)}t=t.child}return t;case 26:return br(e,t),e===null?(a=lh(t.type,null,t.pendingProps,null))?t.memoizedState=a:xe||(a=t.type,e=t.pendingProps,n=Or($t.current).createElement(a),n[Pe]=t,n[et]=e,Je(n,a,e),Ge(n),t.stateNode=n):t.memoizedState=lh(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ja(t),e===null&&xe&&(n=t.stateNode=th(t.type,t.pendingProps,$t.current),Ie=t,Bt=!0,i=Ae,La(t.type)?(pc=i,Ae=Ot(n.firstChild)):Ae=i),Ze(e,t,t.pendingProps.children,a),br(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&xe&&((i=n=Ae)&&(n=ig(n,t.type,t.pendingProps,Bt),n!==null?(t.stateNode=n,Ie=t,Ae=Ot(n.firstChild),Bt=!1,i=!0):i=!1),i||on(t)),Ja(t),i=t.type,r=t.pendingProps,p=e!==null?e.memoizedProps:null,n=r.children,cc(i,r)?n=null:p!==null&&cc(i,p)&&(t.flags|=32),t.memoizedState!==null&&(i=ss(e,t,zm,null,null,a),hi._currentValue=i),br(e,t),Ze(e,t,n,a),t.child;case 6:return e===null&&xe&&((e=a=Ae)&&(a=rg(a,t.pendingProps,Bt),a!==null?(t.stateNode=a,Ie=t,Ae=null,e=!0):e=!1),e||on(t)),null;case 13:return Wf(e,t,a);case 4:return ba(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Pn(t,null,n,a):Ze(e,t,n,a),t.child;case 11:return Gf(e,t,t.type,t.pendingProps,a);case 7:return Ze(e,t,t.pendingProps,a),t.child;case 8:return Ze(e,t,t.pendingProps.children,a),t.child;case 12:return Ze(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,Ea(t,t.type,n.value),Ze(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,cn(t),i=We(i),n=n(i),t.flags|=1,Ze(e,t,n,a),t.child;case 14:return Xf(e,t,t.type,t.pendingProps,a);case 15:return Qf(e,t,t.type,t.pendingProps,a);case 19:return If(e,t,a);case 31:return n=t.pendingProps,a=t.mode,n={mode:n.mode,children:n.children},e===null?(a=yr(n,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Ft(e.child,n),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return Vf(e,t,a);case 24:return cn(t),n=We(Be),e===null?(i=Io(),i===null&&(i=Se,r=Wo(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=a),i=r),t.memoizedState={parent:n,cache:i},ts(t),Ea(t,Be,i)):((e.lanes&a)!==0&&(as(e,t),Vl(t,null,null,a),Ql()),i=e.memoizedState,r=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ea(t,Be,n)):(n=r.cache,Ea(t,Be,n),n!==i.cache&&Po(t,[Be],a,!0))),Ze(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function ra(e){e.flags|=4}function tp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ch(t)){if(t=jt.current,t!==null&&((ue&4194048)===ue?Lt!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Lt))throw Gl=es,_d;e.flags|=8192}}function vr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Cu():536870912,e.lanes|=t,el|=t)}function Il(e,t){if(!xe)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Te(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Cm(e,t,a){var n=t.pendingProps;switch(Vo(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(t),null;case 1:return Te(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),aa(Be),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&($l(t)?ra(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Cd())),Te(t),null;case 26:return a=t.memoizedState,e===null?(ra(t),a!==null?(Te(t),tp(t,a)):(Te(t),t.flags&=-16777217)):a?a!==e.memoizedState?(ra(t),Te(t),tp(t,a)):(Te(t),t.flags&=-16777217):(e.memoizedProps!==n&&ra(t),Te(t),t.flags&=-16777217),null;case 27:ya(t),a=$t.current;var i=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ra(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Te(t),null}e=Ne.current,$l(t)?Rd(t):(e=th(i,n,a),t.stateNode=e,ra(t))}return Te(t),null;case 5:if(ya(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ra(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Te(t),null}if(e=Ne.current,$l(t))Rd(t);else{switch(i=Or($t.current),e){case 1:e=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof n.is=="string"?i.createElement("select",{is:n.is}):i.createElement("select"),n.multiple?e.multiple=!0:n.size&&(e.size=n.size);break;default:e=typeof n.is=="string"?i.createElement(a,{is:n.is}):i.createElement(a)}}e[Pe]=t,e[et]=n;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=e;e:switch(Je(e,a,n),a){case"button":case"input":case"select":case"textarea":e=!!n.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&ra(t)}}return Te(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ra(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=$t.current,$l(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=Ie,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[Pe]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Kp(e.nodeValue,a)),e||on(t)}else e=Or(e).createTextNode(n),e[Pe]=t,t.stateNode=e}return Te(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=$l(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[Pe]=t}else _l(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Te(t),i=!1}else i=Cd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(la(t),t):(la(t),null)}if(la(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=n!==null,e=e!==null&&e.memoizedState!==null,a){n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool);var r=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),vr(t,t.updateQueue),Te(t),null;case 4:return _t(),e===null&&lc(t.stateNode.containerInfo),Te(t),null;case 10:return aa(t.type),Te(t),null;case 19:if(ze(Le),i=t.memoizedState,i===null)return Te(t),null;if(n=(t.flags&128)!==0,r=i.rendering,r===null)if(n)Il(i,!1);else{if(Me!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=xr(e),r!==null){for(t.flags|=128,Il(i,!1),e=r.updateQueue,t.updateQueue=e,vr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Ad(a,e),a=a.sibling;return fe(Le,Le.current&1|2),t.child}e=e.sibling}i.tail!==null&&ot()>zr&&(t.flags|=128,n=!0,Il(i,!1),t.lanes=4194304)}else{if(!n)if(e=xr(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,vr(t,e),Il(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!xe)return Te(t),null}else 2*ot()-i.renderingStartTime>zr&&a!==536870912&&(t.flags|=128,n=!0,Il(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ot(),t.sibling=null,e=Le.current,fe(Le,n?e&1|2:e&1),t):(Te(t),null);case 22:case 23:return la(t),rs(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Te(t),t.subtreeFlags&6&&(t.flags|=8192)):Te(t),a=t.updateQueue,a!==null&&vr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&ze(un),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),aa(Be),Te(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function Om(e,t){switch(Vo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return aa(Be),_t(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ya(t),null;case 13:if(la(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));_l()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ze(Le),null;case 4:return _t(),null;case 10:return aa(t.type),null;case 22:case 23:return la(t),rs(),e!==null&&ze(un),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return aa(Be),null;case 25:return null;default:return null}}function ap(e,t){switch(Vo(t),t.tag){case 3:aa(Be),_t();break;case 26:case 27:case 5:ya(t);break;case 4:_t();break;case 13:la(t);break;case 19:ze(Le);break;case 10:aa(t.type);break;case 22:case 23:la(t),rs(),e!==null&&ze(un);break;case 24:aa(Be)}}function ei(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var r=a.create,p=a.inst;n=r(),p.destroy=n}a=a.next}while(a!==i)}}catch(x){we(t,t.return,x)}}function Da(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){var p=n.inst,x=p.destroy;if(x!==void 0){p.destroy=void 0,i=t;var S=a,M=x;try{M()}catch(U){we(i,S,U)}}}n=n.next}while(n!==r)}}catch(U){we(t,t.return,U)}}function np(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Gd(t,a)}catch(n){we(e,e.return,n)}}}function lp(e,t,a){a.props=fn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){we(e,t,n)}}function ti(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){we(e,t,i)}}function Ht(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){we(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){we(e,t,i)}else a.current=null}function ip(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){we(e,e.return,i)}}function Ns(e,t,a){try{var n=e.stateNode;eg(n,e.type,a,t),n[et]=t}catch(i){we(e,e.return,i)}}function rp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&La(e.type)||e.tag===4}function Us(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&La(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $s(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Cr));else if(n!==4&&(n===27&&La(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for($s(e,t,a),e=e.sibling;e!==null;)$s(e,t,a),e=e.sibling}function wr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&La(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(wr(e,t,a),e=e.sibling;e!==null;)wr(e,t,a),e=e.sibling}function op(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Je(t,n,a),t[Pe]=e,t[et]=a}catch(r){we(e,e.return,r)}}var oa=!1,Ce=!1,_s=!1,sp=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function Nm(e,t){if(e=e.containerInfo,oc=Lr,e=bd(e),Uo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var p=0,x=-1,S=-1,M=0,U=0,B=e,R=null;t:for(;;){for(var D;B!==a||i!==0&&B.nodeType!==3||(x=p+i),B!==r||n!==0&&B.nodeType!==3||(S=p+n),B.nodeType===3&&(p+=B.nodeValue.length),(D=B.firstChild)!==null;)R=B,B=D;for(;;){if(B===e)break t;if(R===a&&++M===i&&(x=p),R===r&&++U===n&&(S=p),(D=B.nextSibling)!==null)break;B=R,R=B.parentNode}B=D}a=x===-1||S===-1?null:{start:x,end:S}}else a=null}a=a||{start:0,end:0}}else a=null;for(sc={focusedElem:e,selectionRange:a},Lr=!1,Qe=t;Qe!==null;)if(t=Qe,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,Qe=e;else for(;Qe!==null;){switch(t=Qe,r=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,i=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var W=fn(a.type,i,a.elementType===a.type);e=n.getSnapshotBeforeUpdate(W,r),n.__reactInternalSnapshotBeforeUpdate=e}catch(J){we(a,a.return,J)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)dc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":dc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,Qe=e;break}Qe=t.return}}function cp(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Ca(e,a),n&4&&ei(5,a);break;case 1:if(Ca(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(p){we(a,a.return,p)}else{var i=fn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(p){we(a,a.return,p)}}n&64&&np(a),n&512&&ti(a,a.return);break;case 3:if(Ca(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Gd(e,t)}catch(p){we(a,a.return,p)}}break;case 27:t===null&&n&4&&op(a);case 26:case 5:Ca(e,a),t===null&&n&4&&ip(a),n&512&&ti(a,a.return);break;case 12:Ca(e,a);break;case 13:Ca(e,a),n&4&&fp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Gm.bind(null,a),og(e,a))));break;case 22:if(n=a.memoizedState!==null||oa,!n){t=t!==null&&t.memoizedState!==null||Ce,i=oa;var r=Ce;oa=n,(Ce=t)&&!r?Oa(e,a,(a.subtreeFlags&8772)!==0):Ca(e,a),oa=i,Ce=r}break;case 30:break;default:Ca(e,a)}}function up(e){var t=e.alternate;t!==null&&(e.alternate=null,up(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&mo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var je=null,nt=!1;function sa(e,t,a){for(a=a.child;a!==null;)dp(e,t,a),a=a.sibling}function dp(e,t,a){if(st&&typeof st.onCommitFiberUnmount=="function")try{st.onCommitFiberUnmount(Sl,a)}catch{}switch(a.tag){case 26:Ce||Ht(a,t),sa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ce||Ht(a,t);var n=je,i=nt;La(a.type)&&(je=a.stateNode,nt=!1),sa(e,t,a),ui(a.stateNode),je=n,nt=i;break;case 5:Ce||Ht(a,t);case 6:if(n=je,i=nt,je=null,sa(e,t,a),je=n,nt=i,je!==null)if(nt)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(a.stateNode)}catch(r){we(a,t,r)}else try{je.removeChild(a.stateNode)}catch(r){we(a,t,r)}break;case 18:je!==null&&(nt?(e=je,Ip(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),bi(e)):Ip(je,a.stateNode));break;case 4:n=je,i=nt,je=a.stateNode.containerInfo,nt=!0,sa(e,t,a),je=n,nt=i;break;case 0:case 11:case 14:case 15:Ce||Da(2,a,t),Ce||Da(4,a,t),sa(e,t,a);break;case 1:Ce||(Ht(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&lp(a,t,n)),sa(e,t,a);break;case 21:sa(e,t,a);break;case 22:Ce=(n=Ce)||a.memoizedState!==null,sa(e,t,a),Ce=n;break;default:sa(e,t,a)}}function fp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{bi(e)}catch(a){we(t,t.return,a)}}function Um(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new sp),t;default:throw Error(c(435,e.tag))}}function Bs(e,t){var a=Um(e);t.forEach(function(n){var i=Xm.bind(null,e,n);a.has(n)||(a.add(n),n.then(i,i))})}function ft(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],r=e,p=t,x=p;e:for(;x!==null;){switch(x.tag){case 27:if(La(x.type)){je=x.stateNode,nt=!1;break e}break;case 5:je=x.stateNode,nt=!1;break e;case 3:case 4:je=x.stateNode.containerInfo,nt=!0;break e}x=x.return}if(je===null)throw Error(c(160));dp(r,p,i),je=null,nt=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)pp(t,e),t=t.sibling}var Ct=null;function pp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ft(t,e),pt(e),n&4&&(Da(3,e,e.return),ei(3,e),Da(5,e,e.return));break;case 1:ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),n&64&&oa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=Ct;if(ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":r=i.getElementsByTagName("title")[0],(!r||r[jl]||r[Pe]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=i.createElement(n),i.head.insertBefore(r,i.querySelector("head > title"))),Je(r,n,a),r[Pe]=e,Ge(r),n=r;break e;case"link":var p=oh("link","href",i).get(n+(a.href||""));if(p){for(var x=0;x<p.length;x++)if(r=p[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){p.splice(x,1);break t}}r=i.createElement(n),Je(r,n,a),i.head.appendChild(r);break;case"meta":if(p=oh("meta","content",i).get(n+(a.content||""))){for(x=0;x<p.length;x++)if(r=p[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){p.splice(x,1);break t}}r=i.createElement(n),Je(r,n,a),i.head.appendChild(r);break;default:throw Error(c(468,n))}r[Pe]=e,Ge(r),n=r}e.stateNode=n}else sh(i,e.type,e.stateNode);else e.stateNode=rh(i,n,e.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?sh(i,e.type,e.stateNode):rh(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ns(e,e.memoizedProps,a.memoizedProps)}break;case 27:ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),a!==null&&n&4&&Ns(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ft(t,e),pt(e),n&512&&(Ce||a===null||Ht(a,a.return)),e.flags&32){i=e.stateNode;try{Cn(i,"")}catch(D){we(e,e.return,D)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,Ns(e,i,a!==null?a.memoizedProps:i)),n&1024&&(_s=!0);break;case 6:if(ft(t,e),pt(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(D){we(e,e.return,D)}}break;case 3:if($r=null,i=Ct,Ct=Nr(t.containerInfo),ft(t,e),Ct=i,pt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{bi(t.containerInfo)}catch(D){we(e,e.return,D)}_s&&(_s=!1,hp(e));break;case 4:n=Ct,Ct=Nr(e.stateNode.containerInfo),ft(t,e),pt(e),Ct=n;break;case 12:ft(t,e),pt(e);break;case 13:ft(t,e),pt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Xs=ot()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Bs(e,n)));break;case 22:i=e.memoizedState!==null;var S=a!==null&&a.memoizedState!==null,M=oa,U=Ce;if(oa=M||i,Ce=U||S,ft(t,e),Ce=U,oa=M,pt(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||S||oa||Ce||pn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){S=a=t;try{if(r=S.stateNode,i)p=r.style,typeof p.setProperty=="function"?p.setProperty("display","none","important"):p.display="none";else{x=S.stateNode;var B=S.memoizedProps.style,R=B!=null&&B.hasOwnProperty("display")?B.display:null;x.style.display=R==null||typeof R=="boolean"?"":(""+R).trim()}}catch(D){we(S,S.return,D)}}}else if(t.tag===6){if(a===null){S=t;try{S.stateNode.nodeValue=i?"":S.memoizedProps}catch(D){we(S,S.return,D)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Bs(e,a))));break;case 19:ft(t,e),pt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Bs(e,n)));break;case 30:break;case 21:break;default:ft(t,e),pt(e)}}function pt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(rp(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var i=a.stateNode,r=Us(e);wr(e,r,i);break;case 5:var p=a.stateNode;a.flags&32&&(Cn(p,""),a.flags&=-33);var x=Us(e);wr(e,x,p);break;case 3:case 4:var S=a.stateNode.containerInfo,M=Us(e);$s(e,M,S);break;default:throw Error(c(161))}}catch(U){we(e,e.return,U)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function hp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;hp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ca(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cp(e,t.alternate,t),t=t.sibling}function pn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Da(4,t,t.return),pn(t);break;case 1:Ht(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&lp(t,t.return,a),pn(t);break;case 27:ui(t.stateNode);case 26:case 5:Ht(t,t.return),pn(t);break;case 22:t.memoizedState===null&&pn(t);break;case 30:pn(t);break;default:pn(t)}e=e.sibling}}function Oa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,r=t,p=r.flags;switch(r.tag){case 0:case 11:case 15:Oa(i,r,a),ei(4,r);break;case 1:if(Oa(i,r,a),n=r,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(M){we(n,n.return,M)}if(n=r,i=n.updateQueue,i!==null){var x=n.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)qd(S[i],x)}catch(M){we(n,n.return,M)}}a&&p&64&&np(r),ti(r,r.return);break;case 27:op(r);case 26:case 5:Oa(i,r,a),a&&n===null&&p&4&&ip(r),ti(r,r.return);break;case 12:Oa(i,r,a);break;case 13:Oa(i,r,a),a&&p&4&&fp(i,r);break;case 22:r.memoizedState===null&&Oa(i,r,a),ti(r,r.return);break;case 30:break;default:Oa(i,r,a)}t=t.sibling}}function Ls(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Hl(a))}function Hs(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hl(e))}function Yt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)xp(e,t,a,n),t=t.sibling}function xp(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Yt(e,t,a,n),i&2048&&ei(9,t);break;case 1:Yt(e,t,a,n);break;case 3:Yt(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hl(e)));break;case 12:if(i&2048){Yt(e,t,a,n),e=t.stateNode;try{var r=t.memoizedProps,p=r.id,x=r.onPostCommit;typeof x=="function"&&x(p,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(S){we(t,t.return,S)}}else Yt(e,t,a,n);break;case 13:Yt(e,t,a,n);break;case 23:break;case 22:r=t.stateNode,p=t.alternate,t.memoizedState!==null?r._visibility&2?Yt(e,t,a,n):ai(e,t):r._visibility&2?Yt(e,t,a,n):(r._visibility|=2,Wn(e,t,a,n,(t.subtreeFlags&10256)!==0)),i&2048&&Ls(p,t);break;case 24:Yt(e,t,a,n),i&2048&&Hs(t.alternate,t);break;default:Yt(e,t,a,n)}}function Wn(e,t,a,n,i){for(i=i&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var r=e,p=t,x=a,S=n,M=p.flags;switch(p.tag){case 0:case 11:case 15:Wn(r,p,x,S,i),ei(8,p);break;case 23:break;case 22:var U=p.stateNode;p.memoizedState!==null?U._visibility&2?Wn(r,p,x,S,i):ai(r,p):(U._visibility|=2,Wn(r,p,x,S,i)),i&&M&2048&&Ls(p.alternate,p);break;case 24:Wn(r,p,x,S,i),i&&M&2048&&Hs(p.alternate,p);break;default:Wn(r,p,x,S,i)}t=t.sibling}}function ai(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:ai(a,n),i&2048&&Ls(n.alternate,n);break;case 24:ai(a,n),i&2048&&Hs(n.alternate,n);break;default:ai(a,n)}t=t.sibling}}var ni=8192;function Fn(e){if(e.subtreeFlags&ni)for(e=e.child;e!==null;)mp(e),e=e.sibling}function mp(e){switch(e.tag){case 26:Fn(e),e.flags&ni&&e.memoizedState!==null&&vg(Ct,e.memoizedState,e.memoizedProps);break;case 5:Fn(e);break;case 3:case 4:var t=Ct;Ct=Nr(e.stateNode.containerInfo),Fn(e),Ct=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=ni,ni=16777216,Fn(e),ni=t):Fn(e));break;default:Fn(e)}}function gp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function li(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Qe=n,yp(n,e)}gp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)bp(e),e=e.sibling}function bp(e){switch(e.tag){case 0:case 11:case 15:li(e),e.flags&2048&&Da(9,e,e.return);break;case 3:li(e);break;case 12:li(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sr(e)):li(e);break;default:li(e)}}function Sr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];Qe=n,yp(n,e)}gp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Da(8,t,t.return),Sr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Sr(t));break;default:Sr(t)}e=e.sibling}}function yp(e,t){for(;Qe!==null;){var a=Qe;switch(a.tag){case 0:case 11:case 15:Da(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Hl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Qe=n;else e:for(a=e;Qe!==null;){n=Qe;var i=n.sibling,r=n.return;if(up(n),n===a){Qe=null;break e}if(i!==null){i.return=r,Qe=i;break e}Qe=r}}}var $m={getCacheForType:function(e){var t=We(Be),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},_m=typeof WeakMap=="function"?WeakMap:Map,me=0,Se=null,ie=null,ue=0,ge=0,ht=null,Na=!1,In=!1,Ys=!1,ca=0,Me=0,Ua=0,hn=0,qs=0,kt=0,el=0,ii=null,lt=null,Gs=!1,Xs=0,zr=1/0,Er=null,$a=null,Ke=0,_a=null,tl=null,al=0,Qs=0,Vs=null,vp=null,ri=0,Zs=null;function xt(){if((me&2)!==0&&ue!==0)return ue&-ue;if(O.T!==null){var e=Gn;return e!==0?e:ec()}return Uu()}function wp(){kt===0&&(kt=(ue&536870912)===0||xe?Du():536870912);var e=jt.current;return e!==null&&(e.flags|=32),kt}function mt(e,t,a){(e===Se&&(ge===2||ge===9)||e.cancelPendingCommit!==null)&&(nl(e,0),Ba(e,ue,kt,!1)),El(e,a),((me&2)===0||e!==Se)&&(e===Se&&((me&2)===0&&(hn|=a),Me===4&&Ba(e,ue,kt,!1)),qt(e))}function Sp(e,t,a){if((me&6)!==0)throw Error(c(327));var n=!a&&(t&124)===0&&(t&e.expiredLanes)===0||zl(e,t),i=n?Hm(e,t):Ps(e,t,!0),r=n;do{if(i===0){In&&!n&&Ba(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!Bm(a)){i=Ps(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var p=0;else p=e.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){t=p;e:{var x=e;i=ii;var S=x.current.memoizedState.isDehydrated;if(S&&(nl(x,p).flags|=256),p=Ps(x,p,!1),p!==2){if(Ys&&!S){x.errorRecoveryDisabledLanes|=r,hn|=r,i=4;break e}r=lt,lt=i,r!==null&&(lt===null?lt=r:lt.push.apply(lt,r))}i=p}if(r=!1,i!==2)continue}}if(i===1){nl(e,0),Ba(e,t,0,!0);break}e:{switch(n=e,r=i,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:Ba(n,t,kt,!Na);break e;case 2:lt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(i=Xs+300-ot(),10<i)){if(Ba(n,t,kt,!Na),Ui(n,0,!0)!==0)break e;n.timeoutHandle=Wp(zp.bind(null,n,a,lt,Er,Gs,t,kt,hn,el,Na,r,2,-0,0),i);break e}zp(n,a,lt,Er,Gs,t,kt,hn,el,Na,r,0,-0,0)}}break}while(!0);qt(e)}function zp(e,t,a,n,i,r,p,x,S,M,U,B,R,D){if(e.timeoutHandle=-1,B=t.subtreeFlags,(B&8192||(B&16785408)===16785408)&&(pi={stylesheets:null,count:0,unsuspend:yg},mp(t),B=wg(),B!==null)){e.cancelPendingCommit=B(Rp.bind(null,e,t,r,a,n,i,p,x,S,U,1,R,D)),Ba(e,r,p,!M);return}Rp(e,t,r,a,n,i,p,x,S)}function Bm(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],r=i.getSnapshot;i=i.value;try{if(!ut(r(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ba(e,t,a,n){t&=~qs,t&=~hn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var r=31-ct(i),p=1<<r;n[r]=-1,i&=~p}a!==0&&Ou(e,a,t)}function jr(){return(me&6)===0?(oi(0),!1):!0}function Ks(){if(ie!==null){if(ge===0)var e=ie.return;else e=ie,ta=sn=null,ds(e),Jn=null,Wl=0,e=ie;for(;e!==null;)ap(e.alternate,e),e=e.return;ie=null}}function nl(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,ag(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ks(),Se=e,ie=a=Ft(e.current,null),ue=t,ge=0,ht=null,Na=!1,In=zl(e,t),Ys=!1,el=kt=qs=hn=Ua=Me=0,lt=ii=null,Gs=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ct(n),r=1<<i;t|=e[i],n&=~r}return ca=t,Zi(),a}function Ep(e,t){te=null,O.H=fr,t===ql||t===ar?(t=Hd(),ge=3):t===_d?(t=Hd(),ge=4):ge=t===qf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ht=t,ie===null&&(Me=1,gr(e,wt(t,e.current)))}function jp(){var e=O.H;return O.H=fr,e===null?fr:e}function kp(){var e=O.A;return O.A=$m,e}function Js(){Me=4,Na||(ue&4194048)!==ue&&jt.current!==null||(In=!0),(Ua&134217727)===0&&(hn&134217727)===0||Se===null||Ba(Se,ue,kt,!1)}function Ps(e,t,a){var n=me;me|=2;var i=jp(),r=kp();(Se!==e||ue!==t)&&(Er=null,nl(e,t)),t=!1;var p=Me;e:do try{if(ge!==0&&ie!==null){var x=ie,S=ht;switch(ge){case 8:Ks(),p=6;break e;case 3:case 2:case 9:case 6:jt.current===null&&(t=!0);var M=ge;if(ge=0,ht=null,ll(e,x,S,M),a&&In){p=0;break e}break;default:M=ge,ge=0,ht=null,ll(e,x,S,M)}}Lm(),p=Me;break}catch(U){Ep(e,U)}while(!0);return t&&e.shellSuspendCounter++,ta=sn=null,me=n,O.H=i,O.A=r,ie===null&&(Se=null,ue=0,Zi()),p}function Lm(){for(;ie!==null;)Tp(ie)}function Hm(e,t){var a=me;me|=2;var n=jp(),i=kp();Se!==e||ue!==t?(Er=null,zr=ot()+500,nl(e,t)):In=zl(e,t);e:do try{if(ge!==0&&ie!==null){t=ie;var r=ht;t:switch(ge){case 1:ge=0,ht=null,ll(e,t,r,1);break;case 2:case 9:if(Bd(r)){ge=0,ht=null,Ap(t);break}t=function(){ge!==2&&ge!==9||Se!==e||(ge=7),qt(e)},r.then(t,t);break e;case 3:ge=7;break e;case 4:ge=5;break e;case 7:Bd(r)?(ge=0,ht=null,Ap(t)):(ge=0,ht=null,ll(e,t,r,7));break;case 5:var p=null;switch(ie.tag){case 26:p=ie.memoizedState;case 5:case 27:var x=ie;if(!p||ch(p)){ge=0,ht=null;var S=x.sibling;if(S!==null)ie=S;else{var M=x.return;M!==null?(ie=M,kr(M)):ie=null}break t}}ge=0,ht=null,ll(e,t,r,5);break;case 6:ge=0,ht=null,ll(e,t,r,6);break;case 8:Ks(),Me=6;break e;default:throw Error(c(462))}}Ym();break}catch(U){Ep(e,U)}while(!0);return ta=sn=null,O.H=n,O.A=i,me=a,ie!==null?0:(Se=null,ue=0,Zi(),Me)}function Ym(){for(;ie!==null&&!Di();)Tp(ie)}function Tp(e){var t=ep(e.alternate,e,ca);e.memoizedProps=e.pendingProps,t===null?kr(e):ie=t}function Ap(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Kf(a,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=Kf(a,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:ds(t);default:ap(a,t),t=ie=Ad(t,ca),t=ep(a,t,ca)}e.memoizedProps=e.pendingProps,t===null?kr(e):ie=t}function ll(e,t,a,n){ta=sn=null,ds(t),Jn=null,Wl=0;var i=t.return;try{if(Rm(e,i,t,a,ue)){Me=1,gr(e,wt(a,e.current)),ie=null;return}}catch(r){if(i!==null)throw ie=i,r;Me=1,gr(e,wt(a,e.current)),ie=null;return}t.flags&32768?(xe||n===1?e=!0:In||(ue&536870912)!==0?e=!1:(Na=e=!0,(n===2||n===9||n===3||n===6)&&(n=jt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Mp(t,e)):kr(t)}function kr(e){var t=e;do{if((t.flags&32768)!==0){Mp(t,Na);return}e=t.return;var a=Cm(t.alternate,t,ca);if(a!==null){ie=a;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);Me===0&&(Me=5)}function Mp(e,t){do{var a=Om(e.alternate,e);if(a!==null){a.flags&=32767,ie=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=a}while(e!==null);Me=6,ie=null}function Rp(e,t,a,n,i,r,p,x,S){e.cancelPendingCommit=null;do Tr();while(Ke!==0);if((me&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(r=t.lanes|t.childLanes,r|=Ho,yx(e,a,r,p,x,S),e===Se&&(ie=Se=null,ue=0),tl=t,_a=e,al=a,Qs=r,Vs=i,vp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Qm(En,function(){return Up(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=O.T,O.T=null,i=q.p,q.p=2,p=me,me|=4;try{Nm(e,t,a)}finally{me=p,q.p=i,O.T=n}}Ke=1,Dp(),Cp(),Op()}}function Dp(){if(Ke===1){Ke=0;var e=_a,t=tl,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var n=q.p;q.p=2;var i=me;me|=4;try{pp(t,e);var r=sc,p=bd(e.containerInfo),x=r.focusedElem,S=r.selectionRange;if(p!==x&&x&&x.ownerDocument&&gd(x.ownerDocument.documentElement,x)){if(S!==null&&Uo(x)){var M=S.start,U=S.end;if(U===void 0&&(U=M),"selectionStart"in x)x.selectionStart=M,x.selectionEnd=Math.min(U,x.value.length);else{var B=x.ownerDocument||document,R=B&&B.defaultView||window;if(R.getSelection){var D=R.getSelection(),W=x.textContent.length,J=Math.min(S.start,W),ve=S.end===void 0?J:Math.min(S.end,W);!D.extend&&J>ve&&(p=ve,ve=J,J=p);var k=md(x,J),j=md(x,ve);if(k&&j&&(D.rangeCount!==1||D.anchorNode!==k.node||D.anchorOffset!==k.offset||D.focusNode!==j.node||D.focusOffset!==j.offset)){var A=B.createRange();A.setStart(k.node,k.offset),D.removeAllRanges(),J>ve?(D.addRange(A),D.extend(j.node,j.offset)):(A.setEnd(j.node,j.offset),D.addRange(A))}}}}for(B=[],D=x;D=D.parentNode;)D.nodeType===1&&B.push({element:D,left:D.scrollLeft,top:D.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<B.length;x++){var _=B[x];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}Lr=!!oc,sc=oc=null}finally{me=i,q.p=n,O.T=a}}e.current=t,Ke=2}}function Cp(){if(Ke===2){Ke=0;var e=_a,t=tl,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var n=q.p;q.p=2;var i=me;me|=4;try{cp(e,t.alternate,t)}finally{me=i,q.p=n,O.T=a}}Ke=3}}function Op(){if(Ke===4||Ke===3){Ke=0,Sn();var e=_a,t=tl,a=al,n=vp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ke=5:(Ke=0,tl=_a=null,Np(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&($a=null),ho(a),t=t.stateNode,st&&typeof st.onCommitFiberRoot=="function")try{st.onCommitFiberRoot(Sl,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=O.T,i=q.p,q.p=2,O.T=null;try{for(var r=e.onRecoverableError,p=0;p<n.length;p++){var x=n[p];r(x.value,{componentStack:x.stack})}}finally{O.T=t,q.p=i}}(al&3)!==0&&Tr(),qt(e),i=e.pendingLanes,(a&4194090)!==0&&(i&42)!==0?e===Zs?ri++:(ri=0,Zs=e):ri=0,oi(0)}}function Np(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hl(t)))}function Tr(e){return Dp(),Cp(),Op(),Up()}function Up(){if(Ke!==5)return!1;var e=_a,t=Qs;Qs=0;var a=ho(al),n=O.T,i=q.p;try{q.p=32>a?32:a,O.T=null,a=Vs,Vs=null;var r=_a,p=al;if(Ke=0,tl=_a=null,al=0,(me&6)!==0)throw Error(c(331));var x=me;if(me|=4,bp(r.current),xp(r,r.current,p,a),me=x,oi(0,!1),st&&typeof st.onPostCommitFiberRoot=="function")try{st.onPostCommitFiberRoot(Sl,r)}catch{}return!0}finally{q.p=i,O.T=n,Np(e,t)}}function $p(e,t,a){t=wt(a,t),t=js(e.stateNode,t,2),e=Ta(e,t,2),e!==null&&(El(e,2),qt(e))}function we(e,t,a){if(e.tag===3)$p(e,e,a);else for(;t!==null;){if(t.tag===3){$p(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&($a===null||!$a.has(n))){e=wt(a,e),a=Hf(2),n=Ta(t,a,2),n!==null&&(Yf(a,n,t,e),El(n,2),qt(n));break}}t=t.return}}function Ws(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new _m;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(Ys=!0,i.add(a),e=qm.bind(null,e,t,a),t.then(e,e))}function qm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Se===e&&(ue&a)===a&&(Me===4||Me===3&&(ue&62914560)===ue&&300>ot()-Xs?(me&2)===0&&nl(e,0):qs|=a,el===ue&&(el=0)),qt(e)}function _p(e,t){t===0&&(t=Cu()),e=Ln(e,t),e!==null&&(El(e,t),qt(e))}function Gm(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),_p(e,a)}function Xm(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),_p(e,a)}function Qm(e,t){return wn(e,t)}var Ar=null,il=null,Fs=!1,Mr=!1,Is=!1,xn=0;function qt(e){e!==il&&e.next===null&&(il===null?Ar=il=e:il=il.next=e),Mr=!0,Fs||(Fs=!0,Zm())}function oi(e,t){if(!Is&&Mr){Is=!0;do for(var a=!1,n=Ar;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var r=0;else{var p=n.suspendedLanes,x=n.pingedLanes;r=(1<<31-ct(42|e)+1)-1,r&=i&~(p&~x),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Yp(n,r))}else r=ue,r=Ui(n,n===Se?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||zl(n,r)||(a=!0,Yp(n,r));n=n.next}while(a);Is=!1}}function Vm(){Bp()}function Bp(){Mr=Fs=!1;var e=0;xn!==0&&(tg()&&(e=xn),xn=0);for(var t=ot(),a=null,n=Ar;n!==null;){var i=n.next,r=Lp(n,t);r===0?(n.next=null,a===null?Ar=i:a.next=i,i===null&&(il=a)):(a=n,(e!==0||(r&3)!==0)&&(Mr=!0)),n=i}oi(e)}function Lp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var p=31-ct(r),x=1<<p,S=i[p];S===-1?((x&a)===0||(x&n)!==0)&&(i[p]=bx(x,t)):S<=t&&(e.expiredLanes|=x),r&=~x}if(t=Se,a=ue,a=Ui(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(ge===2||ge===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&bt(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||zl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&bt(n),ho(a)){case 2:case 8:a=wl;break;case 32:a=En;break;case 268435456:a=Pa;break;default:a=En}return n=Hp.bind(null,e),a=wn(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&bt(n),e.callbackPriority=2,e.callbackNode=null,2}function Hp(e,t){if(Ke!==0&&Ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Tr()&&e.callbackNode!==a)return null;var n=ue;return n=Ui(e,e===Se?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Sp(e,n,t),Lp(e,ot()),e.callbackNode!=null&&e.callbackNode===a?Hp.bind(null,e):null)}function Yp(e,t){if(Tr())return null;Sp(e,t,!0)}function Zm(){ng(function(){(me&6)!==0?wn(Ci,Vm):Bp()})}function ec(){return xn===0&&(xn=Du()),xn}function qp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hi(""+e)}function Gp(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Km(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var r=qp((i[et]||null).action),p=n.submitter;p&&(t=(t=p[et]||null)?qp(t.formAction):p.getAttribute("formAction"),t!==null&&(r=t,p=null));var x=new Xi("action","action",null,n,i);e.push({event:x,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(xn!==0){var S=p?Gp(i,p):new FormData(i);vs(a,{pending:!0,data:S,method:i.method,action:r},null,S)}}else typeof r=="function"&&(x.preventDefault(),S=p?Gp(i,p):new FormData(i),vs(a,{pending:!0,data:S,method:i.method,action:r},r,S))},currentTarget:i}]})}}for(var tc=0;tc<Lo.length;tc++){var ac=Lo[tc],Jm=ac.toLowerCase(),Pm=ac[0].toUpperCase()+ac.slice(1);Dt(Jm,"on"+Pm)}Dt(wd,"onAnimationEnd"),Dt(Sd,"onAnimationIteration"),Dt(zd,"onAnimationStart"),Dt("dblclick","onDoubleClick"),Dt("focusin","onFocus"),Dt("focusout","onBlur"),Dt(pm,"onTransitionRun"),Dt(hm,"onTransitionStart"),Dt(xm,"onTransitionCancel"),Dt(Ed,"onTransitionEnd"),Mn("onMouseEnter",["mouseout","mouseover"]),Mn("onMouseLeave",["mouseout","mouseover"]),Mn("onPointerEnter",["pointerout","pointerover"]),Mn("onPointerLeave",["pointerout","pointerover"]),Fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Fa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var si="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si));function Xp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var p=n.length-1;0<=p;p--){var x=n[p],S=x.instance,M=x.currentTarget;if(x=x.listener,S!==r&&i.isPropagationStopped())break e;r=x,i.currentTarget=M;try{r(i)}catch(U){mr(U)}i.currentTarget=null,r=S}else for(p=0;p<n.length;p++){if(x=n[p],S=x.instance,M=x.currentTarget,x=x.listener,S!==r&&i.isPropagationStopped())break e;r=x,i.currentTarget=M;try{r(i)}catch(U){mr(U)}i.currentTarget=null,r=S}}}}function re(e,t){var a=t[xo];a===void 0&&(a=t[xo]=new Set);var n=e+"__bubble";a.has(n)||(Qp(t,e,2,!1),a.add(n))}function nc(e,t,a){var n=0;t&&(n|=4),Qp(a,e,n,t)}var Rr="_reactListening"+Math.random().toString(36).slice(2);function lc(e){if(!e[Rr]){e[Rr]=!0,_u.forEach(function(a){a!=="selectionchange"&&(Wm.has(a)||nc(a,!1,e),nc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Rr]||(t[Rr]=!0,nc("selectionchange",!1,t))}}function Qp(e,t,a,n){switch(xh(t)){case 2:var i=Eg;break;case 8:i=jg;break;default:i=bc}a=i.bind(null,t,a,e),i=void 0,!ko||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function ic(e,t,a,n,i){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var p=n.tag;if(p===3||p===4){var x=n.stateNode.containerInfo;if(x===i)break;if(p===4)for(p=n.return;p!==null;){var S=p.tag;if((S===3||S===4)&&p.stateNode.containerInfo===i)return;p=p.return}for(;x!==null;){if(p=kn(x),p===null)return;if(S=p.tag,S===5||S===6||S===26||S===27){n=r=p;continue e}x=x.parentNode}}n=n.return}Wu(function(){var M=r,U=Eo(a),B=[];e:{var R=jd.get(e);if(R!==void 0){var D=Xi,W=e;switch(e){case"keypress":if(qi(a)===0)break e;case"keydown":case"keyup":D=Qx;break;case"focusin":W="focus",D=Ro;break;case"focusout":W="blur",D=Ro;break;case"beforeblur":case"afterblur":D=Ro;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=ed;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=Ox;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=Kx;break;case wd:case Sd:case zd:D=$x;break;case Ed:D=Px;break;case"scroll":case"scrollend":D=Dx;break;case"wheel":D=Fx;break;case"copy":case"cut":case"paste":D=Bx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=ad;break;case"toggle":case"beforetoggle":D=em}var J=(t&4)!==0,ve=!J&&(e==="scroll"||e==="scrollend"),k=J?R!==null?R+"Capture":null:R;J=[];for(var j=M,A;j!==null;){var _=j;if(A=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||A===null||k===null||(_=Tl(j,k),_!=null&&J.push(ci(j,_,A))),ve)break;j=j.return}0<J.length&&(R=new D(R,W,null,a,U),B.push({event:R,listeners:J}))}}if((t&7)===0){e:{if(R=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",R&&a!==zo&&(W=a.relatedTarget||a.fromElement)&&(kn(W)||W[jn]))break e;if((D||R)&&(R=U.window===U?U:(R=U.ownerDocument)?R.defaultView||R.parentWindow:window,D?(W=a.relatedTarget||a.toElement,D=M,W=W?kn(W):null,W!==null&&(ve=h(W),J=W.tag,W!==ve||J!==5&&J!==27&&J!==6)&&(W=null)):(D=null,W=M),D!==W)){if(J=ed,_="onMouseLeave",k="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(J=ad,_="onPointerLeave",k="onPointerEnter",j="pointer"),ve=D==null?R:kl(D),A=W==null?R:kl(W),R=new J(_,j+"leave",D,a,U),R.target=ve,R.relatedTarget=A,_=null,kn(U)===M&&(J=new J(k,j+"enter",W,a,U),J.target=A,J.relatedTarget=ve,_=J),ve=_,D&&W)t:{for(J=D,k=W,j=0,A=J;A;A=rl(A))j++;for(A=0,_=k;_;_=rl(_))A++;for(;0<j-A;)J=rl(J),j--;for(;0<A-j;)k=rl(k),A--;for(;j--;){if(J===k||k!==null&&J===k.alternate)break t;J=rl(J),k=rl(k)}J=null}else J=null;D!==null&&Vp(B,R,D,J,!1),W!==null&&ve!==null&&Vp(B,ve,W,J,!0)}}e:{if(R=M?kl(M):window,D=R.nodeName&&R.nodeName.toLowerCase(),D==="select"||D==="input"&&R.type==="file")var X=ud;else if(sd(R))if(dd)X=um;else{X=sm;var le=om}else D=R.nodeName,!D||D.toLowerCase()!=="input"||R.type!=="checkbox"&&R.type!=="radio"?M&&So(M.elementType)&&(X=ud):X=cm;if(X&&(X=X(e,M))){cd(B,X,a,U);break e}le&&le(e,R,M),e==="focusout"&&M&&R.type==="number"&&M.memoizedProps.value!=null&&wo(R,"number",R.value)}switch(le=M?kl(M):window,e){case"focusin":(sd(le)||le.contentEditable==="true")&&($n=le,$o=M,Ul=null);break;case"focusout":Ul=$o=$n=null;break;case"mousedown":_o=!0;break;case"contextmenu":case"mouseup":case"dragend":_o=!1,yd(B,a,U);break;case"selectionchange":if(fm)break;case"keydown":case"keyup":yd(B,a,U)}var Z;if(Co)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Un?rd(e,a)&&(P="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(P="onCompositionStart");P&&(nd&&a.locale!=="ko"&&(Un||P!=="onCompositionStart"?P==="onCompositionEnd"&&Un&&(Z=Fu()):(za=U,To="value"in za?za.value:za.textContent,Un=!0)),le=Dr(M,P),0<le.length&&(P=new td(P,e,null,a,U),B.push({event:P,listeners:le}),Z?P.data=Z:(Z=od(a),Z!==null&&(P.data=Z)))),(Z=am?nm(e,a):lm(e,a))&&(P=Dr(M,"onBeforeInput"),0<P.length&&(le=new td("onBeforeInput","beforeinput",null,a,U),B.push({event:le,listeners:P}),le.data=Z)),Km(B,e,M,a,U)}Xp(B,t)})}function ci(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Dr(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Tl(e,a),i!=null&&n.unshift(ci(e,i,r)),i=Tl(e,t),i!=null&&n.push(ci(e,i,r))),e.tag===3)return n;e=e.return}return[]}function rl(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Vp(e,t,a,n,i){for(var r=t._reactName,p=[];a!==null&&a!==n;){var x=a,S=x.alternate,M=x.stateNode;if(x=x.tag,S!==null&&S===n)break;x!==5&&x!==26&&x!==27||M===null||(S=M,i?(M=Tl(a,r),M!=null&&p.unshift(ci(a,M,S))):i||(M=Tl(a,r),M!=null&&p.push(ci(a,M,S)))),a=a.return}p.length!==0&&e.push({event:t,listeners:p})}var Fm=/\r\n?/g,Im=/\u0000|\uFFFD/g;function Zp(e){return(typeof e=="string"?e:""+e).replace(Fm,`
`).replace(Im,"")}function Kp(e,t){return t=Zp(t),Zp(e)===t}function Cr(){}function ye(e,t,a,n,i,r){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Cn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Cn(e,""+n);break;case"className":_i(e,"class",n);break;case"tabIndex":_i(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":_i(e,a,n);break;case"style":Ju(e,n,r);break;case"data":if(t!=="object"){_i(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Hi(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ye(e,t,"name",i.name,i,null),ye(e,t,"formEncType",i.formEncType,i,null),ye(e,t,"formMethod",i.formMethod,i,null),ye(e,t,"formTarget",i.formTarget,i,null)):(ye(e,t,"encType",i.encType,i,null),ye(e,t,"method",i.method,i,null),ye(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Hi(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Cr);break;case"onScroll":n!=null&&re("scroll",e);break;case"onScrollEnd":n!=null&&re("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Hi(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":re("beforetoggle",e),re("toggle",e),$i(e,"popover",n);break;case"xlinkActuate":Pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Pt(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Pt(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Pt(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Pt(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":$i(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Mx.get(a)||a,$i(e,a,n))}}function rc(e,t,a,n,i,r){switch(a){case"style":Ju(e,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?Cn(e,n):(typeof n=="number"||typeof n=="bigint")&&Cn(e,""+n);break;case"onScroll":n!=null&&re("scroll",e);break;case"onScrollEnd":n!=null&&re("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Cr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Bu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),r=e[et]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,i),typeof n=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):$i(e,a,n)}}}function Je(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":re("error",e),re("load",e);var n=!1,i=!1,r;for(r in a)if(a.hasOwnProperty(r)){var p=a[r];if(p!=null)switch(r){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ye(e,t,r,p,a,null)}}i&&ye(e,t,"srcSet",a.srcSet,a,null),n&&ye(e,t,"src",a.src,a,null);return;case"input":re("invalid",e);var x=r=p=i=null,S=null,M=null;for(n in a)if(a.hasOwnProperty(n)){var U=a[n];if(U!=null)switch(n){case"name":i=U;break;case"type":p=U;break;case"checked":S=U;break;case"defaultChecked":M=U;break;case"value":r=U;break;case"defaultValue":x=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(c(137,t));break;default:ye(e,t,n,U,a,null)}}Qu(e,r,x,S,M,p,i,!1),Bi(e);return;case"select":re("invalid",e),n=p=r=null;for(i in a)if(a.hasOwnProperty(i)&&(x=a[i],x!=null))switch(i){case"value":r=x;break;case"defaultValue":p=x;break;case"multiple":n=x;default:ye(e,t,i,x,a,null)}t=r,a=p,e.multiple=!!n,t!=null?Dn(e,!!n,t,!1):a!=null&&Dn(e,!!n,a,!0);return;case"textarea":re("invalid",e),r=i=n=null;for(p in a)if(a.hasOwnProperty(p)&&(x=a[p],x!=null))switch(p){case"value":n=x;break;case"defaultValue":i=x;break;case"children":r=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(c(91));break;default:ye(e,t,p,x,a,null)}Zu(e,n,i,r),Bi(e);return;case"option":for(S in a)if(a.hasOwnProperty(S)&&(n=a[S],n!=null))switch(S){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:ye(e,t,S,n,a,null)}return;case"dialog":re("beforetoggle",e),re("toggle",e),re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(n=0;n<si.length;n++)re(si[n],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(M in a)if(a.hasOwnProperty(M)&&(n=a[M],n!=null))switch(M){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ye(e,t,M,n,a,null)}return;default:if(So(t)){for(U in a)a.hasOwnProperty(U)&&(n=a[U],n!==void 0&&rc(e,t,U,n,a,void 0));return}}for(x in a)a.hasOwnProperty(x)&&(n=a[x],n!=null&&ye(e,t,x,n,a,null))}function eg(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,p=null,x=null,S=null,M=null,U=null;for(D in a){var B=a[D];if(a.hasOwnProperty(D)&&B!=null)switch(D){case"checked":break;case"value":break;case"defaultValue":S=B;default:n.hasOwnProperty(D)||ye(e,t,D,null,n,B)}}for(var R in n){var D=n[R];if(B=a[R],n.hasOwnProperty(R)&&(D!=null||B!=null))switch(R){case"type":r=D;break;case"name":i=D;break;case"checked":M=D;break;case"defaultChecked":U=D;break;case"value":p=D;break;case"defaultValue":x=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(c(137,t));break;default:D!==B&&ye(e,t,R,D,n,B)}}vo(e,p,x,S,M,U,r,i);return;case"select":D=p=x=R=null;for(r in a)if(S=a[r],a.hasOwnProperty(r)&&S!=null)switch(r){case"value":break;case"multiple":D=S;default:n.hasOwnProperty(r)||ye(e,t,r,null,n,S)}for(i in n)if(r=n[i],S=a[i],n.hasOwnProperty(i)&&(r!=null||S!=null))switch(i){case"value":R=r;break;case"defaultValue":x=r;break;case"multiple":p=r;default:r!==S&&ye(e,t,i,r,n,S)}t=x,a=p,n=D,R!=null?Dn(e,!!a,R,!1):!!n!=!!a&&(t!=null?Dn(e,!!a,t,!0):Dn(e,!!a,a?[]:"",!1));return;case"textarea":D=R=null;for(x in a)if(i=a[x],a.hasOwnProperty(x)&&i!=null&&!n.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:ye(e,t,x,null,n,i)}for(p in n)if(i=n[p],r=a[p],n.hasOwnProperty(p)&&(i!=null||r!=null))switch(p){case"value":R=i;break;case"defaultValue":D=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(c(91));break;default:i!==r&&ye(e,t,p,i,n,r)}Vu(e,R,D);return;case"option":for(var W in a)if(R=a[W],a.hasOwnProperty(W)&&R!=null&&!n.hasOwnProperty(W))switch(W){case"selected":e.selected=!1;break;default:ye(e,t,W,null,n,R)}for(S in n)if(R=n[S],D=a[S],n.hasOwnProperty(S)&&R!==D&&(R!=null||D!=null))switch(S){case"selected":e.selected=R&&typeof R!="function"&&typeof R!="symbol";break;default:ye(e,t,S,R,n,D)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var J in a)R=a[J],a.hasOwnProperty(J)&&R!=null&&!n.hasOwnProperty(J)&&ye(e,t,J,null,n,R);for(M in n)if(R=n[M],D=a[M],n.hasOwnProperty(M)&&R!==D&&(R!=null||D!=null))switch(M){case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(c(137,t));break;default:ye(e,t,M,R,n,D)}return;default:if(So(t)){for(var ve in a)R=a[ve],a.hasOwnProperty(ve)&&R!==void 0&&!n.hasOwnProperty(ve)&&rc(e,t,ve,void 0,n,R);for(U in n)R=n[U],D=a[U],!n.hasOwnProperty(U)||R===D||R===void 0&&D===void 0||rc(e,t,U,R,n,D);return}}for(var k in a)R=a[k],a.hasOwnProperty(k)&&R!=null&&!n.hasOwnProperty(k)&&ye(e,t,k,null,n,R);for(B in n)R=n[B],D=a[B],!n.hasOwnProperty(B)||R===D||R==null&&D==null||ye(e,t,B,R,n,D)}var oc=null,sc=null;function Or(e){return e.nodeType===9?e:e.ownerDocument}function Jp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Pp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function cc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var uc=null;function tg(){var e=window.event;return e&&e.type==="popstate"?e===uc?!1:(uc=e,!0):(uc=null,!1)}var Wp=typeof setTimeout=="function"?setTimeout:void 0,ag=typeof clearTimeout=="function"?clearTimeout:void 0,Fp=typeof Promise=="function"?Promise:void 0,ng=typeof queueMicrotask=="function"?queueMicrotask:typeof Fp<"u"?function(e){return Fp.resolve(null).then(e).catch(lg)}:Wp;function lg(e){setTimeout(function(){throw e})}function La(e){return e==="head"}function Ip(e,t){var a=t,n=0,i=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(0<n&&8>n){a=n;var p=e.ownerDocument;if(a&1&&ui(p.documentElement),a&2&&ui(p.body),a&4)for(a=p.head,ui(a),p=a.firstChild;p;){var x=p.nextSibling,S=p.nodeName;p[jl]||S==="SCRIPT"||S==="STYLE"||S==="LINK"&&p.rel.toLowerCase()==="stylesheet"||a.removeChild(p),p=x}}if(i===0){e.removeChild(r),bi(t);return}i--}else a==="$"||a==="$?"||a==="$!"?i++:n=a.charCodeAt(0)-48;else n=0;a=r}while(a);bi(t)}function dc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":dc(a),mo(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ig(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[jl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function rg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ot(e.nextSibling),e===null))return null;return e}function fc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function og(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var pc=null;function eh(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function th(e,t,a){switch(t=Or(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function ui(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);mo(e)}var Tt=new Map,ah=new Set;function Nr(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ua=q.d;q.d={f:sg,r:cg,D:ug,C:dg,L:fg,m:pg,X:xg,S:hg,M:mg};function sg(){var e=ua.f(),t=jr();return e||t}function cg(e){var t=Tn(e);t!==null&&t.tag===5&&t.type==="form"?Sf(t):ua.r(e)}var ol=typeof document>"u"?null:document;function nh(e,t,a){var n=ol;if(n&&typeof t=="string"&&t){var i=vt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),ah.has(i)||(ah.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),Je(t,"link",e),Ge(t),n.head.appendChild(t)))}}function ug(e){ua.D(e),nh("dns-prefetch",e,null)}function dg(e,t){ua.C(e,t),nh("preconnect",e,t)}function fg(e,t,a){ua.L(e,t,a);var n=ol;if(n&&e&&t){var i='link[rel="preload"][as="'+vt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+vt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+vt(a.imageSizes)+'"]')):i+='[href="'+vt(e)+'"]';var r=i;switch(t){case"style":r=sl(e);break;case"script":r=cl(e)}Tt.has(r)||(e=b({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Tt.set(r,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(di(r))||t==="script"&&n.querySelector(fi(r))||(t=n.createElement("link"),Je(t,"link",e),Ge(t),n.head.appendChild(t)))}}function pg(e,t){ua.m(e,t);var a=ol;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+vt(n)+'"][href="'+vt(e)+'"]',r=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=cl(e)}if(!Tt.has(r)&&(e=b({rel:"modulepreload",href:e},t),Tt.set(r,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fi(r)))return}n=a.createElement("link"),Je(n,"link",e),Ge(n),a.head.appendChild(n)}}}function hg(e,t,a){ua.S(e,t,a);var n=ol;if(n&&e){var i=An(n).hoistableStyles,r=sl(e);t=t||"default";var p=i.get(r);if(!p){var x={loading:0,preload:null};if(p=n.querySelector(di(r)))x.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Tt.get(r))&&hc(e,a);var S=p=n.createElement("link");Ge(S),Je(S,"link",e),S._p=new Promise(function(M,U){S.onload=M,S.onerror=U}),S.addEventListener("load",function(){x.loading|=1}),S.addEventListener("error",function(){x.loading|=2}),x.loading|=4,Ur(p,t,n)}p={type:"stylesheet",instance:p,count:1,state:x},i.set(r,p)}}}function xg(e,t){ua.X(e,t);var a=ol;if(a&&e){var n=An(a).hoistableScripts,i=cl(e),r=n.get(i);r||(r=a.querySelector(fi(i)),r||(e=b({src:e,async:!0},t),(t=Tt.get(i))&&xc(e,t),r=a.createElement("script"),Ge(r),Je(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function mg(e,t){ua.M(e,t);var a=ol;if(a&&e){var n=An(a).hoistableScripts,i=cl(e),r=n.get(i);r||(r=a.querySelector(fi(i)),r||(e=b({src:e,async:!0,type:"module"},t),(t=Tt.get(i))&&xc(e,t),r=a.createElement("script"),Ge(r),Je(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function lh(e,t,a,n){var i=(i=$t.current)?Nr(i):null;if(!i)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=sl(a.href),a=An(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=sl(a.href);var r=An(i).hoistableStyles,p=r.get(e);if(p||(i=i.ownerDocument||i,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,p),(r=i.querySelector(di(e)))&&!r._p&&(p.instance=r,p.state.loading=5),Tt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Tt.set(e,a),r||gg(i,e,a,p.state))),t&&n===null)throw Error(c(528,""));return p}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=cl(a),a=An(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function sl(e){return'href="'+vt(e)+'"'}function di(e){return'link[rel="stylesheet"]['+e+"]"}function ih(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function gg(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Je(t,"link",a),Ge(t),e.head.appendChild(t))}function cl(e){return'[src="'+vt(e)+'"]'}function fi(e){return"script[async]"+e}function rh(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+vt(a.href)+'"]');if(n)return t.instance=n,Ge(n),n;var i=b({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Ge(n),Je(n,"style",i),Ur(n,a.precedence,e),t.instance=n;case"stylesheet":i=sl(a.href);var r=e.querySelector(di(i));if(r)return t.state.loading|=4,t.instance=r,Ge(r),r;n=ih(a),(i=Tt.get(i))&&hc(n,i),r=(e.ownerDocument||e).createElement("link"),Ge(r);var p=r;return p._p=new Promise(function(x,S){p.onload=x,p.onerror=S}),Je(r,"link",n),t.state.loading|=4,Ur(r,a.precedence,e),t.instance=r;case"script":return r=cl(a.src),(i=e.querySelector(fi(r)))?(t.instance=i,Ge(i),i):(n=a,(i=Tt.get(r))&&(n=b({},a),xc(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),Ge(i),Je(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Ur(n,a.precedence,e));return t.instance}function Ur(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,r=i,p=0;p<n.length;p++){var x=n[p];if(x.dataset.precedence===t)r=x;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function hc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function xc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var $r=null;function oh(e,t,a){if($r===null){var n=new Map,i=$r=new Map;i.set(a,n)}else i=$r,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var r=a[i];if(!(r[jl]||r[Pe]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var p=r.getAttribute(t)||"";p=e+p;var x=n.get(p);x?x.push(r):n.set(p,[r])}}return n}function sh(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function bg(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ch(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var pi=null;function yg(){}function vg(e,t,a){if(pi===null)throw Error(c(475));var n=pi;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=sl(a.href),r=e.querySelector(di(i));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=_r.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,Ge(r);return}r=e.ownerDocument||e,a=ih(a),(i=Tt.get(i))&&hc(a,i),r=r.createElement("link"),Ge(r);var p=r;p._p=new Promise(function(x,S){p.onload=x,p.onerror=S}),Je(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=_r.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}function wg(){if(pi===null)throw Error(c(475));var e=pi;return e.stylesheets&&e.count===0&&mc(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&mc(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function _r(){if(this.count--,this.count===0){if(this.stylesheets)mc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Br=null;function mc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Br=new Map,t.forEach(Sg,e),Br=null,_r.call(e))}function Sg(e,t){if(!(t.state.loading&4)){var a=Br.get(e);if(a)var n=a.get(null);else{a=new Map,Br.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var p=i[r];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(a.set(p.dataset.precedence,p),n=p)}n&&a.set(null,n)}i=t.instance,p=i.getAttribute("data-precedence"),r=a.get(p)||n,r===n&&a.set(null,i),a.set(p,i),this.count++,n=_r.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var hi={$$typeof:Y,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function zg(e,t,a,n,i,r,p,x){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fo(0),this.hiddenUpdates=fo(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=x,this.incompleteTransitions=new Map}function uh(e,t,a,n,i,r,p,x,S,M,U,B){return e=new zg(e,t,a,p,x,S,M,B),t=1,r===!0&&(t|=24),r=dt(3,null,null,t),e.current=r,r.stateNode=e,t=Wo(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},ts(r),e}function dh(e){return e?(e=Hn,e):Hn}function fh(e,t,a,n,i,r){i=dh(i),n.context===null?n.context=i:n.pendingContext=i,n=ka(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=Ta(e,n,t),a!==null&&(mt(a,e,t),Xl(a,e,t))}function ph(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function gc(e,t){ph(e,t),(e=e.alternate)&&ph(e,t)}function hh(e){if(e.tag===13){var t=Ln(e,67108864);t!==null&&mt(t,e,67108864),gc(e,67108864)}}var Lr=!0;function Eg(e,t,a,n){var i=O.T;O.T=null;var r=q.p;try{q.p=2,bc(e,t,a,n)}finally{q.p=r,O.T=i}}function jg(e,t,a,n){var i=O.T;O.T=null;var r=q.p;try{q.p=8,bc(e,t,a,n)}finally{q.p=r,O.T=i}}function bc(e,t,a,n){if(Lr){var i=yc(n);if(i===null)ic(e,t,n,Hr,a),mh(e,n);else if(Tg(i,e,t,a,n))n.stopPropagation();else if(mh(e,n),t&4&&-1<kg.indexOf(e)){for(;i!==null;){var r=Tn(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var p=Wa(r.pendingLanes);if(p!==0){var x=r;for(x.pendingLanes|=2,x.entangledLanes|=2;p;){var S=1<<31-ct(p);x.entanglements[1]|=S,p&=~S}qt(r),(me&6)===0&&(zr=ot()+500,oi(0))}}break;case 13:x=Ln(r,2),x!==null&&mt(x,r,2),jr(),gc(r,2)}if(r=yc(n),r===null&&ic(e,t,n,Hr,a),r===i)break;i=r}i!==null&&n.stopPropagation()}else ic(e,t,n,null,a)}}function yc(e){return e=Eo(e),vc(e)}var Hr=null;function vc(e){if(Hr=null,e=kn(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hr=e,null}function xh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zn()){case Ci:return 2;case wl:return 8;case En:case qe:return 32;case Pa:return 268435456;default:return 32}default:return 32}}var wc=!1,Ha=null,Ya=null,qa=null,xi=new Map,mi=new Map,Ga=[],kg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function mh(e,t){switch(e){case"focusin":case"focusout":Ha=null;break;case"dragenter":case"dragleave":Ya=null;break;case"mouseover":case"mouseout":qa=null;break;case"pointerover":case"pointerout":xi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mi.delete(t.pointerId)}}function gi(e,t,a,n,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[i]},t!==null&&(t=Tn(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tg(e,t,a,n,i){switch(t){case"focusin":return Ha=gi(Ha,e,t,a,n,i),!0;case"dragenter":return Ya=gi(Ya,e,t,a,n,i),!0;case"mouseover":return qa=gi(qa,e,t,a,n,i),!0;case"pointerover":var r=i.pointerId;return xi.set(r,gi(xi.get(r)||null,e,t,a,n,i)),!0;case"gotpointercapture":return r=i.pointerId,mi.set(r,gi(mi.get(r)||null,e,t,a,n,i)),!0}return!1}function gh(e){var t=kn(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,vx(e.priority,function(){if(a.tag===13){var n=xt();n=po(n);var i=Ln(a,n);i!==null&&mt(i,a,n),gc(a,n)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=yc(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);zo=n,a.target.dispatchEvent(n),zo=null}else return t=Tn(a),t!==null&&hh(t),e.blockedOn=a,!1;t.shift()}return!0}function bh(e,t,a){Yr(e)&&a.delete(t)}function Ag(){wc=!1,Ha!==null&&Yr(Ha)&&(Ha=null),Ya!==null&&Yr(Ya)&&(Ya=null),qa!==null&&Yr(qa)&&(qa=null),xi.forEach(bh),mi.forEach(bh)}function qr(e,t){e.blockedOn===t&&(e.blockedOn=null,wc||(wc=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Ag)))}var Gr=null;function yh(e){Gr!==e&&(Gr=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){Gr===e&&(Gr=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(vc(n||a)===null)continue;break}var r=Tn(a);r!==null&&(e.splice(t,3),t-=3,vs(r,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function bi(e){function t(S){return qr(S,e)}Ha!==null&&qr(Ha,e),Ya!==null&&qr(Ya,e),qa!==null&&qr(qa,e),xi.forEach(t),mi.forEach(t);for(var a=0;a<Ga.length;a++){var n=Ga[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ga.length&&(a=Ga[0],a.blockedOn===null);)gh(a),a.blockedOn===null&&Ga.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],r=a[n+1],p=i[et]||null;if(typeof r=="function")p||yh(a);else if(p){var x=null;if(r&&r.hasAttribute("formAction")){if(i=r,p=r[et]||null)x=p.formAction;else if(vc(i)!==null)continue}else x=p.action;typeof x=="function"?a[n+1]=x:(a.splice(n,3),n-=3),yh(a)}}}function Sc(e){this._internalRoot=e}Xr.prototype.render=Sc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=xt();fh(a,n,e,t,null,null)},Xr.prototype.unmount=Sc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fh(e.current,2,null,e,null,null),jr(),t[jn]=null}};function Xr(e){this._internalRoot=e}Xr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Uu();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ga.length&&t!==0&&t<Ga[a].priority;a++);Ga.splice(a,0,e),a===0&&gh(e)}};var vh=o.version;if(vh!=="19.1.1")throw Error(c(527,vh,"19.1.1"));q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=v(t),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var Mg={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qr.isDisabled&&Qr.supportsFiber)try{Sl=Qr.inject(Mg),st=Qr}catch{}}return wi.createRoot=function(e,t){if(!f(e))throw Error(c(299));var a=!1,n="",i=$f,r=_f,p=Bf,x=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(p=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(x=t.unstable_transitionCallbacks)),t=uh(e,1,!1,null,null,a,n,i,r,p,x,null),e[jn]=t.current,lc(e),new Sc(t)},wi.hydrateRoot=function(e,t,a){if(!f(e))throw Error(c(299));var n=!1,i="",r=$f,p=_f,x=Bf,S=null,M=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(x=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(S=a.unstable_transitionCallbacks),a.formState!==void 0&&(M=a.formState)),t=uh(e,1,!0,t,a??null,n,i,r,p,x,S,M),t.context=dh(null),a=t.current,n=xt(),n=po(n),i=ka(n),i.callback=null,Ta(a,i,n),a=n,t.current.lanes=a,El(t,a),qt(t),e[jn]=t.current,lc(e),new Xr(t)},wi.version="19.1.1",wi}var Th;function tb(){if(Th)return kc.exports;Th=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch{}}return l(),kc.exports=eb(),kc.exports}var ab=tb();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Ah="popstate";function nb(l={}){function o(c,f){let{pathname:h,search:g,hash:y}=c.location;return Xc("",{pathname:h,search:g,hash:y},f.state&&f.state.usr||null,f.state&&f.state.key||"default")}function s(c,f){return typeof f=="string"?f:ji(f)}return ib(o,s,null,l)}function ke(l,o){if(l===!1||l===null||typeof l>"u")throw new Error(o)}function Nt(l,o){if(!l)try{throw new Error(o)}catch{}}function lb(){return Math.random().toString(36).substring(2,10)}function Mh(l,o){return{usr:l.state,key:l.key,idx:o}}function Xc(l,o,s=null,c){return{pathname:typeof l=="string"?l:l.pathname,search:"",hash:"",...typeof o=="string"?ml(o):o,state:s,key:o&&o.key||c||lb()}}function ji({pathname:l="/",search:o="",hash:s=""}){return o&&o!=="?"&&(l+=o.charAt(0)==="?"?o:"?"+o),s&&s!=="#"&&(l+=s.charAt(0)==="#"?s:"#"+s),l}function ml(l){let o={};if(l){let s=l.indexOf("#");s>=0&&(o.hash=l.substring(s),l=l.substring(0,s));let c=l.indexOf("?");c>=0&&(o.search=l.substring(c),l=l.substring(0,c)),l&&(o.pathname=l)}return o}function ib(l,o,s,c={}){let{window:f=document.defaultView,v5Compat:h=!1}=c,g=f.history,y="POP",v=null,m=b();m==null&&(m=0,g.replaceState({...g.state,idx:m},""));function b(){return(g.state||{idx:null}).idx}function z(){y="POP";let $=b(),L=$==null?null:$-m;m=$,v&&v({action:y,location:H.location,delta:L})}function E($,L){y="PUSH";let N=Xc(H.location,$,L);m=b()+1;let Y=Mh(N,m),G=H.createHref(N);try{g.pushState(Y,"",G)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;f.location.assign(G)}h&&v&&v({action:y,location:H.location,delta:1})}function T($,L){y="REPLACE";let N=Xc(H.location,$,L);m=b();let Y=Mh(N,m),G=H.createHref(N);g.replaceState(Y,"",G),h&&v&&v({action:y,location:H.location,delta:0})}function C($){return rb($)}let H={get action(){return y},get location(){return l(f,g)},listen($){if(v)throw new Error("A history only accepts one active listener");return f.addEventListener(Ah,z),v=$,()=>{f.removeEventListener(Ah,z),v=null}},createHref($){return o(f,$)},createURL:C,encodeLocation($){let L=C($);return{pathname:L.pathname,search:L.search,hash:L.hash}},push:E,replace:T,go($){return g.go($)}};return H}function rb(l,o=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),ke(s,"No window.location.(origin|href) available to create URL");let c=typeof l=="string"?l:ji(l);return c=c.replace(/ $/,"%20"),!o&&c.startsWith("//")&&(c=s+c),new URL(c,s)}function o0(l,o,s="/"){return ob(l,o,s,!1)}function ob(l,o,s,c){let f=typeof o=="string"?ml(o):o,h=ga(f.pathname||"/",s);if(h==null)return null;let g=s0(l);sb(g);let y=null;for(let v=0;y==null&&v<g.length;++v){let m=yb(h);y=gb(g[v],m,c)}return y}function s0(l,o=[],s=[],c="",f=!1){let h=(g,y,v=f,m)=>{let b={relativePath:m===void 0?g.path||"":m,caseSensitive:g.caseSensitive===!0,childrenIndex:y,route:g};if(b.relativePath.startsWith("/")){if(!b.relativePath.startsWith(c)&&v)return;ke(b.relativePath.startsWith(c),`Absolute route path "${b.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),b.relativePath=b.relativePath.slice(c.length)}let z=ha([c,b.relativePath]),E=s.concat(b);g.children&&g.children.length>0&&(ke(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${z}".`),s0(g.children,o,E,z,v)),!(g.path==null&&!g.index)&&o.push({path:z,score:xb(z,g.index),routesMeta:E})};return l.forEach((g,y)=>{if(g.path===""||!g.path?.includes("?"))h(g,y);else for(let v of c0(g.path))h(g,y,!0,v)}),o}function c0(l){let o=l.split("/");if(o.length===0)return[];let[s,...c]=o,f=s.endsWith("?"),h=s.replace(/\?$/,"");if(c.length===0)return f?[h,""]:[h];let g=c0(c.join("/")),y=[];return y.push(...g.map(v=>v===""?h:[h,v].join("/"))),f&&y.push(...g),y.map(v=>l.startsWith("/")&&v===""?"/":v)}function sb(l){l.sort((o,s)=>o.score!==s.score?s.score-o.score:mb(o.routesMeta.map(c=>c.childrenIndex),s.routesMeta.map(c=>c.childrenIndex)))}var cb=/^:[\w-]+$/,ub=3,db=2,fb=1,pb=10,hb=-2,Rh=l=>l==="*";function xb(l,o){let s=l.split("/"),c=s.length;return s.some(Rh)&&(c+=hb),o&&(c+=db),s.filter(f=>!Rh(f)).reduce((f,h)=>f+(cb.test(h)?ub:h===""?fb:pb),c)}function mb(l,o){return l.length===o.length&&l.slice(0,-1).every((c,f)=>c===o[f])?l[l.length-1]-o[o.length-1]:0}function gb(l,o,s=!1){let{routesMeta:c}=l,f={},h="/",g=[];for(let y=0;y<c.length;++y){let v=c[y],m=y===c.length-1,b=h==="/"?o:o.slice(h.length)||"/",z=Ir({path:v.relativePath,caseSensitive:v.caseSensitive,end:m},b),E=v.route;if(!z&&m&&s&&!c[c.length-1].route.index&&(z=Ir({path:v.relativePath,caseSensitive:v.caseSensitive,end:!1},b)),!z)return null;Object.assign(f,z.params),g.push({params:f,pathname:ha([h,z.pathname]),pathnameBase:zb(ha([h,z.pathnameBase])),route:E}),z.pathnameBase!=="/"&&(h=ha([h,z.pathnameBase]))}return g}function Ir(l,o){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[s,c]=bb(l.path,l.caseSensitive,l.end),f=o.match(s);if(!f)return null;let h=f[0],g=h.replace(/(.)\/+$/,"$1"),y=f.slice(1);return{params:c.reduce((m,{paramName:b,isOptional:z},E)=>{if(b==="*"){let C=y[E]||"";g=h.slice(0,h.length-C.length).replace(/(.)\/+$/,"$1")}const T=y[E];return z&&!T?m[b]=void 0:m[b]=(T||"").replace(/%2F/g,"/"),m},{}),pathname:h,pathnameBase:g,pattern:l}}function bb(l,o=!1,s=!0){Nt(l==="*"||!l.endsWith("*")||l.endsWith("/*"),`Route path "${l}" will be treated as if it were "${l.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${l.replace(/\*$/,"/*")}".`);let c=[],f="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,y,v)=>(c.push({paramName:y,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return l.endsWith("*")?(c.push({paramName:"*"}),f+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?f+="\\/*$":l!==""&&l!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,o?void 0:"i"),c]}function yb(l){try{return l.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return Nt(!1,`The URL path "${l}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),l}}function ga(l,o){if(o==="/")return l;if(!l.toLowerCase().startsWith(o.toLowerCase()))return null;let s=o.endsWith("/")?o.length-1:o.length,c=l.charAt(s);return c&&c!=="/"?null:l.slice(s)||"/"}function vb(l,o="/"){let{pathname:s,search:c="",hash:f=""}=typeof l=="string"?ml(l):l;return{pathname:s?s.startsWith("/")?s:wb(s,o):o,search:Eb(c),hash:jb(f)}}function wb(l,o){let s=o.replace(/\/+$/,"").split("/");return l.split("/").forEach(f=>{f===".."?s.length>1&&s.pop():f!=="."&&s.push(f)}),s.length>1?s.join("/"):"/"}function Mc(l,o,s,c){return`Cannot include a '${l}' character in a manually specified \`to.${o}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Sb(l){return l.filter((o,s)=>s===0||o.route.path&&o.route.path.length>0)}function iu(l){let o=Sb(l);return o.map((s,c)=>c===o.length-1?s.pathname:s.pathnameBase)}function ru(l,o,s,c=!1){let f;typeof l=="string"?f=ml(l):(f={...l},ke(!f.pathname||!f.pathname.includes("?"),Mc("?","pathname","search",f)),ke(!f.pathname||!f.pathname.includes("#"),Mc("#","pathname","hash",f)),ke(!f.search||!f.search.includes("#"),Mc("#","search","hash",f)));let h=l===""||f.pathname==="",g=h?"/":f.pathname,y;if(g==null)y=s;else{let z=o.length-1;if(!c&&g.startsWith("..")){let E=g.split("/");for(;E[0]==="..";)E.shift(),z-=1;f.pathname=E.join("/")}y=z>=0?o[z]:"/"}let v=vb(f,y),m=g&&g!=="/"&&g.endsWith("/"),b=(h||g===".")&&s.endsWith("/");return!v.pathname.endsWith("/")&&(m||b)&&(v.pathname+="/"),v}var ha=l=>l.join("/").replace(/\/\/+/g,"/"),zb=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),Eb=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,jb=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;function kb(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}var u0=["POST","PUT","PATCH","DELETE"];new Set(u0);var Tb=["GET",...u0];new Set(Tb);var gl=w.createContext(null);gl.displayName="DataRouter";var oo=w.createContext(null);oo.displayName="DataRouterState";w.createContext(!1);var d0=w.createContext({isTransitioning:!1});d0.displayName="ViewTransition";var Ab=w.createContext(new Map);Ab.displayName="Fetchers";var Mb=w.createContext(null);Mb.displayName="Await";var Ut=w.createContext(null);Ut.displayName="Navigation";var Ai=w.createContext(null);Ai.displayName="Location";var Jt=w.createContext({outlet:null,matches:[],isDataRoute:!1});Jt.displayName="Route";var ou=w.createContext(null);ou.displayName="RouteError";function Rb(l,{relative:o}={}){ke(bl(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:c}=w.useContext(Ut),{hash:f,pathname:h,search:g}=Mi(l,{relative:o}),y=h;return s!=="/"&&(y=h==="/"?s:ha([s,h])),c.createHref({pathname:y,search:g,hash:f})}function bl(){return w.useContext(Ai)!=null}function Za(){return ke(bl(),"useLocation() may be used only in the context of a <Router> component."),w.useContext(Ai).location}var f0="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function p0(l){w.useContext(Ut).static||w.useLayoutEffect(l)}function h0(){let{isDataRoute:l}=w.useContext(Jt);return l?Gb():Db()}function Db(){ke(bl(),"useNavigate() may be used only in the context of a <Router> component.");let l=w.useContext(gl),{basename:o,navigator:s}=w.useContext(Ut),{matches:c}=w.useContext(Jt),{pathname:f}=Za(),h=JSON.stringify(iu(c)),g=w.useRef(!1);return p0(()=>{g.current=!0}),w.useCallback((v,m={})=>{if(Nt(g.current,f0),!g.current)return;if(typeof v=="number"){s.go(v);return}let b=ru(v,JSON.parse(h),f,m.relative==="path");l==null&&o!=="/"&&(b.pathname=b.pathname==="/"?o:ha([o,b.pathname])),(m.replace?s.replace:s.push)(b,m.state,m)},[o,s,h,f,l])}w.createContext(null);function Mi(l,{relative:o}={}){let{matches:s}=w.useContext(Jt),{pathname:c}=Za(),f=JSON.stringify(iu(s));return w.useMemo(()=>ru(l,JSON.parse(f),c,o==="path"),[l,f,c,o])}function Cb(l,o){return x0(l,o)}function x0(l,o,s,c,f){ke(bl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=w.useContext(Ut),{matches:g}=w.useContext(Jt),y=g[g.length-1],v=y?y.params:{},m=y?y.pathname:"/",b=y?y.pathnameBase:"/",z=y&&y.route;{let N=z&&z.path||"";m0(m,!z||N.endsWith("*")||N.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${N}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${N}"> to <Route path="${N==="/"?"*":`${N}/*`}">.`)}let E=Za(),T;if(o){let N=typeof o=="string"?ml(o):o;ke(b==="/"||N.pathname?.startsWith(b),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${N.pathname}" was given in the \`location\` prop.`),T=N}else T=E;let C=T.pathname||"/",H=C;if(b!=="/"){let N=b.replace(/^\//,"").split("/");H="/"+C.replace(/^\//,"").split("/").slice(N.length).join("/")}let $=o0(l,{pathname:H});Nt(z||$!=null,`No routes matched location "${T.pathname}${T.search}${T.hash}" `),Nt($==null||$[$.length-1].route.element!==void 0||$[$.length-1].route.Component!==void 0||$[$.length-1].route.lazy!==void 0,`Matched leaf route at location "${T.pathname}${T.search}${T.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let L=_b($&&$.map(N=>Object.assign({},N,{params:Object.assign({},v,N.params),pathname:ha([b,h.encodeLocation?h.encodeLocation(N.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:N.pathname]),pathnameBase:N.pathnameBase==="/"?b:ha([b,h.encodeLocation?h.encodeLocation(N.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:N.pathnameBase])})),g,s,c,f);return o&&L?w.createElement(Ai.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...T},navigationType:"POP"}},L):L}function Ob(){let l=qb(),o=kb(l)?`${l.status} ${l.statusText}`:l instanceof Error?l.message:JSON.stringify(l),s=l instanceof Error?l.stack:null,c="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:c},h={padding:"2px 4px",backgroundColor:c},g=null;return g=w.createElement(w.Fragment,null,w.createElement("p",null,"💿 Hey developer 👋"),w.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",w.createElement("code",{style:h},"ErrorBoundary")," or"," ",w.createElement("code",{style:h},"errorElement")," prop on your route.")),w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},o),s?w.createElement("pre",{style:f},s):null,g)}var Nb=w.createElement(Ob,null),Ub=class extends w.Component{constructor(l){super(l),this.state={location:l.location,revalidation:l.revalidation,error:l.error}}static getDerivedStateFromError(l){return{error:l}}static getDerivedStateFromProps(l,o){return o.location!==l.location||o.revalidation!=="idle"&&l.revalidation==="idle"?{error:l.error,location:l.location,revalidation:l.revalidation}:{error:l.error!==void 0?l.error:o.error,location:o.location,revalidation:l.revalidation||o.revalidation}}componentDidCatch(l,o){this.props.unstable_onError&&this.props.unstable_onError(l,o)}render(){return this.state.error!==void 0?w.createElement(Jt.Provider,{value:this.props.routeContext},w.createElement(ou.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function $b({routeContext:l,match:o,children:s}){let c=w.useContext(gl);return c&&c.static&&c.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=o.route.id),w.createElement(Jt.Provider,{value:l},s)}function _b(l,o=[],s=null,c=null,f=null){if(l==null){if(!s)return null;if(s.errors)l=s.matches;else if(o.length===0&&!s.initialized&&s.matches.length>0)l=s.matches;else return null}let h=l,g=s?.errors;if(g!=null){let m=h.findIndex(b=>b.route.id&&g?.[b.route.id]!==void 0);ke(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`),h=h.slice(0,Math.min(h.length,m+1))}let y=!1,v=-1;if(s)for(let m=0;m<h.length;m++){let b=h[m];if((b.route.HydrateFallback||b.route.hydrateFallbackElement)&&(v=m),b.route.id){let{loaderData:z,errors:E}=s,T=b.route.loader&&!z.hasOwnProperty(b.route.id)&&(!E||E[b.route.id]===void 0);if(b.route.lazy||T){y=!0,v>=0?h=h.slice(0,v+1):h=[h[0]];break}}}return h.reduceRight((m,b,z)=>{let E,T=!1,C=null,H=null;s&&(E=g&&b.route.id?g[b.route.id]:void 0,C=b.route.errorElement||Nb,y&&(v<0&&z===0?(m0("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),T=!0,H=null):v===z&&(T=!0,H=b.route.hydrateFallbackElement||null)));let $=o.concat(h.slice(0,z+1)),L=()=>{let N;return E?N=C:T?N=H:b.route.Component?N=w.createElement(b.route.Component,null):b.route.element?N=b.route.element:N=m,w.createElement($b,{match:b,routeContext:{outlet:m,matches:$,isDataRoute:s!=null},children:N})};return s&&(b.route.ErrorBoundary||b.route.errorElement||z===0)?w.createElement(Ub,{location:s.location,revalidation:s.revalidation,component:C,error:E,children:L(),routeContext:{outlet:null,matches:$,isDataRoute:!0},unstable_onError:c}):L()},null)}function su(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bb(l){let o=w.useContext(gl);return ke(o,su(l)),o}function Lb(l){let o=w.useContext(oo);return ke(o,su(l)),o}function Hb(l){let o=w.useContext(Jt);return ke(o,su(l)),o}function cu(l){let o=Hb(l),s=o.matches[o.matches.length-1];return ke(s.route.id,`${l} can only be used on routes that contain a unique "id"`),s.route.id}function Yb(){return cu("useRouteId")}function qb(){let l=w.useContext(ou),o=Lb("useRouteError"),s=cu("useRouteError");return l!==void 0?l:o.errors?.[s]}function Gb(){let{router:l}=Bb("useNavigate"),o=cu("useNavigate"),s=w.useRef(!1);return p0(()=>{s.current=!0}),w.useCallback(async(f,h={})=>{Nt(s.current,f0),s.current&&(typeof f=="number"?l.navigate(f):await l.navigate(f,{fromRouteId:o,...h}))},[l,o])}var Dh={};function m0(l,o,s){!o&&!Dh[l]&&(Dh[l]=!0,Nt(!1,s))}w.memo(Xb);function Xb({routes:l,future:o,state:s,unstable_onError:c}){return x0(l,void 0,s,c,o)}function Qb({to:l,replace:o,state:s,relative:c}){ke(bl(),"<Navigate> may be used only in the context of a <Router> component.");let{static:f}=w.useContext(Ut);Nt(!f,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:h}=w.useContext(Jt),{pathname:g}=Za(),y=h0(),v=ru(l,iu(h),g,c==="path"),m=JSON.stringify(v);return w.useEffect(()=>{y(JSON.parse(m),{replace:o,state:s,relative:c})},[y,m,c,o,s]),null}function Qc(l){ke(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Vb({basename:l="/",children:o=null,location:s,navigationType:c="POP",navigator:f,static:h=!1}){ke(!bl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=l.replace(/^\/*/,"/"),y=w.useMemo(()=>({basename:g,navigator:f,static:h,future:{}}),[g,f,h]);typeof s=="string"&&(s=ml(s));let{pathname:v="/",search:m="",hash:b="",state:z=null,key:E="default"}=s,T=w.useMemo(()=>{let C=ga(v,g);return C==null?null:{location:{pathname:C,search:m,hash:b,state:z,key:E},navigationType:c}},[g,v,m,b,z,E,c]);return Nt(T!=null,`<Router basename="${g}"> is not able to match the URL "${v}${m}${b}" because it does not start with the basename, so the <Router> won't render anything.`),T==null?null:w.createElement(Ut.Provider,{value:y},w.createElement(Ai.Provider,{children:o,value:T}))}function Zb({children:l,location:o}){return Cb(Vc(l),o)}function Vc(l,o=[]){let s=[];return w.Children.forEach(l,(c,f)=>{if(!w.isValidElement(c))return;let h=[...o,f];if(c.type===w.Fragment){s.push.apply(s,Vc(c.props.children,h));return}ke(c.type===Qc,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ke(!c.props.index||!c.props.children,"An index route cannot have child routes.");let g={id:c.props.id||h.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(g.children=Vc(c.props.children,h)),s.push(g)}),s}var Jr="get",Pr="application/x-www-form-urlencoded";function so(l){return l!=null&&typeof l.tagName=="string"}function Kb(l){return so(l)&&l.tagName.toLowerCase()==="button"}function Jb(l){return so(l)&&l.tagName.toLowerCase()==="form"}function Pb(l){return so(l)&&l.tagName.toLowerCase()==="input"}function Wb(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function Fb(l,o){return l.button===0&&(!o||o==="_self")&&!Wb(l)}var Vr=null;function Ib(){if(Vr===null)try{new FormData(document.createElement("form"),0),Vr=!1}catch{Vr=!0}return Vr}var e1=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Rc(l){return l!=null&&!e1.has(l)?(Nt(!1,`"${l}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Pr}"`),null):l}function t1(l,o){let s,c,f,h,g;if(Jb(l)){let y=l.getAttribute("action");c=y?ga(y,o):null,s=l.getAttribute("method")||Jr,f=Rc(l.getAttribute("enctype"))||Pr,h=new FormData(l)}else if(Kb(l)||Pb(l)&&(l.type==="submit"||l.type==="image")){let y=l.form;if(y==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let v=l.getAttribute("formaction")||y.getAttribute("action");if(c=v?ga(v,o):null,s=l.getAttribute("formmethod")||y.getAttribute("method")||Jr,f=Rc(l.getAttribute("formenctype"))||Rc(y.getAttribute("enctype"))||Pr,h=new FormData(y,l),!Ib()){let{name:m,type:b,value:z}=l;if(b==="image"){let E=m?`${m}.`:"";h.append(`${E}x`,"0"),h.append(`${E}y`,"0")}else m&&h.append(m,z)}}else{if(so(l))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Jr,c=null,f=Pr,g=l}return h&&f==="text/plain"&&(g=h,h=void 0),{action:c,method:s.toLowerCase(),encType:f,formData:h,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function uu(l,o){if(l===!1||l===null||typeof l>"u")throw new Error(o)}function a1(l,o,s){let c=typeof l=="string"?new URL(l,typeof window>"u"?"server://singlefetch/":window.location.origin):l;return c.pathname==="/"?c.pathname=`_root.${s}`:o&&ga(c.pathname,o)==="/"?c.pathname=`${o.replace(/\/$/,"")}/_root.${s}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${s}`,c}async function n1(l,o){if(l.id in o)return o[l.id];try{let s=await import(l.module);return o[l.id]=s,s}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function l1(l){return l==null?!1:l.href==null?l.rel==="preload"&&typeof l.imageSrcSet=="string"&&typeof l.imageSizes=="string":typeof l.rel=="string"&&typeof l.href=="string"}async function i1(l,o,s){let c=await Promise.all(l.map(async f=>{let h=o.routes[f.route.id];if(h){let g=await n1(h,s);return g.links?g.links():[]}return[]}));return c1(c.flat(1).filter(l1).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function Ch(l,o,s,c,f,h){let g=(v,m)=>s[m]?v.route.id!==s[m].route.id:!0,y=(v,m)=>s[m].pathname!==v.pathname||s[m].route.path?.endsWith("*")&&s[m].params["*"]!==v.params["*"];return h==="assets"?o.filter((v,m)=>g(v,m)||y(v,m)):h==="data"?o.filter((v,m)=>{let b=c.routes[v.route.id];if(!b||!b.hasLoader)return!1;if(g(v,m)||y(v,m))return!0;if(v.route.shouldRevalidate){let z=v.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(l,window.origin),nextParams:v.params,defaultShouldRevalidate:!0});if(typeof z=="boolean")return z}return!0}):[]}function r1(l,o,{includeHydrateFallback:s}={}){return o1(l.map(c=>{let f=o.routes[c.route.id];if(!f)return[];let h=[f.module];return f.clientActionModule&&(h=h.concat(f.clientActionModule)),f.clientLoaderModule&&(h=h.concat(f.clientLoaderModule)),s&&f.hydrateFallbackModule&&(h=h.concat(f.hydrateFallbackModule)),f.imports&&(h=h.concat(f.imports)),h}).flat(1))}function o1(l){return[...new Set(l)]}function s1(l){let o={},s=Object.keys(l).sort();for(let c of s)o[c]=l[c];return o}function c1(l,o){let s=new Set;return new Set(o),l.reduce((c,f)=>{let h=JSON.stringify(s1(f));return s.has(h)||(s.add(h),c.push({key:h,link:f})),c},[])}function g0(){let l=w.useContext(gl);return uu(l,"You must render this element inside a <DataRouterContext.Provider> element"),l}function u1(){let l=w.useContext(oo);return uu(l,"You must render this element inside a <DataRouterStateContext.Provider> element"),l}var du=w.createContext(void 0);du.displayName="FrameworkContext";function b0(){let l=w.useContext(du);return uu(l,"You must render this element inside a <HydratedRouter> element"),l}function d1(l,o){let s=w.useContext(du),[c,f]=w.useState(!1),[h,g]=w.useState(!1),{onFocus:y,onBlur:v,onMouseEnter:m,onMouseLeave:b,onTouchStart:z}=o,E=w.useRef(null);w.useEffect(()=>{if(l==="render"&&g(!0),l==="viewport"){let H=L=>{L.forEach(N=>{g(N.isIntersecting)})},$=new IntersectionObserver(H,{threshold:.5});return E.current&&$.observe(E.current),()=>{$.disconnect()}}},[l]),w.useEffect(()=>{if(c){let H=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout(H)}}},[c]);let T=()=>{f(!0)},C=()=>{f(!1),g(!1)};return s?l!=="intent"?[h,E,{}]:[h,E,{onFocus:Si(y,T),onBlur:Si(v,C),onMouseEnter:Si(m,T),onMouseLeave:Si(b,C),onTouchStart:Si(z,T)}]:[!1,E,{}]}function Si(l,o){return s=>{l&&l(s),s.defaultPrevented||o(s)}}function f1({page:l,...o}){let{router:s}=g0(),c=w.useMemo(()=>o0(s.routes,l,s.basename),[s.routes,l,s.basename]);return c?w.createElement(h1,{page:l,matches:c,...o}):null}function p1(l){let{manifest:o,routeModules:s}=b0(),[c,f]=w.useState([]);return w.useEffect(()=>{let h=!1;return i1(l,o,s).then(g=>{h||f(g)}),()=>{h=!0}},[l,o,s]),c}function h1({page:l,matches:o,...s}){let c=Za(),{manifest:f,routeModules:h}=b0(),{basename:g}=g0(),{loaderData:y,matches:v}=u1(),m=w.useMemo(()=>Ch(l,o,v,f,c,"data"),[l,o,v,f,c]),b=w.useMemo(()=>Ch(l,o,v,f,c,"assets"),[l,o,v,f,c]),z=w.useMemo(()=>{if(l===c.pathname+c.search+c.hash)return[];let C=new Set,H=!1;if(o.forEach(L=>{let N=f.routes[L.route.id];!N||!N.hasLoader||(!m.some(Y=>Y.route.id===L.route.id)&&L.route.id in y&&h[L.route.id]?.shouldRevalidate||N.hasClientLoader?H=!0:C.add(L.route.id))}),C.size===0)return[];let $=a1(l,g,"data");return H&&C.size>0&&$.searchParams.set("_routes",o.filter(L=>C.has(L.route.id)).map(L=>L.route.id).join(",")),[$.pathname+$.search]},[g,y,c,f,m,o,l,h]),E=w.useMemo(()=>r1(b,f),[b,f]),T=p1(b);return w.createElement(w.Fragment,null,z.map(C=>w.createElement("link",{key:C,rel:"prefetch",as:"fetch",href:C,...s})),E.map(C=>w.createElement("link",{key:C,rel:"modulepreload",href:C,...s})),T.map(({key:C,link:H})=>w.createElement("link",{key:C,nonce:s.nonce,...H})))}function x1(...l){return o=>{l.forEach(s=>{typeof s=="function"?s(o):s!=null&&(s.current=o)})}}var y0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{y0&&(window.__reactRouterVersion="7.9.4")}catch{}function m1({basename:l,children:o,window:s}){let c=w.useRef();c.current==null&&(c.current=nb({window:s,v5Compat:!0}));let f=c.current,[h,g]=w.useState({action:f.action,location:f.location}),y=w.useCallback(v=>{w.startTransition(()=>g(v))},[g]);return w.useLayoutEffect(()=>f.listen(y),[f,y]),w.createElement(Vb,{basename:l,children:o,location:h.location,navigationType:h.action,navigator:f})}var v0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,w0=w.forwardRef(function({onClick:o,discover:s="render",prefetch:c="none",relative:f,reloadDocument:h,replace:g,state:y,target:v,to:m,preventScrollReset:b,viewTransition:z,...E},T){let{basename:C}=w.useContext(Ut),H=typeof m=="string"&&v0.test(m),$,L=!1;if(typeof m=="string"&&H&&($=m,y0))try{let ee=new URL(window.location.href),F=m.startsWith("//")?new URL(ee.protocol+m):new URL(m),oe=ga(F.pathname,C);F.origin===ee.origin&&oe!=null?m=oe+F.search+F.hash:L=!0}catch{Nt(!1,`<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let N=Rb(m,{relative:f}),[Y,G,V]=d1(c,E),K=v1(m,{replace:g,state:y,target:v,preventScrollReset:b,relative:f,viewTransition:z});function ce(ee){o&&o(ee),ee.defaultPrevented||K(ee)}let de=w.createElement("a",{...E,...V,href:$||N,onClick:L||h?o:ce,ref:x1(T,G),target:v,"data-discover":!H&&s==="render"?"true":void 0});return Y&&!H?w.createElement(w.Fragment,null,de,w.createElement(f1,{page:N})):de});w0.displayName="Link";var g1=w.forwardRef(function({"aria-current":o="page",caseSensitive:s=!1,className:c="",end:f=!1,style:h,to:g,viewTransition:y,children:v,...m},b){let z=Mi(g,{relative:m.relative}),E=Za(),T=w.useContext(oo),{navigator:C,basename:H}=w.useContext(Ut),$=T!=null&&j1(z)&&y===!0,L=C.encodeLocation?C.encodeLocation(z).pathname:z.pathname,N=E.pathname,Y=T&&T.navigation&&T.navigation.location?T.navigation.location.pathname:null;s||(N=N.toLowerCase(),Y=Y?Y.toLowerCase():null,L=L.toLowerCase()),Y&&H&&(Y=ga(Y,H)||Y);const G=L!=="/"&&L.endsWith("/")?L.length-1:L.length;let V=N===L||!f&&N.startsWith(L)&&N.charAt(G)==="/",K=Y!=null&&(Y===L||!f&&Y.startsWith(L)&&Y.charAt(L.length)==="/"),ce={isActive:V,isPending:K,isTransitioning:$},de=V?o:void 0,ee;typeof c=="function"?ee=c(ce):ee=[c,V?"active":null,K?"pending":null,$?"transitioning":null].filter(Boolean).join(" ");let F=typeof h=="function"?h(ce):h;return w.createElement(w0,{...m,"aria-current":de,className:ee,ref:b,style:F,to:g,viewTransition:y},typeof v=="function"?v(ce):v)});g1.displayName="NavLink";var b1=w.forwardRef(({discover:l="render",fetcherKey:o,navigate:s,reloadDocument:c,replace:f,state:h,method:g=Jr,action:y,onSubmit:v,relative:m,preventScrollReset:b,viewTransition:z,...E},T)=>{let C=z1(),H=E1(y,{relative:m}),$=g.toLowerCase()==="get"?"get":"post",L=typeof y=="string"&&v0.test(y),N=Y=>{if(v&&v(Y),Y.defaultPrevented)return;Y.preventDefault();let G=Y.nativeEvent.submitter,V=G?.getAttribute("formmethod")||g;C(G||Y.currentTarget,{fetcherKey:o,method:V,navigate:s,replace:f,state:h,relative:m,preventScrollReset:b,viewTransition:z})};return w.createElement("form",{ref:T,method:$,action:H,onSubmit:c?v:N,...E,"data-discover":!L&&l==="render"?"true":void 0})});b1.displayName="Form";function y1(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function S0(l){let o=w.useContext(gl);return ke(o,y1(l)),o}function v1(l,{target:o,replace:s,state:c,preventScrollReset:f,relative:h,viewTransition:g}={}){let y=h0(),v=Za(),m=Mi(l,{relative:h});return w.useCallback(b=>{if(Fb(b,o)){b.preventDefault();let z=s!==void 0?s:ji(v)===ji(m);y(l,{replace:z,state:c,preventScrollReset:f,relative:h,viewTransition:g})}},[v,y,m,s,c,o,l,f,h,g])}var w1=0,S1=()=>`__${String(++w1)}__`;function z1(){let{router:l}=S0("useSubmit"),{basename:o}=w.useContext(Ut),s=Yb();return w.useCallback(async(c,f={})=>{let{action:h,method:g,encType:y,formData:v,body:m}=t1(c,o);if(f.navigate===!1){let b=f.fetcherKey||S1();await l.fetch(b,s,f.action||h,{preventScrollReset:f.preventScrollReset,formData:v,body:m,formMethod:f.method||g,formEncType:f.encType||y,flushSync:f.flushSync})}else await l.navigate(f.action||h,{preventScrollReset:f.preventScrollReset,formData:v,body:m,formMethod:f.method||g,formEncType:f.encType||y,replace:f.replace,state:f.state,fromRouteId:s,flushSync:f.flushSync,viewTransition:f.viewTransition})},[l,o,s])}function E1(l,{relative:o}={}){let{basename:s}=w.useContext(Ut),c=w.useContext(Jt);ke(c,"useFormAction must be used inside a RouteContext");let[f]=c.matches.slice(-1),h={...Mi(l||".",{relative:o})},g=Za();if(l==null){h.search=g.search;let y=new URLSearchParams(h.search),v=y.getAll("index");if(v.some(b=>b==="")){y.delete("index"),v.filter(z=>z).forEach(z=>y.append("index",z));let b=y.toString();h.search=b?`?${b}`:""}}return(!l||l===".")&&f.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(h.pathname=h.pathname==="/"?s:ha([s,h.pathname])),ji(h)}function j1(l,{relative:o}={}){let s=w.useContext(d0);ke(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=S0("useViewTransitionState"),f=Mi(l,{relative:o});if(!s.isTransitioning)return!1;let h=ga(s.currentLocation.pathname,c)||s.currentLocation.pathname,g=ga(s.nextLocation.pathname,c)||s.nextLocation.pathname;return Ir(f.pathname,g)!=null||Ir(f.pathname,h)!=null}u.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`;u.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`;u.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;u.circle`
  stroke: ${l=>l.$isX?"#ff0000":"#ff6b6b"};
  fill: ${l=>l.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`;u.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`;u.circle`
  fill: none;
  stroke: ${i0.RING_LINE};
  pointer-events: none;
`;u.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;u.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`;u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;u.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;u.div`
  font-size: ${l=>{switch(l.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${l=>l.$color||"#1f2937"};
  line-height: 1.2;
`;const k1=r0.bowType,T1=Gc.find(l=>l.label==="18m")||Gc[1],A1=r0.targetSize,Dc={defaultBowType:k1,defaultDistance:T1,defaultTargetSize:A1},M1=io.displayName.minLength,pl=io.displayName.maxLength,R1=io.displayName.pattern,Zr={displayName:io.displayName.messages},z0=w.createContext(void 0);function fu(){const l=w.useContext(z0);if(l===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return l}function Oh(l){const o={};if(l.displayName!==void 0){const s=l.displayName.trim();s.length>0?s.length<M1?o.displayName=Zr.displayName.tooShort:s.length>pl?o.displayName=Zr.displayName.tooLong:R1.test(s)||(o.displayName=Zr.displayName.invalid):l.displayName.length>pl&&(o.displayName=Zr.displayName.tooLong)}return o}function pu(){const{profile:l,isLoading:o,refreshProfile:s}=fu(),[c,f]=w.useState({}),h=w.useCallback(v=>Oh({displayName:v}).displayName||null,[]),g=w.useCallback(async v=>{const m=Oh(v);if(f(m),Object.keys(m).length>0)return!1;try{const b={displayName:v.displayName.trim(),defaultBowType:v.defaultBowType,defaultDistance:v.defaultDistance,defaultTargetSize:v.defaultTargetSize};return await Qt.createOrUpdateProfile(b),await s(),f({}),setTimeout(async()=>{try{const z=await Qt.getProfile();if(z){const E={...z,createdAt:z.createdAt||Date.now(),updatedAt:z.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:E}}))}}catch{}},100),!0}catch{return!1}},[s]),y=w.useCallback(async()=>{try{f({})}catch{}},[]);return{profile:l,isLoading:o,validationErrors:c,hasProfile:l!==null,saveProfile:g,validateDisplayName:h,clearProfile:y}}function hu(){const{profile:l}=pu();return{defaultBowType:l?.defaultBowType||Dc.defaultBowType,defaultDistance:l?.defaultDistance||Dc.defaultDistance,defaultTargetSize:l?.defaultTargetSize||Dc.defaultTargetSize,profileUpdatedAt:l?.updatedAt||0}}function Xt(l){return`/darts/${l.replace(/^\//,"")}`}const Nh={compound:{type:"compound",displayName:"Compound",iconPath:Xt("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Xt("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Xt("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Xt("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Xt("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Xt("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function E0(l,o){const{defaultBowType:s}=hu(),[c,f]=w.useState(s);w.useEffect(()=>{f(s)},[s]),w.useEffect(()=>{const m=b=>{const z=b.detail.profile;f(z.defaultBowType)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=c,g=Object.values(Nh),y=w.useCallback(m=>{f(m)},[o]),v=Nh[h];return{selectedBowType:h,selectedBowTypeConfig:v,availableBowTypes:g,selectBowType:y}}const Uh=u.div`
  width: ${l=>l.$size}px;
  height: ${l=>l.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,D1=u.img`
  width: ${l=>l.$size}px;
  height: ${l=>l.$size}px;
  object-fit: contain;
  transition: opacity 0.2s ease;

  &.loading {
    opacity: 0.5;
  }

  &.error {
    opacity: 0.3;
  }
`,C1=u.div`
  width: ${l=>l.$size}px;
  height: ${l=>l.$size}px;
  background: #e5e7eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: ${l=>l.$size*.3}px;
  font-weight: 600;
`,xu=({iconPath:l,alt:o,size:s=24,className:c})=>{const[f,h]=w.useState("loading"),g=()=>{h("loaded")},y=()=>{h("error")},v=o.charAt(0).toUpperCase();return f==="error"?d.jsx(Uh,{$size:s,className:c,children:d.jsx(C1,{$size:s,title:o,children:v})}):d.jsx(Uh,{$size:s,className:c,children:d.jsx(D1,{src:l,alt:o,$size:s,className:f,onLoad:g,onError:y})})},O1=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${l=>l.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,N1=u.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`,U1=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,$1=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,_1=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,B1=u.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,L1=u.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${l=>l.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${l=>l.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${l=>l.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover:not(:disabled) {
    background: ${l=>l.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${l=>l.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    min-height: 72px;
    padding: 12px 8px;
  }
`,H1=u.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Y1=u.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,j0=({isOpen:l,selectedBowType:o,availableBowTypes:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),g=w.useRef({});w.useEffect(()=>{if(!l)return;const m=z=>{z.key==="Escape"&&f()},b=z=>{h.current&&!h.current.contains(z.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",b)}},[l,f]),w.useEffect(()=>{if(l){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-bow-type]")?.focus()}},[l,o]);const y=m=>{c(m),f()},v=m=>{const b=m.target;if(!b.closest('[role="radio"]'))return;const z=b.getAttribute("data-bow-type"),E=s.findIndex(H=>H.type===z);if(E===-1)return;const T=window.innerWidth<=768?2:3;let C=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),y(z);return;case"ArrowRight":m.preventDefault(),C=(E+1)%s.length;break;case"ArrowLeft":m.preventDefault(),C=(E-1+s.length)%s.length;break;case"ArrowDown":m.preventDefault(),C=E+T,C>=s.length&&(C=C%T,C>=s.length&&(C=s.length-1));break;case"ArrowUp":m.preventDefault(),C=E-T,C<0&&(C=Math.floor((s.length-1)/T)*T+E%T,C>=s.length&&(C=s.length-1));break;default:return}if(C!==-1){const H=s[C].type;g.current[H]?.focus()}};return l?d.jsx(O1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:d.jsxs(N1,{ref:h,children:[d.jsxs(U1,{children:[d.jsx($1,{id:"bow-type-modal-title",children:"Select Bow Type"}),d.jsx(Y1,{onClick:f,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),d.jsx(_1,{children:d.jsx(B1,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:v,children:s.map(m=>d.jsxs(L1,{ref:b=>{g.current[m.type]=b},$isSelected:o===m.type,onClick:()=>y(m.type),"data-bow-type":m.type,role:"radio","aria-checked":o===m.type,"aria-label":`Select ${m.displayName} bow`,title:`Select ${m.displayName} bow`,children:[d.jsx(xu,{iconPath:m.iconPath,alt:`${m.displayName} bow icon`,size:32}),d.jsx(H1,{children:m.displayName})]},m.type))})})]})}):null},q1=u.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,G1=u.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,X1=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({className:l,"data-testid":o})=>{const{selectedBowType:s,selectedBowTypeConfig:c,availableBowTypes:f,selectBowType:h}=E0(),[g,y]=w.useState(!1),v=()=>{y(!0)},m=()=>{y(!1)},b=z=>{h(z)};return d.jsxs(X1,{className:l,"data-testid":o,children:[d.jsxs(q1,{onClick:v,"aria-label":`Current bow type: ${c.displayName}. Click to change bow type.`,title:`Current: ${c.displayName} bow`,"data-testid":"bow-type-selector-button",children:[d.jsx(xu,{iconPath:c.iconPath,alt:`${c.displayName} bow`,size:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c.displayName}),d.jsx(G1,{"aria-hidden":"true"})]}),d.jsx(j0,{isOpen:g,selectedBowType:s,availableBowTypes:f,onSelect:b,onClose:m})]})});const $h={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:zc["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:zc["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:zc["122cm"].totalDiameter}};function k0(l,o){const{defaultTargetSize:s}=hu(),[c,f]=w.useState(s);w.useEffect(()=>{f(s)},[s]),w.useEffect(()=>{const m=b=>{const z=b.detail.profile;f(z.defaultTargetSize)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=l?.targetSize??c,g=Object.values($h),y=w.useCallback(m=>{f(m),o?.(m)},[o]),v=$h[h];return{selectedTargetSize:h,selectedTargetConfig:v,availableTargetSizes:g,selectTargetSize:y}}const Q1=u.div`
  width: ${l=>l.$iconSize}px;
  height: ${l=>l.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,V1=u.div`
  width: ${l=>{const o={"40cm":.5,"80cm":.75,"122cm":1};return l.$iconSize*o[l.$targetSize]}}px;
  height: ${l=>{const o={"40cm":.5,"80cm":.75,"122cm":1};return l.$iconSize*o[l.$targetSize]}}px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #ffd700 0%,
    #ffd700 20%,
    #cc0000 20%,
    #cc0000 40%,
    #0066cc 40%,
    #0066cc 60%,
    #000000 60%,
    #000000 80%,
    #ffffff 80%,
    #ffffff 100%
  );
  border: 1px solid #000000;
  position: relative;
  transition: all 0.2s ease;
`,mu=({size:l,iconSize:o=24,className:s})=>d.jsx(Q1,{$iconSize:o,className:s,children:d.jsx(V1,{$iconSize:o,$targetSize:l})}),Z1=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${l=>l.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,K1=u.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`,J1=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,P1=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,W1=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,F1=u.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,I1=u.button`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: ${l=>l.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${l=>l.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${l=>l.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${l=>l.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${l=>l.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,ey=u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,ty=u.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,ay=u.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,ny=u.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,T0=({isOpen:l,selectedTargetSize:o,availableTargetSizes:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),g=w.useRef({});w.useEffect(()=>{if(!l)return;const m=z=>{z.key==="Escape"&&f()},b=z=>{h.current&&!h.current.contains(z.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",b)}},[l,f]),w.useEffect(()=>{if(l){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-target-size]")?.focus()}},[l,o]);const y=m=>{c(m),f()},v=m=>{const b=m.target;if(!b.closest('[role="radio"]'))return;const z=b.getAttribute("data-target-size"),E=s.findIndex(C=>C.size===z);if(E===-1)return;let T=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),y(z);return;case"ArrowDown":m.preventDefault(),T=(E+1)%s.length;break;case"ArrowUp":m.preventDefault(),T=(E-1+s.length)%s.length;break;default:return}if(T!==-1){const C=s[T].size;g.current[C]?.focus()}};return l?d.jsx(Z1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:d.jsxs(K1,{ref:h,children:[d.jsxs(J1,{children:[d.jsx(P1,{id:"target-size-modal-title",children:"Select Target Size"}),d.jsx(ny,{onClick:f,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),d.jsx(W1,{children:d.jsx(F1,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:v,children:s.map(m=>d.jsxs(I1,{ref:b=>{g.current[m.size]=b},$isSelected:o===m.size,onClick:()=>y(m.size),"data-target-size":m.size,"data-testid":`target-size-option-${m.size}`,role:"radio","aria-checked":o===m.size,"aria-label":`Select ${m.displayName} target size. ${m.description}.`,title:`Select ${m.displayName} target size`,children:[d.jsx(mu,{size:m.size,iconSize:40}),d.jsxs(ey,{children:[d.jsx(ty,{children:m.displayName}),d.jsx(ay,{children:m.description})]})]},m.size))})})]})}):null},ly=u.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,iy=u.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,ry=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({currentEnd:l,onSelect:o,className:s,"data-testid":c})=>{const{selectedTargetSize:f,selectedTargetConfig:h,availableTargetSizes:g,selectTargetSize:y}=k0(l,o),[v,m]=w.useState(!1),b=()=>{m(!0)},z=()=>{m(!1)},E=T=>{y(T)};return d.jsxs(ry,{className:s,"data-testid":c,children:[d.jsxs(ly,{onClick:b,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${h.displayName}. Click to change target size.`,title:`Current: ${h.displayName} target`,"data-testid":"target-size-selector-button",children:[d.jsx(mu,{size:f,iconSize:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:h.displayName}),d.jsx(iy,{"aria-hidden":"true"})]}),d.jsx(T0,{isOpen:v,selectedTargetSize:f,availableTargetSizes:g,onSelect:E,onClose:z})]})});function A0(){const{profilePictureUrl:l,profilePictureMetadata:o,isLoading:s,refreshProfilePicture:c}=fu(),[f,h]=w.useState(null),[g,y]=w.useState(null),v=w.useCallback(async T=>{try{if(T.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(T.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await Qt.uploadProfilePicture(T),await c(),g&&URL.revokeObjectURL(g),h(null),y(null),!0}catch(H){const $=H;if($.message?.includes("profile")||$.status===404){const L=URL.createObjectURL(T);return h(T),y(L),!0}else throw H}}catch{return!1}},[g,c]),m=w.useCallback(async()=>{try{return await Qt.deleteProfilePicture(),await c(),!0}catch{return!1}},[c]),b=w.useCallback(async()=>{if(!f)return!1;try{return await Qt.uploadProfilePicture(f),g&&URL.revokeObjectURL(g),h(null),y(null),await c(),!0}catch{return!1}},[f,g,c]),z=w.useCallback(()=>{g&&URL.revokeObjectURL(g),h(null),y(null)},[g]),E=g||l;return{profilePictureUrl:E,metadata:o,isLoading:s,hasProfilePicture:E!==null,hasTemporaryImage:f!==null,uploadProfilePicture:v,deleteProfilePicture:m,saveTemporaryImage:b,clearTemporaryImage:z}}const hl=new Map;async function Zc(l,o){try{const s=hl.get(l);if(s)return s;const c=await fetch(l,{headers:{"X-Session-Token":o}});if(!c.ok)return null;const f=await c.blob(),h=URL.createObjectURL(f);return hl.set(l,h),h}catch{return null}}function M0(l){return hl.get(l)}function Kc(l,o){hl.set(l,o)}function oy(){hl.forEach(l=>URL.revokeObjectURL(l)),hl.clear()}const B6=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Kc,clearBlobUrlCache:oy,getCachedBlobUrl:M0,preloadImageToCache:Zc},Symbol.toStringTag,{value:"Module"})),sy=u.img`
  /* Inherit all styling from parent */
`,gu=u.div`
  width: 100%;
  aspect-ratio: 4/3;
  background: #f3f4f6;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  min-height: 150px; /* Ensure visibility */
  position: relative;
  z-index: 1;
`,cy=u(gu)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,uy=u(gu)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,bu=({src:l,alt:o,className:s,onError:c,sessionToken:f})=>{const[h,g]=w.useState(null),[y,v]=w.useState(!1),[m,b]=w.useState(!0),z=w.useRef(null),E=w.useRef("");return w.useEffect(()=>{if(!l){b(!1);return}const T=M0(l);if(T){g(T),v(!1),b(!1),E.current=l;return}return b(!0),v(!1),E.current=l,z.current&&z.current.abort(),z.current=new AbortController,(async()=>{try{const H=f||await Qa();if(!H)throw new Error("No session token available");const $=await fetch(l,{headers:{"X-Session-Token":H},signal:z.current?.signal});if(!$.ok)throw new Error(`HTTP ${$.status}`);const L=await $.blob(),N=URL.createObjectURL(L);Kc(l,N),g(N),v(!1),b(!1)}catch(H){if(H instanceof Error&&H.name==="AbortError")return;try{const $=await fetch(l,{signal:z.current?.signal});if(!$.ok)throw new Error(`HTTP ${$.status}`);const L=await $.blob(),N=URL.createObjectURL(L);Kc(l,N),g(N),v(!1),b(!1)}catch($){if($ instanceof Error&&$.name==="AbortError")return;Qa().then(L=>{}),v(!0),b(!1),c?.()}}})(),()=>{z.current&&z.current.abort()}},[l,f,c]),m?d.jsx(cy,{className:s,children:"Loading image..."}):y?d.jsx(uy,{className:s,children:"Failed to load image"}):h?d.jsx(sy,{src:h,alt:o,className:s}):d.jsx(gu,{className:s,children:"No image available"})},dy=u.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 2px solid ${l=>l.$hasProfile?"#3b82f6":"#e5e7eb"};
  border-radius: 8px;
  background: ${l=>l.$hasProfile?"#dbeafe":"#ffffff"};
  color: ${l=>l.$hasProfile?"#1e40af":"#6b7280"};
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &:hover:not(:disabled) {
    background: ${l=>l.$hasProfile?"#bfdbfe":"#f3f4f6"};
    border-color: ${l=>l.$hasProfile?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 44px;
    height: 44px;
  }
`,fy=u.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,py=u.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,hy=u(bu)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,xy=u.svg`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  fill: currentColor;
  opacity: ${l=>l.$hasProfile?1:.7};

  @media (max-width: 768px) {
    width: 10px;
    height: 10px;
    bottom: 1px;
    right: 1px;
  }
`;w.memo(ma.forwardRef(({onClick:l,className:o,"data-testid":s},c)=>{const{profile:f}=pu(),{profilePictureUrl:h,hasProfilePicture:g}=A0(),[y,v]=w.useState(null),[m,b]=w.useState(!1);w.useEffect(()=>{const H=$=>{v($.detail.profile)};return window.addEventListener("profileUpdated",H),()=>window.removeEventListener("profileUpdated",H)},[]),w.useEffect(()=>{b(!1)},[h]);const z=y||f,E=z!==null,T=H=>{const $=H.split(" ").filter(Boolean);return $.length===0?"":$.length===1?$[0][0].toUpperCase():($[0][0]+$[$.length-1][0]).toUpperCase()},C=()=>g&&h&&!m?d.jsx(hy,{src:h,alt:"Profile Picture",onError:()=>{b(!0)}}):E&&z?.displayName?d.jsx(py,{children:T(z.displayName)}):d.jsx(fy,{src:Xt("/images/silhouette.png"),alt:"Profile Silhouette"});return d.jsxs(dy,{ref:c,$hasProfile:E||g,onClick:l,className:o,"data-testid":s,"aria-label":E?"Edit profile":"Create profile",title:E?"Edit profile":"Create profile",children:[C(),d.jsx(xy,{$hasProfile:E||g,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:d.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function R0(l,o,s){const{defaultDistance:c}=hu(),[f,h]=w.useState(c);w.useEffect(()=>{h(c)},[c]),w.useEffect(()=>{const m=b=>{const z=b.detail.profile;h(z.defaultDistance)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const g=l?.arrows&&l.arrows.length>0&&l.distance?l.distance:s??f,y=Gc,v=w.useCallback(m=>{h(m),o?.(m)},[o]);return{selectedDistance:g,availableDistances:y,selectDistance:v}}const my=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${l=>l.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,gy=u.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`,by=u.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,yy=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,vy=u.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,wy=u.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,Sy=u.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${l=>l.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${l=>l.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${l=>l.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover:not(:disabled) {
    background: ${l=>l.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${l=>l.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    min-height: 72px;
    padding: 12px 8px;
  }
`,zy=u.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Ey=u.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,D0=({isOpen:l,selectedDistance:o,availableDistances:s,onSelect:c,onClose:f})=>{const h=w.useRef(null),g=w.useRef({});w.useEffect(()=>{if(!l)return;const m=z=>{z.key==="Escape"&&f()},b=z=>{h.current&&!h.current.contains(z.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",b),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",b)}},[l,f]),w.useEffect(()=>{if(l){const m=g.current[o.label];m&&m.focus()}},[l,o]);const y=m=>{c(m),f()},v=m=>{const b=m.target;if(!b.closest('[role="radio"]'))return;const z=b.getAttribute("data-distance"),E=s.findIndex(H=>H.label===z);if(E===-1)return;let T=-1;const C=window.innerWidth<=768?2:3;switch(m.key){case"Enter":case" ":m.preventDefault(),y(s[E]);return;case"ArrowRight":m.preventDefault(),T=(E+1)%s.length;break;case"ArrowLeft":m.preventDefault(),T=(E-1+s.length)%s.length;break;case"ArrowDown":m.preventDefault(),T=E+C,T>=s.length&&(T=T%C,T>=s.length&&(T=s.length-1));break;case"ArrowUp":m.preventDefault(),T=E-C,T<0&&(T=Math.floor((s.length-1)/C)*C+E%C,T>=s.length&&(T=s.length-1));break;default:return}if(T!==-1){const H=s[T];g.current[H.label]?.focus()}};return l?d.jsx(my,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:d.jsxs(gy,{ref:h,children:[d.jsxs(by,{children:[d.jsx(yy,{id:"distance-modal-title",children:"Select Distance"}),d.jsx(Ey,{onClick:f,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),d.jsx(vy,{children:d.jsx(wy,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:v,children:s.map(m=>d.jsx(Sy,{ref:b=>{g.current[m.label]=b},$isSelected:o.label===m.label,onClick:()=>y(m),"data-distance":m.label,role:"radio","aria-checked":o.label===m.label,"aria-label":`Select ${m.label}`,title:`Select ${m.label}`,children:d.jsx(zy,{children:m.label})},m.label))})})]})}):null},jy=u.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,ky=u.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,Ty=u.div`
  position: relative;
  flex: none;
  width: 112px;
  height: 112px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
`,Ay=u(bu)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,My=u.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,Ry=u.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,Cc=u.button`
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  min-height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  ${l=>{switch(l.$variant){case"primary":return`
          background: #3b82f6;
          color: #ffffff;
          &:hover:not(:disabled) {
            background: #2563eb;
          }
          &:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }
        `;case"danger":return`
          background: #ef4444;
          color: #ffffff;
          &:hover:not(:disabled) {
            background: #dc2626;
          }
          &:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }
        `;default:return`
          background: #ffffff;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
          &:disabled {
            background: #f9fafb;
            color: #9ca3af;
            cursor: not-allowed;
          }
        `}}}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,Dy=u.input`
  display: none;
`,Oc=u.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`,Cy=u.div`
  font-size: 12px;
  color: #ef4444;
`,Oy=u.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,Ny=({className:l})=>{const{profilePictureUrl:o,hasProfilePicture:s,isLoading:c,uploadProfilePicture:f,deleteProfilePicture:h,saveTemporaryImage:g,hasTemporaryImage:y}=A0(),v=w.useRef(null),[m,b]=w.useState(null),[z,E]=w.useState(!1),T=w.useCallback(()=>{b("Failed to load profile picture")},[]);ma.useEffect(()=>{const L=async()=>{if(y)try{await g()}catch{}};if(y)return window.addEventListener("profileUpdated",L),()=>window.removeEventListener("profileUpdated",L)},[y,g]);const C=()=>{b(null),v.current?.click()},H=async L=>{const N=L.target.files?.[0];if(N){E(!0),b(null);try{await f(N)||b("Failed to upload profile picture")}catch(Y){b(Y instanceof Error?Y.message:"Upload failed")}finally{E(!1),v.current&&(v.current.value="")}}},$=async()=>{E(!0),b(null);try{await h()||b("Failed to delete profile picture")}catch(L){b(L instanceof Error?L.message:"Delete failed")}finally{E(!1)}};return d.jsxs(jy,{className:l,"data-testid":"profile-picture-upload",children:[d.jsx(Ty,{"data-testid":"profile-picture-container",children:s&&o?d.jsx(Ay,{src:o,alt:"Profile Picture",onError:T,"data-testid":"profile-picture-preview"}):d.jsx(My,{"data-testid":"profile-picture-placeholder",children:"👤"})}),d.jsxs(ky,{children:[d.jsx(Ry,{children:s?d.jsxs(d.Fragment,{children:[d.jsx(Cc,{type:"button",$variant:"secondary",onClick:C,disabled:c||z,"data-testid":"change-photo-button",children:z?d.jsx(Oc,{}):"Change"}),d.jsx(Cc,{type:"button",$variant:"danger",onClick:$,disabled:c||z,"data-testid":"remove-photo-button",children:z?d.jsx(Oc,{}):"Remove"})]}):d.jsx(Cc,{type:"button",$variant:"primary",onClick:C,disabled:c||z,"data-testid":"add-photo-button",children:z?d.jsx(Oc,{}):"Add Photo"})}),d.jsx(Oy,{children:"Supports JPEG, PNG, WebP up to 5MB"}),m&&d.jsx(Cy,{"data-testid":"upload-error",children:m})]}),d.jsx(Dy,{ref:v,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:H})]})};function Uy(){navigator.storage?.persist&&navigator.storage.persisted().then(l=>l?!0:navigator.storage.persist()).then(l=>{}).catch(l=>{})}const C0="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",Ri=4,yu=20,O0=ro.backupFormat,N0=1;class Wr extends Error{}const yl=l=>typeof l=="object"&&l!==null&&!Array.isArray(l),co=l=>typeof l=="string",Kt=l=>typeof l=="string"&&l.length>0,Ee=l=>typeof l=="number"&&Number.isFinite(l),bn=l=>Number.isInteger(l)&&l>=0,vn=l=>typeof l=="boolean",$y=l=>l===null||Ee(l),_h=l=>l===void 0||Ee(l),_y=l=>l==null||co(l),U0=l=>o=>typeof o=="string"&&l.includes(o),$0=U0(Ug),_0=U0($g),B0=l=>typeof l=="string"&&/\d/.test(l),By=l=>Number.isInteger(l)&&l>=0&&l<=10,Jc=l=>l===void 0||vn(l),Nc=l=>l===void 0||bn(l),Ly=new Set([...Array.from({length:21},(l,o)=>o),25]),Bh=l=>yl(l)&&Ly.has(l.segment)&&[0,1,2,3].includes(l.multiplier)&&l.segment===0==(l.multiplier===0)&&!(l.segment===25&&l.multiplier===3),Hy=l=>l===void 0||Bh(l)&&(l.aim===void 0||l.aim===null||Bh(l.aim)&&l.aim.multiplier>0)&&Jc(l.edited),Yy=l=>l===void 0||yl(l)&&Ee(l.scored)&&Nc(l.remainingBefore)&&Nc(l.remainingAfter)&&Jc(l.bust)&&Jc(l.checkout)&&(l.player===void 0||bn(l.player)&&l.player<Ri)&&Nc(l.marks),qy=l=>Array.isArray(l)&&l.length>=1&&l.length<=Ri&&l.every(o=>typeof o=="string"&&o.trim()!==""&&o.length<=yu),Gy=l=>l===void 0||yl(l)&&(l.mode==="practice"||l.mode==="x01"&&(l.start===301||l.start===501)&&vn(l.doubleIn)&&vn(l.doubleOut)||l.mode==="cricket"&&qy(l.players)),L0=l=>typeof l=="string"&&/^data:[^,]*;base64,/.test(l),Xy={id:Kt,display_name:co,default_bow_type:$0,default_distance:B0,default_target_size:_0,created_at:Ee,updated_at:Ee},Qy={id:Kt,start_time:Ee,end_time:$y,total_score:Ee,arrow_count:bn,x_count:bn,ten_count:bn,average:Ee,is_complete:vn,round_id:_y,created_at:Ee,seq:Ee},Vy={id:Kt,session_id:Kt,end_number:bn,end_total:Ee,num_arrows:bn,target_size:_0,distance:B0,bow_type:$0,created_at:Ee,seq:Ee},Zy={id:Kt,end_id:Kt,x_coord:Ee,y_coord:Ee,score:By,is_x_ring:vn,is_miss:vn,hit_timestamp:Ee,created_at:Ee,seq:Ee},Ky={...Qy,game:Gy},Jy={...Vy,visit:Yy},Py={...Zy,score:l=>Number.isInteger(l)&&l>=0&&l<=60,dart:Hy},Wy={id:Kt,dataUrl:L0,mimeType:co,fileSize:Ee,width:Ee,height:Ee,createdAt:Ee,updatedAt:Ee},Fy={id:Kt,endId:Kt,sessionId:Kt,dataUrl:L0,mimeType:co,fileSize:Ee,width:_h,height:_h,createdAt:Ee,isSynced:l=>l===void 0||vn(l)};function Vt(l){throw new Wr(`This backup is damaged (${l}).`)}function vu(l,o,s){yl(l)||Vt(`${s} is not a record`);for(const[c,f]of Object.entries(o))f(l[c])||Vt(`${s}.${c} is missing or invalid`);return l}function Fr(l,o,s){Array.isArray(l)||Vt(`${s} is missing`);const c=new Set;return l.map((f,h)=>{const g=vu(f,o,`${s}[${h}]`);return c.has(g.id)&&Vt(`${s}[${h}].id is a duplicate`),c.add(g.id),g})}function Iy(l){yl(l)||Vt("data is missing");const o=l.user===null||l.user===void 0?null:vu(l.user,Xy,"user"),s=Fr(l.sessions,Ky,"sessions"),c=Fr(l.ends,Jy,"ends"),f=Fr(l.arrows,Py,"arrows");f.forEach((y,v)=>{y.dart&&y.dart.segment*y.dart.multiplier!==y.score&&Vt(`arrows[${v}].score does not match its dart`)}),(!Number.isInteger(l.seq)||l.seq<1)&&Vt("seq is missing or invalid");const h=new Set(s.map(y=>y.id));c.forEach((y,v)=>{h.has(y.session_id)||Vt(`ends[${v}] refers to a missing session`)});const g=new Set(c.map(y=>y.id));return f.forEach((y,v)=>{g.has(y.end_id)||Vt(`arrows[${v}] refers to a missing end`)}),{user:o,sessions:s,ends:c,arrows:f,seq:l.seq}}function ev(l){const o=O0;let s;try{s=JSON.parse(l)}catch{throw new Wr("This file is not valid JSON.")}if(!yl(s)||s.format!==o)throw new Wr("This file is not a Darts backup.");const{version:c}=s;if((typeof c!="number"||!Number.isInteger(c)||c<1)&&Vt("version is missing or invalid"),c>N0)throw new Wr("This backup was made by a newer version of the app. Update the app and try again.");const f=Iy(s.data),h=s.profilePicture===null||s.profilePicture===void 0?null:vu(s.profilePicture,Wy,"profilePicture"),g=s.endPictures===void 0?[]:Fr(s.endPictures,Fy,"endPictures");return{format:o,version:c,exportedAt:String(s.exportedAt??""),data:f,profilePicture:h,endPictures:g}}function tv(l){return new Promise((o,s)=>{const c=new FileReader;c.onload=()=>o(String(c.result)),c.onerror=()=>s(c.error),c.readAsDataURL(l)})}async function av(l){return(await fetch(l)).blob()}async function Lh(l){const{blob:o,...s}=l;return{...s,dataUrl:await tv(o)}}async function Hh(l){const{dataUrl:o,...s}=l;return{...s,blob:await av(o)}}async function nv(){const[l,o,s]=await Promise.all([Ti().exportData(),Bg(),Lg()]);return{format:O0,version:N0,exportedAt:new Date().toISOString(),data:l,profilePicture:o?await Lh(o):null,endPictures:await Promise.all(s.map(Lh))}}async function lv(){const l=await nv(),o=new Blob([JSON.stringify(l)],{type:"application/json"}),s=URL.createObjectURL(o),c=document.createElement("a");c.href=s,c.download=`${ro.backupFilePrefix}-${l.exportedAt.slice(0,10)}.json`,document.body.appendChild(c),c.click(),document.body.removeChild(c),setTimeout(()=>URL.revokeObjectURL(s),1e4)}async function iv(l){let o,s;try{o=l.profilePicture?await Hh(l.profilePicture):null,s=(await Promise.all(l.endPictures.map(Hh))).map(c=>({...c,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await Ti().replaceData(l.data,[{kind:"attachment",key:"profilePicture",value:o}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await _g(s)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const rv=u.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,ov=u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,sv=u.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,cv=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,Yh=u.button`
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #1f2937;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f3f4f6;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`,uv=u.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${l=>l.$error?"#dc2626":"#047857"};
`;function H0(){const l=w.useRef(null),[o,s]=w.useState(!1),[c,f]=w.useState(null),h=async()=>{s(!0),f(null);try{await lv(),f({message:"Backup file downloaded.",error:!1})}catch{f({message:"Export failed.",error:!0})}finally{s(!1)}},g=async y=>{f(null);let v;try{v=ev(await y.text())}catch(b){f({message:b instanceof Error?b.message:"Invalid file.",error:!0});return}const m=v.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${m} session${m===1?"":"s"})? Data not in the backup will be lost.`)){s(!0);try{await iv(v),window.location.reload()}catch(b){f({message:b instanceof Error?b.message:"Import failed.",error:!0}),s(!1)}}};return d.jsxs(rv,{"data-testid":"local-data-section",children:[d.jsx(ov,{children:"Your data"}),d.jsx(sv,{children:C0}),d.jsxs(cv,{children:[d.jsx(Yh,{type:"button",onClick:h,disabled:o,"data-testid":"export-data-button",children:"Export data"}),d.jsx(Yh,{type:"button",onClick:()=>l.current?.click(),disabled:o,"data-testid":"import-data-button",children:"Import data"}),d.jsx("input",{ref:l,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:y=>{const v=y.target.files?.[0];y.target.value="",v&&g(v)}})]}),c&&d.jsx(uv,{$error:c.error,role:"status",children:c.message})]})}const dv=u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${l=>l.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
  /* Performance optimization */
  will-change: opacity;
  backface-visibility: hidden;
  /* Prevent scroll chaining */
  overscroll-behavior: contain;

  @media (max-height: 500px) {
    padding: 0;
  }

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
    /* Prevent pull-to-refresh on mobile */
    touch-action: none;
  }
`,fv=u.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  /* Never taller than the screen (dvh: mobile browser chrome included). The
     body scrolls inside; the header and the Save/Cancel footer stay put. */
  max-height: calc(100vh - 32px);
  max-height: calc(100dvh - 32px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  /* Performance optimization */
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 100vh;
    max-height: 100dvh;
    margin: 0;
    /* Allow vertical scrolling but prevent other touch gestures */
    touch-action: pan-y;
    /* Use fixed positioning on mobile to prevent keyboard issues */
    position: relative;
  }

  @media (max-height: 500px) {
    max-height: 100vh;
    max-height: 100dvh;
  }
`,pv=u.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,hv=u.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,xv=u.button`
  position: absolute;
  top: 50%;
  right: 16px;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-size: 18px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,mv=u.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,gv=u.div`
  padding: 16px 24px;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  -webkit-overflow-scrolling: touch;
  /* Prevent scroll chaining on mobile */
  overscroll-behavior: contain;
  /* Improve scrolling performance */
  will-change: scroll-position;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px;
  }
`,Uc=u.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,bv=u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,yv=u.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,vv=u.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,wv=u.input`
  width: 100%;
  padding: 10px 14px;
  border: 2px solid ${l=>l.$hasError?"#ef4444":"#e5e7eb"};
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  transition: all 0.2s ease;
  caret-color: #3b82f6; /* Override global transparent caret */

  &:focus {
    outline: none;
    border-color: ${l=>l.$hasError?"#ef4444":"#3b82f6"};
    box-shadow: 0 0 0 3px
      ${l=>l.$hasError?"rgba(239, 68, 68, 0.1)":"rgba(59, 130, 246, 0.1)"};
  }

  &::placeholder {
    color: #9ca3af;
  }
`,Sv=u.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,zv=u.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,Ev=u.div`
  flex: none;
  display: flex;
  gap: 12px;
  padding: 12px 24px;
  border-top: 1px solid #e5e7eb;
  background: #ffffff;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 10px 20px;
    gap: 8px;
  }
`,qh=u.button`
  flex: 1;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  ${l=>l.$variant==="primary"?`
    background: #3b82f6;
    color: #ffffff;
    border: 2px solid #3b82f6;

    &:hover:not(:disabled) {
      background: #2563eb;
      border-color: #2563eb;
    }

    &:disabled {
      background: #ffffff;
      border-color: #d1d5db;
      cursor: not-allowed;
    }
  `:`
    background: #ffffff;
    color: #374151;
    border: 2px solid #e5e7eb;

    &:hover:not(:disabled) {
      background: #f3f4f6;
      border-color: #9ca3af;
    }
  `}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`,jv=u.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`,kv=u.div`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;

  @media (max-width: 768px) {
    padding: 12px;
    gap: 8px;
    margin-bottom: 0;
  }
`,$c=u.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,_c=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,wu=u.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-weight: bold;
  font-size: 0.8rem;
  color: #374151;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,Su=u.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,Tv=({selectedBowType:l,availableBowTypes:o,onSelect:s,"data-testid":c})=>{const[f,h]=w.useState(!1),g=o.find(y=>y.type===l);return d.jsxs("div",{"data-testid":c,children:[d.jsxs(wu,{type:"button",onClick:()=>h(!0),"aria-label":`Current bow type: ${g?.displayName}. Click to change bow type.`,title:`Current: ${g?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[d.jsx(xu,{iconPath:g?.iconPath||Xt("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${g?.displayName} bow`,size:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g?.displayName}),d.jsx(Su,{"aria-hidden":"true"})]}),d.jsx(j0,{isOpen:f,selectedBowType:l,availableBowTypes:o,onSelect:s,onClose:()=>h(!1)})]})},Av=({selectedDistance:l,availableDistances:o,onSelect:s,"data-testid":c})=>{const[f,h]=w.useState(!1),g=l?.label||"Select Distance";return d.jsxs("div",{"data-testid":c,children:[d.jsxs(wu,{type:"button",onClick:()=>h(!0),"aria-label":`Current distance: ${g}. Click to change distance.`,title:`Current: ${g}`,"data-testid":"distance-selector-button",children:[g,d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g}),d.jsx(Su,{"aria-hidden":"true"})]}),d.jsx(D0,{isOpen:f,selectedDistance:l,availableDistances:o,onSelect:s,onClose:()=>h(!1)})]})},Mv=({selectedTargetSize:l,availableTargetSizes:o,onSelect:s,"data-testid":c})=>{const[f,h]=w.useState(!1),g=o.find(y=>y.size===l);return d.jsxs("div",{"data-testid":c,children:[d.jsxs(wu,{type:"button",onClick:()=>h(!0),"aria-label":`Current target size: ${g?.displayName}. Click to change target size.`,title:`Current: ${g?.displayName} target`,"data-testid":"target-size-selector-button",children:[d.jsx(mu,{size:l,iconSize:28}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g?.displayName}),d.jsx(Su,{"aria-hidden":"true"})]}),d.jsx(T0,{isOpen:f,selectedTargetSize:l,availableTargetSizes:o,onSelect:s,onClose:()=>h(!1)})]})};w.memo(({isOpen:l,onClose:o,triggerElementRef:s})=>{const c=w.useRef(null),f=w.useRef(null),h=w.useRef(null),g=w.useRef(null),{profile:y,saveProfile:v,validationErrors:m,validateDisplayName:b}=pu(),{availableBowTypes:z,selectedBowType:E}=E0(),{availableDistances:T,selectedDistance:C}=R0(),{availableTargetSizes:H,selectedTargetSize:$}=k0(),[L,N]=w.useState({displayName:"",defaultBowType:E,defaultDistance:C,defaultTargetSize:$}),[Y,G]=w.useState(!1),[V,K]=w.useState(!1),[ce,de]=w.useState(null);w.useEffect(()=>{l&&requestAnimationFrame(()=>{N({displayName:y?.displayName||"",defaultBowType:E,defaultDistance:C||T[0]||{value:18,label:"18m"},defaultTargetSize:$}),K(!1),de(null)})},[l,y,E,C,$,T]),w.useEffect(()=>{if(L.displayName.length>pl)de(`Display name must be no more than ${pl} characters`);else{const O=b(L.displayName);de(O)}},[L.displayName,b]),w.useEffect(()=>{!l&&s?.current&&s.current.focus()},[l,s]),w.useEffect(()=>{if(!l)return;const O={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=O.overflow,document.body.style.position=O.position,document.body.style.width=O.width}},[l]),w.useEffect(()=>{if(!l)return;const O=c.current?.querySelector("[data-modal-body]");if(!O)return;let q;const Q=()=>{if(document.activeElement instanceof HTMLElement){const ne=document.activeElement.tagName.toLowerCase();(ne==="input"||ne==="textarea")&&(clearTimeout(q),q=setTimeout(()=>{document.activeElement.blur()},100))}};return O.addEventListener("scroll",Q,{passive:!0}),()=>{O.removeEventListener("scroll",Q),clearTimeout(q)}},[l]),w.useEffect(()=>{if(!l)return;const O=Q=>{if(Q.key==="Escape"){o();return}if(Q.key==="Tab"){const ne=c.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ne&&ne.length>0){const he=ne[0],Oe=ne[ne.length-1];Q.shiftKey&&document.activeElement===he?(Q.preventDefault(),Oe.focus()):!Q.shiftKey&&document.activeElement===Oe&&(Q.preventDefault(),he.focus())}}},q=Q=>{c.current&&!c.current.contains(Q.target)&&o()};return document.addEventListener("keydown",O),document.addEventListener("mousedown",q),()=>{document.removeEventListener("keydown",O),document.removeEventListener("mousedown",q)}},[l,o]),w.useEffect(()=>{l&&g.current&&requestAnimationFrame(()=>{g.current?.focus()})},[l]);const ee=w.useCallback((O,q)=>{N(Q=>{const ne={...Q,[O]:q};return K(!0),ne})},[]),F=async O=>{O.preventDefault(),G(!0);try{await v(L)&&(K(!1),o(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{G(!1)}},oe=()=>{o()},I=ce||m.displayName,He=L.displayName.length>pl,Ye=V&&!Y&&!He;return l?d.jsx(dv,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:d.jsxs(fv,{ref:c,"data-testid":"profile-modal",children:[d.jsxs(pv,{children:[d.jsx(hv,{id:"profile-modal-title",children:"Edit Profile"}),d.jsx(xv,{ref:g,onClick:o,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),d.jsxs(mv,{onSubmit:F,children:[d.jsxs(gv,{"data-modal-body":!0,children:[d.jsx(Uc,{children:d.jsx(Ny,{})}),d.jsx(Uc,{children:d.jsxs(yv,{children:[d.jsx(vv,{htmlFor:"displayName",children:"Name"}),d.jsx(wv,{ref:f,id:"displayName",type:"text",value:L.displayName,onChange:O=>ee("displayName",O.target.value),placeholder:"Enter your name",maxLength:pl+10,$hasError:!!I,"aria-describedby":I?"displayName-error":void 0}),I&&d.jsxs(Sv,{id:"displayName-error",role:"alert",children:[d.jsx(zv,{children:"⚠"}),I]})]})}),d.jsxs(Uc,{children:[d.jsx(bv,{children:"Archery Preferences"}),d.jsxs(kv,{children:[d.jsxs(_c,{children:[d.jsx(Tv,{selectedBowType:L.defaultBowType,availableBowTypes:z,onSelect:O=>ee("defaultBowType",O),"data-testid":"profile-bow-type-selector"}),d.jsx($c,{children:"Bow Type"})]}),d.jsxs(_c,{children:[d.jsx(Av,{selectedDistance:L.defaultDistance,availableDistances:T,onSelect:O=>ee("defaultDistance",O),"data-testid":"profile-distance-selector"}),d.jsx($c,{children:"Distance"})]}),d.jsxs(_c,{children:[d.jsx(Mv,{selectedTargetSize:L.defaultTargetSize,availableTargetSizes:H,onSelect:O=>ee("defaultTargetSize",O),"data-testid":"profile-target-size-selector"}),d.jsx($c,{children:"Target Size"})]})]})]}),d.jsx(H0,{})]}),d.jsxs(Ev,{"data-testid":"profile-modal-footer",children:[d.jsx(qh,{ref:h,type:"submit",$variant:"primary",disabled:!Ye,"aria-label":"Save",title:"Save",children:Y?d.jsx(jv,{}):d.jsx("span",{style:{color:"#10b981"},children:"✓"})}),d.jsxs(qh,{type:"button",$variant:"secondary",onClick:oe,disabled:Y,"aria-label":"Cancel",title:"Cancel",children:[d.jsx("span",{style:{color:"#ef4444"},children:"✕"}),d.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});u.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;u.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    /* minmax(0, ...): a select is as wide as its longest option, which
       must not widen the column past a 320px screen */
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;u.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;u.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`;u.select`
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.input`
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;u.button`
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    color: #1f2937;
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 768px) {
    padding: 12px;
    width: 100%;
  }
`;u.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;u.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`;u.div`
  font-size: 36px;
  font-weight: 700;
  color: ${l=>l.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;u.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;u.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;u.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`;u.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`;u.span`
  font-weight: 600;
  color: #1f2937;
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 0;
  position: relative;
  overflow: hidden;
  pointer-events: none;

  @media (max-width: 768px) {
    border-radius: 8px;
  }
`;u.svg`
  user-select: none;
  border: none;
  border-radius: 12px;
  background: #f3f4f6;
  width: 100%;
  height: 100%;
  cursor: default;

  @media (max-width: 768px) {
    border-radius: 8px;
  }
`;u.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;u.circle`
  stroke: ${l=>l.$isMiss?"#9ca3af":l.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${l=>l.$isMiss?"#6b7280":l.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${l=>l.$isMiss?.7:.9};
`;u.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 10px;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: ${l=>l.$isMiss?"#374151":"#000000"};
  stroke-width: 0.5;
  pointer-events: none;
  user-select: none;
`;u.circle`
  fill: none;
  stroke: ${i0.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`;u.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;u.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`;u.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`;u.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`;u.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`;u.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${l=>{switch(l.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${l=>{switch(l.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`;u.div`
  margin-top: 4px;
`;u.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;u.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`;u.div`
  position: absolute;
  background: #1f2937;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  max-width: 200px;
  z-index: 1000;
  pointer-events: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;u.div`
  position: relative;
`;u.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`;u.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`;u.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`;u.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`;u.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;u.div`
  margin-bottom: 20px;
`;u.select`
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;u.div`
  display: flex;
  flex-direction: column;
`;u.div`
  display: flex;
  flex-direction: column;
`;u.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;u.div`
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;

  @media (max-width: 768px) {
    min-height: 250px;
  }
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;u.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;u.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`;u.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`;u.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`;u.div`
  width: ${l=>l.$width}%;
  height: 100%;
  background: ${l=>l.$color};
`;u.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`;u.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  color: #374151;

  th,
  td {
    padding: 4px 6px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  th:first-child,
  td:first-child {
    text-align: left;
  }
  thead th {
    color: #6b7280;
    font-weight: 600;
    border-bottom: 1px solid #e5e7eb;
  }
`;u.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;u.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;u.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: #6b7280;
    padding: 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 10px 8px;
    border-bottom: 1px solid #f3f4f6;
  }

  @media (max-width: 768px) {
    font-size: 12px;

    th,
    td {
      padding: 6px 4px;
    }
  }
`;u.tr`
  cursor: pointer;

  &:hover,
  &:focus {
    background: #eff6ff;
    outline: none;
  }
`;u.span`
  color: #9ca3af;
  font-size: 12px;
`;u.div`
  text-align: center;
  padding: 32px 16px;
  color: #6b7280;
  font-size: 14px;
`;u.div`
  font-size: 12px;
  color: #1d4ed8;
`;u.span`
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
`;u.button`
  display: block;
  margin: 16px auto 0;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #3b82f6;
  background: #ffffff;
  border: 2px solid #3b82f6;
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th,
  td {
    padding: 8px;
    text-align: right;
    border-bottom: 1px solid #f3f4f6;
  }

  th:first-child,
  td:first-child {
    text-align: left;
  }

  th {
    font-size: 12px;
    color: #6b7280;
  }
`;u.p`
  font-size: 14px;
  color: #1f2937;
  margin: 12px 0 0 0;
`;u.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;u.button`
  background: transparent;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  /* Finger-sized on touch screens */
  min-height: 40px;
  padding: 4px 0;
  margin-bottom: 4px;
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.div`
  font-size: 14px;
  color: #1d4ed8;
  margin: -4px 0 12px 0;
`;u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  font-size: 14px;
  color: #6b7280;

  strong {
    color: #1f2937;
    font-size: 18px;
    display: block;
  }
`;u.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    color: #6b7280;
    padding: 6px 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 8px;
    border-bottom: 1px solid #f3f4f6;
  }
`;u.div`
  text-align: center;
  padding: 40px 16px;
  color: #6b7280;
`;u.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 16px 0 8px 0;
`;u.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    color: #6b7280;
    padding: 6px 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 8px;
    border-bottom: 1px solid #f3f4f6;
  }
`;u.button`
  background: none;
  border: none;
  /* The tap area fills the row's height (the cell's padding), so it is
     finger-sized without taking room or overlapping the next row's link */
  padding: 8px 0;
  margin: -8px 0;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
`;u.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${l=>l.$isOpen?"flex":"none"};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 0;
    align-items: flex-start;
  }
`;u.div`
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 1200px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);

  @media (max-width: 768px) {
    max-height: 100vh;
    border-radius: 0;
    height: 100vh;
  }
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;u.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;u.button`
  background: transparent;
  border: none;
  font-size: 28px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1;
  transition: all 0.2s ease;
  border-radius: 8px;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }

  &:active {
    transform: scale(0.95);
  }
`;u.div`
  overflow-y: auto;
  padding: 24px;
  flex: 1;

  @media (max-width: 768px) {
    padding: 16px;
  }

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f3f4f6;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
  }
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`;u.div`
  padding: 40px 20px;
  text-align: center;
`;u.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`;u.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;u.button`
  margin-top: 16px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #2563eb;
  }

  &:active {
    transform: scale(0.98);
  }
`;u.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
`;u.button`
  background: transparent;
  border: none;
  border-bottom: 3px solid
    ${l=>l.$active?"#3b82f6":"transparent"};
  margin-bottom: -2px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: ${l=>l.$active?"#1f2937":"#6b7280"};
  cursor: pointer;
`;u.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #2563eb;
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
`;class Rv{constructor(){At(this,"listeners",new Set);At(this,"_isOnline",lu);At(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});At(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(o){return this.listeners.add(o),()=>{this.listeners.delete(o)}}notifyListeners(o){this.listeners.forEach(s=>{try{s(o)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const yn=new Rv;function Dv(){const[l,o]=ma.useState(yn.isOnline);return ma.useEffect(()=>yn.addListener(o),[]),l}function Cv(l,o){return o?l.sessionToken&&l.sessionToken!==o?{action:"drop",reason:"token-mismatch"}:!l.sessionToken&&l.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:l.sessionToken??o}:{action:"defer"}}function Ov(l){return{"Content-Type":"application/json","X-Session-Token":l}}const Gh=5,Nv=1e3,Uv=6e4;class $v{constructor(){At(this,"listeners",new Set);At(this,"isSyncing",!1);At(this,"pendingCount",0);At(this,"lastSyncTime");At(this,"lastError");At(this,"syncIntervalId");At(this,"handleNetworkChange",o=>{o&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});yn.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{yn.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const o=await Ec();this.pendingCount=o.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(o){return this.listeners.add(o),o(this.getStatus()),()=>{this.listeners.delete(o)}}notifyListeners(){const o=this.getStatus();this.listeners.forEach(s=>{try{s(o)}catch{}})}async syncAll(){if(!this.isSyncing&&yn.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const o=await Ec();if(o.length===0)return;const s=o.sort((c,f)=>c.timestamp-f.timestamp);for(const c of s)await this.syncItem(c);this.lastSyncTime=Date.now()}catch(o){this.lastError=o instanceof Error?o.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(o){const s=Hg(o);try{const c=await Qa(),f=Cv(s,c);if(f.action==="defer")return;if(f.action==="drop"){await yi(s.id);return}if(s.type==="upload-picture")await this.syncPictureUpload(s,f.token);else{const h=await fetch(s.endpoint,{method:s.method,headers:Ov(f.token),body:JSON.stringify(s.data)});if(!h.ok){if(h.status===401||h.status===403){const g=await h.json().catch(()=>({}));if(g.code!=="ORIGIN_NOT_ALLOWED"&&(g.code==="SESSION_NOT_FOUND"||g.error?.includes("expired")||g.error?.includes("invalid"))){await yi(s.id);return}}throw new Error(`HTTP ${h.status}: ${h.statusText}`)}await yi(s.id)}}catch(c){if(s.retryCount+=1,s.lastError=c instanceof Error?c.message:"Unknown error",s.retryCount>=Gh)await wh(s);else{const f=Math.min(Nv*Math.pow(2,s.retryCount),Uv);await wh(s),await new Promise(h=>setTimeout(h,f))}}}async syncPictureUpload(o,s){try{const c=o.data,{pictureId:f,sessionId:h,endId:g}=c,y=await Yg(f);if(!y)throw new Error(`Picture ${f} not found in offline storage`);if(!y.blob)throw new Error(`Picture ${f} has no blob data`);const v=new FormData,m=new File([y.blob],`picture_${f}.jpg`,{type:y.mimeType});v.append("endPicture",m);const b=await fetch(o.endpoint,{method:"POST",headers:{"X-Session-Token":s},body:v});if(!b.ok){const E=await b.text();throw new Error(`HTTP ${b.status}: ${b.statusText} - ${E}`)}const z=await b.json();await qg(f),await yi(o.id)}catch(c){throw c}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const o=await Ec();for(const s of o)s.retryCount>=Gh&&await yi(s.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const Pc=new $v;function _v(){const[l,o]=ma.useState(Pc.getStatus());return ma.useEffect(()=>Pc.addListener(o),[]),l}function Bv(){return Pc.triggerSync()}u.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  font-size: 14px;
  color: #374151;
  /* Never wider than the screen: on phones a wider element zooms the
     whole page out (the select is as wide as its longest option) */
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow-wrap: anywhere;
`;u.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
`;u.select`
  padding: 6px 8px;
  font-size: 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
  color: #1f2937;
  flex: 1 1 0;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  text-overflow: ellipsis;

  &:disabled {
    color: #6b7280;
    background: #f9fafb;
  }
`;u.span`
  strong {
    color: #1f2937;
  }
`;u.span`
  font-weight: 600;
  color: ${l=>l.$ahead===null?"#6b7280":l.$ahead?"#059669":"#dc2626"};
`;u.div`
  font-weight: 600;
  color: #1d4ed8;
`;u.div`
  font-size: 12px;
  color: #6b7280;
`;const Re="(orientation: landscape) and (max-height: 500px)",Y0=tu`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
`,Lv=tu`
  @media ${Re} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`,q0=l=>tu`
  grid-area: target;
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  min-width: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Side-column layout: if the column outgrows the screen and it scrolls,
     the target stays one screen tall and in view. */
  @media ${l} {
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 24px);
  }
`,Hv=q0(Re),G0=ro.localNoteDismissedKey,xl="--local-note-space",Yv=8,qv=u.div`
  position: fixed;
  left: var(--local-note-left, 50%);
  right: var(--local-note-right, auto);
  bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  transform: var(--local-note-transform, translateX(-50%));
  z-index: 900;
  width: var(--local-note-width, max-content);
  max-width: var(--local-note-max-width, min(92vw, 420px));
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 10px 8px 12px;
  border-radius: 10px;
  background: rgba(31, 41, 55, 0.92);
  color: #f9fafb;
  font-size: 12px;
  line-height: 1.4;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`,Gv=u.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  width: 40px;
  height: 40px;
  margin: -12px -10px -12px -12px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;function Xv(){try{return localStorage.getItem(G0)==="1"}catch{return!1}}function Qv(){const[l,o]=w.useState(Xv),s=w.useRef(null);if(w.useLayoutEffect(()=>{const f=s.current;if(!f)return;const h=document.documentElement,g=()=>{const v=window.innerHeight-f.getBoundingClientRect().top+Yv;h.style.setProperty(xl,`${Math.max(0,Math.ceil(v))}px`)};g(),window.addEventListener("resize",g);const y=typeof ResizeObserver>"u"?null:new ResizeObserver(g);return y?.observe(f),()=>{window.removeEventListener("resize",g),y?.disconnect(),h.style.removeProperty(xl)}},[l]),l)return null;const c=()=>{try{localStorage.setItem(G0,"1")}catch{}o(!0)};return d.jsxs(qv,{ref:s,role:"note","data-testid":"local-mode-note",children:[d.jsx("span",{children:C0}),d.jsx(Gv,{type:"button",onClick:c,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const Vv=u.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-weight: bold;
  font-size: 0.8rem;
  color: #374151;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,Zv=u.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,Kv=u.div`
  position: relative;
  display: flex;
  align-items: center;
`;w.memo(({currentEnd:l,onSelect:o,fixedDistance:s,className:c,"data-testid":f})=>{const{selectedDistance:h,availableDistances:g,selectDistance:y}=R0(l,o,s),[v,m]=w.useState(!1),b=()=>{m(!0)},z=()=>{m(!1)},E=async T=>{await y(T)};return d.jsxs(Kv,{className:c,"data-testid":f,children:[d.jsxs(Vv,{onClick:b,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${h.label}. Click to change distance.`,title:`Current: ${h.label}`,"data-testid":"distance-selector-button",children:[h.label,d.jsx(Zv,{"aria-hidden":"true"})]}),d.jsx(D0,{isOpen:v,selectedDistance:h,availableDistances:g,onSelect:E,onClose:z})]})});function Xh(){return!lu}const Jv=(l,o)=>{const[s,c]=w.useState([]),[f,h]=w.useState(!1),[g,y]=w.useState(null),v=w.useRef(new Set),m=w.useCallback(async()=>{if(!(!l||!o)){h(!0),y(null);try{const T=(await Gg(o)).map(H=>{const $=URL.createObjectURL(H.blob);return v.current.add($),{id:H.id,endId:H.endId,mimeType:H.mimeType,fileSize:H.fileSize,width:H.width||0,height:H.height||0,url:$,createdAt:H.createdAt,updatedAt:H.createdAt}});c(T);const C=Xh()}catch(E){const T=E instanceof Error?E.message:"Failed to fetch end pictures";y(T)}finally{h(!1)}}},[l,o]),b=w.useCallback(async E=>{if(!l||!o)return y("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(E.type.toLowerCase())){const C=`Invalid file type: ${E.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return y(C),!1}try{const C=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let H,$;try{const V=await createImageBitmap(E);H=V.width,$=V.height,V.close()}catch{}const L={id:C,endId:o,sessionId:l,blob:E,mimeType:E.type,fileSize:E.size,width:H,height:$,createdAt:Date.now(),isSynced:!1};await Qg(L);const N=URL.createObjectURL(E);v.current.add(N);const Y={id:C,endId:o,mimeType:E.type,fileSize:E.size,width:H||0,height:$||0,url:N,createdAt:L.createdAt,updatedAt:L.createdAt};c(V=>[...V,Y]);const G=Xh();return!0}catch(C){const H=C instanceof Error?C.message:"Upload failed";return y(H),!1}},[l,o]),z=w.useCallback(async E=>{const T=await Qa();if(!T||!l||!o)return y("Missing authentication or session/end information"),!1;try{const H=await(await fetch(`${Xg}/sessions/${l}/ends/${o}/pictures/${E}`,{method:"DELETE",headers:{"X-Session-Token":T}})).json();if(!H.success)throw new Error(H.error||"Failed to delete picture");return c($=>{const L=$.find(N=>N.id===E);return L&&L.url.startsWith("blob:")&&(URL.revokeObjectURL(L.url),v.current.delete(L.url)),$.filter(N=>N.id!==E)}),!0}catch(C){const H=C instanceof Error?C.message:"Delete failed";return y(H),!1}},[l,o]);return w.useEffect(()=>{m()},[m]),w.useEffect(()=>{const E=v.current;return()=>{E.forEach(T=>{T.startsWith("blob:")&&URL.revokeObjectURL(T)}),E.clear()}},[]),{pictures:s,isLoading:f,error:g,uploadEndPicture:b,deleteEndPicture:z,refetch:m}},X0=({title:l,subtitle:o,showSpinner:s=!1})=>d.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[s&&d.jsxs(d.Fragment,{children:[d.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),d.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),d.jsxs("div",{style:{textAlign:"center"},children:[d.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:l}),o&&d.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:o})]})]}),Pv=u.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;

  @media (max-width: 768px) {
    padding: 8px;
    gap: 12px;
  }
`,Wv=u.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`;u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;u.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;u.div`
  font-size: 14px;
  color: #6b7280;
`;u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`;u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;const eo=`${Re}, (orientation: landscape) and (min-aspect-ratio: 6/5)`;u(Pv)`
  ${Y0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${xl}, 0px));
  gap: 12px;
  padding: var(--pad-y) 16px var(--pad-bottom);

  @media (max-width: 768px) {
    --pad-y: 8px;
    padding: var(--pad-y) 8px var(--pad-bottom);
    gap: 8px;
  }

  /* Side column: fitScreen's sideColumnOnShortLandscape grid, plus the round
     panel under the action bar, so a round's progress and notes never push
     the buttons down. The column stops at 400px (what a large phone turned
     sideways gives it): on wide screens the extra width goes to the
     target's area, which leaves room for a miss beside the face. */
  @media ${eo} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(
        min(240px, 50%),
        min(42%, 400px)
      );
    grid-template-rows: auto minmax(0, 1fr) auto auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls'
      'target round';
  }
`;u(Wv)`
  flex: none;
  grid-area: header;
  position: relative;

  @media ${Re} {
    padding: 8px 12px;
    gap: 8px;
  }
`;u.a`
  position: absolute;
  top: 14px;
  right: 20px;
  font-size: 12px;
  line-height: 16px;
  color: #6b7280;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: #374151;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    top: 10px;
    right: 16px;
  }

  @media ${Re} {
    top: 8px;
    right: 12px;
  }
`;u.div`
  ${q0(eo)}

  @media ${eo} {
    height: calc(100dvh - var(--pad-y) - var(--pad-bottom));
  }
`;u.div`
  grid-area: round;
  min-width: 0;
`;u.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;u.div`
  flex: none;
  grid-area: controls;
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`;u.button`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  border: 2px solid;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 16px;
    min-height: 40px;
  }

  ${l=>l.$isConnected==="left"?"border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;":l.$isConnected==="right"?"border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;":""}

  ${l=>{switch(l.$variant){case"primary":return`
          background: #3b82f6;
          border-color: #2563eb;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #2563eb;
            border-color: #1d4ed8;
          }
        `;case"danger":return`
          background: #ef4444;
          border-color: #dc2626;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #b91c1c;
          }
        `;default:return`
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;

          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
        `}}}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`;u.div`
  display: flex;
  align-items: center;
`;u.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  border: 2px solid;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 12px;
    min-height: 40px;
  }

  ${l=>l.$isConnected==="left"?"border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;":l.$isConnected==="right"?"border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;":""}

  ${l=>{switch(l.$variant){case"primary":return`
          background: #3b82f6;
          border-color: #2563eb;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #2563eb;
            border-color: #1d4ed8;
          }
        `;case"danger":return`
          background: #ef4444;
          border-color: #dc2626;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #b91c1c;
          }
        `;default:return`
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;

          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
        `}}}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`;u.input`
  display: none;
`;u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`;u.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;u.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;u(bu)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`;u.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;

  @media (max-height: 500px) {
    padding: 8px;
  }
`;u.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  max-height: 90dvh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 28px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`;u.div`
  width: min(100%, calc(90dvh - 150px));
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  font-size: 11px;
  color: #6b7280;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .distance {
    color: #10b981;
    font-weight: 600;
  }

  .bow-type {
    color: #3b82f6;
    font-weight: 600;
  }

  .target-size {
    color: #8b5cf6;
    font-weight: 600;
  }
`;u.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 8px
    max(8px, env(safe-area-inset-bottom, 0px), var(${xl}, 0px));
  overflow-y: auto;
  background: #f8f9fa;
`;u.div`
  flex: 1 1 0;
  min-height: min(160px, 40dvh);
  display: flex;
  flex-direction: column;
  gap: 8px;

  & > * {
    flex: 1 1 0;
    min-width: 0;
    min-height: 0;
  }

  @media ${eo} {
    flex-direction: row;
  }
`;u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`;u.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;u.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;u.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
`;u.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
`;u.div`
  color: #3b82f6;
  cursor: pointer;
  padding: 12px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 500;
  background: #f8f9fa;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: #e5e7eb;
    color: #2563eb;
    border-color: #3b82f6;
  }
`;u.button`
  color: white;
  background: #dc2626;
  cursor: pointer;
  padding: 12px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 600;
  border: 2px solid #dc2626;
  font-size: 14px;
  width: 100%;
  text-align: center;
  grid-column: 1 / -1;

  &:hover {
    background: #b91c1c;
    border-color: #b91c1c;
    box-shadow: 0 4px 6px -1px rgba(220, 38, 38, 0.3);
  }

  &:active {
    transform: translateY(1px);
  }
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;u.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;u.div`
  margin-bottom: 24px;
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;u.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;u.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;u.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;u.span`
  color: #9ca3af;
  font-style: italic;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;u.div`
  margin-bottom: 24px;
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;u.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;u.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;u.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;u.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;

  ${l=>l.variant==="complete"?`
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `:`
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fde68a;
    `}
`;u.span`
  color: #9ca3af;
  font-style: italic;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;u.div`
  margin-bottom: 24px;
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;u.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;u.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;u.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;u.span`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: bold;

  ${l=>l.score===10?`
      background: #dcfce7;
      color: #166534;
      border: 2px solid #bbf7d0;
    `:l.score>=8?`
      background: #dbeafe;
      color: #1d4ed8;
      border: 2px solid #bfdbfe;
    `:l.score>=6?`
      background: #fef3c7;
      color: #92400e;
      border: 2px solid #fde68a;
    `:l.score>0?`
      background: #fed7d7;
      color: #c53030;
      border: 2px solid #fbb6ce;
    `:`
      background: #f3f4f6;
      color: #374151;
      border: 2px solid #d1d5db;
    `}
`;u.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  margin-left: 8px;

  ${l=>l.variant==="x-ring"?`
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `:l.variant==="miss"?`
      background: #fef2f2;
      color: #dc2626;
      border: 1px solid #fecaca;
    `:`
      background: #dbeafe;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    `}
`;u.div`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  text-align: center;
`;u.div`
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: bold;
  color: #374151;
`;u.span`
  color: #9ca3af;
  font-style: italic;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;u.div`
  margin-bottom: 24px;
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;u.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;u.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;u.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;u.span`
  color: #9ca3af;
  font-style: italic;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 700px;
  width: 90%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;u.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;u.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;u.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;u.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;u.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;u.span`
  color: #9ca3af;
  font-style: italic;
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  min-height: 200px;
`;u.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;u.div`
  width: 32px;
  height: 32px;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;u.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;u.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;u.div`
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;u.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;

  ${l=>{switch(l.$mimeType){case"image/jpeg":return`
          background: #fef3c7;
          color: #d97706;
          border: 1px solid #fde68a;
        `;case"image/png":return`
          background: #dbeafe;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        `;case"image/webp":return`
          background: #dcfce7;
          color: #059669;
          border: 1px solid #bbf7d0;
        `;default:return`
          background: #f3f4f6;
          color: #374151;
          border: 1px solid #d1d5db;
        `}}}
`;u.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  margin-top: 8px;
`;u.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid transparent;

  ${l=>{switch(l.$variant){case"danger":return`
          background: #ef4444;
          color: #ffffff;
          border-color: #ef4444;
          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #dc2626;
          }
          &:disabled {
            background: #f87171;
            border-color: #f87171;
            cursor: not-allowed;
          }
        `;default:return`
          background: #ffffff;
          color: #374151;
          border-color: #d1d5db;
          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
          &:disabled {
            background: #f9fafb;
            color: #9ca3af;
            cursor: not-allowed;
          }
        `}}}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`;u.button`
  padding: 4px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: ${l=>l.$hasOnClick?"pointer":"default"};
  transition: all 0.2s ease;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  &:hover {
    ${l=>l.$hasOnClick&&`
      background: #f9fafb;
      border-color: #9ca3af;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    `}
  }

  &:active {
    ${l=>l.$hasOnClick&&`
      transform: scale(0.98);
    `}
  }
`;u.div`
  width: 70px;
  height: 70px;
`;u.span`
  font-size: 10px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
`;u.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 20px 40px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
`;u.button`
  padding: 8px 16px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #374151;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #f3f4f6;
  }
`;u.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;u.button`
  padding: 8px 16px;
  background: #10b981;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background: #059669;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;u.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;u.input`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;u.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;u.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;u.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${l=>l.$variant==="primary"?`
    background: #3b82f6;
    color: white;
    border: 1px solid #3b82f6;
    &:hover { background: #2563eb; }
  `:`
    background: #f9fafb;
    color: #374151;
    border: 1px solid #d1d5db;
    &:hover { background: #f3f4f6; }
  `}

  @media (max-width: 768px) {
    flex: 1;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;u.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;u.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.span`
  font-size: 14px;
  color: #6b7280;
`;u.table`
  width: 100%;
  border-collapse: collapse;
`;u.thead`
  background: #f9fafb;
`;u.tbody``;u.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;u.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;u.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;u.span`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 500;

  ${l=>{switch(l.$status){case"active":return`
          background: #dbeafe;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        `;case"complete":return`
          background: #dcfce7;
          color: #059669;
          border: 1px solid #bbf7d0;
        `;default:return`
          background: #fef3c7;
          color: #d97706;
          border: 1px solid #fde68a;
        `}}}
`;u.button`
  padding: 4px 8px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  color: #374151;
  cursor: pointer;
  font-size: 10px;

  &:hover {
    background: #f3f4f6;
  }
`;u.button`
  padding: 4px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;

  &:hover {
    background: #f9fafb;
    border-color: #9ca3af;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;u.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    #ffd700 0deg 90deg,
    #cc0000 90deg 180deg,
    #0066cc 180deg 270deg,
    #000000 270deg 360deg
  );
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::before {
    content: '👁';
    font-size: 20px;
    position: absolute;
    background: white;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;u.button`
  padding: 4px 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 4px;
  color: #dc2626;
  cursor: pointer;
  font-size: 10px;
  margin-left: 4px;

  &:hover {
    background: #fee2e2;
    border-color: #f87171;
  }

  &:active {
    background: #fecaca;
  }
`;u.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;u.span`
  font-size: 14px;
  color: #6b7280;
`;u.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;u.button`
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid #d1d5db;

  ${l=>l.$active?`
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
  `:`
    background: #f9fafb;
    color: #374151;
    &:hover { background: #f3f4f6; }
  `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;u.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;u.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;u.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;u.div`
  @media (max-width: 768px) {
    display: none;
  }
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;u.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 20px 40px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
`;u.button`
  padding: 8px 16px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #374151;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #f3f4f6;
  }
`;u.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;u.button`
  padding: 8px 16px;
  background: #10b981;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background: #059669;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;u.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;u.input`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;u.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;u.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;u.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${l=>l.variant==="primary"?`
    background: #3b82f6;
    color: white;
    border: 1px solid #3b82f6;
    &:hover { background: #2563eb; }
  `:`
    background: #f9fafb;
    color: #374151;
    border: 1px solid #d1d5db;
    &:hover { background: #f3f4f6; }
  `}

  @media (max-width: 768px) {
    flex: 1;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;u.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;u.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.span`
  font-size: 14px;
  color: #6b7280;
`;u.table`
  width: 100%;
  border-collapse: collapse;
`;u.thead`
  background: #f9fafb;
`;u.tbody``;u.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;u.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;u.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;u.span`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 500;

  ${l=>l.actionType.includes("delete")?`
        background: #fecaca;
        color: #dc2626;
        border: 1px solid #f87171;
      `:l.actionType.includes("reset")?`
        background: #fef3c7;
        color: #d97706;
        border: 1px solid #fde68a;
      `:l.actionType.includes("view")||l.actionType.includes("health")?`
        background: #dbeafe;
        color: #1d4ed8;
        border: 1px solid #bfdbfe;
      `:l.actionType.includes("export")?`
        background: #dcfce7;
        color: #059669;
        border: 1px solid #bbf7d0;
      `:`
        background: #f3f4f6;
        color: #374151;
        border: 1px solid #d1d5db;
      `}
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;u.span`
  font-size: 14px;
  color: #6b7280;
`;u.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;u.button`
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid #d1d5db;

  ${l=>l.active?`
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
  `:`
    background: #f9fafb;
    color: #374151;
    &:hover { background: #f3f4f6; }
  `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;u.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;u.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;u.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;u.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;u.div`
  @media (max-width: 768px) {
    display: none;
  }
`;u.div`
  max-width: 200px;
  font-size: 11px;
  color: #6b7280;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    white-space: normal;
    overflow: visible;
    background: #f3f4f6;
    padding: 4px;
    border-radius: 4px;
  }
`;u.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;u.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  padding: 8px 16px;
  border-radius: 6px;
  background: #f9fafb;
  color: #374151;
  border: 1px solid #d1d5db;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
  }
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;u.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;u.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;u.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
`;u.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;u.div`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
`;u.button`
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  margin-right: 12px;

  ${l=>l.$variant==="danger"?`
    background: #ef4444;
    color: white;
    &:hover { background: #dc2626; }
  `:`
    background: #3b82f6;
    color: white;
    &:hover { background: #2563eb; }
  `}

  &:disabled {
    background: #d1d5db;
    cursor: not-allowed;
  }
`;u.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;u.th`
  text-align: left;
  padding: 12px;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  color: #6b7280;
  font-weight: 600;
`;u.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2937;
`;u.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;

  ${l=>{switch(l.$variant){case"success":return"background: #d1fae5; color: #065f46;";case"warning":return"background: #fef3c7; color: #92400e;";case"error":return"background: #fee2e2; color: #991b1b;"}}}
`;u.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
`;u.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 60px;
`;u.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #1f2937;
  color: #e5e7eb;
  padding: 8px 16px;
  font-family: 'Courier New', monospace;
  font-size: 11px;
  border-top: 2px solid #374151;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;u.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;u.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${l=>{switch(l.$status){case"online":return"#10b981";case"offline":return"#ef4444";case"checking":return"#f59e0b"}}};
  box-shadow: 0 0 8px
    ${l=>{switch(l.$status){case"online":return"rgba(16, 185, 129, 0.6)";case"offline":return"rgba(239, 68, 68, 0.6)";case"checking":return"rgba(245, 158, 11, 0.6)"}}};
`;u.nav`
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;

  @media (max-width: 768px) {
    padding: 0 10px;
    flex-direction: column;
    height: auto;
    padding: 10px;
    gap: 10px;
  }
`;u.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;u.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;u.span`
  background: #ef4444;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;u.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;u.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;u.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;

  ${l=>{switch(l.$variant){case"primary":return`
          background: #3b82f6;
          color: white;
          &:hover { background: #2563eb; }
        `;case"danger":return`
          background: #ef4444;
          color: white;
          &:hover { background: #dc2626; }
        `;default:return`
          background: #f9fafb;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover { background: #f3f4f6; }
        `}}}

  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 12px;
  }
`;u.button`
  position: relative;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${l=>{switch(l.$variant){case"primary":return`
          background: #3b82f6;
          color: white;
          &:hover { background: #2563eb; }
        `;case"danger":return`
          background: #ef4444;
          color: white;
          &:hover { background: #dc2626; }
        `;default:return`
          background: #f9fafb;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover { background: #f3f4f6; }
        `}}}

  &::after {
    content: attr(data-tooltip);
    position: absolute;
    bottom: -35px;
    left: 50%;
    transform: translateX(-50%);
    background: #1f2937;
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
    z-index: 1000;
  }

  &:hover::after {
    opacity: 1;
  }

  @media (max-width: 768px) {
    padding: 6px;
  }
`;u.button`
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #374151;

  @media (max-width: 768px) {
    display: block;
  }
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: ${l=>l.$isOpen?"flex":"none"};
  justify-content: flex-end;

  @media (min-width: 769px) {
    display: none;
  }
`;u.div`
  width: 280px;
  height: 100%;
  background: white;
  padding: 20px;
  box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
`;u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;u.h2`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;u.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #6b7280;
`;u.button`
  width: 100%;
  padding: 12px 16px;
  text-align: left;
  background: ${l=>l.$active?"#f0f9ff":"transparent"};
  border: 1px solid ${l=>l.$active?"#bfdbfe":"transparent"};
  border-radius: 8px;
  color: ${l=>l.$active?"#1d4ed8":"#374151"};
  cursor: pointer;
  margin-bottom: 8px;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background: #f9fafb;
  }
`;u.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin: 20px;
`;u.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: ${l=>l.$isOpen?"flex":"none"};
  justify-content: center;
  align-items: center;
  z-index: 1001;
`;u.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  margin: 20px;
`;u.h3`
  font-size: 18px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;u.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;u.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;const Fv=au`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,Iv=au`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,e2=u.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background: #10b981;
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: ${l=>l.$isVisible?"flex":"none"};
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  z-index: 1001;
  min-width: 200px;
  max-width: 400px;
  animation: ${l=>l.$isExiting?Iv:Fv} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,t2=u.span`
  font-size: 16px;
  color: white;
`,a2=({message:l,isVisible:o,onClose:s,duration:c=1e3})=>{const[f,h]=w.useState(!1);return w.useEffect(()=>{if(o){h(!1);const g=setTimeout(()=>{h(!0),setTimeout(s,300)},c);return()=>clearTimeout(g)}},[o,c,s]),o?d.jsxs(e2,{$isVisible:o,$isExiting:f,"data-testid":"toast-notification",children:[d.jsx(t2,{children:"✓"}),l]}):null};function n2(){const l=Dv(),o=_v(),[s,c]=ma.useState(!1);ma.useEffect(()=>{if(o.pendingCount>0||o.isSyncing)c(!0);else{const h=setTimeout(()=>c(!1),3e3);return()=>clearTimeout(h)}},[o.pendingCount,o.isSyncing]);const f=()=>{Bv()};return l&&!s?null:d.jsxs("div",{className:"offline-indicator",children:[!l&&d.jsxs("div",{className:"network-status offline",children:[d.jsx("span",{className:"status-icon",children:"⚠️"}),d.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),s&&d.jsxs("div",{className:`sync-status ${o.isSyncing?"syncing":o.lastError?"error":"pending"}`,children:[o.isSyncing&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon spinning",children:"🔄"}),d.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!o.isSyncing&&o.pendingCount>0&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon",children:"📤"}),d.jsxs("span",{className:"sync-text",children:[o.pendingCount," item",o.pendingCount!==1?"s":""," pending sync"]}),l&&d.jsx("button",{className:"retry-button",onClick:f,"aria-label":"Retry sync",children:"Retry"})]}),!o.isSyncing&&o.pendingCount===0&&o.lastSyncTime&&d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"sync-icon",children:"✅"}),d.jsx("span",{className:"sync-text",children:"All data synced"})]}),o.lastError&&d.jsxs("span",{className:"sync-error",title:o.lastError,children:["Error: ",o.lastError]})]})]})}function Qh(l){return l.url}function l2(){const[l,o]=w.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});w.useEffect(()=>{let f=!0;const h=async y=>{if(yn.isOnline)try{performance.mark("init-data-fetch-start");const[v,m]=await Promise.allSettled([Qt.getProfile(),Qt.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!f)return;if(v.status==="rejected"){const T=v.reason;if(T instanceof Error&&(T.message.includes("401")||T.message.includes("Unauthorized")||T.message.includes("Invalid session token")||T.message.toLowerCase().includes("invalid token"))){Vg(),f&&o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const b=v.status==="fulfilled"&&v.value?{...v.value,createdAt:v.value.createdAt||Date.now(),updatedAt:v.value.updatedAt||Date.now()}:null,z=m.status==="fulfilled"&&m.value?m.value:null,E=z?Qh(z):null;if(!f)return;o({isInitialized:!0,isLoading:!1,profile:b,profilePictureUrl:E,profilePictureMetadata:z,sessionToken:y}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),E&&y&&Zc(E,y).catch(T=>{})}catch{if(!f)return;o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:y})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const y=await Qa();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),f&&(o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:y}),yn.isOnline&&(y?h(y).catch(v=>{}):Qt.getProfile().then(async()=>{const v=await Qa();v&&f&&await h(v)}).catch(v=>{})))})(),()=>{f=!1}},[]);const s=w.useCallback(async()=>{try{const f=await Qt.getProfile();if(f){const h={...f,createdAt:f.createdAt||Date.now(),updatedAt:f.updatedAt||Date.now()};o(g=>({...g,profile:h}))}else o(h=>({...h,profile:null}))}catch{o(h=>({...h,profile:null}))}},[]),c=w.useCallback(async()=>{try{const f=await Qt.getProfilePictureMetadata();if(f){const h=Qh(f);o(y=>({...y,profilePictureUrl:h,profilePictureMetadata:f}));const g=await Qa();g&&Zc(h,g).catch(y=>{})}else o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}catch{o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...l,refreshProfile:s,refreshProfilePicture:c}}function i2({children:l}){const o=l2();return d.jsx(z0.Provider,{value:o,children:l})}const ae={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},zu=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],_e=25,r2={segment:0,multiplier:0,score:0,isMiss:!0};function ul(l,o){return{segment:l,multiplier:o,score:l*o,isMiss:!1}}function Q0(l,o){return(Math.atan2(l,-o)*180/Math.PI+360)%360}function Eu(l,o){const s=Math.hypot(l,o);if(s<=ae.innerBull)return ul(_e,2);if(s<=ae.outerBull)return ul(_e,1);if(s>ae.doubleOuter)return r2;const c=Math.floor((Q0(l,o)+9)%360/18)%20,f=zu[c];return s<ae.trebleInner?ul(f,1):s<=ae.trebleOuter?ul(f,3):s<ae.doubleInner?ul(f,1):ul(f,2)}function fa(l){return l.multiplier===0||l.segment===0?"Miss":l.segment===_e?l.multiplier===2?"Bull":"25":l.multiplier===3?`T${l.segment}`:l.multiplier===2?`D${l.segment}`:String(l.segment)}function V0(l){const o=zu.indexOf(l);if(o<0)throw new Error(`No segment ${l}`);return o*18}function o2(l){return l.segment===_e?l.multiplier===2?[0,ae.innerBull]:[ae.innerBull,ae.outerBull]:l.multiplier===3?[ae.trebleInner,ae.trebleOuter]:l.multiplier===2?[ae.doubleInner,ae.doubleOuter]:[ae.trebleOuter,ae.doubleInner]}function Ei(l,o){const s=o*Math.PI/180;return{x:l*Math.sin(s),y:-l*Math.cos(s)}}function Z0(l){if(l.segment===_e||l.segment===0)return{x:0,y:0};const[o,s]=o2(l);return Ei((o+s)/2,V0(l.segment))}function s2(l,o,s){const c=Eu(l,o);if(c.segment===s.segment&&c.multiplier===s.multiplier)return{x:l,y:o};const f=Math.hypot(l,o),h=Q0(l,o),g=.05,y=(T,C,H)=>Math.min(Math.max(T,C+g),H-g);if(s.multiplier===0||s.segment===0)return Ei(ae.doubleOuter+1,h);if(s.segment===_e){const[T,C]=s.multiplier===2?[0,ae.innerBull]:[ae.innerBull,ae.outerBull];return Ei(y(f,T,C),h)}const v=V0(s.segment),m=(h-v+540)%360-180,b=v+Math.min(Math.max(m,-8.5),8.5);if(s.multiplier===1){const T=y(f,ae.outerBull,ae.trebleInner),C=y(f,ae.trebleOuter,ae.doubleInner);return Ei(Math.abs(T-f)<=Math.abs(C-f)?T:C,b)}const[z,E]=s.multiplier===3?[ae.trebleInner,ae.trebleOuter]:[ae.doubleInner,ae.doubleOuter];return Ei(y(f,z,E),b)}const Gt={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},Rt=ae.radius;function zi(l,o){const s=o*Math.PI/180;return`${(l*Math.sin(s)).toFixed(4)} ${(-l*Math.cos(s)).toFixed(4)}`}function c2(l,o,s,c){return`M${zi(l,s)} L${zi(o,s)} A${o} ${o} 0 0 1 ${zi(o,c)} L${zi(l,c)} A${l} ${l} 0 0 0 ${zi(l,s)} Z`}function Vh(l){const o=ae.doubleOuter+2.7,s=l*Math.PI/180;return{x:o*Math.sin(s),y:-o*Math.cos(s)}}const u2=[{r0:ae.outerBull,r1:ae.trebleInner,scoring:!1,name:"s"},{r0:ae.trebleInner,r1:ae.trebleOuter,scoring:!0,name:"t"},{r0:ae.trebleOuter,r1:ae.doubleInner,scoring:!1,name:"s"},{r0:ae.doubleInner,r1:ae.doubleOuter,scoring:!0,name:"d"}],d2=ma.memo(function(){return d.jsxs("g",{children:[d.jsx("circle",{r:Rt,fill:Gt.surround}),zu.map((o,s)=>{const c=s*18-9,f=s*18+9,h=s%2===0;return d.jsxs("g",{children:[u2.map(({r0:g,r1:y,scoring:v,name:m})=>d.jsx("path",{d:c2(g,y,c,f),fill:v?h?Gt.red:Gt.green:h?Gt.black:Gt.cream,stroke:Gt.wire,strokeWidth:.05},`${m}${g}`)),d.jsx("text",{x:Vh(s*18).x,y:Vh(s*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:o})]},o)}),d.jsx("circle",{r:ae.outerBull,fill:Gt.green,stroke:Gt.wire,strokeWidth:.05}),d.jsx("circle",{r:ae.innerBull,fill:Gt.red,stroke:Gt.wire,strokeWidth:.05})]})}),f2=({darts:l,aim:o,onThrow:s,dartsDimmed:c,disabled:f})=>{const h=w.useRef(null),g=w.useCallback(v=>{if(f||!s||!h.current)return;const m=h.current.getScreenCTM();if(!m)return;const b=new DOMPoint(v.clientX,v.clientY).matrixTransform(m.inverse());Math.abs(b.x)>Rt||Math.abs(b.y)>Rt||s(b.x,b.y)},[f,s]),y=w.useMemo(()=>o?Z0(o):null,[o]);return d.jsx("svg",{ref:h,"data-testid":"dartboard","data-board-radius-cm":Rt,viewBox:`${-Rt} ${-Rt} ${2*Rt} ${2*Rt}`,onClick:g,style:{touchAction:"manipulation",display:"block",width:"100%",height:"100%",minWidth:0,minHeight:0},role:"img","aria-label":"Dartboard",children:d.jsxs("g",{style:{cursor:f?"default":"crosshair"},children:[d.jsx("rect",{x:-Rt,y:-Rt,width:2*Rt,height:2*Rt,fill:"transparent"}),d.jsx(d2,{}),y&&o&&d.jsxs("g",{"data-testid":"aim-marker","aria-label":`Aiming at ${fa(o)}`,children:[d.jsx("circle",{cx:y.x,cy:y.y,r:.9,fill:"none",stroke:"#facc15",strokeWidth:.18}),d.jsx("path",{d:`M${y.x-1.4} ${y.y} H${y.x+1.4} M${y.x} ${y.y-1.4} V${y.y+1.4}`,stroke:"#facc15",strokeWidth:.12})]}),d.jsx("g",{"data-testid":"board-darts","data-dimmed":c?"true":void 0,opacity:c?.45:void 0,children:l.map((v,m)=>{const b=m===l.length-1;return d.jsx("g",{"data-testid":"dart-marker","data-label":v.label,children:d.jsx("circle",{cx:v.x,cy:v.y,r:b?.55:.45,fill:b?"#3b82f6":"#60a5fa",stroke:"#ffffff",strokeWidth:.15})},v.id)})})]})})},Va=[20,19,18,17,16,15,_e],K0=3,p2=3;function h2(l){return l.multiplier===0?null:Va.includes(l.segment)?l.segment:null}function x2(){return Object.fromEntries(Va.map(l=>[l,0]))}function uo(l,o){return l.marks[o]>=K0}function m2(l){return Va.every(o=>uo(l,o))}function J0(l,o,s){return l.some((c,f)=>f!==o&&!uo(c,s))}function Wc(l,o){return l.every(s=>uo(s,o))}function g2(l,o,s){const c=l[o];c.darts+=1;const f=h2(s);if(f===null)return{target:f,hit:0,marks:0,points:0};const h=s.multiplier,g=Math.min(h,K0-c.marks[f]);c.marks[f]+=g;const y=h-g,v=y>0&&J0(l,o,f),m=v?y*f:0,b=g+(v?y:0);return c.points+=m,c.marksCounted+=b,{target:f,hit:h,marks:b,points:m}}function b2(l,o){const s=l[o];return m2(s)&&l.every((c,f)=>f===o||s.points>=c.points)}function y2(l,o){const s=Math.max(1,l),c=Array.from({length:s},()=>({marks:x2(),points:0,darts:0,marksCounted:0}));let f=null;const h=o.map((m,b)=>{const z=b%s,E={player:z,darts:[],marks:0,points:0,over:f!==null};for(const T of m){if(E.over)break;const C=g2(c,z,T);E.darts.push(C),E.marks+=C.marks,E.points+=C.points,b2(c,z)&&(f=z,E.over=!0),E.darts.length>=p2&&(E.over=!0)}return E});let g=-1;h.forEach((m,b)=>{m.darts.length>0&&(g=b)});const y=h[g],v=y&&!y.over?y.player:(g+1)%s;return{players:c,visits:h,current:v,winner:f,finished:f!==null}}function ju(l){return l.darts>0?l.marksCounted/l.darts*3:null}function Bc(l){return l===_e?{segment:_e,multiplier:2}:{segment:l,multiplier:3}}function v2(l,o){const s=l.players[o];if(!s)return Bc(20);const c=Va.find(h=>!uo(s,h));if(c!==void 0)return Bc(c);const f=Va.find(h=>J0(l.players,o,h));return Bc(f??20)}function w2(l){return["","/","X","Ⓧ"][Math.min(Math.max(l,0),3)]}function P0(l){return l===_e?"Bull":String(l)}const S2=3;function Zh(l){return l.multiplier===2}function z2(l,o){let s=l.start,c=!l.doubleIn,f=!1;const h=[];for(const g of o){const y=s,v=c,m={remainingBefore:y,remainingAfter:y,scored:0,bust:!1,checkout:!1,over:f,remainingBeforeDart:[],openBeforeDart:[]};for(const b of g){if(m.over)break;m.remainingBeforeDart.push(s),m.openBeforeDart.push(c),!c&&Zh(b)&&(c=!0);const z=c?b.segment*b.multiplier:0,E=s-z;(l.doubleOut?E<0||E===1||E===0&&!Zh(b):E<0)?(s=y,c=v,m.bust=!0,m.over=!0):(s=E,s===0&&(m.checkout=!0,m.over=!0,f=!0)),m.remainingBeforeDart.length>=S2&&(m.over=!0)}m.remainingAfter=s,m.scored=y-s,h.push(m)}return{remaining:s,opened:c,visits:h,finished:f}}function to(l){return l===50||l>=2&&l<=40&&l%2===0}function E2(l){const o=l.segment;return o===_e?4:o===20||o===16?0:o===18||o===12||o===10||o===8?1:o===14||o===6||o===4?2:3}function j2(l){return l.multiplier===3&&l.segment>=19?0:l.multiplier===3&&l.segment>=10?1.5:l.multiplier===1&&l.segment<=20?2:l.segment===_e&&l.multiplier===1?3:4}const Fc=[...[20,19,18,17,16,15,14,13,12,11,10].map(l=>({segment:l,multiplier:3})),...Array.from({length:20},(l,o)=>({segment:20-o,multiplier:1})),{segment:_e,multiplier:1},...[9,8,7,6,5,4,3,2,1].map(l=>({segment:l,multiplier:3})),{segment:_e,multiplier:2}],ao=l=>l.segment*l.multiplier;function W0(l,o){if(o<1)return null;if(to(l))return[l===50?{segment:_e,multiplier:2}:{segment:l/2,multiplier:2}];if(o===1)return null;let s=null;for(const c of Fc){const f=l-ao(c);if(!to(f))continue;const h=f===50?{segment:_e,multiplier:2}:{segment:f/2,multiplier:2},g=j2(c)+E2(h);(!s||g<s.cost)&&(s={route:[c,h],cost:g})}if(s)return s.route;if(o>=3)for(const c of Fc){const f=l-ao(c);if(f<2)continue;const h=W0(f,2);if(h&&h.length===2)return[c,...h]}return null}function F0(l,o){return l<2||l>170?null:W0(l,Math.min(Math.max(o,0),3))}const k2={segment:20,multiplier:3};function T2(l,o,s){if(!s)return{segment:20,multiplier:2};const c=F0(l,o);if(c)return c[0];if(l<=60){const f=Fc.find(h=>ao(h)<l&&to(l-ao(h)));if(f)return f}return k2}const gn=3;function Lc(l,o=s=>s.arrows.length>=gn){if(!l)return null;const s=l.ends,c=no(l)?.end;if(c&&!o(c))return c;const f=c?s.indexOf(c):-1;return s.slice(f+1).find(h=>h.arrows.length===0)??null}function no(l){if(!l)return null;for(let o=l.ends.length-1;o>=0;o--){const s=l.ends[o],c=s.arrows[s.arrows.length-1];if(c)return{end:s,arrow:c}}return null}function ki(l){if(l.dart)return{segment:l.dart.segment,multiplier:l.dart.multiplier};const{segment:o,multiplier:s}=Eu(l.x,l.y);return{segment:o,multiplier:s}}const A2={mode:"practice"};function M2(l){return[...l.ends].sort((o,s)=>o.endNumber-s.endNumber)}function xa(l){const o=l?.game??A2,s=l?M2(l):[];if(o.mode==="cricket"){const m=o.players.length>0?o.players:["You"],b=s.filter(Y=>Y.arrows.length>0),z=y2(m.length,b.map(Y=>Y.arrows.map(ki))),E=new Map(b.map((Y,G)=>[Y.id,z.visits[G]])),T=Y=>E.get(Y.id)?.over??!1,C=Lc(l,T),H=new Map;for(const Y of b){const G=E.get(Y.id);H.set(Y.id,{player:G.player,scored:G.points,marks:G.marks})}C&&C.arrows.length===0&&H.set(C.id,{player:z.current,scored:0,marks:0});const $=z.visits[z.visits.length-1],L=$&&!$.over?b.length-1:b.length,N=v2(z,z.current);return{config:o,outcomes:H,isOver:T,next:C,dartsLeft:gn-(C?.arrows.length??0),x01:null,cricket:{state:z,players:m,current:z.current,turn:L,aim:N,aimKey:`${l?.id??""}:${L}:${z.current}:${fa(N)}`},finished:z.finished}}if(o.mode!=="x01"){const m=z=>z.arrows.length>=gn,b=Lc(l,m);return{config:o,outcomes:new Map(s.map(z=>[z.id,{scored:z.arrows.reduce((E,T)=>E+T.score,0)}])),isOver:m,next:b,dartsLeft:gn-(b?.arrows.length??0),x01:null,cricket:null,finished:!1}}const c=z2(o,s.map(m=>m.arrows.map(ki))),f=new Map(s.map((m,b)=>[m.id,c.visits[b]])),h=m=>f.get(m.id)?.over??!1,g=Lc(l,h),y=gn-(g?.arrows.length??0),v=new Map;for(const m of s){const b=f.get(m.id);v.set(m.id,{scored:b.scored,remainingBefore:b.remainingBefore,remainingAfter:b.remainingAfter,bust:b.bust,checkout:b.checkout})}return{config:o,outcomes:v,isOver:h,next:g,dartsLeft:y,x01:{state:c,remaining:c.remaining,checkout:c.opened?F0(c.remaining,y):null,aim:T2(c.remaining,y,c.opened)},cricket:null,finished:c.finished}}function lo(l){return l.mode==="cricket"?"Cricket":l.mode!=="x01"?"Free practice":`${l.start}${l.doubleIn?" double-in":""}`}const Hc=(l,o)=>o>0?l/o:null;function I0(l){const o=l.game;return o?.mode!=="cricket"||o.players.length!==1?null:xa(l).finished?l.ends.reduce((s,c)=>s+c.arrows.length,0):null}function R2(l,o){return l.segment===o.segment&&l.multiplier===o.multiplier}function D2(l){return l?.player??0}function ku(l){let o=0,s=0,c=0,f=0,h=0,g=0,y=0,v=null;const m={aimed:0,hit:0},b={aimed:0,hit:0},z={count:0,ton80:0,ton40:0,ton:0},E=new Map;let T=0;const C={games:0,won:0,soloClosed:0,soloBest:null,darts:0,marks:0};for(const $ of l){const L=xa($),N=[...$.ends].filter(K=>K.arrows.length>0&&D2(L.outcomes.get(K.id)??K.visit)===0).sort((K,ce)=>K.endNumber-ce.endNumber);if(N.length===0)continue;T+=1;const Y=L.x01,G=Y?.state.visits??[],V=[...$.ends].sort((K,ce)=>K.endNumber-ce.endNumber);if(L.cricket){const K=L.cricket.state.players[0],ce=I0($);L.cricket.players.length>1?(C.games+=1,L.cricket.state.winner===0&&(C.won+=1)):ce!==null&&(C.soloClosed+=1,C.soloBest=Math.min(C.soloBest??ce,ce)),C.darts+=K.darts,C.marks+=K.marksCounted}N.forEach((K,ce)=>{const de=L.outcomes.get(K.id),ee=de?.scored??K.arrows.reduce((F,oe)=>F+oe.score,0);if(o+=K.arrows.length,L.cricket||(s+=K.arrows.length,c+=ee,z.count+=1,ee===180?z.ton80+=1:ee>=140?z.ton40+=1:ee>=100&&(z.ton+=1)),Y){ce<3&&(f+=K.arrows.length,h+=ee),de?.checkout&&(g+=1,v=Math.max(v??0,ee));const F=G[V.indexOf(K)];K.arrows.forEach((oe,I)=>{const se=F?.remainingBeforeDart[I],He=F?.openBeforeDart[I];se!==void 0&&He&&$.game?.mode==="x01"&&$.game.doubleOut&&to(se)&&(y+=1)})}for(const F of K.arrows){const oe=F.dart?.aim;if(!oe)continue;const I=R2(ki(F),oe);oe.multiplier===2?(m.aimed+=1,I&&(m.hit+=1)):oe.multiplier===3&&(b.aimed+=1,I&&(b.hit+=1));const se=fa(oe),He=Z0(oe),Ye=E.get(se)??{offsets:[],hits:0};Ye.offsets.push({x:F.x-He.x,y:F.y-He.y}),I&&(Ye.hits+=1),E.set(se,Ye)}})}const H=[...E.entries()].map(([$,{offsets:L,hits:N}])=>{const Y=Zg(L.map((G,V)=>({id:String(V),x:G.x,y:G.y,score:0,isX:!1,isMiss:!1,timestamp:V})));return{aim:$,darts:L.length,offsets:L,meanRadius:Y.meanRadius,cep:Y.cep,radialStdDev:Y.radialStdDev,extremeSpread:Y.extremeSpread,bias:{x:Y.centroid.x,y:Y.centroid.y},hits:N}}).sort(($,L)=>L.darts-$.darts||$.aim.localeCompare(L.aim));return{sessions:T,darts:o,scoringDarts:s,points:c,threeDartAverage:s>0?c/s*3:null,firstNineAverage:f>0?h/f*3:null,legsWon:g,dartsAtDouble:y,checkoutPercent:Hc(g,y),highestCheckout:v,doubles:{...m,rate:Hc(m.hit,m.aimed)},trebles:{...b,rate:Hc(b.hit,b.aimed)},visits:z,grouping:H,cricket:{...C,mpr:ju({darts:C.darts,marksCounted:C.marks})}}}function C2(l,o){return o<3?"Not enough darts":l<=1.5?"Excellent":l<=2.5?"Good":l<=4?"Fair":"Wide"}function O2(l){const o=[];return Math.abs(l.y)>=.05&&o.push(`${Math.abs(l.y).toFixed(1)} cm ${l.y>0?"low":"high"}`),Math.abs(l.x)>=.05&&o.push(`${Math.abs(l.x).toFixed(1)} cm ${l.x>0?"right":"left"}`),o.length>0?o.join(", "):"centred"}const N2=l=>l.ends.reduce((o,s)=>o+s.arrows.length,0),it=(l,o)=>`${l} ${o}${l===1?"":"s"}`;function Tu(l){return l===null?"–":l.toFixed(2)}function U2(l){const o=xa(l),s=N2(l);if(o.cricket){const{state:f,players:h}=o.cricket;if(h.length===1)return f.finished?`Closed out in ${it(s,"dart")}`:`Not finished · ${it(s,"dart")}`;const g=`MPR ${Tu(ju(f.players[0]))}`;return f.winner===null?`Not finished · ${g}`:`${h[f.winner]} won · ${g}`}if(o.x01)return o.finished?`Leg won in ${it(s,"dart")}`:`Not finished · ${o.x01.remaining} left`;const c=ku([l]).threeDartAverage;return`${it(s,"dart")} · average ${c===null?"–":c.toFixed(2)}`}function $2(l,o){return o===void 0?null:o===null?`First game: your personal best is ${it(l,"dart")}`:l<o?`New personal best! (was ${it(o,"dart")})`:`Personal best: ${it(o,"dart")}`}function _2(l,o=null){let s=null;for(const c of l){if(c.id===o)continue;const f=I0(c);f!==null&&(s===null||f<s)&&(s=f)}return s}const ex=ro.playerNamesKey,Kh=["#14532d","#1d4ed8","#b45309","#7e22ce"];function gt(l){return Kh[l%Kh.length]}function tx(l){return l===0?"You":`Player ${l+1}`}function ax(l,o){return Array.from({length:o},(s,c)=>(l[c]??"").trim().slice(0,yu)||tx(c))}function nx(){let l=null;try{l=JSON.parse(localStorage.getItem(ex)??"null")}catch{l=null}const o=Array.isArray(l)?l.map(s=>typeof s=="string"?s:""):[];return ax(o,Ri)}function B2(l){const o=nx();l.forEach((s,c)=>{c<Ri&&(o[c]=s)});try{localStorage.setItem(ex,JSON.stringify(o))}catch{}}const lx=u.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
  font-size: var(--cs-font, 14px);
  color: #1f2937;

  th,
  td {
    padding: 0 4px;
    height: var(--cs-row, 21px);
    text-align: center;
    line-height: 1;
  }

  thead th {
    height: var(--cs-head, 24px);
    font-size: calc(var(--cs-font, 14px) - 1px);
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: 6px 6px 0 0;
  }

  thead th:first-child {
    width: 3.2em;
  }

  th[scope='row'] {
    text-align: left;
    font-weight: 700;
    color: #374151;
  }

  tbody tr + tr > * {
    border-top: 1px solid #f3f4f6;
  }

  tbody tr[data-dead='true'] {
    opacity: 0.4;
  }

  tbody tr[data-dead='true'] th {
    text-decoration: line-through;
  }

  tfoot > tr:first-child > * {
    border-top: 2px solid #e5e7eb;
  }

  tfoot td {
    font-weight: 800;
    font-size: calc(var(--cs-font, 14px) + 1px);
  }

  tfoot tr.minor td,
  tfoot tr.minor th {
    font-size: calc(var(--cs-font, 14px) - 1px);
    font-weight: 600;
    color: #4b5563;
  }
`,ix=({marks:l,color:o})=>l<=0?null:d.jsxs("svg",{viewBox:"-10 -10 20 20",role:"img","aria-label":w2(l),style:{display:"block",margin:"0 auto",width:"var(--cs-mark, 18px)",height:"var(--cs-mark, 18px)"},children:[d.jsx("path",{d:l>=2?"M-5.5 -5.5 L5.5 5.5 M5.5 -5.5 L-5.5 5.5":"M-5.5 5.5 L5.5 -5.5",stroke:o,strokeWidth:2.4,strokeLinecap:"round",fill:"none"}),l>=3&&d.jsx("circle",{r:8.5,stroke:o,strokeWidth:2,fill:"none"})]}),L2=u(lx)`
  th,
  td {
    padding: 0 1px;
  }

  thead th:first-child {
    width: 22%;
  }

  thead th {
    border-radius: 0;
    font-size: calc(var(--cs-font, 14px) - 2px);
    text-overflow: clip;
  }

  tbody th[scope='row'] {
    padding: 0 4px;
  }

  tbody th[scope='row'] {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: 6px 0 0 6px;
  }

  tbody tr + tr > * {
    border-top: 1px solid #f3f4f6;
  }

  [data-dead='true'] {
    opacity: 0.4;
  }

  thead th[data-dead='true'] {
    text-decoration: line-through;
  }

  td.points {
    font-weight: 800;
    font-size: calc(var(--cs-font, 14px) + 1px);
    border-left: 2px solid #e5e7eb;
  }
`,H2=({state:l,players:o,current:s,testId:c="cricket-scoreboard"})=>{const f=o.length===1,h=g=>g===s?{background:`${gt(g)}14`}:void 0;return d.jsxs(L2,{"data-testid":c,"data-layout":"rows",children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{scope:"col","aria-label":"Player"}),Va.map(g=>d.jsx("th",{scope:"col","data-dead":Wc(l.players,g),children:P0(g)},g)),!f&&d.jsx("th",{scope:"col",children:"Pts"})]})}),d.jsx("tbody",{children:l.players.map((g,y)=>d.jsxs("tr",{children:[d.jsx("th",{scope:"row",title:o[y],"data-testid":"cricket-player","data-current":y===s,style:y===s?{background:gt(y),color:"#ffffff"}:{color:gt(y)},children:o[y]}),Va.map(v=>d.jsx("td",{"data-testid":`cricket-marks-${v}-${y}`,"data-marks":g.marks[v],"data-dead":Wc(l.players,v),style:h(y),children:d.jsx(ix,{marks:g.marks[v],color:gt(y)})},v)),!f&&d.jsx("td",{className:"points","data-testid":`cricket-points-${y}`,style:h(y),children:g.points})]},y))})]})},rx=l=>{if(l.rows)return d.jsx(H2,{...l});const{state:o,players:s,current:c,totals:f=!1,testId:h="cricket-scoreboard"}=l,g=s.length===1,y=v=>v===c?{background:`${gt(v)}14`}:void 0;return d.jsxs(lx,{"data-testid":h,children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{scope:"col","aria-label":"Target"}),s.map((v,m)=>d.jsx("th",{scope:"col",title:v,"data-testid":"cricket-player","data-current":m===c,style:m===c?{background:gt(m),color:"#ffffff"}:{color:gt(m)},children:v},m))]})}),d.jsx("tbody",{children:Va.map(v=>d.jsxs("tr",{"data-dead":Wc(o.players,v),children:[d.jsx("th",{scope:"row",children:P0(v)}),o.players.map((m,b)=>d.jsx("td",{"data-testid":`cricket-marks-${v}-${b}`,"data-marks":m.marks[v],style:y(b),children:d.jsx(ix,{marks:m.marks[v],color:gt(b)})},b))]},v))}),(!g||f)&&d.jsxs("tfoot",{children:[!g&&d.jsxs("tr",{children:[d.jsx("th",{scope:"row",children:"Pts"}),o.players.map((v,m)=>d.jsx("td",{"data-testid":`cricket-points-${m}`,style:y(m),children:v.points},m))]}),f&&d.jsxs(d.Fragment,{children:[d.jsxs("tr",{className:"minor",children:[d.jsx("th",{scope:"row",children:"Darts"}),o.players.map((v,m)=>d.jsx("td",{"data-testid":`cricket-darts-${m}`,children:v.darts},m))]}),d.jsxs("tr",{className:"minor",children:[d.jsx("th",{scope:"row",children:"MPR"}),o.players.map((v,m)=>d.jsx("td",{"data-testid":`cricket-mpr-${m}`,children:Tu(ju(v))},m))]})]})]})]})},Y2=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,q2=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`,G2=u.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`,Yc=u.div`
  display: flex;
  gap: 6px;
`,X2=u.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`,dl=u.button`
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid ${l=>l.$active?"#14532d":"#d1d5db"};
  background: ${l=>l.$active?"#14532d":"#f9fafb"};
  color: ${l=>l.$active?"#ffffff":"#1f2937"};
  cursor: pointer;
`,Q2=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,V2=u.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`,Z2=[{value:1,label:"Single"},{value:2,label:"Double"},{value:3,label:"Treble"}],Jh=({title:l,initial:o,allowMiss:s,onPick:c,onClose:f,testId:h})=>{const[g,y]=w.useState(o.segment||20),[v,m]=w.useState(o.multiplier||1),b={segment:g,multiplier:g===_e&&v===3?2:v};return d.jsx(Y2,{onClick:f,"data-testid":h,children:d.jsxs(q2,{onClick:z=>z.stopPropagation(),children:[d.jsx(G2,{children:l}),d.jsx(Yc,{children:Z2.map(z=>d.jsx(dl,{$active:b.multiplier===z.value,disabled:g===_e&&z.value===3,onClick:()=>m(z.value),"data-testid":`pick-multiplier-${z.value}`,children:z.label},z.value))}),d.jsx(X2,{children:Array.from({length:20},(z,E)=>E+1).map(z=>d.jsx(dl,{$active:g===z,onClick:()=>y(z),"data-testid":`pick-segment-${z}`,children:z},z))}),d.jsxs(Yc,{children:[d.jsx(dl,{$active:g===_e,onClick:()=>y(_e),"data-testid":"pick-segment-25",children:"Bull (25 / 50)"}),s&&d.jsx(dl,{onClick:()=>c({segment:0,multiplier:0}),"data-testid":"pick-miss",children:"Miss"})]}),d.jsxs(Q2,{children:[d.jsx(V2,{"data-testid":"pick-preview",children:fa(b)}),d.jsxs(Yc,{children:[d.jsx(dl,{onClick:f,children:"Cancel"}),d.jsx(dl,{$active:!0,onClick:()=>c(b),"data-testid":"pick-confirm",children:"OK"})]})]})]})})},K2=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,J2=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`,P2=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`,W2=u.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`,F2=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,I2=u.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`,ew=({onClose:l})=>d.jsx(K2,{onClick:l,"data-testid":"darts-menu",children:d.jsxs(J2,{onClick:o=>o.stopPropagation(),children:[d.jsxs(P2,{children:[d.jsx(W2,{children:"Darts"}),d.jsx(F2,{onClick:l,"aria-label":"Close","data-testid":"darts-menu-close",children:"×"})]}),d.jsx(H0,{}),d.jsxs(I2,{children:[d.jsx("a",{href:Xt("/about/"),"data-testid":"about-link",children:"About"}),d.jsx("a",{href:Xt("/../archery/"),"data-testid":"archery-link",children:"Archery app"})]})]})}),tw=200;async function ox(l){const o=[];for(let s=1;;s++){const{sessions:c,pagination:f}=await l.getSessions({page:s,limit:tw});if(o.push(...c),c.length===0||s>=f.totalPages)return o}}async function aw(l){const o=await ox(l);return Promise.all(o.map(async s=>await l.getSession(s.id)))}async function nw(l,o){const s=(await ox(l)).filter(f=>f.id!==o&&f.isComplete&&f.game?.mode==="cricket"&&f.game.players.length===1),c=await Promise.all(s.map(async f=>await l.getSession(f.id)));return _2(c,o)}const Fe="#14532d",lw=nu`
  #root {
    width: 100%;
  }
`,iw=u.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`,pa=u.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`,mn=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`,Au=u.h1`
  margin: 0;
  font-size: 20px;
  color: ${Fe};
`,Zt=u.div`
  font-size: 13px;
  color: #6b7280;
`,da=u.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${l=>l.$variant==="primary"?Fe:l.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${l=>l.$variant==="primary"?Fe:l.$variant==="danger"?"#ef4444":"#ffffff"};
  color: ${l=>l.$variant?"#ffffff":"#1f2937"};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,rw=u.span`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${l=>l.$empty?"#f3f4f6":"#dcfce7"};
  color: ${l=>l.$empty?"#9ca3af":Fe};
`,ow=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`,sw=u.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,cw=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,uw=u.h2`
  margin: 0;
  font-size: 18px;
  color: ${Fe};
`,dw=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,fw=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  select {
    padding: 6px 8px;
    border-radius: 6px;
    border: 1px solid #d1d5db;
    font-size: 14px;
    background: #ffffff;
  }
`,pw=u.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`,hw=u.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 8px 10px;

  .value {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
  }

  .label {
    font-size: 12px;
    color: #6b7280;
  }
`,xw=u.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`,Kr=u.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`,mw=u.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;

  li {
    display: flex;
    gap: 8px;
    align-items: baseline;
    flex-wrap: wrap;
    padding: 6px 10px;
    font-size: 14px;
  }

  li + li {
    border-top: 1px solid #f3f4f6;
  }

  .date {
    color: #6b7280;
    font-size: 12px;
    min-width: 84px;
  }

  .game {
    font-weight: 700;
    color: #1f2937;
  }

  .result {
    color: #374151;
  }
`,gw=u.h3`
  margin: 0;
  font-size: 15px;
  color: ${Fe};
`,bw=10,Ph=(l,o=1)=>l===null?"–":l.toFixed(o),qc=l=>l===null?"–":`${(l*100).toFixed(1)}%`,Mt=({label:l,value:o,testId:s})=>d.jsxs(hw,{"data-testid":s,children:[d.jsx("div",{className:"value",children:o}),d.jsx("div",{className:"label",children:l})]}),yw=({group:l})=>d.jsxs("svg",{viewBox:"-6 -6 12 12",width:180,height:180,"data-testid":"grouping-scatter",style:{background:"#f3f4f6",borderRadius:8},children:[d.jsx("circle",{r:l.cep,fill:"rgba(20, 83, 45, 0.15)"}),d.jsx("path",{d:"M-6 0 H6 M0 -6 V6",stroke:"#9ca3af",strokeWidth:.05}),l.offsets.map((s,c)=>d.jsx("circle",{cx:Math.max(-6,Math.min(6,s.x)),cy:Math.max(-6,Math.min(6,s.y)),r:.22,fill:"#3b82f6","data-testid":"grouping-dart"},c)),d.jsx("circle",{cx:l.bias.x,cy:l.bias.y,r:.35,fill:"none",stroke:"#dc2626",strokeWidth:.12})]});function vw(l,o){if(o==="all")return!0;const s=l.game??{mode:"practice"};return o==="practice"?s.mode==="practice":o==="cricket"?s.mode==="cricket":s.mode==="x01"&&String(s.start)===o}const ww=({onClose:l})=>{const[o,s]=w.useState(null),[c,f]=w.useState("all"),[h,g]=w.useState(0),[y,v]=w.useState(null);w.useEffect(()=>{aw(Ti()).then(s,E=>{s([])})},[]);const m=w.useMemo(()=>(o??[]).filter(E=>E.arrowCount>0&&vw(E,c)).slice(0,h||void 0),[o,c,h]),b=w.useMemo(()=>ku(m),[m]),z=b.grouping.find(E=>E.aim===y)??b.grouping[0]??null;return d.jsx(ow,{onClick:l,"data-testid":"darts-stats",children:d.jsxs(sw,{onClick:E=>E.stopPropagation(),children:[d.jsxs(cw,{children:[d.jsx(uw,{children:"Stats"}),d.jsx(dw,{onClick:l,"aria-label":"Close","data-testid":"stats-close",children:"×"})]}),d.jsxs(fw,{children:[d.jsxs("select",{value:c,onChange:E=>f(E.target.value),"data-testid":"stats-game-filter","aria-label":"Game",children:[d.jsx("option",{value:"all",children:"All games"}),d.jsx("option",{value:"practice",children:"Free practice"}),d.jsx("option",{value:"501",children:"501"}),d.jsx("option",{value:"301",children:"301"}),d.jsx("option",{value:"cricket",children:"Cricket"})]}),d.jsxs("select",{value:h,onChange:E=>g(Number(E.target.value)),"data-testid":"stats-range-filter","aria-label":"Sessions",children:[d.jsx("option",{value:0,children:"All sessions"}),d.jsx("option",{value:1,children:"Last session"}),d.jsx("option",{value:5,children:"Last 5 sessions"}),d.jsx("option",{value:10,children:"Last 10 sessions"})]})]}),o===null?d.jsx(Kr,{children:"Loading…"}):d.jsxs(d.Fragment,{children:[d.jsxs(Kr,{"data-testid":"stats-scope",children:[b.sessions," session",b.sessions===1?"":"s"," ·"," ",b.darts," darts"]}),d.jsxs(pw,{children:[d.jsx(Mt,{label:"3-dart average",value:Ph(b.threeDartAverage,2),testId:"stat-3da"}),d.jsx(Mt,{label:"First 9 average (x01)",value:Ph(b.firstNineAverage,2),testId:"stat-first9"}),d.jsx(Mt,{label:`Checkout % (${b.legsWon}/${b.dartsAtDouble} darts at double)`,value:qc(b.checkoutPercent),testId:"stat-checkout"}),d.jsx(Mt,{label:"Highest checkout",value:b.highestCheckout===null?"–":String(b.highestCheckout),testId:"stat-high-checkout"}),d.jsx(Mt,{label:`Doubles hit (${b.doubles.hit}/${b.doubles.aimed} aimed)`,value:qc(b.doubles.rate),testId:"stat-doubles"}),d.jsx(Mt,{label:`Trebles hit (${b.trebles.hit}/${b.trebles.aimed} aimed)`,value:qc(b.trebles.rate),testId:"stat-trebles"}),d.jsx(Mt,{label:"180s",value:String(b.visits.ton80),testId:"stat-180"}),d.jsx(Mt,{label:"140+",value:String(b.visits.ton40),testId:"stat-140"}),d.jsx(Mt,{label:"100+",value:String(b.visits.ton),testId:"stat-100"}),d.jsx(Mt,{label:"MPR (cricket)",value:Tu(b.cricket.mpr),testId:"stat-mpr"}),d.jsx(Mt,{label:`Cricket games won with friends (of ${b.cricket.games})`,value:String(b.cricket.won),testId:"stat-cricket-won"}),d.jsx(Mt,{label:`Solo cricket best (${it(b.cricket.soloClosed,"game")} closed out)`,value:b.cricket.soloBest===null?"–":it(b.cricket.soloBest,"dart"),testId:"stat-cricket-solo-best"})]}),z?d.jsxs(xw,{"data-testid":"grouping",children:[d.jsx(yw,{group:z}),d.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[d.jsxs("label",{children:["Aimed at"," ",d.jsx("select",{value:z.aim,onChange:E=>v(E.target.value),"data-testid":"grouping-aim",children:b.grouping.map(E=>d.jsxs("option",{value:E.aim,children:[E.aim," (",E.darts,")"]},E.aim))})]}),d.jsx("strong",{"data-testid":"grouping-assessment",children:C2(z.meanRadius,z.darts)}),d.jsxs("span",{"data-testid":"grouping-bias",children:["Bias: ",O2(z.bias)]}),d.jsxs("span",{"data-testid":"grouping-hits",children:["In the bed: ",z.hits,"/",z.darts]}),d.jsxs("span",{children:["Mean radius ",z.meanRadius.toFixed(1)," cm"]}),d.jsxs("span",{children:["CEP ",z.cep.toFixed(1)," cm"]}),d.jsxs("span",{children:["Radial SD ",z.radialStdDev.toFixed(1)," cm"]}),d.jsxs("span",{children:["Extreme spread ",z.extremeSpread.toFixed(1)," cm"]})]})]}):d.jsx(Kr,{children:"Grouping needs darts with an aim point."}),m.length>0&&d.jsxs(d.Fragment,{children:[d.jsx(gw,{children:"Recent games"}),d.jsx(mw,{"data-testid":"recent-games",children:m.slice(0,bw).map(E=>d.jsxs("li",{"data-testid":"recent-game",children:[d.jsx("span",{className:"date",children:new Date(E.startTime).toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}),d.jsxs("span",{className:"game",children:[lo(E.game??{mode:"practice"}),E.game?.mode==="cricket"&&E.game.players.length>1&&` (${E.game.players.join(", ")})`]}),d.jsx("span",{className:"result","data-testid":"recent-game-result",children:U2(E)})]},E.id))})]}),d.jsx(Kr,{children:"Only your darts count (player 1 in a game with friends). Cricket darts count for the hit rates and grouping, not the 3-dart average; MPR is the marks that closed or scored per three darts. Busted visits count as darts thrown that score 0. Checkout % = legs won / darts thrown at a double on a one-dart finish (2–40 even, or the bull). Grouping uses each dart's offset from the middle of the bed it was aimed at; the red ring is the bias and the shaded disc the CEP (half the darts). The assessment thresholds are provisional."})]})]})})},Sw=u.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,zw=u.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px 16px;
  width: min(460px, 100%);
  max-height: calc(100dvh - 24px);
  overflow: auto;
`,Ew=u.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,jw=u.h2`
  margin: 0;
  font-size: 18px;
  color: ${Fe};
`,kw=u.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,Tw=u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`,Aw=u.button`
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 2px solid ${l=>l.$active?Fe:"#e5e7eb"};
  background: ${l=>l.$active?"#f0fdf4":"#ffffff"};
  cursor: pointer;

  strong {
    display: block;
    font-size: 16px;
    color: #1f2937;
  }

  span {
    font-size: 12px;
    color: #6b7280;
  }
`,Mw=u.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`,Rw=u.p`
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.4;
  color: #374151;
  background: #f9fafb;
  border-radius: 8px;
  padding: 8px 10px;
`,Dw=u.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
`,Cw=u.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #374151;
`,Ow=u.button`
  width: 38px;
  height: 36px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid ${l=>l.$active?Fe:"#d1d5db"};
  background: ${l=>l.$active?Fe:"#ffffff"};
  color: ${l=>l.$active?"#ffffff":"#1f2937"};
`,Nw=u.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    font-size: 15px;
  }
`,Uw=u.p`
  margin: 0 0 10px;
  font-size: 13px;
  color: #92400e;
`,$w=[{id:"practice",name:"Free practice",about:"Throw at an aim point of your choice"},{id:"501",name:"501",about:"Double-out"},{id:"301",name:"301",about:"Double-out; double-in optional"},{id:"cricket",name:"Cricket",about:"20 to 15 and the bull; 1–4 players"}],_w=({onStart:l,onClose:o,current:s,dartsInProgress:c})=>{const[f,h]=w.useState(s.mode==="x01"?s.start===501?"501":"301":s.mode),[g,y]=w.useState(s.mode==="x01"&&s.doubleIn),[v,m]=w.useState(nx),[b,z]=w.useState(s.mode==="cricket"?s.players.length:2),E=()=>{if(f==="practice")l({mode:"practice"});else if(f==="cricket"){const T=ax(v,b);B2(T),l({mode:"cricket",players:T})}else l({mode:"x01",start:f==="501"?501:301,doubleIn:f==="301"&&g,doubleOut:!0})};return d.jsx(Sw,{onClick:o,children:d.jsxs(zw,{onClick:T=>T.stopPropagation(),role:"dialog","aria-label":"Choose a game","data-testid":"game-setup",children:[d.jsxs(Ew,{children:[d.jsx(jw,{children:"Choose a game"}),d.jsx(kw,{onClick:o,"aria-label":"Close","data-testid":"game-setup-close",children:"×"})]}),d.jsx(Tw,{children:$w.map(T=>d.jsxs(Aw,{$active:f===T.id,onClick:()=>h(T.id),"data-testid":`game-${T.id}`,children:[d.jsx("strong",{children:T.name}),d.jsx("span",{children:T.about})]},T.id))}),f==="301"&&d.jsxs(Mw,{children:[d.jsx("input",{type:"checkbox",checked:g,onChange:T=>y(T.target.checked),"data-testid":"game-double-in"}),"Double-in (points count from the first double)"]}),f==="cricket"&&d.jsxs(d.Fragment,{children:[d.jsxs(Rw,{"data-testid":"cricket-rules",children:[d.jsx("strong",{children:"How to play:"})," hit 20 to 15 and the bull three times each to close them (a double counts 2, a treble 3; the outer bull 1, the bullseye 2). Once you have closed a number, more hits on it score its value until everyone has closed it. Close everything with the most points to win. Solo: close everything in as few darts as you can."]}),d.jsxs(Dw,{children:[d.jsxs(Cw,{role:"group","aria-label":"Players",children:["Players",Array.from({length:Ri},(T,C)=>C+1).map(T=>d.jsx(Ow,{$active:b===T,"aria-pressed":b===T,onClick:()=>z(T),"data-testid":`players-${T}`,children:T},T))]}),d.jsx(Nw,{children:Array.from({length:b},(T,C)=>d.jsx("input",{value:v[C]??"",placeholder:tx(C),maxLength:yu,"aria-label":`Player ${C+1} name`,onChange:H=>m($=>$.map((L,N)=>N===C?H.target.value:L)),"data-testid":`player-name-${C}`},C))}),d.jsx(Zt,{children:"Player 1 is you: only your darts count in your stats."})]})]}),c>0&&d.jsxs(Uw,{"data-testid":"game-switch-note",children:["The game in progress (",c," dart",c===1?"":"s",") is saved and finished first."]}),d.jsx(da,{$variant:"primary",onClick:E,"data-testid":"game-start",style:{width:"100%"},children:"Start"})]})})};function Wh(l,o,s,c){const f=s.segment*s.multiplier;return{x:l,y:o,score:f,isX:!1,isMiss:s.multiplier===0,timestamp:c,dart:s}}function Bw(l,o){let s=Promise.resolve(),c=null;const f=N=>{c=N,o.onSession(N)},h=async N=>await l.getSession(N),g=async N=>{try{return await h(N)}catch(Y){if(Y instanceof Kg&&Y.status===404)return null;throw Y}},y=async N=>{let Y=await h(N);const G=xa(Y);let V=!1;for(const K of Y.ends){const ce=G.outcomes.get(K.id);ce&&JSON.stringify(ce)!==JSON.stringify(K.visit)&&(await l.updateEnd(N,K.id,{visit:ce}),V=!0)}return G.finished&&!Y.isComplete&&(await l.updateSession(N,{isComplete:!0,endTime:Date.now()}),V=!0),V&&(Y=await h(N)),Y},v=async N=>N.isComplete?xa(N).finished?(await l.updateSession(N.id,{isComplete:!1}),!0):!1:!0,m=N=>{const Y=async()=>{let G=c?.id??null;try{G=await N(c,V=>{G=V}),f(G?await y(G):null),o.onError(null)}catch{o.onError("Could not save the last change.");try{f(G?await g(G):null)}catch{}}};s=s.then(Y,Y)};return{resume:()=>{const N=async()=>{try{const{sessions:G}=await l.getSessions({limit:1}),V=G[0];V&&!V.isComplete&&f(await h(V.id))}catch{}},Y=s.then(N,N);return s=Y,Y},startGame:N=>m(async(Y,G)=>{const V=Y?await g(Y.id):null;if(V&&!V.isComplete&&(V.arrowCount>0?await l.updateSession(V.id,{isComplete:!0,endTime:Date.now()}):await l.deleteSession(V.id)),N.mode==="practice")return null;const{id:K}=await l.createSession({game:N});return G(K),K}),throwDart:(N,Y,G=null)=>{const V=Date.now();m(async(K,ce)=>{if(K?.isComplete)return K.id;let de=K?.id;de||(de=(await l.createSession({game:{mode:"practice"}})).id,ce(de));const ee=xa(K),F=ee.next??await l.createEnd(de,{}),{segment:oe,multiplier:I}=Eu(N,Y),se=ee.x01?ee.x01.aim:ee.cricket?G&&G.key===ee.cricket.aimKey?G.bed:ee.cricket.aim:G?.bed??null;return await l.addArrow(F.id,Wh(N,Y,{segment:oe,multiplier:I,aim:se},V)),de})},undo:()=>m(async N=>{if(!N)return null;const Y=no(N);return!Y||!await v(N)||await l.removeArrow(Y.arrow.id),N.id}),editLastDart:N=>m(async Y=>{const G=no(Y);if(!Y||!G||!await v(Y))return Y?.id??null;const V=s2(G.arrow.x,G.arrow.y,N);return await l.removeArrow(G.arrow.id),await l.addArrow(G.end.id,Wh(V.x,V.y,{segment:N.segment,multiplier:N.multiplier,aim:G.arrow.dart?.aim??null,edited:!0},G.arrow.timestamp)),Y.id}),finishSession:()=>m(async N=>N?(await l.updateSession(N.id,{isComplete:!0,endTime:Date.now()}),N.id):null),newSession:()=>m(async()=>null),settled:async()=>{let N=null;for(;N!==s;)N=s,await s}}}function Lw(){const[l,o]=w.useState(null),[s,c]=w.useState(!0),[f,h]=w.useState(null),g=w.useMemo(()=>Bw(Ti(),{onSession:o,onError:h}),[]);return w.useEffect(()=>{let y=!1;return g.resume().finally(()=>{y||c(!1)}),()=>{y=!0}},[g]),{session:l,isLoading:s,error:f,startGame:g.startGame,throwDart:g.throwDart,undo:g.undo,editLastDart:g.editLastDart,finishSession:g.finishSession,newSession:g.newSession}}function sx(l,o){const s=o?l:null,[c,f]=w.useState(null);return w.useEffect(()=>{if(!s)return;let h=!1;return nw(Ti(),s).then(g=>{h||f({key:s,best:g})},g=>{}),()=>{h=!0}},[s]),s&&c?.key===s?c.best:void 0}function Hw(l){const o=w.useCallback(s=>{const c=window.matchMedia(l);return c.addEventListener("change",s),()=>c.removeEventListener("change",s)},[l]);return w.useSyncExternalStore(o,()=>window.matchMedia(l).matches,()=>!1)}function Yw(l){const[o,s]=w.useState(new Map),c=w.useRef([]),f=w.useCallback(async()=>{if(!l){s(new Map);return}const h=await Jg(l);c.current.forEach(y=>URL.revokeObjectURL(y)),c.current=[];const g=new Map;for(const y of h.sort((v,m)=>v.createdAt-m.createdAt)){const v=URL.createObjectURL(y.blob);c.current.push(v),g.set(y.endId,[...g.get(y.endId)??[],v])}s(g)},[l]);return w.useEffect(()=>{f()},[f]),w.useEffect(()=>()=>{c.current.forEach(h=>URL.revokeObjectURL(h))},[]),{pictures:o,refresh:f}}const qw=u.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${Fe};

  @media ${Re} {
    font-size: 24px;
    min-width: 50px;
  }
`,Gw=u.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`,Xw=u.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;

  @media ${Re} {
    font-size: 30px;
  }
`,Fh=u.div`
  font-size: 15px;
  font-weight: 600;
  color: ${Fe};
`,cx=u.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${l=>l.$tone==="bust"?"#dc2626":Fe};
`,ux=u.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`,Ih="(100vw - 2 * var(--darts-pad-x))",Qw=`max(min(240px, ${Ih} * 0.5), ${Ih} * 0.42, min(100vw - 100dvh - 20px, 520px))`,Vw="clamp(200px, 30vw, 280px)",Zw=nu`
  @media ${Re} {
    :root {
      --darts-pad-x: 16px;
      --darts-side: ${l=>l.$cricket?Vw:Qw};
      --local-note-left: auto;
      --local-note-right: var(--darts-pad-x);
      --local-note-transform: none;
      --local-note-width: var(--darts-side);
      --local-note-max-width: none;
    }
  }

  @media ${Re} and (max-width: 768px) {
    :root {
      --darts-pad-x: 8px;
    }
  }
`,Kw=u.div`
  ${Y0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${xl}, 0px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: var(--pad-y) 16px var(--pad-bottom);
  background: #f8f9fa;

  @media (max-width: 768px) {
    --pad-y: 8px;
    padding: var(--pad-y) 8px var(--pad-bottom);
    gap: 8px;
  }

  ${Lv}

  @media ${Re} {
    --pad-bottom: var(--pad-y);
    gap: 6px 8px;
    grid-template-columns: minmax(0, 1fr) var(--darts-side);
  }
`,vl="(min-width: 769px) and (min-height: 501px)",Jw=u.div`
  grid-area: header;
  flex: none;
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: inherit;

  @media ${vl} {
    margin-top: auto;
  }

  /* Side column: compact cards, so they and the buttons fit beside the
     board (and above the note) on the shortest phones */
  @media ${Re} {
    gap: 6px;

    > * {
      padding: 6px 10px;
    }

    h1 {
      font-size: 17px;
    }

    [data-testid='visit-slot'] {
      min-width: 34px;
      padding: 3px 4px;
    }

    [data-testid='visit-total'] {
      white-space: nowrap;
    }
  }
`,Pw=u(Zt)`
  @media ${Re}, (max-height: 600px) {
    display: none;
  }
`,Ww=u(mn)`
  /* Side column: one line, so the buttons never drop to a line of their own
     (40px more on the shortest phones). The visit line wraps instead, and
     a game name too long for the column shrinks to an ellipsis. */
  @media ${Re} {
    flex-wrap: nowrap;
    gap: 6px;
  }
`,Fw=u.div`
  min-width: 0;

  .nowrap {
    white-space: nowrap;
  }
`,Iw=u.div`
  ${Hv}
  width: 100%;

  @media ${vl} {
    max-height: calc(100vw - 32px);
  }

  /* One screen tall, less the screen's padding (the note is under the side
     column, not the board) */
  @media ${Re} {
    height: calc(100dvh - 2 * var(--pad-y));
  }
`,e6=u.div`
  grid-area: controls;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  @media ${vl} {
    margin-bottom: auto;
  }

  /* Phones: the four buttons on one row (the narrowest with short labels) */
  @media (max-width: 480px) {
    button {
      padding: 10px 12px;
      font-size: 14px;
    }
  }

  .short {
    display: none;
  }

  @media (max-width: 360px) {
    > div {
      gap: 6px;
    }

    .long {
      display: none;
    }

    .short {
      display: inline;
    }
  }

  /* Side column: smaller buttons, and clear of the local data note under
     the column (the screen's padding is part of its room) */
  @media ${Re} {
    margin-bottom: max(0px, var(${xl}, 0px) - var(--pad-y));

    button {
      padding: 9px 10px;
      font-size: 14px;
    }
  }
`,t6=u.div`
  color: #b91c1c;
  font-size: 13px;
`,a6=u.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,n6=u.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`,l6=u.img`
  width: 72px;
  height: 54px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
`,dx=`(max-width: 480px), ${Re}`,e0=u.span`
  @media ${dx} {
    display: none;
  }
`,t0=u(da)`
  @media ${dx} {
    padding: 10px 12px;
  }

  @media ${Re} {
    padding: 6px 10px;
  }
`,i6=u.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 2px -8px;
  padding: 2px 8px;
  border: 1px solid #bbf7d0;
  border-radius: 8px;
  background: #f0fdf4;
  cursor: pointer;
  font: inherit;
  color: inherit;

  &:hover {
    border-color: ${Fe};
  }

  .chevron {
    font-size: 14px;
    color: ${Fe};
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media ${Re} {
    max-width: calc(100% + 6px);
    gap: 4px;
    margin-left: -6px;
    padding: 2px 6px;
  }
`,a0=u.div`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;

  @media ${Re} {
    font-size: 17px;
  }
`,r6=u.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,o6=u.button`
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  white-space: nowrap;
`,s6=u.div`
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  color: #374151;
  opacity: 0.65;

  @media ${Re} {
    font-size: 14px;
  }
`,c6=u(pa)`
  @media ${Re} {
    [data-testid='aim-button'] {
      padding: 4px 8px;
      font-size: 13px;
    }
  }
`,u6="calc(52px + var(--score-cols) * 64px)",d6="calc(60px + var(--score-cols) * 48px)",f6="calc(68px + var(--score-cols) * 84px)",p6="calc(84px + var(--score-cols) * 104px)",h6="(orientation: landscape) and (min-height: 700px)",x6="(orientation: landscape) and (min-height: 950px)",m6=`${vl} and (orientation: portrait)`,Mu="(orientation: portrait) and (max-width: 768px)",g6=u.div`
  grid-area: target;
  --score-width: ${u6};
  width: 100%;
  min-width: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  @media ${Mu} {
    --cs-row: 24px;
  }

  /* Desktop windows taller than wide: grouped with the cards and buttons */
  @media ${vl} and (orientation: portrait) {
    flex: 0 1 auto;
  }

  @media (orientation: landscape) {
    flex: 1 1 0;
    min-height: 240px;
    flex-direction: row;
    gap: 12px;
    container-type: size;
  }

  @media ${h6}, ${m6} {
    --score-width: ${f6};
    --cs-row: 30px;
    --cs-head: 34px;
    --cs-font: 17px;
    --cs-mark: 24px;
    gap: 20px;
  }

  @media ${x6} {
    --score-width: ${p6};
    --cs-row: 40px;
    --cs-head: 44px;
    --cs-font: 21px;
    --cs-mark: 30px;
    gap: 28px;
  }

  /* Side column layout: one screen tall (less the screen's padding; the
     local data note is under the side column), in view if the column
     scrolls; narrow player columns */
  @media ${Re} {
    --score-width: ${d6};
    --cs-font: 13px;
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 2 * var(--pad-y));
    min-height: 0;
  }
`,b6=u.div`
  position: relative;
  width: 100%;
  min-width: 0;
  /* Below the scoreboard: the rest of the height, never less than this
     (then the screen scrolls) */
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Desktop windows taller than wide: as wide as the screen */
  @media ${vl} and (orientation: portrait) {
    flex: 0 1 auto;
    aspect-ratio: 1;
  }

  @media (orientation: landscape) {
    order: -1;
    flex: none;
    min-height: 0;
    aspect-ratio: auto;
    width: min(100cqh, 100cqw - var(--score-width) - 12px);
    height: min(100cqh, 100cqw - var(--score-width) - 12px);
  }
`,y6=u(pa)`
  flex: none;
  width: 100%;
  max-width: 480px;
  padding: 6px 8px;

  @media ${Mu} {
    max-width: 560px;
  }

  @media (orientation: landscape) {
    width: var(--score-width);
    max-width: none;
  }
`,v6=au`
  0% { opacity: 0; }
  12% { opacity: 1; }
  70% { opacity: 1; }
  100% { opacity: 0; }
`,w6=u.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 10px 22px;
  border-radius: 999px;
  color: #ffffff;
  font-size: 24px;
  font-weight: 800;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
  animation: ${v6} 1.8s ease forwards;
`;function fl(l){return fa(ki(l))}const S6={segment:20,multiplier:3};function z6(l){const o=ku([l]).threeDartAverage;return o===null?"–":o.toFixed(2)}const E6=({onMenu:l,onStats:o})=>d.jsxs("div",{style:{display:"flex",flex:"none",gap:6},children:[d.jsxs(t0,{onClick:o,"aria-label":"Stats",title:"Stats","data-testid":"darts-stats-button",children:["📊",d.jsx(e0,{children:" Stats"})]}),d.jsxs(t0,{onClick:l,"aria-label":"Menu",title:"Menu","data-testid":"darts-menu-button",children:["☰",d.jsx(e0,{children:" Menu"})]})]}),Ru=(l,o)=>o===0&&l==="You";function n0(l,o){return Ru(l,o)?"Your turn":`${l}'s turn`}function j6(l,o){return Ru(l,o)?"You win!":`${l} wins!`}function k6(l,o){return Ru(l,o)?"your":`${l}'s`}function fx(l){const o=l?.scored?` +${l.scored}`:"";return`${it(l?.marks??0,"mark")}${o}`}const Ic=({visit:l,outcome:o,cricket:s=!1})=>{const c=o?.bust,f=l?.arrows??[];return d.jsxs(Gw,{"data-testid":"visit-strip",children:[Array.from({length:gn},(h,g)=>{const y=f[g];return d.jsx(rw,{$empty:!y,"data-testid":"visit-slot",children:y?fl(y):"·"},g)}),d.jsx("strong",{"data-testid":"visit-total",children:s?fx(o):o?.scored??f.reduce((h,g)=>h+g.score,0)}),c&&d.jsx(cx,{$tone:"bust","data-testid":"visit-bust",children:"BUST"})]})},T6=({session:l,darts:o})=>{const c=xa(l).cricket,f=c.players.length===1,h=sx(l.id,f),g=c.state.winner,y=f&&g!==null?$2(o,h):null;return d.jsxs(d.Fragment,{children:[d.jsx(Au,{"data-testid":"cricket-winner",children:g===null?"Game ended":f?`Closed out in ${it(o,"dart")}`:j6(c.players[g],g)}),y&&d.jsx(Zt,{"data-testid":"cricket-best",children:y})]})},A6=({session:l,pictures:o,onUndo:s,onNew:c,menu:f})=>{const h=xa(l),g=h.cricket,y=[...l.ends].filter(b=>b.arrows.length>0).sort((b,z)=>b.endNumber-z.endNumber),v=y.reduce((b,z)=>b+z.arrows.length,0),m=y.find(b=>h.outcomes.get(b.id)?.checkout);return d.jsxs(iw,{children:[d.jsx(pa,{"data-testid":"darts-summary",children:d.jsxs(mn,{children:[d.jsxs("div",{children:[g?d.jsx(T6,{session:l,darts:v}):d.jsx(Au,{children:h.finished?d.jsx("span",{"data-testid":"leg-won",children:"Leg won!"}):"Session complete"}),d.jsxs(Zt,{"data-testid":"summary-game",children:[lo(h.config)," · ",it(y.length,"visit")," ·"," ",it(v,"dart"),m&&` · checkout ${h.outcomes.get(m.id).scored}`]}),!g&&d.jsxs(Zt,{"data-testid":"summary-average",children:["3-dart average ",z6(l)]})]}),f]})}),g&&d.jsx(pa,{style:{maxWidth:520},children:d.jsx(rx,{state:g.state,players:g.players,current:g.state.winner,totals:!0,testId:"cricket-final"})}),d.jsx(pa,{children:d.jsx(a6,{children:y.map(b=>{const z=h.outcomes.get(b.id),E=z?.player??0;return d.jsxs(n6,{"data-testid":"summary-visit",children:[d.jsxs(Zt,{children:["Visit ",b.endNumber]}),g&&g.players.length>1&&d.jsx("strong",{style:{color:gt(E)},children:g.players[E]}),d.jsx(Ic,{visit:b,outcome:z,cricket:!!g}),z?.checkout&&d.jsx(cx,{$tone:"win",children:"Checkout"}),(o.get(b.id)??[]).map(T=>d.jsx(l6,{src:T,alt:`Visit ${b.endNumber}`,"data-testid":"visit-picture"},T))]},b.id)})})}),d.jsxs(ux,{children:[h.finished&&d.jsx(da,{onClick:s,"data-testid":"summary-undo",children:"Undo last dart"}),d.jsx(da,{$variant:"primary",onClick:c,"data-testid":"darts-new-game",children:"New game"})]})]})},M6=()=>d.jsxs(d.Fragment,{children:[d.jsx(lw,{}),d.jsx(R6,{})]}),R6=()=>{const{session:l,isLoading:o,error:s,startGame:c,throwDart:f,undo:h,editLastDart:g,finishSession:y,newSession:v}=Lw(),[m,b]=w.useState(!1),[z,E]=w.useState(!1),[T,C]=w.useState(!1),[H,$]=w.useState(!1),[L,N]=w.useState(!1),[Y,G]=w.useState(S6),[V,K]=w.useState(null),[ce,de]=w.useState(!1),ee=w.useRef(null),F=w.useMemo(()=>xa(l),[l]),oe=no(l),I=oe?.end,se=F.cricket,He=se?.players.length===1,Ye=se?se.turn+1:F.next?F.next.endNumber:(I?.endNumber??0)+1,O=l?.id??null,q=oe?.arrow.dart?.aim;w.useEffect(()=>{q&&l?.game?.mode!=="cricket"&&G(q)},[O]);const Q=sx(O,He&&!l?.isComplete),ne=Hw(Mu),{pictures:he,refresh:Oe}=Yw(O),{uploadEndPicture:ze}=Jv(O??"",I?.id??""),fe=!!se&&!He&&!!oe&&F.dartsLeft===gn,Ne=w.useMemo(()=>(I?.arrows??[]).map(qe=>({id:qe.id,x:qe.x,y:qe.y,label:fl(qe)})),[I]),rt=d.jsx(E6,{onMenu:()=>C(!0),onStats:()=>$(!0)}),$t=l&&!l.isComplete?l.arrowCount:0,Ka=d.jsxs(d.Fragment,{children:[T&&d.jsx(ew,{onClose:()=>C(!1)}),H&&d.jsx(ww,{onClose:()=>$(!1)}),L&&d.jsx(_w,{current:l?.isComplete?{mode:"practice"}:F.config,dartsInProgress:$t,onClose:()=>N(!1),onStart:qe=>{N(!1),c(qe)}})]});if(o)return d.jsx(X0,{title:"Loading Darts...",showSpinner:!0});if(l?.isComplete)return d.jsxs(d.Fragment,{children:[d.jsx(A6,{session:l,pictures:he,onUndo:h,onNew:v,menu:rt}),Ka]});const ba=F.config.mode==="practice",_t=l?.arrowCount??0,Ja=se?.aimKey??"",ya=V&&V.key===Ja?V.bed:null,va=F.x01?F.x01.aim:se?ya??se.aim:Y,wn=I?he.get(I.id)?.length??0:0,bt=se?.current??0,Di=se?.players[bt]??"",Sn=I?F.outcomes.get(I.id)?.player??0:0,ot=se?.players[Sn]??"",zn=se&&!He?k6(ot,Sn):null,Ci=async qe=>{const Pa=qe.target.files?.[0];if(qe.target.value="",!(!Pa||!I)){de(!0);try{await ze(Pa),await Oe()}finally{de(!1)}}},wl=d.jsx(f2,{darts:Ne,aim:va,dartsDimmed:fe,onThrow:(qe,Pa)=>f(qe,Pa,ba?{bed:Y}:ya?{bed:ya,key:Ja}:null)}),En=d.jsxs(da,{onClick:()=>E(!0),"data-testid":"aim-button",children:["Aiming at ",d.jsx("span",{"data-testid":"aim-label",children:fa(va)})," ▾"]});return d.jsxs(Kw,{children:[d.jsx(Zw,{$cricket:!!se}),d.jsxs(Jw,{"data-testid":"game-header",children:[d.jsx(pa,{children:d.jsxs(Ww,{children:[d.jsxs(Fw,{children:[d.jsx(Au,{children:d.jsxs(i6,{onClick:()=>N(!0),title:"Change game","aria-label":`Change game (${lo(F.config)})`,"data-testid":"darts-game-button",children:[d.jsx("span",{className:"name","data-testid":"game-name",children:lo(F.config)}),d.jsx("span",{className:"chevron","aria-hidden":!0,children:"▾"})]})}),d.jsxs(Zt,{children:[d.jsxs("span",{className:"nowrap",children:["Visit ",d.jsx("span",{"data-testid":"visit-number",children:Ye})]}),se&&!He&&d.jsxs(d.Fragment,{children:[" · ",d.jsxs("span",{className:"nowrap",children:["Round"," ",Math.floor(se.turn/se.players.length)+1]})]})]})]}),rt]})}),F.x01?d.jsx(pa,{"data-testid":"scoreboard",children:d.jsxs(mn,{children:[d.jsxs("div",{children:[d.jsx(Zt,{children:"Remaining"}),d.jsx(Xw,{"data-testid":"remaining",children:F.x01.remaining})]}),d.jsxs("div",{style:{textAlign:"right"},children:[F.x01.state.opened?F.x01.checkout?d.jsxs(Fh,{"data-testid":"checkout-hint",children:["Checkout: ",F.x01.checkout.map(fa).join(" ")]}):null:d.jsx(Fh,{"data-testid":"double-in-note",children:"Double in: hit a double to start"}),d.jsxs(Zt,{children:["Aiming at"," ",d.jsx("span",{"data-testid":"x01-aim",children:fa(F.x01.aim)})]})]})]})}):se?d.jsxs(c6,{"data-testid":"cricket-turn-card",style:{borderColor:gt(bt)},children:[d.jsxs(mn,{children:[He?d.jsxs(a0,{style:{color:Fe},children:[d.jsx("span",{"data-testid":"cricket-solo-darts",children:it(_t,"dart")}),typeof Q=="number"&&d.jsxs(Zt,{as:"span","data-testid":"cricket-solo-best",children:[" ","Best ",Q]})]}):d.jsx(a0,{"data-testid":"cricket-turn",style:{color:gt(bt)},children:n0(Di,bt)}),d.jsxs(o6,{onClick:()=>E(!0),title:"Where you are aiming","data-testid":"aim-button",children:["Aim ",d.jsx("span",{"data-testid":"aim-label",children:fa(va)})," ▾"]})]}),d.jsxs(mn,{style:{marginTop:6},children:[d.jsx(r6,{"data-testid":"last-dart",children:oe?fl(oe.arrow):"–"}),fe&&I?d.jsxs(s6,{"data-testid":"previous-visit","data-player":Sn,children:[d.jsxs("strong",{"data-testid":"previous-visit-player",style:{color:gt(Sn)},children:[ot,":"]})," ",d.jsx("span",{"data-testid":"previous-visit-darts",children:I.arrows.map(fl).join(" · ")})," · ",fx(F.outcomes.get(I.id))]}):d.jsx(Ic,{visit:I,outcome:I?F.outcomes.get(I.id):void 0,cricket:!0})]})]}):d.jsx(pa,{children:d.jsxs(mn,{children:[d.jsx(Pw,{children:"Free practice: tap where each dart landed"}),En]})}),!se&&d.jsx(pa,{children:d.jsxs(mn,{children:[d.jsx(qw,{"data-testid":"last-dart",children:oe?fl(oe.arrow):"–"}),d.jsx(Ic,{visit:I,outcome:I?F.outcomes.get(I.id):void 0})]})})]}),se?d.jsxs(g6,{style:{"--score-cols":se.players.length},children:[d.jsx(y6,{"data-testid":"cricket-scoreboard-card",children:d.jsx(rx,{state:se.state,players:se.players,current:bt,rows:ne})}),d.jsxs(b6,{"data-testid":"dartboard-area",children:[wl,fe&&d.jsx(w6,{style:{background:gt(bt)},"data-testid":"turn-flash",children:n0(Di,bt)},`${bt}:${Ye}`)]})]}):d.jsx(Iw,{"data-testid":"dartboard-area",children:wl}),d.jsx("span",{hidden:!0,"data-testid":"darts-thrown","data-count":_t,"data-session":O??""}),d.jsxs(e6,{"data-testid":"action-bar",children:[s&&d.jsx(t6,{role:"alert",children:s}),d.jsxs(ux,{children:[d.jsx(da,{onClick:h,disabled:!oe,"data-testid":"darts-undo",children:"Undo"}),d.jsxs(da,{onClick:()=>b(!0),disabled:!oe,title:`Correct ${zn??"the"} last dart`,"aria-label":"Edit last dart","data-testid":"darts-edit-last",children:[d.jsx("span",{className:"long",children:"Edit last dart"}),d.jsx("span",{className:"short",children:"Edit dart"})]}),d.jsxs(da,{onClick:()=>ee.current?.click(),disabled:!I||ce,title:`Take a picture of ${zn??"this"} visit`,"aria-label":`Take a picture of ${zn??"this"} visit`,"data-testid":"visit-photo-button",children:["📷",wn>0&&d.jsxs("span",{"data-testid":"visit-photo-count",children:[" ",wn]})]}),d.jsx(da,{$variant:"danger",onClick:y,disabled:_t===0,"aria-label":ba?"Finish session":"End game","data-testid":"darts-finish-session",children:ba?d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"long",children:"Finish session"}),d.jsx("span",{className:"short",children:"Finish"})]}):"End game"})]})]}),d.jsx("input",{ref:ee,type:"file",accept:"image/jpeg,image/png,image/webp",capture:"environment",style:{display:"none"},onChange:Ci,"data-testid":"visit-photo-input"}),Ka,m&&oe&&d.jsx(Jh,{title:`Correct ${zn??"the"} last dart (${fl(oe.arrow)})`,initial:ki(oe.arrow),allowMiss:!0,testId:"edit-dart-picker",onClose:()=>b(!1),onPick:qe=>{b(!1),g(qe)}}),z&&d.jsx(Jh,{title:"Aiming at",initial:va,testId:"aim-picker",onClose:()=>E(!1),onPick:qe=>{E(!1),se?K({key:Ja,bed:qe}):G(qe)}})]})},l0=nu`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: #f8f9fa;
    color: #1f2937;
    line-height: 1.5;
  }

  html {
    height: 100%;
  }

  #root {
    min-height: 100vh;
  }
`,D6=u.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function C6(){const{isInitialized:l,isLoading:o}=fu(),[s,c]=w.useState({message:"",isVisible:!1});w.useEffect(()=>{const h=g=>{c({message:g.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",h),()=>window.removeEventListener("profileSaveSuccess",h)},[]);const f=()=>{c(h=>({...h,isVisible:!1}))};return!l||o?d.jsxs(d.Fragment,{children:[d.jsx(l0,{}),d.jsx(X0,{title:"Loading Darts...",showSpinner:!0})]}):d.jsxs(D6,{children:[d.jsx(l0,{}),d.jsx(n2,{}),d.jsx(Qv,{}),d.jsxs(Zb,{children:[d.jsx(Qc,{path:"/",element:d.jsx(M6,{})}),d.jsx(Qc,{path:"*",element:d.jsx(Qb,{to:"/",replace:!0})})]}),d.jsx(a2,{message:s.message,isVisible:s.isVisible,onClose:f,duration:1e3})]})}function O6(){return d.jsx(i2,{children:d.jsx(C6,{})})}const eu="/darts/";Qa().catch(l=>{});Uy();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${eu}sw.js`,{scope:eu}).then(l=>{}).catch(l=>{})});ab.createRoot(document.getElementById("root")).render(d.jsx(w.StrictMode,{children:d.jsx(m1,{basename:eu.replace(/\/$/,"")||void 0,children:d.jsx(O6,{})})}));export{B6 as i};
