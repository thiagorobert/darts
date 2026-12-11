var ag=Object.defineProperty;var ng=(l,o,u)=>o in l?ag(l,o,{enumerable:!0,configurable:!0,writable:!0,value:u}):l[o]=u;var yt=(l,o,u)=>ng(l,typeof o!="symbol"?o+"":o,u);import{r as b,d as c,R as ia,l as Bs,m as Nh,f as _h}from"./styled-components-BpJn-4eN.js";import{r as lg,a as ig}from"./react-vendor-9sitkZcQ.js";import{T as Bh,D as js,a as Lh,V as Hr,p as _t,b as os,g as Ua,S as Ls,B as rg,c as og,l as st,r as ug,d as sg,e as cg,I as $s,f as us,h as dg,i as Il,j as eh,k as fg,m as pg,n as hg,A as xg,s as mg,o as gg,q as bg,t as yg}from"./utils-C0OCQxx0.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))s(f);new MutationObserver(f=>{for(const h of f)if(h.type==="childList")for(const g of h.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&s(g)}).observe(document,{childList:!0,subtree:!0});function u(f){const h={};return f.integrity&&(h.integrity=f.integrity),f.referrerPolicy&&(h.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?h.credentials="include":f.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function s(f){if(f.ep)return;f.ep=!0;const h=u(f);fetch(f.href,h)}})();var ss={exports:{}},ei={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var th;function vg(){if(th)return ei;th=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function u(s,f,h){var g=null;if(h!==void 0&&(g=""+h),f.key!==void 0&&(g=""+f.key),"key"in f){h={};for(var v in f)v!=="key"&&(h[v]=f[v])}else h=f;return f=h.ref,{$$typeof:l,type:s,key:g,ref:f!==void 0?f:null,props:h}}return ei.Fragment=o,ei.jsx=u,ei.jsxs=u,ei}var ah;function wg(){return ah||(ah=1,ss.exports=vg()),ss.exports}var p=wg(),cs={exports:{}},ti={},ds={exports:{}},fs={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nh;function Sg(){return nh||(nh=1,(function(l){function o(R,q){var G=R.length;R.push(q);e:for(;0<G;){var te=G-1>>>1,de=R[te];if(0<f(de,q))R[te]=q,R[G]=de,G=te;else break e}}function u(R){return R.length===0?null:R[0]}function s(R){if(R.length===0)return null;var q=R[0],G=R.pop();if(G!==q){R[0]=G;e:for(var te=0,de=R.length,Re=de>>>1;te<Re;){var ie=2*(te+1)-1,se=R[ie],_e=ie+1,At=R[_e];if(0>f(se,G))_e<de&&0>f(At,se)?(R[te]=At,R[_e]=G,te=_e):(R[te]=se,R[ie]=G,te=ie);else if(_e<de&&0>f(At,G))R[te]=At,R[_e]=G,te=_e;else break e}}return q}function f(R,q){var G=R.sortIndex-q.sortIndex;return G!==0?G:R.id-q.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;l.unstable_now=function(){return h.now()}}else{var g=Date,v=g.now();l.unstable_now=function(){return g.now()-v}}var w=[],m=[],y=1,E=null,A=3,O=!1,U=!1,$=!1,C=!1,_=typeof setTimeout=="function"?setTimeout:null,H=typeof clearTimeout=="function"?clearTimeout:null,X=typeof setImmediate<"u"?setImmediate:null;function V(R){for(var q=u(m);q!==null;){if(q.callback===null)s(m);else if(q.startTime<=R)s(m),q.sortIndex=q.expirationTime,o(w,q);else break;q=u(m)}}function F(R){if($=!1,V(R),!U)if(u(w)!==null)U=!0,P||(P=!0,we());else{var q=u(m);q!==null&&Ie(F,q.startTime-R)}}var P=!1,ne=-1,W=5,le=-1;function ye(){return C?!0:!(l.unstable_now()-le<W)}function Te(){if(C=!1,P){var R=l.unstable_now();le=R;var q=!0;try{e:{U=!1,$&&($=!1,H(ne),ne=-1),O=!0;var G=A;try{t:{for(V(R),E=u(w);E!==null&&!(E.expirationTime>R&&ye());){var te=E.callback;if(typeof te=="function"){E.callback=null,A=E.priorityLevel;var de=te(E.expirationTime<=R);if(R=l.unstable_now(),typeof de=="function"){E.callback=de,V(R),q=!0;break t}E===u(w)&&s(w),V(R)}else s(w);E=u(w)}if(E!==null)q=!0;else{var Re=u(m);Re!==null&&Ie(F,Re.startTime-R),q=!1}}break e}finally{E=null,A=G,O=!1}q=void 0}}finally{q?we():P=!1}}}var we;if(typeof X=="function")we=function(){X(Te)};else if(typeof MessageChannel<"u"){var wt=new MessageChannel,qt=wt.port2;wt.port1.onmessage=Te,we=function(){qt.postMessage(null)}}else we=function(){_(Te,0)};function Ie(R,q){ne=_(function(){R(l.unstable_now())},q)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(R){R.callback=null},l.unstable_forceFrameRate=function(R){0>R||125<R||(W=0<R?Math.floor(1e3/R):5)},l.unstable_getCurrentPriorityLevel=function(){return A},l.unstable_next=function(R){switch(A){case 1:case 2:case 3:var q=3;break;default:q=A}var G=A;A=q;try{return R()}finally{A=G}},l.unstable_requestPaint=function(){C=!0},l.unstable_runWithPriority=function(R,q){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var G=A;A=R;try{return q()}finally{A=G}},l.unstable_scheduleCallback=function(R,q,G){var te=l.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?te+G:te):G=te,R){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=G+de,R={id:y++,callback:q,priorityLevel:R,startTime:G,expirationTime:de,sortIndex:-1},G>te?(R.sortIndex=G,o(m,R),u(w)===null&&R===u(m)&&($?(H(ne),ne=-1):$=!0,Ie(F,G-te))):(R.sortIndex=de,o(w,R),U||O||(U=!0,P||(P=!0,we()))),R},l.unstable_shouldYield=ye,l.unstable_wrapCallback=function(R){var q=A;return function(){var G=A;A=q;try{return R.apply(this,arguments)}finally{A=G}}}})(fs)),fs}var lh;function zg(){return lh||(lh=1,ds.exports=Sg()),ds.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ih;function Eg(){if(ih)return ti;ih=1;var l=zg(),o=lg(),u=ig();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(h(e)!==e)throw Error(s(188))}function w(e){var t=e.alternate;if(!t){if(t=h(e),t===null)throw Error(s(188));return t!==e?null:e}for(var a=e,n=t;;){var i=a.return;if(i===null)break;var r=i.alternate;if(r===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===a)return v(i),e;if(r===n)return v(i),t;r=r.sibling}throw Error(s(188))}if(a.return!==n.return)a=i,n=r;else{for(var d=!1,x=i.child;x;){if(x===a){d=!0,a=i,n=r;break}if(x===n){d=!0,n=i,a=r;break}x=x.sibling}if(!d){for(x=r.child;x;){if(x===a){d=!0,a=r,n=i;break}if(x===n){d=!0,n=r,a=i;break}x=x.sibling}if(!d)throw Error(s(189))}}if(a.alternate!==n)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}var y=Object.assign,E=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),O=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),H=Symbol.for("react.consumer"),X=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),le=Symbol.for("react.activity"),ye=Symbol.for("react.memo_cache_sentinel"),Te=Symbol.iterator;function we(e){return e===null||typeof e!="object"?null:(e=Te&&e[Te]||e["@@iterator"],typeof e=="function"?e:null)}var wt=Symbol.for("react.client.reference");function qt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===wt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case U:return"Fragment";case C:return"Profiler";case $:return"StrictMode";case F:return"Suspense";case P:return"SuspenseList";case le:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case O:return"Portal";case X:return(e.displayName||"Context")+".Provider";case H:return(e._context.displayName||"Context")+".Consumer";case V:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ne:return t=e.displayName||null,t!==null?t:qt(e.type)||"Memo";case W:t=e._payload,e=e._init;try{return qt(e(t))}catch{}}return null}var Ie=Array.isArray,R=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},te=[],de=-1;function Re(e){return{current:e}}function ie(e){0>de||(e.current=te[de],te[de]=null,de--)}function se(e,t){de++,te[de]=e.current,e.current=t}var _e=Re(null),At=Re(null),ua=Re(null),di=Re(null);function fi(e,t){switch(se(ua,t),se(At,e),se(_e,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?kp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=kp(t),e=Mp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ie(_e),se(_e,e)}function rn(){ie(_e),ie(At),ie(ua)}function Qr(e){e.memoizedState!==null&&se(di,e);var t=_e.current,a=Mp(t,e.type);t!==a&&(se(At,e),se(_e,a))}function pi(e){At.current===e&&(ie(_e),ie(At)),di.current===e&&(ie(di),Kl._currentValue=G)}var Zr=Object.prototype.hasOwnProperty,Vr=l.unstable_scheduleCallback,Kr=l.unstable_cancelCallback,U0=l.unstable_shouldYield,N0=l.unstable_requestPaint,kt=l.unstable_now,_0=l.unstable_getCurrentPriorityLevel,oc=l.unstable_ImmediatePriority,uc=l.unstable_UserBlockingPriority,hi=l.unstable_NormalPriority,B0=l.unstable_LowPriority,sc=l.unstable_IdlePriority,L0=l.log,$0=l.unstable_setDisableYieldValue,al=null,et=null;function sa(e){if(typeof L0=="function"&&$0(e),et&&typeof et.setStrictMode=="function")try{et.setStrictMode(al,e)}catch{}}var tt=Math.clz32?Math.clz32:Y0,H0=Math.log,q0=Math.LN2;function Y0(e){return e>>>=0,e===0?32:31-(H0(e)/q0|0)|0}var xi=256,mi=4194304;function _a(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gi(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var i=0,r=e.suspendedLanes,d=e.pingedLanes;e=e.warmLanes;var x=n&134217727;return x!==0?(n=x&~r,n!==0?i=_a(n):(d&=x,d!==0?i=_a(d):a||(a=x&~e,a!==0&&(i=_a(a))))):(x=n&~r,x!==0?i=_a(x):d!==0?i=_a(d):a||(a=n&~e,a!==0&&(i=_a(a)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:i}function nl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function G0(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cc(){var e=xi;return xi<<=1,(xi&4194048)===0&&(xi=256),e}function dc(){var e=mi;return mi<<=1,(mi&62914560)===0&&(mi=4194304),e}function Jr(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function ll(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function X0(e,t,a,n,i,r){var d=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var x=e.entanglements,S=e.expirationTimes,k=e.hiddenUpdates;for(a=d&~a;0<a;){var N=31-tt(a),L=1<<N;x[N]=0,S[N]=-1;var M=k[N];if(M!==null)for(k[N]=null,N=0;N<M.length;N++){var D=M[N];D!==null&&(D.lane&=-536870913)}a&=~L}n!==0&&fc(e,n,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(d&~t))}function fc(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-tt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&4194090}function pc(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-tt(a),i=1<<n;i&t|e[n]&t&&(e[n]|=t),a&=~i}}function Wr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Fr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function hc(){var e=q.p;return e!==0?e:(e=window.event,e===void 0?32:Kp(e.type))}function Q0(e,t){var a=q.p;try{return q.p=e,t()}finally{q.p=a}}var ca=Math.random().toString(36).slice(2),Xe="__reactFiber$"+ca,Ke="__reactProps$"+ca,on="__reactContainer$"+ca,Pr="__reactEvents$"+ca,Z0="__reactListeners$"+ca,V0="__reactHandles$"+ca,xc="__reactResources$"+ca,il="__reactMarker$"+ca;function Ir(e){delete e[Xe],delete e[Ke],delete e[Pr],delete e[Z0],delete e[V0]}function un(e){var t=e[Xe];if(t)return t;for(var a=e.parentNode;a;){if(t=a[on]||a[Xe]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Cp(e);e!==null;){if(a=e[Xe])return a;e=Cp(e)}return t}e=a,a=e.parentNode}return null}function sn(e){if(e=e[Xe]||e[on]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function rl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function cn(e){var t=e[xc];return t||(t=e[xc]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Be(e){e[il]=!0}var mc=new Set,gc={};function Ba(e,t){dn(e,t),dn(e+"Capture",t)}function dn(e,t){for(gc[e]=t,e=0;e<t.length;e++)mc.add(t[e])}var K0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bc={},yc={};function J0(e){return Zr.call(yc,e)?!0:Zr.call(bc,e)?!1:K0.test(e)?yc[e]=!0:(bc[e]=!0,!1)}function bi(e,t,a){if(J0(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function yi(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Yt(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}var eo,vc;function fn(e){if(eo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);eo=t&&t[1]||"",vc=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+eo+e+vc}var to=!1;function ao(e,t){if(!e||to)return"";to=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(D){var M=D}Reflect.construct(e,[],L)}else{try{L.call()}catch(D){M=D}e.call(L.prototype)}}else{try{throw Error()}catch(D){M=D}(L=e())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(D){if(D&&M&&typeof D.stack=="string")return[D.stack,M.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),d=r[0],x=r[1];if(d&&x){var S=d.split(`
`),k=x.split(`
`);for(i=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;i<k.length&&!k[i].includes("DetermineComponentFrameRoot");)i++;if(n===S.length||i===k.length)for(n=S.length-1,i=k.length-1;1<=n&&0<=i&&S[n]!==k[i];)i--;for(;1<=n&&0<=i;n--,i--)if(S[n]!==k[i]){if(n!==1||i!==1)do if(n--,i--,0>i||S[n]!==k[i]){var N=`
`+S[n].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=n&&0<=i);break}}}finally{to=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?fn(a):""}function W0(e){switch(e.tag){case 26:case 27:case 5:return fn(e.type);case 16:return fn("Lazy");case 13:return fn("Suspense");case 19:return fn("SuspenseList");case 0:case 15:return ao(e.type,!1);case 11:return ao(e.type.render,!1);case 1:return ao(e.type,!0);case 31:return fn("Activity");default:return""}}function wc(e){try{var t="";do t+=W0(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function ct(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Sc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function F0(e){var t=Sc(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(d){n=""+d,r.call(this,d)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(d){n=""+d},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function vi(e){e._valueTracker||(e._valueTracker=F0(e))}function zc(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Sc(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function wi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var P0=/[\n"\\]/g;function dt(e){return e.replace(P0,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function no(e,t,a,n,i,r,d,x){e.name="",d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.type=d:e.removeAttribute("type"),t!=null?d==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ct(t)):e.value!==""+ct(t)&&(e.value=""+ct(t)):d!=="submit"&&d!=="reset"||e.removeAttribute("value"),t!=null?lo(e,d,ct(t)):a!=null?lo(e,d,ct(a)):n!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.name=""+ct(x):e.removeAttribute("name")}function Ec(e,t,a,n,i,r,d,x){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null))return;a=a!=null?""+ct(a):"",t=t!=null?""+ct(t):a,x||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=x?e.checked:!!n,e.defaultChecked=!!n,d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.name=d)}function lo(e,t,a){t==="number"&&wi(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function pn(e,t,a,n){if(e=e.options,t){t={};for(var i=0;i<a.length;i++)t["$"+a[i]]=!0;for(a=0;a<e.length;a++)i=t.hasOwnProperty("$"+e[a].value),e[a].selected!==i&&(e[a].selected=i),i&&n&&(e[a].defaultSelected=!0)}else{for(a=""+ct(a),t=null,i=0;i<e.length;i++){if(e[i].value===a){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function jc(e,t,a){if(t!=null&&(t=""+ct(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+ct(a):""}function Tc(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(s(92));if(Ie(n)){if(1<n.length)throw Error(s(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=ct(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n)}function hn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var I0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ac(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||I0.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function kc(e,t,a){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&a[i]!==n&&Ac(e,i,n)}else for(var r in t)t.hasOwnProperty(r)&&Ac(e,r,t[r])}function io(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ex=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Si(e){return tx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var ro=null;function oo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var xn=null,mn=null;function Mc(e){var t=sn(e);if(t&&(e=t.stateNode)){var a=e[Ke]||null;e:switch(e=t.stateNode,t.type){case"input":if(no(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+dt(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var i=n[Ke]||null;if(!i)throw Error(s(90));no(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&zc(n)}break e;case"textarea":jc(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&pn(e,!!a.multiple,t,!1)}}}var uo=!1;function Dc(e,t,a){if(uo)return e(t,a);uo=!0;try{var n=e(t);return n}finally{if(uo=!1,(xn!==null||mn!==null)&&(or(),xn&&(t=xn,e=mn,mn=xn=null,Mc(t),e)))for(t=0;t<e.length;t++)Mc(e[t])}}function ol(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Ke]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,t,typeof a));return a}var Gt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),so=!1;if(Gt)try{var ul={};Object.defineProperty(ul,"passive",{get:function(){so=!0}}),window.addEventListener("test",ul,ul),window.removeEventListener("test",ul,ul)}catch{so=!1}var da=null,co=null,zi=null;function Rc(){if(zi)return zi;var e,t=co,a=t.length,n,i="value"in da?da.value:da.textContent,r=i.length;for(e=0;e<a&&t[e]===i[e];e++);var d=a-e;for(n=1;n<=d&&t[a-n]===i[r-n];n++);return zi=i.slice(e,1<n?1-n:void 0)}function Ei(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ji(){return!0}function Oc(){return!1}function Je(e){function t(a,n,i,r,d){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=r,this.target=d,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(a=e[x],this[x]=a?a(r):r[x]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?ji:Oc,this.isPropagationStopped=Oc,this}return y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ji)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ji)},persist:function(){},isPersistent:ji}),t}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ti=Je(La),sl=y({},La,{view:0,detail:0}),ax=Je(sl),fo,po,cl,Ai=y({},sl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cl&&(cl&&e.type==="mousemove"?(fo=e.screenX-cl.screenX,po=e.screenY-cl.screenY):po=fo=0,cl=e),fo)},movementY:function(e){return"movementY"in e?e.movementY:po}}),Cc=Je(Ai),nx=y({},Ai,{dataTransfer:0}),lx=Je(nx),ix=y({},sl,{relatedTarget:0}),ho=Je(ix),rx=y({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),ox=Je(rx),ux=y({},La,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sx=Je(ux),cx=y({},La,{data:0}),Uc=Je(cx),dx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},px={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=px[e])?!!t[e]:!1}function xo(){return hx}var xx=y({},sl,{key:function(e){if(e.key){var t=dx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xo,charCode:function(e){return e.type==="keypress"?Ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),mx=Je(xx),gx=y({},Ai,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nc=Je(gx),bx=y({},sl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xo}),yx=Je(bx),vx=y({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),wx=Je(vx),Sx=y({},Ai,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zx=Je(Sx),Ex=y({},La,{newState:0,oldState:0}),jx=Je(Ex),Tx=[9,13,27,32],mo=Gt&&"CompositionEvent"in window,dl=null;Gt&&"documentMode"in document&&(dl=document.documentMode);var Ax=Gt&&"TextEvent"in window&&!dl,_c=Gt&&(!mo||dl&&8<dl&&11>=dl),Bc=" ",Lc=!1;function $c(e,t){switch(e){case"keyup":return Tx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gn=!1;function kx(e,t){switch(e){case"compositionend":return Hc(t);case"keypress":return t.which!==32?null:(Lc=!0,Bc);case"textInput":return e=t.data,e===Bc&&Lc?null:e;default:return null}}function Mx(e,t){if(gn)return e==="compositionend"||!mo&&$c(e,t)?(e=Rc(),zi=co=da=null,gn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _c&&t.locale!=="ko"?null:t.data;default:return null}}var Dx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Dx[e.type]:t==="textarea"}function Yc(e,t,a,n){xn?mn?mn.push(n):mn=[n]:xn=n,t=pr(t,"onChange"),0<t.length&&(a=new Ti("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var fl=null,pl=null;function Rx(e){zp(e,0)}function ki(e){var t=rl(e);if(zc(t))return e}function Gc(e,t){if(e==="change")return t}var Xc=!1;if(Gt){var go;if(Gt){var bo="oninput"in document;if(!bo){var Qc=document.createElement("div");Qc.setAttribute("oninput","return;"),bo=typeof Qc.oninput=="function"}go=bo}else go=!1;Xc=go&&(!document.documentMode||9<document.documentMode)}function Zc(){fl&&(fl.detachEvent("onpropertychange",Vc),pl=fl=null)}function Vc(e){if(e.propertyName==="value"&&ki(pl)){var t=[];Yc(t,pl,e,oo(e)),Dc(Rx,t)}}function Ox(e,t,a){e==="focusin"?(Zc(),fl=t,pl=a,fl.attachEvent("onpropertychange",Vc)):e==="focusout"&&Zc()}function Cx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ki(pl)}function Ux(e,t){if(e==="click")return ki(t)}function Nx(e,t){if(e==="input"||e==="change")return ki(t)}function _x(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var at=typeof Object.is=="function"?Object.is:_x;function hl(e,t){if(at(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Zr.call(t,i)||!at(e[i],t[i]))return!1}return!0}function Kc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jc(e,t){var a=Kc(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Kc(a)}}function Wc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Wc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Fc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=wi(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=wi(e.document)}return t}function yo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Bx=Gt&&"documentMode"in document&&11>=document.documentMode,bn=null,vo=null,xl=null,wo=!1;function Pc(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;wo||bn==null||bn!==wi(n)||(n=bn,"selectionStart"in n&&yo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),xl&&hl(xl,n)||(xl=n,n=pr(vo,"onSelect"),0<n.length&&(t=new Ti("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=bn)))}function $a(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var yn={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},So={},Ic={};Gt&&(Ic=document.createElement("div").style,"AnimationEvent"in window||(delete yn.animationend.animation,delete yn.animationiteration.animation,delete yn.animationstart.animation),"TransitionEvent"in window||delete yn.transitionend.transition);function Ha(e){if(So[e])return So[e];if(!yn[e])return e;var t=yn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Ic)return So[e]=t[a];return e}var ed=Ha("animationend"),td=Ha("animationiteration"),ad=Ha("animationstart"),Lx=Ha("transitionrun"),$x=Ha("transitionstart"),Hx=Ha("transitioncancel"),nd=Ha("transitionend"),ld=new Map,zo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zo.push("scrollEnd");function St(e,t){ld.set(e,t),Ba(t,[e])}var id=new WeakMap;function ft(e,t){if(typeof e=="object"&&e!==null){var a=id.get(e);return a!==void 0?a:(t={value:e,source:t,stack:wc(t)},id.set(e,t),t)}return{value:e,source:t,stack:wc(t)}}var pt=[],vn=0,Eo=0;function Mi(){for(var e=vn,t=Eo=vn=0;t<e;){var a=pt[t];pt[t++]=null;var n=pt[t];pt[t++]=null;var i=pt[t];pt[t++]=null;var r=pt[t];if(pt[t++]=null,n!==null&&i!==null){var d=n.pending;d===null?i.next=i:(i.next=d.next,d.next=i),n.pending=i}r!==0&&rd(a,i,r)}}function Di(e,t,a,n){pt[vn++]=e,pt[vn++]=t,pt[vn++]=a,pt[vn++]=n,Eo|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function jo(e,t,a,n){return Di(e,t,a,n),Ri(e)}function wn(e,t){return Di(e,null,null,t),Ri(e)}function rd(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var i=!1,r=e.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-tt(a),e=r.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=a|536870912),r):null}function Ri(e){if(50<Hl)throw Hl=0,Ru=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Sn={};function qx(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nt(e,t,a,n){return new qx(e,t,a,n)}function To(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xt(e,t){var a=e.alternate;return a===null?(a=nt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function od(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Oi(e,t,a,n,i,r){var d=0;if(n=e,typeof e=="function")To(e)&&(d=1);else if(typeof e=="string")d=Gm(e,a,_e.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case le:return e=nt(31,a,t,i),e.elementType=le,e.lanes=r,e;case U:return qa(a.children,i,r,t);case $:d=8,i|=24;break;case C:return e=nt(12,a,t,i|2),e.elementType=C,e.lanes=r,e;case F:return e=nt(13,a,t,i),e.elementType=F,e.lanes=r,e;case P:return e=nt(19,a,t,i),e.elementType=P,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case _:case X:d=10;break e;case H:d=9;break e;case V:d=11;break e;case ne:d=14;break e;case W:d=16,n=null;break e}d=29,a=Error(s(130,e===null?"null":typeof e,"")),n=null}return t=nt(d,a,t,i),t.elementType=e,t.type=n,t.lanes=r,t}function qa(e,t,a,n){return e=nt(7,e,n,t),e.lanes=a,e}function Ao(e,t,a){return e=nt(6,e,null,t),e.lanes=a,e}function ko(e,t,a){return t=nt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var zn=[],En=0,Ci=null,Ui=0,ht=[],xt=0,Ya=null,Qt=1,Zt="";function Ga(e,t){zn[En++]=Ui,zn[En++]=Ci,Ci=e,Ui=t}function ud(e,t,a){ht[xt++]=Qt,ht[xt++]=Zt,ht[xt++]=Ya,Ya=e;var n=Qt;e=Zt;var i=32-tt(n)-1;n&=~(1<<i),a+=1;var r=32-tt(t)+i;if(30<r){var d=i-i%5;r=(n&(1<<d)-1).toString(32),n>>=d,i-=d,Qt=1<<32-tt(t)+i|a<<i|n,Zt=r+e}else Qt=1<<r|a<<i|n,Zt=e}function Mo(e){e.return!==null&&(Ga(e,1),ud(e,1,0))}function Do(e){for(;e===Ci;)Ci=zn[--En],zn[En]=null,Ui=zn[--En],zn[En]=null;for(;e===Ya;)Ya=ht[--xt],ht[xt]=null,Zt=ht[--xt],ht[xt]=null,Qt=ht[--xt],ht[xt]=null}var Ve=null,Ae=null,fe=!1,Xa=null,Mt=!1,Ro=Error(s(519));function Qa(e){var t=Error(s(418,""));throw bl(ft(t,e)),Ro}function sd(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Xe]=e,t[Ke]=n,a){case"dialog":oe("cancel",t),oe("close",t);break;case"iframe":case"object":case"embed":oe("load",t);break;case"video":case"audio":for(a=0;a<Yl.length;a++)oe(Yl[a],t);break;case"source":oe("error",t);break;case"img":case"image":case"link":oe("error",t),oe("load",t);break;case"details":oe("toggle",t);break;case"input":oe("invalid",t),Ec(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),vi(t);break;case"select":oe("invalid",t);break;case"textarea":oe("invalid",t),Tc(t,n.value,n.defaultValue,n.children),vi(t)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Ap(t.textContent,a)?(n.popover!=null&&(oe("beforetoggle",t),oe("toggle",t)),n.onScroll!=null&&oe("scroll",t),n.onScrollEnd!=null&&oe("scrollend",t),n.onClick!=null&&(t.onclick=hr),t=!0):t=!1,t||Qa(e)}function cd(e){for(Ve=e.return;Ve;)switch(Ve.tag){case 5:case 13:Mt=!1;return;case 27:case 3:Mt=!0;return;default:Ve=Ve.return}}function ml(e){if(e!==Ve)return!1;if(!fe)return cd(e),fe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Vu(e.type,e.memoizedProps)),a=!a),a&&Ae&&Qa(e),cd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){Ae=Et(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}Ae=null}}else t===27?(t=Ae,Aa(e.type)?(e=Fu,Fu=null,Ae=e):Ae=t):Ae=Ve?Et(e.stateNode.nextSibling):null;return!0}function gl(){Ae=Ve=null,fe=!1}function dd(){var e=Xa;return e!==null&&(Pe===null?Pe=e:Pe.push.apply(Pe,e),Xa=null),e}function bl(e){Xa===null?Xa=[e]:Xa.push(e)}var Oo=Re(null),Za=null,Vt=null;function fa(e,t,a){se(Oo,t._currentValue),t._currentValue=a}function Kt(e){e._currentValue=Oo.current,ie(Oo)}function Co(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Uo(e,t,a,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var d=i.child;r=r.firstContext;e:for(;r!==null;){var x=r;r=i;for(var S=0;S<t.length;S++)if(x.context===t[S]){r.lanes|=a,x=r.alternate,x!==null&&(x.lanes|=a),Co(r.return,a,e),n||(d=null);break e}r=x.next}}else if(i.tag===18){if(d=i.return,d===null)throw Error(s(341));d.lanes|=a,r=d.alternate,r!==null&&(r.lanes|=a),Co(d,a,e),d=null}else d=i.child;if(d!==null)d.return=i;else for(d=i;d!==null;){if(d===e){d=null;break}if(i=d.sibling,i!==null){i.return=d.return,d=i;break}d=d.return}i=d}}function yl(e,t,a,n){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var d=i.alternate;if(d===null)throw Error(s(387));if(d=d.memoizedProps,d!==null){var x=i.type;at(i.pendingProps.value,d.value)||(e!==null?e.push(x):e=[x])}}else if(i===di.current){if(d=i.alternate,d===null)throw Error(s(387));d.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(Kl):e=[Kl])}i=i.return}e!==null&&Uo(t,e,a,n),t.flags|=262144}function Ni(e){for(e=e.firstContext;e!==null;){if(!at(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Va(e){Za=e,Vt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qe(e){return fd(Za,e)}function _i(e,t){return Za===null&&Va(e),fd(e,t)}function fd(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Vt===null){if(e===null)throw Error(s(308));Vt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Vt=Vt.next=t;return a}var Yx=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Gx=l.unstable_scheduleCallback,Xx=l.unstable_NormalPriority,Ue={$$typeof:X,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function No(){return{controller:new Yx,data:new Map,refCount:0}}function vl(e){e.refCount--,e.refCount===0&&Gx(Xx,function(){e.controller.abort()})}var wl=null,_o=0,jn=0,Tn=null;function Qx(e,t){if(wl===null){var a=wl=[];_o=0,jn=Lu(),Tn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return _o++,t.then(pd,pd),t}function pd(){if(--_o===0&&wl!==null){Tn!==null&&(Tn.status="fulfilled");var e=wl;wl=null,jn=0,Tn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Zx(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<a.length;i++)(0,a[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var hd=R.S;R.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Qx(e,t),hd!==null&&hd(e,t)};var Ka=Re(null);function Bo(){var e=Ka.current;return e!==null?e:ve.pooledCache}function Bi(e,t){t===null?se(Ka,Ka.current):se(Ka,t.pool)}function xd(){var e=Bo();return e===null?null:{parent:Ue._currentValue,pool:e}}var Sl=Error(s(460)),md=Error(s(474)),Li=Error(s(542)),Lo={then:function(){}};function gd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $i(){}function bd(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then($i,$i),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,vd(e),e;default:if(typeof t.status=="string")t.then($i,$i);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,vd(e),e}throw zl=t,Sl}}var zl=null;function yd(){if(zl===null)throw Error(s(459));var e=zl;return zl=null,e}function vd(e){if(e===Sl||e===Li)throw Error(s(483))}var pa=!1;function $o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ho(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ha(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xa(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(pe&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Ri(e),rd(e,null,a),t}return Di(e,n,t,a),Ri(e)}function El(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,pc(e,a)}}function qo(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var d={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?i=r=d:r=r.next=d,a=a.next}while(a!==null);r===null?i=r=t:r=r.next=t}else i=r=t;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Yo=!1;function jl(){if(Yo){var e=Tn;if(e!==null)throw e}}function Tl(e,t,a,n){Yo=!1;var i=e.updateQueue;pa=!1;var r=i.firstBaseUpdate,d=i.lastBaseUpdate,x=i.shared.pending;if(x!==null){i.shared.pending=null;var S=x,k=S.next;S.next=null,d===null?r=k:d.next=k,d=S;var N=e.alternate;N!==null&&(N=N.updateQueue,x=N.lastBaseUpdate,x!==d&&(x===null?N.firstBaseUpdate=k:x.next=k,N.lastBaseUpdate=S))}if(r!==null){var L=i.baseState;d=0,N=k=S=null,x=r;do{var M=x.lane&-536870913,D=M!==x.lane;if(D?(ue&M)===M:(n&M)===M){M!==0&&M===jn&&(Yo=!0),N!==null&&(N=N.next={lane:0,tag:x.tag,payload:x.payload,callback:null,next:null});e:{var J=e,Z=x;M=t;var ge=a;switch(Z.tag){case 1:if(J=Z.payload,typeof J=="function"){L=J.call(ge,L,M);break e}L=J;break e;case 3:J.flags=J.flags&-65537|128;case 0:if(J=Z.payload,M=typeof J=="function"?J.call(ge,L,M):J,M==null)break e;L=y({},L,M);break e;case 2:pa=!0}}M=x.callback,M!==null&&(e.flags|=64,D&&(e.flags|=8192),D=i.callbacks,D===null?i.callbacks=[M]:D.push(M))}else D={lane:M,tag:x.tag,payload:x.payload,callback:x.callback,next:null},N===null?(k=N=D,S=L):N=N.next=D,d|=M;if(x=x.next,x===null){if(x=i.shared.pending,x===null)break;D=x,x=D.next,D.next=null,i.lastBaseUpdate=D,i.shared.pending=null}}while(!0);N===null&&(S=L),i.baseState=S,i.firstBaseUpdate=k,i.lastBaseUpdate=N,r===null&&(i.shared.lanes=0),za|=d,e.lanes=d,e.memoizedState=L}}function wd(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function Sd(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)wd(a[e],t)}var An=Re(null),Hi=Re(0);function zd(e,t){e=ta,se(Hi,e),se(An,t),ta=e|t.baseLanes}function Go(){se(Hi,ta),se(An,An.current)}function Xo(){ta=Hi.current,ie(An),ie(Hi)}var ma=0,I=null,xe=null,Oe=null,qi=!1,kn=!1,Ja=!1,Yi=0,Al=0,Mn=null,Vx=0;function Me(){throw Error(s(321))}function Qo(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!at(e[a],t[a]))return!1;return!0}function Zo(e,t,a,n,i,r){return ma=r,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=e===null||e.memoizedState===null?of:uf,Ja=!1,r=a(n,i),Ja=!1,kn&&(r=jd(t,a,n,i)),Ed(e),r}function Ed(e){R.H=Ki;var t=xe!==null&&xe.next!==null;if(ma=0,Oe=xe=I=null,qi=!1,Al=0,Mn=null,t)throw Error(s(300));e===null||Le||(e=e.dependencies,e!==null&&Ni(e)&&(Le=!0))}function jd(e,t,a,n){I=e;var i=0;do{if(kn&&(Mn=null),Al=0,kn=!1,25<=i)throw Error(s(301));if(i+=1,Oe=xe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}R.H=em,r=t(a,n)}while(kn);return r}function Kx(){var e=R.H,t=e.useState()[0];return t=typeof t.then=="function"?kl(t):t,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(I.flags|=1024),t}function Vo(){var e=Yi!==0;return Yi=0,e}function Ko(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Jo(e){if(qi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qi=!1}ma=0,Oe=xe=I=null,kn=!1,Al=Yi=0,Mn=null}function We(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Oe===null?I.memoizedState=Oe=e:Oe=Oe.next=e,Oe}function Ce(){if(xe===null){var e=I.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=Oe===null?I.memoizedState:Oe.next;if(t!==null)Oe=t,xe=e;else{if(e===null)throw I.alternate===null?Error(s(467)):Error(s(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},Oe===null?I.memoizedState=Oe=e:Oe=Oe.next=e}return Oe}function Wo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function kl(e){var t=Al;return Al+=1,Mn===null&&(Mn=[]),e=bd(Mn,e,t),t=I,(Oe===null?t.memoizedState:Oe.next)===null&&(t=t.alternate,R.H=t===null||t.memoizedState===null?of:uf),e}function Gi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return kl(e);if(e.$$typeof===X)return Qe(e)}throw Error(s(438,String(e)))}function Fo(e){var t=null,a=I.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=I.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Wo(),I.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=ye;return t.index++,a}function Jt(e,t){return typeof t=="function"?t(e):t}function Xi(e){var t=Ce();return Po(t,xe,e)}function Po(e,t,a){var n=e.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=a;var i=e.baseQueue,r=n.pending;if(r!==null){if(i!==null){var d=i.next;i.next=r.next,r.next=d}t.baseQueue=i=r,n.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var x=d=null,S=null,k=t,N=!1;do{var L=k.lane&-536870913;if(L!==k.lane?(ue&L)===L:(ma&L)===L){var M=k.revertLane;if(M===0)S!==null&&(S=S.next={lane:0,revertLane:0,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),L===jn&&(N=!0);else if((ma&M)===M){k=k.next,M===jn&&(N=!0);continue}else L={lane:0,revertLane:k.revertLane,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},S===null?(x=S=L,d=r):S=S.next=L,I.lanes|=M,za|=M;L=k.action,Ja&&a(r,L),r=k.hasEagerState?k.eagerState:a(r,L)}else M={lane:L,revertLane:k.revertLane,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},S===null?(x=S=M,d=r):S=S.next=M,I.lanes|=L,za|=L;k=k.next}while(k!==null&&k!==t);if(S===null?d=r:S.next=x,!at(r,e.memoizedState)&&(Le=!0,N&&(a=Tn,a!==null)))throw a;e.memoizedState=r,e.baseState=d,e.baseQueue=S,n.lastRenderedState=r}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Io(e){var t=Ce(),a=t.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var n=a.dispatch,i=a.pending,r=t.memoizedState;if(i!==null){a.pending=null;var d=i=i.next;do r=e(r,d.action),d=d.next;while(d!==i);at(r,t.memoizedState)||(Le=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,n]}function Td(e,t,a){var n=I,i=Ce(),r=fe;if(r){if(a===void 0)throw Error(s(407));a=a()}else a=t();var d=!at((xe||i).memoizedState,a);d&&(i.memoizedState=a,Le=!0),i=i.queue;var x=Md.bind(null,n,i,e);if(Ml(2048,8,x,[e]),i.getSnapshot!==t||d||Oe!==null&&Oe.memoizedState.tag&1){if(n.flags|=2048,Dn(9,Qi(),kd.bind(null,n,i,a,t),null),ve===null)throw Error(s(349));r||(ma&124)!==0||Ad(n,t,a)}return a}function Ad(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=I.updateQueue,t===null?(t=Wo(),I.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function kd(e,t,a,n){t.value=a,t.getSnapshot=n,Dd(t)&&Rd(e)}function Md(e,t,a){return a(function(){Dd(t)&&Rd(e)})}function Dd(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!at(e,a)}catch{return!0}}function Rd(e){var t=wn(e,2);t!==null&&ut(t,e,2)}function eu(e){var t=We();if(typeof e=="function"){var a=e;if(e=a(),Ja){sa(!0);try{a()}finally{sa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:e},t}function Od(e,t,a,n){return e.baseState=a,Po(e,xe,typeof n=="function"?n:Jt)}function Jx(e,t,a,n,i){if(Vi(e))throw Error(s(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(d){r.listeners.push(d)}};R.T!==null?a(!0):r.isTransition=!1,n(r),a=t.pending,a===null?(r.next=t.pending=r,Cd(t,r)):(r.next=a.next,t.pending=a.next=r)}}function Cd(e,t){var a=t.action,n=t.payload,i=e.state;if(t.isTransition){var r=R.T,d={};R.T=d;try{var x=a(i,n),S=R.S;S!==null&&S(d,x),Ud(e,t,x)}catch(k){tu(e,t,k)}finally{R.T=r}}else try{r=a(i,n),Ud(e,t,r)}catch(k){tu(e,t,k)}}function Ud(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Nd(e,t,n)},function(n){return tu(e,t,n)}):Nd(e,t,a)}function Nd(e,t,a){t.status="fulfilled",t.value=a,_d(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Cd(e,a)))}function tu(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,_d(t),t=t.next;while(t!==n)}e.action=null}function _d(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Bd(e,t){return t}function Ld(e,t){if(fe){var a=ve.formState;if(a!==null){e:{var n=I;if(fe){if(Ae){t:{for(var i=Ae,r=Mt;i.nodeType!==8;){if(!r){i=null;break t}if(i=Et(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ae=Et(i.nextSibling),n=i.data==="F!";break e}}Qa(n)}n=!1}n&&(t=a[0])}}return a=We(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bd,lastRenderedState:t},a.queue=n,a=nf.bind(null,I,n),n.dispatch=a,n=eu(!1),r=ru.bind(null,I,!1,n.queue),n=We(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,a=Jx.bind(null,I,i,r,a),i.dispatch=a,n.memoizedState=e,[t,a,!1]}function $d(e){var t=Ce();return Hd(t,xe,e)}function Hd(e,t,a){if(t=Po(e,t,Bd)[0],e=Xi(Jt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=kl(t)}catch(d){throw d===Sl?Li:d}else n=t;t=Ce();var i=t.queue,r=i.dispatch;return a!==t.memoizedState&&(I.flags|=2048,Dn(9,Qi(),Wx.bind(null,i,a),null)),[n,r,e]}function Wx(e,t){e.action=t}function qd(e){var t=Ce(),a=xe;if(a!==null)return Hd(t,a,e);Ce(),t=t.memoizedState,a=Ce();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Dn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=I.updateQueue,t===null&&(t=Wo(),I.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Qi(){return{destroy:void 0,resource:void 0}}function Yd(){return Ce().memoizedState}function Zi(e,t,a,n){var i=We();n=n===void 0?null:n,I.flags|=e,i.memoizedState=Dn(1|t,Qi(),a,n)}function Ml(e,t,a,n){var i=Ce();n=n===void 0?null:n;var r=i.memoizedState.inst;xe!==null&&n!==null&&Qo(n,xe.memoizedState.deps)?i.memoizedState=Dn(t,r,a,n):(I.flags|=e,i.memoizedState=Dn(1|t,r,a,n))}function Gd(e,t){Zi(8390656,8,e,t)}function Xd(e,t){Ml(2048,8,e,t)}function Qd(e,t){return Ml(4,2,e,t)}function Zd(e,t){return Ml(4,4,e,t)}function Vd(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Kd(e,t,a){a=a!=null?a.concat([e]):null,Ml(4,4,Vd.bind(null,t,e),a)}function au(){}function Jd(e,t){var a=Ce();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&Qo(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Wd(e,t){var a=Ce();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&Qo(t,n[1]))return n[0];if(n=e(),Ja){sa(!0);try{e()}finally{sa(!1)}}return a.memoizedState=[n,t],n}function nu(e,t,a){return a===void 0||(ma&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=ep(),I.lanes|=e,za|=e,a)}function Fd(e,t,a,n){return at(a,t)?a:An.current!==null?(e=nu(e,a,n),at(e,t)||(Le=!0),e):(ma&42)===0?(Le=!0,e.memoizedState=a):(e=ep(),I.lanes|=e,za|=e,t)}function Pd(e,t,a,n,i){var r=q.p;q.p=r!==0&&8>r?r:8;var d=R.T,x={};R.T=x,ru(e,!1,t,a);try{var S=i(),k=R.S;if(k!==null&&k(x,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var N=Zx(S,n);Dl(e,t,N,ot(e))}else Dl(e,t,n,ot(e))}catch(L){Dl(e,t,{then:function(){},status:"rejected",reason:L},ot())}finally{q.p=r,R.T=d}}function Fx(){}function lu(e,t,a,n){if(e.tag!==5)throw Error(s(476));var i=Id(e).queue;Pd(e,i,t,G,a===null?Fx:function(){return ef(e),a(n)})}function Id(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:G},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jt,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ef(e){var t=Id(e).next.queue;Dl(e,t,{},ot())}function iu(){return Qe(Kl)}function tf(){return Ce().memoizedState}function af(){return Ce().memoizedState}function Px(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=ot();e=ha(a);var n=xa(t,e,a);n!==null&&(ut(n,t,a),El(n,t,a)),t={cache:No()},e.payload=t;return}t=t.return}}function Ix(e,t,a){var n=ot();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Vi(e)?lf(t,a):(a=jo(e,t,a,n),a!==null&&(ut(a,e,n),rf(a,t,n)))}function nf(e,t,a){var n=ot();Dl(e,t,a,n)}function Dl(e,t,a,n){var i={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Vi(e))lf(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var d=t.lastRenderedState,x=r(d,a);if(i.hasEagerState=!0,i.eagerState=x,at(x,d))return Di(e,t,i,0),ve===null&&Mi(),!1}catch{}finally{}if(a=jo(e,t,i,n),a!==null)return ut(a,e,n),rf(a,t,n),!0}return!1}function ru(e,t,a,n){if(n={lane:2,revertLane:Lu(),action:n,hasEagerState:!1,eagerState:null,next:null},Vi(e)){if(t)throw Error(s(479))}else t=jo(e,a,n,2),t!==null&&ut(t,e,2)}function Vi(e){var t=e.alternate;return e===I||t!==null&&t===I}function lf(e,t){kn=qi=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function rf(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,pc(e,a)}}var Ki={readContext:Qe,use:Gi,useCallback:Me,useContext:Me,useEffect:Me,useImperativeHandle:Me,useLayoutEffect:Me,useInsertionEffect:Me,useMemo:Me,useReducer:Me,useRef:Me,useState:Me,useDebugValue:Me,useDeferredValue:Me,useTransition:Me,useSyncExternalStore:Me,useId:Me,useHostTransitionStatus:Me,useFormState:Me,useActionState:Me,useOptimistic:Me,useMemoCache:Me,useCacheRefresh:Me},of={readContext:Qe,use:Gi,useCallback:function(e,t){return We().memoizedState=[e,t===void 0?null:t],e},useContext:Qe,useEffect:Gd,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Zi(4194308,4,Vd.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Zi(4194308,4,e,t)},useInsertionEffect:function(e,t){Zi(4,2,e,t)},useMemo:function(e,t){var a=We();t=t===void 0?null:t;var n=e();if(Ja){sa(!0);try{e()}finally{sa(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=We();if(a!==void 0){var i=a(t);if(Ja){sa(!0);try{a(t)}finally{sa(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=Ix.bind(null,I,e),[n.memoizedState,e]},useRef:function(e){var t=We();return e={current:e},t.memoizedState=e},useState:function(e){e=eu(e);var t=e.queue,a=nf.bind(null,I,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:au,useDeferredValue:function(e,t){var a=We();return nu(a,e,t)},useTransition:function(){var e=eu(!1);return e=Pd.bind(null,I,e.queue,!0,!1),We().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=I,i=We();if(fe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=t(),ve===null)throw Error(s(349));(ue&124)!==0||Ad(n,t,a)}i.memoizedState=a;var r={value:a,getSnapshot:t};return i.queue=r,Gd(Md.bind(null,n,r,e),[e]),n.flags|=2048,Dn(9,Qi(),kd.bind(null,n,r,a,t),null),a},useId:function(){var e=We(),t=ve.identifierPrefix;if(fe){var a=Zt,n=Qt;a=(n&~(1<<32-tt(n)-1)).toString(32)+a,t="«"+t+"R"+a,a=Yi++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=Vx++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:iu,useFormState:Ld,useActionState:Ld,useOptimistic:function(e){var t=We();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=ru.bind(null,I,!0,a),a.dispatch=t,[e,t]},useMemoCache:Fo,useCacheRefresh:function(){return We().memoizedState=Px.bind(null,I)}},uf={readContext:Qe,use:Gi,useCallback:Jd,useContext:Qe,useEffect:Xd,useImperativeHandle:Kd,useInsertionEffect:Qd,useLayoutEffect:Zd,useMemo:Wd,useReducer:Xi,useRef:Yd,useState:function(){return Xi(Jt)},useDebugValue:au,useDeferredValue:function(e,t){var a=Ce();return Fd(a,xe.memoizedState,e,t)},useTransition:function(){var e=Xi(Jt)[0],t=Ce().memoizedState;return[typeof e=="boolean"?e:kl(e),t]},useSyncExternalStore:Td,useId:tf,useHostTransitionStatus:iu,useFormState:$d,useActionState:$d,useOptimistic:function(e,t){var a=Ce();return Od(a,xe,e,t)},useMemoCache:Fo,useCacheRefresh:af},em={readContext:Qe,use:Gi,useCallback:Jd,useContext:Qe,useEffect:Xd,useImperativeHandle:Kd,useInsertionEffect:Qd,useLayoutEffect:Zd,useMemo:Wd,useReducer:Io,useRef:Yd,useState:function(){return Io(Jt)},useDebugValue:au,useDeferredValue:function(e,t){var a=Ce();return xe===null?nu(a,e,t):Fd(a,xe.memoizedState,e,t)},useTransition:function(){var e=Io(Jt)[0],t=Ce().memoizedState;return[typeof e=="boolean"?e:kl(e),t]},useSyncExternalStore:Td,useId:tf,useHostTransitionStatus:iu,useFormState:qd,useActionState:qd,useOptimistic:function(e,t){var a=Ce();return xe!==null?Od(a,xe,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Fo,useCacheRefresh:af},Rn=null,Rl=0;function Ji(e){var t=Rl;return Rl+=1,Rn===null&&(Rn=[]),bd(Rn,e,t)}function Ol(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Wi(e,t){throw t.$$typeof===E?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function sf(e){var t=e._init;return t(e._payload)}function cf(e){function t(j,z){if(e){var T=j.deletions;T===null?(j.deletions=[z],j.flags|=16):T.push(z)}}function a(j,z){if(!e)return null;for(;z!==null;)t(j,z),z=z.sibling;return null}function n(j){for(var z=new Map;j!==null;)j.key!==null?z.set(j.key,j):z.set(j.index,j),j=j.sibling;return z}function i(j,z){return j=Xt(j,z),j.index=0,j.sibling=null,j}function r(j,z,T){return j.index=T,e?(T=j.alternate,T!==null?(T=T.index,T<z?(j.flags|=67108866,z):T):(j.flags|=67108866,z)):(j.flags|=1048576,z)}function d(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function x(j,z,T,B){return z===null||z.tag!==6?(z=Ao(T,j.mode,B),z.return=j,z):(z=i(z,T),z.return=j,z)}function S(j,z,T,B){var Y=T.type;return Y===U?N(j,z,T.props.children,B,T.key):z!==null&&(z.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===W&&sf(Y)===z.type)?(z=i(z,T.props),Ol(z,T),z.return=j,z):(z=Oi(T.type,T.key,T.props,null,j.mode,B),Ol(z,T),z.return=j,z)}function k(j,z,T,B){return z===null||z.tag!==4||z.stateNode.containerInfo!==T.containerInfo||z.stateNode.implementation!==T.implementation?(z=ko(T,j.mode,B),z.return=j,z):(z=i(z,T.children||[]),z.return=j,z)}function N(j,z,T,B,Y){return z===null||z.tag!==7?(z=qa(T,j.mode,B,Y),z.return=j,z):(z=i(z,T),z.return=j,z)}function L(j,z,T){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=Ao(""+z,j.mode,T),z.return=j,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case A:return T=Oi(z.type,z.key,z.props,null,j.mode,T),Ol(T,z),T.return=j,T;case O:return z=ko(z,j.mode,T),z.return=j,z;case W:var B=z._init;return z=B(z._payload),L(j,z,T)}if(Ie(z)||we(z))return z=qa(z,j.mode,T,null),z.return=j,z;if(typeof z.then=="function")return L(j,Ji(z),T);if(z.$$typeof===X)return L(j,_i(j,z),T);Wi(j,z)}return null}function M(j,z,T,B){var Y=z!==null?z.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return Y!==null?null:x(j,z,""+T,B);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case A:return T.key===Y?S(j,z,T,B):null;case O:return T.key===Y?k(j,z,T,B):null;case W:return Y=T._init,T=Y(T._payload),M(j,z,T,B)}if(Ie(T)||we(T))return Y!==null?null:N(j,z,T,B,null);if(typeof T.then=="function")return M(j,z,Ji(T),B);if(T.$$typeof===X)return M(j,z,_i(j,T),B);Wi(j,T)}return null}function D(j,z,T,B,Y){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return j=j.get(T)||null,x(z,j,""+B,Y);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case A:return j=j.get(B.key===null?T:B.key)||null,S(z,j,B,Y);case O:return j=j.get(B.key===null?T:B.key)||null,k(z,j,B,Y);case W:var ae=B._init;return B=ae(B._payload),D(j,z,T,B,Y)}if(Ie(B)||we(B))return j=j.get(T)||null,N(z,j,B,Y,null);if(typeof B.then=="function")return D(j,z,T,Ji(B),Y);if(B.$$typeof===X)return D(j,z,T,_i(z,B),Y);Wi(z,B)}return null}function J(j,z,T,B){for(var Y=null,ae=null,Q=z,K=z=0,He=null;Q!==null&&K<T.length;K++){Q.index>K?(He=Q,Q=null):He=Q.sibling;var ce=M(j,Q,T[K],B);if(ce===null){Q===null&&(Q=He);break}e&&Q&&ce.alternate===null&&t(j,Q),z=r(ce,z,K),ae===null?Y=ce:ae.sibling=ce,ae=ce,Q=He}if(K===T.length)return a(j,Q),fe&&Ga(j,K),Y;if(Q===null){for(;K<T.length;K++)Q=L(j,T[K],B),Q!==null&&(z=r(Q,z,K),ae===null?Y=Q:ae.sibling=Q,ae=Q);return fe&&Ga(j,K),Y}for(Q=n(Q);K<T.length;K++)He=D(Q,j,K,T[K],B),He!==null&&(e&&He.alternate!==null&&Q.delete(He.key===null?K:He.key),z=r(He,z,K),ae===null?Y=He:ae.sibling=He,ae=He);return e&&Q.forEach(function(Oa){return t(j,Oa)}),fe&&Ga(j,K),Y}function Z(j,z,T,B){if(T==null)throw Error(s(151));for(var Y=null,ae=null,Q=z,K=z=0,He=null,ce=T.next();Q!==null&&!ce.done;K++,ce=T.next()){Q.index>K?(He=Q,Q=null):He=Q.sibling;var Oa=M(j,Q,ce.value,B);if(Oa===null){Q===null&&(Q=He);break}e&&Q&&Oa.alternate===null&&t(j,Q),z=r(Oa,z,K),ae===null?Y=Oa:ae.sibling=Oa,ae=Oa,Q=He}if(ce.done)return a(j,Q),fe&&Ga(j,K),Y;if(Q===null){for(;!ce.done;K++,ce=T.next())ce=L(j,ce.value,B),ce!==null&&(z=r(ce,z,K),ae===null?Y=ce:ae.sibling=ce,ae=ce);return fe&&Ga(j,K),Y}for(Q=n(Q);!ce.done;K++,ce=T.next())ce=D(Q,j,K,ce.value,B),ce!==null&&(e&&ce.alternate!==null&&Q.delete(ce.key===null?K:ce.key),z=r(ce,z,K),ae===null?Y=ce:ae.sibling=ce,ae=ce);return e&&Q.forEach(function(tg){return t(j,tg)}),fe&&Ga(j,K),Y}function ge(j,z,T,B){if(typeof T=="object"&&T!==null&&T.type===U&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case A:e:{for(var Y=T.key;z!==null;){if(z.key===Y){if(Y=T.type,Y===U){if(z.tag===7){a(j,z.sibling),B=i(z,T.props.children),B.return=j,j=B;break e}}else if(z.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===W&&sf(Y)===z.type){a(j,z.sibling),B=i(z,T.props),Ol(B,T),B.return=j,j=B;break e}a(j,z);break}else t(j,z);z=z.sibling}T.type===U?(B=qa(T.props.children,j.mode,B,T.key),B.return=j,j=B):(B=Oi(T.type,T.key,T.props,null,j.mode,B),Ol(B,T),B.return=j,j=B)}return d(j);case O:e:{for(Y=T.key;z!==null;){if(z.key===Y)if(z.tag===4&&z.stateNode.containerInfo===T.containerInfo&&z.stateNode.implementation===T.implementation){a(j,z.sibling),B=i(z,T.children||[]),B.return=j,j=B;break e}else{a(j,z);break}else t(j,z);z=z.sibling}B=ko(T,j.mode,B),B.return=j,j=B}return d(j);case W:return Y=T._init,T=Y(T._payload),ge(j,z,T,B)}if(Ie(T))return J(j,z,T,B);if(we(T)){if(Y=we(T),typeof Y!="function")throw Error(s(150));return T=Y.call(T),Z(j,z,T,B)}if(typeof T.then=="function")return ge(j,z,Ji(T),B);if(T.$$typeof===X)return ge(j,z,_i(j,T),B);Wi(j,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,z!==null&&z.tag===6?(a(j,z.sibling),B=i(z,T),B.return=j,j=B):(a(j,z),B=Ao(T,j.mode,B),B.return=j,j=B),d(j)):a(j,z)}return function(j,z,T,B){try{Rl=0;var Y=ge(j,z,T,B);return Rn=null,Y}catch(Q){if(Q===Sl||Q===Li)throw Q;var ae=nt(29,Q,null,j.mode);return ae.lanes=B,ae.return=j,ae}finally{}}}var On=cf(!0),df=cf(!1),mt=Re(null),Dt=null;function ga(e){var t=e.alternate;se(Ne,Ne.current&1),se(mt,e),Dt===null&&(t===null||An.current!==null||t.memoizedState!==null)&&(Dt=e)}function ff(e){if(e.tag===22){if(se(Ne,Ne.current),se(mt,e),Dt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Dt=e)}}else ba()}function ba(){se(Ne,Ne.current),se(mt,mt.current)}function Wt(e){ie(mt),Dt===e&&(Dt=null),ie(Ne)}var Ne=Re(0);function Fi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Wu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function ou(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:y({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var uu={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=ot(),i=ha(n);i.payload=t,a!=null&&(i.callback=a),t=xa(e,i,n),t!==null&&(ut(t,e,n),El(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=ot(),i=ha(n);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=xa(e,i,n),t!==null&&(ut(t,e,n),El(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=ot(),n=ha(a);n.tag=2,t!=null&&(n.callback=t),t=xa(e,n,a),t!==null&&(ut(t,e,a),El(t,e,a))}};function pf(e,t,a,n,i,r,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,r,d):t.prototype&&t.prototype.isPureReactComponent?!hl(a,n)||!hl(i,r):!0}function hf(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&uu.enqueueReplaceState(t,t.state,null)}function Wa(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=y({},a));for(var i in e)a[i]===void 0&&(a[i]=e[i])}return a}var Pi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}};function xf(e){Pi(e)}function mf(e){}function gf(e){Pi(e)}function Ii(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function bf(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function su(e,t,a){return a=ha(a),a.tag=3,a.payload={element:null},a.callback=function(){Ii(e,t)},a}function yf(e){return e=ha(e),e.tag=3,e}function vf(e,t,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var r=n.value;e.payload=function(){return i(r)},e.callback=function(){bf(t,a,n)}}var d=a.stateNode;d!==null&&typeof d.componentDidCatch=="function"&&(e.callback=function(){bf(t,a,n),typeof i!="function"&&(Ea===null?Ea=new Set([this]):Ea.add(this));var x=n.stack;this.componentDidCatch(n.value,{componentStack:x!==null?x:""})})}function tm(e,t,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&yl(t,a,i,!0),a=mt.current,a!==null){switch(a.tag){case 13:return Dt===null?Cu():a.alternate===null&&ke===0&&(ke=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Lo?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),Nu(e,n,i)),!1;case 22:return a.flags|=65536,n===Lo?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),Nu(e,n,i)),!1}throw Error(s(435,a.tag))}return Nu(e,n,i),Cu(),!1}if(fe)return t=mt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Ro&&(e=Error(s(422),{cause:n}),bl(ft(e,a)))):(n!==Ro&&(t=Error(s(423),{cause:n}),bl(ft(t,a))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=ft(n,a),i=su(e.stateNode,n,i),qo(e,i),ke!==4&&(ke=2)),!1;var r=Error(s(520),{cause:n});if(r=ft(r,a),$l===null?$l=[r]:$l.push(r),ke!==4&&(ke=2),t===null)return!0;n=ft(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=i&-i,a.lanes|=e,e=su(a.stateNode,n,e),qo(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ea===null||!Ea.has(r))))return a.flags|=65536,i&=-i,a.lanes|=i,i=yf(i),vf(i,e,a,n),qo(a,i),!1}a=a.return}while(a!==null);return!1}var wf=Error(s(461)),Le=!1;function qe(e,t,a,n){t.child=e===null?df(t,null,a,n):On(t,e.child,a,n)}function Sf(e,t,a,n,i){a=a.render;var r=t.ref;if("ref"in n){var d={};for(var x in n)x!=="ref"&&(d[x]=n[x])}else d=n;return Va(t),n=Zo(e,t,a,d,r,i),x=Vo(),e!==null&&!Le?(Ko(e,t,i),Ft(e,t,i)):(fe&&x&&Mo(t),t.flags|=1,qe(e,t,n,i),t.child)}function zf(e,t,a,n,i){if(e===null){var r=a.type;return typeof r=="function"&&!To(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Ef(e,t,r,n,i)):(e=Oi(a.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!gu(e,i)){var d=r.memoizedProps;if(a=a.compare,a=a!==null?a:hl,a(d,n)&&e.ref===t.ref)return Ft(e,t,i)}return t.flags|=1,e=Xt(r,n),e.ref=t.ref,e.return=t,t.child=e}function Ef(e,t,a,n,i){if(e!==null){var r=e.memoizedProps;if(hl(r,n)&&e.ref===t.ref)if(Le=!1,t.pendingProps=n=r,gu(e,i))(e.flags&131072)!==0&&(Le=!0);else return t.lanes=e.lanes,Ft(e,t,i)}return cu(e,t,a,n,i)}function jf(e,t,a){var n=t.pendingProps,i=n.children,r=e!==null?e.memoizedState:null;if(n.mode==="hidden"){if((t.flags&128)!==0){if(n=r!==null?r.baseLanes|a:a,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;t.childLanes=r&~n}else t.childLanes=0,t.child=null;return Tf(e,t,n,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Bi(t,r!==null?r.cachePool:null),r!==null?zd(t,r):Go(),ff(t);else return t.lanes=t.childLanes=536870912,Tf(e,t,r!==null?r.baseLanes|a:a,a)}else r!==null?(Bi(t,r.cachePool),zd(t,r),ba(),t.memoizedState=null):(e!==null&&Bi(t,null),Go(),ba());return qe(e,t,i,a),t.child}function Tf(e,t,a,n){var i=Bo();return i=i===null?null:{parent:Ue._currentValue,pool:i},t.memoizedState={baseLanes:a,cachePool:i},e!==null&&Bi(t,null),Go(),ff(t),e!==null&&yl(e,t,n,!0),null}function er(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function cu(e,t,a,n,i){return Va(t),a=Zo(e,t,a,n,void 0,i),n=Vo(),e!==null&&!Le?(Ko(e,t,i),Ft(e,t,i)):(fe&&n&&Mo(t),t.flags|=1,qe(e,t,a,i),t.child)}function Af(e,t,a,n,i,r){return Va(t),t.updateQueue=null,a=jd(t,n,a,i),Ed(e),n=Vo(),e!==null&&!Le?(Ko(e,t,r),Ft(e,t,r)):(fe&&n&&Mo(t),t.flags|=1,qe(e,t,a,r),t.child)}function kf(e,t,a,n,i){if(Va(t),t.stateNode===null){var r=Sn,d=a.contextType;typeof d=="object"&&d!==null&&(r=Qe(d)),r=new a(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=uu,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},$o(t),d=a.contextType,r.context=typeof d=="object"&&d!==null?Qe(d):Sn,r.state=t.memoizedState,d=a.getDerivedStateFromProps,typeof d=="function"&&(ou(t,a,d,n),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(d=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),d!==r.state&&uu.enqueueReplaceState(r,r.state,null),Tl(t,n,r,i),jl(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){r=t.stateNode;var x=t.memoizedProps,S=Wa(a,x);r.props=S;var k=r.context,N=a.contextType;d=Sn,typeof N=="object"&&N!==null&&(d=Qe(N));var L=a.getDerivedStateFromProps;N=typeof L=="function"||typeof r.getSnapshotBeforeUpdate=="function",x=t.pendingProps!==x,N||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(x||k!==d)&&hf(t,r,n,d),pa=!1;var M=t.memoizedState;r.state=M,Tl(t,n,r,i),jl(),k=t.memoizedState,x||M!==k||pa?(typeof L=="function"&&(ou(t,a,L,n),k=t.memoizedState),(S=pa||pf(t,a,S,n,M,k,d))?(N||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=k),r.props=n,r.state=k,r.context=d,n=S):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,Ho(e,t),d=t.memoizedProps,N=Wa(a,d),r.props=N,L=t.pendingProps,M=r.context,k=a.contextType,S=Sn,typeof k=="object"&&k!==null&&(S=Qe(k)),x=a.getDerivedStateFromProps,(k=typeof x=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(d!==L||M!==S)&&hf(t,r,n,S),pa=!1,M=t.memoizedState,r.state=M,Tl(t,n,r,i),jl();var D=t.memoizedState;d!==L||M!==D||pa||e!==null&&e.dependencies!==null&&Ni(e.dependencies)?(typeof x=="function"&&(ou(t,a,x,n),D=t.memoizedState),(N=pa||pf(t,a,N,n,M,D,S)||e!==null&&e.dependencies!==null&&Ni(e.dependencies))?(k||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,D,S),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,D,S)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=D),r.props=n,r.state=D,r.context=S,n=N):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),n=!1)}return r=n,er(e,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&n?(t.child=On(t,e.child,null,i),t.child=On(t,null,a,i)):qe(e,t,a,i),t.memoizedState=r.state,e=t.child):e=Ft(e,t,i),e}function Mf(e,t,a,n){return gl(),t.flags|=256,qe(e,t,a,n),t.child}var du={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fu(e){return{baseLanes:e,cachePool:xd()}}function pu(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=gt),e}function Df(e,t,a){var n=t.pendingProps,i=!1,r=(t.flags&128)!==0,d;if((d=r)||(d=e!==null&&e.memoizedState===null?!1:(Ne.current&2)!==0),d&&(i=!0,t.flags&=-129),d=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(i?ga(t):ba(),fe){var x=Ae,S;if(S=x){e:{for(S=x,x=Mt;S.nodeType!==8;){if(!x){x=null;break e}if(S=Et(S.nextSibling),S===null){x=null;break e}}x=S}x!==null?(t.memoizedState={dehydrated:x,treeContext:Ya!==null?{id:Qt,overflow:Zt}:null,retryLane:536870912,hydrationErrors:null},S=nt(18,null,null,0),S.stateNode=x,S.return=t,t.child=S,Ve=t,Ae=null,S=!0):S=!1}S||Qa(t)}if(x=t.memoizedState,x!==null&&(x=x.dehydrated,x!==null))return Wu(x)?t.lanes=32:t.lanes=536870912,null;Wt(t)}return x=n.children,n=n.fallback,i?(ba(),i=t.mode,x=tr({mode:"hidden",children:x},i),n=qa(n,i,a,null),x.return=t,n.return=t,x.sibling=n,t.child=x,i=t.child,i.memoizedState=fu(a),i.childLanes=pu(e,d,a),t.memoizedState=du,n):(ga(t),hu(t,x))}if(S=e.memoizedState,S!==null&&(x=S.dehydrated,x!==null)){if(r)t.flags&256?(ga(t),t.flags&=-257,t=xu(e,t,a)):t.memoizedState!==null?(ba(),t.child=e.child,t.flags|=128,t=null):(ba(),i=n.fallback,x=t.mode,n=tr({mode:"visible",children:n.children},x),i=qa(i,x,a,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,On(t,e.child,null,a),n=t.child,n.memoizedState=fu(a),n.childLanes=pu(e,d,a),t.memoizedState=du,t=i);else if(ga(t),Wu(x)){if(d=x.nextSibling&&x.nextSibling.dataset,d)var k=d.dgst;d=k,n=Error(s(419)),n.stack="",n.digest=d,bl({value:n,source:null,stack:null}),t=xu(e,t,a)}else if(Le||yl(e,t,a,!1),d=(a&e.childLanes)!==0,Le||d){if(d=ve,d!==null&&(n=a&-a,n=(n&42)!==0?1:Wr(n),n=(n&(d.suspendedLanes|a))!==0?0:n,n!==0&&n!==S.retryLane))throw S.retryLane=n,wn(e,n),ut(d,e,n),wf;x.data==="$?"||Cu(),t=xu(e,t,a)}else x.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=S.treeContext,Ae=Et(x.nextSibling),Ve=t,fe=!0,Xa=null,Mt=!1,e!==null&&(ht[xt++]=Qt,ht[xt++]=Zt,ht[xt++]=Ya,Qt=e.id,Zt=e.overflow,Ya=t),t=hu(t,n.children),t.flags|=4096);return t}return i?(ba(),i=n.fallback,x=t.mode,S=e.child,k=S.sibling,n=Xt(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,k!==null?i=Xt(k,i):(i=qa(i,x,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,x=e.child.memoizedState,x===null?x=fu(a):(S=x.cachePool,S!==null?(k=Ue._currentValue,S=S.parent!==k?{parent:k,pool:k}:S):S=xd(),x={baseLanes:x.baseLanes|a,cachePool:S}),i.memoizedState=x,i.childLanes=pu(e,d,a),t.memoizedState=du,n):(ga(t),a=e.child,e=a.sibling,a=Xt(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(d=t.deletions,d===null?(t.deletions=[e],t.flags|=16):d.push(e)),t.child=a,t.memoizedState=null,a)}function hu(e,t){return t=tr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function tr(e,t){return e=nt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function xu(e,t,a){return On(t,e.child,null,a),e=hu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Rf(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Co(e.return,t,a)}function mu(e,t,a,n,i){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i)}function Of(e,t,a){var n=t.pendingProps,i=n.revealOrder,r=n.tail;if(qe(e,t,n.children,a),n=Ne.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Rf(e,a,t);else if(e.tag===19)Rf(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}switch(se(Ne,n),i){case"forwards":for(a=t.child,i=null;a!==null;)e=a.alternate,e!==null&&Fi(e)===null&&(i=a),a=a.sibling;a=i,a===null?(i=t.child,t.child=null):(i=a.sibling,a.sibling=null),mu(t,!1,i,a,r);break;case"backwards":for(a=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Fi(e)===null){t.child=i;break}e=i.sibling,i.sibling=a,a=i,i=e}mu(t,!0,a,null,r);break;case"together":mu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ft(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),za|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(yl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,a=Xt(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Xt(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function gu(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ni(e)))}function am(e,t,a){switch(t.tag){case 3:fi(t,t.stateNode.containerInfo),fa(t,Ue,e.memoizedState.cache),gl();break;case 27:case 5:Qr(t);break;case 4:fi(t,t.stateNode.containerInfo);break;case 10:fa(t,t.type,t.memoizedProps.value);break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(ga(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Df(e,t,a):(ga(t),e=Ft(e,t,a),e!==null?e.sibling:null);ga(t);break;case 19:var i=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(yl(e,t,a,!1),n=(a&t.childLanes)!==0),i){if(n)return Of(e,t,a);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),se(Ne,Ne.current),n)break;return null;case 22:case 23:return t.lanes=0,jf(e,t,a);case 24:fa(t,Ue,e.memoizedState.cache)}return Ft(e,t,a)}function Cf(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Le=!0;else{if(!gu(e,a)&&(t.flags&128)===0)return Le=!1,am(e,t,a);Le=(e.flags&131072)!==0}else Le=!1,fe&&(t.flags&1048576)!==0&&ud(t,Ui,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var n=t.elementType,i=n._init;if(n=i(n._payload),t.type=n,typeof n=="function")To(n)?(e=Wa(n,e),t.tag=1,t=kf(null,t,n,e,a)):(t.tag=0,t=cu(null,t,n,e,a));else{if(n!=null){if(i=n.$$typeof,i===V){t.tag=11,t=Sf(null,t,n,e,a);break e}else if(i===ne){t.tag=14,t=zf(null,t,n,e,a);break e}}throw t=qt(n)||n,Error(s(306,t,""))}}return t;case 0:return cu(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,i=Wa(n,t.pendingProps),kf(e,t,n,i,a);case 3:e:{if(fi(t,t.stateNode.containerInfo),e===null)throw Error(s(387));n=t.pendingProps;var r=t.memoizedState;i=r.element,Ho(e,t),Tl(t,n,null,a);var d=t.memoizedState;if(n=d.cache,fa(t,Ue,n),n!==r.cache&&Uo(t,[Ue],a,!0),jl(),n=d.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:d.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Mf(e,t,n,a);break e}else if(n!==i){i=ft(Error(s(424)),t),bl(i),t=Mf(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ae=Et(e.firstChild),Ve=t,fe=!0,Xa=null,Mt=!0,a=df(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(gl(),n===i){t=Ft(e,t,a);break e}qe(e,t,n,a)}t=t.child}return t;case 26:return er(e,t),e===null?(a=Bp(t.type,null,t.pendingProps,null))?t.memoizedState=a:fe||(a=t.type,e=t.pendingProps,n=xr(ua.current).createElement(a),n[Xe]=t,n[Ke]=e,Ge(n,a,e),Be(n),t.stateNode=n):t.memoizedState=Bp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Qr(t),e===null&&fe&&(n=t.stateNode=Up(t.type,t.pendingProps,ua.current),Ve=t,Mt=!0,i=Ae,Aa(t.type)?(Fu=i,Ae=Et(n.firstChild)):Ae=i),qe(e,t,t.pendingProps.children,a),er(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((i=n=Ae)&&(n=Dm(n,t.type,t.pendingProps,Mt),n!==null?(t.stateNode=n,Ve=t,Ae=Et(n.firstChild),Mt=!1,i=!0):i=!1),i||Qa(t)),Qr(t),i=t.type,r=t.pendingProps,d=e!==null?e.memoizedProps:null,n=r.children,Vu(i,r)?n=null:d!==null&&Vu(i,d)&&(t.flags|=32),t.memoizedState!==null&&(i=Zo(e,t,Kx,null,null,a),Kl._currentValue=i),er(e,t),qe(e,t,n,a),t.child;case 6:return e===null&&fe&&((e=a=Ae)&&(a=Rm(a,t.pendingProps,Mt),a!==null?(t.stateNode=a,Ve=t,Ae=null,e=!0):e=!1),e||Qa(t)),null;case 13:return Df(e,t,a);case 4:return fi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=On(t,null,n,a):qe(e,t,n,a),t.child;case 11:return Sf(e,t,t.type,t.pendingProps,a);case 7:return qe(e,t,t.pendingProps,a),t.child;case 8:return qe(e,t,t.pendingProps.children,a),t.child;case 12:return qe(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,fa(t,t.type,n.value),qe(e,t,n.children,a),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,Va(t),i=Qe(i),n=n(i),t.flags|=1,qe(e,t,n,a),t.child;case 14:return zf(e,t,t.type,t.pendingProps,a);case 15:return Ef(e,t,t.type,t.pendingProps,a);case 19:return Of(e,t,a);case 31:return n=t.pendingProps,a=t.mode,n={mode:n.mode,children:n.children},e===null?(a=tr(n,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=Xt(e.child,n),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return jf(e,t,a);case 24:return Va(t),n=Qe(Ue),e===null?(i=Bo(),i===null&&(i=ve,r=No(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=a),i=r),t.memoizedState={parent:n,cache:i},$o(t),fa(t,Ue,i)):((e.lanes&a)!==0&&(Ho(e,t),Tl(t,null,null,a),jl()),i=e.memoizedState,r=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),fa(t,Ue,n)):(n=r.cache,fa(t,Ue,n),n!==i.cache&&Uo(t,[Ue],a,!0))),qe(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function Pt(e){e.flags|=4}function Uf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Yp(t)){if(t=mt.current,t!==null&&((ue&4194048)===ue?Dt!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Dt))throw zl=Lo,md;e.flags|=8192}}function ar(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?dc():536870912,e.lanes|=t,_n|=t)}function Cl(e,t){if(!fe)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function je(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function nm(e,t,a){var n=t.pendingProps;switch(Do(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(t),null;case 1:return je(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Kt(Ue),rn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ml(t)?Pt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,dd())),je(t),null;case 26:return a=t.memoizedState,e===null?(Pt(t),a!==null?(je(t),Uf(t,a)):(je(t),t.flags&=-16777217)):a?a!==e.memoizedState?(Pt(t),je(t),Uf(t,a)):(je(t),t.flags&=-16777217):(e.memoizedProps!==n&&Pt(t),je(t),t.flags&=-16777217),null;case 27:pi(t),a=ua.current;var i=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Pt(t);else{if(!n){if(t.stateNode===null)throw Error(s(166));return je(t),null}e=_e.current,ml(t)?sd(t):(e=Up(i,n,a),t.stateNode=e,Pt(t))}return je(t),null;case 5:if(pi(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Pt(t);else{if(!n){if(t.stateNode===null)throw Error(s(166));return je(t),null}if(e=_e.current,ml(t))sd(t);else{switch(i=xr(ua.current),e){case 1:e=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof n.is=="string"?i.createElement("select",{is:n.is}):i.createElement("select"),n.multiple?e.multiple=!0:n.size&&(e.size=n.size);break;default:e=typeof n.is=="string"?i.createElement(a,{is:n.is}):i.createElement(a)}}e[Xe]=t,e[Ke]=n;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=e;e:switch(Ge(e,a,n),a){case"button":case"input":case"select":case"textarea":e=!!n.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&Pt(t)}}return je(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Pt(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(s(166));if(e=ua.current,ml(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,i=Ve,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[Xe]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Ap(e.nodeValue,a)),e||Qa(t)}else e=xr(e).createTextNode(n),e[Xe]=t,t.stateNode=e}return je(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ml(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[Xe]=t}else gl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;je(t),i=!1}else i=dd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Wt(t),t):(Wt(t),null)}if(Wt(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=n!==null,e=e!==null&&e.memoizedState!==null,a){n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool);var r=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),ar(t,t.updateQueue),je(t),null;case 4:return rn(),e===null&&Yu(t.stateNode.containerInfo),je(t),null;case 10:return Kt(t.type),je(t),null;case 19:if(ie(Ne),i=t.memoizedState,i===null)return je(t),null;if(n=(t.flags&128)!==0,r=i.rendering,r===null)if(n)Cl(i,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Fi(e),r!==null){for(t.flags|=128,Cl(i,!1),e=r.updateQueue,t.updateQueue=e,ar(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)od(a,e),a=a.sibling;return se(Ne,Ne.current&1|2),t.child}e=e.sibling}i.tail!==null&&kt()>ir&&(t.flags|=128,n=!0,Cl(i,!1),t.lanes=4194304)}else{if(!n)if(e=Fi(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,ar(t,e),Cl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!fe)return je(t),null}else 2*kt()-i.renderingStartTime>ir&&a!==536870912&&(t.flags|=128,n=!0,Cl(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=kt(),t.sibling=null,e=Ne.current,se(Ne,n?e&1|2:e&1),t):(je(t),null);case 22:case 23:return Wt(t),Xo(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(je(t),t.subtreeFlags&6&&(t.flags|=8192)):je(t),a=t.updateQueue,a!==null&&ar(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&ie(Ka),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Kt(Ue),je(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function lm(e,t){switch(Do(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Kt(Ue),rn(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return pi(t),null;case 13:if(Wt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));gl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ie(Ne),null;case 4:return rn(),null;case 10:return Kt(t.type),null;case 22:case 23:return Wt(t),Xo(),e!==null&&ie(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Kt(Ue),null;case 25:return null;default:return null}}function Nf(e,t){switch(Do(t),t.tag){case 3:Kt(Ue),rn();break;case 26:case 27:case 5:pi(t);break;case 4:rn();break;case 13:Wt(t);break;case 19:ie(Ne);break;case 10:Kt(t.type);break;case 22:case 23:Wt(t),Xo(),e!==null&&ie(Ka);break;case 24:Kt(Ue)}}function Ul(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&e)===e){n=void 0;var r=a.create,d=a.inst;n=r(),d.destroy=n}a=a.next}while(a!==i)}}catch(x){be(t,t.return,x)}}function ya(e,t,a){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){var d=n.inst,x=d.destroy;if(x!==void 0){d.destroy=void 0,i=t;var S=a,k=x;try{k()}catch(N){be(i,S,N)}}}n=n.next}while(n!==r)}}catch(N){be(t,t.return,N)}}function _f(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Sd(t,a)}catch(n){be(e,e.return,n)}}}function Bf(e,t,a){a.props=Wa(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){be(e,t,n)}}function Nl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(i){be(e,t,i)}}function Rt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){be(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){be(e,t,i)}else a.current=null}function Lf(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){be(e,e.return,i)}}function bu(e,t,a){try{var n=e.stateNode;jm(n,e.type,a,t),n[Ke]=t}catch(i){be(e,e.return,i)}}function $f(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Aa(e.type)||e.tag===4}function yu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$f(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Aa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vu(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=hr));else if(n!==4&&(n===27&&Aa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(vu(e,t,a),e=e.sibling;e!==null;)vu(e,t,a),e=e.sibling}function nr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Aa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(nr(e,t,a),e=e.sibling;e!==null;)nr(e,t,a),e=e.sibling}function Hf(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ge(t,n,a),t[Xe]=e,t[Ke]=a}catch(r){be(e,e.return,r)}}var It=!1,De=!1,wu=!1,qf=typeof WeakSet=="function"?WeakSet:Set,$e=null;function im(e,t){if(e=e.containerInfo,Qu=wr,e=Fc(e),yo(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var i=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var d=0,x=-1,S=-1,k=0,N=0,L=e,M=null;t:for(;;){for(var D;L!==a||i!==0&&L.nodeType!==3||(x=d+i),L!==r||n!==0&&L.nodeType!==3||(S=d+n),L.nodeType===3&&(d+=L.nodeValue.length),(D=L.firstChild)!==null;)M=L,L=D;for(;;){if(L===e)break t;if(M===a&&++k===i&&(x=d),M===r&&++N===n&&(S=d),(D=L.nextSibling)!==null)break;L=M,M=L.parentNode}L=D}a=x===-1||S===-1?null:{start:x,end:S}}else a=null}a=a||{start:0,end:0}}else a=null;for(Zu={focusedElem:e,selectionRange:a},wr=!1,$e=t;$e!==null;)if(t=$e,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,$e=e;else for(;$e!==null;){switch(t=$e,r=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,i=r.memoizedProps,r=r.memoizedState,n=a.stateNode;try{var J=Wa(a.type,i,a.elementType===a.type);e=n.getSnapshotBeforeUpdate(J,r),n.__reactInternalSnapshotBeforeUpdate=e}catch(Z){be(a,a.return,Z)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Ju(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Ju(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=t.sibling,e!==null){e.return=t.return,$e=e;break}$e=t.return}}function Yf(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:va(e,a),n&4&&Ul(5,a);break;case 1:if(va(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(d){be(a,a.return,d)}else{var i=Wa(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(d){be(a,a.return,d)}}n&64&&_f(a),n&512&&Nl(a,a.return);break;case 3:if(va(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Sd(e,t)}catch(d){be(a,a.return,d)}}break;case 27:t===null&&n&4&&Hf(a);case 26:case 5:va(e,a),t===null&&n&4&&Lf(a),n&512&&Nl(a,a.return);break;case 12:va(e,a);break;case 13:va(e,a),n&4&&Qf(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=hm.bind(null,a),Om(e,a))));break;case 22:if(n=a.memoizedState!==null||It,!n){t=t!==null&&t.memoizedState!==null||De,i=It;var r=De;It=n,(De=t)&&!r?wa(e,a,(a.subtreeFlags&8772)!==0):va(e,a),It=i,De=r}break;case 30:break;default:va(e,a)}}function Gf(e){var t=e.alternate;t!==null&&(e.alternate=null,Gf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ir(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,Fe=!1;function ea(e,t,a){for(a=a.child;a!==null;)Xf(e,t,a),a=a.sibling}function Xf(e,t,a){if(et&&typeof et.onCommitFiberUnmount=="function")try{et.onCommitFiberUnmount(al,a)}catch{}switch(a.tag){case 26:De||Rt(a,t),ea(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:De||Rt(a,t);var n=ze,i=Fe;Aa(a.type)&&(ze=a.stateNode,Fe=!1),ea(e,t,a),Xl(a.stateNode),ze=n,Fe=i;break;case 5:De||Rt(a,t);case 6:if(n=ze,i=Fe,ze=null,ea(e,t,a),ze=n,Fe=i,ze!==null)if(Fe)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(a.stateNode)}catch(r){be(a,t,r)}else try{ze.removeChild(a.stateNode)}catch(r){be(a,t,r)}break;case 18:ze!==null&&(Fe?(e=ze,Op(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Pl(e)):Op(ze,a.stateNode));break;case 4:n=ze,i=Fe,ze=a.stateNode.containerInfo,Fe=!0,ea(e,t,a),ze=n,Fe=i;break;case 0:case 11:case 14:case 15:De||ya(2,a,t),De||ya(4,a,t),ea(e,t,a);break;case 1:De||(Rt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Bf(a,t,n)),ea(e,t,a);break;case 21:ea(e,t,a);break;case 22:De=(n=De)||a.memoizedState!==null,ea(e,t,a),De=n;break;default:ea(e,t,a)}}function Qf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Pl(e)}catch(a){be(t,t.return,a)}}function rm(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new qf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new qf),t;default:throw Error(s(435,e.tag))}}function Su(e,t){var a=rm(e);t.forEach(function(n){var i=xm.bind(null,e,n);a.has(n)||(a.add(n),n.then(i,i))})}function lt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n],r=e,d=t,x=d;e:for(;x!==null;){switch(x.tag){case 27:if(Aa(x.type)){ze=x.stateNode,Fe=!1;break e}break;case 5:ze=x.stateNode,Fe=!1;break e;case 3:case 4:ze=x.stateNode.containerInfo,Fe=!0;break e}x=x.return}if(ze===null)throw Error(s(160));Xf(r,d,i),ze=null,Fe=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Zf(t,e),t=t.sibling}var zt=null;function Zf(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:lt(t,e),it(e),n&4&&(ya(3,e,e.return),Ul(3,e),ya(5,e,e.return));break;case 1:lt(t,e),it(e),n&512&&(De||a===null||Rt(a,a.return)),n&64&&It&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var i=zt;if(lt(t,e),it(e),n&512&&(De||a===null||Rt(a,a.return)),n&4){var r=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":r=i.getElementsByTagName("title")[0],(!r||r[il]||r[Xe]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=i.createElement(n),i.head.insertBefore(r,i.querySelector("head > title"))),Ge(r,n,a),r[Xe]=e,Be(r),n=r;break e;case"link":var d=Hp("link","href",i).get(n+(a.href||""));if(d){for(var x=0;x<d.length;x++)if(r=d[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){d.splice(x,1);break t}}r=i.createElement(n),Ge(r,n,a),i.head.appendChild(r);break;case"meta":if(d=Hp("meta","content",i).get(n+(a.content||""))){for(x=0;x<d.length;x++)if(r=d[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){d.splice(x,1);break t}}r=i.createElement(n),Ge(r,n,a),i.head.appendChild(r);break;default:throw Error(s(468,n))}r[Xe]=e,Be(r),n=r}e.stateNode=n}else qp(i,e.type,e.stateNode);else e.stateNode=$p(i,n,e.memoizedProps);else r!==n?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,n===null?qp(i,e.type,e.stateNode):$p(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&bu(e,e.memoizedProps,a.memoizedProps)}break;case 27:lt(t,e),it(e),n&512&&(De||a===null||Rt(a,a.return)),a!==null&&n&4&&bu(e,e.memoizedProps,a.memoizedProps);break;case 5:if(lt(t,e),it(e),n&512&&(De||a===null||Rt(a,a.return)),e.flags&32){i=e.stateNode;try{hn(i,"")}catch(D){be(e,e.return,D)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,bu(e,i,a!==null?a.memoizedProps:i)),n&1024&&(wu=!0);break;case 6:if(lt(t,e),it(e),n&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(D){be(e,e.return,D)}}break;case 3:if(br=null,i=zt,zt=mr(t.containerInfo),lt(t,e),zt=i,it(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Pl(t.containerInfo)}catch(D){be(e,e.return,D)}wu&&(wu=!1,Vf(e));break;case 4:n=zt,zt=mr(e.stateNode.containerInfo),lt(t,e),it(e),zt=n;break;case 12:lt(t,e),it(e);break;case 13:lt(t,e),it(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ku=kt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Su(e,n)));break;case 22:i=e.memoizedState!==null;var S=a!==null&&a.memoizedState!==null,k=It,N=De;if(It=k||i,De=N||S,lt(t,e),De=N,It=k,it(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(a===null||S||It||De||Fa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){S=a=t;try{if(r=S.stateNode,i)d=r.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none";else{x=S.stateNode;var L=S.memoizedProps.style,M=L!=null&&L.hasOwnProperty("display")?L.display:null;x.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(D){be(S,S.return,D)}}}else if(t.tag===6){if(a===null){S=t;try{S.stateNode.nodeValue=i?"":S.memoizedProps}catch(D){be(S,S.return,D)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Su(e,a))));break;case 19:lt(t,e),it(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Su(e,n)));break;case 30:break;case 21:break;default:lt(t,e),it(e)}}function it(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if($f(n)){a=n;break}n=n.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var i=a.stateNode,r=yu(e);nr(e,r,i);break;case 5:var d=a.stateNode;a.flags&32&&(hn(d,""),a.flags&=-33);var x=yu(e);nr(e,x,d);break;case 3:case 4:var S=a.stateNode.containerInfo,k=yu(e);vu(e,k,S);break;default:throw Error(s(161))}}catch(N){be(e,e.return,N)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Vf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Vf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function va(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Yf(e,t.alternate,t),t=t.sibling}function Fa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ya(4,t,t.return),Fa(t);break;case 1:Rt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Bf(t,t.return,a),Fa(t);break;case 27:Xl(t.stateNode);case 26:case 5:Rt(t,t.return),Fa(t);break;case 22:t.memoizedState===null&&Fa(t);break;case 30:Fa(t);break;default:Fa(t)}e=e.sibling}}function wa(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,r=t,d=r.flags;switch(r.tag){case 0:case 11:case 15:wa(i,r,a),Ul(4,r);break;case 1:if(wa(i,r,a),n=r,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(k){be(n,n.return,k)}if(n=r,i=n.updateQueue,i!==null){var x=n.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)wd(S[i],x)}catch(k){be(n,n.return,k)}}a&&d&64&&_f(r),Nl(r,r.return);break;case 27:Hf(r);case 26:case 5:wa(i,r,a),a&&n===null&&d&4&&Lf(r),Nl(r,r.return);break;case 12:wa(i,r,a);break;case 13:wa(i,r,a),a&&d&4&&Qf(i,r);break;case 22:r.memoizedState===null&&wa(i,r,a),Nl(r,r.return);break;case 30:break;default:wa(i,r,a)}t=t.sibling}}function zu(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&vl(a))}function Eu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vl(e))}function Ot(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Kf(e,t,a,n),t=t.sibling}function Kf(e,t,a,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ot(e,t,a,n),i&2048&&Ul(9,t);break;case 1:Ot(e,t,a,n);break;case 3:Ot(e,t,a,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vl(e)));break;case 12:if(i&2048){Ot(e,t,a,n),e=t.stateNode;try{var r=t.memoizedProps,d=r.id,x=r.onPostCommit;typeof x=="function"&&x(d,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(S){be(t,t.return,S)}}else Ot(e,t,a,n);break;case 13:Ot(e,t,a,n);break;case 23:break;case 22:r=t.stateNode,d=t.alternate,t.memoizedState!==null?r._visibility&2?Ot(e,t,a,n):_l(e,t):r._visibility&2?Ot(e,t,a,n):(r._visibility|=2,Cn(e,t,a,n,(t.subtreeFlags&10256)!==0)),i&2048&&zu(d,t);break;case 24:Ot(e,t,a,n),i&2048&&Eu(t.alternate,t);break;default:Ot(e,t,a,n)}}function Cn(e,t,a,n,i){for(i=i&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var r=e,d=t,x=a,S=n,k=d.flags;switch(d.tag){case 0:case 11:case 15:Cn(r,d,x,S,i),Ul(8,d);break;case 23:break;case 22:var N=d.stateNode;d.memoizedState!==null?N._visibility&2?Cn(r,d,x,S,i):_l(r,d):(N._visibility|=2,Cn(r,d,x,S,i)),i&&k&2048&&zu(d.alternate,d);break;case 24:Cn(r,d,x,S,i),i&&k&2048&&Eu(d.alternate,d);break;default:Cn(r,d,x,S,i)}t=t.sibling}}function _l(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,i=n.flags;switch(n.tag){case 22:_l(a,n),i&2048&&zu(n.alternate,n);break;case 24:_l(a,n),i&2048&&Eu(n.alternate,n);break;default:_l(a,n)}t=t.sibling}}var Bl=8192;function Un(e){if(e.subtreeFlags&Bl)for(e=e.child;e!==null;)Jf(e),e=e.sibling}function Jf(e){switch(e.tag){case 26:Un(e),e.flags&Bl&&e.memoizedState!==null&&Qm(zt,e.memoizedState,e.memoizedProps);break;case 5:Un(e);break;case 3:case 4:var t=zt;zt=mr(e.stateNode.containerInfo),Un(e),zt=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Bl,Bl=16777216,Un(e),Bl=t):Un(e));break;default:Un(e)}}function Wf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ll(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];$e=n,Pf(n,e)}Wf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ff(e),e=e.sibling}function Ff(e){switch(e.tag){case 0:case 11:case 15:Ll(e),e.flags&2048&&ya(9,e,e.return);break;case 3:Ll(e);break;case 12:Ll(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,lr(e)):Ll(e);break;default:Ll(e)}}function lr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];$e=n,Pf(n,e)}Wf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ya(8,t,t.return),lr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,lr(t));break;default:lr(t)}e=e.sibling}}function Pf(e,t){for(;$e!==null;){var a=$e;switch(a.tag){case 0:case 11:case 15:ya(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:vl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,$e=n;else e:for(a=e;$e!==null;){n=$e;var i=n.sibling,r=n.return;if(Gf(n),n===a){$e=null;break e}if(i!==null){i.return=r,$e=i;break e}$e=r}}}var om={getCacheForType:function(e){var t=Qe(Ue),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},um=typeof WeakMap=="function"?WeakMap:Map,pe=0,ve=null,re=null,ue=0,he=0,rt=null,Sa=!1,Nn=!1,ju=!1,ta=0,ke=0,za=0,Pa=0,Tu=0,gt=0,_n=0,$l=null,Pe=null,Au=!1,ku=0,ir=1/0,rr=null,Ea=null,Ye=0,ja=null,Bn=null,Ln=0,Mu=0,Du=null,If=null,Hl=0,Ru=null;function ot(){if((pe&2)!==0&&ue!==0)return ue&-ue;if(R.T!==null){var e=jn;return e!==0?e:Lu()}return hc()}function ep(){gt===0&&(gt=(ue&536870912)===0||fe?cc():536870912);var e=mt.current;return e!==null&&(e.flags|=32),gt}function ut(e,t,a){(e===ve&&(he===2||he===9)||e.cancelPendingCommit!==null)&&($n(e,0),Ta(e,ue,gt,!1)),ll(e,a),((pe&2)===0||e!==ve)&&(e===ve&&((pe&2)===0&&(Pa|=a),ke===4&&Ta(e,ue,gt,!1)),Ct(e))}function tp(e,t,a){if((pe&6)!==0)throw Error(s(327));var n=!a&&(t&124)===0&&(t&e.expiredLanes)===0||nl(e,t),i=n?dm(e,t):Uu(e,t,!0),r=n;do{if(i===0){Nn&&!n&&Ta(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!sm(a)){i=Uu(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var d=0;else d=e.pendingLanes&-536870913,d=d!==0?d:d&536870912?536870912:0;if(d!==0){t=d;e:{var x=e;i=$l;var S=x.current.memoizedState.isDehydrated;if(S&&($n(x,d).flags|=256),d=Uu(x,d,!1),d!==2){if(ju&&!S){x.errorRecoveryDisabledLanes|=r,Pa|=r,i=4;break e}r=Pe,Pe=i,r!==null&&(Pe===null?Pe=r:Pe.push.apply(Pe,r))}i=d}if(r=!1,i!==2)continue}}if(i===1){$n(e,0),Ta(e,t,0,!0);break}e:{switch(n=e,r=i,r){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:Ta(n,t,gt,!Sa);break e;case 2:Pe=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=ku+300-kt(),10<i)){if(Ta(n,t,gt,!Sa),gi(n,0,!0)!==0)break e;n.timeoutHandle=Dp(ap.bind(null,n,a,Pe,rr,Au,t,gt,Pa,_n,Sa,r,2,-0,0),i);break e}ap(n,a,Pe,rr,Au,t,gt,Pa,_n,Sa,r,0,-0,0)}}break}while(!0);Ct(e)}function ap(e,t,a,n,i,r,d,x,S,k,N,L,M,D){if(e.timeoutHandle=-1,L=t.subtreeFlags,(L&8192||(L&16785408)===16785408)&&(Vl={stylesheets:null,count:0,unsuspend:Xm},Jf(t),L=Zm(),L!==null)){e.cancelPendingCommit=L(sp.bind(null,e,t,r,a,n,i,d,x,S,N,1,M,D)),Ta(e,r,d,!k);return}sp(e,t,r,a,n,i,d,x,S)}function sm(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],r=i.getSnapshot;i=i.value;try{if(!at(r(),i))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ta(e,t,a,n){t&=~Tu,t&=~Pa,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var r=31-tt(i),d=1<<r;n[r]=-1,i&=~d}a!==0&&fc(e,a,t)}function or(){return(pe&6)===0?(ql(0),!1):!0}function Ou(){if(re!==null){if(he===0)var e=re.return;else e=re,Vt=Za=null,Jo(e),Rn=null,Rl=0,e=re;for(;e!==null;)Nf(e.alternate,e),e=e.return;re=null}}function $n(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Am(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ou(),ve=e,re=a=Xt(e.current,null),ue=t,he=0,rt=null,Sa=!1,Nn=nl(e,t),ju=!1,_n=gt=Tu=Pa=za=ke=0,Pe=$l=null,Au=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-tt(n),r=1<<i;t|=e[i],n&=~r}return ta=t,Mi(),a}function np(e,t){I=null,R.H=Ki,t===Sl||t===Li?(t=yd(),he=3):t===md?(t=yd(),he=4):he=t===wf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,rt=t,re===null&&(ke=1,Ii(e,ft(t,e.current)))}function lp(){var e=R.H;return R.H=Ki,e===null?Ki:e}function ip(){var e=R.A;return R.A=om,e}function Cu(){ke=4,Sa||(ue&4194048)!==ue&&mt.current!==null||(Nn=!0),(za&134217727)===0&&(Pa&134217727)===0||ve===null||Ta(ve,ue,gt,!1)}function Uu(e,t,a){var n=pe;pe|=2;var i=lp(),r=ip();(ve!==e||ue!==t)&&(rr=null,$n(e,t)),t=!1;var d=ke;e:do try{if(he!==0&&re!==null){var x=re,S=rt;switch(he){case 8:Ou(),d=6;break e;case 3:case 2:case 9:case 6:mt.current===null&&(t=!0);var k=he;if(he=0,rt=null,Hn(e,x,S,k),a&&Nn){d=0;break e}break;default:k=he,he=0,rt=null,Hn(e,x,S,k)}}cm(),d=ke;break}catch(N){np(e,N)}while(!0);return t&&e.shellSuspendCounter++,Vt=Za=null,pe=n,R.H=i,R.A=r,re===null&&(ve=null,ue=0,Mi()),d}function cm(){for(;re!==null;)rp(re)}function dm(e,t){var a=pe;pe|=2;var n=lp(),i=ip();ve!==e||ue!==t?(rr=null,ir=kt()+500,$n(e,t)):Nn=nl(e,t);e:do try{if(he!==0&&re!==null){t=re;var r=rt;t:switch(he){case 1:he=0,rt=null,Hn(e,t,r,1);break;case 2:case 9:if(gd(r)){he=0,rt=null,op(t);break}t=function(){he!==2&&he!==9||ve!==e||(he=7),Ct(e)},r.then(t,t);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:gd(r)?(he=0,rt=null,op(t)):(he=0,rt=null,Hn(e,t,r,7));break;case 5:var d=null;switch(re.tag){case 26:d=re.memoizedState;case 5:case 27:var x=re;if(!d||Yp(d)){he=0,rt=null;var S=x.sibling;if(S!==null)re=S;else{var k=x.return;k!==null?(re=k,ur(k)):re=null}break t}}he=0,rt=null,Hn(e,t,r,5);break;case 6:he=0,rt=null,Hn(e,t,r,6);break;case 8:Ou(),ke=6;break e;default:throw Error(s(462))}}fm();break}catch(N){np(e,N)}while(!0);return Vt=Za=null,R.H=n,R.A=i,pe=a,re!==null?0:(ve=null,ue=0,Mi(),ke)}function fm(){for(;re!==null&&!U0();)rp(re)}function rp(e){var t=Cf(e.alternate,e,ta);e.memoizedProps=e.pendingProps,t===null?ur(e):re=t}function op(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Af(a,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=Af(a,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:Jo(t);default:Nf(a,t),t=re=od(t,ta),t=Cf(a,t,ta)}e.memoizedProps=e.pendingProps,t===null?ur(e):re=t}function Hn(e,t,a,n){Vt=Za=null,Jo(t),Rn=null,Rl=0;var i=t.return;try{if(tm(e,i,t,a,ue)){ke=1,Ii(e,ft(a,e.current)),re=null;return}}catch(r){if(i!==null)throw re=i,r;ke=1,Ii(e,ft(a,e.current)),re=null;return}t.flags&32768?(fe||n===1?e=!0:Nn||(ue&536870912)!==0?e=!1:(Sa=e=!0,(n===2||n===9||n===3||n===6)&&(n=mt.current,n!==null&&n.tag===13&&(n.flags|=16384))),up(t,e)):ur(t)}function ur(e){var t=e;do{if((t.flags&32768)!==0){up(t,Sa);return}e=t.return;var a=nm(t.alternate,t,ta);if(a!==null){re=a;return}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);ke===0&&(ke=5)}function up(e,t){do{var a=lm(e.alternate,e);if(a!==null){a.flags&=32767,re=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){re=e;return}re=e=a}while(e!==null);ke=6,re=null}function sp(e,t,a,n,i,r,d,x,S){e.cancelPendingCommit=null;do sr();while(Ye!==0);if((pe&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));if(r=t.lanes|t.childLanes,r|=Eo,X0(e,a,r,d,x,S),e===ve&&(re=ve=null,ue=0),Bn=t,ja=e,Ln=a,Mu=r,Du=i,If=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,mm(hi,function(){return hp(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=R.T,R.T=null,i=q.p,q.p=2,d=pe,pe|=4;try{im(e,t,a)}finally{pe=d,q.p=i,R.T=n}}Ye=1,cp(),dp(),fp()}}function cp(){if(Ye===1){Ye=0;var e=ja,t=Bn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=R.T,R.T=null;var n=q.p;q.p=2;var i=pe;pe|=4;try{Zf(t,e);var r=Zu,d=Fc(e.containerInfo),x=r.focusedElem,S=r.selectionRange;if(d!==x&&x&&x.ownerDocument&&Wc(x.ownerDocument.documentElement,x)){if(S!==null&&yo(x)){var k=S.start,N=S.end;if(N===void 0&&(N=k),"selectionStart"in x)x.selectionStart=k,x.selectionEnd=Math.min(N,x.value.length);else{var L=x.ownerDocument||document,M=L&&L.defaultView||window;if(M.getSelection){var D=M.getSelection(),J=x.textContent.length,Z=Math.min(S.start,J),ge=S.end===void 0?Z:Math.min(S.end,J);!D.extend&&Z>ge&&(d=ge,ge=Z,Z=d);var j=Jc(x,Z),z=Jc(x,ge);if(j&&z&&(D.rangeCount!==1||D.anchorNode!==j.node||D.anchorOffset!==j.offset||D.focusNode!==z.node||D.focusOffset!==z.offset)){var T=L.createRange();T.setStart(j.node,j.offset),D.removeAllRanges(),Z>ge?(D.addRange(T),D.extend(z.node,z.offset)):(T.setEnd(z.node,z.offset),D.addRange(T))}}}}for(L=[],D=x;D=D.parentNode;)D.nodeType===1&&L.push({element:D,left:D.scrollLeft,top:D.scrollTop});for(typeof x.focus=="function"&&x.focus(),x=0;x<L.length;x++){var B=L[x];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}wr=!!Qu,Zu=Qu=null}finally{pe=i,q.p=n,R.T=a}}e.current=t,Ye=2}}function dp(){if(Ye===2){Ye=0;var e=ja,t=Bn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=R.T,R.T=null;var n=q.p;q.p=2;var i=pe;pe|=4;try{Yf(e,t.alternate,t)}finally{pe=i,q.p=n,R.T=a}}Ye=3}}function fp(){if(Ye===4||Ye===3){Ye=0,N0();var e=ja,t=Bn,a=Ln,n=If;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Ye=5:(Ye=0,Bn=ja=null,pp(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(Ea=null),Fr(a),t=t.stateNode,et&&typeof et.onCommitFiberRoot=="function")try{et.onCommitFiberRoot(al,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=R.T,i=q.p,q.p=2,R.T=null;try{for(var r=e.onRecoverableError,d=0;d<n.length;d++){var x=n[d];r(x.value,{componentStack:x.stack})}}finally{R.T=t,q.p=i}}(Ln&3)!==0&&sr(),Ct(e),i=e.pendingLanes,(a&4194090)!==0&&(i&42)!==0?e===Ru?Hl++:(Hl=0,Ru=e):Hl=0,ql(0)}}function pp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vl(t)))}function sr(e){return cp(),dp(),fp(),hp()}function hp(){if(Ye!==5)return!1;var e=ja,t=Mu;Mu=0;var a=Fr(Ln),n=R.T,i=q.p;try{q.p=32>a?32:a,R.T=null,a=Du,Du=null;var r=ja,d=Ln;if(Ye=0,Bn=ja=null,Ln=0,(pe&6)!==0)throw Error(s(331));var x=pe;if(pe|=4,Ff(r.current),Kf(r,r.current,d,a),pe=x,ql(0,!1),et&&typeof et.onPostCommitFiberRoot=="function")try{et.onPostCommitFiberRoot(al,r)}catch{}return!0}finally{q.p=i,R.T=n,pp(e,t)}}function xp(e,t,a){t=ft(a,t),t=su(e.stateNode,t,2),e=xa(e,t,2),e!==null&&(ll(e,2),Ct(e))}function be(e,t,a){if(e.tag===3)xp(e,e,a);else for(;t!==null;){if(t.tag===3){xp(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ea===null||!Ea.has(n))){e=ft(a,e),a=yf(2),n=xa(t,a,2),n!==null&&(vf(a,n,t,e),ll(n,2),Ct(n));break}}t=t.return}}function Nu(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new um;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(a)||(ju=!0,i.add(a),e=pm.bind(null,e,t,a),t.then(e,e))}function pm(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ve===e&&(ue&a)===a&&(ke===4||ke===3&&(ue&62914560)===ue&&300>kt()-ku?(pe&2)===0&&$n(e,0):Tu|=a,_n===ue&&(_n=0)),Ct(e)}function mp(e,t){t===0&&(t=dc()),e=wn(e,t),e!==null&&(ll(e,t),Ct(e))}function hm(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),mp(e,a)}function xm(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(s(314))}n!==null&&n.delete(t),mp(e,a)}function mm(e,t){return Vr(e,t)}var cr=null,qn=null,_u=!1,dr=!1,Bu=!1,Ia=0;function Ct(e){e!==qn&&e.next===null&&(qn===null?cr=qn=e:qn=qn.next=e),dr=!0,_u||(_u=!0,bm())}function ql(e,t){if(!Bu&&dr){Bu=!0;do for(var a=!1,n=cr;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var r=0;else{var d=n.suspendedLanes,x=n.pingedLanes;r=(1<<31-tt(42|e)+1)-1,r&=i&~(d&~x),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,vp(n,r))}else r=ue,r=gi(n,n===ve?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||nl(n,r)||(a=!0,vp(n,r));n=n.next}while(a);Bu=!1}}function gm(){gp()}function gp(){dr=_u=!1;var e=0;Ia!==0&&(Tm()&&(e=Ia),Ia=0);for(var t=kt(),a=null,n=cr;n!==null;){var i=n.next,r=bp(n,t);r===0?(n.next=null,a===null?cr=i:a.next=i,i===null&&(qn=a)):(a=n,(e!==0||(r&3)!==0)&&(dr=!0)),n=i}ql(e)}function bp(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var d=31-tt(r),x=1<<d,S=i[d];S===-1?((x&a)===0||(x&n)!==0)&&(i[d]=G0(x,t)):S<=t&&(e.expiredLanes|=x),r&=~x}if(t=ve,a=ue,a=gi(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(he===2||he===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Kr(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||nl(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&Kr(n),Fr(a)){case 2:case 8:a=uc;break;case 32:a=hi;break;case 268435456:a=sc;break;default:a=hi}return n=yp.bind(null,e),a=Vr(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&Kr(n),e.callbackPriority=2,e.callbackNode=null,2}function yp(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(sr()&&e.callbackNode!==a)return null;var n=ue;return n=gi(e,e===ve?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(tp(e,n,t),bp(e,kt()),e.callbackNode!=null&&e.callbackNode===a?yp.bind(null,e):null)}function vp(e,t){if(sr())return null;tp(e,t,!0)}function bm(){km(function(){(pe&6)!==0?Vr(oc,gm):gp()})}function Lu(){return Ia===0&&(Ia=cc()),Ia}function wp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Si(""+e)}function Sp(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function ym(e,t,a,n,i){if(t==="submit"&&a&&a.stateNode===i){var r=wp((i[Ke]||null).action),d=n.submitter;d&&(t=(t=d[Ke]||null)?wp(t.formAction):d.getAttribute("formAction"),t!==null&&(r=t,d=null));var x=new Ti("action","action",null,n,i);e.push({event:x,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ia!==0){var S=d?Sp(i,d):new FormData(i);lu(a,{pending:!0,data:S,method:i.method,action:r},null,S)}}else typeof r=="function"&&(x.preventDefault(),S=d?Sp(i,d):new FormData(i),lu(a,{pending:!0,data:S,method:i.method,action:r},r,S))},currentTarget:i}]})}}for(var $u=0;$u<zo.length;$u++){var Hu=zo[$u],vm=Hu.toLowerCase(),wm=Hu[0].toUpperCase()+Hu.slice(1);St(vm,"on"+wm)}St(ed,"onAnimationEnd"),St(td,"onAnimationIteration"),St(ad,"onAnimationStart"),St("dblclick","onDoubleClick"),St("focusin","onFocus"),St("focusout","onBlur"),St(Lx,"onTransitionRun"),St($x,"onTransitionStart"),St(Hx,"onTransitionCancel"),St(nd,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),Ba("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ba("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ba("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ba("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ba("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yl));function zp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],i=n.event;n=n.listeners;e:{var r=void 0;if(t)for(var d=n.length-1;0<=d;d--){var x=n[d],S=x.instance,k=x.currentTarget;if(x=x.listener,S!==r&&i.isPropagationStopped())break e;r=x,i.currentTarget=k;try{r(i)}catch(N){Pi(N)}i.currentTarget=null,r=S}else for(d=0;d<n.length;d++){if(x=n[d],S=x.instance,k=x.currentTarget,x=x.listener,S!==r&&i.isPropagationStopped())break e;r=x,i.currentTarget=k;try{r(i)}catch(N){Pi(N)}i.currentTarget=null,r=S}}}}function oe(e,t){var a=t[Pr];a===void 0&&(a=t[Pr]=new Set);var n=e+"__bubble";a.has(n)||(Ep(t,e,2,!1),a.add(n))}function qu(e,t,a){var n=0;t&&(n|=4),Ep(a,e,n,t)}var fr="_reactListening"+Math.random().toString(36).slice(2);function Yu(e){if(!e[fr]){e[fr]=!0,mc.forEach(function(a){a!=="selectionchange"&&(Sm.has(a)||qu(a,!1,e),qu(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fr]||(t[fr]=!0,qu("selectionchange",!1,t))}}function Ep(e,t,a,n){switch(Kp(t)){case 2:var i=Jm;break;case 8:i=Wm;break;default:i=as}a=i.bind(null,t,a,e),i=void 0,!so||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,a,{capture:!0,passive:i}):e.addEventListener(t,a,!0):i!==void 0?e.addEventListener(t,a,{passive:i}):e.addEventListener(t,a,!1)}function Gu(e,t,a,n,i){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var d=n.tag;if(d===3||d===4){var x=n.stateNode.containerInfo;if(x===i)break;if(d===4)for(d=n.return;d!==null;){var S=d.tag;if((S===3||S===4)&&d.stateNode.containerInfo===i)return;d=d.return}for(;x!==null;){if(d=un(x),d===null)return;if(S=d.tag,S===5||S===6||S===26||S===27){n=r=d;continue e}x=x.parentNode}}n=n.return}Dc(function(){var k=r,N=oo(a),L=[];e:{var M=ld.get(e);if(M!==void 0){var D=Ti,J=e;switch(e){case"keypress":if(Ei(a)===0)break e;case"keydown":case"keyup":D=mx;break;case"focusin":J="focus",D=ho;break;case"focusout":J="blur",D=ho;break;case"beforeblur":case"afterblur":D=ho;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Cc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=lx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=yx;break;case ed:case td:case ad:D=ox;break;case nd:D=wx;break;case"scroll":case"scrollend":D=ax;break;case"wheel":D=zx;break;case"copy":case"cut":case"paste":D=sx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Nc;break;case"toggle":case"beforetoggle":D=jx}var Z=(t&4)!==0,ge=!Z&&(e==="scroll"||e==="scrollend"),j=Z?M!==null?M+"Capture":null:M;Z=[];for(var z=k,T;z!==null;){var B=z;if(T=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||T===null||j===null||(B=ol(z,j),B!=null&&Z.push(Gl(z,B,T))),ge)break;z=z.return}0<Z.length&&(M=new D(M,J,null,a,N),L.push({event:M,listeners:Z}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",M&&a!==ro&&(J=a.relatedTarget||a.fromElement)&&(un(J)||J[on]))break e;if((D||M)&&(M=N.window===N?N:(M=N.ownerDocument)?M.defaultView||M.parentWindow:window,D?(J=a.relatedTarget||a.toElement,D=k,J=J?un(J):null,J!==null&&(ge=h(J),Z=J.tag,J!==ge||Z!==5&&Z!==27&&Z!==6)&&(J=null)):(D=null,J=k),D!==J)){if(Z=Cc,B="onMouseLeave",j="onMouseEnter",z="mouse",(e==="pointerout"||e==="pointerover")&&(Z=Nc,B="onPointerLeave",j="onPointerEnter",z="pointer"),ge=D==null?M:rl(D),T=J==null?M:rl(J),M=new Z(B,z+"leave",D,a,N),M.target=ge,M.relatedTarget=T,B=null,un(N)===k&&(Z=new Z(j,z+"enter",J,a,N),Z.target=T,Z.relatedTarget=ge,B=Z),ge=B,D&&J)t:{for(Z=D,j=J,z=0,T=Z;T;T=Yn(T))z++;for(T=0,B=j;B;B=Yn(B))T++;for(;0<z-T;)Z=Yn(Z),z--;for(;0<T-z;)j=Yn(j),T--;for(;z--;){if(Z===j||j!==null&&Z===j.alternate)break t;Z=Yn(Z),j=Yn(j)}Z=null}else Z=null;D!==null&&jp(L,M,D,Z,!1),J!==null&&ge!==null&&jp(L,ge,J,Z,!0)}}e:{if(M=k?rl(k):window,D=M.nodeName&&M.nodeName.toLowerCase(),D==="select"||D==="input"&&M.type==="file")var Y=Gc;else if(qc(M))if(Xc)Y=Nx;else{Y=Cx;var ae=Ox}else D=M.nodeName,!D||D.toLowerCase()!=="input"||M.type!=="checkbox"&&M.type!=="radio"?k&&io(k.elementType)&&(Y=Gc):Y=Ux;if(Y&&(Y=Y(e,k))){Yc(L,Y,a,N);break e}ae&&ae(e,M,k),e==="focusout"&&k&&M.type==="number"&&k.memoizedProps.value!=null&&lo(M,"number",M.value)}switch(ae=k?rl(k):window,e){case"focusin":(qc(ae)||ae.contentEditable==="true")&&(bn=ae,vo=k,xl=null);break;case"focusout":xl=vo=bn=null;break;case"mousedown":wo=!0;break;case"contextmenu":case"mouseup":case"dragend":wo=!1,Pc(L,a,N);break;case"selectionchange":if(Bx)break;case"keydown":case"keyup":Pc(L,a,N)}var Q;if(mo)e:{switch(e){case"compositionstart":var K="onCompositionStart";break e;case"compositionend":K="onCompositionEnd";break e;case"compositionupdate":K="onCompositionUpdate";break e}K=void 0}else gn?$c(e,a)&&(K="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(K="onCompositionStart");K&&(_c&&a.locale!=="ko"&&(gn||K!=="onCompositionStart"?K==="onCompositionEnd"&&gn&&(Q=Rc()):(da=N,co="value"in da?da.value:da.textContent,gn=!0)),ae=pr(k,K),0<ae.length&&(K=new Uc(K,e,null,a,N),L.push({event:K,listeners:ae}),Q?K.data=Q:(Q=Hc(a),Q!==null&&(K.data=Q)))),(Q=Ax?kx(e,a):Mx(e,a))&&(K=pr(k,"onBeforeInput"),0<K.length&&(ae=new Uc("onBeforeInput","beforeinput",null,a,N),L.push({event:ae,listeners:K}),ae.data=Q)),ym(L,e,k,a,N)}zp(L,t)})}function Gl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function pr(e,t){for(var a=t+"Capture",n=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=ol(e,a),i!=null&&n.unshift(Gl(e,i,r)),i=ol(e,t),i!=null&&n.push(Gl(e,i,r))),e.tag===3)return n;e=e.return}return[]}function Yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jp(e,t,a,n,i){for(var r=t._reactName,d=[];a!==null&&a!==n;){var x=a,S=x.alternate,k=x.stateNode;if(x=x.tag,S!==null&&S===n)break;x!==5&&x!==26&&x!==27||k===null||(S=k,i?(k=ol(a,r),k!=null&&d.unshift(Gl(a,k,S))):i||(k=ol(a,r),k!=null&&d.push(Gl(a,k,S)))),a=a.return}d.length!==0&&e.push({event:t,listeners:d})}var zm=/\r\n?/g,Em=/\u0000|\uFFFD/g;function Tp(e){return(typeof e=="string"?e:""+e).replace(zm,`
`).replace(Em,"")}function Ap(e,t){return t=Tp(t),Tp(e)===t}function hr(){}function me(e,t,a,n,i,r){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||hn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&hn(e,""+n);break;case"className":yi(e,"class",n);break;case"tabIndex":yi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(e,a,n);break;case"style":kc(e,n,r);break;case"data":if(t!=="object"){yi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Si(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&me(e,t,"name",i.name,i,null),me(e,t,"formEncType",i.formEncType,i,null),me(e,t,"formMethod",i.formMethod,i,null),me(e,t,"formTarget",i.formTarget,i,null)):(me(e,t,"encType",i.encType,i,null),me(e,t,"method",i.method,i,null),me(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Si(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=hr);break;case"onScroll":n!=null&&oe("scroll",e);break;case"onScrollEnd":n!=null&&oe("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Si(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":oe("beforetoggle",e),oe("toggle",e),bi(e,"popover",n);break;case"xlinkActuate":Yt(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Yt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Yt(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Yt(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Yt(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Yt(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":bi(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=ex.get(a)||a,bi(e,a,n))}}function Xu(e,t,a,n,i,r){switch(a){case"style":kc(e,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof n=="string"?hn(e,n):(typeof n=="number"||typeof n=="bigint")&&hn(e,""+n);break;case"onScroll":n!=null&&oe("scroll",e);break;case"onScrollEnd":n!=null&&oe("scrollend",e);break;case"onClick":n!=null&&(e.onclick=hr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!gc.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),t=a.slice(2,i?a.length-7:void 0),r=e[Ke]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,i),typeof n=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,i);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):bi(e,a,n)}}}function Ge(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":oe("error",e),oe("load",e);var n=!1,i=!1,r;for(r in a)if(a.hasOwnProperty(r)){var d=a[r];if(d!=null)switch(r){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:me(e,t,r,d,a,null)}}i&&me(e,t,"srcSet",a.srcSet,a,null),n&&me(e,t,"src",a.src,a,null);return;case"input":oe("invalid",e);var x=r=d=i=null,S=null,k=null;for(n in a)if(a.hasOwnProperty(n)){var N=a[n];if(N!=null)switch(n){case"name":i=N;break;case"type":d=N;break;case"checked":S=N;break;case"defaultChecked":k=N;break;case"value":r=N;break;case"defaultValue":x=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(s(137,t));break;default:me(e,t,n,N,a,null)}}Ec(e,r,x,S,k,d,i,!1),vi(e);return;case"select":oe("invalid",e),n=d=r=null;for(i in a)if(a.hasOwnProperty(i)&&(x=a[i],x!=null))switch(i){case"value":r=x;break;case"defaultValue":d=x;break;case"multiple":n=x;default:me(e,t,i,x,a,null)}t=r,a=d,e.multiple=!!n,t!=null?pn(e,!!n,t,!1):a!=null&&pn(e,!!n,a,!0);return;case"textarea":oe("invalid",e),r=i=n=null;for(d in a)if(a.hasOwnProperty(d)&&(x=a[d],x!=null))switch(d){case"value":n=x;break;case"defaultValue":i=x;break;case"children":r=x;break;case"dangerouslySetInnerHTML":if(x!=null)throw Error(s(91));break;default:me(e,t,d,x,a,null)}Tc(e,n,i,r),vi(e);return;case"option":for(S in a)if(a.hasOwnProperty(S)&&(n=a[S],n!=null))switch(S){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:me(e,t,S,n,a,null)}return;case"dialog":oe("beforetoggle",e),oe("toggle",e),oe("cancel",e),oe("close",e);break;case"iframe":case"object":oe("load",e);break;case"video":case"audio":for(n=0;n<Yl.length;n++)oe(Yl[n],e);break;case"image":oe("error",e),oe("load",e);break;case"details":oe("toggle",e);break;case"embed":case"source":case"link":oe("error",e),oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(k in a)if(a.hasOwnProperty(k)&&(n=a[k],n!=null))switch(k){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:me(e,t,k,n,a,null)}return;default:if(io(t)){for(N in a)a.hasOwnProperty(N)&&(n=a[N],n!==void 0&&Xu(e,t,N,n,a,void 0));return}}for(x in a)a.hasOwnProperty(x)&&(n=a[x],n!=null&&me(e,t,x,n,a,null))}function jm(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,d=null,x=null,S=null,k=null,N=null;for(D in a){var L=a[D];if(a.hasOwnProperty(D)&&L!=null)switch(D){case"checked":break;case"value":break;case"defaultValue":S=L;default:n.hasOwnProperty(D)||me(e,t,D,null,n,L)}}for(var M in n){var D=n[M];if(L=a[M],n.hasOwnProperty(M)&&(D!=null||L!=null))switch(M){case"type":r=D;break;case"name":i=D;break;case"checked":k=D;break;case"defaultChecked":N=D;break;case"value":d=D;break;case"defaultValue":x=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(137,t));break;default:D!==L&&me(e,t,M,D,n,L)}}no(e,d,x,S,k,N,r,i);return;case"select":D=d=x=M=null;for(r in a)if(S=a[r],a.hasOwnProperty(r)&&S!=null)switch(r){case"value":break;case"multiple":D=S;default:n.hasOwnProperty(r)||me(e,t,r,null,n,S)}for(i in n)if(r=n[i],S=a[i],n.hasOwnProperty(i)&&(r!=null||S!=null))switch(i){case"value":M=r;break;case"defaultValue":x=r;break;case"multiple":d=r;default:r!==S&&me(e,t,i,r,n,S)}t=x,a=d,n=D,M!=null?pn(e,!!a,M,!1):!!n!=!!a&&(t!=null?pn(e,!!a,t,!0):pn(e,!!a,a?[]:"",!1));return;case"textarea":D=M=null;for(x in a)if(i=a[x],a.hasOwnProperty(x)&&i!=null&&!n.hasOwnProperty(x))switch(x){case"value":break;case"children":break;default:me(e,t,x,null,n,i)}for(d in n)if(i=n[d],r=a[d],n.hasOwnProperty(d)&&(i!=null||r!=null))switch(d){case"value":M=i;break;case"defaultValue":D=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(s(91));break;default:i!==r&&me(e,t,d,i,n,r)}jc(e,M,D);return;case"option":for(var J in a)if(M=a[J],a.hasOwnProperty(J)&&M!=null&&!n.hasOwnProperty(J))switch(J){case"selected":e.selected=!1;break;default:me(e,t,J,null,n,M)}for(S in n)if(M=n[S],D=a[S],n.hasOwnProperty(S)&&M!==D&&(M!=null||D!=null))switch(S){case"selected":e.selected=M&&typeof M!="function"&&typeof M!="symbol";break;default:me(e,t,S,M,n,D)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Z in a)M=a[Z],a.hasOwnProperty(Z)&&M!=null&&!n.hasOwnProperty(Z)&&me(e,t,Z,null,n,M);for(k in n)if(M=n[k],D=a[k],n.hasOwnProperty(k)&&M!==D&&(M!=null||D!=null))switch(k){case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(s(137,t));break;default:me(e,t,k,M,n,D)}return;default:if(io(t)){for(var ge in a)M=a[ge],a.hasOwnProperty(ge)&&M!==void 0&&!n.hasOwnProperty(ge)&&Xu(e,t,ge,void 0,n,M);for(N in n)M=n[N],D=a[N],!n.hasOwnProperty(N)||M===D||M===void 0&&D===void 0||Xu(e,t,N,M,n,D);return}}for(var j in a)M=a[j],a.hasOwnProperty(j)&&M!=null&&!n.hasOwnProperty(j)&&me(e,t,j,null,n,M);for(L in n)M=n[L],D=a[L],!n.hasOwnProperty(L)||M===D||M==null&&D==null||me(e,t,L,M,n,D)}var Qu=null,Zu=null;function xr(e){return e.nodeType===9?e:e.ownerDocument}function kp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Vu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ku=null;function Tm(){var e=window.event;return e&&e.type==="popstate"?e===Ku?!1:(Ku=e,!0):(Ku=null,!1)}var Dp=typeof setTimeout=="function"?setTimeout:void 0,Am=typeof clearTimeout=="function"?clearTimeout:void 0,Rp=typeof Promise=="function"?Promise:void 0,km=typeof queueMicrotask=="function"?queueMicrotask:typeof Rp<"u"?function(e){return Rp.resolve(null).then(e).catch(Mm)}:Dp;function Mm(e){setTimeout(function(){throw e})}function Aa(e){return e==="head"}function Op(e,t){var a=t,n=0,i=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(0<n&&8>n){a=n;var d=e.ownerDocument;if(a&1&&Xl(d.documentElement),a&2&&Xl(d.body),a&4)for(a=d.head,Xl(a),d=a.firstChild;d;){var x=d.nextSibling,S=d.nodeName;d[il]||S==="SCRIPT"||S==="STYLE"||S==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=x}}if(i===0){e.removeChild(r),Pl(t);return}i--}else a==="$"||a==="$?"||a==="$!"?i++:n=a.charCodeAt(0)-48;else n=0;a=r}while(a);Pl(t)}function Ju(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ju(a),Ir(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Dm(e,t,a,n){for(;e.nodeType===1;){var i=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[il])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Et(e.nextSibling),e===null)break}return null}function Rm(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Et(e.nextSibling),e===null))return null;return e}function Wu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Om(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Et(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Fu=null;function Cp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function Up(e,t,a){switch(t=xr(a),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Xl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ir(e)}var bt=new Map,Np=new Set;function mr(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var aa=q.d;q.d={f:Cm,r:Um,D:Nm,C:_m,L:Bm,m:Lm,X:Hm,S:$m,M:qm};function Cm(){var e=aa.f(),t=or();return e||t}function Um(e){var t=sn(e);t!==null&&t.tag===5&&t.type==="form"?ef(t):aa.r(e)}var Gn=typeof document>"u"?null:document;function _p(e,t,a){var n=Gn;if(n&&typeof t=="string"&&t){var i=dt(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Np.has(i)||(Np.add(i),e={rel:e,crossOrigin:a,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),Ge(t,"link",e),Be(t),n.head.appendChild(t)))}}function Nm(e){aa.D(e),_p("dns-prefetch",e,null)}function _m(e,t){aa.C(e,t),_p("preconnect",e,t)}function Bm(e,t,a){aa.L(e,t,a);var n=Gn;if(n&&e&&t){var i='link[rel="preload"][as="'+dt(t)+'"]';t==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+dt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+dt(a.imageSizes)+'"]')):i+='[href="'+dt(e)+'"]';var r=i;switch(t){case"style":r=Xn(e);break;case"script":r=Qn(e)}bt.has(r)||(e=y({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),bt.set(r,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(Ql(r))||t==="script"&&n.querySelector(Zl(r))||(t=n.createElement("link"),Ge(t,"link",e),Be(t),n.head.appendChild(t)))}}function Lm(e,t){aa.m(e,t);var a=Gn;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+dt(n)+'"][href="'+dt(e)+'"]',r=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Qn(e)}if(!bt.has(r)&&(e=y({rel:"modulepreload",href:e},t),bt.set(r,e),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Zl(r)))return}n=a.createElement("link"),Ge(n,"link",e),Be(n),a.head.appendChild(n)}}}function $m(e,t,a){aa.S(e,t,a);var n=Gn;if(n&&e){var i=cn(n).hoistableStyles,r=Xn(e);t=t||"default";var d=i.get(r);if(!d){var x={loading:0,preload:null};if(d=n.querySelector(Ql(r)))x.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":t},a),(a=bt.get(r))&&Pu(e,a);var S=d=n.createElement("link");Be(S),Ge(S,"link",e),S._p=new Promise(function(k,N){S.onload=k,S.onerror=N}),S.addEventListener("load",function(){x.loading|=1}),S.addEventListener("error",function(){x.loading|=2}),x.loading|=4,gr(d,t,n)}d={type:"stylesheet",instance:d,count:1,state:x},i.set(r,d)}}}function Hm(e,t){aa.X(e,t);var a=Gn;if(a&&e){var n=cn(a).hoistableScripts,i=Qn(e),r=n.get(i);r||(r=a.querySelector(Zl(i)),r||(e=y({src:e,async:!0},t),(t=bt.get(i))&&Iu(e,t),r=a.createElement("script"),Be(r),Ge(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function qm(e,t){aa.M(e,t);var a=Gn;if(a&&e){var n=cn(a).hoistableScripts,i=Qn(e),r=n.get(i);r||(r=a.querySelector(Zl(i)),r||(e=y({src:e,async:!0,type:"module"},t),(t=bt.get(i))&&Iu(e,t),r=a.createElement("script"),Be(r),Ge(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function Bp(e,t,a,n){var i=(i=ua.current)?mr(i):null;if(!i)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Xn(a.href),a=cn(i).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Xn(a.href);var r=cn(i).hoistableStyles,d=r.get(e);if(d||(i=i.ownerDocument||i,d={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,d),(r=i.querySelector(Ql(e)))&&!r._p&&(d.instance=r,d.state.loading=5),bt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bt.set(e,a),r||Ym(i,e,a,d.state))),t&&n===null)throw Error(s(528,""));return d}if(t&&n!==null)throw Error(s(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Qn(a),a=cn(i).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Xn(e){return'href="'+dt(e)+'"'}function Ql(e){return'link[rel="stylesheet"]['+e+"]"}function Lp(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function Ym(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Ge(t,"link",a),Be(t),e.head.appendChild(t))}function Qn(e){return'[src="'+dt(e)+'"]'}function Zl(e){return"script[async]"+e}function $p(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+dt(a.href)+'"]');if(n)return t.instance=n,Be(n),n;var i=y({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Be(n),Ge(n,"style",i),gr(n,a.precedence,e),t.instance=n;case"stylesheet":i=Xn(a.href);var r=e.querySelector(Ql(i));if(r)return t.state.loading|=4,t.instance=r,Be(r),r;n=Lp(a),(i=bt.get(i))&&Pu(n,i),r=(e.ownerDocument||e).createElement("link"),Be(r);var d=r;return d._p=new Promise(function(x,S){d.onload=x,d.onerror=S}),Ge(r,"link",n),t.state.loading|=4,gr(r,a.precedence,e),t.instance=r;case"script":return r=Qn(a.src),(i=e.querySelector(Zl(r)))?(t.instance=i,Be(i),i):(n=a,(i=bt.get(r))&&(n=y({},a),Iu(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),Be(i),Ge(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,gr(n,a.precedence,e));return t.instance}function gr(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,r=i,d=0;d<n.length;d++){var x=n[d];if(x.dataset.precedence===t)r=x;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Pu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Iu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var br=null;function Hp(e,t,a){if(br===null){var n=new Map,i=br=new Map;i.set(a,n)}else i=br,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),i=0;i<a.length;i++){var r=a[i];if(!(r[il]||r[Xe]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var d=r.getAttribute(t)||"";d=e+d;var x=n.get(d);x?x.push(r):n.set(d,[r])}}return n}function qp(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Gm(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Yp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Vl=null;function Xm(){}function Qm(e,t,a){if(Vl===null)throw Error(s(475));var n=Vl;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=Xn(a.href),r=e.querySelector(Ql(i));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=yr.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=r,Be(r);return}r=e.ownerDocument||e,a=Lp(a),(i=bt.get(i))&&Pu(a,i),r=r.createElement("link"),Be(r);var d=r;d._p=new Promise(function(x,S){d.onload=x,d.onerror=S}),Ge(r,"link",a),t.instance=r}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=yr.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}function Zm(){if(Vl===null)throw Error(s(475));var e=Vl;return e.stylesheets&&e.count===0&&es(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&es(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function yr(){if(this.count--,this.count===0){if(this.stylesheets)es(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var vr=null;function es(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,vr=new Map,t.forEach(Vm,e),vr=null,yr.call(e))}function Vm(e,t){if(!(t.state.loading&4)){var a=vr.get(e);if(a)var n=a.get(null);else{a=new Map,vr.set(e,a);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var d=i[r];(d.nodeName==="LINK"||d.getAttribute("media")!=="not all")&&(a.set(d.dataset.precedence,d),n=d)}n&&a.set(null,n)}i=t.instance,d=i.getAttribute("data-precedence"),r=a.get(d)||n,r===n&&a.set(null,i),a.set(d,i),this.count++,n=yr.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Kl={$$typeof:X,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function Km(e,t,a,n,i,r,d,x){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jr(0),this.hiddenUpdates=Jr(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=d,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=x,this.incompleteTransitions=new Map}function Gp(e,t,a,n,i,r,d,x,S,k,N,L){return e=new Km(e,t,a,d,x,S,k,L),t=1,r===!0&&(t|=24),r=nt(3,null,null,t),e.current=r,r.stateNode=e,t=No(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:t},$o(r),e}function Xp(e){return e?(e=Sn,e):Sn}function Qp(e,t,a,n,i,r){i=Xp(i),n.context===null?n.context=i:n.pendingContext=i,n=ha(t),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=xa(e,n,t),a!==null&&(ut(a,e,t),El(a,e,t))}function Zp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function ts(e,t){Zp(e,t),(e=e.alternate)&&Zp(e,t)}function Vp(e){if(e.tag===13){var t=wn(e,67108864);t!==null&&ut(t,e,67108864),ts(e,67108864)}}var wr=!0;function Jm(e,t,a,n){var i=R.T;R.T=null;var r=q.p;try{q.p=2,as(e,t,a,n)}finally{q.p=r,R.T=i}}function Wm(e,t,a,n){var i=R.T;R.T=null;var r=q.p;try{q.p=8,as(e,t,a,n)}finally{q.p=r,R.T=i}}function as(e,t,a,n){if(wr){var i=ns(n);if(i===null)Gu(e,t,n,Sr,a),Jp(e,n);else if(Pm(i,e,t,a,n))n.stopPropagation();else if(Jp(e,n),t&4&&-1<Fm.indexOf(e)){for(;i!==null;){var r=sn(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var d=_a(r.pendingLanes);if(d!==0){var x=r;for(x.pendingLanes|=2,x.entangledLanes|=2;d;){var S=1<<31-tt(d);x.entanglements[1]|=S,d&=~S}Ct(r),(pe&6)===0&&(ir=kt()+500,ql(0))}}break;case 13:x=wn(r,2),x!==null&&ut(x,r,2),or(),ts(r,2)}if(r=ns(n),r===null&&Gu(e,t,n,Sr,a),r===i)break;i=r}i!==null&&n.stopPropagation()}else Gu(e,t,n,null,a)}}function ns(e){return e=oo(e),ls(e)}var Sr=null;function ls(e){if(Sr=null,e=un(e),e!==null){var t=h(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=g(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Sr=e,null}function Kp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_0()){case oc:return 2;case uc:return 8;case hi:case B0:return 32;case sc:return 268435456;default:return 32}default:return 32}}var is=!1,ka=null,Ma=null,Da=null,Jl=new Map,Wl=new Map,Ra=[],Fm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Jp(e,t){switch(e){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Ma=null;break;case"mouseover":case"mouseout":Da=null;break;case"pointerover":case"pointerout":Jl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wl.delete(t.pointerId)}}function Fl(e,t,a,n,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[i]},t!==null&&(t=sn(t),t!==null&&Vp(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Pm(e,t,a,n,i){switch(t){case"focusin":return ka=Fl(ka,e,t,a,n,i),!0;case"dragenter":return Ma=Fl(Ma,e,t,a,n,i),!0;case"mouseover":return Da=Fl(Da,e,t,a,n,i),!0;case"pointerover":var r=i.pointerId;return Jl.set(r,Fl(Jl.get(r)||null,e,t,a,n,i)),!0;case"gotpointercapture":return r=i.pointerId,Wl.set(r,Fl(Wl.get(r)||null,e,t,a,n,i)),!0}return!1}function Wp(e){var t=un(e.target);if(t!==null){var a=h(t);if(a!==null){if(t=a.tag,t===13){if(t=g(a),t!==null){e.blockedOn=t,Q0(e.priority,function(){if(a.tag===13){var n=ot();n=Wr(n);var i=wn(a,n);i!==null&&ut(i,a,n),ts(a,n)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=ns(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);ro=n,a.target.dispatchEvent(n),ro=null}else return t=sn(a),t!==null&&Vp(t),e.blockedOn=a,!1;t.shift()}return!0}function Fp(e,t,a){zr(e)&&a.delete(t)}function Im(){is=!1,ka!==null&&zr(ka)&&(ka=null),Ma!==null&&zr(Ma)&&(Ma=null),Da!==null&&zr(Da)&&(Da=null),Jl.forEach(Fp),Wl.forEach(Fp)}function Er(e,t){e.blockedOn===t&&(e.blockedOn=null,is||(is=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Im)))}var jr=null;function Pp(e){jr!==e&&(jr=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){jr===e&&(jr=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(ls(n||a)===null)continue;break}var r=sn(a);r!==null&&(e.splice(t,3),t-=3,lu(r,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function Pl(e){function t(S){return Er(S,e)}ka!==null&&Er(ka,e),Ma!==null&&Er(Ma,e),Da!==null&&Er(Da,e),Jl.forEach(t),Wl.forEach(t);for(var a=0;a<Ra.length;a++){var n=Ra[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ra.length&&(a=Ra[0],a.blockedOn===null);)Wp(a),a.blockedOn===null&&Ra.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],r=a[n+1],d=i[Ke]||null;if(typeof r=="function")d||Pp(a);else if(d){var x=null;if(r&&r.hasAttribute("formAction")){if(i=r,d=r[Ke]||null)x=d.formAction;else if(ls(i)!==null)continue}else x=d.action;typeof x=="function"?a[n+1]=x:(a.splice(n,3),n-=3),Pp(a)}}}function rs(e){this._internalRoot=e}Tr.prototype.render=rs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var a=t.current,n=ot();Qp(a,n,e,t,null,null)},Tr.prototype.unmount=rs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Qp(e.current,2,null,e,null,null),or(),t[on]=null}};function Tr(e){this._internalRoot=e}Tr.prototype.unstable_scheduleHydration=function(e){if(e){var t=hc();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ra.length&&t!==0&&t<Ra[a].priority;a++);Ra.splice(a,0,e),a===0&&Wp(e)}};var Ip=o.version;if(Ip!=="19.1.1")throw Error(s(527,Ip,"19.1.1"));q.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=w(t),e=e!==null?m(e):null,e=e===null?null:e.stateNode,e};var eg={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ar=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ar.isDisabled&&Ar.supportsFiber)try{al=Ar.inject(eg),et=Ar}catch{}}return ti.createRoot=function(e,t){if(!f(e))throw Error(s(299));var a=!1,n="",i=xf,r=mf,d=gf,x=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(x=t.unstable_transitionCallbacks)),t=Gp(e,1,!1,null,null,a,n,i,r,d,x,null),e[on]=t.current,Yu(e),new rs(t)},ti.hydrateRoot=function(e,t,a){if(!f(e))throw Error(s(299));var n=!1,i="",r=xf,d=mf,x=gf,S=null,k=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(d=a.onCaughtError),a.onRecoverableError!==void 0&&(x=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(S=a.unstable_transitionCallbacks),a.formState!==void 0&&(k=a.formState)),t=Gp(e,1,!0,t,a??null,n,i,r,d,x,S,k),t.context=Xp(null),a=t.current,n=ot(),n=Wr(n),i=ha(n),i.callback=null,xa(a,i,n),a=n,t.current.lanes=a,ll(t,a),Ct(t),e[on]=t.current,Yu(e),new Tr(t)},ti.version="19.1.1",ti}var rh;function jg(){if(rh)return cs.exports;rh=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch{}}return l(),cs.exports=Eg(),cs.exports}var Tg=jg();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var oh="popstate";function Ag(l={}){function o(s,f){let{pathname:h,search:g,hash:v}=s.location;return Ts("",{pathname:h,search:g,hash:v},f.state&&f.state.usr||null,f.state&&f.state.key||"default")}function u(s,f){return typeof f=="string"?f:oi(f)}return Mg(o,u,null,l)}function Ee(l,o){if(l===!1||l===null||typeof l>"u")throw new Error(o)}function jt(l,o){if(!l)try{throw new Error(o)}catch{}}function kg(){return Math.random().toString(36).substring(2,10)}function uh(l,o){return{usr:l.state,key:l.key,idx:o}}function Ts(l,o,u=null,s){return{pathname:typeof l=="string"?l:l.pathname,search:"",hash:"",...typeof o=="string"?Fn(o):o,state:u,key:o&&o.key||s||kg()}}function oi({pathname:l="/",search:o="",hash:u=""}){return o&&o!=="?"&&(l+=o.charAt(0)==="?"?o:"?"+o),u&&u!=="#"&&(l+=u.charAt(0)==="#"?u:"#"+u),l}function Fn(l){let o={};if(l){let u=l.indexOf("#");u>=0&&(o.hash=l.substring(u),l=l.substring(0,u));let s=l.indexOf("?");s>=0&&(o.search=l.substring(s),l=l.substring(0,s)),l&&(o.pathname=l)}return o}function Mg(l,o,u,s={}){let{window:f=document.defaultView,v5Compat:h=!1}=s,g=f.history,v="POP",w=null,m=y();m==null&&(m=0,g.replaceState({...g.state,idx:m},""));function y(){return(g.state||{idx:null}).idx}function E(){v="POP";let C=y(),_=C==null?null:C-m;m=C,w&&w({action:v,location:$.location,delta:_})}function A(C,_){v="PUSH";let H=Ts($.location,C,_);m=y()+1;let X=uh(H,m),V=$.createHref(H);try{g.pushState(X,"",V)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;f.location.assign(V)}h&&w&&w({action:v,location:$.location,delta:1})}function O(C,_){v="REPLACE";let H=Ts($.location,C,_);m=y();let X=uh(H,m),V=$.createHref(H);g.replaceState(X,"",V),h&&w&&w({action:v,location:$.location,delta:0})}function U(C){return Dg(C)}let $={get action(){return v},get location(){return l(f,g)},listen(C){if(w)throw new Error("A history only accepts one active listener");return f.addEventListener(oh,E),w=C,()=>{f.removeEventListener(oh,E),w=null}},createHref(C){return o(f,C)},createURL:U,encodeLocation(C){let _=U(C);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:A,replace:O,go(C){return g.go(C)}};return $}function Dg(l,o=!1){let u="http://localhost";typeof window<"u"&&(u=window.location.origin!=="null"?window.location.origin:window.location.href),Ee(u,"No window.location.(origin|href) available to create URL");let s=typeof l=="string"?l:oi(l);return s=s.replace(/ $/,"%20"),!o&&s.startsWith("//")&&(s=u+s),new URL(s,u)}function $h(l,o,u="/"){return Rg(l,o,u,!1)}function Rg(l,o,u,s){let f=typeof o=="string"?Fn(o):o,h=ra(f.pathname||"/",u);if(h==null)return null;let g=Hh(l);Og(g);let v=null;for(let w=0;v==null&&w<g.length;++w){let m=Gg(h);v=qg(g[w],m,s)}return v}function Hh(l,o=[],u=[],s="",f=!1){let h=(g,v,w=f,m)=>{let y={relativePath:m===void 0?g.path||"":m,caseSensitive:g.caseSensitive===!0,childrenIndex:v,route:g};if(y.relativePath.startsWith("/")){if(!y.relativePath.startsWith(s)&&w)return;Ee(y.relativePath.startsWith(s),`Absolute route path "${y.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),y.relativePath=y.relativePath.slice(s.length)}let E=la([s,y.relativePath]),A=u.concat(y);g.children&&g.children.length>0&&(Ee(g.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${E}".`),Hh(g.children,o,A,E,w)),!(g.path==null&&!g.index)&&o.push({path:E,score:$g(E,g.index),routesMeta:A})};return l.forEach((g,v)=>{if(g.path===""||!g.path?.includes("?"))h(g,v);else for(let w of qh(g.path))h(g,v,!0,w)}),o}function qh(l){let o=l.split("/");if(o.length===0)return[];let[u,...s]=o,f=u.endsWith("?"),h=u.replace(/\?$/,"");if(s.length===0)return f?[h,""]:[h];let g=qh(s.join("/")),v=[];return v.push(...g.map(w=>w===""?h:[h,w].join("/"))),f&&v.push(...g),v.map(w=>l.startsWith("/")&&w===""?"/":w)}function Og(l){l.sort((o,u)=>o.score!==u.score?u.score-o.score:Hg(o.routesMeta.map(s=>s.childrenIndex),u.routesMeta.map(s=>s.childrenIndex)))}var Cg=/^:[\w-]+$/,Ug=3,Ng=2,_g=1,Bg=10,Lg=-2,sh=l=>l==="*";function $g(l,o){let u=l.split("/"),s=u.length;return u.some(sh)&&(s+=Lg),o&&(s+=Ng),u.filter(f=>!sh(f)).reduce((f,h)=>f+(Cg.test(h)?Ug:h===""?_g:Bg),s)}function Hg(l,o){return l.length===o.length&&l.slice(0,-1).every((s,f)=>s===o[f])?l[l.length-1]-o[o.length-1]:0}function qg(l,o,u=!1){let{routesMeta:s}=l,f={},h="/",g=[];for(let v=0;v<s.length;++v){let w=s[v],m=v===s.length-1,y=h==="/"?o:o.slice(h.length)||"/",E=Nr({path:w.relativePath,caseSensitive:w.caseSensitive,end:m},y),A=w.route;if(!E&&m&&u&&!s[s.length-1].route.index&&(E=Nr({path:w.relativePath,caseSensitive:w.caseSensitive,end:!1},y)),!E)return null;Object.assign(f,E.params),g.push({params:f,pathname:la([h,E.pathname]),pathnameBase:Vg(la([h,E.pathnameBase])),route:A}),E.pathnameBase!=="/"&&(h=la([h,E.pathnameBase]))}return g}function Nr(l,o){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[u,s]=Yg(l.path,l.caseSensitive,l.end),f=o.match(u);if(!f)return null;let h=f[0],g=h.replace(/(.)\/+$/,"$1"),v=f.slice(1);return{params:s.reduce((m,{paramName:y,isOptional:E},A)=>{if(y==="*"){let U=v[A]||"";g=h.slice(0,h.length-U.length).replace(/(.)\/+$/,"$1")}const O=v[A];return E&&!O?m[y]=void 0:m[y]=(O||"").replace(/%2F/g,"/"),m},{}),pathname:h,pathnameBase:g,pattern:l}}function Yg(l,o=!1,u=!0){jt(l==="*"||!l.endsWith("*")||l.endsWith("/*"),`Route path "${l}" will be treated as if it were "${l.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${l.replace(/\*$/,"/*")}".`);let s=[],f="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,v,w)=>(s.push({paramName:v,isOptional:w!=null}),w?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return l.endsWith("*")?(s.push({paramName:"*"}),f+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):u?f+="\\/*$":l!==""&&l!=="/"&&(f+="(?:(?=\\/|$))"),[new RegExp(f,o?void 0:"i"),s]}function Gg(l){try{return l.split("/").map(o=>decodeURIComponent(o).replace(/\//g,"%2F")).join("/")}catch(o){return jt(!1,`The URL path "${l}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`),l}}function ra(l,o){if(o==="/")return l;if(!l.toLowerCase().startsWith(o.toLowerCase()))return null;let u=o.endsWith("/")?o.length-1:o.length,s=l.charAt(u);return s&&s!=="/"?null:l.slice(u)||"/"}function Xg(l,o="/"){let{pathname:u,search:s="",hash:f=""}=typeof l=="string"?Fn(l):l;return{pathname:u?u.startsWith("/")?u:Qg(u,o):o,search:Kg(s),hash:Jg(f)}}function Qg(l,o){let u=o.replace(/\/+$/,"").split("/");return l.split("/").forEach(f=>{f===".."?u.length>1&&u.pop():f!=="."&&u.push(f)}),u.length>1?u.join("/"):"/"}function ps(l,o,u,s){return`Cannot include a '${l}' character in a manually specified \`to.${o}\` field [${JSON.stringify(s)}].  Please separate it out to the \`to.${u}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Zg(l){return l.filter((o,u)=>u===0||o.route.path&&o.route.path.length>0)}function Hs(l){let o=Zg(l);return o.map((u,s)=>s===o.length-1?u.pathname:u.pathnameBase)}function qs(l,o,u,s=!1){let f;typeof l=="string"?f=Fn(l):(f={...l},Ee(!f.pathname||!f.pathname.includes("?"),ps("?","pathname","search",f)),Ee(!f.pathname||!f.pathname.includes("#"),ps("#","pathname","hash",f)),Ee(!f.search||!f.search.includes("#"),ps("#","search","hash",f)));let h=l===""||f.pathname==="",g=h?"/":f.pathname,v;if(g==null)v=u;else{let E=o.length-1;if(!s&&g.startsWith("..")){let A=g.split("/");for(;A[0]==="..";)A.shift(),E-=1;f.pathname=A.join("/")}v=E>=0?o[E]:"/"}let w=Xg(f,v),m=g&&g!=="/"&&g.endsWith("/"),y=(h||g===".")&&u.endsWith("/");return!w.pathname.endsWith("/")&&(m||y)&&(w.pathname+="/"),w}var la=l=>l.join("/").replace(/\/\/+/g,"/"),Vg=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),Kg=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,Jg=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;function Wg(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}var Yh=["POST","PUT","PATCH","DELETE"];new Set(Yh);var Fg=["GET",...Yh];new Set(Fg);var Pn=b.createContext(null);Pn.displayName="DataRouter";var qr=b.createContext(null);qr.displayName="DataRouterState";b.createContext(!1);var Gh=b.createContext({isTransitioning:!1});Gh.displayName="ViewTransition";var Pg=b.createContext(new Map);Pg.displayName="Fetchers";var Ig=b.createContext(null);Ig.displayName="Await";var Tt=b.createContext(null);Tt.displayName="Navigation";var si=b.createContext(null);si.displayName="Location";var Ht=b.createContext({outlet:null,matches:[],isDataRoute:!1});Ht.displayName="Route";var Ys=b.createContext(null);Ys.displayName="RouteError";function eb(l,{relative:o}={}){Ee(In(),"useHref() may be used only in the context of a <Router> component.");let{basename:u,navigator:s}=b.useContext(Tt),{hash:f,pathname:h,search:g}=ci(l,{relative:o}),v=h;return u!=="/"&&(v=h==="/"?u:la([u,h])),s.createHref({pathname:v,search:g,hash:f})}function In(){return b.useContext(si)!=null}function Na(){return Ee(In(),"useLocation() may be used only in the context of a <Router> component."),b.useContext(si).location}var Xh="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Qh(l){b.useContext(Tt).static||b.useLayoutEffect(l)}function Zh(){let{isDataRoute:l}=b.useContext(Ht);return l?pb():tb()}function tb(){Ee(In(),"useNavigate() may be used only in the context of a <Router> component.");let l=b.useContext(Pn),{basename:o,navigator:u}=b.useContext(Tt),{matches:s}=b.useContext(Ht),{pathname:f}=Na(),h=JSON.stringify(Hs(s)),g=b.useRef(!1);return Qh(()=>{g.current=!0}),b.useCallback((w,m={})=>{if(jt(g.current,Xh),!g.current)return;if(typeof w=="number"){u.go(w);return}let y=qs(w,JSON.parse(h),f,m.relative==="path");l==null&&o!=="/"&&(y.pathname=y.pathname==="/"?o:la([o,y.pathname])),(m.replace?u.replace:u.push)(y,m.state,m)},[o,u,h,f,l])}b.createContext(null);function ci(l,{relative:o}={}){let{matches:u}=b.useContext(Ht),{pathname:s}=Na(),f=JSON.stringify(Hs(u));return b.useMemo(()=>qs(l,JSON.parse(f),s,o==="path"),[l,f,s,o])}function ab(l,o){return Vh(l,o)}function Vh(l,o,u,s,f){Ee(In(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=b.useContext(Tt),{matches:g}=b.useContext(Ht),v=g[g.length-1],w=v?v.params:{},m=v?v.pathname:"/",y=v?v.pathnameBase:"/",E=v&&v.route;{let H=E&&E.path||"";Kh(m,!E||H.endsWith("*")||H.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${H}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${H}"> to <Route path="${H==="/"?"*":`${H}/*`}">.`)}let A=Na(),O;if(o){let H=typeof o=="string"?Fn(o):o;Ee(y==="/"||H.pathname?.startsWith(y),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${y}" but pathname "${H.pathname}" was given in the \`location\` prop.`),O=H}else O=A;let U=O.pathname||"/",$=U;if(y!=="/"){let H=y.replace(/^\//,"").split("/");$="/"+U.replace(/^\//,"").split("/").slice(H.length).join("/")}let C=$h(l,{pathname:$});jt(E||C!=null,`No routes matched location "${O.pathname}${O.search}${O.hash}" `),jt(C==null||C[C.length-1].route.element!==void 0||C[C.length-1].route.Component!==void 0||C[C.length-1].route.lazy!==void 0,`Matched leaf route at location "${O.pathname}${O.search}${O.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let _=ob(C&&C.map(H=>Object.assign({},H,{params:Object.assign({},w,H.params),pathname:la([y,h.encodeLocation?h.encodeLocation(H.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:H.pathname]),pathnameBase:H.pathnameBase==="/"?y:la([y,h.encodeLocation?h.encodeLocation(H.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:H.pathnameBase])})),g,u,s,f);return o&&_?b.createElement(si.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...O},navigationType:"POP"}},_):_}function nb(){let l=fb(),o=Wg(l)?`${l.status} ${l.statusText}`:l instanceof Error?l.message:JSON.stringify(l),u=l instanceof Error?l.stack:null,s="rgba(200,200,200, 0.5)",f={padding:"0.5rem",backgroundColor:s},h={padding:"2px 4px",backgroundColor:s},g=null;return g=b.createElement(b.Fragment,null,b.createElement("p",null,"💿 Hey developer 👋"),b.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",b.createElement("code",{style:h},"ErrorBoundary")," or"," ",b.createElement("code",{style:h},"errorElement")," prop on your route.")),b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},o),u?b.createElement("pre",{style:f},u):null,g)}var lb=b.createElement(nb,null),ib=class extends b.Component{constructor(l){super(l),this.state={location:l.location,revalidation:l.revalidation,error:l.error}}static getDerivedStateFromError(l){return{error:l}}static getDerivedStateFromProps(l,o){return o.location!==l.location||o.revalidation!=="idle"&&l.revalidation==="idle"?{error:l.error,location:l.location,revalidation:l.revalidation}:{error:l.error!==void 0?l.error:o.error,location:o.location,revalidation:l.revalidation||o.revalidation}}componentDidCatch(l,o){this.props.unstable_onError&&this.props.unstable_onError(l,o)}render(){return this.state.error!==void 0?b.createElement(Ht.Provider,{value:this.props.routeContext},b.createElement(Ys.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function rb({routeContext:l,match:o,children:u}){let s=b.useContext(Pn);return s&&s.static&&s.staticContext&&(o.route.errorElement||o.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=o.route.id),b.createElement(Ht.Provider,{value:l},u)}function ob(l,o=[],u=null,s=null,f=null){if(l==null){if(!u)return null;if(u.errors)l=u.matches;else if(o.length===0&&!u.initialized&&u.matches.length>0)l=u.matches;else return null}let h=l,g=u?.errors;if(g!=null){let m=h.findIndex(y=>y.route.id&&g?.[y.route.id]!==void 0);Ee(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(g).join(",")}`),h=h.slice(0,Math.min(h.length,m+1))}let v=!1,w=-1;if(u)for(let m=0;m<h.length;m++){let y=h[m];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(w=m),y.route.id){let{loaderData:E,errors:A}=u,O=y.route.loader&&!E.hasOwnProperty(y.route.id)&&(!A||A[y.route.id]===void 0);if(y.route.lazy||O){v=!0,w>=0?h=h.slice(0,w+1):h=[h[0]];break}}}return h.reduceRight((m,y,E)=>{let A,O=!1,U=null,$=null;u&&(A=g&&y.route.id?g[y.route.id]:void 0,U=y.route.errorElement||lb,v&&(w<0&&E===0?(Kh("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),O=!0,$=null):w===E&&(O=!0,$=y.route.hydrateFallbackElement||null)));let C=o.concat(h.slice(0,E+1)),_=()=>{let H;return A?H=U:O?H=$:y.route.Component?H=b.createElement(y.route.Component,null):y.route.element?H=y.route.element:H=m,b.createElement(rb,{match:y,routeContext:{outlet:m,matches:C,isDataRoute:u!=null},children:H})};return u&&(y.route.ErrorBoundary||y.route.errorElement||E===0)?b.createElement(ib,{location:u.location,revalidation:u.revalidation,component:U,error:A,children:_(),routeContext:{outlet:null,matches:C,isDataRoute:!0},unstable_onError:s}):_()},null)}function Gs(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function ub(l){let o=b.useContext(Pn);return Ee(o,Gs(l)),o}function sb(l){let o=b.useContext(qr);return Ee(o,Gs(l)),o}function cb(l){let o=b.useContext(Ht);return Ee(o,Gs(l)),o}function Xs(l){let o=cb(l),u=o.matches[o.matches.length-1];return Ee(u.route.id,`${l} can only be used on routes that contain a unique "id"`),u.route.id}function db(){return Xs("useRouteId")}function fb(){let l=b.useContext(Ys),o=sb("useRouteError"),u=Xs("useRouteError");return l!==void 0?l:o.errors?.[u]}function pb(){let{router:l}=ub("useNavigate"),o=Xs("useNavigate"),u=b.useRef(!1);return Qh(()=>{u.current=!0}),b.useCallback(async(f,h={})=>{jt(u.current,Xh),u.current&&(typeof f=="number"?l.navigate(f):await l.navigate(f,{fromRouteId:o,...h}))},[l,o])}var ch={};function Kh(l,o,u){!o&&!ch[l]&&(ch[l]=!0,jt(!1,u))}b.memo(hb);function hb({routes:l,future:o,state:u,unstable_onError:s}){return Vh(l,void 0,u,s,o)}function xb({to:l,replace:o,state:u,relative:s}){Ee(In(),"<Navigate> may be used only in the context of a <Router> component.");let{static:f}=b.useContext(Tt);jt(!f,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:h}=b.useContext(Ht),{pathname:g}=Na(),v=Zh(),w=qs(l,Hs(h),g,s==="path"),m=JSON.stringify(w);return b.useEffect(()=>{v(JSON.parse(m),{replace:o,state:u,relative:s})},[v,m,s,o,u]),null}function As(l){Ee(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function mb({basename:l="/",children:o=null,location:u,navigationType:s="POP",navigator:f,static:h=!1}){Ee(!In(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=l.replace(/^\/*/,"/"),v=b.useMemo(()=>({basename:g,navigator:f,static:h,future:{}}),[g,f,h]);typeof u=="string"&&(u=Fn(u));let{pathname:w="/",search:m="",hash:y="",state:E=null,key:A="default"}=u,O=b.useMemo(()=>{let U=ra(w,g);return U==null?null:{location:{pathname:U,search:m,hash:y,state:E,key:A},navigationType:s}},[g,w,m,y,E,A,s]);return jt(O!=null,`<Router basename="${g}"> is not able to match the URL "${w}${m}${y}" because it does not start with the basename, so the <Router> won't render anything.`),O==null?null:b.createElement(Tt.Provider,{value:v},b.createElement(si.Provider,{children:o,value:O}))}function gb({children:l,location:o}){return ab(ks(l),o)}function ks(l,o=[]){let u=[];return b.Children.forEach(l,(s,f)=>{if(!b.isValidElement(s))return;let h=[...o,f];if(s.type===b.Fragment){u.push.apply(u,ks(s.props.children,h));return}Ee(s.type===As,`[${typeof s.type=="string"?s.type:s.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ee(!s.props.index||!s.props.children,"An index route cannot have child routes.");let g={id:s.props.id||h.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,middleware:s.props.middleware,loader:s.props.loader,action:s.props.action,hydrateFallbackElement:s.props.hydrateFallbackElement,HydrateFallback:s.props.HydrateFallback,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.hasErrorBoundary===!0||s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(g.children=ks(s.props.children,h)),u.push(g)}),u}var Rr="get",Or="application/x-www-form-urlencoded";function Yr(l){return l!=null&&typeof l.tagName=="string"}function bb(l){return Yr(l)&&l.tagName.toLowerCase()==="button"}function yb(l){return Yr(l)&&l.tagName.toLowerCase()==="form"}function vb(l){return Yr(l)&&l.tagName.toLowerCase()==="input"}function wb(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function Sb(l,o){return l.button===0&&(!o||o==="_self")&&!wb(l)}var kr=null;function zb(){if(kr===null)try{new FormData(document.createElement("form"),0),kr=!1}catch{kr=!0}return kr}var Eb=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function hs(l){return l!=null&&!Eb.has(l)?(jt(!1,`"${l}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Or}"`),null):l}function jb(l,o){let u,s,f,h,g;if(yb(l)){let v=l.getAttribute("action");s=v?ra(v,o):null,u=l.getAttribute("method")||Rr,f=hs(l.getAttribute("enctype"))||Or,h=new FormData(l)}else if(bb(l)||vb(l)&&(l.type==="submit"||l.type==="image")){let v=l.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let w=l.getAttribute("formaction")||v.getAttribute("action");if(s=w?ra(w,o):null,u=l.getAttribute("formmethod")||v.getAttribute("method")||Rr,f=hs(l.getAttribute("formenctype"))||hs(v.getAttribute("enctype"))||Or,h=new FormData(v,l),!zb()){let{name:m,type:y,value:E}=l;if(y==="image"){let A=m?`${m}.`:"";h.append(`${A}x`,"0"),h.append(`${A}y`,"0")}else m&&h.append(m,E)}}else{if(Yr(l))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');u=Rr,s=null,f=Or,g=l}return h&&f==="text/plain"&&(g=h,h=void 0),{action:s,method:u.toLowerCase(),encType:f,formData:h,body:g}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Qs(l,o){if(l===!1||l===null||typeof l>"u")throw new Error(o)}function Tb(l,o,u){let s=typeof l=="string"?new URL(l,typeof window>"u"?"server://singlefetch/":window.location.origin):l;return s.pathname==="/"?s.pathname=`_root.${u}`:o&&ra(s.pathname,o)==="/"?s.pathname=`${o.replace(/\/$/,"")}/_root.${u}`:s.pathname=`${s.pathname.replace(/\/$/,"")}.${u}`,s}async function Ab(l,o){if(l.id in o)return o[l.id];try{let u=await import(l.module);return o[l.id]=u,u}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function kb(l){return l==null?!1:l.href==null?l.rel==="preload"&&typeof l.imageSrcSet=="string"&&typeof l.imageSizes=="string":typeof l.rel=="string"&&typeof l.href=="string"}async function Mb(l,o,u){let s=await Promise.all(l.map(async f=>{let h=o.routes[f.route.id];if(h){let g=await Ab(h,u);return g.links?g.links():[]}return[]}));return Cb(s.flat(1).filter(kb).filter(f=>f.rel==="stylesheet"||f.rel==="preload").map(f=>f.rel==="stylesheet"?{...f,rel:"prefetch",as:"style"}:{...f,rel:"prefetch"}))}function dh(l,o,u,s,f,h){let g=(w,m)=>u[m]?w.route.id!==u[m].route.id:!0,v=(w,m)=>u[m].pathname!==w.pathname||u[m].route.path?.endsWith("*")&&u[m].params["*"]!==w.params["*"];return h==="assets"?o.filter((w,m)=>g(w,m)||v(w,m)):h==="data"?o.filter((w,m)=>{let y=s.routes[w.route.id];if(!y||!y.hasLoader)return!1;if(g(w,m)||v(w,m))return!0;if(w.route.shouldRevalidate){let E=w.route.shouldRevalidate({currentUrl:new URL(f.pathname+f.search+f.hash,window.origin),currentParams:u[0]?.params||{},nextUrl:new URL(l,window.origin),nextParams:w.params,defaultShouldRevalidate:!0});if(typeof E=="boolean")return E}return!0}):[]}function Db(l,o,{includeHydrateFallback:u}={}){return Rb(l.map(s=>{let f=o.routes[s.route.id];if(!f)return[];let h=[f.module];return f.clientActionModule&&(h=h.concat(f.clientActionModule)),f.clientLoaderModule&&(h=h.concat(f.clientLoaderModule)),u&&f.hydrateFallbackModule&&(h=h.concat(f.hydrateFallbackModule)),f.imports&&(h=h.concat(f.imports)),h}).flat(1))}function Rb(l){return[...new Set(l)]}function Ob(l){let o={},u=Object.keys(l).sort();for(let s of u)o[s]=l[s];return o}function Cb(l,o){let u=new Set;return new Set(o),l.reduce((s,f)=>{let h=JSON.stringify(Ob(f));return u.has(h)||(u.add(h),s.push({key:h,link:f})),s},[])}function Jh(){let l=b.useContext(Pn);return Qs(l,"You must render this element inside a <DataRouterContext.Provider> element"),l}function Ub(){let l=b.useContext(qr);return Qs(l,"You must render this element inside a <DataRouterStateContext.Provider> element"),l}var Zs=b.createContext(void 0);Zs.displayName="FrameworkContext";function Wh(){let l=b.useContext(Zs);return Qs(l,"You must render this element inside a <HydratedRouter> element"),l}function Nb(l,o){let u=b.useContext(Zs),[s,f]=b.useState(!1),[h,g]=b.useState(!1),{onFocus:v,onBlur:w,onMouseEnter:m,onMouseLeave:y,onTouchStart:E}=o,A=b.useRef(null);b.useEffect(()=>{if(l==="render"&&g(!0),l==="viewport"){let $=_=>{_.forEach(H=>{g(H.isIntersecting)})},C=new IntersectionObserver($,{threshold:.5});return A.current&&C.observe(A.current),()=>{C.disconnect()}}},[l]),b.useEffect(()=>{if(s){let $=setTimeout(()=>{g(!0)},100);return()=>{clearTimeout($)}}},[s]);let O=()=>{f(!0)},U=()=>{f(!1),g(!1)};return u?l!=="intent"?[h,A,{}]:[h,A,{onFocus:ai(v,O),onBlur:ai(w,U),onMouseEnter:ai(m,O),onMouseLeave:ai(y,U),onTouchStart:ai(E,O)}]:[!1,A,{}]}function ai(l,o){return u=>{l&&l(u),u.defaultPrevented||o(u)}}function _b({page:l,...o}){let{router:u}=Jh(),s=b.useMemo(()=>$h(u.routes,l,u.basename),[u.routes,l,u.basename]);return s?b.createElement(Lb,{page:l,matches:s,...o}):null}function Bb(l){let{manifest:o,routeModules:u}=Wh(),[s,f]=b.useState([]);return b.useEffect(()=>{let h=!1;return Mb(l,o,u).then(g=>{h||f(g)}),()=>{h=!0}},[l,o,u]),s}function Lb({page:l,matches:o,...u}){let s=Na(),{manifest:f,routeModules:h}=Wh(),{basename:g}=Jh(),{loaderData:v,matches:w}=Ub(),m=b.useMemo(()=>dh(l,o,w,f,s,"data"),[l,o,w,f,s]),y=b.useMemo(()=>dh(l,o,w,f,s,"assets"),[l,o,w,f,s]),E=b.useMemo(()=>{if(l===s.pathname+s.search+s.hash)return[];let U=new Set,$=!1;if(o.forEach(_=>{let H=f.routes[_.route.id];!H||!H.hasLoader||(!m.some(X=>X.route.id===_.route.id)&&_.route.id in v&&h[_.route.id]?.shouldRevalidate||H.hasClientLoader?$=!0:U.add(_.route.id))}),U.size===0)return[];let C=Tb(l,g,"data");return $&&U.size>0&&C.searchParams.set("_routes",o.filter(_=>U.has(_.route.id)).map(_=>_.route.id).join(",")),[C.pathname+C.search]},[g,v,s,f,m,o,l,h]),A=b.useMemo(()=>Db(y,f),[y,f]),O=Bb(y);return b.createElement(b.Fragment,null,E.map(U=>b.createElement("link",{key:U,rel:"prefetch",as:"fetch",href:U,...u})),A.map(U=>b.createElement("link",{key:U,rel:"modulepreload",href:U,...u})),O.map(({key:U,link:$})=>b.createElement("link",{key:U,nonce:u.nonce,...$})))}function $b(...l){return o=>{l.forEach(u=>{typeof u=="function"?u(o):u!=null&&(u.current=o)})}}var Fh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Fh&&(window.__reactRouterVersion="7.9.4")}catch{}function Hb({basename:l,children:o,window:u}){let s=b.useRef();s.current==null&&(s.current=Ag({window:u,v5Compat:!0}));let f=s.current,[h,g]=b.useState({action:f.action,location:f.location}),v=b.useCallback(w=>{b.startTransition(()=>g(w))},[g]);return b.useLayoutEffect(()=>f.listen(v),[f,v]),b.createElement(mb,{basename:l,children:o,location:h.location,navigationType:h.action,navigator:f})}var Ph=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ih=b.forwardRef(function({onClick:o,discover:u="render",prefetch:s="none",relative:f,reloadDocument:h,replace:g,state:v,target:w,to:m,preventScrollReset:y,viewTransition:E,...A},O){let{basename:U}=b.useContext(Tt),$=typeof m=="string"&&Ph.test(m),C,_=!1;if(typeof m=="string"&&$&&(C=m,Fh))try{let le=new URL(window.location.href),ye=m.startsWith("//")?new URL(le.protocol+m):new URL(m),Te=ra(ye.pathname,U);ye.origin===le.origin&&Te!=null?m=Te+ye.search+ye.hash:_=!0}catch{jt(!1,`<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let H=eb(m,{relative:f}),[X,V,F]=Nb(s,A),P=Xb(m,{replace:g,state:v,target:w,preventScrollReset:y,relative:f,viewTransition:E});function ne(le){o&&o(le),le.defaultPrevented||P(le)}let W=b.createElement("a",{...A,...F,href:C||H,onClick:_||h?o:ne,ref:$b(O,V),target:w,"data-discover":!$&&u==="render"?"true":void 0});return X&&!$?b.createElement(b.Fragment,null,W,b.createElement(_b,{page:H})):W});Ih.displayName="Link";var qb=b.forwardRef(function({"aria-current":o="page",caseSensitive:u=!1,className:s="",end:f=!1,style:h,to:g,viewTransition:v,children:w,...m},y){let E=ci(g,{relative:m.relative}),A=Na(),O=b.useContext(qr),{navigator:U,basename:$}=b.useContext(Tt),C=O!=null&&Jb(E)&&v===!0,_=U.encodeLocation?U.encodeLocation(E).pathname:E.pathname,H=A.pathname,X=O&&O.navigation&&O.navigation.location?O.navigation.location.pathname:null;u||(H=H.toLowerCase(),X=X?X.toLowerCase():null,_=_.toLowerCase()),X&&$&&(X=ra(X,$)||X);const V=_!=="/"&&_.endsWith("/")?_.length-1:_.length;let F=H===_||!f&&H.startsWith(_)&&H.charAt(V)==="/",P=X!=null&&(X===_||!f&&X.startsWith(_)&&X.charAt(_.length)==="/"),ne={isActive:F,isPending:P,isTransitioning:C},W=F?o:void 0,le;typeof s=="function"?le=s(ne):le=[s,F?"active":null,P?"pending":null,C?"transitioning":null].filter(Boolean).join(" ");let ye=typeof h=="function"?h(ne):h;return b.createElement(Ih,{...m,"aria-current":W,className:le,ref:y,style:ye,to:g,viewTransition:v},typeof w=="function"?w(ne):w)});qb.displayName="NavLink";var Yb=b.forwardRef(({discover:l="render",fetcherKey:o,navigate:u,reloadDocument:s,replace:f,state:h,method:g=Rr,action:v,onSubmit:w,relative:m,preventScrollReset:y,viewTransition:E,...A},O)=>{let U=Vb(),$=Kb(v,{relative:m}),C=g.toLowerCase()==="get"?"get":"post",_=typeof v=="string"&&Ph.test(v),H=X=>{if(w&&w(X),X.defaultPrevented)return;X.preventDefault();let V=X.nativeEvent.submitter,F=V?.getAttribute("formmethod")||g;U(V||X.currentTarget,{fetcherKey:o,method:F,navigate:u,replace:f,state:h,relative:m,preventScrollReset:y,viewTransition:E})};return b.createElement("form",{ref:O,method:C,action:$,onSubmit:s?w:H,...A,"data-discover":!_&&l==="render"?"true":void 0})});Yb.displayName="Form";function Gb(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function e0(l){let o=b.useContext(Pn);return Ee(o,Gb(l)),o}function Xb(l,{target:o,replace:u,state:s,preventScrollReset:f,relative:h,viewTransition:g}={}){let v=Zh(),w=Na(),m=ci(l,{relative:h});return b.useCallback(y=>{if(Sb(y,o)){y.preventDefault();let E=u!==void 0?u:oi(w)===oi(m);v(l,{replace:E,state:s,preventScrollReset:f,relative:h,viewTransition:g})}},[w,v,m,u,s,o,l,f,h,g])}var Qb=0,Zb=()=>`__${String(++Qb)}__`;function Vb(){let{router:l}=e0("useSubmit"),{basename:o}=b.useContext(Tt),u=db();return b.useCallback(async(s,f={})=>{let{action:h,method:g,encType:v,formData:w,body:m}=jb(s,o);if(f.navigate===!1){let y=f.fetcherKey||Zb();await l.fetch(y,u,f.action||h,{preventScrollReset:f.preventScrollReset,formData:w,body:m,formMethod:f.method||g,formEncType:f.encType||v,flushSync:f.flushSync})}else await l.navigate(f.action||h,{preventScrollReset:f.preventScrollReset,formData:w,body:m,formMethod:f.method||g,formEncType:f.encType||v,replace:f.replace,state:f.state,fromRouteId:u,flushSync:f.flushSync,viewTransition:f.viewTransition})},[l,o,u])}function Kb(l,{relative:o}={}){let{basename:u}=b.useContext(Tt),s=b.useContext(Ht);Ee(s,"useFormAction must be used inside a RouteContext");let[f]=s.matches.slice(-1),h={...ci(l||".",{relative:o})},g=Na();if(l==null){h.search=g.search;let v=new URLSearchParams(h.search),w=v.getAll("index");if(w.some(y=>y==="")){v.delete("index"),w.filter(E=>E).forEach(E=>v.append("index",E));let y=v.toString();h.search=y?`?${y}`:""}}return(!l||l===".")&&f.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),u!=="/"&&(h.pathname=h.pathname==="/"?u:la([u,h.pathname])),oi(h)}function Jb(l,{relative:o}={}){let u=b.useContext(Gh);Ee(u!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:s}=e0("useViewTransitionState"),f=ci(l,{relative:o});if(!u.isTransitioning)return!1;let h=ra(u.currentLocation.pathname,s)||u.currentLocation.pathname,g=ra(u.nextLocation.pathname,s)||u.nextLocation.pathname;return Nr(f.pathname,g)!=null||Nr(f.pathname,h)!=null}c.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`;c.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`;c.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;c.circle`
  stroke: ${l=>l.$isX?"#ff0000":"#ff6b6b"};
  fill: ${l=>l.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`;c.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`;c.circle`
  fill: none;
  stroke: ${Bh.RING_LINE};
  pointer-events: none;
`;c.div`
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
`;c.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`;c.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;c.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;c.div`
  font-size: ${l=>{switch(l.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${l=>l.$color||"#1f2937"};
  line-height: 1.2;
`;const Wb=Lh.bowType,Fb=js.find(l=>l.label==="18m")||js[1],Pb=Lh.targetSize,xs={defaultBowType:Wb,defaultDistance:Fb,defaultTargetSize:Pb},Ib=Hr.displayName.minLength,Kn=Hr.displayName.maxLength,e1=Hr.displayName.pattern,Mr={displayName:Hr.displayName.messages},t0=b.createContext(void 0);function Vs(){const l=b.useContext(t0);if(l===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return l}function fh(l){const o={};if(l.displayName!==void 0){const u=l.displayName.trim();u.length>0?u.length<Ib?o.displayName=Mr.displayName.tooShort:u.length>Kn?o.displayName=Mr.displayName.tooLong:e1.test(u)||(o.displayName=Mr.displayName.invalid):l.displayName.length>Kn&&(o.displayName=Mr.displayName.tooLong)}return o}function Ks(){const{profile:l,isLoading:o,refreshProfile:u}=Vs(),[s,f]=b.useState({}),h=b.useCallback(w=>fh({displayName:w}).displayName||null,[]),g=b.useCallback(async w=>{const m=fh(w);if(f(m),Object.keys(m).length>0)return!1;try{const y={displayName:w.displayName.trim(),defaultBowType:w.defaultBowType,defaultDistance:w.defaultDistance,defaultTargetSize:w.defaultTargetSize};return await _t.createOrUpdateProfile(y),await u(),f({}),setTimeout(async()=>{try{const E=await _t.getProfile();if(E){const A={...E,createdAt:E.createdAt||Date.now(),updatedAt:E.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:A}}))}}catch{}},100),!0}catch{return!1}},[u]),v=b.useCallback(async()=>{try{f({})}catch{}},[]);return{profile:l,isLoading:o,validationErrors:s,hasProfile:l!==null,saveProfile:g,validateDisplayName:h,clearProfile:v}}function Js(){const{profile:l}=Ks();return{defaultBowType:l?.defaultBowType||xs.defaultBowType,defaultDistance:l?.defaultDistance||xs.defaultDistance,defaultTargetSize:l?.defaultTargetSize||xs.defaultTargetSize,profileUpdatedAt:l?.updatedAt||0}}function Nt(l){return`/darts/${l.replace(/^\//,"")}`}const ph={compound:{type:"compound",displayName:"Compound",iconPath:Nt("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Nt("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Nt("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Nt("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Nt("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Nt("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function a0(l,o){const{defaultBowType:u}=Js(),[s,f]=b.useState(u);b.useEffect(()=>{f(u)},[u]),b.useEffect(()=>{const m=y=>{const E=y.detail.profile;f(E.defaultBowType)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=s,g=Object.values(ph),v=b.useCallback(m=>{f(m)},[o]),w=ph[h];return{selectedBowType:h,selectedBowTypeConfig:w,availableBowTypes:g,selectBowType:v}}const hh=c.div`
  width: ${l=>l.$size}px;
  height: ${l=>l.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,t1=c.img`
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
`,a1=c.div`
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
`,Ws=({iconPath:l,alt:o,size:u=24,className:s})=>{const[f,h]=b.useState("loading"),g=()=>{h("loaded")},v=()=>{h("error")},w=o.charAt(0).toUpperCase();return f==="error"?p.jsx(hh,{$size:u,className:s,children:p.jsx(a1,{$size:u,title:o,children:w})}):p.jsx(hh,{$size:u,className:s,children:p.jsx(t1,{src:l,alt:o,$size:u,className:f,onLoad:g,onError:v})})},n1=c.div`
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
`,l1=c.div`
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
`,i1=c.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,r1=c.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,o1=c.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,u1=c.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,s1=c.button`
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
`,c1=c.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,d1=c.button`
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
`,n0=({isOpen:l,selectedBowType:o,availableBowTypes:u,onSelect:s,onClose:f})=>{const h=b.useRef(null),g=b.useRef({});b.useEffect(()=>{if(!l)return;const m=E=>{E.key==="Escape"&&f()},y=E=>{h.current&&!h.current.contains(E.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",y),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",y)}},[l,f]),b.useEffect(()=>{if(l){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-bow-type]")?.focus()}},[l,o]);const v=m=>{s(m),f()},w=m=>{const y=m.target;if(!y.closest('[role="radio"]'))return;const E=y.getAttribute("data-bow-type"),A=u.findIndex($=>$.type===E);if(A===-1)return;const O=window.innerWidth<=768?2:3;let U=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),v(E);return;case"ArrowRight":m.preventDefault(),U=(A+1)%u.length;break;case"ArrowLeft":m.preventDefault(),U=(A-1+u.length)%u.length;break;case"ArrowDown":m.preventDefault(),U=A+O,U>=u.length&&(U=U%O,U>=u.length&&(U=u.length-1));break;case"ArrowUp":m.preventDefault(),U=A-O,U<0&&(U=Math.floor((u.length-1)/O)*O+A%O,U>=u.length&&(U=u.length-1));break;default:return}if(U!==-1){const $=u[U].type;g.current[$]?.focus()}};return l?p.jsx(n1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:p.jsxs(l1,{ref:h,children:[p.jsxs(i1,{children:[p.jsx(r1,{id:"bow-type-modal-title",children:"Select Bow Type"}),p.jsx(d1,{onClick:f,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),p.jsx(o1,{children:p.jsx(u1,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:w,children:u.map(m=>p.jsxs(s1,{ref:y=>{g.current[m.type]=y},$isSelected:o===m.type,onClick:()=>v(m.type),"data-bow-type":m.type,role:"radio","aria-checked":o===m.type,"aria-label":`Select ${m.displayName} bow`,title:`Select ${m.displayName} bow`,children:[p.jsx(Ws,{iconPath:m.iconPath,alt:`${m.displayName} bow icon`,size:32}),p.jsx(c1,{children:m.displayName})]},m.type))})})]})}):null},f1=c.button`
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
`,p1=c.div`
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
`,h1=c.div`
  position: relative;
  display: flex;
  align-items: center;
`;b.memo(({className:l,"data-testid":o})=>{const{selectedBowType:u,selectedBowTypeConfig:s,availableBowTypes:f,selectBowType:h}=a0(),[g,v]=b.useState(!1),w=()=>{v(!0)},m=()=>{v(!1)},y=E=>{h(E)};return p.jsxs(h1,{className:l,"data-testid":o,children:[p.jsxs(f1,{onClick:w,"aria-label":`Current bow type: ${s.displayName}. Click to change bow type.`,title:`Current: ${s.displayName} bow`,"data-testid":"bow-type-selector-button",children:[p.jsx(Ws,{iconPath:s.iconPath,alt:`${s.displayName} bow`,size:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s.displayName}),p.jsx(p1,{"aria-hidden":"true"})]}),p.jsx(n0,{isOpen:g,selectedBowType:u,availableBowTypes:f,onSelect:y,onClose:m})]})});const xh={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:os["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:os["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:os["122cm"].totalDiameter}};function l0(l,o){const{defaultTargetSize:u}=Js(),[s,f]=b.useState(u);b.useEffect(()=>{f(u)},[u]),b.useEffect(()=>{const m=y=>{const E=y.detail.profile;f(E.defaultTargetSize)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const h=l?.targetSize??s,g=Object.values(xh),v=b.useCallback(m=>{f(m),o?.(m)},[o]),w=xh[h];return{selectedTargetSize:h,selectedTargetConfig:w,availableTargetSizes:g,selectTargetSize:v}}const x1=c.div`
  width: ${l=>l.$iconSize}px;
  height: ${l=>l.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,m1=c.div`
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
`,Fs=({size:l,iconSize:o=24,className:u})=>p.jsx(x1,{$iconSize:o,className:u,children:p.jsx(m1,{$iconSize:o,$targetSize:l})}),g1=c.div`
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
`,b1=c.div`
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
`,y1=c.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,v1=c.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,w1=c.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,S1=c.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,z1=c.button`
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
`,E1=c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,j1=c.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,T1=c.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,A1=c.button`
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
`,i0=({isOpen:l,selectedTargetSize:o,availableTargetSizes:u,onSelect:s,onClose:f})=>{const h=b.useRef(null),g=b.useRef({});b.useEffect(()=>{if(!l)return;const m=E=>{E.key==="Escape"&&f()},y=E=>{h.current&&!h.current.contains(E.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",y),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",y)}},[l,f]),b.useEffect(()=>{if(l){const m=g.current[o];m?m.focus():h.current?.querySelector("button[data-target-size]")?.focus()}},[l,o]);const v=m=>{s(m),f()},w=m=>{const y=m.target;if(!y.closest('[role="radio"]'))return;const E=y.getAttribute("data-target-size"),A=u.findIndex(U=>U.size===E);if(A===-1)return;let O=-1;switch(m.key){case"Enter":case" ":m.preventDefault(),v(E);return;case"ArrowDown":m.preventDefault(),O=(A+1)%u.length;break;case"ArrowUp":m.preventDefault(),O=(A-1+u.length)%u.length;break;default:return}if(O!==-1){const U=u[O].size;g.current[U]?.focus()}};return l?p.jsx(g1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:p.jsxs(b1,{ref:h,children:[p.jsxs(y1,{children:[p.jsx(v1,{id:"target-size-modal-title",children:"Select Target Size"}),p.jsx(A1,{onClick:f,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),p.jsx(w1,{children:p.jsx(S1,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:w,children:u.map(m=>p.jsxs(z1,{ref:y=>{g.current[m.size]=y},$isSelected:o===m.size,onClick:()=>v(m.size),"data-target-size":m.size,"data-testid":`target-size-option-${m.size}`,role:"radio","aria-checked":o===m.size,"aria-label":`Select ${m.displayName} target size. ${m.description}.`,title:`Select ${m.displayName} target size`,children:[p.jsx(Fs,{size:m.size,iconSize:40}),p.jsxs(E1,{children:[p.jsx(j1,{children:m.displayName}),p.jsx(T1,{children:m.description})]})]},m.size))})})]})}):null},k1=c.button`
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
`,M1=c.div`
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
`,D1=c.div`
  position: relative;
  display: flex;
  align-items: center;
`;b.memo(({currentEnd:l,onSelect:o,className:u,"data-testid":s})=>{const{selectedTargetSize:f,selectedTargetConfig:h,availableTargetSizes:g,selectTargetSize:v}=l0(l,o),[w,m]=b.useState(!1),y=()=>{m(!0)},E=()=>{m(!1)},A=O=>{v(O)};return p.jsxs(D1,{className:u,"data-testid":s,children:[p.jsxs(k1,{onClick:y,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${h.displayName}. Click to change target size.`,title:`Current: ${h.displayName} target`,"data-testid":"target-size-selector-button",children:[p.jsx(Fs,{size:f,iconSize:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:h.displayName}),p.jsx(M1,{"aria-hidden":"true"})]}),p.jsx(i0,{isOpen:w,selectedTargetSize:f,availableTargetSizes:g,onSelect:A,onClose:E})]})});function r0(){const{profilePictureUrl:l,profilePictureMetadata:o,isLoading:u,refreshProfilePicture:s}=Vs(),[f,h]=b.useState(null),[g,v]=b.useState(null),w=b.useCallback(async O=>{try{if(O.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(O.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await _t.uploadProfilePicture(O),await s(),g&&URL.revokeObjectURL(g),h(null),v(null),!0}catch($){const C=$;if(C.message?.includes("profile")||C.status===404){const _=URL.createObjectURL(O);return h(O),v(_),!0}else throw $}}catch{return!1}},[g,s]),m=b.useCallback(async()=>{try{return await _t.deleteProfilePicture(),await s(),!0}catch{return!1}},[s]),y=b.useCallback(async()=>{if(!f)return!1;try{return await _t.uploadProfilePicture(f),g&&URL.revokeObjectURL(g),h(null),v(null),await s(),!0}catch{return!1}},[f,g,s]),E=b.useCallback(()=>{g&&URL.revokeObjectURL(g),h(null),v(null)},[g]),A=g||l;return{profilePictureUrl:A,metadata:o,isLoading:u,hasProfilePicture:A!==null,hasTemporaryImage:f!==null,uploadProfilePicture:w,deleteProfilePicture:m,saveTemporaryImage:y,clearTemporaryImage:E}}const Wn=new Map;async function Ms(l,o){try{const u=Wn.get(l);if(u)return u;const s=await fetch(l,{headers:{"X-Session-Token":o}});if(!s.ok)return null;const f=await s.blob(),h=URL.createObjectURL(f);return Wn.set(l,h),h}catch{return null}}function o0(l){return Wn.get(l)}function Ds(l,o){Wn.set(l,o)}function R1(){Wn.forEach(l=>URL.revokeObjectURL(l)),Wn.clear()}const P2=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Ds,clearBlobUrlCache:R1,getCachedBlobUrl:o0,preloadImageToCache:Ms},Symbol.toStringTag,{value:"Module"})),O1=c.img`
  /* Inherit all styling from parent */
`,Ps=c.div`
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
`,C1=c(Ps)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,U1=c(Ps)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,Is=({src:l,alt:o,className:u,onError:s,sessionToken:f})=>{const[h,g]=b.useState(null),[v,w]=b.useState(!1),[m,y]=b.useState(!0),E=b.useRef(null),A=b.useRef("");return b.useEffect(()=>{if(!l){y(!1);return}const O=o0(l);if(O){g(O),w(!1),y(!1),A.current=l;return}return y(!0),w(!1),A.current=l,E.current&&E.current.abort(),E.current=new AbortController,(async()=>{try{const $=f||await Ua();if(!$)throw new Error("No session token available");const C=await fetch(l,{headers:{"X-Session-Token":$},signal:E.current?.signal});if(!C.ok)throw new Error(`HTTP ${C.status}`);const _=await C.blob(),H=URL.createObjectURL(_);Ds(l,H),g(H),w(!1),y(!1)}catch($){if($ instanceof Error&&$.name==="AbortError")return;try{const C=await fetch(l,{signal:E.current?.signal});if(!C.ok)throw new Error(`HTTP ${C.status}`);const _=await C.blob(),H=URL.createObjectURL(_);Ds(l,H),g(H),w(!1),y(!1)}catch(C){if(C instanceof Error&&C.name==="AbortError")return;Ua().then(_=>{}),w(!0),y(!1),s?.()}}})(),()=>{E.current&&E.current.abort()}},[l,f,s]),m?p.jsx(C1,{className:u,children:"Loading image..."}):v?p.jsx(U1,{className:u,children:"Failed to load image"}):h?p.jsx(O1,{src:h,alt:o,className:u}):p.jsx(Ps,{className:u,children:"No image available"})},N1=c.button`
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
`,_1=c.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,B1=c.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,L1=c(Is)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,$1=c.svg`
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
`;b.memo(ia.forwardRef(({onClick:l,className:o,"data-testid":u},s)=>{const{profile:f}=Ks(),{profilePictureUrl:h,hasProfilePicture:g}=r0(),[v,w]=b.useState(null),[m,y]=b.useState(!1);b.useEffect(()=>{const $=C=>{w(C.detail.profile)};return window.addEventListener("profileUpdated",$),()=>window.removeEventListener("profileUpdated",$)},[]),b.useEffect(()=>{y(!1)},[h]);const E=v||f,A=E!==null,O=$=>{const C=$.split(" ").filter(Boolean);return C.length===0?"":C.length===1?C[0][0].toUpperCase():(C[0][0]+C[C.length-1][0]).toUpperCase()},U=()=>g&&h&&!m?p.jsx(L1,{src:h,alt:"Profile Picture",onError:()=>{y(!0)}}):A&&E?.displayName?p.jsx(B1,{children:O(E.displayName)}):p.jsx(_1,{src:Nt("/images/silhouette.png"),alt:"Profile Silhouette"});return p.jsxs(N1,{ref:s,$hasProfile:A||g,onClick:l,className:o,"data-testid":u,"aria-label":A?"Edit profile":"Create profile",title:A?"Edit profile":"Create profile",children:[U(),p.jsx($1,{$hasProfile:A||g,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:p.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function u0(l,o,u){const{defaultDistance:s}=Js(),[f,h]=b.useState(s);b.useEffect(()=>{h(s)},[s]),b.useEffect(()=>{const m=y=>{const E=y.detail.profile;h(E.defaultDistance)};return window.addEventListener("profileUpdated",m),()=>window.removeEventListener("profileUpdated",m)},[]);const g=l?.arrows&&l.arrows.length>0&&l.distance?l.distance:u??f,v=js,w=b.useCallback(m=>{h(m),o?.(m)},[o]);return{selectedDistance:g,availableDistances:v,selectDistance:w}}const H1=c.div`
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
`,q1=c.div`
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
`,Y1=c.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,G1=c.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,X1=c.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,Q1=c.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,Z1=c.button`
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
`,V1=c.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,K1=c.button`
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
`,s0=({isOpen:l,selectedDistance:o,availableDistances:u,onSelect:s,onClose:f})=>{const h=b.useRef(null),g=b.useRef({});b.useEffect(()=>{if(!l)return;const m=E=>{E.key==="Escape"&&f()},y=E=>{h.current&&!h.current.contains(E.target)&&f()};return document.addEventListener("keydown",m),document.addEventListener("mousedown",y),()=>{document.removeEventListener("keydown",m),document.removeEventListener("mousedown",y)}},[l,f]),b.useEffect(()=>{if(l){const m=g.current[o.label];m&&m.focus()}},[l,o]);const v=m=>{s(m),f()},w=m=>{const y=m.target;if(!y.closest('[role="radio"]'))return;const E=y.getAttribute("data-distance"),A=u.findIndex($=>$.label===E);if(A===-1)return;let O=-1;const U=window.innerWidth<=768?2:3;switch(m.key){case"Enter":case" ":m.preventDefault(),v(u[A]);return;case"ArrowRight":m.preventDefault(),O=(A+1)%u.length;break;case"ArrowLeft":m.preventDefault(),O=(A-1+u.length)%u.length;break;case"ArrowDown":m.preventDefault(),O=A+U,O>=u.length&&(O=O%U,O>=u.length&&(O=u.length-1));break;case"ArrowUp":m.preventDefault(),O=A-U,O<0&&(O=Math.floor((u.length-1)/U)*U+A%U,O>=u.length&&(O=u.length-1));break;default:return}if(O!==-1){const $=u[O];g.current[$.label]?.focus()}};return l?p.jsx(H1,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:p.jsxs(q1,{ref:h,children:[p.jsxs(Y1,{children:[p.jsx(G1,{id:"distance-modal-title",children:"Select Distance"}),p.jsx(K1,{onClick:f,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),p.jsx(X1,{children:p.jsx(Q1,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:w,children:u.map(m=>p.jsx(Z1,{ref:y=>{g.current[m.label]=y},$isSelected:o.label===m.label,onClick:()=>v(m),"data-distance":m.label,role:"radio","aria-checked":o.label===m.label,"aria-label":`Select ${m.label}`,title:`Select ${m.label}`,children:p.jsx(V1,{children:m.label})},m.label))})})]})}):null},J1=c.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,W1=c.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,F1=c.div`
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
`,P1=c(Is)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,I1=c.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,ey=c.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,ms=c.button`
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
`,ty=c.input`
  display: none;
`,gs=c.div`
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
`,ay=c.div`
  font-size: 12px;
  color: #ef4444;
`,ny=c.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,ly=({className:l})=>{const{profilePictureUrl:o,hasProfilePicture:u,isLoading:s,uploadProfilePicture:f,deleteProfilePicture:h,saveTemporaryImage:g,hasTemporaryImage:v}=r0(),w=b.useRef(null),[m,y]=b.useState(null),[E,A]=b.useState(!1),O=b.useCallback(()=>{y("Failed to load profile picture")},[]);ia.useEffect(()=>{const _=async()=>{if(v)try{await g()}catch{}};if(v)return window.addEventListener("profileUpdated",_),()=>window.removeEventListener("profileUpdated",_)},[v,g]);const U=()=>{y(null),w.current?.click()},$=async _=>{const H=_.target.files?.[0];if(H){A(!0),y(null);try{await f(H)||y("Failed to upload profile picture")}catch(X){y(X instanceof Error?X.message:"Upload failed")}finally{A(!1),w.current&&(w.current.value="")}}},C=async()=>{A(!0),y(null);try{await h()||y("Failed to delete profile picture")}catch(_){y(_ instanceof Error?_.message:"Delete failed")}finally{A(!1)}};return p.jsxs(J1,{className:l,"data-testid":"profile-picture-upload",children:[p.jsx(F1,{"data-testid":"profile-picture-container",children:u&&o?p.jsx(P1,{src:o,alt:"Profile Picture",onError:O,"data-testid":"profile-picture-preview"}):p.jsx(I1,{"data-testid":"profile-picture-placeholder",children:"👤"})}),p.jsxs(W1,{children:[p.jsx(ey,{children:u?p.jsxs(p.Fragment,{children:[p.jsx(ms,{type:"button",$variant:"secondary",onClick:U,disabled:s||E,"data-testid":"change-photo-button",children:E?p.jsx(gs,{}):"Change"}),p.jsx(ms,{type:"button",$variant:"danger",onClick:C,disabled:s||E,"data-testid":"remove-photo-button",children:E?p.jsx(gs,{}):"Remove"})]}):p.jsx(ms,{type:"button",$variant:"primary",onClick:U,disabled:s||E,"data-testid":"add-photo-button",children:E?p.jsx(gs,{}):"Add Photo"})}),p.jsx(ny,{children:"Supports JPEG, PNG, WebP up to 5MB"}),m&&p.jsx(ay,{"data-testid":"upload-error",children:m})]}),p.jsx(ty,{ref:w,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:$})]})};function iy(){navigator.storage?.persist&&navigator.storage.persisted().then(l=>l?!0:navigator.storage.persist()).then(l=>{}).catch(l=>{})}const c0="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",d0=Ls.backupFormat,f0=1;class Cr extends Error{}const el=l=>typeof l=="object"&&l!==null&&!Array.isArray(l),Gr=l=>typeof l=="string",$t=l=>typeof l=="string"&&l.length>0,Se=l=>typeof l=="number"&&Number.isFinite(l),Jn=l=>Number.isInteger(l)&&l>=0,nn=l=>typeof l=="boolean",ry=l=>l===null||Se(l),mh=l=>l===void 0||Se(l),oy=l=>l==null||Gr(l),p0=l=>o=>typeof o=="string"&&l.includes(o),h0=p0(rg),x0=p0(og),m0=l=>typeof l=="string"&&/\d/.test(l),uy=l=>Number.isInteger(l)&&l>=0&&l<=10,Rs=l=>l===void 0||nn(l),gh=l=>l===void 0||Jn(l),sy=new Set([...Array.from({length:21},(l,o)=>o),25]),bh=l=>el(l)&&sy.has(l.segment)&&[0,1,2,3].includes(l.multiplier)&&l.segment===0==(l.multiplier===0)&&!(l.segment===25&&l.multiplier===3),cy=l=>l===void 0||bh(l)&&(l.aim===void 0||l.aim===null||bh(l.aim)&&l.aim.multiplier>0)&&Rs(l.edited),dy=l=>l===void 0||el(l)&&Se(l.scored)&&gh(l.remainingBefore)&&gh(l.remainingAfter)&&Rs(l.bust)&&Rs(l.checkout),fy=l=>l===void 0||el(l)&&(l.mode==="practice"||l.mode==="x01"&&(l.start===301||l.start===501)&&nn(l.doubleIn)&&nn(l.doubleOut)),g0=l=>typeof l=="string"&&/^data:[^,]*;base64,/.test(l),py={id:$t,display_name:Gr,default_bow_type:h0,default_distance:m0,default_target_size:x0,created_at:Se,updated_at:Se},hy={id:$t,start_time:Se,end_time:ry,total_score:Se,arrow_count:Jn,x_count:Jn,ten_count:Jn,average:Se,is_complete:nn,round_id:oy,created_at:Se,seq:Se},xy={id:$t,session_id:$t,end_number:Jn,end_total:Se,num_arrows:Jn,target_size:x0,distance:m0,bow_type:h0,created_at:Se,seq:Se},my={id:$t,end_id:$t,x_coord:Se,y_coord:Se,score:uy,is_x_ring:nn,is_miss:nn,hit_timestamp:Se,created_at:Se,seq:Se},gy={...hy,game:fy},by={...xy,visit:dy},yy={...my,score:l=>Number.isInteger(l)&&l>=0&&l<=60,dart:cy},vy={id:$t,dataUrl:g0,mimeType:Gr,fileSize:Se,width:Se,height:Se,createdAt:Se,updatedAt:Se},wy={id:$t,endId:$t,sessionId:$t,dataUrl:g0,mimeType:Gr,fileSize:Se,width:mh,height:mh,createdAt:Se,isSynced:l=>l===void 0||nn(l)};function Bt(l){throw new Cr(`This backup is damaged (${l}).`)}function ec(l,o,u){el(l)||Bt(`${u} is not a record`);for(const[s,f]of Object.entries(o))f(l[s])||Bt(`${u}.${s} is missing or invalid`);return l}function Ur(l,o,u){Array.isArray(l)||Bt(`${u} is missing`);const s=new Set;return l.map((f,h)=>{const g=ec(f,o,`${u}[${h}]`);return s.has(g.id)&&Bt(`${u}[${h}].id is a duplicate`),s.add(g.id),g})}function Sy(l){el(l)||Bt("data is missing");const o=l.user===null||l.user===void 0?null:ec(l.user,py,"user"),u=Ur(l.sessions,gy,"sessions"),s=Ur(l.ends,by,"ends"),f=Ur(l.arrows,yy,"arrows");f.forEach((v,w)=>{v.dart&&v.dart.segment*v.dart.multiplier!==v.score&&Bt(`arrows[${w}].score does not match its dart`)}),(!Number.isInteger(l.seq)||l.seq<1)&&Bt("seq is missing or invalid");const h=new Set(u.map(v=>v.id));s.forEach((v,w)=>{h.has(v.session_id)||Bt(`ends[${w}] refers to a missing session`)});const g=new Set(s.map(v=>v.id));return f.forEach((v,w)=>{g.has(v.end_id)||Bt(`arrows[${w}] refers to a missing end`)}),{user:o,sessions:u,ends:s,arrows:f,seq:l.seq}}function zy(l){const o=d0;let u;try{u=JSON.parse(l)}catch{throw new Cr("This file is not valid JSON.")}if(!el(u)||u.format!==o)throw new Cr("This file is not a Darts backup.");const{version:s}=u;if((typeof s!="number"||!Number.isInteger(s)||s<1)&&Bt("version is missing or invalid"),s>f0)throw new Cr("This backup was made by a newer version of the app. Update the app and try again.");const f=Sy(u.data),h=u.profilePicture===null||u.profilePicture===void 0?null:ec(u.profilePicture,vy,"profilePicture"),g=u.endPictures===void 0?[]:Ur(u.endPictures,wy,"endPictures");return{format:o,version:s,exportedAt:String(u.exportedAt??""),data:f,profilePicture:h,endPictures:g}}function Ey(l){return new Promise((o,u)=>{const s=new FileReader;s.onload=()=>o(String(s.result)),s.onerror=()=>u(s.error),s.readAsDataURL(l)})}async function jy(l){return(await fetch(l)).blob()}async function yh(l){const{blob:o,...u}=l;return{...u,dataUrl:await Ey(o)}}async function vh(l){const{dataUrl:o,...u}=l;return{...u,blob:await jy(o)}}async function Ty(){const[l,o,u]=await Promise.all([st().exportData(),sg(),cg()]);return{format:d0,version:f0,exportedAt:new Date().toISOString(),data:l,profilePicture:o?await yh(o):null,endPictures:await Promise.all(u.map(yh))}}async function Ay(){const l=await Ty(),o=new Blob([JSON.stringify(l)],{type:"application/json"}),u=URL.createObjectURL(o),s=document.createElement("a");s.href=u,s.download=`${Ls.backupFilePrefix}-${l.exportedAt.slice(0,10)}.json`,document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(u),1e4)}async function ky(l){let o,u;try{o=l.profilePicture?await vh(l.profilePicture):null,u=(await Promise.all(l.endPictures.map(vh))).map(s=>({...s,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await st().replaceData(l.data,[{kind:"attachment",key:"profilePicture",value:o}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await ug(u)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const My=c.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,Dy=c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,Ry=c.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,Oy=c.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,wh=c.button`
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
`,Cy=c.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${l=>l.$error?"#dc2626":"#047857"};
`;function b0(){const l=b.useRef(null),[o,u]=b.useState(!1),[s,f]=b.useState(null),h=async()=>{u(!0),f(null);try{await Ay(),f({message:"Backup file downloaded.",error:!1})}catch{f({message:"Export failed.",error:!0})}finally{u(!1)}},g=async v=>{f(null);let w;try{w=zy(await v.text())}catch(y){f({message:y instanceof Error?y.message:"Invalid file.",error:!0});return}const m=w.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${m} session${m===1?"":"s"})? Data not in the backup will be lost.`)){u(!0);try{await ky(w),window.location.reload()}catch(y){f({message:y instanceof Error?y.message:"Import failed.",error:!0}),u(!1)}}};return p.jsxs(My,{"data-testid":"local-data-section",children:[p.jsx(Dy,{children:"Your data"}),p.jsx(Ry,{children:c0}),p.jsxs(Oy,{children:[p.jsx(wh,{type:"button",onClick:h,disabled:o,"data-testid":"export-data-button",children:"Export data"}),p.jsx(wh,{type:"button",onClick:()=>l.current?.click(),disabled:o,"data-testid":"import-data-button",children:"Import data"}),p.jsx("input",{ref:l,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:v=>{const w=v.target.files?.[0];v.target.value="",w&&g(w)}})]}),s&&p.jsx(Cy,{$error:s.error,role:"status",children:s.message})]})}const Uy=c.div`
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
`,Ny=c.div`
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
`,_y=c.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,By=c.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Ly=c.button`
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
`,$y=c.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,Hy=c.div`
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
`,bs=c.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,qy=c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,Yy=c.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,Gy=c.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,Xy=c.input`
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
`,Qy=c.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,Zy=c.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,Vy=c.div`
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
`,Sh=c.button`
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
`,Ky=c.div`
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
`,Jy=c.div`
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
`,ys=c.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,vs=c.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,tc=c.button`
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
`,ac=c.div`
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
`,Wy=({selectedBowType:l,availableBowTypes:o,onSelect:u,"data-testid":s})=>{const[f,h]=b.useState(!1),g=o.find(v=>v.type===l);return p.jsxs("div",{"data-testid":s,children:[p.jsxs(tc,{type:"button",onClick:()=>h(!0),"aria-label":`Current bow type: ${g?.displayName}. Click to change bow type.`,title:`Current: ${g?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[p.jsx(Ws,{iconPath:g?.iconPath||Nt("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${g?.displayName} bow`,size:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g?.displayName}),p.jsx(ac,{"aria-hidden":"true"})]}),p.jsx(n0,{isOpen:f,selectedBowType:l,availableBowTypes:o,onSelect:u,onClose:()=>h(!1)})]})},Fy=({selectedDistance:l,availableDistances:o,onSelect:u,"data-testid":s})=>{const[f,h]=b.useState(!1),g=l?.label||"Select Distance";return p.jsxs("div",{"data-testid":s,children:[p.jsxs(tc,{type:"button",onClick:()=>h(!0),"aria-label":`Current distance: ${g}. Click to change distance.`,title:`Current: ${g}`,"data-testid":"distance-selector-button",children:[g,p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g}),p.jsx(ac,{"aria-hidden":"true"})]}),p.jsx(s0,{isOpen:f,selectedDistance:l,availableDistances:o,onSelect:u,onClose:()=>h(!1)})]})},Py=({selectedTargetSize:l,availableTargetSizes:o,onSelect:u,"data-testid":s})=>{const[f,h]=b.useState(!1),g=o.find(v=>v.size===l);return p.jsxs("div",{"data-testid":s,children:[p.jsxs(tc,{type:"button",onClick:()=>h(!0),"aria-label":`Current target size: ${g?.displayName}. Click to change target size.`,title:`Current: ${g?.displayName} target`,"data-testid":"target-size-selector-button",children:[p.jsx(Fs,{size:l,iconSize:28}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:g?.displayName}),p.jsx(ac,{"aria-hidden":"true"})]}),p.jsx(i0,{isOpen:f,selectedTargetSize:l,availableTargetSizes:o,onSelect:u,onClose:()=>h(!1)})]})};b.memo(({isOpen:l,onClose:o,triggerElementRef:u})=>{const s=b.useRef(null),f=b.useRef(null),h=b.useRef(null),g=b.useRef(null),{profile:v,saveProfile:w,validationErrors:m,validateDisplayName:y}=Ks(),{availableBowTypes:E,selectedBowType:A}=a0(),{availableDistances:O,selectedDistance:U}=u0(),{availableTargetSizes:$,selectedTargetSize:C}=l0(),[_,H]=b.useState({displayName:"",defaultBowType:A,defaultDistance:U,defaultTargetSize:C}),[X,V]=b.useState(!1),[F,P]=b.useState(!1),[ne,W]=b.useState(null);b.useEffect(()=>{l&&requestAnimationFrame(()=>{H({displayName:v?.displayName||"",defaultBowType:A,defaultDistance:U||O[0]||{value:18,label:"18m"},defaultTargetSize:C}),P(!1),W(null)})},[l,v,A,U,C,O]),b.useEffect(()=>{if(_.displayName.length>Kn)W(`Display name must be no more than ${Kn} characters`);else{const R=y(_.displayName);W(R)}},[_.displayName,y]),b.useEffect(()=>{!l&&u?.current&&u.current.focus()},[l,u]),b.useEffect(()=>{if(!l)return;const R={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=R.overflow,document.body.style.position=R.position,document.body.style.width=R.width}},[l]),b.useEffect(()=>{if(!l)return;const R=s.current?.querySelector("[data-modal-body]");if(!R)return;let q;const G=()=>{if(document.activeElement instanceof HTMLElement){const te=document.activeElement.tagName.toLowerCase();(te==="input"||te==="textarea")&&(clearTimeout(q),q=setTimeout(()=>{document.activeElement.blur()},100))}};return R.addEventListener("scroll",G,{passive:!0}),()=>{R.removeEventListener("scroll",G),clearTimeout(q)}},[l]),b.useEffect(()=>{if(!l)return;const R=G=>{if(G.key==="Escape"){o();return}if(G.key==="Tab"){const te=s.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(te&&te.length>0){const de=te[0],Re=te[te.length-1];G.shiftKey&&document.activeElement===de?(G.preventDefault(),Re.focus()):!G.shiftKey&&document.activeElement===Re&&(G.preventDefault(),de.focus())}}},q=G=>{s.current&&!s.current.contains(G.target)&&o()};return document.addEventListener("keydown",R),document.addEventListener("mousedown",q),()=>{document.removeEventListener("keydown",R),document.removeEventListener("mousedown",q)}},[l,o]),b.useEffect(()=>{l&&g.current&&requestAnimationFrame(()=>{g.current?.focus()})},[l]);const le=b.useCallback((R,q)=>{H(G=>{const te={...G,[R]:q};return P(!0),te})},[]),ye=async R=>{R.preventDefault(),V(!0);try{await w(_)&&(P(!1),o(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{V(!1)}},Te=()=>{o()},we=ne||m.displayName,qt=_.displayName.length>Kn,Ie=F&&!X&&!qt;return l?p.jsx(Uy,{$isOpen:l,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:p.jsxs(Ny,{ref:s,"data-testid":"profile-modal",children:[p.jsxs(_y,{children:[p.jsx(By,{id:"profile-modal-title",children:"Edit Profile"}),p.jsx(Ly,{ref:g,onClick:o,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),p.jsxs($y,{onSubmit:ye,children:[p.jsxs(Hy,{"data-modal-body":!0,children:[p.jsx(bs,{children:p.jsx(ly,{})}),p.jsx(bs,{children:p.jsxs(Yy,{children:[p.jsx(Gy,{htmlFor:"displayName",children:"Name"}),p.jsx(Xy,{ref:f,id:"displayName",type:"text",value:_.displayName,onChange:R=>le("displayName",R.target.value),placeholder:"Enter your name",maxLength:Kn+10,$hasError:!!we,"aria-describedby":we?"displayName-error":void 0}),we&&p.jsxs(Qy,{id:"displayName-error",role:"alert",children:[p.jsx(Zy,{children:"⚠"}),we]})]})}),p.jsxs(bs,{children:[p.jsx(qy,{children:"Archery Preferences"}),p.jsxs(Jy,{children:[p.jsxs(vs,{children:[p.jsx(Wy,{selectedBowType:_.defaultBowType,availableBowTypes:E,onSelect:R=>le("defaultBowType",R),"data-testid":"profile-bow-type-selector"}),p.jsx(ys,{children:"Bow Type"})]}),p.jsxs(vs,{children:[p.jsx(Fy,{selectedDistance:_.defaultDistance,availableDistances:O,onSelect:R=>le("defaultDistance",R),"data-testid":"profile-distance-selector"}),p.jsx(ys,{children:"Distance"})]}),p.jsxs(vs,{children:[p.jsx(Py,{selectedTargetSize:_.defaultTargetSize,availableTargetSizes:$,onSelect:R=>le("defaultTargetSize",R),"data-testid":"profile-target-size-selector"}),p.jsx(ys,{children:"Target Size"})]})]})]}),p.jsx(b0,{})]}),p.jsxs(Vy,{"data-testid":"profile-modal-footer",children:[p.jsx(Sh,{ref:h,type:"submit",$variant:"primary",disabled:!Ie,"aria-label":"Save",title:"Save",children:X?p.jsx(Ky,{}):p.jsx("span",{style:{color:"#10b981"},children:"✓"})}),p.jsxs(Sh,{type:"button",$variant:"secondary",onClick:Te,disabled:X,"aria-label":"Cancel",title:"Cancel",children:[p.jsx("span",{style:{color:"#ef4444"},children:"✕"}),p.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});c.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;c.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;c.div`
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
`;c.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;c.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`;c.select`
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
`;c.input`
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
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;c.button`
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
`;c.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;c.div`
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
`;c.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`;c.div`
  font-size: 36px;
  font-weight: 700;
  color: ${l=>l.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;c.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;c.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;c.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`;c.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`;c.span`
  font-weight: 600;
  color: #1f2937;
`;c.div`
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
`;c.svg`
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
`;c.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;c.circle`
  stroke: ${l=>l.$isMiss?"#9ca3af":l.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${l=>l.$isMiss?"#6b7280":l.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${l=>l.$isMiss?.7:.9};
`;c.text`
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
`;c.circle`
  fill: none;
  stroke: ${Bh.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`;c.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;c.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`;c.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`;c.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`;c.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`;c.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${l=>{switch(l.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${l=>{switch(l.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`;c.div`
  margin-top: 4px;
`;c.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;c.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`;c.div`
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
`;c.div`
  position: relative;
`;c.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`;c.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`;c.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`;c.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`;c.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`;c.div`
  margin-bottom: 20px;
`;c.select`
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
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;c.div`
  display: flex;
  flex-direction: column;
`;c.div`
  display: flex;
  flex-direction: column;
`;c.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`;c.div`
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
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;c.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;c.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`;c.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`;c.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`;c.div`
  width: ${l=>l.$width}%;
  height: 100%;
  background: ${l=>l.$color};
`;c.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`;c.table`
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
`;c.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;c.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;c.table`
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
`;c.tr`
  cursor: pointer;

  &:hover,
  &:focus {
    background: #eff6ff;
    outline: none;
  }
`;c.span`
  color: #9ca3af;
  font-size: 12px;
`;c.div`
  text-align: center;
  padding: 32px 16px;
  color: #6b7280;
  font-size: 14px;
`;c.div`
  font-size: 12px;
  color: #1d4ed8;
`;c.span`
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
`;c.button`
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
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.table`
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
`;c.p`
  font-size: 14px;
  color: #1f2937;
  margin: 12px 0 0 0;
`;c.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;c.button`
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
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.div`
  font-size: 14px;
  color: #1d4ed8;
  margin: -4px 0 12px 0;
`;c.div`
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
`;c.table`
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
`;c.div`
  text-align: center;
  padding: 40px 16px;
  color: #6b7280;
`;c.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 16px 0 8px 0;
`;c.table`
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
`;c.button`
  background: none;
  border: none;
  /* The tap area fills the row's height (the cell's padding), so it is
     finger-sized without taking room or overlapping the next row's link */
  padding: 8px 0;
  margin: -8px 0;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
`;c.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;c.div`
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
`;c.div`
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
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;c.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;c.button`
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
`;c.div`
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
`;c.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`;c.div`
  padding: 40px 20px;
  text-align: center;
`;c.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`;c.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;c.button`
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
`;c.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
`;c.button`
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
`;c.button`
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
`;class Iy{constructor(){yt(this,"listeners",new Set);yt(this,"_isOnline",$s);yt(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});yt(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(o){return this.listeners.add(o),()=>{this.listeners.delete(o)}}notifyListeners(o){this.listeners.forEach(u=>{try{u(o)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const tn=new Iy;function ev(){const[l,o]=ia.useState(tn.isOnline);return ia.useEffect(()=>tn.addListener(o),[]),l}function tv(l,o){return o?l.sessionToken&&l.sessionToken!==o?{action:"drop",reason:"token-mismatch"}:!l.sessionToken&&l.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:l.sessionToken??o}:{action:"defer"}}function av(l){return{"Content-Type":"application/json","X-Session-Token":l}}const zh=5,nv=1e3,lv=6e4;class iv{constructor(){yt(this,"listeners",new Set);yt(this,"isSyncing",!1);yt(this,"pendingCount",0);yt(this,"lastSyncTime");yt(this,"lastError");yt(this,"syncIntervalId");yt(this,"handleNetworkChange",o=>{o&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});tn.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{tn.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const o=await us();this.pendingCount=o.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(o){return this.listeners.add(o),o(this.getStatus()),()=>{this.listeners.delete(o)}}notifyListeners(){const o=this.getStatus();this.listeners.forEach(u=>{try{u(o)}catch{}})}async syncAll(){if(!this.isSyncing&&tn.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const o=await us();if(o.length===0)return;const u=o.sort((s,f)=>s.timestamp-f.timestamp);for(const s of u)await this.syncItem(s);this.lastSyncTime=Date.now()}catch(o){this.lastError=o instanceof Error?o.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(o){const u=dg(o);try{const s=await Ua(),f=tv(u,s);if(f.action==="defer")return;if(f.action==="drop"){await Il(u.id);return}if(u.type==="upload-picture")await this.syncPictureUpload(u,f.token);else{const h=await fetch(u.endpoint,{method:u.method,headers:av(f.token),body:JSON.stringify(u.data)});if(!h.ok){if(h.status===401||h.status===403){const g=await h.json().catch(()=>({}));if(g.code!=="ORIGIN_NOT_ALLOWED"&&(g.code==="SESSION_NOT_FOUND"||g.error?.includes("expired")||g.error?.includes("invalid"))){await Il(u.id);return}}throw new Error(`HTTP ${h.status}: ${h.statusText}`)}await Il(u.id)}}catch(s){if(u.retryCount+=1,u.lastError=s instanceof Error?s.message:"Unknown error",u.retryCount>=zh)await eh(u);else{const f=Math.min(nv*Math.pow(2,u.retryCount),lv);await eh(u),await new Promise(h=>setTimeout(h,f))}}}async syncPictureUpload(o,u){try{const s=o.data,{pictureId:f,sessionId:h,endId:g}=s,v=await fg(f);if(!v)throw new Error(`Picture ${f} not found in offline storage`);if(!v.blob)throw new Error(`Picture ${f} has no blob data`);const w=new FormData,m=new File([v.blob],`picture_${f}.jpg`,{type:v.mimeType});w.append("endPicture",m);const y=await fetch(o.endpoint,{method:"POST",headers:{"X-Session-Token":u},body:w});if(!y.ok){const A=await y.text();throw new Error(`HTTP ${y.status}: ${y.statusText} - ${A}`)}const E=await y.json();await pg(f),await Il(o.id)}catch(s){throw s}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const o=await us();for(const u of o)u.retryCount>=zh&&await Il(u.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const Os=new iv;function rv(){const[l,o]=ia.useState(Os.getStatus());return ia.useEffect(()=>Os.addListener(o),[]),l}function ov(){return Os.triggerSync()}c.div`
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
`;c.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
`;c.select`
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
`;c.span`
  strong {
    color: #1f2937;
  }
`;c.span`
  font-weight: 600;
  color: ${l=>l.$ahead===null?"#6b7280":l.$ahead?"#059669":"#dc2626"};
`;c.div`
  font-weight: 600;
  color: #1d4ed8;
`;c.div`
  font-size: 12px;
  color: #6b7280;
`;const ln="(orientation: landscape) and (max-height: 500px)",y0=Bs`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
`,uv=Bs`
  @media ${ln} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`,v0=l=>Bs`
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
`,sv=v0(ln),w0=Ls.localNoteDismissedKey,ui="--local-note-space",cv=8,dv=c.div`
  position: fixed;
  left: 50%;
  bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 900;
  max-width: min(92vw, 420px);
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
`,fv=c.button`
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
`;function pv(){try{return localStorage.getItem(w0)==="1"}catch{return!1}}function hv(){const[l,o]=b.useState(pv),u=b.useRef(null);if(b.useLayoutEffect(()=>{const f=u.current;if(!f)return;const h=document.documentElement,g=()=>{const w=window.innerHeight-f.getBoundingClientRect().top+cv;h.style.setProperty(ui,`${Math.max(0,Math.ceil(w))}px`)};g(),window.addEventListener("resize",g);const v=typeof ResizeObserver>"u"?null:new ResizeObserver(g);return v?.observe(f),()=>{window.removeEventListener("resize",g),v?.disconnect(),h.style.removeProperty(ui)}},[l]),l)return null;const s=()=>{try{localStorage.setItem(w0,"1")}catch{}o(!0)};return p.jsxs(dv,{ref:u,role:"note","data-testid":"local-mode-note",children:[p.jsx("span",{children:c0}),p.jsx(fv,{type:"button",onClick:s,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const xv=c.button`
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
`,mv=c.div`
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
`,gv=c.div`
  position: relative;
  display: flex;
  align-items: center;
`;b.memo(({currentEnd:l,onSelect:o,fixedDistance:u,className:s,"data-testid":f})=>{const{selectedDistance:h,availableDistances:g,selectDistance:v}=u0(l,o,u),[w,m]=b.useState(!1),y=()=>{m(!0)},E=()=>{m(!1)},A=async O=>{await v(O)};return p.jsxs(gv,{className:s,"data-testid":f,children:[p.jsxs(xv,{onClick:y,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${h.label}. Click to change distance.`,title:`Current: ${h.label}`,"data-testid":"distance-selector-button",children:[h.label,p.jsx(mv,{"aria-hidden":"true"})]}),p.jsx(s0,{isOpen:w,selectedDistance:h,availableDistances:g,onSelect:A,onClose:E})]})});function Eh(){return!$s}const bv=(l,o)=>{const[u,s]=b.useState([]),[f,h]=b.useState(!1),[g,v]=b.useState(null),w=b.useRef(new Set),m=b.useCallback(async()=>{if(!(!l||!o)){h(!0),v(null);try{const O=(await hg(o)).map($=>{const C=URL.createObjectURL($.blob);return w.current.add(C),{id:$.id,endId:$.endId,mimeType:$.mimeType,fileSize:$.fileSize,width:$.width||0,height:$.height||0,url:C,createdAt:$.createdAt,updatedAt:$.createdAt}});s(O);const U=Eh()}catch(A){const O=A instanceof Error?A.message:"Failed to fetch end pictures";v(O)}finally{h(!1)}}},[l,o]),y=b.useCallback(async A=>{if(!l||!o)return v("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(A.type.toLowerCase())){const U=`Invalid file type: ${A.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return v(U),!1}try{const U=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let $,C;try{const F=await createImageBitmap(A);$=F.width,C=F.height,F.close()}catch{}const _={id:U,endId:o,sessionId:l,blob:A,mimeType:A.type,fileSize:A.size,width:$,height:C,createdAt:Date.now(),isSynced:!1};await mg(_);const H=URL.createObjectURL(A);w.current.add(H);const X={id:U,endId:o,mimeType:A.type,fileSize:A.size,width:$||0,height:C||0,url:H,createdAt:_.createdAt,updatedAt:_.createdAt};s(F=>[...F,X]);const V=Eh();return!0}catch(U){const $=U instanceof Error?U.message:"Upload failed";return v($),!1}},[l,o]),E=b.useCallback(async A=>{const O=await Ua();if(!O||!l||!o)return v("Missing authentication or session/end information"),!1;try{const $=await(await fetch(`${xg}/sessions/${l}/ends/${o}/pictures/${A}`,{method:"DELETE",headers:{"X-Session-Token":O}})).json();if(!$.success)throw new Error($.error||"Failed to delete picture");return s(C=>{const _=C.find(H=>H.id===A);return _&&_.url.startsWith("blob:")&&(URL.revokeObjectURL(_.url),w.current.delete(_.url)),C.filter(H=>H.id!==A)}),!0}catch(U){const $=U instanceof Error?U.message:"Delete failed";return v($),!1}},[l,o]);return b.useEffect(()=>{m()},[m]),b.useEffect(()=>{const A=w.current;return()=>{A.forEach(O=>{O.startsWith("blob:")&&URL.revokeObjectURL(O)}),A.clear()}},[]),{pictures:u,isLoading:f,error:g,uploadEndPicture:y,deleteEndPicture:E,refetch:m}},S0=({title:l,subtitle:o,showSpinner:u=!1})=>p.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[u&&p.jsxs(p.Fragment,{children:[p.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),p.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),p.jsxs("div",{style:{textAlign:"center"},children:[p.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:l}),o&&p.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:o})]})]}),yv=c.div`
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
`,vv=c.div`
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
`;c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;c.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;c.div`
  font-size: 14px;
  color: #6b7280;
`;c.div`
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
`;c.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;const _r=`${ln}, (orientation: landscape) and (min-aspect-ratio: 6/5)`;c(yv)`
  ${y0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${ui}, 0px));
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
  @media ${_r} {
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
`;c(vv)`
  flex: none;
  grid-area: header;
  position: relative;

  @media ${ln} {
    padding: 8px 12px;
    gap: 8px;
  }
`;c.a`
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

  @media ${ln} {
    top: 8px;
    right: 12px;
  }
`;c.div`
  ${v0(_r)}

  @media ${_r} {
    height: calc(100dvh - var(--pad-y) - var(--pad-bottom));
  }
`;c.div`
  grid-area: round;
  min-width: 0;
`;c.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;c.div`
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
`;c.button`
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
`;c.div`
  display: flex;
  align-items: center;
`;c.button`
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
`;c.input`
  display: none;
`;c.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`;c.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;c.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;c(Is)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`;c.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`;c.div`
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
`;c.div`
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
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`;c.div`
  width: min(100%, calc(90dvh - 150px));
`;c.div`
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
`;c.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 8px
    max(8px, env(safe-area-inset-bottom, 0px), var(${ui}, 0px));
  overflow-y: auto;
  background: #f8f9fa;
`;c.div`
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

  @media ${_r} {
    flex-direction: row;
  }
`;c.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`;c.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`;c.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;c.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
`;c.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
`;c.div`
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
`;c.button`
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
`;c.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;c.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  margin-bottom: 24px;
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;c.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;c.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;c.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;c.span`
  color: #9ca3af;
  font-style: italic;
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  margin-bottom: 24px;
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;c.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;c.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;c.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;c.span`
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
`;c.span`
  color: #9ca3af;
  font-style: italic;
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  margin-bottom: 24px;
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;c.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;c.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;c.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;c.span`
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
`;c.span`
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
`;c.div`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  text-align: center;
`;c.div`
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: bold;
  color: #374151;
`;c.span`
  color: #9ca3af;
  font-style: italic;
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  margin-bottom: 24px;
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;c.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;c.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;c.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;c.span`
  color: #9ca3af;
  font-style: italic;
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 700px;
  width: 90%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;c.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;c.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;c.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;c.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;c.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;c.span`
  color: #9ca3af;
  font-style: italic;
`;c.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  min-height: 200px;
`;c.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;c.div`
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
`;c.div`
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
`;c.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;c.div`
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;c.span`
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
`;c.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  margin-top: 8px;
`;c.button`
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
`;c.button`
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
`;c.div`
  width: 70px;
  height: 70px;
`;c.span`
  font-size: 10px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
`;c.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;c.div`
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
`;c.button`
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
`;c.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;c.button`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;c.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;c.input`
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
`;c.select`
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
`;c.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;c.button`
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
`;c.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;c.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;c.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.span`
  font-size: 14px;
  color: #6b7280;
`;c.table`
  width: 100%;
  border-collapse: collapse;
`;c.thead`
  background: #f9fafb;
`;c.tbody``;c.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;c.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;c.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;c.span`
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
`;c.button`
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
`;c.button`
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
`;c.div`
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
`;c.button`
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
`;c.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;c.div`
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
`;c.span`
  font-size: 14px;
  color: #6b7280;
`;c.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;c.button`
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
`;c.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;c.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;c.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;c.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;c.div`
  @media (max-width: 768px) {
    display: none;
  }
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;c.div`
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
`;c.button`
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
`;c.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;c.button`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;c.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;c.input`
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
`;c.select`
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
`;c.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;c.button`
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
`;c.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;c.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;c.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.span`
  font-size: 14px;
  color: #6b7280;
`;c.table`
  width: 100%;
  border-collapse: collapse;
`;c.thead`
  background: #f9fafb;
`;c.tbody``;c.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;c.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;c.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;c.span`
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
`;c.div`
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
`;c.span`
  font-size: 14px;
  color: #6b7280;
`;c.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;c.button`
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
`;c.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;c.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;c.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;c.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;c.div`
  @media (max-width: 768px) {
    display: none;
  }
`;c.div`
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
`;c.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;c.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;c.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;c.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;c.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
`;c.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;c.div`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
`;c.button`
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
`;c.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;c.th`
  text-align: left;
  padding: 12px;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  color: #6b7280;
  font-weight: 600;
`;c.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2937;
`;c.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;

  ${l=>{switch(l.$variant){case"success":return"background: #d1fae5; color: #065f46;";case"warning":return"background: #fef3c7; color: #92400e;";case"error":return"background: #fee2e2; color: #991b1b;"}}}
`;c.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
`;c.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 60px;
`;c.div`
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
`;c.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;c.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${l=>{switch(l.$status){case"online":return"#10b981";case"offline":return"#ef4444";case"checking":return"#f59e0b"}}};
  box-shadow: 0 0 8px
    ${l=>{switch(l.$status){case"online":return"rgba(16, 185, 129, 0.6)";case"offline":return"rgba(239, 68, 68, 0.6)";case"checking":return"rgba(245, 158, 11, 0.6)"}}};
`;c.nav`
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
`;c.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;c.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;c.span`
  background: #ef4444;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;c.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;c.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;c.button`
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
`;c.button`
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
`;c.button`
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #374151;

  @media (max-width: 768px) {
    display: block;
  }
`;c.div`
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
`;c.div`
  width: 280px;
  height: 100%;
  background: white;
  padding: 20px;
  box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
`;c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;c.h2`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;c.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #6b7280;
`;c.button`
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
`;c.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin: 20px;
`;c.div`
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
`;c.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  margin: 20px;
`;c.h3`
  font-size: 18px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;c.input`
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
`;c.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;const wv=Nh`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,Sv=Nh`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,zv=c.div`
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
  animation: ${l=>l.$isExiting?Sv:wv} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,Ev=c.span`
  font-size: 16px;
  color: white;
`,jv=({message:l,isVisible:o,onClose:u,duration:s=1e3})=>{const[f,h]=b.useState(!1);return b.useEffect(()=>{if(o){h(!1);const g=setTimeout(()=>{h(!0),setTimeout(u,300)},s);return()=>clearTimeout(g)}},[o,s,u]),o?p.jsxs(zv,{$isVisible:o,$isExiting:f,"data-testid":"toast-notification",children:[p.jsx(Ev,{children:"✓"}),l]}):null};function Tv(){const l=ev(),o=rv(),[u,s]=ia.useState(!1);ia.useEffect(()=>{if(o.pendingCount>0||o.isSyncing)s(!0);else{const h=setTimeout(()=>s(!1),3e3);return()=>clearTimeout(h)}},[o.pendingCount,o.isSyncing]);const f=()=>{ov()};return l&&!u?null:p.jsxs("div",{className:"offline-indicator",children:[!l&&p.jsxs("div",{className:"network-status offline",children:[p.jsx("span",{className:"status-icon",children:"⚠️"}),p.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),u&&p.jsxs("div",{className:`sync-status ${o.isSyncing?"syncing":o.lastError?"error":"pending"}`,children:[o.isSyncing&&p.jsxs(p.Fragment,{children:[p.jsx("span",{className:"sync-icon spinning",children:"🔄"}),p.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!o.isSyncing&&o.pendingCount>0&&p.jsxs(p.Fragment,{children:[p.jsx("span",{className:"sync-icon",children:"📤"}),p.jsxs("span",{className:"sync-text",children:[o.pendingCount," item",o.pendingCount!==1?"s":""," pending sync"]}),l&&p.jsx("button",{className:"retry-button",onClick:f,"aria-label":"Retry sync",children:"Retry"})]}),!o.isSyncing&&o.pendingCount===0&&o.lastSyncTime&&p.jsxs(p.Fragment,{children:[p.jsx("span",{className:"sync-icon",children:"✅"}),p.jsx("span",{className:"sync-text",children:"All data synced"})]}),o.lastError&&p.jsxs("span",{className:"sync-error",title:o.lastError,children:["Error: ",o.lastError]})]})]})}function jh(l){return l.url}function Av(){const[l,o]=b.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});b.useEffect(()=>{let f=!0;const h=async v=>{if(tn.isOnline)try{performance.mark("init-data-fetch-start");const[w,m]=await Promise.allSettled([_t.getProfile(),_t.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!f)return;if(w.status==="rejected"){const O=w.reason;if(O instanceof Error&&(O.message.includes("401")||O.message.includes("Unauthorized")||O.message.includes("Invalid session token")||O.message.toLowerCase().includes("invalid token"))){gg(),f&&o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const y=w.status==="fulfilled"&&w.value?{...w.value,createdAt:w.value.createdAt||Date.now(),updatedAt:w.value.updatedAt||Date.now()}:null,E=m.status==="fulfilled"&&m.value?m.value:null,A=E?jh(E):null;if(!f)return;o({isInitialized:!0,isLoading:!1,profile:y,profilePictureUrl:A,profilePictureMetadata:E,sessionToken:v}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),A&&v&&Ms(A,v).catch(O=>{})}catch{if(!f)return;o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:v})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const v=await Ua();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),f&&(o({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:v}),tn.isOnline&&(v?h(v).catch(w=>{}):_t.getProfile().then(async()=>{const w=await Ua();w&&f&&await h(w)}).catch(w=>{})))})(),()=>{f=!1}},[]);const u=b.useCallback(async()=>{try{const f=await _t.getProfile();if(f){const h={...f,createdAt:f.createdAt||Date.now(),updatedAt:f.updatedAt||Date.now()};o(g=>({...g,profile:h}))}else o(h=>({...h,profile:null}))}catch{o(h=>({...h,profile:null}))}},[]),s=b.useCallback(async()=>{try{const f=await _t.getProfilePictureMetadata();if(f){const h=jh(f);o(v=>({...v,profilePictureUrl:h,profilePictureMetadata:f}));const g=await Ua();g&&Ms(h,g).catch(v=>{})}else o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}catch{o(h=>({...h,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...l,refreshProfile:u,refreshProfilePicture:s}}function kv({children:l}){const o=Av();return p.jsx(t0.Provider,{value:o,children:l})}const ee={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},nc=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],Ze=25,Mv={segment:0,multiplier:0,score:0,isMiss:!0};function Zn(l,o){return{segment:l,multiplier:o,score:l*o,isMiss:!1}}function z0(l,o){return(Math.atan2(l,-o)*180/Math.PI+360)%360}function lc(l,o){const u=Math.hypot(l,o);if(u<=ee.innerBull)return Zn(Ze,2);if(u<=ee.outerBull)return Zn(Ze,1);if(u>ee.doubleOuter)return Mv;const s=Math.floor((z0(l,o)+9)%360/18)%20,f=nc[s];return u<ee.trebleInner?Zn(f,1):u<=ee.trebleOuter?Zn(f,3):u<ee.doubleInner?Zn(f,1):Zn(f,2)}function an(l){return l.multiplier===0||l.segment===0?"Miss":l.segment===Ze?l.multiplier===2?"Bull":"25":l.multiplier===3?`T${l.segment}`:l.multiplier===2?`D${l.segment}`:String(l.segment)}function E0(l){const o=nc.indexOf(l);if(o<0)throw new Error(`No segment ${l}`);return o*18}function Dv(l){return l.segment===Ze?l.multiplier===2?[0,ee.innerBull]:[ee.innerBull,ee.outerBull]:l.multiplier===3?[ee.trebleInner,ee.trebleOuter]:l.multiplier===2?[ee.doubleInner,ee.doubleOuter]:[ee.trebleOuter,ee.doubleInner]}function li(l,o){const u=o*Math.PI/180;return{x:l*Math.sin(u),y:-l*Math.cos(u)}}function j0(l){if(l.segment===Ze||l.segment===0)return{x:0,y:0};const[o,u]=Dv(l);return li((o+u)/2,E0(l.segment))}function Rv(l,o,u){const s=lc(l,o);if(s.segment===u.segment&&s.multiplier===u.multiplier)return{x:l,y:o};const f=Math.hypot(l,o),h=z0(l,o),g=.05,v=(O,U,$)=>Math.min(Math.max(O,U+g),$-g);if(u.multiplier===0||u.segment===0)return li(ee.doubleOuter+1,h);if(u.segment===Ze){const[O,U]=u.multiplier===2?[0,ee.innerBull]:[ee.innerBull,ee.outerBull];return li(v(f,O,U),h)}const w=E0(u.segment),m=(h-w+540)%360-180,y=w+Math.min(Math.max(m,-8.5),8.5);if(u.multiplier===1){const O=v(f,ee.outerBull,ee.trebleInner),U=v(f,ee.trebleOuter,ee.doubleInner);return li(Math.abs(O-f)<=Math.abs(U-f)?O:U,y)}const[E,A]=u.multiplier===3?[ee.trebleInner,ee.trebleOuter]:[ee.doubleInner,ee.doubleOuter];return li(v(f,E,A),y)}const Ut={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},vt=ee.radius;function ni(l,o){const u=o*Math.PI/180;return`${(l*Math.sin(u)).toFixed(4)} ${(-l*Math.cos(u)).toFixed(4)}`}function Ov(l,o,u,s){return`M${ni(l,u)} L${ni(o,u)} A${o} ${o} 0 0 1 ${ni(o,s)} L${ni(l,s)} A${l} ${l} 0 0 0 ${ni(l,u)} Z`}function Th(l){const o=ee.doubleOuter+2.7,u=l*Math.PI/180;return{x:o*Math.sin(u),y:-o*Math.cos(u)}}const Cv=[{r0:ee.outerBull,r1:ee.trebleInner,scoring:!1,name:"s"},{r0:ee.trebleInner,r1:ee.trebleOuter,scoring:!0,name:"t"},{r0:ee.trebleOuter,r1:ee.doubleInner,scoring:!1,name:"s"},{r0:ee.doubleInner,r1:ee.doubleOuter,scoring:!0,name:"d"}],Uv=ia.memo(function(){return p.jsxs("g",{children:[p.jsx("circle",{r:vt,fill:Ut.surround}),nc.map((o,u)=>{const s=u*18-9,f=u*18+9,h=u%2===0;return p.jsxs("g",{children:[Cv.map(({r0:g,r1:v,scoring:w,name:m})=>p.jsx("path",{d:Ov(g,v,s,f),fill:w?h?Ut.red:Ut.green:h?Ut.black:Ut.cream,stroke:Ut.wire,strokeWidth:.05},`${m}${g}`)),p.jsx("text",{x:Th(u*18).x,y:Th(u*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:o})]},o)}),p.jsx("circle",{r:ee.outerBull,fill:Ut.green,stroke:Ut.wire,strokeWidth:.05}),p.jsx("circle",{r:ee.innerBull,fill:Ut.red,stroke:Ut.wire,strokeWidth:.05})]})}),Nv=({darts:l,aim:o,onThrow:u,disabled:s})=>{const f=b.useRef(null),h=b.useCallback(v=>{if(s||!u||!f.current)return;const w=f.current.getScreenCTM();if(!w)return;const m=new DOMPoint(v.clientX,v.clientY).matrixTransform(w.inverse());Math.abs(m.x)>vt||Math.abs(m.y)>vt||u(m.x,m.y)},[s,u]),g=b.useMemo(()=>o?j0(o):null,[o]);return p.jsx("svg",{ref:f,"data-testid":"dartboard","data-board-radius-cm":vt,viewBox:`${-vt} ${-vt} ${2*vt} ${2*vt}`,onClick:h,style:{touchAction:"manipulation",display:"block",width:"100%",height:"100%",minWidth:0,minHeight:0},role:"img","aria-label":"Dartboard",children:p.jsxs("g",{style:{cursor:s?"default":"crosshair"},children:[p.jsx("rect",{x:-vt,y:-vt,width:2*vt,height:2*vt,fill:"transparent"}),p.jsx(Uv,{}),g&&o&&p.jsxs("g",{"data-testid":"aim-marker","aria-label":`Aiming at ${an(o)}`,children:[p.jsx("circle",{cx:g.x,cy:g.y,r:.9,fill:"none",stroke:"#facc15",strokeWidth:.18}),p.jsx("path",{d:`M${g.x-1.4} ${g.y} H${g.x+1.4} M${g.x} ${g.y-1.4} V${g.y+1.4}`,stroke:"#facc15",strokeWidth:.12})]}),l.map((v,w)=>{const m=w===l.length-1;return p.jsx("g",{"data-testid":"dart-marker","data-label":v.label,children:p.jsx("circle",{cx:v.x,cy:v.y,r:m?.55:.45,fill:m?"#3b82f6":"#60a5fa",stroke:"#ffffff",strokeWidth:.15})},v.id)})]})})},_v=c.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,Bv=c.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`,Lv=c.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`,ws=c.div`
  display: flex;
  gap: 6px;
`,$v=c.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`,Vn=c.button`
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid ${l=>l.$active?"#14532d":"#d1d5db"};
  background: ${l=>l.$active?"#14532d":"#f9fafb"};
  color: ${l=>l.$active?"#ffffff":"#1f2937"};
  cursor: pointer;
`,Hv=c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`,qv=c.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`,Yv=[{value:1,label:"Single"},{value:2,label:"Double"},{value:3,label:"Treble"}],Ah=({title:l,initial:o,allowMiss:u,onPick:s,onClose:f,testId:h})=>{const[g,v]=b.useState(o.segment||20),[w,m]=b.useState(o.multiplier||1),y={segment:g,multiplier:g===Ze&&w===3?2:w};return p.jsx(_v,{onClick:f,"data-testid":h,children:p.jsxs(Bv,{onClick:E=>E.stopPropagation(),children:[p.jsx(Lv,{children:l}),p.jsx(ws,{children:Yv.map(E=>p.jsx(Vn,{$active:y.multiplier===E.value,disabled:g===Ze&&E.value===3,onClick:()=>m(E.value),"data-testid":`pick-multiplier-${E.value}`,children:E.label},E.value))}),p.jsx($v,{children:Array.from({length:20},(E,A)=>A+1).map(E=>p.jsx(Vn,{$active:g===E,onClick:()=>v(E),"data-testid":`pick-segment-${E}`,children:E},E))}),p.jsxs(ws,{children:[p.jsx(Vn,{$active:g===Ze,onClick:()=>v(Ze),"data-testid":"pick-segment-25",children:"Bull (25 / 50)"}),u&&p.jsx(Vn,{onClick:()=>s({segment:0,multiplier:0}),"data-testid":"pick-miss",children:"Miss"})]}),p.jsxs(Hv,{children:[p.jsx(qv,{"data-testid":"pick-preview",children:an(y)}),p.jsxs(ws,{children:[p.jsx(Vn,{onClick:f,children:"Cancel"}),p.jsx(Vn,{$active:!0,onClick:()=>s(y),"data-testid":"pick-confirm",children:"OK"})]})]})]})})},Gv=c.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`,Xv=c.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`,Qv=c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`,Zv=c.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`,Vv=c.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,Kv=c.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`,Jv=({onClose:l})=>p.jsx(Gv,{onClick:l,"data-testid":"darts-menu",children:p.jsxs(Xv,{onClick:o=>o.stopPropagation(),children:[p.jsxs(Qv,{children:[p.jsx(Zv,{children:"Darts"}),p.jsx(Vv,{onClick:l,"aria-label":"Close","data-testid":"darts-menu-close",children:"×"})]}),p.jsx(b0,{}),p.jsxs(Kv,{children:[p.jsx("a",{href:Nt("/about/"),"data-testid":"about-link",children:"About"}),p.jsx("a",{href:Nt("/../archery/"),"data-testid":"archery-link",children:"Archery app"})]})]})}),Wv=3;function kh(l){return l.multiplier===2}function Fv(l,o){let u=l.start,s=!l.doubleIn,f=!1;const h=[];for(const g of o){const v=u,w=s,m={remainingBefore:v,remainingAfter:v,scored:0,bust:!1,checkout:!1,over:f,remainingBeforeDart:[],openBeforeDart:[]};for(const y of g){if(m.over)break;m.remainingBeforeDart.push(u),m.openBeforeDart.push(s),!s&&kh(y)&&(s=!0);const E=s?y.segment*y.multiplier:0,A=u-E;(l.doubleOut?A<0||A===1||A===0&&!kh(y):A<0)?(u=v,s=w,m.bust=!0,m.over=!0):(u=A,u===0&&(m.checkout=!0,m.over=!0,f=!0)),m.remainingBeforeDart.length>=Wv&&(m.over=!0)}m.remainingAfter=u,m.scored=v-u,h.push(m)}return{remaining:u,opened:s,visits:h,finished:f}}function Br(l){return l===50||l>=2&&l<=40&&l%2===0}function Pv(l){const o=l.segment;return o===Ze?4:o===20||o===16?0:o===18||o===12||o===10||o===8?1:o===14||o===6||o===4?2:3}function Iv(l){return l.multiplier===3&&l.segment>=19?0:l.multiplier===3&&l.segment>=10?1.5:l.multiplier===1&&l.segment<=20?2:l.segment===Ze&&l.multiplier===1?3:4}const Cs=[...[20,19,18,17,16,15,14,13,12,11,10].map(l=>({segment:l,multiplier:3})),...Array.from({length:20},(l,o)=>({segment:20-o,multiplier:1})),{segment:Ze,multiplier:1},...[9,8,7,6,5,4,3,2,1].map(l=>({segment:l,multiplier:3})),{segment:Ze,multiplier:2}],Lr=l=>l.segment*l.multiplier;function T0(l,o){if(o<1)return null;if(Br(l))return[l===50?{segment:Ze,multiplier:2}:{segment:l/2,multiplier:2}];if(o===1)return null;let u=null;for(const s of Cs){const f=l-Lr(s);if(!Br(f))continue;const h=f===50?{segment:Ze,multiplier:2}:{segment:f/2,multiplier:2},g=Iv(s)+Pv(h);(!u||g<u.cost)&&(u={route:[s,h],cost:g})}if(u)return u.route;if(o>=3)for(const s of Cs){const f=l-Lr(s);if(f<2)continue;const h=T0(f,2);if(h&&h.length===2)return[s,...h]}return null}function A0(l,o){return l<2||l>170?null:T0(l,Math.min(Math.max(o,0),3))}const e2={segment:20,multiplier:3};function t2(l,o,u){if(!u)return{segment:20,multiplier:2};const s=A0(l,o);if(s)return s[0];if(l<=60){const f=Cs.find(h=>Lr(h)<l&&Br(l-Lr(h)));if(f)return f}return e2}const ri=3;function Mh(l,o=u=>u.arrows.length>=ri){if(!l)return null;const u=l.ends,s=$r(l)?.end;if(s&&!o(s))return s;const f=s?u.indexOf(s):-1;return u.slice(f+1).find(h=>h.arrows.length===0)??null}function $r(l){if(!l)return null;for(let o=l.ends.length-1;o>=0;o--){const u=l.ends[o],s=u.arrows[u.arrows.length-1];if(s)return{end:u,arrow:s}}return null}function Xr(l){if(l.dart)return{segment:l.dart.segment,multiplier:l.dart.multiplier};const{segment:o,multiplier:u}=lc(l.x,l.y);return{segment:o,multiplier:u}}const a2={mode:"practice"};function n2(l){return[...l.ends].sort((o,u)=>o.endNumber-u.endNumber)}function tl(l){const o=l?.game??a2,u=l?n2(l):[];if(o.mode!=="x01"){const m=E=>E.arrows.length>=ri,y=Mh(l,m);return{config:o,outcomes:new Map(u.map(E=>[E.id,{scored:E.arrows.reduce((A,O)=>A+O.score,0)}])),isOver:m,next:y,dartsLeft:ri-(y?.arrows.length??0),x01:null,finished:!1}}const s=Fv(o,u.map(m=>m.arrows.map(Xr))),f=new Map(u.map((m,y)=>[m.id,s.visits[y]])),h=m=>f.get(m.id)?.over??!1,g=Mh(l,h),v=ri-(g?.arrows.length??0),w=new Map;for(const m of u){const y=f.get(m.id);w.set(m.id,{scored:y.scored,remainingBefore:y.remainingBefore,remainingAfter:y.remainingAfter,bust:y.bust,checkout:y.checkout})}return{config:o,outcomes:w,isOver:h,next:g,dartsLeft:v,x01:{state:s,remaining:s.remaining,checkout:s.opened?A0(s.remaining,v):null,aim:t2(s.remaining,v,s.opened)},finished:s.finished}}function k0(l){return l.mode!=="x01"?"Free practice":`${l.start}${l.doubleIn?" double-in":""}`}const Ss=(l,o)=>o>0?l/o:null;function l2(l,o){return l.segment===o.segment&&l.multiplier===o.multiplier}function M0(l){let o=0,u=0,s=0,f=0,h=0,g=0,v=null;const w={aimed:0,hit:0},m={aimed:0,hit:0},y={count:0,ton80:0,ton40:0,ton:0},E=new Map;let A=0;for(const U of l){const $=tl(U),C=[...U.ends].filter(V=>V.arrows.length>0).sort((V,F)=>V.endNumber-F.endNumber);if(C.length===0)continue;A+=1;const _=$.x01,H=_?.state.visits??[],X=[...U.ends].sort((V,F)=>V.endNumber-F.endNumber);C.forEach((V,F)=>{const P=$.outcomes.get(V.id),ne=P?.scored??V.arrows.reduce((W,le)=>W+le.score,0);if(o+=V.arrows.length,u+=ne,y.count+=1,ne===180?y.ton80+=1:ne>=140?y.ton40+=1:ne>=100&&(y.ton+=1),_){F<3&&(s+=V.arrows.length,f+=ne),P?.checkout&&(h+=1,v=Math.max(v??0,ne));const W=H[X.indexOf(V)];V.arrows.forEach((le,ye)=>{const Te=W?.remainingBeforeDart[ye],we=W?.openBeforeDart[ye];Te!==void 0&&we&&U.game?.mode==="x01"&&U.game.doubleOut&&Br(Te)&&(g+=1)})}for(const W of V.arrows){const le=W.dart?.aim;if(!le)continue;const ye=l2(Xr(W),le);le.multiplier===2?(w.aimed+=1,ye&&(w.hit+=1)):le.multiplier===3&&(m.aimed+=1,ye&&(m.hit+=1));const Te=an(le),we=j0(le),wt=E.get(Te)??{offsets:[],hits:0};wt.offsets.push({x:W.x-we.x,y:W.y-we.y}),ye&&(wt.hits+=1),E.set(Te,wt)}})}const O=[...E.entries()].map(([U,{offsets:$,hits:C}])=>{const _=bg($.map((H,X)=>({id:String(X),x:H.x,y:H.y,score:0,isX:!1,isMiss:!1,timestamp:X})));return{aim:U,darts:$.length,offsets:$,meanRadius:_.meanRadius,cep:_.cep,radialStdDev:_.radialStdDev,extremeSpread:_.extremeSpread,bias:{x:_.centroid.x,y:_.centroid.y},hits:C}}).sort((U,$)=>$.darts-U.darts||U.aim.localeCompare($.aim));return{sessions:A,darts:o,points:u,threeDartAverage:o>0?u/o*3:null,firstNineAverage:s>0?f/s*3:null,legsWon:h,dartsAtDouble:g,checkoutPercent:Ss(h,g),highestCheckout:v,doubles:{...w,rate:Ss(w.hit,w.aimed)},trebles:{...m,rate:Ss(m.hit,m.aimed)},visits:y,grouping:O}}function i2(l,o){return o<3?"Not enough darts":l<=1.5?"Excellent":l<=2.5?"Good":l<=4?"Fair":"Wide"}function r2(l){const o=[];return Math.abs(l.y)>=.05&&o.push(`${Math.abs(l.y).toFixed(1)} cm ${l.y>0?"low":"high"}`),Math.abs(l.x)>=.05&&o.push(`${Math.abs(l.x).toFixed(1)} cm ${l.x>0?"right":"left"}`),o.length>0?o.join(", "):"centred"}const oa="#14532d",o2=_h`
  #root {
    width: 100%;
  }
`,D0=c.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`,en=c.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`,ii=c.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`,ic=c.h1`
  margin: 0;
  font-size: 20px;
  color: ${oa};
`,Ca=c.div`
  font-size: 13px;
  color: #6b7280;
`,Lt=c.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${l=>l.$variant==="primary"?oa:l.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${l=>l.$variant==="primary"?oa:l.$variant==="danger"?"#ef4444":"#ffffff"};
  color: ${l=>l.$variant?"#ffffff":"#1f2937"};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,u2=c.span`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${l=>l.$empty?"#f3f4f6":"#dcfce7"};
  color: ${l=>l.$empty?"#9ca3af":oa};
`,s2=c.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`,c2=c.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`,d2=c.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,f2=c.h2`
  margin: 0;
  font-size: 18px;
  color: ${oa};
`,p2=c.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`,h2=c.div`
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
`,x2=c.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`,m2=c.div`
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
`,g2=c.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`,Dr=c.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`,Dh=(l,o=1)=>l===null?"–":l.toFixed(o),zs=l=>l===null?"–":`${(l*100).toFixed(1)}%`,na=({label:l,value:o,testId:u})=>p.jsxs(m2,{"data-testid":u,children:[p.jsx("div",{className:"value",children:o}),p.jsx("div",{className:"label",children:l})]}),b2=({group:l})=>p.jsxs("svg",{viewBox:"-6 -6 12 12",width:180,height:180,"data-testid":"grouping-scatter",style:{background:"#f3f4f6",borderRadius:8},children:[p.jsx("circle",{r:l.cep,fill:"rgba(20, 83, 45, 0.15)"}),p.jsx("path",{d:"M-6 0 H6 M0 -6 V6",stroke:"#9ca3af",strokeWidth:.05}),l.offsets.map((u,s)=>p.jsx("circle",{cx:Math.max(-6,Math.min(6,u.x)),cy:Math.max(-6,Math.min(6,u.y)),r:.22,fill:"#3b82f6","data-testid":"grouping-dart"},s)),p.jsx("circle",{cx:l.bias.x,cy:l.bias.y,r:.35,fill:"none",stroke:"#dc2626",strokeWidth:.12})]});async function y2(){const l=st(),{sessions:o}=await l.getSessions({limit:1e4});return Promise.all(o.map(async u=>await l.getSession(u.id)))}function v2(l,o){if(o==="all")return!0;const u=l.game??{mode:"practice"};return o==="practice"?u.mode==="practice":u.mode==="x01"&&String(u.start)===o}const w2=({onClose:l})=>{const[o,u]=b.useState(null),[s,f]=b.useState("all"),[h,g]=b.useState(0),[v,w]=b.useState(null);b.useEffect(()=>{y2().then(u,E=>{u([])})},[]);const m=b.useMemo(()=>{const E=(o??[]).filter(A=>A.arrowCount>0&&v2(A,s)).slice(0,h||void 0);return M0(E)},[o,s,h]),y=m.grouping.find(E=>E.aim===v)??m.grouping[0]??null;return p.jsx(s2,{onClick:l,"data-testid":"darts-stats",children:p.jsxs(c2,{onClick:E=>E.stopPropagation(),children:[p.jsxs(d2,{children:[p.jsx(f2,{children:"Stats"}),p.jsx(p2,{onClick:l,"aria-label":"Close","data-testid":"stats-close",children:"×"})]}),p.jsxs(h2,{children:[p.jsxs("select",{value:s,onChange:E=>f(E.target.value),"data-testid":"stats-game-filter","aria-label":"Game",children:[p.jsx("option",{value:"all",children:"All games"}),p.jsx("option",{value:"practice",children:"Free practice"}),p.jsx("option",{value:"501",children:"501"}),p.jsx("option",{value:"301",children:"301"})]}),p.jsxs("select",{value:h,onChange:E=>g(Number(E.target.value)),"data-testid":"stats-range-filter","aria-label":"Sessions",children:[p.jsx("option",{value:0,children:"All sessions"}),p.jsx("option",{value:1,children:"Last session"}),p.jsx("option",{value:5,children:"Last 5 sessions"}),p.jsx("option",{value:10,children:"Last 10 sessions"})]})]}),o===null?p.jsx(Dr,{children:"Loading…"}):p.jsxs(p.Fragment,{children:[p.jsxs(Dr,{"data-testid":"stats-scope",children:[m.sessions," session",m.sessions===1?"":"s"," ·"," ",m.darts," darts"]}),p.jsxs(x2,{children:[p.jsx(na,{label:"3-dart average",value:Dh(m.threeDartAverage,2),testId:"stat-3da"}),p.jsx(na,{label:"First 9 average (x01)",value:Dh(m.firstNineAverage,2),testId:"stat-first9"}),p.jsx(na,{label:`Checkout % (${m.legsWon}/${m.dartsAtDouble} darts at double)`,value:zs(m.checkoutPercent),testId:"stat-checkout"}),p.jsx(na,{label:"Highest checkout",value:m.highestCheckout===null?"–":String(m.highestCheckout),testId:"stat-high-checkout"}),p.jsx(na,{label:`Doubles hit (${m.doubles.hit}/${m.doubles.aimed} aimed)`,value:zs(m.doubles.rate),testId:"stat-doubles"}),p.jsx(na,{label:`Trebles hit (${m.trebles.hit}/${m.trebles.aimed} aimed)`,value:zs(m.trebles.rate),testId:"stat-trebles"}),p.jsx(na,{label:"180s",value:String(m.visits.ton80),testId:"stat-180"}),p.jsx(na,{label:"140+",value:String(m.visits.ton40),testId:"stat-140"}),p.jsx(na,{label:"100+",value:String(m.visits.ton),testId:"stat-100"})]}),y?p.jsxs(g2,{"data-testid":"grouping",children:[p.jsx(b2,{group:y}),p.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[p.jsxs("label",{children:["Aimed at"," ",p.jsx("select",{value:y.aim,onChange:E=>w(E.target.value),"data-testid":"grouping-aim",children:m.grouping.map(E=>p.jsxs("option",{value:E.aim,children:[E.aim," (",E.darts,")"]},E.aim))})]}),p.jsx("strong",{"data-testid":"grouping-assessment",children:i2(y.meanRadius,y.darts)}),p.jsxs("span",{"data-testid":"grouping-bias",children:["Bias: ",r2(y.bias)]}),p.jsxs("span",{"data-testid":"grouping-hits",children:["In the bed: ",y.hits,"/",y.darts]}),p.jsxs("span",{children:["Mean radius ",y.meanRadius.toFixed(1)," cm"]}),p.jsxs("span",{children:["CEP ",y.cep.toFixed(1)," cm"]}),p.jsxs("span",{children:["Radial SD ",y.radialStdDev.toFixed(1)," cm"]}),p.jsxs("span",{children:["Extreme spread ",y.extremeSpread.toFixed(1)," cm"]})]})]}):p.jsx(Dr,{children:"Grouping needs darts with an aim point."}),p.jsx(Dr,{children:"Busted visits count as darts thrown that score 0. Checkout % = legs won / darts thrown at a double on a one-dart finish (2–40 even, or the bull). Grouping uses each dart's offset from the middle of the bed it was aimed at; the red ring is the bias and the shaded disc the CEP (half the darts). The assessment thresholds are provisional."})]})]})})},S2=c.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
`,Es=c.button`
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  border: 2px solid ${l=>l.$active?oa:"#e5e7eb"};
  background: ${l=>l.$active?"#f0fdf4":"#ffffff"};
  cursor: pointer;

  strong {
    display: block;
    font-size: 17px;
    color: #1f2937;
  }

  span {
    font-size: 13px;
    color: #6b7280;
  }
`,z2=c.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`,E2=({onStart:l,menu:o})=>{const[u,s]=b.useState("practice"),[f,h]=b.useState(!1),g=()=>{l(u==="practice"?{mode:"practice"}:{mode:"x01",start:u==="501"?501:301,doubleIn:u==="301"&&f,doubleOut:!0})};return p.jsx(D0,{children:p.jsxs(en,{"data-testid":"game-setup",children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[p.jsxs("div",{children:[p.jsx(ic,{children:"Darts"}),p.jsx(Ca,{children:"Choose a game"})]}),o]}),p.jsxs(S2,{children:[p.jsxs(Es,{$active:u==="practice",onClick:()=>s("practice"),"data-testid":"game-practice",children:[p.jsx("strong",{children:"Free practice"}),p.jsx("span",{children:"Throw at an aim point of your choice (T20, D16, Bull…)"})]}),p.jsxs(Es,{$active:u==="501",onClick:()=>s("501"),"data-testid":"game-501",children:[p.jsx("strong",{children:"501"}),p.jsx("span",{children:"Double-out: finish exactly on zero with a double"})]}),p.jsxs(Es,{$active:u==="301",onClick:()=>s("301"),"data-testid":"game-301",children:[p.jsx("strong",{children:"301"}),p.jsx("span",{children:"Double-out; double-in optional"})]})]}),u==="301"&&p.jsxs(z2,{children:[p.jsx("input",{type:"checkbox",checked:f,onChange:v=>h(v.target.checked),"data-testid":"game-double-in"}),"Double-in (points count from the first double)"]}),p.jsx(Lt,{$variant:"primary",onClick:g,"data-testid":"game-start",children:"Start"})]})})};function Rh(l,o,u,s){const f=u.segment*u.multiplier;return{x:l,y:o,score:f,isX:!1,isMiss:u.multiplier===0,timestamp:s,dart:u}}async function Us(l){return await st().getSession(l)}async function j2(l){let o=await Us(l);const u=tl(o);let s=!1;for(const f of o.ends){const h=u.outcomes.get(f.id);h&&JSON.stringify(h)!==JSON.stringify(f.visit)&&(await st().updateEnd(l,f.id,{visit:h}),s=!0)}return u.finished&&!o.isComplete&&(await st().updateSession(l,{isComplete:!0,endTime:Date.now()}),s=!0),s&&(o=await Us(l)),o}async function Oh(l){return l.isComplete?tl(l).finished?(await st().updateSession(l.id,{isComplete:!1}),!0):!1:!0}function T2(){const[l,o]=b.useState(null),[u,s]=b.useState(!0),[f,h]=b.useState(null),g=b.useRef(Promise.resolve()),v=b.useRef(null),w=b.useCallback(C=>{v.current=C,o(C)},[]),m=b.useCallback(C=>{const _=async()=>{try{const H=await C(v.current);w(H?await j2(H):null),h(null)}catch{h("Could not save the last change.")}};g.current=g.current.then(_,_)},[w]);b.useEffect(()=>{let C=!1;return(async()=>{try{const{sessions:_}=await st().getSessions({limit:1}),H=_[0];!C&&H&&!H.isComplete&&w(await Us(H.id))}catch{}finally{C||s(!1)}})(),()=>{C=!0}},[w]);const y=b.useCallback(C=>{m(async()=>(await st().createSession({game:C})).id)},[m]),E=b.useCallback((C,_,H=null)=>{const X=Date.now();m(async V=>{const F=st();if(V?.isComplete)return V.id;const P=V?.id??(await F.createSession({game:{mode:"practice"}})).id,ne=tl(V),W=ne.next??await F.createEnd(P,{}),{segment:le,multiplier:ye}=lc(C,_),Te=ne.x01?ne.x01.aim:H;return await F.addArrow(W.id,Rh(C,_,{segment:le,multiplier:ye,aim:Te},X)),P})},[m]),A=b.useCallback(()=>{m(async C=>{if(!C)return null;const _=$r(C);return!_||!await Oh(C)||await st().removeArrow(_.arrow.id),C.id})},[m]),O=b.useCallback(C=>{m(async _=>{const H=$r(_);if(!_||!H||!await Oh(_))return _?.id??null;const X=Rv(H.arrow.x,H.arrow.y,C),V=st();return await V.removeArrow(H.arrow.id),await V.addArrow(H.end.id,Rh(X.x,X.y,{segment:C.segment,multiplier:C.multiplier,aim:H.arrow.dart?.aim??null,edited:!0},H.arrow.timestamp)),_.id})},[m]),U=b.useCallback(()=>{m(async C=>C?(await st().updateSession(C.id,{isComplete:!0,endTime:Date.now()}),C.id):null)},[m]),$=b.useCallback(()=>{m(async()=>null)},[m]);return{session:l,isLoading:u,error:f,startSession:y,throwDart:E,undo:A,editLastDart:O,finishSession:U,newSession:$}}function A2(l){const[o,u]=b.useState(new Map),s=b.useRef([]),f=b.useCallback(async()=>{if(!l){u(new Map);return}const h=await yg(l);s.current.forEach(v=>URL.revokeObjectURL(v)),s.current=[];const g=new Map;for(const v of h.sort((w,m)=>w.createdAt-m.createdAt)){const w=URL.createObjectURL(v.blob);s.current.push(w),g.set(v.endId,[...g.get(v.endId)??[],w])}u(g)},[l]);return b.useEffect(()=>{f()},[f]),b.useEffect(()=>()=>{s.current.forEach(h=>URL.revokeObjectURL(h))},[]),{pictures:o,refresh:f}}const k2=c.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${oa};
`,M2=c.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`,D2=c.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;
`,Ch=c.div`
  font-size: 15px;
  font-weight: 600;
  color: ${oa};
`,R0=c.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${l=>l.$tone==="bust"?"#dc2626":oa};
`,O0=c.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`,R2=c.div`
  ${y0}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${ui}, 0px));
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

  ${uv}

  /* The side column is wider than archery's (three cards and four buttons):
     the board's column is about the board's own square (one screen tall) */
  @media ${ln} {
    grid-template-columns:
      minmax(0, 1fr)
      max(min(240px, 50%), 42%, min(100vw - 100dvh - 20px, 520px));
  }
`,rc="(min-width: 769px) and (min-height: 501px)",O2=c.div`
  grid-area: header;
  flex: none;
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: inherit;

  @media ${rc} {
    margin-top: auto;
  }
`,C2=c.div`
  ${sv}
  width: 100%;

  @media ${rc} {
    max-height: calc(100vw - 32px);
  }

  /* One screen tall, less the screen's actual padding (and the note) */
  @media ${ln} {
    height: calc(100dvh - var(--pad-y) - var(--pad-bottom));
  }
`,U2=c.div`
  grid-area: controls;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  @media ${rc} {
    margin-bottom: auto;
  }
`,N2=c.div`
  color: #b91c1c;
  font-size: 13px;
`,_2=c.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`,B2=c.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`,L2=c.img`
  width: 72px;
  height: 54px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
`;function Ns(l){return an(Xr(l))}const $2={segment:20,multiplier:3};function H2(l){const o=M0([l]).threeDartAverage;return o===null?"–":o.toFixed(2)}const q2=({onMenu:l,onStats:o})=>p.jsxs("div",{style:{display:"flex",gap:6},children:[p.jsx(Lt,{onClick:o,"data-testid":"darts-stats-button",children:"📊 Stats"}),p.jsx(Lt,{onClick:l,"data-testid":"darts-menu-button",children:"☰ Menu"})]}),C0=({visit:l,outcome:o})=>{const u=o?.bust,s=l?.arrows??[];return p.jsxs(M2,{"data-testid":"visit-strip",children:[Array.from({length:ri},(f,h)=>{const g=s[h];return p.jsx(u2,{$empty:!g,"data-testid":"visit-slot",children:g?Ns(g):"·"},h)}),p.jsx("strong",{"data-testid":"visit-total",children:o?.scored??s.reduce((f,h)=>f+h.score,0)}),u&&p.jsx(R0,{$tone:"bust","data-testid":"visit-bust",children:"BUST"})]})},Y2=({session:l,pictures:o,onUndo:u,onNew:s,menu:f})=>{const h=tl(l),g=[...l.ends].filter(m=>m.arrows.length>0).sort((m,y)=>m.endNumber-y.endNumber),v=g.reduce((m,y)=>m+y.arrows.length,0),w=g.find(m=>h.outcomes.get(m.id)?.checkout);return p.jsxs(D0,{children:[p.jsx(en,{"data-testid":"darts-summary",children:p.jsxs(ii,{children:[p.jsxs("div",{children:[p.jsx(ic,{children:h.finished?p.jsx("span",{"data-testid":"leg-won",children:"Leg won!"}):"Session complete"}),p.jsxs(Ca,{"data-testid":"summary-game",children:[k0(h.config)," · ",g.length," visits · ",v," darts",w&&` · checkout ${h.outcomes.get(w.id).scored}`]}),p.jsxs(Ca,{"data-testid":"summary-average",children:["3-dart average ",H2(l)]})]}),f]})}),p.jsx(en,{children:p.jsx(_2,{children:g.map(m=>{const y=h.outcomes.get(m.id);return p.jsxs(B2,{"data-testid":"summary-visit",children:[p.jsxs(Ca,{children:["Visit ",m.endNumber]}),p.jsx(C0,{visit:m,outcome:y}),y?.checkout&&p.jsx(R0,{$tone:"win",children:"Checkout"}),(o.get(m.id)??[]).map(E=>p.jsx(L2,{src:E,alt:`Visit ${m.endNumber}`,"data-testid":"visit-picture"},E))]},m.id)})})}),p.jsxs(O0,{children:[h.finished&&p.jsx(Lt,{onClick:u,"data-testid":"summary-undo",children:"Undo last dart"}),p.jsx(Lt,{$variant:"primary",onClick:s,"data-testid":"darts-new-game",children:"New game"})]})]})},G2=()=>p.jsxs(p.Fragment,{children:[p.jsx(o2,{}),p.jsx(X2,{})]}),X2=()=>{const{session:l,isLoading:o,error:u,startSession:s,throwDart:f,undo:h,editLastDart:g,finishSession:v,newSession:w}=T2(),[m,y]=b.useState(!1),[E,A]=b.useState(!1),[O,U]=b.useState(!1),[$,C]=b.useState(!1),[_,H]=b.useState($2),[X,V]=b.useState(!1),F=b.useRef(null),P=b.useMemo(()=>tl(l),[l]),ne=$r(l),W=ne?.end,le=P.next?P.next.endNumber:(W?.endNumber??0)+1,ye=l?.id??null,Te=ne?.arrow.dart?.aim;b.useEffect(()=>{Te&&H(Te)},[ye]);const{pictures:we,refresh:wt}=A2(ye),{uploadEndPicture:qt}=bv(ye??"",W?.id??""),Ie=b.useMemo(()=>(W?.arrows??[]).map(ie=>({id:ie.id,x:ie.x,y:ie.y,label:Ns(ie)})),[W]),R=p.jsx(q2,{onMenu:()=>U(!0),onStats:()=>C(!0)}),q=p.jsxs(p.Fragment,{children:[O&&p.jsx(Jv,{onClose:()=>U(!1)}),$&&p.jsx(w2,{onClose:()=>C(!1)})]});if(o)return p.jsx(S0,{title:"Loading Darts...",showSpinner:!0});if(!l)return p.jsxs(p.Fragment,{children:[p.jsx(E2,{onStart:s,menu:R}),q]});if(l.isComplete)return p.jsxs(p.Fragment,{children:[p.jsx(Y2,{session:l,pictures:we,onUndo:h,onNew:w,menu:R}),q]});const G=P.config.mode!=="x01",te=P.x01?P.x01.aim:_,de=W?we.get(W.id)?.length??0:0,Re=async ie=>{const se=ie.target.files?.[0];if(ie.target.value="",!(!se||!W)){V(!0);try{await qt(se),await wt()}finally{V(!1)}}};return p.jsxs(R2,{children:[p.jsxs(O2,{"data-testid":"game-header",children:[p.jsx(en,{children:p.jsxs(ii,{children:[p.jsxs("div",{children:[p.jsx(ic,{"data-testid":"game-name",children:k0(P.config)}),p.jsxs(Ca,{children:["Visit ",p.jsx("span",{"data-testid":"visit-number",children:le})]})]}),R]})}),P.x01?p.jsx(en,{"data-testid":"scoreboard",children:p.jsxs(ii,{children:[p.jsxs("div",{children:[p.jsx(Ca,{children:"Remaining"}),p.jsx(D2,{"data-testid":"remaining",children:P.x01.remaining})]}),p.jsxs("div",{style:{textAlign:"right"},children:[P.x01.state.opened?P.x01.checkout?p.jsxs(Ch,{"data-testid":"checkout-hint",children:["Checkout: ",P.x01.checkout.map(an).join(" ")]}):null:p.jsx(Ch,{"data-testid":"double-in-note",children:"Double in: hit a double to start"}),p.jsxs(Ca,{children:["Aiming at"," ",p.jsx("span",{"data-testid":"x01-aim",children:an(P.x01.aim)})]})]})]})}):p.jsx(en,{children:p.jsxs(ii,{children:[p.jsx(Ca,{children:"Free practice: tap where each dart landed"}),p.jsxs(Lt,{onClick:()=>A(!0),"data-testid":"aim-button",children:["Aiming at ",p.jsx("span",{"data-testid":"aim-label",children:an(_)})," ▾"]})]})}),p.jsx(en,{children:p.jsxs(ii,{children:[p.jsx(k2,{"data-testid":"last-dart",children:ne?Ns(ne.arrow):"–"}),p.jsx(C0,{visit:W,outcome:W?P.outcomes.get(W.id):void 0})]})})]}),p.jsx(C2,{"data-testid":"dartboard-area",children:p.jsx(Nv,{darts:Ie,aim:te,onThrow:(ie,se)=>f(ie,se,G?_:null)})}),p.jsx("span",{hidden:!0,"data-testid":"darts-thrown","data-count":l.arrowCount}),p.jsxs(U2,{"data-testid":"action-bar",children:[u&&p.jsx(N2,{role:"alert",children:u}),p.jsxs(O0,{children:[p.jsx(Lt,{onClick:h,disabled:!ne,"data-testid":"darts-undo",children:"Undo"}),p.jsx(Lt,{onClick:()=>y(!0),disabled:!ne,"data-testid":"darts-edit-last",children:"Edit last dart"}),p.jsxs(Lt,{onClick:()=>F.current?.click(),disabled:!W||X,title:"Take a picture of this visit","data-testid":"visit-photo-button",children:["📷",de>0&&p.jsxs("span",{"data-testid":"visit-photo-count",children:[" ",de]})]}),p.jsx(Lt,{$variant:"danger",onClick:v,disabled:l.arrowCount===0,"data-testid":"darts-finish-session",children:G?"Finish session":"End game"})]})]}),p.jsx("input",{ref:F,type:"file",accept:"image/jpeg,image/png,image/webp",capture:"environment",style:{display:"none"},onChange:Re,"data-testid":"visit-photo-input"}),q,m&&ne&&p.jsx(Ah,{title:"Correct the last dart",initial:Xr(ne.arrow),allowMiss:!0,testId:"edit-dart-picker",onClose:()=>y(!1),onPick:ie=>{y(!1),g(ie)}}),E&&p.jsx(Ah,{title:"Aiming at",initial:_,testId:"aim-picker",onClose:()=>A(!1),onPick:ie=>{A(!1),H(ie)}})]})},Uh=_h`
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
`,Q2=c.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function Z2(){const{isInitialized:l,isLoading:o}=Vs(),[u,s]=b.useState({message:"",isVisible:!1});b.useEffect(()=>{const h=g=>{s({message:g.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",h),()=>window.removeEventListener("profileSaveSuccess",h)},[]);const f=()=>{s(h=>({...h,isVisible:!1}))};return!l||o?p.jsxs(p.Fragment,{children:[p.jsx(Uh,{}),p.jsx(S0,{title:"Loading Darts...",showSpinner:!0})]}):p.jsxs(Q2,{children:[p.jsx(Uh,{}),p.jsx(Tv,{}),p.jsx(hv,{}),p.jsxs(gb,{children:[p.jsx(As,{path:"/",element:p.jsx(G2,{})}),p.jsx(As,{path:"*",element:p.jsx(xb,{to:"/",replace:!0})})]}),p.jsx(jv,{message:u.message,isVisible:u.isVisible,onClose:f,duration:1e3})]})}function V2(){return p.jsx(kv,{children:p.jsx(Z2,{})})}const _s="/darts/";Ua().catch(l=>{});iy();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${_s}sw.js`,{scope:_s}).then(l=>{}).catch(l=>{})});Tg.createRoot(document.getElementById("root")).render(p.jsx(b.StrictMode,{children:p.jsx(Hb,{basename:_s.replace(/\/$/,"")||void 0,children:p.jsx(V2,{})})}));export{P2 as i};
